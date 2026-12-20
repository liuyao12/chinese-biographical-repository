import {compactYears} from './year-display.js';
import {escapeHTML as h} from './core.js';
import {profileEmblem} from './profile-emblem.js';
import {t} from './i18n.js';

// The seal stays underneath during network failures or blocked external images.
if (typeof document !== 'undefined') document.addEventListener('load', event => {
  const img = event.target;
  if (img.matches?.('.rw-portrait img') && img.naturalWidth) img.classList.add('loaded');
},true);

export function portraitHTML(id, surname, label) {
  const item = profileEmblem(id,surname,label);
  const hint = item.kind === 'surname' ? t('Surname') + ' · ' + surname :
    item.kind === 'label' ? t('Initial from display label') + ' · ' + item.text : t('Surname unrecorded');
  const badge = '<span class="rw-icon"><span class="rw-stamp" data-length="' + Math.min(item.count,5) +
    '">' + Array.from(item.text,c => '<b>' + h(c) + '</b>').join('') + '</span>' +
    (item.image ? '<img alt="" referrerpolicy="no-referrer" src="' + h(item.image) + '" style="' +
      h(item.style) + '">' : '') + '</span>';
  if (!item.image) return '<span class="rw-portrait" title="' + h(hint) +
    '" role="img" aria-label="' + h(hint) + '">' + badge + '</span>';
  const source = item.sources[0];
  return '<a class="rw-portrait" href="' + h(source.url) + '" target="_blank" rel="noopener noreferrer" title="' +
    h(compactYears(source.caption)) + '" aria-label="' + h(compactYears(source.caption)) + '">' + badge +
    '<small>' + h(t({'明人繪':'Ming painting','清人繪':'Qing painting','傳唐人繪':'Attributed to the Tang',
      '晚清攝影':'Late Qing photograph','宋人繪':'Song painting','元人繪':'Yuan painting',
      '十四世紀':'14th century','清同治':'Tongzhi era'}[item.credit] || item.credit)) + ' ↗</small></a>';
}

export function galleryLink(id) {
  const count = profileEmblem(id).sources.length;
  return count ? '<a href="portraits.html?person=' + encodeURIComponent(id) + '">' +
    h(t('Gallery')) + ' (' + count + ')</a>' : '';
}

export function portraitSources(id) {
  const {sources} = profileEmblem(id);
  if (!sources.length) return '';
  return '<div class="rw-portrait-links"><a href="portraits.html?person=' + encodeURIComponent(id) + '">' +
    h(t('Paintings and photographs')) + ' (' + sources.length + ')</a>' +
    '<details class="rw-portrait-sources"><summary>' + h(t('Portrait sources')) + '</summary>' +
    sources.map(source => '<p><a target="_blank" rel="noopener noreferrer" href="' + h(source.url) +
      '">' + h(compactYears(source.caption)) + ' ↗</a></p>').join('') + '</details></div>';
}
