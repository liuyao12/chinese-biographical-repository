import {foldVariants} from './search-variants.js';
import {escapeHTML as h,properNameHTML} from './core.js';
import {ui} from './i18n.js';
import {chapterPeople, peopleIndex, personSources} from './ren-wen-links.js';
import {sourcePassageURL} from './corpus-reader.js';
import {revealSourceTarget} from './reading-layout.js';
import {timelineURL} from './cbr-family-timeline.js';

function disclosure(title, filter, render) {
  const box = document.createElement('details');
  box.className = 'rw-xrefs';
  box.innerHTML = '<summary>' + title + '</summary><label>' + ui(filter) +
    '<input type="search" autocomplete="off"></label><div class="rw-scroll"></div>';
  const input = box.querySelector('input'), list = box.querySelector('.rw-scroll');
  function update() {
    if (!box.open) return;
    list.innerHTML = render(foldVariants(input.value.trim())) || ui('No matching entries.');
    list.scrollTop = 0;
  }
  box.addEventListener('toggle',update);
  input.addEventListener('input',update);
  return {box, update};
}

function numberedLinks(rows) {
  if (rows.length < 2) return '';
  return '<details><summary>' + ui('{count} locations',{count:rows.length}) + '</summary>' +
    rows.map(({url,id},index) => '<a href="' + h(url) + '" title="' + h(id) + '">' +
      (index + 1) + '</a>').join('') + '</details>';
}

export function linkSources(nav, person) {
  const groups = new Map();
  for (const row of personSources(person)) {
    const key = row.witness;
    if (!groups.has(key)) groups.set(key,[]);
    groups.get(key).push(row);
  }
  if (!groups.size) return;
  const {box} = disclosure(ui('Texts mentioning this person · {count}',{count:groups.size}), 'Filter by source or passage ID', query => {
    return [...groups.values()].map(group => {
      const matches = group.filter(row => [row.title,row.id,row.work].some(s => s && foldVariants(s).includes(query)));
      if (!matches.length) return '';
      const first = matches[0];
      const title = (first.work === 'w-shiji' && !first.title.includes('史記') ? '《史記》' : '') + first.title;
      return '<div class="rw-reference"><a href="' + h(first.url) + '">' + h(title) + '</a>' +
        numberedLinks(matches) + '</div>';
    }).join('');
  });
  nav.after(box);
}

export function linkChapter(root, chapter, paragraphs) {
  const article = root.querySelector('article.corpus-text');
  const rows = chapterPeople(paragraphs);
  const route = row => sourcePassageURL({work_id:chapter.work_id,book_id:chapter.book_id,
    chapter_id:chapter.id,...row});
  const anchor = document.createElement('div');
  anchor.className = 'rw-reader-links';
  article.before(anchor);
  // A repeated click on the currently addressed passage does not fire hashchange.
  anchor.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (link?.href === location.href && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
      event.preventDefault();
      revealSourceTarget(root,chapter,new URLSearchParams(location.hash.slice(1)));
    }
  });
  let labels;
  const {box,update} = disclosure(ui('People in this chapter · {count}',{count:rows.length}),
    'Find a person or name in the text', query => {
      return rows.map(row => {
        const entry = labels?.get(row.id);
        const forms = [...row.forms];
        const label = entry?.label || forms[0];
        if (![...forms,...(entry?.names || []),row.id].some(s => foldVariants(s).includes(query))) return '';
        const locations = row.mentions.map(ref => ({url:route(ref),id:ref.mention_id}));
        const first = document.getElementById(locations[0].id);
        const profile = first?.getAttribute('href') || 'person.html#' + encodeURIComponent(row.id);
        return '<div class="rw-reference"><a class="rw-profile" href="' + h(profile) + '">' + h(label) +
          '</a><small>' + forms.filter(x => x !== label).map(properNameHTML).join('、') + '</small>' +
          '<a href="' + h(timelineURL(row.id)) + '">' + ui('Family timeline') + '</a>' +
          '<a href="' + h(locations[0].url) + '">' + ui('In text') + ' ↓</a>' +
          numberedLinks(locations) + '</div>';
      }).join('');
    });
  box.addEventListener('toggle', async () => {
    if (!box.open || labels) return;
    try { labels = await peopleIndex(); } catch { return; }
    if (box.isConnected) update();
  });
  const search = disclosure(ui('Search this chapter'),'Exact words in this text', query => {
    if (!query) return ui('Enter words to see the matching passages.');
    const matches = [];
    for (const p of paragraphs) {
      const i = foldVariants(p.text).indexOf(query);
      if (i < 0) continue;
      const before = Array.from(p.text.slice(0,i)).slice(-14).join('');
      const after = Array.from(p.text.slice(i+query.length)).slice(0,18).join('');
      matches.push('<a href="' + h(route({paragraph_id:p.id})) + '">' + h(before) +
        '<mark>' + h(p.text.slice(i,i+query.length)) + '</mark>' + h(after) + '</a>');
    }
    return matches.length ? ui('{count} matching passages',{count:matches.length}) + matches.join('') : '';
  });
  for (const [active,other] of [[box,search.box],[search.box,box]]) {
    active.addEventListener('toggle', () => { if (active.open) other.open = false; });
  }
  anchor.append(box,search.box);
}
