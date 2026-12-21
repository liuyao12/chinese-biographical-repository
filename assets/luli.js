// Search keys are local to the witness. They never create global CBR aliases.
const pairs = '颉頡 缙縉 图圖 钰鈺 镕鎔 砺礪 韦韋 栋棟 讲講 朴樸 陆陸 韫韞 坚堅 实實 诚誠 銮鑾 抡掄 简簡 铜銅 诗詩 盘盤 铨銓 贵貴 听聽 伦倫 农農 畲畬 楼樓 栖棲 肃肅 蕲蘄 桥橋 绩績 灵靈 苍蒼 渊淵 临臨 会會 讷訥 补補 馀余 餘余 仑崙 烛燭 闫閻 谿溪 钱錢 标標 阎閻 扬揚 镳鑣 匮匱 来來 惇悙 仪儀 温溫 环環 厅廳 暗闇 训訓 伟偉 刘劉 宫宮 镇鎮 贻貽 应應 权權 陕陝 锺鍾 张張 礼禮 鹗鶚 纟糸 岩巖 禄祿 鹤鶴 维維 叙敘 浓濃 饶饒 荣榮 绣繡 绮綺 乡鄉 开開 卢盧 涛濤 静靜 皋臯 羡羨 门門 鸿鴻 辅輔 绍紹 诸諸 盐鹽 广廣 阳陽 丰豐 镜鏡 艺藝 号號 县縣 斋齋 风風 严嚴 宁寧 隶隸 顺順 镶鑲 庆慶 枫楓 监監 谦謙 寿壽 伫佇 亲親 气氣 晓曉 硃朱 编編 传傳 东東 苏蘇 历歷 济濟 龙龍 遊游 兴興 义義 蓝藍 黄黃 华華 汇匯 娄婁 贤賢 莱萊 云雲 陈陳 吴吳 谢謝 赵趙 钧鈞 钟鍾 鐘鍾 镛鏞 顾顧 叶葉 孙孫 灿燦 锡錫 纶綸 龄齡 丛叢 衮袞 长長 杨楊 满滿 领領 统統 泽澤 梦夢 兰蘭 轩軒 陇隴 芦蘆 庵葊 征徵 国國 时時 园園 鉴鑑 鑒鑑 峯峰 书書 锦錦 凤鳳 经經 谱譜 声聲 阶階 诵誦 莊庄 献獻 驹駒 纫紉 举舉 达達 学學 俪儷 宝寶 隽雋 红紅 畴疇 莲蓮 荆荊 辽遼 乌烏 军軍 泾涇 辉輝 蓥鎣 梁樑 升陞 斓斕 昻昂 检檢 邨村 萧蕭 树樹 蕴蘊 鸟鳥 玑璣 翘翹 瑶瑤 芸蕓 灯燈 识識 别別 濒瀕 绳繩'.split(' ');
const variants = new Map(pairs.map(([from,to])=>[from,to]));
const fold = s => Array.from(s.normalize('NFC'), c => variants.get(c) || c).join('').replace(/[〔〕]/g,'').toLowerCase();
export function registration(r,asPrinted=false) {
  const supplied=asPrinted ? r.supplied || (r.group_basis ? ['sheng'] : []) : [];
  return ['banner','sheng','fu','zhou','ting','xian','ji'].filter(k=>!supplied.includes(k)).map(k=>r[k]).join('');
}
export const district = r => r.xian || r.ting || r.zhou?.replace(/^直隸/,'') || r.banner;
const romanized = {湖北:'hubei',貴州:'guizhou',奉天:'fengtian',雲南:'yunnan',山西:'shanxi',陝西:'shaanxi',廣東:'guangdong',直隸:'zhili',江西:'jiangxi',湖南:'hunan',安徽:'anhui',江蘇:'jiangsu',浙江:'zhejiang',山東:'shandong',廣西:'guangxi',河南:'henan',江南:'jiangnan'};
export const region = r=>r.group_sheng || r.sheng || (r.banner && '旗籍');
const registrationKeys={民籍:'minji',軍籍:'junji',商籍:'shangji',旗籍:'qiji',鹽籍:'yanji'};
export const surnameKey=r=>r.surname||r.clan_forms?.[0]||r.hala||'未詳';
export function clanLookup(rows) {
  const aliases=new Map(), labels=new Map();
  for(const r of rows) {
    if(!r.clan_forms) continue;
    for(const form of r.clan_forms) aliases.set(form,surnameKey(r));
    labels.set(surnameKey(r),r.clan_forms.join('／'));
  }
  return {canonical:value=>aliases.get(value)||value,label:value=>labels.get(value)||value};
}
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
  return [p.place||registration(p),p.supplied&&registration(p,true),p.wording,p.role,p.ji||(!p.banner&&'未載'),registrationKeys[p.ji],p.banner && '旗籍',p.banner && 'qiji',local,
    romanized[p.sheng],romanized[area],area && [area,p.fu,p.zhou,p.ting,p.xian||p.district,p.ji].join(''),
    area && local && area+local,p.sheng && local && p.sheng+local,area && local && [area,p.fu,local,p.ji].join('')];
}
const keys = values=>fold(values.filter(Boolean).join('|'));
const cache=new WeakMap();
function rowKeys(row) {
  if (!cache.has(row)) {
    const common=keys([row.id,row.person_id,row.cbr_id,row.book,row.name,row.age_text,
      ...(row.clan_forms||[row.hala]).filter(Boolean).flatMap(form=>[form,form+row.name,form+'氏'+row.name]),
      row.session,row.rank_text,row.birth_text,row.birth_year,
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

const fields = {sheng:p=>region(p),fu:p=>p.fu||(p.xian&&p.zhou?.startsWith("直隸")?p.zhou:null),district:p=>p.district||district(p),
  surname:(_,r)=>surnameKey(r),ji:(p,r)=>p===r&&r.banner ? ['旗籍',r.ji].filter(Boolean) : [p.ji||'未載']};
const parents = {sheng:['surname','ji'],fu:['sheng','surname','ji'],district:['sheng','fu','surname','ji'],
  surname:['sheng','fu','district','ji'],ji:['sheng','fu','district','surname']};
export function filterRows(rows,state,query='') {
  const terms=termsFor(query);
  if(state.surname) state={...state,surname:clanLookup(rows).canonical(state.surname)};
  const matches=rows.map(r=>({r,places:matchPlaces(r,state.scope,terms)}));
  const agrees=(p,r,selected)=>selected.every(k=>!state[k] || (k==='ji'
    ? fields.ji(p,r).includes(state.ji) : fields[k](p,r)===state[k]));
  const options={};
  for (const [field,get] of Object.entries(fields)) {
    const counts=new Map();
    if(field==='ji') for (const key of [...Object.keys(registrationKeys),'未載']) counts.set(key,new Set());
    for (const {r,places} of matches) {
      const seen=new Set();
      for (const p of places) for (const value of [get(p,r)].flat()) {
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
