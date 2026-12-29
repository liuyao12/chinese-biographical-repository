import {escapeHTML as h} from './core.js';
import {ui} from './i18n.js';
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

function render() {
  const key = location.hash.slice(1) || studies[0].unit;
  const study = studies.find(s => s.unit === key);
  for (const link of nav.children) {
    if (link.hash === '#' + key) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  }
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
  </a>`).join('');
window.addEventListener('hashchange', () => {
  render();
  article.focus({preventScroll:true});
  window.scrollTo(0, 0);
});
render();
