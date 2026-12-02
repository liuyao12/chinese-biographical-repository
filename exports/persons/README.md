# 人物 JSON 索引

可重建匯出，涵蓋目前已標註資料，包含明示選用的暫定跨篇同指；原 ID、證據與判讀均保留。並非全部史料或完整覆核。

程式可讀取 [index.json](index.json)，再依各筆 `path` 取得人物資料。重新產生：`python3 scripts/export_person_bundles.py`。

出生排行與籍貫結構化欄位仍在逐篇回填；缺欄位不代表來源沒有此資訊。提及頻次依固定見證的獨立位置計算；原始錨點完整保留，同位置節引重出另列raw／duplicate與對應群組，不代表來源權威度。

已接合父系見 [家族組裝資料](../../registry/family-assemblies.json)。`assembled_identity.person_id` 是共用家族根的組裝 ID，`source_person_ids` 保留各篇候選；父子及同指證據可由記錄 ID 回查。缺代節點另有 `ancestor_person_id`、`generation_distance` 與空值中間世代；父親空值不表示它另成一族。

點選家族標題可展開或收起後代。`*` 表示缺名世代，不建立人物，也不表示不同缺名位置是同一人。表內只列家族根後的 ID 尾碼；根人物以「根」表示，完整 ID 保留於家族標題及 JSON。最多提及來源另列一欄，同數並列；提及次數不代表史料優先權。已完成格式遷移的舊 ID 與 JSON 入口已撤除；待身份覆核的來源候選仍分存。

尚未連入同族的人物見 [獨立人物索引](unconnected.md)。

## 可展開家族


[第1頁](README.md) · [第2頁](families-002.md) · [第3頁](families-003.md)

<details><summary><code>03n_n2r_8rt</code> 阮裕（韜玄祖）（9 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 阮裕（韜玄祖） | [《晉書・阮籍 嵇康 向秀 劉伶 謝鯤 胡毋輔之 畢卓 王尼 羊曼 光逸》][379]、[《晉書・阮籍 嵇康 向秀 劉伶 謝鯤 胡毋輔之 畢卓 王尼 羊曼 光逸》][380]、[《晉書・王羲之》][689] | [JSON](03n_n2r_8rt.json) |
| `***A` | 阮韜 | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1581]、[《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1580] | [JSON](03n_n2r_8rt_%2A%2A%2AA.json) |
| `A` | 阮傭 | [《晉書・阮籍 嵇康 向秀 劉伶 謝鯤 胡毋輔之 畢卓 王尼 羊曼 光逸》][379] | [JSON](03n_n2r_8rt_A.json) |
| `AA` | 阮歆之 | [《晉書・阮籍 嵇康 向秀 劉伶 謝鯤 胡毋輔之 畢卓 王尼 羊曼 光逸》][379] | [JSON](03n_n2r_8rt_AA.json) |
| `AAA` | 阮彌之 | [《晉書・阮籍 嵇康 向秀 劉伶 謝鯤 胡毋輔之 畢卓 王尼 羊曼 光逸》][379] | [JSON](03n_n2r_8rt_AAA.json) |
| `B` | 阮寧（阮萬齡父） | [《晉書・阮籍 嵇康 向秀 劉伶 謝鯤 胡毋輔之 畢卓 王尼 羊曼 光逸》][379] | [JSON](03n_n2r_8rt_B.json) |
| `BA` | 阮腆 | [《晉書・阮籍 嵇康 向秀 劉伶 謝鯤 胡毋輔之 畢卓 王尼 羊曼 光逸》][379] | [JSON](03n_n2r_8rt_BA.json) |
| `BB` | 阮萬齡 | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1563]、[《宋書・隱逸》][3831]、[《宋書・隱逸》][3830] | [JSON](03n_n2r_8rt_BB.json) |
| `C` | 阮普 | [《晉書・阮籍 嵇康 向秀 劉伶 謝鯤 胡毋輔之 畢卓 王尼 羊曼 光逸》][379] | [JSON](03n_n2r_8rt_C.json) |

</details>

<details><summary><code>04u_gq0_nke</code> 鼂錯父未名（袁盎鼂錯列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 鼂錯父未名 | [《史記・袁盎鼂錯列傳》][3457] | [JSON](04u_gq0_nke.json) |
| `A` | 鼂錯 | [《史記・袁盎鼂錯列傳》][3457] | [JSON](04u_gq0_nke_A.json) |

</details>

<details><summary><code>05e_9bb_55a</code> 孫皓（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫皓 | [《三國志・三嗣主傳》][3235] | [JSON](05e_9bb_55a.json) |
| `A` | 孫瑾〔吳末太子、孫皓子〕 | [《三國志・三嗣主傳》][3235] | [JSON](05e_9bb_55a_A.json) |

</details>

<details><summary><code>069_dn8_o4r</code> 江遵（江祏祖）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 江遵（江祏祖） | [《南史・荀伯玉　崔祖思　蘇侃　虞悰　胡諧之　虞玩之　劉休　江祏》][2076]、[《南史・荀伯玉　崔祖思　蘇侃　虞悰　胡諧之　虞玩之　劉休　江祏》][2079] | [JSON](069_dn8_o4r.json) |
| `A` | 江氏（齊景皇后，蕭鸞母） | [《南史・荀伯玉　崔祖思　蘇侃　虞悰　胡諧之　虞玩之　劉休　江祏》][2076] | [JSON](069_dn8_o4r_A.json) |

</details>

<details><summary><code>06i_k5v_922</code> 申侯（鄭世家武姜父候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 申侯 | [《史記・鄭世家》][3398] | [JSON](06i_k5v_922.json) |
| `A` | 武姜 | [《史記・鄭世家》][3398] | [JSON](06i_k5v_922_A.json) |

</details>

<details><summary><code>076_097_db5</code> 張闓（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張闓 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][662] | [JSON](076_097_db5.json) |
| `A` | 張混 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][662] | [JSON](076_097_db5_A.json) |

</details>

<details><summary><code>07n_fwj_5jn</code> 孫河（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫河 | [《三國志・宗室傳》][3265] | [JSON](07n_fwj_5jn.json) |
| `A` | 孫助〔孫河長子〕 | [《三國志・宗室傳》][3260] | [JSON](07n_fwj_5jn_A.json) |
| `B` | 孫誼〔孫河次子〕 | [《三國志・宗室傳》][3260] | [JSON](07n_fwj_5jn_B.json) |

</details>

<details><summary><code>0ad_dbw_97q</code> 晉昭公（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 晉昭公 | [《史記・晉世家》][3395] | [JSON](0ad_dbw_97q.json) |
| `A` | 雍（戴子晉昭公子） | [《史記・晉世家》][3395] | [JSON](0ad_dbw_97q_A.json) |
| `AA` | 忌（戴子子） | [《史記・晉世家》][3395] | [JSON](0ad_dbw_97q_AA.json) |
| `AAA` | 驕（晉哀公） | [《史記・晉世家》][3395] | [JSON](0ad_dbw_97q_AAA.json) |

</details>

<details><summary><code>0bu_skv_qsr</code> 呂青（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 呂青 | [《史記・項羽本紀》][3380]、[《史記・高祖本紀》][3381] | [JSON](0bu_skv_qsr.json) |
| `A` | 呂臣 | [《史記・項羽本紀》][3380]、[《史記・高祖本紀》][3381] | [JSON](0bu_skv_qsr_A.json) |

</details>

<details><summary><code>0c1_b9d_9c2</code> 楊彪（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 楊彪 | [《後漢書・孝獻帝紀》][120] | [JSON](0c1_b9d_9c2.json) |
| `A` | 楊脩 | [《三國志・任城陳蕭王傳》][3216] | [JSON](0c1_b9d_9c2_A.json) |
| `AA` | 楊囂 | [《三國志・任城陳蕭王傳》][3216] | [JSON](0c1_b9d_9c2_AA.json) |
| `AAA` | 楊準 | [《三國志・任城陳蕭王傳》][3216] | [JSON](0c1_b9d_9c2_AAA.json) |
| `AAAA` | 楊嶠 | [《三國志・任城陳蕭王傳》][3216] | [JSON](0c1_b9d_9c2_AAAA.json) |
| `AAAB` | 楊髦 | [《三國志・任城陳蕭王傳》][3216] | [JSON](0c1_b9d_9c2_AAAB.json) |
| `AAAC` | 楊俊 | [《三國志・任城陳蕭王傳》][3216] | [JSON](0c1_b9d_9c2_AAAC.json) |

</details>

<details><summary><code>0ct_h99_s9u</code> 留贊（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 留贊 | [《三國志・諸葛滕二孫濮陽傳》][3364] | [JSON](0ct_h99_s9u.json) |
| `A` | 留略（留贊子，見孫亮紀東海太守） | [《三國志・三嗣主傳》][3236] | [JSON](0ct_h99_s9u_A.json) |

</details>

<details><summary><code>0db_22c_332</code> 何進（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 何進 | [《後漢書・荀韓鍾陳列傳》][128] | [JSON](0db_22c_332.json) |
| `*A` | 何晏 | [《三國志・諸夏侯曹傳》][3202] | [JSON](0db_22c_332_%2AA.json) |
| `*AA` | 晏未名男 | [《三國志・諸夏侯曹傳》][3202] | [JSON](0db_22c_332_%2AAA.json) |

</details>

<details><summary><code>0ej_lsn_fpk</code> 路道慶（路瓊之父）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 路道慶（路瓊之父） | [《南史・后妃上》][1416]、[《宋書・后妃》][3585] | [JSON](0ej_lsn_fpk.json) |
| `A` | 路休之（路瓊之弟） | [《宋書・后妃》][3585] | [JSON](0ej_lsn_fpk_A.json) |
| `B` | 路茂之（路瓊之弟） | [《宋書・后妃》][3585] | [JSON](0ej_lsn_fpk_B.json) |
| `C` | 路氏（宋前廢帝皇后，道慶女） | [《宋書・前廢帝》][3570] | [JSON](0ej_lsn_fpk_C.json) |

</details>

<details><summary><code>0f8_dc1_803</code> 河間王曇之（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 河間王曇之 | [《晉書・謝尚 謝安》][688]、[《魏書・司馬休之 司馬楚之 司馬景之 司馬叔璠 司馬天助》][3876] | [JSON](0f8_dc1_803.json) |
| `A` | 司馬叔璠（河間王曇之子） | [《魏書・司馬休之 司馬楚之 司馬景之 司馬叔璠 司馬天助》][3876] | [JSON](0f8_dc1_803_A.json) |

</details>

<details><summary><code>0fo_c5c_4yh</code> 孫休（吳景帝，字子烈）（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫休（吳景帝，字子烈） | [《三國志・三嗣主傳》][3237] | [JSON](0fo_c5c_4yh.json) |
| `A` | 孫𩅦〔孫休太子、字莔〕 | [《三國志・三嗣主傳》][3237] | [JSON](0fo_c5c_4yh_A.json) |
| `B` | 孫𩃙〔孫休次子、字𧟨〕 | [《三國志・三嗣主傳》][3237] | [JSON](0fo_c5c_4yh_B.json) |
| `C` | 孫壾〔孫休子、字昷〕 | [《三國志・三嗣主傳》][3237] | [JSON](0fo_c5c_4yh_C.json) |
| `D` | 孫𠅬〔孫休子、字㷏〕 | [《三國志・三嗣主傳》][3237] | [JSON](0fo_c5c_4yh_D.json) |

</details>

<details><summary><code>0hs_fg6_1qj</code> 田榮（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 田榮 | [《史記・田儋列傳》][3450] | [JSON](0hs_fg6_1qj.json) |
| `A` | 廣（田榮子） | [《史記・酈生陸賈列傳》][3453] | [JSON](0hs_fg6_1qj_A.json) |
| `B` | 田廣 | [《史記・田儋列傳》][3450] | [JSON](0hs_fg6_1qj_B.json) |

</details>

<details><summary><code>0l7_5ov_1hf</code> 劉基〔吳大司農〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉基〔吳大司農〕 | [《三國志・劉繇太史慈士燮傳》][3241] | [JSON](0l7_5ov_1hf.json) |
| `A` | 劉氏（劉基女，孫霸所納） | [《三國志・劉繇太史慈士燮傳》][3241] | [JSON](0l7_5ov_1hf_A.json) |

</details>

<details><summary><code>0lf_ggf_5xo</code> 張弘策（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張弘策 | [《南史・張弘策　庾域　鄭紹叔　呂僧珍　樂藹》][2360] | [JSON](0lf_ggf_5xo.json) |
| `A` | 張緬（字元長） | [《南史・張弘策　庾域　鄭紹叔　呂僧珍　樂藹》][2362] | [JSON](0lf_ggf_5xo_A.json) |

</details>

<details><summary><code>0s7_r72_j8q</code> 魯武公（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 魯武公 | [《史記・魯周公世家》][3389] | [JSON](0s7_r72_j8q.json) |
| `A` | 括（魯武公長子） | [《史記・魯周公世家》][3389] | [JSON](0s7_r72_j8q_A.json) |
| `AA` | 伯御（魯君） | [《史記・魯周公世家》][3389] | [JSON](0s7_r72_j8q_AA.json) |
| `B` | 戲（魯懿公） | [《史記・魯周公世家》][3389] | [JSON](0s7_r72_j8q_B.json) |

</details>

<details><summary><code>0us_j8h_to7</code> 假（老韓列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 假 | [《史記・老子韓非列傳》][3419] | [JSON](0us_j8h_to7.json) |
| `A` | 解 | [《史記・老子韓非列傳》][3419] | [JSON](0us_j8h_to7_A.json) |

</details>

<details><summary><code>0va_s3x_wb4</code> 蕭統（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蕭統 | [《南史・梁武帝諸子》][2272] | [JSON](0va_s3x_wb4.json) |
| `A` | 蕭譽（梁河東王） | [《南史・梁武帝諸子》][2277] | [JSON](0va_s3x_wb4_A.json) |
| `B` | 蕭詧（字理孫，梁昭明太子統第三子） | [《南史・張弘策　庾域　鄭紹叔　呂僧珍　樂藹》][2365]、[《南史・江子一　胡僧祐　徐文盛　陰子春　杜崱　王琳　張彪》][2551] | [JSON](0va_s3x_wb4_B.json) |
| `BA` | 蕭巋（字仁遠，後梁明帝） | [《南史・趙知禮　蔡景歷　宗元饒　韓子高　華皎　劉師知　謝岐　毛喜　沈君理　陸山才》][2742]、[《周書・列傳第40 蕭詧》][3906] | [JSON](0va_s3x_wb4_BA.json) |
| `BAA` | 蕭瓛（字欽文，後梁義興王） | [《周書・列傳第40 蕭詧》][3905] | [JSON](0va_s3x_wb4_BAA.json) |
| `BB` | 蕭巖（字義遠，後梁安平王） | [《周書・列傳第40 蕭詧》][3906] | [JSON](0va_s3x_wb4_BB.json) |

</details>

<details><summary><code>0xt_iyn_d3t</code> 趙夙（趙世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 趙夙 | [《史記・趙世家》][3399] | [JSON](0xt_iyn_d3t.json) |
| `A` | 共孟 | [《史記・趙世家》][3399] | [JSON](0xt_iyn_d3t_A.json) |

</details>

<details><summary><code>0zd_9uz_t7m</code> 臧汪（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 臧汪 | [《南史・后妃上》][1438]、[《南史・后妃上》][1439]、[《宋書・后妃》][3595] | [JSON](0zd_9uz_t7m.json) |
| `A` | 臧儁 | [《南史・后妃上》][1438]、[《宋書・后妃》][3595] | [JSON](0zd_9uz_t7m_A.json) |
| `AA` | 臧愛親 | [《南史・后妃上》][1438]、[《南史・后妃上》][1439]、[《南史・范泰　荀伯子　徐廣　鄭鮮之　裴松之　何承天》][1730]、[《宋書・鄭鮮之 裴松之 何承天》][3764]、[《宋書・后妃》][3595]、[《宋書・徐湛之 江湛 王僧綽》][3776] | [JSON](0zd_9uz_t7m_AA.json) |
| `AB` | 臧熹（字義和） | [《宋書・朱齡石 毛脩之 傅弘之》][3665] | [JSON](0zd_9uz_t7m_AB.json) |
| `ABA` | 臧質（字含文） | [《南史・柳元景》][1878]、[《南史・魯爽　薛安都　鄧琬　宗越　吳喜　黃囘》][1910] | [JSON](0zd_9uz_t7m_ABA.json) |

</details>

<details><summary><code>113_odk_emq</code> 衞綰（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 衞綰 | [《史記・萬石張叔列傳》][3459] | [JSON](113_odk_emq.json) |
| `A` | 信（衞綰子） | [《史記・萬石張叔列傳》][3459] | [JSON](113_odk_emq_A.json) |

</details>

<details><summary><code>128_4ab_z34</code> 熊延（楚君）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 熊延（楚君） | [《史記・楚世家》][3396] | [JSON](128_4ab_z34.json) |
| `A` | 熊勇（楚君） | [《史記・楚世家》][3396] | [JSON](128_4ab_z34_A.json) |

</details>

<details><summary><code>12u_910_czm</code> 潘詞（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 潘詞 | [《宋書・良吏》][3827] | [JSON](12u_910_czm.json) |
| `A` | 潘亮〔潘詞子〕 | [《宋書・良吏》][3827] | [JSON](12u_910_czm_A.json) |

</details>

<details><summary><code>16c_0og_lvl</code> 沈叔仁（沈攸之父）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 沈叔仁（沈攸之父） | [《南史・沈慶之　宗愨》][1851]、[《宋書・臧質 魯爽 沈攸之》][3779]、[《宋書・臧質 魯爽 沈攸之》][3780] | [JSON](16c_0og_lvl.json) |
| `A` | 沈攸之（字仲達） | [《南史・沈慶之　宗愨》][1851] | [JSON](16c_0og_lvl_A.json) |
| `AA` | 沈文和（攸之第三子） | [《南史・沈慶之　宗愨》][1847] | [JSON](16c_0og_lvl_AA.json) |

</details>

<details><summary><code>16y_k92_fmm</code> 張敦〔字叔方〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張敦〔字叔方〕 | [《三國志・張顧諸葛步傳》][3271] | [JSON](16y_k92_fmm.json) |
| `A` | 張純〔吳太子輔義都尉，字元基〕 | [《三國志・吳主五子傳》][3337] | [JSON](16y_k92_fmm_A.json) |

</details>

<details><summary><code>175_99c_b41</code> 柔（王沈祖）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 柔（王沈祖） | [《三國志・徐胡二王傳》][3223] | [JSON](175_99c_b41.json) |
| `A` | 機（王沈父） | [《晉書・王沈 荀顗 荀勖 馮紞》][299] | [JSON](175_99c_b41_A.json) |
| `AA` | 王沈 | [《晉書・王沈 荀顗 荀勖 馮紞》][299] | [JSON](175_99c_b41_AA.json) |

</details>

<details><summary><code>19f_55e_8b2</code> 北魏太宗明元帝嗣（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 北魏太宗明元帝嗣 | [《魏書・崔浩》][3875] | [JSON](19f_55e_8b2.json) |
| `A` | 拓跋健（北魏明元帝子，永昌莊王） | [《魏書・明元六王》][3870] | [JSON](19f_55e_8b2_A.json) |

</details>

<details><summary><code>1a3_b0c_e6d</code> 謝沖（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 謝沖 | [《南史・謝晦　謝裕　謝方明　謝靈運》][1482] | [JSON](1a3_b0c_e6d.json) |
| `A` | 謝明慧 | [《晉書・謝尚 謝安》][688] | [JSON](1a3_b0c_e6d_A.json) |

</details>

<details><summary><code>1ay_9qe_u4h</code> 荀馗（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 荀馗 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][651] | [JSON](1ay_9qe_u4h.json) |
| `A` | 荀序 | [《晉書・王沈 荀顗 荀勖 馮紞》][299]、[《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][651] | [JSON](1ay_9qe_u4h_A.json) |
| `AA` | 恆（荀序子） | [《晉書・王沈 荀顗 荀勖 馮紞》][299] | [JSON](1ay_9qe_u4h_AA.json) |
| `AAA` | 龍符（恆子） | [《晉書・王沈 荀顗 荀勖 馮紞》][299] | [JSON](1ay_9qe_u4h_AAA.json) |
| `B` | 荀廞 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][651] | [JSON](1ay_9qe_u4h_B.json) |

</details>

<details><summary><code>1b1_d4d_bb8</code> 謝鐵（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 謝鐵 | [《南史・謝晦　謝裕　謝方明　謝靈運》][1482] | [JSON](1b1_d4d_bb8.json) |
| `A` | 謝邈 | [《晉書・謝尚 謝安》][688] | [JSON](1b1_d4d_bb8_A.json) |

</details>

<details><summary><code>1b7_36b_29b</code> 徐邈（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 徐邈 | [《晉書・儒林》][834] | [JSON](1b7_36b_29b.json) |
| `A` | 徐豁（字萬同，徐邈子） | [《宋書・良吏》][3826] | [JSON](1b7_36b_29b_A.json) |

</details>

<details><summary><code>1c2_03c_9ea</code> 關羽（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 關羽 | [《三國志・周瑜魯肅呂蒙傳》][3295] | [JSON](1c2_03c_9ea.json) |
| `A` | 關平 | [《三國志・吳主傳》][3230]、[《三國志・吳主傳》][3231]、[《三國志・周瑜魯肅呂蒙傳》][3295]、[《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][3308] | [JSON](1c2_03c_9ea_A.json) |

</details>

<details><summary><code>1dq_vh2_eru</code> 張華（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張華 | [《晉書・衞瓘 張華》][256] | [JSON](1dq_vh2_eru.json) |
| `*****A` | 張穆之（字思靜） | [《梁書・皇后》][1025] | [JSON](1dq_vh2_eru_%2A%2A%2A%2A%2AA.json) |
| `*****AA` | 張尚柔（梁太祖獻皇后） | [《梁書・皇后》][1025]、[《南史・后妃下》][1453]、[《南史・后妃下》][1455]、[《南史・梁宗室上》][2187]、[《南史・梁宗室上》][2215]、[《南史・張弘策　庾域　鄭紹叔　呂僧珍　樂藹》][2360] | [JSON](1dq_vh2_eru_%2A%2A%2A%2A%2AAA.json) |
| `*****AB` | 張弘籍（字真藝） | [《南史・后妃下》][1455] | [JSON](1dq_vh2_eru_%2A%2A%2A%2A%2AAB.json) |
| `A` | 張禕（張華子，字彥仲） | [《晉書・衞瓘 張華》][257] | [JSON](1dq_vh2_eru_A.json) |
| `AA` | 張輿（字公安） | [《晉書・衞瓘 張華》][255]、[《晉書・衞瓘 張華》][257] | [JSON](1dq_vh2_eru_AA.json) |
| `B` | 張韙（張華子） | [《晉書・衞瓘 張華》][256]、[《晉書・衞瓘 張華》][257] | [JSON](1dq_vh2_eru_B.json) |

</details>

<details><summary><code>1ec_i30_u8n</code> 溫恭〔濟南太守〕（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 溫恭〔濟南太守〕 | [《新唐書・宰相世系二中》][3900] | [JSON](1ec_i30_u8n.json) |
| `A` | 溫羨 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][344] | [JSON](1ec_i30_u8n_A.json) |
| `AA` | 溫允〔溫羨子〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][335]、[《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][344] | [JSON](1ec_i30_u8n_AA.json) |
| `AB` | 溫祗 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][344] | [JSON](1ec_i30_u8n_AB.json) |
| `AC` | 溫裕〔字敬嗣〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][344] | [JSON](1ec_i30_u8n_AC.json) |
| `B` | 溫襜〔本傳憺〕 | [《新唐書・宰相世系二中》][3900] | [JSON](1ec_i30_u8n_B.json) |

</details>

<details><summary><code>1ex_se1_yef</code> 張湯父（未名）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張湯父（未名） | [《漢書・張湯傳》][113]、[《史記・酷吏列傳》][3478] | [JSON](1ex_se1_yef.json) |
| `A` | 張湯 | [《史記・酷吏列傳》][3478] | [JSON](1ex_se1_yef_A.json) |
| `AA` | 張安世 | [《漢書・張湯傳》][113] | [JSON](1ex_se1_yef_AA.json) |

</details>

<details><summary><code>1g3_02y_oor</code> 太公望（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 太公望 | [《史記・齊太公世家》][3388] | [JSON](1g3_02y_oor.json) |
| `A` | 丁公呂伋 | [《史記・齊太公世家》][3388] | [JSON](1g3_02y_oor_A.json) |
| `AA` | 得（齊乙公） | [《史記・齊太公世家》][3388] | [JSON](1g3_02y_oor_AA.json) |
| `AAA` | 慈母（齊癸公） | [《史記・齊太公世家》][3388] | [JSON](1g3_02y_oor_AAA.json) |
| `AAAA` | 不辰（齊哀公） | [《史記・齊太公世家》][3388] | [JSON](1g3_02y_oor_AAAA.json) |

</details>

<details><summary><code>1h3_vs7_t8h</code> 齊湣王（燕篇）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 齊湣王（燕篇） | [《史記・燕召公世家》][3390] | [JSON](1h3_vs7_t8h.json) |
| `A` | 襄王（齊湣王子） | [《史記・田敬仲完世家》][3402] | [JSON](1h3_vs7_t8h_A.json) |
| `AA` | 齊王建 | [《史記・田敬仲完世家》][3402] | [JSON](1h3_vs7_t8h_AA.json) |

</details>

<details><summary><code>1hf_1k0_bnj</code> 夷仲年（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 夷仲年 | [《史記・齊太公世家》][3388]、[《史記・十二諸侯年表》][3943] | [JSON](1hf_1k0_bnj.json) |
| `A` | 公孫無知 | [《史記・齊太公世家》][3388] | [JSON](1hf_1k0_bnj_A.json) |

</details>

<details><summary><code>1kj_vhc_cx9</code> 上官桀（三王世家候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 上官桀 | [《漢書・昭帝紀》][107] | [JSON](1kj_vhc_cx9.json) |
| `A` | 上官安 | [《漢書・昭帝紀》][107] | [JSON](1kj_vhc_cx9_A.json) |
| `AA` | 上官氏（孝昭皇后） | [《漢書・昭帝紀》][107] | [JSON](1kj_vhc_cx9_AA.json) |

</details>

<details><summary><code>1l4_2pq_e7w</code> 熊通（楚武王候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 熊通 | [《史記・楚世家》][3396] | [JSON](1l4_2pq_e7w.json) |
| `A` | 熊貲（楚文王） | [《史記・楚世家》][3396] | [JSON](1l4_2pq_e7w_A.json) |
| `AA` | 熊艱（莊敖） | [《史記・楚世家》][3396] | [JSON](1l4_2pq_e7w_AA.json) |

</details>

<details><summary><code>1ld_xob_aav</code> 毛栖忠（毛喜父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 毛栖忠（毛喜父） | [《陳書・列傳第二十三: 宗元饒 司馬申 毛喜 蔡徵》][82]、[《南史・趙知禮　蔡景歷　宗元饒　韓子高　華皎　劉師知　謝岐　毛喜　沈君理　陸山才》][2751] | [JSON](1ld_xob_aav.json) |
| `A` | 毛喜（字伯武） | [《南史・趙知禮　蔡景歷　宗元饒　韓子高　華皎　劉師知　謝岐　毛喜　沈君理　陸山才》][2752] | [JSON](1ld_xob_aav_A.json) |

</details>

<details><summary><code>1pc_mnq_z0c</code> 懿公（燕文公後）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 懿公（燕文公後） | [《史記・燕召公世家》][3390] | [JSON](1pc_mnq_z0c.json) |
| `A` | 惠公（燕懿公子） | [《史記・燕召公世家》][3390] | [JSON](1pc_mnq_z0c_A.json) |

</details>

<details><summary><code>1tc_q18_x7v</code> 王彧（8 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王彧 | [《南史・王誕　王華　王惠　王彧》][1558] | [JSON](1tc_q18_x7v.json) |
| `A` | 王絢（字長素，王彧長子） | [《南史・王誕　王華　王惠　王彧》][1556] | [JSON](1tc_q18_x7v_A.json) |
| `AA` | 王婼（王絢子） | [《宋書・謝莊 王景文》][3802] | [JSON](1tc_q18_x7v_AA.json) |
| `B` | 王繢（字叔素，王彧子） | [《南史・王誕　王華　王惠　王彧》][1545] | [JSON](1tc_q18_x7v_B.json) |
| `BA` | 王雋（王繢長子） | [《南史・王誕　王華　王惠　王彧》][1545] | [JSON](1tc_q18_x7v_BA.json) |
| `BAA` | 王克（王雋子） | [《南史・王誕　王華　王惠　王彧》][1545] | [JSON](1tc_q18_x7v_BAA.json) |
| `BB` | 王繢女（齊安陸王子敬妃） | [《南齊書・王奐 從弟繢 張沖》][1351]、[《南史・王誕　王華　王惠　王彧》][1545] | [JSON](1tc_q18_x7v_BB.json) |
| `C` | 王約（王繢弟） | [《南史・王誕　王華　王惠　王彧》][1545]、[《南史・沈慶之　宗愨》][1853] | [JSON](1tc_q18_x7v_C.json) |

</details>

<details><summary><code>1up_vyo_s9g</code> 徐榮祖（徐夤父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 徐榮祖（徐夤父） | [《南史・江淹　任昉　王僧孺》][2433] | [JSON](1up_vyo_s9g.json) |
| `A` | 徐夤（高平，徐榮祖子） | [《南史・江淹　任昉　王僧孺》][2433] | [JSON](1up_vyo_s9g_A.json) |

</details>

<details><summary><code>1uv_h2z_yrv</code> 徐盛（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 徐盛 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][3309] | [JSON](1uv_h2z_yrv.json) |
| `A` | 徐楷 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][3309] | [JSON](1uv_h2z_yrv_A.json) |

</details>

<details><summary><code>1y5_eke_4gl</code> 陽慶（扁鵲倉公列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陽慶 | [《史記・扁鵲倉公列傳》][3461] | [JSON](1y5_eke_4gl.json) |
| `A` | 殷（慶子） | [《史記・扁鵲倉公列傳》][3461] | [JSON](1y5_eke_4gl_A.json) |

</details>

<details><summary><code>1za_blw_7lb</code> 伯魯（趙世家候選）（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 伯魯 | [《史記・趙世家》][3399] | [JSON](1za_blw_7lb.json) |
| `A` | 周 | [《史記・趙世家》][3399] | [JSON](1za_blw_7lb_A.json) |
| `AA` | 浣 | [《史記・趙世家》][3399] | [JSON](1za_blw_7lb_AA.json) |
| `AAA` | 籍 | [《史記・趙世家》][3399] | [JSON](1za_blw_7lb_AAA.json) |
| `AAAA` | 章 | [《史記・趙世家》][3399] | [JSON](1za_blw_7lb_AAAA.json) |
| `AAAAA` | 種 | [《史記・趙世家》][3399] | [JSON](1za_blw_7lb_AAAAA.json) |

</details>

<details><summary><code>1zh_x1q_p1x</code> 袁瑰（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 袁瑰 | [《晉書・顧和 袁瑰 江逌 車胤 殷顗 王雅》][737] | [JSON](1zh_x1q_p1x.json) |
| `A` | 袁喬 | [《資治通鑑・晉紀十九》][3914] | [JSON](1zh_x1q_p1x_A.json) |

</details>

<details><summary><code>23q_wcp_hny</code> 崔道固（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 崔道固 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][3872] | [JSON](23q_wcp_hny.json) |
| `A` | 崔景微 | [《宋書・薛安都 沈文秀 崔道固》][3809]、[《宋書・薛安都 沈文秀 崔道固》][3810] | [JSON](23q_wcp_hny_A.json) |
| `B` | 崔景徽 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][3872] | [JSON](23q_wcp_hny_B.json) |
| `BA` | 崔休纂 | [《北史・崔光 崔亮》][9]、[《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][3872] | [JSON](23q_wcp_hny_BA.json) |
| `C` | 崔景業 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][3872] | [JSON](23q_wcp_hny_C.json) |
| `CA` | 崔休緒 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][3872] | [JSON](23q_wcp_hny_CA.json) |
| `D` | 崔景淵 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][3872] | [JSON](23q_wcp_hny_D.json) |

</details>

<details><summary><code>258_ae3_26e</code> 傅暢（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 傅暢 | [《晉書・傅玄》][368] | [JSON](258_ae3_26e.json) |
| `A` | 傅洪（傅暢子） | [《南史・王鎮惡　朱齡石　毛脩之　傅弘之　朱脩之　王玄謨》][1465]、[《宋書・朱齡石 毛脩之 傅弘之》][3654]、[《宋書・朱齡石 毛脩之 傅弘之》][3653] | [JSON](258_ae3_26e_A.json) |
| `AA` | 傅韶（梁州刺史，傅洪子） | [《宋書・朱齡石 毛脩之 傅弘之》][3654] | [JSON](258_ae3_26e_AA.json) |
| `AAA` | 傅弘之（字仲度） | [《宋書・朱齡石 毛脩之 傅弘之》][3654] | [JSON](258_ae3_26e_AAA.json) |

</details>

<details><summary><code>262_b8f_4ie</code> 裴朴之（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 裴朴之 | [《南齊書・皇后》][1194]、[《南齊書・皇后》][1193]、[《南史・后妃上》][1418]、[《南史・后妃上》][1419] | [JSON](262_b8f_4ie.json) |
| `A` | 裴璣之 | [《南齊書・皇后》][1194]、[《南齊書・皇后》][1193]、[《南史・后妃上》][1418]、[《南史・后妃上》][1419] | [JSON](262_b8f_4ie_A.json) |
| `AA` | 裴惠昭 | [《南史・齊武帝諸子　文惠諸子　明帝諸子》][2026] | [JSON](262_b8f_4ie_AA.json) |

</details>

<details><summary><code>27j_f4p_jwp</code> 李廣（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李廣 | [《史記・李將軍列傳》][3465] | [JSON](27j_f4p_jwp.json) |
| `A` | 李敢 | [《史記・李將軍列傳》][3465] | [JSON](27j_f4p_jwp_A.json) |
| `AA` | 李敢女（未名） | [《史記・李將軍列傳》][3465] | [JSON](27j_f4p_jwp_AA.json) |
| `AB` | 禹（李敢男） | [《史記・李將軍列傳》][3465] | [JSON](27j_f4p_jwp_AB.json) |
| `B` | 當戸 | [《史記・李將軍列傳》][3465] | [JSON](27j_f4p_jwp_B.json) |
| `BA` | 李陵 | [《史記・李將軍列傳》][3465] | [JSON](27j_f4p_jwp_BA.json) |
| `C` | 椒 | [《史記・李將軍列傳》][3465] | [JSON](27j_f4p_jwp_C.json) |

</details>

<details><summary><code>2a3_ci1_y4y</code> 元湛（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 元湛 | [《北史・道武七王 明元六王 太武五王》][4]、[《冊府元龜・宗室部·承襲第三》][11]、[《元湛墓誌・節錄》][99]、[《魏書・太武五王》][3871] | [JSON](2a3_ci1_y4y.json) |
| `A` | 元法輪 | [《北史・道武七王 明元六王 太武五王》][4]、[《冊府元龜・宗室部·承襲第三》][11]、[《魏書・太武五王》][3871] | [JSON](2a3_ci1_y4y_A.json) |

</details>

<details><summary><code>2bc_992_946</code> 謝靜（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 謝靜 | [《晉書・謝尚 謝安》][688] | [JSON](2bc_992_946.json) |
| `A` | 謝肅 | [《晉書・謝尚 謝安》][688] | [JSON](2bc_992_946_A.json) |
| `B` | 謝虔 | [《晉書・謝尚 謝安》][688] | [JSON](2bc_992_946_B.json) |
| `BA` | 謝靈佑 | [《晉書・謝尚 謝安》][688] | [JSON](2bc_992_946_BA.json) |

</details>

<details><summary><code>2c3_7e0_16b</code> 卞範之（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 卞範之 | [《晉書・叛臣二》][976] | [JSON](2c3_7e0_16b.json) |
| `A` | 卞範之女（拒婚對象，未名） | [《宋書・張茂度 庾登之 謝方明 江夷》][3737] | [JSON](2c3_7e0_16b_A.json) |

</details>

<details><summary><code>2d3_fsd_1dh</code> 楚成王（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 楚成王 | [《史記・晉世家》][3395] | [JSON](2d3_fsd_1dh.json) |
| `A` | 楚商臣 | [《史記・陳杞世家》][3392] | [JSON](2d3_fsd_1dh_A.json) |

</details>

<details><summary><code>2d4_2ed_646</code> 席恭穆（安定焉氏人，鎮西司馬）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 席恭穆（安定焉氏人，鎮西司馬） | [《南齊書・武十七王》][1287] | [JSON](2d4_2ed_646.json) |
| `A` | 席謙（新蔡太守，席恭穆子） | [《南齊書・王奐 從弟繢 張沖》][1353] | [JSON](2d4_2ed_646_A.json) |

</details>

<details><summary><code>2id_twi_nzj</code> 苻健（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 苻健 | [《晉書・陸曄 何充 褚翜 蔡謨 諸葛恢 殷浩》][672] | [JSON](2id_twi_nzj.json) |
| `A` | 苻萇 | [《晉書・苻洪 苻健 苻生》][997] | [JSON](2id_twi_nzj_A.json) |

</details>

<details><summary><code>2mj_6rl_6xs</code> 陳廢帝伯宗（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陳廢帝伯宗 | [《南史・儒林》][2861] | [JSON](2mj_6rl_6xs.json) |
| `A` | 陳至澤（臨海嗣王） | [《陳書・皇后》][30]、[《南史・后妃下》][1442] | [JSON](2mj_6rl_6xs_A.json) |

</details>

<details><summary><code>2n6_7xk_5ov</code> 江夏王義恭（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 江夏王義恭 | [《宋書・武三王》][3751] | [JSON](2n6_7xk_5ov.json) |
| `A` | 王僧虔妻（江夏王女，未名） | [《南齊書・王僧虔 張緒》][1241] | [JSON](2n6_7xk_5ov_A.json) |

</details>

<details><summary><code>2oe_qam_pq4</code> 呂岱〔字定公〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 呂岱〔字定公〕 | [《三國志・賀全呂周鍾離傳》][3342] | [JSON](2oe_qam_pq4.json) |
| `A` | 呂凱〔呂岱子，副軍校尉〕 | [《三國志・賀全呂周鍾離傳》][3342] | [JSON](2oe_qam_pq4_A.json) |

</details>

<details><summary><code>2pg_br4_mcl</code> 王濛（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王濛 | [《晉書・謝尚 謝安》][688]、[《晉書・外戚》][858] | [JSON](2pg_br4_mcl.json) |
| `A` | 王修 | [《晉書・外戚》][858] | [JSON](2pg_br4_mcl_A.json) |

</details>

<details><summary><code>2r8_97h_fad</code> 路溫舒父（漢里監門）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 路溫舒父（漢里監門） | — | [JSON](2r8_97h_fad.json) |
| `A` | 路溫舒（字長君，漢臣） | [《漢書・賈鄒枚路傳》][111] | [JSON](2r8_97h_fad_A.json) |

</details>

<details><summary><code>2ue_nmk_m3s</code> 鍾離緒〔鍾離牧父〕（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 鍾離緒〔鍾離牧父〕 | [《三國志・賀全呂周鍾離傳》][3345] | [JSON](2ue_nmk_m3s.json) |
| `A` | 鍾離牧 | [《三國志・賀全呂周鍾離傳》][3345] | [JSON](2ue_nmk_m3s_A.json) |
| `AA` | 鍾離盛〔鍾離牧次子〕 | [《三國志・賀全呂周鍾離傳》][3345] | [JSON](2ue_nmk_m3s_AA.json) |

</details>

<details><summary><code>2v5_rhh_fd6</code> 檀韶（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 檀韶 | [《南齊書・王僧虔 張緒》][1241] | [JSON](2v5_rhh_fd6.json) |
| `*A` | 檀珪 | [《南齊書・王僧虔 張緒》][1241] | [JSON](2v5_rhh_fd6_%2AA.json) |

</details>

<details><summary><code>2v6_0g1_ve2</code> 衍（宋微仲）（12 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 衍（宋微仲） | [《史記・宋微子世家》][3394] | [JSON](2v6_0g1_ve2.json) |
| `A` | 稽（宋公） | [《史記・宋微子世家》][3394] | [JSON](2v6_0g1_ve2_A.json) |
| `AA` | 申（宋丁公） | [《史記・宋微子世家》][3394] | [JSON](2v6_0g1_ve2_AA.json) |
| `AAA` | 共（宋湣公） | [《史記・宋微子世家》][3394] | [JSON](2v6_0g1_ve2_AAA.json) |
| `AAAA` | 鮒祀（宋厲公） | [《史記・宋微子世家》][3394] | [JSON](2v6_0g1_ve2_AAAA.json) |
| `AAAAA` | 舉（宋釐公） | [《史記・宋微子世家》][3394] | [JSON](2v6_0g1_ve2_AAAAA.json) |
| `AAAAAA` | 覵（宋惠公） | [《史記・宋微子世家》][3394] | [JSON](2v6_0g1_ve2_AAAAAA.json) |
| `AAAAAAA` | 哀公（宋惠公子） | [《史記・宋微子世家》][3394] | [JSON](2v6_0g1_ve2_AAAAAAA.json) |
| `AAAAAAAA` | 戴公（宋哀公子） | [《史記・宋微子世家》][3394] | [JSON](2v6_0g1_ve2_AAAAAAAA.json) |
| `AAAAAAAAA` | 司空（宋武公） | [《史記・宋微子世家》][3394] | [JSON](2v6_0g1_ve2_AAAAAAAAA.json) |
| `AAAAAAAAAA` | 宋女（魯惠公夫人） | [《南史・后妃上》][1436]、[《史記・宋微子世家》][3394]、[《宋書・禮四》][3576]、[《宋書・孝武十四王》][3792]、[《宋書・孝武十四王》][3794] | [JSON](2v6_0g1_ve2_AAAAAAAAAA.json) |
| `AAAAAAAAAB` | 力（宋宣公） | [《史記・宋微子世家》][3394] | [JSON](2v6_0g1_ve2_AAAAAAAAAB.json) |

</details>

<details><summary><code>2we_3ll_c5i</code> 裴順宗（裴叔業父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 裴順宗（裴叔業父） | [《魏書・裴叔業 夏侯道遷 李元護 席法友 王世弼 江悦之 淳于誕 李苗》][3890] | [JSON](2we_3ll_c5i.json) |
| `A` | 裴叔業（河東聞喜人） | [《南齊書・裴叔業 崔慧景 張欣泰》][1366] | [JSON](2we_3ll_c5i_A.json) |

</details>

<details><summary><code>2xr_pu0_m3d</code> 錢蕆（陳留太守，永世公主夫）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 錢蕆（陳留太守，永世公主夫） | [《陳書・列傳第十一: 王沖 王通 袁敬》][60]、[《南史・袁湛》][1614] | [JSON](2xr_pu0_m3d.json) |
| `A` | 錢岊（永世公主子） | [《陳書・列傳第十一: 王沖 王通 袁敬》][60]、[《南史・袁湛》][1614] | [JSON](2xr_pu0_m3d_A.json) |

</details>

<details><summary><code>2ya_f42_kcq</code> 荀昶（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 荀昶 | [《南史・范泰　荀伯子　徐廣　鄭鮮之　裴松之　何承天》][1732] | [JSON](2ya_f42_kcq.json) |
| `A` | 荀萬秋 | [《南史・范泰　荀伯子　徐廣　鄭鮮之　裴松之　何承天》][1732] | [JSON](2ya_f42_kcq_A.json) |

</details>

<details><summary><code>2zn_kvj_dmy</code> 丁仲遷（南史作道遷，丁令光父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 丁仲遷（南史作道遷，丁令光父） | [《梁書・皇后》][1019]、[《南史・后妃下》][1444] | [JSON](2zn_kvj_dmy.json) |
| `A` | 丁令光（梁穆太后） | [《梁書・皇后》][1019]、[《南史・后妃下》][1444]、[《南史・梁武帝諸子》][2272] | [JSON](2zn_kvj_dmy_A.json) |

</details>

<details><summary><code>30b_08l_rxm</code> 樓玄（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 樓玄 | [《三國志・王樓賀韋華傳》][3371] | [JSON](30b_08l_rxm.json) |
| `A` | 樓據（樓玄子，徙交阯病死） | [《三國志・王樓賀韋華傳》][3371] | [JSON](30b_08l_rxm_A.json) |

</details>

<details><summary><code>30f_353_0e8</code> 崔鴻（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 崔鴻 | [《魏書・崔光》][3889] | [JSON](30f_353_0e8.json) |
| `A` | 崔子文 | [《崔鴻墓誌・節錄》][86] | [JSON](30f_353_0e8_A.json) |
| `B` | 崔子真 | [《崔鴻墓誌・節錄》][86] | [JSON](30f_353_0e8_B.json) |
| `C` | 崔子長 | [《崔鴻墓誌・節錄》][86] | [JSON](30f_353_0e8_C.json) |
| `D` | 崔子發 | [《崔鴻墓誌・節錄》][86] | [JSON](30f_353_0e8_D.json) |
| `E` | 崔子房 | [《崔鴻墓誌・節錄》][86] | [JSON](30f_353_0e8_E.json) |
| `F` | 崔元華 | [《崔鴻墓誌・節錄》][86] | [JSON](30f_353_0e8_F.json) |

</details>

<details><summary><code>30k_jzz_tpd</code> 邵（9 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 邵 | [《三國志・諸夏侯曹傳》][3202] | [JSON](30k_jzz_tpd.json) |
| `A` | 曹真 | [《三國志・諸夏侯曹傳》][3202] | [JSON](30k_jzz_tpd_A.json) |
| `AA` | 曹爽 | [《三國志・諸夏侯曹傳》][3202] | [JSON](30k_jzz_tpd_AA.json) |
| `AB` | 曹羲 | [《三國志・諸夏侯曹傳》][3202] | [JSON](30k_jzz_tpd_AB.json) |
| `AC` | 曹訓 | [《三國志・諸夏侯曹傳》][3202] | [JSON](30k_jzz_tpd_AC.json) |
| `AD` | 曹則 | [《三國志・諸夏侯曹傳》][3202] | [JSON](30k_jzz_tpd_AD.json) |
| `AE` | 曹彦 | [《三國志・諸夏侯曹傳》][3202] | [JSON](30k_jzz_tpd_AE.json) |
| `AF` | 曹皚 | [《三國志・諸夏侯曹傳》][3202] | [JSON](30k_jzz_tpd_AF.json) |
| `B` | 曹彬 | [《三國志・諸夏侯曹傳》][3202] | [JSON](30k_jzz_tpd_B.json) |

</details>

<details><summary><code>315_3d4_416</code> 任旐（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 任旐 | [《三國志・徐胡二王傳》][3223] | [JSON](315_3d4_416.json) |
| `A` | 任嘏 | [《三國志・徐胡二王傳》][3223] | [JSON](315_3d4_416_A.json) |

</details>

<details><summary><code>318_d06_496</code> 黃祖（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 黃祖 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][3303] | [JSON](318_d06_496.json) |
| `A` | 黃射 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][3309] | [JSON](318_d06_496_A.json) |

</details>

<details><summary><code>326_faf_cd3</code> 王羲之（8 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王羲之 | [《晉書・王羲之》][689] | [JSON](326_faf_cd3.json) |
| `*A` | 王靜之 | [《宋書・良吏》][3824] | [JSON](326_faf_cd3_%2AA.json) |
| `*AA` | 王悅之（字少明，宋書作悅） | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1578]、[《宋書・良吏》][3824] | [JSON](326_faf_cd3_%2AAA.json) |
| `A` | 王玄之 | [《晉書・王羲之》][689]、[《晉書・王羲之》][690] | [JSON](326_faf_cd3_A.json) |
| `B` | 王徽之 | [《晉書・王羲之》][689] | [JSON](326_faf_cd3_B.json) |
| `BA` | 王楨之 | [《晉書・王羲之》][689] | [JSON](326_faf_cd3_BA.json) |
| `C` | 王操之 | [《晉書・王羲之》][689] | [JSON](326_faf_cd3_C.json) |
| `D` | 王肅之 | [《世說新語・排調》][3549] | [JSON](326_faf_cd3_D.json) |

</details>

<details><summary><code>344_68f_98e</code> 郭嘉（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 郭嘉 | [《三國志・二荀賈傳》][3204] | [JSON](344_68f_98e.json) |
| `A` | 郭奕（字伯益，郭嘉子） | [《三國志・徐胡二王傳》][3223] | [JSON](344_68f_98e_A.json) |

</details>

<details><summary><code>36u_j3u_i3z</code> 陸瑁（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陸瑁 | [《三國志・虞陸張駱陸吾朱傳》][3323] | [JSON](36u_j3u_i3z.json) |
| `A` | 陸喜 | [《晉書・陸機 陸雲》][413] | [JSON](36u_j3u_i3z_A.json) |

</details>

<details><summary><code>37j_16p_7n8</code> 曹參（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 曹參 | [《史記・曹相國世家》][3410] | [JSON](37j_16p_7n8.json) |
| `A` | 窋 | [《史記・曹相國世家》][3410] | [JSON](37j_16p_7n8_A.json) |
| `AA` | 奇 | [《史記・曹相國世家》][3410] | [JSON](37j_16p_7n8_AA.json) |
| `AAA` | 時 | [《史記・曹相國世家》][3410] | [JSON](37j_16p_7n8_AAA.json) |
| `AAAA` | 襄 | [《史記・衛將軍驃騎列傳》][3467] | [JSON](37j_16p_7n8_AAAA.json) |
| `AAAAA` | 宗 | [《史記・曹相國世家》][3410] | [JSON](37j_16p_7n8_AAAAA.json) |

</details>

<details><summary><code>3b9_b07_bdb</code> 馮紞（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 馮紞 | [《晉書・王沈 荀顗 荀勖 馮紞》][299] | [JSON](3b9_b07_bdb.json) |
| `A` | 播（馮紞子） | [《晉書・王沈 荀顗 荀勖 馮紞》][299] | [JSON](3b9_b07_bdb_A.json) |
| `B` | 熊（馮紞子） | [《晉書・王沈 荀顗 荀勖 馮紞》][299] | [JSON](3b9_b07_bdb_B.json) |

</details>

<details><summary><code>3bh_k4m_fg4</code> 宋太祖義隆（9 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 宋太祖義隆 | [《宋書・王華 王曇首 殷景仁 沈演之》][3759] | [JSON](3bh_k4m_fg4.json) |
| `A` | 東陽獻公主 | [《南史・后妃上》][1437]、[《南史・顏延之　沈懷文　周朗》][1744]、[《宋書・后妃》][3594]、[《宋書・徐湛之 江湛 王僧綽》][3775] | [JSON](3bh_k4m_fg4_A.json) |
| `B` | 劉英媛（臨川長公主） | [《南史・王誕　王華　王惠　王彧》][1560]、[《宋書・后妃》][3589] | [JSON](3bh_k4m_fg4_B.json) |
| `C` | 長城公主（宋文帝第五女，謝緯妻） | [《宋書・庾悅 王誕 謝景仁 袁湛 褚叔度》][3732] | [JSON](3bh_k4m_fg4_C.json) |
| `D` | 琅邪貞長公主（宋文帝女，褚曖妻） | [《南史・褚裕之》][1632]、[《南史・褚裕之》][1633]、[《宋書・庾悅 王誕 謝景仁 袁湛 褚叔度》][3722]、[《宋書・庾悅 王誕 謝景仁 袁湛 褚叔度》][3724] | [JSON](3bh_k4m_fg4_D.json) |
| `E` | 劉休祐（晉平剌王） | [《南史・殷孝祖　劉勔》][1902]、[《南史・孝義上》][3090] | [JSON](3bh_k4m_fg4_E.json) |
| `F` | 劉英媚（新蔡公主） | [《南史・后妃上》][1409]、[《宋書・后妃》][3580] | [JSON](3bh_k4m_fg4_F.json) |
| `G` | 海鹽公主（宋文帝第四女，趙倩妻） | — | [JSON](3bh_k4m_fg4_G.json) |
| `H` | 尋陽公主（宋文帝女，郗徽母） | [《梁書・皇后》][1023] | [JSON](3bh_k4m_fg4_H.json) |

</details>

<details><summary><code>3c9_d1d_870</code> 王謐（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王謐 | [《晉書・王導》][563] | [JSON](3c9_d1d_870.json) |
| `*A` | 王履（王謐孫，王球兄子） | [《南史・王誕　王華　王惠　王彧》][1552] | [JSON](3c9_d1d_870_%2AA.json) |
| `A` | 王瓘 | [《晉書・王導》][563] | [JSON](3c9_d1d_870_A.json) |
| `B` | 王球 | [《南史・王誕　王華　王惠　王彧》][1552] | [JSON](3c9_d1d_870_B.json) |
| `C` | 王琇 | [《晉書・王導》][563] | [JSON](3c9_d1d_870_C.json) |

</details>

<details><summary><code>3da_52a_025</code> 魯淑（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 魯淑 | [《晉書・王渾 王濬 唐彬》][317] | [JSON](3da_52a_025.json) |
| `A` | 魯睦 | [《三國志・周瑜魯肅呂蒙傳》][3294] | [JSON](3da_52a_025_A.json) |

</details>

<details><summary><code>3ea_uzt_2n2</code> 何准（15 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 何准 | [《晉書・外戚》][855]、[《晉書・外戚》][857] | [JSON](3ea_uzt_2n2.json) |
| `A` | 何法倪 | [《晉書・后妃下》][206] | [JSON](3ea_uzt_2n2_A.json) |
| `B` | 何澄（字季玄，何准子） | [《晉書・外戚》][855]、[《晉書・外戚》][857] | [JSON](3ea_uzt_2n2_B.json) |
| `BA` | 何融（晉元熙大司農，何澄次子） | [《晉書・外戚》][855]、[《晉書・外戚》][857]、[《宋書・后妃》][3580]、[《宋書・后妃》][3581] | [JSON](3ea_uzt_2n2_BA.json) |
| `BA*A` | 何瑀（字稚玉，何融孫） | [《南史・后妃上》][1409] | [JSON](3ea_uzt_2n2_BA%2AA.json) |
| `BA*AA` | 何令婉（宋前廢帝獻皇后） | [《南史・后妃上》][1409]、[《宋書・后妃》][3580] | [JSON](3ea_uzt_2n2_BA%2AAA.json) |
| `BA*AB` | 何邁（何瑀子，新蔡公主夫） | [《宋書・后妃》][3580] | [JSON](3ea_uzt_2n2_BA%2AAB.json) |
| `BA*ABA` | 何曼倩（何邁子） | [《宋書・后妃》][3580] | [JSON](3ea_uzt_2n2_BA%2AABA.json) |
| `BB` | 何籍（何澄長子） | [《晉書・外戚》][855]、[《晉書・外戚》][857] | [JSON](3ea_uzt_2n2_BB.json) |
| `C` | 何放（何准子，繼何充） | [《晉書・外戚》][855]、[《晉書・外戚》][857] | [JSON](3ea_uzt_2n2_C.json) |
| `D` | 何惔（何准子） | [《晉書・外戚》][857] | [JSON](3ea_uzt_2n2_D.json) |
| `DA` | 何叔度（何惔子） | [《宋書・王敬弘 何尚之》][3767] | [JSON](3ea_uzt_2n2_DA.json) |
| `DAA` | 何佟之（何昌宇父） | [《南齊書・江斆 何昌㝢 謝𤅢 王思遠》][1306]、[《南齊書・江斆 何昌㝢 謝𤅢 王思遠》][1307]、[《南史・何尚之》][1665]、[《南史・何尚之》][1666] | [JSON](3ea_uzt_2n2_DAA.json) |
| `DAAA` | 何昌宇（字儼望） | [《南齊書・江斆 何昌㝢 謝𤅢 王思遠》][1306]、[《南史・何尚之》][1665] | [JSON](3ea_uzt_2n2_DAAA.json) |
| `DB` | 何元度（何惔子） | [《晉書・外戚》][856]、[《晉書・外戚》][857] | [JSON](3ea_uzt_2n2_DB.json) |

</details>

<details><summary><code>3eu_ixs_h1w</code> 霸先〔新唐陳氏序〕（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 霸先〔新唐陳氏序〕 | [《南史・杜僧明　周文育　侯瑱　侯安都　歐陽頠　黃法𣰰　淳于量　章昭達　吳明徹》][2675] | [JSON](3eu_ixs_h1w.json) |
| `A` | 永世公主（陳高祖長女，《南史》作永嗣） | [《南史・袁湛》][1614] | [JSON](3eu_ixs_h1w_A.json) |
| `B` | 陳昌（衡陽獻王，字敬業） | [《陳書・列傳第八: 衡陽獻王昌 南康愍王曇朗》][41] | [JSON](3eu_ixs_h1w_B.json) |
| `C` | 會稽穆公主（陳武帝女、沈婺華母） | [《陳書・皇后》][29]、[《陳書・列傳第十七: 沈君理 王瑒 陸繕》][68]、[《陳書・列傳第十七: 沈君理 王瑒 陸繕》][69]、[《南史・后妃下》][1449]、[《南史・趙知禮　蔡景歷　宗元饒　韓子高　華皎　劉師知　謝岐　毛喜　沈君理　陸山才》][2755] | [JSON](3eu_ixs_h1w_C.json) |

</details>

<details><summary><code>3fq_v2q_2xv</code> 屈晃（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 屈晃 | [《三國志・吳主五子傳》][3337] | [JSON](3fq_v2q_2xv.json) |
| `A` | 屈緒 | [《三國志・吳主五子傳》][3337] | [JSON](3fq_v2q_2xv_A.json) |

</details>

<details><summary><code>3hi_dur_mak</code> 徐陵〔吳太末，字元大〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 徐陵〔吳太末，字元大〕 | [《三國志・虞陸張駱陸吾朱傳》][3327] | [JSON](3hi_dur_mak.json) |
| `A` | 徐平〔徐陵子，字伯先〕 | [《三國志・虞陸張駱陸吾朱傳》][3327] | [JSON](3hi_dur_mak_A.json) |

</details>

<details><summary><code>3iw_d6v_459</code> 蔡大同（蔡景歷父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蔡大同（蔡景歷父） | [《陳書・列傳第十: 趙知禮 蔡景歷 劉師知 謝岐》][51]、[《南史・趙知禮　蔡景歷　宗元饒　韓子高　華皎　劉師知　謝岐　毛喜　沈君理　陸山才》][2734] | [JSON](3iw_d6v_459.json) |
| `A` | 蔡景歷（字茂世，南史作蔡景曆） | [《南史・趙知禮　蔡景歷　宗元饒　韓子高　華皎　劉師知　謝岐　毛喜　沈君理　陸山才》][2736] | [JSON](3iw_d6v_459_A.json) |

</details>

<details><summary><code>3jf_ce1_jy2</code> 昆莫父（未名）（大宛列傳候選）（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 昆莫父（未名） | [《史記・大宛列傳》][3479] | [JSON](3jf_ce1_jy2.json) |
| `A` | 昆莫 | [《史記・大宛列傳》][3479] | [JSON](3jf_ce1_jy2_A.json) |
| `AA` | 大祿 | [《史記・大宛列傳》][3479] | [JSON](3jf_ce1_jy2_AA.json) |
| `AB` | 大祿兄（未名太子） | [《史記・大宛列傳》][3479] | [JSON](3jf_ce1_jy2_AB.json) |
| `ABA` | 岑娶 | [《史記・大宛列傳》][3479] | [JSON](3jf_ce1_jy2_ABA.json) |

</details>

<details><summary><code>3qs_nqa_ioa</code> 混〔靖父；武原令〕（15 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 混〔靖父；武原令〕 | [《宋書・武帝上》][3564] | [JSON](3qs_nqa_ioa.json) |
| `A` | 靖〔翹父；東安太守〕 | [《宋書・武帝上》][3564] | [JSON](3qs_nqa_ioa_A.json) |
| `AA` | 翹〔孝皇帝；高祖之父〕 | [《宋書・后妃》][3586] | [JSON](3qs_nqa_ioa_AA.json) |
| `AAA` | 宋高祖裕 | [《魏書・崔浩》][3875] | [JSON](3qs_nqa_ioa_AAA.json) |
| `AAAA` | 劉榮男（吳興長公主） | [《南史・王誕　王華　王惠　王彧》][1538]、[《南史・王誕　王華　王惠　王彧》][1537]、[《宋書・后妃》][3589] | [JSON](3qs_nqa_ioa_AAAA.json) |
| `AAAB` | 宋新安公主（劉裕第五女） | [《南史・王誕　王華　王惠　王彧》][1558] | [JSON](3qs_nqa_ioa_AAAB.json) |
| `AAAC` | 劉欣男（豫章康長公主，南史作次男） | [《南史・后妃上》][1409]、[《宋書・后妃》][3580] | [JSON](3qs_nqa_ioa_AAAC.json) |
| `AAB` | 道憐 | [《南史・循吏》][2809] | [JSON](3qs_nqa_ioa_AAB.json) |
| `AABA` | 劉義融（桂陽恭侯） | [《南史・宋宗室及諸王上》][1458]、[《宋書・宗室》][3720] | [JSON](3qs_nqa_ioa_AABA.json) |
| `AABAA` | 劉覬（桂陽孝侯） | [《南史・宋宗室及諸王上》][1458] | [JSON](3qs_nqa_ioa_AABAA.json) |
| `AABAB` | 劉襲（字茂德，臨澧忠侯） | [《南史・宋宗室及諸王上》][1458]、[《宋書・武三王》][3753] | [JSON](3qs_nqa_ioa_AABAB.json) |
| `AABABA` | 劉晃（宋宗室） | [《南史・后妃上》][1431]、[《南史・后妃上》][1432]、[《南史・宋宗室及諸王上》][1458]、[《宋書・后妃》][3590] | [JSON](3qs_nqa_ioa_AABABA.json) |
| `AABB` | 劉義宗（新渝惠侯，字伯奴） | [《宋書・宗室》][3721] | [JSON](3qs_nqa_ioa_AABB.json) |
| `AABBA` | 劉遐（字彦道，吳郡太守） | [《南史・張裕》][1684]、[《宋書・宗室》][3721] | [JSON](3qs_nqa_ioa_AABBA.json) |
| `AAC` | 臨川王道規 | [《晉書・叛臣二》][977] | [JSON](3qs_nqa_ioa_AAC.json) |

</details>

<details><summary><code>3te_z66_d5a</code> 張敖（外戚世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張敖 | [《史記・外戚世家》][3405] | [JSON](3te_z66_d5a.json) |
| `A` | 孝惠皇后 | [《史記・外戚世家》][3405] | [JSON](3te_z66_d5a_A.json) |

</details>

<details><summary><code>3tg_h3n_iou</code> 樂玄（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 樂玄 | [《南齊書・王琨 張岱 褚炫 何戢 王延之 阮韜》][1234]、[《南史・王誕　王華　王惠　王彧》][1547] | [JSON](3tg_h3n_iou.json) |
| `A` | 樂玄女〔王懌妻〕 | — | [JSON](3tg_h3n_iou_A.json) |

</details>

<details><summary><code>3tt_4ey_uti</code> 袁湛（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 袁湛 | [《南史・袁湛》][1619] | [JSON](3tt_4ey_uti.json) |
| `A` | 袁齊媯 | [《南史・后妃上》][1437]、[《宋書・后妃》][3594] | [JSON](3tt_4ey_uti_A.json) |

</details>

<details><summary><code>3tw_nq2_gyn</code> 霍去病（外戚世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 霍去病 | [《史記・衛將軍驃騎列傳》][3467] | [JSON](3tw_nq2_gyn.json) |
| `A` | 嬗 | [《史記・衛將軍驃騎列傳》][3467] | [JSON](3tw_nq2_gyn_A.json) |

</details>

<details><summary><code>3ut_u0d_j6w</code> 孟珩（孟懷玉高祖）（9 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孟珩（孟懷玉高祖） | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][3634]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][3636] | [JSON](3ut_u0d_j6w.json) |
| `*A` | 孟淵（孟懷玉祖） | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][3634]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][3636] | [JSON](3ut_u0d_j6w_%2AA.json) |
| `*AA` | 孟綽（孟懷玉父） | [《南史・袁湛》][1608]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][3634]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][3636]、[《宋書・庾悅 王誕 謝景仁 袁湛 褚叔度》][3733] | [JSON](3ut_u0d_j6w_%2AAA.json) |
| `*AAA` | 孟龍符（孟懷玉弟） | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][3638] | [JSON](3ut_u0d_j6w_%2AAAA.json) |
| `*AAB` | 孟仙客（孟懷玉弟） | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][3634] | [JSON](3ut_u0d_j6w_%2AAAB.json) |
| `*AABA` | 孟微生（孟仙客子） | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][3634] | [JSON](3ut_u0d_j6w_%2AAABA.json) |
| `*AABAA` | 孟係祖（孟微生子） | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][3640] | [JSON](3ut_u0d_j6w_%2AAABAA.json) |
| `*AABB` | 孟彥祖（孟微生弟） | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][3634]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][3635] | [JSON](3ut_u0d_j6w_%2AAABB.json) |
| `*AABBA` | 孟佛護（孟彥祖子） | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][3634]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][3635] | [JSON](3ut_u0d_j6w_%2AAABBA.json) |

</details>

<details><summary><code>3xx_gdy_or6</code> 裴〔周浚父〕等兩支（共同父未名；編輯接合）（15 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `A` | 裴〔周浚父〕 | [《晉書・周浚 成公簡 苟晞 華軼 劉喬》][513] | [JSON](3xx_gdy_or6_A.json) |
| `AA` | 周浚 | [《晉書・周浚 成公簡 苟晞 華軼 劉喬》][513] | [JSON](3xx_gdy_or6_AA.json) |
| `AAA` | 周顗 | [《晉書・劉隗 刁協 戴若思 周顗》][608] | [JSON](3xx_gdy_or6_AAA.json) |
| `AAAA` | 周閔 | [《晉書・劉隗 刁協 戴若思 周顗》][608] | [JSON](3xx_gdy_or6_AAAA.json) |
| `AAAB` | 周恬 | [《晉書・劉隗 刁協 戴若思 周顗》][608] | [JSON](3xx_gdy_or6_AAAB.json) |
| `AAAC` | 周頤 | [《晉書・劉隗 刁協 戴若思 周顗》][608] | [JSON](3xx_gdy_or6_AAAC.json) |
| `AAACA` | 周琳 | [《晉書・劉隗 刁協 戴若思 周顗》][608] | [JSON](3xx_gdy_or6_AAACA.json) |
| `AAACAA` | 周文 | [《晉書・劉隗 刁協 戴若思 周顗》][608] | [JSON](3xx_gdy_or6_AAACAA.json) |
| `AAB` | 周嵩 | [《晉書・周浚 成公簡 苟晞 華軼 劉喬》][513] | [JSON](3xx_gdy_or6_AAB.json) |
| `AABA` | 王應之嫂〔嵩之女，未名〕 | [《晉書・周浚 成公簡 苟晞 華軼 劉喬》][513] | [JSON](3xx_gdy_or6_AABA.json) |
| `AAC` | 周謨 | [《晉書・周浚 成公簡 苟晞 華軼 劉喬》][513] | [JSON](3xx_gdy_or6_AAC.json) |
| `B` | 蕤〔周馥父〕 | [《晉書・周浚 成公簡 苟晞 華軼 劉喬》][513] | [JSON](3xx_gdy_or6_B.json) |
| `BA` | 周馥 | [《晉書・周浚 成公簡 苟晞 華軼 劉喬》][513] | [JSON](3xx_gdy_or6_BA.json) |
| `BAA` | 密〔周馥子〕 | [《晉書・周浚 成公簡 苟晞 華軼 劉喬》][513] | [JSON](3xx_gdy_or6_BAA.json) |
| `BAB` | 周矯 | [《晉書・周浚 成公簡 苟晞 華軼 劉喬》][513] | [JSON](3xx_gdy_or6_BAB.json) |

</details>

<details><summary><code>408_ce3_5d8</code> 沈慶之（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 沈慶之 | [《南史・沈慶之　宗愨》][1844] | [JSON](408_ce3_5d8.json) |
| `A` | 沈文季 | [《南齊書・徐孝嗣 沈文季》][1315] | [JSON](408_ce3_5d8_A.json) |

</details>

<details><summary><code>40p_eb9_ggr</code> 陸抗〔字幼節〕（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陸抗〔字幼節〕 | [《三國志・陸遜傳》][3331] | [JSON](40p_eb9_ggr.json) |
| `A` | 陸景 | [《三國志・陸遜傳》][3331] | [JSON](40p_eb9_ggr_A.json) |
| `B` | 陸晏 | [《三國志・陸遜傳》][3331] | [JSON](40p_eb9_ggr_B.json) |
| `C` | 陸玄 | [《三國志・陸遜傳》][3331] | [JSON](40p_eb9_ggr_C.json) |
| `D` | 陸雲 | [《晉書・陸機 陸雲》][414] | [JSON](40p_eb9_ggr_D.json) |

</details>

<details><summary><code>418_c91_b6b</code> 華廙（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 華廙 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][334] | [JSON](418_c91_b6b.json) |
| `A` | 華混〔字敬倫，裴注作昆〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][334] | [JSON](418_c91_b6b_A.json) |
| `AA` | 華陶〔鞏令〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][334] | [JSON](418_c91_b6b_AA.json) |

</details>

<details><summary><code>42z_cse_1ka</code> 熊良夫（楚宣王）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 熊良夫（楚宣王） | [《史記・楚世家》][3396] | [JSON](42z_cse_1ka.json) |
| `A` | 熊商（楚威王） | [《史記・楚世家》][3396] | [JSON](42z_cse_1ka_A.json) |

</details>

<details><summary><code>46a_tvp_dq9</code> 秦獻公（魏世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 秦獻公 | [《史記・魏世家》][3400] | [JSON](46a_tvp_dq9.json) |
| `A` | 秦孝公 | [《史記・魏世家》][3400] | [JSON](46a_tvp_dq9_A.json) |

</details>

<details><summary><code>46f_80m_2y8</code> 錢仲方（陳武帝元配父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 錢仲方（陳武帝元配父） | [《陳書・皇后》][31] | [JSON](46f_80m_2y8.json) |
| `A` | 錢氏（錢仲方女、陳武帝元配） | [《陳書・皇后》][34]、[《南史・后妃下》][1456] | [JSON](46f_80m_2y8_A.json) |

</details>

<details><summary><code>47p_kjh_ez7</code> 齊太祖道成（8 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 齊太祖道成 | [《南史・荀伯玉　崔祖思　蘇侃　虞悰　胡諧之　虞玩之　劉休　江祏》][2085] | [JSON](47p_kjh_ez7.json) |
| `A` | 臨海長公主（齊高帝女） | [《南史・王曇首》][1516] | [JSON](47p_kjh_ez7_A.json) |
| `B` | 江夏王鋒 | [《南史・齊高帝諸子下》][1968] | [JSON](47p_kjh_ez7_B.json) |
| `C` | 蕭映（臨川獻王，字宣光） | [《南史・齊高帝諸子上》][1954]、[《南史・齊高帝諸子下》][1979] | [JSON](47p_kjh_ez7_C.json) |
| `D` | 蕭鉉（齊河東王，字宣胤） | [《南史・齊高帝諸子下》][1977] | [JSON](47p_kjh_ez7_D.json) |
| `E` | 蕭暠（安成恭王，字宣曜） | [《南齊書・高祖十二王》][1244] | [JSON](47p_kjh_ez7_E.json) |
| `F` | 蕭鏗（字宣嚴，宜都王） | [《南史・齊高帝諸子下》][1972] | [JSON](47p_kjh_ez7_F.json) |
| `G` | 蕭鈞（字宣禮，衡陽王） | [《南史・齊宗室》][1933] | [JSON](47p_kjh_ez7_G.json) |

</details>

<details><summary><code>49g_7az_e4i</code> 李斯（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李斯 | [《史記・李斯列傳》][3443] | [JSON](49g_7az_e4i.json) |
| `A` | 李由 | [《史記・李斯列傳》][3443] | [JSON](49g_7az_e4i_A.json) |
| `B` | 李斯中子未名 | [《史記・李斯列傳》][3443] | [JSON](49g_7az_e4i_B.json) |

</details>

<details><summary><code>4ag_yml_73x</code> 休（平原劉氏父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 休（平原劉氏父） | [《崔混墓誌・節錄》][87] | [JSON](4ag_yml_73x.json) |
| `A` | 劉氏（崔敬友妻） | [《崔混墓誌・節錄》][87] | [JSON](4ag_yml_73x_A.json) |

</details>

<details><summary><code>4c2_19b_bf4</code> 沈充（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 沈充 | [《晉書・叛臣一》][975] | [JSON](4c2_19b_bf4.json) |
| `A` | 沈勁〔字世堅、沈充子〕 | [《晉書・忠義》][796] | [JSON](4c2_19b_bf4_A.json) |
| `AA` | 沈赤黔（沈勁子，沈叔任父） | [《晉書・忠義》][795]、[《晉書・忠義》][796] | [JSON](4c2_19b_bf4_AA.json) |
| `AAA` | 沈叔任（朱齡石司馬） | [《宋書・王華 王曇首 殷景仁 沈演之》][3757] | [JSON](4c2_19b_bf4_AAA.json) |

</details>

<details><summary><code>4c2_763_efd</code> 謝喻（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 謝喻 | [《晉書・謝尚 謝安》][688] | [JSON](4c2_763_efd.json) |
| `A` | 謝暠 | [《晉書・謝尚 謝安》][688] | [JSON](4c2_763_efd_A.json) |

</details>

<details><summary><code>4ij_7ik_fgy</code> 謝鯤（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 謝鯤 | [《晉書・阮籍 嵇康 向秀 劉伶 謝鯤 胡毋輔之 畢卓 王尼 羊曼 光逸》][383]、[《晉書・謝尚 謝安》][688] | [JSON](4ij_7ik_fgy.json) |
| `A` | 謝尚 | [《晉書・謝尚 謝安》][688] | [JSON](4ij_7ik_fgy_A.json) |

</details>

<details><summary><code>4kt_0ar_aqo</code> 裴壽孫（前軍長史）（11 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 裴壽孫（前軍長史） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][1077]、[《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][1082]、[《南史・韋叡　裴邃》][2400]、[《南史・韋叡　裴邃》][2407]、[《隋書・列傳第31 李諤 鮑宏 裴政 柳莊 源師 郎茂 高構 張虔威 榮毗 陸知命 房彥謙》][3849] | [JSON](4kt_0ar_aqo.json) |
| `A` | 裴仲穆（驍騎將軍） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][1077]、[《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][1082]、[《南齊書・劉懷珍 李安民 王玄載》][1212]、[《南史・韋叡　裴邃》][2400]、[《南史・韋叡　裴邃》][2407] | [JSON](4kt_0ar_aqo_A.json) |
| `AA` | 裴髦（中散大夫） | [《陳書・列傳第十九: 裴忌 孫瑒》][73]、[《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][1078]、[《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][1082]、[《南史・韋叡　裴邃》][2402] | [JSON](4kt_0ar_aqo_AA.json) |
| `AAA` | 裴之高（字如山） | [《南史・韋叡　裴邃》][2402] | [JSON](4kt_0ar_aqo_AAA.json) |
| `AAAA` | 裴畿（裴之高子，太子右衛率） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][1078] | [JSON](4kt_0ar_aqo_AAAA.json) |
| `AAB` | 裴之平（字如原，裴之高第五弟） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][1081]、[《南史・韋叡　裴邃》][2405]、[《南史・韋叡　裴邃》][2409] | [JSON](4kt_0ar_aqo_AAB.json) |
| `AABA` | 裴忌（字無畏，裴之平子） | [《南史・韋叡　裴邃》][2399] | [JSON](4kt_0ar_aqo_AABA.json) |
| `AABAA` | 裴蘊（裴忌子，隋民部侍郎） | [《隋書・列傳第32 虞世基 裴蘊 裴矩》][3850] | [JSON](4kt_0ar_aqo_AABAA.json) |
| `AAC` | 裴之悌（裴之高第六弟） | [《南史・韋叡　裴邃》][2406]、[《南史・韋叡　裴邃》][2410] | [JSON](4kt_0ar_aqo_AAC.json) |
| `AAD` | 裴之橫（字如岳，裴之高弟） | [《南史・韋叡　裴邃》][2403] | [JSON](4kt_0ar_aqo_AAD.json) |
| `AADA` | 裴鳳寶（裴之橫子） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][1079]、[《南史・韋叡　裴邃》][2403] | [JSON](4kt_0ar_aqo_AADA.json) |

</details>

<details><summary><code>4lk_u7e_70b</code> 陳羽（陳寶應父，晉安候官人）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陳羽（陳寶應父，晉安候官人） | [《陳書・列傳第二十九: 熊曇朗 周迪 留異 陳寶應》][83] | [JSON](4lk_u7e_70b.json) |
| `A` | 陳寶應（晉安候官人，陳羽子） | [《南史・沈炯　虞荔　傅縡　顧野王　姚察》][2781] | [JSON](4lk_u7e_70b_A.json) |

</details>

<details><summary><code>4mr_j4p_k5h</code> 到洽（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 到洽 | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][1065] | [JSON](4mr_j4p_k5h.json) |
| `A` | 到仲舉（陳尚書僕射，字德言） | [《南史・王懿　到彥之　垣護之　張興世》][1592] | [JSON](4mr_j4p_k5h_A.json) |
| `B` | 到伯淮（到洽子） | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][1065] | [JSON](4mr_j4p_k5h_B.json) |

</details>

<details><summary><code>4qr_wrk_3vd</code> 庾琛（32 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 庾琛 | [《晉書・庾亮》][635] | [JSON](4qr_wrk_3vd.json) |
| `A` | 庾文君 | [《晉書・后妃下》][217] | [JSON](4qr_wrk_3vd_A.json) |
| `B` | 庾亮 | [《晉書・庾亮》][635] | [JSON](4qr_wrk_3vd_B.json) |
| `BA` | 庾彬 | [《晉書・庾亮》][635] | [JSON](4qr_wrk_3vd_BA.json) |
| `BB` | 庾羲 | [《晉書・庾亮》][635] | [JSON](4qr_wrk_3vd_BB.json) |
| `BBA` | 庾准 | [《晉書・庾亮》][635] | [JSON](4qr_wrk_3vd_BBA.json) |
| `BBAA` | 庾悅 | [《南史・劉湛　庾悅　顧琛　顧覬之》][1784] | [JSON](4qr_wrk_3vd_BBAA.json) |
| `BBB` | 庾楷 | [《晉書・叛臣二》][977] | [JSON](4qr_wrk_3vd_BBB.json) |
| `BC` | 庾龢 | [《晉書・庾亮》][635] | [JSON](4qr_wrk_3vd_BC.json) |
| `BCA` | 庾恆 | [《晉書・武十三王 元四王 簡文三子》][537]、[《晉書・庾亮》][635] | [JSON](4qr_wrk_3vd_BCA.json) |
| `C` | 庾懌 | [《晉書・庾亮》][634] | [JSON](4qr_wrk_3vd_C.json) |
| `CA` | 庾統 | [《晉書・庾亮》][634] | [JSON](4qr_wrk_3vd_CA.json) |
| `CAA` | 庾玄之 | [《晉書・庾亮》][634] | [JSON](4qr_wrk_3vd_CAA.json) |
| `D` | 庾冰 | [《晉書・庾亮》][634] | [JSON](4qr_wrk_3vd_D.json) |
| `DA` | 庾希 | [《晉書・庾亮》][634] | [JSON](4qr_wrk_3vd_DA.json) |
| `DAA` | 庾攸之 | [《晉書・庾亮》][634] | [JSON](4qr_wrk_3vd_DAA.json) |
| `DB` | 庾襲 | [《晉書・庾亮》][634] | [JSON](4qr_wrk_3vd_DB.json) |
| `DC` | 庾友 | [《晉書・庾亮》][634] | [JSON](4qr_wrk_3vd_DC.json) |
| `DCA` | 庾叔宣 | [《晉書・庾亮》][634] | [JSON](4qr_wrk_3vd_DCA.json) |
| `DD` | 庾蘊 | [《晉書・庾亮》][634] | [JSON](4qr_wrk_3vd_DD.json) |
| `DDA` | 庾廓之 | [《晉書・庾亮》][634] | [JSON](4qr_wrk_3vd_DDA.json) |
| `DDB` | 庾廓（宋書原稱） | [《南史・劉湛　庾悅　顧琛　顧覬之》][1782]、[《宋書・張茂度 庾登之 謝方明 江夷》][3738] | [JSON](4qr_wrk_3vd_DDB.json) |
| `DDBA` | 庾登之 | [《宋書・張茂度 庾登之 謝方明 江夷》][3738] | [JSON](4qr_wrk_3vd_DDBA.json) |
| `DDBAA` | 庾沖遠 | [《南史・劉湛　庾悅　顧琛　顧覬之》][1787]、[《宋書・后妃》][3589]、[《宋書・張茂度 庾登之 謝方明 江夷》][3738] | [JSON](4qr_wrk_3vd_DDBAA.json) |
| `DDBB` | 庾炳之 | [《宋書・張茂度 庾登之 謝方明 江夷》][3738] | [JSON](4qr_wrk_3vd_DDBB.json) |
| `DDBBA` | 庾季遠 | [《宋書・張茂度 庾登之 謝方明 江夷》][3738] | [JSON](4qr_wrk_3vd_DDBBA.json) |
| `DDBBB` | 庾弘遠 | [《南史・劉湛　庾悅　顧琛　顧覬之》][1783] | [JSON](4qr_wrk_3vd_DDBBB.json) |
| `DE` | 庾倩 | [《晉書・庾亮》][634] | [JSON](4qr_wrk_3vd_DE.json) |
| `DF` | 庾邈 | [《晉書・庾亮》][634] | [JSON](4qr_wrk_3vd_DF.json) |
| `DG` | 庾柔 | [《晉書・庾亮》][634] | [JSON](4qr_wrk_3vd_DG.json) |
| `E` | 庾條 | [《晉書・庾亮》][634] | [JSON](4qr_wrk_3vd_E.json) |
| `F` | 庾翼 | [《晉書・庾亮》][636] | [JSON](4qr_wrk_3vd_F.json) |

</details>

<details><summary><code>4qw_13i_jn6</code> 韋曜〔本名昭〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 韋曜〔本名昭〕 | [《三國志・王樓賀韋華傳》][3373] | [JSON](4qw_13i_jn6.json) |
| `A` | 韋隆（韋曜子，有文學） | [《三國志・王樓賀韋華傳》][3373] | [JSON](4qw_13i_jn6_A.json) |

</details>

<details><summary><code>4w5_b4e_vf5</code> 王翁孺（14 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王翁孺 | [《漢書・元后傳》][119] | [JSON](4w5_b4e_vf5.json) |
| `A` | 王禁 | [《漢書・元后傳》][119] | [JSON](4w5_b4e_vf5_A.json) |
| `AA` | 君俠 | [《漢書・元后傳》][119] | [JSON](4w5_b4e_vf5_AA.json) |
| `AB` | 政君 | [《漢書・元后傳》][119] | [JSON](4w5_b4e_vf5_AB.json) |
| `AC` | 君力 | [《漢書・元后傳》][119] | [JSON](4w5_b4e_vf5_AC.json) |
| `AD` | 君弟 | [《漢書・元后傳》][119] | [JSON](4w5_b4e_vf5_AD.json) |
| `AE` | 鳳 | [《漢書・元后傳》][119] | [JSON](4w5_b4e_vf5_AE.json) |
| `AF` | 曼 | [《漢書・元后傳》][119] | [JSON](4w5_b4e_vf5_AF.json) |
| `AG` | 譚 | [《漢書・元后傳》][119] | [JSON](4w5_b4e_vf5_AG.json) |
| `AH` | 崇 | [《漢書・元后傳》][119] | [JSON](4w5_b4e_vf5_AH.json) |
| `AI` | 商 | [《漢書・元后傳》][119] | [JSON](4w5_b4e_vf5_AI.json) |
| `AJ` | 立 | [《漢書・元后傳》][119] | [JSON](4w5_b4e_vf5_AJ.json) |
| `AK` | 根 | [《漢書・元后傳》][119] | [JSON](4w5_b4e_vf5_AK.json) |
| `AL` | 逢時 | [《漢書・元后傳》][119] | [JSON](4w5_b4e_vf5_AL.json) |

</details>

<details><summary><code>4wv_6og_mwb</code> 申無宇（芋尹）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 申無宇（芋尹） | [《史記・楚世家》][3396] | [JSON](4wv_6og_mwb.json) |
| `A` | 申亥（收葬楚靈王者） | [《史記・楚世家》][3396] | [JSON](4wv_6og_mwb_A.json) |

</details>

<details><summary><code>4xe_ms4_pr9</code> 夢者（曹亡敘事未名）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 夢者（曹亡敘事未名） | [《史記・管蔡世家》][3391] | [JSON](4xe_ms4_pr9.json) |
| `A` | 夢者子（未名） | [《史記・管蔡世家》][3391] | [JSON](4xe_ms4_pr9_A.json) |

</details>

<details><summary><code>4xl_1hw_6cg</code> 孫宏（許邁妻父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫宏（許邁妻父） | [《真誥・卷二十》][3902] | [JSON](4xl_1hw_6cg.json) |
| `A` | 孫氏（許邁妻） | [《晉書・王羲之》][689] | [JSON](4xl_1hw_6cg_A.json) |

</details>

<details><summary><code>4yg_ete_09a</code> 柴武（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 柴武 | [《史記・韓信盧綰列傳》][3449] | [JSON](4yg_ete_09a.json) |
| `A` | 奇（柴武子） | [《史記・淮南衡山列傳》][3474] | [JSON](4yg_ete_09a_A.json) |

</details>

<details><summary><code>505_n4y_p39</code> 秦開（匈奴列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 秦開 | [《史記・匈奴列傳》][3466] | [JSON](505_n4y_p39.json) |
| `*A` | 秦舞陽 | [《史記・刺客列傳》][3442] | [JSON](505_n4y_p39_%2AA.json) |

</details>

<details><summary><code>50h_gqe_1p1</code> 具（魯獻公）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 具（魯獻公） | [《史記・魯周公世家》][3389] | [JSON](50h_gqe_1p1.json) |
| `A` | 濞（魯真公） | [《史記・魯周公世家》][3389]、[《史記・三代世表》][3942] | [JSON](50h_gqe_1p1_A.json) |

</details>

<details><summary><code>512_1cd_a4b</code> 諸葛恪（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 諸葛恪 | [《三國志・諸葛滕二孫濮陽傳》][3366] | [JSON](512_1cd_a4b.json) |
| `A` | 諸葛建 | [《三國志・諸葛滕二孫濮陽傳》][3366] | [JSON](512_1cd_a4b_A.json) |
| `B` | 諸葛竦（諸葛恪子、滕胤女婿） | [《三國志・諸葛滕二孫濮陽傳》][3366] | [JSON](512_1cd_a4b_B.json) |
| `C` | 諸葛綽（諸葛恪長子，騎都尉） | [《三國志・諸葛滕二孫濮陽傳》][3366] | [JSON](512_1cd_a4b_C.json) |

</details>

<details><summary><code>572_278_cba</code> 孫仲謀（引古）（14 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫仲謀（引古） | [《三國志・吳主傳》][3231] | [JSON](572_278_cba.json) |
| `A` | 孫和〔字子孝〕 | [《三國志・吳主五子傳》][3337] | [JSON](572_278_cba_A.json) |
| `AA` | 孫德 | [《三國志・吳主五子傳》][3337] | [JSON](572_278_cba_AA.json) |
| `AB` | 孫謙〔孫和子、永安侯〕 | [《三國志・吳主五子傳》][3337] | [JSON](572_278_cba_AB.json) |
| `AC` | 孫俊〔張承外孫、孫和子〕 | [《三國志・吳主五子傳》][3337] | [JSON](572_278_cba_AC.json) |
| `B` | 孫霸〔魯王〕 | [《三國志・吳主五子傳》][3334] | [JSON](572_278_cba_B.json) |
| `BA` | 孫基 | [《三國志・吳主五子傳》][3334] | [JSON](572_278_cba_BA.json) |
| `BB` | 孫壹〔孫霸子，吳志考證疑名字〕 | [《三國志・吳主五子傳》][3334] | [JSON](572_278_cba_BB.json) |
| `C` | 孫登〔吳太子，字子高〕 | [《三國志・吳主五子傳》][3335] | [JSON](572_278_cba_C.json) |
| `CA` | 孫璠 | [《三國志・吳主五子傳》][3335] | [JSON](572_278_cba_CA.json) |
| `CB` | 孫希 | [《三國志・吳主五子傳》][3335] | [JSON](572_278_cba_CB.json) |
| `CC` | 孫英〔孫登子、吳侯〕 | [《三國志・吳主五子傳》][3335] | [JSON](572_278_cba_CC.json) |
| `D` | 孫慮〔建昌侯，字子智〕 | [《三國志・吳主五子傳》][3338] | [JSON](572_278_cba_D.json) |
| `E` | 孫奮〔齊王，字子揚〕 | [《三國志・吳主五子傳》][3336] | [JSON](572_278_cba_E.json) |

</details>

<details><summary><code>573_104_0c1</code> 李崇（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李崇 | [《魏書・刁雍 王慧龍 韓延之 袁式》][3877] | [JSON](573_104_0c1.json) |
| `A` | 李世哲 | [《魏書・刁雍 王慧龍 韓延之 袁式》][3877] | [JSON](573_104_0c1_A.json) |
| `B` | 青肫〔李崇子〕 | [《魏書・刁雍 王慧龍 韓延之 袁式》][3877] | [JSON](573_104_0c1_B.json) |

</details>

<details><summary><code>591_360_8ca</code> 樂廣（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 樂廣 | [《晉書・山濤 王戎 郭舒 樂廣》][322] | [JSON](591_360_8ca.json) |
| `*****A` | 樂藹（字蔚遠） | [《南史・張弘策　庾域　鄭紹叔　呂僧珍　樂藹》][2356] | [JSON](591_360_8ca_%2A%2A%2A%2A%2AA.json) |
| `A` | 樂凱〔字弘緒〕 | [《晉書・山濤 王戎 郭舒 樂廣》][322] | [JSON](591_360_8ca_A.json) |
| `B` | 樂肇〔字弘茂〕 | [《晉書・山濤 王戎 郭舒 樂廣》][322] | [JSON](591_360_8ca_B.json) |
| `C` | 樂謨〔字弘範〕 | [《晉書・山濤 王戎 郭舒 樂廣》][322] | [JSON](591_360_8ca_C.json) |
| `D` | 樂廣女〔成都王妃〕 | [《晉書・山濤 王戎 郭舒 樂廣》][322]、[《世說新語・言語》][3494]、[《資治通鑑・晉紀七》][3912] | [JSON](591_360_8ca_D.json) |
| `E` | 樂廣女〔衛玠妻〕 | [《晉書・衞瓘 張華》][248]、[《晉書・衞瓘 張華》][253]、[《世說新語・言語》][3494] | [JSON](591_360_8ca_E.json) |

</details>

<details><summary><code>59d_72d_924</code> 王雅（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王雅 | [《晉書・顧和 袁瑰 江逌 車胤 殷顗 王雅》][733] | [JSON](59d_72d_924.json) |
| `A` | 王准之（東海，王雅子） | [《晉書・顧和 袁瑰 江逌 車胤 殷顗 王雅》][733]、[《梁書・王僧孺 張率 劉孝綽 王筠》][1105]、[《南史・江淹　任昉　王僧孺》][2432]、[《南史・江淹　任昉　王僧孺》][2433] | [JSON](59d_72d_924_A.json) |
| `AA` | 王延年（王僧孺父） | [《南史・江淹　任昉　王僧孺》][2432]、[《南史・江淹　任昉　王僧孺》][2433] | [JSON](59d_72d_924_AA.json) |
| `AAA` | 王僧孺 | [《南史・江淹　任昉　王僧孺》][2433] | [JSON](59d_72d_924_AAA.json) |

</details>

<details><summary><code>59p_dir_tdq</code> 檀祗（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 檀祗 | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][3651] | [JSON](59p_dir_tdq.json) |
| `A` | 檀獻（檀祗子） | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][3646]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][3648] | [JSON](59p_dir_tdq_A.json) |
| `B` | 檀朗（檀祗次子） | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][3646]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][3647] | [JSON](59p_dir_tdq_B.json) |
| `BA` | 檀宣明（檀朗子） | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][3646]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][3649] | [JSON](59p_dir_tdq_BA.json) |
| `BAA` | 檀逸（檀宣明子） | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][3646]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][3650] | [JSON](59p_dir_tdq_BAA.json) |

</details>

<details><summary><code>5bo_dxd_69k</code> 冉雍父（弟子列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 冉雍父 | [《史記・仲尼弟子列傳》][3423] | [JSON](5bo_dxd_69k.json) |
| `A` | 冉雍 | [《史記・仲尼弟子列傳》][3423] | [JSON](5bo_dxd_69k_A.json) |

</details>

<details><summary><code>5dd_l1c_6g8</code> 衛青（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 衛青 | [《史記・衛將軍驃騎列傳》][3467] | [JSON](5dd_l1c_6g8.json) |
| `A` | 衛青子陰安侯 | [《史記・衛將軍驃騎列傳》][3467] | [JSON](5dd_l1c_6g8_A.json) |
| `B` | 衛青子發干侯 | [《史記・衛將軍驃騎列傳》][3467] | [JSON](5dd_l1c_6g8_B.json) |
| `C` | 衛青子宜春侯（來源候選；預設不接父系） | [《史記・外戚世家》][3405] | [JSON](5dd_l1c_6g8_C.json) |
| `D` | 衛伉 | [《史記・衛將軍驃騎列傳》][3467] | [JSON](5dd_l1c_6g8_D.json) |

</details>

<details><summary><code>5dm_e40_rqh</code> 古公亶父（28 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 古公亶父 | [《史記・周本紀》][3377] | [JSON](5dm_e40_rqh.json) |
| `A` | 仲雍 | [《史記・吳太伯世家》][3387] | [JSON](5dm_e40_rqh_A.json) |
| `AA` | 季簡 | [《史記・吳太伯世家》][3387] | [JSON](5dm_e40_rqh_AA.json) |
| `AAA` | 叔達 | [《史記・吳太伯世家》][3387] | [JSON](5dm_e40_rqh_AAA.json) |
| `AAAA` | 周章（吳君） | [《史記・吳太伯世家》][3387] | [JSON](5dm_e40_rqh_AAAA.json) |
| `AAAAA` | 熊遂 | [《史記・吳太伯世家》][3387] | [JSON](5dm_e40_rqh_AAAAA.json) |
| `AAAAAA` | 柯相 | [《史記・吳太伯世家》][3387] | [JSON](5dm_e40_rqh_AAAAAA.json) |
| `AAAAAAA` | 彊鳩夷 | [《史記・吳太伯世家》][3387] | [JSON](5dm_e40_rqh_AAAAAAA.json) |
| `AAAAAAAA` | 餘橋疑吾 | [《史記・吳太伯世家》][3387] | [JSON](5dm_e40_rqh_AAAAAAAA.json) |
| `AAAAAAAAA` | 柯盧 | [《史記・吳太伯世家》][3387] | [JSON](5dm_e40_rqh_AAAAAAAAA.json) |
| `AAAAAAAAAA` | 周繇 | [《史記・吳太伯世家》][3387] | [JSON](5dm_e40_rqh_AAAAAAAAAA.json) |
| `AAAAAAAAAAA` | 屈羽 | [《史記・吳太伯世家》][3387] | [JSON](5dm_e40_rqh_AAAAAAAAAAA.json) |
| `AAAAAAAAAAAA` | 夷吾（吳君） | [《史記・吳太伯世家》][3387] | [JSON](5dm_e40_rqh_AAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAA` | 禽處 | [《史記・吳太伯世家》][3387] | [JSON](5dm_e40_rqh_AAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAA` | 轉（吳君） | [《史記・吳太伯世家》][3387] | [JSON](5dm_e40_rqh_AAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAA` | 頗髙 | [《史記・吳太伯世家》][3387] | [JSON](5dm_e40_rqh_AAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAA` | 句卑 | [《史記・吳太伯世家》][3387] | [JSON](5dm_e40_rqh_AAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAA` | 去齊 | [《史記・吳太伯世家》][3387] | [JSON](5dm_e40_rqh_AAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAA` | 壽夢 | [《史記・吳太伯世家》][3387] | [JSON](5dm_e40_rqh_AAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAA` | 諸樊 | [《史記・吳太伯世家》][3387] | [JSON](5dm_e40_rqh_AAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAA` | 闔閭 | [《史記・吳太伯世家》][3387] | [JSON](5dm_e40_rqh_AAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAA` | 夫差 | [《史記・越王勾踐世家》][3397] | [JSON](5dm_e40_rqh_AAAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAB` | 餘祭 | [《史記・吳太伯世家》][3387] | [JSON](5dm_e40_rqh_AAAAAAAAAAAAAAAAAAB.json) |
| `AAAAAAAAAAAAAAAAAAC` | 餘眛 | [《史記・吳太伯世家》][3387] | [JSON](5dm_e40_rqh_AAAAAAAAAAAAAAAAAAC.json) |
| `AAAAAAAAAAAAAAAAAACA` | 僚（吳王） | [《史記・吳太伯世家》][3387] | [JSON](5dm_e40_rqh_AAAAAAAAAAAAAAAAAACA.json) |
| `AAAAAAAAAAAAAAAAAAD` | 季札 | [《史記・吳太伯世家》][3387] | [JSON](5dm_e40_rqh_AAAAAAAAAAAAAAAAAAD.json) |
| `B` | 太伯 | [《史記・吳太伯世家》][3387] | [JSON](5dm_e40_rqh_B.json) |
| `C` | 虞仲 | [《史記・周本紀》][3377] | [JSON](5dm_e40_rqh_C.json) |

</details>

<details><summary><code>5if_pf6_zos</code> 郭解父（未名）（游俠列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 郭解父（未名） | [《史記・游俠列傳》][3480] | [JSON](5if_pf6_zos.json) |
| `A` | 郭解 | [《史記・游俠列傳》][3480] | [JSON](5if_pf6_zos_A.json) |

</details>

<details><summary><code>5is_zik_jbp</code> 劉弘〔荊州刺史〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉弘〔荊州刺史〕 | [《晉書・劉弘 陶侃》][566] | [JSON](5is_zik_jbp.json) |
| `A` | 劉璠〔劉弘子〕 | [《晉書・劉弘 陶侃》][566] | [JSON](5is_zik_jbp_A.json) |

</details>

<details><summary><code>5jc_z9b_i2n</code> 柳卓（16 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 柳卓 | [《南史・柳元景》][1878]、[《宋書・柳元景 顏師伯 沈慶之》][3788] | [JSON](5jc_z9b_i2n.json) |
| `A` | 柳恬 | [《南史・柳元景》][1878]、[《宋書・柳元景 顏師伯 沈慶之》][3788] | [JSON](5jc_z9b_i2n_A.json) |
| `AA` | 柳憑 | [《南齊書・柳世隆 張瑰》][1208]、[《南史・柳元景》][1878]、[《宋書・柳元景 顏師伯 沈慶之》][3788] | [JSON](5jc_z9b_i2n_AA.json) |
| `AAA` | 柳叔宗 | [《南齊書・柳世隆 張瑰》][1208] | [JSON](5jc_z9b_i2n_AAA.json) |
| `AAAA` | 柳世隆 | [《南史・柳元景》][1871] | [JSON](5jc_z9b_i2n_AAAA.json) |
| `AAAAA` | 柳惲（字文暢） | [《南史・柳元景》][1880] | [JSON](5jc_z9b_i2n_AAAAA.json) |
| `AAAAAA` | 柳偃（字彥遊） | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][1046]、[《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][1047]、[《南史・柳元景》][1867]、[《南史・柳元景》][1876] | [JSON](5jc_z9b_i2n_AAAAAA.json) |
| `AAAAAAA` | 柳敬言（陳宣帝皇后） | [《南史・陳宗室諸王　　文帝諸子　宣帝諸子　後主諸子》][2611] | [JSON](5jc_z9b_i2n_AAAAAAA.json) |
| `AAAAAAB` | 柳盼（柳敬言弟） | [《陳書・皇后》][27] | [JSON](5jc_z9b_i2n_AAAAAAB.json) |
| `AAB` | 柳元景 | [《南史・柳元景》][1878] | [JSON](5jc_z9b_i2n_AAB.json) |
| `AAC` | 柳僧景（柳元景弟） | [《南史・王鎮惡　朱齡石　毛脩之　傅弘之　朱脩之　王玄謨》][1470]、[《南史・柳元景》][1878]、[《宋書・朱脩之 宗愨 王玄謨》][3784] | [JSON](5jc_z9b_i2n_AAC.json) |
| `AAD` | 柳叔珍（義陽內史） | [《南史・柳元景》][1866] | [JSON](5jc_z9b_i2n_AAD.json) |
| `AADA` | 柳慶遠（字文和） | [《南史・柳元景》][1869] | [JSON](5jc_z9b_i2n_AADA.json) |
| `AADAA` | 柳津（字元舉） | [《南史・柳元景》][1864] | [JSON](5jc_z9b_i2n_AADAA.json) |
| `AADAAA` | 柳仲禮（司州刺史） | [《南史・柳元景》][1882] | [JSON](5jc_z9b_i2n_AADAAA.json) |
| `AADAAB` | 柳敬禮（柳仲禮弟） | [《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][1120] | [JSON](5jc_z9b_i2n_AADAAB.json) |

</details>

<details><summary><code>5km_89r_9jr</code> 元君（衛嗣君弟）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 元君（衛嗣君弟） | [《史記・衛康叔世家》][3393] | [JSON](5km_89r_9jr.json) |
| `A` | 衛君角 | [《史記・衛康叔世家》][3393] | [JSON](5km_89r_9jr_A.json) |

</details>

<details><summary><code>5pw_05i_uhv</code> 平（本文燕昭王）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 平（本文燕昭王） | [《史記・樂毅列傳》][3436] | [JSON](5pw_05i_uhv.json) |
| `A` | 惠王（燕昭王子） | [《史記・樂毅列傳》][3436] | [JSON](5pw_05i_uhv_A.json) |

</details>

<details><summary><code>5ql_hfz_086</code> 房叔安（字子仁）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 房叔安（字子仁） | [《南史・王鎮惡　朱齡石　毛脩之　傅弘之　朱脩之　王玄謨》][1464]、[《南史・王鎮惡　朱齡石　毛脩之　傅弘之　朱脩之　王玄謨》][1468] | [JSON](5ql_hfz_086.json) |
| `A` | 房長瑜（房叔安子） | [《南齊書・王奐 從弟繢 張沖》][1345]、[《南史・王鎮惡　朱齡石　毛脩之　傅弘之　朱脩之　王玄謨》][1462]、[《南史・王鎮惡　朱齡石　毛脩之　傅弘之　朱脩之　王玄謨》][1463]、[《南史・張邵》][1703] | [JSON](5ql_hfz_086_A.json) |

</details>

<details><summary><code>5we_446_pbb</code> 荀永（荀伯玉祖）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 荀永（荀伯玉祖） | [《南齊書・江謐 荀伯玉》][1226]、[《南史・荀伯玉　崔祖思　蘇侃　虞悰　胡諧之　虞玩之　劉休　江祏》][2085] | [JSON](5we_446_pbb.json) |
| `A` | 荀闡之（荀伯玉父） | [《南齊書・江謐 荀伯玉》][1226]、[《南史・荀伯玉　崔祖思　蘇侃　虞悰　胡諧之　虞玩之　劉休　江祏》][2085] | [JSON](5we_446_pbb_A.json) |
| `AA` | 荀伯玉（字弄璋） | [《南史・荀伯玉　崔祖思　蘇侃　虞悰　胡諧之　虞玩之　劉休　江祏》][2085] | [JSON](5we_446_pbb_AA.json) |

</details>

<details><summary><code>5xt_rg8_7zs</code> 項燕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 項燕 | [《史記・秦始皇本紀》][3379]、[《史記・六國年表》][3944] | [JSON](5xt_rg8_7zs.json) |
| `A` | 項梁 | [《史記・項羽本紀》][3380] | [JSON](5xt_rg8_7zs_A.json) |

</details>

<details><summary><code>5ye_fwj_neh</code> 陳文帝蒨（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陳文帝蒨 | [《南史・趙知禮　蔡景歷　宗元饒　韓子高　華皎　劉師知　謝岐　毛喜　沈君理　陸山才》][2741] | [JSON](5ye_fwj_neh.json) |
| `A` | 陳伯山（鄱陽王） | [《南史・陳宗室諸王　　文帝諸子　宣帝諸子　後主諸子》][2585] | [JSON](5ye_fwj_neh_A.json) |
| `B` | 陳伯信（衡陽王） | [《陳書・列傳第八: 衡陽獻王昌 南康愍王曇朗》][46]、[《陳書・列傳第二十二: 世祖九王 高宗二十九王 後主諸子》][80]、[《南史・陳宗室諸王　　文帝諸子　宣帝諸子　後主諸子》][2644] | [JSON](5ye_fwj_neh_B.json) |
| `C` | 陳伯智（永陽王） | [《陳書・列傳第二十二: 世祖九王 高宗二十九王 後主諸子》][80] | [JSON](5ye_fwj_neh_C.json) |
| `D` | 陳伯茂（字鬱之，始興王） | [《南史・陳宗室諸王　　文帝諸子　宣帝諸子　後主諸子》][2579] | [JSON](5ye_fwj_neh_D.json) |
| `E` | 富陽公主（陳文帝女、柳盼妻） | [《陳書・皇后》][27]、[《南史・柳元景》][1867]、[《南史・柳元景》][1868]、[《南史・杜僧明　周文育　侯瑱　侯安都　歐陽頠　黃法𣰰　淳于量　章昭達　吳明徹》][2658] | [JSON](5ye_fwj_neh_E.json) |

</details>

<details><summary><code>603_131_11e</code> 楊駿（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 楊駿 | [《晉書・后妃上》][201]、[《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][484]、[《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][475] | [JSON](603_131_11e.json) |
| `A` | 楊芷〔武悼楊皇后〕 | [《晉書・后妃上》][201] | [JSON](603_131_11e_A.json) |

</details>

<details><summary><code>61q_ogq_ueq</code> 陸凱〔吳相〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陸凱〔吳相〕 | [《三國志・潘濬陸凱傳》][3348] | [JSON](61q_ogq_ueq.json) |
| `A` | 陸禕〔吳相陸凱子〕 | [《三國志・潘濬陸凱傳》][3348] | [JSON](61q_ogq_ueq_A.json) |

</details>

<details><summary><code>626_bb5_ba2</code> 賀循（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 賀循 | [《晉書・顧榮 紀瞻 賀循 薛兼》][590] | [JSON](626_bb5_ba2.json) |
| `A` | 賀隰（賀循子，臨海太守） | [《三國志・王樓賀韋華傳》][3369] | [JSON](626_bb5_ba2_A.json) |

</details>

<details><summary><code>62o_3do_q72</code> 游幼（游明根父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 游幼（游明根父） | [《魏書・游明根 劉芳》][3881] | [JSON](62o_3do_q72.json) |
| `A` | 游明根（字志遠） | [《魏書・游明根 劉芳》][3881] | [JSON](62o_3do_q72_A.json) |

</details>

<details><summary><code>684_eaa_511</code> 謝景仁（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 謝景仁 | [《宋書・庾悅 王誕 謝景仁 袁湛 褚叔度》][3731] | [JSON](684_eaa_511.json) |
| `A` | 謝恂 | [《南史・謝晦　謝裕　謝方明　謝靈運》][1495] | [JSON](684_eaa_511_A.json) |
| `AA` | 謝孺子 | [《南史・謝晦　謝裕　謝方明　謝靈運》][1495] | [JSON](684_eaa_511_AA.json) |
| `AAA` | 謝璟 | [《梁書・文學下》][1156]、[《梁書・文學下》][1155] | [JSON](684_eaa_511_AAA.json) |
| `AAAA` | 謝微 | [《梁書・文學下》][1156]、[《梁書・文學下》][1155] | [JSON](684_eaa_511_AAAA.json) |

</details>

<details><summary><code>696_456_df6</code> 荀曇（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 荀曇 | [《三國志・二荀賈傳》][3204] | [JSON](696_456_df6.json) |
| `A` | 荀彞 | [《三國志・二荀賈傳》][3204] | [JSON](696_456_df6_A.json) |
| `AA` | 荀攸 | [《三國志・二荀賈傳》][3204] | [JSON](696_456_df6_AA.json) |
| `AA*A` | 荀彪 | [《三國志・二荀賈傳》][3204] | [JSON](696_456_df6_AA%2AA.json) |
| `AAA` | 荀緝 | [《三國志・二荀賈傳》][3204] | [JSON](696_456_df6_AAA.json) |
| `AAB` | 荀適 | [《三國志・二荀賈傳》][3204] | [JSON](696_456_df6_AAB.json) |

</details>

<details><summary><code>69x_se2_859</code> 邴吉（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 邴吉 | [《史記・張丞相列傳》][3452] | [JSON](69x_se2_859.json) |
| `A` | 邴顯 | [《史記・張丞相列傳》][3452] | [JSON](69x_se2_859_A.json) |

</details>

<details><summary><code>6bn_yfc_lzi</code> 田叔（梁孝王世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 田叔 | [《史記・田叔列傳》][3460] | [JSON](6bn_yfc_lzi.json) |
| `A` | 田仁 | [《史記・田叔列傳》][3460] | [JSON](6bn_yfc_lzi_A.json) |

</details>

<details><summary><code>6bo_qfq_pl9</code> 到彥之（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 到彥之 | [《南史・王懿　到彥之　垣護之　張興世》][1589] | [JSON](6bo_qfq_pl9.json) |
| `A` | 到仲度（到彥之少子） | [《南史・王懿　到彥之　垣護之　張興世》][1587]、[《南史・王懿　到彥之　垣護之　張興世》][1591] | [JSON](6bo_qfq_pl9_A.json) |
| `AA` | 到撝（到仲度子，字茂謙） | [《南史・王懿　到彥之　垣護之　張興世》][1584] | [JSON](6bo_qfq_pl9_AA.json) |
| `AAA` | 到沆（字茂瀣） | [《梁書・文學上》][1131] | [JSON](6bo_qfq_pl9_AAA.json) |
| `AB` | 到坦（到洽、到溉父） | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][1065]、[《南史・王懿　到彥之　垣護之　張興世》][1582]、[《南史・王懿　到彥之　垣護之　張興世》][1587]、[《南史・王懿　到彥之　垣護之　張興世》][1588] | [JSON](6bo_qfq_pl9_AB.json) |
| `ABA` | 到沼（到溉、到洽兄） | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][1065] | [JSON](6bo_qfq_pl9_ABA.json) |
| `ABB` | 到溉（梁書卷四十作漑，字茂灌） | [《南史・王懿　到彥之　垣護之　張興世》][1582] | [JSON](6bo_qfq_pl9_ABB.json) |

</details>

<details><summary><code>6bz_2xv_ow3</code> 張紘（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張紘 | [《三國志・張嚴程闞薛傳》][3291] | [JSON](6bz_2xv_ow3.json) |
| `A` | 張靖 | [《三國志・張嚴程闞薛傳》][3291] | [JSON](6bz_2xv_ow3_A.json) |
| `B` | 張玄〔張紘子、張尚父〕 | [《三國志・張嚴程闞薛傳》][3291] | [JSON](6bz_2xv_ow3_B.json) |
| `BA` | 張尚〔張玄子、吳侍郎〕 | [《三國志・張嚴程闞薛傳》][3291] | [JSON](6bz_2xv_ow3_BA.json) |

</details>

<details><summary><code>6c9_c43_555</code> 文叔（引古）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 文叔（引古） | [《晉書・溫嶠 郗鑒》][579]、[《三國志・二荀賈傳》][3204]、[《三國志・朱治朱然呂範朱桓傳》][3312] | [JSON](6c9_c43_555.json) |
| `A` | 劉荊（廣陵思王） | [《後漢書・光武十王列傳》][123] | [JSON](6c9_c43_555_A.json) |

</details>

<details><summary><code>6d6_eg1_o3a</code> 王仲（外戚世家候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王仲 | [《史記・外戚世家》][3405] | [JSON](6d6_eg1_o3a.json) |
| `A` | 王太后 | [《史記・外戚世家》][3405] | [JSON](6d6_eg1_o3a_A.json) |
| `B` | 王信 | [《史記・絳侯周勃世家》][3413] | [JSON](6d6_eg1_o3a_B.json) |

</details>

<details><summary><code>6di_ywz_ju4</code> 莊伯（晉曲沃弒君記事）（13 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 莊伯（晉曲沃弒君記事） | [《史記・晉世家》][3395] | [JSON](6di_ywz_ju4.json) |
| `A` | 稱（曲沃／晉武公） | [《史記・晉世家》][3395] | [JSON](6di_ywz_ju4_A.json) |
| `AA` | 晉獻公 | [《史記・晉世家》][3395] | [JSON](6di_ywz_ju4_AA.json) |
| `AAA` | 晉文公 | [《史記・晉世家》][3395] | [JSON](6di_ywz_ju4_AAA.json) |
| `AAAA` | 伯鯈（重耳子） | [《史記・晉世家》][3395] | [JSON](6di_ywz_ju4_AAAA.json) |
| `AAAB` | 叔劉（重耳子） | [《史記・晉世家》][3395] | [JSON](6di_ywz_ju4_AAAB.json) |
| `AAAC` | 黑臀（晉成公） | [《史記・晉世家》][3395] | [JSON](6di_ywz_ju4_AAAC.json) |
| `AAAD` | 晉襄公 | [《史記・晉世家》][3395] | [JSON](6di_ywz_ju4_AAAD.json) |
| `AAADA` | 捷（晉襄公少子桓叔） | [《史記・晉世家》][3395] | [JSON](6di_ywz_ju4_AAADA.json) |
| `AAADAA` | 談（惠伯） | [《史記・晉世家》][3395] | [JSON](6di_ywz_ju4_AAADAA.json) |
| `AAADAAA` | 晉悼公 | [《史記・晉世家》][3395] | [JSON](6di_ywz_ju4_AAADAAA.json) |
| `AAB` | 申生 | [《史記・晉世家》][3395] | [JSON](6di_ywz_ju4_AAB.json) |
| `AAC` | 奚齊 | [《史記・晉世家》][3395] | [JSON](6di_ywz_ju4_AAC.json) |

</details>

<details><summary><code>6f6_d1e_11a</code> 道素（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 道素 | [《晉書・王沈 荀顗 荀勖 馮紞》][299] | [JSON](6f6_d1e_11a.json) |
| `A` | 崇之 | [《晉書・王沈 荀顗 荀勖 馮紞》][299] | [JSON](6f6_d1e_11a_A.json) |

</details>

<details><summary><code>6fg_r6l_5a5</code> 嵇康（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 嵇康 | [《晉書・忠義》][791] | [JSON](6fg_r6l_5a5.json) |
| `A` | 嵇紹 | [《晉書・忠義》][791] | [JSON](6fg_r6l_5a5_A.json) |
| `AA` | 嵇軫 | [《晉書・忠義》][791] | [JSON](6fg_r6l_5a5_AA.json) |

</details>

<details><summary><code>6fs_tis_zoa</code> 褚湛之（字休玄，褚淵、褚澄父）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 褚湛之（字休玄，褚淵、褚澄父） | [《南史・褚裕之》][1647] | [JSON](6fs_tis_zoa.json) |
| `A` | 褚澄（褚湛之子，吳郡太守） | [《南史・褚裕之》][1635] | [JSON](6fs_tis_zoa_A.json) |
| `AA` | 褚令璩（齊東昏侯皇后） | [《南齊書・皇后》][1183]、[《南齊書・皇后》][1182]、[《南史・后妃上》][1403]、[《南史・后妃上》][1404] | [JSON](6fs_tis_zoa_AA.json) |

</details>

<details><summary><code>6i2_3jw_38a</code> 何瑀兄（何亮父，未名）（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 何瑀兄（何亮父，未名） | — | [JSON](6i2_3jw_38a.json) |
| `A` | 何亮（何瑀兄子） | [《宋書・后妃》][3580] | [JSON](6i2_3jw_38a_A.json) |
| `B` | 何恢（何亮弟） | [《宋書・后妃》][3580] | [JSON](6i2_3jw_38a_B.json) |
| `C` | 何誕（何恢弟，司徒右長史） | [《宋書・后妃》][3580] | [JSON](6i2_3jw_38a_C.json) |
| `D` | 何衍（何瑀兄子） | [《南史・后妃上》][1409]、[《宋書・后妃》][3580] | [JSON](6i2_3jw_38a_D.json) |

</details>

<details><summary><code>6k9_dku_2e4</code> 孫俊〔孫桓弟、字叔英〕（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫俊〔孫桓弟、字叔英〕 | [《三國志・宗室傳》][3260] | [JSON](6k9_dku_2e4.json) |
| `A` | 孫慎〔孫俊少子〕 | [《三國志・宗室傳》][3260] | [JSON](6k9_dku_2e4_A.json) |
| `AA` | 孫丞〔字顯世、孫慎子〕 | [《晉書・陸機 陸雲》][415]、[《三國志・宗室傳》][3260] | [JSON](6k9_dku_2e4_AA.json) |
| `B` | 孫建〔孫俊長子〕 | [《三國志・宗室傳》][3260] | [JSON](6k9_dku_2e4_B.json) |

</details>

<details><summary><code>6ks_x4x_dbf</code> 臧荼（外戚世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 臧荼 | [《史記・外戚世家》][3405] | [JSON](6ks_x4x_dbf.json) |
| `*A` | 臧兒 | [《史記・外戚世家》][3405] | [JSON](6ks_x4x_dbf_%2AA.json) |

</details>

<details><summary><code>6lr_zci_i0j</code> 郗鑒（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 郗鑒 | [《晉書・溫嶠 郗鑒》][581] | [JSON](6lr_zci_i0j.json) |
| `A` | 郗璿 | [《世說新語・雅量》][3512] | [JSON](6lr_zci_i0j_A.json) |

</details>

<details><summary><code>6nu_h6f_w7t</code> 范慎〔吳太尉〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 范慎〔吳太尉〕 | [《三國志・吳主五子傳》][3335] | [JSON](6nu_h6f_w7t.json) |
| `A` | 范耀 | [《三國志・吳主五子傳》][3335] | [JSON](6nu_h6f_w7t_A.json) |

</details>

<details><summary><code>6oy_t19_ywe</code> 秦惠王（蘇秦列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 秦惠王 | [《史記・蘇秦列傳》][3425] | [JSON](6oy_t19_ywe.json) |
| `A` | 秦惠王女 | [《史記・蘇秦列傳》][3425] | [JSON](6oy_t19_ywe_A.json) |

</details>

<details><summary><code>6v4_bi8_w0w</code> 周峻（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 周峻 | [《三國志・周瑜魯肅呂蒙傳》][3296] | [JSON](6v4_bi8_w0w.json) |
| `A` | 周護 | [《三國志・周瑜魯肅呂蒙傳》][3296] | [JSON](6v4_bi8_w0w_A.json) |

</details>

<details><summary><code>6v8_pk9_7k5</code> 溫嶠（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 溫嶠 | [《晉書・溫嶠 郗鑒》][579] | [JSON](6v8_pk9_7k5.json) |
| `A` | 溫放之 | [《晉書・溫嶠 郗鑒》][579] | [JSON](6v8_pk9_7k5_A.json) |
| `B` | 溫式之 | [《溫嶠墓誌・節錄》][96] | [JSON](6v8_pk9_7k5_B.json) |

</details>

<details><summary><code>6wx_fr3_b2e</code> 滿（陳胡公）（8 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 滿（陳胡公） | [《史記・陳杞世家》][3392] | [JSON](6wx_fr3_b2e.json) |
| `A` | 犀侯（陳申公） | [《史記・陳杞世家》][3392] | [JSON](6wx_fr3_b2e_A.json) |
| `AA` | 突（陳孝公） | [《史記・陳杞世家》][3392] | [JSON](6wx_fr3_b2e_AA.json) |
| `AAA` | 圉戎（陳慎公） | [《史記・陳杞世家》][3392] | [JSON](6wx_fr3_b2e_AAA.json) |
| `AAAA` | 寧（陳幽公） | [《史記・陳杞世家》][3392] | [JSON](6wx_fr3_b2e_AAAA.json) |
| `AAAAA` | 孝（陳釐公） | [《史記・陳杞世家》][3392] | [JSON](6wx_fr3_b2e_AAAAA.json) |
| `AAAAAA` | 靈（陳武公） | [《史記・陳杞世家》][3392] | [JSON](6wx_fr3_b2e_AAAAAA.json) |
| `AAAAAAA` | 說（陳夷公） | [《史記・陳杞世家》][3392] | [JSON](6wx_fr3_b2e_AAAAAAA.json) |

</details>

<details><summary><code>70o_j6h_wpc</code> 鄭旻（鄭萬頃父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 鄭旻（鄭萬頃父） | [《陳書・列傳第八: 衡陽獻王昌 南康愍王曇朗》][48]、[《陳書・列傳第八: 衡陽獻王昌 南康愍王曇朗》][49]、[《南史・陳宗室諸王　　文帝諸子　宣帝諸子　後主諸子》][2650] | [JSON](70o_j6h_wpc.json) |
| `A` | 鄭萬頃（豐州刺史） | [《陳書・列傳第八: 衡陽獻王昌 南康愍王曇朗》][49]、[《南史・陳宗室諸王　　文帝諸子　宣帝諸子　後主諸子》][2650] | [JSON](70o_j6h_wpc_A.json) |

</details>

<details><summary><code>719_b25_cc3</code> 庾深之（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 庾深之 | [《南齊書・虞玩之 劉休 沈沖 庾杲之 王諶》][1243]、[《南史・庾杲之　王諶　孔珪　劉懷珍》][2152] | [JSON](719_b25_cc3.json) |
| `A` | 庾粲 | [《南齊書・虞玩之 劉休 沈沖 庾杲之 王諶》][1243]、[《南史・庾杲之　王諶　孔珪　劉懷珍》][2146]、[《南史・庾杲之　王諶　孔珪　劉懷珍》][2152] | [JSON](719_b25_cc3_A.json) |
| `AA` | 庾杲之 | [《南齊書・虞玩之 劉休 沈沖 庾杲之 王諶》][1243] | [JSON](719_b25_cc3_AA.json) |

</details>

<details><summary><code>72e_1a7_3ac</code> 王准之（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王准之 | [《宋書・范泰 王准之 王韶之 荀伯子》][3748] | [JSON](72e_1a7_3ac.json) |
| `A` | 王興之（王准之子） | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1565]、[《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1579]、[《宋書・范泰 王准之 王韶之 荀伯子》][3748] | [JSON](72e_1a7_3ac_A.json) |
| `AA` | 王進之（王輿之子） | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1565] | [JSON](72e_1a7_3ac_AA.json) |
| `AAA` | 王清（王進之子，中廬公） | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1568] | [JSON](72e_1a7_3ac_AAA.json) |
| `AAAA` | 王猛（字世雄，本名勇） | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1567] | [JSON](72e_1a7_3ac_AAAA.json) |
| `AAAAA` | 王繕（王猛長子） | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1567] | [JSON](72e_1a7_3ac_AAAAA.json) |
| `AAAAB` | 王續（王繕弟） | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1567] | [JSON](72e_1a7_3ac_AAAAB.json) |

</details>

<details><summary><code>766_5dq_zws</code> 朱家（季布欒布列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 朱家 | [《史記・季布欒布列傳》][3456] | [JSON](766_5dq_zws.json) |
| `A` | 朱家子未名 | [《史記・季布欒布列傳》][3456] | [JSON](766_5dq_zws_A.json) |

</details>

<details><summary><code>77h_id3_a0i</code> 陸邵（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陸邵 | [《南史・褚裕之》][1636] | [JSON](77h_id3_a0i.json) |
| `A` | 陸瑗 | [《南齊書・劉瓛 弟璡 陸澄》][1256]、[《南史・陸澄　陸慧曉　陸杲》][2093]、[《南史・陸澄　陸慧曉　陸杲》][2118] | [JSON](77h_id3_a0i_A.json) |
| `AA` | 陸澄 | [《南史・陸澄　陸慧曉　陸杲》][2093] | [JSON](77h_id3_a0i_AA.json) |

</details>

<details><summary><code>77n_qzq_xi3</code> 石鑒〔西晉太尉，字林伯〕（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 石鑒〔西晉太尉，字林伯〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][342] | [JSON](77n_qzq_xi3.json) |
| `A` | 石尠〔城陽簡侯，字處約〕 | [《晉城陽簡侯石尠墓誌・節錄》][91] | [JSON](77n_qzq_xi3_A.json) |
| `AA` | 石定〔字庶公〕 | [《處士石定墓誌・節錄》][90] | [JSON](77n_qzq_xi3_AA.json) |
| `AB` | 石邁〔字庶昆〕 | [《晉城陽簡侯石尠墓誌・節錄》][91] | [JSON](77n_qzq_xi3_AB.json) |
| `AC` | 石恭〔石尠庶子〕 | [《晉城陽簡侯石尠墓誌・節錄》][91] | [JSON](77n_qzq_xi3_AC.json) |
| `AD` | 石氏〔字令脩〕 | [《晉城陽簡侯石尠墓誌・節錄》][91] | [JSON](77n_qzq_xi3_AD.json) |

</details>

<details><summary><code>78u_8ii_bnr</code> 專諸（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 專諸 | [《史記・刺客列傳》][3442] | [JSON](78u_8ii_bnr.json) |
| `A` | 專諸子（本卷未名） | [《史記・吳太伯世家》][3387]、[《史記・刺客列傳》][3442] | [JSON](78u_8ii_bnr_A.json) |

</details>

<details><summary><code>796_nkw_0jz</code> 張蒼父未名（張丞相列傳候選）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張蒼父未名 | [《史記・張丞相列傳》][3452] | [JSON](796_nkw_0jz.json) |
| `A` | 張蒼 | [《史記・張丞相列傳》][3452] | [JSON](796_nkw_0jz_A.json) |
| `AA` | 張蒼子未名（康侯） | [《史記・張丞相列傳》][3452] | [JSON](796_nkw_0jz_AA.json) |
| `AAA` | 張類 | [《史記・張丞相列傳》][3452] | [JSON](796_nkw_0jz_AAA.json) |

</details>

<details><summary><code>7a0_95e_c4a</code> 王敬則（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王敬則 | [《南史・王敬則　陳顯達　張敬兒　崔慧景》][2045] | [JSON](7a0_95e_c4a.json) |
| `A` | 王敬則女（謝朓妻，未名） | — | [JSON](7a0_95e_c4a_A.json) |

</details>

<details><summary><code>7ad_718_47c</code> 王慧龍（8 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王慧龍 | [《魏書・刁雍 王慧龍 韓延之 袁式》][3877] | [JSON](7ad_718_47c.json) |
| `A` | 王寶興 | [《魏書・刁雍 王慧龍 韓延之 袁式》][3877] | [JSON](7ad_718_47c_A.json) |
| `AA` | 王瓊 | [《魏書・刁雍 王慧龍 韓延之 袁式》][3877] | [JSON](7ad_718_47c_AA.json) |
| `AAA` | 王遵業 | [《魏書・刁雍 王慧龍 韓延之 袁式》][3877] | [JSON](7ad_718_47c_AAA.json) |
| `AAAA` | 王松年 | [《魏書・刁雍 王慧龍 韓延之 袁式》][3877] | [JSON](7ad_718_47c_AAAA.json) |
| `AAB` | 王瓊長女〔入嬪，未名〕 | [《魏書・刁雍 王慧龍 韓延之 袁式》][3877] | [JSON](7ad_718_47c_AAB.json) |
| `AAC` | 王瓊女〔盧道亮妻，未名〕 | [《魏書・刁雍 王慧龍 韓延之 袁式》][3877] | [JSON](7ad_718_47c_AAC.json) |
| `B` | 王慧龍女〔未名〕 | [《魏書・刁雍 王慧龍 韓延之 袁式》][3877] | [JSON](7ad_718_47c_B.json) |

</details>

<details><summary><code>7b9_110_008</code> 韋端（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 韋端 | [《三國志・二荀賈傳》][3204] | [JSON](7b9_110_008.json) |
| `A` | 韋康 | [《三國志・二荀賈傳》][3204] | [JSON](7b9_110_008_A.json) |

</details>

<details><summary><code>7du_pfa_2s5</code> 蹇叔（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蹇叔 | [《史記・秦本紀》][3378] | [JSON](7du_pfa_2s5.json) |
| `A` | 西乞術 | [《史記・秦本紀》][3378]、[《史記・晉世家》][3395] | [JSON](7du_pfa_2s5_A.json) |
| `B` | 白乙丙 | [《史記・秦本紀》][3378]、[《史記・晉世家》][3395] | [JSON](7du_pfa_2s5_B.json) |

</details>

<details><summary><code>7dv_lqp_y4z</code> 靳歙（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 靳歙 | [《漢書・樊酈滕灌傅靳周傳》][109] | [JSON](7dv_lqp_y4z.json) |
| `A` | 靳亭 | [《史記・高祖功臣侯者年表》][3947] | [JSON](7dv_lqp_y4z_A.json) |

</details>

<details><summary><code>7ec_qvv_x1c</code> 陸績（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陸績 | [《三國志・虞陸張駱陸吾朱傳》][3322] | [JSON](7ec_qvv_x1c.json) |
| `A` | 陸宏 | [《三國志・虞陸張駱陸吾朱傳》][3322] | [JSON](7ec_qvv_x1c_A.json) |
| `B` | 陸睿 | [《三國志・虞陸張駱陸吾朱傳》][3322] | [JSON](7ec_qvv_x1c_B.json) |
| `C` | 陸鬱生 | [《三國志・虞陸張駱陸吾朱傳》][3322] | [JSON](7ec_qvv_x1c_C.json) |

</details>

<details><summary><code>7hw_8jq_c1e</code> 楊暉〔鈞祖，弘農簡公原記〕（9 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 楊暉〔鈞祖，弘農簡公原記〕 | [《魏書・楊播》][3884] | [JSON](7hw_8jq_c1e.json) |
| `A` | 楊恩〔鈞父〕 | [《魏書・楊播》][3884] | [JSON](7hw_8jq_c1e_A.json) |
| `AA` | 楊鈞〔恒州刺史〕 | [《魏書・楊播》][3884] | [JSON](7hw_8jq_c1e_AA.json) |
| `AAA` | 楊暄〔鈞長子〕 | [《魏書・楊播》][3884] | [JSON](7hw_8jq_c1e_AAA.json) |
| `AAAA` | 楊敷（楊素父） | [《隋書・列傳第13 楊素》][3848] | [JSON](7hw_8jq_c1e_AAAA.json) |
| `AAAAA` | 楊素（字處道） | [《隋書・列傳第13 楊素》][3848] | [JSON](7hw_8jq_c1e_AAAAA.json) |
| `AAB` | 楊穆〔暄弟〕 | [《魏書・楊播》][3884] | [JSON](7hw_8jq_c1e_AAB.json) |
| `AAC` | 楊儉〔穆弟〕 | [《魏書・楊播》][3884] | [JSON](7hw_8jq_c1e_AAC.json) |
| `AAD` | 楊寬〔儉弟〕 | [《魏書・楊播》][3884] | [JSON](7hw_8jq_c1e_AAD.json) |

</details>

<details><summary><code>7l6_9t8_q1p</code> 莊王（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 莊王 | [《史記・周本紀》][3377] | [JSON](7l6_9t8_q1p.json) |
| `A` | 胡〔張昭論所稱周莊王子〕 | [《三國志・張顧諸葛步傳》][3278] | [JSON](7l6_9t8_q1p_A.json) |

</details>

<details><summary><code>7mz_d13_9ka</code> 田氏（外戚世家候選）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 田氏 | [《史記・外戚世家》][3405] | [JSON](7mz_d13_9ka.json) |
| `A` | 田蚡 | [《史記・魏其武安列傳》][3463] | [JSON](7mz_d13_9ka_A.json) |
| `AA` | 恬（田蚡子） | [《史記・魏其武安列傳》][3463] | [JSON](7mz_d13_9ka_AA.json) |
| `B` | 勝 | [《史記・外戚世家》][3405]、[《史記・魏其武安列傳》][3463] | [JSON](7mz_d13_9ka_B.json) |

</details>

<details><summary><code>7r6_k52_qji</code> 王仁（162 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王仁 | [《晉書・王祥 鄭沖 何曾 石苞》][239] | [JSON](7r6_k52_qji.json) |
| `A` | 王融 | [《晉書・王祥 鄭沖 何曾 石苞》][239]、[《南史・劉瓛　明僧紹　庾易　劉虬》][2181]、[《世說新語・德行》][3487] | [JSON](7r6_k52_qji_A.json) |
| `AA` | 王祥 | [《晉書・王祥 鄭沖 何曾 石苞》][239] | [JSON](7r6_k52_qji_AA.json) |
| `AAA` | 王肇 | [《晉書・王祥 鄭沖 何曾 石苞》][239] | [JSON](7r6_k52_qji_AAA.json) |
| `AAAA` | 王俊 | [《晉書・王祥 鄭沖 何曾 石苞》][239]、[《晉書・劉琨 祖逖》][519] | [JSON](7r6_k52_qji_AAAA.json) |
| `AAAAA` | 王遐 | [《晉書・王祥 鄭沖 何曾 石苞》][239]、[《晉書・劉隗 刁協 戴若思 周顗》][598] | [JSON](7r6_k52_qji_AAAAA.json) |
| `AAB` | 王夏 | [《晉書・王祥 鄭沖 何曾 石苞》][239] | [JSON](7r6_k52_qji_AAB.json) |
| `AAC` | 王馥 | [《晉書・王祥 鄭沖 何曾 石苞》][239] | [JSON](7r6_k52_qji_AAC.json) |
| `AACA` | 王根 | [《晉書・王祥 鄭沖 何曾 石苞》][239] | [JSON](7r6_k52_qji_AACA.json) |
| `AAD` | 王烈 | [《晉書・王祥 鄭沖 何曾 石苞》][239] | [JSON](7r6_k52_qji_AAD.json) |
| `AAE` | 王芬 | [《晉書・王祥 鄭沖 何曾 石苞》][239] | [JSON](7r6_k52_qji_AAE.json) |
| `AB` | 王覽 | [《晉書・王祥 鄭沖 何曾 石苞》][239] | [JSON](7r6_k52_qji_AB.json) |
| `ABA` | 王裁 | [《晉書・王祥 鄭沖 何曾 石苞》][239] | [JSON](7r6_k52_qji_ABA.json) |
| `ABAA` | 王導 | [《晉書・王導》][563] | [JSON](7r6_k52_qji_ABAA.json) |
| `ABAAA` | 王洽 | [《晉書・王導》][563] | [JSON](7r6_k52_qji_ABAAA.json) |
| `ABAAAA` | 王珣 | [《晉書・王導》][563] | [JSON](7r6_k52_qji_ABAAAA.json) |
| `ABAAAAA` | 王弘 | [《宋書・劉穆之 王弘》][3600] | [JSON](7r6_k52_qji_ABAAAAA.json) |
| `ABAAAAAA` | 王錫 | [《宋書・王僧達 顏竣》][3782] | [JSON](7r6_k52_qji_ABAAAAAA.json) |
| `ABAAAAAAA` | 王僧亮 | [《南史・王弘》][1510] | [JSON](7r6_k52_qji_ABAAAAAAA.json) |
| `ABAAAAAAB` | 王僧衍 | [《陳書・列傳第十一: 王沖 王通 袁敬》][53]、[《南史・王弘》][1501]、[《南史・王弘》][1510] | [JSON](7r6_k52_qji_ABAAAAAAB.json) |
| `ABAAAAAABA` | 王茂璋 | [《南史・王弘》][1501] | [JSON](7r6_k52_qji_ABAAAAAABA.json) |
| `ABAAAAAABAA` | 王沖〔字長深〕 | [《陳書・列傳第十一: 王沖 王通 袁敬》][53] | [JSON](7r6_k52_qji_ABAAAAAABAA.json) |
| `ABAAAAAABAAA` | 王瑒 | [《陳書・列傳第十七: 沈君理 王瑒 陸繕》][70] | [JSON](7r6_k52_qji_ABAAAAAABAAA.json) |
| `ABAAAAAABAAB` | 王瑜〔陳使齊者〕 | [《陳書・列傳第十七: 沈君理 王瑒 陸繕》][71]、[《南史・王弘》][1512] | [JSON](7r6_k52_qji_ABAAAAAABAAB.json) |
| `ABAAAAAB` | 王僧達 | [《宋書・王僧達 顏竣》][3782] | [JSON](7r6_k52_qji_ABAAAAAB.json) |
| `ABAAAAABA` | 王道琰 | [《南齊書・王融 謝朓》][1338]、[《南齊書・王融 謝朓》][1337]、[《南史・王弘》][1502]、[《宋書・王僧達 顏竣》][3782] | [JSON](7r6_k52_qji_ABAAAAABA.json) |
| `ABAAAAB` | 王虞 | [《南史・王弘》][1503] | [JSON](7r6_k52_qji_ABAAAAB.json) |
| `ABAAAABA` | 王深 | [《南史・王弘》][1503] | [JSON](7r6_k52_qji_ABAAAABA.json) |
| `ABAAAAC` | 王柳 | [《南史・王弘》][1503]、[《南史・王弘》][1514]、[《宋書・劉穆之 王弘》][3600] | [JSON](7r6_k52_qji_ABAAAAC.json) |
| `ABAAAACA` | 王猷（字世倫） | [《南史・王弘》][1514] | [JSON](7r6_k52_qji_ABAAAACA.json) |
| `ABAAAACAA` | 王瞻 | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][1055]、[《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][1054] | [JSON](7r6_k52_qji_ABAAAACAA.json) |
| `ABAAAACAAA` | 王長玄 | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][1055]、[《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][1054]、[《南史・王弘》][1514] | [JSON](7r6_k52_qji_ABAAAACAAA.json) |
| `ABAAAAD` | 王孺 | [《南史・王弘》][1503]、[《宋書・劉穆之 王弘》][3600] | [JSON](7r6_k52_qji_ABAAAAD.json) |
| `ABAAAADA` | 王微 | [《宋書・羊欣 張敷 王微》][3755] | [JSON](7r6_k52_qji_ABAAAADA.json) |
| `ABAAAAE` | 王曇首 | [《宋書・王華 王曇首 殷景仁 沈演之》][3759] | [JSON](7r6_k52_qji_ABAAAAE.json) |
| `ABAAAAEA` | 王僧綽 | [《宋書・徐湛之 江湛 王僧綽》][3775] | [JSON](7r6_k52_qji_ABAAAAEA.json) |
| `ABAAAAEAA` | 王儉 | [《南史・王曇首》][1522] | [JSON](7r6_k52_qji_ABAAAAEAA.json) |
| `ABAAAAEAA*A` | 王蕣華〔齊和帝皇后〕 | [《南齊書・皇后》][1200]、[《南齊書・皇后》][1199]、[《南史・后妃上》][1427]、[《南史・后妃上》][1428] | [JSON](7r6_k52_qji_ABAAAAEAA%2AA.json) |
| `ABAAAAEAAA` | 王騫 | [《南史・王曇首》][1523] | [JSON](7r6_k52_qji_ABAAAAEAAA.json) |
| `ABAAAAEAAAA` | 王規 | [《南史・王曇首》][1519] | [JSON](7r6_k52_qji_ABAAAAEAAAA.json) |
| `ABAAAAEAAAAA` | 王褒 | [《南史・顏延之　沈懷文　周朗》][1756] | [JSON](7r6_k52_qji_ABAAAAEAAAAA.json) |
| `ABAAAAEAAAAAA` | 王鼒 | [《舊唐書・列傳第三十九: 狄仁傑 王方慶 姚璹》][1003]、[《周書・列傳第33 王襃 庾信》][3903] | [JSON](7r6_k52_qji_ABAAAAEAAAAAA.json) |
| `ABAAAAEAAAAAAA` | 王弘直 | [《舊唐書・列傳第三十九: 狄仁傑 王方慶 姚璹》][1003]、[《新唐書・王綝　韋思謙　陸元方　王及善　李日知　杜景佺　李懷遠》][3901] | [JSON](7r6_k52_qji_ABAAAAEAAAAAAA.json) |
| `ABAAAAEAAAAAAAA` | 王方慶 | [《舊唐書・列傳第三十九: 狄仁傑 王方慶 姚璹》][1003]、[《新唐書・王綝　韋思謙　陸元方　王及善　李日知　杜景佺　李懷遠》][3901] | [JSON](7r6_k52_qji_ABAAAAEAAAAAAAA.json) |
| `ABAAAAEAAAAAAAAA` | 王光輔 | [《舊唐書・列傳第三十九: 狄仁傑 王方慶 姚璹》][1003] | [JSON](7r6_k52_qji_ABAAAAEAAAAAAAAA.json) |
| `ABAAAAEAAAAAAAAB` | 王晙 | [《舊唐書・列傳第三十九: 狄仁傑 王方慶 姚璹》][1003] | [JSON](7r6_k52_qji_ABAAAAEAAAAAAAAB.json) |
| `ABAAAAEAAAB` | 王靈賓（梁簡文帝皇后） | [《南史・賀瑒　司馬褧　朱异　顧協　徐摛　鮑泉》][2512] | [JSON](7r6_k52_qji_ABAAAAEAAAB.json) |
| `ABAAAAEAAB` | 王暕（字思晦） | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][1050] | [JSON](7r6_k52_qji_ABAAAAEAAB.json) |
| `ABAAAAEAABA` | 王承（字安期，王暕子） | [《南史・王曇首》][1517] | [JSON](7r6_k52_qji_ABAAAAEAABA.json) |
| `ABAAAAEAABB` | 王幼（王承弟） | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][1050]、[《南史・王曇首》][1517]、[《南史・王曇首》][1521] | [JSON](7r6_k52_qji_ABAAAAEAABB.json) |
| `ABAAAAEAABC` | 王訓（字懷範） | [《南史・王曇首》][1530] | [JSON](7r6_k52_qji_ABAAAAEAABC.json) |
| `ABAAAAEAABD` | 王訏（王暕子） | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][1050] | [JSON](7r6_k52_qji_ABAAAAEAABD.json) |
| `ABAAAAEAAC` | 王儉女（隨郡王子隆妃） | [《南史・齊武帝諸子　文惠諸子　明帝諸子》][2014] | [JSON](7r6_k52_qji_ABAAAAEAAC.json) |
| `ABAAAAEAB` | 王遜 | [《南齊書・褚淵 淵弟澄 徐嗣 王儉》][1206]、[《南史・王曇首》][1522] | [JSON](7r6_k52_qji_ABAAAAEAB.json) |
| `ABAAAAEB` | 王僧虔 | [《南齊書・王僧虔 張緒》][1241] | [JSON](7r6_k52_qji_ABAAAAEB.json) |
| `ABAAAAEBA` | 王慈 | [《南史・王曇首》][1518] | [JSON](7r6_k52_qji_ABAAAAEBA.json) |
| `ABAAAAEBAA` | 王泰（字仲通） | [《南史・王曇首》][1527] | [JSON](7r6_k52_qji_ABAAAAEBAA.json) |
| `ABAAAAEBAAA` | 王廓（王泰子） | [《南史・孔靖　孔琳之　殷景仁》][1621] | [JSON](7r6_k52_qji_ABAAAAEBAAA.json) |
| `ABAAAAEBAB` | 王觀（王慈子） | [《南齊書・王秀之 王慈 蔡約 陸慧曉 顧憲之 蕭惠基》][1333]、[《南史・王曇首》][1518]、[《南史・陳伯之　陳慶之　蘭欽》][2476] | [JSON](7r6_k52_qji_ABAAAAEBAB.json) |
| `ABAAAAEBAC` | 王慈女（江夏王鋒妃） | [《南齊書・王秀之 王慈 蔡約 陸慧曉 顧憲之 蕭惠基》][1333]、[《南齊書・文學》][1370] | [JSON](7r6_k52_qji_ABAAAAEBAC.json) |
| `ABAAAAEBAD` | 王韶明〔齊海陵王妃〕 | [《南齊書・皇后》][1198]、[《南齊書・皇后》][1197]、[《南史・后妃上》][1425]、[《南史・后妃上》][1426] | [JSON](7r6_k52_qji_ABAAAAEBAD.json) |
| `ABAAAAEBB` | 王寂 | [《南齊書・王僧虔 張緒》][1241] | [JSON](7r6_k52_qji_ABAAAAEBB.json) |
| `ABAAAAEBC` | 王志 | [《南史・王曇首》][1535] | [JSON](7r6_k52_qji_ABAAAAEBC.json) |
| `ABAAAAEBCA` | 王緝 | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][1057]、[《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][1056]、[《南史・王曇首》][1535]、[《南史・王曇首》][1534] | [JSON](7r6_k52_qji_ABAAAAEBCA.json) |
| `ABAAAAEBCB` | 王休 | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][1057]、[《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][1056]、[《南史・王曇首》][1535]、[《南史・王曇首》][1534] | [JSON](7r6_k52_qji_ABAAAAEBCB.json) |
| `ABAAAAEBCC` | 王諲 | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][1057]、[《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][1056]、[《南史・謝晦　謝裕　謝方明　謝靈運》][1494]、[《南史・王曇首》][1535]、[《南史・王曇首》][1534] | [JSON](7r6_k52_qji_ABAAAAEBCC.json) |
| `ABAAAAEBCD` | 王操 | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][1057]、[《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][1056]、[《南史・王曇首》][1535]、[《南史・王曇首》][1534] | [JSON](7r6_k52_qji_ABAAAAEBCD.json) |
| `ABAAAAEBCE` | 王素 | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][1057]、[《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][1056]、[《南史・王曇首》][1535]、[《南史・王曇首》][1534] | [JSON](7r6_k52_qji_ABAAAAEBCE.json) |
| `ABAAAAEBD` | 王彬（字思文） | [《南史・王曇首》][1516] | [JSON](7r6_k52_qji_ABAAAAEBD.json) |
| `ABAAAB` | 王瑉 | [《晉書・王導》][563] | [JSON](7r6_k52_qji_ABAAAB.json) |
| `ABAAABA` | 王朗（王瑉子） | [《晉書・王導》][563] | [JSON](7r6_k52_qji_ABAAABA.json) |
| `ABAAABB` | 王練 | [《宋書・劉穆之 王弘》][3600] | [JSON](7r6_k52_qji_ABAAABB.json) |
| `ABAAABBA` | 王釗 | [《宋書・劉穆之 王弘》][3600]、[《宋書・王敬弘 何尚之》][3767] | [JSON](7r6_k52_qji_ABAAABBA.json) |
| `ABAAB` | 王悅 | [《晉書・王導》][563] | [JSON](7r6_k52_qji_ABAAB.json) |
| `ABAAC` | 王恬 | [《晉書・王導》][563] | [JSON](7r6_k52_qji_ABAAC.json) |
| `ABAACA` | 王琨 | [《世說新語・排調》][3551] | [JSON](7r6_k52_qji_ABAACA.json) |
| `ABAACAA` | 王嘏 | [《南史・王誕　王華　王惠　王彧》][1538]、[《南史・王誕　王華　王惠　王彧》][1537] | [JSON](7r6_k52_qji_ABAACAA.json) |
| `ABAACAAA` | 王恢（王嘏子） | [《晉書・王導》][563]、[《南史・王誕　王華　王惠　王彧》][1538]、[《南史・王誕　王華　王惠　王彧》][1537] | [JSON](7r6_k52_qji_ABAACAAA.json) |
| `ABAACAAB` | 王偃（字子游，王嘏子） | [《南史・王誕　王華　王惠　王彧》][1538]、[《南史・王誕　王華　王惠　王彧》][1537] | [JSON](7r6_k52_qji_ABAACAAB.json) |
| `ABAACAABA` | 王憲嫄（孝武文穆王皇后） | [《南史・后妃上》][1429]、[《南史・后妃上》][1430] | [JSON](7r6_k52_qji_ABAACAABA.json) |
| `ABAACAABB` | 王藻（王偃長子） | [《南史・王誕　王華　王惠　王彧》][1560]、[《宋書・后妃》][3589] | [JSON](7r6_k52_qji_ABAACAABB.json) |
| `ABAACAABC` | 王懋（字昌業，王藻弟） | [《南史・王誕　王華　王惠　王彧》][1557] | [JSON](7r6_k52_qji_ABAACAABC.json) |
| `ABAACAABCA` | 王瑩（字奉光，王懋子） | [《南史・王誕　王華　王惠　王彧》][1557] | [JSON](7r6_k52_qji_ABAACAABCA.json) |
| `ABAACAABCAA` | 王實（王瑩少子） | [《南史・王誕　王華　王惠　王彧》][1557] | [JSON](7r6_k52_qji_ABAACAABCAA.json) |
| `ABAACAABD` | 王攸（王懋弟） | [《南史・王誕　王華　王惠　王彧》][1548] | [JSON](7r6_k52_qji_ABAACAABD.json) |
| `ABAACAABDA` | 王亮（字奉叔，王攸子） | [《南史・王誕　王華　王惠　王彧》][1548] | [JSON](7r6_k52_qji_ABAACAABDA.json) |
| `ABAACAABE` | 王臻（王攸弟） | [《宋書・后妃》][3589] | [JSON](7r6_k52_qji_ABAACAABE.json) |
| `ABAAD` | 王協 | [《晉書・王導》][563] | [JSON](7r6_k52_qji_ABAAD.json) |
| `ABAAE` | 王邵 | [《晉書・王導》][563] | [JSON](7r6_k52_qji_ABAAE.json) |
| `ABAAED` | 王穆（王劭子） | [《晉書・王導》][563] | [JSON](7r6_k52_qji_ABAAED.json) |
| `ABAAEDA` | 王簡 | [《晉書・王導》][563] | [JSON](7r6_k52_qji_ABAAEDA.json) |
| `ABAAEDB` | 王智 | [《南史・王誕　王華　王惠　王彧》][1558] | [JSON](7r6_k52_qji_ABAAEDB.json) |
| `ABAAEDC` | 王超 | [《晉書・王導》][563] | [JSON](7r6_k52_qji_ABAAEDC.json) |
| `ABAAEE` | 王默（王劭子） | [《晉書・王導》][563] | [JSON](7r6_k52_qji_ABAAEE.json) |
| `ABAAEEA` | 王鑒（王默子） | [《南史・王誕　王華　王惠　王彧》][1546] | [JSON](7r6_k52_qji_ABAAEEA.json) |
| `ABAAEEB` | 王惠 | [《南史・王誕　王華　王惠　王彧》][1546] | [JSON](7r6_k52_qji_ABAAEEB.json) |
| `ABAAEF` | 王恢（王劭子） | [《晉書・王導》][563] | [JSON](7r6_k52_qji_ABAAEF.json) |
| `ABAAF` | 王薈 | [《晉書・王導》][563] | [JSON](7r6_k52_qji_ABAAF.json) |
| `ABAAFA` | 王廞 | [《宋書・王華 王曇首 殷景仁 沈演之》][3759] | [JSON](7r6_k52_qji_ABAAFA.json) |
| `ABAAFAA` | 王泰 | [《晉書・王導》][563]、[《南史・王誕　王華　王惠　王彧》][1543]、[《宋書・王華 王曇首 殷景仁 沈演之》][3759]、[《宋書・王華 王曇首 殷景仁 沈演之》][3760] | [JSON](7r6_k52_qji_ABAAFAA.json) |
| `ABAAFAB` | 王華 | [《宋書・王華 王曇首 殷景仁 沈演之》][3759] | [JSON](7r6_k52_qji_ABAAFAB.json) |
| `ABAAFABA` | 王嗣 | [《宋書・徐湛之 江湛 王僧綽》][3775] | [JSON](7r6_k52_qji_ABAAFABA.json) |
| `ABAAFABAA` | 王長 | [《南齊書・王琨 張岱 褚炫 何戢 王延之 阮韜》][1232]、[《南史・王誕　王華　王惠　王彧》][1547]、[《宋書・王華 王曇首 殷景仁 沈演之》][3759]、[《宋書・王華 王曇首 殷景仁 沈演之》][3760] | [JSON](7r6_k52_qji_ABAAFABAA.json) |
| `ABAAFAC` | 王廞女 | [《宋書・王華 王曇首 殷景仁 沈演之》][3759]、[《宋書・王華 王曇首 殷景仁 沈演之》][3760] | [JSON](7r6_k52_qji_ABAAFAC.json) |
| `ABAAFB` | 王懌 | [《南史・王誕　王華　王惠　王彧》][1547] | [JSON](7r6_k52_qji_ABAAFB.json) |
| `ABAAFBA` | 王琨〔王懌子〕 | [《南史・王誕　王華　王惠　王彧》][1547] | [JSON](7r6_k52_qji_ABAAFBA.json) |
| `ABAB` | 王穎 | [《世說新語・品藻》][3533] | [JSON](7r6_k52_qji_ABAB.json) |
| `ABAC` | 王敞 | [《世說新語・品藻》][3533] | [JSON](7r6_k52_qji_ABAC.json) |
| `ABB` | 王基 | [《晉書・王祥 鄭沖 何曾 石苞》][239] | [JSON](7r6_k52_qji_ABB.json) |
| `ABC` | 王會 | [《晉書・王祥 鄭沖 何曾 石苞》][239] | [JSON](7r6_k52_qji_ABC.json) |
| `ABD` | 王正 | [《晉書・王祥 鄭沖 何曾 石苞》][239] | [JSON](7r6_k52_qji_ABD.json) |
| `ABDA` | 王廙 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][663] | [JSON](7r6_k52_qji_ABDA.json) |
| `ABDAA` | 王頤之 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][663] | [JSON](7r6_k52_qji_ABDAA.json) |
| `ABDAB` | 王胡之 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][663] | [JSON](7r6_k52_qji_ABDAB.json) |
| `ABDABA` | 王茂之 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][663]、[《南史・褚裕之》][1636]、[《南史・范泰　荀伯子　徐廣　鄭鮮之　裴松之　何承天》][1730]、[《宋書・鄭鮮之 裴松之 何承天》][3764]、[《宋書・庾悅 王誕 謝景仁 袁湛 褚叔度》][3723]、[《宋書・王敬弘 何尚之》][3770]、[《宋書・王敬弘 何尚之》][3769] | [JSON](7r6_k52_qji_ABDABA.json) |
| `ABDABAA` | 王敬弘 | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1581] | [JSON](7r6_k52_qji_ABDABAA.json) |
| `ABDABAAA` | 王恢之 | [《宋書・王敬弘 何尚之》][3770] | [JSON](7r6_k52_qji_ABDABAAA.json) |
| `ABDABAAB` | 王瓚之 | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1581] | [JSON](7r6_k52_qji_ABDABAAB.json) |
| `ABDABAABA` | 王秀之 | [《南齊書・王秀之 王慈 蔡約 陸慧曉 顧憲之 蕭惠基》][1336] | [JSON](7r6_k52_qji_ABDABAABA.json) |
| `ABDABAABAA` | 王峻 | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][1051] | [JSON](7r6_k52_qji_ABDABAABAA.json) |
| `ABDABAABAAA` | 王琮 | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][1051]、[《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1581]、[《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1566] | [JSON](7r6_k52_qji_ABDABAABAAA.json) |
| `ABDABAABAAB` | 王玩（王峻子） | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][1051] | [JSON](7r6_k52_qji_ABDABAABAAB.json) |
| `ABDABAAC` | 王昇之 | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1581]、[《宋書・王敬弘 何尚之》][3770] | [JSON](7r6_k52_qji_ABDABAAC.json) |
| `ABDABAACA` | 王延之 | [《南齊書・王琨 張岱 褚炫 何戢 王延之 阮韜》][1240] | [JSON](7r6_k52_qji_ABDABAACA.json) |
| `ABDABAACAA` | 王倫之 | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1581]、[《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1580] | [JSON](7r6_k52_qji_ABDABAACAA.json) |
| `ABDABAACAAA` | 王昕（綸之子） | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1581]、[《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1580] | [JSON](7r6_k52_qji_ABDABAACAAA.json) |
| `ABDABAAD` | 王敬弘女（何述之妻，未名） | — | [JSON](7r6_k52_qji_ABDABAAD.json) |
| `ABDABAAE` | 王敬弘女（孔尚妻） | [《南史・隱逸上》][3144]、[《宋書・隱逸》][3837] | [JSON](7r6_k52_qji_ABDABAAE.json) |
| `ABDABB` | 王和之（字興道） | [《世說新語・輕詆》][3552] | [JSON](7r6_k52_qji_ABDABB.json) |
| `ABDAC` | 王耆之 | [《世說新語・賞譽》][3527] | [JSON](7r6_k52_qji_ABDAC.json) |
| `ABDACA` | 王隨之 | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1581]、[《宋書・良吏》][3829]、[《宋書・良吏》][3825] | [JSON](7r6_k52_qji_ABDACA.json) |
| `ABDACAA` | 王鎮之 | [《宋書・良吏》][3829]、[《宋書・良吏》][3825] | [JSON](7r6_k52_qji_ABDACAA.json) |
| `ABDACAAA` | 王標之 | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1581]、[《宋書・良吏》][3829]、[《宋書・良吏》][3825] | [JSON](7r6_k52_qji_ABDACAAA.json) |
| `ABDACAB` | 王弘之 | [《宋書・隱逸》][3837] | [JSON](7r6_k52_qji_ABDACAB.json) |
| `ABDACABA` | 王曇生 | [《南史・孔靖　孔琳之　殷景仁》][1624] | [JSON](7r6_k52_qji_ABDACABA.json) |
| `ABDACABB` | 王普曜（王晏父） | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1577] | [JSON](7r6_k52_qji_ABDACABB.json) |
| `ABDACABBA` | 王詡（王晏弟） | [《南齊書・王晏 蕭諶 蕭坦之 江祏》][1298] | [JSON](7r6_k52_qji_ABDACABBA.json) |
| `ABDACABC` | 王羅雲（王思遠父） | [《古今姓氏書辯證・卷十四》][104]、[《南齊書・江斆 何昌㝢 謝𤅢 王思遠》][1311]、[《南齊書・江斆 何昌㝢 謝𤅢 王思遠》][1312]、[《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1573] | [JSON](7r6_k52_qji_ABDACABC.json) |
| `ABDACABCA` | 王思玄（王思遠長兄） | [《南齊書・江斆 何昌㝢 謝𤅢 王思遠》][1312]、[《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1573] | [JSON](7r6_k52_qji_ABDACABCA.json) |
| `ABDACABCB` | 王思微（南史作思征） | [《南齊書・江斆 何昌㝢 謝𤅢 王思遠》][1310]、[《南齊書・江斆 何昌㝢 謝𤅢 王思遠》][1312]、[《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1573] | [JSON](7r6_k52_qji_ABDACABCB.json) |
| `ABDAD` | 王羨之（鎮軍掾） | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1572]、[《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1571]、[《宋書・范泰 王准之 王韶之 荀伯子》][3747] | [JSON](7r6_k52_qji_ABDAD.json) |
| `ABDADA` | 王偉之（王韶之父） | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1572]、[《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1571]、[《宋書・范泰 王准之 王韶之 荀伯子》][3747] | [JSON](7r6_k52_qji_ABDADA.json) |
| `ABDB` | 王彬 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][656] | [JSON](7r6_k52_qji_ABDB.json) |
| `ABDBA` | 王彭之 | [《世說新語・輕詆》][3553] | [JSON](7r6_k52_qji_ABDBA.json) |
| `ABDBAA` | 王建之（字榮妣） | [《王建之墓誌・全文》][92] | [JSON](7r6_k52_qji_ABDBAA.json) |
| `ABDBAAA` | 王玉龜（王建之大女） | [《劉媚子石墓誌・全文》][89]、[《王建之墓誌・全文》][92] | [JSON](7r6_k52_qji_ABDBAAA.json) |
| `ABDBAAB` | 王道末（王建之次女） | [《劉媚子石墓誌・全文》][89]、[《王建之墓誌・全文》][92] | [JSON](7r6_k52_qji_ABDBAAB.json) |
| `ABDBAAC` | 王張願（王建之小女） | [《劉媚子磚墓誌・現可釋讀部分》][88]、[《劉媚子石墓誌・全文》][89]、[《王建之墓誌・全文》][92] | [JSON](7r6_k52_qji_ABDBAAC.json) |
| `ABDBAAD` | 王紀之（字元萬） | [《劉媚子磚墓誌・現可釋讀部分》][88]、[《劉媚子石墓誌・全文》][89]、[《王建之墓誌・全文》][92] | [JSON](7r6_k52_qji_ABDBAAD.json) |
| `ABDBAB` | 王翹之（廬陵太守） | [《王建之墓誌・全文》][92] | [JSON](7r6_k52_qji_ABDBAB.json) |
| `ABDBAC` | 王朔之（王建之弟） | [《王建之墓誌・全文》][92] | [JSON](7r6_k52_qji_ABDBAC.json) |
| `ABDBB` | 王彪之 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][655] | [JSON](7r6_k52_qji_ABDBB.json) |
| `ABDBBA` | 王越之 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][655] | [JSON](7r6_k52_qji_ABDBBA.json) |
| `ABDBBB` | 王臨之 | [《宋書・范泰 王准之 王韶之 荀伯子》][3748] | [JSON](7r6_k52_qji_ABDBBB.json) |
| `ABDBBBA` | 王訥之（字永言） | [《宋書・范泰 王准之 王韶之 荀伯子》][3748] | [JSON](7r6_k52_qji_ABDBBBA.json) |
| `ABDBBBB` | 王瑰之（字道茂） | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1570] | [JSON](7r6_k52_qji_ABDBBBB.json) |
| `ABDBC` | 興之〔本誌贛令〕 | [《王閩之墓誌・全文》][94] | [JSON](7r6_k52_qji_ABDBC.json) |
| `ABDBCA` | 王閩之 | [《王閩之墓誌・全文》][94] | [JSON](7r6_k52_qji_ABDBCA.json) |
| `ABE` | 王彥 | [《晉書・叛臣一》][973] | [JSON](7r6_k52_qji_ABE.json) |
| `ABF` | 王琛 | [《晉書・王祥 鄭沖 何曾 石苞》][239] | [JSON](7r6_k52_qji_ABF.json) |
| `ABFA` | 王棱 | [《晉書・叛臣三》][990] | [JSON](7r6_k52_qji_ABFA.json) |
| `ABFB` | 王侃 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][657] | [JSON](7r6_k52_qji_ABFB.json) |

</details>

<details><summary><code>7s2_h0m_msl</code> 蘇（曹戴伯）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蘇（曹戴伯） | [《史記・管蔡世家》][3391] | [JSON](7s2_h0m_msl.json) |
| `A` | 兕（曹惠伯） | [《史記・管蔡世家》][3391] | [JSON](7s2_h0m_msl_A.json) |
| `AA` | 石甫（曹惠伯子） | [《史記・管蔡世家》][3391] | [JSON](7s2_h0m_msl_AA.json) |

</details>

<details><summary><code>7tc_utz_m7l</code> 駱統（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 駱統 | [《三國志・虞陸張駱陸吾朱傳》][3324] | [JSON](7tc_utz_m7l.json) |
| `A` | 駱秀 | [《三國志・陸遜傳》][3332] | [JSON](7tc_utz_m7l_A.json) |

</details>

<details><summary><code>7tm_3ss_4on</code> 周苛（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 周苛 | [《史記・張丞相列傳》][3452] | [JSON](7tm_3ss_4on.json) |
| `*A` | 平（周苛孫） | [《史記・孝景本紀》][3384] | [JSON](7tm_3ss_4on_%2AA.json) |
| `A` | 周成 | [《史記・張丞相列傳》][3452] | [JSON](7tm_3ss_4on_A.json) |

</details>

<details><summary><code>7uk_oqn_ymk</code> 陳宣公杵臼（田世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陳宣公杵臼 | [《史記・田敬仲完世家》][3402] | [JSON](7uk_oqn_ymk.json) |
| `A` | 御寇 | [《史記・田敬仲完世家》][3402] | [JSON](7uk_oqn_ymk_A.json) |

</details>

<details><summary><code>7zi_5gs_mq2</code> 華歆（12 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 華歆 | [《三國志・虞陸張駱陸吾朱傳》][3327] | [JSON](7zi_5gs_mq2.json) |
| `A` | 華表〔字偉容〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][331] | [JSON](7zi_5gs_mq2_A.json) |
| `AA` | 華岑〔華表子〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][331] | [JSON](7zi_5gs_mq2_AA.json) |
| `AB` | 華嶠〔字叔駿〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][333] | [JSON](7zi_5gs_mq2_AB.json) |
| `ABA` | 華頤〔長樂內史〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][333] | [JSON](7zi_5gs_mq2_ABA.json) |
| `ABB` | 華徹〔華嶠中子〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][333] | [JSON](7zi_5gs_mq2_ABB.json) |
| `ABC` | 華暢〔華嶠少子〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][333] | [JSON](7zi_5gs_mq2_ABC.json) |
| `AC` | 華鑒〔華表子〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][331] | [JSON](7zi_5gs_mq2_AC.json) |
| `AD` | 華澹〔字玄駿〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][331]、[《晉書・周浚 成公簡 苟晞 華軼 劉喬》][508]、[《晉書・周浚 成公簡 苟晞 華軼 劉喬》][509] | [JSON](7zi_5gs_mq2_AD.json) |
| `AE` | 華簡〔華表子〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][331] | [JSON](7zi_5gs_mq2_AE.json) |
| `B` | 華博〔華歆中子〕 | [《三國志・鍾繇華歆王朗傳》][3208] | [JSON](7zi_5gs_mq2_B.json) |
| `C` | 華周〔華歆少子〕 | [《三國志・鍾繇華歆王朗傳》][3208] | [JSON](7zi_5gs_mq2_C.json) |

</details>

<details><summary><code>81y_7i5_frc</code> 邵陵王綸（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 邵陵王綸 | [《南史・梁武帝諸子》][2270] | [JSON](81y_7i5_frc.json) |
| `A` | 蕭堅（字長白，邵陵王綸長子） | [《南史・梁武帝諸子》][2269] | [JSON](81y_7i5_frc_A.json) |
| `B` | 蕭確（字仲正，永安侯） | [《南史・梁武帝諸子》][2271] | [JSON](81y_7i5_frc_B.json) |
| `C` | 蕭躓（大寶元年隨邵陵王綸出走） | [《資治通鑑・梁紀十九》][3934] | [JSON](81y_7i5_frc_C.json) |

</details>

<details><summary><code>827_uo5_c9z</code> 盛憲〔吳郡太守、字孝章〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 盛憲〔吳郡太守、字孝章〕 | [《三國志・宗室傳》][3265] | [JSON](827_uo5_c9z.json) |
| `A` | 盛匡〔盛憲子〕 | [《三國志・宗室傳》][3265] | [JSON](827_uo5_c9z_A.json) |

</details>

<details><summary><code>82k_3oi_qf8</code> 山簡〔吊王衍幼子者〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 山簡〔吊王衍幼子者〕 | [《晉書・山濤 王戎 郭舒 樂廣》][323] | [JSON](82k_3oi_qf8.json) |
| `A` | 山遐〔字彥林〕 | [《晉書・山濤 王戎 郭舒 樂廣》][325] | [JSON](82k_3oi_qf8_A.json) |

</details>

<details><summary><code>85g_yq3_0w6</code> 王宰（王玄載祖）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王宰（王玄載祖） | [《南齊書・劉懷珍 李安民 王玄載》][1221] | [JSON](85g_yq3_0w6.json) |
| `A` | 王蕤（王玄載父，東莞太守） | [《南齊書・劉懷珍 李安民 王玄載》][1221]、[《南史・王鎮惡　朱齡石　毛脩之　傅弘之　朱脩之　王玄謨》][1472] | [JSON](85g_yq3_0w6_A.json) |
| `AA` | 王玄載（字彥休） | [《南齊書・劉懷珍 李安民 王玄載》][1221] | [JSON](85g_yq3_0w6_AA.json) |
| `AB` | 王玄邈〔齊安北將軍〕 | [《南齊書・劉懷珍 李安民 王玄載》][1220] | [JSON](85g_yq3_0w6_AB.json) |

</details>

<details><summary><code>865_b69_cb0</code> 袁術（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 袁術 | [《三國志・孫破虜討逆傳》][3227] | [JSON](865_b69_cb0.json) |
| `A` | 袁氏〔袁術女、孫權夫人〕 | [《三國志・妃嬪傳》][3250] | [JSON](865_b69_cb0_A.json) |

</details>

<details><summary><code>866_0fd_205</code> 劉表（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉表 | [《三國志・二荀賈傳》][3204] | [JSON](866_0fd_205.json) |
| `A` | 劉脩 | [《三國志・任城陳蕭王傳》][3216] | [JSON](866_0fd_205_A.json) |
| `B` | 劉琮 | [《三國志・二荀賈傳》][3204]、[《三國志・周瑜魯肅呂蒙傳》][3294]、[《三國志・周瑜魯肅呂蒙傳》][3295]、[《三國志・周瑜魯肅呂蒙傳》][3296]、[《三國志・吳主五子傳》][3337] | [JSON](866_0fd_205_B.json) |

</details>

<details><summary><code>882_bd1_ca9</code> 李胤（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李胤 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][336] | [JSON](882_bd1_ca9.json) |
| `A` | 李固〔字萬基〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][336] | [JSON](882_bd1_ca9_A.json) |
| `AA` | 李志〔字彥道〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][336] | [JSON](882_bd1_ca9_AA.json) |
| `B` | 李真長〔太僕卿〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][336] | [JSON](882_bd1_ca9_B.json) |
| `C` | 李修〔太弟中庶子〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][336] | [JSON](882_bd1_ca9_C.json) |

</details>

<details><summary><code>89c_afa_3eb</code> 單固父伯龍（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 單固父伯龍 | [《三國志・王毌丘諸葛鄧鍾傳》][3225] | [JSON](89c_afa_3eb.json) |
| `A` | 單固 | [《三國志・王毌丘諸葛鄧鍾傳》][3225] | [JSON](89c_afa_3eb_A.json) |

</details>

<details><summary><code>8c4_l2o_krm</code> 沈說道（巴西、梓潼二郡太守）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 沈說道（巴西、梓潼二郡太守） | [《南齊書・良政》][1375]、[《南齊書・良政》][1377]、[《南史・羊欣　羊玄保　沈演之　江夷　江秉之》][1824] | [JSON](8c4_l2o_krm.json) |
| `A` | 沈璞之（北中郎行參軍） | [《南齊書・良政》][1375]、[《南齊書・良政》][1377]、[《南史・羊欣　羊玄保　沈演之　江夷　江秉之》][1824] | [JSON](8c4_l2o_krm_A.json) |
| `AA` | 沈憲（字彥璋） | [《南齊書・良政》][1375] | [JSON](8c4_l2o_krm_AA.json) |
| `AA*A` | 沈浚（字叔源） | [《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][1121] | [JSON](8c4_l2o_krm_AA%2AA.json) |

</details>

<details><summary><code>8dg_6jb_3j5</code> 石靈寶（阮令嬴父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 石靈寶（阮令嬴父） | [《梁書・皇后》][1020]、[《南史・后妃下》][1447] | [JSON](8dg_6jb_3j5.json) |
| `A` | 阮令嬴（本姓石，梁文宣太后） | [《梁書・元帝》][1015]、[《梁書・皇后》][1020]、[《梁書・高祖三王》][1089]、[《南史・后妃下》][1447]、[《南史・梁武帝諸子》][2260]、[《南史・梁武帝諸子》][2274] | [JSON](8dg_6jb_3j5_A.json) |

</details>

<details><summary><code>8e8_ca8_29d</code> 王佑（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王佑 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][646] | [JSON](8e8_ca8_29d.json) |
| `A` | 王嶠 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][646] | [JSON](8e8_ca8_29d_A.json) |
| `AA` | 王淡 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][646] | [JSON](8e8_ca8_29d_AA.json) |
| `AAA` | 王度世 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][646] | [JSON](8e8_ca8_29d_AAA.json) |

</details>

<details><summary><code>8fx_ugl_pnj</code> 侯弘遠（侯瑱父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 侯弘遠（侯瑱父） | [《南史・杜僧明　周文育　侯瑱　侯安都　歐陽頠　黃法𣰰　淳于量　章昭達　吳明徹》][2657] | [JSON](8fx_ugl_pnj.json) |
| `A` | 侯瑱（字伯玉） | [《南史・杜僧明　周文育　侯瑱　侯安都　歐陽頠　黃法𣰰　淳于量　章昭達　吳明徹》][2659] | [JSON](8fx_ugl_pnj_A.json) |

</details>

<details><summary><code>8im_m5e_cpy</code> 甘茂（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 甘茂 | [《史記・樗里子甘茂列傳》][3427] | [JSON](8im_m5e_cpy.json) |
| `*A` | 甘羅 | [《史記・樗里子甘茂列傳》][3427] | [JSON](8im_m5e_cpy_%2AA.json) |

</details>

<details><summary><code>8jx_b5c_t2q</code> 孫賁（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫賁 | [《三國志・宗室傳》][3258] | [JSON](8jx_b5c_t2q.json) |
| `A` | 孫鄰 | [《三國志・宗室傳》][3258] | [JSON](8jx_b5c_t2q_A.json) |
| `AA` | 孫苗 | [《三國志・宗室傳》][3258] | [JSON](8jx_b5c_t2q_AA.json) |
| `B` | 孫氏〔孫賁女、曹彰妻〕 | [《三國志・朱治朱然呂範朱桓傳》][3318] | [JSON](8jx_b5c_t2q_B.json) |

</details>

<details><summary><code>8po_0xd_0vn</code> 曹仁（子孝）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 曹仁（子孝） | [《三國志・周瑜魯肅呂蒙傳》][3296]、[《三國志・朱治朱然呂範朱桓傳》][3315] | [JSON](8po_0xd_0vn.json) |
| `A` | 曹泰〔魏曹仁子〕 | [《三國志・朱治朱然呂範朱桓傳》][3315] | [JSON](8po_0xd_0vn_A.json) |

</details>

<details><summary><code>8ql_kox_3mb</code> 魏長賢（魏徵父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 魏長賢（魏徵父） | [《舊唐書・列傳第二十一: 魏徵》][1002] | [JSON](8ql_kox_3mb.json) |
| `A` | 魏徵（字玄成，鄭國公） | [《舊唐書・列傳第二十一: 魏徵》][1002] | [JSON](8ql_kox_3mb_A.json) |

</details>

<details><summary><code>8rw_c97_jpz</code> 梁伯（晉惠公外家）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 梁伯（晉惠公外家） | [《史記・晉世家》][3395] | [JSON](8rw_c97_jpz.json) |
| `A` | 梁伯女（圉母） | [《史記・晉世家》][3395] | [JSON](8rw_c97_jpz_A.json) |

</details>

<details><summary><code>8uz_r1g_a0f</code> 溫恕（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 溫恕 | [《三國志・劉司馬梁張溫賈傳》][3212] | [JSON](8uz_r1g_a0f.json) |
| `A` | 溫恢 | [《三國志・劉司馬梁張溫賈傳》][3212] | [JSON](8uz_r1g_a0f_A.json) |
| `AA` | 溫生 | [《三國志・劉司馬梁張溫賈傳》][3212] | [JSON](8uz_r1g_a0f_AA.json) |

</details>

<details><summary><code>8xz_mlj_r3c</code> 韓千秋（南越列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 韓千秋 | [《史記・南越列傳》][3469] | [JSON](8xz_mlj_r3c.json) |
| `A` | 延年 | [《史記・建元以來侯者年表》][3949] | [JSON](8xz_mlj_r3c_A.json) |

</details>

<details><summary><code>908_816_219</code> 呂範（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 呂範 | [《三國志・朱治朱然呂範朱桓傳》][3312] | [JSON](908_816_219.json) |
| `A` | 呂氏〔呂範長子、先卒未載名〕 | [《三國志・朱治朱然呂範朱桓傳》][3312] | [JSON](908_816_219_A.json) |

</details>

<details><summary><code>932_46f_026</code> 明帝（魏，荀勖引古）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 明帝（魏，荀勖引古） | [《三國志・諸夏侯曹傳》][3202] | [JSON](932_46f_026.json) |
| `A` | 淑（平原懿公主） | [《三國志・桓二陳徐衞盧傳》][3219] | [JSON](932_46f_026_A.json) |

</details>

<details><summary><code>96a_987_925</code> 山濤（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 山濤 | [《晉書・山濤 王戎 郭舒 樂廣》][324] | [JSON](96a_987_925.json) |
| `A` | 山該〔字伯倫〕 | [《晉書・山濤 王戎 郭舒 樂廣》][324] | [JSON](96a_987_925_A.json) |
| `AA` | 山瑋〔字彥祖〕 | [《晉書・山濤 王戎 郭舒 樂廣》][324] | [JSON](96a_987_925_AA.json) |
| `AB` | 山世回 | [《晉書・山濤 王戎 郭舒 樂廣》][324] | [JSON](96a_987_925_AB.json) |
| `B` | 山淳〔字子玄〕 | [《晉書・山濤 王戎 郭舒 樂廣》][324] | [JSON](96a_987_925_B.json) |
| `C` | 山允〔字叔真〕 | [《晉書・山濤 王戎 郭舒 樂廣》][324] | [JSON](96a_987_925_C.json) |
| `D` | 山謨〔字季長〕 | [《晉書・山濤 王戎 郭舒 樂廣》][324] | [JSON](96a_987_925_D.json) |

</details>

<details><summary><code>984_9e1_5e9</code> 全琮（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 全琮 | [《三國志・賀全呂周鍾離傳》][3343] | [JSON](984_9e1_5e9.json) |
| `A` | 全寄 | [《三國志・張顧諸葛步傳》][3272] | [JSON](984_9e1_5e9_A.json) |
| `B` | 全緒 | [《三國志・張顧諸葛步傳》][3272]、[《三國志・賀全呂周鍾離傳》][3343] | [JSON](984_9e1_5e9_B.json) |
| `C` | 全吳〔全琮小子、孫權外孫〕 | [《三國志・賀全呂周鍾離傳》][3343] | [JSON](984_9e1_5e9_C.json) |

</details>

<details><summary><code>989_en9_fv0</code> 陳金寶（宋明帝陳貴妃父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陳金寶（宋明帝陳貴妃父） | [《宋書・后妃》][3578]、[《宋書・后妃》][3579] | [JSON](989_en9_fv0.json) |
| `A` | 陳妙登（宋後廢帝母） | [《梁書・皇后》][1019]、[《南史・后妃上》][1400]、[《宋書・后妃》][3578]、[《宋書・后妃》][3579] | [JSON](989_en9_fv0_A.json) |

</details>

<details><summary><code>98i_dd4_aof</code> 多同（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 多同 | [《史記・西南夷列傳》][3472] | [JSON](98i_dd4_aof.json) |
| `A` | 多同子 | [《史記・西南夷列傳》][3472] | [JSON](98i_dd4_aof_A.json) |

</details>

<details><summary><code>98q_mll_d6v</code> 蕭道生（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蕭道生 | [《南齊書・宗室》][1320]、[《南史・齊宗室》][1921]、[《南史・齊宗室》][1928] | [JSON](98q_mll_d6v.json) |
| `A` | 蕭鳳 | [《南史・齊宗室》][1929] | [JSON](98q_mll_d6v_A.json) |
| `AA` | 蕭遙光 | [《南齊書・宗室》][1320] | [JSON](98q_mll_d6v_AA.json) |
| `AB` | 蕭遙昌（字季暉，豐城公） | [《南齊書・宗室》][1320] | [JSON](98q_mll_d6v_AB.json) |
| `B` | 蕭緬（字景業，安陸昭王） | [《南齊書・宗室》][1322] | [JSON](98q_mll_d6v_B.json) |
| `BA` | 蕭寶晊（安陸王緬子，湘東王） | [《南齊書・宗室》][1322] | [JSON](98q_mll_d6v_BA.json) |
| `BB` | 蕭寶覽（江陵公，後為始安王） | [《南齊書・武十七王》][1266]、[《南齊書・宗室》][1320]、[《南齊書・宗室》][1322]、[《南齊書・宗室》][1327]、[《南史・齊宗室》][1923]、[《南史・齊武帝諸子　文惠諸子　明帝諸子》][2008] | [JSON](98q_mll_d6v_BB.json) |

</details>

<details><summary><code>995_xas_r98</code> 申（蔡昭侯）（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 申（蔡昭侯） | [《史記・管蔡世家》][3391] | [JSON](995_xas_r98.json) |
| `A` | 朔（蔡成侯） | [《史記・管蔡世家》][3391] | [JSON](995_xas_r98_A.json) |
| `AA` | 產（蔡聲侯） | [《史記・管蔡世家》][3391]、[《史記・六國年表》][3944] | [JSON](995_xas_r98_AA.json) |
| `AAA` | 元侯（蔡君） | [《史記・管蔡世家》][3391] | [JSON](995_xas_r98_AAA.json) |
| `AAAA` | 齊（蔡末侯） | [《史記・管蔡世家》][3391] | [JSON](995_xas_r98_AAAA.json) |
| `B` | 蔡昭侯質吳子（未名） | [《史記・管蔡世家》][3391] | [JSON](995_xas_r98_B.json) |

</details>

<details><summary><code>9ac_ddl_9iz</code> 殷元素（殷寧父，宋南康相）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 殷元素（殷寧父，宋南康相） | [《南史・范岫　傅昭　孔休源　江革　徐勉　許懋　殷鈞》][2463] | [JSON](9ac_ddl_9iz.json) |
| `A` | 殷寧（殷元素子、殷叡父） | [《南史・范岫　傅昭　孔休源　江革　徐勉　許懋　殷鈞》][2461]、[《南史・范岫　傅昭　孔休源　江革　徐勉　許懋　殷鈞》][2466] | [JSON](9ac_ddl_9iz_A.json) |

</details>

<details><summary><code>9c5_a31_807</code> 武沈（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 武沈 | [《晉書・庾亮》][634] | [JSON](9c5_a31_807.json) |
| `A` | 武遵 | [《晉書・庾亮》][634] | [JSON](9c5_a31_807_A.json) |

</details>

<details><summary><code>9fa_127_a71</code> 務勿塵（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 務勿塵 | [《晉書・王沈 荀顗 荀勖 馮紞》][299] | [JSON](9fa_127_a71.json) |
| `A` | 疾陸眷 | [《晉書・王沈 荀顗 荀勖 馮紞》][299] | [JSON](9fa_127_a71_A.json) |

</details>

<details><summary><code>9nk_3o3_qkj</code> 劉氏〔細陽人、嫁女呂範〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉氏〔細陽人、嫁女呂範〕 | [《三國志・朱治朱然呂範朱桓傳》][3312] | [JSON](9nk_3o3_qkj.json) |
| `A` | 劉氏〔呂範配偶、細陽劉氏女〕 | [《三國志・朱治朱然呂範朱桓傳》][3312] | [JSON](9nk_3o3_qkj_A.json) |

</details>

<details><summary><code>9nr_qwg_vuf</code> 叔孫宣伯（魯）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 叔孫宣伯（魯） | [《史記・齊太公世家》][3388] | [JSON](9nr_qwg_vuf.json) |
| `A` | 景公母（叔孫宣伯女） | [《史記・齊太公世家》][3388] | [JSON](9nr_qwg_vuf_A.json) |

</details>

<details><summary><code>9oa_4bh_lmd</code> 鄭伯（楚莊王圍鄭時）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 鄭伯（楚莊王圍鄭時） | [《史記・鄭世家》][3398] | [JSON](9oa_4bh_lmd.json) |
| `A` | 沸 | [《史記・鄭世家》][3398] | [JSON](9oa_4bh_lmd_A.json) |

</details>

<details><summary><code>9v9_cj5_dor</code> 虞潭〔本紀來源局部〕（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 虞潭〔本紀來源局部〕 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][660] | [JSON](9v9_cj5_dor.json) |
| `A` | 虞仡 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][660] | [JSON](9v9_cj5_dor_A.json) |
| `B` | 虞楚 | [《晉書・列女》][923]、[《晉書・列女》][949] | [JSON](9v9_cj5_dor_B.json) |

</details>

<details><summary><code>9vq_kh2_cfv</code> 趙達（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 趙達 | [《三國志・吳範劉惇趙達傳》][3359] | [JSON](9vq_kh2_cfv.json) |
| `A` | 趙達女〔孫權就術書錄問，無名〕 | [《三國志・吳範劉惇趙達傳》][3359] | [JSON](9vq_kh2_cfv_A.json) |

</details>

<details><summary><code>9w2_c77_53m</code> 齊桓公（12 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 齊桓公 | [《史記・齊太公世家》][3388] | [JSON](9w2_c77_53m.json) |
| `A` | 元（齊惠公） | [《史記・齊太公世家》][3388] | [JSON](9w2_c77_53m_A.json) |
| `AA` | 無野（齊頃公） | [《史記・齊太公世家》][3388] | [JSON](9w2_c77_53m_AA.json) |
| `AAA` | 環（齊靈公） | [《史記・齊太公世家》][3388] | [JSON](9w2_c77_53m_AAA.json) |
| `AAAA` | 齊莊公（崔杼時） | [《史記・齊太公世家》][3388] | [JSON](9w2_c77_53m_AAAA.json) |
| `B` | 無詭（齊桓公子） | [《史記・齊太公世家》][3388] | [JSON](9w2_c77_53m_B.json) |
| `C` | 昭（齊孝公） | [《史記・齊太公世家》][3388] | [JSON](9w2_c77_53m_C.json) |
| `D` | 潘（齊昭公） | [《史記・齊太公世家》][3388] | [JSON](9w2_c77_53m_D.json) |
| `DA` | 舍（齊昭公子） | [《史記・齊太公世家》][3388] | [JSON](9w2_c77_53m_DA.json) |
| `E` | 商人（齊懿公） | [《史記・齊太公世家》][3388] | [JSON](9w2_c77_53m_E.json) |
| `F` | 雍（齊桓公子） | [《史記・齊太公世家》][3388]、[《史記・楚世家》][3396] | [JSON](9w2_c77_53m_F.json) |
| `G` | 齊姜（申生母） | [《史記・晉世家》][3395] | [JSON](9w2_c77_53m_G.json) |

</details>

<details><summary><code>9w8_tqh_ysn</code> 陳寔（17 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陳寔 | [《後漢書・荀韓鍾陳列傳》][128] | [JSON](9w8_tqh_ysn.json) |
| `A` | 紀（陳羣父） | [《後漢書・荀韓鍾陳列傳》][128]、[《三國志・桓二陳徐衞盧傳》][3219] | [JSON](9w8_tqh_ysn_A.json) |
| `AA` | 陳群 | [《三國志・桓二陳徐衞盧傳》][3219] | [JSON](9w8_tqh_ysn_AA.json) |
| `AAA` | 陳泰 | [《三國志・桓二陳徐衞盧傳》][3219] | [JSON](9w8_tqh_ysn_AAA.json) |
| `AAAA` | 恂（陳泰子） | [《三國志・桓二陳徐衞盧傳》][3219] | [JSON](9w8_tqh_ysn_AAAA.json) |
| `AAB` | 陳羣未名另封子 | [《三國志・桓二陳徐衞盧傳》][3219] | [JSON](9w8_tqh_ysn_AAB.json) |
| `B` | 諶（陳羣叔父） | [《三國志・桓二陳徐衞盧傳》][3219] | [JSON](9w8_tqh_ysn_B.json) |
| `B*A` | 佐（陳諶孫）（來源候選；預設不接父系） | [《三國志・桓二陳徐衞盧傳》][3219] | [JSON](9w8_tqh_ysn_B%2AA.json) |
| `B*AA` | 凖（陳佐子） | [《新唐書・宰相世系一下》][3899] | [JSON](9w8_tqh_ysn_B%2AAA.json) |
| `B*AA*A` | 逵（字林道） | [《三國志・桓二陳徐衞盧傳》][3219] | [JSON](9w8_tqh_ysn_B%2AAA%2AA.json) |
| `B*AB` | 戴（凖弟） | [《三國志・桓二陳徐衞盧傳》][3219] | [JSON](9w8_tqh_ysn_B%2AAB.json) |
| `B*AC` | 徵（凖弟） | [《三國志・桓二陳徐衞盧傳》][3219] | [JSON](9w8_tqh_ysn_B%2AAC.json) |
| `B*B` | 坦（陳佐弟） | [《三國志・桓二陳徐衞盧傳》][3219] | [JSON](9w8_tqh_ysn_B%2AB.json) |
| `C` | 夔〔新唐陳氏序〕 | [《新唐書・宰相世系一下》][3899] | [JSON](9w8_tqh_ysn_C.json) |
| `D` | 洽〔新唐陳氏序〕 | [《新唐書・宰相世系一下》][3899] | [JSON](9w8_tqh_ysn_D.json) |
| `E` | 休〔新唐陳氏序〕 | [《新唐書・宰相世系一下》][3899] | [JSON](9w8_tqh_ysn_E.json) |
| `F` | 光〔新唐陳氏序〕 | [《新唐書・宰相世系一下》][3899] | [JSON](9w8_tqh_ysn_F.json) |

</details>

<details><summary><code>9wm_vgh_vz1</code> 沈僧畟（梁左民尚書）（12 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 沈僧畟（梁左民尚書） | [《陳書・列傳第十七: 沈君理 王瑒 陸繕》][68]、[《陳書・列傳第十七: 沈君理 王瑒 陸繕》][69]、[《南史・趙知禮　蔡景歷　宗元饒　韓子高　華皎　劉師知　謝岐　毛喜　沈君理　陸山才》][2757]、[《周書・列傳第40 蕭詧》][3905] | [JSON](9wm_vgh_vz1.json) |
| `A` | 沈巡（沈君理父，梁少府卿） | [《陳書・列傳第十七: 沈君理 王瑒 陸繕》][68] | [JSON](9wm_vgh_vz1_A.json) |
| `AA` | 沈君理（字仲倫，望蔡貞憲侯） | [《陳書・列傳第十七: 沈君理 王瑒 陸繕》][68] | [JSON](9wm_vgh_vz1_AA.json) |
| `AAA` | 沈婺華（陳後主皇后） | [《陳書・皇后》][31]、[《南史・后妃下》][1449]、[《南史・陳宗室諸王　　文帝諸子　宣帝諸子　後主諸子》][2640] | [JSON](9wm_vgh_vz1_AAA.json) |
| `AAB` | 沈遵儉（沈君理子） | [《陳書・列傳第十七: 沈君理 王瑒 陸繕》][68] | [JSON](9wm_vgh_vz1_AAB.json) |
| `AB` | 沈君嚴（沈君理長兄） | [《陳書・列傳第十七: 沈君理 王瑒 陸繕》][68]、[《南史・趙知禮　蔡景歷　宗元饒　韓子高　華皎　劉師知　謝岐　毛喜　沈君理　陸山才》][2756] | [JSON](9wm_vgh_vz1_AB.json) |
| `AC` | 沈叔邁（沈君理第五弟） | [《陳書・列傳第十七: 沈君理 王瑒 陸繕》][68]、[《南史・趙知禮　蔡景歷　宗元饒　韓子高　華皎　劉師知　謝岐　毛喜　沈君理　陸山才》][2758] | [JSON](9wm_vgh_vz1_AC.json) |
| `AD` | 沈君高（字季高，諡祁子） | [《陳書・列傳第十七: 沈君理 王瑒 陸繕》][68] | [JSON](9wm_vgh_vz1_AD.json) |
| `ADA` | 沈遵禮（沈君高子，為君理嗣） | [《陳書・列傳第十七: 沈君理 王瑒 陸繕》][68] | [JSON](9wm_vgh_vz1_ADA.json) |
| `ADB` | 沈氏（沈君高女，長沙王妃） | — | [JSON](9wm_vgh_vz1_ADB.json) |
| `AE` | 沈君游（周書校記作君攸） | [《周書・列傳第40 蕭詧》][3905] | [JSON](9wm_vgh_vz1_AE.json) |
| `AF` | 沈君公（沈婺華叔） | [《陳書・皇后》][29]、[《南史・趙知禮　蔡景歷　宗元饒　韓子高　華皎　劉師知　謝岐　毛喜　沈君理　陸山才》][2754] | [JSON](9wm_vgh_vz1_AF.json) |

</details>

<details><summary><code>9yf_c3t_x2w</code> 衛君父引古未名（李斯列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 衛君父引古未名 | [《史記・李斯列傳》][3443] | [JSON](9yf_c3t_x2w.json) |
| `A` | 衛君引古未名 | [《史記・李斯列傳》][3443] | [JSON](9yf_c3t_x2w_A.json) |

</details>

<details><summary><code>9zj_vf7_86a</code> 薄氏〔薄太后之父；靈文侯〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 薄氏〔薄太后之父；靈文侯〕 | [《史記・外戚世家》][3405] | [JSON](9zj_vf7_86a.json) |
| `A` | 薄太后（孝文帝母） | [《史記・外戚世家》][3405] | [JSON](9zj_vf7_86a_A.json) |

</details>

<details><summary><code>a02_614_f84</code> 曹欣之（宋徐州刺史）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 曹欣之（宋徐州刺史） | [《南史・魯爽　薛安都　鄧琬　宗越　吳喜　黃囘》][1920]、[《南史・王茂　曹景宗　席闡文　夏侯詳　吉士瞻　蔡道恭　楊公則　鄧元起　張惠紹　馮道根　康絢　昌義之》][2314] | [JSON](a02_614_f84.json) |
| `A` | 曹景宗（字子震，曹欣之子） | [《南史・王茂　曹景宗　席闡文　夏侯詳　吉士瞻　蔡道恭　楊公則　鄧元起　張惠紹　馮道根　康絢　昌義之》][2314] | [JSON](a02_614_f84_A.json) |

</details>

<details><summary><code>a04_d8f_416</code> 王允之（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王允之 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][658] | [JSON](a04_d8f_416.json) |
| `A` | 王晞之 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][658] | [JSON](a04_d8f_416_A.json) |
| `AA` | 王肇之 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][658] | [JSON](a04_d8f_416_AA.json) |

</details>

<details><summary><code>a13_5fp_pek</code> 梁襄王（趙世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 梁襄王 | [《史記・趙世家》][3399] | [JSON](a13_5fp_pek.json) |
| `A` | 嗣 | [《史記・趙世家》][3399] | [JSON](a13_5fp_pek_A.json) |

</details>

<details><summary><code>a1c_ag0_842</code> 芮祉（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 芮祉 | [《三國志・潘濬陸凱傳》][3351] | [JSON](a1c_ag0_842.json) |
| `A` | 芮玄 | [《三國志・潘濬陸凱傳》][3351] | [JSON](a1c_ag0_842_A.json) |
| `AA` | 芮氏〔芮玄女、孫登妃〕 | [《三國志・潘濬陸凱傳》][3351] | [JSON](a1c_ag0_842_AA.json) |
| `B` | 芮良 | [《三國志・潘濬陸凱傳》][3351] | [JSON](a1c_ag0_842_B.json) |

</details>

<details><summary><code>a1f_f17_ccb</code> 荀衢（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 荀衢 | [《三國志・二荀賈傳》][3204] | [JSON](a1f_f17_ccb.json) |
| `A` | 荀祈 | [《三國志・二荀賈傳》][3204] | [JSON](a1f_f17_ccb_A.json) |

</details>

<details><summary><code>a28_f5c_105</code> 曹洪（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 曹洪 | [《三國志・二荀賈傳》][3204] | [JSON](a28_f5c_105.json) |
| `A` | 曹氏（荀粲妻，曹洪女） | [《三國志・二荀賈傳》][3204] | [JSON](a28_f5c_105_A.json) |

</details>

<details><summary><code>a7e_y62_4rv</code> 陸胤〔字敬宗、陸凱弟〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陸胤〔字敬宗、陸凱弟〕 | [《三國志・潘濬陸凱傳》][3350] | [JSON](a7e_y62_4rv.json) |
| `A` | 陸式〔陸胤子、柴桑督〕 | [《三國志・潘濬陸凱傳》][3350]、[《三國志・潘濬陸凱傳》][3349] | [JSON](a7e_y62_4rv_A.json) |

</details>

<details><summary><code>a7k_sl0_d7u</code> 金王孫（外戚世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 金王孫 | [《史記・外戚世家》][3405] | [JSON](a7k_sl0_d7u.json) |
| `A` | 修成君 | [《史記・外戚世家》][3405]、[《史記・淮南衡山列傳》][3474] | [JSON](a7k_sl0_d7u_A.json) |

</details>

<details><summary><code>a8f_ec8_e74</code> 王澤（18 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王澤 | [《三國志・徐胡二王傳》][3223] | [JSON](a8f_ec8_e74.json) |
| `A` | 王昶 | [《三國志・徐胡二王傳》][3223] | [JSON](a8f_ec8_e74_A.json) |
| `AA` | 王湛 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][646] | [JSON](a8f_ec8_e74_AA.json) |
| `AAA` | 王承 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][646] | [JSON](a8f_ec8_e74_AAA.json) |
| `AAAA` | 王述 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][646] | [JSON](a8f_ec8_e74_AAAA.json) |
| `AAAAA` | 王坦之 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][646] | [JSON](a8f_ec8_e74_AAAAA.json) |
| `AAAAAA` | 王愷 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][646] | [JSON](a8f_ec8_e74_AAAAAA.json) |
| `AAAAAB` | 王愉 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][646] | [JSON](a8f_ec8_e74_AAAAAB.json) |
| `AAAAABA` | 王綏 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][646] | [JSON](a8f_ec8_e74_AAAAABA.json) |
| `AAAAAC` | 王國寶 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][646] | [JSON](a8f_ec8_e74_AAAAAC.json) |
| `AAAAAD` | 王忱 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][646] | [JSON](a8f_ec8_e74_AAAAAD.json) |
| `AB` | 王渾 | [《晉書・王渾 王濬 唐彬》][317] | [JSON](a8f_ec8_e74_AB.json) |
| `ABA` | 王尚 | [《晉書・王渾 王濬 唐彬》][317] | [JSON](a8f_ec8_e74_ABA.json) |
| `ABB` | 王濟 | [《晉書・王渾 王濬 唐彬》][317] | [JSON](a8f_ec8_e74_ABB.json) |
| `ABBA` | 王卓 | [《晉書・王渾 王濬 唐彬》][317] | [JSON](a8f_ec8_e74_ABBA.json) |
| `ABBB` | 王聿 | [《晉書・王渾 王濬 唐彬》][317] | [JSON](a8f_ec8_e74_ABBB.json) |
| `ABC` | 王澄〔王濟弟〕 | [《晉書・王渾 王濬 唐彬》][317] | [JSON](a8f_ec8_e74_ABC.json) |
| `AC` | 王深（字道冲，王昶子） | [《三國志・徐胡二王傳》][3223] | [JSON](a8f_ec8_e74_AC.json) |

</details>

<details><summary><code>a9m_987_rss</code> 叔牙（莊公弟）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 叔牙（莊公弟） | [《史記・魯周公世家》][3389] | [JSON](a9m_987_rss.json) |
| `A` | 叔牙子（未名） | [《史記・魯周公世家》][3389] | [JSON](a9m_987_rss_A.json) |

</details>

<details><summary><code>a9v_t0d_3va</code> 晉惠公（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 晉惠公 | [《史記・晉世家》][3395] | [JSON](a9v_t0d_3va.json) |
| `A` | 晉懷公 | [《史記・晉世家》][3395] | [JSON](a9v_t0d_3va_A.json) |
| `B` | 妾（梁伯女所生女） | [《史記・晉世家》][3395] | [JSON](a9v_t0d_3va_B.json) |

</details>

<details><summary><code>aa6_83c_juy</code> 謝裒（65 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 謝裒 | [《南史・謝晦　謝裕　謝方明　謝靈運》][1491] | [JSON](aa6_83c_juy.json) |
| `A` | 謝據 | [《南史・謝晦　謝裕　謝方明　謝靈運》][1491] | [JSON](aa6_83c_juy_A.json) |
| `AA` | 謝朗 | [《晉書・謝尚 謝安》][688] | [JSON](aa6_83c_juy_AA.json) |
| `AAA` | 謝重 | [《晉書・謝尚 謝安》][688] | [JSON](aa6_83c_juy_AAA.json) |
| `AAA*A` | 謝紹 | [《南史・謝晦　謝裕　謝方明　謝靈運》][1491]、[《宋書・謝晦》][3601]、[《宋書・謝晦》][3602] | [JSON](aa6_83c_juy_AAA%2AA.json) |
| `AAA*B` | 謝世猷 | [《宋書・謝晦》][3601]、[《宋書・謝晦》][3602] | [JSON](aa6_83c_juy_AAA%2AB.json) |
| `AAAA` | 謝晦 | [《宋書・謝晦》][3601] | [JSON](aa6_83c_juy_AAAA.json) |
| `AAAAA` | 謝世休 | [《宋書・謝晦》][3601]、[《宋書・謝晦》][3602] | [JSON](aa6_83c_juy_AAAAA.json) |
| `AAAAB` | 謝晦女（彭城王義康妃） | [《南史・謝晦　謝裕　謝方明　謝靈運》][1491] | [JSON](aa6_83c_juy_AAAAB.json) |
| `AAAB` | 謝絢 | [《晉書・謝尚 謝安》][688]、[《南史・謝晦　謝裕　謝方明　謝靈運》][1491] | [JSON](aa6_83c_juy_AAAB.json) |
| `AAABA` | 謝世基 | [《宋書・謝晦》][3601]、[《宋書・謝晦》][3602] | [JSON](aa6_83c_juy_AAABA.json) |
| `AAAC` | 謝氏（荀伯子妻） | [《宋書・范泰 王准之 王韶之 荀伯子》][3750] | [JSON](aa6_83c_juy_AAAC.json) |
| `AAAD` | 謝瞻 | [《宋書・謝瞻 孔琳之》][3740] | [JSON](aa6_83c_juy_AAAD.json) |
| `AAAE` | 㬭 | [《宋書・謝瞻 孔琳之》][3740] | [JSON](aa6_83c_juy_AAAE.json) |
| `AAAEA` | 世平 | [《南史・謝晦　謝裕　謝方明　謝靈運》][1491]、[《宋書・謝晦》][3601]、[《宋書・謝晦》][3602]、[《宋書・謝瞻 孔琳之》][3740] | [JSON](aa6_83c_juy_AAAEA.json) |
| `AAAF` | 謝遯 | [《宋書・謝晦》][3601]、[《宋書・謝晦》][3602] | [JSON](aa6_83c_juy_AAAF.json) |
| `AB` | 謝允 | [《南史・謝晦　謝裕　謝方明　謝靈運》][1495] | [JSON](aa6_83c_juy_AB.json) |
| `ABA` | 謝純 | [《宋書・庾悅 王誕 謝景仁 袁湛 褚叔度》][3730] | [JSON](aa6_83c_juy_ABA.json) |
| `ABA*A` | 謝沈（謝純孫） | [《晉書・陳壽 王長文 虞溥 司馬彪 王隱 虞預 孫盛 干寶 鄧粲 謝沈 習鑿齒 徐廣》][723]、[《宋書・庾悅 王誕 謝景仁 袁湛 褚叔度》][3730] | [JSON](aa6_83c_juy_ABA%2AA.json) |
| `ABB` | 謝甝 | [《南史・謝晦　謝裕　謝方明　謝靈運》][1493] | [JSON](aa6_83c_juy_ABB.json) |
| `ABC` | 謝述 | [《宋書・庾悅 王誕 謝景仁 袁湛 褚叔度》][3732] | [JSON](aa6_83c_juy_ABC.json) |
| `ABCA` | 謝約 | [《宋書・庾悅 王誕 謝景仁 袁湛 褚叔度》][3732] | [JSON](aa6_83c_juy_ABCA.json) |
| `ABCB` | 謝緯 | [《宋書・庾悅 王誕 謝景仁 袁湛 褚叔度》][3732] | [JSON](aa6_83c_juy_ABCB.json) |
| `ABCBA` | 謝朓 | [《南史・謝晦　謝裕　謝方明　謝靈運》][1494] | [JSON](aa6_83c_juy_ABCBA.json) |
| `ABCBAA` | 謝謨 | [《南史・謝晦　謝裕　謝方明　謝靈運》][1494] | [JSON](aa6_83c_juy_ABCBAA.json) |
| `B` | 謝安 | [《晉書・謝尚 謝安》][688] | [JSON](aa6_83c_juy_B.json) |
| `B*A` | 謝璞 | [《南史・謝晦　謝裕　謝方明　謝靈運》][1492] | [JSON](aa6_83c_juy_B%2AA.json) |
| `BA` | 謝琰 | [《晉書・謝尚 謝安》][688] | [JSON](aa6_83c_juy_BA.json) |
| `BAA` | 謝肇 | [《晉書・謝尚 謝安》][688] | [JSON](aa6_83c_juy_BAA.json) |
| `BAB` | 謝峻 | [《晉書・謝尚 謝安》][688] | [JSON](aa6_83c_juy_BAB.json) |
| `BAC` | 謝混 | [《南史・謝弘微》][1498] | [JSON](aa6_83c_juy_BAC.json) |
| `BACA` | 謝氏（殷叡妻） | [《宋書・王惠 謝弘微 王球》][3743] | [JSON](aa6_83c_juy_BACA.json) |
| `BB` | 謝氏（王瑉妻） | [《晉書・謝尚 謝安》][688] | [JSON](aa6_83c_juy_BB.json) |
| `C` | 謝奕 | [《晉書・謝尚 謝安》][688] | [JSON](aa6_83c_juy_C.json) |
| `CA` | 謝康 | [《晉書・謝尚 謝安》][688] | [JSON](aa6_83c_juy_CA.json) |
| `CB` | 謝泉 | [《晉書・謝尚 謝安》][688] | [JSON](aa6_83c_juy_CB.json) |
| `CC` | 謝靖 | [《晉書・謝尚 謝安》][688] | [JSON](aa6_83c_juy_CC.json) |
| `CD` | 謝玄 | [《晉書・謝尚 謝安》][688] | [JSON](aa6_83c_juy_CD.json) |
| `CDA` | 謝瑍 | [《晉書・謝尚 謝安》][688] | [JSON](aa6_83c_juy_CDA.json) |
| `CDAA` | 謝靈運 | [《宋書・謝靈運》][3771] | [JSON](aa6_83c_juy_CDAA.json) |
| `CDAAA` | 鳯（謝靈運子） | [《宋書・謝靈運》][3771] | [JSON](aa6_83c_juy_CDAAA.json) |
| `CDAAB` | 謝鳳 | [《南史・謝晦　謝裕　謝方明　謝靈運》][1480] | [JSON](aa6_83c_juy_CDAAB.json) |
| `CDAABA` | 謝超宗 | [《南齊書・謝超宗 劉祥》][1253]、[《南齊書・謝超宗 劉祥》][1252] | [JSON](aa6_83c_juy_CDAABA.json) |
| `CDAABAA` | 謝才卿 | [《南齊書・謝超宗 劉祥》][1251]、[《南齊書・謝超宗 劉祥》][1253]、[《南齊書・謝超宗 劉祥》][1252]、[《南史・謝晦　謝裕　謝方明　謝靈運》][1488] | [JSON](aa6_83c_juy_CDAABAA.json) |
| `CDAABAAA` | 謝藻 | [《梁書・文學下》][1152]、[《梁書・文學下》][1153]、[《梁書・文學下》][1154]、[《南史・謝晦　謝裕　謝方明　謝靈運》][1496] | [JSON](aa6_83c_juy_CDAABAAA.json) |
| `CDAABAB` | 謝幾卿 | [《梁書・文學下》][1152]、[《梁書・文學下》][1153] | [JSON](aa6_83c_juy_CDAABAB.json) |
| `CE` | 謝道韞 | [《晉書・列女》][942]、[《晉書・列女》][943] | [JSON](aa6_83c_juy_CE.json) |
| `D` | 謝萬 | [《晉書・謝尚 謝安》][688] | [JSON](aa6_83c_juy_D.json) |
| `DA` | 謝氏（王珣妻） | [《晉書・謝尚 謝安》][688] | [JSON](aa6_83c_juy_DA.json) |
| `DB` | 謝韶 | [《晉書・謝尚 謝安》][688] | [JSON](aa6_83c_juy_DB.json) |
| `DBA` | 謝思 | [《南史・謝弘微》][1498]、[《宋書・王惠 謝弘微 王球》][3743] | [JSON](aa6_83c_juy_DBA.json) |
| `DBAA` | 謝曜 | [《南史・謝弘微》][1498] | [JSON](aa6_83c_juy_DBAA.json) |
| `DBAB` | 謝弘微 | [《宋書・王惠 謝弘微 王球》][3743] | [JSON](aa6_83c_juy_DBAB.json) |
| `DBABA` | 謝莊 | [《宋書・謝莊 王景文》][3804] | [JSON](aa6_83c_juy_DBABA.json) |
| `DBABAA` | 謝颺 | [《南齊書・江斆 何昌㝢 謝𤅢 王思遠》][1313]、[《南史・后妃上》][1434]、[《宋書・謝莊 王景文》][3804] | [JSON](aa6_83c_juy_DBABAA.json) |
| `DBABAAA` | 謝梵境〔宋順帝皇后〕 | [《南史・后妃上》][1434]、[《宋書・后妃》][3593]、[《宋書・后妃》][3592]、[《宋書・謝莊 王景文》][3804] | [JSON](aa6_83c_juy_DBABAAA.json) |
| `DBABAB` | 謝朏 | [《梁書・謝朏 弟子覽》][1031] | [JSON](aa6_83c_juy_DBABAB.json) |
| `DBABABA` | 諼〔謝朏子〕 | [《梁書・謝朏 弟子覽》][1031] | [JSON](aa6_83c_juy_DBABABA.json) |
| `DBABABB` | 篹〔謝朏次子〕 | [《梁書・謝朏 弟子覽》][1031] | [JSON](aa6_83c_juy_DBABABB.json) |
| `DBABAC` | 謝𤅢〔字義潔〕 | [《南齊書・江斆 何昌㝢 謝𤅢 王思遠》][1313] | [JSON](aa6_83c_juy_DBABAC.json) |
| `DBABACA` | 謝舉（字言揚） | [《梁書・王僧孺 張率 劉孝綽 王筠》][1107]、[《梁書・王僧孺 張率 劉孝綽 王筠》][1106]、[《南史・謝弘微》][1499]、[《南史・范岫　傅昭　孔休源　江革　徐勉　許懋　殷鈞》][2450] | [JSON](aa6_83c_juy_DBABACA.json) |
| `DBABAD` | 顥〔謝𤅢兄，字仁悠〕 | [《南齊書・江斆 何昌㝢 謝𤅢 王思遠》][1313] | [JSON](aa6_83c_juy_DBABAD.json) |
| `DBABAE` | 嵷〔謝𤅢兄〕 | [《南齊書・江斆 何昌㝢 謝𤅢 王思遠》][1313] | [JSON](aa6_83c_juy_DBABAE.json) |
| `E` | 謝石 | [《晉書・謝尚 謝安》][688] | [JSON](aa6_83c_juy_E.json) |
| `EA` | 謝汪 | [《晉書・謝尚 謝安》][688] | [JSON](aa6_83c_juy_EA.json) |

</details>

<details><summary><code>aa9_7e9_5b9</code> 魯宗之（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 魯宗之 | [《晉書・桓彝》][638] | [JSON](aa9_7e9_5b9.json) |
| `A` | 魯軌 | [《南史・魯爽　薛安都　鄧琬　宗越　吳喜　黃囘》][1909] | [JSON](aa9_7e9_5b9_A.json) |

</details>

<details><summary><code>acg_se3_w5x</code> 周呂侯（呂后兄）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 周呂侯（呂后兄） | [《史記・呂后本紀》][3382] | [JSON](acg_se3_w5x.json) |
| `A` | 呂台 | [《史記・呂后本紀》][3382] | [JSON](acg_se3_w5x_A.json) |
| `B` | 呂產 | [《史記・呂后本紀》][3382] | [JSON](acg_se3_w5x_B.json) |

</details>

<details><summary><code>acp_3ec_zvn</code> 李頡（李郃父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李頡（李郃父） | [《後漢書・方術列傳》][133] | [JSON](acp_3ec_zvn.json) |
| `A` | 李郃（字孟節） | [《後漢書・方術列傳》][133] | [JSON](acp_3ec_zvn_A.json) |

</details>

<details><summary><code>ae2_620_2bc</code> 袁渙（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 袁渙 | [《三國志・袁張涼國田王邴管傳》][3206] | [JSON](ae2_620_2bc.json) |
| `A` | 袁㝢 | [《三國志・袁張涼國田王邴管傳》][3206] | [JSON](ae2_620_2bc_A.json) |
| `B` | 袁準 | [《晉書・顧和 袁瑰 江逌 車胤 殷顗 王雅》][743]、[《三國志・袁張涼國田王邴管傳》][3206] | [JSON](ae2_620_2bc_B.json) |

</details>

<details><summary><code>ae4_588_bdb</code> 鄭泰（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 鄭泰 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][345] | [JSON](ae4_588_bdb.json) |
| `A` | 鄭袤〔字林叔〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][345] | [JSON](ae4_588_bdb_A.json) |
| `AA` | 鄭質〔鄭袤子〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][345] | [JSON](ae4_588_bdb_AA.json) |
| `AB` | 鄭舒〔鄭袤子〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][345] | [JSON](ae4_588_bdb_AB.json) |
| `AC` | 鄭詡〔鄭袤子〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][345] | [JSON](ae4_588_bdb_AC.json) |
| `AD` | 鄭稱〔鄭袤子〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][345] | [JSON](ae4_588_bdb_AD.json) |
| `AE` | 鄭予〔鄭袤子〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][345] | [JSON](ae4_588_bdb_AE.json) |

</details>

<details><summary><code>ae7_dcf_084</code> 范汪（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 范汪 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][643] | [JSON](ae7_dcf_084.json) |
| `A` | 范蓋（范汪女，王坦之妻） | [《世說新語・方正》][3508] | [JSON](ae7_dcf_084_A.json) |

</details>

<details><summary><code>afj_vl8_7fu</code> 安丘侯説（萬石張叔列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 安丘侯説 | [《史記・萬石張叔列傳》][3459] | [JSON](afj_vl8_7fu.json) |
| `A` | 張歐 | [《史記・萬石張叔列傳》][3459] | [JSON](afj_vl8_7fu_A.json) |

</details>

<details><summary><code>agx_sqm_4ou</code> 張耳（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張耳 | [《史記・張耳陳餘列傳》][3445] | [JSON](agx_sqm_4ou.json) |
| `A` | 張敖 | [《史記・張耳陳餘列傳》][3445] | [JSON](agx_sqm_4ou_A.json) |
| `AA` | 張偃 | [《史記・呂后本紀》][3382]、[《史記・張耳陳餘列傳》][3445] | [JSON](agx_sqm_4ou_AA.json) |
| `AB` | 張壽 | [《史記・張耳陳餘列傳》][3445] | [JSON](agx_sqm_4ou_AB.json) |
| `AC` | 張侈 | [《史記・張耳陳餘列傳》][3445] | [JSON](agx_sqm_4ou_AC.json) |

</details>

<details><summary><code>ant_dk4_dds</code> 張稷（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張稷 | [《南史・張裕》][1686] | [JSON](ant_dk4_dds.json) |
| `A` | 張楚瑗（張稷長女） | [《梁書・王亮 張稷 王瑩》][1035]、[《梁書・王亮 張稷 王瑩》][1036]、[《南史・張裕》][1681] | [JSON](ant_dk4_dds_A.json) |
| `B` | 張嵊（字四山） | [《南史・張裕》][1691] | [JSON](ant_dk4_dds_B.json) |
| `C` | 張伊（字懷尹，張嵊弟） | [《南史・張裕》][1686]、[《南史・張裕》][1697] | [JSON](ant_dk4_dds_C.json) |

</details>

<details><summary><code>ao3_0fy_d45</code> 秦昭王（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 秦昭王 | [《史記・范睢蔡澤列傳》][3435] | [JSON](ao3_0fy_d45.json) |
| `A` | 秦孝文王 | [《史記・呂不韋列傳》][3441] | [JSON](ao3_0fy_d45_A.json) |
| `AA` | 秦莊襄王 | [《史記・呂不韋列傳》][3441] | [JSON](ao3_0fy_d45_AA.json) |
| `AAA` | 秦始皇帝 | [《史記・秦始皇本紀》][3379] | [JSON](ao3_0fy_d45_AAA.json) |
| `AAAA` | 胡亥 | [《史記・秦始皇本紀》][3379] | [JSON](ao3_0fy_d45_AAAA.json) |
| `AAAB` | 扶蘇 | [《史記・李斯列傳》][3443] | [JSON](ao3_0fy_d45_AAAB.json) |

</details>

<details><summary><code>aoz_jaz_82c</code> 馮朝（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 馮朝 | [《三國志・三嗣主傳》][3236] | [JSON](aoz_jaz_82c.json) |
| `A` | 馮純 | [《三國志・妃嬪傳》][3247] | [JSON](aoz_jaz_82c_A.json) |

</details>

<details><summary><code>apr_7dg_tdd</code> 謝方明（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 謝方明 | [《宋書・張茂度 庾登之 謝方明 江夷》][3737] | [JSON](apr_7dg_tdd.json) |
| `A` | 惠連 | [《宋書・謝靈運》][3771] | [JSON](apr_7dg_tdd_A.json) |

</details>

<details><summary><code>ath_xsq_n4i</code> 魯定公（11 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 魯定公 | [《史記・魯周公世家》][3389] | [JSON](ath_xsq_n4i.json) |
| `A` | 魯哀公 | [《史記・魯周公世家》][3389] | [JSON](ath_xsq_n4i_A.json) |
| `AA` | 寧（魯悼公） | [《史記・魯周公世家》][3389] | [JSON](ath_xsq_n4i_AA.json) |
| `AAA` | 嘉（魯元公） | [《史記・魯周公世家》][3389] | [JSON](ath_xsq_n4i_AAA.json) |
| `AAAA` | 顯（魯穆公） | [《史記・魯周公世家》][3389] | [JSON](ath_xsq_n4i_AAAA.json) |
| `AAAAA` | 奮（魯共公） | [《史記・魯周公世家》][3389] | [JSON](ath_xsq_n4i_AAAAA.json) |
| `AAAAAA` | 屯（魯康公） | [《史記・魯周公世家》][3389] | [JSON](ath_xsq_n4i_AAAAAA.json) |
| `AAAAAAA` | 匽（魯景公） | [《史記・魯周公世家》][3389] | [JSON](ath_xsq_n4i_AAAAAAA.json) |
| `AAAAAAAA` | 叔（魯平公） | [《史記・魯周公世家》][3389] | [JSON](ath_xsq_n4i_AAAAAAAA.json) |
| `AAAAAAAAA` | 賈（魯文公） | [《史記・魯周公世家》][3389] | [JSON](ath_xsq_n4i_AAAAAAAAA.json) |
| `AAAAAAAAAA` | 讎（魯頃公） | [《史記・魯周公世家》][3389] | [JSON](ath_xsq_n4i_AAAAAAAAAA.json) |

</details>

<details><summary><code>av0_ly9_952</code> 垣遵（垣護之伯父）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 垣遵（垣護之伯父） | [《南史・王懿　到彥之　垣護之　張興世》][1601]、[《宋書・胡藩 劉康祖 垣護之 張興世》][3714] | [JSON](av0_ly9_952.json) |
| `A` | 垣閬（垣遵子） | [《宋書・胡藩 劉康祖 垣護之 張興世》][3708]、[《宋書・胡藩 劉康祖 垣護之 張興世》][3711] | [JSON](av0_ly9_952_A.json) |
| `B` | 垣閎（閬弟，昇明末右衞將軍） | [《南史・王懿　到彥之　垣護之　張興世》][1600] | [JSON](av0_ly9_952_B.json) |

</details>

<details><summary><code>ax0_dwk_ohy</code> 丘靈鞠（丘遲父，齊太中大夫）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 丘靈鞠（丘遲父，齊太中大夫） | [《南史・文學》][2957] | [JSON](ax0_dwk_ohy.json) |
| `A` | 丘遲（字希範） | [《梁書・文學上》][1136]、[《南史・文學》][2954] | [JSON](ax0_dwk_ohy_A.json) |

</details>

<details><summary><code>axs_5y7_p7w</code> 韋玄（韋叡祖）（11 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 韋玄（韋叡祖） | [《梁書・柳惔 弟忱 席闡文 韋叡 族弟愛》][1030]、[《南史・循吏》][2787] | [JSON](axs_5y7_p7w.json) |
| `A` | 韋祖歸（寧遠長史） | [《梁書・柳惔 弟忱 席闡文 韋叡 族弟愛》][1030] | [JSON](axs_5y7_p7w_A.json) |
| `AA` | 韋叡（字懷文） | [《南史・韋叡　裴邃》][2419] | [JSON](axs_5y7_p7w_AA.json) |
| `AAA` | 韋放（字元直） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][1083] | [JSON](axs_5y7_p7w_AAA.json) |
| `AAAA` | 韋粲（《梁書》字長蒨） | [《南史・韋叡　裴邃》][2412] | [JSON](axs_5y7_p7w_AAAA.json) |
| `AAAAA` | 韋臧（字君理） | [《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][1123]、[《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][1124] | [JSON](axs_5y7_p7w_AAAAA.json) |
| `AAAAB` | 韋尼（韋粲子） | [《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][1122] | [JSON](axs_5y7_p7w_AAAAB.json) |
| `AAAB` | 韋助（韋粲弟） | [《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][1122] | [JSON](axs_5y7_p7w_AAAB.json) |
| `AAAC` | 韋警（韋粲弟） | [《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][1122] | [JSON](axs_5y7_p7w_AAAC.json) |
| `AAAD` | 韋構（韋粲弟） | [《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][1122] | [JSON](axs_5y7_p7w_AAAD.json) |
| `AAAE` | 韋岐（韋放子，娶張率女） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][1083]、[《南史・韋叡　裴邃》][2415] | [JSON](axs_5y7_p7w_AAAE.json) |

</details>

<details><summary><code>b0c_13f_c3a</code> 王衍（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王衍 | [《晉書・山濤 王戎 郭舒 樂廣》][328] | [JSON](b0c_13f_c3a.json) |
| `A` | 王衍長女〔賈后為謐聘之〕 | [《晉書・愍懷太子》][406] | [JSON](b0c_13f_c3a_A.json) |

</details>

<details><summary><code>b1r_inb_fts</code> 樊噲（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 樊噲 | [《史記・樊酈滕灌列傳》][3451] | [JSON](b1r_inb_fts.json) |
| `A` | 樊市人 | [《史記・樊酈滕灌列傳》][3451] | [JSON](b1r_inb_fts_A.json) |
| `B` | 樊伉 | [《史記・樊酈滕灌列傳》][3451] | [JSON](b1r_inb_fts_B.json) |

</details>

<details><summary><code>b21_e55_8bd</code> 劉琨（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉琨 | [《晉書・劉琨 祖逖》][516] | [JSON](b21_e55_8bd.json) |
| `A` | 劉群〔劉琨子〕 | [《晉書・劉琨 祖逖》][517] | [JSON](b21_e55_8bd_A.json) |

</details>

<details><summary><code>b59_d2b_609</code> 陳伯之（濟陰睢陵人）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陳伯之（濟陰睢陵人） | [《南史・陳伯之　陳慶之　蘭欽》][2470] | [JSON](b59_d2b_609.json) |
| `A` | 陳虎牙（陳伯之子） | [《南史・陳伯之　陳慶之　蘭欽》][2472] | [JSON](b59_d2b_609_A.json) |

</details>

<details><summary><code>b5c_v7o_svc</code> 徐超之（齊鬱林太守）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 徐超之（齊鬱林太守） | [《陳書・列傳第二十: 徐陵》][74]、[《南史・賀瑒　司馬褧　朱异　顧協　徐摛　鮑泉》][2512] | [JSON](b5c_v7o_svc.json) |
| `A` | 徐摛（徐陵父，梁太子左衛率） | [《南史・賀瑒　司馬褧　朱异　顧協　徐摛　鮑泉》][2512] | [JSON](b5c_v7o_svc_A.json) |
| `AA` | 徐陵（字孝穆，東海郯人） | [《南史・賀瑒　司馬褧　朱异　顧協　徐摛　鮑泉》][2515] | [JSON](b5c_v7o_svc_AA.json) |

</details>

<details><summary><code>b7k_v7g_vfe</code> 杜元（寧浦太守，杜慧度曾祖）（8 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 杜元（寧浦太守，杜慧度曾祖） | [《南史・循吏》][2794]、[《宋書・良吏》][3813] | [JSON](b7k_v7g_vfe.json) |
| `*A` | 杜瑗（字道言，交州刺史） | [《宋書・良吏》][3814] | [JSON](b7k_v7g_vfe_%2AA.json) |
| `*AA` | 杜玄之（杜瑗第三子） | [《宋書・良吏》][3814] | [JSON](b7k_v7g_vfe_%2AAA.json) |
| `*AB` | 杜慧度（交州刺史） | [《宋書・良吏》][3813] | [JSON](b7k_v7g_vfe_%2AAB.json) |
| `*ABA` | 杜弘文（杜慧度長子） | [《宋書・良吏》][3812] | [JSON](b7k_v7g_vfe_%2AABA.json) |
| `*ABB` | 杜弘猷（杜弘文弟） | [《南史・循吏》][2793]、[《宋書・良吏》][3812] | [JSON](b7k_v7g_vfe_%2AABB.json) |
| `*AC` | 杜慧期（交阯太守） | [《宋書・良吏》][3813] | [JSON](b7k_v7g_vfe_%2AAC.json) |
| `*AD` | 杜章民（九真太守） | [《宋書・庾悅 王誕 謝景仁 袁湛 褚叔度》][3724]、[《宋書・良吏》][3813] | [JSON](b7k_v7g_vfe_%2AAD.json) |

</details>

<details><summary><code>bb6_de0_sx1</code> 章景明（章要兒父，本姓鈕）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 章景明（章要兒父，本姓鈕） | [《陳書・皇后》][34] | [JSON](bb6_de0_sx1.json) |
| `A` | 章要兒（陳武宣皇后） | [《陳書・皇后》][34]、[《南史・后妃下》][1456]、[《南史・陳宗室諸王　　文帝諸子　宣帝諸子　後主諸子》][2589] | [JSON](bb6_de0_sx1_A.json) |

</details>

<details><summary><code>bdx_txf_e62</code> 垣敞（垣護之祖）（9 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 垣敞（垣護之祖） | [《宋書・胡藩 劉康祖 垣護之 張興世》][3704]、[《宋書・胡藩 劉康祖 垣護之 張興世》][3706] | [JSON](bdx_txf_e62.json) |
| `A` | 垣苗（垣護之父） | [《南史・王懿　到彥之　垣護之　張興世》][1601]、[《宋書・胡藩 劉康祖 垣護之 張興世》][3714] | [JSON](bdx_txf_e62_A.json) |
| `AA` | 垣護之（字彥宗） | [《宋書・胡藩 劉康祖 垣護之 張興世》][3715] | [JSON](bdx_txf_e62_AA.json) |
| `AAA` | 垣承祖（護之子，承益陽縣侯） | [《宋書・胡藩 劉康祖 垣護之 張興世》][3707]、[《宋書・胡藩 劉康祖 垣護之 張興世》][3708] | [JSON](bdx_txf_e62_AAA.json) |
| `AAAA` | 垣顯宗（承祖子） | [《宋書・胡藩 劉康祖 垣護之 張興世》][3708]、[《宋書・胡藩 劉康祖 垣護之 張興世》][3712] | [JSON](bdx_txf_e62_AAAA.json) |
| `AAB` | 垣恭祖（護之次子） | [《宋書・胡藩 劉康祖 垣護之 張興世》][3708] | [JSON](bdx_txf_e62_AAB.json) |
| `AAC` | 垣襲祖（南史所載護之子、淮陽太守） | [《南史・王懿　到彥之　垣護之　張興世》][1603] | [JSON](bdx_txf_e62_AAC.json) |
| `AB` | 垣詢之（護之弟、崇祖父） | [《宋書・胡藩 劉康祖 垣護之 張興世》][3713] | [JSON](bdx_txf_e62_AB.json) |
| `ABA` | 垣崇祖（字敬遠，一字僧寶） | [《南史・王懿　到彥之　垣護之　張興世》][1599] | [JSON](bdx_txf_e62_ABA.json) |

</details>

<details><summary><code>bm8_bzq_1ee</code> 觀起（蔡大夫）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 觀起（蔡大夫） | [《史記・楚世家》][3396] | [JSON](bm8_bzq_1ee.json) |
| `A` | 觀從（楚變亂謀者） | [《史記・楚世家》][3396] | [JSON](bm8_bzq_1ee_A.json) |

</details>

<details><summary><code>bn4_lhp_9h1</code> 姑容（杞桓公）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 姑容（杞桓公） | [《史記・陳杞世家》][3392] | [JSON](bn4_lhp_9h1.json) |
| `A` | 丐（杞孝公） | [《史記・陳杞世家》][3392] | [JSON](bn4_lhp_9h1_A.json) |

</details>

<details><summary><code>buv_igi_gpn</code> 帝乙（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 帝乙 | [《史記・殷本紀》][3376] | [JSON](buv_igi_gpn.json) |
| `A` | 微子啓 | [《史記・宋微子世家》][3394] | [JSON](buv_igi_gpn_A.json) |

</details>

<details><summary><code>bvb_d1z_fd0</code> 尉佗（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 尉佗 | [《史記・南越列傳》][3469] | [JSON](bvb_d1z_fd0.json) |
| `*A` | 胡 | [《史記・南越列傳》][3469] | [JSON](bvb_d1z_fd0_%2AA.json) |
| `*AA` | 嬰齊 | [《史記・南越列傳》][3469] | [JSON](bvb_d1z_fd0_%2AAA.json) |
| `*AAA` | 興 | [《史記・南越列傳》][3469] | [JSON](bvb_d1z_fd0_%2AAAA.json) |
| `*AAB` | 次公 | [《史記・南越列傳》][3469] | [JSON](bvb_d1z_fd0_%2AAAB.json) |
| `*AAC` | 建德 | [《史記・南越列傳》][3469] | [JSON](bvb_d1z_fd0_%2AAAC.json) |

</details>

<details><summary><code>bwv_ob8_6xi</code> 共敖（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 共敖 | [《史記・項羽本紀》][3380]、[《史記・秦楚之際月表》][3945] | [JSON](bwv_ob8_6xi.json) |
| `A` | 共尉 | [《史記・荊燕世家》][3407]、[《史記・秦楚之際月表》][3945] | [JSON](bwv_ob8_6xi_A.json) |

</details>

<details><summary><code>c0i_eah_y59</code> 咎（韓世家釐王候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 咎 | [《史記・韓世家》][3401] | [JSON](c0i_eah_y59.json) |
| `A` | 桓惠王 | [《史記・韓世家》][3401] | [JSON](c0i_eah_y59_A.json) |
| `AA` | 韓王安 | [《史記・韓世家》][3401]、[《史記・六國年表》][3944] | [JSON](c0i_eah_y59_AA.json) |

</details>

<details><summary><code>c19_xxo_r8f</code> 直不疑（萬石張叔列傳候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 直不疑 | [《史記・萬石張叔列傳》][3459] | [JSON](c19_xxo_r8f.json) |
| `*A` | 望（直不疑孫） | [《史記・萬石張叔列傳》][3459] | [JSON](c19_xxo_r8f_%2AA.json) |
| `A` | 相如（直不疑子） | [《史記・萬石張叔列傳》][3459] | [JSON](c19_xxo_r8f_A.json) |

</details>

<details><summary><code>c1t_5mz_5ia</code> 晉昭公（趙世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 晉昭公 | [《史記・趙世家》][3399] | [JSON](c1t_5mz_5ia.json) |
| `**A` | 驕 | [《史記・趙世家》][3399] | [JSON](c1t_5mz_5ia_%2A%2AA.json) |

</details>

<details><summary><code>c27_590_7e3</code> 賈充（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 賈充 | [《晉書・王沈 荀顗 荀勖 馮紞》][299] | [JSON](c27_590_7e3.json) |
| `A` | 賈充女（荀顗薦選太子妃者） | [《晉書・愍懷太子》][406] | [JSON](c27_590_7e3_A.json) |

</details>

<details><summary><code>c2w_s7g_en0</code> 楚懷王（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 楚懷王 | [《史記・楚世家》][3396] | [JSON](c2w_s7g_en0.json) |
| `*A` | 楚懷王心 | [《史記・高祖本紀》][3381] | [JSON](c2w_s7g_en0_%2AA.json) |
| `A` | 子蘭（楚懷王子） | [《史記・屈原賈生列傳》][3440] | [JSON](c2w_s7g_en0_A.json) |

</details>

<details><summary><code>c46_2c9_597</code> 唐衡（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 唐衡 | [《三國志・二荀賈傳》][3204] | [JSON](c46_2c9_597.json) |
| `A` | 唐氏（荀彧妻，唐衡女） | [《三國志・二荀賈傳》][3204] | [JSON](c46_2c9_597_A.json) |

</details>

<details><summary><code>c9d_jla_uhp</code> 吳景安（吳明徹祖）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 吳景安（吳明徹祖） | [《陳書・列傳第三: 侯瑱 歐陽頠 吳明徹 裴子烈》][39] | [JSON](c9d_jla_uhp.json) |
| `A` | 吳樹（吳明徹父） | [《陳書・列傳第三: 侯瑱 歐陽頠 吳明徹 裴子烈》][39]、[《南史・杜僧明　周文育　侯瑱　侯安都　歐陽頠　黃法𣰰　淳于量　章昭達　吳明徹》][2666]、[《南史・杜僧明　周文育　侯瑱　侯安都　歐陽頠　黃法𣰰　淳于量　章昭達　吳明徹》][2667] | [JSON](c9d_jla_uhp_A.json) |
| `AA` | 吳明徹（字通昭） | [《南史・杜僧明　周文育　侯瑱　侯安都　歐陽頠　黃法𣰰　淳于量　章昭達　吳明徹》][2666] | [JSON](c9d_jla_uhp_AA.json) |

</details>

<details><summary><code>ccd_af3_98e</code> 建平王宏（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 建平王宏 | [《南史・羊欣　羊玄保　沈演之　江夷　江秉之》][1815] | [JSON](ccd_af3_98e.json) |
| `A` | 劉景素（宋建平王，劉宏子） | [《南史・江淹　任昉　王僧孺》][2425] | [JSON](ccd_af3_98e_A.json) |
| `AA` | 劉景素女（建平王女） | [《南史・褚裕之》][1642] | [JSON](ccd_af3_98e_AA.json) |

</details>

<details><summary><code>ce8_yhf_283</code> 楊鉉（《隋書》高祖世系）（8 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 楊鉉（《隋書》高祖世系） | [《隋書・帝紀第1 高祖上》][3841] | [JSON](ce8_yhf_283.json) |
| `A` | 楊元壽（《隋書》高祖世系） | [《隋書・帝紀第1 高祖上》][3841] | [JSON](ce8_yhf_283_A.json) |
| `AA` | 楊惠嘏（《隋書》高祖世系） | [《隋書・帝紀第1 高祖上》][3841] | [JSON](ce8_yhf_283_AA.json) |
| `AAA` | 楊烈（楊禎父） | [《隋書・帝紀第1 高祖上》][3841] | [JSON](ce8_yhf_283_AAA.json) |
| `AAAA` | 楊禎（楊忠父） | [《隋書・帝紀第1 高祖上》][3841] | [JSON](ce8_yhf_283_AAAA.json) |
| `AAAAA` | 楊忠（隋文帝父） | [《梁書・高祖三王》][1097] | [JSON](ce8_yhf_283_AAAAA.json) |
| `AAAAAA` | 楊堅（隋文帝） | [《南史・韋叡　裴邃》][2414]、[《南史・陳宗室諸王　　文帝諸子　宣帝諸子　後主諸子》][2623] | [JSON](ce8_yhf_283_AAAAAA.json) |
| `AAAAAAA` | 楊廣（隋煬帝） | [《隋書・帝紀第3 煬帝上》][3842] | [JSON](ce8_yhf_283_AAAAAAA.json) |

</details>

<details><summary><code>cek_1yy_pne</code> 奄父（趙世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 奄父 | [《史記・趙世家》][3399] | [JSON](cek_1yy_pne.json) |
| `A` | 叔帶 | [《史記・趙世家》][3399] | [JSON](cek_1yy_pne_A.json) |

</details>

<details><summary><code>ceq_pnr_q0e</code> 殷叡〔齊，殷鈞父〕（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 殷叡〔齊，殷鈞父〕 | [《南齊書・王奐 從弟繢 張沖》][1355]、[《南史・王誕　王華　王惠　王彧》][1544] | [JSON](ceq_pnr_q0e.json) |
| `A` | 殷鈞 | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][1075] | [JSON](ceq_pnr_q0e_A.json) |
| `AA` | 殷構（殷鈞子） | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][1075]、[《南史・范岫　傅昭　孔休源　江革　徐勉　許懋　殷鈞》][2460]、[《南史・范岫　傅昭　孔休源　江革　徐勉　許懋　殷鈞》][2465] | [JSON](ceq_pnr_q0e_AA.json) |
| `AB` | 殷渥（殷鈞子） | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][1075]、[《南史・范岫　傅昭　孔休源　江革　徐勉　許懋　殷鈞》][2460]、[《南史・范岫　傅昭　孔休源　江革　徐勉　許懋　殷鈞》][2465] | [JSON](ceq_pnr_q0e_AB.json) |

</details>

<details><summary><code>chi_c64_eif</code> 徐真（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 徐真 | [《三國志・妃嬪傳》][3255] | [JSON](chi_c64_eif.json) |
| `A` | 徐琨 | [《三國志・妃嬪傳》][3255] | [JSON](chi_c64_eif_A.json) |

</details>

<details><summary><code>cjd_ybv_2wu</code> 蜚廉（趙世家祖系候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蜚廉 | [《史記・趙世家》][3399] | [JSON](cjd_ybv_2wu.json) |
| `A` | 惡來 | [《史記・趙世家》][3399] | [JSON](cjd_ybv_2wu_A.json) |

</details>

<details><summary><code>cti_o52_4nz</code> 宋明帝彧（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 宋明帝彧 | [《南齊書・良政》][1375]、[《南史・循吏》][2843] | [JSON](cti_o52_4nz.json) |
| `A` | 陽羨公主 | [《文獻通考・卷二百五十八》][3891] | [JSON](cti_o52_4nz_A.json) |
| `B` | 劉伯姒（晉陵長公主） | [《南史・后妃上》][1431]、[《南史・后妃上》][1432]、[《宋書・后妃》][3590] | [JSON](cti_o52_4nz_B.json) |
| `C` | 劉伯媛（建安長公主） | [《南史・后妃上》][1431]、[《南史・后妃上》][1432]、[《宋書・后妃》][3590] | [JSON](cti_o52_4nz_C.json) |
| `D` | 臨淮公主（南朝宋，王瑩妻） | [《南史・王誕　王華　王惠　王彧》][1557]、[《文獻通考・卷二百五十八》][3891] | [JSON](cti_o52_4nz_D.json) |
| `E` | 劉贊（字仲敷，宋武陵王） | [《南史・李安人　戴僧靜　桓康　焦度　曹武　呂安國　周山圖　周盤龍　王廣之》][2057]、[《宋書・孝武十四王》][3796] | [JSON](cti_o52_4nz_E.json) |
| `F` | 劉友（字仲賢，宋邵陵殤王） | [《南齊書・武十七王》][1273] | [JSON](cti_o52_4nz_F.json) |

</details>

<details><summary><code>cwx_3y8_7ha</code> 華融〔孫登疏所舉〕（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 華融〔孫登疏所舉〕 | [《三國志・諸葛滕二孫濮陽傳》][3363] | [JSON](cwx_3y8_7ha.json) |
| `A` | 華諝（華融子，吳黃門郎） | [《晉書・郤詵 阮种 華譚》][398]、[《晉書・郤詵 阮种 華譚》][399]、[《三國志・諸葛滕二孫濮陽傳》][3363] | [JSON](cwx_3y8_7ha_A.json) |
| `B` | 華譚（文士傳所載華融次子，晉秘書監） | [《三國志・諸葛滕二孫濮陽傳》][3363] | [JSON](cwx_3y8_7ha_B.json) |

</details>

<details><summary><code>d3p_59x_4er</code> 孫韶（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫韶 | [《三國志・宗室傳》][3265] | [JSON](d3p_59x_4er.json) |
| `A` | 孫越 | [《三國志・宗室傳》][3265] | [JSON](d3p_59x_4er_A.json) |

</details>

<details><summary><code>d50_8f5_wul</code> 嘉〔張茂度高祖〕（29 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 嘉〔張茂度高祖〕 | [《宋書・張茂度 庾登之 謝方明 江夷》][3739] | [JSON](d50_8f5_wul.json) |
| `A` | 澄〔張茂度曾祖〕 | [《南史・張裕》][1679] | [JSON](d50_8f5_wul_A.json) |
| `AA` | 彭祖〔張茂度祖〕 | [《南史・張裕》][1699]、[《宋書・張茂度 庾登之 謝方明 江夷》][3739] | [JSON](d50_8f5_wul_AA.json) |
| `AAA` | 張敞〔邵父〕 | [《南史・張邵》][1720]、[《宋書・趙倫之 王懿 張邵》][3613] | [JSON](d50_8f5_wul_AAA.json) |
| `AAAA` | 張裕〔字茂度〕 | [《宋書・張茂度 庾登之 謝方明 江夷》][3739] | [JSON](d50_8f5_wul_AAAA.json) |
| `AAAAA` | 張演〔046／053父系歧異〕 | [《南史・張裕》][1696]、[《宋書・張茂度 庾登之 謝方明 江夷》][3739] | [JSON](d50_8f5_wul_AAAAA.json) |
| `AAAAB` | 張鏡〔046／053父系歧異〕 | [《南史・張裕》][1688]、[《南史・梁武帝諸子》][2272] | [JSON](d50_8f5_wul_AAAAB.json) |
| `AAAAC` | 張寅 | [《南齊書・王琨 張岱 褚炫 何戢 王延之 阮韜》][1236] | [JSON](d50_8f5_wul_AAAAC.json) |
| `AAAACA` | 張緒 | [《南史・張裕》][1694] | [JSON](d50_8f5_wul_AAAACA.json) |
| `AAAACAA` | 張充（字延符） | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][1059] | [JSON](d50_8f5_wul_AAAACAA.json) |
| `AAAAD` | 張岱（字景山，張茂度子） | [《南齊書・王琨 張岱 褚炫 何戢 王延之 阮韜》][1236] | [JSON](d50_8f5_wul_AAAAD.json) |
| `AAAAE` | 張永（字景雲） | [《南史・張裕》][1698] | [JSON](d50_8f5_wul_AAAAE.json) |
| `AAAAEA` | 張瑰（字祖逸） | [《南史・張裕》][1684] | [JSON](d50_8f5_wul_AAAAEA.json) |
| `AAAAEAA` | 張率（字士簡） | [《梁書・王僧孺 張率 劉孝綽 王筠》][1109]、[《南史・張裕》][1692] | [JSON](d50_8f5_wul_AAAAEAA.json) |
| `AAAAF` | 張辨（廣州刺史，宋書作辯） | [《南齊書・王琨 張岱 褚炫 何戢 王延之 阮韜》][1236] | [JSON](d50_8f5_wul_AAAAF.json) |
| `AAAAG` | 張恕（張岱弟、張瓌叔） | [《南齊書・王琨 張岱 褚炫 何戢 王延之 阮韜》][1238]、[《南史・張裕》][1682] | [JSON](d50_8f5_wul_AAAAG.json) |
| `AAAB` | 張褘〔059亦禕，046偉；張暢父〕 | [《晉書・忠義》][807] | [JSON](d50_8f5_wul_AAAB.json) |
| `AAABA` | 張暢 | [《宋書・殷淳 張暢 何偃 江智淵》][3744] | [JSON](d50_8f5_wul_AAABA.json) |
| `AAABAA` | 張浩〔張暢子〕 | [《宋書・殷淳 張暢 何偃 江智淵》][3744] | [JSON](d50_8f5_wul_AAABAA.json) |
| `AAABAB` | 張淹〔張暢子〕 | [《南史・張邵》][1721]、[《宋書・殷淳 張暢 何偃 江智淵》][3744] | [JSON](d50_8f5_wul_AAABAB.json) |
| `AAABAC` | 張融（字思光） | [《南齊書・張融 周顒》][1292] | [JSON](d50_8f5_wul_AAABAC.json) |
| `AAABB` | 張牧〔張暢弟〕 | [《南史・張邵》][1718]、[《宋書・趙倫之 王懿 張邵》][3608]、[《宋書・殷淳 張暢 何偃 江智淵》][3744] | [JSON](d50_8f5_wul_AAABB.json) |
| `AAABC` | 張說〔046作悦〕 | [《南史・張邵》][1723]、[《宋書・趙倫之 王懿 張邵》][3617] | [JSON](d50_8f5_wul_AAABC.json) |
| `AAAC` | 張邵 | [《宋書・趙倫之 王懿 張邵》][3613] | [JSON](d50_8f5_wul_AAAC.json) |
| `AAACA` | 張敷 | [《宋書・趙倫之 王懿 張邵》][3613] | [JSON](d50_8f5_wul_AAACA.json) |
| `AAACB` | 張柬〔敷弟〕 | [《宋書・胡藩 劉康祖 垣護之 張興世》][3713] | [JSON](d50_8f5_wul_AAACB.json) |
| `AAACBA` | 張式〔柬子〕 | [《南史・張邵》][1717]、[《宋書・趙倫之 王懿 張邵》][3613]、[《宋書・趙倫之 王懿 張邵》][3614] | [JSON](d50_8f5_wul_AAACBA.json) |
| `AAACBB` | 張沖（字思約，張柬子，出繼張敷） | [《南齊書・王奐 從弟繢 張沖》][1358] | [JSON](d50_8f5_wul_AAACBB.json) |
| `AAACBBA` | 張孜（郢州刺史張沖子） | [《南齊書・王奐 從弟繢 張沖》][1358]、[《南史・張邵》][1703]、[《南史・張邵》][1714] | [JSON](d50_8f5_wul_AAACBBA.json) |

</details>

<details><summary><code>d5x_77n_qxq</code> 陸閑（字遐業）（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陸閑（字遐業） | [《南齊書・孝義》][1384] | [JSON](d5x_77n_qxq.json) |
| `A` | 陸襄（字師卿） | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][1070] | [JSON](d5x_77n_qxq_A.json) |
| `B` | 陸厥（陸閑子，字韓卿） | [《南齊書・文學》][1370] | [JSON](d5x_77n_qxq_B.json) |
| `C` | 陸絳（陸閑第二子，字魏卿） | [《南齊書・孝義》][1384]、[《南史・陸澄　陸慧曉　陸杲》][2122] | [JSON](d5x_77n_qxq_C.json) |
| `D` | 陸完（陸閑子，陸雲公父） | [《南史・陸澄　陸慧曉　陸杲》][2122] | [JSON](d5x_77n_qxq_D.json) |
| `DA` | 陸雲公（陸完子，字子龍） | [《梁書・文學下》][1149] | [JSON](d5x_77n_qxq_DA.json) |

</details>

<details><summary><code>d7u_bgr_wdi</code> 蟲達（史表作蠱逢）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蟲達（史表作蠱逢） | [《漢書・髙惠髙后文功臣表》曲成列][3952] | [JSON](d7u_bgr_wdi.json) |
| `***A` | 宣（蟲達玄孫） | [《漢書・髙惠髙后文功臣表》曲成列][3952] | [JSON](d7u_bgr_wdi_%2A%2A%2AA.json) |
| `*A` | 皇柔（史表作皋柔） | [《史記・高祖功臣侯者年表》][3947] | [JSON](d7u_bgr_wdi_%2AA.json) |
| `A` | 捷（曲城侯） | [《漢書・髙惠髙后文功臣表》曲成列][3952]、[《史記・高祖功臣侯者年表》][3947] | [JSON](d7u_bgr_wdi_A.json) |

</details>

<details><summary><code>d96_1fa_e9a</code> 劉聰（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉聰 | [《晉書・劉琨 祖逖》][516] | [JSON](d96_1fa_e9a.json) |
| `A` | 劉粲〔字士光〕 | [《晉書・邵續 李矩 段匹磾 魏浚 郭默》][526] | [JSON](d96_1fa_e9a_A.json) |

</details>

<details><summary><code>d9b_790_9f0</code> 毛寶（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 毛寶 | [《晉書・庾亮》][635] | [JSON](d9b_790_9f0.json) |
| `A` | 毛穆之（字憲祖，虎生／武生） | [《晉書・王遜 蔡豹 羊鑒 劉胤 桓宣 朱伺 毛寶 劉遐 鄧嶽 朱序》][705] | [JSON](d9b_790_9f0_A.json) |
| `AA` | 毛珍（毛穆之子） | [《晉書・王遜 蔡豹 羊鑒 劉胤 桓宣 朱伺 毛寶 劉遐 鄧嶽 朱序》][707] | [JSON](d9b_790_9f0_AA.json) |
| `AB` | 毛瑾（毛脩之父） | [《晉書・王遜 蔡豹 羊鑒 劉胤 桓宣 朱伺 毛寶 劉遐 鄧嶽 朱序》][707]、[《南史・王鎮惡　朱齡石　毛脩之　傅弘之　朱脩之　王玄謨》][1466]、[《宋書・朱齡石 毛脩之 傅弘之》][3657] | [JSON](d9b_790_9f0_AB.json) |

</details>

<details><summary><code>dad_b77_b38</code> 魏武（引古）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 魏武（引古） | [《三國志・二荀賈傳》][3204] | [JSON](dad_b77_b38.json) |
| `A` | 安陽公主 | [《三國志・二荀賈傳》][3204] | [JSON](dad_b77_b38_A.json) |
| `B` | 曹彰〔曹操子、孫賁女夫〕 | [《南史・齊高帝諸子下》][1970]、[《三國志・孫破虜討逆傳》][3227]、[《三國志・朱治朱然呂範朱桓傳》][3318] | [JSON](dad_b77_b38_B.json) |

</details>

<details><summary><code>djn_r5z_2w9</code> 陳表〔字文奧〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陳表〔字文奧〕 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][3298] | [JSON](djn_r5z_2w9.json) |
| `A` | 陳敖 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][3298] | [JSON](djn_r5z_2w9_A.json) |

</details>

<details><summary><code>djo_u3b_i9w</code> 殷羨（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 殷羨 | [《晉書・陸曄 何充 褚翜 蔡謨 諸葛恢 殷浩》][672] | [JSON](djo_u3b_i9w.json) |
| `A` | 殷浩 | [《晉書・陸曄 何充 褚翜 蔡謨 諸葛恢 殷浩》][672] | [JSON](djo_u3b_i9w_A.json) |
| `AA` | 殷涓 | [《晉書・叛臣一》][972] | [JSON](djo_u3b_i9w_AA.json) |

</details>

<details><summary><code>dkn_ge4_286</code> 司馬鈞（53 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 司馬鈞 | [《晉書・高祖宣帝》][138] | [JSON](dkn_ge4_286.json) |
| `A` | 司馬量 | [《晉書・高祖宣帝》][138] | [JSON](dkn_ge4_286_A.json) |
| `AA` | 司馬儁 | [《晉書・高祖宣帝》][138] | [JSON](dkn_ge4_286_AA.json) |
| `AAA` | 司馬防 | [《晉書・高祖宣帝》][138] | [JSON](dkn_ge4_286_AAA.json) |
| `AAAA` | 司馬懿 | [《三國志・諸夏侯曹傳》][3202] | [JSON](dkn_ge4_286_AAAA.json) |
| `AAAAA` | 司馬伷 | [《晉書・宣五王 文六王》][297] | [JSON](dkn_ge4_286_AAAAA.json) |
| `AAAAAA` | 司馬覲 | [《晉書・宣五王 文六王》][298] | [JSON](dkn_ge4_286_AAAAAA.json) |
| `AAAAAAA` | 晉元帝 | [《晉書・王導》][563] | [JSON](dkn_ge4_286_AAAAAAA.json) |
| `AAAAAAAA` | 晉明帝 | [《晉書・庾亮》][635] | [JSON](dkn_ge4_286_AAAAAAAA.json) |
| `AAAAAAAAA` | 晉成帝 | [《晉書・庾亮》][635] | [JSON](dkn_ge4_286_AAAAAAAAA.json) |
| `AAAAAAAB` | 琅邪孝王裒 | [《晉書・武十三王 元四王 簡文三子》][560] | [JSON](dkn_ge4_286_AAAAAAAB.json) |
| `AAAAAAABA` | 司馬安國 | [《晉書・武十三王 元四王 簡文三子》][560] | [JSON](dkn_ge4_286_AAAAAAABA.json) |
| `AAAAAAAC` | 東海哀王沖 | [《晉書・武十三王 元四王 簡文三子》][535] | [JSON](dkn_ge4_286_AAAAAAAC.json) |
| `AAAAAAAD` | 武陵威王晞 | [《晉書・武十三王 元四王 簡文三子》][549]、[《晉書・王舒 王廙 虞潭 顧眾 張闓》][655] | [JSON](dkn_ge4_286_AAAAAAAD.json) |
| `AAAAAAAE` | 琅邪悼王煥 | [《晉書・武十三王 元四王 簡文三子》][541] | [JSON](dkn_ge4_286_AAAAAAAE.json) |
| `AAAAAAAF` | 晉簡文帝 | [《晉書・叛臣一》][972] | [JSON](dkn_ge4_286_AAAAAAAF.json) |
| `AAAAAAAFA` | 司馬道子 | [《晉書・武十三王 元四王 簡文三子》][537] | [JSON](dkn_ge4_286_AAAAAAAFA.json) |
| `AAAAAAAFB` | 司馬道福 | [《太平御覽・皇親部十五》][3856] | [JSON](dkn_ge4_286_AAAAAAAFB.json) |
| `AAAAAAAG` | 尋陽公主 | [《晉書・后妃下》][220]、[《晉書・后妃下》][218] | [JSON](dkn_ge4_286_AAAAAAAG.json) |
| `AAAAAAB` | 司馬渾 | [《晉書・宣五王 文六王》][298]、[《晉書・宣五王 文六王》][296]、[《晉書・武十三王 元四王 簡文三子》][541]、[《晉書・武十三王 元四王 簡文三子》][560] | [JSON](dkn_ge4_286_AAAAAAB.json) |
| `AAAAAB` | 司馬澹 | [《晉書・宣五王 文六王》][289]、[《晉書・愍懷太子》][406] | [JSON](dkn_ge4_286_AAAAAB.json) |
| `AAAAAC` | 司馬繇 | [《晉書・宣五王 文六王》][296]、[《晉書・山濤 王戎 郭舒 樂廣》][328] | [JSON](dkn_ge4_286_AAAAAC.json) |
| `AAAAAD` | 司馬漼 | [《晉書・宣五王 文六王》][288] | [JSON](dkn_ge4_286_AAAAAD.json) |
| `AAAAB` | 司馬幹 | [《晉書・王沈 荀顗 荀勖 馮紞》][299] | [JSON](dkn_ge4_286_AAAAB.json) |
| `AAAAC` | 司馬亮 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][484] | [JSON](dkn_ge4_286_AAAAC.json) |
| `AAAACA` | 司馬粹 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][469] | [JSON](dkn_ge4_286_AAAACA.json) |
| `AAAACB` | 司馬矩 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][470] | [JSON](dkn_ge4_286_AAAACB.json) |
| `AAAACC` | 司馬羕 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][484] | [JSON](dkn_ge4_286_AAAACC.json) |
| `AAAACC*A` | 瑉（羕孫） | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][484] | [JSON](dkn_ge4_286_AAAACC%2AA.json) |
| `AAAACC*B` | 崧（羕孫、生父未名） | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][484]、[《資治通鑑・晉紀十六》][3913] | [JSON](dkn_ge4_286_AAAACC%2AB.json) |
| `AAAACCA` | 播（羕世子） | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][484] | [JSON](dkn_ge4_286_AAAACCA.json) |
| `AAAACCB` | 充（羕子、播弟） | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][484]、[《資治通鑑・晉紀十六》][3913] | [JSON](dkn_ge4_286_AAAACCB.json) |
| `AAAACD` | 司馬宗 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][473] | [JSON](dkn_ge4_286_AAAACD.json) |
| `AAAACE` | 司馬熙 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][469]、[《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][471]、[《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][484] | [JSON](dkn_ge4_286_AAAACE.json) |
| `AAAAD` | 司馬京 | [《晉書・宣五王 文六王》][298] | [JSON](dkn_ge4_286_AAAAD.json) |
| `AAAAE` | 司馬駿 | [《晉書・宣五王 文六王》][292] | [JSON](dkn_ge4_286_AAAAE.json) |
| `AAAAF` | 司馬肜 | [《晉書・周處 周訪》][450]、[《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][476] | [JSON](dkn_ge4_286_AAAAF.json) |
| `AAAAG` | 司馬倫 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][476] | [JSON](dkn_ge4_286_AAAAG.json) |
| `AAAAH` | 司馬景王 | [《晉書・賈充 楊駿》][303]、[《晉書・山濤 王戎 郭舒 樂廣》][324]、[《三國志・諸夏侯曹傳》][3202] | [JSON](dkn_ge4_286_AAAAH.json) |
| `AAAAI` | 司馬文王 | [《晉書・王沈 荀顗 荀勖 馮紞》][299] | [JSON](dkn_ge4_286_AAAAI.json) |
| `AAAAJ` | 高陵宣公主（晉宣帝第二女，杜預妻） | [《南史・袁湛》][1614] | [JSON](dkn_ge4_286_AAAAJ.json) |
| `AAAB` | 司馬朗 | [《晉書・高祖宣帝》][138] | [JSON](dkn_ge4_286_AAAB.json) |
| `AAAC` | 孚（安平獻王） | [《晉書・宗室》][260] | [JSON](dkn_ge4_286_AAAC.json) |
| `AAAD` | 馗（宣帝弟、權父） | [《晉書・宗室》][286] | [JSON](dkn_ge4_286_AAAD.json) |
| `AAADA` | 彭城穆王權 | [《晉書・宗室》][286]、[《晉書・宗室》][271] | [JSON](dkn_ge4_286_AAADA.json) |
| `AAADAA` | 彭城元王植 | [《晉書・宗室》][286]、[《晉書・宗室》][271] | [JSON](dkn_ge4_286_AAADAA.json) |
| `AAADAAA` | 彭城康王釋 | [《晉書・宗室》][286]、[《晉書・宗室》][271] | [JSON](dkn_ge4_286_AAADAAA.json) |
| `AAADAAAA` | 彭城王雄 | [《晉書・宗室》][286]、[《晉書・宗室》][262]、[《晉書・宗室》][271]、[《資治通鑑・晉紀十六》][3913] | [JSON](dkn_ge4_286_AAADAAAA.json) |
| `AAADAAAB` | 紘（釋子） | [《晉書・宗室》][261] | [JSON](dkn_ge4_286_AAADAAAB.json) |
| `AAAE` | 恂（八達之一） | [《晉書・宗室》][286]、[《晉書・宗室》][260] | [JSON](dkn_ge4_286_AAAE.json) |
| `AAAF` | 進（八達之一） | [《晉書・宗室》][286]、[《晉書・宗室》][260] | [JSON](dkn_ge4_286_AAAF.json) |
| `AAAG` | 通（八達之一） | [《晉書・宗室》][286]、[《晉書・宗室》][260] | [JSON](dkn_ge4_286_AAAG.json) |
| `AAAH` | 敏（八達之一） | [《晉書・宗室》][286]、[《晉書・宗室》][260] | [JSON](dkn_ge4_286_AAAH.json) |

</details>

<details><summary><code>dm0_58v_50i</code> 趙衰（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 趙衰 | [《史記・晉世家》][3395] | [JSON](dm0_58v_50i.json) |
| `A` | 趙盾 | [《史記・晉世家》][3395] | [JSON](dm0_58v_50i_A.json) |
| `B` | 趙同 | [《史記・趙世家》][3399] | [JSON](dm0_58v_50i_B.json) |
| `C` | 趙括 | [《史記・趙世家》][3399] | [JSON](dm0_58v_50i_C.json) |
| `D` | 趙嬰齊 | [《史記・趙世家》][3399] | [JSON](dm0_58v_50i_D.json) |

</details>

<details><summary><code>dq6_ovk_58c</code> 張釋之（張釋之馮唐列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張釋之 | [《史記・張釋之馮唐列傳》][3458] | [JSON](dq6_ovk_58c.json) |
| `A` | 張摯 | [《史記・張釋之馮唐列傳》][3458] | [JSON](dq6_ovk_58c_A.json) |

</details>

<details><summary><code>dzw_yu2_gto</code> 蕭隆子（蕭赤斧祖）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蕭隆子（蕭赤斧祖） | [《南齊書・蕭景先 蕭赤斧 子穎冑》][1255]、[《南史・齊宗室》][1925] | [JSON](dzw_yu2_gto.json) |
| `A` | 蕭始之（蕭赤斧父） | [《南齊書・蕭景先 蕭赤斧 子穎冑》][1255]、[《南史・齊宗室》][1925] | [JSON](dzw_yu2_gto_A.json) |
| `AA` | 蕭赤斧（齊太子詹事，南豐縣伯） | [《南史・齊宗室》][1925] | [JSON](dzw_yu2_gto_AA.json) |

</details>

<details><summary><code>e00_pe1_zri</code> 無諸（東越列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 無諸 | [《史記・東越列傳》][3470] | [JSON](e00_pe1_zri.json) |
| `*A` | 丑 | [《史記・東越列傳》][3470] | [JSON](e00_pe1_zri_%2AA.json) |

</details>

<details><summary><code>e1z_w57_m3h</code> 滕牧（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 滕牧 | [《三國志・妃嬪傳》][3252] | [JSON](e1z_w57_m3h.json) |
| `A` | 滕氏〔孫皓皇后、滕牧女〕 | [《三國志・三嗣主傳》][3235]、[《三國志・妃嬪傳》][3252] | [JSON](e1z_w57_m3h_A.json) |

</details>

<details><summary><code>e2r_5iw_ui0</code> 劉穎之（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉穎之 | [《南史・殷孝祖　劉勔》][1891]、[《宋書・殷孝祖 劉勔》][3805] | [JSON](e2r_5iw_ui0.json) |
| `A` | 劉勔 | [《南史・殷孝祖　劉勔》][1891] | [JSON](e2r_5iw_ui0_A.json) |
| `AA` | 劉繪（字士章） | [《南齊書・袁彖 孔稚珪 劉繪》][1342] | [JSON](e2r_5iw_ui0_AA.json) |
| `AAA` | 劉潛（字孝儀） | [《南史・殷孝祖　劉勔》][1892] | [JSON](e2r_5iw_ui0_AAA.json) |

</details>

<details><summary><code>e5k_f2i_cog</code> 郗曇（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 郗曇 | [《晉書・溫嶠 郗鑒》][584]、[《晉書・溫嶠 郗鑒》][583] | [JSON](e5k_f2i_cog.json) |
| `A` | 郗道茂 | [《世說新語・德行》][3492] | [JSON](e5k_f2i_cog_A.json) |

</details>

<details><summary><code>e8h_aeo_zy8</code> 孫輔〔孫權從兄、駱統妻父〕（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫輔〔孫權從兄、駱統妻父〕 | [《三國志・宗室傳》][3259] | [JSON](e8h_aeo_zy8.json) |
| `A` | 孫氏〔孫輔女、駱統妻〕 | [《三國志・虞陸張駱陸吾朱傳》][3324] | [JSON](e8h_aeo_zy8_A.json) |
| `B` | 孫興 | [《三國志・宗室傳》][3259] | [JSON](e8h_aeo_zy8_B.json) |
| `C` | 孫昭〔孫輔子〕 | [《三國志・宗室傳》][3259] | [JSON](e8h_aeo_zy8_C.json) |
| `D` | 孫偉 | [《三國志・宗室傳》][3259] | [JSON](e8h_aeo_zy8_D.json) |
| `E` | 孫昕 | [《三國志・宗室傳》][3259] | [JSON](e8h_aeo_zy8_E.json) |

</details>

<details><summary><code>e9c_070_567</code> 孫策（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫策 | [《三國志・孫破虜討逆傳》][3227] | [JSON](e9c_070_567.json) |
| `A` | 孫氏〔孫策女、顧邵妻〕 | [《三國志・張顧諸葛步傳》][3271] | [JSON](e9c_070_567_A.json) |
| `B` | 孫氏〔孫策女、陸遜妻〕 | [《三國志・陸遜傳》][3332] | [JSON](e9c_070_567_B.json) |
| `C` | 孫氏〔孫策女、朱紀妻〕 | [《三國志・朱治朱然呂範朱桓傳》][3318] | [JSON](e9c_070_567_C.json) |
| `D` | 孫紹〔孫策子、上虞侯〕 | [《三國志・孫破虜討逆傳》][3227] | [JSON](e9c_070_567_D.json) |

</details>

<details><summary><code>ea5_zvr_hlp</code> 張良（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張良 | [《史記・留侯世家》][3411] | [JSON](ea5_zvr_hlp.json) |
| `A` | 張辟彊 | [《史記・呂后本紀》][3382] | [JSON](ea5_zvr_hlp_A.json) |
| `B` | 不疑 | [《史記・留侯世家》][3411] | [JSON](ea5_zvr_hlp_B.json) |

</details>

<details><summary><code>eaj_zin_zxy</code> 休先〔新唐陳氏序〕（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 休先〔新唐陳氏序〕 | [《陳書・列傳第八: 衡陽獻王昌 南康愍王曇朗》][44] | [JSON](eaj_zin_zxy.json) |
| `A` | 陳曇朗（南康愍王） | [《陳書・列傳第八: 衡陽獻王昌 南康愍王曇朗》][44] | [JSON](eaj_zin_zxy_A.json) |
| `AA` | 陳方泰（陳曇朗子） | [《陳書・列傳第八: 衡陽獻王昌 南康愍王曇朗》][43] | [JSON](eaj_zin_zxy_AA.json) |
| `AB` | 陳方慶（臨汝縣侯） | [《陳書・列傳第八: 衡陽獻王昌 南康愍王曇朗》][46] | [JSON](eaj_zin_zxy_AB.json) |

</details>

<details><summary><code>ebb_5a7_96e</code> 郗恢（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 郗恢 | [《晉書・溫嶠 郗鑒》][584] | [JSON](ebb_5a7_96e.json) |
| `A` | 郗循 | [《晉書・溫嶠 郗鑒》][584] | [JSON](ebb_5a7_96e_A.json) |

</details>

<details><summary><code>egx_xax_4ic</code> 蕭承之（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蕭承之 | [《南齊書・宗室》][1319]、[《南史・后妃上》][1401]、[《南史・后妃上》][1402] | [JSON](egx_xax_4ic.json) |
| `A` | 蕭道度 | [《南齊書・宗室》][1319] | [JSON](egx_xax_4ic_A.json) |

</details>

<details><summary><code>ei2_qej_czn</code> 公乘氏（張耳陳餘列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 公乘氏 | [《史記・張耳陳餘列傳》][3445] | [JSON](ei2_qej_czn.json) |
| `A` | 陳餘妻未名 | [《史記・張耳陳餘列傳》][3445] | [JSON](ei2_qej_czn_A.json) |

</details>

<details><summary><code>ei7_fai_lvy</code> 丑（鄭世家共公候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 丑 | [《史記・鄭世家》][3398] | [JSON](ei7_fai_lvy.json) |
| `A` | 已 | [《史記・鄭世家》][3398] | [JSON](ei7_fai_lvy_A.json) |

</details>

<details><summary><code>ejj_vdz_hxw</code> 朱據（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 朱據 | [《三國志・虞陸張駱陸吾朱傳》][3329] | [JSON](ejj_vdz_hxw.json) |
| `A` | 朱熊〔朱據子〕 | [《三國志・諸葛滕二孫濮陽傳》][3363] | [JSON](ejj_vdz_hxw_A.json) |
| `AA` | 朱宣〔朱熊子〕 | [《三國志・虞陸張駱陸吾朱傳》][3329] | [JSON](ejj_vdz_hxw_AA.json) |
| `B` | 朱損〔朱據子〕 | [《三國志・諸葛滕二孫濮陽傳》][3363] | [JSON](ejj_vdz_hxw_B.json) |

</details>

[4]: https://zh.wikisource.org/w/index.php?title=北史/卷016&oldid=1518816
[9]: https://zh.wikisource.org/w/index.php?title=北史/卷044&oldid=2183262
[11]: https://zh.wikisource.org/w/index.php?title=冊府元龜_(四庫全書本)/全覽10&oldid=650326
[27]: https://zh.wikisource.org/w/index.php?oldid=2015446
[29]: https://zh.wikisource.org/w/index.php?oldid=2015446
[30]: https://zh.wikisource.org/w/index.php?oldid=2015446
[31]: https://commons.wikimedia.org/w/index.php?oldid=997527595
[34]: https://zh.wikisource.org/w/index.php?oldid=2015446
[39]: https://zh.wikisource.org/w/index.php?oldid=1488469
[41]: https://zh.wikisource.org/w/index.php?oldid=2262003
[43]: https://zh.wikisource.org/w/index.php?oldid=2262003
[44]: https://zh.wikisource.org/w/index.php?oldid=2262003
[46]: https://zh.wikisource.org/w/index.php?oldid=2262003
[48]: https://zh.wikisource.org/w/index.php?oldid=2262003
[49]: https://zh.wikisource.org/w/index.php?oldid=2262003
[51]: https://zh.wikisource.org/w/index.php?oldid=2261985
[53]: https://zh.wikisource.org/w/index.php?oldid=1544244
[60]: https://zh.wikisource.org/w/index.php?oldid=1544244
[68]: https://zh.wikisource.org/w/index.php?oldid=1514496
[69]: https://zh.wikisource.org/w/index.php?oldid=1514496
[70]: https://zh.wikisource.org/w/index.php?oldid=1514496
[71]: https://zh.wikisource.org/w/index.php?oldid=1514496
[73]: https://zh.wikisource.org/w/index.php?oldid=2063242
[74]: https://zh.wikisource.org/w/index.php?oldid=2132678
[80]: https://zh.wikisource.org/w/index.php?oldid=2581394
[82]: https://zh.wikisource.org/w/index.php?oldid=1511159
[83]: https://zh.wikisource.org/w/index.php?oldid=1512989
[86]: https://www.sohu.com/a/259439652_258370
[87]: https://guji.10huan.com/Article/7147_7165.html
[88]: https://imgsoflfg-1302780771.cos.ap-shanghai.myqcloud.com/lfgimgs/94b58f207eda4759b6d188b00fc826c6p5.jpg
[89]: https://lfglib.cn/wp-content/uploads/lfgimgs/gujicover/94b58f207eda4759b6d188b00fc826c6p1.jpg
[90]: https://www.dpm.org.cn/collection/impres/230177.html
[91]: https://www.dpm.org.cn/collection/impres/230096.html
[92]: https://img0-cdn.51sdj.cn/data/attachment/uploads/20200615/1592186750291282.jpg
[94]: https://homepage.ntu.edu.tw/~history/public_html/newsletter/public_html/09newsletter/03/newsletter3_09.pdf#page=3
[96]: https://homepage.ntu.edu.tw/~history/public_html/newsletter/public_html/09newsletter/04/newsletter4_23.pdf
[99]: https://www.i-repository.net/il/cont/01/G0000721f/000/756/000756311.jpg
[104]: https://zh.wikisource.org/w/index.php?oldid=636080
[107]: https://github.com/kanripo/KR2a0007/blob/683113d4baf6febecaf2ccb7913df87c4d68d454/KR2a0007_007.txt
[109]: https://zh.wikisource.org/w/index.php?title=漢書/卷041&oldid=2342290
[111]: https://zh.wikisource.org/w/index.php?oldid=1748700
[113]: https://github.com/kanripo/KR2a0007/blob/683113d4baf6febecaf2ccb7913df87c4d68d454/KR2a0007_059.txt
[119]: https://github.com/kanripo/KR2a0007/blob/683113d4baf6febecaf2ccb7913df87c4d68d454/KR2a0007_098.txt
[120]: https://github.com/kanripo/KR2a0009/blob/6db36b6dcbe843b825354c22e9be9193d0137c04/KR2a0009_009.txt
[123]: https://zh.wikisource.org/w/index.php?oldid=1549947
[128]: https://github.com/kanripo/KR2a0009/blob/6db36b6dcbe843b825354c22e9be9193d0137c04/KR2a0009_092.txt
[133]: https://zh.wikisource.org/w/index.php?oldid=1458097
[138]: https://zh.wikisource.org/w/index.php?oldid=2603565
[201]: https://zh.wikisource.org/w/index.php?oldid=2479706
[206]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7032&oldid=1543614
[217]: https://zh.wikisource.org/w/index.php?oldid=1543614
[218]: https://zh.wikisource.org/w/index.php?oldid=1543614
[220]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7032&oldid=1543614
[239]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7033&oldid=2650519
[248]: https://zh.wikisource.org/w/index.php?oldid=2108231
[253]: https://zh.wikisource.org/w/index.php?oldid=2108231
[255]: https://zh.wikisource.org/w/index.php?oldid=2108231
[256]: https://zh.wikisource.org/w/index.php?oldid=2108231
[257]: https://zh.wikisource.org/w/index.php?oldid=2108231
[260]: https://zh.wikisource.org/w/index.php?oldid=2630018
[261]: https://zh.wikisource.org/w/index.php?oldid=2630018
[262]: https://zh.wikisource.org/w/index.php?oldid=2630018
[271]: https://zh.wikisource.org/w/index.php?oldid=2630018
[286]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7037&oldid=2630018
[288]: https://zh.wikisource.org/w/index.php?oldid=2444513
[289]: https://zh.wikisource.org/w/index.php?oldid=2444513
[292]: https://zh.wikisource.org/w/index.php?oldid=2444513
[296]: https://zh.wikisource.org/w/index.php?oldid=2444513
[297]: https://zh.wikisource.org/w/index.php?oldid=2444513
[298]: https://zh.wikisource.org/w/index.php?oldid=2444513
[299]: https://zh.wikisource.org/w/index.php?title=晉書/卷039&oldid=2108782
[303]: https://zh.wikisource.org/w/index.php?oldid=2606035
[317]: https://zh.wikisource.org/w/index.php?title=晉書/卷042&oldid=2180524
[322]: https://zh.wikisource.org/w/index.php?oldid=2618531
[323]: https://zh.wikisource.org/w/index.php?oldid=2618531
[324]: https://zh.wikisource.org/w/index.php?oldid=2618531
[325]: https://zh.wikisource.org/w/index.php?oldid=2618531
[328]: https://zh.wikisource.org/w/index.php?title=晉書/卷043&oldid=2618531
[331]: https://zh.wikisource.org/w/index.php?oldid=1775345
[333]: https://zh.wikisource.org/w/index.php?oldid=1775345
[334]: https://zh.wikisource.org/w/index.php?oldid=1775345
[335]: https://zh.wikisource.org/w/index.php?oldid=1775345
[336]: https://zh.wikisource.org/w/index.php?oldid=1775345
[342]: https://zh.wikisource.org/w/index.php?oldid=1775345
[344]: https://zh.wikisource.org/w/index.php?oldid=1775345
[345]: https://zh.wikisource.org/w/index.php?oldid=1775345
[368]: https://zh.wikisource.org/w/index.php?oldid=2401898
[379]: https://zh.wikisource.org/w/index.php?oldid=2199702
[380]: https://zh.wikisource.org/w/index.php?oldid=2199702
[383]: https://zh.wikisource.org/w/index.php?oldid=2199702
[398]: https://zh.wikisource.org/w/index.php?oldid=2604575
[399]: https://zh.wikisource.org/w/index.php?oldid=2604575
[406]: https://zh.wikisource.org/w/index.php?oldid=2595666
[413]: https://zh.wikisource.org/w/index.php?oldid=2605147
[414]: https://zh.wikisource.org/w/index.php?oldid=2605147
[415]: https://zh.wikisource.org/w/index.php?oldid=2605147
[450]: https://zh.wikisource.org/w/index.php?oldid=1775463
[469]: https://zh.wikisource.org/w/index.php?oldid=2650517
[470]: https://zh.wikisource.org/w/index.php?oldid=2650517
[471]: https://zh.wikisource.org/w/index.php?oldid=2650517
[473]: https://zh.wikisource.org/w/index.php?oldid=2650517
[475]: https://zh.wikisource.org/w/index.php?oldid=2650517
[476]: https://zh.wikisource.org/w/index.php?oldid=2650517
[484]: https://zh.wikisource.org/w/index.php?title=晉書/卷059&oldid=2650517
[508]: https://zh.wikisource.org/w/index.php?oldid=7903772
[509]: https://zh.wikisource.org/w/index.php?oldid=7903772
[513]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7061&oldid=7903772
[516]: https://zh.wikisource.org/w/index.php?oldid=2629226
[517]: https://zh.wikisource.org/w/index.php?oldid=2629226
[519]: https://zh.wikisource.org/w/index.php?oldid=2629226
[526]: https://zh.wikisource.org/w/index.php?oldid=2025242
[535]: https://zh.wikisource.org/w/index.php?oldid=2622004
[537]: https://zh.wikisource.org/w/index.php?oldid=2622004
[541]: https://zh.wikisource.org/w/index.php?oldid=2622004
[549]: https://zh.wikisource.org/w/index.php?oldid=2622004
[560]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7064&oldid=2622004
[563]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7065&oldid=1756144
[566]: https://zh.wikisource.org/w/index.php?oldid=1527632
[579]: https://zh.wikisource.org/w/index.php?oldid=2592755
[581]: https://zh.wikisource.org/w/index.php?oldid=2592755
[583]: https://commons.wikimedia.org/w/index.php?oldid=1047611719
[584]: https://zh.wikisource.org/w/index.php?oldid=2592755
[590]: https://zh.wikisource.org/w/index.php?oldid=2581578
[598]: https://zh.wikisource.org/w/index.php?oldid=2012453
[608]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7069&oldid=2012453
[634]: https://zh.wikisource.org/w/index.php?oldid=2296501
[635]: https://zh.wikisource.org/w/index.php?oldid=2296501
[636]: https://zh.wikisource.org/w/index.php?oldid=2296501
[638]: https://zh.wikisource.org/w/index.php?title=晉書/卷074&oldid=1536331
[643]: https://zh.wikisource.org/w/index.php?oldid=2645530
[646]: https://zh.wikisource.org/w/index.php?title=晉書/卷075&oldid=2645530
[651]: https://zh.wikisource.org/w/index.php?title=晉書/卷075&oldid=2645530
[655]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7076&oldid=2180533
[656]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7076&oldid=2180533
[657]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7076&oldid=2180533
[658]: https://zh.wikisource.org/w/index.php?oldid=2180533
[660]: https://zh.wikisource.org/w/index.php?oldid=2180533
[662]: https://zh.wikisource.org/w/index.php?oldid=2180533
[663]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7076&oldid=2180533
[672]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7077&oldid=8750392
[688]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7079&oldid=2645985
[689]: https://zh.wikisource.org/w/index.php?oldid=2603570
[690]: https://upload.wikimedia.org/wikipedia/commons/3/30/NLC016-HWRB201817005-3307_%E6%99%89%E6%9B%B8_%E4%B8%80%E7%99%BE%E4%B8%89%E5%8D%81%E5%8D%B7_%E9%9F%B3%E7%BE%A9%E4%B8%89%E5%8D%B7_%E7%AC%AC20%E5%86%8A.pdf#page=27
[705]: https://zh.wikisource.org/w/index.php?oldid=11237683
[707]: https://zh.wikisource.org/w/index.php?oldid=11237683
[723]: https://zh.wikisource.org/w/index.php?oldid=1777407
[733]: https://zh.wikisource.org/w/index.php?oldid=1543649
[737]: https://zh.wikisource.org/w/index.php?oldid=1543649
[743]: https://zh.wikisource.org/w/index.php?oldid=1543649
[791]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7089&oldid=2835777
[795]: https://zh.wikisource.org/w/index.php?oldid=2835777
[796]: https://zh.wikisource.org/w/index.php?oldid=2835777
[807]: https://zh.wikisource.org/w/index.php?oldid=2835777
[834]: https://zh.wikisource.org/w/index.php?oldid=2835558
[855]: https://zh.wikisource.org/w/index.php?oldid=1548000
[856]: https://zh.wikisource.org/w/index.php?oldid=1548000
[857]: https://zh.wikisource.org/w/index.php?oldid=1548000
[858]: https://zh.wikisource.org/w/index.php?oldid=1548000
[923]: https://zh.wikisource.org/w/index.php?oldid=2625341
[942]: https://commons.wikimedia.org/w/index.php?oldid=979438884
[943]: https://zh.wikisource.org/w/index.php?oldid=2625341
[949]: https://zh.wikisource.org/w/index.php?oldid=2625341
[972]: https://zh.wikisource.org/w/index.php?title=晉書/卷098&oldid=2614273
[973]: https://zh.wikisource.org/w/index.php?oldid=2614273
[975]: https://zh.wikisource.org/w/index.php?oldid=2614273
[976]: https://zh.wikisource.org/w/index.php?oldid=2644703
[977]: https://zh.wikisource.org/w/index.php?title=晉書/卷099&oldid=2644703
[990]: https://zh.wikisource.org/w/index.php?oldid=2614279
[997]: https://zh.wikisource.org/w/index.php?oldid=2180614
[1002]: https://zh.wikisource.org/w/index.php?oldid=2020238
[1003]: https://zh.wikisource.org/w/index.php?title=舊唐書/卷89&oldid=2589393
[1015]: https://zh.wikisource.org/w/index.php?oldid=2312810
[1019]: https://zh.wikisource.org/w/index.php?oldid=1566494
[1020]: https://zh.wikisource.org/w/index.php?oldid=1566494
[1023]: https://zh.wikisource.org/w/index.php?oldid=1566494
[1025]: https://zh.wikisource.org/w/index.php?oldid=1566494
[1030]: https://zh.wikisource.org/w/index.php?oldid=1514504
[1031]: https://zh.wikisource.org/w/index.php?title=梁書/卷15&oldid=1506954
[1035]: https://zh.wikisource.org/w/index.php?oldid=1508503
[1036]: https://zh.wikisource.org/w/index.php?oldid=1508503
[1046]: https://zh.wikisource.org/w/index.php?oldid=1544250
[1047]: https://zh.wikisource.org/w/index.php?oldid=1544250
[1050]: https://zh.wikisource.org/w/index.php?oldid=1544250
[1051]: https://zh.wikisource.org/w/index.php?oldid=1544250
[1054]: https://commons.wikimedia.org/w/index.php?oldid=902340163
[1055]: https://zh.wikisource.org/w/index.php?oldid=1544250
[1056]: https://commons.wikimedia.org/w/index.php?oldid=902340163
[1057]: https://zh.wikisource.org/w/index.php?oldid=1544250
[1059]: https://zh.wikisource.org/w/index.php?oldid=1544250
[1065]: https://zh.wikisource.org/w/index.php?oldid=1511478
[1070]: https://zh.wikisource.org/w/index.php?oldid=1511478
[1075]: https://zh.wikisource.org/w/index.php?oldid=1511478
[1077]: https://zh.wikisource.org/w/index.php?oldid=1511902
[1078]: https://zh.wikisource.org/w/index.php?oldid=1511902
[1079]: https://zh.wikisource.org/w/index.php?oldid=1511902
[1081]: https://zh.wikisource.org/w/index.php?oldid=1511902
[1082]: https://zh.wikisource.org/w/index.php?oldid=1511902
[1083]: https://zh.wikisource.org/w/index.php?oldid=1511902
[1089]: https://zh.wikisource.org/w/index.php?oldid=1538079
[1097]: https://zh.wikisource.org/w/index.php?oldid=1538079
[1105]: https://zh.wikisource.org/w/index.php?oldid=1514481
[1106]: https://commons.wikimedia.org/wiki/File:NLC892-411999017142-12700_二十四史_第167冊.pdf
[1107]: https://zh.wikisource.org/w/index.php?oldid=1514481
[1109]: https://zh.wikisource.org/w/index.php?oldid=1514481
[1120]: https://zh.wikisource.org/w/index.php?oldid=2087360
[1121]: https://zh.wikisource.org/w/index.php?oldid=2087360
[1122]: https://zh.wikisource.org/w/index.php?oldid=2087360
[1123]: https://zh.wikisource.org/w/index.php?oldid=2087360
[1124]: https://zh.wikisource.org/w/index.php?oldid=2087360
[1131]: https://zh.wikisource.org/w/index.php?oldid=1500650
[1136]: https://zh.wikisource.org/w/index.php?oldid=1500650
[1149]: https://zh.wikisource.org/w/index.php?oldid=1514482
[1152]: https://commons.wikimedia.org/w/index.php?oldid=703777627
[1153]: https://zh.wikisource.org/w/index.php?title=梁書/卷50&oldid=1514482
[1154]: https://zh.wikisource.org/w/index.php?title=梁書/卷50&oldid=1514482
[1155]: https://commons.wikimedia.org/w/index.php?oldid=703777627
[1156]: https://zh.wikisource.org/w/index.php?title=梁書/卷50&oldid=1514482
[1182]: https://commons.wikimedia.org/w/index.php?oldid=703777584
[1183]: https://zh.wikisource.org/w/index.php?oldid=2074177
[1193]: https://commons.wikimedia.org/w/index.php?oldid=703777584
[1194]: https://zh.wikisource.org/w/index.php?title=南齊書/卷20&oldid=2074177
[1197]: https://commons.wikimedia.org/w/index.php?oldid=703777584
[1198]: https://zh.wikisource.org/w/index.php?oldid=2074177
[1199]: https://commons.wikimedia.org/w/index.php?oldid=703777584
[1200]: https://zh.wikisource.org/w/index.php?oldid=2074177
[1206]: https://zh.wikisource.org/w/index.php?title=南齊書/卷23&oldid=1545488
[1208]: https://zh.wikisource.org/w/index.php?title=南齊書/卷24&oldid=1507882
[1212]: https://zh.wikisource.org/w/index.php?oldid=1508012
[1220]: https://zh.wikisource.org/w/index.php?oldid=1508012
[1221]: https://zh.wikisource.org/w/index.php?oldid=1508012
[1226]: https://zh.wikisource.org/w/index.php?oldid=2062531
[1232]: https://zh.wikisource.org/w/index.php?oldid=1513918
[1234]: https://zh.wikisource.org/w/index.php?oldid=1513918
[1236]: https://zh.wikisource.org/w/index.php?oldid=1513918
[1238]: https://zh.wikisource.org/w/index.php?oldid=1513918
[1240]: https://zh.wikisource.org/w/index.php?title=%E5%8D%97%E9%BD%8A%E6%9B%B8%2F%E5%8D%B732&oldid=1513918
[1241]: https://github.com/kanripo/KR2a0017/blob/787dd9a7da495542e8f17c26c96900ce37b2c211/KR2a0017_033.txt
[1243]: https://zh.wikisource.org/w/index.php?oldid=1514487
[1244]: https://zh.wikisource.org/w/index.php?oldid=2401782
[1251]: https://zh.wikisource.org/w/index.php?title=南齊書/卷36&oldid=1492438
[1252]: https://commons.wikimedia.org/w/index.php?oldid=1154634011
[1253]: https://zh.wikisource.org/w/index.php?title=南齊書/卷36&oldid=1492438
[1255]: https://zh.wikisource.org/w/index.php?oldid=2273226
[1256]: https://zh.wikisource.org/w/index.php?title=南齊書/卷39&oldid=1545485
[1266]: https://zh.wikisource.org/w/index.php?oldid=2272748
[1273]: https://zh.wikisource.org/w/index.php?oldid=2272748
[1287]: https://zh.wikisource.org/w/index.php?oldid=2272748
[1292]: https://zh.wikisource.org/w/index.php?oldid=2044621
[1298]: https://zh.wikisource.org/w/index.php?oldid=1507997
[1306]: https://zh.wikisource.org/w/index.php?oldid=2400356
[1307]: https://zh.wikisource.org/w/index.php?oldid=2400356
[1310]: https://zh.wikisource.org/w/index.php?oldid=2400356
[1311]: https://zh.wikisource.org/w/index.php?oldid=2400356
[1312]: https://zh.wikisource.org/w/index.php?oldid=2400356
[1313]: https://zh.wikisource.org/w/index.php?title=南齊書/卷43&oldid=2400356
[1315]: https://zh.wikisource.org/w/index.php?oldid=1507959
[1319]: https://zh.wikisource.org/w/index.php?oldid=2273185
[1320]: https://zh.wikisource.org/w/index.php?oldid=2273185
[1322]: https://zh.wikisource.org/w/index.php?oldid=2273185
[1327]: https://zh.wikisource.org/w/index.php?oldid=2273185
[1333]: https://zh.wikisource.org/w/index.php?oldid=1511897
[1336]: https://zh.wikisource.org/w/index.php?title=%E5%8D%97%E9%BD%8A%E6%9B%B8%2F%E5%8D%B746&oldid=1511897
[1337]: https://commons.wikimedia.org/wiki/File:NLC892-411999017142-12542_二十四史_第161冊.pdf
[1338]: https://zh.wikisource.org/w/index.php?oldid=1492435
[1342]: https://zh.wikisource.org/w/index.php?oldid=1511898
[1345]: https://zh.wikisource.org/w/index.php?oldid=2261984
[1351]: https://zh.wikisource.org/w/index.php?oldid=2261984
[1353]: https://zh.wikisource.org/w/index.php?oldid=2261984
[1355]: https://zh.wikisource.org/w/index.php?oldid=2261984
[1358]: https://zh.wikisource.org/w/index.php?oldid=2261984
[1366]: https://zh.wikisource.org/w/index.php?oldid=1504716
[1370]: https://zh.wikisource.org/w/index.php?oldid=2371079
[1375]: https://zh.wikisource.org/w/index.php?oldid=1501803
[1377]: https://zh.wikisource.org/w/index.php?oldid=1501803
[1384]: https://zh.wikisource.org/w/index.php?oldid=1545598
[1400]: https://zh.wikisource.org/w/index.php?oldid=2288359
[1401]: https://commons.wikimedia.org/w/index.php?oldid=1298729844
[1402]: https://zh.wikisource.org/w/index.php?oldid=2288359
[1403]: https://commons.wikimedia.org/w/index.php?oldid=1298729844
[1404]: https://zh.wikisource.org/w/index.php?oldid=2288359
[1409]: https://zh.wikisource.org/w/index.php?oldid=2288359
[1416]: https://zh.wikisource.org/w/index.php?oldid=2288359
[1418]: https://commons.wikimedia.org/w/index.php?oldid=1298729844
[1419]: https://zh.wikisource.org/w/index.php?title=南史/卷11&oldid=2288359
[1425]: https://commons.wikimedia.org/w/index.php?oldid=1298729844
[1426]: https://zh.wikisource.org/w/index.php?oldid=2288359
[1427]: https://commons.wikimedia.org/w/index.php?oldid=1298729844
[1428]: https://zh.wikisource.org/w/index.php?oldid=2288359
[1429]: https://commons.wikimedia.org/w/index.php?oldid=1298729844
[1430]: https://zh.wikisource.org/w/index.php?oldid=2288359
[1431]: https://commons.wikimedia.org/w/index.php?oldid=1298729844
[1432]: https://zh.wikisource.org/w/index.php?oldid=2288359
[1434]: https://zh.wikisource.org/w/index.php?oldid=2288359
[1436]: https://zh.wikisource.org/w/index.php?oldid=2288359
[1437]: https://zh.wikisource.org/w/index.php?title=南史/卷11&oldid=2288359
[1438]: https://zh.wikisource.org/w/index.php?oldid=2288359
[1439]: https://zh.wikisource.org/w/index.php?title=南史/卷11&oldid=2288359
[1442]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1444]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1447]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1449]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1453]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1455]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1456]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1458]: https://zh.wikisource.org/w/index.php?oldid=2268660
[1462]: https://zh.wikisource.org/w/index.php?oldid=1963381
[1463]: https://zh.wikisource.org/w/index.php?oldid=1963381
[1464]: https://zh.wikisource.org/w/index.php?oldid=1963381
[1465]: https://zh.wikisource.org/w/index.php?oldid=1963381
[1466]: https://zh.wikisource.org/w/index.php?oldid=1963381
[1468]: https://zh.wikisource.org/w/index.php?oldid=1963381
[1470]: https://zh.wikisource.org/w/index.php?oldid=1963381
[1472]: https://zh.wikisource.org/w/index.php?oldid=1963381
[1480]: https://zh.wikisource.org/w/index.php?oldid=1531762
[1482]: https://zh.wikisource.org/w/index.php?oldid=1531762
[1488]: https://zh.wikisource.org/w/index.php?title=南史/卷19&oldid=1531762
[1491]: https://zh.wikisource.org/w/index.php?title=南史/卷19&oldid=1531762
[1492]: https://zh.wikisource.org/w/index.php?title=南史/卷19&oldid=1531762
[1493]: https://zh.wikisource.org/w/index.php?title=南史/卷19&oldid=1531762
[1494]: https://zh.wikisource.org/w/index.php?title=南史/卷19&oldid=1531762
[1495]: https://zh.wikisource.org/w/index.php?title=南史/卷19&oldid=1531762
[1496]: https://zh.wikisource.org/w/index.php?title=南史/卷19&oldid=1531762
[1498]: https://github.com/kanripo/KR2a0024/blob/3c7bdbb072bf8e1eb70d134a94570c4b8de058ea/KR2a0024_020.txt
[1499]: https://zh.wikisource.org/w/index.php?oldid=513423
[1501]: https://zh.wikisource.org/w/index.php?oldid=1752646
[1502]: https://zh.wikisource.org/w/index.php?oldid=1752646
[1503]: https://zh.wikisource.org/w/index.php?oldid=1752646
[1510]: https://zh.wikisource.org/w/index.php?oldid=1752646
[1512]: https://zh.wikisource.org/w/index.php?oldid=1752646
[1514]: https://zh.wikisource.org/w/index.php?oldid=1752646
[1516]: https://zh.wikisource.org/w/index.php?oldid=1477957
[1517]: https://zh.wikisource.org/w/index.php?oldid=1477957
[1518]: https://zh.wikisource.org/w/index.php?oldid=1477957
[1519]: https://zh.wikisource.org/w/index.php?oldid=1477957
[1521]: https://zh.wikisource.org/w/index.php?oldid=1477957
[1522]: https://zh.wikisource.org/w/index.php?title=南史/卷22&oldid=1477957
[1523]: https://zh.wikisource.org/w/index.php?oldid=1477957
[1527]: https://zh.wikisource.org/w/index.php?oldid=1477957
[1530]: https://zh.wikisource.org/w/index.php?oldid=1477957
[1534]: https://zh.wikisource.org/w/index.php?oldid=1477957
[1535]: https://github.com/kanripo/KR2a0024/blob/3c7bdbb072bf8e1eb70d134a94570c4b8de058ea/KR2a0024_022.txt
[1537]: https://commons.wikimedia.org/wiki/File:NLC892-411999017142-12361_二十四史_第247冊.pdf
[1538]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1543]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1544]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1545]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1546]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1547]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1548]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1552]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1556]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1557]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1558]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1560]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1563]: https://zh.wikisource.org/w/index.php?oldid=1765279
[1565]: https://zh.wikisource.org/w/index.php?oldid=1765279
[1566]: https://commons.wikimedia.org/w/index.php?oldid=1158108475
[1567]: https://zh.wikisource.org/w/index.php?oldid=1765279
[1568]: https://zh.wikisource.org/w/index.php?oldid=1765279
[1570]: https://zh.wikisource.org/w/index.php?oldid=1765279
[1571]: https://commons.wikimedia.org/wiki/File:NLC892-411999017142-12361_%E4%BA%8C%E5%8D%81%E5%9B%9B%E5%8F%B2_%E7%AC%AC247%E5%86%8A.pdf
[1572]: https://zh.wikisource.org/w/index.php?oldid=1765279
[1573]: https://zh.wikisource.org/w/index.php?oldid=1765279
[1577]: https://zh.wikisource.org/w/index.php?oldid=1765279
[1578]: https://zh.wikisource.org/w/index.php?oldid=1765279
[1579]: https://zh.wikisource.org/w/index.php?oldid=1765279
[1580]: https://commons.wikimedia.org/w/index.php?oldid=1158108475
[1581]: https://zh.wikisource.org/w/index.php?title=%E5%8D%97%E5%8F%B2%2F%E5%8D%B724&oldid=1765279
[1582]: https://zh.wikisource.org/w/index.php?oldid=12757141
[1584]: https://zh.wikisource.org/w/index.php?oldid=12757141
[1587]: https://zh.wikisource.org/w/index.php?oldid=12757141
[1588]: https://zh.wikisource.org/w/index.php?oldid=12757141
[1589]: https://zh.wikisource.org/w/index.php?oldid=12757141
[1591]: https://zh.wikisource.org/w/index.php?oldid=12757141
[1592]: https://zh.wikisource.org/w/index.php?oldid=12757141
[1599]: https://zh.wikisource.org/w/index.php?oldid=12757141
[1600]: https://zh.wikisource.org/w/index.php?oldid=12757141
[1601]: https://zh.wikisource.org/w/index.php?oldid=12757141
[1603]: https://zh.wikisource.org/w/index.php?oldid=12757141
[1608]: https://zh.wikisource.org/w/index.php?oldid=1477359
[1614]: https://zh.wikisource.org/w/index.php?oldid=1477359
[1619]: https://zh.wikisource.org/w/index.php?oldid=1477359
[1621]: https://zh.wikisource.org/w/index.php?oldid=1611067
[1624]: https://zh.wikisource.org/w/index.php?oldid=1611067
[1632]: https://zh.wikisource.org/w/index.php?oldid=1511857
[1633]: https://zh.wikisource.org/w/index.php?oldid=1511857
[1635]: https://zh.wikisource.org/w/index.php?oldid=1511857
[1636]: https://zh.wikisource.org/w/index.php?oldid=1511857
[1642]: https://zh.wikisource.org/w/index.php?oldid=1511857
[1647]: https://zh.wikisource.org/w/index.php?oldid=1511857
[1665]: https://zh.wikisource.org/w/index.php?oldid=754392
[1666]: https://zh.wikisource.org/w/index.php?oldid=1752309
[1679]: https://zh.wikisource.org/w/index.php?oldid=754393
[1681]: https://zh.wikisource.org/w/index.php?oldid=754393
[1682]: https://zh.wikisource.org/w/index.php?oldid=754393
[1684]: https://zh.wikisource.org/w/index.php?oldid=754393
[1686]: https://zh.wikisource.org/w/index.php?oldid=754393
[1688]: https://zh.wikisource.org/w/index.php?oldid=754393
[1691]: https://zh.wikisource.org/w/index.php?oldid=754393
[1692]: https://zh.wikisource.org/w/index.php?oldid=754393
[1694]: https://zh.wikisource.org/w/index.php?oldid=754393
[1696]: https://zh.wikisource.org/w/index.php?oldid=754393
[1697]: https://zh.wikisource.org/w/index.php?oldid=8730255
[1698]: https://zh.wikisource.org/w/index.php?oldid=754393
[1699]: https://zh.wikisource.org/w/index.php?oldid=754393
[1703]: https://zh.wikisource.org/w/index.php?oldid=754394
[1714]: https://zh.wikisource.org/w/index.php?oldid=754394
[1717]: https://zh.wikisource.org/w/index.php?oldid=754394
[1718]: https://zh.wikisource.org/w/index.php?oldid=754394
[1720]: https://zh.wikisource.org/w/index.php?oldid=754394
[1721]: https://zh.wikisource.org/w/index.php?oldid=754394
[1723]: https://zh.wikisource.org/w/index.php?oldid=754394
[1730]: https://zh.wikisource.org/w/index.php?title=%E5%8D%97%E5%8F%B2%2F%E5%8D%B733&oldid=1554233
[1732]: https://zh.wikisource.org/w/index.php?oldid=1554233
[1744]: https://zh.wikisource.org/w/index.php?oldid=754396
[1756]: https://zh.wikisource.org/w/index.php?oldid=754396
[1782]: https://zh.wikisource.org/w/index.php?oldid=754397
[1783]: https://zh.wikisource.org/w/index.php?oldid=754397
[1784]: https://zh.wikisource.org/w/index.php?oldid=754397
[1787]: https://zh.wikisource.org/w/index.php?oldid=754397
[1815]: https://zh.wikisource.org/w/index.php?oldid=754398
[1824]: https://zh.wikisource.org/w/index.php?oldid=754398
[1844]: https://zh.wikisource.org/w/index.php?oldid=2357838
[1847]: https://zh.wikisource.org/w/index.php?oldid=2357838
[1851]: https://zh.wikisource.org/w/index.php?oldid=2357838
[1853]: https://zh.wikisource.org/w/index.php?oldid=2357838
[1864]: https://zh.wikisource.org/w/index.php?oldid=754400
[1866]: https://zh.wikisource.org/w/index.php?oldid=1569807
[1867]: https://zh.wikisource.org/w/index.php?oldid=1569807
[1868]: https://zh.wikisource.org/w/index.php?oldid=754400
[1869]: https://zh.wikisource.org/w/index.php?oldid=754400
[1871]: https://zh.wikisource.org/w/index.php?oldid=754400
[1876]: https://zh.wikisource.org/w/index.php?oldid=754400
[1878]: https://zh.wikisource.org/w/index.php?oldid=754400
[1880]: https://zh.wikisource.org/w/index.php?oldid=754400
[1882]: https://zh.wikisource.org/w/index.php?oldid=754400
[1891]: https://zh.wikisource.org/w/index.php?oldid=613724
[1892]: https://zh.wikisource.org/w/index.php?oldid=613724
[1902]: https://zh.wikisource.org/w/index.php?oldid=613724
[1909]: https://zh.wikisource.org/w/index.php?oldid=754401
[1910]: https://zh.wikisource.org/w/index.php?oldid=754401
[1920]: https://zh.wikisource.org/w/index.php?oldid=754401
[1921]: https://zh.wikisource.org/w/index.php?oldid=1552313
[1923]: https://zh.wikisource.org/w/index.php?oldid=754402
[1925]: https://zh.wikisource.org/w/index.php?oldid=754402
[1928]: https://zh.wikisource.org/w/index.php?oldid=754402
[1929]: https://zh.wikisource.org/w/index.php?oldid=754402
[1933]: https://zh.wikisource.org/w/index.php?oldid=754402
[1954]: https://zh.wikisource.org/w/index.php?oldid=1570320
[1968]: https://zh.wikisource.org/w/index.php?oldid=754403
[1970]: https://zh.wikisource.org/w/index.php?oldid=754403
[1972]: https://zh.wikisource.org/w/index.php?oldid=754403
[1977]: https://zh.wikisource.org/w/index.php?oldid=754403
[1979]: https://zh.wikisource.org/w/index.php?oldid=754403
[2008]: https://zh.wikisource.org/w/index.php?oldid=754404
[2014]: https://zh.wikisource.org/w/index.php?oldid=754404
[2026]: https://zh.wikisource.org/w/index.php?oldid=754404
[2045]: https://zh.wikisource.org/w/index.php?oldid=754405
[2057]: https://zh.wikisource.org/w/index.php?oldid=1748881
[2076]: https://zh.wikisource.org/w/index.php?oldid=754407
[2079]: https://zh.wikisource.org/w/index.php?oldid=2598501
[2085]: https://zh.wikisource.org/w/index.php?oldid=754407
[2093]: https://zh.wikisource.org/w/index.php?oldid=613755
[2118]: https://zh.wikisource.org/w/index.php?title=南史/卷48&oldid=2493997
[2122]: https://zh.wikisource.org/w/index.php?oldid=2493997
[2146]: https://zh.wikisource.org/w/index.php?oldid=754408
[2152]: https://zh.wikisource.org/w/index.php?oldid=12945115
[2181]: https://zh.wikisource.org/w/index.php?oldid=1748892
[2187]: https://zh.wikisource.org/w/index.php?oldid=2027179
[2215]: https://zh.wikisource.org/w/index.php?oldid=2027179
[2260]: https://zh.wikisource.org/w/index.php?oldid=1518868
[2269]: https://zh.wikisource.org/w/index.php?oldid=1518868
[2270]: https://zh.wikisource.org/w/index.php?oldid=1518868
[2271]: https://zh.wikisource.org/w/index.php?oldid=1518868
[2272]: https://zh.wikisource.org/w/index.php?oldid=1518868
[2274]: https://zh.wikisource.org/w/index.php?oldid=1518868
[2277]: https://zh.wikisource.org/w/index.php?oldid=1518868
[2314]: https://zh.wikisource.org/w/index.php?oldid=1748893
[2356]: https://zh.wikisource.org/w/index.php?oldid=1524795
[2360]: https://zh.wikisource.org/w/index.php?oldid=1524795
[2362]: https://zh.wikisource.org/w/index.php?oldid=1524795
[2365]: https://zh.wikisource.org/w/index.php?oldid=1524795
[2399]: https://zh.wikisource.org/w/index.php?oldid=513461
[2400]: https://zh.wikisource.org/w/index.php?oldid=513461
[2402]: https://zh.wikisource.org/w/index.php?oldid=513461
[2403]: https://zh.wikisource.org/w/index.php?oldid=513461
[2405]: https://zh.wikisource.org/w/index.php?oldid=513461
[2406]: https://zh.wikisource.org/w/index.php?oldid=513461
[2407]: https://zh.wikisource.org/w/index.php?oldid=513461
[2409]: https://zh.wikisource.org/w/index.php?oldid=513461
[2410]: https://zh.wikisource.org/w/index.php?oldid=513461
[2412]: https://zh.wikisource.org/w/index.php?oldid=513461
[2414]: https://zh.wikisource.org/w/index.php?oldid=513461
[2415]: https://zh.wikisource.org/w/index.php?oldid=513461
[2419]: https://zh.wikisource.org/w/index.php?oldid=513461
[2425]: https://zh.wikisource.org/w/index.php?oldid=1553912
[2432]: https://zh.wikisource.org/w/index.php?oldid=1553912
[2433]: https://zh.wikisource.org/w/index.php?oldid=1553912
[2450]: https://zh.wikisource.org/w/index.php?oldid=1495505
[2460]: https://zh.wikisource.org/w/index.php?oldid=1495505
[2461]: https://zh.wikisource.org/w/index.php?oldid=1495505
[2463]: https://zh.wikisource.org/w/index.php?oldid=1495505
[2465]: https://zh.wikisource.org/w/index.php?oldid=1495505
[2466]: https://zh.wikisource.org/w/index.php?oldid=1495505
[2470]: https://zh.wikisource.org/w/index.php?oldid=1462439
[2472]: https://zh.wikisource.org/w/index.php?oldid=1462439
[2476]: https://zh.wikisource.org/w/index.php?oldid=1462439
[2512]: https://zh.wikisource.org/w/index.php?oldid=2642929
[2515]: https://zh.wikisource.org/w/index.php?oldid=2642929
[2551]: https://zh.wikisource.org/w/index.php?oldid=1748895
[2579]: https://zh.wikisource.org/w/index.php?oldid=2359936
[2585]: https://zh.wikisource.org/w/index.php?oldid=2359936
[2589]: https://zh.wikisource.org/w/index.php?oldid=2359936
[2611]: https://zh.wikisource.org/w/index.php?oldid=2359936
[2623]: https://zh.wikisource.org/w/index.php?oldid=2359936
[2640]: https://zh.wikisource.org/w/index.php?oldid=2359936
[2644]: https://zh.wikisource.org/w/index.php?oldid=2359936
[2650]: https://zh.wikisource.org/w/index.php?oldid=2359936
[2657]: https://zh.wikisource.org/w/index.php?oldid=1748897
[2658]: https://zh.wikisource.org/w/index.php?oldid=1748897
[2659]: https://zh.wikisource.org/w/index.php?oldid=1748897
[2666]: https://zh.wikisource.org/w/index.php?oldid=1748897
[2667]: https://zh.wikisource.org/w/index.php?oldid=1748897
[2675]: https://zh.wikisource.org/w/index.php?oldid=1748897
[2734]: https://zh.wikisource.org/w/index.php?oldid=2118478
[2736]: https://zh.wikisource.org/w/index.php?oldid=2118478
[2741]: https://zh.wikisource.org/w/index.php?oldid=2118478
[2742]: https://zh.wikisource.org/w/index.php?oldid=2118478
[2751]: https://zh.wikisource.org/w/index.php?oldid=2118478
[2752]: https://zh.wikisource.org/w/index.php?oldid=2118478
[2754]: https://zh.wikisource.org/w/index.php?oldid=2118478
[2755]: https://zh.wikisource.org/w/index.php?oldid=2118478
[2756]: https://zh.wikisource.org/w/index.php?oldid=2118478
[2757]: https://zh.wikisource.org/w/index.php?oldid=2118478
[2758]: https://zh.wikisource.org/w/index.php?oldid=2118478
[2781]: https://zh.wikisource.org/w/index.php?oldid=1748898
[2787]: https://zh.wikisource.org/w/index.php?oldid=1748901
[2793]: https://zh.wikisource.org/w/index.php?oldid=1748901
[2794]: https://zh.wikisource.org/w/index.php?oldid=1748901
[2809]: https://zh.wikisource.org/w/index.php?oldid=1748901
[2843]: https://zh.wikisource.org/w/index.php?oldid=1748901
[2861]: https://zh.wikisource.org/w/index.php?oldid=1532354
[2954]: https://zh.wikisource.org/w/index.php?oldid=1749825
[2957]: https://zh.wikisource.org/w/index.php?oldid=1749825
[3090]: https://zh.wikisource.org/w/index.php?oldid=1554284
[3144]: https://zh.wikisource.org/w/index.php?oldid=11123045
[3202]: https://raw.githubusercontent.com/kanripo/KR2a0012/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_009.txt
[3204]: https://github.com/kanripo/KR2a0012/blob/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_010.txt
[3206]: https://zh.wikisource.org/w/index.php?title=三國志/卷11&oldid=2373044
[3208]: https://zh.wikisource.org/w/index.php?oldid=2331498
[3212]: https://raw.githubusercontent.com/kanripo/KR2a0012/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_015.txt
[3216]: https://github.com/kanripo/KR2a0012/blob/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_019.txt
[3219]: https://raw.githubusercontent.com/kanripo/KR2a0012/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_022.txt
[3223]: https://github.com/kanripo/KR2a0012/blob/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_027.txt
[3225]: https://github.com/kanripo/KR2a0012/blob/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_028.txt
[3227]: https://zh.wikisource.org/w/index.php?oldid=2629010
[3230]: https://zh.wikisource.org/w/index.php?oldid=2602668
[3231]: https://zh.wikisource.org/w/index.php?oldid=2602668
[3235]: https://zh.wikisource.org/w/index.php?oldid=2085142
[3236]: https://zh.wikisource.org/w/index.php?oldid=2085142
[3237]: https://zh.wikisource.org/w/index.php?oldid=2085142
[3241]: https://zh.wikisource.org/w/index.php?oldid=2075209
[3247]: https://zh.wikisource.org/w/index.php?oldid=2085144
[3250]: https://zh.wikisource.org/w/index.php?oldid=2085144
[3252]: https://zh.wikisource.org/w/index.php?oldid=2085144
[3255]: https://zh.wikisource.org/w/index.php?oldid=2085144
[3258]: https://zh.wikisource.org/w/index.php?oldid=12758417
[3259]: https://zh.wikisource.org/w/index.php?oldid=12758417
[3260]: https://zh.wikisource.org/w/index.php?oldid=12758417
[3265]: https://zh.wikisource.org/w/index.php?oldid=12758417
[3271]: https://zh.wikisource.org/w/index.php?oldid=2085149
[3272]: https://zh.wikisource.org/w/index.php?oldid=2085149
[3278]: https://zh.wikisource.org/w/index.php?oldid=2085149
[3291]: https://zh.wikisource.org/w/index.php?oldid=2086397
[3294]: https://zh.wikisource.org/w/index.php?oldid=2387393
[3295]: https://zh.wikisource.org/w/index.php?oldid=2387393
[3296]: https://zh.wikisource.org/w/index.php?oldid=2387393
[3298]: https://zh.wikisource.org/w/index.php?oldid=2603286
[3303]: https://zh.wikisource.org/w/index.php?oldid=2603286
[3308]: https://zh.wikisource.org/w/index.php?oldid=2603286
[3309]: https://zh.wikisource.org/w/index.php?oldid=2603286
[3312]: https://zh.wikisource.org/w/index.php?oldid=12760859
[3315]: https://zh.wikisource.org/w/index.php?oldid=12760859
[3318]: https://zh.wikisource.org/w/index.php?oldid=12760859
[3322]: https://zh.wikisource.org/w/index.php?oldid=2638131
[3323]: https://zh.wikisource.org/w/index.php?oldid=2638131
[3324]: https://zh.wikisource.org/w/index.php?oldid=2638131
[3327]: https://zh.wikisource.org/w/index.php?oldid=2638131
[3329]: https://zh.wikisource.org/w/index.php?oldid=2638131
[3331]: https://zh.wikisource.org/w/index.php?oldid=2131313
[3332]: https://zh.wikisource.org/w/index.php?oldid=2131313
[3334]: https://zh.wikisource.org/w/index.php?oldid=2085159
[3335]: https://zh.wikisource.org/w/index.php?oldid=2085159
[3336]: https://zh.wikisource.org/w/index.php?oldid=2085159
[3337]: https://zh.wikisource.org/w/index.php?oldid=2085159
[3338]: https://zh.wikisource.org/w/index.php?oldid=2085159
[3342]: https://zh.wikisource.org/w/index.php?oldid=2120830
[3343]: https://zh.wikisource.org/w/index.php?oldid=2120830
[3345]: https://zh.wikisource.org/w/index.php?oldid=2120830
[3348]: https://zh.wikisource.org/w/index.php?oldid=2085162
[3349]: https://commons.wikimedia.org/w/index.php?oldid=1234131586
[3350]: https://zh.wikisource.org/w/index.php?oldid=2085162
[3351]: https://zh.wikisource.org/w/index.php?oldid=2085162
[3359]: https://zh.wikisource.org/w/index.php?oldid=2188657
[3363]: https://zh.wikisource.org/w/index.php?oldid=2263487
[3364]: https://zh.wikisource.org/w/index.php?oldid=2263487
[3366]: https://zh.wikisource.org/w/index.php?oldid=2263487
[3369]: https://zh.wikisource.org/w/index.php?oldid=2589669
[3371]: https://zh.wikisource.org/w/index.php?oldid=2589669
[3373]: https://zh.wikisource.org/w/index.php?oldid=2589669
[3376]: https://zh.wikisource.org/w/index.php?title=史記/卷003&oldid=7909145
[3377]: https://zh.wikisource.org/w/index.php?title=史記/卷004&oldid=7909147
[3378]: https://zh.wikisource.org/w/index.php?title=史記/卷005&oldid=8744286
[3379]: https://zh.wikisource.org/w/index.php?title=史記/卷006&oldid=7907969
[3380]: https://zh.wikisource.org/w/index.php?title=史記/卷007&oldid=5978360
[3381]: https://zh.wikisource.org/w/index.php?title=史記/卷008&oldid=2440965
[3382]: https://zh.wikisource.org/w/index.php?title=史記/卷009&oldid=2087062
[3384]: https://zh.wikisource.org/w/index.php?title=史記/卷011&oldid=2520527
[3387]: https://zh.wikisource.org/w/index.php?title=史記/卷031&oldid=7909287
[3388]: https://zh.wikisource.org/w/index.php?title=史記/卷032&oldid=445042
[3389]: https://zh.wikisource.org/w/index.php?title=史記/魯周公世家&oldid=7909289
[3390]: https://zh.wikisource.org/w/index.php?title=史記/卷034&oldid=2559287
[3391]: https://zh.wikisource.org/w/index.php?title=史記/卷035&oldid=8737302
[3392]: https://zh.wikisource.org/w/index.php?title=史記/卷036&oldid=2588525
[3393]: https://zh.wikisource.org/w/index.php?title=史記/卷037&oldid=5977124
[3394]: https://zh.wikisource.org/w/index.php?title=史記/卷038&oldid=8737306
[3395]: https://zh.wikisource.org/w/index.php?title=史記/卷039&oldid=2588534
[3396]: https://zh.wikisource.org/w/index.php?title=史記/卷040&oldid=8736796
[3397]: https://zh.wikisource.org/w/index.php?title=史記/卷041&oldid=2018395
[3398]: https://zh.wikisource.org/w/index.php?title=史記/卷042&oldid=2016409
[3399]: https://zh.wikisource.org/w/index.php?title=史記/卷043&oldid=7903603
[3400]: https://zh.wikisource.org/w/index.php?title=史記/卷044&oldid=7903606
[3401]: https://zh.wikisource.org/w/index.php?title=史記/卷045&oldid=7903607
[3402]: https://zh.wikisource.org/w/index.php?title=史記/卷046&oldid=2560838
[3405]: https://zh.wikisource.org/w/index.php?title=史記/卷049&oldid=7903610
[3407]: https://zh.wikisource.org/w/index.php?title=史記/卷051&oldid=2380315
[3410]: https://zh.wikisource.org/w/index.php?title=史記/卷054&oldid=1490182
[3411]: https://zh.wikisource.org/w/index.php?title=史記/卷055&oldid=2666612
[3413]: https://zh.wikisource.org/w/index.php?title=史記/卷057&oldid=1569360
[3419]: https://zh.wikisource.org/w/index.php?title=史記/卷063&oldid=7903601
[3423]: https://zh.wikisource.org/w/index.php?title=史記/卷067&oldid=7869003
[3425]: https://zh.wikisource.org/w/index.php?title=史記/卷069&oldid=2621145
[3427]: https://zh.wikisource.org/w/index.php?title=史記/卷071&oldid=2621152
[3435]: https://zh.wikisource.org/w/index.php?title=史記/卷079&oldid=2549307
[3436]: https://zh.wikisource.org/w/index.php?title=史記/卷080&oldid=2089316
[3440]: https://zh.wikisource.org/w/index.php?title=史記/卷084&oldid=1568305
[3441]: https://zh.wikisource.org/w/index.php?title=史記/卷085&oldid=2027911
[3442]: https://zh.wikisource.org/w/index.php?title=史記/卷086&oldid=2388562
[3443]: https://zh.wikisource.org/w/index.php?title=史記/卷087&oldid=2364605
[3445]: https://zh.wikisource.org/w/index.php?title=史記/卷089&oldid=8744143
[3449]: https://zh.wikisource.org/w/index.php?title=史記/卷093&oldid=368019
[3450]: https://zh.wikisource.org/w/index.php?title=史記/卷094&oldid=2171897
[3451]: https://zh.wikisource.org/w/index.php?title=史記/卷095&oldid=2298709
[3452]: https://zh.wikisource.org/w/index.php?title=史記/卷096&oldid=8770206
[3453]: https://zh.wikisource.org/w/index.php?title=史記/卷097&oldid=1383195
[3456]: https://zh.wikisource.org/w/index.php?title=史記/卷100&oldid=1965696
[3457]: https://zh.wikisource.org/w/index.php?title=史記/卷101&oldid=368092
[3458]: https://zh.wikisource.org/w/index.php?title=史記/卷102&oldid=1753957
[3459]: https://zh.wikisource.org/w/index.php?title=史記/卷103&oldid=2096814
[3460]: https://zh.wikisource.org/w/index.php?title=史記/卷104&oldid=8739534
[3461]: https://zh.wikisource.org/w/index.php?title=史記/卷105&oldid=8842726
[3463]: https://zh.wikisource.org/w/index.php?title=史記/卷107&oldid=2540571
[3465]: https://zh.wikisource.org/w/index.php?title=史記/卷109&oldid=1765440
[3466]: https://zh.wikisource.org/w/index.php?title=史記/卷110&oldid=8735645
[3467]: https://zh.wikisource.org/w/index.php?title=史記/卷111&oldid=8730225
[3469]: https://zh.wikisource.org/w/index.php?title=史記/卷113&oldid=8735632
[3470]: https://zh.wikisource.org/w/index.php?title=史記/卷114&oldid=8735633
[3472]: https://zh.wikisource.org/w/index.php?title=史記/卷116&oldid=7903636
[3474]: https://zh.wikisource.org/w/index.php?title=史記/卷118&oldid=7904122
[3478]: https://zh.wikisource.org/w/index.php?title=史記/卷122&oldid=7904124
[3479]: https://zh.wikisource.org/w/index.php?title=史記/卷123&oldid=8736799
[3480]: https://zh.wikisource.org/w/index.php?title=史記/卷124&oldid=367994
[3487]: https://zh.wikisource.org/w/index.php?oldid=2567459
[3492]: https://zh.wikisource.org/w/index.php?oldid=2567459
[3494]: https://zh.wikisource.org/w/index.php?oldid=2567463
[3508]: https://zh.wikisource.org/w/index.php?oldid=2567462
[3512]: https://zh.wikisource.org/w/index.php?oldid=2567465
[3527]: https://zh.wikisource.org/w/index.php?oldid=1532652
[3533]: https://zh.wikisource.org/w/index.php?oldid=1532655
[3549]: https://zh.wikisource.org/w/index.php?oldid=1503586
[3551]: https://zh.wikisource.org/w/index.php?oldid=1503586
[3552]: https://zh.wikisource.org/w/index.php?oldid=2004422
[3553]: https://zh.wikisource.org/w/index.php?oldid=2004422
[3564]: https://raw.githubusercontent.com/kanripo/KR2a0016/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_001.txt
[3570]: https://zh.wikisource.org/w/index.php?oldid=2368147
[3576]: https://zh.wikisource.org/w/index.php?oldid=1748380
[3578]: https://zh.wikisource.org/w/index.php?oldid=2634831
[3579]: https://zh.wikisource.org/w/index.php?oldid=2634831
[3580]: https://zh.wikisource.org/w/index.php?oldid=2634831
[3581]: https://zh.wikisource.org/w/index.php?oldid=2634831
[3585]: https://zh.wikisource.org/w/index.php?oldid=2634831
[3586]: https://raw.githubusercontent.com/kanripo/KR2a0016/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_041.txt
[3589]: https://zh.wikisource.org/w/index.php?oldid=2634831
[3590]: https://zh.wikisource.org/w/index.php?oldid=2634831
[3592]: https://commons.wikimedia.org/w/index.php?oldid=979637190
[3593]: https://zh.wikisource.org/w/index.php?oldid=2634831
[3594]: https://zh.wikisource.org/w/index.php?title=宋書/卷41&oldid=2634831
[3595]: https://zh.wikisource.org/w/index.php?oldid=2634831
[3600]: https://zh.wikisource.org/w/index.php?title=宋書/卷42&oldid=1478172
[3601]: https://commons.wikimedia.org/w/index.php?title=File:NLC892-411999017142-12779_%E4%BA%8C%E5%8D%81%E5%9B%9B%E5%8F%B2_%E7%AC%AC144%E5%86%8A.pdf&oldid=979637198
[3602]: https://zh.wikisource.org/w/index.php?title=%E5%AE%8B%E6%9B%B8/%E5%8D%B744&oldid=1746033
[3608]: https://zh.wikisource.org/w/index.php?oldid=2118581
[3613]: https://raw.githubusercontent.com/kanripo/KR2a0016/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_046.txt
[3614]: https://zh.wikisource.org/w/index.php?oldid=2118581
[3617]: https://zh.wikisource.org/w/index.php?oldid=2118581
[3634]: https://zh.wikisource.org/w/index.php?oldid=2190557
[3635]: https://zh.wikisource.org/w/index.php?oldid=2190557
[3636]: https://zh.wikisource.org/w/index.php?oldid=2190557
[3638]: https://zh.wikisource.org/w/index.php?oldid=2190557
[3640]: https://zh.wikisource.org/w/index.php?oldid=2190557
[3646]: https://zh.wikisource.org/w/index.php?oldid=2190557
[3647]: https://zh.wikisource.org/w/index.php?oldid=2190557
[3648]: https://zh.wikisource.org/w/index.php?oldid=2190557
[3649]: https://zh.wikisource.org/w/index.php?oldid=2190557
[3650]: https://zh.wikisource.org/w/index.php?oldid=2190557
[3651]: https://zh.wikisource.org/w/index.php?oldid=2190557
[3653]: https://zh.wikisource.org/w/index.php?oldid=1791560
[3654]: https://zh.wikisource.org/w/index.php?oldid=1791560
[3657]: https://zh.wikisource.org/w/index.php?oldid=1791560
[3665]: https://zh.wikisource.org/w/index.php?oldid=1791560
[3704]: https://zh.wikisource.org/w/index.php?oldid=2371899
[3706]: https://zh.wikisource.org/w/index.php?oldid=2371899
[3707]: https://zh.wikisource.org/w/index.php?oldid=2371899
[3708]: https://zh.wikisource.org/w/index.php?oldid=2371899
[3711]: https://zh.wikisource.org/w/index.php?oldid=2371899
[3712]: https://zh.wikisource.org/w/index.php?oldid=2371899
[3713]: https://zh.wikisource.org/w/index.php?oldid=2371899
[3714]: https://zh.wikisource.org/w/index.php?oldid=2371899
[3715]: https://zh.wikisource.org/w/index.php?oldid=2371899
[3720]: https://zh.wikisource.org/w/index.php?oldid=1959959
[3721]: https://zh.wikisource.org/w/index.php?oldid=1959959
[3722]: https://zh.wikisource.org/w/index.php?oldid=2190655
[3723]: https://zh.wikisource.org/w/index.php?oldid=2190655
[3724]: https://zh.wikisource.org/w/index.php?oldid=2190655
[3730]: https://zh.wikisource.org/w/index.php?oldid=2190655
[3731]: https://zh.wikisource.org/w/index.php?oldid=2190655
[3732]: https://zh.wikisource.org/w/index.php?oldid=2190655
[3733]: https://zh.wikisource.org/w/index.php?oldid=2190655
[3737]: https://raw.githubusercontent.com/kanripo/KR2a0016/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_053.txt
[3738]: https://zh.wikisource.org/w/index.php?oldid=1996685
[3739]: https://raw.githubusercontent.com/kanripo/KR2a0016/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_053.txt
[3740]: https://raw.githubusercontent.com/kanripo/KR2a0016/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_056.txt
[3743]: https://github.com/kanripo/KR2a0016/blob/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_058.txt
[3744]: https://raw.githubusercontent.com/kanripo/KR2a0016/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_059.txt
[3747]: https://zh.wikisource.org/w/index.php?oldid=1996694
[3748]: https://zh.wikisource.org/w/index.php?oldid=1996694
[3750]: https://zh.wikisource.org/w/index.php?title=%E5%AE%8B%E6%9B%B8/%E5%8D%B760&oldid=1996694
[3751]: https://zh.wikisource.org/w/index.php?oldid=2410188
[3753]: https://zh.wikisource.org/w/index.php?oldid=2410188
[3755]: https://github.com/kanripo/KR2a0016/blob/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_062.txt
[3757]: https://zh.wikisource.org/w/index.php?oldid=2118589
[3759]: https://zh.wikisource.org/w/index.php?title=宋書/卷63&oldid=2118589
[3760]: https://commons.wikimedia.org/wiki/File:NLC892-411999017142-12245_二十四史_第147冊.pdf
[3764]: https://zh.wikisource.org/w/index.php?title=%E5%AE%8B%E6%9B%B8%2F%E5%8D%B764&oldid=1748217
[3767]: https://zh.wikisource.org/w/index.php?oldid=2069104
[3769]: https://upload.wikimedia.org/wikipedia/commons/c/cb/NLC892-411999017142-12245_%E4%BA%8C%E5%8D%81%E5%9B%9B%E5%8F%B2_%E7%AC%AC147%E5%86%8A.pdf#page=64
[3770]: https://zh.wikisource.org/w/index.php?title=%E5%AE%8B%E6%9B%B8%2F%E5%8D%B766&oldid=2069104
[3771]: https://raw.githubusercontent.com/kanripo/KR2a0016/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_067.txt
[3775]: https://github.com/kanripo/KR2a0016/blob/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_071.txt
[3776]: https://zh.wikisource.org/w/index.php?oldid=2485515
[3779]: https://zh.wikisource.org/w/index.php?oldid=2118597
[3780]: https://zh.wikisource.org/w/index.php?oldid=2118597
[3782]: https://zh.wikisource.org/w/index.php?title=宋書/卷75&oldid=1997722
[3784]: https://zh.wikisource.org/w/index.php?oldid=1997726
[3788]: https://zh.wikisource.org/w/index.php?title=宋書/卷77&oldid=1997730
[3792]: https://commons.wikimedia.org/w/index.php?oldid=1229668893
[3794]: https://zh.wikisource.org/w/index.php?oldid=2261200
[3796]: https://zh.wikisource.org/w/index.php?oldid=2261200
[3802]: https://zh.wikisource.org/w/index.php?oldid=2069101
[3804]: https://github.com/kanripo/KR2a0016/blob/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_085.txt
[3805]: https://zh.wikisource.org/w/index.php?title=宋書/卷86&oldid=2069103
[3809]: https://zh.wikisource.org/w/index.php?title=宋書/卷88&oldid=2069210
[3810]: https://zh.wikisource.org/w/index.php?title=宋書/卷88&oldid=2069210
[3812]: https://zh.wikisource.org/w/index.php?oldid=2195614
[3813]: https://zh.wikisource.org/w/index.php?oldid=2195614
[3814]: https://zh.wikisource.org/w/index.php?oldid=2195614
[3824]: https://zh.wikisource.org/w/index.php?oldid=2195614
[3825]: https://commons.wikimedia.org/w/index.php?oldid=979439170
[3826]: https://zh.wikisource.org/w/index.php?oldid=2195614
[3827]: https://zh.wikisource.org/w/index.php?oldid=2195614
[3829]: https://zh.wikisource.org/w/index.php?title=%E5%AE%8B%E6%9B%B8%2F%E5%8D%B792&oldid=2195614
[3830]: https://commons.wikimedia.org/wiki/File:NLC016-HWRB201817006-2849_%E5%AE%8B%E6%9B%B8_%E4%B8%80%E7%99%BE%E5%8D%B7_%E7%AC%AC23%E5%86%8A.pdf
[3831]: https://zh.wikisource.org/w/index.php?oldid=1962755
[3837]: https://zh.wikisource.org/w/index.php?title=%E5%AE%8B%E6%9B%B8%2F%E5%8D%B793&oldid=1962755
[3841]: https://zh.wikisource.org/w/index.php?oldid=8230488
[3842]: https://zh.wikisource.org/w/index.php?oldid=2034222
[3848]: https://zh.wikisource.org/w/index.php?oldid=11122997
[3849]: https://zh.wikisource.org/w/index.php?oldid=2180374
[3850]: https://zh.wikisource.org/w/index.php?oldid=2360010
[3856]: https://zh.wikisource.org/w/index.php?oldid=2607174
[3870]: https://zh.wikisource.org/w/index.php?oldid=1550394
[3871]: https://zh.wikisource.org/w/index.php?title=魏書/卷18&oldid=1550395
[3872]: https://zh.wikisource.org/w/index.php?title=魏書/卷24&oldid=2021236
[3875]: https://raw.githubusercontent.com/kanripo/KR2a0020/17b6525eb5aaa878b9640f5a61e90da934ce5fc4/KR2a0020_035.txt
[3876]: https://zh.wikisource.org/w/index.php?oldid=1516110
[3877]: https://github.com/kanripo/KR2a0020/blob/17b6525eb5aaa878b9640f5a61e90da934ce5fc4/KR2a0020_038.txt
[3881]: https://zh.wikisource.org/w/index.php?oldid=1501651
[3884]: https://zh.wikisource.org/w/index.php?title=%E9%AD%8F%E6%9B%B8%2F%E5%8D%B758&oldid=2087998
[3889]: https://zh.wikisource.org/w/index.php?title=魏書/卷67&oldid=468068
[3890]: https://zh.wikisource.org/w/index.php?oldid=2294110
[3891]: https://zh.wikisource.org/w/index.php?oldid=760052
[3899]: https://zh.wikisource.org/w/index.php?title=%E6%96%B0%E5%94%90%E6%9B%B8%2F%E5%8D%B7071%E4%B8%8B&oldid=2405769
[3900]: https://zh.wikisource.org/w/index.php?oldid=1519175
[3901]: https://zh.wikisource.org/w/index.php?title=新唐書/卷116&oldid=3528844
[3902]: https://zh.wikisource.org/w/index.php?oldid=2610515
[3903]: https://zh.wikisource.org/w/index.php?title=周書/卷41&oldid=2432538
[3905]: https://zh.wikisource.org/w/index.php?oldid=2432546
[3906]: https://zh.wikisource.org/w/index.php?oldid=2432546
[3912]: https://zh.wikisource.org/w/index.php?oldid=2454083
[3913]: https://zh.wikisource.org/w/index.php?title=%E8%B3%87%E6%B2%BB%E9%80%9A%E9%91%91/%E5%8D%B7094&oldid=2312212
[3914]: https://zh.wikisource.org/w/index.php?oldid=2617598
[3934]: https://zh.wikisource.org/w/index.php?oldid=803203
[3942]: https://zh.wikisource.org/w/index.php?title=史記/卷013&oldid=2606991
[3943]: https://zh.wikisource.org/w/index.php?title=史記/卷014&oldid=2607001
[3944]: https://zh.wikisource.org/w/index.php?title=史記/卷015&oldid=2607002
[3945]: https://zh.wikisource.org/w/index.php?title=史記/卷016&oldid=2607007
[3947]: https://zh.wikisource.org/w/index.php?title=史記/卷018&oldid=9484995
[3949]: https://zh.wikisource.org/w/index.php?title=史記/卷020&oldid=2607036
