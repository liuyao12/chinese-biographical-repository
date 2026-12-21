// Search keys are local to the witness. They never create global CBR aliases.
const pairs = '硃朱 编編 传傳 县縣 东東 苏蘇 阳陽 历歷 济濟 龙龍 遊游 兴興 义義 宁寧 丰豐 蓝藍 黄黃 严嚴 华華 汇匯 娄婁 贤賢 莱萊 广廣 云雲 陈陳 吴吳 谢謝 赵趙 钧鈞 钟鍾 鐘鍾 镛鏞 顾顧 叶葉 孙孫 灿燦 锡錫 纶綸 龄齡 鸿鴻 丛叢 衮袞 长長 庆慶 杨楊 满滿 斋齋 号號 领領 统統 维維 泽澤 梦夢 绍紹 兰蘭 轩軒 陇隴 芦蘆 庵葊 征徵 国國 时時 园園 寿壽 鉴鑑 鑒鑑 峯峰 书書 锦錦 凤鳳 经經 谱譜 声聲 乡鄉 阶階 荣榮 诵誦 莊庄 献獻 驹駒 纫紉 举舉 达達 学學 俪儷 宝寶 隽雋 红紅 畴疇 莲蓮 荆荊 辽遼 乌烏 军軍 泾涇 辉輝 蓥鎣 梁樑 升陞'.split(' ');
const variants = new Map(pairs.map(([from,to])=>[from,to]));
const fold = s => Array.from(s.normalize('NFC'), c => variants.get(c) || c).join('').replace(/[〔〕]/g,'').toLowerCase();
export function registration(r,asPrinted=false) {
  const region=asPrinted && r.group_basis ? '' : r.sheng;
  return r.banner || [region,r.fu,r.zhou,r.xian,r.ji].join('');
}
export const district = r => r.xian || r.zhou || r.banner;
const romanized = {安徽:'anhui',江蘇:'jiangsu',浙江:'zhejiang',山東:'shandong',廣西:'guangxi',河南:'henan',江南:'jiangnan'};
export const region = r=>r.group_sheng || r.sheng || (r.banner && '旗籍');
const registrationKeys={民籍:'minji',軍籍:'junji',商籍:'shangji',旗籍:'qiji'};
export const registerType = r=>r.banner ? '旗籍' : r.ji || '未載';
function locations(r,scope) {
  const others=r.places||[];
  if (!scope) return [r,...others.filter(p=>!['先世','祖籍','原籍'].includes(p.role))];
  if (scope==='all') return [r,...others];
  if (scope==='祖籍') return others.filter(p=>['祖籍','原籍'].includes(p.role));
  return others.filter(p=>p.role===scope);
}
function placeKeys(p) {
  const area=region(p), local=p.district||district(p);
  return [p.place||registration(p),p.wording,p.role,p.ji,registrationKeys[p.ji],p.banner && '旗籍',local,
    romanized[p.sheng],romanized[area],area && [area,p.fu,p.zhou,p.xian||p.district,p.ji].join(''),
    area && local && area+local,p.sheng && local && p.sheng+local];
}
const keys = values=>fold(values.filter(Boolean).join('|'));
const cache=new WeakMap();
function rowKeys(row) {
  if (!cache.has(row)) {
    const common=keys([row.id,row.person_id,row.cbr_id,row.book,row.name,row.hala,row.hala && row.hala+row.name,row.hala && row.hala+'氏'+row.name,
      registerType(row),registrationKeys[registerType(row)],row.session,row.rank_text,row.birth_text,row.birth_year,
      ...row.names.flatMap(({kind,form})=>[kind+form,row.surname && row.surname+form])]);
    cache.set(row,{common,places:new Map(locations(row,'all').map(p=>[p,keys(placeKeys(p))]))});
  }
  return cache.get(row);
}
function matchPlaces(r,scope,terms) {
  const {common,places}=rowKeys(r);
  return locations(r,scope).filter(p=>terms.every(t=>common.includes(t)||places.get(p).includes(t)));
}
const termsFor=query=>fold(query.trim()).split(/\s+/u).filter(Boolean).map(t=>
  t[2]==='省' && Object.hasOwn(romanized,t.slice(0,2)) ? t.slice(0,2)+t.slice(3) : t);

const fields = {sheng:p=>region(p),fu:p=>p.fu,district:p=>p.district||district(p),
  surname:(_,r)=>r.surname||r.hala||'未詳',ji:(p,r)=>p.ji||registerType(r)};
const parents = {sheng:['surname','ji'],fu:['sheng','surname','ji'],district:['sheng','fu','surname','ji'],
  surname:['sheng','fu','district','ji'],ji:['sheng','fu','district','surname']};
export function filterRows(rows,state,query='') {
  const terms=termsFor(query);
  const matches=rows.map(r=>({r,places:matchPlaces(r,state.scope,terms)}));
  const agrees=(p,r,selected)=>selected.every(k=>!state[k] || fields[k](p,r)===state[k]);
  const options={};
  for (const [field,get] of Object.entries(fields)) {
    const counts=new Map();
    if(field==='ji') for (const key of [...Object.keys(registrationKeys),'未載']) counts.set(key,new Set());
    for (const {r,places} of matches) {
      const seen=new Set();
      for (const p of places) {
        const value=get(p,r);
        if (!value || seen.has(value) || !agrees(p,r,parents[field])) continue;
        seen.add(value);
        if (!counts.has(value)) counts.set(value,new Set());
        counts.get(value).add(r.person_id || r);
      }
    }
    if (state[field] && !counts.has(state[field])) counts.set(state[field],new Set());
    options[field]=[...counts].map(([name,people])=>[name,people.size]).sort((a,b)=>a[0].localeCompare(b[0],'zh-Hant'));
  }
  const selected=Object.keys(fields);
  const hits=matches.filter(({r,places})=>places.some(p=>agrees(p,r,selected))).map(({r})=>r);
  return {hits,options};
}

export function searchIndex(rows) {
  return (query,scope='')=>{
    const terms=termsFor(query);
    return rows.filter(r=>matchPlaces(r,scope,terms).length);
  };
}
let loaded;
export function loadLuli() {
  loaded ??= fetch(new URL('../data/qing-luli.json',import.meta.url)).then(async response=>{
    if (!response.ok) throw Error('Missing lüli index');
    const rows=await response.json();
    return {rows,find:searchIndex(rows)};
  }).catch(e=>{loaded=undefined; throw e;});
  return loaded;
}
export function citation(r) {
  return {book:r.book,volume:r.volume,first:r.printed_first,last:r.printed_last};
}
export function byPerson(rows) {
  const groups=new Map();
  for(const r of rows) {
    if(!groups.has(r.person_id)) groups.set(r.person_id,[]);
    groups.get(r.person_id).push(r);
  }
  return groups;
}
export function inSource(rows,book,volume) {
  return rows.filter(r=>(!book||r.book_id===book) && (!volume||r.volume===Number(volume)));
}
