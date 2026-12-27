import {foldVariants} from './search-variants.js';
import {compactYears} from './year-display.js';
import {escapeHTML as h} from './core.js';
import {t,ui} from './i18n.js';

export function subjects(r) {
  return r.person ? [r,...(r.others || [])] : [];
}
export function selectImages(rows, {person,kind,group,search}) {
  const terms = foldVariants(search || '').trim().toLowerCase().split(/\s+/);
  return rows.filter(r => {
    if (group && group !== r.group) return false;
    if (kind && (kind === 'linked' ? !r.person : kind !== r.kind)) return false;
    if (person && !subjects(r).some(p => p.person === person)) return false;
    const text = foldVariants([r.group,r.title,r.date,r.artist,r.accession,r.file,r.id,
      ...subjects(r).flatMap(p => [p.person,p.label])].join(' ')).toLowerCase();
    return terms.every(term => text.includes(term));
  });
}

function profileLink(p) {
  const url = (p.person.startsWith('person-') ? 'profiles' : 'person') + '.html#' + encodeURIComponent(p.person);
  return '<a href="' + h(url) + '">' + h(p.label) + '</a>';
}
function srcLink(url,label) {
  return '<a target="_blank" rel="noopener noreferrer" href="' + h(url) + '">' + h(label) + ' ↗</a>';
}
function description(row,full=false) {
  const links = subjects(row).map(profileLink);
  if (row.museum) links.push(srcLink(row.museum,t('Museum')));
  if (row.file) links.push(srcLink('https://commons.wikimedia.org/?curid='+row.id,'Commons'));
  links.push(srcLink(row.url,t('Full image')));
  return '<small>' + h(row.group) + (row.date ? ' · ' + h(compactYears(row.date)) : '') + '</small>' +
    '<h2>' + h(row.title) + '</h2>' +
    '<p>' + h([row.artist,row.accession,row.license].filter(Boolean).join(' · ')) + '</p>' +
    (row.note ? '<p>' + h(row.note) + '</p>' : '') +
    (full && row.file ? '<p>' + h(row.file) + ' · Commons ' + row.id + '</p>' : '') +
    '<div class="links">' + links.join('') + '</div>';
}

async function gallery() {
  const el = id => document.getElementById(id);
  const response = await fetch('data/portraits.json');
  if (!response.ok) throw Error('Missing catalogue');
  const rows = await response.json();
  const params = new URLSearchParams(location.search);
  let person = params.get('person');
  const kinds = el('kind'), search = el('search'), groups = el('group');
  groups.innerHTML = '<option value="" data-i18n="All collections">' + h(t('All collections')) + '</option>' +
    Array.from(new Set(rows.map(r=>r.group)),g=>'<option>'+h(g)+'</option>').join('');
  for (const input of [kinds,groups,search]) input.value = params.get(input.id) || '';
  const photos = rows.filter(r=>r.kind==='photo').length;
  el('totals').innerHTML = ui('{paintings} paintings · {photos} late Qing photographs',
    {paintings:rows.length-photos,photos});
  const dialog = document.querySelector('dialog');
  const size = 12;
  let page = Math.max(1,Number.parseInt(params.get('page'),10)||1);
  const cards = el('cards');
  function render() {
    const filters = {person,group:groups.value,kind:kinds.value,search:search.value};
    const matches = selectImages(rows,filters);
    const pages = Math.max(1,Math.ceil(matches.length/size));
    page = Math.min(pages,page);
    const params = new URLSearchParams();
    for (const [key,value] of Object.entries(filters)) if (value) params.set(key,value);
    if (page > 1) params.set('page',String(page));
    history.replaceState(null,'',location.pathname + (params.size ? '?' + params : ''));
    el('status').innerHTML = ui('{count} images · {page} / {pages}',{count:matches.length,page,pages});
    el('previous').disabled = page <= 1;
    el('next').disabled = page >= pages;
    el('focus').hidden = !person;
    const who = person && rows.flatMap(subjects).find(p => p.person===person);
    el('focus').innerHTML = who ? profileLink(who) : '';
    const subset = matches.slice((page-1)*size,page*size);
    cards.innerHTML = subset.map((r,i)=>'<article><button type="button" class="plate" data-index="'+i+
      '"><img loading="lazy" referrerpolicy="no-referrer" src="'+h(r.preview)+'" alt="'+h(r.title)+
      '"></button>'+description(r)+'</article>').join('');
    cards.onclick = e => {
      const button = e.target.closest('.plate');
      if (!button) return;
      const r = subset[Number(button.dataset.index)];
      el('view').innerHTML = '<img alt="'+h(r.title)+'" src="'+h(r.preview)+'">'+description(r,true);
      dialog.showModal();
    };
  }
  for (const control of [kinds,search,groups]) control.addEventListener('input',()=>{page=1;render()});
  el('reset').onclick = ()=>{person=null;kinds.value=groups.value=search.value='';page=1;render()};
  el('previous').onclick = ()=>{page--;render()};
  el('next').onclick = ()=>{page++;render()};
  window.addEventListener('renwen:languagechange',render);
  render();
}
if (typeof document !== 'undefined' && document.getElementById('cards')) {
  document.addEventListener('error',e=>{
    if (e.target.matches?.('img')) e.target.replaceWith(document.createTextNode(t('Image unavailable · see source')));
  },true);
  gallery().catch(()=>{document.getElementById('status').textContent=t('Catalogue unavailable')});
}
