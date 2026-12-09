# 人物 JSON 索引

可重建匯出，涵蓋目前已標註資料，包含明示選用的暫定跨篇同指；原 ID、證據與判讀均保留。並非全部史料或完整覆核。

程式可讀取 [index.json](index.json)，再依各筆 `path` 取得人物資料。重新產生：`python3 scripts/export_person_bundles.py`。

出生排行與籍貫結構化欄位仍在逐篇回填；缺欄位不代表來源沒有此資訊。提及頻次依固定見證的獨立位置計算；原始錨點完整保留，同位置節引重出另列raw／duplicate與對應群組，不代表來源權威度。

已接合父系見 [家族組裝資料](../../registry/family-assemblies.json)。`assembled_identity.person_id` 是共用家族根的組裝 ID，`source_person_ids` 保留各篇候選；父子及同指證據可由記錄 ID 回查。缺代節點另有 `ancestor_person_id`、`generation_distance` 與空值中間世代；父親空值不表示它另成一族。

點選家族標題可展開或收起後代。`*` 表示缺名世代，不建立人物，也不表示不同缺名位置是同一人。表內只列家族根後的 ID 尾碼；根人物以「根」表示，完整 ID 保留於家族標題及 JSON。最多提及來源另列一欄，同數並列；提及次數不代表史料優先權。已完成格式遷移的舊 ID 與 JSON 入口已撤除；待身份覆核的來源候選仍分存。

尚未連入同族的人物見 [獨立人物索引](unconnected.md)。

## 可展開家族


[第1頁](README.md) · [第2頁](families-002.md) · [第3頁](families-003.md)

<details><summary><code>y3u_i0l_ztj</code> 韓宣王（趙世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 韓宣王 | [《史記・趙世家》][1578] | [JSON](y3u_i0l_ztj.json) |
| `A` | 倉 | [《史記・趙世家》][1578] | [JSON](y3u_i0l_ztj_A.json) |

</details>

<details><summary><code>y4i_pjk_4gn</code> 季歷（47 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 季歷 | [《史記・周本紀》][1556] | [JSON](y4i_pjk_4gn.json) |
| `A` | 西伯昌 | [《史記・周本紀》][1556] | [JSON](y4i_pjk_4gn_A.json) |
| `AA` | 周武王 | [《史記・周本紀》][1556] | [JSON](y4i_pjk_4gn_AA.json) |
| `AAA` | 晉唐叔 | [《史記・晉世家》][1574] | [JSON](y4i_pjk_4gn_AAA.json) |
| `AAAA` | 燮（晉侯） | [《史記・晉世家》][1574] | [JSON](y4i_pjk_4gn_AAAA.json) |
| `AAAAA` | 寧族（晉武侯） | [《史記・晉世家》][1574] | [JSON](y4i_pjk_4gn_AAAAA.json) |
| `AAAAAA` | 服人（晉成侯） | [《史記・晉世家》][1574] | [JSON](y4i_pjk_4gn_AAAAAA.json) |
| `AAAAAAA` | 福（晉厲侯） | [《史記・晉世家》][1574] | [JSON](y4i_pjk_4gn_AAAAAAA.json) |
| `AAAAAAAA` | 宜臼（晉靖侯） | [《史記・晉世家》][1574] | [JSON](y4i_pjk_4gn_AAAAAAAA.json) |
| `AAAAAAAA*A` | 欒賓（靖侯庶孫） | [《史記・晉世家》][1574] | [JSON](y4i_pjk_4gn_AAAAAAAA%2AA.json) |
| `AB` | 管叔 | [《史記・管蔡世家》][1570] | [JSON](y4i_pjk_4gn_AB.json) |
| `AC` | 蔡叔 | [《史記・管蔡世家》][1570] | [JSON](y4i_pjk_4gn_AC.json) |
| `ACA` | 胡（蔡仲） | [《史記・管蔡世家》][1570] | [JSON](y4i_pjk_4gn_ACA.json) |
| `ACAA` | 荒（蔡伯） | [《史記・管蔡世家》][1570] | [JSON](y4i_pjk_4gn_ACAA.json) |
| `ACAAA` | 宮侯（蔡君） | [《史記・管蔡世家》][1570] | [JSON](y4i_pjk_4gn_ACAAA.json) |
| `ACAAAA` | 厲侯（蔡君） | [《史記・管蔡世家》][1570] | [JSON](y4i_pjk_4gn_ACAAAA.json) |
| `ACAAAAA` | 武侯（蔡君） | [《史記・管蔡世家》][1570] | [JSON](y4i_pjk_4gn_ACAAAAA.json) |
| `ACAAAAAA` | 夷侯（蔡君） | [《史記・管蔡世家》][1570] | [JSON](y4i_pjk_4gn_ACAAAAAA.json) |
| `ACAAAAAAA` | 所事（蔡釐侯） | [《史記・管蔡世家》][1570] | [JSON](y4i_pjk_4gn_ACAAAAAAA.json) |
| `ACAAAAAAAA` | 興（蔡共侯） | [《史記・管蔡世家》][1570] | [JSON](y4i_pjk_4gn_ACAAAAAAAA.json) |
| `ACAAAAAAAAA` | 戴侯（蔡君） | [《史記・管蔡世家》][1570] | [JSON](y4i_pjk_4gn_ACAAAAAAAAA.json) |
| `ACAAAAAAAAAA` | 措父（蔡宣侯） | [《史記・管蔡世家》][1570] | [JSON](y4i_pjk_4gn_ACAAAAAAAAAA.json) |
| `ACAAAAAAAAAAA` | 封人（蔡桓侯） | [《史記・管蔡世家》][1570] | [JSON](y4i_pjk_4gn_ACAAAAAAAAAAA.json) |
| `AD` | 周公 | [《史記・魯周公世家》][1568] | [JSON](y4i_pjk_4gn_AD.json) |
| `ADA` | 伯禽 | [《史記・魯周公世家》][1568] | [JSON](y4i_pjk_4gn_ADA.json) |
| `ADAA` | 酋（魯考公） | [《史記・魯周公世家》][1568]、[《史記・三代世表》][2171] | [JSON](y4i_pjk_4gn_ADAA.json) |
| `AE` | 衛康叔封 | [《史記・衛康叔世家》][1572] | [JSON](y4i_pjk_4gn_AE.json) |
| `AEA` | 康伯（衛康叔子） | [《史記・衛康叔世家》][1572] | [JSON](y4i_pjk_4gn_AEA.json) |
| `AEAA` | 考伯（衛君） | [《史記・衛康叔世家》][1572] | [JSON](y4i_pjk_4gn_AEAA.json) |
| `AEAAA` | 嗣伯（衛君） | [《史記・衛康叔世家》][1572] | [JSON](y4i_pjk_4gn_AEAAA.json) |
| `AEAAAA` | 偼伯（衛君） | [《史記・衛康叔世家》][1572] | [JSON](y4i_pjk_4gn_AEAAAA.json) |
| `AEAAAAA` | 靖伯（衛君） | [《史記・衛康叔世家》][1572] | [JSON](y4i_pjk_4gn_AEAAAAA.json) |
| `AEAAAAAA` | 貞伯（衛君） | [《史記・衛康叔世家》][1572] | [JSON](y4i_pjk_4gn_AEAAAAAA.json) |
| `AEAAAAAAA` | 頃侯（衛君） | [《史記・衛康叔世家》][1572] | [JSON](y4i_pjk_4gn_AEAAAAAAA.json) |
| `AEAAAAAAAA` | 釐侯（衛君） | [《史記・衛康叔世家》][1572] | [JSON](y4i_pjk_4gn_AEAAAAAAAA.json) |
| `AF` | 伯邑考（文王長子） | [《史記・管蔡世家》][1570] | [JSON](y4i_pjk_4gn_AF.json) |
| `AG` | 曹叔振鐸 | [《史記・管蔡世家》][1570] | [JSON](y4i_pjk_4gn_AG.json) |
| `AGA` | 脾（曹太伯） | [《史記・管蔡世家》][1570] | [JSON](y4i_pjk_4gn_AGA.json) |
| `AGAA` | 平（曹仲君） | [《史記・管蔡世家》][1570] | [JSON](y4i_pjk_4gn_AGAA.json) |
| `AGAAA` | 侯（曹宮伯） | [《史記・管蔡世家》][1570] | [JSON](y4i_pjk_4gn_AGAAA.json) |
| `AGAAAA` | 云（曹孝伯） | [《史記・管蔡世家》][1570] | [JSON](y4i_pjk_4gn_AGAAAA.json) |
| `AGAAAAA` | 喜（曹夷伯） | [《史記・管蔡世家》][1570] | [JSON](y4i_pjk_4gn_AGAAAAA.json) |
| `AH` | 成叔武（文王子） | [《史記・管蔡世家》][1570] | [JSON](y4i_pjk_4gn_AH.json) |
| `AI` | 霍叔處（文王子） | [《史記・管蔡世家》][1570] | [JSON](y4i_pjk_4gn_AI.json) |
| `AJ` | 冉季載（文王少子） | [《史記・管蔡世家》][1570] | [JSON](y4i_pjk_4gn_AJ.json) |
| `B` | 虢叔 | [《史記・秦本紀》][1557]、[《史記・晉世家》][1574] | [JSON](y4i_pjk_4gn_B.json) |
| `C` | 虢仲（王季子） | [《史記・晉世家》][1574] | [JSON](y4i_pjk_4gn_C.json) |

</details>

<details><summary><code>y4x_cmp_976</code> 孫靜（12 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫靜 | [《三國志・宗室傳》][1442] | [JSON](y4x_cmp_976.json) |
| `A` | 孫瑜 | [《三國志・宗室傳》][1446] | [JSON](y4x_cmp_976_A.json) |
| `AA` | 孫彌〔孫瑜子〕 | [《三國志・宗室傳》][1446] | [JSON](y4x_cmp_976_AA.json) |
| `AB` | 孫熙〔孫瑜子〕 | [《三國志・宗室傳》][1446] | [JSON](y4x_cmp_976_AB.json) |
| `AC` | 孫耀 | [《三國志・宗室傳》][1446] | [JSON](y4x_cmp_976_AC.json) |
| `AD` | 孫曼 | [《三國志・宗室傳》][1446] | [JSON](y4x_cmp_976_AD.json) |
| `AE` | 孫紘 | [《三國志・宗室傳》][1446] | [JSON](y4x_cmp_976_AE.json) |
| `B` | 孫皎 | [《三國志・宗室傳》][1441] | [JSON](y4x_cmp_976_B.json) |
| `BA` | 孫胤 | [《三國志・宗室傳》][1441] | [JSON](y4x_cmp_976_BA.json) |
| `C` | 孫奐 | [《三國志・宗室傳》][1440] | [JSON](y4x_cmp_976_C.json) |
| `CA` | 孫承 | [《三國志・宗室傳》][1440] | [JSON](y4x_cmp_976_CA.json) |
| `D` | 孫謙〔孫靜子〕 | [《三國志・宗室傳》][1442] | [JSON](y4x_cmp_976_D.json) |

</details>

<details><summary><code>y73_ysx_y5x</code> 王牢（王玄謨祖）（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王牢（王玄謨祖） | [《宋書・朱脩之 宗愨 王玄謨》][1960] | [JSON](y73_ysx_y5x.json) |
| `A` | 王秀（王玄謨父） | [《宋書・朱脩之 宗愨 王玄謨》][1960] | [JSON](y73_ysx_y5x_A.json) |
| `AA` | 王玄謨 | [《宋書・朱脩之 宗愨 王玄謨》][1960] | [JSON](y73_ysx_y5x_AA.json) |
| `AAA` | 王深（王玄謨子） | [《南史・王鎮惡　朱齡石　毛脩之　傅弘之　朱脩之　王玄謨》][1143]、[《宋書・朱脩之 宗愨 王玄謨》][1959] | [JSON](y73_ysx_y5x_AAA.json) |
| `AAAA` | 王繢（王深子，王玄謨孫） | [《南史・王鎮惡　朱齡石　毛脩之　傅弘之　朱脩之　王玄謨》][1143]、[《宋書・朱脩之 宗愨 王玄謨》][1959] | [JSON](y73_ysx_y5x_AAAA.json) |
| `AAB` | 王寬（王玄謨子） | [《南齊書・劉懷珍 李安民 王玄載》][902] | [JSON](y73_ysx_y5x_AAB.json) |
| `AAC` | 王瞻（字明遠，一字叔鸞，王玄謨子） | [《南史・王鎮惡　朱齡石　毛脩之　傅弘之　朱脩之　王玄謨》][1147] | [JSON](y73_ysx_y5x_AAC.json) |

</details>

<details><summary><code>y97_huh_vuz</code> 秦襄公（34 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 秦襄公 | [《史記・秦本紀》][1557] | [JSON](y97_huh_vuz.json) |
| `A` | 秦文公 | [《史記・秦本紀》][1557] | [JSON](y97_huh_vuz_A.json) |
| `AA` | 靜公（卷末世系） | [《史記・秦始皇本紀》][1558] | [JSON](y97_huh_vuz_AA.json) |
| `AAA` | 憲公（卷末世系） | [《史記・秦始皇本紀》][1558] | [JSON](y97_huh_vuz_AAA.json) |
| `AAAA` | 秦德公 | [《史記・秦本紀》][1557] | [JSON](y97_huh_vuz_AAAA.json) |
| `AAAAA` | 秦穆公 | [《史記・秦本紀》][1557] | [JSON](y97_huh_vuz_AAAAA.json) |
| `AAAAAA` | 秦康公 | [《史記・秦本紀》][1557] | [JSON](y97_huh_vuz_AAAAAA.json) |
| `AAAAAAA` | 秦共公 | [《史記・秦本紀》][1557] | [JSON](y97_huh_vuz_AAAAAAA.json) |
| `AAAAAAAA` | 秦桓公 | [《史記・秦本紀》][1557] | [JSON](y97_huh_vuz_AAAAAAAA.json) |
| `AAAAAAAAA` | 秦景公 | [《史記・秦本紀》][1557] | [JSON](y97_huh_vuz_AAAAAAAAA.json) |
| `AAAAAAAAAA` | 秦哀公 | [《史記・秦本紀》][1557] | [JSON](y97_huh_vuz_AAAAAAAAAA.json) |
| `AAAAAAAAAAA` | 秦夷公 | [《史記・秦本紀》][1557] | [JSON](y97_huh_vuz_AAAAAAAAAAA.json) |
| `AAAAAAAAAAAA` | 秦惠公（夷公子） | [《史記・秦本紀》][1557] | [JSON](y97_huh_vuz_AAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAA` | 秦悼公 | [《史記・秦本紀》][1557]、[《史記・秦始皇本紀》][1558] | [JSON](y97_huh_vuz_AAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAA` | 秦厲共公 | [《史記・秦本紀》][1557] | [JSON](y97_huh_vuz_AAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAA` | 秦躁公 | [《史記・秦本紀》][1557] | [JSON](y97_huh_vuz_AAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAB` | 剌龔公（本文字形） | [《史記・秦始皇本紀》][1558] | [JSON](y97_huh_vuz_AAAAAAAAAAAAAB.json) |
| `AAAAAAAAAAAAABA` | 秦懷公 | [《史記・秦本紀》][1557] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABA.json) |
| `AAAAAAAAAAAAABAA` | 昭子（秦懷公太子） | [《史記・秦本紀》][1557] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABAA.json) |
| `AAAAAAAAAAAAABAAA` | 秦靈公 | [《史記・秦本紀》][1557] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABAAA.json) |
| `AAAAAAAAAAAAABAAAA` | 秦獻公 | [《史記・秦本紀》][1557] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABAAAA.json) |
| `AAAAAAAAAAAAABAAAAA` | 秦孝公 | [《史記・商君列傳》][1603] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABAAAAA.json) |
| `AAAAAAAAAAAAABAAAAAA` | 秦惠王 | [《史記・張儀列傳》][1605] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABAAAAAA.json) |
| `AAAAAAAAAAAAABAAAAAAA` | 秦武王 | [《史記・樗里子甘茂列傳》][1606] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABAAAAAAA.json) |
| `AAAAAAAAAAAAABAAAAAAB` | 秦惠王女（燕太子婦） | [《史記・燕召公世家》][1569] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABAAAAAAB.json) |
| `AAAAAAAAAAAAABAB` | 秦簡公 | [《史記・秦本紀》][1557] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABAB.json) |
| `AAAAAAAAAAAAABABA` | 秦惠公（簡公子） | [《史記・秦本紀》][1557] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABABA.json) |
| `AAAAAAAAAAAAABABAA` | 出子（秦惠公子） | [《史記・秦本紀》][1557] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABABAA.json) |
| `AAAAAAAAAB` | 畢公（秦卷末世系） | [《史記・秦始皇本紀》][1558] | [JSON](y97_huh_vuz_AAAAAAAAAB.json) |
| `AAAAB` | 秦宣公 | [《史記・秦本紀》][1557] | [JSON](y97_huh_vuz_AAAAB.json) |
| `AAAAC` | 秦成公 | [《史記・秦本紀》][1557] | [JSON](y97_huh_vuz_AAAAC.json) |
| `AAAB` | 秦武公 | [《史記・秦本紀》][1557] | [JSON](y97_huh_vuz_AAAB.json) |
| `AAABA` | 白（秦武公子） | [《史記・秦本紀》][1557] | [JSON](y97_huh_vuz_AAABA.json) |
| `AAAC` | 出子 | [《史記・秦本紀》][1557] | [JSON](y97_huh_vuz_AAAC.json) |

</details>

<details><summary><code>yaj_2vc_98w</code> 吳廣（趙世家娃嬴父候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 吳廣 | [《史記・趙世家》][1578]、[《史記・六國年表》][2173] | [JSON](yaj_2vc_98w.json) |
| `A` | 娃嬴 | [《史記・趙世家》][1578] | [JSON](yaj_2vc_98w_A.json) |

</details>

<details><summary><code>yay_w6f_lis</code> 渾邪（公孫賀父）（衛將軍驃騎列傳候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 渾邪（公孫賀父） | [《史記・衛將軍驃騎列傳》][1646] | [JSON](yay_w6f_lis.json) |
| `A` | 公孫賀 | [《史記・衛將軍驃騎列傳》][1646] | [JSON](yay_w6f_lis_A.json) |
| `AA` | 敬聲（公孫賀子） | [《史記・衛將軍驃騎列傳》][1646] | [JSON](yay_w6f_lis_AA.json) |

</details>

<details><summary><code>yd9_rqt_a0v</code> 悦〔玄伯祖，北史作悅〕（8 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 悦〔玄伯祖，北史作悅〕 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2071]、[《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2072] | [JSON](yd9_rqt_a0v.json) |
| `A` | 潛〔玄伯父〕 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2071] | [JSON](yd9_rqt_a0v_A.json) |
| `AA` | 崔宏 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2071] | [JSON](yd9_rqt_a0v_AA.json) |
| `AAA` | 簡〔玄伯次子，一名覽〕 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2071] | [JSON](yd9_rqt_a0v_AAA.json) |
| `AAB` | 崔浩 | [《魏書・崔浩》][2073] | [JSON](yd9_rqt_a0v_AAB.json) |
| `AABA` | 崔浩女〔盧遐妻，未名〕 | [《魏書・刁雍 王慧龍 韓延之 袁式》][2075] | [JSON](yd9_rqt_a0v_AABA.json) |
| `AAC` | 崔恬 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2071] | [JSON](yd9_rqt_a0v_AAC.json) |
| `AACA` | 崔恬女〔王慧龍妻，未名〕 | [《魏書・刁雍 王慧龍 韓延之 袁式》][2075] | [JSON](yd9_rqt_a0v_AACA.json) |

</details>

<details><summary><code>yfa_tz5_3ge</code> 王韶之（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王韶之 | [《宋書・范泰 王准之 王韶之 荀伯子》][1934] | [JSON](yfa_tz5_3ge.json) |
| `A` | 王曄（王韶之子） | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1242]、[《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1241]、[《宋書・范泰 王准之 王韶之 荀伯子》][1934] | [JSON](yfa_tz5_3ge_A.json) |

</details>

<details><summary><code>yfm_7fm_2ei</code> 崔朝（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 崔朝 | [《後漢書・崔駰列傳》][181] | [JSON](yfm_7fm_2ei.json) |
| `A` | 崔舒 | [《後漢書・崔駰列傳》][181] | [JSON](yfm_7fm_2ei_A.json) |
| `AA` | 崔篆 | [《後漢書・崔駰列傳》][181] | [JSON](yfm_7fm_2ei_AA.json) |
| `AAA` | 崔毅 | [《後漢書・崔駰列傳》][181] | [JSON](yfm_7fm_2ei_AAA.json) |
| `AAAA` | 崔駰 | [《後漢書・崔駰列傳》][181] | [JSON](yfm_7fm_2ei_AAAA.json) |
| `AAAAA` | 崔瑗 | [《後漢書・崔駰列傳》][181] | [JSON](yfm_7fm_2ei_AAAAA.json) |

</details>

<details><summary><code>yhm_h9f_8p0</code> 范蠡（越世家候選）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 范蠡 | [《史記・越王勾踐世家》][1576] | [JSON](yhm_h9f_8p0.json) |
| `A` | 朱公長男（越世家未名者） | [《史記・越王勾踐世家》][1576] | [JSON](yhm_h9f_8p0_A.json) |
| `B` | 朱公中男（越世家未名者） | [《史記・越王勾踐世家》][1576] | [JSON](yhm_h9f_8p0_B.json) |
| `C` | 朱公少子（越世家未名者） | [《史記・越王勾踐世家》][1576] | [JSON](yhm_h9f_8p0_C.json) |

</details>

<details><summary><code>yht_8tu_hv4</code> 齊景公（田世家候選）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 齊景公 | [《史記・田敬仲完世家》][1581] | [JSON](yht_8tu_hv4.json) |
| `A` | 荼 | [《史記・田敬仲完世家》][1581] | [JSON](yht_8tu_hv4_A.json) |
| `B` | 陽生 | [《史記・田敬仲完世家》][1581] | [JSON](yht_8tu_hv4_B.json) |
| `BA` | 壬 | [《史記・田敬仲完世家》][1581] | [JSON](yht_8tu_hv4_BA.json) |

</details>

<details><summary><code>yi6_2hu_y7e</code> 袁僧惠（宜都太守）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 袁僧惠（宜都太守） | [《宋書・后妃》][1784] | [JSON](yi6_2hu_y7e.json) |
| `A` | 袁僧惠女（宋前廢帝為太子時保林） | — | [JSON](yi6_2hu_y7e_A.json) |

</details>

<details><summary><code>ykp_uqh_6be</code> 張仲子（張興世父，宋書及南史見）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張仲子（張興世父，宋書及南史見） | [《宋書・胡藩 劉康祖 垣護之 張興世》][1912] | [JSON](ykp_uqh_6be.json) |
| `A` | 張興世（字文德，本名世，竟陵人） | [《宋書・胡藩 劉康祖 垣護之 張興世》][1913] | [JSON](ykp_uqh_6be_A.json) |
| `AA` | 張欣業（宋書記當嗣張興世爵） | [《宋書・胡藩 劉康祖 垣護之 張興世》][1911] | [JSON](ykp_uqh_6be_AA.json) |

</details>

<details><summary><code>ylb_ttg_8dr</code> 百里傒（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 百里傒 | [《史記・秦本紀》][1557] | [JSON](ylb_ttg_8dr.json) |
| `A` | 孟明視 | [《史記・秦本紀》][1557] | [JSON](ylb_ttg_8dr_A.json) |

</details>

<details><summary><code>ym9_6cm_6x3</code> 朱泰堪（魯惠王）（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 朱泰堪（魯惠王） | [《明史・諸王一》][843]、[《明史》卷101（宗支表格選錄）][2183] | [JSON](ym9_6cm_6x3.json) |
| `A` | 朱陽鑄（魯莊王） | [《明史・諸王一》][843] | [JSON](ym9_6cm_6x3_A.json) |
| `AA` | 朱當漎（魯世子） | [《明史・諸王一》][843] | [JSON](ym9_6cm_6x3_AA.json) |
| `AAA` | 朱健杙 | [《明史・諸王一》][843] | [JSON](ym9_6cm_6x3_AAA.json) |
| `AAAA` | 朱觀𤊟（魯端王） | [《明史・諸王一》][843] | [JSON](ym9_6cm_6x3_AAAA.json) |
| `AAAAA` | 朱頤坦（魯恭王） | [《明史》卷101（宗支表格選錄）][2183] | [JSON](ym9_6cm_6x3_AAAAA.json) |

</details>

<details><summary><code>ymr_gcs_kii</code> 熊嚴（楚君）（10 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 熊嚴（楚君） | [《史記・楚世家》][1575] | [JSON](ymr_gcs_kii.json) |
| `A` | 伯霜（熊霜） | [《史記・楚世家》][1575] | [JSON](ymr_gcs_kii_A.json) |
| `B` | 仲雪（熊嚴子） | [《史記・楚世家》][1575] | [JSON](ymr_gcs_kii_B.json) |
| `C` | 叔堪（熊嚴子） | [《史記・楚世家》][1575] | [JSON](ymr_gcs_kii_C.json) |
| `D` | 季徇（熊徇） | [《史記・楚世家》][1575] | [JSON](ymr_gcs_kii_D.json) |
| `DA` | 熊咢（楚君） | [《史記・楚世家》][1575] | [JSON](ymr_gcs_kii_DA.json) |
| `DAA` | 熊儀（若敖） | [《史記・楚世家》][1575] | [JSON](ymr_gcs_kii_DAA.json) |
| `DAAA` | 熊坎（霄敖） | [《史記・楚世家》][1575] | [JSON](ymr_gcs_kii_DAAA.json) |
| `DAAAA` | 熊眴（蚡冒） | [《史記・楚世家》][1575] | [JSON](ymr_gcs_kii_DAAAA.json) |
| `DAAAAA` | 蚡冒子（熊通所弒未名者） | [《史記・楚世家》][1575] | [JSON](ymr_gcs_kii_DAAAAA.json) |

</details>

<details><summary><code>yoo_ox0_545</code> 荀淑（51 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 荀淑 | [《後漢書・荀韓鍾陳列傳》][183] | [JSON](yoo_ox0_545.json) |
| `A` | 荀儉 | [《後漢書・荀韓鍾陳列傳》][183] | [JSON](yoo_ox0_545_A.json) |
| `AA` | 荀恱 | [《後漢書・荀韓鍾陳列傳》][183] | [JSON](yoo_ox0_545_AA.json) |
| `B` | 荀緄 | [《三國志・二荀賈傳》][1376] | [JSON](yoo_ox0_545_B.json) |
| `BA` | 荀彧 | [《三國志・二荀賈傳》][1376] | [JSON](yoo_ox0_545_BA.json) |
| `BAA` | 荀顗 | [《晉書・王沈 荀顗 荀勖 馮紞》][291] | [JSON](yoo_ox0_545_BAA.json) |
| `BAB` | 荀惲 | [《三國志・二荀賈傳》][1376] | [JSON](yoo_ox0_545_BAB.json) |
| `BABA` | 荀甝 | [《三國志・二荀賈傳》][1376] | [JSON](yoo_ox0_545_BABA.json) |
| `BABAA` | 荀頵 | [《三國志・二荀賈傳》][1376] | [JSON](yoo_ox0_545_BABAA.json) |
| `BABAAA` | 荀崧 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][581] | [JSON](yoo_ox0_545_BABAAA.json) |
| `BABAAAA` | 荀蕤 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][581] | [JSON](yoo_ox0_545_BABAAAA.json) |
| `BABAAAAA` | 荀籍 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][577]、[《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][581] | [JSON](yoo_ox0_545_BABAAAAA.json) |
| `BABAAAB` | 荀羨 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][581] | [JSON](yoo_ox0_545_BABAAAB.json) |
| `BABAAABA` | 荀猗 | [《宋書・范泰 王准之 王韶之 荀伯子》][1936] | [JSON](yoo_ox0_545_BABAAABA.json) |
| `BABAAABAA` | 荀伯子 | [《宋書・范泰 王准之 王韶之 荀伯子》][1936] | [JSON](yoo_ox0_545_BABAAABAA.json) |
| `BABAAABAAA` | 荀赤松 | [《宋書・范泰 王准之 王韶之 荀伯子》][1936] | [JSON](yoo_ox0_545_BABAAABAAA.json) |
| `BABAAAC` | 荀灌 | [《晉書・列女》][627]、[《晉書・列女》][625] | [JSON](yoo_ox0_545_BABAAAC.json) |
| `BABB` | 荀霬 | [《三國志・二荀賈傳》][1376] | [JSON](yoo_ox0_545_BABB.json) |
| `BABBA` | 荀愷 | [《三國志・二荀賈傳》][1376] | [JSON](yoo_ox0_545_BABBA.json) |
| `BABBB` | 荀憺 | [《三國志・二荀賈傳》][1376] | [JSON](yoo_ox0_545_BABBB.json) |
| `BABBC` | 荀悝 | [《三國志・二荀賈傳》][1376] | [JSON](yoo_ox0_545_BABBC.json) |
| `BAC` | 荀俁 | [《三國志・二荀賈傳》][1376] | [JSON](yoo_ox0_545_BAC.json) |
| `BACA` | 荀寓 | [《三國志・二荀賈傳》][1376] | [JSON](yoo_ox0_545_BACA.json) |
| `BACAA` | 荀羽 | [《三國志・二荀賈傳》][1376] | [JSON](yoo_ox0_545_BACAA.json) |
| `BAD` | 荀詵 | [《三國志・二荀賈傳》][1376] | [JSON](yoo_ox0_545_BAD.json) |
| `BAE` | 荀粲 | [《三國志・二荀賈傳》][1376] | [JSON](yoo_ox0_545_BAE.json) |
| `BAF` | 荀氏（陳群妻，荀顗姊） | [《晉書・王沈 荀顗 荀勖 馮紞》][291]、[《三國志・二荀賈傳》][1376] | [JSON](yoo_ox0_545_BAF.json) |
| `BB` | 荀衍 | [《三國志・二荀賈傳》][1376] | [JSON](yoo_ox0_545_BB.json) |
| `BBA` | 荀紹 | [《三國志・二荀賈傳》][1376] | [JSON](yoo_ox0_545_BBA.json) |
| `BBAA` | 荀融 | [《三國志・二荀賈傳》][1376] | [JSON](yoo_ox0_545_BBAA.json) |
| `BC` | 荀諶 | [《三國志・二荀賈傳》][1376] | [JSON](yoo_ox0_545_BC.json) |
| `BCA` | 荀閎 | [《三國志・二荀賈傳》][1376] | [JSON](yoo_ox0_545_BCA.json) |
| `C` | 荀靖 | [《後漢書・荀韓鍾陳列傳》][183] | [JSON](yoo_ox0_545_C.json) |
| `D` | 荀燾 | [《後漢書・荀韓鍾陳列傳》][183] | [JSON](yoo_ox0_545_D.json) |
| `E` | 荀汪 | [《後漢書・荀韓鍾陳列傳》][183] | [JSON](yoo_ox0_545_E.json) |
| `F` | 荀爽 | [《後漢書・荀韓鍾陳列傳》][183] | [JSON](yoo_ox0_545_F.json) |
| `FA` | 荀棐 | [《晉書・王沈 荀顗 荀勖 馮紞》][291] | [JSON](yoo_ox0_545_FA.json) |
| `FAA` | 荀肸 | [《晉書・王沈 荀顗 荀勖 馮紞》][291] | [JSON](yoo_ox0_545_FAA.json) |
| `FAAA` | 荀勖 | [《晉書・王沈 荀顗 荀勖 馮紞》][291] | [JSON](yoo_ox0_545_FAAA.json) |
| `FAAAA` | 荀藩 | [《晉書・王沈 荀顗 荀勖 馮紞》][291] | [JSON](yoo_ox0_545_FAAAA.json) |
| `FAAAAA` | 邃（荀藩子） | [《晉書・王沈 荀顗 荀勖 馮紞》][291] | [JSON](yoo_ox0_545_FAAAAA.json) |
| `FAAAAAA` | 汪（荀邃子） | [《晉書・王沈 荀顗 荀勖 馮紞》][291] | [JSON](yoo_ox0_545_FAAAAAA.json) |
| `FAAAAB` | 闓（荀藩子） | [《晉書・王沈 荀顗 荀勖 馮紞》][291] | [JSON](yoo_ox0_545_FAAAAB.json) |
| `FAAAABA` | 達（荀闓子） | [《晉書・王沈 荀顗 荀勖 馮紞》][291] | [JSON](yoo_ox0_545_FAAAABA.json) |
| `FAAAB` | 荀輯 | [《晉書・王沈 荀顗 荀勖 馮紞》][291] | [JSON](yoo_ox0_545_FAAAB.json) |
| `FAAABA` | 畯（荀輯子） | [《晉書・王沈 荀顗 荀勖 馮紞》][291] | [JSON](yoo_ox0_545_FAAABA.json) |
| `FAAABB` | 荀綽 | [《晉書・王沈 荀顗 荀勖 馮紞》][291] | [JSON](yoo_ox0_545_FAAABB.json) |
| `FAAAC` | 荀組 | [《晉書・王沈 荀顗 荀勖 馮紞》][291] | [JSON](yoo_ox0_545_FAAAC.json) |
| `FAAACA` | 奕（荀組子） | [《晉書・王沈 荀顗 荀勖 馮紞》][291] | [JSON](yoo_ox0_545_FAAACA.json) |
| `G` | 荀肅 | [《後漢書・荀韓鍾陳列傳》][183] | [JSON](yoo_ox0_545_G.json) |
| `H` | 荀專 | [《後漢書・荀韓鍾陳列傳》][183] | [JSON](yoo_ox0_545_H.json) |

</details>

<details><summary><code>yph_dkb_w4w</code> 申屠嘉（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 申屠嘉 | [《史記・張丞相列傳》][1631] | [JSON](yph_dkb_w4w.json) |
| `A` | 申屠蔑 | [《史記・張丞相列傳》][1631] | [JSON](yph_dkb_w4w_A.json) |
| `AA` | 申屠去病 | [《史記・張丞相列傳》][1631] | [JSON](yph_dkb_w4w_AA.json) |
| `AAA` | 申屠臾 | [《史記・張丞相列傳》][1631] | [JSON](yph_dkb_w4w_AAA.json) |

</details>

<details><summary><code>yqp_nlb_p1p</code> 太公（漢王父稱）（175 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 太公（漢王父稱） | [《史記・高祖本紀》][1560] | [JSON](yqp_nlb_p1p.json) |
| `A` | 劉邦 | [《史記・高祖本紀》][1560] | [JSON](yqp_nlb_p1p_A.json) |
| `AA` | 劉盈 | [《史記・呂后本紀》][1561] | [JSON](yqp_nlb_p1p_AA.json) |
| `AB` | 劉肥 | [《史記・齊悼惠王世家》][1587] | [JSON](yqp_nlb_p1p_AB.json) |
| `ABA` | 齊哀王（本卷未名） | [《史記・齊悼惠王世家》][1587] | [JSON](yqp_nlb_p1p_ABA.json) |
| `ABB` | 卬（膠西王） | [《史記・吳王濞列傳》][1641] | [JSON](yqp_nlb_p1p_ABB.json) |
| `ABBA` | 膠西王太子德 | [《史記・吳王濞列傳》][1641] | [JSON](yqp_nlb_p1p_ABBA.json) |
| `ABC` | 興居（齊悼惠王子） | [《史記・齊悼惠王世家》][1587] | [JSON](yqp_nlb_p1p_ABC.json) |
| `ABD` | 辟光（濟南王） | [《史記・齊悼惠王世家》][1587] | [JSON](yqp_nlb_p1p_ABD.json) |
| `ABE` | 雄渠（膠東王） | [《史記・齊悼惠王世家》][1587]、[《史記・吳王濞列傳》][1641] | [JSON](yqp_nlb_p1p_ABE.json) |
| `ABF` | 章（城陽景王） | [《史記・齊悼惠王世家》][1587] | [JSON](yqp_nlb_p1p_ABF.json) |
| `ABFA` | 喜（城陽共王） | [《史記・齊悼惠王世家》][1587]、[《史記・漢興以來諸侯王年表》][2175] | [JSON](yqp_nlb_p1p_ABFA.json) |
| `ABFAA` | 延校勘建未定 | [《史記・齊悼惠王世家》][1587] | [JSON](yqp_nlb_p1p_ABFAA.json) |
| `ABFAAA` | 義 | [《史記・齊悼惠王世家》][1587] | [JSON](yqp_nlb_p1p_ABFAAA.json) |
| `ABFAAAA` | 武城陽惠王 | [《史記・齊悼惠王世家》][1587] | [JSON](yqp_nlb_p1p_ABFAAAA.json) |
| `ABFAAAAA` | 順 | [《史記・齊悼惠王世家》][1587] | [JSON](yqp_nlb_p1p_ABFAAAAA.json) |
| `ABFAAAAAA` | 恢城陽戴王 | [《史記・齊悼惠王世家》][1587] | [JSON](yqp_nlb_p1p_ABFAAAAAA.json) |
| `ABFAAAAAAA` | 景城陽末王 | [《史記・齊悼惠王世家》][1587] | [JSON](yqp_nlb_p1p_ABFAAAAAAA.json) |
| `ABFAAAAAB` | 劉憲（式節侯） | [《後漢書・劉玄劉盆子列傳》][175]、[《漢書》王子侯表式侯列][2182] | [JSON](yqp_nlb_p1p_ABFAAAAAB.json) |
| `ABFAAAAABA` | 劉萌（式侯、劉盆子父） | [《後漢書・劉玄劉盆子列傳》][175]、[《漢書》王子侯表式侯列][2182] | [JSON](yqp_nlb_p1p_ABFAAAAABA.json) |
| `ABFAAAAABAA` | 劉盆子（建世帝） | [《後漢書・劉玄劉盆子列傳》][175] | [JSON](yqp_nlb_p1p_ABFAAAAABAA.json) |
| `ABFAB` | 劉福 | [《史記・東越列傳》][1649]、[《史記・建元以來侯者年表》][2178]、[《史記・建元已來王子侯者年表》][2179] | [JSON](yqp_nlb_p1p_ABFAB.json) |
| `ABFAC` | 劉齒 | [《史記・建元已來王子侯者年表》][2179] | [JSON](yqp_nlb_p1p_ABFAC.json) |
| `ABG` | 賢（菑川王） | [《史記・齊悼惠王世家》][1587]、[《史記・吳王濞列傳》][1641] | [JSON](yqp_nlb_p1p_ABG.json) |
| `ABH` | 志（濟北王，後王菑川） | [《史記・齊悼惠王世家》][1587] | [JSON](yqp_nlb_p1p_ABH.json) |
| `ABHA` | 建菑川靖王 | [《史記・齊悼惠王世家》][1587] | [JSON](yqp_nlb_p1p_ABHA.json) |
| `ABHAA` | 遺 | [《史記・齊悼惠王世家》][1587] | [JSON](yqp_nlb_p1p_ABHAA.json) |
| `ABHAAA` | 終古 | [《史記・齊悼惠王世家》][1587] | [JSON](yqp_nlb_p1p_ABHAAA.json) |
| `ABHAAAA` | 尚菑川孝王 | [《史記・齊悼惠王世家》][1587] | [JSON](yqp_nlb_p1p_ABHAAAA.json) |
| `ABHAAAAA` | 橫 | [《史記・齊悼惠王世家》][1587] | [JSON](yqp_nlb_p1p_ABHAAAAA.json) |
| `ABI` | 齊孝王將閭 | [《史記・齊悼惠王世家》][1587] | [JSON](yqp_nlb_p1p_ABI.json) |
| `AC` | 劉恒 | [《史記・孝文本紀》][1562] | [JSON](yqp_nlb_p1p_AC.json) |
| `ACA` | 劉啟 | [《史記・梁孝王世家》][1593] | [JSON](yqp_nlb_p1p_ACA.json) |
| `ACAA` | 劉徹 | [《史記・孝武本紀》][1564] | [JSON](yqp_nlb_p1p_ACAA.json) |
| `ACAAA` | 閎（齊王） | [《史記・三王世家》][1595] | [JSON](yqp_nlb_p1p_ACAAA.json) |
| `ACAAB` | 旦 | [《史記・三王世家》][1595] | [JSON](yqp_nlb_p1p_ACAAB.json) |
| `ACAABA` | 安定侯子 | [《史記・三王世家》][1595] | [JSON](yqp_nlb_p1p_ACAABA.json) |
| `ACAABB` | 建 | [《史記・三王世家》][1595] | [JSON](yqp_nlb_p1p_ACAABB.json) |
| `ACAAC` | 胥 | [《史記・三王世家》][1595] | [JSON](yqp_nlb_p1p_ACAAC.json) |
| `ACAACA` | 朝陽侯子 | [《史記・三王世家》][1595] | [JSON](yqp_nlb_p1p_ACAACA.json) |
| `ACAACB` | 平曲侯子 | [《史記・三王世家》][1595] | [JSON](yqp_nlb_p1p_ACAACB.json) |
| `ACAACC` | 南利侯子 | [《史記・三王世家》][1595] | [JSON](yqp_nlb_p1p_ACAACC.json) |
| `ACAACD` | 弘 | [《史記・三王世家》][1595] | [JSON](yqp_nlb_p1p_ACAACD.json) |
| `ACAAD` | 據 | [《史記・田叔列傳》][1639] | [JSON](yqp_nlb_p1p_ACAAD.json) |
| `ACAADA` | 劉進（史皇孫） | [《漢書・宣帝紀》][130] | [JSON](yqp_nlb_p1p_ACAADA.json) |
| `ACAADAA` | 劉詢 | [《漢書・元帝紀》][131]、[《史記・張丞相列傳》][1631] | [JSON](yqp_nlb_p1p_ACAADAA.json) |
| `ACAADAAA` | 劉奭 | [《史記・張丞相列傳》][1631] | [JSON](yqp_nlb_p1p_ACAADAAA.json) |
| `ACAADAAAA` | 劉驁 | [《漢書・成帝紀》][132]、[《漢書・外戚傳》][150]、[《漢書・外戚傳》][151] | [JSON](yqp_nlb_p1p_ACAADAAAA.json) |
| `ACAADAAAB` | 劉康（定陶恭王） | [《漢書・哀帝紀》][133]、[《漢書・外戚傳》][150] | [JSON](yqp_nlb_p1p_ACAADAAAB.json) |
| `ACAADAAABA` | 劉欣 | [《漢書・哀帝紀》][133]、[《漢書・平帝紀》][134] | [JSON](yqp_nlb_p1p_ACAADAAABA.json) |
| `ACAADAAAC` | 劉興（中山孝王） | [《漢書・外戚傳》][150] | [JSON](yqp_nlb_p1p_ACAADAAAC.json) |
| `ACAADAAACA` | 劉衎 | [《漢書・平帝紀》][134]、[《漢書・外戚傳》][150] | [JSON](yqp_nlb_p1p_ACAADAAACA.json) |
| `ACAADAAB` | 劉囂（楚孝王） | [《漢書・宣元六王傳》][147] | [JSON](yqp_nlb_p1p_ACAADAAB.json) |
| `ACAADAABA` | 劉勳（廣戚煬侯） | [《漢書・宣元六王傳》][147] | [JSON](yqp_nlb_p1p_ACAADAABA.json) |
| `ACAADAABAA` | 劉顯（廣戚侯） | [《漢書・宣元六王傳》][147] | [JSON](yqp_nlb_p1p_ACAADAABAA.json) |
| `ACAADAABAAA` | 劉嬰（孺子嬰） | [《漢書・宣元六王傳》][147]、[《後漢書・光武帝紀》][156] | [JSON](yqp_nlb_p1p_ACAADAABAAA.json) |
| `ACAAE` | 昭帝 | [《史記・三王世家》][1595] | [JSON](yqp_nlb_p1p_ACAAE.json) |
| `ACAAFA` | 賀（海昬侯） | [《漢書・武五子傳》][143] | [JSON](yqp_nlb_p1p_ACAAFA.json) |
| `ACAAG` | 昌邑哀王髆 | [《漢書・武五子傳》][143] | [JSON](yqp_nlb_p1p_ACAAG.json) |
| `ACAB` | 德 | [《史記・五宗世家》][1594] | [JSON](yqp_nlb_p1p_ACAB.json) |
| `ACABA` | 不害 | [《史記・五宗世家》][1594] | [JSON](yqp_nlb_p1p_ACABA.json) |
| `ACABAA` | 基 | [《史記・五宗世家》][1594] | [JSON](yqp_nlb_p1p_ACABAA.json) |
| `ACABAAA` | 授 | [《史記・五宗世家》][1594]、[《史記・漢興以來諸侯王年表》][2175] | [JSON](yqp_nlb_p1p_ACABAAA.json) |
| `ACAC` | 閼于 | [《史記・五宗世家》][1594] | [JSON](yqp_nlb_p1p_ACAC.json) |
| `ACAD` | 發 | [《史記・五宗世家》][1594] | [JSON](yqp_nlb_p1p_ACAD.json) |
| `ACADA` | 庸 | [《史記・五宗世家》][1594]、[《史記・漢興以來諸侯王年表》][2175] | [JSON](yqp_nlb_p1p_ACADA.json) |
| `ACADAA` | 鮒鮈 | [《史記・五宗世家》][1594] | [JSON](yqp_nlb_p1p_ACADAA.json) |
| `ACAE` | 乘 | [《史記・五宗世家》][1594] | [JSON](yqp_nlb_p1p_ACAE.json) |
| `ACAF` | 趙王彭祖 | [《史記・五宗世家》][1594] | [JSON](yqp_nlb_p1p_ACAF.json) |
| `ACAG` | 舜（景帝子） | [《史記・五宗世家》][1594] | [JSON](yqp_nlb_p1p_ACAG.json) |
| `ACAGA` | 棁 | [《史記・五宗世家》][1594] | [JSON](yqp_nlb_p1p_ACAGA.json) |
| `ACAGB` | 平 | [《史記・五宗世家》][1594] | [JSON](yqp_nlb_p1p_ACAGB.json) |
| `ACAGC` | 商 | [《史記・五宗世家》][1594] | [JSON](yqp_nlb_p1p_ACAGC.json) |
| `ACAGCA` | 安世 | [《史記・五宗世家》][1594] | [JSON](yqp_nlb_p1p_ACAGCA.json) |
| `ACAH` | 栗太子（本卷未名） | [《史記・五宗世家》][1594] | [JSON](yqp_nlb_p1p_ACAH.json) |
| `ACAI` | 勝（景帝子） | [《史記・五宗世家》][1594] | [JSON](yqp_nlb_p1p_ACAI.json) |
| `ACAIA` | 昌 | [《史記・五宗世家》][1594]、[《史記・漢興以來諸侯王年表》][2175] | [JSON](yqp_nlb_p1p_ACAIA.json) |
| `ACAIAA` | 昆侈 | [《史記・五宗世家》][1594] | [JSON](yqp_nlb_p1p_ACAIAA.json) |
| `ACAJ` | 越（景帝子） | [《史記・五宗世家》][1594] | [JSON](yqp_nlb_p1p_ACAJ.json) |
| `ACAJA` | 齊 | [《史記・五宗世家》][1594] | [JSON](yqp_nlb_p1p_ACAJA.json) |
| `ACAK` | 非（汝南王） | [《史記・五宗世家》][1594] | [JSON](yqp_nlb_p1p_ACAK.json) |
| `ACAKA` | 建 | [《史記・五宗世家》][1594] | [JSON](yqp_nlb_p1p_ACAKA.json) |
| `ACAL` | 餘（淮陽王） | [《史記・田叔列傳》][1639] | [JSON](yqp_nlb_p1p_ACAL.json) |
| `ACALA` | 光 | [《史記・五宗世家》][1594] | [JSON](yqp_nlb_p1p_ACALA.json) |
| `ACAM` | 寄（景帝子） | [《史記・五宗世家》][1594] | [JSON](yqp_nlb_p1p_ACAM.json) |
| `ACAMA` | 賢 | [《史記・五宗世家》][1594] | [JSON](yqp_nlb_p1p_ACAMA.json) |
| `ACAMAA` | 膠東慶 | [《史記・五宗世家》][1594] | [JSON](yqp_nlb_p1p_ACAMAA.json) |
| `ACAMB` | 六安慶 | [《史記・五宗世家》][1594] | [JSON](yqp_nlb_p1p_ACAMB.json) |
| `ACAN` | 端 | [《史記・五宗世家》][1594] | [JSON](yqp_nlb_p1p_ACAN.json) |
| `ACAO` | 劉發（長沙定王） | [《後漢書・光武帝紀》][155] | [JSON](yqp_nlb_p1p_ACAO.json) |
| `ACAOA` | 劉買（舂陵節侯） | [《後漢書・光武帝紀》][155]、[《後漢書・宗室四王三侯列傳》][176] | [JSON](yqp_nlb_p1p_ACAOA.json) |
| `ACAOAA` | 劉外（鬱林太守） | [《後漢書・光武帝紀》][155] | [JSON](yqp_nlb_p1p_ACAOAA.json) |
| `ACAOAAA` | 劉回（鉅鹿都尉） | [《後漢書・光武帝紀》][155] | [JSON](yqp_nlb_p1p_ACAOAAA.json) |
| `ACAOAAAA` | 劉欽（南頓令） | [《後漢書・光武帝紀》][155]、[《後漢書・光武帝紀》][157] | [JSON](yqp_nlb_p1p_ACAOAAAA.json) |
| `ACAOAAAAA` | 劉秀 | [《後漢書・劉玄劉盆子列傳》][175]、[《晉書・溫嶠 郗鑒》][509]、[《三國志・二荀賈傳》][1376]、[《三國志・朱治朱然呂範朱桓傳》][1491] | [JSON](yqp_nlb_p1p_ACAOAAAAA.json) |
| `ACAOAAAAAA` | 劉莊 | [《後漢書・顯宗孝明帝紀》][159]、[《後漢書・光武十王列傳》][177] | [JSON](yqp_nlb_p1p_ACAOAAAAAA.json) |
| `ACAOAAAAAAA` | 劉炟 | [《後漢書・肅宗孝章帝紀》][160] | [JSON](yqp_nlb_p1p_ACAOAAAAAAA.json) |
| `ACAOAAAAAAAA` | 劉肇 | [《後漢書・孝獻帝紀》][167] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAA.json) |
| `ACAOAAAAAAAAA` | 劉隆 | [《後漢書・孝和孝殤帝紀》][161] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAAA.json) |
| `ACAOAAAAAAAB` | 劉慶〔清河孝王、漢安帝父〕 | [《後漢書・章帝八王列傳》][182] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAB.json) |
| `ACAOAAAAAAABA` | 劉祜 | [《後漢書・孝獻帝紀》][167] | [JSON](yqp_nlb_p1p_ACAOAAAAAAABA.json) |
| `ACAOAAAAAAABAA` | 劉保 | [《後漢書・孝獻帝紀》][167] | [JSON](yqp_nlb_p1p_ACAOAAAAAAABAA.json) |
| `ACAOAAAAAAABAAA` | 劉炳 | [《後漢書・孝順孝沖孝質帝紀》][163] | [JSON](yqp_nlb_p1p_ACAOAAAAAAABAAA.json) |
| `ACAOAAAAAAAC` | 劉壽（濟北惠王） | [《後漢書・章帝八王列傳》][182] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAC.json) |
| `ACAOAAAAAAACA` | 劉懿（北鄉侯） | [《後漢書・孝安帝紀》][162] | [JSON](yqp_nlb_p1p_ACAOAAAAAAACA.json) |
| `ACAOAAAAAAAD` | 劉開（河閒孝王） | [《後漢書・章帝八王列傳》][182] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAD.json) |
| `ACAOAAAAAAADA` | 劉翼（蠡吾侯） | [《後漢書・孝桓帝紀》][164]、[《後漢書・皇后紀》][173]、[《後漢書・章帝八王列傳》][182] | [JSON](yqp_nlb_p1p_ACAOAAAAAAADA.json) |
| `ACAOAAAAAAADAA` | 劉志 | [《後漢書・孝獻帝紀》][167] | [JSON](yqp_nlb_p1p_ACAOAAAAAAADAA.json) |
| `ACAOAAAAAAADAAA` | 陽安公主（漢桓帝女） | [《後漢書・皇后紀》][173] | [JSON](yqp_nlb_p1p_ACAOAAAAAAADAAA.json) |
| `ACAOAAAAAAADB` | 劉淑（解瀆亭侯） | [《後漢書・孝靈帝紀》][165]、[《後漢書・章帝八王列傳》][182] | [JSON](yqp_nlb_p1p_ACAOAAAAAAADB.json) |
| `ACAOAAAAAAADBA` | 劉萇（解瀆亭侯） | [《後漢書・孝靈帝紀》][165]、[《後漢書・皇后紀》][173]、[《後漢書・章帝八王列傳》][182] | [JSON](yqp_nlb_p1p_ACAOAAAAAAADBA.json) |
| `ACAOAAAAAAADBAA` | 劉宏 | [《後漢書・吳延史盧趙列傳》][185] | [JSON](yqp_nlb_p1p_ACAOAAAAAAADBAA.json) |
| `ACAOAAAAAAADBAAA` | 劉協 | [《三國志・二荀賈傳》][1376] | [JSON](yqp_nlb_p1p_ACAOAAAAAAADBAAA.json) |
| `ACAOAAAAAAAE` | 劉伉（千乘貞王） | [《後漢書・孝順孝沖孝質帝紀》][163]、[《後漢書・章帝八王列傳》][182] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAE.json) |
| `ACAOAAAAAAAEA` | 劉寵（樂安夷王） | [《後漢書・孝順孝沖孝質帝紀》][163]、[《後漢書・章帝八王列傳》][182] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAEA.json) |
| `ACAOAAAAAAAEAA` | 劉鴻（勃海孝王） | [《後漢書・孝順孝沖孝質帝紀》][163]、[《後漢書・章帝八王列傳》][182] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAEAA.json) |
| `ACAOAAAAAAAEAAA` | 劉纘 | [《後漢書・孝順孝沖孝質帝紀》][163]、[《後漢書・章帝八王列傳》][182] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAEAAA.json) |
| `ACAOAB` | 劉熊渠（舂陵戴侯） | [《後漢書・劉玄劉盆子列傳》][175]、[《後漢書・宗室四王三侯列傳》][176] | [JSON](yqp_nlb_p1p_ACAOAB.json) |
| `ACAOABA` | 劉利（蒼梧太守） | [《後漢書・劉玄劉盆子列傳》][175] | [JSON](yqp_nlb_p1p_ACAOABA.json) |
| `ACAOABAA` | 劉子張（劉玄父） | [《後漢書・劉玄劉盆子列傳》][175] | [JSON](yqp_nlb_p1p_ACAOABAA.json) |
| `ACAOABAAA` | 劉玄〔更始帝〕 | [《後漢書・劉玄劉盆子列傳》][175] | [JSON](yqp_nlb_p1p_ACAOABAAA.json) |
| `ACAOABAAAA` | 劉求（襄邑侯） | [《後漢書・劉玄劉盆子列傳》][175] | [JSON](yqp_nlb_p1p_ACAOABAAAA.json) |
| `ACAOABAAAB` | 劉歆（穀孰侯） | [《後漢書・劉玄劉盆子列傳》][175] | [JSON](yqp_nlb_p1p_ACAOABAAAB.json) |
| `ACAOABAAAC` | 劉鯉（壽光侯） | [《後漢書・劉玄劉盆子列傳》][175] | [JSON](yqp_nlb_p1p_ACAOABAAAC.json) |
| `ACB` | 梁懷王 | [《史記・屈原賈生列傳》][1619] | [JSON](yqp_nlb_p1p_ACB.json) |
| `ACC` | 參 | [《史記・梁孝王世家》][1593] | [JSON](yqp_nlb_p1p_ACC.json) |
| `ACCA` | 登 | [《史記・梁孝王世家》][1593] | [JSON](yqp_nlb_p1p_ACCA.json) |
| `ACCAA` | 義 | [《史記・梁孝王世家》][1593] | [JSON](yqp_nlb_p1p_ACCAA.json) |
| `ACD` | 勝 | [《史記・梁孝王世家》][1593] | [JSON](yqp_nlb_p1p_ACD.json) |
| `ACE` | 孝文帝女公主 | [《史記・絳侯周勃世家》][1592] | [JSON](yqp_nlb_p1p_ACE.json) |
| `ACF` | 嫖（長公主） | [《史記・外戚世家》][1584] | [JSON](yqp_nlb_p1p_ACF.json) |
| `ACG` | 梁孝王武 | [《史記・梁孝王世家》][1593] | [JSON](yqp_nlb_p1p_ACG.json) |
| `ACGA` | 買 | [《史記・梁孝王世家》][1593] | [JSON](yqp_nlb_p1p_ACGA.json) |
| `ACGAA` | 襄 | [《史記・梁孝王世家》][1593] | [JSON](yqp_nlb_p1p_ACGAA.json) |
| `ACGAAA` | 無傷 | [《史記・梁孝王世家》][1593] | [JSON](yqp_nlb_p1p_ACGAAA.json) |
| `ACGB` | 明 | [《史記・梁孝王世家》][1593] | [JSON](yqp_nlb_p1p_ACGB.json) |
| `ACGC` | 彭離 | [《史記・梁孝王世家》][1593] | [JSON](yqp_nlb_p1p_ACGC.json) |
| `ACGD` | 定 | [《史記・梁孝王世家》][1593] | [JSON](yqp_nlb_p1p_ACGD.json) |
| `ACGE` | 不識 | [《史記・梁孝王世家》][1593] | [JSON](yqp_nlb_p1p_ACGE.json) |
| `AD` | 恢（高祖子） | [《史記・呂后本紀》][1561] | [JSON](yqp_nlb_p1p_AD.json) |
| `AE` | 友（高祖子） | [《史記・呂后本紀》][1561] | [JSON](yqp_nlb_p1p_AE.json) |
| `AEA` | 遂（趙幽王子） | [《史記・楚元王世家》][1585] | [JSON](yqp_nlb_p1p_AEA.json) |
| `AEB` | 辟彊（趙幽王子） | [《史記・孝文本紀》][1562]、[《史記・楚元王世家》][1585]、[《史記・漢興以來諸侯王年表》][2175] | [JSON](yqp_nlb_p1p_AEB.json) |
| `AEBA` | 福 | [《史記・楚元王世家》][1585]、[《史記・漢興以來諸侯王年表》][2175] | [JSON](yqp_nlb_p1p_AEBA.json) |
| `AF` | 長（高祖子） | [《史記・淮南衡山列傳》][1653] | [JSON](yqp_nlb_p1p_AF.json) |
| `AFA` | 淮南王安 | [《史記・淮南衡山列傳》][1653] | [JSON](yqp_nlb_p1p_AFA.json) |
| `AFAA` | 陵（淮南王女） | [《史記・淮南衡山列傳》][1653] | [JSON](yqp_nlb_p1p_AFAA.json) |
| `AFAB` | 不害 | [《史記・淮南衡山列傳》][1653] | [JSON](yqp_nlb_p1p_AFAB.json) |
| `AFABA` | 建（不害子） | [《史記・淮南衡山列傳》][1653] | [JSON](yqp_nlb_p1p_AFABA.json) |
| `AFAC` | 淮南太子遷 | [《史記・淮南衡山列傳》][1653] | [JSON](yqp_nlb_p1p_AFAC.json) |
| `AFB` | 濟北王勃 | [《史記・淮南衡山列傳》][1653] | [JSON](yqp_nlb_p1p_AFB.json) |
| `AFC` | 衡山王賜 | [《史記・淮南衡山列傳》][1653] | [JSON](yqp_nlb_p1p_AFC.json) |
| `AFCA` | 爽（衡山太子） | [《史記・淮南衡山列傳》][1653] | [JSON](yqp_nlb_p1p_AFCA.json) |
| `AFCB` | 孝（衡山王子） | [《史記・淮南衡山列傳》][1653] | [JSON](yqp_nlb_p1p_AFCB.json) |
| `AFCC` | 無采 | [《史記・淮南衡山列傳》][1653] | [JSON](yqp_nlb_p1p_AFCC.json) |
| `AFD` | 東城侯良 | [《史記・淮南衡山列傳》][1653]、[《史記・惠景間侯者年表》][2177] | [JSON](yqp_nlb_p1p_AFD.json) |
| `AG` | 建（高祖子） | [《史記・高祖本紀》][1560]、[《史記・呂后本紀》][1561]、[《史記・漢興以來諸侯王年表》][2175] | [JSON](yqp_nlb_p1p_AG.json) |
| `AH` | 如意（高祖子） | [《史記・呂后本紀》][1561] | [JSON](yqp_nlb_p1p_AH.json) |
| `AI` | 魯元（本卷稱呼） | [《史記・呂后本紀》][1561] | [JSON](yqp_nlb_p1p_AI.json) |
| `B` | 伯 | [《史記・楚元王世家》][1585] | [JSON](yqp_nlb_p1p_B.json) |
| `BA` | 信羹頡侯 | [《史記・楚元王世家》][1585] | [JSON](yqp_nlb_p1p_BA.json) |
| `C` | 仲 | [《史記・高祖本紀》][1560]、[《史記・吳王濞列傳》][1641] | [JSON](yqp_nlb_p1p_C.json) |
| `CA` | 劉濞 | [《史記・吳王濞列傳》][1641] | [JSON](yqp_nlb_p1p_CA.json) |
| `CAA` | 吳太子被殺未名 | [《漢書・荊燕吳傳》][135]、[《史記・吳王濞列傳》][1641] | [JSON](yqp_nlb_p1p_CAA.json) |
| `CAB` | 吳王少子未名 | [《漢書・荊燕吳傳》][135]、[《史記・吳王濞列傳》][1641] | [JSON](yqp_nlb_p1p_CAB.json) |
| `CAD` | 子華 | [《史記・吳王濞列傳》][1641] | [JSON](yqp_nlb_p1p_CAD.json) |
| `CAE` | 駒（吳王太子；《史記》作子駒） | [《漢書・荊燕吳傳》][135]、[《史記・吳王濞列傳》][1641] | [JSON](yqp_nlb_p1p_CAE.json) |
| `D` | 劉交 | [《史記・楚元王世家》][1585] | [JSON](yqp_nlb_p1p_D.json) |
| `DA` | 藝（楚元王子） | [《史記・孝景本紀》][1563] | [JSON](yqp_nlb_p1p_DA.json) |
| `DB` | 禮（楚元王子） | [《史記・楚元王世家》][1585] | [JSON](yqp_nlb_p1p_DB.json) |
| `DBA` | 道 | [《史記・楚元王世家》][1585] | [JSON](yqp_nlb_p1p_DBA.json) |
| `DBAA` | 注 | [《史記・楚元王世家》][1585] | [JSON](yqp_nlb_p1p_DBAA.json) |
| `DBAAA` | 純 | [《史記・楚元王世家》][1585] | [JSON](yqp_nlb_p1p_DBAAA.json) |
| `DC` | 郢 | [《史記・儒林列傳》][1656] | [JSON](yqp_nlb_p1p_DC.json) |
| `DCA` | 戊（楚王） | [《史記・吳王濞列傳》][1641] | [JSON](yqp_nlb_p1p_DCA.json) |

</details>

<details><summary><code>yt0_0mx_ah5</code> 石碏（衛諫臣）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 石碏（衛諫臣） | [《史記・衛康叔世家》][1572] | [JSON](yt0_0mx_ah5.json) |
| `A` | 石厚 | [《春秋左傳注疏・卷2》][2167] | [JSON](yt0_0mx_ah5_A.json) |

</details>

<details><summary><code>z0l_1wp_de1</code> 趙破奴（匈奴列傳第44段）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 趙破奴（匈奴列傳第44段） | [《史記・匈奴列傳》][1645] | [JSON](z0l_1wp_de1.json) |
| `A` | 安國（趙破奴子） | [《史記・衛將軍驃騎列傳》][1646] | [JSON](z0l_1wp_de1_A.json) |

</details>

<details><summary><code>z0n_1jd_fda</code> 胡奮（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 胡奮 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][365] | [JSON](z0n_1jd_fda.json) |
| `A` | 胡芳〔武帝貴嬪〕 | [《晉書・后妃上》][275] | [JSON](z0n_1jd_fda_A.json) |

</details>

<details><summary><code>z5z_p09_02j</code> 孫孺（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫孺 | [《三國志・宗室傳》][1437] | [JSON](z5z_p09_02j.json) |
| `A` | 孫香〔字文陽〕 | [《三國志・宗室傳》][1437] | [JSON](z5z_p09_02j_A.json) |

</details>

<details><summary><code>z8c_kq5_fri</code> 安成康王秀〔梁〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 安成康王秀〔梁〕 | [《梁書・裴子野 顧協 徐摛 鮑泉》][785]、[《梁書・太祖五王》][746]、[《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][753] | [JSON](z8c_kq5_fri.json) |
| `A` | 蕭機（安成煬王，字智通） | [《陳書・列傳第十一: 王沖 王通 袁敬》][68] | [JSON](z8c_kq5_fri_A.json) |

</details>

<details><summary><code>z8l_wje_08d</code> 卜商（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 卜商 | [《史記・仲尼弟子列傳》][1602] | [JSON](z8l_wje_08d.json) |
| `A` | 卜商之子 | [《史記・仲尼弟子列傳》][1602] | [JSON](z8l_wje_08d_A.json) |

</details>

<details><summary><code>z8m_9y0_s2w</code> 江統〔字應元〕（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 江統〔字應元〕 | [《晉書・江統 孫楚》][358] | [JSON](z8m_9y0_s2w.json) |
| `*****A` | 江法成（奉朝請） | [《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][800]、[《南史・江子一　胡僧祐　徐文盛　陰子春　杜崱　王琳　張彪》][1326] | [JSON](z8m_9y0_s2w_%2A%2A%2A%2A%2AA.json) |
| `*****AA` | 江子一（《梁書》字元貞） | [《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][800] | [JSON](z8m_9y0_s2w_%2A%2A%2A%2A%2AAA.json) |
| `*****AB` | 江子四（江子一弟） | [《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][798]、[《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][800] | [JSON](z8m_9y0_s2w_%2A%2A%2A%2A%2AAB.json) |
| `*****AC` | 江子五（江子一弟） | [《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][800] | [JSON](z8m_9y0_s2w_%2A%2A%2A%2A%2AAC.json) |

</details>

<details><summary><code>z9d_qn5_wg8</code> 路人（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 路人 | [《史記・朝鮮列傳》][1650] | [JSON](z9d_qn5_wg8.json) |
| `A` | 最 | [《史記・建元以來侯者年表》][2178] | [JSON](z9d_qn5_wg8_A.json) |

</details>

<details><summary><code>z9e_8iy_7ah</code> 崔輯（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 崔輯 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2070] | [JSON](z9e_8iy_7ah.json) |
| `A` | 崔攸之 | [《北史・崔光 崔亮》][23]、[《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2070] | [JSON](z9e_8iy_7ah_A.json) |
| `B` | 崔目連 | [《北史・崔光 崔亮》][23]、[《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2070] | [JSON](z9e_8iy_7ah_B.json) |
| `C` | 崔修之 | [《北史・崔光 崔亮》][23] | [JSON](z9e_8iy_7ah_C.json) |

</details>

<details><summary><code>zan_qcc_jy5</code> 陳文公（田世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陳文公 | [《史記・田敬仲完世家》][1581] | [JSON](zan_qcc_jy5.json) |
| `A` | 陳厲公他 | [《史記・田敬仲完世家》][1581] | [JSON](zan_qcc_jy5_A.json) |

</details>

<details><summary><code>zba_hzr_ebw</code> 馬援（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 馬援 | [《三國志・徐胡二王傳》][1396] | [JSON](zba_hzr_ebw.json) |
| `A` | 漢明德馬皇后（伏波將軍馬援小女） | [《後漢書・皇后紀》][170]、[《後漢書・皇后紀》][171] | [JSON](zba_hzr_ebw_A.json) |

</details>

<details><summary><code>zf4_z2k_9s8</code> 章道蓋（齊廣平太守）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 章道蓋（齊廣平太守） | [《陳書・列傳第五: 黃法抃 淳于量 章昭達》][60] | [JSON](zf4_z2k_9s8.json) |
| `A` | 章法尚（梁揚州議曹從事） | [《陳書・列傳第五: 黃法抃 淳于量 章昭達》][60] | [JSON](zf4_z2k_9s8_A.json) |
| `AA` | 章昭達（字伯通） | [《陳書・列傳第五: 黃法抃 淳于量 章昭達》][60] | [JSON](zf4_z2k_9s8_AA.json) |

</details>

<details><summary><code>zk0_g6b_nbq</code> 伍奢（楚篇候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 伍奢 | [《史記・楚世家》][1575] | [JSON](zk0_g6b_nbq.json) |
| `A` | 伍尚 | [《史記・楚世家》][1575] | [JSON](zk0_g6b_nbq_A.json) |
| `B` | 伍胥 | [《史記・楚世家》][1575] | [JSON](zk0_g6b_nbq_B.json) |

</details>

<details><summary><code>zql_k3t_8ro</code> 先軫（重耳五士）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 先軫（重耳五士） | [《史記・晉世家》][1574] | [JSON](zql_k3t_8ro.json) |
| `A` | 先縠（右行將） | [《史記・晉世家》][1574] | [JSON](zql_k3t_8ro_A.json) |

</details>

<details><summary><code>zqu_pqr_kgp</code> 愛新覺羅端恩（睿親王）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 愛新覺羅端恩（睿親王） | [《清史稿・卷218》][1360]、[《清史稿》卷162（宗支表格選錄）][2186] | [JSON](zqu_pqr_kgp.json) |
| `A` | 愛新覺羅仁壽（睿親王） | [《清史稿・卷19》][1345]、[《清史稿・卷218》][1360] | [JSON](zqu_pqr_kgp_A.json) |
| `AA` | 愛新覺羅德長（睿親王） | [《清史稿・卷218》][1360] | [JSON](zqu_pqr_kgp_AA.json) |
| `AAA` | 愛新覺羅魁斌（睿親王） | [《清史稿・卷24》][1352]、[《清史稿・卷218》][1360] | [JSON](zqu_pqr_kgp_AAA.json) |

</details>

<details><summary><code>zrx_2ip_d1p</code> 張負（陳丞相世家候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張負 | [《史記・陳丞相世家》][1591] | [JSON](zrx_2ip_d1p.json) |
| `*A` | 張氏女 | [《史記・陳丞相世家》][1591] | [JSON](zrx_2ip_d1p_%2AA.json) |
| `A` | 張仲 | [《史記・陳丞相世家》][1591] | [JSON](zrx_2ip_d1p_A.json) |

</details>

<details><summary><code>zuf_v5v_18s</code> 孟懷玉（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孟懷玉 | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1831] | [JSON](zuf_v5v_18s.json) |
| `A` | 孟元（孟懷玉子） | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1829]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1836] | [JSON](zuf_v5v_18s_A.json) |
| `B` | 孟慧熙（孟懷玉子） | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1829] | [JSON](zuf_v5v_18s_B.json) |

</details>

<details><summary><code>zut_or9_3j4</code> 朱瓊炟（唐憲王）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 朱瓊炟（唐憲王） | [《明史・諸王三》][844]、[《明史》卷102（宗支表格選錄）][2184] | [JSON](zut_or9_3j4.json) |
| `A` | 朱芝址（唐莊王） | [《明史・諸王三》][844] | [JSON](zut_or9_3j4_A.json) |
| `AA` | 朱彌鍗（唐成王） | [《明史・諸王三》][844] | [JSON](zut_or9_3j4_AA.json) |

</details>

<details><summary><code>zwr_jel_e3l</code> 齊宣公（田世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 齊宣公 | [《史記・田敬仲完世家》][1581] | [JSON](zwr_jel_e3l.json) |
| `A` | 康公貸 | [《史記・田敬仲完世家》][1581] | [JSON](zwr_jel_e3l_A.json) |

</details>

<details><summary><code>zyu_yrx_2pz</code> 宇文述（宇文化及父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 宇文述（宇文化及父） | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][669]、[《隋書・列傳第50 序言 宇文化及 王充》][2049]、[《新唐書・高祖諸子》][2100] | [JSON](zyu_yrx_2pz.json) |
| `A` | 宇文化及（宇文述子） | [《陳書・皇后》][49]、[《隋書・列傳第50 序言 宇文化及 王充》][2049] | [JSON](zyu_yrx_2pz_A.json) |

</details>

<details><summary><code>zz1_0tr_xni</code> 夏侯詳（字叔業，夏侯亶父）（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 夏侯詳（字叔業，夏侯亶父） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][769] | [JSON](zz1_0tr_xni.json) |
| `A` | 夏侯亶（字世龍，夏侯詳長子） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][769] | [JSON](zz1_0tr_xni_A.json) |
| `AA` | 夏侯誼（夏侯亶子，襲豐城公） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][769] | [JSON](zz1_0tr_xni_AA.json) |
| `AB` | 夏侯損（夏侯誼弟） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][769] | [JSON](zz1_0tr_xni_AB.json) |
| `B` | 夏侯夔（字季龍，夏侯亶弟） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][770] | [JSON](zz1_0tr_xni_B.json) |
| `BA` | 夏侯撰（夏侯夔子，太僕卿） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][770] | [JSON](zz1_0tr_xni_BA.json) |
| `BB` | 夏侯譒（夏侯撰弟） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][770] | [JSON](zz1_0tr_xni_BB.json) |

</details>

[23]: https://zh.wikisource.org/w/index.php?title=北史/卷044&oldid=2183262
[49]: https://zh.wikisource.org/w/index.php?oldid=2015446
[60]: https://zh.wikisource.org/w/index.php?oldid=1488472
[68]: https://zh.wikisource.org/w/index.php?oldid=1544244
[130]: https://zh.wikisource.org/w/index.php?oldid=2562101
[131]: https://zh.wikisource.org/w/index.php?oldid=2315084
[132]: https://zh.wikisource.org/w/index.php?oldid=2154540
[133]: https://zh.wikisource.org/w/index.php?oldid=2154541
[134]: https://zh.wikisource.org/w/index.php?oldid=7903647
[135]: https://zh.wikisource.org/w/index.php?title=漢書/卷035&oldid=2605377
[143]: https://github.com/kanripo/KR2a0007/blob/683113d4baf6febecaf2ccb7913df87c4d68d454/KR2a0007_063.txt
[147]: https://zh.wikisource.org/w/index.php?oldid=8739370
[150]: https://zh.wikisource.org/w/index.php?oldid=8742343
[151]: https://zh.wikisource.org/w/index.php?oldid=8742343
[155]: https://zh.wikisource.org/w/index.php?oldid=2648654
[156]: https://zh.wikisource.org/w/index.php?oldid=2648654
[157]: https://zh.wikisource.org/w/index.php?oldid=2457360
[159]: https://zh.wikisource.org/w/index.php?oldid=2565683
[160]: https://zh.wikisource.org/w/index.php?oldid=2457363
[161]: https://zh.wikisource.org/w/index.php?oldid=2457366
[162]: https://zh.wikisource.org/w/index.php?oldid=2457367
[163]: https://zh.wikisource.org/w/index.php?oldid=2572969
[164]: https://zh.wikisource.org/w/index.php?oldid=2572965
[165]: https://zh.wikisource.org/w/index.php?oldid=2457393
[167]: https://github.com/kanripo/KR2a0009/blob/6db36b6dcbe843b825354c22e9be9193d0137c04/KR2a0009_009.txt
[170]: https://zh.wikisource.org/w/index.php?oldid=8737760
[171]: https://zh.wikisource.org/w/index.php?oldid=8737760
[173]: https://zh.wikisource.org/w/index.php?oldid=2457313
[175]: https://zh.wikisource.org/w/index.php?oldid=2457461
[176]: https://zh.wikisource.org/w/index.php?oldid=2439328
[177]: https://zh.wikisource.org/w/index.php?oldid=1549947
[181]: https://zh.wikisource.org/w/index.php?title=後漢書/卷52&oldid=1956641
[182]: https://zh.wikisource.org/w/index.php?oldid=1753313
[183]: https://github.com/kanripo/KR2a0009/blob/6db36b6dcbe843b825354c22e9be9193d0137c04/KR2a0009_092.txt
[185]: https://github.com/kanripo/KR2a0009/blob/6db36b6dcbe843b825354c22e9be9193d0137c04/KR2a0009_094.txt
[275]: https://zh.wikisource.org/w/index.php?oldid=2479706
[291]: https://zh.wikisource.org/w/index.php?title=晉書/卷039&oldid=2108782
[358]: https://zh.wikisource.org/w/index.php?oldid=1557685
[365]: https://zh.wikisource.org/w/index.php?oldid=2413329
[509]: https://zh.wikisource.org/w/index.php?oldid=2592755
[577]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8+%28%E5%9B%9B%E5%BA%AB%E5%85%A8%E6%9B%B8%E6%9C%AC%29%2F%E5%8D%B7075&oldid=761900
[581]: https://zh.wikisource.org/w/index.php?title=晉書/卷075&oldid=2645530
[625]: https://commons.wikimedia.org/w/index.php?oldid=979438884
[627]: https://zh.wikisource.org/w/index.php?title=晉書/卷096&oldid=2625341
[669]: https://zh.wikisource.org/w/index.php?oldid=2573897
[746]: https://zh.wikisource.org/w/index.php?oldid=1513347
[753]: https://zh.wikisource.org/w/index.php?oldid=1511478
[769]: https://zh.wikisource.org/w/index.php?oldid=1511902
[770]: https://zh.wikisource.org/w/index.php?oldid=1511902
[785]: https://zh.wikisource.org/w/index.php?title=%E6%A2%81%E6%9B%B8%2F%E5%8D%B730&oldid=1508510
[798]: https://zh.wikisource.org/w/index.php?oldid=2087360
[800]: https://zh.wikisource.org/w/index.php?oldid=2087360
[843]: https://zh.wikisource.org/w/index.php?oldid=2594733
[844]: https://zh.wikisource.org/w/index.php?oldid=2625890
[902]: https://zh.wikisource.org/w/index.php?oldid=1508012
[1143]: https://zh.wikisource.org/w/index.php?oldid=1963381
[1147]: https://zh.wikisource.org/w/index.php?oldid=1963381
[1241]: https://commons.wikimedia.org/wiki/File:NLC892-411999017142-12361_%E4%BA%8C%E5%8D%81%E5%9B%9B%E5%8F%B2_%E7%AC%AC247%E5%86%8A.pdf
[1242]: https://zh.wikisource.org/w/index.php?oldid=1765279
[1326]: https://zh.wikisource.org/w/index.php?oldid=1748895
[1345]: https://zh.wikisource.org/w/index.php?oldid=2630077
[1352]: https://zh.wikisource.org/w/index.php?oldid=2170948
[1360]: https://zh.wikisource.org/w/index.php?oldid=2433560
[1376]: https://github.com/kanripo/KR2a0012/blob/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_010.txt
[1396]: https://github.com/kanripo/KR2a0012/blob/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_027.txt
[1437]: https://zh.wikisource.org/w/index.php?oldid=12758417
[1440]: https://zh.wikisource.org/w/index.php?oldid=12758417
[1441]: https://zh.wikisource.org/w/index.php?oldid=12758417
[1442]: https://zh.wikisource.org/w/index.php?oldid=12758417
[1446]: https://zh.wikisource.org/w/index.php?oldid=12758417
[1491]: https://zh.wikisource.org/w/index.php?oldid=12760859
[1556]: https://zh.wikisource.org/w/index.php?title=史記/卷004&oldid=7909147
[1557]: https://zh.wikisource.org/w/index.php?title=史記/卷005&oldid=8744286
[1558]: https://zh.wikisource.org/w/index.php?title=史記/卷006&oldid=7907969
[1560]: https://zh.wikisource.org/w/index.php?title=史記/卷008&oldid=2440965
[1561]: https://zh.wikisource.org/w/index.php?title=史記/卷009&oldid=2087062
[1562]: https://zh.wikisource.org/w/index.php?title=史記/卷010&oldid=2599229
[1563]: https://zh.wikisource.org/w/index.php?title=史記/卷011&oldid=2520527
[1564]: https://zh.wikisource.org/w/index.php?title=史記/卷012&oldid=8733061
[1568]: https://zh.wikisource.org/w/index.php?title=史記/魯周公世家&oldid=7909289
[1569]: https://zh.wikisource.org/w/index.php?title=史記/卷034&oldid=2559287
[1570]: https://zh.wikisource.org/w/index.php?title=史記/卷035&oldid=8737302
[1572]: https://zh.wikisource.org/w/index.php?title=史記/卷037&oldid=5977124
[1574]: https://zh.wikisource.org/w/index.php?title=史記/卷039&oldid=2588534
[1575]: https://zh.wikisource.org/w/index.php?title=史記/卷040&oldid=8736796
[1576]: https://zh.wikisource.org/w/index.php?title=史記/卷041&oldid=2018395
[1578]: https://zh.wikisource.org/w/index.php?title=史記/卷043&oldid=7903603
[1581]: https://zh.wikisource.org/w/index.php?title=史記/卷046&oldid=2560838
[1584]: https://zh.wikisource.org/w/index.php?title=史記/卷049&oldid=7903610
[1585]: https://zh.wikisource.org/w/index.php?title=史記/卷050&oldid=8737728
[1587]: https://zh.wikisource.org/w/index.php?title=史記/卷052&oldid=5977113
[1591]: https://zh.wikisource.org/w/index.php?title=史記/卷056&oldid=1961615
[1592]: https://zh.wikisource.org/w/index.php?title=史記/卷057&oldid=1569360
[1593]: https://zh.wikisource.org/w/index.php?title=史記/卷058&oldid=8735555
[1594]: https://zh.wikisource.org/w/index.php?title=史記/卷059&oldid=2621125
[1595]: https://zh.wikisource.org/w/index.php?title=史記/卷060&oldid=7909290
[1602]: https://zh.wikisource.org/w/index.php?title=史記/卷067&oldid=7869003
[1603]: https://zh.wikisource.org/w/index.php?title=史記/卷068&oldid=8764712
[1605]: https://zh.wikisource.org/w/index.php?title=史記/卷070&oldid=2621148
[1606]: https://zh.wikisource.org/w/index.php?title=史記/卷071&oldid=2621152
[1619]: https://zh.wikisource.org/w/index.php?title=史記/卷084&oldid=1568305
[1631]: https://zh.wikisource.org/w/index.php?title=史記/卷096&oldid=8770206
[1639]: https://zh.wikisource.org/w/index.php?title=史記/卷104&oldid=8739534
[1641]: https://zh.wikisource.org/w/index.php?title=史記/卷106&oldid=405869
[1645]: https://zh.wikisource.org/w/index.php?title=史記/卷110&oldid=8735645
[1646]: https://zh.wikisource.org/w/index.php?title=史記/卷111&oldid=8730225
[1649]: https://zh.wikisource.org/w/index.php?title=史記/卷114&oldid=8735633
[1650]: https://zh.wikisource.org/w/index.php?title=史記/卷115&oldid=439220
[1653]: https://zh.wikisource.org/w/index.php?title=史記/卷118&oldid=7904122
[1656]: https://zh.wikisource.org/w/index.php?title=史記/卷121&oldid=8735621
[1784]: https://zh.wikisource.org/w/index.php?oldid=2634831
[1829]: https://zh.wikisource.org/w/index.php?oldid=2190557
[1831]: https://zh.wikisource.org/w/index.php?oldid=2190557
[1836]: https://zh.wikisource.org/w/index.php?oldid=2190557
[1911]: https://zh.wikisource.org/w/index.php?oldid=2371899
[1912]: https://zh.wikisource.org/w/index.php?oldid=2371899
[1913]: https://zh.wikisource.org/w/index.php?oldid=2371899
[1934]: https://zh.wikisource.org/w/index.php?oldid=1996694
[1936]: https://zh.wikisource.org/w/index.php?title=%E5%AE%8B%E6%9B%B8/%E5%8D%B760&oldid=1996694
[1959]: https://zh.wikisource.org/w/index.php?oldid=1997726
[1960]: https://zh.wikisource.org/w/index.php?oldid=1997726
[2049]: https://zh.wikisource.org/w/index.php?oldid=2180348
[2070]: https://zh.wikisource.org/w/index.php?title=魏書/卷24&oldid=2021236
[2071]: https://raw.githubusercontent.com/kanripo/KR2a0020/17b6525eb5aaa878b9640f5a61e90da934ce5fc4/KR2a0020_024.txt
[2072]: https://zh.wikisource.org/w/index.php?oldid=2021236
[2073]: https://raw.githubusercontent.com/kanripo/KR2a0020/17b6525eb5aaa878b9640f5a61e90da934ce5fc4/KR2a0020_035.txt
[2075]: https://github.com/kanripo/KR2a0020/blob/17b6525eb5aaa878b9640f5a61e90da934ce5fc4/KR2a0020_038.txt
[2100]: https://zh.wikisource.org/w/index.php?oldid=2611199
[2167]: https://zh.wikisource.org/w/index.php?oldid=2689999
[2171]: https://zh.wikisource.org/w/index.php?title=史記/卷013&oldid=2606991
[2173]: https://zh.wikisource.org/w/index.php?title=史記/卷015&oldid=2607002
[2175]: https://zh.wikisource.org/w/index.php?title=史記/卷017&oldid=2607010
[2177]: https://zh.wikisource.org/w/index.php?title=史記/卷019&oldid=6359260
[2178]: https://zh.wikisource.org/w/index.php?title=史記/卷020&oldid=2607036
[2179]: https://zh.wikisource.org/w/index.php?title=史記/卷021&oldid=2607037
