import {escapeHTML as h} from './core.js';
import {applyTranslations, bindText, t, ui} from './i18n.js';
import {loadPersonSummary} from './person-summary.js';
import {adjacentFamily, axisMarks, lifespan, nextRelatives, timelineName, timelineURL, titlePeriods, visibleTimeline} from './cbr-family-timeline.js';

const byId = id => document.getElementById(id);
const viewport = byId('timeline-scroll');
const details = byId('timeline-details');
const status = byId('timeline-status');
const workspace = byId('timeline-workspace');
const subject = byId('timeline-subject');
const people = new Map();
const opened = new Map();
const loading = new Set();
const initialCount = 10;
const batchSize = 8;
const undatedWidth = 238;
const rowHeight = 55;
const axisHeight = 46;

let root = '', selected = '', route = 0;
let positions = new Map();
let displayed = new Set();
let failure = '';

const relativesOf = person => [...new Set(adjacentFamily(person).map(entry => entry.id))];
const profileURL = id => 'person.html#' + encodeURIComponent(id);
const yearLabel = year => year <= 0 ? t('{year} BCE', {year: 1 - year}) : String(year);
const activeAction = () => document.activeElement?.dataset.action;
const activePerson = () => document.activeElement?.dataset.person;

async function load(id) {
  const person = people.get(id) || await loadPersonSummary(id);
  people.set(id, person);
  return person;
}

async function openNext(person, count, initial = false) {
  const id = person.id;
  if (loading.has(id)) return;
  const links = opened.get(id) || new Set();
  opened.set(id, links);
  const excluded = new Set([...links, ...displayed]);
  const next = nextRelatives(person, excluded, count);
  if (!next.length) return;
  loading.add(id);
  render();
  const results = await Promise.allSettled(next.map(load));
  loading.delete(id);
  results.forEach((result, index) => {
    if (result.status === 'fulfilled') links.add(next[index]);
  });
  const showTop = initial && root === id && viewport.scrollTop === 0;
  failure = results.some(result => result.status === 'rejected') ? 'Some relatives could not be loaded. Try expanding again.' : '';
  render();
  if (showTop) viewport.scrollTop = 0;
}

function branchAction(person) {
  const hasMore = relativesOf(person).some(id => !displayed.has(id));
  if (loading.has(person.id)) return {action:'expand', title:'Loading relatives…', symbol:'…', busy:true};
  if (hasMore) return {action:'expand', title:'Expand relatives', symbol:'+'};
  if (opened.get(person.id)?.size) return {action:'collapse', title:'Collapse relatives', symbol:'−'};
  return null;
}

function placeNodes(rows) {
  const dates = new Map(rows.map(person => [person.id, lifespan(person)]));
  const holdings = new Map(rows.map(person => [person.id, titlePeriods(person)]));
  const years = [...dates.values()].flatMap(date => [date.birth, date.death]).filter(year => year !== null);
  for (const periods of holdings.values()) {
    for (const {start, end} of periods) years.push(start, end);
  }
  const first = (years.length ? Math.min(...years) : 1) - 6;
  const last = (years.length ? Math.max(...years) : first) + 32;
  const lane = years.length ? undatedWidth : 0;
  const scale = 7;
  const x = year => lane + 20 + (year - first) * scale;
  positions = new Map(rows.map((person, i) => {
    const {birth, death} = dates.get(person.id);
    const periods = holdings.get(person.id);
    const anchor = birth ?? death ?? periods[0]?.start;
    const dated = anchor !== undefined;
    const complete = birth !== null && death !== null;
    const start = dated ? x(anchor) : 42;
    const length = complete ? Math.max(5, x(death) - start) : 0;
    return [person.id, {start, length, y:axisHeight + 29 + i * rowHeight, dated, complete, birth, death, periods}];
  }));
  const lastNode = Math.max(...Array.from(positions.values(), p => p.start));
  return {x, first, last, lane, width:Math.max(x(last), lastNode + 265), height:axisHeight + rows.length * rowHeight + 8};
}

function barHTML(point, x) {
  const life = point.complete ? '<i class="timeline-lifespan" style="width:' + point.length + 'px"></i>'
    : point.birth !== null || point.death !== null ? '<i class="timeline-date-point"></i>' : '';
  const periods = point.periods.map(period => {
    const name = [period.dynasty, period.title].filter(Boolean).join(' ');
    return '<i class="timeline-period ' + (period.kind === 'imperial_rank' ? 'timeline-imperial' : '') +
      '" style="left:' + (x(period.start) - point.start) + 'px;width:' + Math.max(3, x(period.end) - x(period.start)) +
      'px" title="' + h(name + ' · ' + yearLabel(period.start) + '–' + yearLabel(period.end)) + '"></i>';
  });
  return life + periods.join('');
}

function nodeHTML(person, layout) {
  const point = positions.get(person.id);
  const name = timelineName(person);
  const years = point.complete ? yearLabel(point.birth) + '–' + yearLabel(point.death) :
    point.birth !== null ? t('Born {year}', {year:yearLabel(point.birth)}) :
    point.death !== null ? t('Died {year}', {year:yearLabel(point.death)}) : t('Dates unrecorded');
  const action = branchAction(person);
  const gender = ['female','male'].includes(person.gender) ? person.gender : 'unknown';
  return '<div class="timeline-node timeline-' + gender + (point.dated ? '' : ' timeline-undated') +
    (point.complete ? '' : ' timeline-incomplete') + (person.id === root ? ' timeline-focus' : '') +
    '" data-node="' + h(person.id) + '" style="left:' + point.start + 'px;top:' + point.y + 'px">' +
    barHTML(point, layout.x) +
    '<button type="button" class="timeline-person" data-action="select" data-person="' + h(person.id) +
    '" aria-pressed="' + (person.id === selected) + '" title="' + h(name + ' · ' + years) +
    '"><span class="timeline-name">' + h(name) + '</span><span class="timeline-years">' + h(years) + '</span></button>' +
    (action ? '<button type="button" class="timeline-toggle" data-action="' + action.action + '" data-person="' + h(person.id) +
      '" aria-label="' + h(t(action.title) + ' · ' + name) + '" title="' + h(t(action.title)) + '"' +
      (action.busy ? ' aria-disabled="true"' : '') + '>' + action.symbol + '</button>' : '') + '</div>';
}

function edgesHTML(edges, layout) {
  const paths = edges.map(edge => {
    const a = positions.get(edge.from);
    const b = positions.get(edge.to);
    const offset = edge.type === 'spouse' ? -8 : edge.type === 'parent' ? 0 : 8;
    const gutter = edge.type === 'spouse' ? 31 : edge.tentative ? 24 : offset ? 18 : 11;
    const elbow = Math.min(a.start, b.start) - gutter;
    return '<path class="timeline-edge-' + edge.type + (edge.tentative ? ' timeline-edge-tentative' : '') +
      '" d="M ' + a.start + ' ' + (a.y + offset) + ' H ' + elbow + ' V ' + (b.y + offset) + ' H ' + b.start + '"/>';
  });
  return '<svg aria-hidden="true" class="timeline-edges" width="' + layout.width + '" height="' + layout.height + '">' +
    paths.join('') + '</svg>';
}

function chartHTML(rows, edges) {
  const layout = placeNodes(rows);
  const marks = layout.lane ? axisMarks(layout.first, layout.last, 10) : [];
  const grid = marks.map(({year, eraYear}) => {
    return '<i class="timeline-grid-line' + (eraYear % 50 === 0 ? ' major' : '') +
      '" style="left:' + layout.x(year) + 'px"></i>';
  }).join('');
  const ticks = marks.map(({year, eraYear}) => '<span class="timeline-tick' + (eraYear % 50 === 0 ? ' major' : '') +
    '" style="left:' + layout.x(year) + 'px">' + h(yearLabel(year)) + '</span>').join('');
  return '<div class="timeline-canvas" style="width:' + layout.width + 'px;height:' + layout.height + 'px">' +
    (layout.lane ? '<div class="timeline-undated-rail" style="width:' + layout.lane + 'px"></div>' : '') +
    grid + edgesHTML(edges, layout) + rows.map(person => nodeHTML(person, layout)).join('') +
    '<div class="timeline-axis" style="height:' + axisHeight + 'px">' +
    '<span class="timeline-axis-label">' + ui('Dates unrecorded') + '</span>' + ticks + '</div></div>';
}

function dateRows(label, entries) {
  if (!entries?.length) return '';
  const labels = {preferred:'Provisional preferred date', alternative:'Source alternative date', unresolved:'Date choice unresolved'};
  return '<dt>' + ui(label) + '</dt><dd>' + entries.map(entry => {
    const text = [entry.year_label, entry.source_date].filter(Boolean).map(h).join(' · ');
    return '<div>' + text + (labels[entry.choice] ? ' <small>' + ui(labels[entry.choice]) + '</small>' : '') + '</div>';
  }).join('') + '</dd>';
}

function detailHTML(person) {
  const dates = dateRows('Birth', person.life?.birth) + dateRows('Death', person.life?.death);
  const action = branchAction(person);
  const periods = titlePeriods(person).map(holding => '<li><span>' +
    h([holding.dynasty, holding.title].filter(Boolean).join(' ')) + '</span><small>' +
    h(yearLabel(holding.start) + '–' + yearLabel(holding.end)) + '</small></li>');
  return '<div class="timeline-detail-header"><h2>' + h(timelineName(person)) + '</h2>' +
    (person.jiguan?.length ? '<p>' + h(person.jiguan.join(' · ')) + '</p>' : '') + '</div>' +
    (dates ? '<dl>' + dates + '</dl>' : '<p>' + ui('Dates unrecorded') + '</p>') +
    (periods.length ? '<h3>' + ui('Dated titles') + '</h3><ul class="timeline-holdings">' + periods.join('') + '</ul>' : '') +
    (person.qualifications?.length ? '<p class="note">' + h(person.qualifications.join('、')) + '</p>' : '') +
    '<div class="timeline-detail-actions">' +
    '<a href="' + h(profileURL(person.id)) + '">' + ui('Profile and sources →') + '</a>' +
    (person.id === root ? '' : '<a href="' + h(timelineURL(person.id)) + '">' + ui('Center tree on this person') + '</a>') +
    (action ? '<button type="button" data-action="' + action.action + '" data-person="' + h(person.id) + '"' +
      (action.busy ? ' aria-disabled="true"' : '') + '>' + ui(action.title) + '</button>' : '') +
    '</div>';
}

function setStatus(key, params) {
  bindText(status, key, params);
}

function render() {
  if (!people.has(root)) return;
  const {rows, edges} = visibleTimeline(root, people, opened);
  displayed = new Set(rows.map(person => person.id));
  const active = document.activeElement;
  const container = details.contains(active) ? details : viewport;
  const action = activeAction();
  const personId = activePerson();
  if (!displayed.has(selected)) selected = root;
  const previous = positions.get(selected);
  const {scrollLeft, scrollTop} = viewport;
  viewport.innerHTML = chartHTML(rows, edges);
  const current = positions.get(selected);
  if (previous) {
    viewport.scrollLeft = scrollLeft + current.start - previous.start;
    viewport.scrollTop = scrollTop + current.y - previous.y;
  }
  details.innerHTML = detailHTML(people.get(selected));
  if (personId) {
    const buttons = [...container.querySelectorAll('button')].filter(button => button.dataset.person === personId);
    (buttons.find(button => button.dataset.action === action) || buttons[0])?.focus({preventScroll:true});
  }
  subject.textContent = timelineName(people.get(root));
  subject.hidden = false;
  workspace.hidden = false;
  if (failure) setStatus(failure);
  else setStatus('{count} people shown', {count:rows.length});
  document.title = subject.textContent + ' · ' + t('Family timeline');
}

function center(person = root) {
  const point = positions.get(person);
  if (!point) return;
  viewport.scrollTo({left:point.start - viewport.clientWidth * .27, top:point.y - Math.min(180, viewport.clientHeight * .44)});
}

async function navigate() {
  const ticket = ++route;
  let id = '';
  try { id = decodeURIComponent(location.hash.slice(1)) || 'yqp_nlb_p1p_A'; } catch { /* Invalid link. */ }
  failure = '';
  if (!id) {
    root = selected = '';
    workspace.hidden = subject.hidden = true;
    setStatus('This CBR profile could not be loaded.');
    document.title = t('Family timeline') + ' · 人文';
    return;
  }
  try {
    if (!people.has(id)) setStatus('Loading the family timeline…');
    const person = await load(id);
    if (ticket !== route) return;
    root = selected = id;
    render();
    if (!opened.has(id)) void openNext(person, initialCount, true);
    center();
  } catch {
    if (ticket !== route) return;
    root = selected = '';
    workspace.hidden = subject.hidden = true;
    setStatus('This CBR profile could not be loaded.');
  }
}

function updateSelection(id) {
  selected = id;
  for (const button of viewport.querySelectorAll('.timeline-person')) {
    button.setAttribute('aria-pressed', String(button.dataset.person === id));
  }
  details.innerHTML = detailHTML(people.get(id));
}

workspace.addEventListener('click', event => {
  const button = event.target.closest('button[data-action]');
  if (!button || button.getAttribute('aria-disabled') === 'true') return;
  const {action, person:id} = button.dataset;
  if (action === 'select') updateSelection(id);
  else if (action === 'expand') void openNext(people.get(id), batchSize);
  else if (action === 'collapse') {
    opened.set(id, new Set());
    failure = '';
    render();
  }
});
byId('timeline-center').addEventListener('click', () => center());
window.addEventListener('hashchange', navigate);
window.addEventListener('renwen:languagechange', () => { if (root) render(); else void navigate(); });
applyTranslations();
void navigate();
