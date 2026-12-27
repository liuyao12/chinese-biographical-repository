import {foldVariants} from './search-variants.js';
import {ui,t} from './i18n.js';
import {loadLuli,watchLuli,citeBiography,bookLabel,byPerson} from './luli.js';
import {escapeHTML as h,properNameHTML} from './core.js';

function linkBiographies(input, output, report) {
  async function update() {
    const term = input.value.trim();
    output.replaceChildren();
    if (!term) return;
    const {find} = await loadLuli();
    if (term !== input.value.trim()) return;
    const q = term.replace(/^(?:清代)?([朱硃]卷|[齒齿][錄录])?履[歷历]$/, '$1');
    const primary = find(q);
    const hits = primary.length ? primary : find(q,'all');
    const groups=byPerson(hits);
    report?.(groups.size);
    if (!groups.size) return;
    const url = 'luli.html?' + new URLSearchParams(primary.length ? {q} : {q,scope:'all'});
    output.innerHTML = '<a class="rw-all" href="' + h(url) + '">' +
      ui('Examination biographies · people matched {count} →',{count:groups.size}) + '</a>' +
      [...groups.values()].slice(0,3).map(([r])=>'<a class="rw-citation" href="' + h(url+'#'+r.id) + '">' +
        properNameHTML(r.label)+' · '+h(bookLabel(r))+' '+citeBiography(r,ui)+'</a>').join('');
  }
  const refresh = () => update().catch(console.error);
  input.addEventListener('input', refresh);
  watchLuli(refresh);
  refresh();
}

// Count rendered rows across the two grids. A paired edition occupies a
// single entry, even when its individual witness links are visible.
function epitaphPreview(section, query) {
  const entries = [...section.querySelectorAll(':scope > ul > li')];
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'epitaph-more';
  button.setAttribute('aria-controls','epitaph-entries');
  section.append(button);
  let expanded = false;
  let firstExtra;
  function refresh() {
    // When searching, the catalogue filter owns visibility for every entry.
    if (query.value.trim() || section.hidden || !section.open || !section.clientWidth) {
      button.hidden = true;
      return;
    }
    for (const entry of entries) entry.hidden = false;
    const rows = new Set();
    firstExtra = entries.findIndex(entry => rows.add(entry.offsetTop).size > 10);
    button.hidden = firstExtra < 0;
    if (button.hidden) return;
    if (!expanded) {
      for (const entry of entries.slice(firstExtra)) entry.hidden = true;
    }
    button.setAttribute('aria-expanded',String(expanded));
    button.innerHTML = ui(expanded ? 'Show fewer' : 'Show more');
  }
  button.addEventListener('click', () => {
    expanded = !expanded;
    refresh();
    if (expanded) entries[firstExtra]?.querySelector('summary, a')?.focus({preventScroll:true});
    else button.scrollIntoView({block:'nearest'});
  });
  section.addEventListener('toggle', refresh, true);
  let width;
  new ResizeObserver(([entry]) => {
    if (width === entry.contentRect.width) return;
    width = entry.contentRect.width;
    refresh();
  }).observe(section);
  return refresh;
}

let installed = false;
export function loadHomeCatalog() {
  if (installed) return;
  installed = true;
  const root = document.getElementById('home-source-catalog');
  const query = document.getElementById('book-query');
  const total = document.getElementById('home-source-total');
  const epitaphs = document.getElementById('home-sources-epitaphs');
  const refreshEpitaphs = epitaphPreview(epitaphs, query);
  const links = [...document.querySelectorAll('.home-topic-links a')];
  const key = link => new URL(link.href).searchParams.get('section');
  let active;
  const groups = [...root.querySelectorAll('.home-source-group')].map(section => ({
    section,
    cards: [...section.querySelectorAll('.home-source-card, li')].map(card => ({
      card,
      versions: card.querySelector('details'),
      terms: [...card.querySelectorAll('a, summary, small, .home-source-author')]
        .flatMap(node => node.dataset.i18n
          ? [node.dataset.i18n,t(node.dataset.i18n,{},'zh-Hant')] : [node.textContent])
        .concat(card.dataset.search || [])
        .map(text => foldVariants(text).toLocaleLowerCase())
    }))
  }));
  const scope = document.querySelector('.rw-scope');
  // The three indexes load independently and count different things.
  let beforeSearch, titles, chapters, biographies;
  function summarize() {
    const parts = [];
    if (titles) parts.push(ui('Catalogue entries · {count}', {count:titles}));
    if (chapters) parts.push(ui('Chapter directory · {count}', {count:chapters}));
    if (biographies) parts.push(ui('People · {people}', {people:biographies}));
    total.innerHTML = !query.value.trim() ? ui('Search across all collections') :
      parts.join(' · ') || ui('No matching works. Try another title or author.');
  }
  function filter() {
    const term = foldVariants(query.value.trim()).toLocaleLowerCase();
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
      section.hidden = !matches || (!term && section.dataset.collection !== active);
      const related = section.querySelector('h2 a');
      if (related) related.hidden = !!term && !section.querySelector('[data-work="w-xintangshu"]:not([hidden])');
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
    scope.hidden = !!term || active !== 'histories';
    for (const link of links) {
      if (!term && key(link) === active) link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    }
    titles = count;
    summarize();
    refreshEpitaphs();
  }
  function navigate(scroll) {
    const section = new URLSearchParams(location.search).get('section');
    const target = document.getElementById('home-sources-' + section);
    active = target?.dataset.collection || (section === 'other' ? 'books' :
      links.some(link => key(link) === section) ? section : 'histories');
    if (section === 'epitaphs') epitaphs.open = true;
    filter();
    if (scroll && section) {
      const destination = target || document.getElementById(section === 'people' ? 'published-people' : 'published-sources');
      if (target || destination.getBoundingClientRect().top > 180) destination.scrollIntoView();
    }
  }
  for (const link of links) link.addEventListener('click',event => {
    if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (query.value) {
      query.value = '';
      query.dispatchEvent(new Event('input'));
    }
    if (location.href !== link.href) history.pushState(null,'',link.href);
    navigate(false);
  });
  window.addEventListener('popstate',() => { if (!location.hash) navigate(false); });
  query.addEventListener('input', () => {
    chapters = biographies = 0;
    filter();
  });
  navigate(true);
  linkBiographies(query,document.getElementById('luli-books'),count => {
    biographies = count;
    summarize();
  });
  linkBiographies(document.getElementById('rw-name'),document.getElementById('luli-people'));
  import('./ren-wen-home.js').then(m => m.connectHome(count => {
    chapters = count;
    summarize();
  })).catch(console.error);
}
