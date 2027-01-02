import {compactYears, compactAge} from './year-display.js';
import {escapeHTML as h} from './core.js';
import {applyTranslations, bindText, t, ui} from './i18n.js';
import {loadPersonSummary} from './person-summary.js';
import {timelineName, timelineURL} from './cbr-family-timeline.js';
import {titleFirstLabel} from './jiapu/layout/contextual-dynasty-title.js';
import {timelineProfile} from './cbr-timeline-events.js';
import {eventGroup} from './jiapu-profile-events.js';
import {buildReignBands, calculateLayout} from './jiapu/layout/family-logic.js';
import {branchExpansion, counterpart, occurrenceKey} from './jiapu-relationships.js';
import {displayPerson, editorValues, eventColor, eventEditor, hydratePlaces, hydrateRelatives, personLabel, profileEditor, profilePanel} from './jiapu-profile-panel.js';
import {discardLocal, readLocal, saveLocal} from './jiapu-local-profile.js';
import {applyKinOrders} from './jiapu-kin-order.js';
import {loadPlaces, treeOrigin} from './jiapu-places.js';
import {panelName} from './jiapu-profile-panel.js';
import {lifetimeTitle, nextYear, nodeAt, personAt, rulerX, rulerYear, validYear} from './jiapu-as-of.js';
import {createCbrTree, treeId, toTreePerson} from './jiapu/layout/cbr-tree.js';
import {connectorPaint, jiapuNode, nodeBox} from './jiapu-node-box.js';
import {collectionPanel, degreeMatch, examColors, familyLink, getCatalogue, initialFilters, loadCollection, projectCollection} from './jiapu-data.js';
import {hometownSource, registerViews} from './jiapu/collection.js';

const byId = id => document.getElementById(id);
const viewport = byId('timeline-scroll');
const details = byId('timeline-details');
const detailHeader = byId('timeline-detail-header');
const detailBody = byId('timeline-detail-body');
const detailStatus = byId('timeline-detail-status');
const detailRetry = byId('timeline-detail-retry');
const status = byId('timeline-status');
const workspace = byId('timeline-workspace');
const subject = byId('timeline-subject');
let zoom = 100;
const displayUnit = () => Math.min(window.innerWidth, 390) / 750 * zoom / 100;
const view = {showTimeline:true, showSpouses:true, showMaternal:false, timelineCycleYears:12};
const sessions = new Map();
const profiles = new Map();
const treeOrigins = new Map();
const iconFile = {plus:'plus', minus:'minus', leaf:'leaf', marriage:'link', marriageCollapsed:'link-filled'};
let session, detailSelection;
let unit = displayUnit();
let viewportWidth = window.innerWidth;

const px = value => value * unit + 'px';
const reignHeight = 68;
const yearLabel = year => year < 0 ? t('{year} BCE', {year:-year}) : String(year);
const statusText = (text, params) => bindText(status, text, params);

async function load(id) {
  const [summary, index] = await Promise.all([loadPersonSummary(id), loadPlaces()]);
  const profile = timelineProfile(summary);
  treeOrigins.set(id, treeOrigin(profile,index));
  profiles.set(id, profile);
  return profile;
}

function project(db) {
  // Use the same labels for measuring a potential branch and drawing it.
  // Keep inferred values out of the editable profile and the saved copy.
  for (const person of Object.values(db.people)) {
    const id = person.cbrPersonId;
    const local = readLocal(id);
    person.localFields = local || {};
    Object.assign(person, displayPerson(person,local));
    if (!Object.hasOwn(local || {},'title')) person.title = lifetimeTitle(person,profiles.get(id));
    person.events = person.events.map(e => {
      const kind = eventGroup(e);
      return !kind || hiddenEvents.has(kind) ? {...e,hidden:true} : e;
    });
    const origin = treeOrigins.get(id);
    if (origin && !Object.hasOwn(local || {},'hometown')) {
      person.hometown = origin.hometown;
      person.inferredHometown = !!origin.inferredFrom && !person.hometownDisplay;
    }
  }
  applyKinOrders(db.people, profiles);
  return db;
}

function layoutFor(db, state) {
  const expansion = branchExpansion(db, view.showMaternal, state.overrides);
  const layout = calculateLayout(db, {
    ...view, rootId:db.activeRootId, focusPersonId:state.focusId, ...expansion,
    additionalRootIds:db.additionalRootIds,
    generationPeople:state.collection?.people,
    showGenerations:!!state.showGenerations,
  });
  if (state.collection) {
    for (const node of layout.nodes) for (const mark of node.personalEventMarks || []) {
      if (examColors.has(mark.name)) mark.fillColor = mark.edgeColor = examColors.get(mark.name);
    }
  }
  // Undated families can begin before Jiāpu's first ruler tick. Negative
  // positions cannot be scrolled into view on the web. Move the chart as a unit.
  const offset = -Math.min(0, ...layout.nodes.map(node => node.x));
  if (offset) {
    for (const row of [...layout.nodes, ...layout.lines, ...layout.rulerTicks]) row.x += offset;
    layout.maxR += offset;
  }
  const reigns = state.collection && view.showTimeline ? buildReignBands(layout,offset) : [];
  return {...layout, reigns, expansion, rulerOffset:offset + jiapuNode.leftPad + layout.timelineYearWidth / 2};
}

// Measure in Jiāpu layout units. The earliest ancestor can be many screens
// away, so use the requested person's position for both loading and scrolling.
function focusFrame(nodes, focusId, rootId) {
  const focus = nodes.find(node => node.id === focusId && !node.isSpouse) || nodes.find(node => node.id === focusId);
  if (!focus) return null;
  const root = nodes.find(node => node.id === rootId);
  const width = viewport.clientWidth / unit;
  const height = viewport.clientHeight / unit - jiapuNode.rulerHeight -
    (session?.layout?.reigns?.length ? reignHeight : 0);
  const margin = 24;
  const x = focus.x + jiapuNode.leftPad;
  const y = focus.y + jiapuNode.topGap;
  const left = Math.max(0, root.x - 96, Math.min(root.x + jiapuNode.leftPad - margin,
    x + 410 - width), x - width / 2);
  const top = Math.max(0, y - height / 2);
  return {left, top, right:left + width, bottom:top + height};
}

function inFrame(node, frame) {
  if (!node || !frame) return false;
  const x = node.x + jiapuNode.leftPad;
  const y = node.y + jiapuNode.topGap;
  return x >= frame.left && x + 50 < frame.right && y >= frame.top && y + node.h <= frame.bottom;
}

function fits(state, db, candidate, owner) {
  if (session !== state || state.interacted) return false;
  const current = state.layout.nodes.find(node => node.id === owner && !node.isSpouse);
  if (!inFrame(current, focusFrame(state.layout.nodes, state.focusId, db.activeRootId))) return false;
  const {nodes} = layoutFor(project(db), state);
  const frame = focusFrame(nodes, state.focusId, db.activeRootId);
  return inFrame(nodes.find(node => node.id === owner && !node.isSpouse), frame)
    && inFrame(nodes.find(node => node.id === candidate), frame);
}

function branchAction(state, node) {
  if (state.collection) return ['plus','minus'].includes(node.iconType)
    ? {key:'toggle', label:node.iconType === 'plus' ? 'Expand relatives' : 'Collapse relatives'} : null;
  const source = state.db.people[node.id].cbrPersonId;
  const {collapsedNodes, duplicateExpandedKeys} = state.layout.expansion;
  const closed = node.usesInstanceCollapse ? !duplicateExpandedKeys.includes(occurrenceKey(node))
    : collapsedNodes.includes(node.id);
  const pending = (!closed || node.iconType === 'leaf') && !node.isSpouse && state.tree.pending(source, view).length;
  if (state.tree.loading.has(source)) return {key:'load', label:'Loading relatives…', busy:true};
  if (pending) return {key:'load', label:'Expand relatives'};
  if (node.iconType === 'plus') return {key:'toggle', label:'Expand relatives'};
  if (node.iconType === 'minus') return {key:'toggle', label:'Collapse relatives'};
  return null;
}

function labelHTML(node, inferredHometown) {
  const name = node.hideNameText ? '' : (node.nameText || node.rawNameText || '');
  const caption = node.relationshipCaption ? '<span class="jiapu-caption">' +
    h(node.relationshipCaptionPrefix || '') + h(node.relationshipCaptionName || '') +
    h(node.relationshipCaptionSuffix || '') + '</span>' : '';
  const primary = (node.title ? '<span class="jiapu-title' + (node.isGeneration ? ' jiapu-generation' : '') + (name && !node.hometownPrefix ? ' has-gap' : '') + '">' + h(node.title) + '</span>' : '') +
    (node.hometownPrefix ? '<span class="jiapu-hometown' + (inferredHometown ? ' jp-inferred' : '') + '">' + h(node.hometownPrefix + (node.nameSeparator || '')) + '</span>' : '') +
    '<span class="jiapu-name">' + h(name) + '</span>' +
    (node.rank ? '<span class="jiapu-rank"> (' + h(node.rank) + ')</span>' : '');
  return (view.showTimeline ? primary : '<span class="jiapu-primary">' + primary + '</span>') +
    (node.adoptionSuffix ? '<span class="jiapu-adoption">' + h(node.adoptionSuffix) + '</span>' : '') +
    caption +
    (node.addendum ? '<span class="jiapu-addendum' + (node.rawAddendum !== node.addendum ? ' muted' : '') + '">' + h(node.addendum) + '</span>' : '') +
    (node.life ? '<span class="jiapu-life">' + h(node.life) + '</span>' : '');
}

function eventMarkHTML(mark) {
  const style = 'left:' + px(mark.x) + ';width:' + px(mark.w) + ';top:' + px(mark.top) + ';height:' + px(mark.h) + ';';
  if (mark.isUnderlay) return '<i class="jiapu-title-backing" style="' + style + '"></i>';
  const caps = !mark.isRange ? '' :
    (mark.hideLeftCap ? '' : '<i class="jiapu-title-cap start' + (mark.splitLeftCap ? ' split' : '') + '"></i>') +
    (mark.hideRightCap ? '' : '<i class="jiapu-title-cap end' + (mark.splitRightCap ? ' split' : '') + '"></i>');
  return '<i class="jiapu-title-band' + (!mark.isRange ? ' point' : '') + (mark.overlaysEndEdge ? ' on-end' : '') +
    '" data-event="' + h(mark.name) + '" data-start="' + h(mark.startYear) + '" data-end="' + h(mark.endYear) +
    '" style="' + style + '--title-fill:' + h(mark.fillColor) + ';--title-edge:' + h(mark.edgeColor) + '">' + caps + '</i>';
}

function backgroundHTML(node, box) {
  const fade = box.fadeFrom === null ? '' :
    ' style="mask-image:linear-gradient(to right,#000 ' + box.fadeFrom + '%, transparent 100%)"';
  return '<span aria-hidden="true" class="jiapu-node-background"' + fade + '>' +
    (node.personalEventMarks || []).map(eventMarkHTML).join('') +
    '<i class="jiapu-edge top"></i><i class="jiapu-edge bottom"></i><i class="jiapu-edge start"></i>' +
    (box.endEdge ? '<i class="jiapu-edge end"></i>' : '') + '</span>';
}

function nodeHTML(state, node) {
  const {cbrPersonId, inferredHometown} = state.db.people[node.id];
  const source = state.collection ? node.id : cbrPersonId;
  const name = personLabel(state.db.people[node.id]) || timelineName(profiles.get(source));
  const action = branchAction(state, node);
  const box = nodeBox(node, action?.key === 'load', view.showTimeline);
  const iconSrc = iconFile[box.type];
  const icon = action?.busy ? '<i class="jiapu-spinner"></i>' : box.dot ?
    '<i class="jiapu-icon-dot" style="width:' + px(box.dot) + ';height:' + px(box.dot) + '"></i>' :
    iconSrc ? '<img alt="" src="assets/jiapu/tree-icon-' + iconSrc + '.png" style="width:' + px(box.iconSize) +
      ';height:' + px(box.iconSize) + '">' : '';
  const iconStyle = ' style="left:' + px(box.boxLeft) + '"';
  const control = action
    ? '<button type="button" class="jiapu-icon" data-action="' + action.key + '" data-key="' + h(node.renderKey) +
      '" aria-label="' + h(t(action.label) + ' · ' + name) + '"' + iconStyle +
      (action.busy ? ' aria-disabled="true"' : '') + '>' + icon + '</button>'
    : '<span class="jiapu-icon" aria-hidden="true"' + iconStyle + '>' + icon + '</span>';
  const label = labelHTML(node, inferredHometown);
  const labelName = node.hometownPrefix ? (node.title || '') + node.hometownPrefix +
    (node.hideNameText ? '' : node.nameText || node.rawNameText || '') : name;
  const accessibleName = [labelName,node.adoptionSuffix,node.relationshipCaption].filter(Boolean).join(' · ');
  return '<div class="timeline-node timeline-' + node.gender + (node.isSpouse ? ' timeline-spouse-node' : '') +
    '" data-node="' + h(source) + '" style="left:' + px(node.x + jiapuNode.leftPad + (view.showTimeline ? 2 : 0)) +
    ';top:' + px(node.y + jiapuNode.topGap + jiapuNode.rulerHeight) +
    ';--node-width:' + px(box.width) + ';--label-left:' + px(box.labelLeft) + ';height:' + px(node.h) + '">' +
    '<button type="button" class="timeline-person" data-action="select" data-key="' + h(node.renderKey) +
    '" aria-pressed="' + (node.renderKey === state.selectedKey) + '" aria-label="' + h(accessibleName) + '">' +
    backgroundHTML(node, box) + '<span class="jiapu-label jiapu-label-halo" aria-hidden="true">' + label + '</span>' +
    '<span class="jiapu-label">' + label + '</span></button>' + control + '</div>';
}

function edgesHTML(lines) {
  // Keep a labelled span intact when it crosses a solid line.
  const gaps = lines.filter(line=>line.isDescentGap).map(line => {
    const horizontal = line.type === 'branch';
    const x = px(line.x + jiapuNode.leftPad);
    const y = px(line.y + jiapuNode.topGap + jiapuNode.rulerHeight);
    const length = horizontal ? 'width:' + px(line.w) : 'height:' + px(line.h);
    const tag = line.gapLabel ? '<span>' + h(line.gapLabel) + '</span>' : '';
    return '<i class="jiapu-gap ' + (horizontal ? 'across' : 'down') + '" data-descendant="' +
      h(line.descendantId) + '" data-ancestor="' + h(line.ancestorId) + '" style="left:' + x + ';top:' + y + ';' +
      length + '">' + tag + '</i>';
  }).join('');
  return gaps + connectorPaint(lines.filter(line=>!line.isDescentGap), unit).map(line => {
    const horizontal = line.type === 'branch';
    const left = px(line.drawX + jiapuNode.leftPad);
    const top = px(line.drawY + jiapuNode.topGap + jiapuNode.rulerHeight);
    const paint = line.isDashed ? (horizontal ? 'horizontal-dot' : 'vertical-dot') : '';
    return '<i class="jiapu-line ' + paint + '" style="left:' + left + ';top:' + top +
      ';width:' + px(line.drawW) + ';height:' + px(line.drawH) + ';--line-color:' + line.lineColor + '"></i>';
  }).join('');
}

function reignHTML(reigns,labels) {
  return reigns.map(band => {
    const moment = band.w === 0;
    const style = 'left:' + px(band.x) + (moment ? '' : ';width:' + px(band.w)) +
      ';background:' + band.fill + ';color:' + band.ink + ';--edge:' + band.edge;
    const left = moment ? '50%' : px(band.center-band.x);
    const name = labels ? '<span style="left:' + left + '">' + h(band.label) + '</span>' : '';
    return '<div class="reign-band' + (moment ? ' reign-moment' : '') + '" data-reign="' + h(band.label) + '" style="' + style + '">' + name + '</div>';
  }).join('');
}

function chartHTML(state) {
  const {maxR, maxH, rulerTicks, nodes, lines, reigns} = state.layout;
  // Generation stripes refer only to this register.
  const byBranch = state.collection && !view.showTimeline;
  const bands = byBranch ? rulerTicks.filter(tick => !tick.tone).map(tick =>
    '<i class="collection-stripe" style="left:' + px(tick.x) + ';width:' + px(rulerTicks[1].x-rulerTicks[0].x) + '"></i>').join('') : '';
  const ticks = byBranch ? '<span class="collection-ruler">' + h(state.registerKey ?
    state.collection.manifest.groups[state.registerKey] + ' · 世次' : '世次依原譜') + '</span>' : rulerTicks.map(tick => '<span class="timeline-tick' + (tick.isMajor ? ' major' : '') +
    '" style="left:' + px(tick.x + jiapuNode.leftPad + jiapuNode.yearWidth / 2) + '" title="' +
    h(tick.label < 0 ? t('{year} BCE', {year:-tick.label}) : tick.label) + '">' + (view.showTimeline ? Math.abs(tick.label) : h(tick.label)) + '</span>').join('');
  const pad = reigns.length ? reignHeight : 0;
  const strip = pad ? '<div class="reign-strip">' + reignHTML(reigns,true) + '</div>' : '';
  const history = pad ? '<div class="reign-background" aria-hidden="true">' + reignHTML(reigns,false) + '</div>' : '';
  const bottom = pad ? '<div class="timeline-axis lower-axis" aria-hidden="true" style="height:' +
    px(jiapuNode.rulerHeight) + '">' + strip + ticks + '</div>' : '';
  const tree = edgesHTML(lines) + nodes.map(node => nodeHTML(state, node)).join('');
  return '<div class="timeline-canvas" style="width:' + px(maxR) + ';height:' + px(maxH + pad*2) +
    ';--jiapu-unit:' + unit + 'px;--reign-height:' + px(pad) + '">' + bands + history +
    (pad ? '<div class="reign-content">' + tree + '</div>' : tree) +
    '<div id="asof-line" hidden></div><div class="timeline-axis" title="' +
    h(t('Select or drag a year on the ruler')) + '" style="height:' + px(jiapuNode.rulerHeight) + '">' +
    ticks + '<span id="asof-handle" hidden></span>' + strip + '</div>' + bottom + '</div>';
}

function dateRows(label, entries) {
  if (!entries?.length) return '';
  const labels = {preferred:'Provisional preferred date', alternative:'Source alternative date', unresolved:'Date choice unresolved'};
  return '<dt>' + ui(label) + '</dt><dd>' + entries.map(entry =>
    '<div>' + [compactYears(entry.year_label), compactAge(entry.source_date)].filter(Boolean).map(h).join(' · ') +
    (labels[entry.choice] ? ' <small>' + ui(labels[entry.choice]) + '</small>' : '') + '</div>'
  ).join('') + '</dd>';
}

function ordinalCitation(source) {
  if (source?.jiapu_sample) {
    return '<span title="' + h(source.jiapu_sample) + '">' + ui('Jiāpu example · provisional') + '</span>';
  }
  if (source?.url?.startsWith('https://zh.wikisource.org/wiki/')) {
    const book = source.work_id === 'w-jiutangshu' ? '舊唐書' : '南史';
    return '<a href="' + h(source.url) + '">《' + book + '》' + h(source.url.split('/').pop()) +
      ' · ' + h(source.section) + '</a>';
  }
  if (!source?.paragraph_id) return 'CBR';
  const chapter = source.chapter_id || source.paragraph_id.split(':')[0];
  const [, work, volume] = chapter.split('-');
  const book = {jiutangshu:'舊唐書', liangshu:'梁書', zhoushu:'周書'}[work];
  const query = new URLSearchParams({work:source.work_id || 'w-' + work,
    book:source.book_id || 'b-' + work + '-' + volume, chapter, passage:source.paragraph_id});
  const label = book ? '《' + book + '》卷' + Number(volume) :
    source.title ? h(source.title) : source.kind === 'epitaph' ? ui('Epitaph') : h(source.paragraph_id);
  return '<a href="reader.html#' + h(query.toString()) + '">' + label + '</a>';
}

function siblingRows(profile) {
  let rows = '';
  for (const field of ['birth_order', 'maternal_birth_order']) {
    const order = profile[field];
    const claims = profile[field + '_variants'] || [];
    const example = order || claims[0];
    if (!example) continue;
    const scope = example.scope === 'sons_of_parent' ? 'Among sons' :
      example.scope === 'daughters_of_parent' ? 'Among daughters' : 'Among all children';
    const maternal = example.parent_role === 'mother';
    const parents = maternal ? profile.family?.mother : profile.family?.ancestors?.[0];
    const parent = parents?.find(row => row.id === example.parent_person_id);
    const reading = row => ui(scope) + ' ' + h(String(row.ordinal)) + ' · ' + ordinalCitation(row.ordinal_source);
    if (order) rows += '<dt>' + ui(maternal ? 'Among this mother’s children' : 'Birth order') +
      '</dt><dd>' + (parent ? h(titleFirstLabel(parent.label)) + ' · ' : '') + reading(order) + '</dd>';
    const variants = claims.filter(row => row.ordinal !== order?.ordinal).map(reading);
    const holder = profile[field + '_claimed_by'];
    if (holder) variants.push(ordinalCitation(holder.ordinal_source) + ' ' +
      ui('Rank {rank} assigned to', {rank:example.ordinal}) + ' <a href="' + h(timelineURL(holder.person_id)) +
      '">' + h(titleFirstLabel(holder.label) || holder.person_id) + '</a>');
    if (variants.length) rows += '<dt>' + ui('Sources disagree') + '</dt><dd>' + variants.join('<br>') + '</dd>';
  }
  if (profile.sampleBirth) rows += '<dt>' + ui('Jiāpu layout year') + '</dt><dd title="' +
    h(profile.sampleBirth[1]) + '">' + h(yearLabel(profile.sampleBirth[0])) + '</dd>';
  return rows;
}

function eventSources(profile) {
  const notes = [];
  if (profile.honourSource && profile.posthumousImperial) {
    const [book,url] = profile.honourSource;
    notes.push('<a href="' + h(url) + '">《' + h(book) + '》</a>');
  }
  if (profile.timelineEvents.some(e => e.source)) notes.push(ui('Jiāpu historical examples · Chinese calendar years'));
  if (profile.timelineEvents.some(e => e.passages)) notes.push(ui('Shiji 6 · editorial year alignment'));
  return notes.length ? '<p class="note">' + notes.join(' · ') + '</p>' : '';
}

function summaryHTML(profile) {
  const dates = dateRows('Birth', profile.life?.birth) + dateRows('Death', profile.life?.death);
  return (profile.jiguan?.length ? '<p>' + h(profile.jiguan.join(' · ')) + '</p>' : '') +
    (dates ? '<dl>' + dates + '</dl>' : profile.sampleBirth ? '' : '<p>' + ui('Dates unrecorded') + '</p>') +
    (profile.qualifications?.length ? '<p class="note">' + h(profile.qualifications.join('、')) + '</p>' : '');
}

async function loadDetails(selection) {
  if (selection.stage === 'loading' || selection.stage === 'ready') return;
  selection.stage = 'loading';
  detailRetry.hidden = true;
  detailStatus.hidden = false;
  detailBody.setAttribute('aria-busy', 'true');
  bindText(detailStatus, 'Loading the cited CBR profile…');
  try {
    const {loadPerson, loadProfileSourceRef, personCard} = await import('./cbr-person.js');
    const [profile, sourceRef] = await Promise.all([loadPerson(selection.id), loadProfileSourceRef()]);
    if (detailSelection !== selection) return;
    if (profile.id !== selection.id) throw Error('CBR profile ID differs from selection');
    detailBody.innerHTML = personCard(profile, true, sourceRef, null, null, {showHeading:false});
    selection.stage = 'ready';
    detailStatus.hidden = true;
  } catch {
    if (detailSelection !== selection) return;
    selection.stage = 'error';
    bindText(detailStatus, 'The cited profile could not be loaded.');
    detailRetry.hidden = false;
  } finally {
    if (detailSelection === selection) detailBody.removeAttribute('aria-busy');
  }
}

const evidence = byId('timeline-evidence');
const editing = () => byId('jp-editor');
const canLeave = () => !editing()?.querySelector('.changed') || confirm(t('Discard unsaved edits?'));
const hiddenEvents = new Set();

function setBands(kind, visible) {
  if (visible) hiddenEvents.delete(kind); else hiddenEvents.add(kind);
  if (session?.layout) refresh(session);
}

function syncBandButtons() {
  for (const chip of detailHeader.querySelectorAll('button[data-band]')) {
    chip.setAttribute('aria-pressed', String(!hiddenEvents.has(chip.dataset.band)));
  }
}

function updateDetails(state, node) {
  const id = state.collection ? node.id : state.db.people[node.id].cbrPersonId;
  if (editing()) return;
  const other = counterpart(state.layout.nodes,node);
  const jumpLabel = node.adoptionSuffix === '出嗣' ? 'Go to adoptive family' :
    node.adoptionSuffix === '入嗣' ? 'Go to birth family' :
    other ? (other.isSpouse ? 'Go to married household' : 'Go to natal household') : '';
  if (detailSelection?.id === id && detailSelection.state === state && detailSelection.jumpLabel === jumpLabel) return syncBandButtons();
  if (state.collection) {
    detailSelection = {id,state,jumpLabel};
    evidence.open = false;
    evidence.hidden = true;
    detailHeader.innerHTML = collectionPanel(state.collection,id,h,node.isGeneration ? node.title : '');
    if (jumpLabel) detailHeader.querySelector('.jp-links').insertAdjacentHTML('beforeend',
      '<button type="button" data-panel="counterpart">' + ui(jumpLabel) + '</button>');
    details.scrollTop = 0;
    return;
  }
  const profile = profiles.get(id);
  detailSelection = {id, state, stage:'summary', jumpLabel};
  detailBody.replaceChildren();
  detailBody.removeAttribute('aria-busy');
  detailStatus.hidden = detailRetry.hidden = true;
  evidence.open = evidence.hidden = false;
  byId('evidence-summary').innerHTML = summaryHTML(profile) + eventSources(profile);
  detailHeader.innerHTML = profilePanel(profile, state.id, siblingRows(profile));
  syncBandButtons();
  if (jumpLabel) detailHeader.querySelector('.jp-links').insertAdjacentHTML('beforeend',
    '<button type="button" data-panel="counterpart">' + ui(jumpLabel) + '</button>');
  details.scrollTop = 0;
  void hydratePlaces(detailHeader.querySelector('.jp-place'),profile);
  void hydrateRelatives(byId('jp-relatives'), profile, profiles, load, () => refresh(state));
}

function jumpToOther(state, node) {
  if (!node) return false;
  let target = counterpart(state.layout.nodes,node);
  if (!target && node.adoptionSuffix) {
    // Reopen only the route to the other parent, preserving manual folds
    // on the child's own two occurrences and on unrelated households.
    const person = state.db.people[node.id];
    const seen = new Set([node.id]);
    let id = node.adoptionSuffix === '入嗣' ? person.bioFatherId
      : person.adoptiveFatherIds.find(id => state.db.people[id]);
    while (state.db.people[id] && !seen.has(id)) {
      seen.add(id);
      state.overrides.set(id,true);
      id = state.db.people[id].bioFatherId;
    }
    refresh(state,node.renderKey);
    target = counterpart(state.layout.nodes,node);
  }
  if (!target) return false;
  state.interacted = true;
  state.selectedKey = target.renderKey;
  refresh(state,target.renderKey);
  closePanel();
  const control = viewport.querySelector('.timeline-person[aria-pressed="true"]');
  control?.focus({preventScroll:true});
  control?.scrollIntoView({block:'center', inline:'center'});
  return true;
}

function finishEditing() {
  detailHeader.replaceChildren();
  detailSelection = undefined;
  refresh(session);
}

function appendEvent() {
  byId('jp-event-list').insertAdjacentHTML('beforeend',eventEditor());
  byId('jp-event-list').lastElementChild.querySelector('input').focus();
}

evidence.addEventListener('toggle', () => {
  if (evidence.open && detailSelection && !session?.collection) void loadDetails(detailSelection);
});
detailHeader.addEventListener('input', event => event.target.classList.add('changed'));
detailHeader.addEventListener('click', event => {
  const chip = event.target.closest('button[data-band]');
  if (chip) {
    setBands(chip.dataset.band,hiddenEvents.has(chip.dataset.band));
    return;
  }
  const date = event.target.closest('button[data-at-year]');
  if (date && session?.layout) {
    if (!view.showTimeline) {
      byId('timeline-workspace').querySelector('[data-view="showTimeline"]').checked = view.showTimeline = true;
      refresh(session);
    }
    setYear(Number(date.dataset.atYear),true);
    return;
  }
  const action = event.target.closest('[data-panel]')?.dataset.panel;
  if (!action || !detailSelection) return;
  const {id} = detailSelection;
  if (action === 'counterpart') {
    const current = session.layout.nodes.find(node => node.renderKey === session.selectedKey);
    if (!jumpToOther(session,current)) statusText('The other household is not visible.');
    return;
  }
  if (action === 'edit' || action === 'add') {
    evidence.hidden = true;
    detailHeader.innerHTML = profileEditor(profiles.get(id));
    details.scrollTop = 0;
    if (action === 'add') appendEvent();
    else editing().elements.surname.focus({preventScroll:true});
  } else if (action === 'more') appendEvent();
  else if (action === 'remove') {
    event.target.closest('fieldset').remove();
    editing().querySelector('footer').classList.add('changed');
  } else if (action === 'cancel') finishEditing();
  else if (action === 'reset' && confirm(t('Remove this local copy and show the CBR record?'))) {
    try { discardLocal(id); } catch (error) { alert(t(error.message)); return; }
    finishEditing();
  }
});

detailHeader.addEventListener('submit', event => {
  event.preventDefault();
  const {id} = detailSelection;
  try {
    saveLocal(id, editorValues(event.target), displayPerson(toTreePerson(profiles.get(id)), null));
  } catch (error) {
    const warning = event.target.querySelector('[role="alert"]');
    warning.hidden = false;
    warning.textContent = t(error.message);
    return;
  }
  finishEditing();
});

function eventMenu(people, collection) {
  const names = new Set(collection ? [] : ['皇帝','太子','宰相','皇后']);
  for (const p of Object.values(people)) for (const event of p.events) {
    const kind = collection ? event.name : eventGroup(event);
    if (kind) names.add(kind);
  }
  const menu = byId('tree-events');
  const html = [...names].map(name =>
    '<label><input type="checkbox" data-kind="' + h(name) + '"' + (hiddenEvents.has(name) ? '' : ' checked') +
    '><i style="background:' + (examColors.get(name) || eventColor({name})) + '"></i>' + h(name) + '</label>').join('');
  menu.parentElement.hidden = !names.size;
  if (menu.innerHTML !== html) menu.innerHTML = html;
}

function focusNode(state) {
  return state.layout.nodes.find(node => node.id === state.focusId && !node.isSpouse)
    || state.layout.nodes.find(node => node.id === state.focusId);
}

function center(state) {
  const frame = focusFrame(state.layout.nodes, state.focusId, state.db.activeRootId);
  if (frame) viewport.scrollTo({left:frame.left * unit, top:frame.top * unit});
}

// An indexed relative can have a profile without a place on the chart.
// Centre on the closest recorded household, never add a root to satisfy a URL.
function chartAnchor(collection, scope, id) {
  if (!id || !scope || scope.visible(id)) return id;
  const queue = new Set([id]);
  for (const key of queue) {
    if (scope.visible(key)) return key;
    for (const edge of collection.profiles.get(key).links) {
      if (edge.status !== 'proposed') queue.add(edge.from === key ? edge.to : edge.from);
    }
  }
}

function refresh(state, anchorKey = state.selectedKey, recenter = false) {
  if (session !== state) return;
  const previous = state.layout?.nodes.find(node => node.renderKey === anchorKey);
  const {scrollLeft, scrollTop} = viewport;
  if (state.collection) {
    const split = !view.showTimeline && state.registers.size > 1;
    if (split && !state.registerKey) {
      const target = previous?.id || state.pinned || state.focusId;
      state.registerKey = [...state.registers].find(([,ids])=>ids.has(target))?.[0] || state.registers.keys().next().value;
    }
    if (!split) state.registerKey = undefined;
    if (state.filterKey !== state.registerKey || !state.filterBar) {
      const bar = familyFilters(state);
      if (state.filterBar) state.filterBar.replaceWith(bar);
      else collectionBar.prepend(bar);
      state.filterBar = bar;
      state.filterKey = state.registerKey;
    }
    state.db = projectCollection(state.collection,state.filters,state.pinned,hiddenEvents,state.registers.get(state.registerKey));
  } else state.db = project(state.tree.project());
  eventMenu(state.db.people,state.collection);
  if (state.collection && !state.db.activeRootId) {
    state.layout = detailSelection = undefined;
    detailHeader.replaceChildren();
    updateDirectory(state);
    viewport.replaceChildren();
    statusText('{count} people shown',{count:0});
    const empty = document.createElement('p');
    empty.className = 'collection-empty';
    empty.textContent = '請選擇科名、人物或全譜。';
    viewport.append(empty);
    return;
  }
  if (state.collection && !state.db.people[state.focusId]) state.focusId = state.db.activeRootId;
  state.layout = layoutFor(state.db, state);
  const {nodes} = state.layout;
  if (!nodes.length) return;
  const selected = nodes.find(node => node.renderKey === state.selectedKey) || focusNode(state) || nodes[0];
  const profile = state.requested && !nodes.some(n=>n.id === state.requested) ? state.requested : undefined;
  state.selectedKey = profile ? undefined : selected.renderKey;
  const active = document.activeElement;
  const activeKey = active?.dataset.key;
  const container = details.contains(active) ? details : viewport;
  viewport.innerHTML = chartHTML(state);
  updateDirectory(state,profile || selected.id);
  updateDetails(state, profile ? {id:profile} : selected);
  if (profile && state.opening && window.matchMedia('(max-width: 780px)').matches) details.classList.add('shown');
  delete subject.dataset.i18n;
  subject.textContent = state.registerKey ? state.collection.manifest.groups[state.registerKey] :
    state.collection?.manifest.title || personLabel(state.db.people[state.focusId]) || timelineName(profiles.get(state.id));
  paintYear(state);
  details.hidden = false;
  const current = nodes.find(node => node.renderKey === anchorKey);
  if (state.opening && !state.interacted) {
    center(state);
  } else if (previous && current && !recenter) {
    viewport.scrollLeft = scrollLeft + (current.x - previous.x) * unit;
    viewport.scrollTop = scrollTop + (current.y - previous.y) * unit;
  } else if (recenter || !previous) {
    center(state);
  }
  if (activeKey) {
    [...container.querySelectorAll('button[data-key]')].find(button =>
      button.dataset.key === activeKey && button.dataset.action === active.dataset.action)?.focus({preventScroll:true});
  }
  if (state.tree?.failed.size) statusText('Some relatives could not be loaded. Try expanding again.');
  else statusText('{count} people shown', {count:new Set(nodes.map(node => node.id)).size});
  document.title = subject.textContent + ' · ' + t('Family timeline');
}

const familyMenu = subject.closest('details');
const collectionNav = familyMenu.querySelector('nav');
const directory = document.createElement('aside');
directory.className = 'tree-directory';
directory.id = 'tree-directory';
directory.setAttribute('aria-label','譜中人物');
directory.innerHTML = '<div class="directory-head">人物 <span id="directory-count"></span>' +
  '<button type="button" aria-label="收起人物搜尋">×</button></div>' +
  '<input id="tree-filter" type="search" placeholder="搜尋姓名、別名、年份" aria-label="搜尋譜中人物">' +
  '<div id="people-list"></div><a class="directory-more" href="cbr.html">搜尋全部 CBR 人物 ↗</a>';
workspace.prepend(directory);
const search = byId('tree-filter');
const list = byId('people-list');
const searchOpen = document.createElement('button');
searchOpen.type = 'button';
searchOpen.className = 'directory-open';
searchOpen.textContent = '搜尋';
searchOpen.setAttribute('aria-controls',directory.id);
workspace.querySelector('.tree-bar').prepend(searchOpen);
function showDirectory(open) {
  directory.classList.toggle('shown',open);
  searchOpen.setAttribute('aria-expanded',String(open));
  if (open) {
    details.classList.remove('shown');
    search.focus();
  }
}
searchOpen.onclick = () => showDirectory(true);
directory.querySelector('button').onclick = () => { showDirectory(false); searchOpen.focus(); };
let entries = [], directoryOwner, selectedProfile;
function searchResults() {
  const terms = search.value.trim().toLowerCase().split(/\s+/);
  const results = entries.filter(p => terms.every(term => p.key.includes(term)));
  byId('directory-count').textContent = (search.value.trim() ? results.length + ' / ' : '') + entries.length;
  list.innerHTML = results.map(p => '<a href="' + h(p.href) + '" data-profile="' + h(p.id) + '"' +
    (selectedProfile === p.id ? ' aria-current="true"' : '') + '><span>' + h(p.name) + '</span>' +
    '<small>' + h(p.info) + '</small></a>').join('') || '<p>查無人物</p>';
  list.scrollTop = 0;
  directory.querySelector('.directory-more').href = 'cbr.html?q=' + encodeURIComponent(search.value.trim());
}
function updateDirectory(state, selected) {
  const family = state.collection;
  if (directoryOwner !== (family || state)) search.value = '';
  directoryOwner = family || state;
  selectedProfile = selected;
  const visible = new Set(state.layout?.nodes.map(n => n.id));
  const rows = family ? family.profiles.values() : Object.values(state.db.people);
  entries = Array.from(rows,p => {
    const name = family ? p.name : personLabel(p);
    const years = family ? [p.birth || (p.birthCirca && '約' + p.birthCirca),p.death] : [p.bYear,p.dYear];
    const dates = years.some(Boolean) ? years.map(y=>y || '？').join('–') : '';
    const alias = family ? p.alias : p.addendum;
    const exams = family ? p.exams.filter(e => e.status === 'accepted').map(e => e.type).join(' ') : '';
    const group = family ? family.manifest.groups[p.group] : '';
    const info = [alias,dates || group,exams].filter(Boolean).join(' · ');
    const href = family ? familyLink(family.manifest.id,p.id) : timelineURL(p.cbrPersonId);
    const origin = family ? hometownSource(family.people,p.id)?.hometown : '';
    return {name,info,href,id:p.id,shown:visible.has(p.id),key:[name,p.title,info,group,origin].join(' ').toLowerCase()};
  });
  entries.sort((a,b) => Number(b.shown) - Number(a.shown));
  search.placeholder = family ? '搜尋姓名、別名、籍貫、科名' : '搜尋本圖姓名、別名、年份';
  const top = list.scrollTop;
  searchResults();
  list.scrollTop = top;
  markProfile(selected);
}
function markProfile(id) {
  selectedProfile = id;
  list.querySelector('[aria-current]')?.removeAttribute('aria-current');
  const row = id && list.querySelector('[data-profile="' + CSS.escape(id) + '"]');
  if (row) {
    row.setAttribute('aria-current','true');
    if (document.activeElement !== search) row.scrollIntoView({block:'nearest'});
  }
}
search.addEventListener('input',searchResults);
search.addEventListener('keydown',event => {
  if (event.key === 'Enter') list.querySelector('a')?.click();
});
list.addEventListener('click',event => {
  const a = event.target.closest('a');
  if (!a || event.metaKey || event.ctrlKey || event.shiftKey || !session) return;
  showDirectory(false);
  if (location.hash === a.hash) {
    event.preventDefault();
    void navigate();
  }
});
document.addEventListener('pointerdown',event => {
  if (!directory.contains(event.target) && event.target !== searchOpen) showDirectory(false);
});
const collectionBar = document.createElement('div');
collectionBar.className = 'collection-bar';
collectionBar.hidden = true;
viewport.before(collectionBar);
const pendingCollections = new Map();
const filterChoices = new Map();
let cbrMaternal, familyMaternal = true;

familyMenu.addEventListener('toggle', async () => {
  if (!familyMenu.open || collectionNav.querySelector('[data-family]')) return;
  try {
    const {collections} = await getCatalogue();
    if (collectionNav.querySelector('[data-family]')) return;
    for (const item of collections) {
      const a = document.createElement('a');
      a.href = familyLink(item.id);
      a.dataset.family = item.id;
      a.textContent = '家譜 · ' + item.title;
      collectionNav.append(a);
    }
  } catch { /* A repository outage must not block the CBR menu. */ }
});

function familyFilters(state) {
  const {manifest,profiles} = state.collection;
  const bar = document.createElement('div');
  bar.className = 'collection-filters';
  bar.setAttribute('role','group');
  bar.setAttribute('aria-label','篩選世系');
  const choices = state.filters;
  const branch = state.registers.get(state.registerKey);
  if (branch) {
    const picker = document.createElement('div');
    picker.className = 'register-switch';
    picker.setAttribute('role','group');
    picker.setAttribute('aria-label','切換支系');
    for (const key of state.registers.keys()) {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.register = key;
      button.textContent = manifest.groups[key];
      button.setAttribute('aria-pressed',String(key === state.registerKey));
      button.onclick = () => {
        if (key === state.registerKey) return;
        state.registerKey = key;
        state.requested = state.pinned = state.selectedKey = state.focusId = undefined;
        state.overrides.clear();
        search.value = '';
        history.replaceState(null,'',familyLink(manifest.id));
        closePanel();
        refresh(state,undefined,true);
        state.filterBar.querySelector('[aria-pressed=true]')?.focus({preventScroll:true});
      };
      picker.append(button);
    }
    bar.append(picker);
  }
  if (!manifest.defaultView) return bar;
  function add(kind, values, label, hint) {
    const container = document.createElement('label');
    if (hint) container.title = hint;
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.checked = kind === 'full' ? choices.full : values.every(value => choices[kind].has(value));
    input.dataset.filter = values.join(',');
    input.disabled = choices.full && kind !== 'full';
    input.addEventListener('change', () => {
      if (kind === 'full') {
        choices.full = input.checked;
        for (const child of bar.querySelectorAll('input')) if (child !== input) child.disabled = choices.full;
      } else for (const value of values) {
        if (input.checked) choices[kind].add(value);
        else choices[kind].delete(value);
      }
      state.requested = state.pinned = undefined;
      state.overrides.clear();
      if (location.hash !== familyLink(manifest.id)) history.replaceState(null,'',familyLink(manifest.id));
      const anchor = state.selectedKey;
      refresh(state,anchor);
      if (state.layout && state.selectedKey !== anchor) center(state);
    });
    container.append(input,label);
    bar.append(container);
  }
  for (const degree of manifest.defaultView.degrees) {
    const matches = [...profiles.values()].filter(p => (!branch || branch.has(p.id)) && degreeMatch(p,degree,choices.scope));
    const own = matches.filter(p=>p.group === state.registerKey).length;
    const hint = branch && own !== matches.length
      ? manifest.groups[state.registerKey] + '本支 ' + own + ' 人，另含姻親及女系後人 ' + (matches.length-own) + ' 人' : '';
    add('degrees',[degree],degree + ' ' + matches.length,hint);
  }
  for (const p of manifest.defaultView.people) {
    const ids = (p.ids ?? [p.id]).filter(id=>!choices.scope || choices.scope.visible(id));
    if (!ids.length) continue;
    if (!branch || ids.some(id=>branch.has(id))) add('people',ids,p.label);
  }
  add('full',['all'],branch ? '本支全部' : '全譜');
  return bar;
}

async function openCollection(id) {
  const state = {id,opening:true,overrides:new Map()};
  session = state;
  statusText('Loading the family timeline…');
  viewport.setAttribute('aria-busy','true');
  try {
    const match = /^jiapu\/([a-z][a-z0-9-]*)(?:\/(p[0-9]+))?$/.exec(id);
    if (!match) throw new Error('Invalid family link');
    const [,slug,person] = match;
    if (!pendingCollections.has(slug)) {
      pendingCollections.set(slug,loadCollection(slug).catch(error => {
        pendingCollections.delete(slug);
        throw error;
      }));
    }
    const collection = await pendingCollections.get(slug);
    if (session !== state) return;
    if (person && !collection.profiles.has(person)) throw new Error('Unknown profile');
    state.collection = collection;
    if (!filterChoices.has(slug)) filterChoices.set(slug,initialFilters(collection));
    state.filters = filterChoices.get(slug);
    state.requested = person;
    state.pinned = state.focusId = chartAnchor(collection,state.filters.scope,person);
    const {manifest} = collection;
    collectionBar.replaceChildren();
    state.registers = registerViews(collection.people);
    const tools = document.createElement('div');
    tools.className = 'collection-tools';
    const label = document.createElement('label');
    const generations = document.createElement('input');
    generations.type = 'checkbox';
    generations.dataset.generations = '';
    const preference = 'jiapu:' + slug + ':generations';
    state.showGenerations = true;
    try { state.showGenerations = localStorage.getItem(preference) !== 'off'; } catch {}
    generations.checked = state.showGenerations;
    generations.onchange = () => {
      state.showGenerations = generations.checked;
      try { localStorage.setItem(preference, generations.checked ? 'on' : 'off'); } catch {}
      detailSelection = undefined;
      refresh(state);
    };
    label.append(generations,'世次');
    tools.append(label);
    const reset = document.createElement('button');
    reset.type = 'button';
    reset.textContent = '還原';
    reset.onclick = () => {
      filterChoices.delete(slug);
      search.value = '';
      history.replaceState(null,'',familyLink(slug));
      void navigate();
    };
    if (manifest.defaultView) {
      const clear = document.createElement('button');
      clear.type = 'button';
      clear.textContent = '清除';
      clear.onclick = () => {
        state.filters.full = false;
        state.filters.people.clear();
        state.filters.degrees.clear();
        state.requested = state.pinned = state.selectedKey = undefined;
        state.overrides.clear();
        history.replaceState(null,'',familyLink(slug));
        state.filterBar.remove();
        state.filterBar = undefined;
        refresh(state);
      };
      tools.append(clear);
    }
    tools.append(reset);
    collectionBar.append(tools);
    collectionBar.hidden = false;
    refresh(state);
  } catch (error) {
    if (session !== state) return;
    session = undefined;
    bindText(subject,'Family timeline');
    collectionBar.hidden = true;
    const retry = document.createElement('button');
    retry.type = 'button';
    retry.textContent = '重新載入';
    retry.onclick = () => void navigate();
    viewport.replaceChildren('無法載入家譜，請核對連結或稍後再試。',retry);
    statusText('Family timeline');
  } finally {
    state.opening = false;
    if (!session || session === state) viewport.removeAttribute('aria-busy');
  }
}

async function navigate() {
  if (!canLeave()) {
    history.replaceState(null,'',timelineURL(session.id));
    return;
  }
  detailHeader.replaceChildren();
  list.replaceChildren();
  entries = [];
  byId('directory-count').textContent = '';
  collectionBar.hidden = true;
  workspace.classList.remove('collection-view');
  evidence.open = false;
  evidence.hidden = true;
  details.classList.remove('shown');
  viewport.replaceChildren();
  viewport.removeAttribute('aria-busy');
  if (session?.opening) sessions.delete(session.id);
  detailSelection = undefined;
  let id = '';
  try { id = decodeURIComponent(location.hash.slice(1)) || 'yqp_nlb_p1p_A'; } catch { /* Invalid link. */ }
  if (id.startsWith('jiapu/')) {
    workspace.classList.add('collection-view');
    if (cbrMaternal === undefined) cbrMaternal = view.showMaternal;
    else familyMaternal = view.showMaternal;
    workspace.querySelector('[data-view="showMaternal"]').checked = view.showMaternal = familyMaternal;
    return openCollection(id);
  }
  if (cbrMaternal !== undefined) {
    familyMaternal = view.showMaternal;
    workspace.querySelector('[data-view="showMaternal"]').checked = view.showMaternal = cbrMaternal;
    cbrMaternal = undefined;
  }
  if (!id) {
    session = undefined;
    bindText(subject, 'Family timeline');
    statusText('This CBR profile could not be loaded.');
    return;
  }
  if (sessions.has(id)) {
    session = sessions.get(id);
    refresh(session, undefined, true);
    return;
  }
  const state = {id, focusId:treeId(id), tree:createCbrTree({load}), overrides:new Map(), opening:true};
  session = state;
  sessions.set(id, state);
  viewport.setAttribute('aria-busy','true');
  statusText('Loading the family timeline…');
  try {
    state.ready = state.tree.open(id, {view, paternalLine:true, active:() => session === state,
      fits:(db, candidate, owner) => fits(state, db, candidate, owner), update:() => refresh(state)});
    await state.ready;
    refresh(state);
  } catch {
    if (sessions.get(id) === state) sessions.delete(id);
    if (session === state) {
      bindText(subject, 'Family timeline');
      statusText('This CBR profile could not be loaded.');
    }
  } finally {
    state.opening = false;
    if (session === state) viewport.removeAttribute('aria-busy');
  }
}

workspace.addEventListener('click', async event => {
  const button = event.target.closest('button[data-action]');
  const state = session;
  if (!button || !state?.layout || button.getAttribute('aria-disabled') === 'true') return;
  const node = state.layout.nodes.find(candidate => candidate.renderKey === button.dataset.key);
  if (!node) return;
  const action = button.dataset.action;
  state.interacted = true;
  if (action === 'select') {
    if (!canLeave()) return;
    if (editing()) { detailHeader.replaceChildren(); detailSelection = undefined; }
    if (event.target.closest('.jiapu-adoption') && jumpToOther(state,node)) return;
    state.requested = undefined;
    state.selectedKey = node.renderKey;
    markProfile(node.id);
    for (const control of viewport.querySelectorAll('.timeline-person')) {
      control.setAttribute('aria-pressed', String(control.dataset.key === node.renderKey));
    }
    updateDetails(state, node);
    paintYear(state);
    if (window.matchMedia('(max-width: 780px)').matches) {
      details.classList.add('shown');
      details.focus({preventScroll:true});
    }
  } else if (action === 'toggle') {
    state.overrides.set(occurrenceKey(node), node.iconType === 'plus');
    refresh(state, node.renderKey);
  } else if (action === 'load') {
    // An explicit expansion can arrive while the paternal path is opening.
    // Finish that projection before adding this household.
    if (state.opening) {
      try { await state.ready; } catch { return; }
      if (state !== session) return;
    }
    state.overrides.set(occurrenceKey(node), true);
    const source = state.db.people[node.id].cbrPersonId;
    const limit = Math.max(1, Math.floor(viewport.clientHeight / (unit * jiapuNode.rowStep)) - 1);
    const expansion = state.tree.expand(source, view, limit);
    refresh(state, node.renderKey);
    await expansion;
    refresh(state, node.renderKey);
  }
});
detailRetry.addEventListener('click', () => { if (detailSelection) void loadDetails(detailSelection); });
byId('timeline-center').addEventListener('click', () => {
  if (!session?.layout) return;
  if (!canLeave()) return;
  if (editing()) finishEditing();
  // A collapsed parent can hide the requested person. Reopen only that path.
  let id = session.focusId;
  const seen = new Set();
  while (id && id !== session.db.activeRootId && !seen.has(id)) {
    seen.add(id);
    id = session.db.people[id]?.bioFatherId;
    session.overrides.set(id, true);
  }
  session.selectedKey = undefined;
  refresh(session, undefined, true);
});
function closePanel() {
  if (!canLeave()) return;
  if (editing()) finishEditing();
  details.classList.remove('shown');
  viewport.focus({preventScroll:true});
}
byId('panel-open').addEventListener('click', () => details.classList.add('shown'));
byId('panel-close').addEventListener('click', closePanel);
const menus = [...document.querySelectorAll('.tree-menu')];
document.addEventListener('click', event => {
  for (const menu of menus) if (!menu.contains(event.target) || event.target.closest('a')) menu.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (directory.classList.contains('shown')) return showDirectory(false);
  const menu = menus.find(el => el.open);
  if (menu) menu.open = false;
  else if (session?.asOf && !editing()) setYear(null);
  else if (editing() && canLeave()) finishEditing();
  else if (details.classList.contains('shown') && !editing()) closePanel();
});
workspace.addEventListener('change', ({target}) => {
  const {view:key,kind} = target.dataset;
  if (key) view[key] = target.checked;
  else if (kind) return setBands(kind,target.checked);
  else return;
  if (session?.layout || session?.registers) refresh(session);
});
for (const button of workspace.querySelectorAll('[data-zoom]')) {
  button.addEventListener('click', () => {
    if (!session?.layout) return;
    const next = Math.max(60, Math.min(180, zoom + Number(button.dataset.zoom) * 10));
    const scale = next / zoom;
    const left = (viewport.scrollLeft + viewport.clientWidth / 2) * scale - viewport.clientWidth / 2;
    const top = (viewport.scrollTop + viewport.clientHeight / 2) * scale - viewport.clientHeight / 2;
    zoom = next;
    unit = displayUnit();
    byId('zoom').textContent = zoom + '%';
    session.interacted = true;
    refresh(session);
    viewport.scrollTo(left, top);
  });
}

const yearInput = byId('asof-year');
const yearOpen = byId('asof-open');
yearOpen.title = t('Select or drag a year on the ruler');

function paintYear(state, restore = false) {
  const year = view.showTimeline ? state.asOf : null;
  const active = validYear(year);
  yearOpen.hidden = active || !view.showTimeline;
  byId('asof-controls').hidden = !active;
  const line = byId('asof-line'), handle = byId('asof-handle');
  line.hidden = handle.hidden = !active;
  const entries = [...detailHeader.querySelectorAll('.jp-events li[data-from]')];
  const exact = entries.some(item => Number(item.dataset.from) === year);
  for (const item of entries) {
    const selected = active && (Number(item.dataset.from) === year ||
      !exact && Number(item.dataset.from) < year && year <= Number(item.dataset.to));
    if (selected) item.setAttribute('aria-current','date');
    else item.removeAttribute('aria-current');
  }
  if (active) {
    yearInput.value = year;
    line.style.left = handle.style.left = px(rulerX(state.layout,year));
    handle.textContent = year < 0 ? '前' + -year : year;
  }
  if (state.collection || (!active && !restore && !state.datedHeading)) return;
  state.datedHeading = active;
  const cache = new Map();
  function at(id) {
    const p = state.db.people[id];
    if (!cache.has(id)) cache.set(id, personAt(p,profiles.get(p.cbrPersonId),year,p.localFields));
    return cache.get(id);
  }
  // Update both text layers in place. The line must never move the tree.
  const buttons = viewport.querySelectorAll('.timeline-person');
  state.layout.nodes.forEach((base,i) => {
    const p = state.db.people[base.id], current = at(base.id);
    const button = buttons[i];
    if (!button || !restore && current.title === p.title && current.firstname === p.firstname &&
        current.surname === p.surname && current.addendum === p.addendum && !button.dataset.dated) return;
    const n = nodeAt(base,p,current);
    const html = labelHTML(n,p.inferredHometown);
    if (button.dataset.dated === html) return;
    button.dataset.dated = html;
    for (const layer of button.querySelectorAll('.jiapu-label')) layer.innerHTML = html;
    const text = (n.title || '') + (n.hometownPrefix || '') + (n.hideNameText ? '' : n.nameText || n.rawNameText || '');
    button.setAttribute('aria-label',[text || personLabel(current),n.adoptionSuffix,n.relationshipCaption].filter(Boolean).join(' · '));
  });
  subject.textContent = personLabel(at(state.focusId)) || timelineName(profiles.get(state.id));
  const selected = state.layout.nodes.find(n => n.renderKey === state.selectedKey);
  const header = detailHeader.querySelector('.jp-name');
  if (selected && header && !editing()) {
    const p = at(selected.id);
    header.innerHTML = panelName(p);
    detailHeader.querySelector('.jp-addendum').textContent = p.addendum || '';
  }
}

function setYear(year, reveal = false) {
  if (!session?.layout || !view.showTimeline) return;
  const layout = session.layout;
  if (year !== null && (!validYear(year) || rulerX(layout,year) < 0 ||
      rulerX(layout,year) > layout.maxR)) {
    yearInput.value = session.asOf ?? '';
    return;
  }
  session.interacted = true;
  session.asOf = year;
  paintYear(session,year === null);
  if (year && reveal) {
    const x = rulerX(layout,year) * unit;
    const left = x - viewport.scrollLeft;
    if (left < 28 || left > viewport.clientWidth - 28) viewport.scrollLeft = x - viewport.clientWidth / 2;
  }
}
yearOpen.addEventListener('click', () => {
  if (!session?.layout) return;
  const node = focusNode(session);
  const x = node.x + jiapuNode.leftPad + Math.min(node.w / 2,180);
  setYear(rulerYear(session.layout,x),true);
  yearInput.focus({preventScroll:true});
  yearInput.select();
});
byId('asof-clear').addEventListener('click', () => setYear(null));
yearInput.addEventListener('change', () => setYear(yearInput.valueAsNumber,true));
yearInput.addEventListener('keydown', event => {
  const step = {ArrowUp:1,ArrowDown:-1,ArrowLeft:-1,ArrowRight:1}[event.key];
  if (step || event.key === 'Enter') {
    event.preventDefault();
    setYear(step ? nextYear(session.asOf,step) : yearInput.valueAsNumber,true);
  }
});
function scrub(event) {
  const x = event.clientX - viewport.getBoundingClientRect().left + viewport.scrollLeft;
  setYear(rulerYear(session.layout,x / unit));
}

// The ruler drags the date. The rest of the canvas pans normally.
let pan;
viewport.addEventListener('pointerdown', event => {
  if (view.showTimeline && session?.layout && event.button === 0 && event.target.closest('.timeline-axis')) {
    event.preventDefault();
    pan = {ruler:true,id:event.pointerId};
    viewport.setPointerCapture(event.pointerId);
    scrub(event);
    return;
  }
  if (event.pointerType !== 'mouse' || event.button !== 0) return;
  pan = {x:event.clientX,y:event.clientY,left:viewport.scrollLeft,top:viewport.scrollTop,id:event.pointerId};
});
viewport.addEventListener('dragstart', event => event.preventDefault());
viewport.addEventListener('pointermove', event => {
  if (!pan || event.pointerId !== pan.id || !(event.buttons & 1)) return;
  if (pan.ruler) return scrub(event);
  const dx = pan.x - event.clientX, dy = pan.y - event.clientY;
  if (!viewport.hasPointerCapture(pan.id)) {
    if (Math.hypot(dx,dy) < 5) return;
    viewport.setPointerCapture(pan.id);
    viewport.classList.add('panning');
    if (session) session.interacted = true;
  }
  viewport.scrollTo(pan.left + dx,pan.top + dy);
});
for (const type of ['pointerup','pointercancel','lostpointercapture']) viewport.addEventListener(type, () => {
  pan = null;
  viewport.classList.remove('panning');
});
window.addEventListener('beforeunload', event => {
  if (editing()?.querySelector('.changed')) { event.preventDefault(); event.returnValue = true; }
});
window.addEventListener('hashchange', navigate);
window.addEventListener('resize', () => {
  const next = displayUnit();
  if (unit === next && viewportWidth === window.innerWidth) return;
  viewportWidth = window.innerWidth;
  unit = next;
  if (session?.layout) refresh(session, undefined, true);
});
window.addEventListener('renwen:languagechange', () => { if (session?.layout) refresh(session); });
document.body.classList.toggle('jiapu-android', /Android/i.test(navigator.userAgent));
applyTranslations();
void navigate();
