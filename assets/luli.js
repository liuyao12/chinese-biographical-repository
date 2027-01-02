import {foldVariants} from './search-variants.js';
// Search keys stay within the Lüli index. They never create global CBR aliases.
const pairs = '缦縵 壶壺 读讀 蒋蔣 痴癡 汤湯 复復 荪蓀 钵鉢 赞贊 芗薌 炜煒 鲍鮑 桢楨 发發 锋鋒 鸾鸞 赉賚 鲁魯 错錯 蔼藹 霭靄 霁霽 绶綬 质質 岚嵐 晋晉 闲閑 轶軼 铁鐵 觉覺 捡撿 真眞 韩韓 谷穀 骑騎 徳德 迁遷 鸣鳴 尧堯 铭銘 宪憲 邮郵 兖兗 诒詒 独獨 联聯 摄攝 滩灘 绘繪 荐薦 篱籬 祢禰 玺璽 硕碩 执執 岛島 绥綏 节節 胜勝 汉漢 职職 谊誼 卫衛 运運 储儲 选選 试試 贡貢 颉頡 缙縉 图圖 钰鈺 镕鎔 砺礪 韦韋 栋棟 讲講 朴樸 陆陸 韫韞 坚堅 实實 诚誠 銮鑾 抡掄 简簡 铜銅 诗詩 盘盤 铨銓 贵貴 听聽 伦倫 农農 畲畬 楼樓 栖棲 肃肅 蕲蘄 桥橋 绩績 灵靈 苍蒼 渊淵 临臨 会會 讷訥 补補 馀余 餘余 仑崙 烛燭 闫閻 谿溪 钱錢 标標 阎閻 阊閶 扬揚 镳鑣 匮匱 来來 惇悙 仪儀 温溫 环環 厅廳 暗闇 训訓 伟偉 刘劉 宫宮 镇鎮 贻貽 应應 权權 陕陝 锺鍾 张張 礼禮 鹗鶚 纟糸 岩巖 禄祿 鹤鶴 维維 叙敘 浓濃 饶饒 荣榮 绣繡 绮綺 乡鄉 开開 卢盧 涛濤 静靜 皋臯 羡羨 门門 鸿鴻 辅輔 绍紹 诸諸 盐鹽 广廣 阳陽 丰豐 镜鏡 艺藝 号號 县縣 斋齋 风風 严嚴 宁寧 隶隸 顺順 镶鑲 庆慶 枫楓 监監 谦謙 寿壽 伫佇 亲親 气氣 晓曉 硃朱 编編 传傳 东東 苏蘇 历歷 济濟 龙龍 遊游 兴興 义義 蓝藍 黄黃 华華 汇匯 娄婁 贤賢 莱萊 云雲 陈陳 吴吳 谢謝 赵趙 钧鈞 钟鍾 鐘鍾 镛鏞 顾顧 叶葉 孙孫 灿燦 锡錫 纶綸 龄齡 丛叢 衮袞 长長 杨楊 满滿 领領 统統 泽澤 梦夢 兰蘭 轩軒 陇隴 芦蘆 庵葊 征徵 国國 时時 园園 鉴鑑 鑒鑑 峯峰 书書 锦錦 凤鳳 经經 谱譜 声聲 阶階 诵誦 莊庄 献獻 驹駒 纫紉 举舉 达達 学學 俪儷 宝寶 隽雋 红紅 畴疇 莲蓮 荆荊 辽遼 乌烏 军軍 泾涇 辉輝 蓥鎣 梁樑 升陞 斓斕 昻昂 检檢 邨村 萧蕭 树樹 蕴蘊 鸟鳥 玑璣 翘翹 瑶瑤 芸蕓 灯燈 识識 别別 濒瀕 绳繩 齿齒 录錄 订訂 试試 凯凱 宾賓 恺愷 颐頤 冯馮 横橫 灶竈 赓賡 飏颺 协協 杰傑 嵘嶸 岘峴 岳嶽 郑鄭 远遠 谭譚 颛顓 忆憶 炜煒 启啟 啓啟 绎繹 诺諾 与與 赐賜 见見 驻駐 归歸 龚龔 闵閔 纳納 许許 闽閩 颍潁 潜潛 药藥 赣贛 滨濱 勋勳 抚撫 齐齊 骏駿 侠俠 缘緣 继繼 腾騰 烨燁 邹鄒 渔漁 际際 钦欽 聪聰 荫蔭 项項 缪繆 邓鄧 颂頌 邝鄺 观觀 阁閣 贞貞 纪紀 颜顏 岗崗 净淨 旧舊 洁潔 仓倉 润潤 馆館 颖穎 颢顥 晖暉 亘亙 枢樞 怀懷'.split(' ');
const variants = new Map(pairs.map(([from,to])=>[from,to]));
variants.set('罗','羅');
variants.set('尔','爾');
variants.set('诂','詁');
variants.set('𢋫','賡');
variants.set('飚','飈');
variants.set('庻','庶');
variants.set('榘','矩');
variants.set('衞','衛');
variants.set('贽','贄');
variants.set('边','邊');
variants.set('鹏','鵬');
export const schoolMatches=(name,query)=>fold(name).includes(fold(query.trim()));
const fold = s => Array.from(foldVariants(s.normalize('NFC')), c => variants.get(c) || c).join('').replace(/[〔〕]/g,'').toLowerCase();
export function registration(r,asPrinted=false) {
  if(!asPrinted && r.sheng==='直隸' && (r.fu==='順天府'||r.fu==='順天')) {
    return ['順天府',r.zhou,r.ting,r.xian,r.ji].join('');
  }
  if(asPrinted && r.xian_printed) r={...r,xian:r.xian_printed};
  const supplied=asPrinted ? r.supplied || (r.group_basis ? ['sheng'] : []) : [];
  return ['sheng','fu','zhou','ting','xian','ji'].filter(k=>!supplied.includes(k)).map(k=>r[k]).join('');
}
export const district = r => r.xian || r.ting || r.zhou?.replace(/^直隸/,'');
const romanized = {湖北:'hubei',貴州:'guizhou',奉天:'fengtian',雲南:'yunnan',山西:'shanxi',陝西:'shaanxi',廣東:'guangdong',直隸:'zhili',江西:'jiangxi',四川:'sichuan',福建:'fujian',甘肅:'gansu',吉林:'jilin',湖南:'hunan',安徽:'anhui',江蘇:'jiangsu',浙江:'zhejiang',山東:'shandong',廣西:'guangxi',河南:'henan',江南:'jiangnan'};
export const region = r=>r.group_sheng || r.sheng;
const registrationKeys={民籍:'minji',軍籍:'junji',商籍:'shangji',旗籍:'qiji',鹽籍:'yanji',竈籍:'zaoji',衛籍:'weiji',
  儒籍:'ruji',官籍:'guanji',衛官籍:'weiguanji',衛舍籍:'weisheji',衛民籍:'weiminji',屯籍:'tunji',客籍:'keji'};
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
export const registerType = r=>{
  if(r.banner) return '旗籍';
  if(r.ji) return r.ji;
  // A street address adds a search location without asserting a second registration.
  if(r.role==='住'||r.role==='世居'||r.role==='寓居') return '';
  return r.short_place||r.book_id==='jz'?'待錄':'未載';
};
function locations(r,scope) {
  const others=r.places||[];
  if (!scope) return [r,...others.filter(p=>!['先世','祖籍','原籍','寓居'].includes(p.role))];
  if (scope==='all') return [r,...others];
  if (scope==='祖籍') return others.filter(p=>['祖籍','原籍'].includes(p.role));
  return others.filter(p=>p.role===scope);
}
// Keep the printed prefecture on the witness. Only the filter shares a key.
const prefectureKey=name=>name==='真定府'||name==='眞定府'?'正定府':name;
function placeKeys(p) {
  const area=region(p), local=p.district||district(p);
  const alternate=prefectureKey(p.fu)==='正定府' && registration({...p,fu:p.fu==='正定府'?'真定府':'正定府'});
  return [p.banner,p.place||registration(p),alternate,registration(p,true),p.wording,p.role,registerType(p),registrationKeys[p.ji],p.banner && '旗籍',p.banner && 'qiji',local,
    romanized[p.sheng],romanized[area],area && [area,p.fu,p.zhou,p.ting,p.xian||p.district,p.ji].join(''),
    area && local && area+local,p.sheng && local && p.sheng+local,area && local && [area,p.fu==='順天'?'順天府':p.fu,local,p.ji].join('')];
}
const keys = values=>fold(values.filter(Boolean).join('|'));
const cache=new WeakMap();
function rowKeys(row) {
  if (!cache.has(row)) {
    const common=keys([row.id,row.person_id,row.cbr_id,row.book,row.name,row.age_text,
      /^〔(?:宗室|覺羅)〕/.test(row.label)&&row.label,
      ...(row.clan_forms||[row.hala]).filter(Boolean).flatMap(form=>[form,form+row.name,form+'氏'+row.name]),
      row.session,row.exam_type,row.session_year,row.session_label,row.short_place,
      ...(row.schools||[]).filter(s=>s.kind!=='兼考').flatMap(s=>[s.wording,...s.names]),
      row.kenian&&!row.session_year?'科份不詳':'',
      row.exam_district&&row.exam_district+row.exam_type,
      row.assignment?.wording,
      ...(row.degrees||[]).flatMap(d=>d.year?[d.year+d.degree,d.degree+d.year,d.palace]:[d.degree]),
      ...(row.exam_ranks||[]).flatMap(x=>[
        x.label,x.reading,x.stage+'第'+x.position+'名',x.stage+x.division+'第'+x.position+'名',
        x.district&&x.district+x.stage,x.year&&x.year+x.stage
      ]),
      row.session_label&&row.session_label+row.exam_type,
      row.session_label&&row.session+row.session_kind+row.exam_type,
      row.regnal_year&&row.session.slice(0,2)+row.regnal_year+'年'+row.session.slice(2)+row.session_kind,
      row.session_year&&row.session_year+row.exam_type,[row.session,row.exam_type].join(''),[row.exam_type,row.session].join(''),row.rank_text,row.rank_text?.replace(/^序(?=[一二三四五六七八九十百廿卅])/,'行'),row.birth_text,row.birth_year,
      ...row.names.flatMap(({kind,form})=>[kind+form,row.surname && row.surname+form])]);
    cache.set(row,{common,places:new Map(locations(row,'all').map(p=>[p,keys(placeKeys(p))]))});
  }
  return cache.get(row);
}
// A biography leads with the reviewed later name. Keep the register's
// wording on its source row, including any other changes of name.
function biographyNames(r) {
  const later=r.preferred_name;
  if(!later||later===r.name)return r.names;
  const names=r.names.filter(n=>!(['改名','更名'].includes(n.kind)&&
    (n.form===later||(r.surname||'')+n.form===later)));
  const attested=names.length!==r.names.length||r.external?.some(c=>c.later_name===later);
  if(!attested||names.some(n=>['原名','本名','榜名'].includes(n.kind)))return names;
  const form=r.surname&&r.name.startsWith(r.surname)?r.name.slice(r.surname.length):r.name;
  return [{kind:'原名',form},...names];
}
// Explicit name changes and headwords follow a reviewed person ID.
// Courtesy names, sobriquets and other readings stay with their witness.
function identityNames(r) {
  const out=[r.name,r.preferred_name];
  if(r.posthumous){
    out.push('諡'+r.posthumous,'謚'+r.posthumous,'谥'+r.posthumous,r.posthumous+'公');
    if(r.surname)out.push(r.surname+r.posthumous+'公');
  }
  const formsToIndex=[...r.names];
  if(r.preferred_name&&!r.external?.some(c=>c.later_name===r.preferred_name)){
    const original=biographyNames(r).find(n=>n.kind==='原名');
    if(original&&!r.names.includes(original))formsToIndex.push(original);
  }
  for(const {later_name} of r.external||[]) if(later_name) {
    const given=name=>r.surname&&name.startsWith(r.surname)?name.slice(r.surname.length):name;
    // Only a distinct original name makes the printed heading an intermediate name.
    const kind=r.names.some(n=>n.kind==='原名'&&n.form!==given(r.name)&&n.form!==r.name)?'更名':'原名';
    formsToIndex.push({kind,form:given(r.name)},{kind:'更名',form:given(later_name)});
  }
  for(const {kind,form} of formsToIndex) {
    if(!['原名','本名','改名','更名'].includes(kind)) continue;
    const forms=[form];
    if(r.surname) forms.push(r.surname+form);
    for(const name of forms) {
      out.push(name,kind+name);
      if(kind==='本名') out.push('原名'+name);
      if(kind==='改名'||kind==='更名') out.push((kind==='改名'?'更名':'改名')+name);
      for(const clan of r.clan_forms||[r.hala]) if(clan) out.push(clan+name,clan+'氏'+name);
    }
  }
  return out;
}
// The public export stores the owner's family once, on one of the witnesses.
// Index only the displayed personal names. A relative's place, degree and ID
// must never turn into the owner's own search keys or filter values.
const kinCache=new WeakMap();
function relativeKeys(k) {
  if(!kinCache.has(k))kinCache.set(k,keys([k.name,k.posthumous&&'諡'+k.posthumous]));
  return kinCache.get(k);
}
export function relativesFor(rows,query='') {
  const kin=rows.find(row=>row.relations?.length)?.relations||[];
  const terms=termsFor(query);
  if(!terms.length||!kin.length)return {kin,matched:0};
  const first=[],rest=[];
  for(const k of kin){
    const names=relativeKeys(k);
    (terms.some(t=>names.includes(t))?first:rest).push(k);
  }
  return {kin:first.concat(rest),matched:first.length};
}
const identityCache=new WeakMap();
function matchPlaces(r,scope,terms,people,includeKin=true) {
  // Restrict a role query to the corresponding assertion in this witness.
  // A migration heading such as 遷居始祖 must not match a bare 始祖.
  const roles=terms.filter(t=>t==='始祖'||t==='始遷祖');
  const founders=r.founders||[];
  if(roles.some(kind=>!founders.some(f=>f.kind===kind)))return [];
  const matchesFounder=(t,i)=>founders.some(f=>{
    if(t.startsWith('始祖')||t.startsWith('始遷祖'))return fold(f.kind+f.name).startsWith(t);
    if(roles.includes(terms[i-1])&&f.kind!==terms[i-1])return false;
    if(roles.length&&!roles.includes(f.kind))return false;
    return fold(f.heading+f.name).includes(t);
  });
  const {common,places}=rowKeys(r);
  const group=people.get(r.person_id)||[r];
  if(terms.length && !identityCache.has(group)){
    const evidence=group.find(s=>s.hanlin);
    const labels=group.flatMap(identityNames);
    if(evidence){
      const year=evidence.degrees.find(d=>d.degree==='進士').year;
      labels.push('翰林','Hanlin',evidence.hanlin.route,year+'翰林','翰林'+year);
    }
    const kin=group.find(row=>row.relations?.length)?.relations||[];
    identityCache.set(group,{owner:keys(labels),kin:kin.map(relativeKeys).join('|')});
  }
  const names=identityCache.get(group);
  // A stage on its own selects the source rubric. More specific terms can match earlier results.
  if(terms.length===1 && ['鄉試','會試'].includes(terms[0]) && r.exam_type!==terms[0])return [];
  return locations(r,scope).filter(p=>terms.every((t,i)=>
    /^(始祖|始遷祖)/u.test(t)?matchesFounder(t,i):
    common.includes(t)||names.owner.includes(t)||places.get(p).includes(t)||matchesFounder(t,i)||
    (includeKin&&!roles.length&&names.kin.includes(t))));
}
const termsFor=query=>fold(query.trim()).replace(/(始遷祖|始祖)[:：]\s*/gu,'$1').split(/\s+/u).filter(Boolean).map(t=>
  t[2]==='省' && Object.hasOwn(romanized,t.slice(0,2)) ? t.slice(0,2)+t.slice(3) : t);

const fields = {sheng:p=>region(p),fu:p=>p.fu==='順天'?'順天府':prefectureKey(p.fu)||(p.xian&&p.zhou?'直隸'+p.zhou.replace(/^直隸/,''):null),district:p=>p.district||district(p),
  surname:(_,r)=>surnameKey(r),ji:(p,r)=>p===r&&r.banner ? ['旗籍',r.ji].filter(Boolean) : [registerType(p)].filter(Boolean)};
const parents = {sheng:['surname','ji'],fu:['sheng','surname','ji'],district:['sheng','fu','surname','ji'],
  surname:['sheng','fu','district','ji'],ji:['sheng','fu','district','surname']};
// Keep the jurisdiction spelling of this witness and count registration types separately.
const address=p=>p.place||registration({...p,ji:null});
// 直隸太倉州 and 太倉直隸州 share a filter with 太倉州. The province
// 直隸, the printed spelling, and any intervening prefecture are retained.
function jurisdiction(name,i) {
  return i && name.endsWith('州') ? name.replace(/^直隸(?=.+州$)/u,'').replace(/直隸州$/u,'州') : prefectureKey(name);
}
export function canonicalGeoKey(key) {
  // Older bookmarks could end in the current officer's name or the
  // entire printed line. Keep the affiliation above that transient post.
  if(key.startsWith('旗籍/'))return key.replace(/\/[^/]*(?:佐領|管領).*$/u,'');
  return key.split('/').map(jurisdiction).join('/');
}
const colors=['鑲黃旗','正黃旗','正白旗','正紅旗','鑲白旗','鑲紅旗','正藍旗','鑲藍旗'];
const divisions=['八旗滿洲','八旗蒙古','八旗漢軍','內務府','王公府屬','宗室','未詳'];
const flagColor=s=>s.match(/[正鑲][黃白紅藍]旗/)?.[0];
const oldBannerKey=s=>[...new Set(['旗籍',flagColor(s),s].filter(Boolean))].join('/');
// Keep the command heading (e.g. 滿洲都統) distinct from a personal
// description at the end of the line. Never supply a person's ancestry.
function bannerPath(p) {
  const s=p.banner, flag=flagColor(s);
  const household=/內務府|內府/.test(s), princely=/王公府|王府|公府/.test(s);
  const bond=s.includes('包衣');
  const heading=s.match(/(滿洲|蒙古|漢軍)都統/)?.[1];
  const personal=s.replace(/(滿洲|蒙古|漢軍)都統/g,'').match(/滿洲|蒙古|漢軍/)?.[0];
  let division='未詳';
  if(household)division='內務府';
  else if(princely)division='王公府屬';
  else if(bond){
    // Upper three banner booi belonged to the household, the lower five
    // to princely households. A bare 包衣 does not identify either.
    if(flag)division=colors.indexOf(flag)<3?'內務府':'王公府屬';
  }else if(s.includes('宗室')||p.label?.startsWith('〔宗室〕'))division='宗室';
  else if(heading||personal)division='八旗'+(heading||personal);
  const path=['旗籍',division,flag||(s==='黃旗'?'黃旗（正鑲未詳）':'旗色未詳')];
  if(household||princely||bond)path.push(personal||(bond?'包衣':'類別未詳'));
  const regiment=s.match(/第[一二三四五六七八九十百廿卅〇零兩\d]+參領/)?.[0];
  if(regiment)path.push(regiment);
  return path;
}
// These are the station names attested in the banner field, including
// short forms like 杭州正藍旗蒙古. Do not borrow an adjacent county,
// an officer's location (在京), or an ancestral address.
const stationPrefix=/^(廣州|杭州|江寧|荊州|京口|成都|福州|青州|密雲|綏遠城|盛京|錦州|河南|四川|太原|西安)(?=[縣府]?駐防|係在京|內務府|[正鑲]|漢軍|滿洲|蒙古|滿營|$)/u;
export function garrison(p) {
  const s=p.banner;
  if(!s)return '';
  const trailing=s.match(/(?:佐領下|管領下|旗(?:滿洲|蒙古|漢軍)?)(滄州|盛京金州|京口|荊州|河南|廣州|西安)駐防$/u);
  if(trailing)return trailing[1];
  if(s.startsWith('廣東駐防'))return '廣東';
  const afterFlag=s.match(/旗(?:滿洲|蒙古|漢軍)?駐防(.+)$/u)?.[1]?.match(stationPrefix)?.[1];
  if(afterFlag)return afterFlag;
  const text=s.replace(/^.*下駐防|^駐防|^湖北(?=荊州府?駐防)|^陝西(?=西安府?[正鑲])/u,'')
    .replace(/^廣州府(?=漢軍|滿洲|蒙古|[正鑲])/u,'廣州')
    .replace(/^西安府(?=[正鑲])/u,'西安');
  return text.match(stationPrefix)?.[1]||(/旗(?:滿洲|蒙古|漢軍)?駐防$/u.test(s)?'駐地未詳':'');
}
// Region paths are built from each single attested place. An ancestor's
// province never supplies a missing component of the candidate's location.
export function geoPath(p) {
  if(p.banner) return bannerPath(p);
  const local=p.district||p.xian||p.ting;
  const fu=p.fu==='順天'?'順天府':p.fu;
  const levels=[p.group_sheng||p.sheng||'地域未詳',fu,p.zhou,local||(!fu&&!p.zhou&&p.place)];
  return [...new Set(levels.filter(Boolean).map(jurisdiction))];
}
// Separate only an actual administrative ending. 州 belongs to the name
// in 貴州 and in the abbreviated 蘇州 (蘇州府).
export function placeStem(text,key) {
  // 直隸 can precede the name or follow it before 州/廳. Provincial
  // names (直隸, 南直隸) have no such administrative ending.
  const direct=text.match(/^(?:直隸(.+)|(.+)直隸)[州廳]$/u);
  if(direct) return direct[1]||direct[2];
  const level=key.split('/').at(-1);
  if(!/.[府州縣县廳]$/u.test(text) || /^[貴贵]州$/u.test(text) ||
     (level.slice(0,-1)===text && /[府州縣县廳]$/u.test(level))) return text;
  return text.slice(0,-1);
}

// Relatives usually have only a short locality. Some witnesses supply the
// whole province and prefecture. Keep administrative endings outside the mark.
export function relativePlaceParts(text) {
  const parts=[];
  const province=text.slice(0,2);
  if(text.length>2&&Object.hasOwn(romanized,province)){
    parts.push({text:province,stem:province});
    text=text.slice(2);
  }
  for(const part of text.split(/(?<=府)(?=.)/u))parts.push({text:part,stem:placeStem(part,part)});
  return parts;
}

// Walk the existing geographic tree while preserving the visible spelling.
// A supplied middle level can be absent from the text but must remain in the key.
export function registrationParts(p,text,branches) {
  if(!text||p.banner) return [{text}];
  const path=geoPath(p), parts=[];
  const keyAt=i=>{
    const key=path.slice(0,i+1).join('/');
    return i===path.length-1 && branches?.has(key) ? directKey(key) : key;
  };
  let rest=text;
  for(const [i,level] of path.entries()) {
    const forms=[level];
    if(level==='正定府') forms.push('真定府','眞定府');
    if(i===0) {
      if(p.sheng) forms.push(p.sheng);
      if(p.role && level==='奉天') forms.push('盛京');
      if(p.role && ['江蘇','安徽'].includes(level)) forms.push('南直隸','江南');
      if(p.role && level==='江蘇' && rest.startsWith('蘇鎮江府')) forms.push('蘇');
    }
    if(i>0 && level.endsWith('州')) {
      const base=level.replace(/^直隸/,'').replace(/直隸州$/,'州');
      forms.push('直隸'+base,base.slice(0,-1)+'直隸州',base);
    }
    // A supplied prefecture must not consume the first two characters
    // of a printed county such as 嘉興縣.
    if(p.role && i>0 && /[府州縣廳]$/u.test(level) &&
       !path.slice(i+1).some(next=>rest.startsWith(next))) forms.push(level.slice(0,-1));
    if(p.role && path.join('/')==='江蘇/淮安府/山陽縣' && level==='山陽縣') forms.push('三陽縣');
    forms.sort((a,b)=>b.length-a.length);
    const label=forms.find(form=>form&&rest.startsWith(form));
    if(!label) continue;
    parts.push({text:label,key:keyAt(i)});
    rest=rest.slice(label.length);
    if(i===0 && p.role && rest.startsWith('省')) {
      parts.push({text:'省'});
      rest=rest.slice(1);
    }
  }
  if(!parts.length && p.role && text===p.place) return [{text,key:keyAt(path.length-1)}];
  if(rest) parts.push({text:rest});
  return parts;
}
// A genuine province or district can coexist with a separate military affiliation.
function pathsFor(p) {
  const paths=[geoPath(p)];
  if(p.banner && (p.sheng||p.fu||district(p))) paths.push(geoPath({...p,banner:null}));
  return paths;
}
const directName=name=>'（'+name+'）';
const directKey=key=>key+'/'+directName(key.split('/').at(-1));
const isZhou=key=>key.endsWith('州') && key.includes('/') && !key.startsWith('旗籍/');
// Learn the hierarchy before filtering so a surname, book or year with
// no county hits cannot silently change a direct selection into a parent.
export function zhouBranches(rows) {
  const branches=new Set();
  for(const r of rows) for(const p of locations(r,'all')) for(const path of pathsFor(p)) {
    if(path[0]==='旗籍') continue;
    for(let i=1;i<path.length-1;i++) {
      if(path[i].endsWith('州')) branches.add(path.slice(0,i+1).join('/'));
    }
  }
  return branches;
}
export function within(p,choices) {
  if(!choices?.length) return true;
  // Bookmarks made before the hierarchy used colour and the full inscription.
  if(p.banner){
    const old=oldBannerKey(p.banner);
    if(choices.some(k=>old===k||old.startsWith(k+'/')))return true;
  }
  return pathsFor(p).some(parts=>{
    const key=parts.join('/');
    return choices.some(path=>key===path||key.startsWith(path+'/')||
      (isZhou(key) && path===directKey(key)));
  });
}
export function selectPath(paths,key,on) {
  const other=paths.filter(v=>v!==key&&!v.startsWith(key+'/')&&!key.startsWith(v+'/'));
  return on?[...other,key]:other;
}
export function geographyTree(matches,selected,branches) {
  const root=new Map();
  function insert(path,id) {
    let level=root,key='',node;
    for(const name of path) {
      key=key?key+'/'+name:name;
      if(!level.has(name)) level.set(name,{name,key,ids:new Set(),children:new Map()});
      node=level.get(name);
      if(id) node.ids.add(id);
      level=node.children;
    }
    if(id && isZhou(key)) {
      (node.directIds??=new Set()).add(id);
    }
  }
  const legacy=selected.filter(k=>k.startsWith('旗籍/')&&!divisions.includes(k.split('/')[1]));
  for(const {place,id} of matches) {
    for(const path of pathsFor(place)) insert(path,id);
    if(legacy.length&&place.banner){
      const old=oldBannerKey(place.banner);
      for(const key of legacy)if(old===key||old.startsWith(key+'/'))insert(key.split('/'),id);
    }
  }
  for(const key of selected) insert(canonicalGeoKey(key).split('/'));
  function sorted(level,parent='') {
    const order=parent==='旗籍'?divisions:/^旗籍\/[^/]+$/.test(parent)?colors:[];
    const rank=name=>order.includes(name)?order.indexOf(name):order.length;
    return [...level.values()].sort((a,b)=>rank(a.name)-rank(b.name)||b.ids.size-a.ids.size||a.name.localeCompare(b.name,'zh-Hant'))
      .map(({name,key,ids,children,directIds})=>{
        let items=sorted(children,key);
        if(branches?.has(key) || (children.size && isZhou(key))) {
          const direct=directName(name);
          // A selected path can already have inserted an empty placeholder.
          items=items.filter(child=>child.name!==direct);
          items.unshift({name:direct,key:directKey(key),n:directIds?.size||0,children:[]});
        }
        return {name,key,n:ids.size,children:items};
      });
  }
  return sorted(root);
}
export function drawTree(container,nodes,selected,expanded) {
  const scroll=container.scrollTop, focus=document.activeElement?.dataset?.geo;
  function branch(items) {
    const ul=document.createElement('ul');
    for(const {key,name,n,children} of items) {
      const li=document.createElement('li'),row=document.createElement('div');
      const box=document.createElement('input'),count=document.createElement('small');
      box.type='checkbox';
      box.dataset.geo=key;
      box.setAttribute('aria-label',key.split('/').join(' '));
      box.checked=selected.includes(key);
      box.indeterminate=selected.some(v=>v.startsWith(key+'/'));
      const label=document.createElement(children.length?'button':'label');
      label.textContent=name;
      count.textContent=n;
      if(children.length) {
        label.type='button';
        // Most county and banner branches stay closed through many searches.
        let sub;
        function expand(value) {
          if(value&&!sub){
            sub=branch(children);
            li.append(sub);
          }
          if(sub)sub.hidden=!value;
          label.setAttribute('aria-expanded',String(value));
          if(value) expanded.add(key);
          else expanded.delete(key);
        }
        label.onclick=()=>expand(!expanded.has(key));
        row.append(box,label,count);
        li.append(row);
        expand(expanded.has(key));
      } else {
        label.prepend(box);
        row.append(label,count);
        li.append(row);
      }
      ul.append(li);
    }
    return ul;
  }
  container.replaceChildren(branch(nodes));
  if(focus) Array.from(container.querySelectorAll('input')).find(b=>b.dataset.geo===focus)?.focus({preventScroll:true});
  container.scrollTop=scroll;
}
export const examYear=r=>String(r.session_year||(r.kenian?'unspecified':r.book_id==='jz'?'pending':'unknown'));
export function yearCounts(rows) {
  const years=new Map(),reigns=new Map();
  function add(groups,key,id){
    if(!groups.has(key)) groups.set(key,new Set());
    groups.get(key).add(id);
  }
  for(const row of rows) {
    add(years,examYear(row),row.person_id);
    if(row.session) add(reigns,row.session.slice(0,2),row.person_id);
  }
  const counts=groups=>new Map(Array.from(groups,([key,ids])=>[key,ids.size]));
  return {years:counts(years),reigns:counts(reigns)};
}
export function yearPicker(target,rows,initial=[]) {
  const groups=new Map(),boxes=new Map();
  const sorted=[...rows].sort((a,b)=>(a.session_year||Infinity)-(b.session_year||Infinity));
  // A single year can include regular, special and deferred examinations.
  const labels=new Map();
  for(const r of sorted) {
    if(!r.session_year) continue;
    const first=labels.get(r.session_year);
    labels.set(r.session_year,first && first!==r.session_label
      ? r.session_label.split('年')[0]+'年'+r.session.slice(2) : r.session_label);
  }
  for(const row of sorted) {
    const key=examYear(row);
    if(boxes.has(key)) continue;
    const era=row.session?.slice(0,2);
    if(era && !groups.has(era)){
      const section=document.createElement('details'),heading=document.createElement('summary');
      heading.textContent=era;
      heading.append(document.createElement('small'));
      section.append(heading);
      groups.set(era,section);
      target.append(section);
    }
    const label=document.createElement('label'),box=document.createElement('input'),count=document.createElement('small');
    box.type='checkbox';
    box.name='year';
    box.value=key;
    box.checked=initial.includes(key);
    const title=row.session_label?labels.get(row.session_year)+' · '+key:key==='unspecified'?'科份不詳':key==='pending'?'科年待錄':'科年未載';
    if(box.checked){
      target.open=true;
      if(era) groups.get(era).open=true;
    }
    label.append(box,title,count);
    (groups.get(era)||target).append(label);
    boxes.set(key,{box,label,title,count});
  }
  return {
    selected:()=>Array.from(boxes,([key,{box}])=>box.checked?key:null).filter(Boolean),
    clear(){for(const {box} of boxes.values()) box.checked=false;},
    boxes,
    update({years:counts,reigns}){
      for(const [key,{box,label,count}] of boxes){
        count.textContent=counts.get(key)||0;
        label.hidden=!box.checked&&!counts.has(key);
      }
      for(const [era,section] of groups){
        section.querySelector('summary small').textContent=reigns.get(era)||0;
        section.hidden=!section.querySelector('label:not([hidden])');
      }
    }
  };
}
// Count distinct candidates, keeping each kind of evidence on its original witness.
function schoolFacet(choice,kind){
  const selected=new Set([choice].flat().filter(Boolean));
  const counts=new Map([...selected].map(name=>[name,new Set()]));
  const people=new Set();
  const entries=r=>(r.schools||[]).filter(s=>s.kind===kind);
  return {
    accepts:r=>!selected.size||entries(r).some(s=>s.names.some(name=>selected.has(name))),
    add(r){
      for(const s of entries(r))for(const name of s.names){
        if(!counts.has(name))counts.set(name,new Set());
        counts.get(name).add(r.person_id);
        people.add(r.person_id);
      }
    },
    options:()=>[...counts].map(([name,ids])=>[name,ids.size])
      .sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],'zh-Hant')),
    people
  };
}
export function filterRows(rows,state,query='',people=byPerson(rows)) {
  const terms=termsFor(query);
  if(state.geo?.length)state={...state,geo:state.geo.map(canonicalGeoKey)};
  if(state.fu)state={...state,fu:prefectureKey(state.fu)};
  if(state.surname) state={...state,surname:clanLookup(rows).canonical(state.surname)};
  const types=[state.ji].flat().filter(Boolean);
  const choices=[state.year].flat().filter(Boolean).map(String);
  if(state.bornFrom||state.bornTo) rows=rows.filter(r=>r.birth_year!=null &&
    (!state.bornFrom||r.birth_year>=Number(state.bornFrom)) && (!state.bornTo||r.birth_year<=Number(state.bornTo)));
  const selected=Object.keys(fields);
  const agrees=(p,r,selected)=>within(p,state.geo)&&selected.every(k=>k==='ji'
    ? !types.length || fields.ji(p,r).some(t=>types.includes(t)) : !state[k] || fields[k](p,r)===state[k]);
  const stations=new Set([state.garrison].flat().filter(Boolean));
  const stationCounts=new Map([...stations].map(name=>[name,new Set()]));
  const stationed=new Set();
  const study=schoolFacet(state.school,'肄業'),registrationSchool=schoolFacet(state.schoolRegister,'學籍');
  const candidates=[];
  for(const r of rows){
    let places=matchPlaces(r,state.scope,terms,people);
    if(state.place)places=places.filter(p=>address(p)===state.place);
    if(!places.length)continue;
    const station=garrison(r);
    const atStation=!stations.size||stations.has(station);
    const studies=study.accepts(r),registered=registrationSchool.accepts(r);
    const eligible=(station||r.schools?.length)&&(!choices.length||choices.includes(examYear(r)))&&
       places.some(p=>agrees(p,r,selected));
    if(eligible&&atStation&&r.schools){
      if(registered)study.add(r);
      if(studies)registrationSchool.add(r);
    }
    if(!studies||!registered)continue;
    if(station&&eligible){
      if(!stationCounts.has(station))stationCounts.set(station,new Set());
      stationCounts.get(station).add(r.person_id);
      stationed.add(r.person_id);
    }
    if(atStation)candidates.push({r,places});
  }
  const matches=choices.length?candidates.filter(({r})=>choices.includes(examYear(r))):candidates;
  const options={school:study.options(),schoolRegister:registrationSchool.options(),
    garrison:[...stationCounts].map(([name,ids])=>[name,ids.size])
    .sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],'zh-Hant'))};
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
    if (field!=='ji' && state[field] && !counts.has(state[field])) counts.set(state[field],new Set());
    options[field]=[...counts].map(([name,people])=>[name,people.size]).sort((a,b)=>a[0].localeCompare(b[0],'zh-Hant'));
  }
  const {years,reigns}=yearCounts(candidates.filter(({r,places})=>places.some(p=>agrees(p,r,selected))).map(({r})=>r));
  const hits=[], placesByName=new Map();
  for(const {r,places} of matches) {
    const matching=places.filter(p=>agrees(p,r,selected));
    if(!matching.length) continue;
    hits.push(r);
    for(const p of matching) {
      const name=address(p);
      if(!name) continue;
      if(!placesByName.has(name)) placesByName.set(name,{people:new Set(),categories:new Map()});
      const group=placesByName.get(name);
      group.people.add(r.person_id);
      for(const ji of fields.ji(p,r)){
        if(types.length&&!types.includes(ji)) continue;
        if(!group.categories.has(ji)) group.categories.set(ji,new Set());
        group.categories.get(ji).add(r.person_id);
      }
    }
  }
  const addresses=Array.from(placesByName,([name,g])=>({
    name,people:g.people.size,
    categories:Array.from(g.categories,([key,persons])=>[key,persons.size])
  })).sort((a,b)=>b.people-a.people || a.name.localeCompare(b.name,'zh-Hant'));
  const geoMatches=[];
  for(const {r,places} of matches) {
    if(state.surname&&surnameKey(r)!==state.surname) continue;
    for(const p of places) if(!types.length||fields.ji(p,r).some(t=>types.includes(t))) {
      geoMatches.push({place:p,id:r.person_id});
    }
  }
  return {hits,options,addresses,years,reigns,stationed:stationed.size,
    studied:study.people.size,registered:registrationSchool.people.size,
    tree:geographyTree(geoMatches,state.geo||[],state.zhouBranches)};
}

export function searchIndex(rows,{includeKin=true}={}) {
  const people=byPerson(rows);
  return (query,scope='')=>{
    const terms=termsFor(query);
    return rows.filter(r=>matchPlaces(r,scope,terms,people,includeKin).length);
  };
}

// A single timer covers the query and both year bounds. Some IMEs send a
// final input after compositionend, others only send compositionend.
export function bindSearchInputs(inputs,apply) {
  let timer,composing=false;
  function cancel(){
    clearTimeout(timer);
    timer=undefined;
  }
  function flush(){
    if(timer===undefined||composing)return;
    cancel();
    apply();
  }
  function schedule(event){
    cancel();
    if(!composing&&!event.isComposing)timer=setTimeout(flush,220);
  }
  for(const input of inputs){
    input.addEventListener('compositionstart',()=>{composing=true;cancel();});
    input.addEventListener('compositionend',event=>{composing=false;schedule(event);});
    input.addEventListener('input',schedule);
    input.addEventListener('keydown',event=>{
      // The multi-field form has no default submit button. Leave Enter to
      // the IME while it is accepting a candidate, including in Safari.
      if(event.key!=='Enter'||composing||event.isComposing||event.keyCode===229)return;
      event.preventDefault();
      input.form.requestSubmit();
    });
  }
  return {cancel,flush,get pending(){return composing||timer!==undefined;}};
}
let current, pending, previousText;
const listeners=new Set();
async function revalidate(retry=false) {
  const url=new URL('../data/qing-luli.json',import.meta.url);
  if(retry)url.searchParams.set('retry',Date.now());
  const response=await fetch(url,{cache:retry?'reload':'no-cache'});
  if (!response.ok) throw Error('Missing lüli index');
  const text=await response.text();
  if(text===previousText) return current;
  const rows=JSON.parse(text);
  if(!Array.isArray(rows)||!rows.length||rows.some(r=>!r?.person_id||!r.id||!r.book_id||!r.name||!Array.isArray(r.names)))
    throw Error('Invalid lüli index');
  const initial=!current;
  current={rows,find:searchIndex(rows)};
  previousText=text;
  if(!initial) for(const listener of listeners) listener(current);
  return current;
}
export function loadLuli(refresh=false) {
  if(current&&!refresh) return Promise.resolve(current);
  // Share one retry on first load, even if both readers start at once.
  // Background refresh failures leave the displayed index intact.
  pending ??= revalidate().catch(error=>{
    if(current)throw error;
    return revalidate(true);
  }).finally(()=>{pending=undefined;});
  return pending;
}
export function watchLuli(listener) {
  listeners.add(listener);
  if(listeners.size>1) return;
  function check() {
    if(current&&!document.hidden) loadLuli(true).catch(console.warn);
  }
  window.addEventListener('focus',check);
  document.addEventListener('visibilitychange',check);
  window.setInterval(check,60000);
}
export function citation(r) {
  if(r.volume==null)return {book:r.book};
  return {book:r.book,volume:r.volume,first:r.printed_first,last:r.printed_last};
}
const viewerBase="https://liuyao12.github.io/qing-luli/";
// Only add registers whose owner panels have been published on the facsimile site.
const unpaginatedRegisters=new Set('dg1835c xf1859c tz1865h tz1868h tz1871h gx1876h gx1877u gx1883h gx1886u gx1895h dg1835h dg1844h gx1889h gx1890h bq1881 gx1880n'.split(' '));
const proofArchive='https://raw.githubusercontent.com/liuyao12/qing-luli/register-proofs/';
const registerOpenings=new Set((
  'bg1850 cd1802 dc1844 dg1822 dg1822nlc dw1835 gd1849 gd1873 gd1894 gd1897 gd1898 gd1903 '+
  'gdw1861 gz1849 hjx1820 hxb1789 jn1783 jn1879 jn1885 jq1802 jq1816 jq1819 kx1682 mj1861 '+

  'sd1651 shx1651 sx1862 sx1875 tgjn xf1856 yn1889 yz1735'
).split(' '));
export function openingPage(r,small=false) {
  const key=/^([a-z][a-z0-9]*)-(\d{3})-(\d{3})(-\d+)?$/.exec(r.id);
  if(!key || key[1]!==r.book_id) return '';
  // The collections share a leaf across parts. Registers may have different
  // columns or facing pages for each part of a scan.
  const downloaded=unpaginatedRegisters.has(r.book_id);
  const register=downloaded||registerOpenings.has(r.book_id);
  if(!register&&r.book_id!=='jc'&&r.book_id!=='jz')return '';
  const leaf=key.slice(1,4).join('/');
  return (downloaded?proofArchive:viewerBase)+(register?'owner/'+leaf+(key[4]||''):leaf)+(small?'-s':'')+'.webp';
}
export function viewerURL(r) {
  const url=new URL(viewerBase);
  url.searchParams.set('id',r.id);
  return url.href;
}
export function citeBiography(r,ui) {
  if(r.locator_kind==='scan' && r.volume==null)return '';
  const info=citation(r);
  if(r.locator_kind!=='scan') {
    if(r.supplement_pages?.length) info.last=[info.last,...r.supplement_pages].join('、');
    return ui('Vol. {volume}, pp. {first}–{last}',info);
  }
  if(r.scan_part) {
    if(r.scan_part==='column')return ui('Vol. {volume}, image {first}, entry {n} from right',
      {...info,n:r.scan_column??Number(r.id.split('-')[3]||1)});
    if(/^(upper|lower)-(upper|lower)$/.test(r.scan_part)) {
      const [start,end]=r.scan_part.split('-').map(p=>ui(p==='upper'?'Upper half':'Lower half'));
      return ui('Vol. {volume}, image {first}',info)+' '+start+'–'+info.last+' '+end;
    }
    const label=({right:'Right page',left:'Left page',upper:'Upper half',lower:'Lower half',full:''})[r.scan_part];
    if(label!==undefined) {
      const span=[info.first===info.last?info.first:info.first+'–'+info.last,...(r.supplement_pages||[])].join('、');
      return ui('Vol. {volume}, image {first}',{...info,first:span})+(label?' · '+ui(label):'');
    }
  }
  return info.first===info.last ? ui('Vol. {volume}, image {first} (left)',info)
    : ui('Vol. {volume}, images {first} (left)–{last} (right)',info);
}
// A blank is not a competing reading. Use only an attested address, never
// a synthetic combination of fragments from unrelated jurisdictions.
export function comparePerson(rows,location) {
  const first=rows[0];
  const same=f=>rows.every(r=>f(r)===f(first));
  const values=f=>[...new Set(rows.map(f).filter(Boolean))];
  const ranks=values(r=>r.rank_text),ages=values(r=>r.age_text),types=values(r=>r.ji);
  const nameLists=rows.map(biographyNames);
  const allNames=nameLists.flat();
  const common=allNames.filter((n,i)=>allNames.findIndex(m=>m.kind===n.kind&&m.form===n.form)===i &&
    nameLists.every(names=>!names.some(m=>m.kind===n.kind)||names.some(m=>m.kind===n.kind&&m.form===n.form)));
  const sameName=same(r=>r.name), sameLabel=same(r=>r.label);
  const address=r=>location({...r,ji:null});
  const places=rows.filter(r=>address(r)).map(row=>({row,path:geoPath(row)}));
  const best=places.reduce((a,b)=>a.path.length>=b.path.length?a:b,places[0]);
  const place=places.every(({path})=>path.every((part,i)=>best.path[i]===part))&&same(r=>r.banner);
  const ji=place&&types.length<=1;
  const placeRow=place&&best?best.row:first;
  const sharedTitle=sameLabel||(sameName&&place&&best&&!first.banner&&
    rows.every(r=>r.label===placeRow.label||!address(r)||geoPath(r).length<best.path.length));
  const birthday=r=>(r.birth_text||'').replace('年','').replace(/生$/u,'');
  const hour=r=>birthday(r).match(/.時$/u)?.[0]||'';
  const date=r=>birthday(r).replace(/.時$/u,'');
  const dob=rows.reduce((a,b)=>birthday(a).length>=birthday(b).length?a:b);
  const day=values(r=>r.birth_year).length<=1&&values(r=>r.birth_basis).length<=1&&
    rows.every(r=>!date(r)||date(r)===date(dob)||(/^[^月日]+年$/u.test(r.birth_text)&&date(dob).startsWith(date(r))));
  const time=day&&values(hour).length<=1;
  const preferred=first.preferred_name&&same(r=>r.preferred_name)?first.preferred_name:'';
  const prefix=preferred&&same(r=>r.label?.match(/^〔[^〕]+〕/u)?.[0])?
    first.label?.match(/^〔[^〕]+〕/u)?.[0]||'':'';
  const info={
    title:preferred?prefix+preferred:sharedTitle?placeRow.label:sameName?first.name:values(r=>r.name).join('／'),
    examName:preferred&&sameName&&preferred!==first.name?first.name:'',
    names:common,
    place:place?address(placeRow)+(ji&&types[0]||''):'',
    rank:ranks.length===1?ranks[0]:'',
    year:day?values(r=>r.birth_year)[0]??null:null,basis:day?values(r=>r.birth_basis)[0]:null,
    birth:time?dob.birth_text:day?dob.birth_text?.replace(/.時生?$/u,''):'',
    age:ages.length===1?ages[0]:''
  };
  const variants=new Map(rows.map((r,i)=>[r.id,{
    title:sharedTitle?'':r.label,
    names:nameLists[i].filter(n=>!common.some(m=>m.kind===n.kind&&m.form===n.form)),
    place:place?(ji?'':r.ji||''):address(r)+(r.ji||''),
    rank:ranks.length<=1?'':r.rank_text,
    year:day?null:r.birth_year,basis:day?null:r.birth_basis,
    birth:time?'':day?hour(r):r.birth_text,
    age:ages.length<=1?'':r.age_text
  }]));
  const compatible=sharedTitle&&ji&&time&&ranks.length<=1&&ages.length<=1&&
    [...variants.values()].every(v=>!v.names.length);
  return {info,variants,placeRow,compatible};
}
export function volumeCoverage(rows) {
  const books=new Map();
  for(const r of rows) {
    if(!books.has(r.book_id)) books.set(r.book_id,{title:r.book,total:r.book_volumes,volumes:new Map()});
    const {volumes}=books.get(r.book_id);
    if(!volumes.has(r.volume)) volumes.set(r.volume,{number:r.volume,reviewed:true,people:new Set()});
    const v=volumes.get(r.volume);
    v.reviewed &&= r.volume_reviewed===true;
    v.people.add(r.person_id);
  }
  return [...books].map(([id,{title,total,volumes}])=>{
    const list=[...volumes.values()].sort((a,b)=>a.number-b.number);
    if(list.length===1&&list[0].number==null)
      return {id,title,total,reviewed:[],selected:[],people:list[0].people.size,titleOnly:true,complete:false};
    const reviewed=list.filter(v=>v.reviewed),selected=list.filter(v=>!v.reviewed);
    const people=new Set(reviewed.flatMap(v=>[...v.people])).size;
    const complete=reviewed.length===total && !selected.length &&
      reviewed.every((v,i)=>v.number===i+1);
    return {id,title,total,reviewed,selected,people,complete};
  });
}
export function volumeRanges(volumes) {
  const groups=[];
  for(const {number} of volumes) {
    const prior=groups.at(-1);
    if(prior && number===prior[1]+1) prior[1]=number;
    else groups.push([number,number]);
  }
  return groups.map(([a,b])=>a===b?String(a):a+'–'+b);
}

// First calendar year of each reign, checked against the register dates.
const reigns=[
  ['順治',1644],['康熙',1662],['雍正',1723],['乾隆',1736],['嘉慶',1796],
  ['道光',1821],['咸豐',1851],['同治',1862],['光緒',1875],['宣統',1909]
];
export function reignBands(first,last) {
  return reigns.map(([name,origin],i)=>({
    name,origin,start:Math.max(first,origin),end:Math.min(last,(reigns[i+1]?.[1]??1912)-1)
  })).filter(b=>b.start<=b.end);
}

// Match the people using the active facets, then show all of their witnesses.
export function degreeGroups(hits,people,active,query='') {
  const groups=byPerson(hits);
  if(active)for(const id of groups.keys())groups.set(id,people.get(id));
  const terms=termsFor(query);
  if(!terms.length)return [...groups];
  // Present the named subject before biographies that mention them, keeping
  // the catalogue order within each set and keeping namesakes separate.
  const direct=[],other=[];
  for(const group of groups){
    const rows=people.get(group[0]);
    const owner=identityCache.get(rows)?.owner??keys(rows.flatMap(identityNames));
    const named=terms.some(t=>owner.includes(t));
    (named?direct:other).push(group);
  }
  return direct.concat(other);
}

const stages={舉人:'鄉試',進士:'會試',拔貢:'拔貢',優貢:'優貢',副貢:'鄉試',武舉人:'武鄉試',武進士:'武會試'};
// The catalogue and UI are released separately. Older snapshots used a
// provisional category solely for the 1861 Mingjing tongpu.
function qualification(row,d) {
  return row.book_id==='mj1861'&&d.degree==='拔優待分'
    ?{degree:'拔貢',year:d.year,basis:'辛酉《明經通譜》暫依全書列拔貢。'}:d;
}
// Index provisional passes without writing them into the documented degrees.
// A confirmed absence is session-specific, even if another year has a pass.
function pendingMetropolitan(rows) {
  const verified=rows.some(r=>r.degrees?.some(d=>d.degree==='進士'));
  const absent=new Set(rows.filter(r=>r.palace_absence).map(r=>r.session_year));
  return rows.filter(r=>r.book_id&&r.exam_type==='會試'&&r.session_year&&
    (r.palace_absence||(!verified&&!absent.has(r.session_year)&&!r.same_as)));
}
export function degreeCalendar(rows) {
  const calendar=new Map();
  for(const r of rows)if(r.session_year&&r.session_label)
    calendar.set(r.exam_type+r.session_year,r.session_label);
  return calendar;
}

function cohortLabel(year,stage,calendar) {
  const printed=calendar.get(stage+year);
  if(printed)return printed;
  const [era,start]=reigns.findLast(([,origin])=>origin<=year);
  const n=year-start+1,digits='〇一二三四五六七八九';
  const number=n===1?'元':(n>=20?digits[Math.floor(n/10)]:'')+(n>=10?'十':'')+(n%10?digits[n%10]:'');
  const cycle='甲乙丙丁戊己庚辛壬癸'[(year-4)%10]+'子丑寅卯辰巳午未申酉戌亥'[(year-4)%12];
  return era+number+'年'+cycle+'科';
}

// The session of a metropolitan paper may precede the person's palace exam.
// Do not promote an undated pass, a supplementary list or a native place.
export function examDate(label,year) {
  if(!year)return label;
  const ad='('+year+')';
  return label.includes('年')?label.replace('年','年'+ad):label+ad;
}

export function degreeTimeline(rows,calendar=degreeCalendar(rows)) {
  const events=new Map(),ranks=rows.flatMap(r=>r.exam_ranks||[]);
  const unique=list=>[...new Set(list.filter(Boolean))];
  const order=['歲貢','恩貢','拔貢','優貢','會試','進士','舉人','副貢','武進士','武舉人'];
  for(const row of rows)for(const raw of row.degrees||[]){
    const d=qualification(row,raw);
    const key=d.degree+d.year;
    if(!events.has(key))events.set(key,{degree:d.degree,year:d.year,sources:[]});
    events.get(key).sources.push({row,d});
  }
  for(const row of pendingMetropolitan(rows)){
    const year=row.session_year,degree=row.palace_absence?'未殿試':'進士',key=degree+year;
    if(!events.has(key))events.set(key,{degree,year,sources:[]});
    events.get(key).sources.push({row,d:{provisional:!row.palace_absence,
      basis:row.palace_absence||row.book+' · '+(row.session_label||year)+'會試，暫列進士，殿試結果待核。'}});
  }
  // The register can give an appointment without a verified Jinshi year.
  const assignments=rows.filter(r=>r.assignment);
  const palaceEvents=[...events.values()].filter(e=>e.degree==='進士');
  for(const row of assignments){
    const event=palaceEvents.find(e=>e.year===row.session_year)||
      (palaceEvents.length===1?palaceEvents[0]:events.get('會試'+row.session_year));
    if(event)(event.assignments??=[]).push(row);
    else events.set(row.id,{degree:'會試',year:row.session_year,sources:[],assignments:[row]});
  }
  for(const [key,event] of events)if(!event.year&&event.sources.length){
    const dated=[...events.values()].filter(e=>e.year&&e.degree===event.degree);
    if(dated.length===1){dated[0].sources.push(...event.sources);events.delete(key);}
  }
  return [...events.values()].sort((a,b)=>(a.year||Infinity)-(b.year||Infinity)||order.indexOf(a.degree)-order.indexOf(b.degree))
    .map(({degree,year,sources,assignments=[]})=>{
      const stage=degree==='未殿試'?'會試':stages[degree]||degree,label=year?cohortLabel(year,stage,calendar):'科年未詳';
      const title=examDate(label,year);
      const provincial=ranks.filter(x=>x.stage==='鄉試'&&x.year===year&&x.division==='正榜');
      const districts=unique([...provincial.map(x=>x.district),
        ...sources.map(({row:r})=>r.exam_type==='鄉試'&&r.session_year===year?r.exam_district:null)]);
      const area=districts.length===1?districts[0]:'';
      const exam=degree==='舉人'?(year?area+'鄉試舉人':'舉人'):
        degree==='未殿試'?'會試（當科未殿試）':sources.some(s=>s.d.provisional)?'進士（殿試待核）':degree;
      let rank='',more=[];
      if(degree==='進士'||degree==='會試'||degree==='武進士'){
        const palace=unique([...ranks.filter(x=>x.stage==='殿試'&&x.year===year).map(x=>x.label),
          ...sources.map(({d})=>d.palace)]);
        rank=palace.join('／');
        const rankAt=stage=>unique(ranks.filter(x=>x.stage===stage&&
          (stage==='會試'?x.year&&x.year<=year:!x.year||x.year===year))
          .map(x=>(x.year&&x.year!==year?x.year+'年':'')+x.label));
        more=[...rankAt('會試'),...palace,...rankAt('朝考')];
      }else if(degree==='舉人'){
        if(provincial.some(x=>x.position===1))rank='第一名（解元）';
        more=unique(provincial.filter(x=>x.position!==1).map(x=>x.label));
      }else if(degree==='副貢'||degree==='武舉人'){
        more=unique(ranks.filter(x=>x.stage===stage&&x.year===year&&
          x.division===(degree==='副貢'?'副榜':'正榜')).map(x=>x.label));
      }
      return {degree,year,title,exam,rank,more,sources,assignments};
    });
}

// Match people via the active source and facets, then consult all their witnesses.
// A metropolitan session alone never supplies a palace degree date.
export function degreeHistogram(hits,people=byPerson(hits)) {
  const years=new Map(), totals={'進士':0,'翰林':0,'未殿試':0,'舉人':0,'拔貢':0,'優貢':0,'副貢':0,'歲貢':0,'恩貢':0,'武進士':0,'武舉人':0};
  const undated=new Map();
  const others=new Set();
  let dated=0;
  for(const id of new Set(hits.map(r=>r.person_id))) {
    const degrees=new Map(),known=new Set(),supplementary=new Set();
    const witnesses=people.get(id)||[];
    for(const r of witnesses) for(const d of r.degrees||[]) {
      const {year,degree}=qualification(r,d);
      if(degree==='翰林'||!Object.hasOwn(totals,degree))continue;
      if(year===null){known.add(degree);continue;}
      if(!Number.isInteger(year))continue;
      // A candidate may appear on more than one 副榜 before passing.
      if(degree==='副貢'){supplementary.add(year);continue;}
      if(!degrees.has(degree)) degrees.set(degree,year);
      else if(degrees.get(degree)!==year) degrees.set(degree,null);
    }
    // Hanlin belongs to the verified Jinshi cohort, even after an external posting.
    if(degrees.get('進士')&&witnesses.some(r=>r.hanlin))degrees.set('翰林',degrees.get('進士'));
    let included=false;
    const counted=new Set();
    const pending=pendingMetropolitan(witnesses).map(r=>[r.palace_absence?'未殿試':'進士',r.session_year]);
    for(const [degree,year] of [...degrees,...Array.from(supplementary,y=>['副貢',y]),...pending]) {
      if(!year)continue;
      if(!years.has(year))years.set(year,Object.fromEntries(Object.keys(totals).map(k=>[k,new Set()])));
      years.get(year)[degree].add(id);
      if(!counted.has(degree))totals[degree]++;
      counted.add(degree);
      included=true;
    }
    for(const degree of known){
      if(counted.has(degree))continue;
      if(!undated.has(degree))undated.set(degree,new Set());
      undated.get(degree).add(id);
      totals[degree]++;
    }
    if(included)dated++;
    else if(!known.size)others.add(id);
  }
  return {years:new Map([...years].sort(([a],[b])=>a-b)),totals,dated,others,undated};
}

// 貢生 is a union for filtering and plotting. Never add a sixth qualification
// to a person's timeline. One person occupies at most one segment per year.
export const gongshengKinds=['拔貢','優貢','副貢','歲貢','恩貢'];
export function gongshengStack(group,selected=gongshengKinds) {
  const seen=new Set(),segments=[];
  for(const kind of gongshengKinds){
    if(!selected.includes(kind))continue;
    const start=seen.size;
    for(const id of group[kind])seen.add(id);
    if(seen.size>start)segments.push({kind,count:seen.size-start});
  }
  return {total:seen.size,segments};
}

// A person qualifies when any selected degree was attained in the selected
// year. One person may have several degrees and several source entries.
export function degreePeople({years,totals,others,undated},year,kinds) {
  // A register date does not establish a degree year for an undated person.
  const people=new Set(!year&&kinds.includes('其他')?others:[]);
  const selected=kinds.length?kinds.filter(k=>k!=='其他').flatMap(k=>k==='貢生'?gongshengKinds:k):Object.keys(totals);
  if(!selected.length)return people;
  if(!year)for(const kind of selected)for(const id of undated?.get(kind)||[])people.add(id);
  for(const [date,group] of years){
    if(year&&year!==date)continue;
    for(const kind of selected)for(const id of group[kind])people.add(id);
  }
  return people;
}

export function byPerson(rows) {
  const groups=new Map();
  for(const r of rows) {
    if(!groups.has(r.person_id)) groups.set(r.person_id,[]);
    groups.get(r.person_id).push(r);
  }
  return groups;
}

// Use only the direct, same-person links checked by the exporter.
function originalRecord(r,ids) {
  const target=ids.get(r.same_as);
  return target&&target.person_id===r.person_id&&!target.same_as?target:r;
}

// Resolve before filtering so even two reprints without their original in
// the results represent one biography. Rebuild when the catalogue refreshes.
export function biographyCounter(rows) {
  const ids=new Map(rows.map(r=>[r.id,r]));
  return (hits=rows)=>{
    const originals=new Set();
    for(const r of hits) originals.add(originalRecord(r,ids).id);
    return originals.size;
  };
}

// Resolve against all sources for the person, even when only a reprint
// matched a book, volume or text filter. Never infer a match from a name.
export function groupReprints(rows,visible=rows) {
  const ids=new Map(rows.map(r=>[r.id,r]));
  const hits=new Set(visible.map(r=>r.id));
  const groups=new Map();
  for(const r of rows){
    const first=originalRecord(r,ids);
    if(!groups.has(first.id))groups.set(first.id,[first]);
    if(first!==r)groups.get(first.id).push(r);
  }
  return Array.from(groups.values(),sources=>{
    const first=sources[0];
    const row={...first,sources,matched:sources.some(s=>hits.has(s.id))};
    if(sources.length>1){
      const degrees=new Map();
      for(const s of sources)for(const d of s.degrees||[]){
        const key=d.degree+'-'+d.year;
        if(!degrees.has(key))degrees.set(key,d);
      }
      row.degrees=[...degrees.values()];
    }
    return row;
  });
}

// An officer's name is not a numbered unit ID. Group only the exact
// affiliation as recorded, retaining each person's separate witnesses.
export function bannerMembers(rows,query='') {
  const groups=new Map();
  const matches=searchIndex(rows.filter(r=>{
    const c=r.command;
    return c?.banner_name && c.office && c.officer && r.banner?.includes(c.banner_name)
      && r.banner.includes(c.officer+c.office+'下');
  }),{includeKin:false})(query);
  for(const row of matches) {
    if(!groups.has(row.banner)) groups.set(row.banner,[]);
    groups.get(row.banner).push(row);
  }
  const order='正黃旗 鑲黃旗 正白旗 鑲白旗 正紅旗 鑲紅旗 正藍旗 鑲藍旗'.split(' ');
  const rank=group=>order.indexOf(group[0].command.banner_name);
  return {
    count:byPerson(matches).size,
    groups:[...groups.values()].sort((a,b)=>rank(a)-rank(b))
      .map(group=>({banner:group[0].banner,command:group[0].command,people:byPerson(group)}))
  };
}
export function bannerURL(command,view=command.has_comparison?'units':'members') {
  return '?'+new URLSearchParams({officer:[command.banner_name,command.office,command.officer].join(' '),
    view})+'#banners';
}
const registerGroup=r=>r.locator_kind!=='scan'?'':(r.book_id==='bq1881'||r.book.includes('同官'))?'tongguan':r.exam_type==='會試'?'huishi':r.exam_type==='鄉試'?'xiangshi':'other';
// A register's heading describes the cohort. Some people in the 1802
// re-edition have individual sessions in 1799 or 1801.
function registerYear(r) {
  if(r.locator_kind!=='scan'||r.book.includes('同官'))return;
  if(r.book_id==='bq1881')return 1881; // 光緒辛巳正月開雕
  if(r.book_id==='yz1735')return 1734;
  return ['cd1802','jq1802'].includes(r.book_id)?1802:r.session_year;
}
export function bookLabel(r) {
  // 江南江寧同官錄 I, images 2 and 7. 曾國藩 and 李元華 overlap in
  // 同治六年七月至七年七月 (江蘇省通志稿·職官志 21). No exam year.
  const date=r.book_id==='bq1881'?'1881（序）':r.book_id==='yz1735'?'1734–1735':r.book_id==='tgjn'?'1867–1868（據任職推定）':registerYear(r);
  return (date?date+' ':'')+'《'+r.book+'》'+(r.book_id==='dg1835h'?'（哈佛大學藏本）':'');
}
export function sourceGroups(rows) {
  const groups=new Map(['','huishi','xiangshi','other','tongguan'].map(id=>[id,{id,books:[],people:new Set()}]));
  const books=new Map();
  for(const r of rows) {
    const group=groups.get(registerGroup(r));
    group.people.add(r.person_id);
    if(!books.has(r.book_id)){
      const book={id:r.book_id,title:r.book,label:bookLabel(r),year:registerYear(r)};
      books.set(r.book_id,book);
      group.books.push(book);
    }
  }
  for(const group of groups.values())if(group.id)group.books.sort((a,b)=>a.year-b.year);
  return [...groups.values()].filter(g=>g.books.length);
}
export function inSource(rows,book,volume) {
  return rows.filter(r=>(!book||r.book_id===book||registerGroup(r)===book) && (!volume||r.volume===Number(volume)));
}
