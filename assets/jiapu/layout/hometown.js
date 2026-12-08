// Jiāpu mini-program source, synced with scripts/sync_jiapu_layout.mjs.
// Spaces separate complete origins, not administrative levels within one origin.
function splitHometowns(value) {
  return (Array.isArray(value) ? value : [value])
    .filter(part => typeof part === 'string').flatMap(part => part.trim().split(/\s+/u))
    .map(part => part.replace(/^[〔【\[（(]+|[〕】\]）)]+$/g, ''))
    .filter(Boolean);
}
function firstHometown(value) { return splitHometowns(value)[0] || ''; }
function hometownsText(value) { return splitHometowns(value).join(' '); }
// 府 is omitted in address labels, apart from the requested capital names.
// Source strings and editable saved values remain available unchanged.
function omitOrdinaryFu(value) {
  return String(value || '').replace(/(?:應天|应天|順天|顺天)府|府[谷城州]|府/g, part => part === '府' ? '' : part);
}
function formatHometowns(value) {
  return [...new Set(splitHometowns(value).map(omitOrdinaryFu).filter(Boolean))].map(part => `〔${part}〕`).join(' ');
}
// Migrate the same field in sharing snapshots and import baselines as in people.
// Do not mutate the cached source before the replacement has been validated.
function migrateHometowns(value) {
  if (Array.isArray(value)) return value.map(migrateHometowns);
  if (!value || typeof value !== 'object') return value;
  const migrated = Object.fromEntries(Object.entries(value).map(([key, entry]) =>
    [key, key === 'hometown' ? splitHometowns(entry) : migrateHometowns(entry)]));
  if (typeof migrated.id === 'string' && migrated.fields && typeof migrated.fields === 'object') {
    migrated.fields.hometown = splitHometowns(migrated.fields.hometown);
  }
  return migrated;
}
export { splitHometowns, firstHometown, hometownsText, formatHometowns, migrateHometowns, omitOrdinaryFu };
