import {preferredFather} from './jiapu/layout/adoption-events.js';

// Mirror Jiāpu's adoption defaults as summaries arrive. Recompute the
// defaults for each preview without persisting them as user decisions.
export function branchExpansion(db, showMaternal, overrides = new Map()) {
  const people = db.people;
  const collapsed = new Set(), expanded = new Set();
  const owners = new Map(), adopted = new Map();
  for (const child of Object.values(people)) {
    const fathers = [...new Set([...(child.adoptiveFatherIds || []),child.adoptiveFatherId])]
      .filter(id => id && people[id] && id !== child.id && id !== child.bioFatherId);
    if (!fathers.length) continue;
    owners.set(child.id, preferredFather(child, fathers));
    if (child.id !== db.activeRootId) collapsed.add(child.id);
    for (const father of fathers) {
      if (!adopted.has(father)) adopted.set(father, []);
      adopted.get(father).push(child.id);
    }
  }
  // Repeated households are keyed by their path. Do not unfold another
  // birth-side branch nested under a preferred adoptive household.
  function visit(id, parent, path, seen) {
    const person = people[id];
    if (!person || seen.has(id) || (owners.has(id) && owners.get(id) !== parent)) return;
    const key = path + '>' + id;
    if (expanded.has(key)) return;
    expanded.add(key);
    seen.add(id);
    if (person.gender === 'male') {
      for (const child of [...person.children, ...(adopted.get(id) || [])]) visit(child, id, key, seen);
    } else if (person.gender === 'female' && showMaternal) {
      for (const spouse of person.spouses) {
        for (const child of people[spouse]?.children || []) visit(child, spouse, key, seen);
      }
    }
    seen.delete(id);
  }
  for (const [id, owner] of owners) visit(id, owner, owner, new Set([owner]));
  for (const [key, open] of overrides) {
    if (key.includes('>')) {
      if (open) expanded.add(key); else expanded.delete(key);
    } else if (open) collapsed.delete(key); else collapsed.add(key);
  }
  return {collapsedNodes:[...collapsed], duplicateExpandedKeys:[...expanded]};
}

export const occurrenceKey = node => node.usesInstanceCollapse
  ? node.duplicateInstanceKey || node.renderKey : node.id;

export function counterpart(nodes, current) {
  const other = nodes.filter(node => node.id === current.id && node.renderKey !== current.renderKey);
  if (current.adoptionSuffix) {
    const suffix = current.adoptionSuffix === '入嗣' ? '出嗣' : '入嗣';
    return other.find(n => n.adoptionSuffix === suffix);
  }
  return other.find(n => !!n.isSpouse !== !!current.isSpouse);
}

// Summary levels run father first. Keep an ancestor shared by both lines
// once at the same generation and label only the divergent rows.
export function paternalRows(profile, lookup) {
  const neutral = ['Father','Paternal grandfather','Paternal great-grandfather','Paternal great-great-grandfather'];
  const birth = ['Birth father','Birth grandfather','Birth great-grandfather'];
  const adoption = ['Adoptive father','Adoptive grandfather','Adoptive great-grandfather'];
  const usable = rows => (rows || []).filter(row => row.id && !row.cycle && !row.unavailable);
  const levels = (profile.family?.ancestors || []).map(usable);
  const adopted = [[],[],[]];
  const seen = new Set([profile.id]);
  let split = -1;
  for (let i = 0; i < 3; i++) {
    const child = i === 0 ? profile : levels[i-1]?.length === 1 && lookup(levels[i-1][0].id);
    const fathers = usable(child?.family?.adoptive_father).filter(row => !seen.has(row.id));
    if (fathers.length) {
      split = i;
      for (const father of fathers) {
        adopted[i].push(father);
        const ancestors = lookup(father.id)?.family?.ancestors || [];
        for (let j = i+1; j < 3; j++) adopted[j].push(...usable(ancestors[j-i-1]));
      }
      break;
    }
    for (const row of levels[i] || []) seen.add(row.id);
  }
  const result = [];
  for (let i = Math.max(levels.length,3)-1; i >= 0; i--) {
    const original = levels[i] || [];
    const alternate = new Map((adopted[i] || []).map(row => [row.id,row]));
    const shared = original.filter(row => alternate.has(row.id));
    const distinct = original.filter(row => !alternate.has(row.id));
    const add = (label, rows) => { if (rows.length) result.push({label,rows,level:i}); };
    const label = neutral[i] || 'Earlier ancestor';
    add(label,shared);
    const biological = split >= 0 && i >= split && birth[i] &&
      distinct.every(row => !['legal_or_dynastic','assembly_inferred'].includes(row.role));
    add(biological ? birth[i] : label, distinct);
    for (const row of shared) alternate.delete(row.id);
    add(adoption[i],[...alternate.values()]);
  }
  return result;
}
