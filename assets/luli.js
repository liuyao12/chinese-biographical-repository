// Search keys are local to the witness. They never create global CBR aliases.
const pairs = '县縣 东東 苏蘇 阳陽 历歷 济濟 龙龍 遊游 兴興 义義 宁寧 丰豐 蓝藍 黄黃 严嚴 华華 汇匯 娄婁 贤賢 莱萊 广廣 云雲 陈陳 吴吳 谢謝 赵趙 钧鈞 钟鍾 鐘鍾 镛鏞 顾顧 叶葉 孙孫 灿燦 锡錫 纶綸 龄齡 鸿鴻 丛叢 衮袞 长長 庆慶 杨楊 满滿 斋齋 号號 领領 统統 维維 泽澤 梦夢 绍紹 兰蘭 轩軒 陇隴 芦蘆 庵葊 征徵 国國 时時 园園 寿壽 鉴鑑 鑒鑑 峯峰 书書 锦錦 凤鳳 经經 谱譜 声聲 乡鄉 阶階 荣榮 诵誦 莊庄 献獻 驹駒 纫紉 举舉 达達 学學 俪儷 宝寶 隽雋 红紅 畴疇 莲蓮 荆荊 泾涇 辉輝 蓥鎣 梁樑 升陞'.split(' ');
const variants = new Map(pairs.map(([from,to])=>[from,to]));
const fold = s => Array.from(s.normalize('NFC'), c => variants.get(c) || c).join('').replace(/[〔〕]/g,'').toLowerCase();
export function registration(r,asPrinted=false) {
  const region=asPrinted && r.group_basis ? '' : r.sheng;
  return r.banner || [region,r.fu,r.zhou,r.xian,r.ji].join('');
}
export const district = r => r.xian || r.zhou || r.banner;
export function searchIndex(rows) {
  const index = rows.map(r=>{
    const fields = [r.id, r.label, r.name, r.hala, r.hala && r.hala+'氏'+r.name,
      registration(r),r.banner && '旗籍',r.session,r.sheng,r.rank_text,r.birth_text,r.birth_year,
      r.sheng && r.sheng+district(r),
      ...r.names.flatMap(({kind,form})=>[kind+form, r.surname && r.surname+form])];
    return {row:r, key:fold(fields.filter(Boolean).join('|'))};
  });
  const regions=new Set(rows.map(r=>r.sheng && fold(r.sheng)).filter(Boolean));
  return query=>{
    const terms = fold(query.trim()).split(/\s+/u).filter(Boolean).map(term=>
      regions.has(term.slice(0,2)) && term[2]==='省' ? term.slice(0,2)+term.slice(3) : term);
    return index.filter(({key})=>terms.every(term=>key.includes(term))).map(({row})=>row);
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
  return {volume:r.volume,first:r.printed_first,last:r.printed_last};
}
