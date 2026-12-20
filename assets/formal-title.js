// Select an attested holding for the heading where several survive.
// Each selected record must still belong to this person and retain its source.
const HEADING_HOLDINGS = new Set([
  'th-weishu-weishou-080-northern-l99-m0079-209', // 賀拔岳改封清水郡公
  'th-zhoushu-014-northern-l29-m0302-381', // 賀拔仲華琅邪公
  'th-houhanshu-069-northern-l4-m0001-330', // 竇武更封聞喜侯
  'th-suishu-055-households-l29-m0002-175', // 獨孤楷進封汝陽郡公
  'th-jiutangshu-057-households-l11-m0001-760', // 裴寂魏國公
  'th-jiutangshu-004-kinship-l41-m0020-16', // 褚遂良進河南郡公
  'th-quantangwen-193-kinship-l4-m0002-1191', // 王義童建昌公
  'th-epitaph-lufu-excerpts-p001-m0026-23', // 盧愷進侯
  'th-shiji008-138', 'th-shiji008-139', 'th-shiji008-140',
  'th-shiji008-141', 'th-shiji008-142', 'th-shiji050-001',
  'th-suishu-048-continued-p002-m0000-167', // 楊文紀改封上明郡公
  'th-jinshu-003-continued-p001-m0012-9', // 杜預卒稱當陽侯
  'th-sanguozhi-023-continued-p002-m0000-114', // 裴潛封清陽亭侯
  'th-jiutangshu-003-continued-p001-m0017-13', // 虞世南卒稱永興縣公
  'th-suishu-039-continued-p001-m0000-82', // 于義改封廣都縣公
  'th-beishi-060-continued-p002-m0105-205', // 李暉改襲魏國公
  'th-zhoushu-015-continued-p006-m0002-12', // 李衍真鄉郡公
  'th-jiutangshu-058-continued-p005-m0003-71' // 唐儉莒國公
]);

// A single evidenced title in a royal or noble holding is suitable for a
// genealogy heading. Several distinct grants need an editorial selection.
export function hereditaryHeadingTitle(profile) {
  const own = new Set(profile.person_ids || [profile.id]);
  const holdings = (profile.titles || []).filter(row => own.has(row.person_id)
    && ['royal_rank', 'noble_rank'].includes(row.kind)
    && row.status === 'source_attested' && row.evidence?.length);
  const names = rows => [...new Set(rows.map(row => row.title).filter(Boolean))];
  const preferred = names(holdings.filter(row => HEADING_HOLDINGS.has(row.id)));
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
    if (row.fief && row.fief !== base) continue;
    if (/[王公侯伯子男]$/u.test(row.title) && !row.title.endsWith(rank)) return null;
    const shi = row.title.endsWith(rank) ? row.title.slice(0,-1) : row.title;
    if (!shi || stem.endsWith(shi) || !/^[\p{Script=Han}]{1,4}$/u.test(shi)) return null;
    // 國公 is the rank. In the combined style the fief precedes the 諡
    // directly, as in 莘安公 on 竇誕's epitaph cover.
    const fief = base.endsWith('國公') && stem.length > 1 ? stem.slice(0, -1) : stem;
    const title = (shi.startsWith(fief) ? shi : fief + shi) + rank;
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

// Fixed passage readings. The holder must occur in this particular passage,
// even when the same rank is later held by a child. No year is inferred.
const clanNames = new Map([
  ['1bg_y8e_3z0_AA', ['柴紹','襄','jiutangshu-058','duke',14168859,40]],
  ['r79_nmy_bv0_BA', ['竇榮定','懿','suishu-039','heir',14167965,28]],
  ['r79_nmy_bv0_BAAB', ['竇靜','肅','jiutangshu-061','jing',14168867,42]],
  ['r79_nmy_bv0_BAAC', ['竇誕','安','jiutangshu-061','dan',14168867,47]],
  ['r79_nmy_bv0_BAB', ['竇璡','安','jiutangshu-061','jin',14168867,52]],
  ['r79_nmy_bv0_AB', ['竇威','靖','jiutangshu-061','wei',14168867,24]],
  ['75i_e5v_71m_AAA', ['高儉','文獻','jiutangshu-065','sons',14168875,7]],
  ['1mk_b23_h61_AAAAA', ['房喬','文昭','jiutangshu-066','fangsons',14168877,43]],
  ['0zq_rbf_10d_AAAA', ['杜如晦','成','jiutangshu-066','dusons',14168877,61,'萊國公']],
  ['a3a_39z_8pk', ['張公謹','襄','jiutangshu-068','zhang',14168881,36]],
  ['nsp_6nq_wdq_ABA', ['王珪','懿','jiutangshu-070','sons',14168887,20]],
  ['nsp_6nq_wdq', ['王神念','壯','liangshu-039','wang',14167204,29]],
]);

// Each editorial reading is attached to a named occurrence in one witness.
// In particular, the rank retained in an epitaph can differ from an earlier grant.
const continuedNames = new Map([
  ["t76_cd9_n0w_AA",["皇甫績","安","c-suishu-038-eastern","l35","s-suishu-038-eastern-ws14167963",14167963,37,null]],
  ["wgz_ktn_gxh",["皇甫集","靜","c-beishi-080-eastern","l132","s-beishi-080-eastern-ws14168425",14168425,132,null]],
  ["znf_g0w_422_A",["陸真","烈","c-weishu-weishou-030-eastern","l155","s-weishu-weishou-030-eastern-ws14167462",14167462,161,null]],
  ["wp7_f5x_pqt",["陸堅","懿","c-xintangshu-200-eastern","l108","s-xintangshu-200-eastern-ws14169455",14169455,108,null]],
  ["o15_yzm_ndr_AAACA",["陸珍","靜","c-beishi-028-eastern","l45","s-beishi-028-eastern-ws14168313",14168313,49,null]],
  ["o15_yzm_ndr_AAAEBADA",["陸卬","文","c-beishi-028-eastern","l93","s-beishi-028-eastern-ws14168313",14168313,103,null]],
  ["pk9_p6x_bv2_AAAA",["皇甫無逸","良","c-jiutangshu-062-eastern","l51","s-jiutangshu-062-eastern-ws14168869",14168869,51,null]],
  ["pk9_p6x_bv2_AAA",["皇甫誕","明","c-quantangwen-144-eastern","l4","s-quantangwen-144-eastern-ws2604405",2604405,6,null]],
  ["dgn_bk8_j60_AA",["陸淳感","惠康","c-quantangwen-230-eastern","l2","s-quantangwen-230-eastern-ws2604250",2604250,2,null]],
  ["5uk_flk_has_BA",["穆乙九","靜","c-weishu-weishou-027-eastern","l4","s-weishu-weishou-027-eastern-ws14167454",14167454,14,null]],
  ["5uk_flk_has_BAA",["穆真","宣","c-weishu-weishou-027-eastern","l4","s-weishu-weishou-027-eastern-ws14167454",14167454,17,null]],
  ["5uk_flk_has_BB",["穆忸頭","敬","c-weishu-weishou-027-eastern","l4","s-weishu-weishou-027-eastern-ws14167454",14167454,34,null]],
  ["5uk_flk_has_BBA",["穆蒲坂","昭","c-weishu-weishou-027-eastern","l4","s-weishu-weishou-027-eastern-ws14167454",14167454,37,null]],
  ["5uk_flk_has_BBAA",["穆韶","文","c-weishu-weishou-027-eastern","l4","s-weishu-weishou-027-eastern-ws14167454",14167454,40,null]],
  ["5uk_flk_has_A",["穆觀","文成","c-weishu-weishou-027-eastern","l47","s-weishu-weishou-027-eastern-ws14167454",14167454,47,null]],
  ["5uk_flk_has_AA",["穆夀","文宣","c-weishu-weishou-027-eastern","l47","s-weishu-weishou-027-eastern-ws14167454",14167454,54,null]],
  ["5uk_flk_has_AABA",["穆伏干","康","c-weishu-weishou-027-eastern","l47","s-weishu-weishou-027-eastern-ws14167454",14167454,60,null]],
  ["5uk_flk_has_AABCA",["穆紹","文獻","c-weishu-weishou-027-eastern","l47","s-weishu-weishou-027-eastern-ws14167454",14167454,108,null]],
  ["5uk_flk_has_AC",["穆多侯","烈","c-weishu-weishou-027-eastern","l47","s-weishu-weishou-027-eastern-ws14167454",14167454,165,null]],
  ["5uk_flk_has_D",["穆顗","康","c-weishu-weishou-027-eastern","l47","s-weishu-weishou-027-eastern-ws14167454",14167454,189,null]],
  ["ou3_c89_or0",["穆弼","懿","c-weishu-weishou-027-eastern","l47","s-weishu-weishou-027-eastern-ws14167454",14167454,178,null]],
  ["dtu_nzp_t9k_AAAB",["穆鑖","安","c-weishu-weishou-027-eastern","l215","s-weishu-weishou-027-eastern-ws14167454",14167454,242,null]],
  ["o15_yzm_ndr_AAA",["陸俟","成","c-weishu-weishou-040-eastern","l3","s-weishu-weishou-040-eastern-ws14167482",14167482,15,null]],
  ["o15_yzm_ndr_AAAA",["陸馛","貞","c-weishu-weishou-040-eastern","l3","s-weishu-weishou-040-eastern-ws14167482",14167482,26,null]],
  ["o15_yzm_ndr_AAAAB",["陸凱","惠","c-weishu-weishou-040-eastern","l3","s-weishu-weishou-040-eastern-ws14167482",14167482,32,null]],
  ["o15_yzm_ndr_AAAABB",["陸恭之","懿","c-weishu-weishou-040-eastern","l3","s-weishu-weishou-040-eastern-ws14167482",14167482,40,null]],
  ["o15_yzm_ndr_AAAF",["陸頹","順","c-weishu-weishou-040-eastern","l3","s-weishu-weishou-040-eastern-ws14167482",14167482,126,null]],
  ["o15_yzm_ndr_AAAE",["陸麗","簡","c-weishu-weishou-040-eastern","l56","s-weishu-weishou-040-eastern-ws14167482",14167482,58,null]],
  ["o15_yzm_ndr_AAAEA",["陸定國","莊","c-weishu-weishou-040-eastern","l56","s-weishu-weishou-040-eastern-ws14167482",14167482,61,null]],
  ["o15_yzm_ndr_AAAEAA",["陸昕之","惠","c-weishu-weishou-040-eastern","l56","s-weishu-weishou-040-eastern-ws14167482",14167482,64,null]],
  ["o15_yzm_ndr_AAAEBAD",["陸子彰","文宣","c-weishu-weishou-040-eastern","l56","s-weishu-weishou-040-eastern-ws14167482",14167482,71,null]],
  ["o15_yzm_ndr_AAAEBE",["陸希質","文","c-weishu-weishou-040-eastern","l56","s-weishu-weishou-040-eastern-ws14167482",14167482,119,null]],
  ["vaq_y8d_klj_A",["陸雋","貞","c-weishu-weishou-040-eastern","l149","s-weishu-weishou-040-eastern-ws14167482",14167482,151,null]],
  ["o15_yzm_ndr_AAACAAA",["陸騰","定","c-zhoushu-028-eastern","l31","s-zhoushu-028-eastern-ws14167803",14167803,51,null]],
  ["pk9_p6x_bv2_AA",["皇甫璠","恭","c-zhoushu-039-eastern","l35","s-zhoushu-039-eastern-ws14167828",14167828,41,null]],
  ["5uk_flk_has",["穆崇","貞","c-epitaph-muliang-excerpts","p001","s-epitaph-muliang-excerpts-study",null,null,"https://www.qiwentop.com/ji-zang/wen-zong-ji/han-wei-nan-bei-chao-mu-zhi-hui-bian/1/"]],
  ["5uk_flk_has_AABC",["穆亮","文獻","c-epitaph-muliang-excerpts","p001","s-epitaph-muliang-excerpts-study",null,null,"https://www.qiwentop.com/ji-zang/wen-zong-ji/han-wei-nan-bei-chao-mu-zhi-hui-bian/1/"]],
  ["inz_3gi_ybe",["賀拔仁","武","c-beishi-053-northern","l79","s-beishi-053-northern-ws14168368",14168368,81,null]],
  ["uoo_3lo_4z0",["竇融","戴","c-houhanshu-023-northern","l42","s-houhanshu-023-northern-ws14158095",14158095,42,null]],
  ["vpw_cw8_40v_A",["竇固","文","c-houhanshu-023-northern","l51","s-houhanshu-023-northern-ws14158095",14158095,51,null]],
  ["3t8_ngb_5wm_A",["李孝恭","元","c-jiutangshu-060-northern","l45","s-jiutangshu-060-northern-ws14168865",14168865,48,null]],
  ["ihq_dec_98j_AABAAA",["豆盧欽望","元","c-jiutangshu-090-northern","l100","s-jiutangshu-090-northern-ws14168935",14168935,104,null]],
  ["ihq_dec_98j_AAAC",["豆盧毓","湣","c-suishu-039-northern","l68","s-suishu-039-northern-ws14167965",14167965,68,null]],
  ["qea_8re_21l_AB",["賀拔勝","貞獻","c-zhoushu-014-northern","l29","s-zhoushu-014-northern-ws14167774",14167774,33,null]],
  ["qea_8re_21l_AC",["賀拔岳","武壯","c-zhoushu-014-northern","l56","s-zhoushu-014-northern-ws14167774",14167774,56,null]],
  ["r79_nmy_bv0_A",["竇熾","恭","c-zhoushu-030-northern","l33","s-zhoushu-030-northern-ws14167809",14167809,35,null]],
  ["r79_nmy_bv0_CA",["竇毅","肅","c-zhoushu-030-northern","l44","s-zhoushu-030-northern-ws14167809",14167809,48,null]],
  ["t4b_ak9_4nx_ABBAAAAAABBA",["裴矩","敬","c-jiutangshu-063-households","l38","s-jiutangshu-063-households-ws14168871",14168871,38,null]],
  ["ap3_0ov_fr3_AA",["楊恭仁","孝","c-jiutangshu-062-households","l31","s-jiutangshu-062-households-ws14168869",14168869,31,null]],
  ["y6o_wxm_5o6_A",["獨孤楷","恭","c-suishu-055-households","l29","s-suishu-055-households-ws14167997",14167997,29,null]],
  ["knq_g7g_08e_AAAAAAAAAAC",["獨孤及","憲","c-xintangshu-162-households","l33","s-xintangshu-162-households-ws14169371",14169371,33,null]],
  ["ap3_0ov_fr3_A",["楊雄","德","c-suishu-043-households","l23","s-suishu-043-households-ws14167973",14167973,31,null]],
  ["ap3_0ov_fr3_ABAD",["楊執一","忠","c-quantangwen-229-households","l2","s-quantangwen-229-households-ws1972660",1972660,8,null]],
  ["y6o_wxm_5o6_B",["獨孤盛","武節","c-suishu-071-households","l36","s-suishu-071-households-ws14168031",14168031,36,null]],
  ['xke_dj3_6ba_AAAAAABAAAAB',['褚遂良','文忠','c-tanghuiyao-080-kinship','l83','s-tanghuiyao-080-kinship-ws2276029',2276029,83,'https://zh.wikisource.org/w/index.php?oldid=2276029']],
  ["27j_f4p_jwp_ABAAAAAAAAAAA",["李弇","景","c-beishi-100-ancestry","p002","s-beishi-100-ancestry-ws14168467",14168467,13,null]],
  ["27j_f4p_jwp_ABAAAAAAAAAAAA",["李昶","簡","c-beishi-100-ancestry","p002","s-beishi-100-ancestry-ws14168467",14168467,13,null]],
  ["27j_f4p_jwp_ABAAAAAAAAAAAAA",["李暠","武昭","c-beishi-100-ancestry","p003","s-beishi-100-ancestry-ws14168467",14168467,15,null]],
  ["27j_f4p_jwp_ABAAAAAAAAAAAAAC",["李讓","穆","c-beishi-100-ancestry","p005","s-beishi-100-ancestry-ws14168467",14168467,19,null]],
  ["27j_f4p_jwp_ABAAAAAAAAAAAAAFA",["李寶","宣","c-weishu-weishou-039-ancestry","p001","s-weishu-weishou-039-ancestry-ws14167480",14167480,3,null]],
  ["27j_f4p_jwp_ABAAAAAAAAAAAAAFAA",["李承","穆","c-weishu-weishou-039-ancestry","p002","s-weishu-weishou-039-ancestry-ws14167480",14167480,6,null]],
  ["27j_f4p_jwp_ABAAAAAAAAAAAAAFAAA",["李韶","文恭","c-weishu-weishou-039-ancestry","p003","s-weishu-weishou-039-ancestry-ws14167480",14167480,17,null]],
  ["hi6_u7c_msf_A",["王叡","宣","c-weishu-weishou-093-branches","p003","s-weishu-weishou-093-branches-ws14167615",14167615,15,null]],
  ["hi6_u7c_msf",["王橋","定","c-weishu-weishou-093-branches","p005","s-weishu-weishou-093-branches-ws14167615",14167615,17,null]],
  ["hi6_u7c_msf_AC",["王襲","質","c-weishu-weishou-093-branches","p006","s-weishu-weishou-093-branches-ws14167615",14167615,19,null]],
  ["hi6_u7c_msf_ACA",["王忻","穆","c-weishu-weishou-093-branches","p007","s-weishu-weishou-093-branches-ws14167615",14167615,21,null]],
  ["0bh_m04_v6q_AA",["韓褒","貞","c-zhoushu-037-branches","p002","s-zhoushu-037-branches-ws14167824",14167824,42,null]],
  ["u5p_0ho_1em_A",["長孫嵩","宣","c-beishi-022-branches","p002","s-beishi-022-branches-ws14168301",14168301,18,null]],
  ["u5p_0ho_1em_AA",["長孫頹","安","c-beishi-022-branches","p002","s-beishi-022-branches-ws14168301",14168301,18,null]],
  ["u5p_0ho_1em_AAA",["長孫敦","簡","c-beishi-022-branches","p002","s-beishi-022-branches-ws14168301",14168301,18,null]],
  ["u5p_0ho_1em_AAAA",["長孫道","慎","c-beishi-022-branches","p002","s-beishi-022-branches-ws14168301",14168301,18,null]],
  ["yje_1c5_9pj_AAAA",["長孫平","康","c-beishi-022-branches","p004","s-beishi-022-branches-ws14168301",14168301,52,null]],
  ["a16_d7f_d7e_AA",["長孫觀","定","c-beishi-022-branches","p006","s-beishi-022-branches-ws14168301",14168301,59,null]],
  ["a16_d7f_d7e_AAA",["長孫稚","文宣","c-beishi-022-branches","p008","s-beishi-022-branches-ws14168301",14168301,74,null]],
  ["tig_euy_xnr_ABA",["于昕","文恭","c-weishu-weishou-031-branches","p011","s-weishu-weishou-031-branches-ws14167464",14167464,64,null]],
  ["tig_euy_xnr_ACA",["于礫","哀","c-weishu-weishou-031-branches","p012","s-weishu-weishou-031-branches-ws14167464",14167464,74,null]],
  ["tig_euy_xnr_ACB",["于祇","悼","c-weishu-weishou-031-branches","p012","s-weishu-weishou-031-branches-ws14167464",14167464,74,null]],
  ["tig_euy_xnr_AD",["于勁","恭莊","c-beishi-023-branches","p002","s-beishi-023-branches-ws14168303",14168303,57,null]],
  ["mgo_0pm_n6l_ABAAADA",["柳慶遠","忠惠","c-liangshu-009-branches","p002","s-liangshu-009-branches-ws14167139",14167139,57,null]],
  ["mgo_0pm_n6l_ABAAAAAB",["柳悅","恭","c-nanshi-038-branches","p004","s-nanshi-038-branches-ws14168160",14168160,81,null]],
  ["mgo_0pm_n6l_ABAAAB",["柳元景","忠烈","c-songshu-077-branches","p003","s-songshu-077-branches-ws14165076",14165076,54,null]],
  ["mgo_0pm_n6l_ABAAAAA",["柳世隆","忠武","c-nanqishu-024-branches","p001","s-nanqishu-024-branches-ws14165916",14165916,51,null]],
  ["mgo_0pm_n6l_ABAAAAAC",["柳惔","穆","c-liangshu-012-branches","p003","s-liangshu-012-branches-ws14167146",14167146,18,null]],
  ["mgo_0pm_n6l_ABAAAAAD",["柳忱","穆","c-liangshu-012-branches","p005","s-liangshu-012-branches-ws14167146",14167146,29,null]],
  ["7hw_8jq_c1e_AAD",["楊寬","元","c-zhoushu-022-continued","p002","s-zhoushu-022-continued-ws14167791",14167791,49,null]],
  ["7hw_8jq_c1e_AADB",["楊文思","定","c-suishu-048-continued","p001","s-suishu-048-continued-ws14167983",14167983,70,null]],
  ["7hw_8jq_c1e_AADA",["楊文紀","恭","c-suishu-048-continued","p002","s-suishu-048-continued-ws14167983",14167983,74,null]],
  ["56f_8f7_e9f_AA",["杜預","成","c-jinshu-034-continued","p002","s-jinshu-034-continued-ws14158631",14158631,129,null]],
  ["56f_8f7_e9f_AABA",["杜乂","穆","c-jinshu-093-continued","p001","s-jinshu-093-continued-ws14158760",14158760,46,null]],
  ["t4b_ak9_4nx_AAA",["裴秀","元","c-jinshu-035-continued","p003","s-jinshu-035-continued-ws14158634",14158634,40,null]],
  ["t4b_ak9_4nx_AAAB",["頠","成","c-jinshu-035-continued","p007","s-jinshu-035-continued-ws14158634",14158634,74,null]],
  ["t4b_ak9_4nx_AA",["裴潛","貞","c-sanguozhi-023-continued","p002","s-sanguozhi-023-continued-ws14160198",14160198,71,null]],
  ["frh_ly7_3h0_AAA",["虞世南","文懿","c-jiutangshu-072-continued","p003","s-jiutangshu-072-continued-ws14168892",14168892,22,null]],
  ["xke_dj3_6ba_AAAAAABAAAA",["褚亮","康","c-jiutangshu-072-continued","p006","s-jiutangshu-072-continued-ws14168892",14168892,48,null]],
  ["frh_ly7_3h0_AA",["虞荔","德子","c-chenshu-019-continued","p002","s-chenshu-019-continued-ws14167274",14167274,37,null]],
  ["pu1_sk3_x8r_BA",["張弘策","愍","c-liangshu-011-continued","p001","s-liangshu-011-continued-ws14167144",14167144,20,null]],
  ["pu1_sk3_x8r_BAB",["張纘","簡憲公","c-nanshi-056-continued","p006","s-nanshi-056-continued-ws14168197",14168197,41,null]],
  ["8vu_a1g_kkt_AAAA",["殷嶠","節","c-jiutangshu-058-continued","p002","s-jiutangshu-058-continued-ws14168859",14168859,30,null]],
  ["m6g_q90_4ks_AAAA",["唐儉","襄","c-epitaph-tangjian-excerpts","p001","s-epitaph-tangjian-excerpts-tang656",null,166,"https://tangclan.com/"]],
  ["xke_dj3_6ba_AAAAAAB",["褚炫","貞子","c-chenshu-034-continued","p001","s-chenshu-034-continued-ws14167310",14167310,58,null]],
  ["a16_d7f_d7e_AAABAD",["長孫操","安","c-xintangshu-105-continued","p009","s-xintangshu-105-continued-ws14169246",14169246,42,null]],
  ["dfe_i2m_vi2_AAAAAAAAAA",["孔休源","貞子","c-nanshi-060-continued","p002","s-nanshi-060-continued-ws14168205",14168205,61,null]],
  ["fcu_wmz_tug_A",["梁睿","襄","c-suishu-037-continued","p002","s-suishu-037-continued-ws14167961",14167961,102,null]],
  ["fcu_wmz_tug",["梁禦","武昭","c-zhoushu-017-continued","p002","s-zhoushu-017-continued-ws14167781",14167781,17,null]],
  ["a16_d7f_d7e_AAACAB",["長孫熾","靜","c-suishu-051-continued","p003","s-suishu-051-continued-ws14167989",14167989,8,null]],
  ["tig_euy_xnr_AFAAAA",["于謹","文","c-zhoushu-015-continued","p003","s-zhoushu-015-continued-ws14167777",14167777,75,null]],
  ["tig_euy_xnr_AFAAAAB",["于寔","安","c-zhoushu-015-continued","p004","s-zhoushu-015-continued-ws14167777",14167777,79,null]],
  ["vcz_cx7_88z_AAA",["李弼","武","c-zhoushu-015-continued","p005","s-zhoushu-015-continued-ws14167777",14167777,30,null]],
  ["ihq_dec_98j_AB",["豆盧寧","昭","c-zhoushu-019-continued","p003","s-zhoushu-019-continued-ws14167785",14167785,53,null]],
  ["ihq_dec_98j_AA",["豆盧永恩","敬","c-zhoushu-019-continued","p004","s-zhoushu-019-continued-ws14167785",14167785,57,null]],
  ["3tg_ku8_ygx_AAAA",["宇文述","恭","c-suishu-061-continued","p002","s-suishu-061-continued-ws14168011",14168011,14,null]],
  ["ihq_dec_98j_AAA",["豆盧勣","襄","c-suishu-039-continued","p003","s-suishu-039-continued-ws14167965",14167965,65,null]],
  ["ihq_dec_98j_AAB",["豆盧通","安","c-suishu-039-continued","p006","s-suishu-039-continued-ws14167965",14167965,73,null]],
  ["tig_euy_xnr_AFAAAAA",["于義","剛","c-suishu-039-continued","p007","s-suishu-039-continued-ws14167965",14167965,4,null]],
  ["ihq_dec_98j_AABA",["豆盧寬","定","c-jiutangshu-090-continued","p001","s-jiutangshu-090-continued-ws14168935",14168935,98,null]],
  ["tig_euy_xnr_AFAAAAC",["于翼","穆","c-zhoushu-030-continued","p003","s-zhoushu-030-continued-ws14167809",14167809,79,null]],
  ["crx_tlm_1t6",["于休烈","元","c-xintangshu-104-continued","p003","s-xintangshu-104-continued-ws14169244",14169244,34,null]],
  ["tig_euy_xnr_AFAAAAAAA",["于志寧","定","c-jiutangshu-078-continued","p002","s-jiutangshu-078-continued-ws14168905",14168905,28,null]],
  ["3tg_ku8_ygx_AAAAD",["宇文士及","縱","c-jiutangshu-063-continued","p001","s-jiutangshu-063-continued-ws14168871",14168871,43,null]],
  ["9l1_d3a_vd2_AAAA",["岑文本","憲","c-jiutangshu-070-continued","p004","s-jiutangshu-070-continued-ws14168887",14168887,50,null]],
  ["9l1_d3a_vd2_AA",["岑善方","敬","c-zhoushu-048-continued","p002","s-zhoushu-048-continued-ws14167848",14167848,141,null]],
  ["88w_o81_hjw_A",["許欽寂","忠","c-jiutangshu-059-continued","p004","s-jiutangshu-059-continued-ws14168861",14168861,38,null]],
  ["grw_7mn_87d_AAB",["許圉師","簡","c-jiutangshu-059-continued","p005","s-jiutangshu-059-continued-ws14168861",14168861,46,null]],
  ["kva_4gj_0ry_ABAAA",["劉祥道","宣","c-jiutangshu-081-continued","p003","s-jiutangshu-081-continued-ws14168913",14168913,40,null]],
  ["m8n_ntm_79h_ABBAAAAAAAAAA",["盧承慶","定","c-jiutangshu-081-continued","p007","s-jiutangshu-081-continued-ws14168913",14168913,9,null]],
  ["8bt_jdt_r0h",["盧承業","簡","c-jiutangshu-081-continued","p007","s-jiutangshu-081-continued-ws14168913",14168913,9,null]],
  ["j8u_2q7_0db_A",["段志玄","忠壯","c-jiutangshu-068-continued","p002","s-jiutangshu-068-continued-ws14168881",14168881,32,null]],
  ["hi6_u7c_msf_ACABAAAA",["王晙","忠烈","c-jiutangshu-093-continued","p002","s-jiutangshu-093-continued-ws14168941",14168941,91,null]],
  ["vcz_cx7_88z_AAB",["李㯹","壮","c-epitaph-litiao-excerpts","p001","s-epitaph-litiao-excerpts-study",null,1,"https://img.dpm.org.cn/Uploads/File/2020/02/18/u5e4bab6ab3fc7.pdf#page=12"]],
]);

export function recordedNaming(profile, base, chronology) {
  const entry = continuedNames.get(profile.id);
  if (entry) {
    const [label, title, chapter_id, section, witness, revision, line, url] = entry;
    const paragraph_id = chapter_id + ':' + section;
    const source = profile.occurrences?.find(o => o.chapter_id === chapter_id &&
      o.source_id === witness && o.paragraph_ids?.includes(paragraph_id));
    if (source && profile.label?.split(/[〔（]/u)[0] === label) {
      return {id: 'shi-' + profile.id, mode: 'posthumous_naming', title, year: null,
        ...(revision ? {revision, line, page: source.work_title + ' (維基文庫點校本)/卷' + source.number}
          : {url, label: source.work_title}),
        work_id: source.work_id, book_id: source.book_id, chapter_id, paragraph_id};
    }
  }
  const clan = clanNames.get(profile.id);
  if (clan) {
    const [label, title, book, section, revision, line, fief] = clan;
    const chapter_id = 'c-' + book + '-clans';
    const paragraph_id = chapter_id + ':' + section;
    const source = profile.occurrences?.find(o => o.chapter_id === chapter_id &&
      o.source_id === 's-' + book + '-clans-ws' + revision && o.paragraph_ids?.includes(paragraph_id));
    if (!source || profile.label?.split(/[〔（]/u)[0] !== label) return null;
    return {id:'shi-'+profile.id, mode:'posthumous_naming', title, year:null, revision, line, fief,
      page:source.work_title + ' (維基文庫點校本)/卷' + source.number, work_id:source.work_id,
      book_id:source.book_id, chapter_id, paragraph_id};
  }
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
