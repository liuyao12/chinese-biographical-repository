# 人物 JSON 索引

可重建匯出，涵蓋目前已標註資料，包含明示選用的暫定跨篇同指；原 ID、證據與判讀均保留。並非全部史料或完整覆核。

程式可讀取 [index.json](index.json)，再依各筆 `path` 取得人物資料。重新產生：`python3 scripts/export_person_bundles.py`。

出生排行與籍貫結構化欄位仍在逐篇回填；缺欄位不代表來源沒有此資訊。提及頻次依固定見證的獨立位置計算；原始錨點完整保留，同位置節引重出另列raw／duplicate與對應群組，不代表來源權威度。

已接合父系見 [家族組裝資料](../../registry/family-assemblies.json)。`assembled_identity.person_id` 是共用家族根的組裝 ID，`source_person_ids` 保留各篇候選；父子及同指證據可由記錄 ID 回查。缺代節點另有 `ancestor_person_id`、`generation_distance` 與空值中間世代；父親空值不表示它另成一族。

點選家族標題可展開或收起後代。`*` 表示缺名世代，不建立人物，也不表示不同缺名位置是同一人。表內只列家族根後的 ID 尾碼；根人物以「根」表示，完整 ID 保留於家族標題及 JSON。最多提及來源另列一欄，同數並列；提及次數不代表史料優先權。已完成格式遷移的舊 ID 與 JSON 入口已撤除；待身份覆核的來源候選仍分存。

尚未連入同族的人物見 [獨立人物索引](unconnected.md)。

## 可展開家族


[第1頁](README.md) · [第2頁](families-002.md) · [第3頁](families-003.md) · [第4頁](families-004.md)

<details><summary><code>wc5_hn7_a5w</code> 羊繇（車騎掾）（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 羊繇（車騎掾） | [《世說新語・方正》][1780] | [JSON](wc5_hn7_a5w.json) |
| `A` | 羊忱（字長和） | [《世說新語・方正》][1780] | [JSON](wc5_hn7_a5w_A.json) |
| `AA` | 羊權（黃門郎） | [《南史・羊欣　羊玄保　沈演之　江夷　江秉之》][1364] | [JSON](wc5_hn7_a5w_AA.json) |
| `AAA` | 羊不疑（桂陽太守） | [《南史・羊欣　羊玄保　沈演之　江夷　江秉之》][1364] | [JSON](wc5_hn7_a5w_AAA.json) |
| `AAAA` | 羊徽（字敬猷） | [《南史・羊欣　羊玄保　沈演之　江夷　江秉之》][1364] | [JSON](wc5_hn7_a5w_AAAA.json) |
| `AAAB` | 羊欣 | [《南齊書・王僧虔 張緒》][1014]、[《南史・王曇首》][1283] | [JSON](wc5_hn7_a5w_AAAB.json) |

</details>

<details><summary><code>wch_0gk_whm</code> 郗燁（南史作曄，郗徽父）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 郗燁（南史作曄，郗徽父） | [《梁書・皇后》][792] | [JSON](wch_0gk_whm.json) |
| `A` | 郗泛（郗燁子） | [《梁書・皇后》][792] | [JSON](wch_0gk_whm_A.json) |
| `B` | 郗徽 | [《梁書・皇后》][792]、[《南史・后妃下》][1214] | [JSON](wch_0gk_whm_B.json) |

</details>

<details><summary><code>wdv_sir_mbd</code> 博爾濟吉特寨桑（清忠親王）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 博爾濟吉特寨桑（清忠親王） | [《清史稿・卷214》][1446] | [JSON](wdv_sir_mbd.json) |
| `A` | 博爾濟吉特氏（清孝莊文皇后） | [《清史稿・卷214》][1446] | [JSON](wdv_sir_mbd_A.json) |

</details>

<details><summary><code>we4_jj1_9ic</code> 周敏〔周訪父、左中郎將〕（8 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 周敏〔周訪父、左中郎將〕 | [《晉書・周處 周訪》][419]、[《晉書・周處 周訪》][430] | [JSON](we4_jj1_9ic.json) |
| `A` | 周訪 | [《晉書・周處 周訪》][419] | [JSON](we4_jj1_9ic_A.json) |
| `AA` | 周訪女〔陶瞻妻、未名〕 | [《晉書・周處 周訪》][419] | [JSON](we4_jj1_9ic_AA.json) |
| `AB` | 周光〔斬錢鳳〕 | [《晉書・周處 周訪》][421] | [JSON](we4_jj1_9ic_AB.json) |
| `AC` | 周撫 | [《晉書・周處 周訪》][420] | [JSON](we4_jj1_9ic_AC.json) |
| `ACA` | 周楚 | [《晉書・周處 周訪》][416] | [JSON](we4_jj1_9ic_ACA.json) |
| `ACAA` | 周詩〔周楚子、平李高〕 | [《晉書・周處 周訪》][416] | [JSON](we4_jj1_9ic_ACAA.json) |
| `ACAB` | 周瓊〔周楚嗣子、梁州刺史〕 | [《晉書・周處 周訪》][424] | [JSON](we4_jj1_9ic_ACAB.json) |

</details>

<details><summary><code>wip_vh5_2zm</code> 朱綽〔襄陽戰時〕（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 朱綽〔襄陽戰時〕 | [《宋書・朱齡石 毛脩之 傅弘之》][1950]、[《宋書・朱齡石 毛脩之 傅弘之》][1953] | [JSON](wip_vh5_2zm.json) |
| `A` | 朱齡石 | [《宋書・朱齡石 毛脩之 傅弘之》][1955] | [JSON](wip_vh5_2zm_A.json) |
| `AA` | 朱景符 | [《宋書・朱齡石 毛脩之 傅弘之》][1950]、[《宋書・朱齡石 毛脩之 傅弘之》][1951]、[《宋書・朱齡石 毛脩之 傅弘之》][1954] | [JSON](wip_vh5_2zm_AA.json) |
| `AAA` | 朱祖宣 | [《宋書・朱齡石 毛脩之 傅弘之》][1950]、[《宋書・朱齡石 毛脩之 傅弘之》][1951] | [JSON](wip_vh5_2zm_AAA.json) |
| `AAB` | 朱隆 | [《宋書・朱齡石 毛脩之 傅弘之》][1950]、[《宋書・朱齡石 毛脩之 傅弘之》][1951]、[《宋書・朱齡石 毛脩之 傅弘之》][1956] | [JSON](wip_vh5_2zm_AAB.json) |

</details>

<details><summary><code>wjt_htu_081</code> 頭曼（匈奴列傳）（13 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 頭曼（匈奴列傳） | [《史記・匈奴列傳》][1739] | [JSON](wjt_htu_081.json) |
| `A` | 冒頓（匈奴列傳第6段） | [《史記・匈奴列傳》][1739] | [JSON](wjt_htu_081_A.json) |
| `AA` | 稽粥（匈奴列傳第18至20段） | [《史記・匈奴列傳》][1739] | [JSON](wjt_htu_081_AA.json) |
| `AAA` | 軍臣（匈奴列傳第27段） | [《史記・匈奴列傳》][1739] | [JSON](wjt_htu_081_AAA.json) |
| `AAAA` | 於單（匈奴列傳第31至32段） | [《史記・匈奴列傳》][1739] | [JSON](wjt_htu_081_AAAA.json) |
| `AAB` | 伊稚斜（匈奴列傳第31至32段） | [《史記・衛將軍驃騎列傳》][1740] | [JSON](wjt_htu_081_AAB.json) |
| `AABA` | 烏維（匈奴列傳第42至43段） | [《史記・匈奴列傳》][1739] | [JSON](wjt_htu_081_AABA.json) |
| `AABAA` | 烏師廬（匈奴列傳第49段） | [《史記・匈奴列傳》][1739] | [JSON](wjt_htu_081_AABAA.json) |
| `AABAAA` | 兒單于之子（未名） | [《史記・匈奴列傳》][1739] | [JSON](wjt_htu_081_AABAAA.json) |
| `AABB` | 呴犁湖（匈奴列傳第53段） | [《史記・匈奴列傳》][1739] | [JSON](wjt_htu_081_AABB.json) |
| `AABC` | 且鞮侯（匈奴列傳第56段） | [《史記・匈奴列傳》][1739] | [JSON](wjt_htu_081_AABC.json) |
| `AABCA` | 且鞮侯之女（未名，妻李陵者） | [《史記・李將軍列傳》][1738]、[《史記・匈奴列傳》][1739] | [JSON](wjt_htu_081_AABCA.json) |
| `B` | 少子（匈奴列傳第6段） | [《史記・匈奴列傳》][1739] | [JSON](wjt_htu_081_B.json) |

</details>

<details><summary><code>wtu_qvi_0rz</code> 李矩（李充父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李矩（李充父） | [《晉書・文苑》][649] | [JSON](wtu_qvi_0rz.json) |
| `A` | 李充 | [《晉書・文苑》][649] | [JSON](wtu_qvi_0rz_A.json) |

</details>

<details><summary><code>wuz_yxe_b9k</code> 齊景公（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 齊景公 | [《史記・齊太公世家》][1661] | [JSON](wuz_yxe_b9k.json) |
| `A` | 齊悼公 | [《史記・齊太公世家》][1661] | [JSON](wuz_yxe_b9k_A.json) |
| `AA` | 齊簡公 | [《史記・齊太公世家》][1661] | [JSON](wuz_yxe_b9k_AA.json) |
| `B` | 孺子（齊） | [《史記・齊太公世家》][1661] | [JSON](wuz_yxe_b9k_B.json) |

</details>

<details><summary><code>wwi_1cy_1ui</code> 韓壽〔字德真〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 韓壽〔字德真〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][346]、[《晉書・愍懷太子》][373]、[《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][444] | [JSON](wwi_1cy_1ui.json) |
| `A` | 韓壽女〔議婚未成〕 | [《晉書・愍懷太子》][373] | [JSON](wwi_1cy_1ui_A.json) |

</details>

<details><summary><code>wwt_o8m_vtt</code> 韓當（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 韓當 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1577] | [JSON](wwt_o8m_vtt.json) |
| `A` | 韓綜 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1577] | [JSON](wwt_o8m_vtt_A.json) |

</details>

<details><summary><code>x0d_y49_0ry</code> 韋義遠〔楊侃子婦父〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 韋義遠〔楊侃子婦父〕 | [《魏書・楊播》][2199] | [JSON](x0d_y49_0ry.json) |
| `A` | 侃子婦〔韋義遠女，未名〕 | [《魏書・楊播》][2199] | [JSON](x0d_y49_0ry_A.json) |

</details>

<details><summary><code>x50_1p7_qkk</code> 魯莊公（10 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 魯莊公 | [《史記・魯周公世家》][1662] | [JSON](x50_1p7_qkk.json) |
| `A` | 魯湣公 | [《史記・魯周公世家》][1662] | [JSON](x50_1p7_qkk_A.json) |
| `B` | 魯釐公 | [《史記・魯周公世家》][1662] | [JSON](x50_1p7_qkk_B.json) |
| `BA` | 興（魯文公） | [《史記・魯周公世家》][1662] | [JSON](x50_1p7_qkk_BA.json) |
| `BAA` | 惡（文公子） | [《史記・魯周公世家》][1662] | [JSON](x50_1p7_qkk_BAA.json) |
| `BAB` | 視（文公子） | [《史記・魯周公世家》][1662] | [JSON](x50_1p7_qkk_BAB.json) |
| `BAC` | 俀（魯宣公） | [《史記・魯周公世家》][1662] | [JSON](x50_1p7_qkk_BAC.json) |
| `BACA` | 黑肱（魯成公） | [《史記・魯周公世家》][1662] | [JSON](x50_1p7_qkk_BACA.json) |
| `BACAA` | 午（魯襄公） | [《史記・魯周公世家》][1662] | [JSON](x50_1p7_qkk_BACAA.json) |
| `C` | 斑（莊公子） | [《史記・魯周公世家》][1662] | [JSON](x50_1p7_qkk_C.json) |

</details>

<details><summary><code>x66_w2u_srq</code> 司馬泰〔司空、高密王〕（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 司馬泰〔司空、高密王〕 | [《晉書・愍懷太子》][373]、[《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][449]、[《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][460]、[《晉書・周浚 成公簡 苟晞 華軼 劉喬》][475]、[《晉書・劉琨 祖逖》][484] | [JSON](x66_w2u_srq.json) |
| `A` | 司馬越 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][449] | [JSON](x66_w2u_srq_A.json) |
| `AA` | 司馬毗 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][449] | [JSON](x66_w2u_srq_AA.json) |
| `B` | 司馬略〔司馬泰子〕 | [《晉書・愍懷太子》][373]、[《晉書・劉琨 祖逖》][490]、[《晉書・劉弘 陶侃》][534] | [JSON](x66_w2u_srq_B.json) |

</details>

<details><summary><code>x7h_snt_aaq</code> 諸葛氏〔字長茂，廷尉卿〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 諸葛氏〔字長茂，廷尉卿〕 | [《晉城陽簡侯石尠墓誌・節錄》][136] | [JSON](x7h_snt_aaq.json) |
| `A` | 諸葛氏〔石尠夫人，字男姊〕 | [《晉城陽簡侯石尠墓誌・節錄》][136] | [JSON](x7h_snt_aaq_A.json) |

</details>

<details><summary><code>x8q_2uu_vfw</code> 峙〔憲族人、邁父〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 峙〔憲族人、邁父〕 | [《晉書・陳騫 裴秀》][321] | [JSON](x8q_2uu_vfw.json) |
| `A` | 邁〔峙子、憲嗣〕 | [《晉書・陳騫 裴秀》][321] | [JSON](x8q_2uu_vfw_A.json) |

</details>

<details><summary><code>x90_vgz_2uf</code> 王翹之（晉光祿大夫）（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王翹之（晉光祿大夫） | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1331]、[《宋書・隱逸》][2103] | [JSON](x90_vgz_2uf.json) |
| `A` | 王望之（王素曾祖） | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1331] | [JSON](x90_vgz_2uf_A.json) |
| `AA` | 王泰之（王素祖） | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1331] | [JSON](x90_vgz_2uf_AA.json) |
| `AAA` | 王元弘（平固令） | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1331] | [JSON](x90_vgz_2uf_AAA.json) |
| `AAAA` | 王素（字休業） | [《宋書・隱逸》][2103] | [JSON](x90_vgz_2uf_AAAA.json) |

</details>

<details><summary><code>xaa_ewn_4ro</code> 臧荼（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 臧荼 | [《史記・樊酈滕灌列傳》][1724] | [JSON](xaa_ewn_4ro.json) |
| `A` | 衍（臧荼子） | [《史記・韓信盧綰列傳》][1722] | [JSON](xaa_ewn_4ro_A.json) |

</details>

<details><summary><code>xam_sxa_6bh</code> 來成（9 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 來成 | [《北史・段文振 來護兒 樊子蓋 周羅睺 周法尚 衞玄 劉權 李景 薛世雄》][42] | [JSON](xam_sxa_6bh.json) |
| `A` | 來嶷 | [《北史・段文振 來護兒 樊子蓋 周羅睺 周法尚 衞玄 劉權 李景 薛世雄》][42] | [JSON](xam_sxa_6bh_A.json) |
| `AA` | 來法敏 | [《北史・段文振 來護兒 樊子蓋 周羅睺 周法尚 衞玄 劉權 李景 薛世雄》][42] | [JSON](xam_sxa_6bh_AA.json) |
| `AAA` | 來護兒 | [《北史・段文振 來護兒 樊子蓋 周羅睺 周法尚 衞玄 劉權 李景 薛世雄》][42] | [JSON](xam_sxa_6bh_AAA.json) |
| `AAAA` | 來濟 | [《舊唐書・列傳第三十: 褚遂良 韓瑗 來濟 上官儀》][750] | [JSON](xam_sxa_6bh_AAAA.json) |
| `AAAB` | 來整 | [《北史・段文振 來護兒 樊子蓋 周羅睺 周法尚 衞玄 劉權 李景 薛世雄》][42] | [JSON](xam_sxa_6bh_AAAB.json) |
| `AAAC` | 來弘 | [《北史・段文振 來護兒 樊子蓋 周羅睺 周法尚 衞玄 劉權 李景 薛世雄》][42] | [JSON](xam_sxa_6bh_AAAC.json) |
| `AAAD` | 來恆 | [《北史・段文振 來護兒 樊子蓋 周羅睺 周法尚 衞玄 劉權 李景 薛世雄》][42]、[《新唐書・長孫無忌　褚遂良　韓瑗　來濟　李義琰　上官儀》][2245] | [JSON](xam_sxa_6bh_AAAD.json) |
| `AAAE` | 來楷 | [《北史・段文振 來護兒 樊子蓋 周羅睺 周法尚 衞玄 劉權 李景 薛世雄》][42] | [JSON](xam_sxa_6bh_AAAE.json) |

</details>

<details><summary><code>xcd_q7u_wyq</code> 張麒（彭城恭靖侯）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張麒（彭城恭靖侯） | [《明史・后妃一》][926] | [JSON](xcd_q7u_wyq.json) |
| `A` | 張氏（明誠孝昭皇后） | [《明史・本紀第九 宣宗》][914]、[《明史・后妃一》][926] | [JSON](xcd_q7u_wyq_A.json) |

</details>

<details><summary><code>xd8_uww_5ok</code> 蕭何（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蕭何 | [《史記・蕭相國世家》][1682] | [JSON](xd8_uww_5ok.json) |
| `*A` | 系（蕭何孫） | [《史記・孝景本紀》][1657] | [JSON](xd8_uww_5ok_%2AA.json) |

</details>

<details><summary><code>xds_n9o_kdt</code> 趙俊〔晉中護軍、卷五十九作趙浚〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 趙俊〔晉中護軍、卷五十九作趙浚〕 | [《晉書・愍懷太子》][373]、[《晉書・陸機 陸雲》][381]、[《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][444]、[《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][458]、[《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][472] | [JSON](xds_n9o_kdt.json) |
| `A` | 趙驤〔成都王穎將〕 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][447] | [JSON](xds_n9o_kdt_A.json) |

</details>

<details><summary><code>xgd_r31_cmr</code> 崔杼（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 崔杼 | [《史記・齊太公世家》][1661] | [JSON](xgd_r31_cmr.json) |
| `A` | 成（崔杼子） | [《史記・齊太公世家》][1661] | [JSON](xgd_r31_cmr_A.json) |
| `B` | 彊（崔杼子） | [《史記・齊太公世家》][1661] | [JSON](xgd_r31_cmr_B.json) |
| `C` | 明（崔杼子） | [《史記・齊太公世家》][1661] | [JSON](xgd_r31_cmr_C.json) |

</details>

<details><summary><code>xgx_g4a_c28</code> 趙兼（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 趙兼 | [《史記・孝文本紀》][1656]、[《史記・淮南衡山列傳》][1747]、[《史記・酷吏列傳》][1751]、[《史記・惠景間侯者年表》][2346] | [JSON](xgx_g4a_c28.json) |
| `A` | 周陽由 | [《史記・酷吏列傳》][1751] | [JSON](xgx_g4a_c28_A.json) |

</details>

<details><summary><code>xke_dj3_6ba</code> 褚䂮（29 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 褚䂮 | [《晉書・王沈 荀顗 荀勖 馮紞》][329]、[《晉書・外戚》][650] | [JSON](xke_dj3_6ba.json) |
| `A` | 褚洽 | [《新唐書・宰相世系二下》][2225] | [JSON](xke_dj3_6ba_A.json) |
| `AA` | 褚裒 | [《晉書・外戚》][650] | [JSON](xke_dj3_6ba_AA.json) |
| `AAA` | 褚歆 | [《晉書・外戚》][650] | [JSON](xke_dj3_6ba_AAA.json) |
| `AAAA` | 褚爽 | [《晉書・外戚》][651] | [JSON](xke_dj3_6ba_AAAA.json) |
| `AAAAA` | 褚秀之 | [《晉書・外戚》][651]、[《南齊書・褚淵 淵弟澄 徐嗣 王儉》][981]、[《南齊書・王琨 張岱 褚炫 何戢 王延之 阮韜》][1000]、[《南齊書・江斆 何昌㝢 謝𤅢 王思遠》][1080]、[《南史・褚裕之》][1351]、[《宋書・庾悅 王誕 謝景仁 袁湛 褚叔度》][2013]、[《宋書・庾悅 王誕 謝景仁 袁湛 褚叔度》][2014] | [JSON](xke_dj3_6ba_AAAAA.json) |
| `AAAAAA` | 褚法顯（鄱陽太守） | [《南齊書・王琨 張岱 褚炫 何戢 王延之 阮韜》][1000]、[《南史・褚裕之》][1352] | [JSON](xke_dj3_6ba_AAAAAA.json) |
| `AAAAAAA` | 褚炤（字彥宣） | [《南齊書・王琨 張岱 褚炫 何戢 王延之 阮韜》][1001]、[《南史・褚裕之》][1352] | [JSON](xke_dj3_6ba_AAAAAAA.json) |
| `AAAAAAB` | 褚炫〔天子四友〕 | [《南齊書・王琨 張岱 褚炫 何戢 王延之 阮韜》][1000] | [JSON](xke_dj3_6ba_AAAAAAB.json) |
| `AAAAAABA` | 褚澐 | [《陳書・文學》][115]、[《舊唐書・列傳第二十二: 虞世南 李百藥 褚亮》][739] | [JSON](xke_dj3_6ba_AAAAAABA.json) |
| `AAAAAABAA` | 褚蒙 | [《陳書・文學》][115]、[《舊唐書・列傳第二十二: 虞世南 李百藥 褚亮》][739] | [JSON](xke_dj3_6ba_AAAAAABAA.json) |
| `AAAAAABAAA` | 褚玠 | [《陳書・文學》][115] | [JSON](xke_dj3_6ba_AAAAAABAAA.json) |
| `AAAAAABAAAA` | 褚亮 | [《舊唐書・列傳第二十二: 虞世南 李百藥 褚亮》][739] | [JSON](xke_dj3_6ba_AAAAAABAAAA.json) |
| `AAAAAABAAAAA` | 褚遂賢 | [《舊唐書・列傳第二十二: 虞世南 李百藥 褚亮》][739] | [JSON](xke_dj3_6ba_AAAAAABAAAAA.json) |
| `AAAAAABAAAAB` | 褚遂良 | [《新唐書・長孫無忌　褚遂良　韓瑗　來濟　李義琰　上官儀》][2245] | [JSON](xke_dj3_6ba_AAAAAABAAAAB.json) |
| `AAAAAABAAAABA` | 褚彥甫 | [《新唐書・長孫無忌　褚遂良　韓瑗　來濟　李義琰　上官儀》][2245] | [JSON](xke_dj3_6ba_AAAAAABAAAABA.json) |
| `AAAAAABAAAABB` | 褚彥沖 | [《新唐書・長孫無忌　褚遂良　韓瑗　來濟　李義琰　上官儀》][2245] | [JSON](xke_dj3_6ba_AAAAAABAAAABB.json) |
| `AAAAAB` | 褚氏（褚秀之女，江湛舊配） | [《南齊書・江斆 何昌㝢 謝𤅢 王思遠》][1080] | [JSON](xke_dj3_6ba_AAAAAB.json) |
| `AAAAB` | 褚炎之 | [《晉書・外戚》][651] | [JSON](xke_dj3_6ba_AAAAB.json) |
| `AAAAC` | 褚喻之 | [《南史・褚裕之》][1350]、[《宋書・庾悅 王誕 謝景仁 袁湛 褚叔度》][2012] | [JSON](xke_dj3_6ba_AAAAC.json) |
| `AAAACA` | 褚寂之（褚叔度第二子） | [《南史・褚裕之》][1350]、[《宋書・庾悅 王誕 謝景仁 袁湛 褚叔度》][2012] | [JSON](xke_dj3_6ba_AAAACA.json) |
| `AAAACAA` | 褚曖（褚寂之子） | [《南史・王誕　王華　王惠　王彧》][1317]、[《南史・褚裕之》][1350]、[《宋書・庾悅 王誕 謝景仁 袁湛 褚叔度》][2012] | [JSON](xke_dj3_6ba_AAAACAA.json) |
| `AAAAD` | 褚靈媛 | [《晉書・后妃下》][310] | [JSON](xke_dj3_6ba_AAAAD.json) |
| `AAAAE` | 褚淡之（字仲源） | [《宋書・庾悅 王誕 謝景仁 袁湛 褚叔度》][2014] | [JSON](xke_dj3_6ba_AAAAE.json) |
| `AAB` | 褚蒜子 | [《晉書・后妃下》][311] | [JSON](xke_dj3_6ba_AAB.json) |
| `B` | 褚頠 | [《新唐書・宰相世系二下》][2225] | [JSON](xke_dj3_6ba_B.json) |
| `C` | 褚說 | [《新唐書・宰相世系二下》][2225] | [JSON](xke_dj3_6ba_C.json) |
| `D` | 褚裕 | [《新唐書・宰相世系二下》][2225] | [JSON](xke_dj3_6ba_D.json) |
| `E` | 褚祥 | [《新唐書・宰相世系二下》][2225] | [JSON](xke_dj3_6ba_E.json) |

</details>

<details><summary><code>xml_q9d_qco</code> 胡廣〔胡奮兄、字宣祖〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 胡廣〔胡奮兄、字宣祖〕 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][403] | [JSON](xml_q9d_qco.json) |
| `A` | 胡喜〔胡廣子、字林甫〕 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][403] | [JSON](xml_q9d_qco_A.json) |

</details>

<details><summary><code>xms_rnf_fpk</code> 何洪（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 何洪 | [《三國志・妃嬪傳》][1520] | [JSON](xms_rnf_fpk.json) |
| `A` | 何邈 | [《三國志・妃嬪傳》][1520] | [JSON](xms_rnf_fpk_A.json) |

</details>

<details><summary><code>xnh_uji_ecj</code> 高悝（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 高悝 | [《晉書・周浚 成公簡 苟晞 華軼 劉喬》][476] | [JSON](xnh_uji_ecj.json) |
| `A` | 高崧 | [《晉書・孫惠 熊遠 王鑒 陳頵 高崧》][588] | [JSON](xnh_uji_ecj_A.json) |
| `AA` | 高耆 | [《晉書・孫惠 熊遠 王鑒 陳頵 高崧》][588] | [JSON](xnh_uji_ecj_AA.json) |

</details>

<details><summary><code>xny_prn_zyi</code> 酈商（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 酈商 | [《史記・樊酈滕灌列傳》][1724] | [JSON](xny_prn_zyi.json) |
| `A` | 酈寄 | [《史記・樊酈滕灌列傳》][1724] | [JSON](xny_prn_zyi_A.json) |
| `B` | 酈堅 | [《史記・樊酈滕灌列傳》][1724] | [JSON](xny_prn_zyi_B.json) |
| `BA` | 酈遂成 | [《史記・樊酈滕灌列傳》][1724] | [JSON](xny_prn_zyi_BA.json) |
| `BAA` | 酈世宗 | [《史記・樊酈滕灌列傳》][1724] | [JSON](xny_prn_zyi_BAA.json) |
| `BAAA` | 酈終根 | [《史記・樊酈滕灌列傳》][1724] | [JSON](xny_prn_zyi_BAAA.json) |

</details>

<details><summary><code>xrt_zof_cbt</code> 和（衛武公）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 和（衛武公） | [《史記・衛康叔世家》][1666] | [JSON](xrt_zof_cbt.json) |
| `A` | 揚（衛莊公） | [《史記・衛康叔世家》][1666] | [JSON](xrt_zof_cbt_A.json) |
| `AA` | 州吁（衛君） | [《史記・衛康叔世家》][1666] | [JSON](xrt_zof_cbt_AA.json) |
| `AB` | 完（衛桓公） | [《史記・衛康叔世家》][1666] | [JSON](xrt_zof_cbt_AB.json) |

</details>

<details><summary><code>xse_vcr_aju</code> 姚萇（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 姚萇 | [《晉書・溫嶠 郗鑒》][552] | [JSON](xse_vcr_aju.json) |
| `A` | 姚興 | [《魏書・崔浩》][2190] | [JSON](xse_vcr_aju_A.json) |
| `AA` | 姚興所獻女〔未名〕 | [《魏書・崔浩》][2190] | [JSON](xse_vcr_aju_AA.json) |

</details>

<details><summary><code>xt5_pzf_pyb</code> 周異（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 周異 | [《三國志・周瑜魯肅呂蒙傳》][1569] | [JSON](xt5_pzf_pyb.json) |
| `A` | 周瑜 | [《三國志・周瑜魯肅呂蒙傳》][1569] | [JSON](xt5_pzf_pyb_A.json) |
| `AA` | 周氏〔周瑜女、孫登妃〕 | [《三國志・張嚴程闞薛傳》][1557]、[《三國志・周瑜魯肅呂蒙傳》][1569] | [JSON](xt5_pzf_pyb_AA.json) |
| `AB` | 周胤 | [《三國志・周瑜魯肅呂蒙傳》][1569] | [JSON](xt5_pzf_pyb_AB.json) |
| `AC` | 周循 | [《三國志・周瑜魯肅呂蒙傳》][1569] | [JSON](xt5_pzf_pyb_AC.json) |

</details>

<details><summary><code>xtk_38i_cg1</code> 沈穆夫（沈田子、沈林子父）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 沈穆夫（沈田子、沈林子父） | [《南史・沈約　范雲》][1405] | [JSON](xtk_38i_cg1.json) |
| `A` | 沈田子（字敬光） | [《南史・沈約　范雲》][1405]、[《宋書・趙倫之 王懿 張邵》][1910]、[《宋書・朱齡石 毛脩之 傅弘之》][1944]、[《宋書・孫處 蒯恩 劉鍾 虞丘進》][1971] | [JSON](xtk_38i_cg1_A.json) |
| `B` | 沈林子 | [《南史・王懿　到彥之　垣護之　張興世》][1342]、[《南史・沈約　范雲》][1405]、[《宋書・趙倫之 王懿 張邵》][1897]、[《宋書・趙倫之 王懿 張邵》][1896] | [JSON](xtk_38i_cg1_B.json) |

</details>

<details><summary><code>xxh_xtr_3f9</code> 袁豹（12 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 袁豹 | [《宋書・庾悅 王誕 謝景仁 袁湛 褚叔度》][2019] | [JSON](xxh_xtr_3f9.json) |
| `A` | 袁洵 | [《梁書・袁昂 子君正》][868]、[《南齊書・袁彖 孔稚珪 劉繪》][1115]、[《南齊書・袁彖 孔稚珪 劉繪》][1116]、[《宋書・庾悅 王誕 謝景仁 袁湛 褚叔度》][2019] | [JSON](xxh_xtr_3f9_A.json) |
| `AA` | 袁顗 | [《南齊書・袁彖 孔稚珪 劉繪》][1116]、[《宋書・胡藩 劉康祖 垣護之 張興世》][2008] | [JSON](xxh_xtr_3f9_AA.json) |
| `AAA` | 袁昂〔吳郡不降梁〕 | [《南史・王曇首》][1287] | [JSON](xxh_xtr_3f9_AAA.json) |
| `AAAA` | 袁君正（梁吳郡太守，字世忠） | [《南史・袁湛》][1347] | [JSON](xxh_xtr_3f9_AAAA.json) |
| `AAAAA` | 袁樞（陳尚書左僕射，字踐言） | [《陳書・列傳第十一: 王沖 王通 袁敬》][90] | [JSON](xxh_xtr_3f9_AAAAA.json) |
| `AAAAB` | 袁憲 | [《陳書・列傳第十八: 周弘正 袁憲》][103] | [JSON](xxh_xtr_3f9_AAAAB.json) |
| `AAAB` | 袁敬（陳左光祿大夫，字子恭） | [《陳書・列傳第十一: 王沖 王通 袁敬》][89] | [JSON](xxh_xtr_3f9_AAAB.json) |
| `AAABA` | 袁元友（袁敬子） | [《陳書・列傳第十一: 王沖 王通 袁敬》][89] | [JSON](xxh_xtr_3f9_AAABA.json) |
| `AB` | 袁覬 | [《南齊書・袁彖 孔稚珪 劉繪》][1116] | [JSON](xxh_xtr_3f9_AB.json) |
| `ABA` | 袁氏（竟陵王子良妃） | [《南齊書・皇后》][972]、[《南齊書・皇后》][971]、[《南齊書・武十七王》][1037]、[《南齊書・武十七王》][1045]、[《南史・后妃上》][1186]、[《南史・后妃上》][1187] | [JSON](xxh_xtr_3f9_ABA.json) |
| `ABB` | 袁彖 | [《南齊書・袁彖 孔稚珪 劉繪》][1116] | [JSON](xxh_xtr_3f9_ABB.json) |

</details>

<details><summary><code>y0c_hok_598</code> 李同父未名（平原君虞卿列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李同父未名 | [《史記・平原君虞卿列傳》][1705] | [JSON](y0c_hok_598.json) |
| `A` | 李同 | [《史記・平原君虞卿列傳》][1705] | [JSON](y0c_hok_598_A.json) |

</details>

<details><summary><code>y25_wte_uho</code> 烏雅威武（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 烏雅威武 | [《清史稿・卷214》][1446] | [JSON](y25_wte_uho.json) |
| `A` | 烏雅氏（清孝恭仁皇后） | [《清史稿・卷214》][1446] | [JSON](y25_wte_uho_A.json) |

</details>

<details><summary><code>y3i_rsz_brn</code> 韓厥（14 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 韓厥 | [《史記・韓世家》][1674] | [JSON](y3i_rsz_brn.json) |
| `A` | 韓宣子 | [《史記・韓世家》][1674] | [JSON](y3i_rsz_brn_A.json) |
| `AA` | 韓貞子 | [《史記・韓世家》][1674] | [JSON](y3i_rsz_brn_AA.json) |
| `AAA` | 韓簡子 | [《史記・韓世家》][1674] | [JSON](y3i_rsz_brn_AAA.json) |
| `AAAA` | 韓莊子 | [《史記・韓世家》][1674] | [JSON](y3i_rsz_brn_AAAA.json) |
| `AAAAA` | 韓康子 | [《史記・韓世家》][1674] | [JSON](y3i_rsz_brn_AAAAA.json) |
| `AAAAAA` | 武子 | [《史記・韓世家》][1674] | [JSON](y3i_rsz_brn_AAAAAA.json) |
| `AAAAAAA` | 虔 | [《史記・韓世家》][1674] | [JSON](y3i_rsz_brn_AAAAAAA.json) |
| `AAAAAAAA` | 取 | [《史記・韓世家》][1674] | [JSON](y3i_rsz_brn_AAAAAAAA.json) |
| `AAAAAAAAA` | 韓文侯 | [《史記・韓世家》][1674] | [JSON](y3i_rsz_brn_AAAAAAAAA.json) |
| `AAAAAAAAAA` | 韓哀侯 | [《史記・韓世家》][1674] | [JSON](y3i_rsz_brn_AAAAAAAAAA.json) |
| `AAAAAAAAAAA` | 韓懿侯 | [《史記・韓世家》][1674] | [JSON](y3i_rsz_brn_AAAAAAAAAAA.json) |
| `AAAAAAAAAAAA` | 韓昭侯 | [《史記・韓世家》][1674] | [JSON](y3i_rsz_brn_AAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAA` | 宣惠王 | [《史記・韓世家》][1674] | [JSON](y3i_rsz_brn_AAAAAAAAAAAAA.json) |

</details>

<details><summary><code>y3u_i0l_ztj</code> 韓宣王（趙世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 韓宣王 | [《史記・趙世家》][1672] | [JSON](y3u_i0l_ztj.json) |
| `A` | 倉 | [《史記・趙世家》][1672] | [JSON](y3u_i0l_ztj_A.json) |

</details>

<details><summary><code>y4i_pjk_4gn</code> 季歷（47 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 季歷 | [《史記・周本紀》][1650] | [JSON](y4i_pjk_4gn.json) |
| `A` | 西伯昌 | [《史記・周本紀》][1650] | [JSON](y4i_pjk_4gn_A.json) |
| `AA` | 周武王 | [《史記・周本紀》][1650] | [JSON](y4i_pjk_4gn_AA.json) |
| `AAA` | 晉唐叔 | [《史記・晉世家》][1668] | [JSON](y4i_pjk_4gn_AAA.json) |
| `AAAA` | 燮（晉侯） | [《史記・晉世家》][1668] | [JSON](y4i_pjk_4gn_AAAA.json) |
| `AAAAA` | 寧族（晉武侯） | [《史記・晉世家》][1668] | [JSON](y4i_pjk_4gn_AAAAA.json) |
| `AAAAAA` | 服人（晉成侯） | [《史記・晉世家》][1668] | [JSON](y4i_pjk_4gn_AAAAAA.json) |
| `AAAAAAA` | 福（晉厲侯） | [《史記・晉世家》][1668] | [JSON](y4i_pjk_4gn_AAAAAAA.json) |
| `AAAAAAAA` | 宜臼（晉靖侯） | [《史記・晉世家》][1668] | [JSON](y4i_pjk_4gn_AAAAAAAA.json) |
| `AAAAAAAA*A` | 欒賓（靖侯庶孫） | [《史記・晉世家》][1668] | [JSON](y4i_pjk_4gn_AAAAAAAA%2AA.json) |
| `AB` | 管叔 | [《史記・管蔡世家》][1664] | [JSON](y4i_pjk_4gn_AB.json) |
| `AC` | 蔡叔 | [《史記・管蔡世家》][1664] | [JSON](y4i_pjk_4gn_AC.json) |
| `ACA` | 胡（蔡仲） | [《史記・管蔡世家》][1664] | [JSON](y4i_pjk_4gn_ACA.json) |
| `ACAA` | 荒（蔡伯） | [《史記・管蔡世家》][1664] | [JSON](y4i_pjk_4gn_ACAA.json) |
| `ACAAA` | 宮侯（蔡君） | [《史記・管蔡世家》][1664] | [JSON](y4i_pjk_4gn_ACAAA.json) |
| `ACAAAA` | 厲侯（蔡君） | [《史記・管蔡世家》][1664] | [JSON](y4i_pjk_4gn_ACAAAA.json) |
| `ACAAAAA` | 武侯（蔡君） | [《史記・管蔡世家》][1664] | [JSON](y4i_pjk_4gn_ACAAAAA.json) |
| `ACAAAAAA` | 夷侯（蔡君） | [《史記・管蔡世家》][1664] | [JSON](y4i_pjk_4gn_ACAAAAAA.json) |
| `ACAAAAAAA` | 所事（蔡釐侯） | [《史記・管蔡世家》][1664] | [JSON](y4i_pjk_4gn_ACAAAAAAA.json) |
| `ACAAAAAAAA` | 興（蔡共侯） | [《史記・管蔡世家》][1664] | [JSON](y4i_pjk_4gn_ACAAAAAAAA.json) |
| `ACAAAAAAAAA` | 戴侯（蔡君） | [《史記・管蔡世家》][1664] | [JSON](y4i_pjk_4gn_ACAAAAAAAAA.json) |
| `ACAAAAAAAAAA` | 措父（蔡宣侯） | [《史記・管蔡世家》][1664] | [JSON](y4i_pjk_4gn_ACAAAAAAAAAA.json) |
| `ACAAAAAAAAAAA` | 封人（蔡桓侯） | [《史記・管蔡世家》][1664] | [JSON](y4i_pjk_4gn_ACAAAAAAAAAAA.json) |
| `AD` | 周公 | [《史記・魯周公世家》][1662] | [JSON](y4i_pjk_4gn_AD.json) |
| `ADA` | 伯禽 | [《史記・魯周公世家》][1662] | [JSON](y4i_pjk_4gn_ADA.json) |
| `ADAA` | 酋（魯考公） | [《史記・魯周公世家》][1662]、[《史記・三代世表》][2340] | [JSON](y4i_pjk_4gn_ADAA.json) |
| `AE` | 衛康叔封 | [《史記・衛康叔世家》][1666] | [JSON](y4i_pjk_4gn_AE.json) |
| `AEA` | 康伯（衛康叔子） | [《史記・衛康叔世家》][1666] | [JSON](y4i_pjk_4gn_AEA.json) |
| `AEAA` | 考伯（衛君） | [《史記・衛康叔世家》][1666] | [JSON](y4i_pjk_4gn_AEAA.json) |
| `AEAAA` | 嗣伯（衛君） | [《史記・衛康叔世家》][1666] | [JSON](y4i_pjk_4gn_AEAAA.json) |
| `AEAAAA` | 偼伯（衛君） | [《史記・衛康叔世家》][1666] | [JSON](y4i_pjk_4gn_AEAAAA.json) |
| `AEAAAAA` | 靖伯（衛君） | [《史記・衛康叔世家》][1666] | [JSON](y4i_pjk_4gn_AEAAAAA.json) |
| `AEAAAAAA` | 貞伯（衛君） | [《史記・衛康叔世家》][1666] | [JSON](y4i_pjk_4gn_AEAAAAAA.json) |
| `AEAAAAAAA` | 頃侯（衛君） | [《史記・衛康叔世家》][1666] | [JSON](y4i_pjk_4gn_AEAAAAAAA.json) |
| `AEAAAAAAAA` | 釐侯（衛君） | [《史記・衛康叔世家》][1666] | [JSON](y4i_pjk_4gn_AEAAAAAAAA.json) |
| `AF` | 伯邑考（文王長子） | [《史記・管蔡世家》][1664] | [JSON](y4i_pjk_4gn_AF.json) |
| `AG` | 曹叔振鐸 | [《史記・管蔡世家》][1664] | [JSON](y4i_pjk_4gn_AG.json) |
| `AGA` | 脾（曹太伯） | [《史記・管蔡世家》][1664] | [JSON](y4i_pjk_4gn_AGA.json) |
| `AGAA` | 平（曹仲君） | [《史記・管蔡世家》][1664] | [JSON](y4i_pjk_4gn_AGAA.json) |
| `AGAAA` | 侯（曹宮伯） | [《史記・管蔡世家》][1664] | [JSON](y4i_pjk_4gn_AGAAA.json) |
| `AGAAAA` | 云（曹孝伯） | [《史記・管蔡世家》][1664] | [JSON](y4i_pjk_4gn_AGAAAA.json) |
| `AGAAAAA` | 喜（曹夷伯） | [《史記・管蔡世家》][1664] | [JSON](y4i_pjk_4gn_AGAAAAA.json) |
| `AH` | 成叔武（文王子） | [《史記・管蔡世家》][1664] | [JSON](y4i_pjk_4gn_AH.json) |
| `AI` | 霍叔處（文王子） | [《史記・管蔡世家》][1664] | [JSON](y4i_pjk_4gn_AI.json) |
| `AJ` | 冉季載（文王少子） | [《史記・管蔡世家》][1664] | [JSON](y4i_pjk_4gn_AJ.json) |
| `B` | 虢叔 | [《史記・秦本紀》][1651]、[《史記・晉世家》][1668] | [JSON](y4i_pjk_4gn_B.json) |
| `C` | 虢仲（王季子） | [《史記・晉世家》][1668] | [JSON](y4i_pjk_4gn_C.json) |

</details>

<details><summary><code>y4x_cmp_976</code> 孫靜（18 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫靜 | [《三國志・宗室傳》][1536] | [JSON](y4x_cmp_976.json) |
| `A` | 孫瑜 | [《三國志・宗室傳》][1540] | [JSON](y4x_cmp_976_A.json) |
| `AA` | 孫彌〔孫瑜子〕 | [《三國志・宗室傳》][1540] | [JSON](y4x_cmp_976_AA.json) |
| `AB` | 孫熙〔孫瑜子〕 | [《三國志・宗室傳》][1540] | [JSON](y4x_cmp_976_AB.json) |
| `AC` | 孫耀 | [《三國志・宗室傳》][1540] | [JSON](y4x_cmp_976_AC.json) |
| `AD` | 孫曼 | [《三國志・宗室傳》][1540] | [JSON](y4x_cmp_976_AD.json) |
| `AE` | 孫紘 | [《三國志・宗室傳》][1540] | [JSON](y4x_cmp_976_AE.json) |
| `B` | 孫皎 | [《三國志・宗室傳》][1535] | [JSON](y4x_cmp_976_B.json) |
| `BA` | 孫胤 | [《三國志・宗室傳》][1535] | [JSON](y4x_cmp_976_BA.json) |
| `C` | 孫奐 | [《三國志・宗室傳》][1534] | [JSON](y4x_cmp_976_C.json) |
| `CA` | 孫承 | [《三國志・宗室傳》][1534] | [JSON](y4x_cmp_976_CA.json) |
| `D` | 孫謙〔孫靜子〕 | [《三國志・宗室傳》][1536] | [JSON](y4x_cmp_976_D.json) |
| `E` | 孫暠 | [《三國志・虞陸張駱陸吾朱傳》][1600] | [JSON](y4x_cmp_976_E.json) |
| `EA` | 孫綽〔孫暠子、孫綝父〕 | [《三國志・宗室傳》][1536] | [JSON](y4x_cmp_976_EA.json) |
| `EAA` | 孫綝 | [《三國志・諸葛滕二孫濮陽傳》][1636] | [JSON](y4x_cmp_976_EAA.json) |
| `EB` | 孫超 | [《三國志・宗室傳》][1536] | [JSON](y4x_cmp_976_EB.json) |
| `EC` | 孫恭 | [《三國志・宗室傳》][1536]、[《三國志・諸葛滕二孫濮陽傳》][1637] | [JSON](y4x_cmp_976_EC.json) |
| `ECA` | 孫峻 | [《三國志・諸葛滕二孫濮陽傳》][1639] | [JSON](y4x_cmp_976_ECA.json) |

</details>

<details><summary><code>y5t_2r6_3d5</code> 祖武（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 祖武 | [《晉書・劉琨 祖逖》][490] | [JSON](y5t_2r6_3d5.json) |
| `A` | 祖逖〔玄將投赴者〕 | [《晉書・劉琨 祖逖》][490] | [JSON](y5t_2r6_3d5_A.json) |

</details>

<details><summary><code>y6r_89b_6ft</code> 王接〔河東猗氏，字祖遊〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王接〔河東猗氏，字祖遊〕 | [《晉書・皇甫謐 摯虞 束皙 王接》][363] | [JSON](y6r_89b_6ft.json) |
| `A` | 王愆期〔本紀來源局部〕 | [《晉書・溫嶠 郗鑒》][547] | [JSON](y6r_89b_6ft_A.json) |

</details>

<details><summary><code>y73_ysx_y5x</code> 王牢（王玄謨祖）（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王牢（王玄謨祖） | [《宋書・朱脩之 宗愨 王玄謨》][2055] | [JSON](y73_ysx_y5x.json) |
| `A` | 王秀（王玄謨父） | [《宋書・朱脩之 宗愨 王玄謨》][2055] | [JSON](y73_ysx_y5x_A.json) |
| `AA` | 王玄謨 | [《宋書・朱脩之 宗愨 王玄謨》][2055] | [JSON](y73_ysx_y5x_AA.json) |
| `AAA` | 王深（王玄謨子） | [《南史・王鎮惡　朱齡石　毛脩之　傅弘之　朱脩之　王玄謨》][1230]、[《宋書・朱脩之 宗愨 王玄謨》][2054] | [JSON](y73_ysx_y5x_AAA.json) |
| `AAAA` | 王繢（王深子，王玄謨孫） | [《南史・王鎮惡　朱齡石　毛脩之　傅弘之　朱脩之　王玄謨》][1230]、[《宋書・朱脩之 宗愨 王玄謨》][2054] | [JSON](y73_ysx_y5x_AAAA.json) |
| `AAB` | 王寬（王玄謨子） | [《南齊書・劉懷珍 李安民 王玄載》][989] | [JSON](y73_ysx_y5x_AAB.json) |
| `AAC` | 王瞻（字明遠，一字叔鸞，王玄謨子） | [《南史・王鎮惡　朱齡石　毛脩之　傅弘之　朱脩之　王玄謨》][1234] | [JSON](y73_ysx_y5x_AAC.json) |

</details>

<details><summary><code>y97_huh_vuz</code> 秦襄公（34 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 秦襄公 | [《史記・秦本紀》][1651] | [JSON](y97_huh_vuz.json) |
| `A` | 秦文公 | [《史記・秦本紀》][1651] | [JSON](y97_huh_vuz_A.json) |
| `AA` | 靜公（卷末世系） | [《史記・秦始皇本紀》][1652] | [JSON](y97_huh_vuz_AA.json) |
| `AAA` | 憲公（卷末世系） | [《史記・秦始皇本紀》][1652] | [JSON](y97_huh_vuz_AAA.json) |
| `AAAA` | 秦德公 | [《史記・秦本紀》][1651] | [JSON](y97_huh_vuz_AAAA.json) |
| `AAAAA` | 秦穆公 | [《史記・秦本紀》][1651] | [JSON](y97_huh_vuz_AAAAA.json) |
| `AAAAAA` | 秦康公 | [《史記・秦本紀》][1651] | [JSON](y97_huh_vuz_AAAAAA.json) |
| `AAAAAAA` | 秦共公 | [《史記・秦本紀》][1651] | [JSON](y97_huh_vuz_AAAAAAA.json) |
| `AAAAAAAA` | 秦桓公 | [《史記・秦本紀》][1651] | [JSON](y97_huh_vuz_AAAAAAAA.json) |
| `AAAAAAAAA` | 秦景公 | [《史記・秦本紀》][1651] | [JSON](y97_huh_vuz_AAAAAAAAA.json) |
| `AAAAAAAAAA` | 秦哀公 | [《史記・秦本紀》][1651] | [JSON](y97_huh_vuz_AAAAAAAAAA.json) |
| `AAAAAAAAAAA` | 秦夷公 | [《史記・秦本紀》][1651] | [JSON](y97_huh_vuz_AAAAAAAAAAA.json) |
| `AAAAAAAAAAAA` | 秦惠公（夷公子） | [《史記・秦本紀》][1651] | [JSON](y97_huh_vuz_AAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAA` | 秦悼公 | [《史記・秦本紀》][1651]、[《史記・秦始皇本紀》][1652] | [JSON](y97_huh_vuz_AAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAA` | 秦厲共公 | [《史記・秦本紀》][1651] | [JSON](y97_huh_vuz_AAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAA` | 秦躁公 | [《史記・秦本紀》][1651] | [JSON](y97_huh_vuz_AAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAB` | 剌龔公（本文字形） | [《史記・秦始皇本紀》][1652] | [JSON](y97_huh_vuz_AAAAAAAAAAAAAB.json) |
| `AAAAAAAAAAAAABA` | 秦懷公 | [《史記・秦本紀》][1651] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABA.json) |
| `AAAAAAAAAAAAABAA` | 昭子（秦懷公太子） | [《史記・秦本紀》][1651] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABAA.json) |
| `AAAAAAAAAAAAABAAA` | 秦靈公 | [《史記・秦本紀》][1651] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABAAA.json) |
| `AAAAAAAAAAAAABAAAA` | 秦獻公 | [《史記・秦本紀》][1651] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABAAAA.json) |
| `AAAAAAAAAAAAABAAAAA` | 秦孝公 | [《史記・商君列傳》][1697] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABAAAAA.json) |
| `AAAAAAAAAAAAABAAAAAA` | 秦惠王 | [《史記・張儀列傳》][1699] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABAAAAAA.json) |
| `AAAAAAAAAAAAABAAAAAAA` | 秦武王 | [《史記・樗里子甘茂列傳》][1700] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABAAAAAAA.json) |
| `AAAAAAAAAAAAABAAAAAAB` | 秦惠王女（燕太子婦） | [《史記・燕召公世家》][1663] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABAAAAAAB.json) |
| `AAAAAAAAAAAAABAB` | 秦簡公 | [《史記・秦本紀》][1651] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABAB.json) |
| `AAAAAAAAAAAAABABA` | 秦惠公（簡公子） | [《史記・秦本紀》][1651] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABABA.json) |
| `AAAAAAAAAAAAABABAA` | 出子（秦惠公子） | [《史記・秦本紀》][1651] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABABAA.json) |
| `AAAAAAAAAB` | 畢公（秦卷末世系） | [《史記・秦始皇本紀》][1652] | [JSON](y97_huh_vuz_AAAAAAAAAB.json) |
| `AAAAB` | 秦宣公 | [《史記・秦本紀》][1651] | [JSON](y97_huh_vuz_AAAAB.json) |
| `AAAAC` | 秦成公 | [《史記・秦本紀》][1651] | [JSON](y97_huh_vuz_AAAAC.json) |
| `AAAB` | 秦武公 | [《史記・秦本紀》][1651] | [JSON](y97_huh_vuz_AAAB.json) |
| `AAABA` | 白（秦武公子） | [《史記・秦本紀》][1651] | [JSON](y97_huh_vuz_AAABA.json) |
| `AAAC` | 出子 | [《史記・秦本紀》][1651] | [JSON](y97_huh_vuz_AAAC.json) |

</details>

<details><summary><code>yaj_2vc_98w</code> 吳廣（趙世家娃嬴父候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 吳廣 | [《史記・趙世家》][1672]、[《史記・六國年表》][2342] | [JSON](yaj_2vc_98w.json) |
| `A` | 娃嬴 | [《史記・趙世家》][1672] | [JSON](yaj_2vc_98w_A.json) |

</details>

<details><summary><code>yay_w6f_lis</code> 渾邪（公孫賀父）（衛將軍驃騎列傳候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 渾邪（公孫賀父） | [《史記・衛將軍驃騎列傳》][1740] | [JSON](yay_w6f_lis.json) |
| `A` | 公孫賀 | [《史記・衛將軍驃騎列傳》][1740] | [JSON](yay_w6f_lis_A.json) |
| `AA` | 敬聲（公孫賀子） | [《史記・衛將軍驃騎列傳》][1740] | [JSON](yay_w6f_lis_AA.json) |

</details>

<details><summary><code>yb5_wmb_8wy</code> 奇渥溫海山（元武宗）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 奇渥溫海山（元武宗） | [《元史・本紀第二十二: 武宗一》][2260]、[《元史・本紀第三十一: 明宗》][2264] | [JSON](yb5_wmb_8wy.json) |
| `A` | 奇渥溫和世㻋（元明宗） | [《元史・本紀第三十一: 明宗》][2264]、[《元史・本紀第三十七: 寧宗》][2266]、[《元史・本紀第三十八: 順帝一》][2267] | [JSON](yb5_wmb_8wy_A.json) |
| `AA` | 奇渥溫妥歡帖睦爾（元惠宗） | [《元史・本紀第三十八: 順帝一》][2267] | [JSON](yb5_wmb_8wy_AA.json) |
| `AB` | 奇渥溫懿璘質班（元寧宗） | [《元史・本紀第三十七: 寧宗》][2266] | [JSON](yb5_wmb_8wy_AB.json) |

</details>

<details><summary><code>yb7_oye_f6v</code> 張綰（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張綰 | [《南史・張弘策　庾域　鄭紹叔　呂僧珍　樂藹》][1404] | [JSON](yb7_oye_f6v.json) |
| `A` | 張交 | [《梁書・張緬 弟纘 綰》][874]、[《南史・張弘策　庾域　鄭紹叔　呂僧珍　樂藹》][1404] | [JSON](yb7_oye_f6v_A.json) |

</details>

<details><summary><code>yd9_rqt_a0v</code> 悦〔玄伯祖，北史作悅〕（8 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 悦〔玄伯祖，北史作悅〕 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2187]、[《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2188] | [JSON](yd9_rqt_a0v.json) |
| `A` | 潛〔玄伯父〕 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2187] | [JSON](yd9_rqt_a0v_A.json) |
| `AA` | 崔宏 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2187] | [JSON](yd9_rqt_a0v_AA.json) |
| `AAA` | 簡〔玄伯次子，一名覽〕 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2187] | [JSON](yd9_rqt_a0v_AAA.json) |
| `AAB` | 崔浩 | [《魏書・崔浩》][2190] | [JSON](yd9_rqt_a0v_AAB.json) |
| `AABA` | 崔浩女〔盧遐妻，未名〕 | [《魏書・刁雍 王慧龍 韓延之 袁式》][2192] | [JSON](yd9_rqt_a0v_AABA.json) |
| `AAC` | 崔恬 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2187] | [JSON](yd9_rqt_a0v_AAC.json) |
| `AACA` | 崔恬女〔王慧龍妻，未名〕 | [《魏書・刁雍 王慧龍 韓延之 袁式》][2192] | [JSON](yd9_rqt_a0v_AACA.json) |

</details>

<details><summary><code>yeo_6mv_tut</code> 中潏（17 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 中潏 | [《史記・秦本紀》][1651] | [JSON](yeo_6mv_tut.json) |
| `A` | 蜚廉 | [《史記・秦本紀》][1651] | [JSON](yeo_6mv_tut_A.json) |
| `AA` | 惡來 | [《史記・秦本紀》][1651] | [JSON](yeo_6mv_tut_AA.json) |
| `AAA` | 女防 | [《史記・秦本紀》][1651] | [JSON](yeo_6mv_tut_AAA.json) |
| `AAAA` | 旁皋 | [《史記・秦本紀》][1651] | [JSON](yeo_6mv_tut_AAAA.json) |
| `AAAAA` | 太幾 | [《史記・秦本紀》][1651] | [JSON](yeo_6mv_tut_AAAAA.json) |
| `AAAAAA` | 大駱 | [《史記・秦本紀》][1651] | [JSON](yeo_6mv_tut_AAAAAA.json) |
| `AAAAAAA` | 非子 | [《史記・秦本紀》][1651] | [JSON](yeo_6mv_tut_AAAAAAA.json) |
| `AAAAAAAA` | 秦侯 | [《史記・秦本紀》][1651] | [JSON](yeo_6mv_tut_AAAAAAAA.json) |
| `AAAAAAAAA` | 公伯 | [《史記・秦本紀》][1651] | [JSON](yeo_6mv_tut_AAAAAAAAA.json) |
| `AAAAAAAAAA` | 秦仲 | [《史記・秦本紀》][1651] | [JSON](yeo_6mv_tut_AAAAAAAAAA.json) |
| `AAAAAAAAAAA` | 秦莊公 | [《史記・秦本紀》][1651] | [JSON](yeo_6mv_tut_AAAAAAAAAAA.json) |
| `AAAAAAAAAAAA` | 世父 | [《史記・秦本紀》][1651] | [JSON](yeo_6mv_tut_AAAAAAAAAAAA.json) |
| `AB` | 季勝 | [《史記・秦本紀》][1651] | [JSON](yeo_6mv_tut_AB.json) |
| `ABA` | 孟增 | [《史記・秦本紀》][1651] | [JSON](yeo_6mv_tut_ABA.json) |
| `ABAA` | 衡父 | [《史記・秦本紀》][1651] | [JSON](yeo_6mv_tut_ABAA.json) |
| `ABAAA` | 造父 | [《史記・秦本紀》][1651] | [JSON](yeo_6mv_tut_ABAAA.json) |

</details>

<details><summary><code>yf9_ze1_9ol</code> 李詮（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李詮 | [《舊唐書・列傳第十七: 李靖 李勣》][728] | [JSON](yf9_ze1_9ol.json) |
| `A` | 李靖 | [《舊唐書・列傳第十七: 李靖 李勣》][728] | [JSON](yf9_ze1_9ol_A.json) |

</details>

<details><summary><code>yfm_7fm_2ei</code> 崔朝（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 崔朝 | [《後漢書・崔駰列傳》][212] | [JSON](yfm_7fm_2ei.json) |
| `A` | 崔舒 | [《後漢書・崔駰列傳》][212] | [JSON](yfm_7fm_2ei_A.json) |
| `AA` | 崔篆 | [《後漢書・崔駰列傳》][212] | [JSON](yfm_7fm_2ei_AA.json) |
| `AAA` | 崔毅 | [《後漢書・崔駰列傳》][212] | [JSON](yfm_7fm_2ei_AAA.json) |
| `AAAA` | 崔駰 | [《後漢書・崔駰列傳》][212] | [JSON](yfm_7fm_2ei_AAAA.json) |
| `AAAAA` | 崔瑗 | [《後漢書・崔駰列傳》][212] | [JSON](yfm_7fm_2ei_AAAAA.json) |

</details>

<details><summary><code>ygk_glf_89x</code> 邵乘（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 邵乘 | [《晉書・邵續 李矩 段匹磾 魏浚 郭默》][495] | [JSON](ygk_glf_89x.json) |
| `A` | 邵續 | [《晉書・邵續 李矩 段匹磾 魏浚 郭默》][495] | [JSON](ygk_glf_89x_A.json) |
| `AA` | 邵緝 | [《晉書・邵續 李矩 段匹磾 魏浚 郭默》][495] | [JSON](ygk_glf_89x_AA.json) |
| `AB` | 邵乂 | [《晉書・邵續 李矩 段匹磾 魏浚 郭默》][495] | [JSON](ygk_glf_89x_AB.json) |

</details>

<details><summary><code>ygp_6ym_llq</code> 閻章（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 閻章 | [《後漢書・皇后紀》][204] | [JSON](ygp_6ym_llq.json) |
| `A` | 閻暢 | [《後漢書・皇后紀》][204] | [JSON](ygp_6ym_llq_A.json) |
| `AA` | 閻姬 | [《後漢書・皇后紀》][204] | [JSON](ygp_6ym_llq_AA.json) |

</details>

<details><summary><code>yhm_h9f_8p0</code> 范蠡（越世家候選）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 范蠡 | [《史記・越王勾踐世家》][1670] | [JSON](yhm_h9f_8p0.json) |
| `A` | 朱公長男（越世家未名者） | [《史記・越王勾踐世家》][1670] | [JSON](yhm_h9f_8p0_A.json) |
| `B` | 朱公中男（越世家未名者） | [《史記・越王勾踐世家》][1670] | [JSON](yhm_h9f_8p0_B.json) |
| `C` | 朱公少子（越世家未名者） | [《史記・越王勾踐世家》][1670] | [JSON](yhm_h9f_8p0_C.json) |

</details>

<details><summary><code>yht_8tu_hv4</code> 齊景公（田世家候選）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 齊景公 | [《史記・田敬仲完世家》][1675] | [JSON](yht_8tu_hv4.json) |
| `A` | 荼 | [《史記・田敬仲完世家》][1675] | [JSON](yht_8tu_hv4_A.json) |
| `B` | 陽生 | [《史記・田敬仲完世家》][1675] | [JSON](yht_8tu_hv4_B.json) |
| `BA` | 壬 | [《史記・田敬仲完世家》][1675] | [JSON](yht_8tu_hv4_BA.json) |

</details>

<details><summary><code>yi6_2hu_y7e</code> 袁僧惠（宜都太守）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 袁僧惠（宜都太守） | [《宋書・后妃》][1879] | [JSON](yi6_2hu_y7e.json) |
| `A` | 袁僧惠女（宋前廢帝為太子時保林） | — | [JSON](yi6_2hu_y7e_A.json) |

</details>

<details><summary><code>yje_1c5_9pj</code> 長孫地汾（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 長孫地汾 | [《北史・長孫嵩 長孫道生 長孫肥》][22] | [JSON](yje_1c5_9pj.json) |
| `A` | 長孫酌 | [《北史・長孫嵩 長孫道生 長孫肥》][22] | [JSON](yje_1c5_9pj_A.json) |
| `AA` | 長孫戫 | [《北史・長孫嵩 長孫道生 長孫肥》][22] | [JSON](yje_1c5_9pj_AA.json) |
| `AAA` | 長孫儉 | [《北史・長孫嵩 長孫道生 長孫肥》][22] | [JSON](yje_1c5_9pj_AAA.json) |
| `AAAA` | 長孫平〔字處均〕 | [《北史・長孫嵩 長孫道生 長孫肥》][22] | [JSON](yje_1c5_9pj_AAAA.json) |
| `AAAAA` | 長孫師孝 | [《北史・長孫嵩 長孫道生 長孫肥》][22] | [JSON](yje_1c5_9pj_AAAAA.json) |

</details>

<details><summary><code>yko_j82_b1n</code> 崔慶緒（崔慰祖父，梁州刺史）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 崔慶緒（崔慰祖父，梁州刺史） | [《南齊書・文學》][1142] | [JSON](yko_j82_b1n.json) |
| `A` | 崔慰祖（字悅宗，清河東武城人） | [《南齊書・文學》][1142] | [JSON](yko_j82_b1n_A.json) |

</details>

<details><summary><code>ykp_uqh_6be</code> 張仲子（張興世父，宋書及南史見）（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張仲子（張興世父，宋書及南史見） | [《宋書・胡藩 劉康祖 垣護之 張興世》][2007] | [JSON](ykp_uqh_6be.json) |
| `A` | 張興世（字文德，本名世，竟陵人） | [《宋書・胡藩 劉康祖 垣護之 張興世》][2008] | [JSON](ykp_uqh_6be_A.json) |
| `AA` | 張欣業（宋書記當嗣張興世爵） | [《宋書・胡藩 劉康祖 垣護之 張興世》][2006] | [JSON](ykp_uqh_6be_AA.json) |
| `AB` | 張欣時（張興世子，諸暨令） | [《南齊書・張融 周顒》][1064] | [JSON](ykp_uqh_6be_AB.json) |
| `AC` | 張欣泰（南齊雍州刺史） | [《南齊書・裴叔業 崔慧景 張欣泰》][1138] | [JSON](ykp_uqh_6be_AC.json) |

</details>

<details><summary><code>ylb_ttg_8dr</code> 百里傒（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 百里傒 | [《史記・秦本紀》][1651] | [JSON](ylb_ttg_8dr.json) |
| `A` | 孟明視 | [《史記・秦本紀》][1651] | [JSON](ylb_ttg_8dr_A.json) |

</details>

<details><summary><code>ymr_gcs_kii</code> 熊嚴（楚君）（10 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 熊嚴（楚君） | [《史記・楚世家》][1669] | [JSON](ymr_gcs_kii.json) |
| `A` | 伯霜（熊霜） | [《史記・楚世家》][1669] | [JSON](ymr_gcs_kii_A.json) |
| `B` | 仲雪（熊嚴子） | [《史記・楚世家》][1669] | [JSON](ymr_gcs_kii_B.json) |
| `C` | 叔堪（熊嚴子） | [《史記・楚世家》][1669] | [JSON](ymr_gcs_kii_C.json) |
| `D` | 季徇（熊徇） | [《史記・楚世家》][1669] | [JSON](ymr_gcs_kii_D.json) |
| `DA` | 熊咢（楚君） | [《史記・楚世家》][1669] | [JSON](ymr_gcs_kii_DA.json) |
| `DAA` | 熊儀（若敖） | [《史記・楚世家》][1669] | [JSON](ymr_gcs_kii_DAA.json) |
| `DAAA` | 熊坎（霄敖） | [《史記・楚世家》][1669] | [JSON](ymr_gcs_kii_DAAA.json) |
| `DAAAA` | 熊眴（蚡冒） | [《史記・楚世家》][1669] | [JSON](ymr_gcs_kii_DAAAA.json) |
| `DAAAAA` | 蚡冒子（熊通所弒未名者） | [《史記・楚世家》][1669] | [JSON](ymr_gcs_kii_DAAAAA.json) |

</details>

<details><summary><code>yoo_ox0_545</code> 荀淑（51 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 荀淑 | [《後漢書・荀韓鍾陳列傳》][214] | [JSON](yoo_ox0_545.json) |
| `A` | 荀儉 | [《後漢書・荀韓鍾陳列傳》][214] | [JSON](yoo_ox0_545_A.json) |
| `AA` | 荀恱 | [《後漢書・荀韓鍾陳列傳》][214] | [JSON](yoo_ox0_545_AA.json) |
| `B` | 荀緄 | [《三國志・二荀賈傳》][1468] | [JSON](yoo_ox0_545_B.json) |
| `BA` | 荀彧 | [《三國志・二荀賈傳》][1468] | [JSON](yoo_ox0_545_BA.json) |
| `BAA` | 荀顗 | [《晉書・王沈 荀顗 荀勖 馮紞》][329] | [JSON](yoo_ox0_545_BAA.json) |
| `BAB` | 荀惲 | [《三國志・二荀賈傳》][1468] | [JSON](yoo_ox0_545_BAB.json) |
| `BABA` | 荀甝 | [《三國志・二荀賈傳》][1468] | [JSON](yoo_ox0_545_BABA.json) |
| `BABAA` | 荀頵 | [《三國志・二荀賈傳》][1468] | [JSON](yoo_ox0_545_BABAA.json) |
| `BABAAA` | 荀崧 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][619] | [JSON](yoo_ox0_545_BABAAA.json) |
| `BABAAAA` | 荀蕤 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][619] | [JSON](yoo_ox0_545_BABAAAA.json) |
| `BABAAAAA` | 荀籍 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][615]、[《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][619] | [JSON](yoo_ox0_545_BABAAAAA.json) |
| `BABAAAB` | 荀羨 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][619] | [JSON](yoo_ox0_545_BABAAAB.json) |
| `BABAAABA` | 荀猗 | [《宋書・范泰 王准之 王韶之 荀伯子》][2031] | [JSON](yoo_ox0_545_BABAAABA.json) |
| `BABAAABAA` | 荀伯子 | [《宋書・范泰 王准之 王韶之 荀伯子》][2031] | [JSON](yoo_ox0_545_BABAAABAA.json) |
| `BABAAABAAA` | 荀赤松 | [《宋書・范泰 王准之 王韶之 荀伯子》][2031] | [JSON](yoo_ox0_545_BABAAABAAA.json) |
| `BABAAAC` | 荀灌 | [《晉書・列女》][667]、[《晉書・列女》][665] | [JSON](yoo_ox0_545_BABAAAC.json) |
| `BABB` | 荀霬 | [《三國志・二荀賈傳》][1468] | [JSON](yoo_ox0_545_BABB.json) |
| `BABBA` | 荀愷 | [《三國志・二荀賈傳》][1468] | [JSON](yoo_ox0_545_BABBA.json) |
| `BABBB` | 荀憺 | [《三國志・二荀賈傳》][1468] | [JSON](yoo_ox0_545_BABBB.json) |
| `BABBC` | 荀悝 | [《三國志・二荀賈傳》][1468] | [JSON](yoo_ox0_545_BABBC.json) |
| `BAC` | 荀俁 | [《三國志・二荀賈傳》][1468] | [JSON](yoo_ox0_545_BAC.json) |
| `BACA` | 荀寓 | [《三國志・二荀賈傳》][1468] | [JSON](yoo_ox0_545_BACA.json) |
| `BACAA` | 荀羽 | [《三國志・二荀賈傳》][1468] | [JSON](yoo_ox0_545_BACAA.json) |
| `BAD` | 荀詵 | [《三國志・二荀賈傳》][1468] | [JSON](yoo_ox0_545_BAD.json) |
| `BAE` | 荀粲 | [《三國志・二荀賈傳》][1468] | [JSON](yoo_ox0_545_BAE.json) |
| `BAF` | 荀氏（陳群妻，荀顗姊） | [《晉書・王沈 荀顗 荀勖 馮紞》][329]、[《三國志・二荀賈傳》][1468] | [JSON](yoo_ox0_545_BAF.json) |
| `BB` | 荀衍 | [《三國志・二荀賈傳》][1468] | [JSON](yoo_ox0_545_BB.json) |
| `BBA` | 荀紹 | [《三國志・二荀賈傳》][1468] | [JSON](yoo_ox0_545_BBA.json) |
| `BBAA` | 荀融 | [《三國志・二荀賈傳》][1468] | [JSON](yoo_ox0_545_BBAA.json) |
| `BC` | 荀諶 | [《三國志・二荀賈傳》][1468] | [JSON](yoo_ox0_545_BC.json) |
| `BCA` | 荀閎 | [《三國志・二荀賈傳》][1468] | [JSON](yoo_ox0_545_BCA.json) |
| `C` | 荀靖 | [《後漢書・荀韓鍾陳列傳》][214] | [JSON](yoo_ox0_545_C.json) |
| `D` | 荀燾 | [《後漢書・荀韓鍾陳列傳》][214] | [JSON](yoo_ox0_545_D.json) |
| `E` | 荀汪 | [《後漢書・荀韓鍾陳列傳》][214] | [JSON](yoo_ox0_545_E.json) |
| `F` | 荀爽 | [《後漢書・荀韓鍾陳列傳》][214] | [JSON](yoo_ox0_545_F.json) |
| `FA` | 荀棐 | [《晉書・王沈 荀顗 荀勖 馮紞》][329] | [JSON](yoo_ox0_545_FA.json) |
| `FAA` | 荀肸 | [《晉書・王沈 荀顗 荀勖 馮紞》][329] | [JSON](yoo_ox0_545_FAA.json) |
| `FAAA` | 荀勖 | [《晉書・王沈 荀顗 荀勖 馮紞》][329] | [JSON](yoo_ox0_545_FAAA.json) |
| `FAAAA` | 荀藩 | [《晉書・王沈 荀顗 荀勖 馮紞》][329] | [JSON](yoo_ox0_545_FAAAA.json) |
| `FAAAAA` | 邃（荀藩子） | [《晉書・王沈 荀顗 荀勖 馮紞》][329] | [JSON](yoo_ox0_545_FAAAAA.json) |
| `FAAAAAA` | 汪（荀邃子） | [《晉書・王沈 荀顗 荀勖 馮紞》][329] | [JSON](yoo_ox0_545_FAAAAAA.json) |
| `FAAAAB` | 闓（荀藩子） | [《晉書・王沈 荀顗 荀勖 馮紞》][329] | [JSON](yoo_ox0_545_FAAAAB.json) |
| `FAAAABA` | 達（荀闓子） | [《晉書・王沈 荀顗 荀勖 馮紞》][329] | [JSON](yoo_ox0_545_FAAAABA.json) |
| `FAAAB` | 荀輯 | [《晉書・王沈 荀顗 荀勖 馮紞》][329] | [JSON](yoo_ox0_545_FAAAB.json) |
| `FAAABA` | 畯（荀輯子） | [《晉書・王沈 荀顗 荀勖 馮紞》][329] | [JSON](yoo_ox0_545_FAAABA.json) |
| `FAAABB` | 荀綽 | [《晉書・王沈 荀顗 荀勖 馮紞》][329] | [JSON](yoo_ox0_545_FAAABB.json) |
| `FAAAC` | 荀組 | [《晉書・王沈 荀顗 荀勖 馮紞》][329] | [JSON](yoo_ox0_545_FAAAC.json) |
| `FAAACA` | 奕（荀組子） | [《晉書・王沈 荀顗 荀勖 馮紞》][329] | [JSON](yoo_ox0_545_FAAACA.json) |
| `G` | 荀肅 | [《後漢書・荀韓鍾陳列傳》][214] | [JSON](yoo_ox0_545_G.json) |
| `H` | 荀專 | [《後漢書・荀韓鍾陳列傳》][214] | [JSON](yoo_ox0_545_H.json) |

</details>

<details><summary><code>yph_dkb_w4w</code> 申屠嘉（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 申屠嘉 | [《史記・張丞相列傳》][1725] | [JSON](yph_dkb_w4w.json) |
| `A` | 申屠蔑 | [《史記・張丞相列傳》][1725] | [JSON](yph_dkb_w4w_A.json) |
| `AA` | 申屠去病 | [《史記・張丞相列傳》][1725] | [JSON](yph_dkb_w4w_AA.json) |
| `AAA` | 申屠臾 | [《史記・張丞相列傳》][1725] | [JSON](yph_dkb_w4w_AAA.json) |

</details>

<details><summary><code>yqp_nlb_p1p</code> 太公（漢王父稱）（177 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 太公（漢王父稱） | [《史記・高祖本紀》][1654] | [JSON](yqp_nlb_p1p.json) |
| `A` | 劉邦 | [《史記・高祖本紀》][1654] | [JSON](yqp_nlb_p1p_A.json) |
| `AA` | 劉盈 | [《史記・呂后本紀》][1655] | [JSON](yqp_nlb_p1p_AA.json) |
| `AB` | 劉肥 | [《史記・齊悼惠王世家》][1681] | [JSON](yqp_nlb_p1p_AB.json) |
| `ABA` | 齊哀王（本卷未名） | [《史記・齊悼惠王世家》][1681] | [JSON](yqp_nlb_p1p_ABA.json) |
| `ABB` | 卬（膠西王） | [《史記・吳王濞列傳》][1735] | [JSON](yqp_nlb_p1p_ABB.json) |
| `ABBA` | 膠西王太子德 | [《史記・吳王濞列傳》][1735] | [JSON](yqp_nlb_p1p_ABBA.json) |
| `ABC` | 興居（齊悼惠王子） | [《史記・齊悼惠王世家》][1681] | [JSON](yqp_nlb_p1p_ABC.json) |
| `ABD` | 辟光（濟南王） | [《史記・齊悼惠王世家》][1681] | [JSON](yqp_nlb_p1p_ABD.json) |
| `ABE` | 雄渠（膠東王） | [《史記・齊悼惠王世家》][1681]、[《史記・吳王濞列傳》][1735] | [JSON](yqp_nlb_p1p_ABE.json) |
| `ABF` | 章（城陽景王） | [《史記・齊悼惠王世家》][1681] | [JSON](yqp_nlb_p1p_ABF.json) |
| `ABFA` | 喜（城陽共王） | [《史記・齊悼惠王世家》][1681]、[《史記・漢興以來諸侯王年表》][2344] | [JSON](yqp_nlb_p1p_ABFA.json) |
| `ABFAA` | 延校勘建未定 | [《史記・齊悼惠王世家》][1681] | [JSON](yqp_nlb_p1p_ABFAA.json) |
| `ABFAAA` | 義 | [《史記・齊悼惠王世家》][1681] | [JSON](yqp_nlb_p1p_ABFAAA.json) |
| `ABFAAAA` | 武城陽惠王 | [《史記・齊悼惠王世家》][1681] | [JSON](yqp_nlb_p1p_ABFAAAA.json) |
| `ABFAAAAA` | 順 | [《史記・齊悼惠王世家》][1681] | [JSON](yqp_nlb_p1p_ABFAAAAA.json) |
| `ABFAAAAAA` | 恢城陽戴王 | [《史記・齊悼惠王世家》][1681] | [JSON](yqp_nlb_p1p_ABFAAAAAA.json) |
| `ABFAAAAAAA` | 景城陽末王 | [《史記・齊悼惠王世家》][1681] | [JSON](yqp_nlb_p1p_ABFAAAAAAA.json) |
| `ABFAAAAAB` | 劉憲（式節侯） | [《後漢書・劉玄劉盆子列傳》][206]、[《漢書》王子侯表式侯列][2351] | [JSON](yqp_nlb_p1p_ABFAAAAAB.json) |
| `ABFAAAAABA` | 劉萌（式侯、劉盆子父） | [《後漢書・劉玄劉盆子列傳》][206]、[《漢書》王子侯表式侯列][2351] | [JSON](yqp_nlb_p1p_ABFAAAAABA.json) |
| `ABFAAAAABAA` | 劉盆子（建世帝） | [《後漢書・劉玄劉盆子列傳》][206] | [JSON](yqp_nlb_p1p_ABFAAAAABAA.json) |
| `ABFAB` | 劉福 | [《史記・東越列傳》][1743]、[《史記・建元以來侯者年表》][2347]、[《史記・建元已來王子侯者年表》][2348] | [JSON](yqp_nlb_p1p_ABFAB.json) |
| `ABFAC` | 劉齒 | [《史記・建元已來王子侯者年表》][2348] | [JSON](yqp_nlb_p1p_ABFAC.json) |
| `ABG` | 賢（菑川王） | [《史記・齊悼惠王世家》][1681]、[《史記・吳王濞列傳》][1735] | [JSON](yqp_nlb_p1p_ABG.json) |
| `ABH` | 志（濟北王，後王菑川） | [《史記・齊悼惠王世家》][1681] | [JSON](yqp_nlb_p1p_ABH.json) |
| `ABHA` | 建菑川靖王 | [《史記・齊悼惠王世家》][1681] | [JSON](yqp_nlb_p1p_ABHA.json) |
| `ABHAA` | 遺 | [《史記・齊悼惠王世家》][1681] | [JSON](yqp_nlb_p1p_ABHAA.json) |
| `ABHAAA` | 終古 | [《史記・齊悼惠王世家》][1681] | [JSON](yqp_nlb_p1p_ABHAAA.json) |
| `ABHAAAA` | 尚菑川孝王 | [《史記・齊悼惠王世家》][1681] | [JSON](yqp_nlb_p1p_ABHAAAA.json) |
| `ABHAAAAA` | 橫 | [《史記・齊悼惠王世家》][1681] | [JSON](yqp_nlb_p1p_ABHAAAAA.json) |
| `ABI` | 齊孝王將閭 | [《史記・齊悼惠王世家》][1681] | [JSON](yqp_nlb_p1p_ABI.json) |
| `AC` | 劉恒 | [《史記・孝文本紀》][1656] | [JSON](yqp_nlb_p1p_AC.json) |
| `ACA` | 劉啟 | [《史記・梁孝王世家》][1687] | [JSON](yqp_nlb_p1p_ACA.json) |
| `ACAA` | 劉徹 | [《史記・孝武本紀》][1658] | [JSON](yqp_nlb_p1p_ACAA.json) |
| `ACAAA` | 閎（齊王） | [《史記・三王世家》][1689] | [JSON](yqp_nlb_p1p_ACAAA.json) |
| `ACAAB` | 旦 | [《史記・三王世家》][1689] | [JSON](yqp_nlb_p1p_ACAAB.json) |
| `ACAABA` | 安定侯子 | [《史記・三王世家》][1689] | [JSON](yqp_nlb_p1p_ACAABA.json) |
| `ACAABB` | 建 | [《史記・三王世家》][1689] | [JSON](yqp_nlb_p1p_ACAABB.json) |
| `ACAAC` | 胥 | [《史記・三王世家》][1689] | [JSON](yqp_nlb_p1p_ACAAC.json) |
| `ACAACA` | 朝陽侯子 | [《史記・三王世家》][1689] | [JSON](yqp_nlb_p1p_ACAACA.json) |
| `ACAACB` | 平曲侯子 | [《史記・三王世家》][1689] | [JSON](yqp_nlb_p1p_ACAACB.json) |
| `ACAACC` | 南利侯子 | [《史記・三王世家》][1689] | [JSON](yqp_nlb_p1p_ACAACC.json) |
| `ACAACD` | 弘 | [《史記・三王世家》][1689] | [JSON](yqp_nlb_p1p_ACAACD.json) |
| `ACAAD` | 據 | [《史記・田叔列傳》][1733] | [JSON](yqp_nlb_p1p_ACAAD.json) |
| `ACAADA` | 劉進（史皇孫） | [《漢書・宣帝紀》][160] | [JSON](yqp_nlb_p1p_ACAADA.json) |
| `ACAADAA` | 劉詢 | [《漢書・元帝紀》][161]、[《史記・張丞相列傳》][1725] | [JSON](yqp_nlb_p1p_ACAADAA.json) |
| `ACAADAAA` | 劉奭 | [《史記・張丞相列傳》][1725] | [JSON](yqp_nlb_p1p_ACAADAAA.json) |
| `ACAADAAAA` | 劉驁 | [《漢書・成帝紀》][162]、[《漢書・外戚傳》][180]、[《漢書・外戚傳》][181] | [JSON](yqp_nlb_p1p_ACAADAAAA.json) |
| `ACAADAAAB` | 劉康（定陶恭王） | [《漢書・哀帝紀》][163]、[《漢書・外戚傳》][180] | [JSON](yqp_nlb_p1p_ACAADAAAB.json) |
| `ACAADAAABA` | 劉欣 | [《漢書・哀帝紀》][163]、[《漢書・平帝紀》][164] | [JSON](yqp_nlb_p1p_ACAADAAABA.json) |
| `ACAADAAAC` | 劉興（中山孝王） | [《漢書・外戚傳》][180] | [JSON](yqp_nlb_p1p_ACAADAAAC.json) |
| `ACAADAAACA` | 劉衎 | [《漢書・平帝紀》][164]、[《漢書・外戚傳》][180] | [JSON](yqp_nlb_p1p_ACAADAAACA.json) |
| `ACAADAAB` | 劉囂（楚孝王） | [《漢書・宣元六王傳》][177] | [JSON](yqp_nlb_p1p_ACAADAAB.json) |
| `ACAADAABA` | 劉勳（廣戚煬侯） | [《漢書・宣元六王傳》][177] | [JSON](yqp_nlb_p1p_ACAADAABA.json) |
| `ACAADAABAA` | 劉顯（廣戚侯） | [《漢書・宣元六王傳》][177] | [JSON](yqp_nlb_p1p_ACAADAABAA.json) |
| `ACAADAABAAA` | 劉嬰（孺子嬰） | [《漢書・宣元六王傳》][177]、[《後漢書・光武帝紀》][186] | [JSON](yqp_nlb_p1p_ACAADAABAAA.json) |
| `ACAAE` | 昭帝 | [《史記・三王世家》][1689] | [JSON](yqp_nlb_p1p_ACAAE.json) |
| `ACAAG` | 昌邑哀王髆 | [《漢書・武五子傳》][173] | [JSON](yqp_nlb_p1p_ACAAG.json) |
| `ACAAGA` | 賀（海昬侯） | [《漢書・武五子傳》][173] | [JSON](yqp_nlb_p1p_ACAAGA.json) |
| `ACAB` | 德 | [《史記・五宗世家》][1688] | [JSON](yqp_nlb_p1p_ACAB.json) |
| `ACABA` | 不害 | [《史記・五宗世家》][1688] | [JSON](yqp_nlb_p1p_ACABA.json) |
| `ACABAA` | 基 | [《史記・五宗世家》][1688] | [JSON](yqp_nlb_p1p_ACABAA.json) |
| `ACABAAA` | 授 | [《史記・五宗世家》][1688]、[《史記・漢興以來諸侯王年表》][2344] | [JSON](yqp_nlb_p1p_ACABAAA.json) |
| `ACAC` | 閼于 | [《史記・五宗世家》][1688] | [JSON](yqp_nlb_p1p_ACAC.json) |
| `ACAD` | 發 | [《史記・五宗世家》][1688] | [JSON](yqp_nlb_p1p_ACAD.json) |
| `ACADA` | 庸 | [《史記・五宗世家》][1688]、[《史記・漢興以來諸侯王年表》][2344] | [JSON](yqp_nlb_p1p_ACADA.json) |
| `ACADAA` | 鮒鮈 | [《史記・五宗世家》][1688] | [JSON](yqp_nlb_p1p_ACADAA.json) |
| `ACAE` | 乘 | [《史記・五宗世家》][1688] | [JSON](yqp_nlb_p1p_ACAE.json) |
| `ACAF` | 趙王彭祖 | [《史記・五宗世家》][1688] | [JSON](yqp_nlb_p1p_ACAF.json) |
| `ACAFA` | 劉蒼〔陰城思侯〕 | [《新唐書・宰相世系一上》][2219] | [JSON](yqp_nlb_p1p_ACAFA.json) |
| `ACAG` | 舜（景帝子） | [《史記・五宗世家》][1688] | [JSON](yqp_nlb_p1p_ACAG.json) |
| `ACAGA` | 棁 | [《史記・五宗世家》][1688] | [JSON](yqp_nlb_p1p_ACAGA.json) |
| `ACAGB` | 平 | [《史記・五宗世家》][1688] | [JSON](yqp_nlb_p1p_ACAGB.json) |
| `ACAGC` | 商 | [《史記・五宗世家》][1688] | [JSON](yqp_nlb_p1p_ACAGC.json) |
| `ACAGCA` | 安世 | [《史記・五宗世家》][1688] | [JSON](yqp_nlb_p1p_ACAGCA.json) |
| `ACAH` | 栗太子（本卷未名） | [《史記・五宗世家》][1688] | [JSON](yqp_nlb_p1p_ACAH.json) |
| `ACAI` | 勝（景帝子） | [《史記・五宗世家》][1688] | [JSON](yqp_nlb_p1p_ACAI.json) |
| `ACAIA` | 昌 | [《史記・五宗世家》][1688]、[《史記・漢興以來諸侯王年表》][2344] | [JSON](yqp_nlb_p1p_ACAIA.json) |
| `ACAIAA` | 昆侈 | [《史記・五宗世家》][1688] | [JSON](yqp_nlb_p1p_ACAIAA.json) |
| `ACAJ` | 越（景帝子） | [《史記・五宗世家》][1688] | [JSON](yqp_nlb_p1p_ACAJ.json) |
| `ACAJA` | 齊 | [《史記・五宗世家》][1688] | [JSON](yqp_nlb_p1p_ACAJA.json) |
| `ACAK` | 非（汝南王） | [《史記・五宗世家》][1688] | [JSON](yqp_nlb_p1p_ACAK.json) |
| `ACAKA` | 建 | [《史記・五宗世家》][1688] | [JSON](yqp_nlb_p1p_ACAKA.json) |
| `ACAL` | 餘（淮陽王） | [《史記・田叔列傳》][1733] | [JSON](yqp_nlb_p1p_ACAL.json) |
| `ACALA` | 光 | [《史記・五宗世家》][1688] | [JSON](yqp_nlb_p1p_ACALA.json) |
| `ACAM` | 寄（景帝子） | [《史記・五宗世家》][1688] | [JSON](yqp_nlb_p1p_ACAM.json) |
| `ACAMA` | 賢 | [《史記・五宗世家》][1688] | [JSON](yqp_nlb_p1p_ACAMA.json) |
| `ACAMAA` | 膠東慶 | [《史記・五宗世家》][1688] | [JSON](yqp_nlb_p1p_ACAMAA.json) |
| `ACAMB` | 六安慶 | [《史記・五宗世家》][1688] | [JSON](yqp_nlb_p1p_ACAMB.json) |
| `ACAN` | 端 | [《史記・五宗世家》][1688] | [JSON](yqp_nlb_p1p_ACAN.json) |
| `ACAO` | 劉發（長沙定王） | [《後漢書・光武帝紀》][185] | [JSON](yqp_nlb_p1p_ACAO.json) |
| `ACAOA` | 劉買（舂陵節侯） | [《後漢書・光武帝紀》][185]、[《後漢書・宗室四王三侯列傳》][207] | [JSON](yqp_nlb_p1p_ACAOA.json) |
| `ACAOAA` | 劉外（鬱林太守） | [《後漢書・光武帝紀》][185] | [JSON](yqp_nlb_p1p_ACAOAA.json) |
| `ACAOAAA` | 劉回（鉅鹿都尉） | [《後漢書・光武帝紀》][185] | [JSON](yqp_nlb_p1p_ACAOAAA.json) |
| `ACAOAAAA` | 劉欽（南頓令） | [《後漢書・光武帝紀》][185]、[《後漢書・光武帝紀》][187] | [JSON](yqp_nlb_p1p_ACAOAAAA.json) |
| `ACAOAAAAA` | 劉秀 | [《後漢書・劉玄劉盆子列傳》][206]、[《晉書・溫嶠 郗鑒》][547]、[《三國志・二荀賈傳》][1468]、[《三國志・朱治朱然呂範朱桓傳》][1585] | [JSON](yqp_nlb_p1p_ACAOAAAAA.json) |
| `ACAOAAAAAA` | 劉莊 | [《後漢書・顯宗孝明帝紀》][189]、[《後漢書・光武十王列傳》][208] | [JSON](yqp_nlb_p1p_ACAOAAAAAA.json) |
| `ACAOAAAAAAA` | 劉炟 | [《後漢書・肅宗孝章帝紀》][190] | [JSON](yqp_nlb_p1p_ACAOAAAAAAA.json) |
| `ACAOAAAAAAAA` | 劉肇 | [《後漢書・孝獻帝紀》][198] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAA.json) |
| `ACAOAAAAAAAAA` | 劉隆 | [《後漢書・孝和孝殤帝紀》][191] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAAA.json) |
| `ACAOAAAAAAAB` | 劉慶〔清河孝王、漢安帝父〕 | [《後漢書・章帝八王列傳》][213] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAB.json) |
| `ACAOAAAAAAABA` | 劉祜 | [《後漢書・孝獻帝紀》][198] | [JSON](yqp_nlb_p1p_ACAOAAAAAAABA.json) |
| `ACAOAAAAAAABAA` | 劉保 | [《後漢書・孝獻帝紀》][198] | [JSON](yqp_nlb_p1p_ACAOAAAAAAABAA.json) |
| `ACAOAAAAAAABAAA` | 劉炳 | [《後漢書・孝順孝沖孝質帝紀》][193] | [JSON](yqp_nlb_p1p_ACAOAAAAAAABAAA.json) |
| `ACAOAAAAAAAC` | 劉壽（濟北惠王） | [《後漢書・章帝八王列傳》][213] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAC.json) |
| `ACAOAAAAAAACA` | 劉懿（北鄉侯） | [《後漢書・孝安帝紀》][192] | [JSON](yqp_nlb_p1p_ACAOAAAAAAACA.json) |
| `ACAOAAAAAAAD` | 劉開（河閒孝王） | [《後漢書・章帝八王列傳》][213] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAD.json) |
| `ACAOAAAAAAADA` | 劉翼（蠡吾侯） | [《後漢書・孝桓帝紀》][194]、[《後漢書・皇后紀》][204]、[《後漢書・章帝八王列傳》][213] | [JSON](yqp_nlb_p1p_ACAOAAAAAAADA.json) |
| `ACAOAAAAAAADAA` | 劉志 | [《後漢書・孝獻帝紀》][198] | [JSON](yqp_nlb_p1p_ACAOAAAAAAADAA.json) |
| `ACAOAAAAAAADAAA` | 陽安公主（漢桓帝女） | [《後漢書・皇后紀》][204] | [JSON](yqp_nlb_p1p_ACAOAAAAAAADAAA.json) |
| `ACAOAAAAAAADB` | 劉淑（解瀆亭侯） | [《後漢書・孝靈帝紀》][195]、[《後漢書・章帝八王列傳》][213] | [JSON](yqp_nlb_p1p_ACAOAAAAAAADB.json) |
| `ACAOAAAAAAADBA` | 劉萇（解瀆亭侯） | [《後漢書・孝靈帝紀》][195]、[《後漢書・皇后紀》][204]、[《後漢書・章帝八王列傳》][213] | [JSON](yqp_nlb_p1p_ACAOAAAAAAADBA.json) |
| `ACAOAAAAAAADBAA` | 劉宏 | [《後漢書・吳延史盧趙列傳》][216] | [JSON](yqp_nlb_p1p_ACAOAAAAAAADBAA.json) |
| `ACAOAAAAAAADBAAA` | 劉協 | [《三國志・二荀賈傳》][1468] | [JSON](yqp_nlb_p1p_ACAOAAAAAAADBAAA.json) |
| `ACAOAAAAAAAE` | 劉伉（千乘貞王） | [《後漢書・孝順孝沖孝質帝紀》][193]、[《後漢書・章帝八王列傳》][213] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAE.json) |
| `ACAOAAAAAAAEA` | 劉寵（樂安夷王） | [《後漢書・孝順孝沖孝質帝紀》][193]、[《後漢書・章帝八王列傳》][213] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAEA.json) |
| `ACAOAAAAAAAEAA` | 劉鴻（勃海孝王） | [《後漢書・孝順孝沖孝質帝紀》][193]、[《後漢書・章帝八王列傳》][213] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAEAA.json) |
| `ACAOAAAAAAAEAAA` | 劉纘 | [《後漢書・孝順孝沖孝質帝紀》][193]、[《後漢書・章帝八王列傳》][213] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAEAAA.json) |
| `ACAOAAAAAB` | 劉荊（廣陵思王） | [《後漢書・光武十王列傳》][208] | [JSON](yqp_nlb_p1p_ACAOAAAAAB.json) |
| `ACAOAB` | 劉熊渠（舂陵戴侯） | [《後漢書・劉玄劉盆子列傳》][206]、[《後漢書・宗室四王三侯列傳》][207] | [JSON](yqp_nlb_p1p_ACAOAB.json) |
| `ACAOABA` | 劉利（蒼梧太守） | [《後漢書・劉玄劉盆子列傳》][206] | [JSON](yqp_nlb_p1p_ACAOABA.json) |
| `ACAOABAA` | 劉子張（劉玄父） | [《後漢書・劉玄劉盆子列傳》][206] | [JSON](yqp_nlb_p1p_ACAOABAA.json) |
| `ACAOABAAA` | 劉玄〔更始帝〕 | [《後漢書・劉玄劉盆子列傳》][206] | [JSON](yqp_nlb_p1p_ACAOABAAA.json) |
| `ACAOABAAAA` | 劉求（襄邑侯） | [《後漢書・劉玄劉盆子列傳》][206] | [JSON](yqp_nlb_p1p_ACAOABAAAA.json) |
| `ACAOABAAAB` | 劉歆（穀孰侯） | [《後漢書・劉玄劉盆子列傳》][206] | [JSON](yqp_nlb_p1p_ACAOABAAAB.json) |
| `ACAOABAAAC` | 劉鯉（壽光侯） | [《後漢書・劉玄劉盆子列傳》][206] | [JSON](yqp_nlb_p1p_ACAOABAAAC.json) |
| `ACB` | 梁懷王 | [《史記・屈原賈生列傳》][1713] | [JSON](yqp_nlb_p1p_ACB.json) |
| `ACC` | 參 | [《史記・梁孝王世家》][1687] | [JSON](yqp_nlb_p1p_ACC.json) |
| `ACCA` | 登 | [《史記・梁孝王世家》][1687] | [JSON](yqp_nlb_p1p_ACCA.json) |
| `ACCAA` | 義 | [《史記・梁孝王世家》][1687] | [JSON](yqp_nlb_p1p_ACCAA.json) |
| `ACD` | 勝 | [《史記・梁孝王世家》][1687] | [JSON](yqp_nlb_p1p_ACD.json) |
| `ACE` | 孝文帝女公主 | [《史記・絳侯周勃世家》][1686] | [JSON](yqp_nlb_p1p_ACE.json) |
| `ACF` | 嫖（長公主） | [《史記・外戚世家》][1678] | [JSON](yqp_nlb_p1p_ACF.json) |
| `ACG` | 梁孝王武 | [《史記・梁孝王世家》][1687] | [JSON](yqp_nlb_p1p_ACG.json) |
| `ACGA` | 買 | [《史記・梁孝王世家》][1687] | [JSON](yqp_nlb_p1p_ACGA.json) |
| `ACGAA` | 襄 | [《史記・梁孝王世家》][1687] | [JSON](yqp_nlb_p1p_ACGAA.json) |
| `ACGAAA` | 無傷 | [《史記・梁孝王世家》][1687] | [JSON](yqp_nlb_p1p_ACGAAA.json) |
| `ACGB` | 明 | [《史記・梁孝王世家》][1687] | [JSON](yqp_nlb_p1p_ACGB.json) |
| `ACGC` | 彭離 | [《史記・梁孝王世家》][1687] | [JSON](yqp_nlb_p1p_ACGC.json) |
| `ACGD` | 定 | [《史記・梁孝王世家》][1687] | [JSON](yqp_nlb_p1p_ACGD.json) |
| `ACGE` | 不識 | [《史記・梁孝王世家》][1687] | [JSON](yqp_nlb_p1p_ACGE.json) |
| `AD` | 恢（高祖子） | [《史記・呂后本紀》][1655] | [JSON](yqp_nlb_p1p_AD.json) |
| `AE` | 友（高祖子） | [《史記・呂后本紀》][1655] | [JSON](yqp_nlb_p1p_AE.json) |
| `AEA` | 遂（趙幽王子） | [《史記・楚元王世家》][1679] | [JSON](yqp_nlb_p1p_AEA.json) |
| `AEB` | 辟彊（趙幽王子） | [《史記・孝文本紀》][1656]、[《史記・楚元王世家》][1679]、[《史記・漢興以來諸侯王年表》][2344] | [JSON](yqp_nlb_p1p_AEB.json) |
| `AEBA` | 福 | [《史記・楚元王世家》][1679]、[《史記・漢興以來諸侯王年表》][2344] | [JSON](yqp_nlb_p1p_AEBA.json) |
| `AF` | 長（高祖子） | [《史記・淮南衡山列傳》][1747] | [JSON](yqp_nlb_p1p_AF.json) |
| `AFA` | 淮南王安 | [《史記・淮南衡山列傳》][1747] | [JSON](yqp_nlb_p1p_AFA.json) |
| `AFAA` | 陵（淮南王女） | [《史記・淮南衡山列傳》][1747] | [JSON](yqp_nlb_p1p_AFAA.json) |
| `AFAB` | 不害 | [《史記・淮南衡山列傳》][1747] | [JSON](yqp_nlb_p1p_AFAB.json) |
| `AFABA` | 建（不害子） | [《史記・淮南衡山列傳》][1747] | [JSON](yqp_nlb_p1p_AFABA.json) |
| `AFAC` | 淮南太子遷 | [《史記・淮南衡山列傳》][1747] | [JSON](yqp_nlb_p1p_AFAC.json) |
| `AFB` | 濟北王勃 | [《史記・淮南衡山列傳》][1747] | [JSON](yqp_nlb_p1p_AFB.json) |
| `AFC` | 衡山王賜 | [《史記・淮南衡山列傳》][1747] | [JSON](yqp_nlb_p1p_AFC.json) |
| `AFCA` | 爽（衡山太子） | [《史記・淮南衡山列傳》][1747] | [JSON](yqp_nlb_p1p_AFCA.json) |
| `AFCB` | 孝（衡山王子） | [《史記・淮南衡山列傳》][1747] | [JSON](yqp_nlb_p1p_AFCB.json) |
| `AFCC` | 無采 | [《史記・淮南衡山列傳》][1747] | [JSON](yqp_nlb_p1p_AFCC.json) |
| `AFD` | 東城侯良 | [《史記・淮南衡山列傳》][1747]、[《史記・惠景間侯者年表》][2346] | [JSON](yqp_nlb_p1p_AFD.json) |
| `AG` | 建（高祖子） | [《史記・高祖本紀》][1654]、[《史記・呂后本紀》][1655]、[《史記・漢興以來諸侯王年表》][2344] | [JSON](yqp_nlb_p1p_AG.json) |
| `AH` | 如意（高祖子） | [《史記・呂后本紀》][1655] | [JSON](yqp_nlb_p1p_AH.json) |
| `AI` | 魯元（本卷稱呼） | [《史記・呂后本紀》][1655] | [JSON](yqp_nlb_p1p_AI.json) |
| `B` | 伯 | [《史記・楚元王世家》][1679] | [JSON](yqp_nlb_p1p_B.json) |
| `BA` | 信羹頡侯 | [《史記・楚元王世家》][1679] | [JSON](yqp_nlb_p1p_BA.json) |
| `C` | 仲 | [《史記・高祖本紀》][1654]、[《史記・吳王濞列傳》][1735] | [JSON](yqp_nlb_p1p_C.json) |
| `CA` | 劉濞 | [《史記・吳王濞列傳》][1735] | [JSON](yqp_nlb_p1p_CA.json) |
| `CAA` | 吳太子被殺未名 | [《漢書・荊燕吳傳》][165]、[《史記・吳王濞列傳》][1735] | [JSON](yqp_nlb_p1p_CAA.json) |
| `CAB` | 吳王少子未名 | [《漢書・荊燕吳傳》][165]、[《史記・吳王濞列傳》][1735] | [JSON](yqp_nlb_p1p_CAB.json) |
| `CAD` | 子華 | [《史記・吳王濞列傳》][1735] | [JSON](yqp_nlb_p1p_CAD.json) |
| `CAE` | 駒（吳王太子；《史記》作子駒） | [《漢書・荊燕吳傳》][165]、[《史記・吳王濞列傳》][1735] | [JSON](yqp_nlb_p1p_CAE.json) |
| `D` | 劉交 | [《史記・楚元王世家》][1679] | [JSON](yqp_nlb_p1p_D.json) |
| `DA` | 藝（楚元王子） | [《史記・孝景本紀》][1657] | [JSON](yqp_nlb_p1p_DA.json) |
| `DB` | 禮（楚元王子） | [《史記・楚元王世家》][1679] | [JSON](yqp_nlb_p1p_DB.json) |
| `DBA` | 道 | [《史記・楚元王世家》][1679] | [JSON](yqp_nlb_p1p_DBA.json) |
| `DBAA` | 注 | [《史記・楚元王世家》][1679] | [JSON](yqp_nlb_p1p_DBAA.json) |
| `DBAAA` | 純 | [《史記・楚元王世家》][1679] | [JSON](yqp_nlb_p1p_DBAAA.json) |
| `DC` | 郢 | [《史記・儒林列傳》][1750] | [JSON](yqp_nlb_p1p_DC.json) |
| `DCA` | 戊（楚王） | [《史記・吳王濞列傳》][1735] | [JSON](yqp_nlb_p1p_DCA.json) |

</details>

<details><summary><code>yt0_0mx_ah5</code> 石碏（衛諫臣）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 石碏（衛諫臣） | [《史記・衛康叔世家》][1666] | [JSON](yt0_0mx_ah5.json) |
| `A` | 石厚 | [《春秋左傳注疏・卷2》][2336] | [JSON](yt0_0mx_ah5_A.json) |

</details>

<details><summary><code>yt7_qwp_k7p</code> 薛綜（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 薛綜 | [《三國志・張嚴程闞薛傳》][1562] | [JSON](yt7_qwp_k7p.json) |
| `A` | 薛瑩 | [《三國志・張嚴程闞薛傳》][1561] | [JSON](yt7_qwp_k7p_A.json) |
| `AA` | 薛兼 | [《晉書・顧榮 紀瞻 賀循 薛兼》][562]、[《三國志・張嚴程闞薛傳》][1561] | [JSON](yt7_qwp_k7p_AA.json) |
| `AAA` | 薛顒〔薛兼子〕 | [《晉書・顧榮 紀瞻 賀循 薛兼》][562] | [JSON](yt7_qwp_k7p_AAA.json) |
| `B` | 薛珝 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][409]、[《三國志・張嚴程闞薛傳》][1561]、[《三國志・張嚴程闞薛傳》][1562] | [JSON](yt7_qwp_k7p_B.json) |

</details>

<details><summary><code>yvq_bp2_1pg</code> 李特〔李雄父〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李特〔李雄父〕 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][406] | [JSON](yvq_bp2_1pg.json) |
| `A` | 李雄〔本紀來源局部〕 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][412] | [JSON](yvq_bp2_1pg_A.json) |

</details>

<details><summary><code>z0l_1wp_de1</code> 趙破奴（匈奴列傳第44段）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 趙破奴（匈奴列傳第44段） | [《史記・匈奴列傳》][1739] | [JSON](z0l_1wp_de1.json) |
| `A` | 安國（趙破奴子） | [《史記・衛將軍驃騎列傳》][1740] | [JSON](z0l_1wp_de1_A.json) |

</details>

<details><summary><code>z1h_j3h_k7e</code> 髙辛氏（鄭世家引語候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 髙辛氏 | [《史記・鄭世家》][1671] | [JSON](z1h_j3h_k7e.json) |
| `A` | 閼伯 | [《史記・鄭世家》][1671] | [JSON](z1h_j3h_k7e_A.json) |
| `B` | 實沈 | [《史記・鄭世家》][1671] | [JSON](z1h_j3h_k7e_B.json) |

</details>

<details><summary><code>z5z_p09_02j</code> 孫孺（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫孺 | [《三國志・宗室傳》][1531] | [JSON](z5z_p09_02j.json) |
| `A` | 孫香〔字文陽〕 | [《三國志・宗室傳》][1531] | [JSON](z5z_p09_02j_A.json) |

</details>

<details><summary><code>z6b_99m_p1s</code> 臧庸民（臧榮緒父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 臧庸民（臧榮緒父） | [《南齊書・高逸》][1154] | [JSON](z6b_99m_p1s.json) |
| `A` | 臧榮緒（東莞莒人，撰晉書） | [《南齊書・高逸》][1154] | [JSON](z6b_99m_p1s_A.json) |

</details>

<details><summary><code>z8c_kq5_fri</code> 安成康王秀〔梁〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 安成康王秀〔梁〕 | [《梁書・裴子野 顧協 徐摛 鮑泉》][867]、[《梁書・太祖五王》][828]、[《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][835] | [JSON](z8c_kq5_fri.json) |
| `A` | 蕭機（安成煬王，字智通） | [《陳書・列傳第十一: 王沖 王通 袁敬》][83] | [JSON](z8c_kq5_fri_A.json) |

</details>

<details><summary><code>z8l_wje_08d</code> 卜商（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 卜商 | [《史記・仲尼弟子列傳》][1696] | [JSON](z8l_wje_08d.json) |
| `A` | 卜商之子 | [《史記・仲尼弟子列傳》][1696] | [JSON](z8l_wje_08d_A.json) |

</details>

<details><summary><code>z9d_qn5_wg8</code> 路人（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 路人 | [《史記・朝鮮列傳》][1744] | [JSON](z9d_qn5_wg8.json) |
| `A` | 最 | [《史記・建元以來侯者年表》][2347] | [JSON](z9d_qn5_wg8_A.json) |

</details>

<details><summary><code>z9e_8iy_7ah</code> 崔輯（11 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 崔輯 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2186] | [JSON](z9e_8iy_7ah.json) |
| `A` | 崔攸之 | [《北史・崔光 崔亮》][28]、[《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2186] | [JSON](z9e_8iy_7ah_A.json) |
| `B` | 崔目連 | [《北史・崔光 崔亮》][28]、[《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2186] | [JSON](z9e_8iy_7ah_B.json) |
| `C` | 崔修之 | [《北史・崔光 崔亮》][28] | [JSON](z9e_8iy_7ah_C.json) |
| `D` | 崔道固 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2186] | [JSON](z9e_8iy_7ah_D.json) |
| `DA` | 崔景微 | [《宋書・薛安都 沈文秀 崔道固》][2079]、[《宋書・薛安都 沈文秀 崔道固》][2080] | [JSON](z9e_8iy_7ah_DA.json) |
| `DB` | 崔景徽 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2186] | [JSON](z9e_8iy_7ah_DB.json) |
| `DBA` | 崔休纂 | [《北史・崔光 崔亮》][28]、[《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2186] | [JSON](z9e_8iy_7ah_DBA.json) |
| `DC` | 崔景業 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2186] | [JSON](z9e_8iy_7ah_DC.json) |
| `DCA` | 崔休緒 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2186] | [JSON](z9e_8iy_7ah_DCA.json) |
| `DD` | 崔景淵 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2186] | [JSON](z9e_8iy_7ah_DD.json) |

</details>

<details><summary><code>zan_qcc_jy5</code> 陳文公（田世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陳文公 | [《史記・田敬仲完世家》][1675] | [JSON](zan_qcc_jy5.json) |
| `A` | 陳厲公他 | [《史記・田敬仲完世家》][1675] | [JSON](zan_qcc_jy5_A.json) |

</details>

<details><summary><code>zba_hzr_ebw</code> 馬援（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 馬援 | [《三國志・徐胡二王傳》][1490] | [JSON](zba_hzr_ebw.json) |
| `A` | 漢明德馬皇后（伏波將軍馬援小女） | [《後漢書・皇后紀》][201]、[《後漢書・皇后紀》][202] | [JSON](zba_hzr_ebw_A.json) |

</details>

<details><summary><code>zf4_z2k_9s8</code> 章道蓋（齊廣平太守）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 章道蓋（齊廣平太守） | [《陳書・列傳第五: 黃法抃 淳于量 章昭達》][75] | [JSON](zf4_z2k_9s8.json) |
| `A` | 章法尚（梁揚州議曹從事） | [《陳書・列傳第五: 黃法抃 淳于量 章昭達》][75] | [JSON](zf4_z2k_9s8_A.json) |
| `AA` | 章昭達（字伯通） | [《陳書・列傳第五: 黃法抃 淳于量 章昭達》][75] | [JSON](zf4_z2k_9s8_AA.json) |

</details>

<details><summary><code>zk0_g6b_nbq</code> 伍奢（楚篇候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 伍奢 | [《史記・楚世家》][1669] | [JSON](zk0_g6b_nbq.json) |
| `A` | 伍尚 | [《史記・楚世家》][1669] | [JSON](zk0_g6b_nbq_A.json) |
| `B` | 伍胥 | [《史記・楚世家》][1669] | [JSON](zk0_g6b_nbq_B.json) |

</details>

<details><summary><code>zql_k3t_8ro</code> 先軫（重耳五士）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 先軫（重耳五士） | [《史記・晉世家》][1668] | [JSON](zql_k3t_8ro.json) |
| `A` | 先縠（右行將） | [《史記・晉世家》][1668] | [JSON](zql_k3t_8ro_A.json) |

</details>

<details><summary><code>zrx_2ip_d1p</code> 張負（陳丞相世家候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張負 | [《史記・陳丞相世家》][1685] | [JSON](zrx_2ip_d1p.json) |
| `*A` | 張氏女 | [《史記・陳丞相世家》][1685] | [JSON](zrx_2ip_d1p_%2AA.json) |
| `A` | 張仲 | [《史記・陳丞相世家》][1685] | [JSON](zrx_2ip_d1p_A.json) |

</details>

<details><summary><code>zuk_gqq_7g8</code> 趙昚（宋孝宗）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 趙昚（宋孝宗） | [《宋史・本紀第三十三 孝宗一》][1848]、[《宋史・本紀第三十六 光宗》][1849] | [JSON](zuk_gqq_7g8.json) |
| `A` | 趙惇（宋光宗） | [《宋史・本紀第三十六 光宗》][1849]、[《宋史・本紀第三十七 寧宗一》][1850]、[《宋史・后妃下》][1855] | [JSON](zuk_gqq_7g8_A.json) |
| `AA` | 趙擴（宋寧宗） | [《宋史・本紀第三十七 寧宗一》][1850] | [JSON](zuk_gqq_7g8_AA.json) |

</details>

<details><summary><code>zwr_jel_e3l</code> 齊宣公（田世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 齊宣公 | [《史記・田敬仲完世家》][1675] | [JSON](zwr_jel_e3l.json) |
| `A` | 康公貸 | [《史記・田敬仲完世家》][1675] | [JSON](zwr_jel_e3l_A.json) |

</details>

<details><summary><code>zz1_0tr_xni</code> 夏侯詳（字叔業，夏侯亶父）（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 夏侯詳（字叔業，夏侯亶父） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][851] | [JSON](zz1_0tr_xni.json) |
| `A` | 夏侯亶（字世龍，夏侯詳長子） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][851] | [JSON](zz1_0tr_xni_A.json) |
| `AA` | 夏侯誼（夏侯亶子，襲豐城公） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][851] | [JSON](zz1_0tr_xni_AA.json) |
| `AB` | 夏侯損（夏侯誼弟） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][851] | [JSON](zz1_0tr_xni_AB.json) |
| `B` | 夏侯夔（字季龍，夏侯亶弟） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][852] | [JSON](zz1_0tr_xni_B.json) |
| `BA` | 夏侯撰（夏侯夔子，太僕卿） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][852] | [JSON](zz1_0tr_xni_BA.json) |
| `BB` | 夏侯譒（夏侯撰弟） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][852] | [JSON](zz1_0tr_xni_BB.json) |

</details>

[22]: https://zh.wikisource.org/w/index.php?oldid=14168301
[28]: https://zh.wikisource.org/w/index.php?title=北史/卷044&oldid=2183262
[42]: https://zh.wikisource.org/w/index.php?oldid=14168417
[75]: https://zh.wikisource.org/w/index.php?oldid=1488472
[83]: https://zh.wikisource.org/w/index.php?oldid=1544244
[89]: https://zh.wikisource.org/w/index.php?oldid=1544244
[90]: https://zh.wikisource.org/w/index.php?oldid=1544244
[103]: https://zh.wikisource.org/w/index.php?oldid=1494985
[115]: https://zh.wikisource.org/w/index.php?oldid=14167310
[136]: https://www.dpm.org.cn/collection/impres/230096.html
[160]: https://zh.wikisource.org/w/index.php?oldid=2562101
[161]: https://zh.wikisource.org/w/index.php?oldid=2315084
[162]: https://zh.wikisource.org/w/index.php?oldid=2154540
[163]: https://zh.wikisource.org/w/index.php?oldid=2154541
[164]: https://zh.wikisource.org/w/index.php?oldid=7903647
[165]: https://zh.wikisource.org/w/index.php?title=漢書/卷035&oldid=2605377
[173]: https://github.com/kanripo/KR2a0007/blob/683113d4baf6febecaf2ccb7913df87c4d68d454/KR2a0007_063.txt
[177]: https://zh.wikisource.org/w/index.php?oldid=8739370
[180]: https://zh.wikisource.org/w/index.php?oldid=8742343
[181]: https://zh.wikisource.org/w/index.php?oldid=8742343
[185]: https://zh.wikisource.org/w/index.php?oldid=2648654
[186]: https://zh.wikisource.org/w/index.php?oldid=2648654
[187]: https://zh.wikisource.org/w/index.php?oldid=2457360
[189]: https://zh.wikisource.org/w/index.php?oldid=2565683
[190]: https://zh.wikisource.org/w/index.php?oldid=2457363
[191]: https://zh.wikisource.org/w/index.php?oldid=2457366
[192]: https://zh.wikisource.org/w/index.php?oldid=2457367
[193]: https://zh.wikisource.org/w/index.php?oldid=2572969
[194]: https://zh.wikisource.org/w/index.php?oldid=2572965
[195]: https://zh.wikisource.org/w/index.php?oldid=2457393
[198]: https://github.com/kanripo/KR2a0009/blob/6db36b6dcbe843b825354c22e9be9193d0137c04/KR2a0009_009.txt
[201]: https://zh.wikisource.org/w/index.php?oldid=8737760
[202]: https://zh.wikisource.org/w/index.php?oldid=8737760
[204]: https://zh.wikisource.org/w/index.php?oldid=2457313
[206]: https://zh.wikisource.org/w/index.php?oldid=2457461
[207]: https://zh.wikisource.org/w/index.php?oldid=2439328
[208]: https://zh.wikisource.org/w/index.php?oldid=1549947
[212]: https://zh.wikisource.org/w/index.php?title=後漢書/卷52&oldid=1956641
[213]: https://zh.wikisource.org/w/index.php?oldid=1753313
[214]: https://github.com/kanripo/KR2a0009/blob/6db36b6dcbe843b825354c22e9be9193d0137c04/KR2a0009_092.txt
[216]: https://github.com/kanripo/KR2a0009/blob/6db36b6dcbe843b825354c22e9be9193d0137c04/KR2a0009_094.txt
[310]: https://zh.wikisource.org/w/index.php?oldid=1543614
[311]: https://zh.wikisource.org/w/index.php?oldid=1543614
[321]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7035&oldid=2506399
[329]: https://zh.wikisource.org/w/index.php?title=晉書/卷039&oldid=2108782
[346]: https://zh.wikisource.org/w/index.php?oldid=1775345
[363]: https://zh.wikisource.org/w/index.php?oldid=7904591
[373]: https://zh.wikisource.org/w/index.php?oldid=2595666
[381]: https://zh.wikisource.org/w/index.php?oldid=2605147
[403]: https://zh.wikisource.org/w/index.php?oldid=2413329
[406]: https://zh.wikisource.org/w/index.php?oldid=2413329
[409]: https://zh.wikisource.org/w/index.php?oldid=2413329
[412]: https://zh.wikisource.org/w/index.php?oldid=2413329
[416]: https://zh.wikisource.org/w/index.php?oldid=1775463
[419]: https://zh.wikisource.org/w/index.php?oldid=1775463
[420]: https://zh.wikisource.org/w/index.php?oldid=1775463
[421]: https://zh.wikisource.org/w/index.php?oldid=1775463
[424]: https://zh.wikisource.org/w/index.php?oldid=1775463
[430]: https://zh.wikisource.org/w/index.php?oldid=1775463
[444]: https://zh.wikisource.org/w/index.php?oldid=2650517
[447]: https://zh.wikisource.org/w/index.php?oldid=2650517
[449]: https://zh.wikisource.org/w/index.php?oldid=2650517
[458]: https://zh.wikisource.org/w/index.php?oldid=2413335
[460]: https://zh.wikisource.org/w/index.php?oldid=2413335
[472]: https://zh.wikisource.org/w/index.php?oldid=2413335
[475]: https://zh.wikisource.org/w/index.php?oldid=7903772
[476]: https://zh.wikisource.org/w/index.php?oldid=7903772
[484]: https://zh.wikisource.org/w/index.php?oldid=2629226
[490]: https://zh.wikisource.org/w/index.php?oldid=2629226
[495]: https://zh.wikisource.org/w/index.php?oldid=2025242
[534]: https://zh.wikisource.org/w/index.php?oldid=1527632
[547]: https://zh.wikisource.org/w/index.php?oldid=2592755
[552]: https://zh.wikisource.org/w/index.php?oldid=2592755
[562]: https://zh.wikisource.org/w/index.php?oldid=2581578
[588]: https://zh.wikisource.org/w/index.php?oldid=2595541
[615]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8+%28%E5%9B%9B%E5%BA%AB%E5%85%A8%E6%9B%B8%E6%9C%AC%29%2F%E5%8D%B7075&oldid=761900
[619]: https://zh.wikisource.org/w/index.php?title=晉書/卷075&oldid=2645530
[649]: https://zh.wikisource.org/w/index.php?oldid=2835641
[650]: https://zh.wikisource.org/w/index.php?oldid=1548000
[651]: https://zh.wikisource.org/w/index.php?oldid=1548000
[665]: https://commons.wikimedia.org/w/index.php?oldid=979438884
[667]: https://zh.wikisource.org/w/index.php?title=晉書/卷096&oldid=2625341
[728]: https://zh.wikisource.org/w/index.php?oldid=2296327
[739]: https://zh.wikisource.org/w/index.php?oldid=14168892
[750]: https://zh.wikisource.org/w/index.php?oldid=14168911
[792]: https://zh.wikisource.org/w/index.php?oldid=1566494
[828]: https://zh.wikisource.org/w/index.php?oldid=1513347
[835]: https://zh.wikisource.org/w/index.php?oldid=1511478
[851]: https://zh.wikisource.org/w/index.php?oldid=1511902
[852]: https://zh.wikisource.org/w/index.php?oldid=1511902
[867]: https://zh.wikisource.org/w/index.php?title=%E6%A2%81%E6%9B%B8%2F%E5%8D%B730&oldid=1508510
[868]: https://zh.wikisource.org/w/index.php?oldid=1530926
[874]: https://zh.wikisource.org/w/index.php?oldid=14167193
[914]: https://github.com/kanripo/KR2a0038/blob/eccd6fe93126bde61b837240e6142e1343c22639/KR2a0038_009.txt
[926]: https://github.com/kanripo/KR2a0038/blob/eccd6fe93126bde61b837240e6142e1343c22639/KR2a0038_113.txt
[971]: https://commons.wikimedia.org/w/index.php?oldid=703777584
[972]: https://zh.wikisource.org/w/index.php?title=南齊書/卷20&oldid=2074177
[981]: https://zh.wikisource.org/w/index.php?oldid=1545488
[989]: https://zh.wikisource.org/w/index.php?oldid=1508012
[1000]: https://zh.wikisource.org/w/index.php?oldid=1513918
[1001]: https://zh.wikisource.org/w/index.php?oldid=1513918
[1014]: https://github.com/kanripo/KR2a0017/blob/787dd9a7da495542e8f17c26c96900ce37b2c211/KR2a0017_033.txt
[1037]: https://zh.wikisource.org/w/index.php?title=南齊書/卷40&oldid=2272748
[1045]: https://zh.wikisource.org/w/index.php?oldid=2272748
[1064]: https://zh.wikisource.org/w/index.php?oldid=2044621
[1080]: https://zh.wikisource.org/w/index.php?oldid=2400356
[1115]: https://zh.wikisource.org/w/index.php?title=南齊書/卷48&oldid=1511898
[1116]: https://zh.wikisource.org/w/index.php?oldid=1511898
[1138]: https://zh.wikisource.org/w/index.php?oldid=1504716
[1142]: https://zh.wikisource.org/w/index.php?oldid=2371079
[1154]: https://zh.wikisource.org/w/index.php?oldid=1762878
[1186]: https://commons.wikimedia.org/w/index.php?oldid=1298729844
[1187]: https://zh.wikisource.org/w/index.php?title=南史/卷11&oldid=2288359
[1214]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1230]: https://zh.wikisource.org/w/index.php?oldid=1963381
[1234]: https://zh.wikisource.org/w/index.php?oldid=1963381
[1283]: https://zh.wikisource.org/w/index.php?oldid=1477957
[1287]: https://zh.wikisource.org/w/index.php?oldid=1477957
[1317]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1331]: https://zh.wikisource.org/w/index.php?oldid=1765279
[1342]: https://zh.wikisource.org/w/index.php?oldid=12757141
[1347]: https://zh.wikisource.org/w/index.php?oldid=1477359
[1350]: https://zh.wikisource.org/w/index.php?oldid=1511857
[1351]: https://zh.wikisource.org/w/index.php?oldid=1511857
[1352]: https://zh.wikisource.org/w/index.php?oldid=1511857
[1364]: https://zh.wikisource.org/w/index.php?oldid=1489333
[1404]: https://zh.wikisource.org/w/index.php?oldid=14168197
[1405]: https://zh.wikisource.org/w/index.php?oldid=1484916
[1446]: https://www.quanxue.cn/ls_zhengshi/qingshi/qingshi214.html
[1468]: https://github.com/kanripo/KR2a0012/blob/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_010.txt
[1490]: https://github.com/kanripo/KR2a0012/blob/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_027.txt
[1520]: https://zh.wikisource.org/w/index.php?oldid=2085144
[1531]: https://zh.wikisource.org/w/index.php?oldid=12758417
[1534]: https://zh.wikisource.org/w/index.php?oldid=12758417
[1535]: https://zh.wikisource.org/w/index.php?oldid=12758417
[1536]: https://zh.wikisource.org/w/index.php?oldid=12758417
[1540]: https://zh.wikisource.org/w/index.php?oldid=12758417
[1557]: https://zh.wikisource.org/w/index.php?oldid=2086397
[1561]: https://zh.wikisource.org/w/index.php?oldid=2086397
[1562]: https://zh.wikisource.org/w/index.php?oldid=2086397
[1569]: https://zh.wikisource.org/w/index.php?oldid=2387393
[1577]: https://zh.wikisource.org/w/index.php?oldid=2603286
[1585]: https://zh.wikisource.org/w/index.php?oldid=12760859
[1600]: https://zh.wikisource.org/w/index.php?oldid=2638131
[1636]: https://zh.wikisource.org/w/index.php?oldid=2263487
[1637]: https://zh.wikisource.org/w/index.php?oldid=2263487
[1639]: https://zh.wikisource.org/w/index.php?oldid=2263487
[1650]: https://zh.wikisource.org/w/index.php?title=史記/卷004&oldid=7909147
[1651]: https://zh.wikisource.org/w/index.php?title=史記/卷005&oldid=8744286
[1652]: https://zh.wikisource.org/w/index.php?title=史記/卷006&oldid=7907969
[1654]: https://zh.wikisource.org/w/index.php?title=史記/卷008&oldid=2440965
[1655]: https://zh.wikisource.org/w/index.php?title=史記/卷009&oldid=2087062
[1656]: https://zh.wikisource.org/w/index.php?title=史記/卷010&oldid=2599229
[1657]: https://zh.wikisource.org/w/index.php?title=史記/卷011&oldid=2520527
[1658]: https://zh.wikisource.org/w/index.php?title=史記/卷012&oldid=8733061
[1661]: https://zh.wikisource.org/w/index.php?title=史記/卷032&oldid=445042
[1662]: https://zh.wikisource.org/w/index.php?title=史記/魯周公世家&oldid=7909289
[1663]: https://zh.wikisource.org/w/index.php?title=史記/卷034&oldid=2559287
[1664]: https://zh.wikisource.org/w/index.php?title=史記/卷035&oldid=8737302
[1666]: https://zh.wikisource.org/w/index.php?title=史記/卷037&oldid=5977124
[1668]: https://zh.wikisource.org/w/index.php?title=史記/卷039&oldid=2588534
[1669]: https://zh.wikisource.org/w/index.php?title=史記/卷040&oldid=8736796
[1670]: https://zh.wikisource.org/w/index.php?title=史記/卷041&oldid=2018395
[1671]: https://zh.wikisource.org/w/index.php?title=史記/卷042&oldid=2016409
[1672]: https://zh.wikisource.org/w/index.php?title=史記/卷043&oldid=7903603
[1674]: https://zh.wikisource.org/w/index.php?title=史記/卷045&oldid=7903607
[1675]: https://zh.wikisource.org/w/index.php?title=史記/卷046&oldid=2560838
[1678]: https://zh.wikisource.org/w/index.php?title=史記/卷049&oldid=7903610
[1679]: https://zh.wikisource.org/w/index.php?title=史記/卷050&oldid=8737728
[1681]: https://zh.wikisource.org/w/index.php?title=史記/卷052&oldid=5977113
[1682]: https://zh.wikisource.org/w/index.php?title=史記/卷053&oldid=2087971
[1685]: https://zh.wikisource.org/w/index.php?title=史記/卷056&oldid=1961615
[1686]: https://zh.wikisource.org/w/index.php?title=史記/卷057&oldid=1569360
[1687]: https://zh.wikisource.org/w/index.php?title=史記/卷058&oldid=8735555
[1688]: https://zh.wikisource.org/w/index.php?title=史記/卷059&oldid=2621125
[1689]: https://zh.wikisource.org/w/index.php?title=史記/卷060&oldid=7909290
[1696]: https://zh.wikisource.org/w/index.php?title=史記/卷067&oldid=7869003
[1697]: https://zh.wikisource.org/w/index.php?title=史記/卷068&oldid=8764712
[1699]: https://zh.wikisource.org/w/index.php?title=史記/卷070&oldid=2621148
[1700]: https://zh.wikisource.org/w/index.php?title=史記/卷071&oldid=2621152
[1705]: https://zh.wikisource.org/w/index.php?title=史記/卷076&oldid=7909284
[1713]: https://zh.wikisource.org/w/index.php?title=史記/卷084&oldid=1568305
[1722]: https://zh.wikisource.org/w/index.php?title=史記/卷093&oldid=368019
[1724]: https://zh.wikisource.org/w/index.php?title=史記/卷095&oldid=2298709
[1725]: https://zh.wikisource.org/w/index.php?title=史記/卷096&oldid=8770206
[1733]: https://zh.wikisource.org/w/index.php?title=史記/卷104&oldid=8739534
[1735]: https://zh.wikisource.org/w/index.php?title=史記/卷106&oldid=405869
[1738]: https://zh.wikisource.org/w/index.php?title=史記/卷109&oldid=1765440
[1739]: https://zh.wikisource.org/w/index.php?title=史記/卷110&oldid=8735645
[1740]: https://zh.wikisource.org/w/index.php?title=史記/卷111&oldid=8730225
[1743]: https://zh.wikisource.org/w/index.php?title=史記/卷114&oldid=8735633
[1744]: https://zh.wikisource.org/w/index.php?title=史記/卷115&oldid=439220
[1747]: https://zh.wikisource.org/w/index.php?title=史記/卷118&oldid=7904122
[1750]: https://zh.wikisource.org/w/index.php?title=史記/卷121&oldid=8735621
[1751]: https://zh.wikisource.org/w/index.php?title=史記/卷122&oldid=7904124
[1780]: https://zh.wikisource.org/w/index.php?oldid=2567462
[1848]: https://github.com/kanripo/KR2a0032/blob/144d5640186b8e519673e5603a18667e55b1f449/KR2a0032_033.txt
[1849]: https://github.com/kanripo/KR2a0032/blob/144d5640186b8e519673e5603a18667e55b1f449/KR2a0032_036.txt
[1850]: https://github.com/kanripo/KR2a0032/blob/144d5640186b8e519673e5603a18667e55b1f449/KR2a0032_037.txt
[1855]: https://github.com/kanripo/KR2a0032/blob/144d5640186b8e519673e5603a18667e55b1f449/KR2a0032_243.txt
[1879]: https://zh.wikisource.org/w/index.php?oldid=2634831
[1896]: https://zh.wikisource.org/w/index.php?oldid=2118581
[1897]: https://raw.githubusercontent.com/kanripo/KR2a0016/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_046.txt
[1910]: https://zh.wikisource.org/w/index.php?oldid=2118581
[1944]: https://zh.wikisource.org/w/index.php?oldid=1791560
[1950]: https://zh.wikisource.org/w/index.php?oldid=1791560
[1951]: https://zh.wikisource.org/w/index.php?oldid=1791560
[1953]: https://zh.wikisource.org/w/index.php?oldid=1791560
[1954]: https://zh.wikisource.org/w/index.php?oldid=1791560
[1955]: https://zh.wikisource.org/w/index.php?oldid=1791560
[1956]: https://zh.wikisource.org/w/index.php?oldid=1791560
[1971]: https://zh.wikisource.org/w/index.php?oldid=2118585
[2006]: https://zh.wikisource.org/w/index.php?oldid=2371899
[2007]: https://zh.wikisource.org/w/index.php?oldid=2371899
[2008]: https://zh.wikisource.org/w/index.php?oldid=2371899
[2012]: https://zh.wikisource.org/w/index.php?oldid=2190655
[2013]: https://zh.wikisource.org/w/index.php?oldid=2190655
[2014]: https://zh.wikisource.org/w/index.php?oldid=2190655
[2019]: https://zh.wikisource.org/w/index.php?title=宋書/卷52&oldid=2190655
[2031]: https://zh.wikisource.org/w/index.php?title=%E5%AE%8B%E6%9B%B8/%E5%8D%B760&oldid=1996694
[2054]: https://zh.wikisource.org/w/index.php?oldid=1997726
[2055]: https://zh.wikisource.org/w/index.php?oldid=1997726
[2079]: https://zh.wikisource.org/w/index.php?title=宋書/卷88&oldid=2069210
[2080]: https://zh.wikisource.org/w/index.php?title=宋書/卷88&oldid=2069210
[2103]: https://zh.wikisource.org/w/index.php?oldid=1962755
[2186]: https://zh.wikisource.org/w/index.php?title=魏書/卷24&oldid=2021236
[2187]: https://raw.githubusercontent.com/kanripo/KR2a0020/17b6525eb5aaa878b9640f5a61e90da934ce5fc4/KR2a0020_024.txt
[2188]: https://zh.wikisource.org/w/index.php?oldid=2021236
[2190]: https://raw.githubusercontent.com/kanripo/KR2a0020/17b6525eb5aaa878b9640f5a61e90da934ce5fc4/KR2a0020_035.txt
[2192]: https://github.com/kanripo/KR2a0020/blob/17b6525eb5aaa878b9640f5a61e90da934ce5fc4/KR2a0020_038.txt
[2199]: https://zh.wikisource.org/w/index.php?title=%E9%AD%8F%E6%9B%B8%2F%E5%8D%B758&oldid=2087998
[2219]: https://zh.wikisource.org/w/index.php?oldid=14169160
[2225]: https://zh.wikisource.org/w/index.php?oldid=14169167
[2245]: https://zh.wikisource.org/w/index.php?oldid=14169246
[2260]: https://www.quanxue.cn/ls_zhengshi/yuanshi/yuanshi22.html
[2264]: https://www.quanxue.cn/ls_zhengshi/yuanshi/yuanshi31.html
[2266]: https://www.quanxue.cn/ls_zhengshi/yuanshi/yuanshi37.html
[2267]: https://www.quanxue.cn/ls_zhengshi/yuanshi/yuanshi38.html
[2336]: https://zh.wikisource.org/w/index.php?oldid=2689999
[2340]: https://zh.wikisource.org/w/index.php?title=史記/卷013&oldid=2606991
[2342]: https://zh.wikisource.org/w/index.php?title=史記/卷015&oldid=2607002
[2344]: https://zh.wikisource.org/w/index.php?title=史記/卷017&oldid=2607010
[2346]: https://zh.wikisource.org/w/index.php?title=史記/卷019&oldid=6359260
[2347]: https://zh.wikisource.org/w/index.php?title=史記/卷020&oldid=2607036
[2348]: https://zh.wikisource.org/w/index.php?title=史記/卷021&oldid=2607037
