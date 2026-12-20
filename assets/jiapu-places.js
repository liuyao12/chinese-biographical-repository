import {escapeHTML as h} from './core.js';
import {t, ui} from './i18n.js';
import {formatHometowns, splitHometowns} from './jiapu/layout/hometown.js';

const relations = {
  ancestral_origin:'Ancestral origin', birth_place:'Birthplace', residence:'Residence',
  migration_origin:'Moved from', migration_destination:'Moved to', service_location:'Place of service',
  fief:'Fief', capital_location:'Capital', death_place:'Place of death', burial_place:'Burial place',
  polity_lineage_affiliation:'Polity affiliation',
};

// Where the witness omits 縣, trim only identified township and ward
// endings. 裏/里 and 邑 can themselves be part of a county name.
export function countyPlace(name) {
  return name.replace(/^陇西狄道$/u,'隴西狄道').replace(/^辽西令支$/u,'遼西令支')
    .replace(/^呉郡/u,'吳郡').replace(/^弘農郡華隂$/u,'弘農郡華陰')
    .replace(/^南蘭陵中都里$/u,'南蘭陵').replace(/^(.+?[縣县]).+$/u,'$1')
    .replace(/(?:都鄉南仁里|潼鄉習仙里|東鄉|[户戸戶]牖[鄕鄉]|深井里|召裏|中陽里|元里|武都里|章武里|氾里|阪裏|唐裏)$/u,'')
    .replace(/^同郡$/u,'');
}

function labels(values) {
  const places = [...new Set(splitHometowns(values).map(countyPlace).filter(Boolean))];
  // A shorter form already contained in a longer reading need not be
  // repeated on the card. The full set stays in the evidence profile.
  return places.filter(s => !places.some(other => other.length > s.length &&
    (other.startsWith(s) || other.endsWith(s) || other.replace(/[縣县邑]$/u,'').endsWith(s))));
}

export const bracketPlaces = values => formatHometowns(labels(values));

let request;
export function loadPlaces() {
  if (!request) request = fetch('data/corpus/person-places.json').then(async response => {
    if (!response.ok) throw Error('Missing place index');
    const index = await response.json();
    if (index.schema_version !== 1 || !index.origins || !index.fathers || !index.addresses)
      throw Error('Invalid place index');
    return index;
  }).catch(() => { request = null; return null; });
  return request;
}

// A presentational hint only. Traverse direct paternal links, never a
// shared surname, spouse, mother, adoptive father or inferred assembly edge.
export function inferredOrigin(id, index) {
  if (!index || index.origins[id]) return null;
  const {origins,fathers} = index;
  const seen = new Set([id]);
  // Prefer a direct paternal ancestor. Never silently choose one of
  // several places recorded for the same source person.
  for (let father = fathers[id]; father; father = fathers[father]) {
    if (seen.has(father)) return null;
    seen.add(father);
    if (origins[father]) return labels(origins[father].places).length === 1 ? father : null;
  }
  const children = new Map();
  for (const [child,father] of Object.entries(fathers)) {
    if (!children.has(father)) children.set(father,[]);
    children.get(father).push(child);
  }
  // Without a recorded ancestor, try the closest documented relatives in
  // that paternal line. Equally near witnesses must agree.
  seen.clear();
  seen.add(id);
  let level = [id];
  while (level.length) {
    const next = [];
    for (const person of level) {
      for (const relative of [fathers[person],...(children.get(person) || [])]) {
        if (!relative || seen.has(relative)) continue;
        next.push(relative);
        seen.add(relative);
      }
    }
    const sources = next.filter(person => origins[person]);
    if (sources.length) {
      const places = new Set(sources.flatMap(person => labels(origins[person].places)));
      return places.size === 1 ? sources[0] : null;
    }
    level = next;
  }
  return null;
}

function originFor(profile, person, local, index) {
  const edited = Object.hasOwn(local || {},'hometown');
  const own = edited ? person.hometown :
    index?.origins[profile.id]?.places || person.hometown || [];
  const clan = profile.junwang;
  if (!edited && !profile.identity_unresolved && clan?.place) {
    const direct = own.map(countyPlace);
    if (direct.includes(clan.place))
      return {places:[clan.place,...direct.filter(p => p !== clan.place)],source:null};
    return {places:[clan.place],source:clan.source,origin:clan,personal:direct};
  }
  const source = own.length || profile.identity_unresolved || edited
    ? null : inferredOrigin(profile.id,index);
  const origin = source ? index.origins[source] : null;
  return {source, origin, places:origin?.paternalPlaces || origin?.places || own};
}

// Pass the first complete place to Jiāpu. Its layout chooses the period
// abbreviation and compares it to the father shown for this occurrence.
export function treeOrigin(profile, index) {
  const {source, places} = originFor(profile,{hometown:profile.jiguan},null,index);
  return {hometown:splitHometowns(places).map(countyPlace).filter(Boolean).slice(0,1), inferredFrom:source};
}

function formatOrigin({source, origin, places, personal}) {
  const caption = bracketPlaces(places);
  const other = personal ? bracketPlaces(personal) : '';
  const hint = origin ? h(t('Inferred from {name}',{name:origin.name})) : '';
  const first = origin ? '<a class="jp-inferred" href="timeline.html#' +
    encodeURIComponent(source) + '" title="' + hint + '" aria-label="' + h(caption) + ' · ' + hint +
    '">' + h(caption) + '</a>' : h(caption);
  return caption ? first + (other ? ' ' + h(other) : '') : '';
}

export function originHTML(profile) {
  return formatOrigin(originFor(profile,{hometown:profile.jiguan},null,null));
}

export function placeHTML(profile, person, local, index) {
  const reading = originFor(profile,person,local,index);
  const caption = formatOrigin(reading);
  const native = caption ? '<div>' + caption + '</div>' : '';
  const line = (label, values) => '<span class="jp-place-label">' + ui(label) + '</span> ' +
    h([...new Set(values.map(countyPlace).filter(Boolean))].map(s => '〔' + s + '〕').join(' '));
  const display = person.hometownDisplay;
  const extra = display && !reading.places.includes(display) && !reading.personal?.includes(display)
    ? '<div>' + h(bracketPlaces(display)) + '</div>' : '';
  const records = index?.addresses[profile.id] || {};
  const groups = Object.entries(relations).filter(([key]) => records[key]?.length);
  const total = groups.reduce((n,[key]) => n + records[key].length,0);
  const rows = groups.map(([key,label]) => '<div>' + line(label,records[key]) + '</div>').join('');
  const addresses = total > 3 ? '<details class="jp-addresses"><summary>' +
    ui('Other addresses ({count})',{count:total}) + '</summary>' + rows + '</details>' : rows;
  return native + extra + addresses;
}
