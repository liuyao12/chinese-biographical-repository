// Jiāpu mini-program source, synced with scripts/sync_jiapu_layout.mjs.
import { HAN_ROOT_ID, isCbrPersonId } from './cbr-client.js';
import { isValidDescendantSuffix } from './id-suffix.js';
import { normalizeDynastyTitle, princelyLabelParts } from './contextual-dynasty-title.js';
import { toChineseRank } from './chinese-rank.js';

const REQUEST_BATCH = 4;
const WORKSPACE_ID = 'cbr-public';

function treeId(sourceId) {
  const match = /^([a-z0-9]{3}_[a-z0-9]{3}_[a-z0-9]{3})(?:_(.+))?$/.exec(sourceId);
  if (match && (!match[2] || isValidDescendantSuffix(match[2]))) {
    return match[1] + '-' + (match[2] || '');
  }
  return 'cbr:' + sourceId;
}

function publishedLinks(rows) {
  return (Array.isArray(rows) ? rows : []).filter(row =>
    isCbrPersonId(row?.id) && !row.unavailable && !row.cycle);
}

function directBranches(profile) {
  const family = profile.family || {};
  const seen = new Set([profile.id]);
  return [
    [family.spouses, 'spouse'],
    [family.children, 'child'],
    [family.adopted_children, 'adopted']
  ].flatMap(([rows, type]) => publishedLinks(rows).map(row => ({ ...row, type })))
    .filter(row => {
      if (seen.has(row.id)) return false;
      seen.add(row.id);
      return true;
    });
}

function publishedYear(rows) {
  const choices = (Array.isArray(rows) ? rows : []).filter(row => row.choice !== 'alternative');
  const preferred = choices.filter(row => row.choice === 'preferred');
  const labels = new Set((preferred.length ? preferred : choices).map(row => row.year_label).filter(Boolean));
  if (labels.size !== 1 || choices.some(row => row.choice === 'unresolved')) return '';
  const match = /^(?:西元|公元)?(前|-)?\s*([1-9]\d{0,3})(?:年(?:（中國曆年）)?)?$/.exec([...labels][0]);
  return match ? (match[1] ? '-' : '') + match[2] : '';
}

function publishedDeathYear(profile) {
  const dates = profile.life?.death;
  const year = publishedYear(dates);
  if (year || profile.id !== HAN_ROOT_ID + '_A' || dates?.length !== 1) return year;
  const [date] = dates;
  // 史記卷八 records the death in the fourth month of 高祖十二年.
  // 卷十七 aligns that spring with 195 BCE. Only use this for the exact
  // source date while the published summary has no normalized year.
  return !date.year_label && !date.choice && date.status === 'source_attested'
    && /(?:^|／)高祖十二年四月甲辰$/.test(date.source_date) ? '-195' : '';
}

function qualifyTitle(title, dynasty) {
  if (!title || typeof dynasty !== 'string' || !/^[\u3400-\u9fff]{1,8}$/.test(dynasty)) return title;
  const prefix = `[${dynasty}]`;
  const tagged = prefix + title;
  if (normalizeDynastyTitle(tagged) === tagged) return tagged;
  return title.startsWith(dynasty) ? prefix + title.slice(dynasty.length).trimStart() : title;
}

function cbrTitleEventName(holding) {
  const title = holding.title.trim();
  const rank = /(?:太皇太后|皇太后|太后|太上皇|皇帝|帝|皇后|太子|皇太弟|皇太孫|公主|國公|郡公|郡王|親王|攝政王|王|公|侯|伯|子|男|宰相|貴妃|妃|嬪)$/.exec(title)?.[0];
  if (rank === '太后') return '皇太后';
  if (rank === '帝' || rank === '皇帝') return holding.kind === 'imperial_rank' ? '皇帝' : '';
  return rank || (holding.kind === 'noble_rank' ? '侯'
    : holding.kind === 'royal_rank' ? '王' : '');
}

function cbrTitleEvents(profile) {
  const seen = new Set();
  const validYear = value => Number.isInteger(value) && value !== 0 && Math.abs(value) <= 9999;
  return (Array.isArray(profile.title_holdings) ? profile.title_holdings : []).flatMap(holding => {
    if (typeof holding?.title !== 'string' || !holding.title.trim()
      || typeof holding.id !== 'string' || !holding.id
      || holding.posthumous || holding.isPosthumous || /^(追|贈|諡)/.test(holding.title.trim())
      || ['attestation','posthumous_grant'].includes(holding.mode)
      || !['imperial_rank', 'royal_rank', 'noble_rank', 'office'].includes(holding.kind)
      || !validYear(holding.start_year) || !validYear(holding.end_year) || holding.start_year > holding.end_year) return [];
    const title = qualifyTitle(holding.title.trim(), holding.dynasty);
    const year = holding.start_year === holding.end_year
      ? String(holding.start_year) : `${holding.start_year}~${holding.end_year}`;
    const key = JSON.stringify([title, year]);
    if (seen.has(key)) return [];
    seen.add(key);
    const name = cbrTitleEventName(holding);
    return name ? [{ id: 'cbr-' + holding.id, cbrHoldingId: holding.id, name, title, year,
      startYear:holding.start_year, endYear:holding.end_year }] : [];
  });
}

const aliasPrefixes = {
  zi:'字', former_zi:'本字', hao:'號', xiaozhi:'小字', xiaoming:'小名',
  former_ming:'初名', reign_era:'', posthumous:'諡',
};

function aliasAddendum(aliases) {
  if (!Array.isArray(aliases)) return '';
  return [...new Set(aliases.filter(alias => typeof alias?.value === 'string' && alias.value.trim()).map(alias =>
    alias.source_form || (aliasPrefixes[alias.type || alias.kind] || '') + alias.value.trim()))].join('、');
}

// A spouse may be visible while their natal household is still unloaded.
// Retain only a direct, unambiguous father label for this display hint.
function spouseFatherLabel(profile, father) {
  if (profile.family?.ancestors?.[0]?.length !== 1 || father.length !== 1) return '';
  const row = father[0];
  if (row.id === profile.id || row.role === 'assembly_inferred' || row.role === 'legal_or_dynastic'
      || row.inference_note || row.ancestry_cycle || row.ancestry_unavailable) return '';
  const label = String(row.label || '').trim();
  if (label === row.id || /候選|待考|未詳|不詳|未名|佚名|無名/.test(label)) return '';
  return label.split(/[（〔(]/u, 1)[0].trim();
}

function toTreePerson(profile) {
  const label = profile.heading || profile.label || '';
  const note = /（([^（）]+)）$/.exec(profile.label || label);
  const royal = princelyLabelParts(profile.label || label);
  const heading = royal && (!profile.label || label === profile.label) ? royal.name
    : note && label.endsWith(note[0]) ? label.slice(0, -note[0].length) : label;
  const extra = royal ? royal.notes.join('、') : note?.[0] || '';
  const [legacyTitle, legacyName] = /^(.+?)\s+(.+)$/.exec(heading)?.slice(1) || ['', heading];
  const name = profile.name;
  const title = (name ? name.title : legacyTitle) || (!profile.timelineTitle && royal?.title) || '';
  const surname = name?.surname || '';
  const fullName = name?.full_name || '';
  const hala = name?.hala || '';
  const firstname = hala && !name.ming && !fullName && !surname
    ? '氏' : name
    ? name.ming || (surname
      ? (fullName.startsWith(surname) ? fullName.slice(surname.length) : '')
      : name.clan_style || fullName || (heading === title ? '' : legacyName))
    : legacyName;
  const sourceContext = name && /^(本卷未名|本卷稱呼)$/.test(note?.[1] || '');
  const family = profile.family || {};
  // Older summaries used headings until CBR exported the sourced value.
  const hasSourceGender = ['female', 'male', 'unknown'].includes(profile.gender);
  const gender = hasSourceGender ? profile.gender
    : /(?:公主|女|皇后|呂后|夫人|太后|王后|妃|媼|姬)$/.test(title || heading) ? 'female'
      : /(?:王|帝|太子|侯|公|太公|高祖|孝惠)$/.test(title || heading) ? 'male' : 'unknown';
  const order = profile.birth_order;
  const father = publishedLinks(family.ancestors?.[0]);
  const mother = publishedLinks(family.mother);
  // A maternal ordinal is not a rank among a father's children by all
  // partners. The detail panel still reports it with its own parent.
  const inScope = order?.parent_role !== 'mother' && (!order?.parent_person_id ||
    (father.length === 1 && father[0].id === order.parent_person_id));
  const rank = inScope && ['sons_of_parent', 'daughters_of_parent', 'children_of_parent'].includes(order?.scope)
    ? toChineseRank(order.ordinal) : '';
  return {
    id: treeId(profile.id), workspaceId: WORKSPACE_ID, cbrPersonId: profile.id,
    title: qualifyTitle(title, name?.dynasty) || profile.timelineTitle || '', firstname, surname, gender, rank, hala, mukun: name?.mukun || '', hometown: profile.jiguan || [], hometownDisplay: hala,
    addendum: aliasAddendum(profile.aliases) || (sourceContext ? '' : extra),
    bYear: publishedYear(profile.life?.birth) || (profile.sampleBirth ? String(profile.sampleBirth[0]) : ''),
    dYear: publishedDeathYear(profile), rankScope: order?.scope, parentDeathBound: profile.parentDeathBound,
    ...(profile.life?.death_bounds && {deathBounds: profile.life.death_bounds}),
    cbrFatherLabel: spouseFatherLabel(profile, father),
    bioFatherId: father.length === 1 ? treeId(father[0].id) : '',
    motherId: mother.length === 1 ? treeId(mother[0].id) : '',
    adoptiveFatherIds: publishedLinks(family.adoptive_father).map(row => treeId(row.id)),
    children: [], spouses: [], events: profile.timelineEvents || cbrTitleEvents(profile)
  };
}

function createCbrTree(client) {
  const profiles = new Map();
  const opened = new Map();
  const loading = new Set();
  const failed = new Set();
  let root;

  function linksOf(id) {
    return directBranches(profiles.get(id) || {});
  }

  function containsDescendant(from, to, seen = new Set()) {
    if (from === to) return true;
    if (seen.has(from)) return false;
    seen.add(from);
    return linksOf(from).some(link => link.type !== 'spouse' && opened.get(from)?.has(link.id)
      && containsDescendant(link.id, to, seen));
  }

  function pending(id, { showSpouses = true, showMaternal = false } = {}) {
    if (!profiles.has(id)) return [];
    const owner = toTreePerson(profiles.get(id));
    return linksOf(id).filter(link => {
      if (opened.get(id)?.has(link.id)) return false;
      if (link.type === 'spouse') return showSpouses && !opened.get(link.id)?.has(id);
      return (owner.gender !== 'female' || showMaternal) && !containsDescendant(link.id, id);
    });
  }

  function project(preview = []) {
    const people = Object.fromEntries([...profiles.values()].map(profile => {
      const person = toTreePerson(profile);
      // Display-only clan origin. Editable addresses remain the subject's own.
      if (profile.junwang?.place && !profile.identity_unresolved) {
        person.hometown = [profile.junwang.place, ...person.hometown.filter(p => p !== profile.junwang.place)];
        person.inferredHometown = !profile.jiguan?.includes(profile.junwang.place);
      }
      return [person.id, person];
    }));
    const hasUnresolvedSourceGender = id => profiles.get(people[id]?.cbrPersonId)?.gender === 'unknown';
    const planned = new Map();
    for (const { owner, link } of preview) {
      if (!planned.has(owner)) planned.set(owner, new Set());
      planned.get(owner).add(link.id);
      const id = treeId(link.id);
      if (!people[id]) people[id] = toTreePerson({ id: link.id, label: link.label || '' });
    }

    function addUnique(values, id) {
      if (!values.includes(id)) values.push(id);
    }

    // Father, mother and paternal assembly edges also identify a person's role
    // when their heading is just a name.
    for (const [sourceId, profile] of profiles) {
      const owner = people[treeId(sourceId)];
      for (const parentId of [owner.bioFatherId, ...owner.adoptiveFatherIds]) {
        if (people[parentId]?.gender === 'unknown' && !hasUnresolvedSourceGender(parentId)) people[parentId].gender = 'male';
      }
      if (people[owner.motherId]?.gender === 'unknown' && !hasUnresolvedSourceGender(owner.motherId)) people[owner.motherId].gender = 'female';
      if (owner.gender === 'unknown' && !hasUnresolvedSourceGender(owner.id) && directBranches(profile).some(link =>
        link.type === 'adopted' || link.type === 'child' && link.role === 'assembly_inferred')) {
        owner.gender = 'male';
      }
    }

    for (const sourceId of profiles.keys()) {
      const owner = people[treeId(sourceId)];
      for (const link of linksOf(sourceId)) {
        if (!opened.get(sourceId)?.has(link.id) && !planned.get(sourceId)?.has(link.id)) continue;
        const relative = people[treeId(link.id)];
        if (!relative) continue;
        if (link.type === 'spouse') {
          addUnique(owner.spouses, relative.id);
          addUnique(relative.spouses, owner.id);
          if (relative.gender === 'unknown' && owner.gender !== 'unknown' && !hasUnresolvedSourceGender(relative.id)) {
            relative.gender = owner.gender === 'male' ? 'female' : 'male';
          }
        } else {
          addUnique(owner.children, relative.id);
          if (link.type === 'adopted') addUnique(relative.adoptiveFatherIds, owner.id);
          else if (link.role === 'assembly_inferred' && !relative.bioFatherId && owner.gender !== 'female') {
            // Use CBR's selected assembly edge for layout when the summary
            // has no direct father assertion.
            relative.bioFatherId = owner.id;
          }
        }
      }
    }
    // Jiāpu draws a mother's branch through the corresponding spouse.
    // When only her child list was opened, project the child's own father
    // link into that household without guessing among her spouses.
    for (const mother of Object.values(people)) {
      if (mother.gender !== 'female' || !mother.children.length) continue;
      for (const id of mother.children) {
        const child = people[id];
        const father = people[child.bioFatherId];
        if (!father || father.gender !== 'male' || !mother.spouses.includes(father.id)) continue;
        const family = profiles.get(child.cbrPersonId)?.family;
        const parents = family?.ancestors?.[0];
        if (parents?.length !== 1 || parents[0].role === 'legal_or_dynastic'
          || parents[0].role === 'assembly_inferred' || parents[0].inference_note
          || child.motherId !== mother.id || child.id === father.id) continue;
        addUnique(father.children, child.id);
      }
    }
    return { activeRootId: root ? treeId(root) : '', people };
  }

  async function loadBranches(id, links, onProgress = () => {}, active = () => true) {
    if (!links.length || loading.has(id)) return [];
    loading.add(id);
    failed.delete(id);
    if (!opened.has(id)) opened.set(id, new Set());
    const added = [];
    try {
      for (let index = 0; active() && index < links.length; index += REQUEST_BATCH) {
        const batch = links.slice(index, index + REQUEST_BATCH);
        const results = await Promise.all(batch.map(link =>
          client.load(link.id).catch(() => null)));
        results.forEach((profile, position) => {
          if (!profile) {
            failed.add(id);
            return;
          }
          const link = batch[position];
          if (link.type !== 'spouse' && containsDescendant(link.id, id)) return;
          profiles.set(link.id, profile);
          opened.get(id).add(link.id);
          added.push(profile.id);
        });
        onProgress();
      }
    } finally {
      loading.delete(id);
    }
    return added;
  }

  return {
    async open(rootId, { fits, update, view, paternalLine = false, active = () => true }) {
      const profile = await client.load(rootId);
      root = rootId;
      profiles.set(rootId, profile);
      update();
      const ancestors = [];
      // Seed the path before applying the viewport budget. A younger child
      // can be far beyond the first screen of a large sibling group.
      while (paternalLine && active()) {
        const fathers = profiles.get(root).family?.ancestors?.[0];
        if (fathers?.length !== 1) break;
        const [link] = publishedLinks(fathers);
        if (!link || link.role === 'legal_or_dynastic' || profiles.has(link.id)) break;
        const father = await client.load(link.id).catch(() => null);
        if (!father || father.id !== link.id || father.gender === 'female' || father.gender === 'unknown') break;
        const child = directBranches(father).find(row => row.id === root);
        if (child && (child.type !== 'child' || child.role === 'legal_or_dynastic')) break;
        // A direct father assertion can be published on the child's side
        // alone. Reflect it in this view without altering the cached summary.
        const children = father.family?.children || [];
        if (!child && children.some(row => row.id === root)) break;
        profiles.set(father.id, child ? father : {...father, family:{
          ...father.family, children:[...children, {id:root, label:profiles.get(root).label}],
        }});
        opened.set(father.id, new Set([root]));
        root = father.id;
        ancestors.push(root);
        update();
      }
      // Every generation gets its sibling rows, even beyond the screen.
      // Their households stay pending until visible or explicitly expanded.
      let level = [rootId, ...ancestors];
      const visited = new Set(level);
      for (const owner of ancestors) {
        if (!active()) return;
        const siblings = pending(owner, view).filter(link => link.type === 'child');
        const added = await loadBranches(owner, siblings, update, active);
        for (const id of added) {
          if (!visited.has(id)) {
            visited.add(id);
            level.push(id);
          }
        }
      }
      while (level.length) {
        const next = [];
        for (const owner of level) {
          if (!active()) return;
          const selection = [];
          for (const link of pending(owner, view)) {
            const preview = [...selection, { owner, link }];
            if (!fits(project(preview), treeId(link.id), treeId(owner))) break;
            selection.push({ owner, link });
          }
          const added = await loadBranches(owner, selection.map(row => row.link), update, active);
          for (const id of added) {
            if (!visited.has(id)) {
              visited.add(id);
              next.push(id);
            }
          }
        }
        level = next;
      }
    },
    project,
    pending,
    loading,
    failed,
    expand(id, view, limit) {
      return loadBranches(id, pending(id, view).slice(0, limit));
    }
  };
}

export { createCbrTree, treeId, publishedYear, cbrTitleEvents, toTreePerson };
