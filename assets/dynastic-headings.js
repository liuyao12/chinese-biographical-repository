// Editorial display boundaries for the chapter directory. These do not assert
// identities. Each row applies only within the named history and volume.
// Spaces divide names in a run. Parentheses enclose unmarked printed matter.
const joined = {
  史記: {
    7:'項羽',9:'呂(后)',31:'(吳)太伯',32:'(齊)太公',33:'(魯)周公',34:'(燕)召公',
    35:'管 蔡',37:'(衛)康叔',38:'(宋)微子',41:'(越王)勾踐',46:'田敬仲完',47:'孔子',48:'陳涉',
    53:'蕭(相國)',54:'曹(相國)',56:'陳(丞相)',57:'(絳侯)周勃',
    61:'伯夷',62:'管 晏',63:'老子 韓非',64:'司馬穰苴',65:'孫子 吳起',66:'伍子胥',67:'仲尼(弟子)',
    68:'商君',69:'蘇秦',70:'張儀',71:'樗里子 甘茂',72:'穰侯',73:'白起 王翦',74:'孟子 荀卿',
    75:'孟嘗君',76:'平原君 虞卿',78:'春申君',79:'范睢 蔡澤',80:'樂毅',81:'廉頗 藺相如',
    82:'田單',83:'魯仲連 鄒陽',84:'屈原 賈生',85:'呂不韋',87:'李斯',88:'蒙恬',
    89:'張耳 陳餘',90:'魏豹 彭越',91:'黥布',92:'淮陰侯',93:'韓信 盧綰',94:'田儋',
    95:'樊 酈 滕 灌',96:'張(丞相)',97:'酈生 陸賈',98:'傅 靳 蒯成',99:'劉敬 叔孫通',
    100:'季布 欒布',101:'袁盎 鼂錯',102:'張釋之 馮唐',103:'萬石 張叔',104:'田叔',
    105:'扁鵲 倉公',106:'(吳王)濞',107:'魏其 武安',108:'韓長孺',109:'李(將軍)',
    111:'衛(將軍驃騎)',112:'平津侯 主父',117:'司馬相如',120:'汲 鄭',130:'太史公(自序)'
  },
  漢書: {
    31:'陳勝 項籍',32:'張耳 陳餘',33:'魏豹 田儋 (韓王)信',34:'韓 彭 英 盧 吳',
    37:'季布 欒布 田叔',39:'蕭何 曹參',40:'張 陳 王 周',41:'樊 酈 滕 灌 傅 靳 周',
    42:'張 周 趙 任 申屠',43:'酈 陸 朱 劉 叔孫',45:'蒯 伍 江 息夫',46:'萬石 衞 直 周 張',
    48:'賈誼',49:'爰盎 晁錯',50:'張 馮 汲 鄭',51:'賈 鄒 枚 路',52:'竇 田 灌 韓',
    54:'李廣 蘇建',55:'衞青 霍去病',56:'董仲舒',57:'司馬相如',58:'公孫弘 卜式 兒寬',
    59:'張湯',60:'杜周',61:'張騫 李廣利',62:'司馬遷',64:'嚴(九子)',65:'東方朔',
    66:'公孫 劉 田 王 楊 蔡 陳 鄭',67:'楊 胡 朱 梅 云',68:'霍光 金日磾',69:'趙充國 辛慶忌',
    70:'傅 常 鄭 甘 陳 段',71:'雋 疏 于 薛 平 彭',72:'王 貢 (兩)龔 鮑',73:'韋賢',74:'魏相 丙吉',
    75:'眭 (兩)夏侯 京 翼 李',76:'趙 尹 韓 張 (兩)王',77:'蓋 諸葛 劉 鄭 孫 毌將 何',
    78:'蕭望之',79:'馮奉世',81:'匡 張 孔 馬',82:'王商 史丹 傅喜',83:'薛宣 朱博',
    84:'翟方進',85:'谷永 杜鄴',86:'何武 王嘉 師丹',87:'揚雄',99:'王莽'
  },
  後漢書: {
    11:'劉玄 劉盆子',12:'王 劉 張 李 彭 盧',13:'隗囂 公孫述',15:'李 王 鄧 來',
    16:'鄧 寇',17:'馮 岑 賈',18:'吳 蓋 陳 臧',19:'耿弇',20:'銚期 王霸 祭遵',
    21:'任 李 萬 邳 劉 耿',22:'朱 景 王 杜 馬 劉 傅 堅 馬',23:'竇融',24:'馬援',
    25:'卓 魯 魏 劉',26:'伏 侯 宋 蔡 馮 趙 牟 韋',27:'宣 張 (二)王 杜 郭 吳 承 鄭 趙',
    28:'桓譚 馮衍',29:'申屠剛 鮑永 郅惲','30上':'蘇竟 楊厚','30下':'郎顗 襄楷',
    31:'郭 杜 孔 張 廉 王 蘇 羊 賈 陸',32:'樊宏 陰識',33:'朱 馮 虞 鄭 周',34:'梁統',
    35:'張 曹 鄭',36:'鄭 范 陳 賈 張',37:'桓榮 丁鴻',38:'張 法 滕 馮 度 楊',
    39:'劉 趙 淳于 江 劉 周 趙',40:'班彪',41:'第五 鍾離 宋 寒',43:'朱 樂 何',
    44:'鄧 張 徐 張 胡',45:'袁 張 韓 周',46:'郭 陳',47:'班 梁',48:'楊 李 翟 應 霍 爰 徐',
    49:'王充 王符 仲長統',51:'李 陳 龐 陳 橋',52:'崔駰',53:'周 黃 徐 姜 申屠',
    54:'楊震',56:'張 王 種 陳',57:'杜 欒 劉 李 劉 謝',58:'虞 傅 蓋 臧',59:'張衡',
    60:'馬融 蔡邕',61:'左 周 黃',62:'荀 韓 鍾 陳',63:'李 杜',64:'吳 延 史 盧 趙',
    65:'皇甫 張 段',66:'陳 王',68:'郭 符 許',69:'竇 何',70:'鄭 孔 荀',71:'皇甫嵩 朱儁',
    72:'董卓',73:'劉虞 公孫瓚 陶謙',74:'袁紹 劉表',75:'劉焉 袁術 吕布'
  },
  三國志: {
    6:'董 (二)袁 劉',7:'呂布 臧洪',8:'(二)公孫 陶 (四)張',9:'(諸)夏侯 曹',10:'(二)荀 賈',
    11:'袁 張 涼 國 田 王 邴 管',12:'崔 毛 徐 何 邢 鮑 司馬',13:'鍾繇 華歆 王朗',
    14:'程 郭 董 劉 蔣 劉',15:'劉 司馬 梁 張 溫 賈',16:'任 蘇 杜 鄭 倉',17:'(二)張 樂 于 徐',
    18:'(二)李 臧 文 呂 許 典 (二)龐 閻',21:'王 衞 (二)劉 傅',22:'桓 (二)陳 徐 衞 盧',
    23:'和 常 楊 杜 趙 裴',24:'韓 崔 高 孫 王',25:'辛毗 楊阜 高堂隆',26:'滿 田 牽 郭',
    27:'徐 胡 (二)王',28:'王 毌丘 諸葛 鄧 鍾',31:'劉(二牧)',35:'諸葛亮',36:'關 張 馬 黃 趙',
    37:'龐統 法正',38:'許 麋 孫 簡 伊 秦',39:'董 劉 馬 陳 董 呂',40:'劉 彭 廖 李 劉 魏 楊',
    41:'霍 王 向 張 楊 費',42:'(二)杜 周 許 孟 來 尹 李 譙 郤',43:'黃 李 呂 馬 王 張',
    44:'蔣琬 費禕 姜維',45:'鄧 張 宗 楊',46:'孫(破虜討逆)',49:'劉繇 太史慈 士燮',
    52:'張 顧 諸葛 步',53:'張 嚴 程 闞 薛',54:'周瑜 魯肅 呂蒙',
    55:'程 黃 韓 蔣 周 陳 董 甘 淩 徐 潘 丁',56:'朱治 朱然 呂範 朱桓',57:'虞 陸 張 駱 陸 吾 朱',
    58:'陸遜',60:'賀 全 呂 周 鍾離',61:'潘濬 陸凱',62:'是儀 胡綜',63:'吳範 劉惇 趙達',
    64:'諸葛 滕 (二)孫 濮陽',65:'王 樓 賀 韋 華'
  },
  新唐書: {
    121:'劉 鍾 崔 (二)王',122:'魏 韋 郭',123:'李 蕭 盧 韋 趙 和',127:'張 源 裴',
    128:'蘇 尹 畢 李 鄭 王 許 潘 倪 席 齊',129:'裴 崔 盧 李 王 嚴',130:'裴 陽 宋 楊 崔 李 解',
    134:'宇文 韋 楊 王',140:'崔 苗 (二)裴 呂',142:'李 楊 崔 柳 韋 路',
    143:'高 元 李 韋 薛 崔 戴 王 徐 郗 辛',144:'來 田 侯 崔 嚴',145:'元 王 黎 楊 嚴 竇',
    147:'(三)王 魯 辛 馮 (三)李 曲 (二)盧',156:'楊 戴 陽 (二)李 韓 杜 邢',
    161:'張 趙 李 鄭 徐 王 馮 庾',162:'姚 獨孤 顧 韋 段 呂 許 薛 李',163:'孔 穆 崔 柳 楊 馬',
    165:'(三)鄭 高 權 崔',167:'白 裴 崔 韋 (二)李 皇甫 王',169:'杜 裴 李 韋',
    170:'(二)高 伊 朱 (二)劉 范 (二)王 孟 趙 李 任 張',171:'李 烏 王 楊 曹 高 劉 石',
    181:'陳 (三)李 曹 劉',182:'(二)李 崔 蕭 (二)鄭 視 盧 韋 周 (二)裴 劉 趙 王',
    183:'畢 崔 劉 陸 鄭 朱 韓',185:'鄭 (二)王 韋 張',186:'周 王 鄧 陳 齊 趙 (二)楊 顧',
    187:'(二)王 諸葛 李 孟',188:'楊 時 朱 孫',189:'高 趙 田 朱',190:'(三)劉 成 杜 鍾 張 王'
  }
};

// Positive ranges of personal lists in chapter-directory.json. A heading
// such as 五王 or 儒林 is not evidence of a surname. Later histories separate
// names with ordinary or ideographic spaces, also in multi-character names.
const lists = {
  晉書:[[33,36],[39,52],[54,63],[65,87],[101,130]],
  宋書:[[42,50],[52,60],[62,67],[69,71],[73,78],[81,89]],
  南齊書:[[23,34],[36,39],[41,44],[46,49],[51]],
  梁書:[[9,21],[23,28],[30,43],[45,46],[55,56]],
  陳書:[[8,14],[16,27],[29,31],[35,36]],
  魏書:[[23,82],[95,99],[103]],
  北齊書:[[13,43]],
  周書:[[10,12],[14,44],[48]],
  隋書:[[37,44],[46,58],[60,71],[85]],
  南史:[[15,40],[45,50],[55,64],[66,69]],
  北史:[[20,50],[53,56],[59,70],[72,79],[98]],
  舊唐書:[[53,59],[61,75],[77,85],[87,94],[96,106],[108,115],[117,149],[151,174],[176,182],[185],[200]],
  新唐書:[[84,119],[124,126],[132,133],[135,139],[141],[146],[148,155],[157,160],[164],[166],[168],[172,180],[184]],
  舊五代史:[[13,24],[52,74],[88,98],[106,109],[123,136]],
  新五代史:[[21,36],[39,57],[61,70]],
  宋史:[[249,425],[478,484]],
  遼史:[[30],[73,102]],
  金史:[[65,120],[125,126]],
  元史:[[117,188]],
  明史:[[122,280],[306]]
};

const plain = text => ({text, proper:false});
const name = text => ({text, proper:true});

function annotated(pattern) {
  return Array.from(pattern.matchAll(/\(([^)]+)\)|[^ ()]+/gu), m=>m[1]?plain(m[1]):name(m[0]));
}

// Specific words whose limits do not coincide with spaces. The spelling
// shown (even the space in 赫連 子悅) must come from the directory unchanged.
const exceptions = {
  南齊書:{淵弟澄:'淵(弟)澄'},
  北齊書:{渾弟繪:'渾(弟)繪',孫詢祖:'(孫)詢祖',長樂太守靈山:'(長樂太守)靈山'},
  梁書:{弟子覽:'(弟子)覽',孫鍚:'(孫)鍚',子顯:'子顯',子雲:'子雲',子五:'子五',魚弘附:'魚弘(附)'},
  魏書:{車伊洛等:'車伊洛(等)',司馬叡列傳:'司馬叡(列傳)',賨李雄列傳:'(賨)李雄(列傳)'},
  舊唐書:{虢王鳳道王元慶:'(虢王)鳳(道王)元慶'},
  新唐書:{李襲志姜謨:'李襲志 姜謨'},
  金史:{奚王回離保:'(奚王)回離保',斡魯古勃堇:'斡魯古(勃堇)',完顏婁室三人:'完顏婁室(三人)'},
  元史:{朵羅台弟闊闊出:'朵羅台(弟)闊闊出',子脫歡:'(子)脫歡'}
};
const labels = new Set([
  '上','下','蠕蠕','高車','十二大將軍','誠節','序言','高祖二十二子','諸夷蕃將','良吏上','良吏下',
  '世家一','世家二','世家三','世家四','世家五','世家六','周三臣','始祖以下諸子','宗室','太祖諸子',
  '太宗諸子','熙宗二子','海陵諸子','世宗諸子','顯宗諸子','章宗諸子','衞紹王子','宣宗三子',
  '世戚','文藝上','文藝下','閹黨','天祚皇帝四'
]);
const rankLists = {晉書:[59,87],梁書:[23,55],陳書:[14,36],北齊書:[13,14],周書:[10,11,12],隋書:[43,44],舊唐書:[64]};

function field(work,n,word) {
  if(labels.has(word)) return [plain(word)];
  const overrides=exceptions[work];
  if(overrides && Object.hasOwn(overrides,word)) return annotated(overrides[word]);
  if(work==='宋史' && n>=478 && n<=483 && /^.+氏$/u.test(word)) {
    const chars=Array.from(word);
    return [plain(chars.slice(0,-2).join('')),name(chars.at(-2)),plain('氏')];
  }
  if((work==='晉書' && n>=101 || work==='宋史' && (n===358 || n===359)) && /[上下]$/u.test(word))
    return [name(word.slice(0,-1)),plain(word.slice(-1))];
  const qualified = (work==='魏書' && n>=95 || work==='北史' && n===98) ?
    /^(匈奴|羯胡|鐵弗|徒何|臨渭氐|羌|略陽氐|島夷|海夷|私署凉州牧|鮮卑|私署凉王|盧水胡)(.+)$/u :
    rankLists[work]?.includes(n) ? /^(.+?(?:王|公|太子))(.+)$/u : null;
  const family = ['南齊書','梁書','北齊書','周書','北史'].includes(work) &&
    /^(從父兄|從弟|兄子|族弟|族叔|族人|族子|嗣子|弟|兄|子)(.+)$/u.exec(word);
  const parts=qualified?.exec(word) || family;
  return parts ? [plain(parts[1]),name(parts[2])] : [name(word)];
}

function spaced(work,n,title) {
  // Headers vary from 列傳第2 to 梁書十三: 列傳第三.
  const prefix=title.match(/^(?:[^\s:]+:\s+)?(?:補?列傳第?[〇一二三四五六七八九十百0-9上下]+\s+)?/u)[0];
  const parts=prefix?[plain(prefix)]:[];
  const fields=/(\s+|[（）()+，]|附:|本名|內族:)|赫連 子悅|[^\s（）()+，]+/gu;
  for(const [word,separator] of title.slice(prefix.length).matchAll(fields))
    parts.push(...(separator?[plain(word)]:field(work,n,word)));
  return parts;
}

export function headingParts(work,book) {
  const {number:n,part,citation_title:title}=book;
  if(typeof title!=='string' || !title || !Number.isInteger(n)) return null;
  const rows=Object.hasOwn(joined,work) && joined[work];
  const pattern=rows && (rows[n] || rows[String(n)+(part||'')]);
  let parts;
  if(pattern) {
    parts=annotated(pattern);
    const suffix=title.match(/(?:本紀|世家|列傳|傳)?(?:第[一二三四五六七八九十]+)?$/u)[0];
    if(suffix) parts.push(plain(suffix));
  } else if(Object.hasOwn(lists,work) && lists[work].some(([a,b=a])=>n>=a && n<=b)) {
    parts=spaced(work,n,title);
  } else return null;
  if(parts.map(p=>p.text).join('')!==title) return null;
  return parts.filter(p=>p.text);
}

// Index only directory entries already loaded by a reader or a search. Free
// text and coincidentally similar titles in other works do not supply rules.
const byWork=new Map(), byBook=new Map();
export function indexHeadings(works) {
  for(const work of works) {
    if(!Object.hasOwn(joined,work.title) && !Object.hasOwn(lists,work.title)) continue;
    const chapters=new Map();
    for(const book of work.books) {
      if(!book.citation_title) continue;
      chapters.set(book.citation_title,book);
      byBook.set(book.book_id,{work:work.title,book});
    }
    byWork.set(work.title,chapters);
  }
}
export function citationHeading(work,title) {
  const book=byWork.get(work)?.get(title);
  return book ? headingParts(work,book) : null;
}
export function volumeHeading(id,title) {
  const entry=byBook.get(id);
  return entry && entry.book.citation_title===title ? headingParts(entry.work,entry.book) : null;
}
