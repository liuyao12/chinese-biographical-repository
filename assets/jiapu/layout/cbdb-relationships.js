// Jiāpu mini-program source, synced with scripts/sync_jiapu_layout.mjs.
// Decode direct kinship codes; compound codes never invent intervening people.
const text = value => String(value || '').trim();
const adoptedFathers = person => [...new Set([...(person.adoptiveFatherIds || []), person.adoptiveFatherId].filter(Boolean))];
function numeral(n) {
  const digits = '零一二三四五六七八九';
  if (n < 10) return digits[n];
  return `${n >= 20 ? digits[Math.floor(n / 10)] : ''}十${n % 10 ? digits[n % 10] : ''}`;
}
function spouseTitle(order) {
  return order === 1 ? '元配' : order === 2 ? '继' : order === 3 ? '再继'
    : order >= 4 && order <= 99 ? `${numeral(order - 1)}继` : '';
}
function decodeKinship(row) {
  const code = text(row && row.KinRel), label = text(row && row.KinRelName);
  const match = code.match(/^([FMSDWHC])(\d{1,2}|y)?([*°^~!])?$/);
  if (!match) return null;
  const [, base, ordinal, modifier] = match;
  if ((base === 'F' || base === 'M') && ordinal) return null;
  if ('WHC'.includes(base)) {
    if (modifier || ordinal === 'y') return null;
    const spouseOrder = base === 'W' && Number(ordinal) > 0 ? Number(ordinal) : 0;
    return { type: 'spouse', gender: base === 'H' ? 'male' : 'female',
      ...(base === 'C' ? { kind: 'concubine', fallbackTitle: '妾' } : {}),
      ...(spouseOrder ? { spouseOrder, fallbackTitle: spouseTitle(spouseOrder) } : {}) };
  }
  const type = base === 'F' ? 'father' : base === 'M' ? 'mother' : 'child';
  const biological = /^(?:生母|生身母|亲生母|親生母|本生母|生父|本生父|亲生父|親生父|生[子女]|亲生[子女]|親生[子女])/.test(label);
  const kind = modifier === '*' || modifier === '°' || /^(?:嗣|養|养|收養|收养)/.test(label) ? 'adoptive'
    : modifier === '^' || /^(?:繼|继)/.test(label) ? 'step'
    : modifier === '~' || /^(?:嫡母|名義母|名义母)/.test(label) ? 'nominal'
    : biological ? 'biological' : undefined;
  return { type, gender: 'FS'.includes(base) ? 'male' : 'female', ...(kind ? { kind } : {}), ...(kind === 'adoptive' && (modifier === '°' || /非嗣|^(?:養|养)/.test(label)) ? { fatherPrefix: '养' } : {}) };
}
function familyRelation(relation) {
  return { personId: relation.cbdbPersonId, type: relation.type,
    ...(relation.kind ? { kind: relation.kind } : {}),
    ...(relation.spouseOrder ? { spouseOrder: relation.spouseOrder } : {}),
    ...(relation.fatherPrefix ? { fatherPrefix: relation.fatherPrefix } : {}) };
}
function isConcubineOf(partner, spouse) {
  if (!partner || !spouse || spouse.gender === 'male') return false;
  const id = text(spouse.externalRefs?.cbdbPersonId);
  const relations = partner.externalRefs?.cbdbFamilyRelations || [];
  const matches = id ? relations.filter(row => row.type === 'spouse' && text(row.personId) === id) : [];
  if (matches.length) return matches.every(row => row.kind === 'concubine');
  // Also recognize explicit labels already entered in local profiles.
  return /^(?:妾|侍妾|婢妾|側室|侧室)$/.test(text(spouse.title));
}
function sortSpouses(person, people) {
  if ((person.localOverrides || []).includes('spouses')) return;
  const clues = person.externalRefs && person.externalRefs.cbdbFamilyRelations || [];
  const ranks = new Map(), wives = new Set(), concubines = new Set();
  let conflictingRanks = false;
  for (const row of clues) {
    if (row.type !== 'spouse') continue;
    if (row.kind === 'concubine') concubines.add(row.personId);
    else wives.add(row.personId);
    if (!row.spouseOrder) continue;
    if (ranks.has(row.personId) && ranks.get(row.personId) !== row.spouseOrder) conflictingRanks = true;
    ranks.set(row.personId, row.spouseOrder);
  }
  const cbdbId = id => text(people[id]?.externalRefs?.cbdbPersonId);
  // Source relationship evidence, never the editable title, sets the initial
  // groups. Ambiguous/unclassified spouses stay in the first group.
  const isConcubine = id => concubines.has(cbdbId(id)) && !wives.has(cbdbId(id));
  const source = person.spouses || [];
  const first = source.filter(id => !isConcubine(id));
  const last = source.filter(isConcubine);
  const slots = [], ranked = [];
  first.forEach((id, i) => {
    const order = ranks.get(cbdbId(id));
    if (order) { slots.push(i); ranked.push({ id, order }); }
  });
  if (!conflictingRanks && new Set(ranked.map(row => row.order)).size === ranked.length) {
    ranked.sort((a, b) => a.order - b.order);
    slots.forEach((slot, i) => { first[slot] = ranked[i].id; });
  }
  person.spouses = first.concat(last);
}
function linkRelation(session, personId, relatedId, relation) {
  const people = session.db.people, person = people[personId], related = people[relatedId];
  if (!person || !related || personId === relatedId) return false;
  const existing = id => session.originalIds && session.originalIds.has(id);
  const marry = (a, b) => {
    if (!people[a] || !people[b] || a === b) return;
    for (const [id, spouse] of [[a, b], [b, a]]) {
      const p = people[id]; p.spouses = p.spouses || [];
      if (!p.spouses.includes(spouse)) p.spouses.push(spouse);
      if (!existing(id)) sortSpouses(p, people);
    }
  };
  const fill = (id, field, value) => {
    const p = people[id];
    if (!value || existing(id) || p[field] || (p.localOverrides || []).includes(field)) return;
    p[field] = value;
    p.importedBaseline = { ...(p.importedBaseline || {}), [field]: value };
  };
  if (relation.type === 'spouse') {
    marry(personId, relatedId);
    fill(relatedId, 'title', relation.fallbackTitle);
    return true;
  }
  const parentId = relation.type === 'child' ? personId : relatedId;
  const childId = relation.type === 'child' ? relatedId : personId;
  const parent = people[parentId], child = people[childId];
  const female = relation.type === 'mother' || (relation.type === 'child' && parent.gender === 'female');
  if (relation.type === 'child' && !['male', 'female'].includes(parent.gender)) return false;
  const kind = relation.kind || (female ? 'household' : 'biological');
  const canParent = () => {
    const todo = [parentId], seen = new Set();
    while (todo.length) {
      const id = todo.pop();
      if (id === childId) return false;
      if (seen.has(id) || !people[id]) continue;
      seen.add(id);
      const structural = id.slice(0, -1);
      const father = people[id].bioFatherId || ((people[structural]?.children || []).includes(id) ? structural : '');
      todo.push(...[father, people[id].motherId, ...adoptedFathers(people[id])].filter(Boolean));
    }
    return true;
  };
  // Replay household evidence when its connecting parent arrives. Never guess couples.
  session.cbdbHouseholdRelations = session.cbdbHouseholdRelations || new Map();
  if (!session.cbdbHouseholdRelations.has(childId)) session.cbdbHouseholdRelations.set(childId, new Map());
  const household = session.cbdbHouseholdRelations.get(childId);
  if ((female && kind !== 'biological') || kind === 'step' || kind === 'nominal') {
    household.set(`${parentId}:${kind}`, { childId, parentId, female, kind });
  } else {
    if (!canParent()) return false;
    if (female) {
      if (child.motherId && child.motherId !== parentId) return false;
      child.motherId = parentId;
    } else if (kind === 'adoptive') {
      if (child.bioFatherId === parentId) {
        // A specific adoption record outranks an unqualified F/S imported in
        // this session, regardless of fetch order. Never revise a local parent.
        if (existing(childId) || (child.localOverrides || []).includes('bioFatherId')
          || !session.cbdbUnqualifiedFatherLinks?.has(`${childId}:${parentId}`)) return false;
        delete child.bioFatherId;
        session.cbdbUnqualifiedFatherLinks.delete(`${childId}:${parentId}`);
      }
      const fathers = adoptedFathers(child);
      if (!fathers.includes(parentId)) fathers.push(parentId);
      child.adoptiveFatherIds = fathers; child.adoptiveFatherId = fathers[0];
      if (!child.bioFatherId && session.db.activeRootId === childId) session.db.activeRootId = parentId;
      if (relation.fatherPrefix && !existing(childId) && !child.fatherRelationPrefixes?.[parentId]) {
        child.fatherRelationPrefixes = { ...(child.fatherRelationPrefixes || {}), [parentId]: relation.fatherPrefix };
      }
      parent.children = parent.children || [];
      if (!parent.children.includes(childId)) parent.children.push(childId);
    } else {
      if ((child.bioFatherId && child.bioFatherId !== parentId) || adoptedFathers(child).includes(parentId)) return false;
      session.cbdbUnqualifiedFatherLinks = session.cbdbUnqualifiedFatherLinks || new Set();
      const key = `${childId}:${parentId}`;
      if (!relation.kind && !child.bioFatherId) session.cbdbUnqualifiedFatherLinks.add(key);
      if (relation.kind === 'biological') session.cbdbUnqualifiedFatherLinks.delete(key);
      child.bioFatherId = parentId;
      parent.children = parent.children || [];
      if (!parent.children.includes(childId)) parent.children.push(childId);
      fill(childId, 'rank', relation.rank);
      if (session.db.activeRootId === childId) session.db.activeRootId = parentId;
    }
  }
  for (const row of child.externalRefs?.cbdbFamilyRelations || []) {
    if (row.type !== 'mother' || row.kind === 'biological') continue;
    const id = session.cbdbToLocal && session.cbdbToLocal[row.personId];
    if (id && people[id]) household.set(`${id}:${row.kind || 'household'}`,
      { childId, parentId: id, female: true, kind: row.kind || 'household' });
  }
  for (const edge of household.values()) {
    const c = people[edge.childId];
    if (!c) continue;
    if (edge.female) {
      const fathers = edge.kind === 'adoptive' || !c.bioFatherId ? adoptedFathers(c) : [c.bioFatherId];
      if (fathers.length === 1) marry(fathers[0], edge.parentId);
    } else if (edge.kind === 'step' && c.motherId) marry(c.motherId, edge.parentId);
  }
  if (child.bioFatherId && child.motherId) marry(child.bioFatherId, child.motherId);
  return true;
}
export { decodeKinship, familyRelation, spouseTitle, sortSpouses, linkRelation, isConcubineOf };
