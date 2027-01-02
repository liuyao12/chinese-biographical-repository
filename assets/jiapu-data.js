import {parseCollection, hometownSource} from './jiapu/collection.js';
export {parseCollection, collectionTree, initialFilters, degreeMatch, projectCollection} from './jiapu/collection.js';
import {descentTerm} from './jiapu/layout/family-logic.js';

// The URL supplies collection and person IDs only. Resolve the public repository
// once so that a new commit cannot change a relationship midway through a load.
const repo = 'liuyao12/jiapu-data';
const slug = /^[a-z][a-z0-9-]*$/;
const revision = /^[0-9a-f]{40}$/;
const files = ['people','relationships','events','sources'];
export const examColors = new Map([['進士','#bb221a'],['舉人','#187955']]);
export const dataURL = (sha, path) => 'https://github.com/' + repo + '/tree/' + sha + '/' + path;
export const familyLink = (id, person) => '#jiapu/' + id + (person ? '/' + person : '');

function check(ok) {
  if (!ok) throw new Error('Invalid Jiāpu collection');
}

async function json(url) {
  const response = await fetch(url, {credentials:'omit',referrerPolicy:'no-referrer'});
  if (!response.ok) throw new Error('Jiāpu data unavailable');
  return response.json();
}

let catalogue;
export function getCatalogue() {
  if (!catalogue) catalogue = resolveCatalogue().catch(error => {
    catalogue = undefined;
    throw error;
  });
  return catalogue;
}

async function resolveCatalogue() {
  let sha, offlineHead = false;
  try {
    ({sha} = await json('https://api.github.com/repos/' + repo + '/commits/main'));
    check(revision.test(sha));
  } catch (error) {
    // A shared IP may reach the anonymous GitHub API limit. Use only a known
    // immutable revision, and identify it as such in the profile panel.
    try { sha = localStorage.getItem('renwen.jiapu-data.commit'); } catch {}
    if (!revision.test(sha)) throw error;
    offlineHead = true;
  }
  const base = 'https://raw.githubusercontent.com/' + repo + '/' + sha + '/';
  const {schemaVersion,collections} = await json(base + 'catalog.json');
  check(schemaVersion === 1 && Array.isArray(collections));
  for (const item of collections) {
    check(slug.test(item.id) && item.manifest === item.id + '/manifest.json' && typeof item.title === 'string');
  }
  try { localStorage.setItem('renwen.jiapu-data.commit',sha); } catch {}
  return {sha, base, collections, offlineHead};
}

export async function loadCollection(id) {
  check(slug.test(id));
  const {sha,base,collections,offlineHead} = await getCatalogue();
  const entry = collections.find(item => item.id === id);
  check(entry);
  const manifest = await json(base + entry.manifest);
  check(manifest.id === id && manifest.title === entry.title && manifest.schemaVersion === 1);
  const snapshot = {manifest};
  await Promise.all(files.map(async name => {
    snapshot[name] = await json(base + id + '/' + name + '.json');
  }));
  return {...parseCollection(snapshot), sha, offlineHead};
}

const kin = {
  parent:['子女','生親'], adoptiveParent:['嗣子女','嗣親'], spouse:['配偶','配偶'],
  paternalCousin:['堂親','堂親'], paternalUncle:['姪輩','伯叔'],
  kinsman:['親族','親族'], lineageClaim:['支系說','支系說']
};
const qualification = status => status === 'accepted' ? '' :
  '<small>' + (status === 'alternative' ? '異說' : status === 'proposed' ? '推測' : '待核') + '</small>';

export function collectionPanel(collection, id, h, generation = '') {
  const {profiles,refs,manifest,sha,offlineHead} = collection;
  const p = profiles.get(id);
  const link = key => familyLink(manifest.id,key);
  const citations = new Map();
  function cite(row) {
    const numbers = row.sources.map(key => {
      if (!citations.has(key)) citations.set(key,citations.size + 1);
      return citations.get(key);
    }).sort((a,b) => a-b);
    const ranges = [];
    for (let i=0; i<numbers.length; i++) {
      const start = numbers[i];
      while (numbers[i+1] === numbers[i]+1) i++;
      ranges.push(start === numbers[i] ? start : start + '–' + numbers[i]);
    }
    return '<sup>' + ranges.join('·') + '</sup>';
  }
  const native = collection.people[id];
  const years = row => {
    const birth = row.birth ?? (row.birthCirca ? '約' + row.birthCirca : '');
    return birth || row.death ? h(birth || '？') + '～' + h(row.death || '？') : '';
  };
  const gender = p.gender === 'female' ? '女' : p.gender === 'male' ? '男' : '';
  const source = hometownSource(collection.people,id);
  const origin = source && profiles.get(source.id);
  const home = origin ? '<div class="jp-place" aria-label="籍貫">〔' + h(origin.hometown) + '〕' +
    (origin.id === id ? '' : '<small>據<a href="' + link(origin.id) + '">' + h(origin.name) +
    '</a>推定</small>' + cite(origin)) + '</div>' : '';
  const heading = '<div class="jp-name"><h2>' + (p.title ? '<span>' + h(p.title) + '</span> ' :
    generation ? '<small>' + h(generation) + '</small> ' : '') + h(p.name) + '</h2>' +
    (gender ? '<span class="jp-gender ' + p.gender + '">' + gender + '</span>' : '') + '</div>' +
    (p.alias ? '<div class="jp-addendum">' + h(p.alias) + '</div>' : '');
  const age = p.birth && p.death && p.death >= p.birth ? '享年 ' + (p.death-p.birth+1) + ' 虛歲' : '';
  const dates = '<div class="jp-dates"><time>' + (years(p) || (native.bDate || native.dDate ? '' : '生卒未詳')) +
    '</time>' + age + cite(p) + '</div>' + ['bDate','dDate'].map((key,i) => native[key] ?
      '<div class="jp-original-date">' + (i ? '卒於' : '生於') + h(native[key]) + '</div>' : '').join('');
  const residences = p.residences.map(e =>
    '<li>' + (Number.isInteger(e.year) ? e.year+' ' : '') + h(e.type) + qualification(e.status) + cite(e) + '</li>');
  const exams = p.exams.map(e => {
    const color = examColors.get(e.type === '解元' ? '舉人' : e.type) || '#475968';
    const label = h(e.year || e.range?.join('–') || '年份未詳') + ' ' + h(e.type);
    const chip = Number.isInteger(e.year) && e.status === 'accepted'
      ? '<button type="button" data-at-year="' + e.year + '">' + label + '</button>' : label;
    return '<li style="--exam:' + color + '">' + chip + qualification(e.status) + cite(e) + '</li>';
  });

  // Only follow explicit, accepted parent links. An ancestor across a gap
  // remains a cited statement, never a parent or a basis for siblings.
  const accepted = (row,type) => row.links.filter(e => e.status === 'accepted' && e.type === type);
  const parents = row => accepted(row,'parent').filter(e => e.to === row.id);
  const card = (row,edge,term = '') => {
    const life = years(row);
    return '<div class="kin-row ' + row.gender + '"><a class="kin-card" href="' + link(row.id) +
      '"><span>' + h(term) + (term ? ' ' : '') + h(row.name) + cite(edge) + '</span>' +
      (life ? '<time>' + life + '</time>' : '') + '</a></div>';
  };
  const group = (label,rows) => rows.length ? '<div class="kin-group"><h3>' + label +
    '</h3> <div class="kin-list">' + rows.join('') + '</div></div>' : '';
  const lineage = [];
  let child = p;
  for (const label of [native.adoptiveFatherIds.length ? '本生父' : '父','祖父','曾祖父']) {
    const edge = parents(child).find(e => e.from === collection.people[child.id].bioFatherId);
    if (!edge) break;
    child = profiles.get(edge.from);
    lineage.unshift(group(label,[card(child,edge)]));
  }
  const ancestors = lineage.map((row,i) => '<div class="kin-level" style="--indent:' +
    (12*i) + '%">' + row + '</div>').join('');
  const mothers = [], spouses = [], children = [], adoptive = [], adopted = [], others = [];
  const siblings = new Map();
  for (const edge of parents(p)) {
    const parent = profiles.get(edge.from);
    if (parent.gender === 'female') mothers.push(card(parent,edge));
    for (const sibling of accepted(parent,'parent')) {
      if (sibling.from === parent.id && sibling.to !== id && !siblings.has(sibling.to))
        siblings.set(sibling.to,card(profiles.get(sibling.to),sibling));
    }
  }
  for (const edge of p.links) {
    const outgoing = edge.from === id;
    const other = profiles.get(outgoing ? edge.to : edge.from);
    if (edge.status === 'accepted') {
      if (edge.type === 'spouse') { spouses.push(card(other,edge)); continue; }
      if (edge.type === 'parent') {
        if (outgoing) children.push(card(other,edge,other.gender === 'female' ? '女' : other.gender === 'male' ? '子' : ''));
        continue;
      }
      if (edge.type === 'adoptiveParent') {
        (outgoing ? adopted : adoptive).push(card(other,edge));
        continue;
      }
    }
    if (edge.type === 'ancestor') {
      const relation = descentTerm(edge.generationGap,profiles.get(edge.to).gender);
      const name = '<a href="' + link(other.id) + '">' + h(other.name) + '</a>';
      const statement = outgoing ? relation + ' ' + name : name + '之' + relation;
      others.push('<li>' + statement + qualification(edge.status) + cite(edge) +
        '<br><small>相隔 ' + edge.generationGap + ' 代' + (edge.sourceTerm ? ' · 原文「' + h(edge.sourceTerm) + '」' : '') + '</small></li>');
      continue;
    }
    let term = kin[edge.type]?.[outgoing ? 0 : 1] || edge.type;
    if (edge.type === 'lineageClaim' && edge.sourceTerm) term += '「' + edge.sourceTerm + '」';
    others.push('<li>' + h(term) + ' <a href="' + link(other.id) + '">' + h(other.name) + '</a>' +
      qualification(edge.status) + cite(edge) + '</li>');
  }
  const relatives = '<div class="kin-lineage">' + ancestors + '</div><div class="kin-columns"><div>' +
    group('嗣父',adoptive) + group('母',mothers) + group('配偶',spouses) + group('兄弟姊妹',[...siblings.values()]) +
    '</div><div>' + group('子女',children) + group('嗣子女',adopted) + '</div></div>';
  const sources = [...citations.keys()].map(key => {
    const s = refs.get(key);
    const label = [s.title,s.volume && '卷' + s.volume,s.pdfPage && '影像' + s.pdfPage].filter(Boolean).map(h).join(' · ');
    let url;
    try { url = new URL(s.url); } catch {}
    if (url?.protocol !== 'https:' || url.username || url.password) return '<li>' + label + '</li>';
    if (s.pdfPage && url.hostname === 'commons.wikimedia.org') url.searchParams.set('page',s.pdfPage);
    return '<li><a target="_blank" rel="noopener noreferrer" href="' + h(url.href) + '">' + label + '</a></li>';
  });
  const list = (name,rows) => rows.length ? '<ul class="jp-records" aria-label="' + name + '">' + rows.join('') + '</ul>' : '';
  return '<section class="collection-profile">' + home + heading + dates +
    list('居遷',residences) + list('科舉',exams) +
    '<div class="jp-links"><a href="' + link(id) + '">此人連結</a></div>' + relatives + list('其他親屬',others) +
    '<details class="jp-sources"><summary>出處 ' + sources.length + '</summary><ol>' + sources.join('') + '</ol></details>' +
    '<div class="collection-meta">' + h(manifest.groups[p.group]) + (p.nameStatus ? ' · 姓名待核' : '') +
    ' · <a target="_blank" rel="noopener noreferrer" href="' + dataURL(sha,manifest.id) +
    '">Jiāpu · ' + h(manifest.version) + ' · ' + sha.slice(0,7) + (offlineHead ? '（上次版本）' : '') + '</a></div></section>';
}
