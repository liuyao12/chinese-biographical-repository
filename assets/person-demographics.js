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

export function summarizeDemographics(profile, readings, seenReadings) {
  const own = new Set(profile.person_ids || [profile.id]);
  const gender = new Set();
  const orders = [];
  const unresolvedParents = new Set((profile.unresolved_relation_identity_groups || [])
    .filter(group => group.status === 'unresolved' && group.predicate === 'father')
    .flatMap(group => group.assertion_ids || []));
  const hasPassage = row => row.evidence?.some(e => e.paragraph_id || e.table_cell_id);
  function recordOrder(relation, order) {
    if (order.scope === 'sons_of_parent') gender.add('male');
    if (order.scope === 'daughters_of_parent') gender.add('female');
    if (Number.isInteger(order.ordinal) && order.ordinal > 0) orders.push({
      ordinal: order.ordinal, scope: order.scope, parent_person_id: relation.object_person_id,
      assertion_id: relation.id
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
        !relation.evidence.some(e => e.paragraph_id === reading.paragraph_id)) {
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
  // A paternal ordinal drives the tree when both paternal and maternal ranks
  // are known. An unresolved ordinal within the chosen group stays unset.
  const paternalAssertions = new Set((profile.preferred_relations || profile.relations || [])
    .filter(r => r.predicate === 'father').map(r => r.id));
  const paternal = orders.filter(row => paternalAssertions.has(row.assertion_id));
  const candidates = paternal.length ? paternal : orders;
  const [first] = candidates;
  if (first && gender.size < 2 && candidates.every(row => row.ordinal === first.ordinal &&
      row.scope === first.scope && row.parent_person_id === first.parent_person_id)) result.birth_order = first;
  return result;
}

export function indexDemographicReadings(registry) {
  if (registry.schema_version !== 1 || registry.record_type !== 'demographic_readings' ||
      !Array.isArray(registry.readings)) throw Error('invalid demographic readings');
  const map = new Map();
  for (const row of registry.readings) {
    if (typeof row.assertion_id !== 'string' || !row.assertion_id || map.has(row.assertion_id) ||
        !['subject', 'object'].includes(row.endpoint) || typeof row.predicate !== 'string' ||
        !row.source_term || !row.paragraph_id || (!row.gender && !row.ordinal) ||
        (row.gender && !['male', 'female'].includes(row.gender)) ||
        (row.ordinal !== undefined && (!Number.isInteger(row.ordinal) || row.ordinal < 1 ||
          !scopes.has(row.scope) || row.endpoint !== 'subject' || !parentalRoles.has(row.predicate)))) {
      throw Error('invalid demographic reading: ' + row.assertion_id);
    }
    map.set(row.assertion_id, row);
  }
  return map;
}
