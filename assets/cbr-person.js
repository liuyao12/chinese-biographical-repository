import {compactAge, compactYears, yearWithCycle, calculatedAge, agePhrase} from './year-display.js';
import {titleFirstLabel} from './jiapu/layout/contextual-dynasty-title.js';
import {chronologyWitnesses} from './sample-chronology.js';
import {chronologyReading, editorialYear, directoryDeath, directoryName, directoryReading} from './directory-reading.js';
import {formalTitle, recordedNaming, hereditaryHeadingTitle} from './formal-title.js';
import {loadPersonSummary, personSummaryCard} from './person-summary.js';
import {resolveProfilePassages} from './passage-refs.js';
import {declinedNobleOutcomeUnreported,nobleHouseholds} from './noble-declination.js';
import {sourceCitation,loadChapterDirectory} from './source-caption.js';
import {principalOccurrences,occurrenceCountLabel} from './occurrence-counts.js';
import {referentCasesHTML} from './referent-interpretations.js';
import {escapeHTML as h} from './core.js';
import {sourcePassageURL} from './corpus-reader.js';
import {yearLabel} from './historical-tables.js';
import {traceFamily} from './person-family.js';
import {summarizeLife, ageLabel, birthFromDeath, lifeYearLabel as storedYear, civilYearLabelData, sourceDateLabel, studyReferencesHTML} from './person-life.js';
import {t,ui} from './i18n.js';
import {loadWorkTitles} from './work-titles.js';
import {challengedOffice, challengedOfficeBadge, challengedOfficeEvidence, sourceDetailsHTML} from './person-source-details.js';
import {summarizeNameComponents, nameAliases, displayPersonalName, recordAliases, aliasTypeLabel} from './name-components.js';
export async function loadFamily(p) {
  const [family, summary] = await Promise.all([traceFamily(p, loadPerson), loadPersonSummary(p.id).catch(() => null)]);
  // Keep the full evidence on each row, and use the same display order as
  // the compact roster only when it describes the same set of children.
  const positions = new Map(summary?.family?.children?.map((row, index) => [row.id, index]));
  if (positions.size === family.children.length && family.children.every(row => positions.has(row.id))) {
    family.children.sort((a,b) => positions.get(a.id) - positions.get(b.id));
  }
  return family;
}
export {nativeTableURL as tableOccurrenceURL} from './native-table-links.js';
import {nativeTableURL as tableOccurrenceURL, nativeProfileURL} from './native-table-links.js';
export function sourceReferenceQuote(reference) {
  const raw = typeof reference?.quote === 'string' ? reference.quote : '';
  if (reference?.quote_format !== 'kanripo_line_wrapped' || typeof reference.display_quote !== 'string') return raw;
  const plain = raw.replace(/<pb:[^>]*>/g, '').replace(/[\s¶/]/g, '');
  return reference.display_quote === plain ? reference.display_quote : raw;
}
const cache = new Map();
let sourceWorkTitles,sourceChapterDirectory,sourceRefRequest;
export function loadProfileSourceRef() {
  return sourceRefRequest ||= fetch('deployment.json').then(async response => {
    if (!response.ok) return 'main';
    const {commit} = await response.json();
    return /^[a-f0-9]{40}$/.test(commit) ? commit : 'main';
  }).catch(() => 'main');
}
const detailWorkTitles = () => sourceWorkTitles ||= loadWorkTitles();
const detailChapterDirectory = () => sourceChapterDirectory ||= loadChapterDirectory();
export const profileURL = (id, tableID = '') => 'person.html' + (/^shiji-\d{3}$/.test(tableID) ? '?table=' + encodeURIComponent(tableID) : '') + '#' + encodeURIComponent(id);
export async function loadPerson(id, initial = null) {
  if (!cache.has(id)) {
    const person = initial?.id === id
      ? Promise.resolve(initial)
      : fetch('data/corpus/profiles/' + encodeURIComponent(id) + '.json').then(async r => {
        if (!r.ok) throw Error('人物資料尚未載入');
        return r.json();
      });
    cache.set(id, person.then(resolveProfilePassages).then(async p => {
      if (!(p.occurrences?.length || (p.titles || []).some(challengedOffice) || p.source_details?.length)) return p;
      const [titles,directory] = await Promise.all([detailWorkTitles(),detailChapterDirectory()]);
      return {...p,source_work_titles:titles,source_chapter_directory:directory};
    }).catch(e => {cache.delete(id); throw e;}));
  }
  return cache.get(id);
}
const sourceEvidenceLinks = (evidence, sources = []) => (evidence || []).map(e => {
  if (e.kind === 'table_cell') {
    const url = tableOccurrenceURL({...e, cell_id:e.table_cell_id});
    const witness = sources.find(x => x.source_id === e.source_id && x.work_id === e.work_id
      && x.book_id === e.book_id && x.chapter_id === e.chapter_id
      && x.source?.revision === e.source_revision);
    let fixed = '';
    try {const u = new URL(witness?.source?.revision_url); if (['http:', 'https:'].includes(u.protocol)) fixed = u.href;} catch {}
    const subjectURL = e.subject_table_cell_id && tableOccurrenceURL({...e, cell_id:e.subject_table_cell_id});
    return (url ? `<a href="${h(url)}">來源表格 →</a>` : '')
      + (subjectURL ? ` · <a class="person-table-subject-source" href="${h(subjectURL)}">${ui('Name in same row')}</a>` : '')
      + (fixed ? ` · <a class="person-fixed-table-source" href="${h(fixed)}" target="_blank" rel="noopener">${ui('Fixed source revision')}</a>` : '');
  }
  const url=sourcePassageURL(e);
  return url ? `<a href="${h(url)}">來源原文 →</a>` : '';
}).join(' · ');
export function personBundleURL(id, sourceRef = 'main') {
  const ref = /^[a-f0-9]{40}$/.test(sourceRef) ? sourceRef : 'main';
  return 'https://github.com/liuyao12/chinese-biographical-repository/blob/' + ref + '/exports/persons/' + encodeURIComponent(id) + '.json';
}
export function titleUsageHTML(usages = [], full = false, sources = []) {
  const unique = new Map();
  for (const usage of usages) {
    const a = usage.attestation || {};
    const date = lifeYearLabel(a);
    if (!a.date_expression && !date) continue;
    const evidence = (usage.evidence || []).filter(e => !a.paragraph_id || e.paragraph_id === a.paragraph_id);
    const value = {a, date, evidence};
    unique.set(JSON.stringify([a.date_expression, a.normalized_date, a.normalized_date_range, evidence]), value);
  }
  return [...unique.values()].map(({a, date, evidence}) => {
    const d = a.normalized_date || a.normalized_date_range;
    const refs = full ? (d?.references || []).filter(r => r?.quote).map(r => {
      let url = '';
      try { const u = new URL(r.url); if (['http:', 'https:'].includes(u.protocol)) url = u.href; } catch {}
      return `<blockquote>${h(r.quote)}</blockquote>${url ? `<a href="${h(url)}" target="_blank" rel="noopener">${h(r.title || '來源')}</a>` : ''}`;
    }).join('') : '';
    return `<div class="person-title-usage"><p>來源用稱：${[a.date_expression, date].filter(Boolean).map(h).join(' · ')}</p>${full ? `<details><summary>用稱紀年依據</summary>${evidence.map(e => `<blockquote>${h(e.quote || '')}</blockquote>`).join('')}${sourceEvidenceLinks(evidence, sources)}${d?.rationale ? `<p>${h(d.rationale)}</p>` : ''}${refs}</details>` : ''}</div>`;
  }).join('');
}

const lifeYearLabel = e => compactYears(storedYear(e));

function witnessLink({page,revision,line,heading}) {
  return '<a href="https://zh.wikisource.org/w/index.php?oldid=' + revision + '" target="_blank" rel="noopener">' +
    h(page.replace(' (維基文庫點校本)/',' · ')) + '</a>（原始碼第' + line + '行' +
    (heading ? '，年題第' + heading + '行' : '') + '）';
}

function chronologyEvidence(reading, key, date) {
  const claim = reading?.[key];
  if (!date && !(key === 'reported_age' && claim)) return '';
  const {age,at,era,note,study,transcription} = claim;
  const references = [...new Set([claim,...(claim.alternatives || [])].flatMap(r => r.references || []))];
  const links = (references || []).map(ref => {
    const [page,revision,line,heading] = chronologyWitnesses[ref];
    return witnessLink({page,revision,line,heading});
  });
  if (study) links.unshift(h(study[0]) + ' · <a href="' + h(study[2]) +
    '" target="_blank" rel="noopener">' + h(study[1]) + '</a>');
  if (transcription && !transcription.includes('wikipedia.org')) links.push('<a href="' + h(transcription) + '" target="_blank" rel="noopener">墓誌錄文</a>');
  if (claim.gregorian) {
    const table = 'https://www.hko.gov.hk/tc/gts/time/calendar/pdf/files/' + claim.gregorian.slice(0,4) + '.pdf';
    links.push('公曆 ' + h(claim.gregorian) + ' · <a href="' + h(table) +
      '" target="_blank" rel="noopener">香港天文台曆表</a>（正月初一 ' + h(claim.newYear) + '）');
    if (claim.dateSource) links.push('<a href="' + h(claim.dateSource[1]) +
      '" target="_blank" rel="noopener">' + h(claim.dateSource[0]) + '</a>');
  }
  const url = sourcePassageURL(reading.source);
  const native = url ? '<a href="' + h(url) + '">' + (reading.event ? '記事原文' : '人物原文') + '</a>' : '';
  const label = age ? '報齡' : key === 'birth' ? '生' : '卒';
  const value = age ? yearWithCycle(at) + ' · ' + (era || '卒時') + ' · ' + agePhrase(age)
    : yearWithCycle(date.year_label) + ' · ' + era;
  return '<dt>' + label + '</dt><dd class="chronology-evidence">' + h(value) +
    '<details><summary>紀年依據 · 暫定</summary>' +
    (note ? '<p>' + h(compactYears(note)) + '</p>' : '') + native +
    links.map(link => '<p>' + link + '</p>').join('') + '</details></dd>';
}

function directoryEvidence(reading, death, heading) {
  if (!reading) return '';
  const {source, note, references} = reading;
  const lines = references.map(witnessLink);
  for (const [title,href] of reading.studies || []) {
    lines.push('<a href="' + h(href) + '" target="_blank" rel="noopener">' + h(title) + '</a>');
  }
  const url = sourcePassageURL(source);
  const link = url ? '<a href="' + h(url) + '">' + (reading.event ? '卒事原文' : '人物原文') + '</a>' : '';
  const date = death ? '<strong>' + h(yearWithCycle(death.year_label)) + '</strong>' + (death.source_date ? ' · ' + h(death.source_date) : '') : '';
  return '<dt>' + (death ? '卒' : references.length ? '卒年待考' : '姓名') +
    '</dt><dd class="directory-evidence">' + (date || h(heading)) +
    '<details><summary>目錄考訂 · 暫定</summary>' +
    (reading.surname ? '<p>姓名依人物條目與原文分列，原稱仍見下文。</p>' : '') +
    (note ? '<p>' + h(compactYears(note)) + '</p>' : '') + link +
    lines.map(line => '<p>' + line + '</p>').join('') + '</details></dd>';
}

export function personCard(p, full = false, sourceRef = 'main', family = null, mention = null, {showHeading = true} = {}) {
  const evidenceLinks = evidence => sourceEvidenceLinks(evidence, p.sources || []);
  const evidenceQuotes = e => `<blockquote>${h(e.quote)}</blockquote>` + (e.kind === 'table_cell' && e.subject_quote ? `<blockquote class="person-table-subject-quote">${h(e.subject_quote)}</blockquote>` : '');
  const titleReadings=new Map((p.preferred_title_readings || []).map(x=>[x.holding_id,x]));
  const unassumedAppointments = (p.title_proposals || []).filter(x => x.proposal_kind === 'unassumed_appointment' && x.outcome === 'not_assumed');
  const titleLabel=x=>{
    const reading=challengedOffice(x) ? null : titleReadings.get(x.id);
    const inherited = x.inheritance?.resolved_title;
    const label=reading?`<strong>${h(reading.preferred_title)}</strong><br><small>${ui('Provisional reading; source spelling: {text}',{text:reading.source_title})}</small>`:inherited ? `<strong>${h(inherited)}</strong><br><small>${ui('Inherited title inferred from predecessor; source wording: {text}', {text:x.title})}</small>` : `<strong>${h(x.title)}</strong>`;
    return label+challengedOfficeBadge(x)+(x.mode === 'posthumous_grant' ? ' <small class="person-posthumous-grant">追贈（非生前實任）</small>' : '')+(x.appointment_role==='acting'?` <small class="person-acting-office">${ui('Acting appointment')}</small>`:'')
      +(x.mode==='attestation'&&unassumedAppointments.some(a=>a.title===x.title)?` <small class="person-unassumed-office">${ui('Separate record of appointment not taken up')}</small>`:'');
  };
  const titleSuccessionEvidence = x => x.inheritance ? `<details class="person-holding-succession"><summary>${ui('Title succession evidence')}</summary><p>${h(x.inheritance.rationale)}</p><p>${x.inheritance.predecessor_relation === 'named_source_line_succession' ? '爵位來源' : ui('Predecessor')}: <a href="${h(profileURL(x.inheritance.predecessor_person_id))}">${h(p.related_people?.[x.inheritance.predecessor_person_id] || x.inheritance.predecessor_person_id)}</a></p><p><q>${h(x.inheritance.source_term)}</q></p>${x.inheritance.ritual_predecessor_person_id ? `<p>宗祧承繼所指：<a href="${h(profileURL(x.inheritance.ritual_predecessor_person_id))}">${h(p.related_people?.[x.inheritance.ritual_predecessor_person_id] || x.inheritance.ritual_predecessor_person_id)}</a>（未斷定曾實持爵）</p>` : ''}${(x.inheritance.evidence || []).map(e => `${evidenceQuotes(e)}${evidenceLinks([e])}`).join('')}</details>` : '';
  const ancestryPathsHTML = x => x.ancestry_paths?.length ? `<details class="person-ancestry-paths"><summary>世系路徑與限定</summary>${x.ancestry_paths.map(route => `<section class="person-ancestry-path" data-qualification="${h(route.qualification)}"><h5>${route.qualification === 'assembly_inferred' ? '含父系暫定連接的推導路徑' : '原文關係連接路徑'}${route.cycle ? '（循環，停止追溯）' : ''}${route.unavailable ? '（資料未載入）' : ''}</h5>${route.steps.map(step => `<p>${h(step.from_label)} → ${h(step.to_label)} · ${step.qualification === 'assembly_inferred' ? '父系暫定連接' : '原文明記' + ({father:'父',grandfather:'祖父',great_grandfather:'曾祖父'}[step.relationship] || '親屬')}${step.inference_note ? `<br>${h(step.inference_note)}` : ''}</p>${step.evidence.map(e => `${evidenceQuotes(e)}${evidenceLinks([e])}`).join('')}`).join('')}</section>`).join('')}</details>` : '';
  const relativeList = entries => entries?.length ? entries.map(x => `<div class="person-family-member"><a href="${h(profileURL(x.person?.id || x.id))}">${h(titleFirstLabel(x.label))}</a>${x.cycle ? '（世系循環，停止追溯）' : ''}${x.unavailable ? '（資料未載入）' : ''}${x.role === 'legal_or_dynastic' ? '（法定／宗統）' : ''}${x.role === 'assembly_inferred' ? '（父系暫定）' : ''}${x.marriage_status === 'source_attested_divorce' ? ` <small>（${h(t('Divorced (source-attested)'))}）</small>` : ''}<details><summary>親屬來源</summary>${x.inference_note ? `<p>${h(x.inference_note)}</p>` : ''}${x.evidence.map(e => `${evidenceQuotes(e)}${evidenceLinks([e])}`).join('')}${ancestryPathsHTML(x)}</details></div>`).join('') : '';
  const familyRows = family ? [
    ...family.ancestors.map((entries, i) => [ ['父','祖','曾祖'][i], entries, entries.length > 1 ? '多項來源主張，尚未統一' : '' ]),
    ['生母', family.mother, family.mother.length > 1 ? '多項生母記錄，身份或說法待整合' : ''],
    [t('Adoptive father (source-attested chuji)'), family.adoptive_father || [], ''],
    [t('Adopted children (source-attested chuji)'), family.adopted_children || [], ''],
    ['配偶', family.spouses, ''], ['子女', family.children, ''],
    ['同族旁支（編輯接合；共同父未名）', family.family_namespace?.roots || [], '']
  ].filter(([, entries]) => entries.length).map(([label, entries, note]) => `<dt>${label}</dt><dd>${note ? `<small>${note}</small><br>` : ''}${relativeList(entries)}</dd>`).join('') : '';
  const unresolvedSpouses = (family?.unresolved_spouse_groups || []).map(g => `<div class="person-pending-spouse-group" data-identity-group="${h(g.id)}"><strong>配偶指涉未決：是否同一人尚未判定</strong><p>${h(g.rationale)}</p><ul>${g.references.map(r => `<li>來源稱法：${h(r.span.surface)}${evidenceQuotes(r)}${evidenceLinks([r])}</li>`).join('')}</ul><small>此組不表示已證一人或兩人；原始配偶陳述均保留。</small></div>`).join('');
  const unresolvedChildren = (p.unresolved_relation_identity_groups || []).filter(g =>
    g.kind === 'parallel_biography_child_attestations' && g.status === 'unresolved' &&
    g.same_person === null && g.distinct_people === null).map(g =>
    `<div class="person-pending-spouse-group" data-identity-group="${h(g.id)}"><strong>子嗣同指待考</strong><p>${h(g.rationale)}</p><ul>${g.references.map(r =>
      `<li><a href="${h(profileURL(r.candidate_person_id))}">${h(r.span.surface)}</a>${evidenceQuotes(r)}${evidenceLinks([r])}</li>`).join('')}</ul></div>`).join('');
  const familyHTML = familyRows || unresolvedSpouses || unresolvedChildren ? `<section class="person-family"><h4>家族</h4><dl>${familyRows}</dl>${unresolvedSpouses}${unresolvedChildren}</section>` : '';
  const ownIDs = new Set(p.person_ids || [p.id]);
  const successions = (p.relations || []).filter(r => ownIDs.has(r.subject_person_id) && r.qualifiers?.succession).map(r => {
    const s=r.qualifiers.succession;
    const parent=family?.ancestors?.[0]?.find(x=>(x.person?.id || x.id)===s.predecessor_person_id)?.person;
    const holding=parent?.titles?.find(x=>x.id===s.predecessor_holding_id);
    if (!holding || r.predicate!=='father' || s.status!=='contextual_provisional'
        || !['noble_rank','royal_rank'].includes(holding.kind)) return '';
    const reading=parent.preferred_title_readings?.find(x=>x.holding_id===holding.id);
    const title=reading?.preferred_title || holding.inheritance?.resolved_title || holding.title;
    return `<div class="person-title-succession"><strong>${h(title)}</strong> <small>承前爵稱 · 暫定</small><p><q>${h(s.source_term)}</q></p>${full ? `<details><summary>承襲依據</summary><p>${h(s.rationale)}</p><a href="${h(profileURL(parent.id))}">前任人物 →</a>${(r.evidence || []).map(e=>`${evidenceQuotes(e)}${evidenceLinks([e])}`).join('')}</details>` : ''}</div>`;
  }).filter(Boolean);
  const successionHTML=successions.length?`<section class="person-title-successions"><h4>來源所記承襲</h4>${successions.join('')}</section>`:'';
  const nameDisplay = summarizeNameComponents(p.name_components, p.preferred_name_component_readings);
  const {records:components, conflicts:nameConflicts} = nameDisplay;
  const reading = directoryReading(p);
  const names = nameDisplay.coreConflict ? nameDisplay.names : directoryName(reading, nameDisplay.names);
  const preserveLabelForPartialName = Boolean(names && !names.clan_style?.value && !names.full_name && !names.hala && names.ming && !names.surname && p.label?.endsWith(names.ming) && p.label.length > names.ming.length);
  const personalName = displayPersonalName(names);
  const primaryHeading = names !== nameDisplay.names
    ? [names.title, names.surname + (names.ming || '氏')].filter(Boolean).join(' ')
    : preserveLabelForPartialName ? p.label : names && nameDisplay.canHead ? `${names.title || ''} ${personalName}`.trim() || p.label : p.label;
  const chronology = chronologyReading(p);
  const base = names?.title || (names && hereditaryHeadingTitle(p));
  const naming = recordedNaming(p,base,chronology);
  const honours = (p.titles || []).filter(t => ownIDs.has(t.person_id) && t.status === 'source_attested' && t.evidence?.length);
  if (naming) honours.push(naming);
  const formal = !nameDisplay.coreConflict && formalTitle(base,honours,
    primaryHeading === p.label && /[（〔]/u.test(p.label) ? [] : honours);
  const heading = formal && primaryHeading.startsWith(formal.base+' ')
    ? formal.title + primaryHeading.slice(formal.base.length)
    : formal && !names?.title ? formal.title + ' ' + primaryHeading
    : nameDisplay.coreConflict || names?.title ? primaryHeading : titleFirstLabel(p.label, primaryHeading);
  const additional = names ? nameAliases(names) : [];
  const componentAlternatives = components.flatMap(x => x.component_alternatives || []).map(a => {
    const c=a.components || {}, labels=[['surname','Surname'],['ming','Given name'],['zi','Courtesy name']].filter(([k])=>c[k]).map(([k,label])=>`${ui(label)} ${h(c[k])}`);
    const ref=a.reference || {}; let url='';
    try {const u=new URL(ref.url);if(['http:','https:'].includes(u.protocol))url=u.href;}catch{}
    return `<p class="person-name-alternative">${ui('Name component alternative')}：${labels.join('、')}（${ui('Not selected as default')}）</p><blockquote>${h(ref.quote || '')}</blockquote>${url?`<a href="${h(url)}" target="_blank" rel="noopener">${ref.title?h(ref.title):ui('Source')}</a>`:''}`;
  }).join('');
  const contextEvidence = [...(p.source_temporal_attestations || []), ...(p.unresolved_kinship_references || [])];
  const contextHTML = contextEvidence.length ? `<details class="person-source-context"><summary>來源中的時間與未決親屬</summary>${contextEvidence.map(x => `<p><q>${h(x.source_term)}</q>${x.normalized_date ? ` · ${h(lifeYearLabel(x))}` : ''}${x.prospective ? ' · 身後令，非實際報齡' : ''}</p><p>${h(x.event_context || x.rationale || '')}</p>${(x.evidence || []).map(e => `${evidenceQuotes(e)}${evidenceLinks([e])}`).join('')}`).join('')}</details>` : '';
  const life = summarizeLife(p);
  const lifeChoice = event => {
    const d=(p.life_event_date_decisions || []).find(d=>d.candidate_event_ids.includes(event.id));
    if (!d) return '';
    const choice=d.status==='unresolved'?'unresolved':d.preferred_event_id===event.id?'preferred':'alternative';
    const key={preferred:'Provisional preferred date',alternative:'Source alternative date',unresolved:'Date choice unresolved'}[choice];
    return ` <small class="person-life-choice" data-event-id="${h(event.id)}" data-choice="${choice}">${ui(key)}</small>`;
  };
  const lifeRow = (label, events) => {
    const dated = events.filter(e => lifeYearLabel(e) || e.date_expression);
    return dated.length ? `<dt>${label}</dt><dd>${dated.map(e => {
      const civil=civilYearLabelData(e);
      const values = [lifeYearLabel(e) ? `<strong>${h(civil ? yearWithCycle(lifeYearLabel(e)) : lifeYearLabel(e))}</strong>` : '', sourceDateLabel(e) ? h(sourceDateLabel(e)) : ''].filter(Boolean);
      return `<div>${values.join(' · ')}${lifeChoice(e)}<details><summary>原文與紀年依據</summary>${(e.evidence || []).map(x => `<blockquote>${h(x.quote)}</blockquote>${evidenceLinks([x])}`).join('')}${civil?civilYearEvidence(e):e.normalized_date_range && full ? dateReferences(e.normalized_date_range) : ''}</details></div>`;
    }).join('')}</dd>` : '';
  };
  const ages = life.ages.filter(e => Number.isInteger(e.value) || e.qualified_source_term || e.source_term);
  const ageWhen = e => {
    const values = [sourceDateLabel(e), lifeYearLabel(e)].filter(Boolean);
    return values.length ? `<small> · ${values.map(h).join(' · ')}（報齡時）</small>` : '';
  };
  const stableTitleFacts=value=>Array.isArray(value)?value.map(stableTitleFacts):value && typeof value==='object'
    ?Object.fromEntries(Object.keys(value).sort().map(key=>[key,stableTitleFacts(value[key])])):value;
  const grouped = new Map();
  for (const x of p.titles || []) {
    const duration=x.reported_duration?Object.fromEntries(Object.entries(x.reported_duration).filter(([key])=>key!=='evidence')):null;
    const factsKey = x.title + '|' + JSON.stringify(x.reported_office_event_counts || null) + '|' + JSON.stringify(stableTitleFacts([x.kind || null, x.jurisdictions || null, duration, x.duration_scope || null, x.appointment_role || null, x.source_qualification || null, x.punctuation_attribution || null, x.inheritance ? {resolved_title:x.inheritance.resolved_title, predecessor_person_id:x.inheritance.predecessor_person_id, predecessor_holding_id:x.inheritance.predecessor_holding_id, status:x.inheritance.status} : null]));
    const key = factsKey + '|' + x.period + (x.mode === 'posthumous_grant' ? '|posthumous_grant' : '');
    if (!grouped.has(key)) grouped.set(key, {...x, factsKey, evidence: [], date_periods: [], source_usages: []});
    grouped.get(key).evidence.push(...(x.evidence || []));
    grouped.get(key).date_periods.push(x.effective_period);
    if (x.mode === 'attestation') grouped.get(key).source_usages.push(...(x.attestations || []).map(a => ({attestation: a, evidence: x.evidence || []})));
  }
  const titleGroups = [...grouped.values()];
  const titleChronology = (x, summaryOnly = false) => {
    const preference = x.chronology_preference;
    if (preference) {
      const start = x.effective_period?.start || {};
      const preferred = `<p class="person-title-preferred-date">${ui('Provisional preferred date')}：${h(start.date_expression || '')}${lifeYearLabel(start) ? ` · ${h(lifeYearLabel(start))}` : ''}</p>`;
      if (summaryOnly || !full) return preferred;
      const alternatives = (p.titles || []).filter(t => t.id !== preference.preferred_holding_id
        && preference.candidate_holding_ids?.includes(t.id));
      return `<details class="person-title-chronology-preference"><summary>${ui('Title chronology source choice')}</summary><p>${h(preference.rationale || '')}</p>${alternatives.map(t => {
        const boundary = t.effective_period?.start || {};
        return `<p>${ui('Other source wording')}：${h(boundary.date_expression || '')}${lifeYearLabel(boundary) ? ` · ${h(lifeYearLabel(boundary))}` : ''}</p>${(t.evidence || []).map(e => `${evidenceQuotes(e)}${evidenceLinks([e])}`).join('')}`;
      }).join('')}</details>`;
    }
    if (summaryOnly) return '';
    const c=x.chronology_source_choice;
    if (!full || !c) return '';
    const refs=(c.references || []).map(r=>{
      let url='';try{const u=new URL(r.url);if(['http:','https:'].includes(u.protocol))url=u.href;}catch{}
      return `<blockquote>${h(r.display_quote || r.quote || '')}</blockquote>${url?`<a href="${h(url)}" target="_blank" rel="noopener">${h(r.title || '來源')}</a>`:''}`;
    }).join('');
    return `<details class="person-title-chronology-choice"><summary>${ui('Title chronology source choice')}</summary><p>${ui('Provisional preferred date')}：${h(c.preferred_source_expression)}</p><p>${ui('Other source wording')}：<q>${h(c.alternative_source_term)}</q></p><blockquote>${h(c.alternative_evidence?.quote || '')}</blockquote>${c.alternative_evidence?evidenceLinks([c.alternative_evidence]):''}<p>${h(c.rationale)}</p>${refs}</details>`;
  };
  const officeAttribution = x => {
    const a=x.punctuation_attribution;
    if (!full || !a) return '';
    const refs=(a.references || []).map(r=>{
      let url='';try{const u=new URL(r.url);if(['http:','https:'].includes(u.protocol))url=u.href;}catch{}
      return `<blockquote>${h(r.display_quote || r.quote || '')}</blockquote>${url?`<a href="${h(url)}" target="_blank" rel="noopener">${h(r.title || '來源')}</a>`:''}`;
    }).join('');
    return `<div class="person-office-attribution"><h5>${ui('Office punctuation reading')}</h5><p>${ui('Received punctuation')}：<q>${h(a.received_segment)}</q></p><p>${ui('Preferred segmentation')}：<q>${h(a.preferred_segmentation)}</q></p><p>${h(a.rationale)}</p>${refs}</div>`;
  };
  const hasPeriod = x => (x.period || '').split(' → ').some(v => !['', '未定', '起訖未定'].includes(v));
  const datedFacts = new Set(titleGroups.filter(hasPeriod).map(x => x.factsKey));
  const titles = full ? titleGroups : titleGroups.filter(x => hasPeriod(x) || !datedFacts.has(x.factsKey))
    .sort((a,b) => Number(challengedOffice(a)) - Number(challengedOffice(b)) || Number(Boolean(b.inheritance)) - Number(Boolean(a.inheritance)) || Number(hasPeriod(b)) - Number(hasPeriod(a)));
  const occurrences = p.occurrences || [];
  const principals = principalOccurrences(occurrences);
  const principal = principals[0];
  const tableExample = (p.table_occurrences || [])[0];
  const lifeEvents = p.life_events || [], dateDecisions = p.life_event_date_decisions || [];
  const burialEvents = full ? (p.person_events || []).filter(event => event.event_type === 'burial') : [];
  const burialHTML = burialEvents.length ? `<section class="person-burial-events"><h4>來源所記葬事</h4>${burialEvents.map(event => {
    const date = [sourceDateLabel(event), lifeYearLabel(event)].filter(Boolean).map(h).join(' · ');
    const label = event.burial_kind === 'reburial' ? '遷葬' : '安葬';
    return `<div><strong>${label}</strong>${date ? ' · ' + date : ''}<details><summary>${h(event.source_term || '查看原文')}</summary>${(event.evidence || []).map(e => evidenceQuotes(e) + evidenceLinks([e])).join('')}${event.interpretation_note ? `<p>${h(event.interpretation_note)}</p>` : ''}</details></div>`;
  }).join('')}</section>` : '';
  const datePriority = x => {
    const d = dateDecisions.find(d => d.candidate_event_ids.includes(x.record_id));
    return d?.status === 'editorial_provisional' ? (d.preferred_event_id === x.record_id ? 0 : 2) : 1;
  };
  const dates = (p.dates || []).filter(x => x.era_year && x.original_quote).sort((a,b) => datePriority(a) - datePriority(b));
  const dateChoice = x => {
    const d = dateDecisions.find(d => d.candidate_event_ids.includes(x.record_id));
    return !d ? '' : d.status === 'unresolved' ? ' · 取捨未定' : d.preferred_event_id === x.record_id ? ' · 本項預設' : ' · 來源異說';
  };
  const officeCounts = x => Object.entries(x.reported_office_event_counts || {}).map(([key, c]) =>
    `<p class="person-office-count">${key === 'departure' ? '離相' : '復位'} ${h(c.value)} 次 <q>${h(c.source_term)}</q></p>`).join('');
  const titleDuration = x => {
    const d=x.reported_duration;
    if (!d?.source_term) return '';
    const unit=d.unit==='title_month'?'月':'年';
    const number=Number.isInteger(d.value)?`<strong>${h(d.value)}${unit}</strong> · `:'';
    const scope=x.duration_scope?.kind==='multiple_holdings'?' · 涵蓋多項稱號，不重複計數':'';
    return `<p class="person-title-duration">原記時長：${number}<q>${h(d.source_term)}</q><small> · 來源計數，起訖未由此推定${scope}</small></p>`;
  };
  const titleJurisdictions = x => {
    const names = Array.isArray(x.jurisdictions) ? x.jurisdictions.map(p => p?.source_name).filter(n => typeof n === 'string' && n) : [];
    return names.length ? `<br><small class="person-title-jurisdictions">${x.kind === 'royal_rank' ? '所王地' : '所屬地'}：${h(names.join('、'))}</small>` : '';
  };
  const titleKind = x => {
    if (!x.kind || !titles.some(y => y.title === x.title && y.kind && y.kind !== x.kind)) return '';
    const label = {royal_rank:'王號',imperial_rank:'帝號',noble_rank:'爵位',office:'官稱',honorific:'尊稱',unclassified:'性質待考'}[x.kind];
    return label ? ` <small class="person-title-kind">${h(label)}</small>` : '';
  };
  const titlePeriod = x => {
    const bounds = compactYears(x.period).split(' → ');
    if (bounds.length === 2) return bounds.every(v => !v || v === '未定') ? '' : bounds[0] === '未定' ? '止於 ' + bounds[1] : bounds[1] === '未定' ? '始於 ' + bounds[0] : bounds.join(' → ');
    return ['未定', '起訖未定'].includes(x.period) ? '' : compactYears(x.period);
  };
  const dateReferences = date => (Array.isArray(date?.references) ? date.references : []).filter(r => r?.quote).map(r => {
    let url = '';
    try { const parsed = new URL(r.url); if (['http:', 'https:'].includes(parsed.protocol)) url = parsed.href; } catch {}
    return `<blockquote>${h(sourceReferenceQuote(r))}</blockquote>${url ? `<a href="${h(url)}" target="_blank" rel="noopener">${h(r.title || '來源')}</a>` : h(r.title || '')}${typeof r.access_scope_display === 'string' && r.access_scope_display.trim() ? `<p class="person-reference-access-scope"><small>取得範圍／校勘限制：${h(r.access_scope_display)}</small></p>` : ''}`;
  }).join('');
  const nameFieldLabels = {surname:ui('Surname'),ming:ui('Given name'),zi:ui('Courtesy name'),xiaozhi:ui('Childhood name'),xiaoming:ui('Childhood name (xiaoming)'),hao:'號',former_ming:ui('Former given name'),full_name:'全名',clan_style:'氏稱',former_zi:ui('Former courtesy name'),reign_era:ui('Reign era'),posthumous:ui('Posthumous name'),hala:ui('Clan (hala)'),mukun:ui('Lineage branch (mukun)')};
  const nameConflictHTML = nameConflicts.length ? `<p class="person-name-conflicts">姓名構件有異說：${nameConflicts.map(x => `${nameFieldLabels[x.field]} ${x.values.map(h).join('／')}`).join('；')}。${nameDisplay.coreConflict ? '姓名標題沿用人物標籤；未任選來源構件。' : '有差異的欄位未選作預設。'}</p>` : '';
  const clanHTML = ['hala', 'mukun'].filter(field => names?.[field]).map(field =>
    '<p class="person-clan-field">' + nameFieldLabels[field] + ' ' + h(names[field]) + '</p>').join('');
  const nameReadingHTML = (p.preferred_name_component_readings || []).map(r => `<p class="person-name-display-reading">${ui('Name spelling selected for display: {preferred}; source spellings: {source} (provisional).', {preferred:r.preferred_value,source:(r.source_values || []).join('／')})}${h(r.rationale || '')}</p>`).join('');
  const nameChanges = (nameDisplay.changes || []).map(change => {
    const {former,later,formerZi,laterZi,record,earlier} = change;
    const form = (value,zi) => h(value) + (zi ? '（' + ui('Courtesy name') + h(zi) + '）' : '');
    return '<p class="person-name-change">' + ui('Change of given name') + ' ' + form(former,formerZi) +
      ' → ' + form(later,laterZi) + ' ' + evidenceLinks([...earlier,record]) + '</p>';
  }).join('');
  const nameEvidence = names ? `${nameChanges}${nameConflictHTML}${nameReadingHTML}<details class="person-name-evidence"><summary>姓名依據</summary>${components.map(n => {
    const fields = ['surname','ming','full_name','hala','mukun'].filter(k => typeof n[k] === 'string' && n[k].trim());
    const values = fields.map(k => nameFieldLabels[k] + ' ' + h(n[k])).concat(recordAliases(n).map(alias =>
      alias.source_form ? h(alias.source_form) : (aliasTypeLabel[alias.type] ? ui(aliasTypeLabel[alias.type]) + ' ' : '') + h(alias.value)));
    const source = {...(p.sources || []).find(x => x.chapter_id === n.chapter_id), ...n};
    const periods = (n.value_periods || []).map(period => {
      const boundary = year => year == null ? '…' : h(year < 0 ? t('{year} BCE',{year:-year}) : year);
      return '<p>' + h(period.value) + ' · ' + boundary(period.from) + ' – ' + boundary(period.to) +
        (period.to == null ? '' : ' ' + ui('End year excluded')) + ' · ' + h(period.source_term) +
        ' · ' + h(period.basis) + '</p>';
    }).join('');
    return `<div class="person-name-source">${values.length ? '<p>' + values.join(' · ') + '</p>' : ''}${typeof n.title === 'string' && n.title.trim() ? `<p class="person-name-source-title">本筆姓名來源所列稱號：${h(n.title)}</p>` : ''}${periods}<blockquote>${h(n.quote || '')}</blockquote>${evidenceLinks([source])}${n.note ? `<p>${h(n.note)}</p>` : ''}${dateReferences(n)}</div>`;
  }).join('')}${componentAlternatives}</details>` : '';
  const civilYearEvidence = event => {
    const normalized=event.normalized_date;
    if (!event.chinese_civil_year && normalized?.calendar==='chinese_civil') {
      return `<section class="person-civil-year-evidence"><h5>${ui('Chinese civil year evidence')}</h5><p>${ui('Original calendar expression')}：<q>${h(normalized.source_expression)}</q></p><p>${ui('Year label, not an exact Gregorian date')}</p><p>${h(normalized.rationale)}</p>${dateReferences(normalized)}</section>`;
    }
    const value=event.chinese_civil_year, eq=value?.year_equivalence;
    if (!eq || typeof eq!=='object' || Array.isArray(eq)) return '';
    const labels={regnal_era:'Received era anchor',regnal_year:'Received regnal year',event:'Received year events',editorial_year:'Digital editorial year label'};
    const tableRefs=Object.entries(labels).map(([stem,label])=>{
      const citation={kind:'table_cell',table_id:eq.table_id,table_cell_id:eq[stem+'_cell_id'],quote:eq[stem+'_quote'],work_id:eq.work_id,book_id:eq.book_id,chapter_id:eq.chapter_id,source_id:eq.source_id,source_revision:eq.source_revision};
      return `<p>${ui(label)}</p><blockquote>${h(citation.quote)}</blockquote>${evidenceLinks([citation])}`;
    }).join('');
    const context=(value.context_evidence || []).map(e=>`<blockquote>${h(e.quote)}</blockquote>${evidenceLinks([e])}`).join('');
    const window=full && event.normalized_date_range?`<details class="person-gregorian-window"><summary>${ui('Gregorian projection window')} · ${h(lifeYearLabel({...event,chinese_civil_year:undefined}))}</summary>${dateReferences(event.normalized_date_range)}</details>`:'';
    return `<section class="person-civil-year-evidence"><h5>${ui('Chinese civil year evidence')}</h5><p>${ui('Original calendar expression')}：<q>${h(value.source_expression)}</q></p><p>${ui('Year label, not an exact Gregorian date')}</p>${context}${tableRefs}<p>${h(value.rationale)}</p>${window}</section>`;
  };
  const lifeDateSources = date => {
    const refs = full ? dateReferences(date) : '';
    return refs ? `<details class="person-date-references"><summary>紀年依據</summary>${date.rationale ? `<p>${h(date.rationale)}</p>` : ''}${refs}</details>` : '';
  };
  const titleDateSources = x => !full ? '' : [['start', '始年'], ['end', '終年']].map(([key, label]) => {
    const dates = new Map();
    for (const period of x.date_periods) {
      const date = period?.[key]?.normalized_date || period?.[key]?.normalized_date_range;
      const refs = Array.isArray(date?.references) ? date.references.filter(r => r?.quote) : [];
      if (refs.length) dates.set(JSON.stringify([date.original_quote, date.rationale, refs]), {date, refs});
    }
    if (!dates.size) return '';
    return `<details class="person-title-dates"><summary>${label}紀年依據</summary>${[...dates.values()].map(({date, refs}) =>
      `${date.original_quote ? `<blockquote>${h(date.original_quote)}</blockquote>` : ''}${date.rationale ? `<p>${h(date.rationale)}</p>` : ''}${refs.map(r => {
        let url = '';
        try { const parsed = new URL(r.url); if (['http:', 'https:'].includes(parsed.protocol)) url = parsed.href; } catch {}
        return `<blockquote>${h(r.quote)}</blockquote>${url ? `<a href="${h(url)}" target="_blank" rel="noopener">${h(r.title || '來源')}</a>` : h(r.title || '')}`;
      }).join('')}`
    ).join('')}</details>`;
  }).join('');
  const addresses = p.addresses || [];
  const addressHeading = x => {
    const label = {biographical_origin: '籍貫', native_place: '籍貫', ancestral_origin: '祖先出身',
      birth_place: '出生地', residence: '居地', capital_location: '所都', service_location: '任事地', death_place: '卒地', burial_place: '葬地'}[x.relation];
    return label && x.place?.source_name ? label + '：' + x.place.source_name : x.term;
  };
  const ageApproximation = age => ['adjacent_age_numbers', 'quoted_kin_age_designation'].includes(age.approximation?.kind) ? `（${ui('Source age approximation')}）` : '';
  const eventDates = events => events.map(e => ({year_label:lifeYearLabel(e), choice:e.choice}));
  const born = editorialYear(chronology?.birth, eventDates(life.birth));
  const died = editorialYear(chronology?.death, eventDates(life.death), life.death);
  const directoryDate = directoryDeath(reading, eventDates(life.death));
  const birthEvidence = chronologyEvidence(chronology, 'birth', born);
  const deathEvidence = chronologyEvidence(chronology, 'death', died);
  const ageEvidence = chronologyEvidence(chronology, 'reported_age');
  const lifeRows = birthEvidence + lifeRow(birthEvidence ? '原記' : '生', life.birth)
    + directoryEvidence(reading, directoryDate, heading) + deathEvidence
    + lifeRow(directoryDate || deathEvidence ? '原記' : '卒', life.death) + ageEvidence + (ages.length ? `<dt>年齡</dt><dd>${ages.map(e => `${h(compactAge(ageLabel(e)))}${ageApproximation(e)}${ageWhen(e)}<details><summary>報齡原文</summary>${(e.evidence || []).map(x => `<blockquote>${h(x.quote)}</blockquote>${evidenceLinks([x])}`).join('')}</details>`).join('')}</dd>` : '');
  // Use only the displayed, unambiguous years. Keep every reported age independent.
  const endpoint = (key, projected) => {
    if (projected) return projected;
    const events = life[key];
    if (events.length !== 1 || events[0].choice) return null;
    const civil = civilYearLabelData(events[0]);
    if (!civil) return null;
    return civil.key.includes('BCE') ? -civil.params.year : civil.params.year;
  };
  const basis = !born && birthFromDeath(life,chronology,
    endpoint('death',died ? chronology.death.year : directoryDate && reading.year));
  const confirmed = basis ? '<dt>生</dt><dd>'+h(yearWithCycle(basis.year))+
    '（據卒年及卒時虛歲'+basis.age+'歲核定）</dd>' : '';
  const computed = calculatedAge(endpoint('birth',born && chronology.birth.year),
    endpoint('death',died ? chronology.death.year : directoryDate && reading.year));
  const calculated = computed && !ages.length ? '<dt>推算</dt><dd>' + h(agePhrase(computed)) + '</dd>' : '';
  const lifeHTML = lifeRows ? `<section class="person-life-summary"><dl>${confirmed}${lifeRows}${calculated}</dl></section>` : '';
  const orderDecisions = p.relative_birth_order_decisions || [];
  const orderWarning = orderDecisions.length ? `<section class="person-relative-order-decisions"><p>${ui('Sibling age order has conflicting accounts; no order is preferred.')}</p>${full ? orderDecisions.map(d => `<details><summary>${ui('Age-order accounts and sources')}</summary><p>${h(d.rationale)}</p>${d.claims.map(c => `<blockquote>${h(c.witness.quote)}</blockquote><p><a href="${h(c.witness.fixed_url)}" target="_blank" rel="noopener">${ui('Fixed source text')}</a></p>`).join('')}</details>`).join('') : ''}</section>` : '';
  const unresolvedSourceTitles = full && p.unresolved_title_attestations?.length ? `<section class="person-unresolved-source-titles"><h4>${ui('Source titles with unresolved holders')}</h4><p>${ui('Not assigned as this person’s holdings.')}</p>${p.unresolved_title_attestations.map(a => `<details><summary>${h(a.title)} · ${h(a.holder_surface)}</summary><p>${h(a.interpretation_note)}</p>${a.evidence.map(e => `${evidenceQuotes(e)}${evidenceLinks([e])}`).join('')}</details>`).join('')}</section>` : '';
  const collateralAgeWarning = (p.relations || []).some(r => r.qualifiers?.relative_age_interpretation?.status === 'chronology_unresolved') ? `<p class="person-collateral-age-warning">${ui('Age order in the source kinship term remains unresolved.')}</p>` : '';
  const variants = p.reported_variants || [];
  const teaching = (p.relations || []).filter(r => r.predicate === 'teacher');
  const relations = (p.relations || []).filter(r => r.predicate !== 'teacher'), labels = {raised_by:t('Caregiver'),ritual_successor_of:t('Ritual predecessor'),father:'父',mother:'生母',stepmother:'後母',adoptive_mother:'所母',adoptive_father:t('Adoptive father (source-attested chuji)'),spouse:'配偶',father_in_law:t('Father-in-law'),son:'子',daughter:'女',brother:'兄弟',grandfather:'祖父',great_grandfather:'曾祖父',ancestor:t('Ancestor'),paternal_uncle:t('Paternal uncle'),maternal_uncle:t('Maternal uncle'),maternal_aunt:t('Maternal aunt'),agnatic_senior_kin:t('Paternal collateral relative one generation senior'),agnatic_cousin:t('Paternal same-generation collateral relative'),maternal_cousin:t('Maternal aunt cousin')};
  const relationPersonLink = id => `<a class="person-kinship-link" href="${h(profileURL(id))}">${h(p.related_people?.[id] || id)}</a>`;
  const relationLabel = x => {
    if (x.qualifiers?.kinship_basis === 'stepfamily_grandparent_appellation') return '繼室母家外祖稱（非已證生系）';
    if (x.predicate === 'maternal_role') return x.qualifiers?.role === 'prior_mother' ? t('Prior mother (source wording)') : t('Mother (birth unspecified)');
    if (x.predicate === 'grandfather' && x.qualifiers?.lineage === 'maternal') return t('Maternal grandfather');
    const order=x.qualifiers?.relative_birth_order;
    if(x.predicate==='sister') {
      if(order?.operator==='lt' && order.older_person_id===x.subject_person_id && order.younger_person_id===x.object_person_id) return t('Is the elder sister of');
      if(order?.operator==='lt' && order.younger_person_id===x.subject_person_id && order.older_person_id===x.object_person_id) return t('Is the younger sister of');
      return t('Is a sister of');
    }
    return labels[x.predicate] || x.qualifiers?.source_term || x.predicate;
  };
  const referentCases = full ? referentCasesHTML(p.referent_interpretations || [], Object.fromEntries(Object.entries(p.related_people || {}).map(([id,label])=>[id,{label}]))) : '';
  const identityCasesHTML = full && p.unresolved_identity_cases?.length ? `<section class="person-identity-cases"><h4>身份待考</h4>${p.unresolved_identity_cases.map(c => `<details><summary>${c.candidate_list_exhaustive === false ? '已列候選人物（未窮盡）' : '分開保留的候選人物'}</summary><p>${h(c.note)}</p><p>${c.candidate_person_ids.map(id => `<a href="${h(profileURL(id))}">${h(p.related_people?.[id] || id)}</a>`).join('、')}</p>${evidenceLinks(c.paragraph_ids.map(paragraph_id => ({chapter_id:paragraph_id.split(':')[0],paragraph_id})))}${dateReferences(c)}</details>`).join('')}</section>` : '';
  const distinctionsHTML = full && p.identity_distinctions?.length ? `<section class="person-identity-distinctions"><h4>${ui('Distinct people')}</h4>${p.identity_distinctions.map(d => `<details><summary>${ui('Identity distinction evidence')}</summary><p>${h(d.rationale)}</p><p>${d.person_ids.filter(id => !(p.person_ids || [p.id]).includes(id)).map(id => `<a href="${h(profileURL(id))}">${h(p.related_people?.[id] || id)}</a>`).join('、')}</p>${(d.evidence || []).map(e => `${evidenceQuotes(e)}${evidenceLinks([e])}`).join('')}</details>`).join('')}</section>` : '';
  const readingHTML = full && p.reading_decisions?.length ? `<section class="person-reading-evidence"><h4>名物辨讀</h4>${p.reading_decisions.map(d => `<details><summary>讀法與來源</summary><p>${h(d.rationale)}</p>${evidenceLinks(d.evidence.map(e => ({...e,chapter_id:e.chapter_id || e.paragraph_id.split(':')[0]})))}${dateReferences(d)}</details>`).join('')}</section>` : '';
  const chronologyWarning = !full && (p.reading_decisions || []).some(d=>d.chronology_caution?.status==='unresolved' && d.chronology_caution?.no_tenure_interpolation===true) ? `<p class="note person-chronology-warning">${ui('Title chronology unresolved; no tenure inferred for this event.')}</p>` : '';
  const unenactedProposals = (p.title_proposals || []).filter(x => x.outcome === 'not_enacted');
  const proposalHTML = full && unenactedProposals.length ? `<section class="person-title-proposals"><h4>擬議而未授的稱號</h4>${unenactedProposals.map(x => `<details><summary>${h(x.title)} · 未實行提議</summary><p>${h(x.interpretation_note)}</p>${x.evidence.map(e => `${evidenceQuotes(e)}${evidenceLinks([e])}`).join('')}</details>`).join('')}</section>` : '';
  const unassumedHTML = full && unassumedAppointments.length ? `<section class="person-unassumed-appointments"><h4>${ui('Declined or unassumed appointments')}</h4>${unassumedAppointments.map(x => `<details><summary>${h(x.title)} · ${ui(x.non_assumption_kind === 'declined' ? 'Declined appointment' : 'Appointment not taken up')}</summary><p>${h(x.interpretation_note)}</p>${x.evidence.map(e => `${evidenceQuotes(e)}${evidenceLinks([e])}`).join('')}</details>`).join('')}</section>` : '';
  const declinedNobles = (p.title_proposals || []).filter(declinedNobleOutcomeUnreported);
  const declinedNobleHTML = full && declinedNobles.length ? `<section class="person-noble-declinations"><h4>${ui('Noble advancement and declination')}</h4>${declinedNobles.map(x=>`<details><summary>${h(x.title)} · ${ui('Recorded declination; acceptance not reported')}</summary><p>${h(x.interpretation_note || '')}</p>${nobleHouseholds(x,true)}${(x.evidence || []).map(e=>`${evidenceQuotes(e)}${evidenceLinks([e])}`).join('')}</details>`).join('')}</section>` : '';
  const arrangements = (p.title_proposals || []).filter(x => ['agreed_appointment', 'appointment_service_unreported'].includes(x.proposal_kind) && x.outcome === 'not_reported');
  const memorials = (p.title_proposals || []).filter(x => x.proposal_kind === 'memorial_request');
  const memorialHTML = memorials.length ? `<details class="person-memorial-title-requests"><summary>奏請與實行回證</summary>${memorials.map(x => `<p><strong>${h(x.title)}</strong> · ${h(x.outcome === 'not_reported' ? '實行情況未載' : x.outcome === 'partially_confirmed' ? '爵種有回證，戶數未證實' : '後文有實授回證')}</p><p>${h(x.interpretation_note)}</p>${x.requested_households ? '<p>奏請五百戶；未當已授分配。</p>' : ''}${(x.evidence || []).map(e => `${evidenceQuotes(e)}${evidenceLinks([e])}`).join('')}`).join('')}</details>` : '';
  const arrangementHTML = full && arrangements.length ? `<section class="person-appointment-arrangements"><h4>任官安排</h4><ul>${arrangements.map(x => `<li><strong>${h(x.title)}</strong> · 實行情況未載<p>${h(x.interpretation_note || '')}</p><details><summary>${x.proposal_kind === 'appointment_service_unreported' ? '任用原文' : '約定原文'}</summary>${(x.evidence || []).map(e => `${evidenceQuotes(e)}${evidenceLinks([e])}`).join('')}</details></li>`).join('')}</ul></section>` : '';
  const mentionReadingHTML = !full && typeof mention?.interpretation_note === 'string' && mention.interpretation_note.trim() ? `<details class="person-mention-reading" open><summary>${ui('Identification of “{name}” here', {name:mention.surface || ''})}</summary><p>${h(mention.interpretation_note)}</p></details>` : '';
  return `<article class="cbr-profile"><p class="eyebrow">人物資料 · ${p.review === 'source_local_candidate' ? '來源局部候選' : '來源辨認暫定'}</p>${showHeading ? `<h${full ? 1 : 3}>${h(heading)}</h${full ? 1 : 3}>` : ''}${p.historicity === 'legendary_tradition' ? '<p class="person-historicity">傳說敘事人物</p>' : ''}${additional.length ? `<p class="person-aliases">${additional.map(x => '<span>' + (x.source_form ? h(x.source_form) :
    (aliasTypeLabel[x.type] ? ui(aliasTypeLabel[x.type]) + ' ' : '') + h(x.value)) + '</span>').join(' ')}</p>` : ''}${clanHTML}${nameEvidence}${(p.names || []).length ? `<details class="person-source-names"><summary>來源中的其他稱呼</summary><p>${p.names.map(x => h(x)).join('、')}</p></details>` : ''}${lifeHTML}${chronologyWarning}${orderWarning}${collateralAgeWarning}${familyHTML}${mentionReadingHTML}${successionHTML}${unresolvedSourceTitles}${full && p.identity_note ? `<details class="person-identity-note"><summary>${ui('Identity interpretation')}</summary><p class="note">${h(p.identity_note)}</p></details>` : ''}${identityCasesHTML}${referentCases}${distinctionsHTML}${readingHTML}${proposalHTML}${unassumedHTML}${arrangementHTML}${declinedNobleHTML}${sourceDetailsHTML(p,full)}${principal ? `<blockquote class="person-overview">${h(principal.quote.slice(0, full ? 220 : 110))}</blockquote><p class="person-principal-source"><a href="${h(sourcePassageURL(principal))}">${h(sourceCitation(principal,p.source_chapter_directory,p.source_work_titles))} →</a>${principals.slice(1).map(x => ` · <a href="${h(sourcePassageURL(x))}">${h(sourceCitation(x,p.source_chapter_directory,p.source_work_titles))} →</a>`).join('')}<br><small>已標記正文中最多提及的來源（頻次不代表來源權威度）</small></p>` : ''}
  ${!principal && tableExample ? `<blockquote class="person-overview">${h(tableExample.quote.slice(0, full ? 220 : 150))}</blockquote><p class="person-principal-source"><a href="${h(tableOccurrenceURL(tableExample))}">${h(tableExample.title)} · 查看原格 →</a></p>${!full && p.identity_note ? `<p class="note">${h(p.identity_note)}</p>` : ''}` : ''}
  ${dates.length ? `<section class="person-date-evidence"><h4>紀年對照</h4>${dates.slice(0, full ? undefined : 2).map(x => `<div class="person-date-item"><p><strong>${x.era === 'BCE' ? '前' : ''}${x.era_year}</strong> <small>編輯對照 · 暫定${h(dateChoice(x))}</small><br><q>${h(x.original_quote)}</q>${full ? '<br>' + evidenceLinks(x.evidence) : ''}</p>${lifeDateSources(x)}</div>`).join('')}</section>` : ''}
  ${full && dateDecisions.length ? `<section class="person-date-decisions"><h4>生卒紀年取捨 · 暫定</h4>${dateDecisions.map(d => `<p>${h(d.rationale)}</p>${evidenceLinks(d.evidence)}${dateReferences(d)}`).join('')}</section>` : ''}
  ${full && variants.length ? `<section class="person-textual-variants"><h4>校勘參考</h4><p>其他來源所載或注家所議，尚未核書影；未採改正文。</p><ul>${variants.map(v => `<li>正文「${h(v.received_reading)}」 · 所報或所議「${h(v.reported_reading)}」<details><summary>${h(v.commentator)}</summary><blockquote>${h(v.quote)}</blockquote><a href="${h(v.url)}" target="_blank" rel="noopener">異文來源</a>${v.interpretation_note ? `<p>${h(v.interpretation_note)}</p>` : ''}${studyReferencesHTML(v.study_references)}</details></li>`).join('')}</ul></section>` : ''}
  ${full && lifeEvents.length ? `<section class="person-life-events"><h4>來源所記生卒</h4>${lifeEvents.map(e => `<div><strong>${e.event_type === 'death' ? '死亡' : '出生'}</strong>${e.date_expression ? ' · ' + h(e.date_expression) : ''}<details><summary>${h(e.source_term || '查看原文')}</summary>${e.evidence.map(x => `<blockquote>${h(x.quote)}</blockquote>${evidenceLinks([x])}`).join('')}${e.interpretation_note ? `<p>${h(e.interpretation_note)}</p>` : ''}</details>${studyReferencesHTML(e.study_references)}</div>`).join('')}</section>` : ''}
  ${burialHTML}
  ${titles.length || addresses.length ? `<div class="person-facts">${titles.length ? `<section><h4>稱號與持職</h4>${titles.slice(0, full ? undefined : 2).map(x => `<div class="person-title">${titleLabel(x)}${titleKind(x)}${nobleHouseholds(x)}${titleJurisdictions(x)}${challengedOfficeEvidence(x,p)}${titlePeriod(x) ? `<br><small>${h(titlePeriod(x))}</small>` : ''}${titleUsageHTML(x.source_usages, full, p.sources || [])}${officeCounts(x)}${titleDuration(x)}${titleSuccessionEvidence(x)}${titleChronology(x, true)}${full ? `<details><summary>${x.evidence.length} 筆來源證據</summary>${x.evidence.map(e => `${evidenceQuotes(e)}${evidenceLinks([e])}`).join('')}${x.interpretation_note ? `<p>${h(x.interpretation_note)}</p>` : ''}${officeAttribution(x)}${titleChronology(x)}${dateReferences(x)}</details>` : ''}${titleDateSources(x)}${!full && x.mode !== 'attestation' && x.evidence.length ? `<p class="person-title-source">${evidenceLinks(x.evidence)}</p>` : ''}</div>`).join('')}</section>` : ''}
  ${addresses.length ? `<section><h4>來源所記地望</h4>${addresses.slice(0, full ? undefined : 2).map(x => `<div class="person-address"><strong>${h(addressHeading(x))}</strong>${full ? `<details><summary>查看原文證據</summary><blockquote>${h(x.quote)}</blockquote>${evidenceLinks(x.evidence)}${x.interpretation_note ? `<p>${h(x.interpretation_note)}</p>` : ''}</details>` : ''}</div>`).join('')}</section>` : ''}</div>` : ''}
  ${full && teaching.length ? `<section class="person-teaching"><h4>${ui('Teaching and learning')}</h4><ul>${teaching.map(x => `<li><a href="${h(profileURL(x.subject_person_id))}">${h(p.related_people?.[x.subject_person_id] || x.subject_person_id)}</a> · ${ui('Studied with')} <a href="${h(profileURL(x.object_person_id))}">${h(p.related_people?.[x.object_person_id] || x.object_person_id)}</a><details><summary>${ui('Source evidence')}</summary><p>${h(x.qualifiers?.source_term || '')}</p>${x.evidence.map(e => `${evidenceQuotes(e)}${evidenceLinks([e])}`).join('')}</details></li>`).join('')}</ul></section>` : ''}
  ${full && relations.length ? `<section><h4>來源所記親屬</h4><ul>${relations.map(x => `<li>${relationPersonLink(x.subject_person_id)} · ${h(relationLabel(x))}：${relationPersonLink(x.object_person_id)}${x.qualifiers?.adopted_for_family_tree === false ? ' <small class="person-unadopted-ancestry">'+ui('Relationship claim not adopted into family tree')+'</small>' : ''}<details><summary>來源與關係原詞</summary><p>${h(x.qualifiers?.source_term || '')}</p>${x.evidence.map(e => `${evidenceQuotes(e)}${evidenceLinks([e])}`).join('')}</details></li>`).join('')}</ul></section>` : ''}
  ${full && p.table_occurrences?.length ? `<section class="profile-table-citations"><h4>表中原文</h4><ul class="person-occurrences">${(p.table_occurrences || []).map(x => `<li><a href="${h(tableOccurrenceURL(x))}">${h(x.title)} · ${h(yearLabel(x.year))} →</a><blockquote>${h(x.quote)}</blockquote>${x.mention?.identity_evidence?.length ? `<details class="person-identity-evidence"><summary>人物同指的篇文證據 · 暫定</summary>${x.mention.identity_evidence.map(e => `<blockquote>${h(e.quote)}</blockquote>${evidenceLinks([e])}${e.source_revision ? `<p><small>固定修訂 <code>${h(e.source_revision)}</code></small></p>` : ''}`).join('')}</details>` : ''}</li>`).join('')}</ul></section>` : ''}
  ${occurrences.length ? `<section class="profile-passage-citations"><h4>出現篇章</h4><ul class="person-occurrences">${occurrences.slice(0, full ? undefined : 3).map(x => `<li><a href="${h(sourcePassageURL(x))}">${h(sourceCitation(x,p.source_chapter_directory,p.source_work_titles))} →</a>${full ? `<p><q>${h(x.quote)}</q></p>` : ''}<small>${h(occurrenceCountLabel(x))}</small></li>`).join('')}</ul></section>` : ''}
  ${full && p.person_references?.length ? `<details class="person-references"><summary>${ui('References in context')}</summary><ul>${p.person_references.map(ref => `<li><a href="${h(sourcePassageURL(ref))}">${h(ref.surface)}</a> · ${h(ref.note)}<blockquote>${h(ref.quote)}</blockquote></li>`).join('')}</ul></details>` : ''}
  ${memorialHTML}${contextHTML}
  ${full && p.inferred_parent_paths?.length ? `<details><summary>${ui('Evidence for inferred parentage')}</summary>${p.inferred_parent_paths.map(path => `<p>${h(path.interpretation_note)}</p>${evidenceLinks(path.evidence)}`).join('')}</details>` : ''}
  ${full ? `<details class="person-data-download"><summary>資料識別與機讀檔案</summary><code>${h(p.id)}</code><p><a href="data/corpus/profiles/${encodeURIComponent(p.id)}.json">人物頁 JSON</a>${p.review !== 'source_local_candidate' ? ` · <a class="person-source-bundle-link" href="${h(personBundleURL(p.id, sourceRef))}">CBR 完整來源包</a>` : ''}</p></details>` : `<a class="person-profile-button" href="${h(profileURL(p.id))}">閱讀完整人物頁 →</a>`}</article>`;
}
export function markCell(cell, context = null) {
  const chars = Array.from(cell.text), out = []; let end = 0;
  for (const m of [...(cell.person_mentions || []), ...(cell.unresolved_mentions || [])].sort((a,b) => a.start - b.start)) {
    if (m.start < end || chars.slice(m.start, m.end).join('') !== m.surface) throw Error('年表人物標記與原文不符');
    out.push(h(chars.slice(end, m.start).join('')));
    if (!m.person_id) {out.push(`<span class="table-unresolved-mention" tabindex="0" role="button" title="${h(m.interpretation_note)}">${h(m.surface)}</span>`); end = m.end; continue;}
    out.push(`<a class="table-person-link" data-person-id="${h(m.person_id)}"${typeof m.interpretation_note === 'string' && m.interpretation_note.trim() ? ` data-person-reading-note="${h(m.interpretation_note)}"` : ''} href="${h(context?.work_id && context.work_id !== 'w-shiji' ? nativeProfileURL(m.person_id, {...context,cell_id:cell.id}) : profileURL(m.person_id, /^shiji-\d{3}/.exec(cell.id || '')?.[0]))}" title="查看人物資料">${h(m.surface)}</a>`); end = m.end;
  }
  out.push(h(chars.slice(end).join(''))); return out.join('');
}
export function personCardPosition(anchor, viewport, width, height) {
  const margin = 16, gap = 12;
  const cardWidth = Math.max(1, Math.min(width, viewport.width - 2 * margin));
  const cardHeight = Math.max(1, Math.min(height, viewport.height - 2 * margin));
  const clamp = (value, low, high) => Math.max(low, Math.min(value, Math.max(low, high)));
  const left = clamp(anchor.left, margin, viewport.width - margin - cardWidth);
  const maxHeight = Math.max(1, viewport.height - 2 * margin);
  if (viewport.width - margin - anchor.right - gap >= cardWidth) {
    return {left: anchor.right + gap, top: clamp(anchor.top, margin, viewport.height - margin - cardHeight), width: cardWidth, maxHeight};
  }
  if (anchor.left - gap - margin >= cardWidth) {
    return {left: anchor.left - gap - cardWidth, top: clamp(anchor.top, margin, viewport.height - margin - cardHeight), width: cardWidth, maxHeight};
  }
  const below = viewport.height - margin - anchor.bottom - gap;
  if (below >= Math.min(240, maxHeight / 2) || below >= anchor.top - gap - margin) {
    const top = clamp(anchor.bottom + gap, margin, viewport.height - margin - 1);
    return {left, top, width: cardWidth, maxHeight: Math.max(1, viewport.height - margin - top)};
  }
  const available = Math.max(1, Math.min(maxHeight, anchor.top - gap - margin));
  return {left, top: clamp(anchor.top - gap - Math.min(cardHeight, available), margin,
    viewport.height - margin - Math.min(cardHeight, available)), width: cardWidth, maxHeight: available};
}

export function bindPersonCards(root) {
  const card = document.createElement('aside'); card.className = 'table-person-card'; card.hidden = true; card.setAttribute('aria-label', '人物資料'); root.append(card);
  let ticket = 0, timer, pinned = false, hoverArmed = true, activeAnchor = null;
  const view = root.ownerDocument?.defaultView || (typeof window === 'undefined' ? null : window);
  function place() {
    if (card.hidden || !activeAnchor?.getBoundingClientRect || !card.getBoundingClientRect || !card.style || !view) return;
    card.style.width = '';
    card.style.maxHeight = `${Math.max(1, view.innerHeight - 32)}px`;
    const size = card.getBoundingClientRect();
    const p = personCardPosition(activeAnchor.getBoundingClientRect(), {width: view.innerWidth, height: view.innerHeight}, size.width, size.height);
    Object.assign(card.style, {left: `${p.left}px`, right: 'auto', top: `${p.top}px`, width: `${p.width}px`, maxHeight: `${p.maxHeight}px`});
  }
  async function show(node, focus = false) {
    clearTimeout(timer); const current = ++ticket; activeAnchor = node; card.hidden = false;
    card.innerHTML = '<p role="status">載入人物資料…</p>';
    place();
    try {const p = await loadPersonSummary(node.dataset.personId); if (current !== ticket) return; card.innerHTML = `<button type="button" class="close-person-card" aria-label="關閉人物資料">關閉</button>` + personSummaryCard(p, {surface:node.textContent, interpretation_note:node.dataset.personReadingNote}); card.querySelector('button').onclick = hide; card.querySelector('.person-profile-button').href = node.href; card.scrollTop = 0; place(); if (focus) card.querySelector('.close-person-card').focus({preventScroll:true});}
    catch {if (current === ticket) {card.innerHTML = `<p>人物資料尚未載入。</p><a href="${h(profileURL(node.dataset.personId))}">開啟人物頁</a>`; place();}}
  }
  function hide() {clearTimeout(timer); ticket++; pinned = false; hoverArmed = false; activeAnchor = null; card.hidden = true;}
  const over = e => {if (e.type !== 'focusin' && (!hoverArmed || pinned || e.pointerType === 'touch')) return; const n = e.target.closest('.table-person-link, .cbr-person-link'); if (n && (e.type !== 'focusin' || n.matches(':focus-visible'))) {if (e.type === 'focusin') {pinned = false; hoverArmed = true;} show(n);}};
  const move = e => {if (!hoverArmed && e.pointerType !== 'touch') {hoverArmed = true; over(e);}};
  const out = e => {if (pinned || e.pointerType === 'touch') return; if (!e.target?.closest?.('.table-person-link, .cbr-person-link') && !card.contains(e.target)) return; if (e.relatedTarget && (card.contains(e.relatedTarget) || e.relatedTarget.closest?.('.table-person-link, .cbr-person-link'))) return; clearTimeout(timer); timer = setTimeout(hide, 250);};
  const click = e => {const n = e.target.closest('.table-person-link, .cbr-person-link'); if (n && !e.metaKey && !e.ctrlKey) {e.preventDefault(); e.stopPropagation(); pinned = true; show(n, true);}};
  root.addEventListener('pointerover', over); root.addEventListener('pointermove', move); root.addEventListener('focusin', over); root.addEventListener('pointerout', out); root.addEventListener('click', click, true);
  card.onpointerenter = () => clearTimeout(timer); card.onpointerleave = out;
  const keyTarget = root.ownerDocument || root;
  const key = e => {if (e.key === 'Escape' && !card.hidden) hide();}; keyTarget.addEventListener('keydown', key);
  view?.addEventListener?.('resize', place);
  view?.addEventListener?.('scroll', place, {passive:true});
  return () => {hide(); clearTimeout(timer); root.removeEventListener('pointerover', over); root.removeEventListener('pointermove', move); root.removeEventListener('focusin', over); root.removeEventListener('pointerout', out); root.removeEventListener('click', click, true); keyTarget.removeEventListener('keydown', key); view?.removeEventListener?.('resize', place); view?.removeEventListener?.('scroll', place); card.remove();};
}
