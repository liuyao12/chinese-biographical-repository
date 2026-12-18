import {ui} from './i18n.js';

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
    cards: [...section.querySelectorAll('[data-work], [data-source]')].map(card => ({
      card,
      terms: [card.querySelector('a').textContent, card.querySelector('.home-source-author, small').textContent]
        .map(value => value.toLocaleLowerCase())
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
      for (const {card, terms} of cards) {
        card.hidden = !allEpitaphs && !terms.some(value => value.includes(term));
        if (!card.hidden) matches++;
      }
      section.hidden = !matches;
      if (section === epitaphs) {
        if (term) section.open = matches > 0;
        else if (beforeSearch !== undefined) {
          section.open = beforeSearch;
          beforeSearch = undefined;
        }
        section.querySelector('summary small').innerHTML = ui('{count} entries', {count:matches});
      }
      count += matches;
    }
    total.innerHTML = count ? ui('{count} entries', {count}) : ui('No matching works. Try another title or author.');
  }
  query.addEventListener('input', filter);
  filter();
  if (section) (document.getElementById('published-' + section) ||
    document.getElementById('home-sources-' + section))?.scrollIntoView();
  import('./ren-wen-home.js').then(m => m.connectHome()).catch(console.error);
}
