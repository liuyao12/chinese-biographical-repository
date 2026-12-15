// A label initial is a visual aid only. Never put it in a CBR name field.
const compounds = '博爾濟吉特 葉赫那拉 烏喇那拉 鈕祜祿 侯莫陳 阿史那 赫舍里 鬱久閭 司馬 諸葛 長孫 拓跋 上官 獨孤 完顏 鍾離 宇文 公孫 魏佳 令狐 顓孫 賀若 端木 富察 慕容 胡母 若干 尉遲 叔孫 尒朱 賀蘭 達奚 豆盧 夏侯 執失 董鄂 乙弗 淳于 澹臺 歐陽 申屠 鐘離 安國 烏雅 司徒 司空 司寇 東方 赫連 皇甫 公羊 公冶 宗政 濮陽 單于 仲孫 太叔 鮮于 閭丘 亓官 仉督 子車 巫馬 公西 漆雕 樂正 壤駟 公良 夾谷 宰父 穀梁 段干 百里 東郭 南門 呼延 歸海 羊舌 微生 公戶 公玉 公儀 公乘 公皙 公堅 公伯 第五 南宮 聞人 爾朱 万俟 賀拔 斛律 叱羅 叱咤'.split(' ');
const initials = '劉阮趙孫楊轅王髙呂元魏齊李何田周韋蕭張鄭荀沈安伏曹郭卞尹許毛申羅魯高徐傅怡秦苻卓路丁戴崔任韓閻馮郗陳蔡竇樛袁薛盧杜賈朱謝左唐庾祁武州艾具干樂馬柳栁石吳陸游商溫栗莊殷黄蒋靳浩刁單應侯孟滕山全岑甄裴董鍾姚程羊范宗房段支錢章褚共施文蟲黃郝胡柴衛于習霍江勞孔梁虞賀於雷焦所居燕顧辛穆鄧史丘姜萬蒙蘇陰匽翟莫宋封潘麻喬是牛仲戚桓奚向祖汪蒯隂种卜柏權來英蔣尤嚴華金陶鄒喻水雲葛彭郎昌苗鳳花方俞酆鮑費廉倪湯畢鄔常時皮康伍余平和邵湛禹狄米貝明臧計成談茅龐熊紀舒屈項祝藍閔席季強婁危童顏梅盛林邱駱夏樊凌柯昝管經裘繆解宣賁郁杭洪包諸吉龔嵇邢滑榮翁曲家芮羿儲汲邴糜松井富巫烏巴弓牧隗谷車宓蓬班仰秋伊宮寧仇欒暴甘厲戎符景詹束龍葉幸司韶郜黎薄印宿白懷蒲邰從鄂索咸籍賴藺屠池鬱胥能蒼雙聞莘黨譚貢逄姬扶堵冉宰酈雍郤璩桑桂濮壽通邊扈冀郟浦尚農別晏瞿充慕連茹宦魚容古易慎戈廖終暨衡步都耿滿弘匡國寇廣祿闕東歐殳沃利蔚越夔隆師鞏厙聶晁勾敖融冷訾闞那簡饒空曾毋沙乜養鞠須豐巢關相查后荊紅竺逯蓋益公嬴鄢閭緱晉楚法汝甫彌桀君岳鮮禰';
const simplified = '刘萧孙赵吴钱郑杨张陈马长独顾谢卢欧阳冯许邓钟国强贺罗卫袁曾邹严齐蒋龚黄韩韦吕阮诸葛习叶陆万苏贾汤龙龚乔门远';
const traditional = '劉蕭孫趙吳錢鄭楊張陳馬長獨顧謝盧歐陽馮許鄧鍾國強賀羅衛袁曾鄒嚴齊蔣龔黃韓韋呂阮諸葛習葉陸萬蘇賈湯龍龔喬門遠';
function sealText(value) {
  return Array.from(value, c => {
    const i = simplified.indexOf(c);
    return i < 0 ? c : traditional[i];
  }).join('');
}

// Each portrait keeps its own dating and catalogue record. Later paintings
// are labelled as such. The preferred detail is a presentation choice.
const portraits = {
  'ce8_yhf_283_AAAAAA': [
    {preferred:true, file:'Sui_Wendi_Tang.jpg', title:'帝王圖卷·隋文帝', date:'傳唐', collection:'波士頓美術館 31.643 · 卷有後補', image:'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Sui_Wendi_Tang.jpg/250px-Sui_Wendi_Tang.jpg', width:230, x:-76, y:-34},
  ],
  'ce8_yhf_283_AAAAAAA': [
    {preferred:true, file:'Sui_Yangdi_Tang.jpg', title:'帝王圖卷·隋煬帝', date:'傳唐', collection:'波士頓美術館 31.643 · 卷有後補', image:'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Sui_Yangdi_Tang.jpg/250px-Sui_Yangdi_Tang.jpg', width:230, x:-70, y:-40},
  ],
  '53v_rdd_jrj': [
    {preferred:true, file:'則天大聖皇帝像圖.jpg', title:'則天大聖皇帝像圖', date:'清', collection:'', image:'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/%E5%89%87%E5%A4%A9%E5%A4%A7%E8%81%96%E7%9A%87%E5%B8%9D%E5%83%8F%E5%9C%96.jpg/250px-%E5%89%87%E5%A4%A9%E5%A4%A7%E8%81%96%E7%9A%87%E5%B8%9D%E5%83%8F%E5%9C%96.jpg', width:107, x:-6, y:-3},
  ],
  'yqp_nlb_p1p_A': [
    {preferred:true, file:'Liu-bang.jpg', title:'漢高祖像', date:'明', collection:'', image:'https://upload.wikimedia.org/wikipedia/commons/d/d5/Liu-bang.jpg', width:110, x:-6, y:-3},
  ],
  '2b3_f0j_0m0': [
    {preferred:true, file:'TangGaozu.jpg', title:'唐高祖立像', date:'明', collection:'國立故宮博物院', image:'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/TangGaozu.jpg/500px-TangGaozu.jpg', width:222, x:-55, y:-20},
  ],
  '6qq_rkp_x1d': [
    {preferred:true, file:'TangTaizongP.jpg', title:'唐太宗半身像', date:'明', collection:'國立故宮博物院', image:'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/TangTaizongP.jpg/500px-TangTaizongP.jpg', width:146, x:-27, y:-72},
    {preferred:false, file:'TangTaizong.jpg', title:'唐太宗立像', date:'明', collection:'國立故宮博物院', image:'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/TangTaizong.jpg/500px-TangTaizong.jpg', width:245, x:-68, y:-20},
  ]
};

export function profileEmblem(id, surname, label) {
  const named = sealText(String(surname || '').trim().replace(/氏$/, ''));
  const stem = String(label || '').split(/[（〔(\s]/)[0];
  const compound = compounds.find(s => stem.startsWith(s) && stem.length > s.length);
  const initial = /^[\u3400-\u9fff]{2,3}$/.test(stem) && initials.includes(stem[0])
    && !/(公主|皇帝|皇后|太子|太后|夫人|帝|后|王|侯|公|母|父|妻|女|子|祖|宗)$/.test(stem) ? stem[0] : '';
  const text = named || compound || initial || '人';
  const images = Object.prototype.hasOwnProperty.call(portraits,id) ? portraits[id] : [];
  const portrait = images.find(p => p.preferred);
  const sources = images.map(p => ({
    url:'https://commons.wikimedia.org/wiki/File:' + p.file,
    caption:[p.date + '人繪《' + p.title + '》',p.collection].filter(Boolean).join(' · ')
  }));
  const style = portrait ? 'width:' + portrait.width + '%;left:' + portrait.x + '%;top:' + portrait.y + '%' : '';
  return {text, credit:portrait?.date ? portrait.date + '人繪' : '', count:Array.from(text).length,
    kind:named ? 'surname' : text === '人' ? 'unknown' : 'label',
    image:portrait?.image || '', style, sources};
}
