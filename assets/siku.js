import {escapeHTML as h,safeURL} from './core.js';
import {ui} from './i18n.js';

const paths = ['045', '046', 'yu-jiaxi'].map(n => 'data/corpus/siku-zongmu/' + n + '.json');
let request;
export function catalogue() {
  return request ??= Promise.all(paths.map(async path => {
    const response = await fetch(path);
    if (!response.ok) throw Error(path);
    return response.json();
  })).then(([first,second,yu]) => assemble([first,second],yu)).catch(error => {request = null; throw error;});
}

export function assemble(volumes,yu) {
  const byWork = new Map(), endings = new Map(), entries = [];
  const readings = new Map(yu?.records.map(r => [r.entry_id,r]));
  for (const volume of volumes) {
    const paragraphs = new Map(volume.paragraphs.map(p => [p.id,p]));
    let heading;
    for (const item of volume.entries) {
      if (item.kind === 'heading') heading = item.title;
      const entry = {...item, heading, volume, paragraphs:item.paragraph_ids.map(id => {
        if (!paragraphs.has(id)) throw Error(id);
        return paragraphs.get(id);
      })};
      const reading = readings.get(entry.id);
      if (reading && entry.title === reading.title) entry.yu = {reading,source:yu};
      if (item.target_work_id) byWork.set(item.target_work_id,entry);
      if (item.kind === 'closing') endings.set(item.group,entry);
      entries.push(entry);
    }
  }
  return {entries, byWork, endings};
}

export function historyURL(entry) {
  if (!entry.target_work_id) return '';
  return entry.target_work_id === 'w-shiji' ? 'shiji.html' :
    'reader.html#' + new URLSearchParams({work:entry.target_work_id});
}

export function citation({volume}) {
  const {revision,license_url} = volume.source;
  return '<a href="https://zh.wikisource.org/w/index.php?oldid=' + Number(revision) +
    '" target="_blank" rel="noopener">' + ui('Wikisource contributors') + ' · ' + revision +
    ' ↗</a> · <a href="' + h(safeURL(license_url)) + '" rel="license">CC BY-SA 4.0</a>';
}

export function headingLine(entry) {
  return h(entry.volume.title) + '　' + h(entry.heading);
}
export function edition(entry) {
  return [entry.extent, entry.copy].filter(Boolean).map(h).join('　');
}

// Source offsets count Unicode code points. Keep imported book marks distinct
// from CBR links, and never infer a person from an upstream ProperNoun tag.
export function bodyHTML(entry, annotate=false) {
  let n = 0;
  return entry.paragraphs.map(p => {
    let content = '';
    if (annotate) {
      const chars = Array.from(p.text);
      const marks = p.marks.filter(m => m.kind === 'WavyBookMark');
      const events = new Map();
      function add(i,html) { events.set(i,(events.get(i) || '') + html); }
      for (const m of marks) {add(m.start,'<cite>');add(m.end,'</cite>');}
      const reading = entry.yu?.reading;
      if (reading?.paragraph_id === p.id) {
        add(reading.start,'<a class="sk-anchor" id="' + entry.id + '-passage" href="#' + entry.id + '-yu">');
        add(reading.end,'</a>');
      }
      for (const note of p.notes) {
        n++;
        add(note.offset,'<a class="sk-mark" href="#' + entry.id + '-n' + n + '" id="' +
          entry.id + '-m' + n + '"><sup>〔' + n + '〕</sup></a>');
      }
      for (let i=0;i<=chars.length;i++) content += (events.get(i) || '') + h(chars[i]);
    } else content = h(p.text);
    return '<p data-source-text id="' + h(p.id) + '">' + content + '</p>';
  }).join('');
}

export function yuHTML(entry, history=false) {
  if (!entry.yu) return '';
  const {reading:r,source} = entry.yu;
  const link = (url,term,label) => '<a target="_blank" rel="noopener" href="' +
    h(safeURL(url)) + '#:~:text=' + encodeURIComponent(term) + '">' + label + ' ↗</a>';
  const title = h(source.author) + (r.essay ? '〈' + h(r.essay) + '〉' :
    '《' + h(source.title) + '》' + h(r.volume) + '〈' + h(r.title) + '〉');
  const index = r.volume ? link(source.index.url,r.title,ui('History index')) : '';
  let content = title;
  if (r.summary) {
    const passage = (history ? 'siku.html' : '') + '#' + entry.id + '-passage';
    content += '<h4>' + h(r.topic) + '</h4><p>' + h(r.summary) + '</p><a href="' + passage +
      '">' + ui('Corresponding passage') + '</a> · ' + ui('Summary from a secondary quotation') +
      ' · ' + link(source.indirect.url,r.locator,h(source.indirect.title));
  } else content += ' · ' + ui('Index reference only');
  if (index) content += ' · ' + index;
  return history ? '<details class="sk-yu"><summary>' + h(source.author) + ' · ' +
    h(r.topic || source.title) + '</summary>' + content + '</details>' :
    '<div class="sk-yu" id="' + entry.id + '-yu">' + content + '</div>';
}

export function noteHTML(entry) {
  let n=0;
  return entry.paragraphs.flatMap(p => p.notes.map(note => {
    n++;
    const context = Array.from(p.text).slice(Math.max(0,note.offset-8),note.offset).join('');
    const detail = note.kind === 'variant' ? '「' + h(context) + '」 · ' +
      ui('Other reading') + '「' + h(note.text) + '」' : h(note.text);
    return '<p id="' + entry.id + '-n' + n + '"><a href="#' + entry.id + '-m' + n +
      '">〔' + n + '〕</a>' + detail + '</p>';
  })).join('');
}

let activeWork;
export async function showNotice(workId) {
  activeWork = workId;
  const layout = document.querySelector('.corpus-layout');
  document.getElementById('sk-history')?.remove();
  if (!workId || !layout) return;
  let data;
  try { data = await catalogue(); }
  catch {
    if (activeWork === workId) console.warn('四庫全書總目載入失敗');
    return;
  }
  const entry = data.byWork.get(workId);
  if (!entry || activeWork !== workId || document.getElementById('sk-history')) return;
  const panel = document.createElement('details');
  panel.id = 'sk-history';
  panel.open = matchMedia('(min-width: 1100px)').matches;
  const link = 'siku.html#' + entry.id;
  panel.innerHTML = '<summary>四庫全書總目提要 · ' + h(entry.title) + '</summary>' +
    '<div class="sk-history-body" lang="zh-Hant"><div class="sk-meta">浙本　' + headingLine(entry) +
    '</div><a class="sk-route" href="' + link + '">' + ui('Open in the catalogue') +
    ' ↗</a><div class="sk-meta">' + edition(entry) + '</div>' + yuHTML(entry,true) + bodyHTML(entry) +
    '<a href="' + link + '">《欽定四庫全書總目》 ↗</a><div class="sk-credit">' +
    citation(entry) + '<br>' + ui('Transcribed from the Zhejiang edition on Wikisource. Headings and notes separated. Images not collated.') + '</div></div>';
  layout.querySelector('.corpus-content').before(panel);
}
