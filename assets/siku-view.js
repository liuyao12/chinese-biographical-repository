import {foldVariants} from './search-variants.js';
import {escapeHTML as h} from './core.js';
import {ui} from './i18n.js';
import {catalogue, historyURL, bodyHTML, noteHTML, citation, edition, headingLine, yuHTML, bindScans} from './siku.js';

const el = id => document.getElementById(id);
const directory = el('sk-directory'), side = el('sk-side'), list = el('sk-list');
const compact = matchMedia('(max-width: 950px)');
function fit() { directory.open = side.open = !compact.matches; }
fit();
compact.addEventListener('change', fit);

function row(entry) {
  const href = historyURL(entry);
  const name = entry.kind==='notice' ? '<cite class="rw-title">'+h(entry.title)+'</cite>' : h(entry.title);
  const title = href ? '<a href="' + h(href) + '">' + name + '</a>' : name;
  const line = entry.kind === 'heading' ? h(entry.volume.title) : headingLine(entry);
  return '<section id="' + entry.id + '" class="sk-unit sk-' + entry.kind + '">' +
    '<div class="sk-sticky"><div class="sk-meta">' + line + '</div>' +
    '<h2>' + title + '<small>' + edition(entry) + '</small></h2></div>' + bodyHTML(entry,true) + '</section>';
}

function start({entries,endings}) {
  bindScans(side);
  const stream = el('sk-text');
  stream.innerHTML = entries.map(row).join('');
  let volume;
  list.innerHTML = entries.map(e => {
    const label = volume === e.volume ? '' : '<b>' + h(e.volume.title) + '</b>';
    volume = e.volume;
    return label + '<a class="sk-' + e.kind + '" href="#' + e.id + '">' + h(e.title) + '</a>';
  }).join('');
  const links = [...list.querySelectorAll('a')];
  const sections = entries.map(e => el(e.id));
  el('sk-search').addEventListener('input', event => {
    const term = foldVariants(event.target.value.trim()).replace(/^卷0*/, '');
    links.forEach((a,i) => {
      const e = entries[i];
      a.hidden = ![e.title,e.heading,e.volume.title,e.volume.book_id.slice(-3),e.copy,e.group]
        .some(x => x && foldVariants(x).includes(term));
    });
    for (const b of list.querySelectorAll('b')) {
      let sibling = b.nextElementSibling;
      while (sibling?.hidden) sibling = sibling.nextElementSibling;
      b.hidden = sibling?.tagName !== 'A';
    }
    el('sk-empty').hidden = links.some(a => !a.hidden);
  });

  let current = -1, lastGroup;
  function select(i) {
    if (current === i) return;
    links[current]?.removeAttribute('aria-current');
    current = i;
    const entry = entries[i], a = links[i];
    a.setAttribute('aria-current','location');
    if (!compact.matches && !a.hidden) {
      const rect = a.getBoundingClientRect(), bounds = list.getBoundingClientRect();
      if (rect.top < bounds.top || rect.bottom > bounds.bottom)
        list.scrollTop += rect.top - bounds.top - bounds.height / 3;
    }
    const notes = noteHTML(entry);
    const connected = historyURL(entry);
    const related = entry.title === '史記' ?
      '<p><a href="https://zh.wikisource.org/w/index.php?oldid=13116708" target="_blank" rel="noopener">文淵閣 · ' +
      ui('Prefatory notice') + ' ↗</a></p>' : '';
    const info = el('sk-notes');
    info.innerHTML = '<h3>' + h(entry.title) + '</h3>' +
      (connected ? '<a class="sk-route" href="' + h(connected) + '">' + ui('Read the history') + ' ↗</a>' : '') +
      related + yuHTML(entry) + (notes ? '<h4>維基文庫 · ' + ui('Textual notes') + '</h4>' + notes : '') +
      '<div class="sk-credit">' + citation(entry) + '<p>' +
      ui('Transcribed from the Zhejiang edition on Wikisource. Headings and notes separated. Images not collated.') + '</p></div>';
    info.scrollTop = 0;
    if (entry.group !== lastGroup) {
      lastGroup = entry.group;
      const closing = endings.get(entry.group);
      el('sk-close').innerHTML = closing ? '<a href="#' + closing.id + '">' +
        ui('Section close') + ' · ' + h(entry.group) + ' ↓</a>' +
        closing.paragraphs.map(p => '<p>' + h(p.text) + '</p>').join('') : '';
      el('sk-close').scrollTop = 0;
    }
  }

  function track() {
    // The last heading at the top belongs to the active entry.
    let low=0, high=sections.length;
    while (low+1<high) {
      const middle = Math.floor((low+high)/2);
      if (sections[middle].getBoundingClientRect().top <= (compact.matches ? 52 : 12)) low = middle;
      else high = middle;
    }
    select(low);
  }
  function jump() {
    document.querySelector('.sk-fragment')?.classList.remove('sk-fragment');
    const id = location.hash.slice(1);
    if (!id) { track(); return; }
    const paragraph = el(id);
    if (paragraph?.matches('.sk-unit p')) {
      paragraph.scrollIntoView();
      select(sections.indexOf(paragraph.closest('section')));
      return;
    }
    const i = entries.findIndex(e => e.id === id || id.startsWith(e.id + '-'));
    if (i < 0) return;
    const annotation = /-(n\d+|yu)$/.test(id);
    if (compact.matches) {directory.open = false; side.open = annotation;}
    else if (annotation) side.open = true;
    select(i);
    const target = el(id);
    if (!target) return;
    // A fragment may predate the asynchronously inserted text on a direct visit.
    target.classList.add('sk-fragment');
    if (target.closest('#sk-notes')) {
      const sectionTop = sections[i].getBoundingClientRect().top;
      if (sectionTop > (compact.matches ? 52 : 12) || sections[i].getBoundingClientRect().bottom < 0)
        sections[i].scrollIntoView();
      const box = el('sk-notes');
      box.scrollTop += target.getBoundingClientRect().top - box.getBoundingClientRect().top - 8;
    } else if (target.matches('.sk-anchor, .sk-mark')) {
      const top = sections[i].getBoundingClientRect().top;
      const targetTop = target.getBoundingClientRect().top;
      const offset = compact.matches ? 46 : 0;
      window.scrollBy(0, Math.max(top - offset, targetTop - offset - 190));
    } else target.scrollIntoView();
  }
  window.addEventListener('hashchange',jump);
  document.addEventListener('click',event => {
    const a = event.target.closest('a[href^="#"]');
    if (!a) return;
    if (a.hash === location.hash) {event.preventDefault();jump();}
  });
  window.addEventListener('scroll',track,{passive:true});
  window.addEventListener('resize',track);
  jump();
}
catalogue().then(start).catch(error => {
  console.error(error);
  el('sk-text').innerHTML = '<p role="alert">' + ui('Catalogue text unavailable') + '</p>';
});
