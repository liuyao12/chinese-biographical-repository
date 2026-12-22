import {ui} from './i18n.js';

const sections = [
  ['Research tools', [
    ['shiji.html#category=biao','Shiji tables'],
    ['chancellors.html','Tang chancellor genealogies'],
    ['calendar.html','Historical calendar'],
    ['places.html','Place names']
  ]],
  ['Family studies', [
    ['tang-families.html','Tang family studies'],
    ['collections.html','Family examples'],
    ['portraits.html','Paintings and photographs']
  ]],
  ['Source catalogues', [
    ['inscriptions.html','Excavated inscriptions'],
    ['./?section=epitaphs','Epitaphs'],
    ['siku.html','Catalogue of the Siku Quanshu'],
    ['luli.html','Qing examination biographies']
  ]],
  ['Qing indexes', [
    ['library.html','Qing biographies'],
    ['profiles.html','Qing profiles'],
    ['works.html','Works · 文'],
    ['texts.html','Text structure']
  ]]
];

const menu = document.querySelector('.public-more');
if (menu) {
  const current = location.pathname.split('/').pop();
  menu.querySelector('div').innerHTML = sections.map(([title,links]) =>
    '<section><strong>' + ui(title) + '</strong>' + links.map(([url,key]) =>
      '<a href="' + url + '"' + (current === url ? ' aria-current="page"' : '') + '>' +
      ui(key) + '</a>').join('') + '</section>'
  ).join('') + '<a href="https://github.com/liuyao12/chinese-biographical-repository">' +
    ui('Source and data repository ↗') + '</a>';
  document.addEventListener('click', event => {
    if (!menu.contains(event.target) || event.target.closest('a')) menu.open = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
  menu.addEventListener('focusout', event => {
    if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false;
  });
}
