// Display choices from the concluding list in 《史記·高祖本紀》 and
// the opening of 〈楚元王世家〉. The holdings link to the original passages.
const HAN_HEADING_HOLDINGS = new Set([
  'th-shiji008-138', 'th-shiji008-139', 'th-shiji008-140',
  'th-shiji008-141', 'th-shiji008-142', 'th-shiji050-001'
]);

// A single evidenced title in a royal or noble holding is suitable for a
// genealogy heading. Several distinct grants need an editorial selection.
export function hereditaryHeadingTitle(profile) {
  const own = new Set(profile.person_ids || [profile.id]);
  const holdings = (profile.titles || []).filter(row => own.has(row.person_id)
    && ['royal_rank', 'noble_rank'].includes(row.kind)
    && row.status === 'source_attested' && row.evidence?.length);
  const names = rows => [...new Set(rows.map(row => row.title).filter(Boolean))];
  const preferred = names(holdings.filter(row => HAN_HEADING_HOLDINGS.has(row.id)));
  if (preferred.length) return preferred.length === 1 ? preferred[0] : undefined;
  const royal = holdings.filter(row => row.kind === 'royal_rank');
  const ranks = royal.length ? royal : holdings;
  const grants = names(ranks.filter(row => ['grant', 'transfer'].includes(row.mode)));
  const candidates = grants.length ? grants : names(ranks.filter(row => row.mode === 'attestation'));
  return candidates.length === 1 ? candidates[0] : undefined;
}

// Combine only an attested naming with a compatible noble rank. Keep the
// underlying style available to the as-of view. A grant of office is not a 諡.
export function formalTitle(base, honours, holdings = []) {
  if (!base) {
    const fiefs = new Set(holdings.filter(h =>
      ['noble_rank','royal_rank'].includes(h.kind) && h.status === 'source_attested' &&
      h.evidence?.length && !h.mode?.startsWith('posthumous') &&
      /^.+[王公侯伯子男]$/u.test(h.title)).map(h => h.title));
    if (fiefs.size !== 1) return null;
    [base] = fiefs;
  }
  if (!base || !/[王公侯伯子男]$/u.test(base) || /太子$|世子$|皇子$|天子$/u.test(base)) return null;
  const rank = base.at(-1), stem = base.slice(0,-1);
  const choices = new Map();
  for (const row of honours) {
    if (row.mode !== 'posthumous_naming' || !row.title) continue;
    if (/[王公侯伯子男]$/u.test(row.title) && !row.title.endsWith(rank)) return null;
    const shi = row.title.endsWith(rank) ? row.title.slice(0,-1) : row.title;
    if (!shi || stem.endsWith(shi) || !/^[\p{Script=Han}]{1,4}$/u.test(shi)) return null;
    const title = (shi.startsWith(stem) ? shi : stem + shi) + rank;
    const years = choices.get(title) || [];
    if (Number.isInteger(row.year)) years.push(row.year);
    choices.set(title, years);
  }
  if (choices.size !== 1) return null;
  const [[title,years]] = choices;
  return {base,title,year:new Set(years).size === 1 ? years[0] : null};
}

// Fixed wikitext line numbers. A biography's retrospective style does not
// date its grant. Only supply a year where the witness dates the naming.
const sources = {
  new79:['新唐書 (維基文庫點校本)/卷079',14169192],
  old76:['舊唐書 (維基文庫點校本)/卷76',14168901],
  old86:['舊唐書 (維基文庫點校本)/卷86',14168923],
};
const readings = new Map([
  ['B','李玄霸','衛王','懷','new79',32,618],
  ['C','李元吉','巢王','刺','new79',35],
  ['D','李智雲','楚王','哀','new79',50,618],
  ['E','李元亨','酆王','悼','new79',67],
  ['M','李元禮','徐王','康','new79',73],
  ['S','李元則','彭王','思','new79',91],
  ['Q','李元懿','鄭王','惠','new79',96],
  ['O','李鳳','虢王','莊','new79',116],
  ['N','李元慶','道王','孝','new79',133],
  ['J','李元裕','鄧王','康','new79',138],
  ['K','李元祥','江王','安','new79',157],
  ['T','李元曉','密王','貞','new79',162],
  ['ИA','李承乾','恆山王','愍','reburial'],
  ['ИB','李泰','濮王','恭','old76',44],
  ['ИD','李愔','蜀王','悼','old76',50],
  ['ИG','李囂','江王','殤','old76',66],
  ['ИΨC','李孝','原王','悼','old86',21],
].map(([suffix, ...claim]) => ['qwt_zhw_3ki_A'+suffix,claim]));

export function recordedNaming(profile, base, chronology) {
  const claim = readings.get(profile.id);
  if (!claim) return null;
  const [label, expected, title, source, line, year=null] = claim;
  if (base !== expected || profile.label?.split(/[〔（]/u)[0] !== label) return null;
  const event = {id:'shi-'+profile.id, mode:'posthumous_naming', title, year};
  if (source === 'reburial') {
    const study = chronology?.death?.study;
    return study?.[0] === '恆山愍王李承乾墓誌' ? {...event, label:study[1], url:study[2]} : null;
  }
  const [page,revision] = sources[source];
  return {...event,page,revision,line};
}
