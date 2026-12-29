import {escapeHTML as h} from './core.js';
import {t, ui} from './i18n.js';
import song from './song-minister-data.js';
import {fixed, load, range} from './tang-witness.js';
import {sourcePassageURL} from './corpus-reader.js';
import data from './minister-data.js';

const {sources, studies} = data;
const nav = document.querySelector('nav');
const article = document.querySelector('article');
const requests = new Map();

function passage(chapter_id, paragraph_id) {
  return h(sourcePassageURL({...sources[chapter_id], chapter_id, paragraph_id}));
}

async function loadChapter(cid) {
  const source = sources[cid];
  const response = await fetch(source.path);
  if (!response.ok) throw Error(cid);
  const d = await response.json();
  if (d.id !== cid || d.source.revision_id !== source.revision_id ||
      d.source_id !== source.source_id || d.text_sha256 !== source.text_sha256) throw Error(cid);
  return new Map(d.paragraphs.map(p => [p.id, p.text]));
}

async function quote(node, ref) {
  const cid = ref.chapter_id;
  try {
    if (!requests.has(cid)) requests.set(cid, loadChapter(cid));
    const paragraphs = await requests.get(cid);
    const text = Array.from(paragraphs.get(ref.paragraph_id)).slice(ref.start, ref.end).join('');
    const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    const digest = Array.from(new Uint8Array(bytes), n => n.toString(16).padStart(2, '0')).join('');
    if (digest !== ref.sha256) throw Error(cid);
    node.textContent = text;
  } catch {
    requests.delete(cid);
    node.innerHTML = ui('This quotation could not be verified. Open the passage to check it.');
  }
}

function evidence(ref) {
  const source = sources[ref.chapter_id];
  return `<figure>
    <blockquote lang="zh-Hant">…</blockquote>
    <figcaption><a href="${passage(ref.chapter_id, ref.paragraph_id)}">
      <span lang="zh-Hant">${h(source.title)}</span> · ${ui('Read in context')} ↗</a>
      <a href="https://zh.wikisource.org/w/index.php?oldid=${encodeURIComponent(ref.revision_id)}">${ui('Fixed revision')} ${h(ref.revision_id)}</a>
    </figcaption>
  </figure>`;
}

const songEntries = [...song.roster, ...song.extra];
const songYears = new Map(song.annual.map(([year,v,i])=>[year, v+':'+i]));
const songKey = r => r === song.roster[0] ? 'song' : 'song-'+encodeURIComponent(r.name);

function songPassage(v, start, end=start) {
  const source = song.volumes['S'+v];
  const label = v+':'+start+(start===end ? '' : '–'+end);
  return '<details data-volume="'+v+'" data-start="'+start+'" data-end="'+end+'">'+
    '<summary>'+label+'</summary><a href="'+fixed(source)+'" target="_blank" rel="noopener noreferrer">'+
    ui('Fixed revision')+' '+source.revision+' ↗</a><div>…</div></details>';
}

function songRefs(refs) {
  return refs.map(ref=>songPassage(...ref.split(':').map(Number))).join('');
}

function showSong(row) {
  const study = row.study;
  const candidates = row.attached ? [row.attached] : row.candidates;
  const group = (title, entries) => '<optgroup label="'+h(t(title))+'">'+entries.map(r=>
    '<option lang="zh-Hant" value="'+songKey(r)+'"'+(r===row?' selected':'')+'>'+
    h(r.name)+(r.study?'　✓':'')+'</option>').join('')+'</optgroup>';
  article.className = 'song-study';
  article.innerHTML = '<div class="eyebrow">'+ui('Song chancellors by year')+' · '+
    ui('{entries} names in the annual lists · {read} biographies studied',
      {entries:song.roster.length,read:songEntries.filter(r=>r.study).length})+'</div>'+
    '<select class="song-select" data-i18n-aria-label="Song chancellors by year">'+
      group('Annual lists',song.roster)+group('Additional cases',song.extra)+'</select>'+
    '<h2 lang="zh-Hant">'+h(row.name)+'</h2>'+
    (candidates.length?'<div>'+ui('Candidate biographical volumes')+' · '+candidates.join(' · ')+'</div>':'')+
    (row.note?'<p lang="zh-Hant">'+h(row.note)+'</p>':'')+
    (row.years.length?'<details><summary>'+ui('Years listed, not terms of office')+' · '+
      row.years.join(' · ')+'</summary>'+songRefs(row.years.map(y=>songYears.get(y)))+'</details>':'')+
    songRefs(row.compare||[])+
    (study?'<div class="links">'+ui('Editorial reading · AI draft')+ui('Open a source by volume and line')+'</div>'+
      study.sections.map(([title,note,refs])=>'<section><h3 lang="zh-Hant">'+h(title)+'</h3>'+
        '<p lang="zh-Hant">'+h(note)+'</p>'+songRefs(refs.split(' '))+'</section>').join('')+
      '<section><h3>'+ui('Biography, family and commentary')+'</h3>'+
      songPassage(study.volume,...study.span)+songPassage(study.volume,...study.family)+
      songPassage(study.volume,study.comment)+'</section>'+
      '<section><h3>'+ui('Research notes')+'</h3>'+study.sources.map(id=>{
        const [title,url,note] = song.research[id];
        return '<p lang="zh-Hant"><a href="'+h(url)+'" target="_blank" rel="noopener noreferrer">'+h(title)+' ↗</a>　'+h(note)+'</p>';
      }).join('')+'</section>':'<p>'+ui('Awaiting study')+'</p>')+
    '<footer>'+ui('Transcriptions by Wikisource contributors. Revision links accompany each passage.')+
    ' <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></footer>';
  article.querySelector('select').onchange = e=>{ location.hash=e.target.value; };
  for (const panel of article.querySelectorAll('details[data-volume]')) {
    panel.ontoggle = async ()=>{
      if (!panel.open || panel.dataset.loaded) return;
      const {volume,start,end} = panel.dataset;
      const box = panel.querySelector('div');
      try {
        const lines = await load(song.volumes['S'+volume]);
        box.innerHTML = range(lines, Number(start), Number(end));
        panel.dataset.loaded = 'yes';
      } catch {
        box.innerHTML = ui('Source text could not be loaded.');
      }
    };
  }
}

function render() {
  const key = location.hash.slice(1) || studies[0].unit;
  const study = studies.find(s => s.unit === key);
  for (const link of nav.children) {
    if (link.hash === '#' + key) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  }
  article.className = '';
  const songRow = songEntries.find(r=>songKey(r)===key);
  if (songRow) return showSong(songRow);
  if (!study) {
    article.innerHTML = ui('No matching reading.');
    return;
  }
  const {chapter, start, name, office, person, label, focus_role, cell_id, findings, kind} = study;
  article.innerHTML = `<div class="eyebrow">
      <a href="${passage(chapter, start)}" lang="zh-Hant">${h(sources[chapter].title)} ↗</a>
      · ${ui(kind === 'biography' ? 'Full biography read' : 'Biography excerpt')}
    </div>
    <h2 lang="zh-Hant">${h(name)} <small>${h(office)}</small></h2>
    <div class="links">
      <a href="person.html#${encodeURIComponent(person)}">${ui(focus_role === 'father' ? 'Father’s CBR profile' : 'CBR profile')} · <span lang="zh-Hant">${h(label)}</span></a>
      ${cell_id ? `<a href="chancellors.html#cell=${encodeURIComponent(cell_id)}">${ui('Source cell')} ↗</a>` : ''}
    </div>
    ${findings.map(f => `<section lang="zh-Hant">
      <h3>${h(f.title)}</h3>
      <p>${h(f.note)}</p>
      <div class="evidence">${f.evidence.map(evidence).join('')}</div>
    </section>`).join('')}
    <footer>${ui('Open question')}<p lang="zh-Hant">${h(study.unresolved.join(' '))}</p></footer>`;
  const refs = findings.flatMap(f => f.evidence);
  article.querySelectorAll('blockquote').forEach((node, i) => quote(node, refs[i]));
}

nav.innerHTML = studies.map(s => `<a lang="zh-Hant" href="#${encodeURIComponent(s.unit)}">
    ${h(s.name)}<small>${h(sources[s.chapter].title)}</small>
  </a>`).join('') + songEntries.filter(r=>r.study).map(r=>
    '<a lang="zh-Hant" href="#'+songKey(r)+'">'+h(r.name)+'<small>'+ui('Song History')+' · '+r.study.volume+'</small></a>').join('');
window.addEventListener('renwen:languagechange', ()=>{
  const groups = article.querySelectorAll('.song-select optgroup');
  if (groups.length) {
    groups[0].label=t('Annual lists');
    groups[1].label=t('Additional cases');
  }
});
window.addEventListener('hashchange', () => {
  render();
  article.focus({preventScroll:true});
  window.scrollTo(0, 0);
});
render();
