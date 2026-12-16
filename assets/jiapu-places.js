import {escapeHTML as h} from './core.js';
import {ui} from './i18n.js';

const relations = {
  ancestral_origin:'Ancestral origin', birth_place:'Birthplace', residence:'Residence',
  migration_origin:'Moved from', migration_destination:'Moved to', service_location:'Place of service',
  fief:'Fief', capital_location:'Capital', death_place:'Place of death', burial_place:'Burial place',
  source_locality_designation:'Locality in source', polity_lineage_affiliation:'Polity affiliation',
};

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
    if (origins[father]) return origins[father].places.length === 1 ? father : null;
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
      const places = new Set(sources.flatMap(person => origins[person].places));
      return places.size === 1 ? sources[0] : null;
    }
    level = next;
  }
  return null;
}

export function placeHTML(profile, person, local, index) {
  const own = person.hometown || [];
  const source = own.length || profile.identity_unresolved || Object.hasOwn(local || {},'hometown')
    ? null : inferredOrigin(profile.id,index);
  const origin = source ? index.origins[source] : null;
  const places = origin?.places || own;
  const hint = origin ? ' <a class="jp-inferred" href="timeline.html#' + encodeURIComponent(source) + '">' +
    ui('Inferred from {name}',{name:origin.name}) + '</a>' : '';
  const line = (label, values) => '<span class="jp-place-label">' + ui(label) + '</span> ' + h(values.join('、'));
  const native = places.length ? '<div>' + line('Native place',places) + hint + '</div>' : '';
  const display = person.hometownDisplay;
  const extra = display && !places.includes(display) ? '<div>' + h(display) + '</div>' : '';
  const records = index?.addresses[profile.id] || {};
  const groups = Object.entries(relations).filter(([key]) => records[key]?.length);
  const total = groups.reduce((n,[key]) => n + records[key].length,0);
  const rows = groups.map(([key,label]) => '<div>' + line(label,records[key]) + '</div>').join('');
  const addresses = total > 3 ? '<details class="jp-addresses"><summary>' +
    ui('Other addresses ({count})',{count:total}) + '</summary>' + rows + '</details>' : rows;
  return native + extra + addresses;
}
