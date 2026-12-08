// Display-only consensus. Original records and every source stay intact.
const text = value => typeof value === 'string' && value.trim() ? value.trim() : null;
const aliasTypes = ['zi','former_zi','hao','xiaozhi','xiaoming','former_ming','reign_era','posthumous'];

export const aliasTypeLabel = {
  zi:'Courtesy name', former_zi:'Former courtesy name', hao:'Art name', xiaozhi:'Childhood name',
  xiaoming:'Childhood name (xiaoming)', former_ming:'Former given name',
  reign_era:'Reign era', posthumous:'Posthumous name',
};

export function recordAliases(record) {
  if (Array.isArray(record.aliases)) return record.aliases.filter(alias => text(alias?.value));
  const named = aliasTypes.filter(type => text(record[type])).map(type => ({type,value:text(record[type])}));
  const untyped = (record.additional_names || []).map(value => ({value:text(value)})).filter(alias => alias.value);
  return untyped.concat(named);
}

const recordMatches = (name, expected) => expected && Object.keys(expected).every(k => (name[k] ?? null) === expected[k]);
export function summarizeNameComponents(value, preferredReadings = []) {
  const records = Array.isArray(value) ? value.filter(x => x && typeof x === 'object' && !Array.isArray(x)) : [];
  if (!records.length) return {names:null, records, conflicts:[], coreConflict:false, canHead:false};
  // Decisions apply only to exact source-record locators, never a global character map.
  const readings = Array.isArray(preferredReadings) ? preferredReadings.filter(r => r?.field === 'ming'
    && r.coverage === 'listed_records_only' && r.status === 'editorial_provisional'
    && typeof r.human_reviewed === 'boolean' && r.source_values?.includes(r.preferred_value)
    && Array.isArray(r.records)) : [];
  const displayRecords = records.map(n => {
    const choices = readings.filter(r => r.person_id === n.person_id && r.records.some(x => recordMatches(n, x.record)));
    return choices.length === 1 ? {...n, ming:choices[0].preferred_value} : n;
  });
  const names = {}, conflicts = [];
  const fields = ['surname','ming','full_name','hala','mukun'];
  for (const field of fields) {
    const values = [...new Set(displayRecords.map(x => text(x[field])).filter(Boolean))];
    if (values.length === 1) names[field] = values[0];
    else if (values.length > 1) conflicts.push({field, values});
  }
  const allAliases = displayRecords.flatMap(recordAliases);
  for (const type of aliasTypes) {
    const values = [...new Set(allAliases.filter(alias => alias.type === type && !alias.source_form).map(alias => alias.value))];
    if (values.length === 1) names[type] = values[0];
    else if (values.length > 1) conflicts.push({field:type, values});
  }
  const clans = [...new Set(records.map(x => text(x.clan_style?.value)).filter(Boolean))];
  if (clans.length === 1) names.clan_style = {value:clans[0]};
  else if (clans.length > 1) conflicts.push({field:'clan_style', values:clans});
  // Individually non-conflicting fields must not combine into a different full name.
  const derived = names.surname && names.ming ? names.surname + names.ming : null;
  if (names.full_name && derived && names.full_name !== derived) {
    conflicts.push({field:'full_name', values:[names.full_name, derived]});
    delete names.full_name;
  }
  if (names.clan_style && names.surname && names.clan_style.value !== names.surname + '氏') {
    conflicts.push({field:'clan_style', values:[names.clan_style.value, names.surname + '氏']});
    delete names.clan_style;
  }
  const coreConflict = conflicts.some(x => ['surname','ming','full_name','clan_style'].includes(x.field));
  const unresolved = new Set(conflicts.map(conflict => conflict.field));
  const prefixes = {zi:'字', hao:'號', xiaozhi:'小字', xiaoming:'小名', former_ming:'初名'};
  const duplicateForms = new Set(allAliases.filter(alias => alias.type && !unresolved.has(alias.type))
    .flatMap(alias => [alias.value, (prefixes[alias.type] || '') + alias.value]));
  const seen = new Set();
  names.aliases = allAliases.filter(alias => alias.type
    ? alias.source_form || !unresolved.has(alias.type)
    : !duplicateForms.has(alias.value))
    .filter(alias => {
      const key = JSON.stringify([alias.type, alias.value]);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    }).map(({value,type,source_form}) => ({value, ...(type ? {type} : {}), ...(source_form ? {source_form} : {})}));
  // Display a title only when every name record gives the same wording.
  const title = text(records[0].title);
  if (title && records.every(record => text(record.title) === title)) names.title = title;
  const canHead = !coreConflict && (records.length === 1 || Boolean(names.ming || names.full_name || names.clan_style?.value));
  return {names, records, conflicts, coreConflict, canHead};
}

export function nameAliases(names) {
  return names?.aliases || [];
}

export function displayPersonalName(names) {
  if (!names) return '';
  const given = names.clan_style?.value || names.full_name || (names.surname || '') + (names.ming || '');
  return names.hala ? '〔' + names.hala + '〕' + (given || '氏') : given;
}
