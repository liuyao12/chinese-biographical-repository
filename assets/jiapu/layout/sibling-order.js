// Jiāpu mini-program source, synced with scripts/sync_jiapu_layout.mjs.
import { parseChineseRank } from './chinese-rank.js';

function recordedSiblingYear(person) {
  const year = String(person?.bYear ?? '').trim();
  if (/^-?[1-9]\d{0,3}$/.test(year)) return Number(year);
  const date = /^(-?[1-9]\d{2,3})(?=[年/-])/.exec(String(person?.bDate ?? '').trim());
  return date ? Number(date[1]) : null;
}

const byYear = (a, b) => (a.year ?? Infinity) - (b.year ?? Infinity);
const byRank = (a, b) => (a.rank ?? Infinity) - (b.rank ?? Infinity) || byYear(a, b);

// Insert before the next documented younger brother. If the anchors
// contradict the sons' 排行, leave the daughter in the separate group.
function datedSlot(row, sons) {
  if (row.year === null) return sons.length;
  const firstYounger = sons.findIndex(son => son.year !== null && son.year > row.year);
  return firstYounger >= 0 && sons.slice(firstYounger).every(son => son.year === null || son.year > row.year)
    ? firstYounger : sons.length;
}

function groupSiblingEntries(entries, people, childOrder = []) {
  if (childOrder.length) {
    const positions = new Map(childOrder.map((id, index) => [id, index]));
    return [entries.slice().sort((a, b) =>
      (positions.get(a.id) ?? Infinity) - (positions.get(b.id) ?? Infinity))];
  }

  const sons = [], daughters = [], other = [];
  for (const entry of entries) {
    const person = people[entry.id];
    const row = { entry, rank: parseChineseRank(person?.rank), year: recordedSiblingYear(person) };
    if (person?.gender === 'male') sons.push(row);
    else if (person?.gender === 'female') daughters.push(row);
    else other.push(entry);
  }
  if (!sons.length) return [[...other, ...daughters.sort(byRank).map(row => row.entry)]];

  // Reorder the numbered sons in their existing slots. Keep the positions
  // of unnumbered sons, which can carry relative order from the source.
  const rankedSons = sons.filter(son => son.rank !== null).sort(byRank);
  let rankedIndex = 0;
  const orderedSons = sons.map(son => son.rank === null ? son : rankedSons[rankedIndex++]);
  const slots = Array.from({ length: orderedSons.length + 1 }, () => []);
  for (const daughter of daughters) slots[datedSlot(daughter, orderedSons)].push(daughter);
  const main = orderedSons.flatMap((son, index) => [
    ...slots[index].sort((a, b) => byYear(a, b) || byRank(a, b)).map(row => row.entry),
    son.entry
  ]);
  const remaining = slots[orderedSons.length].sort(byRank).map(row => row.entry);
  main.push(...other);
  return remaining.length ? [main, remaining] : [main];
}

function sortSiblingEntries(entries, people, childOrder = []) {
  return groupSiblingEntries(entries, people, childOrder).flat();
}

export { sortSiblingEntries, groupSiblingEntries };
