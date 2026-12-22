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
    if (annotate || p.marks?.length) {
      const chars = Array.from(p.text);
      const marks = p.marks.filter(m => m.kind === 'WavyBookMark' || m.kind === 'ProperNoun');
      const events = new Map();
      function add(i,html) { events.set(i,(events.get(i) || '') + html); }
      for (const m of marks) {
        const book=m.kind==='WavyBookMark';
        add(m.start,book?'<cite class="rw-title">':'<span class="rw-proper">');
        add(m.end,book?'</cite>':'</span>');
      }
      const reading = annotate && entry.yu?.reading;
      if (reading?.paragraph_id === p.id) {
        add(reading.start,'<a class="sk-anchor" id="' + entry.id + '-passage" href="#' + entry.id + '-yu">');
        add(reading.end,'</a>');
      }
      for (const note of annotate ? p.notes : []) {
        n++;
        add(note.offset,'<a class="sk-mark" href="#' + entry.id + '-n' + n + '" id="' +
          entry.id + '-m' + n + '"><sup>〔' + n + '〕</sup></a>');
      }
      for (let i=0;i<=chars.length;i++) content += (events.get(i) || '') + h(chars[i]);
    } else content = h(p.text);
    return '<p data-source-text id="' + h(p.id) + '">' + content + '</p>';
  }).join('');
}

function scanHTML(scan) {
  const url = new URL(scan.url);
  if (url.origin !== 'https://upload.wikimedia.org' || !url.pathname.startsWith('/wikipedia/commons/')) return '';
  const file = url.pathname.split('/').pop();
  const thumb = 'https://thumb.wikimedia.org' + url.pathname.replace('/commons/', '/commons/thumb/');
  const pages = Array.from({length:scan.last-scan.first+1}, (_,i) => {
    const n = scan.first+i;
    return '<figure' + (i ? ' hidden' : '') + '><figcaption>' +
      ui('Printed page {number}',{number:scan.printed_first+i}) +
      ' · <a target="_blank" rel="noopener" href="' + h(url.href) + '#page=' + n + '">' +
      ui('Open PDF') + ' ↗</a></figcaption><img loading="lazy" referrerpolicy="no-referrer" src="' +
      h(thumb + '/page' + n + '-960px-' + file + '.jpg') + '" alt="' +
      h(scan.title) + ' · ' + (scan.printed_first+i) + '">' +
      (n===scan.last && scan.end_before ? ui('The entry ends before {title}.',{title:scan.end_before}) : '') +
      '</figure>';
  });
  return '<div class="sk-scan" data-witness="' + h(scan.id) + '" data-start-column="' +
    h(scan.right_edge || 1) + '"><div class="sk-controls">' +
    (pages.length>1 ? '<button type="button" data-step="-1" disabled>' + ui('Previous scan') +
      '</button><button type="button" data-step="1">' + ui('Next scan') + '</button>' : '') +
    '<button type="button" data-zoom>' + ui('Enlarge scan') + '</button></div>' +
    '<div class="sk-pages" aria-live="polite">' + pages.join('') + '</div></div>';
}

// The enlarged view shares page state with the margin. Keep the PDF links
// available even if Commons cannot render a thumbnail.
export function bindScans(root) {
  root.addEventListener('click', event => {
    const button = event.target.closest('.sk-controls button');
    if (!button) return;
    const viewer = button.closest('.sk-scan');
    const pages = [...viewer.querySelectorAll('figure')];
    function startPage() {
      const pane = viewer.querySelector('.sk-pages');
      // Vertical text begins on the right. A cited note can start mid-page.
      const start = Number(viewer.dataset.startColumn || 1);
      pane.scrollTo(Math.max(0,pane.scrollWidth*start-pane.clientWidth),0);
    }
    if (button.hasAttribute('data-step')) {
      const next = pages.findIndex(p=>!p.hidden) + Number(button.dataset.step);
      if (!pages[next]) return;
      pages.forEach((p,i)=>p.hidden = i!==next);
      viewer.querySelector('[data-step="-1"]').disabled = next===0;
      viewer.querySelector('[data-step="1"]').disabled = next===pages.length-1;
      startPage();
      return;
    }
    const opened = viewer.closest('dialog');
    if (opened) { opened.close(); return; }
    const dialog = document.createElement('dialog');
    dialog.className = 'sk-enlarged';
    dialog.setAttribute('aria-label',pages[0].querySelector('img').alt);
    // Keep the viewer inside its reader so the same delegated controls work.
    viewer.before(dialog);
    dialog.append(viewer);
    button.innerHTML = ui('Close scan');
    dialog.addEventListener('close',()=>{
      dialog.replaceWith(viewer);
      button.innerHTML = ui('Enlarge scan');
      button.focus({preventScroll:true});
    },{once:true});
    dialog.showModal();
    startPage();
    button.focus();
  });
}

function transcriptionHTML({transcription:t,scan}) {
  const pdf = h(safeURL(scan.url));
  const paragraphs = t.paragraphs.map(p => {
    const chars = Array.from(p.text);
    const breaks = new Map(t.pages.filter(page=>page.paragraph_id===p.id)
      .map(page=>[page.offset,page.printed]));
    const tag = p.role==='quotation' ? 'blockquote' : 'p';
    const label = p.role==='quotation' ? ui('Quoted from the catalogue') : ui('Yu Jiaxi’s comments');
    let content = '', offset = 0;
    function through(end) {
      while (offset < end) {
        const printed = breaks.get(offset);
        if (printed !== undefined) {
          const page = scan.first + printed - scan.printed_first;
          content += '<a class="sk-page-link" href="' + pdf + '#page=' + page +
            '" target="_blank" rel="noopener" aria-label="PDF · ' + printed + '">〔' + printed + '〕</a>';
        }
        content += h(chars[offset++]);
      }
    }
    for (const note of p.notes) {
      through(note.start);
      content += '<small>';
      through(note.end);
      content += '</small>';
    }
    through(chars.length);
    return '<h4>' + label + '</h4><' + tag + ' id="' + h(p.id) +
      '" data-source-text>' + content + '</' + tag + '>';
  }).join('');
  return '<div class="sk-transcription"><div class="sk-meta">' + h(scan.title) +
    '</div><details class="sk-original"><summary>' + ui('Periodical text · full entry') +
    '</summary>' + scanHTML(scan) + '</details><div class="sk-meta">' +
    ui('Transcription awaiting review. Page numbers open the original PDF.') + '</div>' +
    '<div class="sk-heading">' + [t.heading,t.attribution,t.section].map(h).join('　') +
    '</div>' + paragraphs + '<div class="sk-credit">' + h(t.method) + '</div></div>';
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
  if (r.transcription) {
    content += transcriptionHTML(r);
  } else if (r.excerpt) {
    const label = r.scan ? (r.scan.kind==='periodical' ? 'Periodical text · full entry' :
      'Quoted in the collation notes') : 'Quoted excerpt · traditional characters';
    content += '<h4>' + h(r.topic) + '</h4><blockquote data-source-text>「' + h(r.excerpt) +
      '」</blockquote>' + ui(label);
    if (r.scan) content += ' · ' + h(r.scan.title) + scanHTML(r.scan);
  }
  if (r.summary) {
    if (!r.excerpt) content += '<h4>' + h(r.topic) + '</h4>';
    content += '<p>' + h(r.summary) + '</p>' + ui('Summary from a secondary quotation') +
      ' · ' + link(source.indirect.url,r.locator,h(source.indirect.title)) + '<br>';
  }
  if (r.paragraph_id) {
    const passage = (history ? 'siku.html' : '') + '#' + entry.id + '-passage';
    content += '<a href="' + passage + '">' + ui('Corresponding passage') + '</a>';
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
  panel.innerHTML = '<summary><cite class="rw-title">四庫全書總目提要</cite> · <cite class="rw-title">' + h(entry.title) + '</cite></summary>' +
    '<div class="sk-history-body" lang="zh-Hant"><div class="sk-meta">浙本　' + headingLine(entry) +
    '</div><a class="sk-route" href="' + link + '">' + ui('Open in the catalogue') +
    ' ↗</a><div class="sk-meta">' + edition(entry) + '</div>' + yuHTML(entry,true) + bodyHTML(entry) +
    '<a href="' + link + '">《欽定四庫全書總目》 ↗</a><div class="sk-credit">' +
    citation(entry) + '<br>' + ui('Transcribed from the Zhejiang edition on Wikisource. Headings and notes separated. Images not collated.') + '</div></div>';
  layout.querySelector('.corpus-content').before(panel);
  bindScans(panel);
}
