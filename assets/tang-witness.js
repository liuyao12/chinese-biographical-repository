import {escapeHTML as h} from './core.js';

export const labels = {
  heading:'Biographical heading', attached:'Attached biography', inline:'Unheaded account',
  embedded:'Within a family account', lead:'Other evidence', missing:'No secure passage',
  annals:'Imperial annals',
};
const requests = new Map();

export function fixed(source) {
  return 'https://zh.wikisource.org/w/index.php?oldid=' + source.revision;
}

export async function verify(source, revision) {
  if (revision?.revid !== source.revision) throw Error('revision');
  const text = revision.slots.main.content;
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  if (Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2,'0')).join('') !== source.sha256)
    throw Error('digest');
  return text.split(/\r\n|[\r\n]/u);
}

async function request(source) {
  const params = new URLSearchParams({origin:'*', action:'query', format:'json',
    formatversion:'2', prop:'revisions', rvprop:'ids|content', rvslots:'main', revids:source.revision});
  const response = await fetch('https://zh.wikisource.org/w/api.php?' + params,
    {credentials:'omit', referrerPolicy:'no-referrer', signal:AbortSignal.timeout(25000)});
  if (!response.ok) throw Error('source');
  const body = await response.json();
  return verify(source, body.query.pages[0].revisions[0]);
}

export function load(source) {
  if (!requests.has(source.revision)) {
    const task = request(source).catch(error => { requests.delete(source.revision); throw error; });
    requests.set(source.revision, task);
    if (requests.size > 18) requests.delete(requests.keys().next().value);
  }
  return requests.get(source.revision);
}

// Keep uncommon markup visible. A separate raw view always retains the original line.
export function plain(s) {
  return s.trim().replace(/^=+\s*|\s*=+$/gu,'')
    .replace(/\{\{(?:gap|Anchor\|[^{}]*|wikipedia\|[^{}]*)\}\}/giu,'')
    .replace(/-\{([^{}]*)\}-/gu,'$1')
    .replace(/\[\[(?:[^\]|]*\|)?([^\]]+)\]\]/gu,'$1')
    .replace(/\{\{(?:YL|ProperNoun|red|WavyBookMark|--|\*|!)\|([^{}]*)\}\}/giu,'$1')
    .replace(/\{\{quote\|/giu,'')
    .replace(/\{\{PUA\|(.+?)\}\}/gu,'〔$1〕')
    .replace(/(?<!\{[^{}]{0,60})\}\}$/u,'').replace(/^:*/u,'')
    .replace(/<\/?(?:small|blockquote)>/giu,'').replace(/<br\s*\/?>/giu,' ')
    .replace(/<ref\b[^>]*>/giu,'〔').replace(/<\/ref>/giu,'〕')
    .replace(/'{2,3}/gu,'').trim();
}

const terms = {
  office:/同(?:中書門下|鳳閣鸞[臺台]|東西[臺台]|紫微黃門)?(?:平章事|三品)|中書令|尚書令|內史|侍中|[左右]僕射|納言|宰相|輔政|參[知預豫議]政事|同掌機務|拜相|為相|罷相|兼領|追贈|檢校|節度使|權知|守中書令/u,
  kin:/高祖父|曾祖|外祖|祖父|祖母|從父|從子|兄子|弟子|嗣子|次子|長子|季子|諸子|子孫|子男|娶|妻|夫人|父|母|弟|兄|女|孫/u,
  time:/[元一二三四五六七八九十廿百]+年|閏?[正一二三四五六七八九十冬臘]+月|[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]/u,
  life:/年[一二三四五六七八九十百]+|卒|薨|謚|諡|贈|賜死|葬|生於|生于|享年/u,
};
const pattern = new RegExp(Object.values(terms).map(re=>'('+re.source+')').join('|'),'gu');
const keys = Object.keys(terms);

export function* markers(text) {
  for (const m of text.matchAll(pattern)) {
    const tag = keys[m.slice(1).findIndex(value=>value!==undefined)];
    yield {tag, value:m[0], index:m.index};
  }
}

export function highlight(text) {
  let out='', last=0;
  for (const {index,tag,value} of markers(text)) {
    out += h(text.slice(last,index))+'<mark data-tag="'+tag+'">'+h(value)+'</mark>';
    last=index+value.length;
  }
  return out+h(text.slice(last));
}

export function range(lines, start, end, raw=false) {
  if (!(start>0 && end>=start && end<=lines.length)) throw Error('range');
  const span = lines.slice(start-1,end);
  if (raw) return '<pre>' + h(span.join('\n')) + '</pre>';
  return span.map((s,i) => {
    const text = plain(s);
    if (!text) return '';
    const number = start+i;
    return '<p lang="zh-Hant" class="' + (/^=/.test(s) ? 'title' : 'text') +
      '"><sup>' + number + '</sup>' + highlight(text) + '</p>';
  }).join('');
}
