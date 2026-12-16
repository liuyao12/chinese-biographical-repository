// Jiāpu mini-program source, synced with scripts/sync_jiapu_layout.mjs.
const WRAPPERS = { '[': ']', '［': '］', '(': ')', '（': '）', '【': '】', '〔': '〕', '「': '」', '『': '』' };
const SHORT_EMPEROR_TITLE = /^[\u3400-\u9fff][祖宗帝]$/;
const IMPERIAL_RANK = /^(?:[\u3400-\u9fff]{0,2}皇帝|帝|皇后|(?:太皇|皇)?太后|太上皇|太子|公主|[后前末幼少]主)$/;

function wrappedPrefix(title) {
  const close = WRAPPERS[title[0]];
  if (!close) return null;
  const end = title.indexOf(close, 1);
  if (end < 2) return null;
  const qualifier = title.slice(1, end).trim();
  return qualifier ? [title.slice(0, end + 1), qualifier] : null;
}

function hasQualifier(person, qualifier) {
  let title = String(person && person.title || '').trim();
  const qualifiers = [];
  let prefix;
  while ((prefix = wrappedPrefix(title))) {
    qualifiers.push(prefix[1]);
    title = title.slice(prefix[0].length).trimStart();
  }
  if (title === qualifier || qualifiers.includes(qualifier)) return true;
  if (qualifiers.length) return qualifiers.join('') + title === qualifier;

  // Infer a boundary in a compact title only from conventional imperial forms.
  // 唐太宗 supplies 唐 and 太宗. 唐王 and 周国公 supply no bare prefixes.
  if (title.startsWith(qualifier)) {
    const remainder = title.slice(qualifier.length);
    if (/^\s/.test(remainder) || SHORT_EMPEROR_TITLE.test(remainder) || IMPERIAL_RANK.test(remainder)) return true;
  }
  return SHORT_EMPEROR_TITLE.test(qualifier) && title.endsWith(qualifier)
    && /^[\u3400-\u9fff]+\s*$/.test(title.slice(0, -qualifier.length));
}

function normalizeDynastyTitle(value) {
  let title = String(value || '').trim();
  let prefix;
  while ((prefix = wrappedPrefix(title))) {
    const rest = title.slice(prefix[0].length).trimStart();
    if (!hasQualifier({ title: rest }, prefix[1])) break;
    title = rest;
  }
  return title;
}

// Personal grants use this person's official title as context. An ancestor or
// spouse from another court must not erase that court from the event label.
function getPersonalEventTitle(person, value) {
  const title = normalizeDynastyTitle(value);
  const prefix = wrappedPrefix(title);
  return prefix && hasQualifier({ title: normalizeDynastyTitle(person && person.title) }, prefix[1])
    ? title.slice(prefix[0].length).trimStart() : title;
}

function createDynastyTitleResolver(people) {
  const parents = new Map(), spouses = new Map(), cache = new Map(), contextCache = new Map();
  const add = (map, child, parent) => {
    if (!people[child] || !people[parent] || child === parent) return;
    if (!map.has(child)) map.set(child, new Set());
    map.get(child).add(parent);
  };
  Object.entries(people).forEach(([id, person]) => {
    [person.bioFatherId, person.adoptiveFatherId,
      ...(person.adoptiveFatherIds || [])].filter(Boolean).forEach(parent => add(parents, id, parent));
    // Older records can express fatherhood only through a man's children array.
    if (person.gender === 'male') (person.children || []).forEach(child => add(parents, child, id));
    (person.spouses || []).forEach(spouse => {
      add(spouses, id, spouse);
      add(spouses, spouse, id);
    });
  });
  const contextIds = person => {
    const id = person && person.id;
    if (!id || !people[id]) return [];
    if (contextCache.has(id)) return contextCache.get(id);
    // Titles held as a royal daughter use her father's court, even after
    // marriage. Consort titles still use her husband when one is recorded.
    // Always compare the stored, unhidden titles.
    const husbands = person.gender === 'female'
      ? [...(spouses.get(id) || [])].filter(other => people[other].gender === 'male') : [];
    const title = husbands.length ? normalizeDynastyTitle(person.title) : '';
    const isRoyalDaughterTitle = /(?:公主|郡主|[县縣]主|帝姬|翁主)$/.test(title);
    const result = husbands.length && !isRoyalDaughterTitle ? husbands : [...(parents.get(id) || [])];
    contextCache.set(id, result);
    return result;
  };
  // The immediate displayed parent supplies tree context. Cards use their own
  // direct relationships. An empty parent ID denotes a tree root.
  const resolve = (person, overrideTitle, displayParentId) => {
    const officialTitle = normalizeDynastyTitle(person && person.title);
    const title = overrideTitle === undefined ? officialTitle : normalizeDynastyTitle(overrideTitle);
    if (title !== officialTitle) {
      return getPersonalEventTitle(person, title);
    }
    const prefix = wrappedPrefix(title), id = person && person.id;
    if (!prefix || !id || !people[id]) return title;
    const key = JSON.stringify([id, title, displayParentId]);
    if (cache.has(key)) return cache.get(key);
    const qualifier = prefix[1];
    const redundant = displayParentId === undefined
      ? contextIds(person).some(earlier => hasQualifier(people[earlier], qualifier))
      : hasQualifier(people[displayParentId], qualifier);
    const displayed = redundant ? title.slice(prefix[0].length).trimStart() : title;
    cache.set(key, displayed);
    return displayed;
  };
  resolve.contextIds = contextIds;
  return resolve;
}

// Cards receive raw immediate-neighbor titles from the database. For callers
// without that metadata, infer only explicit direct relationships in context.
function getTitleInPageContext(person, context = []) {
  if (!person) return '';
  const neighbors = person._dynastyTitleNeighbors;
  if (!Array.isArray(neighbors)) {
    const people = Object.fromEntries(context.filter(other => other && other.id)
      .map(other => [other.id, other]));
    if (person.id) people[person.id] = person;
    return createDynastyTitleResolver(people)(person);
  }
  const title = normalizeDynastyTitle(person && person.title);
  const prefix = wrappedPrefix(title);
  if (!prefix) return title;
  const redundant = neighbors.some(other => {
    if (!other || (person.id && other.id === person.id)) return false;
    return hasQualifier(other, prefix[1]);
  });
  return redundant ? title.slice(prefix[0].length).trimStart() : title;
}

// Older CBR labels sometimes place a royal title among the editorial notes.
// Read one standalone title for display only. Do not choose between grants,
// interpret a narrative or turn a label into a dated title event.
function princelyLabelParts(label) {
  const match = /^([^（〔(]+?)(?:（([^（）]+)）|〔([^〔〕]+)〕|\(([^()]+)\))$/u.exec(label || '');
  if (!match) return null;
  const fields = (match[2] || match[3] || match[4]).split(/[，、；,]/u).map(s => s.trim());
  const titles = fields.filter(s => /^[\u3400-\u9fff]{1,5}王$/u.test(s)
    && !/^(?:字|號|初封|後為|追|贈|襲|受假|本文|楚篇|末楚|呂台嗣)|所載|諸王|[長中少]子|立為|賊署/u.test(s));
  if (titles.length !== 1) return null;
  return {title:titles[0], name:match[1].trim(), notes:fields.filter(s => s && s !== titles[0])};
}

function titleFirstLabel(label, heading = label) {
  const parts = princelyLabelParts(label);
  if (!parts) return heading;
  if (heading && heading !== label && heading !== parts.name) return heading;
  const note = parts.notes.length ? '（' + parts.notes.join('，') + '）' : '';
  return parts.title + ' ' + parts.name + note;
}

export { princelyLabelParts, titleFirstLabel, createDynastyTitleResolver, getTitleInPageContext, normalizeDynastyTitle, getPersonalEventTitle };
