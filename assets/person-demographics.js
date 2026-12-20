const parentalRoles = new Set(['father', 'mother']);
const scopes = new Set(['sons_of_parent', 'daughters_of_parent', 'children_of_parent']);
const maleObjectRoles = new Set(['father', 'adoptive_father', 'son', 'grandfather', 'great_grandfather', 'paternal_uncle']);
const femaleObjectRoles = new Set(['mother', 'daughter', 'grandmother', 'maternal_aunt', 'maternal_role']);
const royalTitleKinds = new Set(['imperial_rank', 'royal_rank', 'noble_rank']);

function genderOfTitle(title, kind) {
  if (/(?:公主|皇后|王后|太后|夫人|貴妃|王妃|婕妤|昭儀)$/.test(title)) return 'female';
  if (/^(?:高祖|天子)$/.test(title) || /[帝]$/.test(title)) return 'sovereign';
  if (title === '太公' || /(?:太上皇|太子)$/.test(title) ||
      royalTitleKinds.has(kind) && /[王侯公]$/.test(title)) return 'male';
}

// Identify the witness of the ordinal itself. A kinship link on a stone
// does not turn a rank supplied by a historical example into an inscription.
function witness(profile, passage, kind) {
  const {work_id, book_id, chapter_id, paragraph_id} = passage;
  const title = profile.occurrences?.find(x =>
    x.paragraph_id === paragraph_id || x.paragraph_ids?.includes(paragraph_id))?.title;
  return {kind, work_id, book_id, chapter_id, paragraph_id, title};
}

function inscription(profile, relation, order) {
  if (order.ordinal_source) return;
  const passage = relation.evidence?.find(e => e.paragraph_id &&
    (!order.paragraph_id || e.paragraph_id === order.paragraph_id) &&
    /^w-epitaph-/.test(e.work_id));
  if (!passage) return;
  return witness(profile, passage, 'epitaph');
}

function resolveOrders(rows, result, field) {
  if (!rows.length) return;
  const [first] = rows;
  // Compare like with like. A mother's first son may be his father's fourth.
  if (!rows.every(r => r.parent_person_id === first.parent_person_id && r.scope === first.scope)) return;
  const rank = r => r.ordinal_source?.kind === 'epitaph' ? 2 : r.ordinal_source?.jiapu_sample ? 0 : 1;
  const highest = Math.max(...rows.map(rank));
  const preferred = rows.filter(r => rank(r) === highest);
  if (preferred.every(r => r.ordinal === preferred[0].ordinal)) result[field] = preferred[0];
  if (new Set(rows.map(r => r.ordinal)).size > 1) result[field + '_variants'] = rows;
}

// A history may also assign an inscription's slot to a different child.
// Keep that report on its own profile without displaying two accepted ranks.
function competingInscription(parent, own, role, order, readings) {
  for (const r of parent?.preferred_relations || parent?.relations || []) {
    if (r.predicate !== role || r.object_person_id !== order.parent_person_id ||
        !r.subject_person_id || own.has(r.subject_person_id) ||
        r.qualifiers?.adopted_for_family_tree === false) continue;
    const direct = r.qualifiers?.birth_order;
    const reading = readings.get(r.id);
    const other = direct?.interpretation_status === 'source_attested' &&
      direct.parent_person_id === r.object_person_id ? direct : reading;
    if (other?.scope !== order.scope || other.ordinal !== order.ordinal) continue;
    const source = inscription(parent, r, other);
    if (source) return {person_id:r.subject_person_id, label:parent.related_people?.[r.subject_person_id],
      assertion_id:r.id, ordinal_source:source};
  }
}

export function summarizeDemographics(profile, readings, seenReadings, parents = []) {
  const own = new Set(profile.person_ids || [profile.id]);
  const gender = new Set();
  const orders = {father:[], mother:[]};
  const unresolvedParents = new Set((profile.unresolved_relation_identity_groups || [])
    .filter(group => group.status === 'unresolved' && parentalRoles.has(group.predicate))
    .flatMap(group => group.assertion_ids || []));
  const hasPassage = row => row.evidence?.some(e => e.paragraph_id || e.table_cell_id);
  function recordOrder(relation, order) {
    if (order.scope === 'sons_of_parent') gender.add('male');
    if (order.scope === 'daughters_of_parent') gender.add('female');
    const source = order.ordinal_source || inscription(profile, relation, order);
    if (Number.isInteger(order.ordinal) && order.ordinal > 0) orders[relation.predicate].push({
      ordinal: order.ordinal, scope: order.scope, parent_person_id: relation.object_person_id,
      assertion_id: relation.id,
      ...(relation.predicate === 'mother' && {parent_role:'mother'}),
      ...(source && {ordinal_source:source})
    });
  }
  for (const relation of profile.preferred_relations || profile.relations || []) {
    if (!hasPassage(relation) || relation.qualifiers?.adopted_for_family_tree === false) continue;
    const {predicate, qualifiers, id} = relation;
    const subject = own.has(relation.subject_person_id);
    const object = own.has(relation.object_person_id);
    if ((subject && predicate === 'brother') || (object && maleObjectRoles.has(predicate))) gender.add('male');
    if ((subject && predicate === 'sister') || (object && femaleObjectRoles.has(predicate))) gender.add('female');
    const order = qualifiers?.birth_order;
    if (subject && parentalRoles.has(predicate) && !unresolvedParents.has(id) &&
        order?.interpretation_status === 'source_attested' && scopes.has(order.scope) &&
        order.parent_person_id === relation.object_person_id) recordOrder(relation, order);
    const reading = readings.get(id);
    if (!reading) continue;
    if (reading.predicate !== predicate || reading.source_term !== qualifiers?.source_term ||
        !relation.evidence.some(e => reading.table_cell_id
          ? e.table_id === reading.table_id && e.table_cell_id === reading.table_cell_id
          : e.paragraph_id === reading.paragraph_id)) {
      throw Error('source changed for demographic reading: ' + id);
    }
    if (reading.endpoint === 'subject' ? !subject : !object) continue;
    seenReadings.add(id);
    if (reading.gender) gender.add(reading.gender);
    if (reading.ordinal && !unresolvedParents.has(id)) recordOrder(relation, reading);
  }
  let sovereignTitle = false;
  for (const title of profile.titles || []) {
    if (!own.has(title.person_id) || title.status !== 'source_attested' || !hasPassage(title)) continue;
    const sex = genderOfTitle(title.title || '', title.kind);
    if (sex === 'sovereign') sovereignTitle = true;
    else if (sex) gender.add(sex);
  }
  for (const record of profile.name_components || []) {
    if (!own.has(record.person_id) || !record.paragraph_id || record.status !== 'source_attested') continue;
    const sex = genderOfTitle(record.title || '');
    if (sex === 'sovereign') sovereignTitle = true;
    else if (sex) gender.add(sex);
  }
  // A sovereign title alone is weak evidence. In particular, Wu Zetian held
  // both 皇后 and 皇帝 and must retain the gender established by the former.
  if (!gender.size && sovereignTitle) gender.add('male');
  const result = {};
  if (gender.size === 1) [result.gender] = gender;
  if (gender.size > 1) result.gender = 'unknown';
  if (gender.size < 2) {
    resolveOrders(orders.father, result, 'birth_order');
    resolveOrders(orders.mother, result, orders.father.length ? 'maternal_birth_order' : 'birth_order');
  }
  for (const field of ['birth_order', 'maternal_birth_order']) {
    const row = result[field];
    if (!row || row.ordinal_source?.kind === 'epitaph') continue;
    const parent = parents.find(p => p && (p.person_ids || [p.id]).includes(row.parent_person_id));
    const holder = competingInscription(parent, own, row.parent_role || 'father', row, readings);
    if (holder) {
      result[field + '_variants'] ??= [row];
      result[field + '_claimed_by'] = holder;
      delete result[field];
    }
  }
  for (const key of ['birth_order_variants', 'maternal_birth_order_variants']) {
    if (!result[key]) continue;
    result[key] = result[key].map(row => {
      const relation = (profile.preferred_relations || profile.relations).find(r => r.id === row.assertion_id);
      const ref = readings.get(row.assertion_id)?.paragraph_id;
      const passage = relation.evidence.find(e => e.paragraph_id && (!ref || e.paragraph_id === ref));
      const source = row.ordinal_source || (passage && witness(profile, passage, 'received'));
      return {...row, paragraph_id:source?.paragraph_id, ordinal_source:source};
    });
  }
  return result;
}

function validOrdinalSource(source) {
  if (!source || typeof source !== 'object') return false;
  if (Object.keys(source).length === 1) {
    return /^[a-zA-Z0-9_-]+\/[a-zA-Z0-9_-]+$/.test(source.jiapu_sample || '') ||
      /^c-[a-z0-9-]+:[a-z0-9-]+$/.test(source.paragraph_id || '');
  }
  const work = {'w-jiutangshu':'舊唐書', 'w-nanshi':'南史'}[source.work_id];
  return typeof work === 'string' && /^b-[a-z]+-\d{3}$/.test(source.book_id) &&
    source.book_id.slice(2, -4) === source.work_id.slice(2) &&
    source.url === 'https://zh.wikisource.org/wiki/' + work + '/卷' + Number(source.book_id.slice(-3)) &&
    /^[\u3400-\u9fff]+$/.test(source.section);
}

export function indexDemographicReadings(registry) {
  if (registry.schema_version !== 1 || registry.record_type !== 'demographic_readings' ||
      !Array.isArray(registry.readings)) throw Error('invalid demographic readings');
  const map = new Map();
  for (const row of registry.readings) {
    const passage = row.paragraph_id && !row.table_cell_id && !row.table_id;
    const cell = !row.paragraph_id && row.table_id && row.table_cell_id?.startsWith(row.table_id + '-');
    if (typeof row.assertion_id !== 'string' || !row.assertion_id || map.has(row.assertion_id) ||
        !['subject', 'object'].includes(row.endpoint) || typeof row.predicate !== 'string' ||
        !row.source_term || !(passage || cell) || (!row.gender && !row.ordinal) ||
        (row.gender && !['male', 'female'].includes(row.gender)) ||
        (row.ordinal_source !== undefined && (!row.ordinal || !validOrdinalSource(row.ordinal_source))) ||
        (row.ordinal !== undefined && (!Number.isInteger(row.ordinal) || row.ordinal < 1 ||
          !scopes.has(row.scope) || row.endpoint !== 'subject' || !parentalRoles.has(row.predicate)))) {
      throw Error('invalid demographic reading: ' + row.assertion_id);
    }
    map.set(row.assertion_id, row);
  }
  return map;
}
