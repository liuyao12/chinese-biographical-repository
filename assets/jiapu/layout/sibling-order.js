// Jiāpu mini-program source, synced with scripts/sync_jiapu_layout.mjs.
// Preserve the stored sibling order unless the user has explicitly reordered it.
function sortSiblingEntries(entries, people, childOrder = []) {
  if (!childOrder.length) return entries.slice();
  const positions = new Map(childOrder.map((id, i) => [id, i]));
  return entries.map((entry, i) => ({ entry, i })).sort((a, b) =>
    (positions.get(a.entry.id) ?? Infinity) - (positions.get(b.entry.id) ?? Infinity) || a.i - b.i
  ).map(item => item.entry);
}

// Some rosters append undated daughters as a group. Preserve the listed order
// within each group without treating their placement as a birth-order claim.
function groupForBirthEstimation(ids, people, childOrder, hasBirthYear) {
  if (childOrder.length) return [ids];
  let split = ids.length;
  while (split > 0) {
    const id = ids[split - 1];
    if (people[id]?.gender !== 'female' || hasBirthYear(id)) break;
    split--;
  }
  return ids.length - split >= 2 && ids.slice(0, split).some(id => people[id]?.gender === 'male')
    ? [ids.slice(0, split), ids.slice(split)] : [ids];
}

export { sortSiblingEntries, groupForBirthEstimation };
