import {escapeHTML as h} from './core.js';
import {applyTranslations, bindText, t, ui} from './i18n.js';
import {loadPersonSummary} from './person-summary.js';
import {adjacentFamily, axisMarks, nextRelatives, timelineName, timelineURL, titlePeriods, visibleTimeline} from './cbr-family-timeline.js';
import {jiapuNode, nodeIcon, nodeLabel, nodeSpans, nodeTitleMarks} from './jiapu-node-box.js';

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
const displayUnit = () => Math.min(window.innerWidth, 390) / 750;
let unit = displayUnit();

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
  if (loading.has(person.id)) return {action:'expand', title:'Loading relatives…', busy:true};
  if (hasMore) return {action:'expand', title:'Expand relatives'};
  if (opened.get(person.id)?.size) return {action:'collapse', title:'Collapse relatives'};
  return null;
}

function placeNodes(rows, edges) {
  const spans = nodeSpans(rows, edges);
  const dated = [...spans.values()].filter(span => span.anchored);
  const first = dated.length ? Math.min(...dated.map(span => span.leftYear)) - 12 : 0;
  const last = dated.length ? Math.max(...dated.map(span => span.endYear)) + 24 : 0;
  const lane = dated.length && dated.length < rows.length ? 556 * unit : 0;
  const x = year => lane + (40 + (year - first) * jiapuNode.yearWidth) * unit;
  const axisHeight = jiapuNode.rulerHeight * unit;
  let width = x(last);
  positions = new Map(rows.map((person, index) => {
    const span = spans.get(person.id);
    const start = span.anchored ? x(span.leftYear) - jiapuNode.edge * unit / 2 : 40 * unit;
    const parents = (person.family?.ancestors?.[0] || []).filter(entry => displayed.has(entry.id));
    const label = nodeLabel(person, people.get(person.treeParent), parents.length === 1 ? people.get(parents[0].id) : null);
    const labelWidth = (jiapuNode.labelLeft + label.title.length * 28 + label.hometown.length * 28 +
      label.personal.length * 28 + label.life.length * 12 + (label.rank.length + label.addendum.length) * 18 + 80) * unit;
    width = Math.max(width, start + Math.max(span.width * unit, labelWidth));
    return [person.id, {...span, label, start, y:axisHeight + (44 + jiapuNode.height / 2 + index * jiapuNode.rowStep) * unit}];
  }));
  return {x, first, last, lane, width, axisHeight, height:axisHeight + (80 + rows.length * jiapuNode.rowStep) * unit};
}

const px = value => value * unit + 'px';
function backgroundHTML(point) {
  const periodHTML = mark => {
    const name = [mark.dynasty, mark.title].filter(Boolean).join(' ');
    const style = 'left:' + px(mark.left) + ';width:' + px(mark.width) + ';';
    const title = h(name + ' · ' + yearLabel(mark.start) + '–' + yearLabel(mark.end));
    const caps = mark.point ? '' : '<i class="jiapu-title-cap start"></i>' +
      (mark.rightCap ? '<i class="jiapu-title-cap end"></i>' : '');
    return '<i class="jiapu-title-backing" style="' + style + '"></i>' +
      '<i class="jiapu-title-band' + (mark.point ? ' point' : '') + (mark.overlaysEnd ? ' on-end' : '') +
      '" style="' + style + '--title-fill:' + mark.colors[0] + ';--title-edge:' + mark.colors[1] + '" title="' +
      title + '">' + caps + '</i>';
  };
  const fade = point.fadeFrom === null ? '' : ' style="mask-image:linear-gradient(to right,#000 ' + point.fadeFrom + '%, transparent 100%)"';
  return '<span aria-hidden="true" class="jiapu-node-background"' + fade + '>' +
    nodeTitleMarks(point).map(periodHTML).join('') +
    '<i class="jiapu-edge top"></i><i class="jiapu-edge bottom"></i><i class="jiapu-edge start"></i>' +
    (point.fadeFrom === null ? '<i class="jiapu-edge end"></i>' : '') + '</span>';
}

function labelHTML({title, hometown, personal, rank, addendum, life, mutedAddendum}) {
  return (title ? '<span class="jiapu-title' + (personal && !hometown ? ' has-gap' : '') + '">' + h(title) + '</span>' : '') +
    (hometown ? '<span class="jiapu-hometown">' + h(hometown) + '</span>' : '') +
    '<span class="jiapu-name">' + h(personal) + '</span>' +
    (rank ? '<span class="jiapu-rank"> (' + h(rank) + ')</span>' : '') +
    (addendum ? '<span class="jiapu-addendum' + (mutedAddendum ? ' muted' : '') + '">' + h(addendum) + '</span>' : '') +
    (life ? '<span class="jiapu-life">' + h(life) + '</span>' : '');
}

function nodeHTML(person) {
  const point = positions.get(person.id);
  const name = timelineName(person);
  const action = branchAction(person);
  const {type, boxLeft, size, dot} = nodeIcon(point.width, person.spouse, action?.action);
  const iconLeft = ' style="left:' + px(boxLeft) + ';"';
  const icon = dot ? '<i class="jiapu-icon-dot" style="width:' + px(dot) + ';height:' + px(dot) + '"></i>'
    : '<img alt="" src="assets/jiapu/tree-icon-' + type + '.png" width="' + size + '" height="' + size + '" style="width:' + px(size) +
      ';height:' + px(size) + '">';
  const iconControl = action
    ? '<button type="button" class="jiapu-icon" data-action="' + action.action + '" data-person="' + h(person.id) +
      '" aria-label="' + h(t(action.title) + ' · ' + name) + '"' + iconLeft + (action.busy ? ' aria-disabled="true"' : '') + '>' + icon + '</button>'
    : '<span class="jiapu-icon" aria-hidden="true"' + iconLeft + '>' + icon + '</span>';
  const nudge = !point.label.title && point.label.hometown ? jiapuNode.hometownNudge : 0;
  const labelLeft = boxLeft + jiapuNode.labelLeft + nudge;
  const gender = ['female','male'].includes(person.gender) ? person.gender : 'unknown';
  const label = labelHTML(point.label);
  return '<div class="timeline-node timeline-' + gender + (person.spouse ? ' timeline-spouse-node' : '') +
    '" data-node="' + h(person.id) + '" style="left:' + point.start + 'px;top:' + point.y +
    'px;--node-width:' + px(point.width) + ';--label-left:' + px(labelLeft) + '">' +
    '<button type="button" class="timeline-person" data-action="select" data-person="' + h(person.id) +
    '" aria-pressed="' + (person.id === selected) + '" aria-label="' + h(name) + '">' +
    backgroundHTML(point) + '<span class="jiapu-label jiapu-label-halo" aria-hidden="true">' + label + '</span>' +
    '<span class="jiapu-label">' + label + '</span></button>' + iconControl + '</div>';
}

function edgesHTML(edges, layout) {
  const paths = edges.map(edge => {
    const a = positions.get(edge.from);
    const b = positions.get(edge.to);
    const offset = edge.type === 'spouse' ? -7 * unit : edge.type === 'parent' ? 0 : 7 * unit;
    const gutter = edge.type === 'spouse' ? 31 : edge.tentative ? 24 : offset ? 18 : 11;
    const elbow = Math.min(a.start, b.start) - gutter * unit;
    return '<path class="timeline-edge-' + edge.type + (edge.tentative ? ' timeline-edge-tentative' : '') +
      '" d="M ' + a.start + ' ' + (a.y + offset) + ' H ' + elbow + ' V ' + (b.y + offset) + ' H ' + b.start + '"/>';
  });
  return '<svg aria-hidden="true" class="timeline-edges" width="' + layout.width + '" height="' + layout.height + '" style="--connector-width:' + px(2) + '">' +
    paths.join('') + '</svg>';
}

function chartHTML(rows, edges) {
  const layout = placeNodes(rows, edges);
  const marks = layout.first !== layout.last ? axisMarks(layout.first, layout.last, 10) : [];
  const grid = marks.map(({year, eraYear}) => {
    return '<i class="timeline-grid-line' + (eraYear % 50 === 0 ? ' major' : '') +
      '" style="left:' + layout.x(year) + 'px"></i>';
  }).join('');
  const ticks = marks.map(({year, eraYear}) => '<span class="timeline-tick' + (eraYear % 50 === 0 ? ' major' : '') +
    '" style="left:' + layout.x(year) + 'px" title="' + h(yearLabel(year)) + '">' + eraYear + '</span>').join('');
  return '<div class="timeline-canvas" style="width:' + layout.width + 'px;height:' + layout.height +
    'px;--jiapu-unit:' + unit + 'px">' +
    (layout.lane ? '<div class="timeline-undated-rail" style="width:' + layout.lane + 'px"></div>' : '') +
    grid + edgesHTML(edges, layout) + rows.map(nodeHTML).join('') +
    '<div class="timeline-axis" style="height:' + layout.axisHeight + 'px">' +
    (layout.lane || !marks.length ? '<span class="timeline-axis-label">' + ui('Dates unrecorded') + '</span>' : '') +
    ticks + '</div></div>';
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
window.addEventListener('resize', () => {
  const next = displayUnit();
  if (unit === next) return;
  unit = next;
  render();
});
window.addEventListener('renwen:languagechange', () => { if (root) render(); else void navigate(); });
document.body.classList.toggle('jiapu-android', /Android/i.test(navigator.userAgent));
applyTranslations();
void navigate();
