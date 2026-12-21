import {ui} from './i18n.js';
import {loadLuli,watchLuli,citeBiography,byPerson} from './luli.js';
import {escapeHTML as h} from './core.js';

function linkBiographies(input, output, total) {
  async function update() {
    const term = input.value.trim();
    output.replaceChildren();
    if (!term) return;
    const {find} = await loadLuli();
    if (term !== input.value.trim()) return;
    const q = term.replace(/^(?:清代)?([朱硃]卷|[齒齿][錄录])?履[歷历]$/, '$1');
    const primary = find(q);
    const hits = primary.length ? primary : find(q,'all');
    if (!hits.length) return;
    const groups=byPerson(hits);
    const url = 'luli.html?' + new URLSearchParams(primary.length ? {q} : {q,scope:'all'});
    output.innerHTML = '<a class="rw-all" href="' + h(url) + '">' +
      ui('Examination biographies · people matched {count} →',{count:groups.size}) + '</a>' +
      [...groups.values()].slice(0,3).map(([r])=>'<a class="rw-citation" href="' + h(url+'#'+r.id) + '">' +
        h(r.label)+' · 《'+h(r.book)+'》 '+citeBiography(r,ui)+'</a>').join('');
    if (total && !document.querySelector('.home-source-group:not([hidden]), #rw-chapters a')) {
      total.innerHTML = ui('People · {people}',{people:groups.size});
    }
  }
  const refresh = () => update().catch(console.error);
  input.addEventListener('input', refresh);
  watchLuli(refresh);
  refresh();
}

let installed = false;
export function loadHomeCatalog() {
  if (installed) return;
  installed = true;
  const root = document.getElementById('home-source-catalog');
  const query = document.getElementById('book-query');
  const total = document.getElementById('home-source-total');
  const epitaphs = document.getElementById('home-sources-epitaphs');
  const section = new URLSearchParams(location.search).get('section');
  if (epitaphs && section === 'epitaphs') epitaphs.open = true;
  const groups = [...root.querySelectorAll('.home-source-group')].map(section => ({
    section,
    cards: [...section.querySelectorAll('.home-source-card, li')].map(card => ({
      card,
      versions: card.querySelector('details'),
      terms: [...card.querySelectorAll('a, summary, small, .home-source-author')]
        .map(node => node.textContent.toLocaleLowerCase())
    }))
  }));
  let beforeSearch;
  function filter() {
    const term = query.value.trim().toLocaleLowerCase();
    if (term && beforeSearch === undefined) beforeSearch = epitaphs?.open;
    let count = 0;
    for (const {section, cards} of groups) {
      let matches = 0;
      const allEpitaphs = section === epitaphs && ['墓誌','墓志','epitaph','epitaphs'].includes(term);
      for (const item of cards) {
        const {card, terms, versions} = item;
        card.hidden = !allEpitaphs && !terms.some(value => value.includes(term));
        if (versions && term && !allEpitaphs && !card.hidden) {
          item.wasOpen ??= versions.open;
          versions.open = true;
        } else if (versions && item.wasOpen !== undefined) {
          versions.open = item.wasOpen;
          delete item.wasOpen;
        }
        if (!card.hidden) matches++;
      }
      section.hidden = !matches;
      if (section === epitaphs) {
        if (term) section.open = matches > 0;
        else if (beforeSearch !== undefined) {
          section.open = beforeSearch;
          beforeSearch = undefined;
        }
        section.querySelector(':scope > summary small').innerHTML = ui('{count} entries', {count:matches});
      }
      count += matches;
    }
    total.innerHTML = count ? ui('{count} entries', {count}) : ui('No matching works. Try another title or author.');
  }
  query.addEventListener('input', filter);
  filter();
  linkBiographies(query,document.getElementById('luli-books'),total);
  linkBiographies(document.getElementById('rw-name'),document.getElementById('luli-people'));
  if (section) (document.getElementById('published-' + section) ||
    document.getElementById('home-sources-' + section))?.scrollIntoView();
  import('./ren-wen-home.js').then(m => m.connectHome()).catch(console.error);
}
