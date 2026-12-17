# 人物 JSON 索引

可重建匯出，涵蓋目前已標註資料，包含明示選用的暫定跨篇同指；原 ID、證據與判讀均保留。並非全部史料或完整覆核。

程式可讀取 [index.json](index.json)，再依各筆 `path` 取得人物資料。重新產生：`python3 scripts/export_person_bundles.py`。

出生排行與籍貫結構化欄位仍在逐篇回填；缺欄位不代表來源沒有此資訊。提及頻次依固定見證的獨立位置計算；原始錨點完整保留，同位置節引重出另列raw／duplicate與對應群組，不代表來源權威度。

已接合父系見 [家族組裝資料](../../registry/family-assemblies.json)。`assembled_identity.person_id` 是共用家族根的組裝 ID，`source_person_ids` 保留各篇候選；父子及同指證據可由記錄 ID 回查。缺代節點另有 `ancestor_person_id`、`generation_distance` 與空值中間世代；父親空值不表示它另成一族。

點選家族標題可展開或收起後代。`*` 表示缺名世代，不建立人物，也不表示不同缺名位置是同一人。表內只列家族根後的 ID 尾碼；根人物以「根」表示，完整 ID 保留於家族標題及 JSON。最多提及來源另列一欄，同數並列；提及次數不代表史料優先權。已完成格式遷移的舊 ID 與 JSON 入口已撤除；待身份覆核的來源候選仍分存。

尚未連入同族的人物見 [獨立人物索引](unconnected.md)。

## 可展開家族


[第1頁](README.md) · [第2頁](families-002.md) · [第3頁](families-003.md) · [第4頁](families-004.md)

<details><summary><code>y6r_89b_6ft</code> 王接〔河東猗氏，字祖遊〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王接〔河東猗氏，字祖遊〕 | [《晉書・皇甫謐 摯虞 束皙 王接》][349] | [JSON](y6r_89b_6ft.json) |
| `A` | 王愆期〔本紀來源局部〕 | [《晉書・溫嶠 郗鑒》][533] | [JSON](y6r_89b_6ft_A.json) |

</details>

<details><summary><code>y73_ysx_y5x</code> 王牢（王玄謨祖）（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王牢（王玄謨祖） | [《宋書・朱脩之 宗愨 王玄謨》][2026] | [JSON](y73_ysx_y5x.json) |
| `A` | 王秀（王玄謨父） | [《宋書・朱脩之 宗愨 王玄謨》][2026] | [JSON](y73_ysx_y5x_A.json) |
| `AA` | 王玄謨 | [《宋書・朱脩之 宗愨 王玄謨》][2026] | [JSON](y73_ysx_y5x_AA.json) |
| `AAA` | 王深（王玄謨子） | [《南史・王鎮惡　朱齡石　毛脩之　傅弘之　朱脩之　王玄謨》][1205]、[《宋書・朱脩之 宗愨 王玄謨》][2025] | [JSON](y73_ysx_y5x_AAA.json) |
| `AAAA` | 王繢（王深子，王玄謨孫） | [《南史・王鎮惡　朱齡石　毛脩之　傅弘之　朱脩之　王玄謨》][1205]、[《宋書・朱脩之 宗愨 王玄謨》][2025] | [JSON](y73_ysx_y5x_AAAA.json) |
| `AAB` | 王寬（王玄謨子） | [《南齊書・劉懷珍 李安民 王玄載》][964] | [JSON](y73_ysx_y5x_AAB.json) |
| `AAC` | 王瞻（字明遠，一字叔鸞，王玄謨子） | [《南史・王鎮惡　朱齡石　毛脩之　傅弘之　朱脩之　王玄謨》][1209] | [JSON](y73_ysx_y5x_AAC.json) |

</details>

<details><summary><code>y97_huh_vuz</code> 秦襄公（34 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 秦襄公 | [《史記・秦本紀》][1623] | [JSON](y97_huh_vuz.json) |
| `A` | 秦文公 | [《史記・秦本紀》][1623] | [JSON](y97_huh_vuz_A.json) |
| `AA` | 靜公（卷末世系） | [《史記・秦始皇本紀》][1624] | [JSON](y97_huh_vuz_AA.json) |
| `AAA` | 憲公（卷末世系） | [《史記・秦始皇本紀》][1624] | [JSON](y97_huh_vuz_AAA.json) |
| `AAAA` | 秦德公 | [《史記・秦本紀》][1623] | [JSON](y97_huh_vuz_AAAA.json) |
| `AAAAA` | 秦穆公 | [《史記・秦本紀》][1623] | [JSON](y97_huh_vuz_AAAAA.json) |
| `AAAAAA` | 秦康公 | [《史記・秦本紀》][1623] | [JSON](y97_huh_vuz_AAAAAA.json) |
| `AAAAAAA` | 秦共公 | [《史記・秦本紀》][1623] | [JSON](y97_huh_vuz_AAAAAAA.json) |
| `AAAAAAAA` | 秦桓公 | [《史記・秦本紀》][1623] | [JSON](y97_huh_vuz_AAAAAAAA.json) |
| `AAAAAAAAA` | 秦景公 | [《史記・秦本紀》][1623] | [JSON](y97_huh_vuz_AAAAAAAAA.json) |
| `AAAAAAAAAA` | 秦哀公 | [《史記・秦本紀》][1623] | [JSON](y97_huh_vuz_AAAAAAAAAA.json) |
| `AAAAAAAAAAA` | 秦夷公 | [《史記・秦本紀》][1623] | [JSON](y97_huh_vuz_AAAAAAAAAAA.json) |
| `AAAAAAAAAAAA` | 秦惠公（夷公子） | [《史記・秦本紀》][1623] | [JSON](y97_huh_vuz_AAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAA` | 秦悼公 | [《史記・秦本紀》][1623]、[《史記・秦始皇本紀》][1624] | [JSON](y97_huh_vuz_AAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAA` | 秦厲共公 | [《史記・秦本紀》][1623] | [JSON](y97_huh_vuz_AAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAA` | 秦躁公 | [《史記・秦本紀》][1623] | [JSON](y97_huh_vuz_AAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAB` | 剌龔公（本文字形） | [《史記・秦始皇本紀》][1624] | [JSON](y97_huh_vuz_AAAAAAAAAAAAAB.json) |
| `AAAAAAAAAAAAABA` | 秦懷公 | [《史記・秦本紀》][1623] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABA.json) |
| `AAAAAAAAAAAAABAA` | 昭子（秦懷公太子） | [《史記・秦本紀》][1623] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABAA.json) |
| `AAAAAAAAAAAAABAAA` | 秦靈公 | [《史記・秦本紀》][1623] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABAAA.json) |
| `AAAAAAAAAAAAABAAAA` | 秦獻公 | [《史記・秦本紀》][1623] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABAAAA.json) |
| `AAAAAAAAAAAAABAAAAA` | 秦孝公 | [《史記・商君列傳》][1669] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABAAAAA.json) |
| `AAAAAAAAAAAAABAAAAAA` | 秦惠王 | [《史記・張儀列傳》][1671] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABAAAAAA.json) |
| `AAAAAAAAAAAAABAAAAAAA` | 秦武王 | [《史記・樗里子甘茂列傳》][1672] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABAAAAAAA.json) |
| `AAAAAAAAAAAAABAAAAAAB` | 秦惠王女（燕太子婦） | [《史記・燕召公世家》][1635] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABAAAAAAB.json) |
| `AAAAAAAAAAAAABAB` | 秦簡公 | [《史記・秦本紀》][1623] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABAB.json) |
| `AAAAAAAAAAAAABABA` | 秦惠公（簡公子） | [《史記・秦本紀》][1623] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABABA.json) |
| `AAAAAAAAAAAAABABAA` | 出子（秦惠公子） | [《史記・秦本紀》][1623] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABABAA.json) |
| `AAAAAAAAAB` | 畢公（秦卷末世系） | [《史記・秦始皇本紀》][1624] | [JSON](y97_huh_vuz_AAAAAAAAAB.json) |
| `AAAAB` | 秦宣公 | [《史記・秦本紀》][1623] | [JSON](y97_huh_vuz_AAAAB.json) |
| `AAAAC` | 秦成公 | [《史記・秦本紀》][1623] | [JSON](y97_huh_vuz_AAAAC.json) |
| `AAAB` | 秦武公 | [《史記・秦本紀》][1623] | [JSON](y97_huh_vuz_AAAB.json) |
| `AAABA` | 白（秦武公子） | [《史記・秦本紀》][1623] | [JSON](y97_huh_vuz_AAABA.json) |
| `AAAC` | 出子 | [《史記・秦本紀》][1623] | [JSON](y97_huh_vuz_AAAC.json) |

</details>

<details><summary><code>yaj_2vc_98w</code> 吳廣（趙世家娃嬴父候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 吳廣 | [《史記・趙世家》][1644]、[《史記・六國年表》][2288] | [JSON](yaj_2vc_98w.json) |
| `A` | 娃嬴 | [《史記・趙世家》][1644] | [JSON](yaj_2vc_98w_A.json) |

</details>

<details><summary><code>yay_w6f_lis</code> 渾邪（公孫賀父）（衛將軍驃騎列傳候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 渾邪（公孫賀父） | [《史記・衛將軍驃騎列傳》][1712] | [JSON](yay_w6f_lis.json) |
| `A` | 公孫賀 | [《史記・衛將軍驃騎列傳》][1712] | [JSON](yay_w6f_lis_A.json) |
| `AA` | 敬聲（公孫賀子） | [《史記・衛將軍驃騎列傳》][1712] | [JSON](yay_w6f_lis_AA.json) |

</details>

<details><summary><code>yb5_wmb_8wy</code> 奇渥溫海山（元武宗）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 奇渥溫海山（元武宗） | [《元史・本紀第二十二: 武宗一》][2211]、[《元史・本紀第三十一: 明宗》][2215] | [JSON](yb5_wmb_8wy.json) |
| `A` | 奇渥溫和世㻋（元明宗） | [《元史・本紀第三十一: 明宗》][2215]、[《元史・本紀第三十七: 寧宗》][2217]、[《元史・本紀第三十八: 順帝一》][2218] | [JSON](yb5_wmb_8wy_A.json) |
| `AA` | 奇渥溫妥歡帖睦爾（元惠宗） | [《元史・本紀第三十八: 順帝一》][2218] | [JSON](yb5_wmb_8wy_AA.json) |
| `AB` | 奇渥溫懿璘質班（元寧宗） | [《元史・本紀第三十七: 寧宗》][2217] | [JSON](yb5_wmb_8wy_AB.json) |

</details>

<details><summary><code>yb7_oye_f6v</code> 張綰（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張綰 | [《南史・張弘策　庾域　鄭紹叔　呂僧珍　樂藹》][1378] | [JSON](yb7_oye_f6v.json) |
| `A` | 張交 | [《梁書・張緬 弟纘 綰》][851]、[《南史・張弘策　庾域　鄭紹叔　呂僧珍　樂藹》][1378] | [JSON](yb7_oye_f6v_A.json) |

</details>

<details><summary><code>yd9_rqt_a0v</code> 悦〔玄伯祖，北史作悅〕（8 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 悦〔玄伯祖，北史作悅〕 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2154]、[《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2155] | [JSON](yd9_rqt_a0v.json) |
| `A` | 潛〔玄伯父〕 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2154] | [JSON](yd9_rqt_a0v_A.json) |
| `AA` | 崔宏 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2154] | [JSON](yd9_rqt_a0v_AA.json) |
| `AAA` | 簡〔玄伯次子，一名覽〕 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2154] | [JSON](yd9_rqt_a0v_AAA.json) |
| `AAB` | 崔浩 | [《魏書・崔浩》][2156] | [JSON](yd9_rqt_a0v_AAB.json) |
| `AABA` | 崔浩女〔盧遐妻，未名〕 | [《魏書・刁雍 王慧龍 韓延之 袁式》][2158] | [JSON](yd9_rqt_a0v_AABA.json) |
| `AAC` | 崔恬 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2154] | [JSON](yd9_rqt_a0v_AAC.json) |
| `AACA` | 崔恬女〔王慧龍妻，未名〕 | [《魏書・刁雍 王慧龍 韓延之 袁式》][2158] | [JSON](yd9_rqt_a0v_AACA.json) |

</details>

<details><summary><code>yeo_6mv_tut</code> 中潏（17 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 中潏 | [《史記・秦本紀》][1623] | [JSON](yeo_6mv_tut.json) |
| `A` | 蜚廉 | [《史記・秦本紀》][1623] | [JSON](yeo_6mv_tut_A.json) |
| `AA` | 惡來 | [《史記・秦本紀》][1623] | [JSON](yeo_6mv_tut_AA.json) |
| `AAA` | 女防 | [《史記・秦本紀》][1623] | [JSON](yeo_6mv_tut_AAA.json) |
| `AAAA` | 旁皋 | [《史記・秦本紀》][1623] | [JSON](yeo_6mv_tut_AAAA.json) |
| `AAAAA` | 太幾 | [《史記・秦本紀》][1623] | [JSON](yeo_6mv_tut_AAAAA.json) |
| `AAAAAA` | 大駱 | [《史記・秦本紀》][1623] | [JSON](yeo_6mv_tut_AAAAAA.json) |
| `AAAAAAA` | 非子 | [《史記・秦本紀》][1623] | [JSON](yeo_6mv_tut_AAAAAAA.json) |
| `AAAAAAAA` | 秦侯 | [《史記・秦本紀》][1623] | [JSON](yeo_6mv_tut_AAAAAAAA.json) |
| `AAAAAAAAA` | 公伯 | [《史記・秦本紀》][1623] | [JSON](yeo_6mv_tut_AAAAAAAAA.json) |
| `AAAAAAAAAA` | 秦仲 | [《史記・秦本紀》][1623] | [JSON](yeo_6mv_tut_AAAAAAAAAA.json) |
| `AAAAAAAAAAA` | 秦莊公 | [《史記・秦本紀》][1623] | [JSON](yeo_6mv_tut_AAAAAAAAAAA.json) |
| `AAAAAAAAAAAA` | 世父 | [《史記・秦本紀》][1623] | [JSON](yeo_6mv_tut_AAAAAAAAAAAA.json) |
| `AB` | 季勝 | [《史記・秦本紀》][1623] | [JSON](yeo_6mv_tut_AB.json) |
| `ABA` | 孟增 | [《史記・秦本紀》][1623] | [JSON](yeo_6mv_tut_ABA.json) |
| `ABAA` | 衡父 | [《史記・秦本紀》][1623] | [JSON](yeo_6mv_tut_ABAA.json) |
| `ABAAA` | 造父 | [《史記・秦本紀》][1623] | [JSON](yeo_6mv_tut_ABAAA.json) |

</details>

<details><summary><code>yf9_ze1_9ol</code> 李詮（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李詮 | [《舊唐書・列傳第十七: 李靖 李勣》][710] | [JSON](yf9_ze1_9ol.json) |
| `A` | 李靖 | [《舊唐書・列傳第十七: 李靖 李勣》][710] | [JSON](yf9_ze1_9ol_A.json) |

</details>

<details><summary><code>yfm_7fm_2ei</code> 崔朝（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 崔朝 | [《後漢書・崔駰列傳》][199] | [JSON](yfm_7fm_2ei.json) |
| `A` | 崔舒 | [《後漢書・崔駰列傳》][199] | [JSON](yfm_7fm_2ei_A.json) |
| `AA` | 崔篆 | [《後漢書・崔駰列傳》][199] | [JSON](yfm_7fm_2ei_AA.json) |
| `AAA` | 崔毅 | [《後漢書・崔駰列傳》][199] | [JSON](yfm_7fm_2ei_AAA.json) |
| `AAAA` | 崔駰 | [《後漢書・崔駰列傳》][199] | [JSON](yfm_7fm_2ei_AAAA.json) |
| `AAAAA` | 崔瑗 | [《後漢書・崔駰列傳》][199] | [JSON](yfm_7fm_2ei_AAAAA.json) |

</details>

<details><summary><code>ygk_glf_89x</code> 邵乘（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 邵乘 | [《晉書・邵續 李矩 段匹磾 魏浚 郭默》][481] | [JSON](ygk_glf_89x.json) |
| `A` | 邵續 | [《晉書・邵續 李矩 段匹磾 魏浚 郭默》][481] | [JSON](ygk_glf_89x_A.json) |
| `AA` | 邵緝 | [《晉書・邵續 李矩 段匹磾 魏浚 郭默》][481] | [JSON](ygk_glf_89x_AA.json) |
| `AB` | 邵乂 | [《晉書・邵續 李矩 段匹磾 魏浚 郭默》][481] | [JSON](ygk_glf_89x_AB.json) |

</details>

<details><summary><code>ygp_6ym_llq</code> 閻章（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 閻章 | [《後漢書・皇后紀》][191] | [JSON](ygp_6ym_llq.json) |
| `A` | 閻暢 | [《後漢書・皇后紀》][191] | [JSON](ygp_6ym_llq_A.json) |
| `AA` | 閻姬 | [《後漢書・皇后紀》][191] | [JSON](ygp_6ym_llq_AA.json) |

</details>

<details><summary><code>yhm_h9f_8p0</code> 范蠡（越世家候選）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 范蠡 | [《史記・越王勾踐世家》][1642] | [JSON](yhm_h9f_8p0.json) |
| `A` | 朱公長男（越世家未名者） | [《史記・越王勾踐世家》][1642] | [JSON](yhm_h9f_8p0_A.json) |
| `B` | 朱公中男（越世家未名者） | [《史記・越王勾踐世家》][1642] | [JSON](yhm_h9f_8p0_B.json) |
| `C` | 朱公少子（越世家未名者） | [《史記・越王勾踐世家》][1642] | [JSON](yhm_h9f_8p0_C.json) |

</details>

<details><summary><code>yht_8tu_hv4</code> 齊景公（田世家候選）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 齊景公 | [《史記・田敬仲完世家》][1647] | [JSON](yht_8tu_hv4.json) |
| `A` | 荼 | [《史記・田敬仲完世家》][1647] | [JSON](yht_8tu_hv4_A.json) |
| `B` | 陽生 | [《史記・田敬仲完世家》][1647] | [JSON](yht_8tu_hv4_B.json) |
| `BA` | 壬 | [《史記・田敬仲完世家》][1647] | [JSON](yht_8tu_hv4_BA.json) |

</details>

<details><summary><code>yi6_2hu_y7e</code> 袁僧惠（宜都太守）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 袁僧惠（宜都太守） | [《宋書・后妃》][1850] | [JSON](yi6_2hu_y7e.json) |
| `A` | 袁僧惠女（宋前廢帝為太子時保林） | — | [JSON](yi6_2hu_y7e_A.json) |

</details>

<details><summary><code>yko_j82_b1n</code> 崔慶緒（崔慰祖父，梁州刺史）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 崔慶緒（崔慰祖父，梁州刺史） | [《南齊書・文學》][1117] | [JSON](yko_j82_b1n.json) |
| `A` | 崔慰祖（字悅宗，清河東武城人） | [《南齊書・文學》][1117] | [JSON](yko_j82_b1n_A.json) |

</details>

<details><summary><code>ykp_uqh_6be</code> 張仲子（張興世父，宋書及南史見）（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張仲子（張興世父，宋書及南史見） | [《宋書・胡藩 劉康祖 垣護之 張興世》][1978] | [JSON](ykp_uqh_6be.json) |
| `A` | 張興世（字文德，本名世，竟陵人） | [《宋書・胡藩 劉康祖 垣護之 張興世》][1979] | [JSON](ykp_uqh_6be_A.json) |
| `AA` | 張欣業（宋書記當嗣張興世爵） | [《宋書・胡藩 劉康祖 垣護之 張興世》][1977] | [JSON](ykp_uqh_6be_AA.json) |
| `AB` | 張欣時（張興世子，諸暨令） | [《南齊書・張融 周顒》][1039] | [JSON](ykp_uqh_6be_AB.json) |
| `AC` | 張欣泰（南齊雍州刺史） | [《南齊書・裴叔業 崔慧景 張欣泰》][1113] | [JSON](ykp_uqh_6be_AC.json) |

</details>

<details><summary><code>ylb_ttg_8dr</code> 百里傒（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 百里傒 | [《史記・秦本紀》][1623] | [JSON](ylb_ttg_8dr.json) |
| `A` | 孟明視 | [《史記・秦本紀》][1623] | [JSON](ylb_ttg_8dr_A.json) |

</details>

<details><summary><code>ymr_gcs_kii</code> 熊嚴（楚君）（10 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 熊嚴（楚君） | [《史記・楚世家》][1641] | [JSON](ymr_gcs_kii.json) |
| `A` | 伯霜（熊霜） | [《史記・楚世家》][1641] | [JSON](ymr_gcs_kii_A.json) |
| `B` | 仲雪（熊嚴子） | [《史記・楚世家》][1641] | [JSON](ymr_gcs_kii_B.json) |
| `C` | 叔堪（熊嚴子） | [《史記・楚世家》][1641] | [JSON](ymr_gcs_kii_C.json) |
| `D` | 季徇（熊徇） | [《史記・楚世家》][1641] | [JSON](ymr_gcs_kii_D.json) |
| `DA` | 熊咢（楚君） | [《史記・楚世家》][1641] | [JSON](ymr_gcs_kii_DA.json) |
| `DAA` | 熊儀（若敖） | [《史記・楚世家》][1641] | [JSON](ymr_gcs_kii_DAA.json) |
| `DAAA` | 熊坎（霄敖） | [《史記・楚世家》][1641] | [JSON](ymr_gcs_kii_DAAA.json) |
| `DAAAA` | 熊眴（蚡冒） | [《史記・楚世家》][1641] | [JSON](ymr_gcs_kii_DAAAA.json) |
| `DAAAAA` | 蚡冒子（熊通所弒未名者） | [《史記・楚世家》][1641] | [JSON](ymr_gcs_kii_DAAAAA.json) |

</details>

<details><summary><code>yoo_ox0_545</code> 荀淑（51 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 荀淑 | [《後漢書・荀韓鍾陳列傳》][201] | [JSON](yoo_ox0_545.json) |
| `A` | 荀儉 | [《後漢書・荀韓鍾陳列傳》][201] | [JSON](yoo_ox0_545_A.json) |
| `AA` | 荀恱 | [《後漢書・荀韓鍾陳列傳》][201] | [JSON](yoo_ox0_545_AA.json) |
| `B` | 荀緄 | [《三國志・二荀賈傳》][1440] | [JSON](yoo_ox0_545_B.json) |
| `BA` | 荀彧 | [《三國志・二荀賈傳》][1440] | [JSON](yoo_ox0_545_BA.json) |
| `BAA` | 荀顗 | [《晉書・王沈 荀顗 荀勖 馮紞》][315] | [JSON](yoo_ox0_545_BAA.json) |
| `BAB` | 荀惲 | [《三國志・二荀賈傳》][1440] | [JSON](yoo_ox0_545_BAB.json) |
| `BABA` | 荀甝 | [《三國志・二荀賈傳》][1440] | [JSON](yoo_ox0_545_BABA.json) |
| `BABAA` | 荀頵 | [《三國志・二荀賈傳》][1440] | [JSON](yoo_ox0_545_BABAA.json) |
| `BABAAA` | 荀崧 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][605] | [JSON](yoo_ox0_545_BABAAA.json) |
| `BABAAAA` | 荀蕤 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][605] | [JSON](yoo_ox0_545_BABAAAA.json) |
| `BABAAAAA` | 荀籍 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][601]、[《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][605] | [JSON](yoo_ox0_545_BABAAAAA.json) |
| `BABAAAB` | 荀羨 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][605] | [JSON](yoo_ox0_545_BABAAAB.json) |
| `BABAAABA` | 荀猗 | [《宋書・范泰 王准之 王韶之 荀伯子》][2002] | [JSON](yoo_ox0_545_BABAAABA.json) |
| `BABAAABAA` | 荀伯子 | [《宋書・范泰 王准之 王韶之 荀伯子》][2002] | [JSON](yoo_ox0_545_BABAAABAA.json) |
| `BABAAABAAA` | 荀赤松 | [《宋書・范泰 王准之 王韶之 荀伯子》][2002] | [JSON](yoo_ox0_545_BABAAABAAA.json) |
| `BABAAAC` | 荀灌 | [《晉書・列女》][652]、[《晉書・列女》][650] | [JSON](yoo_ox0_545_BABAAAC.json) |
| `BABB` | 荀霬 | [《三國志・二荀賈傳》][1440] | [JSON](yoo_ox0_545_BABB.json) |
| `BABBA` | 荀愷 | [《三國志・二荀賈傳》][1440] | [JSON](yoo_ox0_545_BABBA.json) |
| `BABBB` | 荀憺 | [《三國志・二荀賈傳》][1440] | [JSON](yoo_ox0_545_BABBB.json) |
| `BABBC` | 荀悝 | [《三國志・二荀賈傳》][1440] | [JSON](yoo_ox0_545_BABBC.json) |
| `BAC` | 荀俁 | [《三國志・二荀賈傳》][1440] | [JSON](yoo_ox0_545_BAC.json) |
| `BACA` | 荀寓 | [《三國志・二荀賈傳》][1440] | [JSON](yoo_ox0_545_BACA.json) |
| `BACAA` | 荀羽 | [《三國志・二荀賈傳》][1440] | [JSON](yoo_ox0_545_BACAA.json) |
| `BAD` | 荀詵 | [《三國志・二荀賈傳》][1440] | [JSON](yoo_ox0_545_BAD.json) |
| `BAE` | 荀粲 | [《三國志・二荀賈傳》][1440] | [JSON](yoo_ox0_545_BAE.json) |
| `BAF` | 荀氏（陳群妻，荀顗姊） | [《晉書・王沈 荀顗 荀勖 馮紞》][315]、[《三國志・二荀賈傳》][1440] | [JSON](yoo_ox0_545_BAF.json) |
| `BB` | 荀衍 | [《三國志・二荀賈傳》][1440] | [JSON](yoo_ox0_545_BB.json) |
| `BBA` | 荀紹 | [《三國志・二荀賈傳》][1440] | [JSON](yoo_ox0_545_BBA.json) |
| `BBAA` | 荀融 | [《三國志・二荀賈傳》][1440] | [JSON](yoo_ox0_545_BBAA.json) |
| `BC` | 荀諶 | [《三國志・二荀賈傳》][1440] | [JSON](yoo_ox0_545_BC.json) |
| `BCA` | 荀閎 | [《三國志・二荀賈傳》][1440] | [JSON](yoo_ox0_545_BCA.json) |
| `C` | 荀靖 | [《後漢書・荀韓鍾陳列傳》][201] | [JSON](yoo_ox0_545_C.json) |
| `D` | 荀燾 | [《後漢書・荀韓鍾陳列傳》][201] | [JSON](yoo_ox0_545_D.json) |
| `E` | 荀汪 | [《後漢書・荀韓鍾陳列傳》][201] | [JSON](yoo_ox0_545_E.json) |
| `F` | 荀爽 | [《後漢書・荀韓鍾陳列傳》][201] | [JSON](yoo_ox0_545_F.json) |
| `FA` | 荀棐 | [《晉書・王沈 荀顗 荀勖 馮紞》][315] | [JSON](yoo_ox0_545_FA.json) |
| `FAA` | 荀肸 | [《晉書・王沈 荀顗 荀勖 馮紞》][315] | [JSON](yoo_ox0_545_FAA.json) |
| `FAAA` | 荀勖 | [《晉書・王沈 荀顗 荀勖 馮紞》][315] | [JSON](yoo_ox0_545_FAAA.json) |
| `FAAAA` | 荀藩 | [《晉書・王沈 荀顗 荀勖 馮紞》][315] | [JSON](yoo_ox0_545_FAAAA.json) |
| `FAAAAA` | 邃（荀藩子） | [《晉書・王沈 荀顗 荀勖 馮紞》][315] | [JSON](yoo_ox0_545_FAAAAA.json) |
| `FAAAAAA` | 汪（荀邃子） | [《晉書・王沈 荀顗 荀勖 馮紞》][315] | [JSON](yoo_ox0_545_FAAAAAA.json) |
| `FAAAAB` | 闓（荀藩子） | [《晉書・王沈 荀顗 荀勖 馮紞》][315] | [JSON](yoo_ox0_545_FAAAAB.json) |
| `FAAAABA` | 達（荀闓子） | [《晉書・王沈 荀顗 荀勖 馮紞》][315] | [JSON](yoo_ox0_545_FAAAABA.json) |
| `FAAAB` | 荀輯 | [《晉書・王沈 荀顗 荀勖 馮紞》][315] | [JSON](yoo_ox0_545_FAAAB.json) |
| `FAAABA` | 畯（荀輯子） | [《晉書・王沈 荀顗 荀勖 馮紞》][315] | [JSON](yoo_ox0_545_FAAABA.json) |
| `FAAABB` | 荀綽 | [《晉書・王沈 荀顗 荀勖 馮紞》][315] | [JSON](yoo_ox0_545_FAAABB.json) |
| `FAAAC` | 荀組 | [《晉書・王沈 荀顗 荀勖 馮紞》][315] | [JSON](yoo_ox0_545_FAAAC.json) |
| `FAAACA` | 奕（荀組子） | [《晉書・王沈 荀顗 荀勖 馮紞》][315] | [JSON](yoo_ox0_545_FAAACA.json) |
| `G` | 荀肅 | [《後漢書・荀韓鍾陳列傳》][201] | [JSON](yoo_ox0_545_G.json) |
| `H` | 荀專 | [《後漢書・荀韓鍾陳列傳》][201] | [JSON](yoo_ox0_545_H.json) |

</details>

<details><summary><code>yph_dkb_w4w</code> 申屠嘉（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 申屠嘉 | [《史記・張丞相列傳》][1697] | [JSON](yph_dkb_w4w.json) |
| `A` | 申屠蔑 | [《史記・張丞相列傳》][1697] | [JSON](yph_dkb_w4w_A.json) |
| `AA` | 申屠去病 | [《史記・張丞相列傳》][1697] | [JSON](yph_dkb_w4w_AA.json) |
| `AAA` | 申屠臾 | [《史記・張丞相列傳》][1697] | [JSON](yph_dkb_w4w_AAA.json) |

</details>

<details><summary><code>yqp_nlb_p1p</code> 太公（漢王父稱）（176 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 太公（漢王父稱） | [《史記・高祖本紀》][1626] | [JSON](yqp_nlb_p1p.json) |
| `A` | 劉邦 | [《史記・高祖本紀》][1626] | [JSON](yqp_nlb_p1p_A.json) |
| `AA` | 劉盈 | [《史記・呂后本紀》][1627] | [JSON](yqp_nlb_p1p_AA.json) |
| `AB` | 劉肥 | [《史記・齊悼惠王世家》][1653] | [JSON](yqp_nlb_p1p_AB.json) |
| `ABA` | 齊哀王（本卷未名） | [《史記・齊悼惠王世家》][1653] | [JSON](yqp_nlb_p1p_ABA.json) |
| `ABB` | 卬（膠西王） | [《史記・吳王濞列傳》][1707] | [JSON](yqp_nlb_p1p_ABB.json) |
| `ABBA` | 膠西王太子德 | [《史記・吳王濞列傳》][1707] | [JSON](yqp_nlb_p1p_ABBA.json) |
| `ABC` | 興居（齊悼惠王子） | [《史記・齊悼惠王世家》][1653] | [JSON](yqp_nlb_p1p_ABC.json) |
| `ABD` | 辟光（濟南王） | [《史記・齊悼惠王世家》][1653] | [JSON](yqp_nlb_p1p_ABD.json) |
| `ABE` | 雄渠（膠東王） | [《史記・齊悼惠王世家》][1653]、[《史記・吳王濞列傳》][1707] | [JSON](yqp_nlb_p1p_ABE.json) |
| `ABF` | 章（城陽景王） | [《史記・齊悼惠王世家》][1653] | [JSON](yqp_nlb_p1p_ABF.json) |
| `ABFA` | 喜（城陽共王） | [《史記・齊悼惠王世家》][1653]、[《史記・漢興以來諸侯王年表》][2290] | [JSON](yqp_nlb_p1p_ABFA.json) |
| `ABFAA` | 延校勘建未定 | [《史記・齊悼惠王世家》][1653] | [JSON](yqp_nlb_p1p_ABFAA.json) |
| `ABFAAA` | 義 | [《史記・齊悼惠王世家》][1653] | [JSON](yqp_nlb_p1p_ABFAAA.json) |
| `ABFAAAA` | 武城陽惠王 | [《史記・齊悼惠王世家》][1653] | [JSON](yqp_nlb_p1p_ABFAAAA.json) |
| `ABFAAAAA` | 順 | [《史記・齊悼惠王世家》][1653] | [JSON](yqp_nlb_p1p_ABFAAAAA.json) |
| `ABFAAAAAA` | 恢城陽戴王 | [《史記・齊悼惠王世家》][1653] | [JSON](yqp_nlb_p1p_ABFAAAAAA.json) |
| `ABFAAAAAAA` | 景城陽末王 | [《史記・齊悼惠王世家》][1653] | [JSON](yqp_nlb_p1p_ABFAAAAAAA.json) |
| `ABFAAAAAB` | 劉憲（式節侯） | [《後漢書・劉玄劉盆子列傳》][193]、[《漢書》王子侯表式侯列][2297] | [JSON](yqp_nlb_p1p_ABFAAAAAB.json) |
| `ABFAAAAABA` | 劉萌（式侯、劉盆子父） | [《後漢書・劉玄劉盆子列傳》][193]、[《漢書》王子侯表式侯列][2297] | [JSON](yqp_nlb_p1p_ABFAAAAABA.json) |
| `ABFAAAAABAA` | 劉盆子（建世帝） | [《後漢書・劉玄劉盆子列傳》][193] | [JSON](yqp_nlb_p1p_ABFAAAAABAA.json) |
| `ABFAB` | 劉福 | [《史記・東越列傳》][1715]、[《史記・建元以來侯者年表》][2293]、[《史記・建元已來王子侯者年表》][2294] | [JSON](yqp_nlb_p1p_ABFAB.json) |
| `ABFAC` | 劉齒 | [《史記・建元已來王子侯者年表》][2294] | [JSON](yqp_nlb_p1p_ABFAC.json) |
| `ABG` | 賢（菑川王） | [《史記・齊悼惠王世家》][1653]、[《史記・吳王濞列傳》][1707] | [JSON](yqp_nlb_p1p_ABG.json) |
| `ABH` | 志（濟北王，後王菑川） | [《史記・齊悼惠王世家》][1653] | [JSON](yqp_nlb_p1p_ABH.json) |
| `ABHA` | 建菑川靖王 | [《史記・齊悼惠王世家》][1653] | [JSON](yqp_nlb_p1p_ABHA.json) |
| `ABHAA` | 遺 | [《史記・齊悼惠王世家》][1653] | [JSON](yqp_nlb_p1p_ABHAA.json) |
| `ABHAAA` | 終古 | [《史記・齊悼惠王世家》][1653] | [JSON](yqp_nlb_p1p_ABHAAA.json) |
| `ABHAAAA` | 尚菑川孝王 | [《史記・齊悼惠王世家》][1653] | [JSON](yqp_nlb_p1p_ABHAAAA.json) |
| `ABHAAAAA` | 橫 | [《史記・齊悼惠王世家》][1653] | [JSON](yqp_nlb_p1p_ABHAAAAA.json) |
| `ABI` | 齊孝王將閭 | [《史記・齊悼惠王世家》][1653] | [JSON](yqp_nlb_p1p_ABI.json) |
| `AC` | 劉恒 | [《史記・孝文本紀》][1628] | [JSON](yqp_nlb_p1p_AC.json) |
| `ACA` | 劉啟 | [《史記・梁孝王世家》][1659] | [JSON](yqp_nlb_p1p_ACA.json) |
| `ACAA` | 劉徹 | [《史記・孝武本紀》][1630] | [JSON](yqp_nlb_p1p_ACAA.json) |
| `ACAAA` | 閎（齊王） | [《史記・三王世家》][1661] | [JSON](yqp_nlb_p1p_ACAAA.json) |
| `ACAAB` | 旦 | [《史記・三王世家》][1661] | [JSON](yqp_nlb_p1p_ACAAB.json) |
| `ACAABA` | 安定侯子 | [《史記・三王世家》][1661] | [JSON](yqp_nlb_p1p_ACAABA.json) |
| `ACAABB` | 建 | [《史記・三王世家》][1661] | [JSON](yqp_nlb_p1p_ACAABB.json) |
| `ACAAC` | 胥 | [《史記・三王世家》][1661] | [JSON](yqp_nlb_p1p_ACAAC.json) |
| `ACAACA` | 朝陽侯子 | [《史記・三王世家》][1661] | [JSON](yqp_nlb_p1p_ACAACA.json) |
| `ACAACB` | 平曲侯子 | [《史記・三王世家》][1661] | [JSON](yqp_nlb_p1p_ACAACB.json) |
| `ACAACC` | 南利侯子 | [《史記・三王世家》][1661] | [JSON](yqp_nlb_p1p_ACAACC.json) |
| `ACAACD` | 弘 | [《史記・三王世家》][1661] | [JSON](yqp_nlb_p1p_ACAACD.json) |
| `ACAAD` | 據 | [《史記・田叔列傳》][1705] | [JSON](yqp_nlb_p1p_ACAAD.json) |
| `ACAADA` | 劉進（史皇孫） | [《漢書・宣帝紀》][148] | [JSON](yqp_nlb_p1p_ACAADA.json) |
| `ACAADAA` | 劉詢 | [《漢書・元帝紀》][149]、[《史記・張丞相列傳》][1697] | [JSON](yqp_nlb_p1p_ACAADAA.json) |
| `ACAADAAA` | 劉奭 | [《史記・張丞相列傳》][1697] | [JSON](yqp_nlb_p1p_ACAADAAA.json) |
| `ACAADAAAA` | 劉驁 | [《漢書・成帝紀》][150]、[《漢書・外戚傳》][168]、[《漢書・外戚傳》][169] | [JSON](yqp_nlb_p1p_ACAADAAAA.json) |
| `ACAADAAAB` | 劉康（定陶恭王） | [《漢書・哀帝紀》][151]、[《漢書・外戚傳》][168] | [JSON](yqp_nlb_p1p_ACAADAAAB.json) |
| `ACAADAAABA` | 劉欣 | [《漢書・哀帝紀》][151]、[《漢書・平帝紀》][152] | [JSON](yqp_nlb_p1p_ACAADAAABA.json) |
| `ACAADAAAC` | 劉興（中山孝王） | [《漢書・外戚傳》][168] | [JSON](yqp_nlb_p1p_ACAADAAAC.json) |
| `ACAADAAACA` | 劉衎 | [《漢書・平帝紀》][152]、[《漢書・外戚傳》][168] | [JSON](yqp_nlb_p1p_ACAADAAACA.json) |
| `ACAADAAB` | 劉囂（楚孝王） | [《漢書・宣元六王傳》][165] | [JSON](yqp_nlb_p1p_ACAADAAB.json) |
| `ACAADAABA` | 劉勳（廣戚煬侯） | [《漢書・宣元六王傳》][165] | [JSON](yqp_nlb_p1p_ACAADAABA.json) |
| `ACAADAABAA` | 劉顯（廣戚侯） | [《漢書・宣元六王傳》][165] | [JSON](yqp_nlb_p1p_ACAADAABAA.json) |
| `ACAADAABAAA` | 劉嬰（孺子嬰） | [《漢書・宣元六王傳》][165]、[《後漢書・光武帝紀》][174] | [JSON](yqp_nlb_p1p_ACAADAABAAA.json) |
| `ACAAE` | 昭帝 | [《史記・三王世家》][1661] | [JSON](yqp_nlb_p1p_ACAAE.json) |
| `ACAAG` | 昌邑哀王髆 | [《漢書・武五子傳》][161] | [JSON](yqp_nlb_p1p_ACAAG.json) |
| `ACAAGA` | 賀（海昬侯） | [《漢書・武五子傳》][161] | [JSON](yqp_nlb_p1p_ACAAGA.json) |
| `ACAB` | 德 | [《史記・五宗世家》][1660] | [JSON](yqp_nlb_p1p_ACAB.json) |
| `ACABA` | 不害 | [《史記・五宗世家》][1660] | [JSON](yqp_nlb_p1p_ACABA.json) |
| `ACABAA` | 基 | [《史記・五宗世家》][1660] | [JSON](yqp_nlb_p1p_ACABAA.json) |
| `ACABAAA` | 授 | [《史記・五宗世家》][1660]、[《史記・漢興以來諸侯王年表》][2290] | [JSON](yqp_nlb_p1p_ACABAAA.json) |
| `ACAC` | 閼于 | [《史記・五宗世家》][1660] | [JSON](yqp_nlb_p1p_ACAC.json) |
| `ACAD` | 發 | [《史記・五宗世家》][1660] | [JSON](yqp_nlb_p1p_ACAD.json) |
| `ACADA` | 庸 | [《史記・五宗世家》][1660]、[《史記・漢興以來諸侯王年表》][2290] | [JSON](yqp_nlb_p1p_ACADA.json) |
| `ACADAA` | 鮒鮈 | [《史記・五宗世家》][1660] | [JSON](yqp_nlb_p1p_ACADAA.json) |
| `ACAE` | 乘 | [《史記・五宗世家》][1660] | [JSON](yqp_nlb_p1p_ACAE.json) |
| `ACAF` | 趙王彭祖 | [《史記・五宗世家》][1660] | [JSON](yqp_nlb_p1p_ACAF.json) |
| `ACAG` | 舜（景帝子） | [《史記・五宗世家》][1660] | [JSON](yqp_nlb_p1p_ACAG.json) |
| `ACAGA` | 棁 | [《史記・五宗世家》][1660] | [JSON](yqp_nlb_p1p_ACAGA.json) |
| `ACAGB` | 平 | [《史記・五宗世家》][1660] | [JSON](yqp_nlb_p1p_ACAGB.json) |
| `ACAGC` | 商 | [《史記・五宗世家》][1660] | [JSON](yqp_nlb_p1p_ACAGC.json) |
| `ACAGCA` | 安世 | [《史記・五宗世家》][1660] | [JSON](yqp_nlb_p1p_ACAGCA.json) |
| `ACAH` | 栗太子（本卷未名） | [《史記・五宗世家》][1660] | [JSON](yqp_nlb_p1p_ACAH.json) |
| `ACAI` | 勝（景帝子） | [《史記・五宗世家》][1660] | [JSON](yqp_nlb_p1p_ACAI.json) |
| `ACAIA` | 昌 | [《史記・五宗世家》][1660]、[《史記・漢興以來諸侯王年表》][2290] | [JSON](yqp_nlb_p1p_ACAIA.json) |
| `ACAIAA` | 昆侈 | [《史記・五宗世家》][1660] | [JSON](yqp_nlb_p1p_ACAIAA.json) |
| `ACAJ` | 越（景帝子） | [《史記・五宗世家》][1660] | [JSON](yqp_nlb_p1p_ACAJ.json) |
| `ACAJA` | 齊 | [《史記・五宗世家》][1660] | [JSON](yqp_nlb_p1p_ACAJA.json) |
| `ACAK` | 非（汝南王） | [《史記・五宗世家》][1660] | [JSON](yqp_nlb_p1p_ACAK.json) |
| `ACAKA` | 建 | [《史記・五宗世家》][1660] | [JSON](yqp_nlb_p1p_ACAKA.json) |
| `ACAL` | 餘（淮陽王） | [《史記・田叔列傳》][1705] | [JSON](yqp_nlb_p1p_ACAL.json) |
| `ACALA` | 光 | [《史記・五宗世家》][1660] | [JSON](yqp_nlb_p1p_ACALA.json) |
| `ACAM` | 寄（景帝子） | [《史記・五宗世家》][1660] | [JSON](yqp_nlb_p1p_ACAM.json) |
| `ACAMA` | 賢 | [《史記・五宗世家》][1660] | [JSON](yqp_nlb_p1p_ACAMA.json) |
| `ACAMAA` | 膠東慶 | [《史記・五宗世家》][1660] | [JSON](yqp_nlb_p1p_ACAMAA.json) |
| `ACAMB` | 六安慶 | [《史記・五宗世家》][1660] | [JSON](yqp_nlb_p1p_ACAMB.json) |
| `ACAN` | 端 | [《史記・五宗世家》][1660] | [JSON](yqp_nlb_p1p_ACAN.json) |
| `ACAO` | 劉發（長沙定王） | [《後漢書・光武帝紀》][173] | [JSON](yqp_nlb_p1p_ACAO.json) |
| `ACAOA` | 劉買（舂陵節侯） | [《後漢書・光武帝紀》][173]、[《後漢書・宗室四王三侯列傳》][194] | [JSON](yqp_nlb_p1p_ACAOA.json) |
| `ACAOAA` | 劉外（鬱林太守） | [《後漢書・光武帝紀》][173] | [JSON](yqp_nlb_p1p_ACAOAA.json) |
| `ACAOAAA` | 劉回（鉅鹿都尉） | [《後漢書・光武帝紀》][173] | [JSON](yqp_nlb_p1p_ACAOAAA.json) |
| `ACAOAAAA` | 劉欽（南頓令） | [《後漢書・光武帝紀》][173]、[《後漢書・光武帝紀》][175] | [JSON](yqp_nlb_p1p_ACAOAAAA.json) |
| `ACAOAAAAA` | 劉秀 | [《後漢書・劉玄劉盆子列傳》][193]、[《晉書・溫嶠 郗鑒》][533]、[《三國志・二荀賈傳》][1440]、[《三國志・朱治朱然呂範朱桓傳》][1557] | [JSON](yqp_nlb_p1p_ACAOAAAAA.json) |
| `ACAOAAAAAA` | 劉莊 | [《後漢書・顯宗孝明帝紀》][177]、[《後漢書・光武十王列傳》][195] | [JSON](yqp_nlb_p1p_ACAOAAAAAA.json) |
| `ACAOAAAAAAA` | 劉炟 | [《後漢書・肅宗孝章帝紀》][178] | [JSON](yqp_nlb_p1p_ACAOAAAAAAA.json) |
| `ACAOAAAAAAAA` | 劉肇 | [《後漢書・孝獻帝紀》][185] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAA.json) |
| `ACAOAAAAAAAAA` | 劉隆 | [《後漢書・孝和孝殤帝紀》][179] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAAA.json) |
| `ACAOAAAAAAAB` | 劉慶〔清河孝王、漢安帝父〕 | [《後漢書・章帝八王列傳》][200] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAB.json) |
| `ACAOAAAAAAABA` | 劉祜 | [《後漢書・孝獻帝紀》][185] | [JSON](yqp_nlb_p1p_ACAOAAAAAAABA.json) |
| `ACAOAAAAAAABAA` | 劉保 | [《後漢書・孝獻帝紀》][185] | [JSON](yqp_nlb_p1p_ACAOAAAAAAABAA.json) |
| `ACAOAAAAAAABAAA` | 劉炳 | [《後漢書・孝順孝沖孝質帝紀》][181] | [JSON](yqp_nlb_p1p_ACAOAAAAAAABAAA.json) |
| `ACAOAAAAAAAC` | 劉壽（濟北惠王） | [《後漢書・章帝八王列傳》][200] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAC.json) |
| `ACAOAAAAAAACA` | 劉懿（北鄉侯） | [《後漢書・孝安帝紀》][180] | [JSON](yqp_nlb_p1p_ACAOAAAAAAACA.json) |
| `ACAOAAAAAAAD` | 劉開（河閒孝王） | [《後漢書・章帝八王列傳》][200] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAD.json) |
| `ACAOAAAAAAADA` | 劉翼（蠡吾侯） | [《後漢書・孝桓帝紀》][182]、[《後漢書・皇后紀》][191]、[《後漢書・章帝八王列傳》][200] | [JSON](yqp_nlb_p1p_ACAOAAAAAAADA.json) |
| `ACAOAAAAAAADAA` | 劉志 | [《後漢書・孝獻帝紀》][185] | [JSON](yqp_nlb_p1p_ACAOAAAAAAADAA.json) |
| `ACAOAAAAAAADAAA` | 陽安公主（漢桓帝女） | [《後漢書・皇后紀》][191] | [JSON](yqp_nlb_p1p_ACAOAAAAAAADAAA.json) |
| `ACAOAAAAAAADB` | 劉淑（解瀆亭侯） | [《後漢書・孝靈帝紀》][183]、[《後漢書・章帝八王列傳》][200] | [JSON](yqp_nlb_p1p_ACAOAAAAAAADB.json) |
| `ACAOAAAAAAADBA` | 劉萇（解瀆亭侯） | [《後漢書・孝靈帝紀》][183]、[《後漢書・皇后紀》][191]、[《後漢書・章帝八王列傳》][200] | [JSON](yqp_nlb_p1p_ACAOAAAAAAADBA.json) |
| `ACAOAAAAAAADBAA` | 劉宏 | [《後漢書・吳延史盧趙列傳》][203] | [JSON](yqp_nlb_p1p_ACAOAAAAAAADBAA.json) |
| `ACAOAAAAAAADBAAA` | 劉協 | [《三國志・二荀賈傳》][1440] | [JSON](yqp_nlb_p1p_ACAOAAAAAAADBAAA.json) |
| `ACAOAAAAAAAE` | 劉伉（千乘貞王） | [《後漢書・孝順孝沖孝質帝紀》][181]、[《後漢書・章帝八王列傳》][200] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAE.json) |
| `ACAOAAAAAAAEA` | 劉寵（樂安夷王） | [《後漢書・孝順孝沖孝質帝紀》][181]、[《後漢書・章帝八王列傳》][200] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAEA.json) |
| `ACAOAAAAAAAEAA` | 劉鴻（勃海孝王） | [《後漢書・孝順孝沖孝質帝紀》][181]、[《後漢書・章帝八王列傳》][200] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAEAA.json) |
| `ACAOAAAAAAAEAAA` | 劉纘 | [《後漢書・孝順孝沖孝質帝紀》][181]、[《後漢書・章帝八王列傳》][200] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAEAAA.json) |
| `ACAOAAAAAB` | 劉荊（廣陵思王） | [《後漢書・光武十王列傳》][195] | [JSON](yqp_nlb_p1p_ACAOAAAAAB.json) |
| `ACAOAB` | 劉熊渠（舂陵戴侯） | [《後漢書・劉玄劉盆子列傳》][193]、[《後漢書・宗室四王三侯列傳》][194] | [JSON](yqp_nlb_p1p_ACAOAB.json) |
| `ACAOABA` | 劉利（蒼梧太守） | [《後漢書・劉玄劉盆子列傳》][193] | [JSON](yqp_nlb_p1p_ACAOABA.json) |
| `ACAOABAA` | 劉子張（劉玄父） | [《後漢書・劉玄劉盆子列傳》][193] | [JSON](yqp_nlb_p1p_ACAOABAA.json) |
| `ACAOABAAA` | 劉玄〔更始帝〕 | [《後漢書・劉玄劉盆子列傳》][193] | [JSON](yqp_nlb_p1p_ACAOABAAA.json) |
| `ACAOABAAAA` | 劉求（襄邑侯） | [《後漢書・劉玄劉盆子列傳》][193] | [JSON](yqp_nlb_p1p_ACAOABAAAA.json) |
| `ACAOABAAAB` | 劉歆（穀孰侯） | [《後漢書・劉玄劉盆子列傳》][193] | [JSON](yqp_nlb_p1p_ACAOABAAAB.json) |
| `ACAOABAAAC` | 劉鯉（壽光侯） | [《後漢書・劉玄劉盆子列傳》][193] | [JSON](yqp_nlb_p1p_ACAOABAAAC.json) |
| `ACB` | 梁懷王 | [《史記・屈原賈生列傳》][1685] | [JSON](yqp_nlb_p1p_ACB.json) |
| `ACC` | 參 | [《史記・梁孝王世家》][1659] | [JSON](yqp_nlb_p1p_ACC.json) |
| `ACCA` | 登 | [《史記・梁孝王世家》][1659] | [JSON](yqp_nlb_p1p_ACCA.json) |
| `ACCAA` | 義 | [《史記・梁孝王世家》][1659] | [JSON](yqp_nlb_p1p_ACCAA.json) |
| `ACD` | 勝 | [《史記・梁孝王世家》][1659] | [JSON](yqp_nlb_p1p_ACD.json) |
| `ACE` | 孝文帝女公主 | [《史記・絳侯周勃世家》][1658] | [JSON](yqp_nlb_p1p_ACE.json) |
| `ACF` | 嫖（長公主） | [《史記・外戚世家》][1650] | [JSON](yqp_nlb_p1p_ACF.json) |
| `ACG` | 梁孝王武 | [《史記・梁孝王世家》][1659] | [JSON](yqp_nlb_p1p_ACG.json) |
| `ACGA` | 買 | [《史記・梁孝王世家》][1659] | [JSON](yqp_nlb_p1p_ACGA.json) |
| `ACGAA` | 襄 | [《史記・梁孝王世家》][1659] | [JSON](yqp_nlb_p1p_ACGAA.json) |
| `ACGAAA` | 無傷 | [《史記・梁孝王世家》][1659] | [JSON](yqp_nlb_p1p_ACGAAA.json) |
| `ACGB` | 明 | [《史記・梁孝王世家》][1659] | [JSON](yqp_nlb_p1p_ACGB.json) |
| `ACGC` | 彭離 | [《史記・梁孝王世家》][1659] | [JSON](yqp_nlb_p1p_ACGC.json) |
| `ACGD` | 定 | [《史記・梁孝王世家》][1659] | [JSON](yqp_nlb_p1p_ACGD.json) |
| `ACGE` | 不識 | [《史記・梁孝王世家》][1659] | [JSON](yqp_nlb_p1p_ACGE.json) |
| `AD` | 恢（高祖子） | [《史記・呂后本紀》][1627] | [JSON](yqp_nlb_p1p_AD.json) |
| `AE` | 友（高祖子） | [《史記・呂后本紀》][1627] | [JSON](yqp_nlb_p1p_AE.json) |
| `AEA` | 遂（趙幽王子） | [《史記・楚元王世家》][1651] | [JSON](yqp_nlb_p1p_AEA.json) |
| `AEB` | 辟彊（趙幽王子） | [《史記・孝文本紀》][1628]、[《史記・楚元王世家》][1651]、[《史記・漢興以來諸侯王年表》][2290] | [JSON](yqp_nlb_p1p_AEB.json) |
| `AEBA` | 福 | [《史記・楚元王世家》][1651]、[《史記・漢興以來諸侯王年表》][2290] | [JSON](yqp_nlb_p1p_AEBA.json) |
| `AF` | 長（高祖子） | [《史記・淮南衡山列傳》][1719] | [JSON](yqp_nlb_p1p_AF.json) |
| `AFA` | 淮南王安 | [《史記・淮南衡山列傳》][1719] | [JSON](yqp_nlb_p1p_AFA.json) |
| `AFAA` | 陵（淮南王女） | [《史記・淮南衡山列傳》][1719] | [JSON](yqp_nlb_p1p_AFAA.json) |
| `AFAB` | 不害 | [《史記・淮南衡山列傳》][1719] | [JSON](yqp_nlb_p1p_AFAB.json) |
| `AFABA` | 建（不害子） | [《史記・淮南衡山列傳》][1719] | [JSON](yqp_nlb_p1p_AFABA.json) |
| `AFAC` | 淮南太子遷 | [《史記・淮南衡山列傳》][1719] | [JSON](yqp_nlb_p1p_AFAC.json) |
| `AFB` | 濟北王勃 | [《史記・淮南衡山列傳》][1719] | [JSON](yqp_nlb_p1p_AFB.json) |
| `AFC` | 衡山王賜 | [《史記・淮南衡山列傳》][1719] | [JSON](yqp_nlb_p1p_AFC.json) |
| `AFCA` | 爽（衡山太子） | [《史記・淮南衡山列傳》][1719] | [JSON](yqp_nlb_p1p_AFCA.json) |
| `AFCB` | 孝（衡山王子） | [《史記・淮南衡山列傳》][1719] | [JSON](yqp_nlb_p1p_AFCB.json) |
| `AFCC` | 無采 | [《史記・淮南衡山列傳》][1719] | [JSON](yqp_nlb_p1p_AFCC.json) |
| `AFD` | 東城侯良 | [《史記・淮南衡山列傳》][1719]、[《史記・惠景間侯者年表》][2292] | [JSON](yqp_nlb_p1p_AFD.json) |
| `AG` | 建（高祖子） | [《史記・高祖本紀》][1626]、[《史記・呂后本紀》][1627]、[《史記・漢興以來諸侯王年表》][2290] | [JSON](yqp_nlb_p1p_AG.json) |
| `AH` | 如意（高祖子） | [《史記・呂后本紀》][1627] | [JSON](yqp_nlb_p1p_AH.json) |
| `AI` | 魯元（本卷稱呼） | [《史記・呂后本紀》][1627] | [JSON](yqp_nlb_p1p_AI.json) |
| `B` | 伯 | [《史記・楚元王世家》][1651] | [JSON](yqp_nlb_p1p_B.json) |
| `BA` | 信羹頡侯 | [《史記・楚元王世家》][1651] | [JSON](yqp_nlb_p1p_BA.json) |
| `C` | 仲 | [《史記・高祖本紀》][1626]、[《史記・吳王濞列傳》][1707] | [JSON](yqp_nlb_p1p_C.json) |
| `CA` | 劉濞 | [《史記・吳王濞列傳》][1707] | [JSON](yqp_nlb_p1p_CA.json) |
| `CAA` | 吳太子被殺未名 | [《漢書・荊燕吳傳》][153]、[《史記・吳王濞列傳》][1707] | [JSON](yqp_nlb_p1p_CAA.json) |
| `CAB` | 吳王少子未名 | [《漢書・荊燕吳傳》][153]、[《史記・吳王濞列傳》][1707] | [JSON](yqp_nlb_p1p_CAB.json) |
| `CAD` | 子華 | [《史記・吳王濞列傳》][1707] | [JSON](yqp_nlb_p1p_CAD.json) |
| `CAE` | 駒（吳王太子；《史記》作子駒） | [《漢書・荊燕吳傳》][153]、[《史記・吳王濞列傳》][1707] | [JSON](yqp_nlb_p1p_CAE.json) |
| `D` | 劉交 | [《史記・楚元王世家》][1651] | [JSON](yqp_nlb_p1p_D.json) |
| `DA` | 藝（楚元王子） | [《史記・孝景本紀》][1629] | [JSON](yqp_nlb_p1p_DA.json) |
| `DB` | 禮（楚元王子） | [《史記・楚元王世家》][1651] | [JSON](yqp_nlb_p1p_DB.json) |
| `DBA` | 道 | [《史記・楚元王世家》][1651] | [JSON](yqp_nlb_p1p_DBA.json) |
| `DBAA` | 注 | [《史記・楚元王世家》][1651] | [JSON](yqp_nlb_p1p_DBAA.json) |
| `DBAAA` | 純 | [《史記・楚元王世家》][1651] | [JSON](yqp_nlb_p1p_DBAAA.json) |
| `DC` | 郢 | [《史記・儒林列傳》][1722] | [JSON](yqp_nlb_p1p_DC.json) |
| `DCA` | 戊（楚王） | [《史記・吳王濞列傳》][1707] | [JSON](yqp_nlb_p1p_DCA.json) |

</details>

<details><summary><code>yt0_0mx_ah5</code> 石碏（衛諫臣）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 石碏（衛諫臣） | [《史記・衛康叔世家》][1638] | [JSON](yt0_0mx_ah5.json) |
| `A` | 石厚 | [《春秋左傳注疏・卷2》][2282] | [JSON](yt0_0mx_ah5_A.json) |

</details>

<details><summary><code>yt7_qwp_k7p</code> 薛綜（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 薛綜 | [《三國志・張嚴程闞薛傳》][1534] | [JSON](yt7_qwp_k7p.json) |
| `A` | 薛瑩 | [《三國志・張嚴程闞薛傳》][1533] | [JSON](yt7_qwp_k7p_A.json) |
| `AA` | 薛兼 | [《晉書・顧榮 紀瞻 賀循 薛兼》][548]、[《三國志・張嚴程闞薛傳》][1533] | [JSON](yt7_qwp_k7p_AA.json) |
| `AAA` | 薛顒〔薛兼子〕 | [《晉書・顧榮 紀瞻 賀循 薛兼》][548] | [JSON](yt7_qwp_k7p_AAA.json) |
| `B` | 薛珝 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][395]、[《三國志・張嚴程闞薛傳》][1533]、[《三國志・張嚴程闞薛傳》][1534] | [JSON](yt7_qwp_k7p_B.json) |

</details>

<details><summary><code>yvq_bp2_1pg</code> 李特〔李雄父〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李特〔李雄父〕 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][392] | [JSON](yvq_bp2_1pg.json) |
| `A` | 李雄〔本紀來源局部〕 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][398] | [JSON](yvq_bp2_1pg_A.json) |

</details>

<details><summary><code>z0l_1wp_de1</code> 趙破奴（匈奴列傳第44段）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 趙破奴（匈奴列傳第44段） | [《史記・匈奴列傳》][1711] | [JSON](z0l_1wp_de1.json) |
| `A` | 安國（趙破奴子） | [《史記・衛將軍驃騎列傳》][1712] | [JSON](z0l_1wp_de1_A.json) |

</details>

<details><summary><code>z1h_j3h_k7e</code> 髙辛氏（鄭世家引語候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 髙辛氏 | [《史記・鄭世家》][1643] | [JSON](z1h_j3h_k7e.json) |
| `A` | 閼伯 | [《史記・鄭世家》][1643] | [JSON](z1h_j3h_k7e_A.json) |
| `B` | 實沈 | [《史記・鄭世家》][1643] | [JSON](z1h_j3h_k7e_B.json) |

</details>

<details><summary><code>z5z_p09_02j</code> 孫孺（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫孺 | [《三國志・宗室傳》][1503] | [JSON](z5z_p09_02j.json) |
| `A` | 孫香〔字文陽〕 | [《三國志・宗室傳》][1503] | [JSON](z5z_p09_02j_A.json) |

</details>

<details><summary><code>z6b_99m_p1s</code> 臧庸民（臧榮緒父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 臧庸民（臧榮緒父） | [《南齊書・高逸》][1129] | [JSON](z6b_99m_p1s.json) |
| `A` | 臧榮緒（東莞莒人，撰晉書） | [《南齊書・高逸》][1129] | [JSON](z6b_99m_p1s_A.json) |

</details>

<details><summary><code>z8c_kq5_fri</code> 安成康王秀〔梁〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 安成康王秀〔梁〕 | [《梁書・裴子野 顧協 徐摛 鮑泉》][844]、[《梁書・太祖五王》][805]、[《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][812] | [JSON](z8c_kq5_fri.json) |
| `A` | 蕭機（安成煬王，字智通） | [《陳書・列傳第十一: 王沖 王通 袁敬》][75] | [JSON](z8c_kq5_fri_A.json) |

</details>

<details><summary><code>z8l_wje_08d</code> 卜商（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 卜商 | [《史記・仲尼弟子列傳》][1668] | [JSON](z8l_wje_08d.json) |
| `A` | 卜商之子 | [《史記・仲尼弟子列傳》][1668] | [JSON](z8l_wje_08d_A.json) |

</details>

<details><summary><code>z9d_qn5_wg8</code> 路人（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 路人 | [《史記・朝鮮列傳》][1716] | [JSON](z9d_qn5_wg8.json) |
| `A` | 最 | [《史記・建元以來侯者年表》][2293] | [JSON](z9d_qn5_wg8_A.json) |

</details>

<details><summary><code>z9e_8iy_7ah</code> 崔輯（11 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 崔輯 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2153] | [JSON](z9e_8iy_7ah.json) |
| `A` | 崔攸之 | [《北史・崔光 崔亮》][24]、[《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2153] | [JSON](z9e_8iy_7ah_A.json) |
| `B` | 崔目連 | [《北史・崔光 崔亮》][24]、[《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2153] | [JSON](z9e_8iy_7ah_B.json) |
| `C` | 崔修之 | [《北史・崔光 崔亮》][24] | [JSON](z9e_8iy_7ah_C.json) |
| `D` | 崔道固 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2153] | [JSON](z9e_8iy_7ah_D.json) |
| `DA` | 崔景微 | [《宋書・薛安都 沈文秀 崔道固》][2049]、[《宋書・薛安都 沈文秀 崔道固》][2050] | [JSON](z9e_8iy_7ah_DA.json) |
| `DB` | 崔景徽 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2153] | [JSON](z9e_8iy_7ah_DB.json) |
| `DBA` | 崔休纂 | [《北史・崔光 崔亮》][24]、[《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2153] | [JSON](z9e_8iy_7ah_DBA.json) |
| `DC` | 崔景業 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2153] | [JSON](z9e_8iy_7ah_DC.json) |
| `DCA` | 崔休緒 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2153] | [JSON](z9e_8iy_7ah_DCA.json) |
| `DD` | 崔景淵 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2153] | [JSON](z9e_8iy_7ah_DD.json) |

</details>

<details><summary><code>zan_qcc_jy5</code> 陳文公（田世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陳文公 | [《史記・田敬仲完世家》][1647] | [JSON](zan_qcc_jy5.json) |
| `A` | 陳厲公他 | [《史記・田敬仲完世家》][1647] | [JSON](zan_qcc_jy5_A.json) |

</details>

<details><summary><code>zba_hzr_ebw</code> 馬援（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 馬援 | [《三國志・徐胡二王傳》][1462] | [JSON](zba_hzr_ebw.json) |
| `A` | 漢明德馬皇后（伏波將軍馬援小女） | [《後漢書・皇后紀》][188]、[《後漢書・皇后紀》][189] | [JSON](zba_hzr_ebw_A.json) |

</details>

<details><summary><code>zf4_z2k_9s8</code> 章道蓋（齊廣平太守）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 章道蓋（齊廣平太守） | [《陳書・列傳第五: 黃法抃 淳于量 章昭達》][67] | [JSON](zf4_z2k_9s8.json) |
| `A` | 章法尚（梁揚州議曹從事） | [《陳書・列傳第五: 黃法抃 淳于量 章昭達》][67] | [JSON](zf4_z2k_9s8_A.json) |
| `AA` | 章昭達（字伯通） | [《陳書・列傳第五: 黃法抃 淳于量 章昭達》][67] | [JSON](zf4_z2k_9s8_AA.json) |

</details>

<details><summary><code>zk0_g6b_nbq</code> 伍奢（楚篇候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 伍奢 | [《史記・楚世家》][1641] | [JSON](zk0_g6b_nbq.json) |
| `A` | 伍尚 | [《史記・楚世家》][1641] | [JSON](zk0_g6b_nbq_A.json) |
| `B` | 伍胥 | [《史記・楚世家》][1641] | [JSON](zk0_g6b_nbq_B.json) |

</details>

<details><summary><code>zql_k3t_8ro</code> 先軫（重耳五士）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 先軫（重耳五士） | [《史記・晉世家》][1640] | [JSON](zql_k3t_8ro.json) |
| `A` | 先縠（右行將） | [《史記・晉世家》][1640] | [JSON](zql_k3t_8ro_A.json) |

</details>

<details><summary><code>zrx_2ip_d1p</code> 張負（陳丞相世家候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張負 | [《史記・陳丞相世家》][1657] | [JSON](zrx_2ip_d1p.json) |
| `*A` | 張氏女 | [《史記・陳丞相世家》][1657] | [JSON](zrx_2ip_d1p_%2AA.json) |
| `A` | 張仲 | [《史記・陳丞相世家》][1657] | [JSON](zrx_2ip_d1p_A.json) |

</details>

<details><summary><code>zuk_gqq_7g8</code> 趙昚（宋孝宗）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 趙昚（宋孝宗） | [《宋史・本紀第三十三 孝宗一》][1820]、[《宋史・本紀第三十六 光宗》][1821] | [JSON](zuk_gqq_7g8.json) |
| `A` | 趙惇（宋光宗） | [《宋史・本紀第三十六 光宗》][1821]、[《宋史・本紀第三十七 寧宗一》][1822]、[《宋史・后妃下》][1827] | [JSON](zuk_gqq_7g8_A.json) |
| `AA` | 趙擴（宋寧宗） | [《宋史・本紀第三十七 寧宗一》][1822] | [JSON](zuk_gqq_7g8_AA.json) |

</details>

<details><summary><code>zwr_jel_e3l</code> 齊宣公（田世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 齊宣公 | [《史記・田敬仲完世家》][1647] | [JSON](zwr_jel_e3l.json) |
| `A` | 康公貸 | [《史記・田敬仲完世家》][1647] | [JSON](zwr_jel_e3l_A.json) |

</details>

<details><summary><code>zz1_0tr_xni</code> 夏侯詳（字叔業，夏侯亶父）（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 夏侯詳（字叔業，夏侯亶父） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][828] | [JSON](zz1_0tr_xni.json) |
| `A` | 夏侯亶（字世龍，夏侯詳長子） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][828] | [JSON](zz1_0tr_xni_A.json) |
| `AA` | 夏侯誼（夏侯亶子，襲豐城公） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][828] | [JSON](zz1_0tr_xni_AA.json) |
| `AB` | 夏侯損（夏侯誼弟） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][828] | [JSON](zz1_0tr_xni_AB.json) |
| `B` | 夏侯夔（字季龍，夏侯亶弟） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][829] | [JSON](zz1_0tr_xni_B.json) |
| `BA` | 夏侯撰（夏侯夔子，太僕卿） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][829] | [JSON](zz1_0tr_xni_BA.json) |
| `BB` | 夏侯譒（夏侯撰弟） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][829] | [JSON](zz1_0tr_xni_BB.json) |

</details>

[24]: https://zh.wikisource.org/w/index.php?title=北史/卷044&oldid=2183262
[67]: https://zh.wikisource.org/w/index.php?oldid=1488472
[75]: https://zh.wikisource.org/w/index.php?oldid=1544244
[148]: https://zh.wikisource.org/w/index.php?oldid=2562101
[149]: https://zh.wikisource.org/w/index.php?oldid=2315084
[150]: https://zh.wikisource.org/w/index.php?oldid=2154540
[151]: https://zh.wikisource.org/w/index.php?oldid=2154541
[152]: https://zh.wikisource.org/w/index.php?oldid=7903647
[153]: https://zh.wikisource.org/w/index.php?title=漢書/卷035&oldid=2605377
[161]: https://github.com/kanripo/KR2a0007/blob/683113d4baf6febecaf2ccb7913df87c4d68d454/KR2a0007_063.txt
[165]: https://zh.wikisource.org/w/index.php?oldid=8739370
[168]: https://zh.wikisource.org/w/index.php?oldid=8742343
[169]: https://zh.wikisource.org/w/index.php?oldid=8742343
[173]: https://zh.wikisource.org/w/index.php?oldid=2648654
[174]: https://zh.wikisource.org/w/index.php?oldid=2648654
[175]: https://zh.wikisource.org/w/index.php?oldid=2457360
[177]: https://zh.wikisource.org/w/index.php?oldid=2565683
[178]: https://zh.wikisource.org/w/index.php?oldid=2457363
[179]: https://zh.wikisource.org/w/index.php?oldid=2457366
[180]: https://zh.wikisource.org/w/index.php?oldid=2457367
[181]: https://zh.wikisource.org/w/index.php?oldid=2572969
[182]: https://zh.wikisource.org/w/index.php?oldid=2572965
[183]: https://zh.wikisource.org/w/index.php?oldid=2457393
[185]: https://github.com/kanripo/KR2a0009/blob/6db36b6dcbe843b825354c22e9be9193d0137c04/KR2a0009_009.txt
[188]: https://zh.wikisource.org/w/index.php?oldid=8737760
[189]: https://zh.wikisource.org/w/index.php?oldid=8737760
[191]: https://zh.wikisource.org/w/index.php?oldid=2457313
[193]: https://zh.wikisource.org/w/index.php?oldid=2457461
[194]: https://zh.wikisource.org/w/index.php?oldid=2439328
[195]: https://zh.wikisource.org/w/index.php?oldid=1549947
[199]: https://zh.wikisource.org/w/index.php?title=後漢書/卷52&oldid=1956641
[200]: https://zh.wikisource.org/w/index.php?oldid=1753313
[201]: https://github.com/kanripo/KR2a0009/blob/6db36b6dcbe843b825354c22e9be9193d0137c04/KR2a0009_092.txt
[203]: https://github.com/kanripo/KR2a0009/blob/6db36b6dcbe843b825354c22e9be9193d0137c04/KR2a0009_094.txt
[315]: https://zh.wikisource.org/w/index.php?title=晉書/卷039&oldid=2108782
[349]: https://zh.wikisource.org/w/index.php?oldid=7904591
[392]: https://zh.wikisource.org/w/index.php?oldid=2413329
[395]: https://zh.wikisource.org/w/index.php?oldid=2413329
[398]: https://zh.wikisource.org/w/index.php?oldid=2413329
[481]: https://zh.wikisource.org/w/index.php?oldid=2025242
[533]: https://zh.wikisource.org/w/index.php?oldid=2592755
[548]: https://zh.wikisource.org/w/index.php?oldid=2581578
[601]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8+%28%E5%9B%9B%E5%BA%AB%E5%85%A8%E6%9B%B8%E6%9C%AC%29%2F%E5%8D%B7075&oldid=761900
[605]: https://zh.wikisource.org/w/index.php?title=晉書/卷075&oldid=2645530
[650]: https://commons.wikimedia.org/w/index.php?oldid=979438884
[652]: https://zh.wikisource.org/w/index.php?title=晉書/卷096&oldid=2625341
[710]: https://zh.wikisource.org/w/index.php?oldid=2296327
[805]: https://zh.wikisource.org/w/index.php?oldid=1513347
[812]: https://zh.wikisource.org/w/index.php?oldid=1511478
[828]: https://zh.wikisource.org/w/index.php?oldid=1511902
[829]: https://zh.wikisource.org/w/index.php?oldid=1511902
[844]: https://zh.wikisource.org/w/index.php?title=%E6%A2%81%E6%9B%B8%2F%E5%8D%B730&oldid=1508510
[851]: https://zh.wikisource.org/w/index.php?oldid=14167193
[964]: https://zh.wikisource.org/w/index.php?oldid=1508012
[1039]: https://zh.wikisource.org/w/index.php?oldid=2044621
[1113]: https://zh.wikisource.org/w/index.php?oldid=1504716
[1117]: https://zh.wikisource.org/w/index.php?oldid=2371079
[1129]: https://zh.wikisource.org/w/index.php?oldid=1762878
[1205]: https://zh.wikisource.org/w/index.php?oldid=1963381
[1209]: https://zh.wikisource.org/w/index.php?oldid=1963381
[1378]: https://zh.wikisource.org/w/index.php?oldid=14168197
[1440]: https://github.com/kanripo/KR2a0012/blob/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_010.txt
[1462]: https://github.com/kanripo/KR2a0012/blob/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_027.txt
[1503]: https://zh.wikisource.org/w/index.php?oldid=12758417
[1533]: https://zh.wikisource.org/w/index.php?oldid=2086397
[1534]: https://zh.wikisource.org/w/index.php?oldid=2086397
[1557]: https://zh.wikisource.org/w/index.php?oldid=12760859
[1623]: https://zh.wikisource.org/w/index.php?title=史記/卷005&oldid=8744286
[1624]: https://zh.wikisource.org/w/index.php?title=史記/卷006&oldid=7907969
[1626]: https://zh.wikisource.org/w/index.php?title=史記/卷008&oldid=2440965
[1627]: https://zh.wikisource.org/w/index.php?title=史記/卷009&oldid=2087062
[1628]: https://zh.wikisource.org/w/index.php?title=史記/卷010&oldid=2599229
[1629]: https://zh.wikisource.org/w/index.php?title=史記/卷011&oldid=2520527
[1630]: https://zh.wikisource.org/w/index.php?title=史記/卷012&oldid=8733061
[1635]: https://zh.wikisource.org/w/index.php?title=史記/卷034&oldid=2559287
[1638]: https://zh.wikisource.org/w/index.php?title=史記/卷037&oldid=5977124
[1640]: https://zh.wikisource.org/w/index.php?title=史記/卷039&oldid=2588534
[1641]: https://zh.wikisource.org/w/index.php?title=史記/卷040&oldid=8736796
[1642]: https://zh.wikisource.org/w/index.php?title=史記/卷041&oldid=2018395
[1643]: https://zh.wikisource.org/w/index.php?title=史記/卷042&oldid=2016409
[1644]: https://zh.wikisource.org/w/index.php?title=史記/卷043&oldid=7903603
[1647]: https://zh.wikisource.org/w/index.php?title=史記/卷046&oldid=2560838
[1650]: https://zh.wikisource.org/w/index.php?title=史記/卷049&oldid=7903610
[1651]: https://zh.wikisource.org/w/index.php?title=史記/卷050&oldid=8737728
[1653]: https://zh.wikisource.org/w/index.php?title=史記/卷052&oldid=5977113
[1657]: https://zh.wikisource.org/w/index.php?title=史記/卷056&oldid=1961615
[1658]: https://zh.wikisource.org/w/index.php?title=史記/卷057&oldid=1569360
[1659]: https://zh.wikisource.org/w/index.php?title=史記/卷058&oldid=8735555
[1660]: https://zh.wikisource.org/w/index.php?title=史記/卷059&oldid=2621125
[1661]: https://zh.wikisource.org/w/index.php?title=史記/卷060&oldid=7909290
[1668]: https://zh.wikisource.org/w/index.php?title=史記/卷067&oldid=7869003
[1669]: https://zh.wikisource.org/w/index.php?title=史記/卷068&oldid=8764712
[1671]: https://zh.wikisource.org/w/index.php?title=史記/卷070&oldid=2621148
[1672]: https://zh.wikisource.org/w/index.php?title=史記/卷071&oldid=2621152
[1685]: https://zh.wikisource.org/w/index.php?title=史記/卷084&oldid=1568305
[1697]: https://zh.wikisource.org/w/index.php?title=史記/卷096&oldid=8770206
[1705]: https://zh.wikisource.org/w/index.php?title=史記/卷104&oldid=8739534
[1707]: https://zh.wikisource.org/w/index.php?title=史記/卷106&oldid=405869
[1711]: https://zh.wikisource.org/w/index.php?title=史記/卷110&oldid=8735645
[1712]: https://zh.wikisource.org/w/index.php?title=史記/卷111&oldid=8730225
[1715]: https://zh.wikisource.org/w/index.php?title=史記/卷114&oldid=8735633
[1716]: https://zh.wikisource.org/w/index.php?title=史記/卷115&oldid=439220
[1719]: https://zh.wikisource.org/w/index.php?title=史記/卷118&oldid=7904122
[1722]: https://zh.wikisource.org/w/index.php?title=史記/卷121&oldid=8735621
[1820]: https://github.com/kanripo/KR2a0032/blob/144d5640186b8e519673e5603a18667e55b1f449/KR2a0032_033.txt
[1821]: https://github.com/kanripo/KR2a0032/blob/144d5640186b8e519673e5603a18667e55b1f449/KR2a0032_036.txt
[1822]: https://github.com/kanripo/KR2a0032/blob/144d5640186b8e519673e5603a18667e55b1f449/KR2a0032_037.txt
[1827]: https://github.com/kanripo/KR2a0032/blob/144d5640186b8e519673e5603a18667e55b1f449/KR2a0032_243.txt
[1850]: https://zh.wikisource.org/w/index.php?oldid=2634831
[1977]: https://zh.wikisource.org/w/index.php?oldid=2371899
[1978]: https://zh.wikisource.org/w/index.php?oldid=2371899
[1979]: https://zh.wikisource.org/w/index.php?oldid=2371899
[2002]: https://zh.wikisource.org/w/index.php?title=%E5%AE%8B%E6%9B%B8/%E5%8D%B760&oldid=1996694
[2025]: https://zh.wikisource.org/w/index.php?oldid=1997726
[2026]: https://zh.wikisource.org/w/index.php?oldid=1997726
[2049]: https://zh.wikisource.org/w/index.php?title=宋書/卷88&oldid=2069210
[2050]: https://zh.wikisource.org/w/index.php?title=宋書/卷88&oldid=2069210
[2153]: https://zh.wikisource.org/w/index.php?title=魏書/卷24&oldid=2021236
[2154]: https://raw.githubusercontent.com/kanripo/KR2a0020/17b6525eb5aaa878b9640f5a61e90da934ce5fc4/KR2a0020_024.txt
[2155]: https://zh.wikisource.org/w/index.php?oldid=2021236
[2156]: https://raw.githubusercontent.com/kanripo/KR2a0020/17b6525eb5aaa878b9640f5a61e90da934ce5fc4/KR2a0020_035.txt
[2158]: https://github.com/kanripo/KR2a0020/blob/17b6525eb5aaa878b9640f5a61e90da934ce5fc4/KR2a0020_038.txt
[2211]: https://www.quanxue.cn/ls_zhengshi/yuanshi/yuanshi22.html
[2215]: https://www.quanxue.cn/ls_zhengshi/yuanshi/yuanshi31.html
[2217]: https://www.quanxue.cn/ls_zhengshi/yuanshi/yuanshi37.html
[2218]: https://www.quanxue.cn/ls_zhengshi/yuanshi/yuanshi38.html
[2282]: https://zh.wikisource.org/w/index.php?oldid=2689999
[2288]: https://zh.wikisource.org/w/index.php?title=史記/卷015&oldid=2607002
[2290]: https://zh.wikisource.org/w/index.php?title=史記/卷017&oldid=2607010
[2292]: https://zh.wikisource.org/w/index.php?title=史記/卷019&oldid=6359260
[2293]: https://zh.wikisource.org/w/index.php?title=史記/卷020&oldid=2607036
[2294]: https://zh.wikisource.org/w/index.php?title=史記/卷021&oldid=2607037
