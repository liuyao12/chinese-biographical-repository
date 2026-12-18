import {agePhrase, yearWithCycle, calculatedAge} from './year-display.js';
import {portraitHTML,galleryLink} from './portrait.js';
import {escapeHTML as h} from './core.js';
import {t, ui, getLocale} from './i18n.js';
import {titleFirstLabel} from './jiapu/layout/contextual-dynasty-title.js';
import {timelineURL} from './cbr-family-timeline.js';
import {eventTimeline} from './jiapu-profile-events.js';
import {lifetimeTitle} from './jiapu-as-of.js';
import {vitalDate} from './event-date.js';
import {collectionKeys,jiapuEventIndex} from './jiapu-event-index.js';
import {publishedYear, toTreePerson} from './jiapu/layout/cbr-tree.js';
import {sortSiblingEntries} from './jiapu/layout/sibling-order.js';
import {enableKinOrder, orderedKin, readKinOrder} from './jiapu-kin-order.js';
import {paternalRows} from './jiapu-relationships.js';
import {loadPlaces, placeHTML} from './jiapu-places.js';
import {readLocal} from './jiapu-local-profile.js';

const genders = {male:'Male', female:'Female', unknown:'Gender unknown'};
const titleOf = p => p.title.replace(/^\[([^\]]+)\]/, '$1');
const nameOf = p => (p.surname || (p.firstname === '氏' ? p.hala : '')) + (p.firstname || (p.surname ? '氏' : ''));
export const personLabel = p => [titleOf(p), nameOf(p)].filter(Boolean).join(' ');
const year = value => Number(value) < 0 ? t('{year} BCE', {year:-value}) : value;
const rank = p => p.rank ? '<small>（' + h(p.rank) + '）</small>' : '';
const note = p => p.addendum ? '<em>' + h(p.addendum) + '</em>' : '';
export function displayPerson(person, local = readLocal(person.cbrPersonId)) {
  const p = {...person};
  if (p.addendum === '（' + titleOf(p) + '）') p.addendum = '';
  return Object.assign(p, local);
}
const localPerson = profile => displayPerson(toTreePerson(profile));
const link = (id, label) => '<a href="' + h(timelineURL(id)) + '">' + label + '</a>';

export function relativesHTML(profile, lookup, ready = true) {
  const family = profile.family || {};
  const entries = rows => (rows || []).filter(row => row.id && !row.cycle && !row.unavailable);
  function group(label, rows, key = '') {
    if (!rows.length && !['Birth mother','Spouses','Children'].includes(label)) return '';
    const people = Object.create(null);
    for (const row of rows) {
      const summary = lookup(row.id);
      if (summary) people[row.id] = localPerson(summary);
    }
    const sorted = key === 'children' && rows.every(row => people[row.id])
      ? sortSiblingEntries(rows, people) : rows;
    const indices = new Map(sorted.map((row, i) => [row.id,i]));
    const movable = key && sorted.length > 1 && indices.size === sorted.length;
    const order = movable ? readKinOrder(profile.id,key) : [];
    const cards = orderedKin(sorted, order).map(row => {
      const p = people[row.id];
      const dates = p && (p.bYear || p.dYear) ? h(year(p.bYear) || '?') + '–' + h(year(p.dYear) || '?') : '';
      const fallback = titleFirstLabel(row.label) || row.id;
      const parent = key === 'spouses' && p?.cbrFatherLabel && ['female','male'].includes(p.gender)
        ? '<small class="kin-parent"><u>' + h(p.cbrFatherLabel) + '</u>' + (p.gender === 'female' ? '之女' : '之子') + '</small>' : '';
      const text = p ? '<span><span class="kin-title">' + h(titleOf(p)) + '</span> ' +
        '<span class="kin-name">' + h(nameOf(p)) + rank(p) + '</span>' + note(p) + '</span>' +
        parent + (dates ? '<time>' + dates + '</time>' : '') : h(fallback);
      const link = '<a class="kin-card" data-kin="' + h(row.id) + '" href="' + h(timelineURL(row.id)) + '">' + text + '</a>';
      const controls = ready && movable ? '<button type="button" class="kin-grip" aria-expanded="false" aria-label="' +
        h(t('Reorder {name}',{name:p ? personLabel(p) : fallback})) + '" title="' +
        h(t('Drag to reorder or tap for arrows. Only on this device.')) + '"><span aria-hidden="true">☰</span></button>' +
        '<div class="kin-steps"><button type="button" data-step="-1">↑ ' + ui('Move up') + '</button>' +
        '<button type="button" data-step="1">↓ ' + ui('Move down') + '</button></div>' : '';
      return '<div class="kin-row ' + (p?.gender || 'unknown') + '" data-index="' + indices.get(row.id) + '">' +
        link + controls + '</div>';
    }).join('');
    const reset = ready && movable ? '<button type="button" class="kin-save" hidden>' + ui('Save order') +
      '</button><button type="button" class="kin-reset"' + (order.length ? '' : ' hidden') +
      '>' + ui('Reset order') + '</button>' : '';
    return '<section class="kin-group"' + (ready && movable ? ' data-order="' + key + '"' : '') +
      '><div class="kin-heading"><h3>' + ui(label) + '</h3>' + reset +
      (movable ? '<div role="status" class="kin-status"></div>' : '') + '</div>' +
      '<div class="kin-list">' + (cards || '<div class="kin-empty">' +
      ui(label === 'Birth mother' ? 'Unknown' : 'Not recorded') + '</div>') + '</div></section>';
  }
  const lineage = paternalRows(profile, lookup);
  const depth = lineage[0]?.level || 0;
  const ancestors = lineage.map(({label,rows,level}) => '<div class="kin-level" style="--indent:' +
    ((depth - level) * 24 / Math.max(depth,1)) + '%">' + group(label,rows) + '</div>').join('');
  const spouses = entries(family.spouses), children = entries(family.children), adopted = entries(family.adopted_children);
  const hint = [spouses,children,adopted].some(rows => rows.length > 1)
    ? '<p class="kin-hint">' + ui('Drag to reorder or tap for arrows. Only on this device.') + '</p>' : '';
  return '<div class="kin-lineage">' + ancestors + '</div>' + hint +
    '<div class="kin-columns"><div>' + group('Birth mother',entries(family.mother)) +
    group('Spouses',spouses,'spouses') + '</div><div>' + group('Children',children,'children') +
    group('Adopted children',adopted,'adopted_children') + '</div></div>';
}

export async function hydrateRelatives(target, profile, profiles, load, onChange) {
  const render = ready => { target.innerHTML = relativesHTML(profile, id => profiles.get(id), ready); };
  render(false);
  // A father's own summary can supply the parallel adoptive line.
  const requested = new Set();
  while (target.isConnected) {
    const ids = [...new Set([...target.querySelectorAll('[data-kin]')].map(a => a.dataset.kin))]
      .filter(id => !profiles.has(id) && !requested.has(id)).slice(0,4);
    if (!ids.length) break;
    ids.forEach(id => requested.add(id));
    await Promise.allSettled(ids.map(load));
    if (target.isConnected) render(false);
  }
  if (!target.isConnected) return;
  render(true);
  for (const section of target.querySelectorAll('[data-order]')) enableKinOrder(section, profile.id, onChange);
}

export {eventColor} from './jiapu-profile-events.js';

export function panelName(p, honour = false) {
  return '<h2>' + (p.title ? (honour ? '<span class="jp-honour">' : '<span>') + h(titleOf(p)) + '</span> ' : '') +
    '<b>' + h(nameOf(p)) + rank(p) + '</b></h2>';
}

function personDates(p, profile) {
  function sourceDate(key) {
    const dates = profile.life?.[key];
    return dates?.length === 1 ? dates[0].source_date : '';
  }
  const inferred = profile.life?.birth?.some(row => row.status === 'editorial_derivation')
    && p.bYear && String(p.bYear) === publishedYear(profile.life.birth);
  const birth = [(inferred ? '約' : '') + yearWithCycle(p.bYear),vitalDate(p,profile,'birth') || (!p.bYear && sourceDate('birth')),p.bPlace].filter(Boolean).join(' ');
  const death = [yearWithCycle(p.dYear),vitalDate(p,profile,'death') || (!p.dYear && sourceDate('death')),p.dPlace].filter(Boolean).join(' ');
  const layoutBirth = !profile.life?.birth?.length && Number(p.bYear) === profile.sampleBirth?.[0];
  const age = p.age || (!layoutBirth && calculatedAge(p.bYear,p.dYear));
  const item = (label,value) => value ? '<span>' + ui(label) + ' <b>' + h(value) + '</b></span>' : '';
  return '<div class="jp-dates">' + (item('Birth',birth + (layoutBirth ? '〔待考〕' : '')) + item('Death',death) +
    (age ? '<span class="jp-age"><b>' + h(getLocale() === 'en' ? 'Age ' + age : agePhrase(age)) + '</b></span>' : '') || ui('Dates unrecorded')) + '</div>';
}

export async function hydratePlaces(target, profile) {
  const index = await loadPlaces();
  if (index && target.isConnected) target.innerHTML = placeHTML(profile,localPerson(profile),readLocal(profile.id),index);
}

export function profilePanel(profile, stateId, orderRows) {
  const p = localPerson(profile);
  const local = readLocal(profile.id);
  const edit = local ? 'Edit local copy' : 'Save on this device and edit';
  const sample = jiapuEventIndex[profile.id]?.[0] || profile.sampleBirth?.[1];
  const collection = collectionKeys[profile.id];
  const edition = sample && collection ? '<a href="collections.html#' + collection + '/' +
    encodeURIComponent(sample.split('/')[1]) + '">史例</a>' : '';
  const tree = profile.id === stateId ? '' : link(profile.id, ui('Center tree on this person'));
  const source = '<a href="person.html#' + encodeURIComponent(profile.id) + '" title="' +
    h(t('Open full profile page →')) + '"><img src="assets/jiapu/icon-bronze-mu.svg" alt="">CBR ' + h(profile.id) + ' ↗</a>';
  return '<div class="rw-person-top">' + portraitHTML(profile.id,p.surname,profile.label) +
    '<div><div class="jp-place">' + placeHTML(profile,p,local,null) + '</div>' +
    '<div class="jp-name">' + panelName(p, !Object.hasOwn(local || {},'title') && lifetimeTitle(p,profile) !== p.title) + '</div>' +
    '<div class="jp-addendum">' + h(p.addendum || '') + '</div>' +
    '<div class="jp-actions"><span class="jp-gender ' + p.gender + '">' + ui(genders[p.gender]) + '</span>' +
    '<button type="button" class="jp-edit" data-panel="edit" title="' + h(t(edit)) + '">' +
    '<img src="assets/jiapu/icon-seal-yu.svg" alt="">' + ui(local ? 'Edit' : 'Save locally') + '</button></div></div></div>' +
    '<div class="jp-links">' + source + edition + galleryLink(profile.id) + tree + '</div>' +
    (local ? '<div class="jp-local">' + ui('Local copy') + '<button type="button" data-panel="reset">' +
      ui('Restore CBR version') + '</button></div>' : '') +
    personDates(p,profile) +
    (!p.dYear ? (profile.life?.death_bounds || []).map(b =>
      '<p class="jp-death-inference">' + h(b.interpretation_note) + '</p>').join('') : '') +
    eventTimeline(p,profile) +
    (orderRows ? '<dl class="timeline-parent-links">' + orderRows + '</dl>' : '') +
    '<div id="jp-relatives"></div>';
}

const field = (name, label, value, placeholder = '') => '<label>' + ui(label) +
  '<input autocomplete="off" name="' + name + '" value="' + h(value) + '" placeholder="' + h(placeholder) + '"></label>';

export function eventEditor(event = {}) {
  return '<fieldset class="jp-event">' + field('event','Event',event.name,'皇帝') +
    field('year','Year or range',event.year,'626~649') + field('style','Event title',event.title) +
    '<label><input type="checkbox" name="posthumous"' + (event.posthumous ? ' checked' : '') + '>' + ui('Posthumous grant') +
    '</label><button type="button" data-panel="remove" aria-label="' + h(t('Delete event')) + '">×</button></fieldset>';
}

export function profileEditor(profile) {
  const p = localPerson(profile);
  const fields = [
    ['surname','Family name'], ['firstname','Given name'], ['title','Style or title'], ['rank','Birth order'],
    ['addendum','Additional note'], ['hometown','Biographical places'], ['hometownDisplay','Display as'],
    ['bYear','Birth'], ['dYear','Death'], ['bDate','Birth date'], ['dDate','Death date'],
    ['bPlace','Birthplace'], ['dPlace','Place of death'], ['age','Age']
  ];
  return '<form id="jp-editor" method="dialog"><h2>' + ui('Edit local copy') + '</h2><p>' +
    ui('Stored only in this browser. No changes are uploaded to CBR.') + '</p>' +
    '<div class="jp-radio">' + Object.entries(genders).map(([key,label]) =>
      '<label><input type="radio" name="gender" value="' + key + '"' + (p.gender === key ? ' checked' : '') + '>' +
      ui(label) + '</label>').join('') + '</div><div class="jp-fields">' +
    fields.map(([name,label]) => field(name,label, name === 'hometown' ? p.hometown.join('、') : p[name])).join('') +
    '</div><h3>' + ui('Personal events') + '</h3><div id="jp-event-list">' + p.events.map(eventEditor).join('') +
    '</div><button type="button" data-panel="more">＋' + ui('Event') + '</button>' +
    '<footer><p role="alert" hidden></p><button type="button" data-panel="cancel">' + ui('Cancel') +
    '</button><button type="submit">' + ui('Save locally') + '</button></footer></form>';
}

export function editorValues(form) {
  const values = Object.fromEntries(new FormData(form));
  values.hometown = values.hometown.split(/[、,，]/);
  values.events = [...form.querySelectorAll('fieldset')].map(({elements:e}) =>
    ({name:e.event.value, title:e.style.value, year:e.year.value, posthumous:e.posthumous.checked}));
  return values;
}
