import {formalTitle, recordedNaming, hereditaryHeadingTitle} from '../assets/formal-title.js';
import {compactYears} from '../assets/year-display.js';
import {dateDetail} from '../assets/event-date.js';
import {chronologySources} from './chronology_sources.mjs';
import {honours, nameTransitions, personalEvents} from './timeline_history.mjs';
import fs from 'node:fs/promises';
import {chronology} from '../assets/sample-chronology.js';
import {chronologyReading, editorialYear, directoryDeath, directoryName, directoryReading} from '../assets/directory-reading.js';
import {readings} from '../assets/xiao-readings.js';
import path from 'node:path';
import {pathToFileURL, fileURLToPath} from 'node:url';
import {indexDemographicReadings, summarizeDemographics} from '../assets/person-demographics.js';
import {sortSiblingEntries} from '../assets/jiapu/layout/sibling-order.js';
import {publishedYear} from '../assets/jiapu/layout/cbr-tree.js';
import {countyPlace} from '../assets/jiapu-places.js';
const CODE_ROOT = fileURLToPath(new URL('..', import.meta.url));

const safe=id=>typeof id==='string'&&id.length>0&&id!=='.'&&id!=='..'&&!/[\\/\u0000-\u001f]/.test(id);
export async function activeIds(root) {
  const index=JSON.parse(await fs.readFile(path.join(root,'data/corpus/profiles/index.json'),'utf8'));
  if(!Array.isArray(index.profiles))throw Error('invalid profile index');
  const ids=index.profiles.map(p=>p.id);
  if(ids.some(id=>!safe(id))||new Set(ids).size!==ids.length)throw Error('unsafe/duplicate profile ID');
  return ids;
}
function titleClaimKey(kind, record) {
  if (typeof record.id === 'string' && record.id) return JSON.stringify([kind, record.id]);
  if (kind === 'name' && ['person_id','paragraph_id','title'].every(key => typeof record[key] === 'string' && record[key])) {
    return JSON.stringify([kind, record.person_id, record.paragraph_id, record.title]);
  }
  return '';
}

async function loadTitleDynasties(root) {
  let registry;
  try { registry = JSON.parse(await fs.readFile(path.join(root, 'data/corpus/title-dynasties.json'), 'utf8')); }
  catch (error) { if (error.code === 'ENOENT') return new Map(); throw error; }
  if (registry.schema_version !== 1 || registry.record_type !== 'title_dynasty_attributions'
      || registry.status !== 'editorial_attribution' || !Array.isArray(registry.dynasties)) {
    throw Error('invalid title dynasty attributions');
  }
  const map = new Map();
  for (const {dynasty, claims} of registry.dynasties) {
    if (!/^\p{Script=Han}{1,8}$/u.test(dynasty) || !Array.isArray(claims) || !claims.length) {
      throw Error('invalid title dynasty group');
    }
    for (const claim of claims) {
      const key = titleClaimKey(claim.kind, claim);
      if (!['holding','name'].includes(claim.kind) || !key || map.has(key)) {
        throw Error('invalid or duplicate title dynasty citation');
      }
      if (claim.display_title !== undefined &&
          (typeof claim.display_title !== 'string' || !claim.display_title.trim() || !claim.preferred_heading)) {
        throw Error('invalid preferred display title: ' + key);
      }
      map.set(key, {dynasty, preferredHeading: claim.preferred_heading === true, displayTitle: claim.display_title});
    }
  }
  return map;
}

function titleYear(bound) {
  const date = bound?.normalized_date;
  if (bound?.status !== 'source_event' || bound.normalized_date_range
      || !Array.isArray(bound.evidence) || !bound.evidence.length
      || !Number.isInteger(date?.era_year) || date.era_year < 1 || date.era_year > 9999
      || !['BCE', 'CE'].includes(date.era)) return null;
  return date.era === 'BCE' ? -date.era_year : date.era_year;
}

function boundedTitleHoldings(profile, own, titleDynasties) {
  const rows = [];
  for (const holding of profile.titles || []) {
    if (!own.has(holding.person_id) || holding.status !== 'source_attested'
        || !['imperial_rank','royal_rank','noble_rank'].includes(holding.kind)
        || holding.mode === 'attestation' || holding.mode?.startsWith('posthumous_')
        || !holding.id || !holding.title || !holding.evidence?.length) continue;
    const start = titleYear(holding.effective_period?.start);
    const end = titleYear(holding.effective_period?.end);
    if (start === null || end === null || end < start) continue;
    const detail = dateDetail(holding.effective_period.start.date_expression);
    const dynasty = titleDynasties.get(titleClaimKey('holding', holding))?.dynasty;
    rows.push({
      id: holding.id, title: holding.title, kind: holding.kind, start_year: start, end_year: end,
      ...(detail ? {start_date:detail} : {}),
      ...(dynasty ? {dynasty} : {})
    });
  }
  return rows.sort((a, b) => a.start_year - b.start_year || a.end_year - b.end_year
    || a.id.localeCompare(b.id));
}

export async function generator(root) {
 const active = new Set(await activeIds(root));
 const transitions = await nameTransitions(root);
 const titleDynasties = await loadTitleDynasties(root);
 const seenTitleClaims = new Set();
 const seenChronology = new Set();
 const seenDirectoryReadings = new Set();
 let demographicReadings = new Map();
 try {
   demographicReadings = indexDemographicReadings(JSON.parse(await fs.readFile(
     path.join(root, 'data/corpus/demographic-readings.json'), 'utf8')));
 } catch (error) { if (error.code !== 'ENOENT') throw error; }
 const seenDemographicReadings = new Set();
 const mod=async name=>import(pathToFileURL(path.join(CODE_ROOT,'assets',name)).href);
 const [
   {traceFamily},
   {summarizeNameComponents, nameAliases, displayPersonalName},
   {summarizeLife, ageLabel, lifeYearLabel, sourceDateLabel, birthFromDeath}
 ] = await Promise.all(
   ['person-family.js', 'name-components.js', 'person-life.js'].map(mod)
 );
 let profileTitlePreference=()=>null;
 let titleHelperExists=true;
  try{await fs.access(path.join(CODE_ROOT,'assets/profile-title.js'));
  }catch(e){if(e.code==='ENOENT')titleHelperExists=false;
  else throw e;
}
 if(titleHelperExists)profileTitlePreference=(await mod('profile-title.js')).profileTitlePreference;
 const cache=new Map();
 async function load(id) {
if(!safe(id))throw Error('unsafe profile ID');
if(!active.has(id))throw Error('inactive profile ID: '+id);
if(!cache.has(id))cache.set(id,fs.readFile(path.join(root,'data/corpus/profiles',id+'.json'),'utf8').then(JSON.parse));
return cache.get(id);
}
 const pick=(o,keys)=>Object.fromEntries(keys.filter(k=>o?.[k]!==undefined).map(k=>[k,structuredClone(o[k])]));
 function familyEntry(x) {
   const entry = pick(x, ['id', 'label', 'role', 'inference_note', 'cycle', 'unavailable', 'marriage_status']);
   if (x.ancestry_paths?.length) {
     entry.route_qualification = [...new Set(x.ancestry_paths.map(p => p.qualification))];
     entry.ancestry_cycle = x.ancestry_paths.some(p => p.cycle);
     entry.ancestry_unavailable = x.ancestry_paths.some(p => p.unavailable);
   }
   return entry;
 }
 function displayChildren(entries, parent) {
   if (entries.length < 2) return entries;
   const owners = new Set(parent.person_ids || [parent.id]);
   const people = Object.create(null);
   for (const {id, person} of entries) {
     if (!person) continue;
     const demographic = summarizeDemographics(person, demographicReadings, seenDemographicReadings, [parent]);
     const {gender} = demographic;
     const order = [demographic.birth_order, demographic.maternal_birth_order]
       .find(row => row && owners.has(row.parent_person_id));
     const life = summarizeLife(person);
     const dates = life.birth.map(event => {
       const d = person.life_event_date_decisions?.find(x => x.candidate_event_ids.includes(event.id));
       return {year_label:lifeYearLabel(event), choice:!d ? undefined : d.status === 'unresolved'
         ? 'unresolved' : d.preferred_event_id === event.id ? 'preferred' : 'alternative'};
     });
     const bYear = publishedYear(dates);
     people[id] = {gender, bYear, rank:order?.ordinal,
       rankScope:order?.scope};
   }
   return sortSiblingEntries(entries, people);
 }
 async function project(p) {
  const name = summarizeNameComponents(p.name_components, p.preferred_name_component_readings);
  // A biography may give the old and new names without dating the grant.
  // Keep both records and use the later name for the undated tree heading.
  const change = name.changes?.[0];
  if (change?.earlier.length && !name.coreConflict && !name.names.ming &&
      name.names.surname && !name.names.full_name && !name.names.clan_style &&
      name.changes.every(c => c.former === change.former && c.later === change.later) &&
      name.records.every(r => r.person_id === p.id && (!r.ming || [change.former,change.later].includes(r.ming)))) {
    name.names.ming = change.later;
    name.canHead = true;
  }
  const title = profileTitlePreference(p);
  const life = summarizeLife(p);
  const traced = await traceFamily(p, load);
  // Use the source ordering as the starting roster. The parallel daughter
  // group is a display convention only, never a new age assertion.
  if (!traced.child_order_conflicts?.length) traced.children = displayChildren(traced.children, p);
  // traceFamily deliberately catches loader errors for missing data. An inactive
  // endpoint is different: never export a clickable retired identity.
  function assertActiveFamily(value, key = '') {
    if (Array.isArray(value)) {
      for (const child of value) assertActiveFamily(child, key);
    } else if (value && typeof value === 'object') {
      if (typeof value.id === 'string' && !active.has(value.id)
          && ('label' in value || 'person' in value)) {
        throw Error('inactive family endpoint: ' + value.id);
      }
      for (const [field, child] of Object.entries(value)) {
        if (['candidate_person_ids', 'root_person_ids'].includes(field)
            && child.some(id => !active.has(id))) {
          throw Error('inactive family candidate');
        }
        if (field !== 'evidence' && field !== 'references' && field !== 'person') {
          assertActiveFamily(child, field);
        }
      }
    }
  }
  assertActiveFamily(traced);

  const family={ancestors:traced.ancestors.map(xs=>xs.map(familyEntry))};
  for(const k of ['mother','spouses','children','adoptive_father','adopted_children'])if(traced[k]?.length)family[k]=traced[k].map(familyEntry);
  if(traced.child_order_conflicts?.length)family.child_order_conflicts=traced.child_order_conflicts.map(x=>Array.isArray(x)?[...x]:pick(x,['kind','type','message','reason','person_ids','older_person_id','younger_person_id']));
  if(traced.unresolved_spouse_groups?.length)family.unresolved_spouse_groups=traced.unresolved_spouse_groups.map(x=>pick(x,['id','status','rationale','same_person','distinct_people','common_person_id','candidate_person_ids']));
  if(traced.family_namespace)family.family_namespace={...pick(traced.family_namespace,['namespace_kind','qualification','inference_note','common_parent_person_id']),roots:traced.family_namespace.roots.map(familyEntry)};
  const event=e=>{const d=(p.life_event_date_decisions||[]).find(x=>x.candidate_event_ids.includes(e.id));
return {year_label:lifeYearLabel(e),date_expression:sourceDateLabel(e),...(d?{choice:d.status==='unresolved'?'unresolved':d.preferred_event_id===e.id?'preferred':'alternative'}:{}),...pick(e,['status','reporting_status','prospective'])};
};
  const out={
 schema_version:1,
 record_type:'derived_person_summary',
 id:p.id,
 label:p.label,
 full_profile_path:'data/corpus/profiles/'+encodeURIComponent(p.id)+'.json',
 ...(title?{title_preference:pick(title,['title','mode','status'])}:{}),
 life_summary:{birth:life.birth.map(event),death:life.death.map(event),ages:life.ages.map(x=>({...event(x),label:ageLabel(x),approximate:['adjacent_age_numbers','quoted_kin_age_designation'].includes(x.approximation?.kind),...pick(x,['counting','reporting_status']),...(x.age_context?{context:x.age_context.kind}:{})}))},
 family
 };
  if(p.historicity)out.historicity=typeof p.historicity==='string'?p.historicity:pick(p.historicity,['status','kind','classification','label','note']);
  if(p.unresolved_identity_cases?.length)out.identity_unresolved=true;
  if(p.identity_distinctions?.length)out.identity_distinctions_present=true;
  const names=name.names,partial=Boolean(names&&!names.clan_style?.value&&!names.full_name&&!names.hala&&names.ming&&!names.surname&&p.label?.endsWith(names.ming)&&p.label.length>names.ming.length),personal=displayPersonalName(names);
  out.heading=title&&names&&name.canHead&&!partial&&personal?`${title.title} ${personal}`:partial?p.label:names&&name.canHead?`${names.title||''} ${personal}`.trim()||p.label:p.label;
  // Keep the resolved components available even when a partial surname or
  // an unresolved reading requires the reader to show the original heading.
  const nameFields = pick(names, ['surname', 'ming', 'full_name', 'hala', 'mukun']);
  if (names?.clan_style?.value) nameFields.clan_style = names.clan_style.value;
  let displayTitle = title?.title || names?.title
    || (Object.keys(nameFields).length ? hereditaryHeadingTitle(p) : undefined);
  const own = new Set(p.person_ids || [p.id]);
  const attributions = [];
  for (const [kind, records] of [['holding', p.titles], ['name', p.name_components]]) {
    for (const record of records || []) {
      if (!own.has(record.person_id) || !record.title) continue;
      if (kind === 'holding' ? record.status !== 'source_attested' || !record.evidence?.length : !record.paragraph_id) continue;
      const key = titleClaimKey(kind, record);
      if (!titleDynasties.has(key)) continue;
      seenTitleClaims.add(key);
      attributions.push({title: record.title, ...titleDynasties.get(key)});
    }
  }
  const preferredHeadings = new Map(attributions.filter(row => row.preferredHeading)
    .map(row => [JSON.stringify([row.displayTitle || row.title, row.dynasty]), row]));
  if (preferredHeadings.size === 1) {
    const [preferred] = preferredHeadings.values();
    displayTitle = preferred.displayTitle || preferred.title;
    nameFields.dynasty = preferred.dynasty;
  } else {
    const dynasties = new Set(attributions.filter(row => row.title === displayTitle).map(row => row.dynasty));
    if (dynasties.size === 1) [nameFields.dynasty] = dynasties;
  }
  const posthumous = honours(p,own);
  const dates = chronologyReading(p);
  const editorial = {};
  const naming = recordedNaming(p,displayTitle,dates);
  if (naming?.fief && naming.fief !== displayTitle) {
    posthumous.push({...naming, id:'fief-'+p.id, mode:'posthumous_enfeoffment', title:naming.fief});
  }
  if (naming) posthumous.push(naming);
  const formal = !name.coreConflict && formalTitle(displayTitle,posthumous,
    (out.heading === p.label && /[（〔]/u.test(p.label)) || !posthumous.length ? [] :
      (p.titles || []).filter(h => own.has(h.person_id)));
  if (formal) {
    out.formal_title = formal;
    if (displayTitle && out.heading.startsWith(displayTitle+' ')) out.heading = formal.title + out.heading.slice(displayTitle.length);
    else if (!out.heading.startsWith(formal.title)) out.heading = formal.title + ' ' + out.heading;
    displayTitle = formal.title;
  }
  if (displayTitle) nameFields.title = displayTitle;
  if (Object.keys(nameFields).length) out.name = nameFields;
  const titledPeriods = boundedTitleHoldings(p, own, titleDynasties);
  if (titledPeriods.length) out.title_holdings = titledPeriods;
  if (posthumous.length) out.posthumous_events = posthumous;
  const otherEvents = personalEvents(p,own);
  if (otherEvents.length) out.person_events = otherEvents;
  await transitions.project(p,own,out);
  const parents = [...(traced.ancestors[0] || []), ...traced.mother].map(row => row.person);
  Object.assign(out, summarizeDemographics(p, demographicReadings, seenDemographicReadings, parents));
  out.aliases=nameAliases(name.names);
  out.jiguan=[...new Set((p.addresses||[]).filter(a=>(p.person_ids||[p.id]).includes(a.person_id)&&['biographical_origin','native_place'].includes(a.relation)).map(a=>a.place?.source_name).filter(Boolean))];
  out.life=out.life_summary;
delete out.life_summary;
if(p.death_bounds?.length && !out.life.death?.length)out.life.death_bounds=p.death_bounds;
  // Keep the dated report separate from the conclusion it may support.
  if (dates?.reported_age) {
    const {age,at,era,alternatives,note} = dates.reported_age;
    out.life.reported_age = {age,at,era,note,
      alternatives:alternatives?.map(a => pick(a,['age','at','era']))};
    editorial.reported_age = {...dates.reported_age,event:dates.event,source:dates.source};
  }
  const deathAges = life.ages.filter(a => a.age_context?.kind === 'at_death' &&
    a.status === 'source_attested' && a.reporting_status !== 'qualified_report' &&
    Number.isInteger(a.value) && a.value > 0 && !a.approximation && !a.bounds);
  for (const age of deathAges) {
    const death = life.death.find(e => e.id === age.age_context.life_event_id);
    const civil = death?.chinese_civil_year || death?.normalized_date;
    if (civil?.calendar !== 'chinese_civil' || civil.precision !== 'year' ||
        civil.year_numbering !== 'astronomical' || !Number.isInteger(civil.year)) continue;
    const row = out.life.ages[life.ages.indexOf(age)];
    Object.assign(row,{value:age.value,age_assertion_id:age.id,death_event_id:death.id});
  }
for(const rows of [out.life.birth,out.life.death,out.life.ages])for(const row of rows){row.source_date=row.date_expression;
delete row.date_expression;
}

  out.qualifications=[];
if(name.coreConflict)out.qualifications.push('姓名異說');
if(name.changes?.some(c=>c.earlier.length))out.qualifications.push('姓名有先後');
if(out.identity_unresolved)out.qualifications.push('身份未決');
if(p.relative_birth_order_decisions?.length)out.qualifications.push('排行有異說');
if(p.review==='source_local_candidate')out.qualifications.push('來源局部候選');
  delete out.identity_unresolved;
delete out.identity_distinctions_present;
  for (const address of p.addresses || []) {
    if (!own.has(address.person_id) || address.status !== 'source_attested'
        || !['birth_place', 'death_place'].includes(address.relation)
        || !address.normalized_date) continue;
    const year = lifeYearLabel(address);
    if (!year) continue;
    const row = event(address);
    row.source_date = row.date_expression;
    delete row.date_expression;
    out.life[address.relation === 'birth_place' ? 'birth' : 'death'].push(row);
  }
  function compactDates(rows) {
    const visible = rows.filter(row => row.year_label || row.source_date);
    const dated = visible.some(row => row.year_label);
    const groups = new Map();
    for (const row of visible) {
      if (dated && !row.year_label) continue;
      const key = JSON.stringify([row.year_label || '', row.choice || '']);
      if (!groups.has(key)) groups.set(key, {...row, source_date: []});
      const target = groups.get(key);
      if (row.source_date && !target.source_date.includes(row.source_date)) {
        target.source_date.push(row.source_date);
      }
    }
    return [...groups.values()].map(row => ({...row, source_date:row.source_date.join('／')}));
  }
  out.life.birth = compactDates(out.life.birth);
  out.life.death = compactDates(out.life.death);
  const reading = directoryReading(p);
  if (reading) {
    seenDirectoryReadings.add(reading.id);
    if (reading.surname && !name.coreConflict) {
      const resolved = directoryName(reading, out.name);
      if (resolved !== out.name) {
        out.name = resolved;
        const personal = resolved.surname + (resolved.ming || '氏');
        out.heading = [resolved.title, personal].filter(Boolean).join(' ');
      }
    }
    // Preserve conflicting and undated source reports in the full profile.
    const death = directoryDeath(reading, out.life.death);
    if (death) { out.life.death = [death]; editorial.death = reading; }
  }
  if (dates) {
    seenChronology.add(dates.id);
    for (const key of ['death', 'birth']) {
      const row = editorialYear(dates[key], out.life[key], life[key]);
      if (dates[key]?.preferred_over) {
        if (!row || dates.event !== dates[key].preferred_over.event)
          throw Error('Stale chronology preference: ' + dates.id);
        row.alternative = {...out.life[key][0],event:dates.event,note:dates[key].note};
      }
      if (row) {
        out.life[key] = [row];
        editorial[key] = {...dates[key],event:dates.event,source:dates.source};
      }
    }
  }
  out.life.ages=out.life.ages.filter(e=>e.label);
  chronologySources(p,own,life,out,editorial);
  if (!out.life.birth.length && out.life.death.length===1 && !out.life.death[0].choice) {
    const basis=birthFromDeath(life,dates,Number(publishedYear(out.life.death)));
    const sources=out.timeline_sources;
    if (basis && sources?.death0?.length && basis.age_keys.every(k=>sources[k]?.length)) {
      out.life.birth.push({year_label:'西元'+(basis.year<0?'前':'')+Math.abs(basis.year)+'年（中國曆年）',
        status:'confirmed_from_death_age',source_date:'據卒年及卒時虛歲核定',basis});
      const refs=['death0',...basis.age_keys].flatMap(k=>sources[k]);
      sources.birth0=[...new Map(refs.map(r=>[JSON.stringify(r),r])).values()];
    }
  }
  return out;
 }
 return {load,project,assertSourceReadings() {
   transitions.check();
   for (const id of Object.keys(chronology)) {
     if (active.has(id) && !seenChronology.has(id)) throw Error('unresolved chronology citation: ' + id);
   }
   for (const id of Object.keys(readings)) {
     if (active.has(id) && !seenDirectoryReadings.has(id)) throw Error('unresolved directory citation: ' + id);
   }
   for (const key of titleDynasties.keys()) {
     if (!seenTitleClaims.has(key)) throw Error('unresolved title dynasty citation: ' + key);
   }
   for (const id of demographicReadings.keys()) {
     if (!seenDemographicReadings.has(id)) throw Error('unresolved demographic citation: ' + id);
   }
 }};
}
// The header only needs place names and direct father links. Keep quotations,
// editorial notes and passage references in the existing evidence profiles.
const PLACES_PATH = 'data/corpus/person-places.json';
export function indexPlaces(index, p, summary) {
  const own = new Set(p.person_ids || [p.id]);
  const groups = Object.create(null);
  for (const a of p.addresses || []) {
    const value = a.place?.source_name;
    if (!own.has(a.person_id) || a.status !== 'source_attested' || !value ||
        ['biographical_origin','native_place'].includes(a.relation)) continue;
    const names = groups[a.relation] ||= [];
    if (!names.includes(value)) names.push(value);
  }
  // A locality attached to the name at the start of a biography and a
  // separately tagged native place share one display line, not one claim.
  const places = [...new Set([...summary.jiguan,...(groups.source_locality_designation || [])])];
  delete groups.source_locality_designation;
  if (Object.keys(groups).length) index.addresses[p.id] = groups;
  if (summary.identity_unresolved) return;
  if (places.length) index.origins[p.id] = {name:summary.heading, places};
  const parents = summary.family?.ancestors?.[0];
  const row = parents?.[0];
  if (parents?.length === 1 && row?.id && row.id !== p.id && !row.role &&
      !row.unavailable && !row.cycle && !row.ancestry_cycle && !row.ancestry_unavailable && !row.inference_note)
    index.fathers[p.id] = row.id;
}

export function placeIndex() {
  return {schema_version:1, origins:Object.create(null), fathers:Object.create(null), addresses:Object.create(null)};
}

// Prefer an explicitly ancestral locality over a different personal one for
// inheritance only when independently attested in descendants' inscriptions.
function corroborateOrigins(index, inscriptions) {
  for (const [id, place] of inscriptions) {
    const seen = new Set([id]);
    for (let f=index.fathers[id]; f && !seen.has(f); f=index.fathers[f]) {
      seen.add(f);
      const ancestral = index.addresses[f]?.ancestral_origin;
      if (ancestral?.length === 1 && ancestral[0] === place && index.origins[f]) {
        index.origins[f].paternalPlaces = ancestral;
      }
    }
  }
}

// Display selections keyed by the cited address, never by surname or ID prefix.
// Only explicitly reviewed competing readings take priority over a personal place.
const clanReadings = new Map([
  ['pa-origin-e4831a699b5593c6', false], // 裴忌 河東聞喜
  ['pa-origin-ae43e3ab55fe1ed5', false], // 何法倪 廬江灊
  ['pa-origin-4b05835b76923949', false], // 郗鑒 高平金鄉
  ['pa-origin-5fb1a08cb09f5556', false], // 高儉 渤海蓚
  ['pa-origin-207cbbaf61e0df9b', true], // 長孫無忌 河南洛陽
  ['pa-origin-e371772dc9399d24', false], // 杜如晦 京兆杜陵
  ['pa-origin-ac15d5587bfad395', false], // 魏徵 鉅鹿曲城
  ['pa-origin-bde96f98db0bbb53', false], // 王靈賓 琅邪臨沂
  ['pa-origin-8d548cbdb499470b', false], // 裴邃 河東聞喜
  ['pa-origin-932a5f8012ff55e0', false], // 袁昂 陳郡陽夏
  ['pa-origin-9d9e16a396541f7a', false], // 褚淵 河南陽翟
  ['pa-origin-ac87059581aa758c', false], // 柳世隆 河東解
  ['pa-origin-205113d49ace8185', false], // 王奐 琅邪臨沂
  ['pa-origin-45532830cc39a231', false], // 孫堅 呉郡富春
  ['pa-origin-baec7a9323e7291a', false], // 陸遜 吳郡吳
  ['pa-origin-caad8e0921777708', false], // 宋高祖裕 彭城縣綏輿里
  ['pa-origin-750e436e47f4e18a', false], // 司馬茂英 河內溫
  ['pa-origin-5fa74593019f7df6', false], // 高熲 渤海蓚
  ['pa-origin-a7744c07d5bad861', true], // 薛道衡 河東汾陰
  ['pa-origin-08fdc91b47db1c78', false], // 宇文泰 代武川
  ['pa-origin-1ac00dde0ff51fa1', false], // 楊忠 弘農華陰
  ['pa-origin-a0d14f5d35d680a9', true], // 蕭詧 蘭陵
  ['pa-origin-4b2ce0b15954a258', true], // 獨孤信 河南洛陽
  ['pa-origin-a703c8ffabbea0be', false], // 上官婉兒 隴西上邽
  ['pa-origin-864844cef4dcbb45', true], // 段簡璧 辽西令支
  ['pa-origin-e618bb04b5d2df3b', false], // 桓彝 譙國龍亢
  ['pa-origin-2562d440f2e97c09', false], // 華表 平原高唐
  ['pa-origin-d5371b355078006b', false], // 齊太祖道成 南蘭陵蘭陵
]);

export function projectJunwang(summaries, index, readings) {
  function root(id) {
    const seen = new Set();
    while (index.fathers[id]) {
      if (seen.has(id)) return null;
      seen.add(id);
      id = index.fathers[id];
    }
    return id;
  }
  const lines = new Map();
  for (const row of readings) {
    const key = root(row.source);
    if (!key || !index.origins[row.source]?.places.includes(row.place)) continue;
    // A new paternal link can join previously separate families. Don't
    // silently choose between two different readings in that case.
    const place = countyPlace(row.place);
    if (lines.has(key) && lines.get(key)?.place !== place) lines.set(key,null);
    else lines.set(key,{...row,place});
  }
  for (const [id,summary] of summaries) {
    if (summary.identity_unresolved) continue;
    const reading = lines.get(root(id));
    if (!reading) continue;
    const {place,source,assertion,priority} = reading;
    const own = (index.origins[id]?.places || []).map(countyPlace);
    if (own.length && (!priority || own[0].replace(/^河南雒陽$/u,'河南洛陽') === place)) continue;
    summary.junwang = {place,source,assertion,name:index.origins[source].name};
  }
}

export async function plan(root, ids = undefined, places = null) {
  const complete = ids === undefined;
  if (complete) places ??= placeIndex();
  ids??=await activeIds(root);
  if(ids.some(id=>!safe(id))||new Set(ids).size!==ids.length)throw Error('unsafe/duplicate ID');
  const g=await generator(root),out=new Map(), inscriptions=[], summaries=new Map(), readings=[];
  for(const id of ids){const p=await g.load(id);
  if(p.id!==id)throw Error('profile ID differs from index');
  const summary = await g.project(p);
  if (places) {
    indexPlaces(places,p,summary);
    for (const a of p.addresses || []) {
      if (clanReadings.has(a.id) && a.person_id === id && a.relation === 'biographical_origin' &&
          a.status === 'source_attested' && a.evidence?.length)
        readings.push({source:id,assertion:a.id,place:a.place.source_name,priority:clanReadings.get(a.id)});
      if (a.person_id === id && a.relation === 'biographical_origin' && a.status === 'source_attested' &&
          a.evidence?.some(e => e.work_id?.startsWith('w-epitaph-'))) {
        inscriptions.push([id,a.place.source_name.replace(/^陇西/,'隴西')]);
      }
    }
  }
  summaries.set(id,summary);
  }
 if (places) corroborateOrigins(places, inscriptions);
 if (places) projectJunwang(summaries,places,readings);
 for (const [id,summary] of summaries)
   out.set('data/corpus/summaries/'+id+'.json',JSON.stringify(summary)+'\n');
 if (complete) g.assertSourceReadings();
  return out;
}

const SEARCH_PATH = 'data/corpus/person-search.json';

async function personSearchIndex(root, summaries) {
  const {profiles} = JSON.parse(await fs.readFile(path.join(root, 'data/corpus/profiles/index.json'), 'utf8'));
  const dateLabel = rows => {
    const choices = rows.filter(row => row.choice !== 'alternative');
    const preferred = choices.filter(row => row.choice === 'preferred');
    const years = new Set((preferred.length ? preferred : choices).map(row => row.year_label).filter(Boolean));
    return years.size === 1 && !choices.some(row => row.choice === 'unresolved') ? compactYears([...years][0]) : '';
  };
  const people = profiles.map(profile => {
    const summary = JSON.parse(summaries.get('data/corpus/summaries/' + profile.id + '.json'));
    const name = summary.name || {};
    const personalName = name.full_name || (name.ming && (name.surname || name.hala || '') + name.ming);
    const heading = summary.heading;
    const label = !heading || heading === name.surname || heading === name.hala ? summary.label
      : heading === personalName && name.title ? name.title + ' ' + heading : heading;
    const title = name.title && name.dynasty && !name.title.startsWith(name.dynasty)
      ? name.dynasty + name.title : name.title;
    const names = [...new Set([summary.label, personalName,
      name.title, title, ...(profile.names || []), ...summary.aliases.map(alias => alias.value)]
      .filter(value => typeof value === 'string' && value.trim().length > 1 && value !== label))];
    const birth = dateLabel(summary.life.birth);
    const death = dateLabel(summary.life.death);
    const detail = [summary.jiguan[0], birth && death ? `${birth}～${death}` : birth ? `${birth}生` : death ? `${death}卒` : '']
      .filter(Boolean).join(' · ');
    return {id:profile.id, label, ...(names.length ? {names} : {}), ...(detail ? {detail} : {})};
  });
  return JSON.stringify({schema_version:1, record_type:'person_search_index', people}) + '\n';
}

export async function write(root) {
  const places=placeIndex();
  const outputs=await plan(root,undefined,places),directory=path.join(root,'data/corpus/summaries');
  await fs.mkdir(directory,{recursive:true});
  const search = [SEARCH_PATH, await personSearchIndex(root, outputs)];
  for (const [relative, text] of [...outputs, search, [PLACES_PATH,JSON.stringify(places)+'\n']]) {
    const target = path.join(root, relative);
    let previous;
    try { previous = await fs.readFile(target, 'utf8'); }
    catch (error) { if (error.code !== 'ENOENT') throw error; }
    if (previous !== text) await fs.writeFile(target, text);
  }
  const active=new Set([...outputs.keys()].map(x=>path.basename(x)));
  for(const filename of await fs.readdir(directory))if(filename.endsWith('.json')&&!active.has(filename))await fs.unlink(path.join(directory,filename));
  return {summaries:outputs.size};
}
export async function check(root) {
  const places=placeIndex();
  const expected = await plan(root,undefined,places);
  const directory = path.join(root, 'data/corpus/summaries');
  const actual = (await fs.readdir(directory)).filter(name => name.endsWith('.json'));
  const names = new Set([...expected.keys()].map(name => path.basename(name)));
  if (actual.length !== names.size || actual.some(name => !names.has(name)))
    throw Error('person summary index differs from current profiles');
  for (const [relative, text] of expected) {
    if (await fs.readFile(path.join(root, relative), 'utf8') !== text)
      throw Error('stale person summary: ' + relative);
  }
  if (await fs.readFile(path.join(root, SEARCH_PATH), 'utf8') !== await personSearchIndex(root, expected))
    throw Error('stale person search index: ' + SEARCH_PATH);
  if (await fs.readFile(path.join(root, PLACES_PATH),'utf8') !== JSON.stringify(places)+'\n')
    throw Error('stale person place index: ' + PLACES_PATH);
  return {summaries: expected.size};
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const checking = process.argv[2] === '--check';
  const root = path.resolve(process.argv[checking ? 3 : 2] || '.');
  console.log(JSON.stringify(await (checking ? check(root) : write(root))));
}
