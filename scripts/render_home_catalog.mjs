import {readFileSync, readdirSync} from 'node:fs';
import {groupWorks, workURL} from '../assets/corpus-discovery.js';
import {escapeHTML as h, properNameHTML, safeURL} from '../assets/core.js';
import {ui} from '../assets/i18n.js';
import {epitaphTexts, versionLabels} from './epitaph_texts.mjs';

// Earlier received texts and inventory-only finds have no corpus reader route.
// Reference their existing witnesses without copying any transcription.
function additionalEpitaphs() {
  const sources = new URL('../sources/', import.meta.url);
  const entries = [];
  for (const name of readdirSync(sources).sort()) {
    if (!name.endsWith('.json')) continue;
    const source = JSON.parse(readFileSync(new URL(name, sources), 'utf8'));
    if (source.genre !== 'epitaph') continue;
    const href = safeURL(source.witness.permalink);
    if (!href) throw Error('Invalid epitaph link: ' + source.id);
    // Both pieces in this revision of 昌黎先生集 have title-based section anchors.
    const link = source.witness.revision_id === 1614621 ? href + '#' + encodeURIComponent(source.title) : href;
    entries.push({id:source.id, title:source.title, genre:source.genre, href:link,
      author:source.authors.join('、'), collection:source.bibliography.work});
  }
  const inventory = new URL('../source-evidence/excavated-inscriptions/inventory.json', import.meta.url);
  for (const row of JSON.parse(readFileSync(inventory, 'utf8')).witnesses) {
    if (row.status === 'catalogued' && /[墓壙][誌志]/.test(row.title)) {
      entries.push({id:row.id, title:row.title, catalogueOnly:true,
        href:'inscriptions.html#' + encodeURIComponent(row.id)});
    }
  }
  return entries;
}

function authors(value='') {
  // Credit lines also contain roles and edition notes. Keep those outside the name.
  const [credit,...notes]=value.split('（');
  const names=credit.split(/([、，；])/u).map(part=>{
    const match=part.match(/^(中華民國大總統|傳梁|唐|元|梁)?(\p{Script=Han}{2,}?)(等編|等|編校|編|撰|續|補|注|音義|疏|原本|勘本)?$/u);
    return match ? h(match[1])+properNameHTML(match[2])+h(match[3]) : h(part);
  });
  return names.join('')+notes.map(note=>'（'+h(note)).join('');
}
function epitaphEntry(w) {
  if (!w.witnesses) return `<li ${w.href ? 'data-source' : 'data-work'}="${h(w.id)}">
      <a href="${h(w.href || workURL(w))}">${h(w.title)}${w.collection && !w.chapter_id ? ' ↗' : ''}</a>
      <small>${[authors(w.author||''),h(w.collection)].filter(Boolean).join(' ')}${w.catalogueOnly ? ui('Catalogue only') : ''}</small>
    </li>`;
  return `<li data-epitaph="${h(w.id)}"><details>
      <summary><cite class="rw-title">${h(w.title)}</cite> <small class="version-count">${ui('{count} versions', {count:w.witnesses.length})}</small>
        <small class="version-types">${w.author ? authors(w.author)+' · ' : ''}${w.witnesses.map(v => ui(versionLabels[v.kind])).join(' · ')}</small>
      </summary>
      <div class="epitaph-versions">${w.witnesses.map(v => `<div ${v.local ? 'data-work' : 'data-source'}="${h(v.id)}">
        <a href="${h(v.href)}">${h(v.title)}${v.local ? '' : ' ↗'}</a>
        <small>${h(v.provenance)}</small>${v.kind === 'stone_reported' ? ui('Published comparison · rubbing not checked') : ''}
      </div>`).join('')}</div>
    </details></li>`;
}

function epitaphHTML(group) {
  const registry = new URL('../registry/epitaph-texts.json', import.meta.url);
  const {texts, collected_chapters} = JSON.parse(readFileSync(registry, 'utf8'));
  const chapters = collected_chapters.map(row => ({...row, id:row.chapter_id,
    href:'reader.html#' + new URLSearchParams({work:row.work_id,chapter:row.chapter_id})}));
  const entries = epitaphTexts(group.works.concat(chapters), texts);
  return `<details class="home-source-group" data-collection="records" id="home-sources-epitaphs" open>
    <summary><h2>${ui(group.title)} <small>${ui('{count} entries', {count:entries.length})}</small></h2></summary>
    <p>${ui('Received texts and excavated inscriptions')}</p>
    <ul class="epitaph-highlights">${entries.filter(w => w.witnesses).map(epitaphEntry).join('')}</ul>
    <ul id="epitaph-entries">${entries.filter(w => !w.witnesses).map(epitaphEntry).join('')}</ul>
  </details>`;
}

function catalogueHTML(works) {
  const directory = JSON.parse(readFileSync(new URL('../data/corpus/chapter-directory.json', import.meta.url)));
  const volumes = new Map(directory.works.map(w => [w.work_id, w.books.length]));
  const entries = works.map(w => ({...w, title:w.display_title || w.title, href:undefined}));
  const groups = groupWorks(entries.concat(additionalEpitaphs()));
  return groups.map(group => {
    if (group.key === 'epitaphs') return epitaphHTML(group);
    const single = group.collection === 'records';
    const heading = group.key === 'later'
      ? `<a href="chancellors.html">${ui('Tang chancellor genealogies')} →</a>` : '';
    return `<section class="home-source-group" data-collection="${h(group.collection)}" id="home-sources-${h(group.key)}">
    <h2>${ui(group.title)}${heading}</h2>
    <div class="home-source-grid">${group.works.map(w => `<article class="home-source-card" data-work="${h(w.id)}">
      <h3><a href="${h(workURL(w))}">${single ? '〈'+h(w.title)+'〉' : '《'+h(w.title)+'》'}</a></h3>
      <p class="home-source-author">${authors(w.author || '')}</p>
      <p class="home-source-count">${Number.isInteger(w.reading_unit_count)
        ? (w.reading_unit_count ? ui('{count} units', {count:w.reading_unit_count}) : ui('Directory only'))
        : ui('Browse volume directory →')}</p>${group.collection === 'histories' && volumes.has(w.id) ?
        `<p class="home-volume-count">${ui('{count} volume entries',{count:volumes.get(w.id)})}</p>` : ''}
    </article>`).join('')}</div>
  </section>`;
  }).join('');
}

const manifest = JSON.parse(readFileSync(0, 'utf8'));
process.stdout.write(catalogueHTML(manifest.works));
