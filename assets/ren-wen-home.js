import {escapeHTML as h} from './core.js';
import {ui} from './i18n.js';
import {titleFirstLabel} from './jiapu/layout/contextual-dynasty-title.js';
import {searchPeople} from './corpus-discovery.js';
import {loadVolumeDirectory} from './volume-directory.js';
import {indexHeadings} from './dynastic-headings.js';
import {chapterMatches, peopleIndex, personSources} from './ren-wen-links.js';

const el = id => document.getElementById(id);
const personLink = id => 'person.html#' + encodeURIComponent(id);
const treeLink = id => 'timeline.html#' + encodeURIComponent(id);

function chapterSearch(report) {
  const input = el('book-query');
  // Single epitaphs already have direct links under the shared heading.
  const epitaphs = new Set([...document.querySelectorAll('#home-sources-epitaphs [data-work]')].map(row => row.dataset.work));
  let directory;
  async function find() {
    const term = input.value.trim();
    const output = el('rw-chapters');
    output.replaceChildren();
    if (!term) return;
    directory ||= loadVolumeDirectory().then(({works}) => {
      indexHeadings(works);
      return works.filter(work => !epitaphs.has(work.work_id));
    });
    const matches = chapterMatches(await directory,term);
    if (input.value.trim() !== term) return;
    report(matches.length);
    output.innerHTML = matches.length ? '<h3>' + ui('Chapter directory · {count}',{count:matches.length}) +
      '</h3><div class="rw-scroll">' + matches.map(m => '<a href="' + h(m.url) + '">《' +
        h(m.title) + (m.chapter ? '・'+h(m.chapter) : '') + '》 ' + h(m.volume) + '</a>').join('') + '</div>' : '';
  }
  input.addEventListener('input',find);
  if (input.value) void find();
}

export function connectHome(reportChapters) {
  chapterSearch(reportChapters);
  const input = el('rw-name'), panel = el('rw-concordance'), output = el('rw-witnesses');
  const examples = panel.querySelectorAll('[data-person]');
  const mobile = matchMedia('(max-width:760px)');
  panel.open = !mobile.matches;
  let selected, people;
  async function show(id) {
    selected = id;
    for (const button of examples) button.setAttribute('aria-pressed',String(button.dataset.person === id));
    output.innerHTML = ui('Loading sources…');
    try {
      const response = await fetch('data/corpus/profiles/' + encodeURIComponent(id) + '.json');
      if (!response.ok) throw Error();
      const person = await response.json();
      if (selected !== id) return;
      if (person.id !== id) throw Error();
      const groups = new Map();
      for (const row of personSources(person)) {
        if (!groups.has(row.witness)) groups.set(row.witness,row);
      }
      const sources = [...groups.values()].slice(0,6).map(row =>
        '<a class="rw-citation" href="' + h(row.url) + '">' + h(row.title) + '</a>');
      output.innerHTML = '<div class="rw-identity"><a href="' + personLink(id) + '">' + h(titleFirstLabel(person.label)) + '</a>' +
        '<a href="' + treeLink(id) + '">' + ui('Family timeline') + ' ↗</a></div>' +
        '<small>CBR ' + h(id) + '</small>' + sources.join('') +
        '<a class="rw-all" href="' + personLink(id) + '">' + ui('Full profile and sources →') + '</a>';
    } catch {
      if (selected === id) output.innerHTML = '<a href="' + personLink(id) + '">' + ui('Open full profile page →') + '</a>';
    }
  }
  function search() {
    const term = input.value.trim();
    const results = el('rw-people');
    if (!term) { results.replaceChildren(); return; }
    if (!people) { results.innerHTML = ui('Loading sources…'); return; }
    const rows = searchPeople(people,term);
    const items = rows.slice(0,7).map(row => '<div class="rw-match"><a href="' + personLink(row.id) + '">' +
      '<span class="rw-proper">'+h(titleFirstLabel(row.label)) + '</span><small>' + h(row.id) + '</small></a><button type="button" data-person="' +
      h(row.id) + '">' + ui('Sources') + ' ↓</button></div>');
    results.innerHTML = items.join('') + '<a class="rw-all" href="cbr.html?' + h(new URLSearchParams({q:term}).toString()) +
      '">' + ui('Person index · {count} matches →',{count:rows.length}) + '</a>';
  }
  input.addEventListener('input',search);
  peopleIndex().then(index => {
    people = [...index.values()];
    el('rw-population').innerHTML = ui('{count} people',{count:people.length.toLocaleString('en-US')}) + ' ↗';
    search();
  }).catch(() => {
    input.removeEventListener('input',search);
    el('rw-people').innerHTML = ui('The index could not be loaded. Please reload.');
  });
  el('published-people').addEventListener('click',event => {
    const button = event.target.closest('button[data-person]');
    if (!button) return;
    panel.open = true;
    void show(button.dataset.person);
    if (!panel.contains(button)) panel.scrollIntoView({block:'nearest'});
  });
  panel.addEventListener('toggle', () => { if (panel.open && !selected) void show(examples[0].dataset.person); });
  if (panel.open) void show(examples[0].dataset.person);
}
