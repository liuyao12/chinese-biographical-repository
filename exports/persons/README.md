# 人物 JSON 索引

可重建匯出，涵蓋目前已標註資料，包含明示選用的暫定跨篇同指；原 ID、證據與判讀均保留。並非全部史料或完整覆核。

程式可讀取 [index.json](index.json)，再依各筆 `path` 取得人物資料。重新產生：`python3 scripts/export_person_bundles.py`。

出生排行與籍貫結構化欄位仍在逐篇回填；缺欄位不代表來源沒有此資訊。提及頻次依固定見證的獨立位置計算；原始錨點完整保留，同位置節引重出另列raw／duplicate與對應群組，不代表來源權威度。

已接合父系見 [家族組裝資料](../../registry/family-assemblies.json)。`assembled_identity.person_id` 是共用家族根的組裝 ID，`source_person_ids` 保留各篇候選；父子及同指證據可由記錄 ID 回查。缺代節點另有 `ancestor_person_id`、`generation_distance` 與空值中間世代；父親空值不表示它另成一族。

點選家族標題可展開或收起後代。`*` 表示缺名世代，不建立人物，也不表示不同缺名位置是同一人。表內只列家族根後的 ID 尾碼；根人物以「根」表示，完整 ID 保留於家族標題及 JSON。最多提及來源另列一欄，同數並列；提及次數不代表史料優先權。已完成格式遷移的舊 ID 與 JSON 入口已撤除；待身份覆核的來源候選仍分存。

尚未連入同族的人物見 [獨立人物索引](unconnected.md)。

## 可展開家族


[第1頁](README.md) · [第2頁](families-002.md) · [第3頁](families-003.md) · [第4頁](families-004.md)

<details><summary><code>00k_t4l_5k0</code> 岑文叔（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 岑文叔 | [《舊唐書・列傳第二十: 王珪 戴冑 岑文本 杜正倫》][732] | [JSON](00k_t4l_5k0.json) |
| `A` | 岑長倩 | [《新唐書・岑文本　虞世南　李百藥　褚亮　姚思廉　令狐德棻》][2239] | [JSON](00k_t4l_5k0_A.json) |
| `AA` | 岑靈源 | [《舊唐書・列傳第二十: 王珪 戴冑 岑文本 杜正倫》][732] | [JSON](00k_t4l_5k0_AA.json) |

</details>

<details><summary><code>03n_n2r_8rt</code> 阮裕（韜玄祖）（11 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 阮裕（韜玄祖） | [《晉書・阮籍 嵇康 向秀 劉伶 謝鯤 胡毋輔之 畢卓 王尼 羊曼 光逸》][361]、[《晉書・王羲之》][635] | [JSON](03n_n2r_8rt.json) |
| `***A` | 阮韜 | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1336]、[《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1335] | [JSON](03n_n2r_8rt_%2A%2A%2AA.json) |
| `A` | 阮傭 | [《晉書・阮籍 嵇康 向秀 劉伶 謝鯤 胡毋輔之 畢卓 王尼 羊曼 光逸》][361] | [JSON](03n_n2r_8rt_A.json) |
| `AA` | 阮歆之 | [《晉書・阮籍 嵇康 向秀 劉伶 謝鯤 胡毋輔之 畢卓 王尼 羊曼 光逸》][361] | [JSON](03n_n2r_8rt_AA.json) |
| `AAA` | 阮彌之 | [《晉書・阮籍 嵇康 向秀 劉伶 謝鯤 胡毋輔之 畢卓 王尼 羊曼 光逸》][361] | [JSON](03n_n2r_8rt_AAA.json) |
| `B` | 阮寧（阮萬齡父） | [《晉書・阮籍 嵇康 向秀 劉伶 謝鯤 胡毋輔之 畢卓 王尼 羊曼 光逸》][361] | [JSON](03n_n2r_8rt_B.json) |
| `BA` | 阮腆 | [《晉書・阮籍 嵇康 向秀 劉伶 謝鯤 胡毋輔之 畢卓 王尼 羊曼 光逸》][361] | [JSON](03n_n2r_8rt_BA.json) |
| `BB` | 阮萬齡 | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1318]、[《宋書・隱逸》][2099]、[《宋書・隱逸》][2098] | [JSON](03n_n2r_8rt_BB.json) |
| `C` | 阮普 | [《晉書・阮籍 嵇康 向秀 劉伶 謝鯤 胡毋輔之 畢卓 王尼 羊曼 光逸》][361] | [JSON](03n_n2r_8rt_C.json) |
| `CA` | 阮長之 | [《宋書・良吏》][2089] | [JSON](03n_n2r_8rt_CA.json) |
| `CAA` | 阮師門（原鄉令） | [《南史・循吏》][1419]、[《宋書・良吏》][2090] | [JSON](03n_n2r_8rt_CAA.json) |

</details>

<details><summary><code>04u_gq0_nke</code> 鼂錯父未名（袁盎鼂錯列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 鼂錯父未名 | [《史記・袁盎鼂錯列傳》][1728] | [JSON](04u_gq0_nke.json) |
| `A` | 鼂錯 | [《史記・袁盎鼂錯列傳》][1728] | [JSON](04u_gq0_nke_A.json) |

</details>

<details><summary><code>069_dn8_o4r</code> 江遵（江祏祖）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 江遵（江祏祖） | [《南史・荀伯玉　崔祖思　蘇侃　虞悰　胡諧之　虞玩之　劉休　江祏》][1382] | [JSON](069_dn8_o4r.json) |
| `A` | 江氏（齊景皇后，蕭鸞母） | [《南齊書・王晏 蕭諶 蕭坦之 江祏》][1066]、[《南齊書・宗室》][1090]、[《南史・荀伯玉　崔祖思　蘇侃　虞悰　胡諧之　虞玩之　劉休　江祏》][1382] | [JSON](069_dn8_o4r_A.json) |

</details>

<details><summary><code>06i_k5v_922</code> 申侯（鄭世家武姜父候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 申侯 | [《史記・鄭世家》][1669] | [JSON](06i_k5v_922.json) |
| `A` | 武姜 | [《史記・鄭世家》][1669] | [JSON](06i_k5v_922_A.json) |

</details>

<details><summary><code>076_097_db5</code> 張闓（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張闓 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][630] | [JSON](076_097_db5.json) |
| `A` | 張混 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][630] | [JSON](076_097_db5_A.json) |

</details>

<details><summary><code>07n_fwj_5jn</code> 孫河（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫河 | [《三國志・宗室傳》][1536] | [JSON](07n_fwj_5jn.json) |
| `A` | 孫助〔孫河長子〕 | [《三國志・宗室傳》][1531] | [JSON](07n_fwj_5jn_A.json) |
| `B` | 孫誼〔孫河次子〕 | [《三國志・宗室傳》][1531] | [JSON](07n_fwj_5jn_B.json) |
| `C` | 孫桓 | [《三國志・宗室傳》][1531] | [JSON](07n_fwj_5jn_C.json) |

</details>

<details><summary><code>08w_ja0_dv1</code> 王仁祐（唐魏國公）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王仁祐（唐魏國公） | [《舊唐書・后妃上》][712] | [JSON](08w_ja0_dv1.json) |
| `A` | 王氏（唐皇后） | [《舊唐書・后妃上》][712] | [JSON](08w_ja0_dv1_A.json) |

</details>

<details><summary><code>09m_7ry_tws</code> 士壹（士燮弟，合浦太守）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 士壹（士燮弟，合浦太守） | [《三國志・劉繇太史慈士燮傳》][1513] | [JSON](09m_7ry_tws.json) |
| `A` | 士匡（士壹子，呂岱之師友從事） | [《三國志・劉繇太史慈士燮傳》][1513] | [JSON](09m_7ry_tws_A.json) |

</details>

<details><summary><code>0ad_dbw_97q</code> 晉昭公（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 晉昭公 | [《史記・晉世家》][1666] | [JSON](0ad_dbw_97q.json) |
| `A` | 雍（戴子晉昭公子） | [《史記・晉世家》][1666] | [JSON](0ad_dbw_97q_A.json) |
| `AA` | 忌（戴子子） | [《史記・晉世家》][1666] | [JSON](0ad_dbw_97q_AA.json) |
| `AAA` | 驕（晉哀公） | [《史記・晉世家》][1666] | [JSON](0ad_dbw_97q_AAA.json) |

</details>

<details><summary><code>0bh_m04_v6q</code> 韓瓌〔安定郡公〕（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 韓瓌〔安定郡公〕 | [《北史・韓襃 趙肅 張軌 李彥 郭彥 梁昕 皇甫璠 辛慶之 王子直 杜杲 呂思禮 徐招 檀翥 孟信 宗懍 劉璠 柳遐》][38]、[《新唐書・宰相世系三上》][2225]、[《周書・列傳第29 寇儁 韓褒 趙肅 張軌 李彥 郭彥 裴文舉 高賓》][2291] | [JSON](0bh_m04_v6q.json) |
| `A` | 韓演〔恆州刺史〕 | [《新唐書・宰相世系三上》][2225] | [JSON](0bh_m04_v6q_A.json) |
| `AA` | 韓褒 | [《北史・韓襃 趙肅 張軌 李彥 郭彥 梁昕 皇甫璠 辛慶之 王子直 杜杲 呂思禮 徐招 檀翥 孟信 宗懍 劉璠 柳遐》][38]、[《周書・列傳第29 寇儁 韓褒 趙肅 張軌 李彥 郭彥 裴文舉 高賓》][2291] | [JSON](0bh_m04_v6q_AA.json) |
| `AAA` | 韓紹 | [《北史・韓襃 趙肅 張軌 李彥 郭彥 梁昕 皇甫璠 辛慶之 王子直 杜杲 呂思禮 徐招 檀翥 孟信 宗懍 劉璠 柳遐》][38]、[《舊唐書・列傳第三十: 褚遂良 韓瑗 來濟 上官儀》][748]、[《周書・列傳第29 寇儁 韓褒 趙肅 張軌 李彥 郭彥 裴文舉 高賓》][2291]、[新唐書卷73上宰相世系表（選列）][2357] | [JSON](0bh_m04_v6q_AAA.json) |
| `AAAA` | 韓仲良 | [《舊唐書・列傳第三十: 褚遂良 韓瑗 來濟 上官儀》][748]、[《新唐書・長孫無忌　褚遂良　韓瑗　來濟　李義琰　上官儀》][2243]、[新唐書卷73上宰相世系表（選列）][2357] | [JSON](0bh_m04_v6q_AAAA.json) |
| `AAAAA` | 韓瑗 | [《舊唐書・列傳第三十: 褚遂良 韓瑗 來濟 上官儀》][748]、[《新唐書・長孫無忌　褚遂良　韓瑗　來濟　李義琰　上官儀》][2243] | [JSON](0bh_m04_v6q_AAAAA.json) |
| `AAAAAA` | 韓純臣 | [新唐書卷73上宰相世系表（選列）][2357] | [JSON](0bh_m04_v6q_AAAAAA.json) |

</details>

<details><summary><code>0bu_skv_qsr</code> 呂青（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 呂青 | [《史記・項羽本紀》][1651]、[《史記・高祖本紀》][1652] | [JSON](0bu_skv_qsr.json) |
| `A` | 呂臣 | [《史記・項羽本紀》][1651]、[《史記・高祖本紀》][1652] | [JSON](0bu_skv_qsr_A.json) |

</details>

<details><summary><code>0c1_b9d_9c2</code> 楊彪（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 楊彪 | [《後漢書・孝獻帝紀》][198] | [JSON](0c1_b9d_9c2.json) |
| `A` | 楊脩 | [《三國志・任城陳蕭王傳》][1479] | [JSON](0c1_b9d_9c2_A.json) |
| `AA` | 楊囂 | [《三國志・任城陳蕭王傳》][1479] | [JSON](0c1_b9d_9c2_AA.json) |
| `AAA` | 楊準 | [《三國志・任城陳蕭王傳》][1479] | [JSON](0c1_b9d_9c2_AAA.json) |
| `AAAA` | 楊嶠 | [《三國志・任城陳蕭王傳》][1479] | [JSON](0c1_b9d_9c2_AAAA.json) |
| `AAAB` | 楊髦 | [《三國志・任城陳蕭王傳》][1479] | [JSON](0c1_b9d_9c2_AAAB.json) |
| `AAAC` | 楊俊 | [《三國志・任城陳蕭王傳》][1479] | [JSON](0c1_b9d_9c2_AAAC.json) |

</details>

<details><summary><code>0ct_h99_s9u</code> 留贊（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 留贊 | [《三國志・諸葛滕二孫濮陽傳》][1635] | [JSON](0ct_h99_s9u.json) |
| `A` | 留略（留贊子，見孫亮紀東海太守） | [《三國志・三嗣主傳》][1507] | [JSON](0ct_h99_s9u_A.json) |
| `B` | 留平 | [《三國志・潘濬陸凱傳》][1619] | [JSON](0ct_h99_s9u_B.json) |

</details>

<details><summary><code>0db_22c_332</code> 何進（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 何進 | [《後漢書・荀韓鍾陳列傳》][214] | [JSON](0db_22c_332.json) |
| `*A` | 何晏 | [《三國志・諸夏侯曹傳》][1464] | [JSON](0db_22c_332_%2AA.json) |
| `*AA` | 晏未名男 | [《三國志・諸夏侯曹傳》][1464] | [JSON](0db_22c_332_%2AAA.json) |

</details>

<details><summary><code>0ej_lsn_fpk</code> 路道慶（路瓊之父）（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 路道慶（路瓊之父） | [《南史・后妃上》][1182]、[《宋書・后妃》][1879] | [JSON](0ej_lsn_fpk.json) |
| `A` | 路休之（路瓊之弟） | [《宋書・后妃》][1879] | [JSON](0ej_lsn_fpk_A.json) |
| `B` | 路茂之（路瓊之弟） | [《宋書・后妃》][1879] | [JSON](0ej_lsn_fpk_B.json) |
| `C` | 路氏（宋前廢帝皇后，道慶女） | [《宋書・前廢帝》][1866] | [JSON](0ej_lsn_fpk_C.json) |
| `D` | 路瓊之 | [《宋書・后妃》][1879] | [JSON](0ej_lsn_fpk_D.json) |

</details>

<details><summary><code>0f8_dc1_803</code> 河間王曇之（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 河間王曇之 | [《晉書・謝尚 謝安》][634]、[《魏書・司馬休之 司馬楚之 司馬景之 司馬叔璠 司馬天助》][2189] | [JSON](0f8_dc1_803.json) |
| `A` | 司馬叔璠（河間王曇之子） | [《魏書・司馬休之 司馬楚之 司馬景之 司馬叔璠 司馬天助》][2189] | [JSON](0f8_dc1_803_A.json) |

</details>

<details><summary><code>0hs_fg6_1qj</code> 田榮（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 田榮 | [《史記・田儋列傳》][1721] | [JSON](0hs_fg6_1qj.json) |
| `A` | 廣（田榮子） | [《史記・酈生陸賈列傳》][1724] | [JSON](0hs_fg6_1qj_A.json) |
| `B` | 田廣 | [《史記・田儋列傳》][1721] | [JSON](0hs_fg6_1qj_B.json) |

</details>

<details><summary><code>0lu_mmj_s8t</code> 允常（越世家候選）（8 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 允常 | [《史記・越王勾踐世家》][1668] | [JSON](0lu_mmj_s8t.json) |
| `A` | 句踐 | [《史記・越王勾踐世家》][1668] | [JSON](0lu_mmj_s8t_A.json) |
| `AA` | 鼫與 | [《史記・越王勾踐世家》][1668] | [JSON](0lu_mmj_s8t_AA.json) |
| `AAA` | 不壽 | [《史記・越王勾踐世家》][1668] | [JSON](0lu_mmj_s8t_AAA.json) |
| `AAAA` | 翁 | [《史記・越王勾踐世家》][1668] | [JSON](0lu_mmj_s8t_AAAA.json) |
| `AAAAA` | 翳 | [《史記・越王勾踐世家》][1668] | [JSON](0lu_mmj_s8t_AAAAA.json) |
| `AAAAAA` | 之侯 | [《史記・越王勾踐世家》][1668] | [JSON](0lu_mmj_s8t_AAAAAA.json) |
| `AAAAAAA` | 無彊 | [《史記・越王勾踐世家》][1668] | [JSON](0lu_mmj_s8t_AAAAAAA.json) |

</details>

<details><summary><code>0m5_0gd_o10</code> 王尼須（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王尼須 | [《魏書・于栗磾》][2187] | [JSON](0m5_0gd_o10.json) |
| `A` | 王氏〔于忠後妻〕 | [《魏書・于栗磾》][2187] | [JSON](0m5_0gd_o10_A.json) |

</details>

<details><summary><code>0s7_r72_j8q</code> 魯武公（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 魯武公 | [《史記・魯周公世家》][1660] | [JSON](0s7_r72_j8q.json) |
| `A` | 括（魯武公長子） | [《史記・魯周公世家》][1660] | [JSON](0s7_r72_j8q_A.json) |
| `AA` | 伯御（魯君） | [《史記・魯周公世家》][1660] | [JSON](0s7_r72_j8q_AA.json) |
| `B` | 戲（魯懿公） | [《史記・魯周公世家》][1660] | [JSON](0s7_r72_j8q_B.json) |

</details>

<details><summary><code>0us_j8h_to7</code> 假（老韓列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 假 | [《史記・老子韓非列傳》][1690] | [JSON](0us_j8h_to7.json) |
| `A` | 解 | [《史記・老子韓非列傳》][1690] | [JSON](0us_j8h_to7_A.json) |

</details>

<details><summary><code>0va_zus_2zt</code> 商臣（楚穆王）（14 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 商臣（楚穆王） | [《史記・楚世家》][1667] | [JSON](0va_zus_2zt.json) |
| `A` | 楚莊王 | [《史記・楚世家》][1667] | [JSON](0va_zus_2zt_A.json) |
| `AA` | 審（楚共王） | [《史記・楚世家》][1667] | [JSON](0va_zus_2zt_AA.json) |
| `AAA` | 招（楚康王） | [《史記・楚世家》][1667] | [JSON](0va_zus_2zt_AAA.json) |
| `AAAA` | 員（郟敖） | [《史記・楚世家》][1667] | [JSON](0va_zus_2zt_AAAA.json) |
| `AAAAA` | 莫（郟敖子） | [《史記・楚世家》][1667] | [JSON](0va_zus_2zt_AAAAA.json) |
| `AAAAB` | 平夏（郟敖子） | [《史記・楚世家》][1667] | [JSON](0va_zus_2zt_AAAAB.json) |
| `AAB` | 圍 | [《史記・楚世家》][1667] | [JSON](0va_zus_2zt_AAB.json) |
| `AAC` | 子比（楚初王） | [《史記・楚世家》][1667] | [JSON](0va_zus_2zt_AAC.json) |
| `AAD` | 子皙（楚令尹） | [《史記・楚世家》][1667] | [JSON](0va_zus_2zt_AAD.json) |
| `AAE` | 楚平王 | [《史記・楚世家》][1667] | [JSON](0va_zus_2zt_AAE.json) |
| `AAEA` | 楚昭王 | [《史記・楚世家》][1667] | [JSON](0va_zus_2zt_AAEA.json) |
| `AAEB` | 楚太子建 | [《史記・伍子胥列傳》][1693] | [JSON](0va_zus_2zt_AAEB.json) |
| `AAEBA` | 白公勝 | [《史記・伍子胥列傳》][1693] | [JSON](0va_zus_2zt_AAEBA.json) |

</details>

<details><summary><code>0xt_iyn_d3t</code> 趙夙（趙世家候選）（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 趙夙 | [《史記・趙世家》][1670] | [JSON](0xt_iyn_d3t.json) |
| `A` | 共孟 | [《史記・趙世家》][1670] | [JSON](0xt_iyn_d3t_A.json) |
| `AA` | 趙衰 | [《史記・晉世家》][1666] | [JSON](0xt_iyn_d3t_AA.json) |
| `AAA` | 趙盾 | [《史記・晉世家》][1666] | [JSON](0xt_iyn_d3t_AAA.json) |
| `AAB` | 趙同 | [《史記・趙世家》][1670] | [JSON](0xt_iyn_d3t_AAB.json) |
| `AAC` | 趙括 | [《史記・趙世家》][1670] | [JSON](0xt_iyn_d3t_AAC.json) |
| `AAD` | 趙嬰齊 | [《史記・趙世家》][1670] | [JSON](0xt_iyn_d3t_AAD.json) |

</details>

<details><summary><code>0zd_9uz_t7m</code> 臧汪（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 臧汪 | [《南史・后妃上》][1202] | [JSON](0zd_9uz_t7m.json) |
| `A` | 臧儁 | [《南史・后妃上》][1199]、[《南史・后妃上》][1201]、[《南史・后妃上》][1202]、[《宋書・后妃》][1886] | [JSON](0zd_9uz_t7m_A.json) |
| `AA` | 臧愛親 | [《南史・后妃上》][1202]、[《南史・范泰　荀伯子　徐廣　鄭鮮之　裴松之　何承天》][1358]、[《宋書・鄭鮮之 裴松之 何承天》][2037] | [JSON](0zd_9uz_t7m_AA.json) |
| `AB` | 臧熹（字義和） | [《宋書・朱齡石 毛脩之 傅弘之》][1953] | [JSON](0zd_9uz_t7m_AB.json) |
| `ABA` | 臧質（字含文） | [《宋書・臧質 魯爽 沈攸之》][2050]、[《宋書・朱脩之 宗愨 王玄謨》][2053]、[《宋書・良吏》][2088] | [JSON](0zd_9uz_t7m_ABA.json) |

</details>

<details><summary><code>0zq_rbf_10d</code> 杜徽（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 杜徽 | [《舊唐書・列傳第十六: 房玄齡 杜如晦》][724] | [JSON](0zq_rbf_10d.json) |
| `A` | 杜皎 | [《舊唐書・列傳第十六: 房玄齡 杜如晦》][724] | [JSON](0zq_rbf_10d_A.json) |
| `AA` | 杜果 | [《舊唐書・列傳第十六: 房玄齡 杜如晦》][724] | [JSON](0zq_rbf_10d_AA.json) |
| `AAA` | 杜吒 | [《舊唐書・列傳第十六: 房玄齡 杜如晦》][724]、[《舊唐書・列傳第十六: 房玄齡 杜如晦》][725] | [JSON](0zq_rbf_10d_AAA.json) |
| `AAAA` | 杜如晦 | [《舊唐書・列傳第十六: 房玄齡 杜如晦》][724] | [JSON](0zq_rbf_10d_AAAA.json) |
| `AAAAA` | 杜構 | [《舊唐書・列傳第十六: 房玄齡 杜如晦》][724]、[《新唐書・房玄齡　杜如晦》][2236] | [JSON](0zq_rbf_10d_AAAAA.json) |
| `AAAAB` | 杜荷 | [《舊唐書・列傳第十六: 房玄齡 杜如晦》][724]、[《新唐書・諸帝公主》][2229]、[《新唐書・房玄齡　杜如晦》][2236] | [JSON](0zq_rbf_10d_AAAAB.json) |

</details>

<details><summary><code>102_884_39d</code> 袁紹（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 袁紹 | [《三國志・二荀賈傳》][1466] | [JSON](102_884_39d.json) |
| `A` | 袁譚 | [《三國志・二荀賈傳》][1466] | [JSON](102_884_39d_A.json) |
| `B` | 袁尚 | [《三國志・二荀賈傳》][1466] | [JSON](102_884_39d_B.json) |

</details>

<details><summary><code>113_odk_emq</code> 衞綰（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 衞綰 | [《史記・萬石張叔列傳》][1730] | [JSON](113_odk_emq.json) |
| `A` | 信（衞綰子） | [《史記・萬石張叔列傳》][1730] | [JSON](113_odk_emq_A.json) |

</details>

<details><summary><code>128_4ab_z34</code> 熊延（楚君）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 熊延（楚君） | [《史記・楚世家》][1667] | [JSON](128_4ab_z34.json) |
| `A` | 熊勇（楚君） | [《史記・楚世家》][1667] | [JSON](128_4ab_z34_A.json) |

</details>

<details><summary><code>12u_910_czm</code> 潘詞（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 潘詞 | [《宋書・良吏》][2095] | [JSON](12u_910_czm.json) |
| `A` | 潘亮〔潘詞子〕 | [《宋書・良吏》][2095] | [JSON](12u_910_czm_A.json) |

</details>

<details><summary><code>14l_0u2_wu2</code> 張夔（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張夔 | [《晉書・劉弘 陶侃》][541] | [JSON](14l_0u2_wu2.json) |
| `A` | 張隱 | [《晉書・劉弘 陶侃》][541] | [JSON](14l_0u2_wu2_A.json) |

</details>

<details><summary><code>164_wmw_9ck</code> 渾邪王（匈奴列傳第37段未名）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 渾邪王（匈奴列傳第37段未名） | [《史記・衛將軍驃騎列傳》][1738] | [JSON](164_wmw_9ck.json) |
| `A` | 渾邪王子（未名；人數未詳） | [《史記・衛將軍驃騎列傳》][1738] | [JSON](164_wmw_9ck_A.json) |

</details>

<details><summary><code>16c_0og_lvl</code> 沈叔仁（沈攸之父）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 沈叔仁（沈攸之父） | [《宋書・臧質 魯爽 沈攸之》][2048]、[《宋書・臧質 魯爽 沈攸之》][2049] | [JSON](16c_0og_lvl.json) |
| `A` | 沈攸之（字仲達） | [《宋書・胡藩 劉康祖 垣護之 張興世》][2006] | [JSON](16c_0og_lvl_A.json) |
| `AA` | 沈文和（攸之第三子） | [《南史・沈慶之　宗愨》][1363] | [JSON](16c_0og_lvl_AA.json) |

</details>

<details><summary><code>16y_k92_fmm</code> 張敦〔字叔方〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張敦〔字叔方〕 | [《三國志・張顧諸葛步傳》][1542] | [JSON](16y_k92_fmm.json) |
| `A` | 張純〔吳太子輔義都尉，字元基〕 | [《三國志・吳主五子傳》][1608] | [JSON](16y_k92_fmm_A.json) |

</details>

<details><summary><code>175_99c_b41</code> 柔（王沈祖）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 柔（王沈祖） | [《三國志・徐胡二王傳》][1488] | [JSON](175_99c_b41.json) |
| `A` | 機（王沈父） | [《晉書・王沈 荀顗 荀勖 馮紞》][329] | [JSON](175_99c_b41_A.json) |
| `AA` | 王沈 | [《晉書・王沈 荀顗 荀勖 馮紞》][329] | [JSON](175_99c_b41_AA.json) |

</details>

<details><summary><code>1a3_b0c_e6d</code> 謝沖（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 謝沖 | [《南史・謝晦　謝裕　謝方明　謝靈運》][1237] | [JSON](1a3_b0c_e6d.json) |
| `A` | 謝明慧 | [《晉書・謝尚 謝安》][634] | [JSON](1a3_b0c_e6d_A.json) |
| `B` | 謝方明 | [《宋書・張茂度 庾登之 謝方明 江夷》][2018] | [JSON](1a3_b0c_e6d_B.json) |
| `BA` | 惠連 | [《宋書・謝靈運》][2042] | [JSON](1a3_b0c_e6d_BA.json) |

</details>

<details><summary><code>1a5_858_47c</code> 伏完（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 伏完 | [《三國志・二荀賈傳》][1466] | [JSON](1a5_858_47c.json) |
| `A` | 伏壽 | [《後漢書・皇后紀》][204] | [JSON](1a5_858_47c_A.json) |

</details>

<details><summary><code>1ay_9qe_u4h</code> 荀馗（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 荀馗 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][619] | [JSON](1ay_9qe_u4h.json) |
| `A` | 荀序 | [《晉書・王沈 荀顗 荀勖 馮紞》][329]、[《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][619] | [JSON](1ay_9qe_u4h_A.json) |
| `AA` | 恆（荀序子） | [《晉書・王沈 荀顗 荀勖 馮紞》][329] | [JSON](1ay_9qe_u4h_AA.json) |
| `AAA` | 龍符（恆子） | [《晉書・王沈 荀顗 荀勖 馮紞》][329] | [JSON](1ay_9qe_u4h_AAA.json) |
| `B` | 荀廞 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][619] | [JSON](1ay_9qe_u4h_B.json) |

</details>

<details><summary><code>1b7_36b_29b</code> 徐邈（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 徐邈 | [《晉書・武十三王 元四王 簡文三子》][505] | [JSON](1b7_36b_29b.json) |
| `A` | 徐豁（字萬同，徐邈子） | [《宋書・良吏》][2094] | [JSON](1b7_36b_29b_A.json) |

</details>

<details><summary><code>1bg_y8e_3z0</code> 柴烈（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 柴烈 | [《舊唐書・列傳第八: 唐儉 長孫順德 劉弘基 殷嶠 劉政會 柴紹 武士彠》][714] | [JSON](1bg_y8e_3z0.json) |
| `A` | 柴慎 | [《舊唐書・列傳第八: 唐儉 長孫順德 劉弘基 殷嶠 劉政會 柴紹 武士彠》][714] | [JSON](1bg_y8e_3z0_A.json) |
| `AA` | 柴紹 | [《舊唐書・列傳第八: 唐儉 長孫順德 劉弘基 殷嶠 劉政會 柴紹 武士彠》][714] | [JSON](1bg_y8e_3z0_AA.json) |
| `AAA` | 柴哲威 | [《舊唐書・列傳第八: 唐儉 長孫順德 劉弘基 殷嶠 劉政會 柴紹 武士彠》][714]、[《新唐書・劉弘基　殷開山　劉政會　許紹　程知節　柴紹　任瑰　丘和》][2233] | [JSON](1bg_y8e_3z0_AAA.json) |
| `AAB` | 柴令武 | [《舊唐書・列傳第八: 唐儉 長孫順德 劉弘基 殷嶠 劉政會 柴紹 武士彠》][714]、[《新唐書・諸帝公主》][2229]、[《新唐書・劉弘基　殷開山　劉政會　許紹　程知節　柴紹　任瑰　丘和》][2233]、[《資治通鑑・唐紀十五》][2329] | [JSON](1bg_y8e_3z0_AAB.json) |

</details>

<details><summary><code>1c2_03c_9ea</code> 關羽（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 關羽 | [《三國志・周瑜魯肅呂蒙傳》][1566] | [JSON](1c2_03c_9ea.json) |
| `A` | 關平 | [《三國志・吳主傳》][1499]、[《三國志・吳主傳》][1501]、[《三國志・周瑜魯肅呂蒙傳》][1566]、[《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1579] | [JSON](1c2_03c_9ea_A.json) |

</details>

<details><summary><code>1ex_se1_yef</code> 張湯父（未名）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張湯父（未名） | [《漢書・張湯傳》][171]、[《史記・酷吏列傳》][1749] | [JSON](1ex_se1_yef.json) |
| `A` | 張湯 | [《史記・酷吏列傳》][1749] | [JSON](1ex_se1_yef_A.json) |
| `AA` | 張安世 | [《漢書・張湯傳》][171] | [JSON](1ex_se1_yef_AA.json) |

</details>

<details><summary><code>1f8_p3a_fbi</code> 江恁（江斆父，著作郎）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 江恁（江斆父，著作郎） | [《南齊書・江斆 何昌㝢 謝𤅢 王思遠》][1078] | [JSON](1f8_p3a_fbi.json) |
| `A` | 江斅〔天子四友〕 | [《南齊書・江斆 何昌㝢 謝𤅢 王思遠》][1078] | [JSON](1f8_p3a_fbi_A.json) |
| `AA` | 江蒨（江斆子） | [《南齊書・江斆 何昌㝢 謝𤅢 王思遠》][1078] | [JSON](1f8_p3a_fbi_AA.json) |

</details>

<details><summary><code>1g3_02y_oor</code> 太公望（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 太公望 | [《史記・齊太公世家》][1659] | [JSON](1g3_02y_oor.json) |
| `A` | 丁公呂伋 | [《史記・齊太公世家》][1659] | [JSON](1g3_02y_oor_A.json) |
| `AA` | 得（齊乙公） | [《史記・齊太公世家》][1659] | [JSON](1g3_02y_oor_AA.json) |
| `AAA` | 慈母（齊癸公） | [《史記・齊太公世家》][1659] | [JSON](1g3_02y_oor_AAA.json) |
| `AAAA` | 不辰（齊哀公） | [《史記・齊太公世家》][1659] | [JSON](1g3_02y_oor_AAAA.json) |

</details>

<details><summary><code>1h3_vs7_t8h</code> 齊湣王（燕篇）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 齊湣王（燕篇） | [《史記・燕召公世家》][1661] | [JSON](1h3_vs7_t8h.json) |
| `A` | 襄王（齊湣王子） | [《史記・田敬仲完世家》][1673] | [JSON](1h3_vs7_t8h_A.json) |
| `AA` | 齊王建 | [《史記・田敬仲完世家》][1673] | [JSON](1h3_vs7_t8h_AA.json) |

</details>

<details><summary><code>1hf_1k0_bnj</code> 夷仲年（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 夷仲年 | [《史記・齊太公世家》][1659]、[《史記・十二諸侯年表》][2338] | [JSON](1hf_1k0_bnj.json) |
| `A` | 公孫無知 | [《史記・齊太公世家》][1659] | [JSON](1hf_1k0_bnj_A.json) |

</details>

<details><summary><code>1kj_vhc_cx9</code> 上官桀（三王世家候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 上官桀 | [《漢書・昭帝紀》][159] | [JSON](1kj_vhc_cx9.json) |
| `A` | 上官安 | [《漢書・昭帝紀》][159] | [JSON](1kj_vhc_cx9_A.json) |
| `AA` | 上官氏（孝昭皇后） | [《漢書・昭帝紀》][159] | [JSON](1kj_vhc_cx9_AA.json) |

</details>

<details><summary><code>1l4_2pq_e7w</code> 熊通（楚武王候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 熊通 | [《史記・楚世家》][1667] | [JSON](1l4_2pq_e7w.json) |
| `A` | 熊貲（楚文王） | [《史記・楚世家》][1667] | [JSON](1l4_2pq_e7w_A.json) |
| `AA` | 熊艱（莊敖） | [《史記・楚世家》][1667] | [JSON](1l4_2pq_e7w_AA.json) |

</details>

<details><summary><code>1ld_xob_aav</code> 毛栖忠（毛喜父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 毛栖忠（毛喜父） | [《陳書・列傳第二十三: 宗元饒 司馬申 毛喜 蔡徵》][113] | [JSON](1ld_xob_aav.json) |
| `A` | 毛喜（字伯武） | [《陳書・皇后》][63]、[《陳書・列傳第二十三: 宗元饒 司馬申 毛喜 蔡徵》][113]、[《南史・后妃下》][1209] | [JSON](1ld_xob_aav_A.json) |

</details>

<details><summary><code>1mk_b23_h61</code> 房法壽（11 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 房法壽 | [《北史・崔光 崔亮》][28]、[《隋書・列傳第31 李諤 鮑宏 裴政 柳莊 源師 郎茂 高構 張虔威 榮毗 陸知命 房彥謙》][2153]、[《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2184] | [JSON](1mk_b23_h61.json) |
| `A` | 房伯祖 | [《隋書・列傳第31 李諤 鮑宏 裴政 柳莊 源師 郎茂 高構 張虔威 榮毗 陸知命 房彥謙》][2153] | [JSON](1mk_b23_h61_A.json) |
| `AA` | 房翼 | [《舊唐書・列傳第十六: 房玄齡 杜如晦》][724]、[《隋書・列傳第31 李諤 鮑宏 裴政 柳莊 源師 郎茂 高構 張虔威 榮毗 陸知命 房彥謙》][2153] | [JSON](1mk_b23_h61_AA.json) |
| `AAA` | 房熊 | [《舊唐書・列傳第十六: 房玄齡 杜如晦》][724]、[《隋書・列傳第31 李諤 鮑宏 裴政 柳莊 源師 郎茂 高構 張虔威 榮毗 陸知命 房彥謙》][2153] | [JSON](1mk_b23_h61_AAA.json) |
| `AAAA` | 房彥謙 | [《舊唐書・列傳第十六: 房玄齡 杜如晦》][724]、[《隋書・列傳第31 李諤 鮑宏 裴政 柳莊 源師 郎茂 高構 張虔威 榮毗 陸知命 房彥謙》][2153] | [JSON](1mk_b23_h61_AAAA.json) |
| `AAAAA` | 房喬 | [《舊唐書・列傳第十六: 房玄齡 杜如晦》][724] | [JSON](1mk_b23_h61_AAAAA.json) |
| `AAAAAA` | 房遺直 | [《舊唐書・列傳第十六: 房玄齡 杜如晦》][724] | [JSON](1mk_b23_h61_AAAAAA.json) |
| `AAAAAB` | 房遺愛 | [《舊唐書・列傳第十六: 房玄齡 杜如晦》][724]、[《新唐書・諸帝公主》][2229] | [JSON](1mk_b23_h61_AAAAAB.json) |
| `AAAAAC` | 房遺則 | [《舊唐書・列傳第十六: 房玄齡 杜如晦》][724] | [JSON](1mk_b23_h61_AAAAAC.json) |
| `AAAB` | 房彥詢 | [《隋書・列傳第31 李諤 鮑宏 裴政 柳莊 源師 郎茂 高構 張虔威 榮毗 陸知命 房彥謙》][2153] | [JSON](1mk_b23_h61_AAAB.json) |
| `AAB` | 房子貞 | [《隋書・列傳第31 李諤 鮑宏 裴政 柳莊 源師 郎茂 高構 張虔威 榮毗 陸知命 房彥謙》][2153] | [JSON](1mk_b23_h61_AAB.json) |

</details>

<details><summary><code>1pc_mnq_z0c</code> 懿公（燕文公後）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 懿公（燕文公後） | [《史記・燕召公世家》][1661] | [JSON](1pc_mnq_z0c.json) |
| `A` | 惠公（燕懿公子） | [《史記・燕召公世家》][1661] | [JSON](1pc_mnq_z0c_A.json) |

</details>

<details><summary><code>1u5_ybs_3ch</code> 鈕祜祿穆扬阿（三等承恩榮敬公）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 鈕祜祿穆扬阿（三等承恩榮敬公） | [《清史稿・卷214》][1444] | [JSON](1u5_ybs_3ch.json) |
| `A` | 鈕祜祿氏（清孝貞顯皇后） | [《清史稿・卷214》][1444] | [JSON](1u5_ybs_3ch_A.json) |

</details>

<details><summary><code>1up_vyo_s9g</code> 徐榮祖（徐夤父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 徐榮祖（徐夤父） | [《南史・江淹　任昉　王僧孺》][1409] | [JSON](1up_vyo_s9g.json) |
| `A` | 徐夤（高平，徐榮祖子） | [《南史・江淹　任昉　王僧孺》][1409] | [JSON](1up_vyo_s9g_A.json) |

</details>

<details><summary><code>1uv_h2z_yrv</code> 徐盛（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 徐盛 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1580] | [JSON](1uv_h2z_yrv.json) |
| `A` | 徐楷 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1580] | [JSON](1uv_h2z_yrv_A.json) |

</details>

<details><summary><code>1y5_eke_4gl</code> 陽慶（扁鵲倉公列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陽慶 | [《史記・扁鵲倉公列傳》][1732] | [JSON](1y5_eke_4gl.json) |
| `A` | 殷（慶子） | [《史記・扁鵲倉公列傳》][1732] | [JSON](1y5_eke_4gl_A.json) |

</details>

<details><summary><code>1yg_k08_gw2</code> 郗儉之（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 郗儉之 | [《晉書・溫嶠 郗鑒》][548] | [JSON](1yg_k08_gw2.json) |
| `A` | 郗僧施 | [《晉書・溫嶠 郗鑒》][548] | [JSON](1yg_k08_gw2_A.json) |

</details>

<details><summary><code>1z7_pgc_8hv</code> 許廣漢（平恩侯）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 許廣漢（平恩侯） | [《漢書・外戚傳》][179] | [JSON](1z7_pgc_8hv.json) |
| `A` | 許平君（孝宣許皇后） | [《漢書・元帝紀》][161]、[《漢書・外戚傳》][179] | [JSON](1z7_pgc_8hv_A.json) |

</details>

<details><summary><code>1za_blw_7lb</code> 伯魯（趙世家候選）（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 伯魯 | [《史記・趙世家》][1670] | [JSON](1za_blw_7lb.json) |
| `A` | 周 | [《史記・趙世家》][1670] | [JSON](1za_blw_7lb_A.json) |
| `AA` | 浣 | [《史記・趙世家》][1670] | [JSON](1za_blw_7lb_AA.json) |
| `AAA` | 籍 | [《史記・趙世家》][1670] | [JSON](1za_blw_7lb_AAA.json) |
| `AAAA` | 章 | [《史記・趙世家》][1670] | [JSON](1za_blw_7lb_AAAA.json) |
| `AAAAA` | 種 | [《史記・趙世家》][1670] | [JSON](1za_blw_7lb_AAAAA.json) |

</details>

<details><summary><code>1zh_x1q_p1x</code> 袁瑰（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 袁瑰 | [《資治通鑑・晉紀十九》][2305] | [JSON](1zh_x1q_p1x.json) |
| `A` | 袁喬 | [《資治通鑑・晉紀十九》][2305] | [JSON](1zh_x1q_p1x_A.json) |

</details>

<details><summary><code>21y_bxj_34g</code> 吐谷渾拾寅（河南王）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 吐谷渾拾寅（河南王） | [《南齊書・芮芮虜 河南 氐 羌》][1164] | [JSON](21y_bxj_34g.json) |
| `A` | 吐谷渾易度侯（河南王，魏書度易侯） | [《南齊書・芮芮虜 河南 氐 羌》][1164] | [JSON](21y_bxj_34g_A.json) |
| `AA` | 吐谷渾休留茂（河南王，魏書伏連籌） | [《南齊書・芮芮虜 河南 氐 羌》][1164] | [JSON](21y_bxj_34g_AA.json) |

</details>

<details><summary><code>22z_on9_kym</code> 劉乘民（劉懷慰父，宋冀州刺史）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉乘民（劉懷慰父，宋冀州刺史） | [《南齊書・良政》][1145] | [JSON](22z_on9_kym.json) |
| `A` | 劉懷慰（本名聞慰，字彥泰） | [《南齊書・良政》][1145] | [JSON](22z_on9_kym_A.json) |

</details>

<details><summary><code>258_ae3_26e</code> 傅暢（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 傅暢 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][342]、[《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][349]、[《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][470]、[《晉書・劉琨 祖逖》][485]、[《三國志・任城陳蕭王傳》][1479]、[《宋書・朱齡石 毛脩之 傅弘之》][1942]、[《宋書・朱齡石 毛脩之 傅弘之》][1941] | [JSON](258_ae3_26e.json) |
| `A` | 傅洪（傅暢子） | [《宋書・朱齡石 毛脩之 傅弘之》][1942]、[《宋書・朱齡石 毛脩之 傅弘之》][1941] | [JSON](258_ae3_26e_A.json) |
| `AA` | 傅韶（梁州刺史，傅洪子） | [《宋書・朱齡石 毛脩之 傅弘之》][1942] | [JSON](258_ae3_26e_AA.json) |
| `AAA` | 傅弘之（字仲度） | [《宋書・朱齡石 毛脩之 傅弘之》][1942] | [JSON](258_ae3_26e_AAA.json) |

</details>

<details><summary><code>262_b8f_4ie</code> 裴朴之（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 裴朴之 | [《南齊書・皇后》][970]、[《南齊書・皇后》][969]、[《南史・后妃上》][1184]、[《南史・后妃上》][1185] | [JSON](262_b8f_4ie.json) |
| `A` | 裴璣之 | [《南齊書・皇后》][970]、[《南齊書・皇后》][969]、[《南史・后妃上》][1184]、[《南史・后妃上》][1185] | [JSON](262_b8f_4ie_A.json) |
| `AA` | 裴惠昭 | [《南齊書・高帝下》][934]、[《南齊書・皇后》][970]、[《南齊書・皇后》][969]、[《南齊書・皇后》][972]、[《南齊書・皇后》][971]、[《南齊書・武十七王》][1042]、[《南齊書・武十七王》][1043]、[《南史・后妃上》][1184]、[《南史・后妃上》][1185] | [JSON](262_b8f_4ie_AA.json) |

</details>

<details><summary><code>26s_t91_6al</code> 賀輔〔賀齊父、永寧長〕（9 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 賀輔〔賀齊父、永寧長〕 | [《三國志・賀全呂周鍾離傳》][1612] | [JSON](26s_t91_6al.json) |
| `A` | 賀齊 | [《三國志・賀全呂周鍾離傳》][1612] | [JSON](26s_t91_6al_A.json) |
| `AA` | 賀達 | [《三國志・賀全呂周鍾離傳》][1612] | [JSON](26s_t91_6al_AA.json) |
| `AAA` | 賀質〔賀達子、虎牙將軍〕 | [《三國志・賀全呂周鍾離傳》][1612] | [JSON](26s_t91_6al_AAA.json) |
| `AB` | 賀景 | [《三國志・賀全呂周鍾離傳》][1612] | [JSON](26s_t91_6al_AB.json) |
| `ABA` | 賀邵 | [《三國志・王樓賀韋華傳》][1640] | [JSON](26s_t91_6al_ABA.json) |
| `ABAA` | 賀循 | [《晉書・顧榮 紀瞻 賀循 薛兼》][558] | [JSON](26s_t91_6al_ABAA.json) |
| `ABAAA` | 賀隰（賀循子，臨海太守） | [《三國志・王樓賀韋華傳》][1640] | [JSON](26s_t91_6al_ABAAA.json) |
| `ABAAB` | 賀隰〔賀循子、臨海太守〕 | [《晉書・顧榮 紀瞻 賀循 薛兼》][558] | [JSON](26s_t91_6al_ABAAB.json) |

</details>

<details><summary><code>26t_s1e_11t</code> 完顏雍（金世宗）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 完顏雍（金世宗） | [《金史・本紀第六: 世宗上》][233]、[《金史・本紀第十三: 衞紹王》][235] | [JSON](26t_s1e_11t.json) |
| `A` | 完顏永濟（金衛紹王） | [《金史・本紀第十三: 衞紹王》][235] | [JSON](26t_s1e_11t_A.json) |

</details>

<details><summary><code>27j_f4p_jwp</code> 李廣（59 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李廣 | [《史記・李將軍列傳》][1736] | [JSON](27j_f4p_jwp.json) |
| `A` | 李敢 | [《史記・李將軍列傳》][1736] | [JSON](27j_f4p_jwp_A.json) |
| `AA` | 李敢女（未名） | [《史記・李將軍列傳》][1736] | [JSON](27j_f4p_jwp_AA.json) |
| `AB` | 禹（李敢男） | [《北史・序傳》][45]、[《史記・李將軍列傳》][1736] | [JSON](27j_f4p_jwp_AB.json) |
| `ABA` | 李承公 | [《北史・序傳》][45] | [JSON](27j_f4p_jwp_ABA.json) |
| `ABAA` | 李先〔蜀郡太守〕 | [《北史・序傳》][45] | [JSON](27j_f4p_jwp_ABAA.json) |
| `ABAAA` | 李長宗 | [《北史・序傳》][45] | [JSON](27j_f4p_jwp_ABAAA.json) |
| `ABAAAA` | 李況〔博士〕 | [《北史・序傳》][45] | [JSON](27j_f4p_jwp_ABAAAA.json) |
| `ABAAAAA` | 李本〔字上明〕 | [《北史・序傳》][45] | [JSON](27j_f4p_jwp_ABAAAAA.json) |
| `ABAAAAAA` | 李次公 | [《北史・序傳》][45] | [JSON](27j_f4p_jwp_ABAAAAAA.json) |
| `ABAAAAAAA` | 李軌〔字逸文〕 | [《北史・序傳》][45] | [JSON](27j_f4p_jwp_ABAAAAAAA.json) |
| `ABAAAAAAAA` | 李隆〔字業緒〕 | [《北史・序傳》][45] | [JSON](27j_f4p_jwp_ABAAAAAAAA.json) |
| `ABAAAAAAAAA` | 李雍〔字俊熙〕 | [《北史・序傳》][45]、[《晉書・涼武昭王李暠》][642] | [JSON](27j_f4p_jwp_ABAAAAAAAAA.json) |
| `ABAAAAAAAAAA` | 李柔〔字德遠〕 | [《北史・序傳》][45] | [JSON](27j_f4p_jwp_ABAAAAAAAAAA.json) |
| `ABAAAAAAAAAAA` | 李弇 | [《北史・序傳》][45] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAA.json) |
| `ABAAAAAAAAAAAA` | 李昶〔字仲堅〕 | [《北史・序傳》][45] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAAA.json) |
| `ABAAAAAAAAAAAAA` | 李暠 | [《晉書・涼武昭王李暠》][642] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAAAA.json) |
| `ABAAAAAAAAAAAAAA` | 李譚〔西涼〕 | [《北史・序傳》][45] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAAAAA.json) |
| `ABAAAAAAAAAAAAAB` | 李歆〔字士業〕 | [《北史・序傳》][45] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAAAAB.json) |
| `ABAAAAAAAAAAAAAC` | 李讓〔字士遜〕 | [《北史・序傳》][45] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAAAAC.json) |
| `ABAAAAAAAAAAAAAD` | 李愔〔字士正〕 | [《北史・序傳》][45] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAAAAD.json) |
| `ABAAAAAAAAAAAAAE` | 李恂〔字士如〕 | [《北史・序傳》][45] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAAAAE.json) |
| `ABAAAAAAAAAAAAAF` | 李翻 | [《北史・序傳》][45] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAAAAF.json) |
| `ABAAAAAAAAAAAAAFA` | 李寶 | [《魏書・李寶》][2191] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAAAAFA.json) |
| `ABAAAAAAAAAAAAAFAA` | 李承〔字伯業〕 | [《魏書・李寶》][2191] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAAAAFAA.json) |
| `ABAAAAAAAAAAAAAFAAA` | 李韶 | [《魏書・李寶》][2191] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAAAAFAAA.json) |
| `ABAAAAAAAAAAAAAFAAAA` | 李璵〔字道璠〕 | [《北史・序傳》][45]、[《魏書・李寶》][2191]、[新唐書卷72上宰相世系表（選列）][2355] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAAAAFAAAA.json) |
| `ABAAAAAAAAAAAAAFAAAB` | 李瑾〔字道瑜〕 | [《北史・序傳》][45]、[《魏書・李寶》][2191]、[新唐書卷72上宰相世系表（選列）][2355] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAAAAFAAAB.json) |
| `ABAAAAAAAAAAAAAFAAABA` | 李產之 | [《北史・序傳》][45]、[《魏書・李寶》][2191] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAAAAFAAABA.json) |
| `ABAAAAAAAAAAAAAFAAABB` | 李蒨之 | [《北史・序傳》][45]、[《魏書・李寶》][2191]、[新唐書卷72上宰相世系表（選列）][2355] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAAAAFAAABB.json) |
| `ABAAAAAAAAAAAAAFAAABBA` | 李武卿 | [新唐書卷72上宰相世系表（選列）][2355] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAAAAFAAABBA.json) |
| `ABAAAAAAAAAAAAAFAAABBAA` | 李玄德 | [《舊唐書・列傳第三十一: 崔敦禮 盧承慶 劉祥道 李敬玄 李義琰 孫處約 樂彥瑋 趙仁本》][750]、[新唐書卷72上宰相世系表（選列）][2355] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAAAAFAAABBAA.json) |
| `ABAAAAAAAAAAAAAFAAABBAAA` | 李義琰 | [《舊唐書・列傳第三十一: 崔敦禮 盧承慶 劉祥道 李敬玄 李義琰 孫處約 樂彥瑋 趙仁本》][750] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAAAAFAAABBAAA.json) |
| `ABAAAAAAAAAAAAAFAAABBAAAA` | 李巢 | [《新唐書・長孫無忌　褚遂良　韓瑗　來濟　李義琰　上官儀》][2243] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAAAAFAAABBAAAA.json) |
| `ABAAAAAAAAAAAAAFAAABBAAAB` | 李起 | [新唐書卷72上宰相世系表（選列）][2355] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAAAAFAAABBAAAB.json) |
| `ABAAAAAAAAAAAAAFAAABBAAABA` | 李詢甫 | [新唐書卷72上宰相世系表（選列）][2355] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAAAAFAAABBAAABA.json) |
| `ABAAAAAAAAAAAAAFAAAC` | 李瓚〔字道璋〕 | [《魏書・李寶》][2191] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAAAAFAAAC.json) |
| `ABAAAAAAAAAAAAAFAAB` | 李彥〔承子〕 | [《魏書・李寶》][2191] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAAAAFAAB.json) |
| `ABAAAAAAAAAAAAAFAAC` | 李虔〔承子〕 | [《魏書・李寶》][2191] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAAAAFAAC.json) |
| `ABAAAAAAAAAAAAAFAAD` | 李蕤〔承子〕 | [《魏書・李寶》][2191] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAAAAFAAD.json) |
| `ABAAAAAAAAAAAAAFAB` | 李茂〔寶子〕 | [《魏書・李寶》][2191] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAAAAFAB.json) |
| `ABAAAAAAAAAAAAAFAC` | 李輔〔寶子〕 | [《魏書・李寶》][2191]、[《新唐書・宰相世系二上》][2219] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAAAAFAC.json) |
| `ABAAAAAAAAAAAAAFAD` | 李佐〔寶子〕 | [《魏書・李寶》][2191]、[《新唐書・宰相世系二上》][2219] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAAAAFAD.json) |
| `ABAAAAAAAAAAAAAFAE` | 李公業 | [《魏書・李寶》][2191]、[《新唐書・宰相世系二上》][2219] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAAAAFAE.json) |
| `ABAAAAAAAAAAAAAFAF` | 李沖〔寶子〕 | [《魏書・李寶》][2191] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAAAAFAF.json) |
| `ABAAAAAAAAAAAAAFAG` | 李仁宗〔寶子〕 | [《新唐書・宰相世系二上》][2219] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAAAAFAG.json) |
| `ABAAAAAAAAAAAAAFB` | 李懷達 | [《新唐書・宰相世系二上》][2219] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAAAAFB.json) |
| `ABAAAAAAAAAAAAAFC` | 李抗〔翻子〕 | [《新唐書・宰相世系二上》][2219] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAAAAFC.json) |
| `ABAAAAAAAAAAAAAFCA` | 李思穆 | [《新唐書・宰相世系二上》][2219] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAAAAFCA.json) |
| `ABAAAAAAAAAAAAAFCAA` | 李奬〔字道休〕 | [《新唐書・宰相世系二上》][2219] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAAAAFCAA.json) |
| `ABAAAAAAAAAAAAAFCAAA` | 李瓌〔奬子〕 | [《新唐書・宰相世系二上》][2219] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAAAAFCAAA.json) |
| `ABAAAAAAAAAAAAAFCAAAA` | 李斌〔瓌子〕 | [《新唐書・宰相世系二上》][2219] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAAAAFCAAAA.json) |
| `ABAAAAAAAAAAAAAG` | 李豫〔字士寧〕 | [《北史・序傳》][45] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAAAAG.json) |
| `ABAAAAAAAAAAAAAH` | 李宏〔字士贊〕 | [《北史・序傳》][45] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAAAAH.json) |
| `ABAAAAAAAAAAAAAI` | 李眺〔字士遠〕 | [《北史・序傳》][45] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAAAAI.json) |
| `ABAAAAAAAAAAAAAJ` | 李亮〔字士融〕 | [《北史・序傳》][45] | [JSON](27j_f4p_jwp_ABAAAAAAAAAAAAAJ.json) |
| `B` | 當戸 | [《史記・李將軍列傳》][1736] | [JSON](27j_f4p_jwp_B.json) |
| `BA` | 李陵 | [《史記・李將軍列傳》][1736] | [JSON](27j_f4p_jwp_BA.json) |
| `C` | 椒 | [《史記・李將軍列傳》][1736] | [JSON](27j_f4p_jwp_C.json) |

</details>

<details><summary><code>28k_44w_ibb</code> 豫〔郭展次弟，字泰寧〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 豫〔郭展次弟，字泰寧〕 | [《世說新語・規箴》][1805] | [JSON](28k_44w_ibb.json) |
| `A` | 郭氏〔王衍妻〕 | [《晉書・山濤 王戎 郭舒 樂廣》][340] | [JSON](28k_44w_ibb_A.json) |

</details>

<details><summary><code>2a3_ci1_y4y</code> 元湛（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 元湛 | [《北史・道武七王 明元六王 太武五王》][17]、[《冊府元龜・宗室部·承襲第三》][46]、[《元湛墓誌・節錄》][150]、[《魏書・太武五王》][2183] | [JSON](2a3_ci1_y4y.json) |
| `A` | 元法輪 | [《北史・道武七王 明元六王 太武五王》][17]、[《冊府元龜・宗室部·承襲第三》][46]、[《魏書・太武五王》][2183] | [JSON](2a3_ci1_y4y_A.json) |

</details>

<details><summary><code>2bc_992_946</code> 謝靜（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 謝靜 | [《晉書・謝尚 謝安》][634] | [JSON](2bc_992_946.json) |
| `A` | 謝肅 | [《晉書・謝尚 謝安》][634] | [JSON](2bc_992_946_A.json) |
| `B` | 謝虔 | [《晉書・謝尚 謝安》][634] | [JSON](2bc_992_946_B.json) |
| `BA` | 謝靈佑 | [《晉書・謝尚 謝安》][634] | [JSON](2bc_992_946_BA.json) |

</details>

<details><summary><code>2c3_7e0_16b</code> 卞範之（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 卞範之 | [《晉書・叛臣二》][674] | [JSON](2c3_7e0_16b.json) |
| `A` | 卞範之女（拒婚對象，未名） | [《宋書・張茂度 庾登之 謝方明 江夷》][2018] | [JSON](2c3_7e0_16b_A.json) |

</details>

<details><summary><code>2c9_218_9b3</code> 袁真（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 袁真 | [《晉書・叛臣一》][670] | [JSON](2c9_218_9b3.json) |
| `A` | 袁瑾 | [《晉書・叛臣一》][670] | [JSON](2c9_218_9b3_A.json) |

</details>

<details><summary><code>2d3_fsd_1dh</code> 楚成王（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 楚成王 | [《史記・晉世家》][1666] | [JSON](2d3_fsd_1dh.json) |
| `A` | 楚商臣 | [《史記・陳杞世家》][1663] | [JSON](2d3_fsd_1dh_A.json) |

</details>

<details><summary><code>2d4_2ed_646</code> 席恭穆（安定焉氏人，鎮西司馬）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 席恭穆（安定焉氏人，鎮西司馬） | [《南齊書・武十七王》][1057] | [JSON](2d4_2ed_646.json) |
| `A` | 席謙（新蔡太守，席恭穆子） | [《南齊書・王奐 從弟繢 張沖》][1123] | [JSON](2d4_2ed_646_A.json) |

</details>

<details><summary><code>2hq_5un_2av</code> 王曠（12 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王曠 | [《晉書・王羲之》][635] | [JSON](2hq_5un_2av.json) |
| `A` | 王羲之 | [《晉書・王羲之》][635] | [JSON](2hq_5un_2av_A.json) |
| `A*A` | 王靜之 | [《宋書・良吏》][2092] | [JSON](2hq_5un_2av_A%2AA.json) |
| `A*AA` | 王悅之（字少明，宋書作悅） | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1333]、[《宋書・良吏》][2092] | [JSON](2hq_5un_2av_A%2AAA.json) |
| `AA` | 王玄之 | [《晉書・王羲之》][635]、[《晉書・王羲之》][636] | [JSON](2hq_5un_2av_AA.json) |
| `AB` | 王徽之 | [《晉書・王羲之》][635] | [JSON](2hq_5un_2av_AB.json) |
| `ABA` | 王楨之 | [《晉書・王羲之》][635] | [JSON](2hq_5un_2av_ABA.json) |
| `AC` | 王操之 | [《晉書・王羲之》][635] | [JSON](2hq_5un_2av_AC.json) |
| `AD` | 王肅之 | [《世說新語・排調》][1820] | [JSON](2hq_5un_2av_AD.json) |
| `AE` | 王凝之 | [《晉書・王羲之》][635]、[《晉書・列女》][663]、[《晉書・列女》][658]、[《晉書・列女》][664] | [JSON](2hq_5un_2av_AE.json) |
| `AF` | 王獻之 | [《晉書・王羲之》][635] | [JSON](2hq_5un_2av_AF.json) |
| `AFA` | 王神愛 | [《晉書・安帝 恭帝》][302]、[《晉書・后妃下》][316]、[《太平御覽・皇親部十五》][2167] | [JSON](2hq_5un_2av_AFA.json) |

</details>

<details><summary><code>2id_twi_nzj</code> 苻健（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 苻健 | [《晉書・陸曄 何充 褚翜 蔡謨 諸葛恢 殷浩》][632] | [JSON](2id_twi_nzj.json) |
| `A` | 苻萇 | [《晉書・苻洪 苻健 苻生》][682] | [JSON](2id_twi_nzj_A.json) |
| `B` | 苻生 | [《晉書・叛臣一》][670]、[《晉書・苻洪 苻健 苻生》][682] | [JSON](2id_twi_nzj_B.json) |

</details>

<details><summary><code>2jz_h0s_ytm</code> 葉赫那拉桂祥（三等承恩公）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 葉赫那拉桂祥（三等承恩公） | [《清史稿・卷214》][1444] | [JSON](2jz_h0s_ytm.json) |
| `A` | 葉赫那拉氏（清孝定景皇后） | [《清史稿・卷214》][1444] | [JSON](2jz_h0s_ytm_A.json) |

</details>

<details><summary><code>2k5_8k3_74m</code> 潘釋〔潘岳兄、侍御史〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 潘釋〔潘岳兄、侍御史〕 | [《晉書・夏侯湛 潘岳 張載》][386] | [JSON](2k5_8k3_74m.json) |
| `A` | 潘伯武〔潘釋子〕 | [《晉書・夏侯湛 潘岳 張載》][386] | [JSON](2k5_8k3_74m_A.json) |

</details>

<details><summary><code>2lq_yui_pjr</code> 閻善（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 閻善 | [《北史・王盟 獨孤信 竇熾 賀蘭祥 叱列伏龜 閻慶 史寧 權景宣》][31] | [JSON](2lq_yui_pjr.json) |
| `A` | 閻提 | [《北史・王盟 獨孤信 竇熾 賀蘭祥 叱列伏龜 閻慶 史寧 權景宣》][31] | [JSON](2lq_yui_pjr_A.json) |
| `AA` | 閻進 | [《北史・王盟 獨孤信 竇熾 賀蘭祥 叱列伏龜 閻慶 史寧 權景宣》][31] | [JSON](2lq_yui_pjr_AA.json) |
| `AAA` | 閻慶 | [《北史・王盟 獨孤信 竇熾 賀蘭祥 叱列伏龜 閻慶 史寧 權景宣》][32] | [JSON](2lq_yui_pjr_AAA.json) |
| `AAAA` | 閻毗 | [《北史・王盟 獨孤信 竇熾 賀蘭祥 叱列伏龜 閻慶 史寧 權景宣》][32]、[《舊唐書・列傳第二十七: 韋挺 楊纂 劉德威 閻立德 柳亨 崔義玄》][743]、[《舊唐書・列傳第二十七: 韋挺 楊纂 劉德威 閻立德 柳亨 崔義玄》][744] | [JSON](2lq_yui_pjr_AAAA.json) |
| `AAAAA` | 閻立德 | [《舊唐書・列傳第二十七: 韋挺 楊纂 劉德威 閻立德 柳亨 崔義玄》][743] | [JSON](2lq_yui_pjr_AAAAA.json) |
| `AAAAB` | 閻立本 | [《舊唐書・列傳第二十七: 韋挺 楊纂 劉德威 閻立德 柳亨 崔義玄》][743] | [JSON](2lq_yui_pjr_AAAAB.json) |

</details>

<details><summary><code>2mj_6rl_6xs</code> 陳廢帝伯宗（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陳廢帝伯宗 | [《陳書・本紀第四: 廢帝》][51] | [JSON](2mj_6rl_6xs.json) |
| `A` | 陳至澤（臨海嗣王） | [《陳書・皇后》][65]、[《南史・后妃下》][1203] | [JSON](2mj_6rl_6xs_A.json) |

</details>

<details><summary><code>2n6_7xk_5ov</code> 江夏王義恭（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 江夏王義恭 | [《宋書・殷淳 張暢 何偃 江智淵》][2025] | [JSON](2n6_7xk_5ov.json) |
| `A` | 王僧虔妻（江夏王女，未名） | [《南齊書・王僧虔 張緒》][1012] | [JSON](2n6_7xk_5ov_A.json) |
| `B` | 劉氏（江夏王義恭女，蕭惠基妻） | [《南齊書・王秀之 王慈 蔡約 陸慧曉 顧憲之 蕭惠基》][1105] | [JSON](2n6_7xk_5ov_B.json) |

</details>

<details><summary><code>2oe_qam_pq4</code> 呂岱〔字定公〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 呂岱〔字定公〕 | [《三國志・賀全呂周鍾離傳》][1613] | [JSON](2oe_qam_pq4.json) |
| `A` | 呂凱〔呂岱子，副軍校尉〕 | [《三國志・賀全呂周鍾離傳》][1613] | [JSON](2oe_qam_pq4_A.json) |

</details>

<details><summary><code>2pg_br4_mcl</code> 王濛（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王濛 | [《晉書・謝尚 謝安》][634] | [JSON](2pg_br4_mcl.json) |
| `A` | 王修 | [《晉書・謝尚 謝安》][634] | [JSON](2pg_br4_mcl_A.json) |

</details>

<details><summary><code>2r8_97h_fad</code> 路溫舒父（漢里監門）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 路溫舒父（漢里監門） | — | [JSON](2r8_97h_fad.json) |
| `A` | 路溫舒（字長君，漢臣） | [《漢書・賈鄒枚路傳》][169] | [JSON](2r8_97h_fad_A.json) |

</details>

<details><summary><code>2ue_nmk_m3s</code> 鍾離緒〔鍾離牧父〕（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 鍾離緒〔鍾離牧父〕 | [《三國志・賀全呂周鍾離傳》][1616] | [JSON](2ue_nmk_m3s.json) |
| `A` | 鍾離牧 | [《三國志・賀全呂周鍾離傳》][1616] | [JSON](2ue_nmk_m3s_A.json) |
| `AA` | 鍾離盛〔鍾離牧次子〕 | [《三國志・賀全呂周鍾離傳》][1616] | [JSON](2ue_nmk_m3s_AA.json) |
| `AB` | 鍾離褘〔鍾離牧子，嗣兵〕 | [《三國志・賀全呂周鍾離傳》][1616] | [JSON](2ue_nmk_m3s_AB.json) |

</details>

<details><summary><code>2v5_rhh_fd6</code> 檀韶（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 檀韶 | [《南齊書・王僧虔 張緒》][1012] | [JSON](2v5_rhh_fd6.json) |
| `*A` | 檀珪 | [《南齊書・王僧虔 張緒》][1012] | [JSON](2v5_rhh_fd6_%2AA.json) |

</details>

<details><summary><code>2v6_0g1_ve2</code> 衍（宋微仲）（13 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 衍（宋微仲） | [《史記・宋微子世家》][1665] | [JSON](2v6_0g1_ve2.json) |
| `A` | 稽（宋公） | [《史記・宋微子世家》][1665] | [JSON](2v6_0g1_ve2_A.json) |
| `AA` | 申（宋丁公） | [《史記・宋微子世家》][1665] | [JSON](2v6_0g1_ve2_AA.json) |
| `AAA` | 共（宋湣公） | [《史記・宋微子世家》][1665] | [JSON](2v6_0g1_ve2_AAA.json) |
| `AAAA` | 鮒祀（宋厲公） | [《史記・宋微子世家》][1665] | [JSON](2v6_0g1_ve2_AAAA.json) |
| `AAAAA` | 舉（宋釐公） | [《史記・宋微子世家》][1665] | [JSON](2v6_0g1_ve2_AAAAA.json) |
| `AAAAAA` | 覵（宋惠公） | [《史記・宋微子世家》][1665] | [JSON](2v6_0g1_ve2_AAAAAA.json) |
| `AAAAAAA` | 哀公（宋惠公子） | [《史記・宋微子世家》][1665] | [JSON](2v6_0g1_ve2_AAAAAAA.json) |
| `AAAAAAAA` | 戴公（宋哀公子） | [《史記・宋微子世家》][1665] | [JSON](2v6_0g1_ve2_AAAAAAAA.json) |
| `AAAAAAAAA` | 司空（宋武公） | [《史記・宋微子世家》][1665] | [JSON](2v6_0g1_ve2_AAAAAAAAA.json) |
| `AAAAAAAAAA` | 宋女（魯惠公夫人） | [《南史・后妃上》][1200]、[《史記・宋微子世家》][1665]、[《宋書・禮四》][1875]、[《宋書・孝武十四王》][2060]、[《宋書・孝武十四王》][2062] | [JSON](2v6_0g1_ve2_AAAAAAAAAA.json) |
| `AAAAAAAAAB` | 力（宋宣公） | [《史記・宋微子世家》][1665] | [JSON](2v6_0g1_ve2_AAAAAAAAAB.json) |
| `AAAAAAAAABA` | 殤公（宋弒君記事） | [《史記・宋微子世家》][1665] | [JSON](2v6_0g1_ve2_AAAAAAAAABA.json) |

</details>

<details><summary><code>2vh_gyg_luz</code> 愛新覺羅奕勳（怡親王）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 愛新覺羅奕勳（怡親王） | [《清史稿・卷220》][1452] | [JSON](2vh_gyg_luz.json) |
| `A` | 愛新覺羅載坊（怡親王） | [《清史稿・卷220》][1452] | [JSON](2vh_gyg_luz_A.json) |

</details>

<details><summary><code>2we_3ll_c5i</code> 裴順宗（裴叔業父）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 裴順宗（裴叔業父） | [《魏書・裴叔業 夏侯道遷 李元護 席法友 王世弼 江悦之 淳于誕 李苗》][2206] | [JSON](2we_3ll_c5i.json) |
| `A` | 裴叔業（河東聞喜人） | [《南齊書・裴叔業 崔慧景 張欣泰》][1136] | [JSON](2we_3ll_c5i_A.json) |
| `AA` | 裴芬之（裴叔業子） | [《南齊書・裴叔業 崔慧景 張欣泰》][1136] | [JSON](2we_3ll_c5i_AA.json) |

</details>

<details><summary><code>2xp_fkz_t3s</code> 丁斐（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 丁斐 | [《三國志・諸夏侯曹傳》][1464] | [JSON](2xp_fkz_t3s.json) |
| `A` | 丁謐 | [《三國志・諸夏侯曹傳》][1464] | [JSON](2xp_fkz_t3s_A.json) |

</details>

<details><summary><code>2xr_pu0_m3d</code> 錢蕆（陳留太守，永世公主夫）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 錢蕆（陳留太守，永世公主夫） | [《陳書・列傳第十一: 王沖 王通 袁敬》][90] | [JSON](2xr_pu0_m3d.json) |
| `A` | 錢岊（永世公主子） | [《陳書・列傳第十一: 王沖 王通 袁敬》][90] | [JSON](2xr_pu0_m3d_A.json) |

</details>

<details><summary><code>2xv_3xv_rgm</code> 江悆（兖州治中江泌父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 江悆（兖州治中江泌父） | [《南齊書・孝義》][1154] | [JSON](2xv_3xv_rgm.json) |
| `A` | 江泌（兖州治中，江悆子） | [《南齊書・孝義》][1154] | [JSON](2xv_3xv_rgm_A.json) |

</details>

<details><summary><code>2ya_f42_kcq</code> 荀昶（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 荀昶 | [《宋書・范泰 王准之 王韶之 荀伯子》][2029] | [JSON](2ya_f42_kcq.json) |
| `A` | 荀萬秋 | [《宋書・范泰 王准之 王韶之 荀伯子》][2029] | [JSON](2ya_f42_kcq_A.json) |

</details>

<details><summary><code>2zn_kvj_dmy</code> 丁仲遷（南史作道遷，丁令光父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 丁仲遷（南史作道遷，丁令光父） | [《梁書・皇后》][786]、[《南史・后妃下》][1205] | [JSON](2zn_kvj_dmy.json) |
| `A` | 丁令光（梁穆太后） | [《梁書・皇后》][786]、[《南史・后妃下》][1205] | [JSON](2zn_kvj_dmy_A.json) |

</details>

<details><summary><code>30b_08l_rxm</code> 樓玄（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 樓玄 | [《三國志・王樓賀韋華傳》][1642] | [JSON](30b_08l_rxm.json) |
| `A` | 樓據（樓玄子，徙交阯病死） | [《三國志・王樓賀韋華傳》][1642] | [JSON](30b_08l_rxm_A.json) |

</details>

<details><summary><code>30c_2zr_run</code> 楊茂搜〔氐王、楊難敵父〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 楊茂搜〔氐王、楊難敵父〕 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][412] | [JSON](30c_2zr_run.json) |
| `A` | 楊難敵〔楊茂搜子〕 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][412] | [JSON](30c_2zr_run_A.json) |

</details>

<details><summary><code>30k_jzz_tpd</code> 邵（9 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 邵 | [《三國志・諸夏侯曹傳》][1464] | [JSON](30k_jzz_tpd.json) |
| `A` | 曹真 | [《三國志・諸夏侯曹傳》][1464] | [JSON](30k_jzz_tpd_A.json) |
| `AA` | 曹爽 | [《三國志・諸夏侯曹傳》][1464] | [JSON](30k_jzz_tpd_AA.json) |
| `AB` | 曹羲 | [《三國志・諸夏侯曹傳》][1464] | [JSON](30k_jzz_tpd_AB.json) |
| `AC` | 曹訓 | [《三國志・諸夏侯曹傳》][1464] | [JSON](30k_jzz_tpd_AC.json) |
| `AD` | 曹則 | [《三國志・諸夏侯曹傳》][1464] | [JSON](30k_jzz_tpd_AD.json) |
| `AE` | 曹彦 | [《三國志・諸夏侯曹傳》][1464] | [JSON](30k_jzz_tpd_AE.json) |
| `AF` | 曹皚 | [《三國志・諸夏侯曹傳》][1464] | [JSON](30k_jzz_tpd_AF.json) |
| `B` | 曹彬 | [《三國志・諸夏侯曹傳》][1464] | [JSON](30k_jzz_tpd_B.json) |

</details>

<details><summary><code>315_3d4_416</code> 任旐（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 任旐 | [《三國志・徐胡二王傳》][1488] | [JSON](315_3d4_416.json) |
| `A` | 任嘏 | [《三國志・徐胡二王傳》][1488] | [JSON](315_3d4_416_A.json) |

</details>

<details><summary><code>318_d06_496</code> 黃祖（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 黃祖 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1574] | [JSON](318_d06_496.json) |
| `A` | 黃射 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1580] | [JSON](318_d06_496_A.json) |

</details>

<details><summary><code>31t_28w_hda</code> 平（留侯世家候選）（17 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 平 | [《史記・留侯世家》][1682] | [JSON](31t_28w_hda.json) |
| `A` | 張良 | [《史記・留侯世家》][1682] | [JSON](31t_28w_hda_A.json) |
| `AA` | 張辟彊 | [《史記・呂后本紀》][1653] | [JSON](31t_28w_hda_AA.json) |
| `AB` | 不疑 | [《史記・留侯世家》][1682]、[《新唐書・宰相世系二下》][2223] | [JSON](31t_28w_hda_AB.json) |
| `ABA` | 張典 | [《新唐書・宰相世系二下》][2223] | [JSON](31t_28w_hda_ABA.json) |
| `ABAA` | 張默 | [《新唐書・宰相世系二下》][2223] | [JSON](31t_28w_hda_ABAA.json) |
| `ABAAA` | 張金 | [《新唐書・宰相世系二下》][2223] | [JSON](31t_28w_hda_ABAAA.json) |
| `ABAAAA` | 張千秋 | [《新唐書・宰相世系二下》][2223] | [JSON](31t_28w_hda_ABAAAA.json) |
| `ABAAAAA` | 張嵩 | [《新唐書・宰相世系二下》][2223] | [JSON](31t_28w_hda_ABAAAAA.json) |
| `ABAAAAAA` | 張壯 | [《新唐書・宰相世系二下》][2223] | [JSON](31t_28w_hda_ABAAAAAA.json) |
| `ABAAAAAAA` | 張胤 | [《新唐書・宰相世系二下》][2223] | [JSON](31t_28w_hda_ABAAAAAAA.json) |
| `ABAAAAAAAA` | 張皓 | [《新唐書・宰相世系二下》][2223] | [JSON](31t_28w_hda_ABAAAAAAAA.json) |
| `ABAAAAAAAAA` | 張宇 | [《新唐書・宰相世系二下》][2223] | [JSON](31t_28w_hda_ABAAAAAAAAA.json) |
| `ABAAAAAB` | 張讚 | [《新唐書・宰相世系二下》][2223] | [JSON](31t_28w_hda_ABAAAAAB.json) |
| `ABAAAAAC` | 張彭 | [《新唐書・宰相世系二下》][2223] | [JSON](31t_28w_hda_ABAAAAAC.json) |
| `ABAAAAAD` | 張睦 | [《新唐書・宰相世系二下》][2223] | [JSON](31t_28w_hda_ABAAAAAD.json) |
| `ABAAAAAE` | 張述 | [《新唐書・宰相世系二下》][2223] | [JSON](31t_28w_hda_ABAAAAAE.json) |

</details>

<details><summary><code>344_68f_98e</code> 郭嘉（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 郭嘉 | [《三國志・二荀賈傳》][1466] | [JSON](344_68f_98e.json) |
| `A` | 郭奕（字伯益，郭嘉子） | [《三國志・徐胡二王傳》][1488] | [JSON](344_68f_98e_A.json) |

</details>

<details><summary><code>36u_j3u_i3z</code> 陸瑁（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陸瑁 | [《三國志・虞陸張駱陸吾朱傳》][1594] | [JSON](36u_j3u_i3z.json) |
| `A` | 陸喜 | [《晉書・陸機 陸雲》][380] | [JSON](36u_j3u_i3z_A.json) |
| `AA` | 陸育〔陸喜子、弋陽太守〕 | [《晉書・陸機 陸雲》][380] | [JSON](36u_j3u_i3z_AA.json) |

</details>

<details><summary><code>37j_16p_7n8</code> 曹參（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 曹參 | [《史記・曹相國世家》][1681] | [JSON](37j_16p_7n8.json) |
| `A` | 窋 | [《史記・曹相國世家》][1681] | [JSON](37j_16p_7n8_A.json) |
| `AA` | 奇 | [《史記・曹相國世家》][1681] | [JSON](37j_16p_7n8_AA.json) |
| `AAA` | 時 | [《史記・曹相國世家》][1681] | [JSON](37j_16p_7n8_AAA.json) |
| `AAAA` | 襄 | [《史記・衛將軍驃騎列傳》][1738] | [JSON](37j_16p_7n8_AAAA.json) |
| `AAAAA` | 宗 | [《史記・曹相國世家》][1681] | [JSON](37j_16p_7n8_AAAAA.json) |

</details>

<details><summary><code>3br_dss_iwk</code> 魯肅父〔生而失父，未著其名〕（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 魯肅父〔生而失父，未著其名〕 | [《三國志・周瑜魯肅呂蒙傳》][1565] | [JSON](3br_dss_iwk.json) |
| `A` | 魯肅 | [《三國志・周瑜魯肅呂蒙傳》][1565] | [JSON](3br_dss_iwk_A.json) |
| `AA` | 魯淑 | [《晉書・王渾 王濬 唐彬》][331] | [JSON](3br_dss_iwk_AA.json) |
| `AAA` | 魯睦 | [《三國志・周瑜魯肅呂蒙傳》][1565] | [JSON](3br_dss_iwk_AAA.json) |

</details>

<details><summary><code>3ea_uzt_2n2</code> 何准（19 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 何准 | [《晉書・外戚》][653] | [JSON](3ea_uzt_2n2.json) |
| `A` | 何法倪 | [《晉書・后妃下》][313] | [JSON](3ea_uzt_2n2_A.json) |
| `B` | 何澄（字季玄，何准子） | [《晉書・外戚》][653] | [JSON](3ea_uzt_2n2_B.json) |
| `BA` | 何融（晉元熙大司農，何澄次子） | [《晉書・外戚》][653]、[《宋書・后妃》][1877]、[《宋書・后妃》][1878] | [JSON](3ea_uzt_2n2_BA.json) |
| `BA*A` | 何瑀（字稚玉，何融孫） | [《南史・后妃上》][1177] | [JSON](3ea_uzt_2n2_BA%2AA.json) |
| `BA*AA` | 何令婉（宋前廢帝獻皇后） | [《南史・后妃上》][1177]、[《宋書・后妃》][1877] | [JSON](3ea_uzt_2n2_BA%2AAA.json) |
| `BA*AB` | 何邁（何瑀子，新蔡公主夫） | [《宋書・后妃》][1877] | [JSON](3ea_uzt_2n2_BA%2AAB.json) |
| `BA*ABA` | 何曼倩（何邁子） | [《宋書・后妃》][1877] | [JSON](3ea_uzt_2n2_BA%2AABA.json) |
| `BB` | 何籍（何澄長子） | [《晉書・外戚》][653] | [JSON](3ea_uzt_2n2_BB.json) |
| `C` | 何放（何准子，繼何充） | [《晉書・外戚》][653] | [JSON](3ea_uzt_2n2_C.json) |
| `D` | 何惔（何准子） | [《晉書・外戚》][653] | [JSON](3ea_uzt_2n2_D.json) |
| `DA` | 何叔度（何惔子） | [《晉書・外戚》][654]、[《南齊書・江斆 何昌㝢 謝𤅢 王思遠》][1076]、[《南齊書・江斆 何昌㝢 謝𤅢 王思遠》][1077]、[《宋書・王敬弘 何尚之》][2039] | [JSON](3ea_uzt_2n2_DA.json) |
| `DAA` | 何佟之（何昌宇父） | [《南齊書・江斆 何昌㝢 謝𤅢 王思遠》][1076]、[《南齊書・江斆 何昌㝢 謝𤅢 王思遠》][1077]、[《南史・何尚之》][1351] | [JSON](3ea_uzt_2n2_DAA.json) |
| `DAAA` | 何昌宇（字儼望） | [《南齊書・江斆 何昌㝢 謝𤅢 王思遠》][1076] | [JSON](3ea_uzt_2n2_DAAA.json) |
| `DAB` | 何尚之 | [《宋書・張茂度 庾登之 謝方明 江夷》][2019] | [JSON](3ea_uzt_2n2_DAB.json) |
| `DABA` | 何偃 | [《宋書・羊欣 張敷 王微》][2031] | [JSON](3ea_uzt_2n2_DABA.json) |
| `DABAA` | 何戢 | [《南齊書・王琨 張岱 褚炫 何戢 王延之 阮韜》][1000] | [JSON](3ea_uzt_2n2_DABAA.json) |
| `DABAAA` | 何婧英 | [《南史・后妃上》][1175]、[《南史・后妃上》][1176] | [JSON](3ea_uzt_2n2_DABAAA.json) |
| `DB` | 何元度（何惔子） | [《晉書・外戚》][654] | [JSON](3ea_uzt_2n2_DB.json) |

</details>

<details><summary><code>3ea_zoz_gud</code> 吕先（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 吕先 | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1917]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1921] | [JSON](3ea_zoz_gud.json) |
| `A` | 吕訓 | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1917] | [JSON](3ea_zoz_gud_A.json) |

</details>

<details><summary><code>3eu_ixs_h1w</code> 霸先〔新唐陳氏序〕（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 霸先〔新唐陳氏序〕 | [《陳書・列傳第十七: 沈君理 王瑒 陸繕》][99] | [JSON](3eu_ixs_h1w.json) |
| `A` | 永世公主（陳高祖長女，《南史》作永嗣） | [《陳書・列傳第十一: 王沖 王通 袁敬》][90] | [JSON](3eu_ixs_h1w_A.json) |
| `B` | 陳昌（衡陽獻王，字敬業） | [《陳書・列傳第八: 衡陽獻王昌 南康愍王曇朗》][78] | [JSON](3eu_ixs_h1w_B.json) |
| `C` | 會稽穆公主（陳武帝女、沈婺華母） | [《陳書・皇后》][64]、[《陳書・列傳第十七: 沈君理 王瑒 陸繕》][99]、[《陳書・列傳第十七: 沈君理 王瑒 陸繕》][100]、[《南史・后妃下》][1210] | [JSON](3eu_ixs_h1w_C.json) |

</details>

<details><summary><code>3fq_v2q_2xv</code> 屈晃（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 屈晃 | [《三國志・吳主五子傳》][1608] | [JSON](3fq_v2q_2xv.json) |
| `A` | 屈緒 | [《三國志・吳主五子傳》][1608] | [JSON](3fq_v2q_2xv_A.json) |

</details>

<details><summary><code>3hi_dur_mak</code> 徐陵〔吳太末，字元大〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 徐陵〔吳太末，字元大〕 | [《三國志・虞陸張駱陸吾朱傳》][1598] | [JSON](3hi_dur_mak.json) |
| `A` | 徐平〔徐陵子，字伯先〕 | [《三國志・虞陸張駱陸吾朱傳》][1598] | [JSON](3hi_dur_mak_A.json) |

</details>

<details><summary><code>3hy_4xq_wqu</code> 定王（瑜）（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 定王（瑜） | [《史記・周本紀》][1648] | [JSON](3hy_4xq_wqu.json) |
| `A` | 簡王 | [《史記・周本紀》][1648] | [JSON](3hy_4xq_wqu_A.json) |
| `AA` | 靈王 | [《史記・周本紀》][1648] | [JSON](3hy_4xq_wqu_AA.json) |
| `AAA` | 景王 | [《史記・周本紀》][1648] | [JSON](3hy_4xq_wqu_AAA.json) |
| `AAAA` | 王子朝 | [《史記・周本紀》][1648] | [JSON](3hy_4xq_wqu_AAAA.json) |

</details>

<details><summary><code>3iw_d6v_459</code> 蔡大同（蔡景歷父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蔡大同（蔡景歷父） | [《陳書・列傳第十: 趙知禮 蔡景歷 劉師知 謝岐》][81] | [JSON](3iw_d6v_459.json) |
| `A` | 蔡景歷（字茂世，南史作蔡景曆） | [《陳書・皇后》][69]、[《陳書・列傳第十: 趙知禮 蔡景歷 劉師知 謝岐》][81] | [JSON](3iw_d6v_459_A.json) |

</details>

<details><summary><code>3jf_ce1_jy2</code> 昆莫父（未名）（大宛列傳候選）（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 昆莫父（未名） | [《史記・大宛列傳》][1750] | [JSON](3jf_ce1_jy2.json) |
| `A` | 昆莫 | [《史記・大宛列傳》][1750] | [JSON](3jf_ce1_jy2_A.json) |
| `AA` | 大祿 | [《史記・大宛列傳》][1750] | [JSON](3jf_ce1_jy2_AA.json) |
| `AB` | 大祿兄（未名太子） | [《史記・大宛列傳》][1750] | [JSON](3jf_ce1_jy2_AB.json) |
| `ABA` | 岑娶 | [《史記・大宛列傳》][1750] | [JSON](3jf_ce1_jy2_ABA.json) |

</details>

<details><summary><code>3md_leg_2f8</code> 魏佳清泰（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 魏佳清泰 | [《清史稿・卷214》][1444] | [JSON](3md_leg_2f8.json) |
| `A` | 魏佳氏（清孝儀純皇后） | [《清史稿・卷214》][1444] | [JSON](3md_leg_2f8_A.json) |

</details>

<details><summary><code>3pw_93l_f9d</code> 范楊邁（林邑王，咄父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 范楊邁（林邑王，咄父） | [《南齊書・蠻 東南夷》][1162] | [JSON](3pw_93l_f9d.json) |
| `A` | 咄（林邑王，復名楊邁） | [《南齊書・蠻 東南夷》][1162] | [JSON](3pw_93l_f9d_A.json) |

</details>

<details><summary><code>3qs_nqa_ioa</code> 混〔靖父；武原令〕（52 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 混〔靖父；武原令〕 | [《宋書・武帝上》][1855] | [JSON](3qs_nqa_ioa.json) |
| `A` | 靖〔翹父；東安太守〕 | [《宋書・武帝上》][1855] | [JSON](3qs_nqa_ioa_A.json) |
| `AA` | 翹〔孝皇帝；高祖之父〕 | [《宋書・后妃》][1880] | [JSON](3qs_nqa_ioa_AA.json) |
| `AAA` | 宋高祖裕 | [《魏書・崔浩》][2188] | [JSON](3qs_nqa_ioa_AAA.json) |
| `AAAA` | 劉榮男（吳興長公主） | [《南史・王誕　王華　王惠　王彧》][1293]、[《南史・王誕　王華　王惠　王彧》][1292]、[《宋書・后妃》][1882] | [JSON](3qs_nqa_ioa_AAAA.json) |
| `AAAB` | 宋新安公主（劉裕第五女） | [《南史・王誕　王華　王惠　王彧》][1313] | [JSON](3qs_nqa_ioa_AAAB.json) |
| `AAAC` | 劉欣男（豫章康長公主，南史作次男） | [《南史・后妃上》][1177]、[《宋書・后妃》][1877] | [JSON](3qs_nqa_ioa_AAAC.json) |
| `AAAD` | 宋少帝義符 | [《宋書・謝晦》][1889] | [JSON](3qs_nqa_ioa_AAAD.json) |
| `AAAE` | 宋太祖義隆 | [《宋書・王華 王曇首 殷景仁 沈演之》][2034] | [JSON](3qs_nqa_ioa_AAAE.json) |
| `AAAEA` | 東陽獻公主 | [《南史・后妃上》][1201]、[《宋書・后妃》][1886]、[《宋書・徐湛之 江湛 王僧綽》][2045] | [JSON](3qs_nqa_ioa_AAAEA.json) |
| `AAAEB` | 劉英媛（臨川長公主） | [《南史・王誕　王華　王惠　王彧》][1315]、[《宋書・后妃》][1882] | [JSON](3qs_nqa_ioa_AAAEB.json) |
| `AAAEC` | 長城公主（宋文帝第五女，謝緯妻） | [《宋書・庾悅 王誕 謝景仁 袁湛 褚叔度》][2016] | [JSON](3qs_nqa_ioa_AAAEC.json) |
| `AAAED` | 琅邪貞長公主（宋文帝女，褚曖妻） | [《南史・褚裕之》][1348]、[《宋書・庾悅 王誕 謝景仁 袁湛 褚叔度》][2010] | [JSON](3qs_nqa_ioa_AAAED.json) |
| `AAAEE` | 劉休祐（晉平剌王） | [《南齊書・徐孝嗣 沈文季》][1085] | [JSON](3qs_nqa_ioa_AAAEE.json) |
| `AAAEF` | 劉英媚（新蔡公主） | [《南史・后妃上》][1177]、[《宋書・后妃》][1877] | [JSON](3qs_nqa_ioa_AAAEF.json) |
| `AAAEG` | 海鹽公主（宋文帝第四女，趙倩妻） | — | [JSON](3qs_nqa_ioa_AAAEG.json) |
| `AAAEH` | 尋陽公主（宋文帝女，郗徽母） | [《梁書・皇后》][790] | [JSON](3qs_nqa_ioa_AAAEH.json) |
| `AAAEI` | 宋明帝彧 | [《南齊書・良政》][1145] | [JSON](3qs_nqa_ioa_AAAEI.json) |
| `AAAEIA` | 陽羨公主 | [《文獻通考・卷二百五十八》][2208] | [JSON](3qs_nqa_ioa_AAAEIA.json) |
| `AAAEIB` | 劉伯姒（晉陵長公主） | [《南史・后妃上》][1196]、[《南史・后妃上》][1197]、[《宋書・后妃》][1883] | [JSON](3qs_nqa_ioa_AAAEIB.json) |
| `AAAEIC` | 劉伯媛（建安長公主） | [《南史・后妃上》][1196]、[《南史・后妃上》][1197]、[《宋書・后妃》][1883] | [JSON](3qs_nqa_ioa_AAAEIC.json) |
| `AAAEID` | 臨淮公主（南朝宋，王瑩妻） | [《南史・王誕　王華　王惠　王彧》][1312]、[《文獻通考・卷二百五十八》][2208] | [JSON](3qs_nqa_ioa_AAAEID.json) |
| `AAAEIE` | 劉贊（字仲敷，宋武陵王） | [《宋書・孝武十四王》][2064] | [JSON](3qs_nqa_ioa_AAAEIE.json) |
| `AAAEIF` | 劉友（字仲賢，宋邵陵殤王） | [《南齊書・武十七王》][1043] | [JSON](3qs_nqa_ioa_AAAEIF.json) |
| `AAAEJ` | 淮陽公主（宋文帝女，江斆母） | [《南齊書・江斆 何昌㝢 謝𤅢 王思遠》][1078] | [JSON](3qs_nqa_ioa_AAAEJ.json) |
| `AAAEK` | 宋孝武帝駿 | [《宋書・殷淳 張暢 何偃 江智淵》][2025] | [JSON](3qs_nqa_ioa_AAAEK.json) |
| `AAAEKA` | 安固公主（宋孝武女） | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][823]、[《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][822]、[《南史・王曇首》][1290]、[《南史・王曇首》][1289] | [JSON](3qs_nqa_ioa_AAAEKA.json) |
| `AAAEKB` | 永嘉王子仁 | [《宋書・孝武十四王》][2063] | [JSON](3qs_nqa_ioa_AAAEKB.json) |
| `AAAEKC` | 劉楚玉（山陰公主） | [《南齊書・王琨 張岱 褚炫 何戢 王延之 阮韜》][1000]、[《南史・后妃上》][1194]、[《南史・后妃上》][1195]、[《宋書・后妃》][1882] | [JSON](3qs_nqa_ioa_AAAEKC.json) |
| `AAAEKD` | 劉楚佩（臨淮康哀公主） | [《南史・后妃上》][1194]、[《南史・后妃上》][1195]、[《宋書・后妃》][1882] | [JSON](3qs_nqa_ioa_AAAEKD.json) |
| `AAAEKE` | 劉楚琇（宋孝武皇女） | [《南史・后妃上》][1194]、[《南史・后妃上》][1195]、[《宋書・后妃》][1882] | [JSON](3qs_nqa_ioa_AAAEKE.json) |
| `AAAEKF` | 劉脩明（康樂公主） | [《南齊書・徐孝嗣 沈文季》][1087]、[《南史・后妃上》][1194]、[《南史・后妃上》][1195]、[《宋書・后妃》][1882] | [JSON](3qs_nqa_ioa_AAAEKF.json) |
| `AAAEKG` | 臨汝公主（宋孝武帝女，江斆妻） | [《南齊書・江斆 何昌㝢 謝𤅢 王思遠》][1078]、[《南齊書・江斆 何昌㝢 謝𤅢 王思遠》][1079]、[《南史・王誕　王華　王惠　王彧》][1315] | [JSON](3qs_nqa_ioa_AAAEKG.json) |
| `AAAEKH` | 劉子真（始安王，字孝貞） | [《宋書・孝武十四王》][2058] | [JSON](3qs_nqa_ioa_AAAEKH.json) |
| `AAAEKI` | 劉子產（宋臨賀王，字孝仁） | [《宋書・文九王》][2047] | [JSON](3qs_nqa_ioa_AAAEKI.json) |
| `AAAEKJ` | 劉子羽（齊敬王，字孝英） | [《宋書・孝武十四王》][2061] | [JSON](3qs_nqa_ioa_AAAEKJ.json) |
| `AAAEKK` | 劉子雲（晉陵孝王，字孝舉） | [《宋書・孝武十四王》][2061] | [JSON](3qs_nqa_ioa_AAAEKK.json) |
| `AAAEKL` | 劉子文（宋孝武皇子） | [《宋書・孝武十四王》][2059] | [JSON](3qs_nqa_ioa_AAAEKL.json) |
| `AAAEKM` | 劉子師（南海哀王，字孝友） | [《宋書・孝武十四王》][2060] | [JSON](3qs_nqa_ioa_AAAEKM.json) |
| `AAAEKN` | 宋孝武帝第十二皇女（子鸞同生妹） | — | [JSON](3qs_nqa_ioa_AAAEKN.json) |
| `AAAEKO` | 新安王子鸞 | [《宋書・孝武十四王》][2060] | [JSON](3qs_nqa_ioa_AAAEKO.json) |
| `AAAEKP` | 宋前廢帝子業 | [《宋書・謝莊 王景文》][2072] | [JSON](3qs_nqa_ioa_AAAEKP.json) |
| `AAAEKQ` | 安吉公主（宋孝武帝女，蔡約妻） | [《南齊書・王秀之 王慈 蔡約 陸慧曉 顧憲之 蕭惠基》][1099] | [JSON](3qs_nqa_ioa_AAAEKQ.json) |
| `AAAEKR` | 西陽王子尚 | [《宋書・胡藩 劉康祖 垣護之 張興世》][2006] | [JSON](3qs_nqa_ioa_AAAEKR.json) |
| `AAB` | 道憐 | [《宋書・孫處 蒯恩 劉鍾 虞丘進》][1961]、[《宋書・孫處 蒯恩 劉鍾 虞丘進》][1966]、[《宋書・張茂度 庾登之 謝方明 江夷》][2020] | [JSON](3qs_nqa_ioa_AAB.json) |
| `AABA` | 劉義融（桂陽恭侯） | [《南史・宋宗室及諸王上》][1219]、[《宋書・宗室》][2008] | [JSON](3qs_nqa_ioa_AABA.json) |
| `AABAA` | 劉覬（桂陽孝侯） | [《南史・宋宗室及諸王上》][1219] | [JSON](3qs_nqa_ioa_AABAA.json) |
| `AABAB` | 劉襲（字茂德，臨澧忠侯） | [《南史・宋宗室及諸王上》][1219] | [JSON](3qs_nqa_ioa_AABAB.json) |
| `AABABA` | 劉晃（宋宗室） | [《南史・后妃上》][1196]、[《南史・后妃上》][1197]、[《南史・宋宗室及諸王上》][1219]、[《宋書・后妃》][1883] | [JSON](3qs_nqa_ioa_AABABA.json) |
| `AABB` | 劉義宗（新渝惠侯，字伯奴） | [《宋書・宗室》][2009] | [JSON](3qs_nqa_ioa_AABB.json) |
| `AABBA` | 劉遐（字彦道，吳郡太守） | [《宋書・宗室》][2009] | [JSON](3qs_nqa_ioa_AABBA.json) |
| `AAC` | 臨川王道規 | [《晉書・叛臣二》][674] | [JSON](3qs_nqa_ioa_AAC.json) |

</details>

<details><summary><code>3te_z66_d5a</code> 張敖（外戚世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張敖 | [《史記・外戚世家》][1676] | [JSON](3te_z66_d5a.json) |
| `A` | 孝惠皇后 | [《史記・外戚世家》][1676] | [JSON](3te_z66_d5a_A.json) |

</details>

<details><summary><code>3tg_h3n_iou</code> 樂玄（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 樂玄 | [《南齊書・王琨 張岱 褚炫 何戢 王延之 阮韜》][1005]、[《南史・王誕　王華　王惠　王彧》][1302] | [JSON](3tg_h3n_iou.json) |
| `A` | 樂玄女〔王懌妻〕 | — | [JSON](3tg_h3n_iou_A.json) |

</details>

<details><summary><code>3tg_ku8_ygx</code> 宇文伊與敦（9 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 宇文伊與敦 | [《北史・宇文述 王世充 段達》][43]、[《周書・列傳第21 王傑 王勇 宇文虯 宇文盛 弟丘 耿豪 高琳 李和 伊婁穆 楊紹 王雅 達奚寔 劉雄 侯植》][2286] | [JSON](3tg_ku8_ygx.json) |
| `A` | 宇文長壽 | [《北史・宇文述 王世充 段達》][43]、[《周書・列傳第21 王傑 王勇 宇文虯 宇文盛 弟丘 耿豪 高琳 李和 伊婁穆 楊紹 王雅 達奚寔 劉雄 侯植》][2286] | [JSON](3tg_ku8_ygx_A.json) |
| `AA` | 宇文文孤 | [《北史・宇文述 王世充 段達》][43]、[《周書・列傳第21 王傑 王勇 宇文虯 宇文盛 弟丘 耿豪 高琳 李和 伊婁穆 楊紹 王雅 達奚寔 劉雄 侯植》][2286] | [JSON](3tg_ku8_ygx_AA.json) |
| `AAA` | 宇文盛〔述父〕 | [《北史・宇文述 王世充 段達》][43]、[《隋書・列傳第26 宇文述 郭衍》][2150]、[《周書・列傳第21 王傑 王勇 宇文虯 宇文盛 弟丘 耿豪 高琳 李和 伊婁穆 楊紹 王雅 達奚寔 劉雄 侯植》][2286] | [JSON](3tg_ku8_ygx_AAA.json) |
| `AAAA` | 宇文述（宇文化及父） | [《隋書・列傳第26 宇文述 郭衍》][2150] | [JSON](3tg_ku8_ygx_AAAA.json) |
| `AAAAA` | 宇文化及（宇文述子） | [《隋書・列傳第26 宇文述 郭衍》][2150] | [JSON](3tg_ku8_ygx_AAAAA.json) |
| `AAAAB` | 宇文氏〔高祖宇文昭儀，元嘉母〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][720] | [JSON](3tg_ku8_ygx_AAAAB.json) |
| `AAAAC` | 宇文智及 | [《隋書・列傳第26 宇文述 郭衍》][2150] | [JSON](3tg_ku8_ygx_AAAAC.json) |
| `AAAAD` | 宇文士及 | [《舊唐書・列傳第十三: 封倫 蕭瑀 裴矩 宇文士及》][718] | [JSON](3tg_ku8_ygx_AAAAD.json) |

</details>

<details><summary><code>3tt_4ey_uti</code> 袁湛（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 袁湛 | [《晉書・謝尚 謝安》][634] | [JSON](3tt_4ey_uti.json) |
| `A` | 袁齊媯 | [《南史・后妃上》][1201]、[《宋書・后妃》][1886] | [JSON](3tt_4ey_uti_A.json) |

</details>

<details><summary><code>3tw_nq2_gyn</code> 霍去病（外戚世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 霍去病 | [《史記・衛將軍驃騎列傳》][1738] | [JSON](3tw_nq2_gyn.json) |
| `A` | 嬗 | [《史記・衛將軍驃騎列傳》][1738] | [JSON](3tw_nq2_gyn_A.json) |

</details>

<details><summary><code>3ut_u0d_j6w</code> 孟珩（孟懷玉高祖）（13 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孟珩（孟懷玉高祖） | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1922]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1924] | [JSON](3ut_u0d_j6w.json) |
| `*A` | 孟淵（孟懷玉祖） | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1922]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1924] | [JSON](3ut_u0d_j6w_%2AA.json) |
| `*AA` | 孟綽（孟懷玉父） | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1922]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1924] | [JSON](3ut_u0d_j6w_%2AAA.json) |
| `*AAA` | 孟龍符（孟懷玉弟） | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1926] | [JSON](3ut_u0d_j6w_%2AAAA.json) |
| `*AAB` | 孟仙客（孟懷玉弟） | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1922] | [JSON](3ut_u0d_j6w_%2AAAB.json) |
| `*AABA` | 孟微生（孟仙客子） | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1922] | [JSON](3ut_u0d_j6w_%2AAABA.json) |
| `*AABAA` | 孟係祖（孟微生子） | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1928] | [JSON](3ut_u0d_j6w_%2AAABAA.json) |
| `*AABB` | 孟彥祖（孟微生弟） | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1922]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1923] | [JSON](3ut_u0d_j6w_%2AAABB.json) |
| `*AABBA` | 孟佛護（孟彥祖子） | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1922]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1923] | [JSON](3ut_u0d_j6w_%2AAABBA.json) |
| `*AAC` | 孟懷玉 | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1924] | [JSON](3ut_u0d_j6w_%2AAAC.json) |
| `*AACA` | 孟元（孟懷玉子） | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1922]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1929] | [JSON](3ut_u0d_j6w_%2AAACA.json) |
| `*AACB` | 孟慧熙（孟懷玉子） | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1922] | [JSON](3ut_u0d_j6w_%2AAACB.json) |
| `*AACBA` | 孟宗嗣（竟陵太守） | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1922]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1930] | [JSON](3ut_u0d_j6w_%2AAACBA.json) |

</details>

<details><summary><code>3xh_uf9_fy2</code> 楊靈珍〔武興之役〕（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 楊靈珍〔武興之役〕 | [《南齊書・芮芮虜 河南 氐 羌》][1164] | [JSON](3xh_uf9_fy2.json) |
| `A` | 阿皮（楊靈珍子） | [《南齊書・芮芮虜 河南 氐 羌》][1164] | [JSON](3xh_uf9_fy2_A.json) |
| `B` | 雙健（楊靈珍子，別本雙犍） | [《南齊書・芮芮虜 河南 氐 羌》][1164] | [JSON](3xh_uf9_fy2_B.json) |

</details>

<details><summary><code>3xq_4zn_69z</code> 虞歆（10 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 虞歆 | [《三國志・虞陸張駱陸吾朱傳》][1598] | [JSON](3xq_4zn_69z.json) |
| `A` | 虞翻 | [《三國志・虞陸張駱陸吾朱傳》][1598] | [JSON](3xq_4zn_69z_A.json) |
| `AA` | 虞忠 | [《三國志・虞陸張駱陸吾朱傳》][1597] | [JSON](3xq_4zn_69z_AA.json) |
| `AAA` | 虞潭〔本紀來源局部〕 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][628] | [JSON](3xq_4zn_69z_AAA.json) |
| `AAAA` | 虞仡 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][628] | [JSON](3xq_4zn_69z_AAAA.json) |
| `AAAAA` | 虞嘯父 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][629] | [JSON](3xq_4zn_69z_AAAAA.json) |
| `AAAB` | 虞楚 | [《晉書・列女》][657] | [JSON](3xq_4zn_69z_AAAB.json) |
| `AB` | 虞聳 | [《三國志・虞陸張駱陸吾朱傳》][1597] | [JSON](3xq_4zn_69z_AB.json) |
| `AC` | 虞昺 | [《三國志・虞陸張駱陸吾朱傳》][1597] | [JSON](3xq_4zn_69z_AC.json) |
| `AD` | 虞汜 | [《三國志・虞陸張駱陸吾朱傳》][1597] | [JSON](3xq_4zn_69z_AD.json) |

</details>

<details><summary><code>3xx_gdy_or6</code> 裴〔周浚父〕等兩支（共同父未名；編輯接合）（15 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `A` | 裴〔周浚父〕 | [《晉書・周浚 成公簡 苟晞 華軼 劉喬》][481] | [JSON](3xx_gdy_or6_A.json) |
| `AA` | 周浚 | [《晉書・周浚 成公簡 苟晞 華軼 劉喬》][481] | [JSON](3xx_gdy_or6_AA.json) |
| `AAA` | 周顗 | [《晉書・劉隗 刁協 戴若思 周顗》][576] | [JSON](3xx_gdy_or6_AAA.json) |
| `AAAA` | 周閔 | [《晉書・劉隗 刁協 戴若思 周顗》][576] | [JSON](3xx_gdy_or6_AAAA.json) |
| `AAAB` | 周恬 | [《晉書・劉隗 刁協 戴若思 周顗》][576] | [JSON](3xx_gdy_or6_AAAB.json) |
| `AAAC` | 周頤 | [《晉書・劉隗 刁協 戴若思 周顗》][576] | [JSON](3xx_gdy_or6_AAAC.json) |
| `AAACA` | 周琳 | [《晉書・劉隗 刁協 戴若思 周顗》][576] | [JSON](3xx_gdy_or6_AAACA.json) |
| `AAACAA` | 周文 | [《晉書・劉隗 刁協 戴若思 周顗》][576] | [JSON](3xx_gdy_or6_AAACAA.json) |
| `AAB` | 周嵩 | [《晉書・周浚 成公簡 苟晞 華軼 劉喬》][481] | [JSON](3xx_gdy_or6_AAB.json) |
| `AABA` | 王應之嫂〔嵩之女，未名〕 | [《晉書・周浚 成公簡 苟晞 華軼 劉喬》][481] | [JSON](3xx_gdy_or6_AABA.json) |
| `AAC` | 周謨 | [《晉書・周浚 成公簡 苟晞 華軼 劉喬》][481] | [JSON](3xx_gdy_or6_AAC.json) |
| `B` | 蕤〔周馥父〕 | [《晉書・周浚 成公簡 苟晞 華軼 劉喬》][481] | [JSON](3xx_gdy_or6_B.json) |
| `BA` | 周馥 | [《晉書・周浚 成公簡 苟晞 華軼 劉喬》][481] | [JSON](3xx_gdy_or6_BA.json) |
| `BAA` | 密〔周馥子〕 | [《晉書・周浚 成公簡 苟晞 華軼 劉喬》][481] | [JSON](3xx_gdy_or6_BAA.json) |
| `BAB` | 周矯 | [《晉書・周浚 成公簡 苟晞 華軼 劉喬》][481] | [JSON](3xx_gdy_or6_BAB.json) |

</details>

<details><summary><code>3yq_f0p_3xx</code> 韓稚（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 韓稚 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][472] | [JSON](3yq_f0p_3xx.json) |
| `A` | 韓朴 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][472] | [JSON](3yq_f0p_3xx_A.json) |

</details>

<details><summary><code>3yy_t64_6nq</code> 濮陽逸（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 濮陽逸 | [《三國志・諸葛滕二孫濮陽傳》][1633] | [JSON](3yy_t64_6nq.json) |
| `A` | 濮陽興 | [《三國志・諸葛滕二孫濮陽傳》][1633] | [JSON](3yy_t64_6nq_A.json) |

</details>

<details><summary><code>408_ce3_5d8</code> 沈慶之（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 沈慶之 | [《南齊書・徐孝嗣 沈文季》][1085]、[《宋書・胡藩 劉康祖 垣護之 張興世》][2003] | [JSON](408_ce3_5d8.json) |
| `A` | 沈文季 | [《南齊書・徐孝嗣 沈文季》][1085] | [JSON](408_ce3_5d8_A.json) |

</details>

<details><summary><code>42z_cse_1ka</code> 熊良夫（楚宣王）（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 熊良夫（楚宣王） | [《史記・楚世家》][1667] | [JSON](42z_cse_1ka.json) |
| `A` | 熊商（楚威王） | [《史記・楚世家》][1667] | [JSON](42z_cse_1ka_A.json) |
| `AA` | 楚懷王 | [《史記・楚世家》][1667] | [JSON](42z_cse_1ka_AA.json) |
| `AA*A` | 楚懷王心 | [《史記・高祖本紀》][1652] | [JSON](42z_cse_1ka_AA%2AA.json) |
| `AAA` | 子蘭（楚懷王子） | [《史記・屈原賈生列傳》][1711] | [JSON](42z_cse_1ka_AAA.json) |
| `AAB` | 橫（楚頃襄王） | [《史記・楚世家》][1667] | [JSON](42z_cse_1ka_AAB.json) |

</details>

<details><summary><code>45a_c8b_5uc</code> 柔之〔襲齊王，原稱宗子〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 柔之〔襲齊王，原稱宗子〕 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][435] | [JSON](45a_c8b_5uc.json) |
| `A` | 建之〔柔之子〕 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][435] | [JSON](45a_c8b_5uc_A.json) |

</details>

<details><summary><code>46a_tvp_dq9</code> 秦獻公（魏世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 秦獻公 | [《史記・魏世家》][1671] | [JSON](46a_tvp_dq9.json) |
| `A` | 秦孝公 | [《史記・魏世家》][1671] | [JSON](46a_tvp_dq9_A.json) |

</details>

<details><summary><code>46f_80m_2y8</code> 錢仲方（陳武帝元配父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 錢仲方（陳武帝元配父） | [《陳書・皇后》][66] | [JSON](46f_80m_2y8.json) |
| `A` | 錢氏（錢仲方女、陳武帝元配） | [《陳書・皇后》][69]、[《南史・后妃下》][1217] | [JSON](46f_80m_2y8_A.json) |

</details>

<details><summary><code>47p_kjh_ez7</code> 齊太祖道成（42 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 齊太祖道成 | [《南齊書・倖臣》][1157] | [JSON](47p_kjh_ez7.json) |
| `A` | 臨海長公主（齊高帝女） | [《南史・王曇首》][1271] | [JSON](47p_kjh_ez7_A.json) |
| `B` | 江夏王鋒 | [《南齊書・高祖十二王》][1018] | [JSON](47p_kjh_ez7_B.json) |
| `C` | 蕭映（臨川獻王，字宣光） | [《南齊書・高祖十二王》][1017] | [JSON](47p_kjh_ez7_C.json) |
| `D` | 蕭鉉（齊河東王，字宣胤） | [《南齊書・高祖十二王》][1016] | [JSON](47p_kjh_ez7_D.json) |
| `E` | 蕭暠（安成恭王，字宣曜） | [《南齊書・高祖十二王》][1015] | [JSON](47p_kjh_ez7_E.json) |
| `F` | 蕭鏗（字宣嚴，宜都王） | [《南齊書・高祖十二王》][1020] | [JSON](47p_kjh_ez7_F.json) |
| `G` | 蕭鈞（字宣禮，衡陽王） | [《南齊書・宗室》][1089] | [JSON](47p_kjh_ez7_G.json) |
| `H` | 始興王鑒 | [《南齊書・高祖十二王》][1020] | [JSON](47p_kjh_ez7_H.json) |
| `I` | 齊世祖賾 | [《南齊書・魏虜》][1160] | [JSON](47p_kjh_ez7_I.json) |
| `IA` | 蕭子敬（安陸王） | [《南史・齊武帝諸子　文惠諸子　明帝諸子》][1375] | [JSON](47p_kjh_ez7_IA.json) |
| `IB` | 蕭子琳 | [《南齊書・武十七王》][1044] | [JSON](47p_kjh_ez7_IB.json) |
| `IC` | 蕭子罕（南海王） | [《南齊書・武十七王》][1037] | [JSON](47p_kjh_ez7_IC.json) |
| `ID` | 吳縣公主（齊武帝長女） | [《南齊書・王秀之 王慈 蔡約 陸慧曉 顧憲之 蕭惠基》][1103] | [JSON](47p_kjh_ez7_ID.json) |
| `IE` | 廬陵王子卿 | [《南齊書・武十七王》][1053] | [JSON](47p_kjh_ez7_IE.json) |
| `IF` | 蕭子貞（字雲松） | [《南齊書・武十七王》][1034]、[《南齊書・武十七王》][1060] | [JSON](47p_kjh_ez7_IF.json) |
| `IG` | 蕭子響（字雲音，魚復侯） | [《南齊書・武十七王》][1057] | [JSON](47p_kjh_ez7_IG.json) |
| `IH` | 蕭子明（字雲光，西陽王） | [《南齊書・武十七王》][1051] | [JSON](47p_kjh_ez7_IH.json) |
| `II` | 蕭子真（字雲仙，建安王） | [《南齊書・武十七王》][1039] | [JSON](47p_kjh_ez7_II.json) |
| `IJ` | 蕭子峻（字雲嵩，衡陽王） | [《南齊書・武十七王》][1048] | [JSON](47p_kjh_ez7_IJ.json) |
| `IK` | 蕭子倫（字雲宗，巴陵王） | [《南齊書・武十七王》][1047] | [JSON](47p_kjh_ez7_IK.json) |
| `IL` | 蕭子岳（字雲嶠，臨賀王） | [《南齊書・武十七王》][1058] | [JSON](47p_kjh_ez7_IL.json) |
| `IM` | 蕭子文（字雲儒，西陽王） | [《南齊書・武十七王》][1054] | [JSON](47p_kjh_ez7_IM.json) |
| `IN` | 蕭子珉（字雲璵，永陽王） | [《南齊書・宗室》][1089]、[《南齊書・宗室》][1091] | [JSON](47p_kjh_ez7_IN.json) |
| `IO` | 蕭子建（字雲立，湘東王） | [《南齊書・武十七王》][1038] | [JSON](47p_kjh_ez7_IO.json) |
| `IP` | 蕭子夏（字雲廣，南郡王） | [《南齊書・武十七王》][1055] | [JSON](47p_kjh_ez7_IP.json) |
| `IQ` | 齊武帝第六子（早亡，名未載） | — | [JSON](47p_kjh_ez7_IQ.json) |
| `IR` | 齊武帝第十二子（早亡，名未載） | — | [JSON](47p_kjh_ez7_IR.json) |
| `IS` | 齊武帝第十五子（早亡，名未載） | — | [JSON](47p_kjh_ez7_IS.json) |
| `IT` | 齊武帝第二十二子（早亡，名未載） | — | [JSON](47p_kjh_ez7_IT.json) |
| `IU` | 隨王子隆 | [《南齊書・武十七王》][1046] | [JSON](47p_kjh_ez7_IU.json) |
| `IV` | 南郡王長懋 | [《南齊書・張融 周顒》][1064] | [JSON](47p_kjh_ez7_IV.json) |
| `IVA` | 蕭昭秀（字懷尚，巴陵王） | [《南齊書・文二王 明七王》][1131] | [JSON](47p_kjh_ez7_IVA.json) |
| `IVB` | 蕭昭粲（文惠太子第四子，桂陽王） | [《南齊書・文二王 明七王》][1131] | [JSON](47p_kjh_ez7_IVB.json) |
| `IVC` | 新安王昭文 | [《梁書・謝朏 弟子覽》][801]、[《南齊書・皇后》][974]、[《南齊書・皇后》][973]、[《南齊書・王晏 蕭諶 蕭坦之 江祏》][1066]、[《南齊書・王晏 蕭諶 蕭坦之 江祏》][1071]、[《南齊書・王晏 蕭諶 蕭坦之 江祏》][1072]、[《南齊書・文二王 明七王》][1131]、[《南史・后妃上》][1190]、[《南史・后妃上》][1191] | [JSON](47p_kjh_ez7_IVC.json) |
| `IVD` | 鬱林王昭業 | [《南齊書・王晏 蕭諶 蕭坦之 江祏》][1072]、[《南史・后妃上》][1175]、[《南史・后妃上》][1176] | [JSON](47p_kjh_ez7_IVD.json) |
| `IW` | 晉安王子懋 | [《南齊書・武十七王》][1049] | [JSON](47p_kjh_ez7_IW.json) |
| `IX` | 竟陵王子良 | [《南齊書・武十七王》][1043] | [JSON](47p_kjh_ez7_IX.json) |
| `IXA` | 蕭昭胄 | [《南齊書・武十七王》][1036] | [JSON](47p_kjh_ez7_IXA.json) |
| `IXAA` | 蕭周（昭冑子，監利侯；南史作同） | [《南齊書・武十七王》][1036]、[《南史・齊武帝諸子　文惠諸子　明帝諸子》][1374] | [JSON](47p_kjh_ez7_IXAA.json) |
| `IXB` | 蕭昭穎（永新侯，昭冑弟） | [《南齊書・武十七王》][1036] | [JSON](47p_kjh_ez7_IXB.json) |
| `J` | 蕭鏘（齊鄱陽王） | [《南齊書・高祖十二王》][1020] | [JSON](47p_kjh_ez7_J.json) |

</details>

<details><summary><code>49g_7az_e4i</code> 李斯（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李斯 | [《史記・李斯列傳》][1714] | [JSON](49g_7az_e4i.json) |
| `A` | 李由 | [《史記・李斯列傳》][1714] | [JSON](49g_7az_e4i_A.json) |
| `B` | 李斯中子未名 | [《史記・李斯列傳》][1714] | [JSON](49g_7az_e4i_B.json) |

</details>

<details><summary><code>4ag_yml_73x</code> 休（平原劉氏父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 休（平原劉氏父） | [《崔混墓誌・節錄》][122] | [JSON](4ag_yml_73x.json) |
| `A` | 劉氏（崔敬友妻） | [《崔混墓誌・節錄》][122] | [JSON](4ag_yml_73x_A.json) |

</details>

<details><summary><code>4bh_4hf_cst</code> 朱幼方（朱謙之族人）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 朱幼方（朱謙之族人） | [《南齊書・孝義》][1154] | [JSON](4bh_4hf_cst.json) |
| `A` | 朱惲（朱幼方子） | [《南齊書・孝義》][1154] | [JSON](4bh_4hf_cst_A.json) |

</details>

<details><summary><code>4c2_19b_bf4</code> 沈充（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 沈充 | [《晉書・叛臣一》][673] | [JSON](4c2_19b_bf4.json) |
| `A` | 沈勁〔字世堅、沈充子〕 | [《晉書・忠義》][643]、[《晉書・叛臣一》][673] | [JSON](4c2_19b_bf4_A.json) |
| `AA` | 沈赤黔（沈勁子，沈叔任父） | [《晉書・忠義》][645] | [JSON](4c2_19b_bf4_AA.json) |
| `AAA` | 沈叔任（朱齡石司馬） | [《宋書・朱齡石 毛脩之 傅弘之》][1953] | [JSON](4c2_19b_bf4_AAA.json) |
| `AAAA` | 沈演之 | [《南齊書・文學》][1138]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1917]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1920]、[《宋書・王華 王曇首 殷景仁 沈演之》][2033] | [JSON](4c2_19b_bf4_AAAA.json) |

</details>

<details><summary><code>4c2_763_efd</code> 謝喻（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 謝喻 | [《晉書・謝尚 謝安》][634] | [JSON](4c2_763_efd.json) |
| `A` | 謝暠 | [《晉書・謝尚 謝安》][634] | [JSON](4c2_763_efd_A.json) |

</details>

<details><summary><code>4eo_och_ovo</code> 竇勳（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 竇勳 | [《後漢書・皇后紀》][200] | [JSON](4eo_och_ovo.json) |
| `A` | 竇氏（章德皇后） | [《後漢書・孝和孝殤帝紀》][191]、[《後漢書・皇后紀》][200] | [JSON](4eo_och_ovo_A.json) |

</details>

<details><summary><code>4g5_8dr_mus</code> 蕭仙伯（蕭諶父，桂陽國參軍）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蕭仙伯（蕭諶父，桂陽國參軍） | [《南齊書・王晏 蕭諶 蕭坦之 江祏》][1071] | [JSON](4g5_8dr_mus.json) |
| `A` | 蕭諶 | [《南齊書・王晏 蕭諶 蕭坦之 江祏》][1071] | [JSON](4g5_8dr_mus_A.json) |

</details>

<details><summary><code>4ga_tob_a87</code> 何智通（梁少府丞）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 何智通（梁少府丞） | [《梁書・高祖三王》][862]、[《南史・梁武帝諸子》][1395] | [JSON](4ga_tob_a87.json) |
| `A` | 何敞之（何智通子） | [《梁書・高祖三王》][862]、[《南史・梁武帝諸子》][1395] | [JSON](4ga_tob_a87_A.json) |

</details>

<details><summary><code>4ij_7ik_fgy</code> 謝鯤（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 謝鯤 | [《晉書・謝尚 謝安》][634] | [JSON](4ij_7ik_fgy.json) |
| `A` | 謝尚 | [《晉書・謝尚 謝安》][634] | [JSON](4ij_7ik_fgy_A.json) |

</details>

<details><summary><code>4kt_0ar_aqo</code> 裴壽孫（前軍長史）（15 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 裴壽孫（前軍長史） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][842]、[《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][847]、[《南史・韋叡　裴邃》][1404]、[《隋書・列傳第31 李諤 鮑宏 裴政 柳莊 源師 郎茂 高構 張虔威 榮毗 陸知命 房彥謙》][2155] | [JSON](4kt_0ar_aqo.json) |
| `A` | 裴仲穆（驍騎將軍） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][842]、[《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][847]、[《南史・韋叡　裴邃》][1404] | [JSON](4kt_0ar_aqo_A.json) |
| `AA` | 裴髦（中散大夫） | [《陳書・列傳第十九: 裴忌 孫瑒》][104]、[《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][843]、[《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][847] | [JSON](4kt_0ar_aqo_AA.json) |
| `AAA` | 裴之高（字如山） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][843] | [JSON](4kt_0ar_aqo_AAA.json) |
| `AAAA` | 裴畿（裴之高子，太子右衛率） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][843] | [JSON](4kt_0ar_aqo_AAAA.json) |
| `AAB` | 裴之平（字如原，裴之高第五弟） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][846]、[《南史・韋叡　裴邃》][1406] | [JSON](4kt_0ar_aqo_AAB.json) |
| `AABA` | 裴忌（字無畏，裴之平子） | [《陳書・列傳第十九: 裴忌 孫瑒》][104] | [JSON](4kt_0ar_aqo_AABA.json) |
| `AABAA` | 裴蘊（裴忌子，隋民部侍郎） | [《隋書・列傳第32 虞世基 裴蘊 裴矩》][2157] | [JSON](4kt_0ar_aqo_AABAA.json) |
| `AAC` | 裴之悌（裴之高第六弟） | [《南史・韋叡　裴邃》][1407] | [JSON](4kt_0ar_aqo_AAC.json) |
| `AAD` | 裴之橫（字如岳，裴之高弟） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][844] | [JSON](4kt_0ar_aqo_AAD.json) |
| `AADA` | 裴鳳寶（裴之橫子） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][844] | [JSON](4kt_0ar_aqo_AADA.json) |
| `AB` | 裴邃〔楊侃傳〕 | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][842] | [JSON](4kt_0ar_aqo_AB.json) |
| `ABA` | 裴之禮（裴邃子，字子義） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][845] | [JSON](4kt_0ar_aqo_ABA.json) |
| `ABAA` | 裴政（裴之禮子，字德表） | [《隋書・列傳第31 李諤 鮑宏 裴政 柳莊 源師 郎茂 高構 張虔威 榮毗 陸知命 房彥謙》][2155] | [JSON](4kt_0ar_aqo_ABAA.json) |
| `ABAAA` | 裴南金（裴政子，隋膳部郎） | [《隋書・列傳第31 李諤 鮑宏 裴政 柳莊 源師 郎茂 高構 張虔威 榮毗 陸知命 房彥謙》][2155] | [JSON](4kt_0ar_aqo_ABAAA.json) |

</details>

<details><summary><code>4lk_u7e_70b</code> 陳羽（陳寶應父，晉安候官人）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陳羽（陳寶應父，晉安候官人） | [《陳書・列傳第二十九: 熊曇朗 周迪 留異 陳寶應》][116] | [JSON](4lk_u7e_70b.json) |
| `A` | 陳寶應（晉安候官人，陳羽子） | [《陳書・列傳第十七: 沈君理 王瑒 陸繕》][97]、[《陳書・列傳第二十九: 熊曇朗 周迪 留異 陳寶應》][116] | [JSON](4lk_u7e_70b_A.json) |

</details>

<details><summary><code>4qr_wrk_3vd</code> 庾琛（34 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 庾琛 | [《晉書・庾亮》][603] | [JSON](4qr_wrk_3vd.json) |
| `A` | 庾文君 | [《晉書・后妃下》][317]、[《晉書・庾亮》][603] | [JSON](4qr_wrk_3vd_A.json) |
| `B` | 庾亮 | [《晉書・庾亮》][603] | [JSON](4qr_wrk_3vd_B.json) |
| `BA` | 庾彬 | [《晉書・庾亮》][603] | [JSON](4qr_wrk_3vd_BA.json) |
| `BB` | 庾羲 | [《晉書・庾亮》][603] | [JSON](4qr_wrk_3vd_BB.json) |
| `BBA` | 庾准 | [《晉書・庾亮》][603] | [JSON](4qr_wrk_3vd_BBA.json) |
| `BBAA` | 庾悅 | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1939] | [JSON](4qr_wrk_3vd_BBAA.json) |
| `BBB` | 庾楷 | [《晉書・叛臣二》][674] | [JSON](4qr_wrk_3vd_BBB.json) |
| `BC` | 庾龢 | [《晉書・庾亮》][603] | [JSON](4qr_wrk_3vd_BC.json) |
| `BCA` | 庾恆 | [《晉書・武十三王 元四王 簡文三子》][505]、[《晉書・庾亮》][603] | [JSON](4qr_wrk_3vd_BCA.json) |
| `C` | 庾懌 | [《晉書・庾亮》][602] | [JSON](4qr_wrk_3vd_C.json) |
| `CA` | 庾統 | [《晉書・庾亮》][602] | [JSON](4qr_wrk_3vd_CA.json) |
| `CAA` | 庾玄之 | [《晉書・庾亮》][602] | [JSON](4qr_wrk_3vd_CAA.json) |
| `D` | 庾冰 | [《晉書・庾亮》][602] | [JSON](4qr_wrk_3vd_D.json) |
| `DA` | 庾希 | [《晉書・庾亮》][602] | [JSON](4qr_wrk_3vd_DA.json) |
| `DAA` | 庾攸之 | [《晉書・庾亮》][602] | [JSON](4qr_wrk_3vd_DAA.json) |
| `DB` | 庾襲 | [《晉書・庾亮》][602] | [JSON](4qr_wrk_3vd_DB.json) |
| `DC` | 庾友 | [《晉書・庾亮》][602] | [JSON](4qr_wrk_3vd_DC.json) |
| `DCA` | 庾叔宣 | [《晉書・庾亮》][602] | [JSON](4qr_wrk_3vd_DCA.json) |
| `DD` | 庾蘊 | [《晉書・庾亮》][602] | [JSON](4qr_wrk_3vd_DD.json) |
| `DDA` | 庾廓之 | [《晉書・庾亮》][602] | [JSON](4qr_wrk_3vd_DDA.json) |
| `DDB` | 庾廓（宋書原稱） | [《宋書・張茂度 庾登之 謝方明 江夷》][2019] | [JSON](4qr_wrk_3vd_DDB.json) |
| `DDBA` | 庾登之 | [《宋書・張茂度 庾登之 謝方明 江夷》][2019] | [JSON](4qr_wrk_3vd_DDBA.json) |
| `DDBAA` | 庾沖遠 | [《宋書・后妃》][1882]、[《宋書・張茂度 庾登之 謝方明 江夷》][2019] | [JSON](4qr_wrk_3vd_DDBAA.json) |
| `DDBB` | 庾炳之 | [《宋書・張茂度 庾登之 謝方明 江夷》][2019] | [JSON](4qr_wrk_3vd_DDBB.json) |
| `DDBBA` | 庾季遠 | [《宋書・張茂度 庾登之 謝方明 江夷》][2019] | [JSON](4qr_wrk_3vd_DDBBA.json) |
| `DDBBB` | 庾弘遠 | [《宋書・張茂度 庾登之 謝方明 江夷》][2019] | [JSON](4qr_wrk_3vd_DDBBB.json) |
| `DE` | 庾倩 | [《晉書・庾亮》][602] | [JSON](4qr_wrk_3vd_DE.json) |
| `DF` | 庾邈 | [《晉書・庾亮》][602] | [JSON](4qr_wrk_3vd_DF.json) |
| `DG` | 庾柔 | [《晉書・庾亮》][602] | [JSON](4qr_wrk_3vd_DG.json) |
| `E` | 庾條 | [《晉書・庾亮》][602] | [JSON](4qr_wrk_3vd_E.json) |
| `F` | 庾翼 | [《晉書・庾亮》][604] | [JSON](4qr_wrk_3vd_F.json) |
| `FA` | 庾方之 | [《晉書・庾亮》][604] | [JSON](4qr_wrk_3vd_FA.json) |
| `FB` | 庾爰之 | [《晉書・庾亮》][604] | [JSON](4qr_wrk_3vd_FB.json) |

</details>

<details><summary><code>4qw_13i_jn6</code> 韋曜〔本名昭〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 韋曜〔本名昭〕 | [《三國志・王樓賀韋華傳》][1644] | [JSON](4qw_13i_jn6.json) |
| `A` | 韋隆（韋曜子，有文學） | [《三國志・王樓賀韋華傳》][1644] | [JSON](4qw_13i_jn6_A.json) |

</details>

<details><summary><code>4rs_bvk_56j</code> 司馬統〔汝南恭王、祐子〕（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 司馬統〔汝南恭王、祐子〕 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][436] | [JSON](4rs_bvk_56j.json) |
| `A` | 司馬義〔續汝南國、司馬統子〕 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][436] | [JSON](4rs_bvk_56j_A.json) |
| `AA` | 司馬遵之〔汝南王、義子〕 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][436] | [JSON](4rs_bvk_56j_AA.json) |

</details>

<details><summary><code>4w5_b4e_vf5</code> 王翁孺（18 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王翁孺 | [《漢書・元后傳》][183] | [JSON](4w5_b4e_vf5.json) |
| `A` | 王禁 | [《漢書・元后傳》][183] | [JSON](4w5_b4e_vf5_A.json) |
| `AA` | 君俠 | [《漢書・元后傳》][183] | [JSON](4w5_b4e_vf5_AA.json) |
| `AB` | 政君 | [《漢書・元后傳》][183] | [JSON](4w5_b4e_vf5_AB.json) |
| `AC` | 君力 | [《漢書・元后傳》][183] | [JSON](4w5_b4e_vf5_AC.json) |
| `AD` | 君弟 | [《漢書・元后傳》][183] | [JSON](4w5_b4e_vf5_AD.json) |
| `AE` | 鳳 | [《漢書・元后傳》][183] | [JSON](4w5_b4e_vf5_AE.json) |
| `AF` | 曼 | [《漢書・元后傳》][183] | [JSON](4w5_b4e_vf5_AF.json) |
| `AG` | 譚 | [《漢書・元后傳》][183] | [JSON](4w5_b4e_vf5_AG.json) |
| `AH` | 崇 | [《漢書・元后傳》][183] | [JSON](4w5_b4e_vf5_AH.json) |
| `AI` | 商 | [《漢書・元后傳》][183] | [JSON](4w5_b4e_vf5_AI.json) |
| `AJ` | 立 | [《漢書・元后傳》][183] | [JSON](4w5_b4e_vf5_AJ.json) |
| `AK` | 根 | [《漢書・元后傳》][183] | [JSON](4w5_b4e_vf5_AK.json) |
| `AL` | 逢時 | [《漢書・元后傳》][183] | [JSON](4w5_b4e_vf5_AL.json) |
| `AM` | 王曼（王莽父） | [《漢書・元后傳》][182]、[《漢書・王莽傳》][184] | [JSON](4w5_b4e_vf5_AM.json) |
| `AMA` | 王莽 | [《晉書・叛臣二》][674] | [JSON](4w5_b4e_vf5_AMA.json) |
| `AMAA` | 王氏（孝平皇后） | [《漢書・外戚傳》][180] | [JSON](4w5_b4e_vf5_AMAA.json) |
| `AN` | 王政君（孝元皇后） | [《漢書・成帝紀》][162]、[《漢書・元后傳》][182] | [JSON](4w5_b4e_vf5_AN.json) |

</details>

<details><summary><code>4wv_6og_mwb</code> 申無宇（芋尹）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 申無宇（芋尹） | [《史記・楚世家》][1667] | [JSON](4wv_6og_mwb.json) |
| `A` | 申亥（收葬楚靈王者） | [《史記・楚世家》][1667] | [JSON](4wv_6og_mwb_A.json) |

</details>

<details><summary><code>4xe_ms4_pr9</code> 夢者（曹亡敘事未名）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 夢者（曹亡敘事未名） | [《史記・管蔡世家》][1662] | [JSON](4xe_ms4_pr9.json) |
| `A` | 夢者子（未名） | [《史記・管蔡世家》][1662] | [JSON](4xe_ms4_pr9_A.json) |

</details>

<details><summary><code>4xl_1hw_6cg</code> 孫宏（許邁妻父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫宏（許邁妻父） | [《真誥・卷二十》][2266] | [JSON](4xl_1hw_6cg.json) |
| `A` | 孫氏（許邁妻） | [《晉書・王羲之》][635] | [JSON](4xl_1hw_6cg_A.json) |

</details>

<details><summary><code>4yg_ete_09a</code> 柴武（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 柴武 | [《史記・韓信盧綰列傳》][1720] | [JSON](4yg_ete_09a.json) |
| `A` | 奇（柴武子） | [《史記・淮南衡山列傳》][1745] | [JSON](4yg_ete_09a_A.json) |

</details>

<details><summary><code>4yy_hhc_6f0</code> 愛新覺羅努爾哈齊（清太祖）（25 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 愛新覺羅努爾哈齊（清太祖） | [《清史稿・卷1》][1422]、[《清史稿・卷218》][1449] | [JSON](4yy_hhc_6f0.json) |
| `A` | 愛新覺羅多鐸（清豫通親王） | [《清史稿・卷218》][1449] | [JSON](4yy_hhc_6f0_A.json) |
| `AA` | 愛新覺羅多尼（清豫宣和親王） | [《清史稿・卷218》][1449] | [JSON](4yy_hhc_6f0_AA.json) |
| `AB` | 愛新覺羅董額（清信郡王） | [《清史稿・卷218》][1449] | [JSON](4yy_hhc_6f0_AB.json) |
| `B` | 愛新覺羅皇太極（清太宗） | [《清史稿・卷3》][1424]、[《清史稿・卷219》][1451] | [JSON](4yy_hhc_6f0_B.json) |
| `BA` | 愛新覺羅碩塞（清承澤裕親王） | [《清史稿・卷219》][1451] | [JSON](4yy_hhc_6f0_BA.json) |
| `BB` | 愛新覺羅豪格（清肅武親王） | [《清史稿・卷219》][1451] | [JSON](4yy_hhc_6f0_BB.json) |
| `BC` | 愛新覺羅福臨（清世祖） | [《清史稿・卷214》][1444] | [JSON](4yy_hhc_6f0_BC.json) |
| `BCA` | 愛新覺羅玄燁（清聖祖） | [《清史稿・卷6》][1427]、[《清史稿・卷8》][1428]、[《清史稿・卷9》][1429]、[《清史稿・卷214》][1444] | [JSON](4yy_hhc_6f0_BCA.json) |
| `BCAA` | 愛新覺羅胤禛（清世宗） | [《清史稿・卷214》][1444] | [JSON](4yy_hhc_6f0_BCAA.json) |
| `BCAAA` | 愛新覺羅弘曆（清高宗） | [《清史稿・卷214》][1444] | [JSON](4yy_hhc_6f0_BCAAA.json) |
| `BCAAAA` | 愛新覺羅顒琰（清仁宗） | [《清史稿・卷16》][1431] | [JSON](4yy_hhc_6f0_BCAAAA.json) |
| `BCAAAAA` | 愛新覺羅旻寧（清宣宗） | [《清史稿・卷17》][1432]、[《清史稿・卷19》][1434]、[《清史稿・卷20》][1435]、[《清史稿・卷23》][1439]、[《清史稿・卷221》][1454] | [JSON](4yy_hhc_6f0_BCAAAAA.json) |
| `BCAAAAAA` | 愛新覺羅奕訢（清恭忠親王） | [《清史稿・卷221》][1454] | [JSON](4yy_hhc_6f0_BCAAAAAA.json) |
| `BCAAAAAB` | 愛新覺羅奕詝（清文宗） | [《清史稿・卷20》][1435]、[《清史稿・卷214》][1444] | [JSON](4yy_hhc_6f0_BCAAAAAB.json) |
| `BCAAAAABA` | 愛新覺羅載淳（清穆宗） | [《清史稿・卷21》][1436]、[《清史稿・卷22》][1438]、[《清史稿・卷214》][1444] | [JSON](4yy_hhc_6f0_BCAAAAABA.json) |
| `BCAAAAAC` | 愛新覺羅奕譞（清醇賢親王） | [《清史稿・卷23》][1439] | [JSON](4yy_hhc_6f0_BCAAAAAC.json) |
| `BCAAAAACA` | 愛新覺羅載湉（清德宗） | [《清史稿・卷23》][1439]、[《清史稿・卷24》][1441]、[《清史稿・卷214》][1444] | [JSON](4yy_hhc_6f0_BCAAAAACA.json) |
| `BCAAAB` | 愛新覺羅永璇（清儀慎親王） | [《清史稿・卷221》][1454] | [JSON](4yy_hhc_6f0_BCAAAB.json) |
| `BCAAAC` | 愛新覺羅永璘（清慶僖親王） | [《清史稿・卷221》][1454] | [JSON](4yy_hhc_6f0_BCAAAC.json) |
| `C` | 愛新覺羅代善（清禮烈親王） | [《清史稿・卷216》][1447] | [JSON](4yy_hhc_6f0_C.json) |
| `CA` | 愛新覺羅薩哈璘（清穎毅親王） | [《清史稿・卷216》][1447] | [JSON](4yy_hhc_6f0_CA.json) |
| `CAA` | 愛新覺羅勒克德渾（清順承恭惠郡王） | [《清史稿・卷216》][1447] | [JSON](4yy_hhc_6f0_CAA.json) |
| `CB` | 愛新覺羅滿達海（清巽簡親王） | [《清史稿・卷216》][1447] | [JSON](4yy_hhc_6f0_CB.json) |
| `D` | 愛新覺羅多爾袞（清睿忠親王） | [《清史稿・卷218》][1449] | [JSON](4yy_hhc_6f0_D.json) |

</details>

<details><summary><code>505_n4y_p39</code> 秦開（匈奴列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 秦開 | [《史記・匈奴列傳》][1737] | [JSON](505_n4y_p39.json) |
| `*A` | 秦舞陽 | [《史記・刺客列傳》][1713] | [JSON](505_n4y_p39_%2AA.json) |

</details>

<details><summary><code>50h_gqe_1p1</code> 具（魯獻公）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 具（魯獻公） | [《史記・魯周公世家》][1660] | [JSON](50h_gqe_1p1.json) |
| `A` | 濞（魯真公） | [《史記・魯周公世家》][1660]、[《史記・三代世表》][2337] | [JSON](50h_gqe_1p1_A.json) |

</details>

<details><summary><code>519_boo_6xm</code> 紀太后弟（齊悼惠王世家未名者）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 紀太后弟（齊悼惠王世家未名者） | [《史記・齊悼惠王世家》][1679] | [JSON](519_boo_6xm.json) |
| `A` | 紀氏女 | [《史記・齊悼惠王世家》][1679] | [JSON](519_boo_6xm_A.json) |

</details>

<details><summary><code>51f_895_62d</code> 劉放（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉放 | [《晉書・衞瓘 張華》][322]、[《晉書・王沈 荀顗 荀勖 馮紞》][329]、[《三國志・諸夏侯曹傳》][1464] | [JSON](51f_895_62d.json) |
| `A` | 劉氏〔張華妻〕 | [《晉書・衞瓘 張華》][322] | [JSON](51f_895_62d_A.json) |

</details>

<details><summary><code>535_712_929</code> 蔡克（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蔡克 | [《晉書・陸機 陸雲》][381] | [JSON](535_712_929.json) |
| `A` | 蔡謨 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][620] | [JSON](535_712_929_A.json) |

</details>

<details><summary><code>55a_u1m_otk</code> 徐聿之（徐孝嗣父）（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 徐聿之（徐孝嗣父） | [《南齊書・徐孝嗣 沈文季》][1087] | [JSON](55a_u1m_otk.json) |
| `A` | 徐孝嗣 | [《南齊書・徐孝嗣 沈文季》][1087] | [JSON](55a_u1m_otk_A.json) |
| `AA` | 徐緄（徐孝嗣子） | [《梁書・皇后》][791]、[《南史・后妃下》][1213]、[《南史・劉穆之　徐羨之　傅亮　檀道濟》][1221]、[《南史・劉穆之　徐羨之　傅亮　檀道濟》][1222] | [JSON](55a_u1m_otk_AA.json) |
| `AAA` | 徐昭佩（梁湘東王妃） | [《梁書・太宗十一王 世祖二子》][894]、[《南史・后妃下》][1213] | [JSON](55a_u1m_otk_AAA.json) |
| `AAB` | 徐君蒨（字懷簡，徐緄子） | [《南史・劉穆之　徐羨之　傅亮　檀道濟》][1221] | [JSON](55a_u1m_otk_AAB.json) |
| `AB` | 徐氏（徐孝嗣女，蕭寶玄舊妃） | [《南齊書・文二王 明七王》][1131] | [JSON](55a_u1m_otk_AB.json) |

</details>

<details><summary><code>56f_8f7_e9f</code> 杜畿（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 杜畿 | [《晉書・羊祜 杜預》][319]、[《三國志・二荀賈傳》][1466]、[《三國志・任蘇杜鄭倉傳》][1475]、[《宋書・謝莊 王景文》][2072] | [JSON](56f_8f7_e9f.json) |
| `A` | 杜恕 | [《晉書・羊祜 杜預》][319]、[《三國志・任蘇杜鄭倉傳》][1475] | [JSON](56f_8f7_e9f_A.json) |
| `AA` | 杜預 | [《後漢書・吳延史盧趙列傳》][216] | [JSON](56f_8f7_e9f_AA.json) |
| `AAA` | 杜尹 | [《晉書・邵續 李矩 段匹磾 魏浚 郭默》][496] | [JSON](56f_8f7_e9f_AAA.json) |
| `AAB` | 杜錫〔太子舍人〕 | [《晉書・羊祜 杜預》][319] | [JSON](56f_8f7_e9f_AAB.json) |
| `AABA` | 杜乂 | [《晉書・后妃下》][312]、[《晉書・羊祜 杜預》][319]、[《晉書・庾亮》][604]、[《晉書・外戚》][650]、[《晉書・外戚》][652] | [JSON](56f_8f7_e9f_AABA.json) |
| `AABAA` | 杜陵陽 | [《晉書・后妃下》][312]、[《晉書・外戚》][652] | [JSON](56f_8f7_e9f_AABAA.json) |

</details>

<details><summary><code>573_104_0c1</code> 李崇（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李崇 | [《魏書・刁雍 王慧龍 韓延之 袁式》][2190] | [JSON](573_104_0c1.json) |
| `A` | 李世哲 | [《魏書・刁雍 王慧龍 韓延之 袁式》][2190] | [JSON](573_104_0c1_A.json) |
| `B` | 青肫〔李崇子〕 | [《魏書・刁雍 王慧龍 韓延之 袁式》][2190] | [JSON](573_104_0c1_B.json) |

</details>

<details><summary><code>592_gk9_2zw</code> 丁覽（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 丁覽 | [《三國志・虞陸張駱陸吾朱傳》][1598] | [JSON](592_gk9_2zw.json) |
| `A` | 丁固 | [《三國志・虞陸張駱陸吾朱傳》][1598] | [JSON](592_gk9_2zw_A.json) |
| `AA` | 丁彌 | [《三國志・虞陸張駱陸吾朱傳》][1591]、[《三國志・虞陸張駱陸吾朱傳》][1598] | [JSON](592_gk9_2zw_AA.json) |
| `AAA` | 丁潭 | [《晉書・孔愉 丁潭 陶回》][633]、[《世說新語・品藻》][1801] | [JSON](592_gk9_2zw_AAA.json) |

</details>

<details><summary><code>59d_72d_924</code> 王雅（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王雅 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][614] | [JSON](59d_72d_924.json) |
| `A` | 王准之（東海，王雅子） | [《梁書・王僧孺 張率 劉孝綽 王筠》][868]、[《南史・江淹　任昉　王僧孺》][1408]、[《南史・江淹　任昉　王僧孺》][1409] | [JSON](59d_72d_924_A.json) |
| `AA` | 王延年（王僧孺父） | [《南史・江淹　任昉　王僧孺》][1408]、[《南史・江淹　任昉　王僧孺》][1409] | [JSON](59d_72d_924_AA.json) |
| `AAA` | 王僧孺 | [《南史・江淹　任昉　王僧孺》][1409] | [JSON](59d_72d_924_AAA.json) |

</details>

<details><summary><code>59p_dir_tdq</code> 檀祗（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 檀祗 | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1939] | [JSON](59p_dir_tdq.json) |
| `A` | 檀獻（檀祗子） | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1934]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1936] | [JSON](59p_dir_tdq_A.json) |
| `B` | 檀朗（檀祗次子） | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1934]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1935] | [JSON](59p_dir_tdq_B.json) |
| `BA` | 檀宣明（檀朗子） | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1934]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1937] | [JSON](59p_dir_tdq_BA.json) |
| `BAA` | 檀逸（檀宣明子） | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1934]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1938] | [JSON](59p_dir_tdq_BAA.json) |

</details>

<details><summary><code>5bo_dxd_69k</code> 冉雍父（弟子列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 冉雍父 | [《史記・仲尼弟子列傳》][1694] | [JSON](5bo_dxd_69k.json) |
| `A` | 冉雍 | [《史記・仲尼弟子列傳》][1694] | [JSON](5bo_dxd_69k_A.json) |

</details>

<details><summary><code>5cs_x81_qgm</code> 范稚〔范汪父〕（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 范稚〔范汪父〕 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][611] | [JSON](5cs_x81_qgm.json) |
| `A` | 范汪 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][611] | [JSON](5cs_x81_qgm_A.json) |
| `AA` | 范蓋（范汪女，王坦之妻） | [《世說新語・方正》][1779] | [JSON](5cs_x81_qgm_AA.json) |
| `AB` | 范康〔范汪長子〕 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][611] | [JSON](5cs_x81_qgm_AB.json) |
| `AC` | 范寧 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][609] | [JSON](5cs_x81_qgm_AC.json) |
| `ACA` | 范泰 | [《宋書・趙倫之 王懿 張邵》][1908]、[《宋書・范泰 王准之 王韶之 荀伯子》][2026] | [JSON](5cs_x81_qgm_ACA.json) |

</details>

<details><summary><code>5if_pf6_zos</code> 郭解父（未名）（游俠列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 郭解父（未名） | [《史記・游俠列傳》][1751] | [JSON](5if_pf6_zos.json) |
| `A` | 郭解 | [《史記・游俠列傳》][1751] | [JSON](5if_pf6_zos_A.json) |

</details>

<details><summary><code>5jr_om9_0wt</code> 劉輿（又名方，劉繇父）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉輿（又名方，劉繇父） | [《三國志・劉繇太史慈士燮傳》][1512] | [JSON](5jr_om9_0wt.json) |
| `A` | 劉繇 | [《三國志・劉繇太史慈士燮傳》][1512] | [JSON](5jr_om9_0wt_A.json) |
| `AA` | 劉基〔吳大司農〕 | [《三國志・劉繇太史慈士燮傳》][1512] | [JSON](5jr_om9_0wt_AA.json) |
| `AAA` | 劉氏（劉基女，孫霸所納） | [《三國志・劉繇太史慈士燮傳》][1512] | [JSON](5jr_om9_0wt_AAA.json) |

</details>

<details><summary><code>5km_89r_9jr</code> 元君（衛嗣君弟）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 元君（衛嗣君弟） | [《史記・衛康叔世家》][1664] | [JSON](5km_89r_9jr.json) |
| `A` | 衛君角 | [《史記・衛康叔世家》][1664] | [JSON](5km_89r_9jr_A.json) |

</details>

<details><summary><code>5kp_hvw_rko</code> 朱昭之（朱謙之父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 朱昭之（朱謙之父） | [《南齊書・孝義》][1154] | [JSON](5kp_hvw_rko.json) |
| `A` | 朱謙之（字處光） | [《南齊書・孝義》][1154] | [JSON](5kp_hvw_rko_A.json) |

</details>

<details><summary><code>5pw_05i_uhv</code> 平（本文燕昭王）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 平（本文燕昭王） | [《史記・樂毅列傳》][1707] | [JSON](5pw_05i_uhv.json) |
| `A` | 惠王（燕昭王子） | [《史記・樂毅列傳》][1707] | [JSON](5pw_05i_uhv_A.json) |

</details>

<details><summary><code>5ql_hfz_086</code> 房叔安（字子仁）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 房叔安（字子仁） | [《南史・王鎮惡　朱齡石　毛脩之　傅弘之　朱脩之　王玄謨》][1225]、[《南史・王鎮惡　朱齡石　毛脩之　傅弘之　朱脩之　王玄謨》][1227] | [JSON](5ql_hfz_086.json) |
| `A` | 房長瑜（房叔安子） | [《南齊書・王奐 從弟繢 張沖》][1115]、[《南史・王鎮惡　朱齡石　毛脩之　傅弘之　朱脩之　王玄謨》][1223]、[《南史・王鎮惡　朱齡石　毛脩之　傅弘之　朱脩之　王玄謨》][1224] | [JSON](5ql_hfz_086_A.json) |

</details>

<details><summary><code>5rm_iwc_x07</code> 傅僧祐（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 傅僧祐 | [《南齊書・良政》][1145]、[《宋書・良吏》][2095] | [JSON](5rm_iwc_x07.json) |
| `A` | 傅琰（字季珪，北地靈州人） | [《南齊書・良政》][1145] | [JSON](5rm_iwc_x07_A.json) |
| `AA` | 傅翽（傅琰子） | [《南齊書・良政》][1145] | [JSON](5rm_iwc_x07_AA.json) |

</details>

<details><summary><code>5we_446_pbb</code> 荀永（荀伯玉祖）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 荀永（荀伯玉祖） | [《南齊書・江謐 荀伯玉》][997] | [JSON](5we_446_pbb.json) |
| `A` | 荀闡之（荀伯玉父） | [《南齊書・江謐 荀伯玉》][997] | [JSON](5we_446_pbb_A.json) |
| `AA` | 荀伯玉（字弄璋） | [《南齊書・江謐 荀伯玉》][997] | [JSON](5we_446_pbb_AA.json) |

</details>

<details><summary><code>5xt_rg8_7zs</code> 項燕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 項燕 | [《史記・秦始皇本紀》][1650]、[《史記・六國年表》][2339] | [JSON](5xt_rg8_7zs.json) |
| `A` | 項梁 | [《史記・項羽本紀》][1651] | [JSON](5xt_rg8_7zs_A.json) |

</details>

<details><summary><code>5ye_fwj_neh</code> 陳文帝蒨（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陳文帝蒨 | [《陳書・列傳第十一: 王沖 王通 袁敬》][83] | [JSON](5ye_fwj_neh.json) |
| `A` | 陳伯山（鄱陽王） | [《陳書・列傳第二十二: 世祖九王 高宗二十九王 後主諸子》][111] | [JSON](5ye_fwj_neh_A.json) |
| `B` | 陳伯信（衡陽王） | [《陳書・列傳第八: 衡陽獻王昌 南康愍王曇朗》][77]、[《陳書・列傳第二十二: 世祖九王 高宗二十九王 後主諸子》][111] | [JSON](5ye_fwj_neh_B.json) |
| `C` | 陳伯智（永陽王） | [《陳書・列傳第二十二: 世祖九王 高宗二十九王 後主諸子》][111] | [JSON](5ye_fwj_neh_C.json) |
| `D` | 陳伯茂（字鬱之，始興王） | [《陳書・列傳第二十二: 世祖九王 高宗二十九王 後主諸子》][109] | [JSON](5ye_fwj_neh_D.json) |
| `E` | 富陽公主（陳文帝女、柳盼妻） | [《陳書・皇后》][62]、[《南史・柳元景》][1366] | [JSON](5ye_fwj_neh_E.json) |

</details>

<details><summary><code>603_131_11e</code> 楊駿（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 楊駿 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][452]、[《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][443] | [JSON](603_131_11e.json) |
| `A` | 楊芷〔武悼楊皇后〕 | [《晉書・后妃上》][308] | [JSON](603_131_11e_A.json) |
| `B` | 楊駿女〔欲妻王衍，未名〕 | [《晉書・山濤 王戎 郭舒 樂廣》][340] | [JSON](603_131_11e_B.json) |
| `C` | 瓚妻〔楊駿女〕 | [《晉書・陳騫 裴秀》][321] | [JSON](603_131_11e_C.json) |

</details>

<details><summary><code>61q_ogq_ueq</code> 陸凱〔吳相〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陸凱〔吳相〕 | [《三國志・潘濬陸凱傳》][1619] | [JSON](61q_ogq_ueq.json) |
| `A` | 陸禕〔吳相陸凱子〕 | [《三國志・潘濬陸凱傳》][1619] | [JSON](61q_ogq_ueq_A.json) |

</details>

<details><summary><code>61u_i12_xpn</code> 彭蕩仲（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 彭蕩仲 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][457] | [JSON](61u_i12_xpn.json) |
| `A` | 夫護 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][457] | [JSON](61u_i12_xpn_A.json) |

</details>

<details><summary><code>62o_3do_q72</code> 游幼（游明根父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 游幼（游明根父） | [《魏書・游明根 劉芳》][2196] | [JSON](62o_3do_q72.json) |
| `A` | 游明根（字志遠） | [《魏書・游明根 劉芳》][2196] | [JSON](62o_3do_q72_A.json) |

</details>

<details><summary><code>65k_kwu_jae</code> 朱厚熜（明世宗）（10 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 朱厚熜（明世宗） | [《明史・本紀第十七 世宗一》][918]、[《明史・本紀第十九 穆宗》][919] | [JSON](65k_kwu_jae.json) |
| `A` | 朱載垕（明穆宗） | [《明史・本紀第十九 穆宗》][919]、[《明史・本紀第二十 神宗一》][920] | [JSON](65k_kwu_jae_A.json) |
| `AA` | 朱翊鈞（明神宗） | [《明史・諸王五》][929] | [JSON](65k_kwu_jae_AA.json) |
| `AAA` | 朱常洵（福恭王） | [《明史・諸王五》][929] | [JSON](65k_kwu_jae_AAA.json) |
| `AAAA` | 朱由崧（福王） | [《明史・諸王五》][929]、[《南疆繹史勘本・卷1》][930] | [JSON](65k_kwu_jae_AAAA.json) |
| `AAB` | 朱常瀛（桂端王） | [《明史・諸王五》][929] | [JSON](65k_kwu_jae_AAB.json) |
| `AABA` | 朱由榔（桂王） | [《明史・諸王五》][929]、[《南疆繹史勘本・卷4》][931] | [JSON](65k_kwu_jae_AABA.json) |
| `AAC` | 朱常洛（明光宗） | [《明史・本紀第二十一 神宗二 光宗》][921]、[《明史・本紀第二十二 熹宗》][922]、[《明史・本紀第二十三 莊烈帝一》][923] | [JSON](65k_kwu_jae_AAC.json) |
| `AACA` | 朱由檢（明思宗） | [《明史・本紀第二十三 莊烈帝一》][923]、[《明史・后妃二》][925] | [JSON](65k_kwu_jae_AACA.json) |
| `AACB` | 朱由校（明熹宗） | [《明史・本紀第二十二 熹宗》][922]、[《明史・后妃二》][925] | [JSON](65k_kwu_jae_AACB.json) |

</details>

<details><summary><code>66s_0vl_bfb</code> 甘昌（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 甘昌 | [《晉書・應詹 甘卓 卞壼 劉超 鍾雅》][581] | [JSON](66s_0vl_bfb.json) |
| `A` | 甘卓 | [《晉書・郤詵 阮种 華譚》][365] | [JSON](66s_0vl_bfb_A.json) |

</details>

<details><summary><code>67b_2b2_4b8</code> 衛瓘（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 衛瓘 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][445] | [JSON](67b_2b2_4b8.json) |
| `A` | 衛瓘未名子〔楷女夫〕 | [《晉書・陳騫 裴秀》][321] | [JSON](67b_2b2_4b8_A.json) |
| `B` | 衛庭〔衛瓘子〕 | [《晉書・愍懷太子》][373] | [JSON](67b_2b2_4b8_B.json) |

</details>

<details><summary><code>696_456_df6</code> 荀曇（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 荀曇 | [《三國志・二荀賈傳》][1466] | [JSON](696_456_df6.json) |
| `A` | 荀彞 | [《三國志・二荀賈傳》][1466] | [JSON](696_456_df6_A.json) |
| `AA` | 荀攸 | [《三國志・二荀賈傳》][1466] | [JSON](696_456_df6_AA.json) |
| `AA*A` | 荀彪 | [《三國志・二荀賈傳》][1466] | [JSON](696_456_df6_AA%2AA.json) |
| `AAA` | 荀緝 | [《三國志・二荀賈傳》][1466] | [JSON](696_456_df6_AAA.json) |
| `AAB` | 荀適 | [《三國志・二荀賈傳》][1466] | [JSON](696_456_df6_AAB.json) |

</details>

<details><summary><code>69x_se2_859</code> 邴吉（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 邴吉 | [《史記・張丞相列傳》][1723] | [JSON](69x_se2_859.json) |
| `A` | 邴顯 | [《史記・張丞相列傳》][1723] | [JSON](69x_se2_859_A.json) |

</details>

<details><summary><code>6bn_yfc_lzi</code> 田叔（梁孝王世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 田叔 | [《史記・田叔列傳》][1731] | [JSON](6bn_yfc_lzi.json) |
| `A` | 田仁 | [《史記・田叔列傳》][1731] | [JSON](6bn_yfc_lzi_A.json) |

</details>

<details><summary><code>6bo_qfq_pl9</code> 到彥之（10 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 到彥之 | [《宋書・謝晦》][1889]、[《宋書・謝晦》][1890] | [JSON](6bo_qfq_pl9.json) |
| `A` | 到仲度（到彥之少子） | [《南史・王懿　到彥之　垣護之　張興世》][1337] | [JSON](6bo_qfq_pl9_A.json) |
| `AA` | 到撝（到仲度子，字茂謙） | [《南史・王懿　到彥之　垣護之　張興世》][1337] | [JSON](6bo_qfq_pl9_AA.json) |
| `AAA` | 到沆（字茂瀣） | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][830] | [JSON](6bo_qfq_pl9_AAA.json) |
| `AB` | 到坦（到洽、到溉父） | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][830]、[《南史・王懿　到彥之　垣護之　張興世》][1337] | [JSON](6bo_qfq_pl9_AB.json) |
| `ABA` | 到沼（到溉、到洽兄） | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][830] | [JSON](6bo_qfq_pl9_ABA.json) |
| `ABB` | 到溉（梁書卷四十作漑，字茂灌） | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][830] | [JSON](6bo_qfq_pl9_ABB.json) |
| `ABC` | 到洽 | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][830] | [JSON](6bo_qfq_pl9_ABC.json) |
| `ABCA` | 到仲舉（陳尚書僕射，字德言） | [《陳書・列傳第十四: 到仲舉 韓子高 華皎》][94] | [JSON](6bo_qfq_pl9_ABCA.json) |
| `ABCB` | 到伯淮（到洽子） | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][830] | [JSON](6bo_qfq_pl9_ABCB.json) |

</details>

<details><summary><code>6bz_2xv_ow3</code> 張紘（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張紘 | [《三國志・張嚴程闞薛傳》][1562] | [JSON](6bz_2xv_ow3.json) |
| `A` | 張靖 | [《三國志・張嚴程闞薛傳》][1562] | [JSON](6bz_2xv_ow3_A.json) |
| `B` | 張玄〔張紘子、張尚父〕 | [《三國志・張嚴程闞薛傳》][1562] | [JSON](6bz_2xv_ow3_B.json) |
| `BA` | 張尚〔張玄子、吳侍郎〕 | [《三國志・張嚴程闞薛傳》][1562] | [JSON](6bz_2xv_ow3_BA.json) |

</details>

<details><summary><code>6d6_eg1_o3a</code> 王仲（外戚世家候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王仲 | [《史記・外戚世家》][1676] | [JSON](6d6_eg1_o3a.json) |
| `A` | 王太后 | [《史記・外戚世家》][1676] | [JSON](6d6_eg1_o3a_A.json) |
| `B` | 王信 | [《史記・絳侯周勃世家》][1684] | [JSON](6d6_eg1_o3a_B.json) |

</details>

<details><summary><code>6di_ywz_ju4</code> 莊伯（晉曲沃弒君記事）（13 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 莊伯（晉曲沃弒君記事） | [《史記・晉世家》][1666] | [JSON](6di_ywz_ju4.json) |
| `A` | 稱（曲沃／晉武公） | [《史記・晉世家》][1666] | [JSON](6di_ywz_ju4_A.json) |
| `AA` | 晉獻公 | [《史記・晉世家》][1666] | [JSON](6di_ywz_ju4_AA.json) |
| `AAA` | 晉文公 | [《史記・晉世家》][1666] | [JSON](6di_ywz_ju4_AAA.json) |
| `AAAA` | 伯鯈（重耳子） | [《史記・晉世家》][1666] | [JSON](6di_ywz_ju4_AAAA.json) |
| `AAAB` | 叔劉（重耳子） | [《史記・晉世家》][1666] | [JSON](6di_ywz_ju4_AAAB.json) |
| `AAAC` | 黑臀（晉成公） | [《史記・晉世家》][1666] | [JSON](6di_ywz_ju4_AAAC.json) |
| `AAAD` | 晉襄公 | [《史記・晉世家》][1666] | [JSON](6di_ywz_ju4_AAAD.json) |
| `AAADA` | 捷（晉襄公少子桓叔） | [《史記・晉世家》][1666] | [JSON](6di_ywz_ju4_AAADA.json) |
| `AAADAA` | 談（惠伯） | [《史記・晉世家》][1666] | [JSON](6di_ywz_ju4_AAADAA.json) |
| `AAADAAA` | 晉悼公 | [《史記・晉世家》][1666] | [JSON](6di_ywz_ju4_AAADAAA.json) |
| `AAB` | 申生 | [《史記・晉世家》][1666] | [JSON](6di_ywz_ju4_AAB.json) |
| `AAC` | 奚齊 | [《史記・晉世家》][1666] | [JSON](6di_ywz_ju4_AAC.json) |

</details>

<details><summary><code>6f6_d1e_11a</code> 道素（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 道素 | [《晉書・王沈 荀顗 荀勖 馮紞》][329] | [JSON](6f6_d1e_11a.json) |
| `A` | 崇之 | [《晉書・王沈 荀顗 荀勖 馮紞》][329] | [JSON](6f6_d1e_11a_A.json) |

</details>

<details><summary><code>6fg_r6l_5a5</code> 嵇康（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 嵇康 | [《晉書・忠義》][644] | [JSON](6fg_r6l_5a5.json) |
| `A` | 嵇紹 | [《晉書・忠義》][644] | [JSON](6fg_r6l_5a5_A.json) |
| `AA` | 嵇軫 | [《晉書・忠義》][644] | [JSON](6fg_r6l_5a5_AA.json) |

</details>

<details><summary><code>6fs_tis_zoa</code> 褚湛之（字休玄，褚淵、褚澄父）（8 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 褚湛之（字休玄，褚淵、褚澄父） | [《南史・褚裕之》][1349]、[《宋書・庾悅 王誕 謝景仁 袁湛 褚叔度》][2011] | [JSON](6fs_tis_zoa.json) |
| `A` | 褚澄（褚湛之子，吳郡太守） | [《南史・后妃上》][1171]、[《南史・后妃上》][1172]、[《南史・王誕　王華　王惠　王彧》][1314] | [JSON](6fs_tis_zoa_A.json) |
| `AA` | 褚令璩（齊東昏侯皇后） | [《南齊書・皇后》][959]、[《南齊書・皇后》][958]、[《南史・后妃上》][1171]、[《南史・后妃上》][1172] | [JSON](6fs_tis_zoa_AA.json) |
| `B` | 褚淵 | [《南齊書・徐孝嗣 沈文季》][1085] | [JSON](6fs_tis_zoa_B.json) |
| `BA` | 褚蓁 | [《梁書・王規 劉瑴 宗懍 王承 褚翔 蕭介 從父兄洽 褚球 劉孺 弟覽 遵 劉潛 弟孝勝 孝威 孝先 殷芸 蕭幾》][879]、[《南齊書・武十七王》][1044]、[《南史・齊武帝諸子　文惠諸子　明帝諸子》][1370] | [JSON](6fs_tis_zoa_BA.json) |
| `BAA` | 褚向（字景政） | [《梁書・王規 劉瑴 宗懍 王承 褚翔 蕭介 從父兄洽 褚球 劉孺 弟覽 遵 劉潛 弟孝勝 孝威 孝先 殷芸 蕭幾》][879] | [JSON](6fs_tis_zoa_BAA.json) |
| `BAAA` | 褚翔 | [《梁書・王規 劉瑴 宗懍 王承 褚翔 蕭介 從父兄洽 褚球 劉孺 弟覽 遵 劉潛 弟孝勝 孝威 孝先 殷芸 蕭幾》][879] | [JSON](6fs_tis_zoa_BAAA.json) |
| `BB` | 褚氏（謝𤅢妻） | [《南齊書・江斆 何昌㝢 謝𤅢 王思遠》][1083] | [JSON](6fs_tis_zoa_BB.json) |

</details>

<details><summary><code>6g3_rjt_xlw</code> 李琰之（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李琰之 | [《北史・長孫嵩 長孫道生 長孫肥》][22]、[《周書・列傳第18 長孫儉 長孫紹遠 弟澄 兄子兕 斛斯徵》][2283] | [JSON](6g3_rjt_xlw.json) |
| `A` | 李氏〔澄妻〕 | [《北史・長孫嵩 長孫道生 長孫肥》][22]、[《周書・列傳第18 長孫儉 長孫紹遠 弟澄 兄子兕 斛斯徵》][2283] | [JSON](6g3_rjt_xlw_A.json) |

</details>

<details><summary><code>6gk_db9_l6w</code> 博爾濟吉特莽古思（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 博爾濟吉特莽古思 | [《清史稿・卷214》][1444] | [JSON](6gk_db9_l6w.json) |
| `A` | 博爾濟吉特氏（清孝端文皇后） | [《清史稿・卷214》][1444] | [JSON](6gk_db9_l6w_A.json) |

</details>

<details><summary><code>6hu_bgv_ghf</code> 愛新覺羅永蕃（輔國將軍）（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 愛新覺羅永蕃（輔國將軍） | [《清史稿・卷219》][1450]、[《清史稿》卷164（宗支表格選錄）][2353] | [JSON](6hu_bgv_ghf.json) |
| `A` | 愛新覺羅綿護（莊親王） | [《清史稿・卷219》][1450] | [JSON](6hu_bgv_ghf_A.json) |
| `B` | 愛新覺羅綿譁（莊親王） | [《清史稿・卷219》][1450]、[《清史稿》卷164（宗支表格選錄）][2353] | [JSON](6hu_bgv_ghf_B.json) |
| `BA` | 愛新覺羅奕仁（莊親王） | [《清史稿・卷219》][1450]、[《清史稿》卷164（宗支表格選錄）][2353] | [JSON](6hu_bgv_ghf_BA.json) |
| `BAA` | 愛新覺羅載勳（莊親王） | [《清史稿・卷24》][1440]、[《清史稿・卷219》][1450] | [JSON](6hu_bgv_ghf_BAA.json) |
| `BAB` | 愛新覺羅載功（莊親王） | [《清史稿・卷24》][1440]、[《清史稿・卷219》][1450]、[《清史稿》卷164（宗支表格選錄）][2353] | [JSON](6hu_bgv_ghf_BAB.json) |

</details>

<details><summary><code>6i2_3jw_38a</code> 何瑀兄（何亮父，未名）（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 何瑀兄（何亮父，未名） | — | [JSON](6i2_3jw_38a.json) |
| `A` | 何亮（何瑀兄子） | [《宋書・后妃》][1877] | [JSON](6i2_3jw_38a_A.json) |
| `B` | 何恢（何亮弟） | [《宋書・后妃》][1877] | [JSON](6i2_3jw_38a_B.json) |
| `C` | 何誕（何恢弟，司徒右長史） | [《宋書・后妃》][1877] | [JSON](6i2_3jw_38a_C.json) |
| `D` | 何衍（何瑀兄子） | [《南史・后妃上》][1177]、[《宋書・后妃》][1877] | [JSON](6i2_3jw_38a_D.json) |

</details>

<details><summary><code>6k9_dku_2e4</code> 孫俊〔孫桓弟、字叔英〕（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫俊〔孫桓弟、字叔英〕 | [《三國志・宗室傳》][1531] | [JSON](6k9_dku_2e4.json) |
| `A` | 孫慎〔孫俊少子〕 | [《三國志・宗室傳》][1531] | [JSON](6k9_dku_2e4_A.json) |
| `AA` | 孫丞〔字顯世、孫慎子〕 | [《晉書・陸機 陸雲》][382]、[《三國志・宗室傳》][1531] | [JSON](6k9_dku_2e4_AA.json) |
| `B` | 孫建〔孫俊長子〕 | [《三國志・宗室傳》][1531] | [JSON](6k9_dku_2e4_B.json) |

</details>

<details><summary><code>6ks_x4x_dbf</code> 臧荼（外戚世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 臧荼 | [《史記・外戚世家》][1676] | [JSON](6ks_x4x_dbf.json) |
| `*A` | 臧兒 | [《史記・外戚世家》][1676] | [JSON](6ks_x4x_dbf_%2AA.json) |

</details>

<details><summary><code>6lr_zci_i0j</code> 郗鑒（10 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 郗鑒 | [《晉書・溫嶠 郗鑒》][549] | [JSON](6lr_zci_i0j.json) |
| `A` | 郗璿 | [《世說新語・雅量》][1783] | [JSON](6lr_zci_i0j_A.json) |
| `B` | 郗曇 | [《晉書・溫嶠 郗鑒》][552]、[《晉書・溫嶠 郗鑒》][551] | [JSON](6lr_zci_i0j_B.json) |
| `BA` | 郗道茂 | [《世說新語・德行》][1763] | [JSON](6lr_zci_i0j_BA.json) |
| `BB` | 郗恢 | [《晉書・溫嶠 郗鑒》][552] | [JSON](6lr_zci_i0j_BB.json) |
| `BBA` | 郗循 | [《晉書・溫嶠 郗鑒》][552] | [JSON](6lr_zci_i0j_BBA.json) |
| `C` | 郗愔 | [《晉書・溫嶠 郗鑒》][548] | [JSON](6lr_zci_i0j_C.json) |
| `CA` | 郗融 | [《晉書・溫嶠 郗鑒》][554]、[《晉書・溫嶠 郗鑒》][553] | [JSON](6lr_zci_i0j_CA.json) |
| `CB` | 郗沖 | [《晉書・溫嶠 郗鑒》][554]、[《晉書・溫嶠 郗鑒》][553] | [JSON](6lr_zci_i0j_CB.json) |
| `CC` | 郗超 | [《晉書・溫嶠 郗鑒》][548] | [JSON](6lr_zci_i0j_CC.json) |

</details>

<details><summary><code>6nu_h6f_w7t</code> 范慎〔吳太尉〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 范慎〔吳太尉〕 | [《三國志・吳主五子傳》][1606] | [JSON](6nu_h6f_w7t.json) |
| `A` | 范耀 | [《三國志・吳主五子傳》][1606] | [JSON](6nu_h6f_w7t_A.json) |

</details>

<details><summary><code>6oy_t19_ywe</code> 秦惠王（蘇秦列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 秦惠王 | [《史記・蘇秦列傳》][1696] | [JSON](6oy_t19_ywe.json) |
| `A` | 秦惠王女 | [《史記・蘇秦列傳》][1696] | [JSON](6oy_t19_ywe_A.json) |

</details>

<details><summary><code>6v4_bi8_w0w</code> 周峻（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 周峻 | [《三國志・周瑜魯肅呂蒙傳》][1567] | [JSON](6v4_bi8_w0w.json) |
| `A` | 周護 | [《三國志・周瑜魯肅呂蒙傳》][1567] | [JSON](6v4_bi8_w0w_A.json) |

</details>

<details><summary><code>6wx_fr3_b2e</code> 滿（陳胡公）（8 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 滿（陳胡公） | [《史記・陳杞世家》][1663] | [JSON](6wx_fr3_b2e.json) |
| `A` | 犀侯（陳申公） | [《史記・陳杞世家》][1663] | [JSON](6wx_fr3_b2e_A.json) |
| `AA` | 突（陳孝公） | [《史記・陳杞世家》][1663] | [JSON](6wx_fr3_b2e_AA.json) |
| `AAA` | 圉戎（陳慎公） | [《史記・陳杞世家》][1663] | [JSON](6wx_fr3_b2e_AAA.json) |
| `AAAA` | 寧（陳幽公） | [《史記・陳杞世家》][1663] | [JSON](6wx_fr3_b2e_AAAA.json) |
| `AAAAA` | 孝（陳釐公） | [《史記・陳杞世家》][1663] | [JSON](6wx_fr3_b2e_AAAAA.json) |
| `AAAAAA` | 靈（陳武公） | [《史記・陳杞世家》][1663] | [JSON](6wx_fr3_b2e_AAAAAA.json) |
| `AAAAAAA` | 說（陳夷公） | [《史記・陳杞世家》][1663] | [JSON](6wx_fr3_b2e_AAAAAAA.json) |

</details>

<details><summary><code>6x6_8n3_2xj</code> 張俶父〔會稽山陰縣卒〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張俶父〔會稽山陰縣卒〕 | [《三國志・三嗣主傳》][1506] | [JSON](6x6_8n3_2xj.json) |
| `A` | 張俶〔騶子、司直中郎將〕 | [《三國志・三嗣主傳》][1506] | [JSON](6x6_8n3_2xj_A.json) |

</details>

<details><summary><code>70o_j6h_wpc</code> 鄭旻（鄭萬頃父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 鄭旻（鄭萬頃父） | [《陳書・列傳第八: 衡陽獻王昌 南康愍王曇朗》][79] | [JSON](70o_j6h_wpc.json) |
| `A` | 鄭萬頃（豐州刺史） | [《陳書・列傳第八: 衡陽獻王昌 南康愍王曇朗》][77] | [JSON](70o_j6h_wpc_A.json) |

</details>

<details><summary><code>711_85a_dc8</code> 惠宣（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 惠宣 | [《南齊書・王融 謝朓》][1108]、[《南齊書・王融 謝朓》][1107]、[《南史・謝晦　謝裕　謝方明　謝靈運》][1238]、[《南史・王弘》][1261]、[《宋書・張茂度 庾登之 謝方明 江夷》][2018] | [JSON](711_85a_dc8.json) |
| `A` | 謝惠宣女（王融母） | — | [JSON](711_85a_dc8_A.json) |

</details>

<details><summary><code>719_b25_cc3</code> 庾深之（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 庾深之 | [《南齊書・虞玩之 劉休 沈沖 庾杲之 王諶》][1014] | [JSON](719_b25_cc3.json) |
| `A` | 庾粲 | [《南齊書・虞玩之 劉休 沈沖 庾杲之 王諶》][1014] | [JSON](719_b25_cc3_A.json) |
| `AA` | 庾杲之 | [《南齊書・虞玩之 劉休 沈沖 庾杲之 王諶》][1014] | [JSON](719_b25_cc3_AA.json) |

</details>

<details><summary><code>72h_bvx_bj5</code> 張光〔字景武、梁州刺史〕（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張光〔字景武、梁州刺史〕 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][412] | [JSON](72h_bvx_bj5.json) |
| `A` | 張邁〔張光子、權領州事〕 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][412] | [JSON](72h_bvx_bj5_A.json) |
| `B` | 張援〔張光子、中流矢死〕 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][412] | [JSON](72h_bvx_bj5_B.json) |
| `C` | 張炅〔張光子、太宰掾〕 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][412] | [JSON](72h_bvx_bj5_C.json) |

</details>

<details><summary><code>735_5aa_87e</code> 郭逸（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 郭逸 | [《魏書・崔浩》][2188] | [JSON](735_5aa_87e.json) |
| `A` | 郭逸先嫁之女〔崔浩前妻，未名〕 | [《魏書・崔浩》][2188] | [JSON](735_5aa_87e_A.json) |
| `B` | 郭逸少女〔崔浩繼妻，未名〕 | [《魏書・崔浩》][2188] | [JSON](735_5aa_87e_B.json) |

</details>

<details><summary><code>75i_e5v_71m</code> 高飛雀（12 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 高飛雀 | [《舊唐書・列傳第十五: 高士廉 長孫無忌》][721] | [JSON](75i_e5v_71m.json) |
| `A` | 高岳 | [《舊唐書・列傳第十五: 高士廉 長孫無忌》][721] | [JSON](75i_e5v_71m_A.json) |
| `AA` | 高勵〔字敬德〕 | [《舊唐書・后妃上》][711]、[《舊唐書・列傳第十五: 高士廉 長孫無忌》][721]、[《舊唐書・列傳第十五: 高士廉 長孫無忌》][723] | [JSON](75i_e5v_71m_AA.json) |
| `AAA` | 高儉 | [《舊唐書・列傳第十五: 高士廉 長孫無忌》][721] | [JSON](75i_e5v_71m_AAA.json) |
| `AAAA` | 高履行 | [《舊唐書・列傳第十五: 高士廉 長孫無忌》][721] | [JSON](75i_e5v_71m_AAAA.json) |
| `AAAB` | 高至行 | [《舊唐書・列傳第十五: 高士廉 長孫無忌》][721] | [JSON](75i_e5v_71m_AAAB.json) |
| `AAAC` | 高純行 | [《舊唐書・列傳第十五: 高士廉 長孫無忌》][721] | [JSON](75i_e5v_71m_AAAC.json) |
| `AAAD` | 高真行 | [《舊唐書・列傳第十五: 高士廉 長孫無忌》][721] | [JSON](75i_e5v_71m_AAAD.json) |
| `AAADA` | 高岐 | [《舊唐書・列傳第十五: 高士廉 長孫無忌》][721] | [JSON](75i_e5v_71m_AAADA.json) |
| `AAAE` | 高審行 | [《舊唐書・列傳第十五: 高士廉 長孫無忌》][721] | [JSON](75i_e5v_71m_AAAE.json) |
| `AAAF` | 高慎行 | [《舊唐書・列傳第十五: 高士廉 長孫無忌》][721] | [JSON](75i_e5v_71m_AAAF.json) |
| `AAB` | 高氏 | [《舊唐書・后妃上》][711]、[《舊唐書・列傳第十五: 高士廉 長孫無忌》][723] | [JSON](75i_e5v_71m_AAB.json) |

</details>

<details><summary><code>761_6ot_9wz</code> 管仲父（管晏列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 管仲父 | [《史記・管晏列傳》][1689] | [JSON](761_6ot_9wz.json) |
| `A` | 管仲 | [《史記・齊太公世家》][1659] | [JSON](761_6ot_9wz_A.json) |

</details>

<details><summary><code>766_5dq_zws</code> 朱家（季布欒布列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 朱家 | [《史記・季布欒布列傳》][1727] | [JSON](766_5dq_zws.json) |
| `A` | 朱家子未名 | [《史記・季布欒布列傳》][1727] | [JSON](766_5dq_zws_A.json) |

</details>

<details><summary><code>77h_id3_a0i</code> 陸邵（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陸邵 | [《南齊書・劉瓛 弟璡 陸澄》][1026]、[《南史・陸澄　陸慧曉　陸杲》][1384] | [JSON](77h_id3_a0i.json) |
| `A` | 陸瑗 | [《南齊書・劉瓛 弟璡 陸澄》][1026]、[《南史・陸澄　陸慧曉　陸杲》][1384] | [JSON](77h_id3_a0i_A.json) |
| `AA` | 陸澄 | [《南齊書・褚淵 淵弟澄 徐嗣 王儉》][980]、[《南史・王曇首》][1277] | [JSON](77h_id3_a0i_AA.json) |

</details>

<details><summary><code>77n_qzq_xi3</code> 石鑒〔西晉太尉，字林伯〕（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 石鑒〔西晉太尉，字林伯〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][354] | [JSON](77n_qzq_xi3.json) |
| `A` | 石尠〔城陽簡侯，字處約〕 | [《晉城陽簡侯石尠墓誌・節錄》][136] | [JSON](77n_qzq_xi3_A.json) |
| `AA` | 石定〔字庶公〕 | [《處士石定墓誌・節錄》][135] | [JSON](77n_qzq_xi3_AA.json) |
| `AB` | 石邁〔字庶昆〕 | [《晉城陽簡侯石尠墓誌・節錄》][136] | [JSON](77n_qzq_xi3_AB.json) |
| `AC` | 石恭〔石尠庶子〕 | [《晉城陽簡侯石尠墓誌・節錄》][136] | [JSON](77n_qzq_xi3_AC.json) |
| `AD` | 石氏〔字令脩〕 | [《晉城陽簡侯石尠墓誌・節錄》][136] | [JSON](77n_qzq_xi3_AD.json) |
| `B` | 石陋〔光祿勳，行司徒說穎者〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][354] | [JSON](77n_qzq_xi3_B.json) |

</details>

<details><summary><code>78u_8ii_bnr</code> 專諸（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 專諸 | [《史記・刺客列傳》][1713] | [JSON](78u_8ii_bnr.json) |
| `A` | 專諸子（本卷未名） | [《史記・吳太伯世家》][1658]、[《史記・刺客列傳》][1713] | [JSON](78u_8ii_bnr_A.json) |

</details>

<details><summary><code>796_nkw_0jz</code> 張蒼父未名（張丞相列傳候選）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張蒼父未名 | [《史記・張丞相列傳》][1723] | [JSON](796_nkw_0jz.json) |
| `A` | 張蒼 | [《史記・張丞相列傳》][1723] | [JSON](796_nkw_0jz_A.json) |
| `AA` | 張蒼子未名（康侯） | [《史記・張丞相列傳》][1723] | [JSON](796_nkw_0jz_AA.json) |
| `AAA` | 張類 | [《史記・張丞相列傳》][1723] | [JSON](796_nkw_0jz_AAA.json) |

</details>

<details><summary><code>7a0_95e_c4a</code> 王敬則（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王敬則 | [《南齊書・王融 謝朓》][1109] | [JSON](7a0_95e_c4a.json) |
| `A` | 王敬則女（謝朓妻，未名） | — | [JSON](7a0_95e_c4a_A.json) |

</details>

<details><summary><code>7ad_718_47c</code> 王慧龍（8 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王慧龍 | [《魏書・刁雍 王慧龍 韓延之 袁式》][2190] | [JSON](7ad_718_47c.json) |
| `A` | 王寶興 | [《魏書・刁雍 王慧龍 韓延之 袁式》][2190] | [JSON](7ad_718_47c_A.json) |
| `AA` | 王瓊 | [《魏書・刁雍 王慧龍 韓延之 袁式》][2190] | [JSON](7ad_718_47c_AA.json) |
| `AAA` | 王遵業 | [《魏書・刁雍 王慧龍 韓延之 袁式》][2190] | [JSON](7ad_718_47c_AAA.json) |
| `AAAA` | 王松年 | [《魏書・刁雍 王慧龍 韓延之 袁式》][2190] | [JSON](7ad_718_47c_AAAA.json) |
| `AAB` | 王瓊長女〔入嬪，未名〕 | [《魏書・刁雍 王慧龍 韓延之 袁式》][2190] | [JSON](7ad_718_47c_AAB.json) |
| `AAC` | 王瓊女〔盧道亮妻，未名〕 | [《魏書・刁雍 王慧龍 韓延之 袁式》][2190] | [JSON](7ad_718_47c_AAC.json) |
| `B` | 王慧龍女〔未名〕 | [《魏書・刁雍 王慧龍 韓延之 袁式》][2190] | [JSON](7ad_718_47c_B.json) |

</details>

<details><summary><code>7b8_yo5_plt</code> 愛新覺羅經訥亨（輔國公）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 愛新覺羅經訥亨（輔國公） | [《清史稿・卷215》][1445]、[《清史稿》卷161（宗支表格選錄）][2351] | [JSON](7b8_yo5_plt.json) |
| `A` | 愛新覺羅伊豐額（輔國公） | [《清史稿・卷215》][1445]、[《清史稿》卷161（宗支表格選錄）][2351] | [JSON](7b8_yo5_plt_A.json) |

</details>

<details><summary><code>7b9_110_008</code> 韋端（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 韋端 | [《三國志・二荀賈傳》][1466] | [JSON](7b9_110_008.json) |
| `A` | 韋康 | [《三國志・二荀賈傳》][1466] | [JSON](7b9_110_008_A.json) |

</details>

<details><summary><code>7du_pfa_2s5</code> 蹇叔（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蹇叔 | [《史記・秦本紀》][1649] | [JSON](7du_pfa_2s5.json) |
| `A` | 西乞術 | [《史記・秦本紀》][1649]、[《史記・晉世家》][1666] | [JSON](7du_pfa_2s5_A.json) |
| `B` | 白乙丙 | [《史記・秦本紀》][1649]、[《史記・晉世家》][1666] | [JSON](7du_pfa_2s5_B.json) |

</details>

<details><summary><code>7dv_lqp_y4z</code> 靳歙（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 靳歙 | [《漢書・樊酈滕灌傅靳周傳》][167] | [JSON](7dv_lqp_y4z.json) |
| `A` | 靳亭 | [《史記・高祖功臣侯者年表》][2342] | [JSON](7dv_lqp_y4z_A.json) |

</details>

<details><summary><code>7e1_yne_hy7</code> 胡遵（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 胡遵 | [《三國志・諸葛滕二孫濮陽傳》][1637] | [JSON](7e1_yne_hy7.json) |
| `A` | 胡奮 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][403] | [JSON](7e1_yne_hy7_A.json) |
| `AA` | 胡芳〔武帝貴嬪〕 | [《晉書・后妃上》][309] | [JSON](7e1_yne_hy7_AA.json) |
| `AB` | 胡奮子〔南陽王友、未名〕 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][403] | [JSON](7e1_yne_hy7_AB.json) |
| `AC` | 胡奮女〔晉武帝貴人、未名〕 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][403] | [JSON](7e1_yne_hy7_AC.json) |

</details>

<details><summary><code>7hw_8jq_c1e</code> 楊暉〔鈞祖，弘農簡公原記〕（11 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 楊暉〔鈞祖，弘農簡公原記〕 | [《魏書・楊播》][2199] | [JSON](7hw_8jq_c1e.json) |
| `A` | 楊恩〔鈞父〕 | [《魏書・楊播》][2199]、[《周書・列傳第14 周惠達 馮景 楊寬 兄穆 儉 柳慶 子機》][2280] | [JSON](7hw_8jq_c1e_A.json) |
| `AA` | 楊鈞〔恒州刺史〕 | [《魏書・楊播》][2199] | [JSON](7hw_8jq_c1e_AA.json) |
| `AAA` | 楊暄〔鈞長子〕 | [《魏書・楊播》][2199] | [JSON](7hw_8jq_c1e_AAA.json) |
| `AAAA` | 楊敷（楊素父） | [《隋書・列傳第13 楊素》][2135] | [JSON](7hw_8jq_c1e_AAAA.json) |
| `AAAAA` | 楊素（字處道） | [《隋書・列傳第13 楊素》][2135] | [JSON](7hw_8jq_c1e_AAAAA.json) |
| `AAB` | 楊穆〔暄弟〕 | [《魏書・楊播》][2199] | [JSON](7hw_8jq_c1e_AAB.json) |
| `AAC` | 楊儉〔穆弟〕 | [《魏書・楊播》][2199] | [JSON](7hw_8jq_c1e_AAC.json) |
| `AAD` | 楊寬〔儉弟〕 | [《周書・列傳第14 周惠達 馮景 楊寬 兄穆 儉 柳慶 子機》][2280] | [JSON](7hw_8jq_c1e_AAD.json) |
| `AADA` | 楊文紀 | [《隋書・列傳第13 楊素》][2134] | [JSON](7hw_8jq_c1e_AADA.json) |
| `AADB` | 楊文思 | [《隋書・列傳第13 楊素》][2134] | [JSON](7hw_8jq_c1e_AADB.json) |

</details>

<details><summary><code>7lm_4jq_psv</code> 富察李荣保（察哈爾總管）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 富察李荣保（察哈爾總管） | [《清史稿・卷214》][1444] | [JSON](7lm_4jq_psv.json) |
| `A` | 富察氏（清孝賢純皇后） | [《清史稿・卷214》][1444] | [JSON](7lm_4jq_psv_A.json) |

</details>

<details><summary><code>7mz_d13_9ka</code> 田氏（外戚世家候選）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 田氏 | [《史記・外戚世家》][1676] | [JSON](7mz_d13_9ka.json) |
| `A` | 田蚡 | [《史記・魏其武安列傳》][1734] | [JSON](7mz_d13_9ka_A.json) |
| `AA` | 恬（田蚡子） | [《史記・魏其武安列傳》][1734] | [JSON](7mz_d13_9ka_AA.json) |
| `B` | 勝 | [《史記・外戚世家》][1676]、[《史記・魏其武安列傳》][1734] | [JSON](7mz_d13_9ka_B.json) |

</details>

<details><summary><code>7ol_joe_gw6</code> 陶基〔陶璜父、吳交州刺史〕（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陶基〔陶璜父、吳交州刺史〕 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][409] | [JSON](7ol_joe_gw6.json) |
| `A` | 陶璜〔字世英、交州刺史〕 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][409] | [JSON](7ol_joe_gw6_A.json) |
| `AA` | 陶融〔陶璜子、受孫皓書〕 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][409] | [JSON](7ol_joe_gw6_AA.json) |
| `AB` | 陶威〔陶璜子、蒼梧太守〕 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][409] | [JSON](7ol_joe_gw6_AB.json) |

</details>

<details><summary><code>7r6_k52_qji</code> 王仁（194 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王仁 | [《晉書・王祥 鄭沖 何曾 石苞》][318] | [JSON](7r6_k52_qji.json) |
| `A` | 王融 | [《晉書・王祥 鄭沖 何曾 石苞》][318]、[《世說新語・德行》][1758] | [JSON](7r6_k52_qji_A.json) |
| `AA` | 王祥 | [《晉書・王祥 鄭沖 何曾 石苞》][318] | [JSON](7r6_k52_qji_AA.json) |
| `AAA` | 王肇 | [《晉書・王祥 鄭沖 何曾 石苞》][318] | [JSON](7r6_k52_qji_AAA.json) |
| `AAAA` | 王俊 | [《晉書・王祥 鄭沖 何曾 石苞》][318]、[《晉書・劉琨 祖逖》][487] | [JSON](7r6_k52_qji_AAAA.json) |
| `AAAAA` | 王遐 | [《晉書・王祥 鄭沖 何曾 石苞》][318]、[《晉書・劉隗 刁協 戴若思 周顗》][566] | [JSON](7r6_k52_qji_AAAAA.json) |
| `AAB` | 王夏 | [《晉書・王祥 鄭沖 何曾 石苞》][318] | [JSON](7r6_k52_qji_AAB.json) |
| `AAC` | 王馥 | [《晉書・王祥 鄭沖 何曾 石苞》][318] | [JSON](7r6_k52_qji_AAC.json) |
| `AACA` | 王根 | [《晉書・王祥 鄭沖 何曾 石苞》][318] | [JSON](7r6_k52_qji_AACA.json) |
| `AAD` | 王烈 | [《晉書・王祥 鄭沖 何曾 石苞》][318] | [JSON](7r6_k52_qji_AAD.json) |
| `AAE` | 王芬 | [《晉書・王祥 鄭沖 何曾 石苞》][318] | [JSON](7r6_k52_qji_AAE.json) |
| `AB` | 王覽 | [《晉書・王祥 鄭沖 何曾 石苞》][318] | [JSON](7r6_k52_qji_AB.json) |
| `ABA` | 王裁 | [《晉書・王祥 鄭沖 何曾 石苞》][318] | [JSON](7r6_k52_qji_ABA.json) |
| `ABAA` | 王導 | [《晉書・王導》][531] | [JSON](7r6_k52_qji_ABAA.json) |
| `ABAAA` | 王洽 | [《晉書・王導》][531] | [JSON](7r6_k52_qji_ABAAA.json) |
| `ABAAAA` | 王珣 | [《晉書・王導》][531] | [JSON](7r6_k52_qji_ABAAAA.json) |
| `ABAAAAA` | 王弘 | [《宋書・劉穆之 王弘》][1888] | [JSON](7r6_k52_qji_ABAAAAA.json) |
| `ABAAAAAA` | 王錫 | [《宋書・王僧達 顏竣》][2051] | [JSON](7r6_k52_qji_ABAAAAAA.json) |
| `ABAAAAAAA` | 王僧亮 | [《南史・王弘》][1265] | [JSON](7r6_k52_qji_ABAAAAAAA.json) |
| `ABAAAAAAB` | 王僧衍 | [《陳書・列傳第十一: 王沖 王通 袁敬》][83]、[《南史・王弘》][1256]、[《南史・王弘》][1265] | [JSON](7r6_k52_qji_ABAAAAAAB.json) |
| `ABAAAAAABA` | 王茂璋 | [《南史・王弘》][1256] | [JSON](7r6_k52_qji_ABAAAAAABA.json) |
| `ABAAAAAABAA` | 王沖〔字長深〕 | [《陳書・列傳第十一: 王沖 王通 袁敬》][83] | [JSON](7r6_k52_qji_ABAAAAAABAA.json) |
| `ABAAAAAABAAA` | 王瑒 | [《陳書・列傳第十七: 沈君理 王瑒 陸繕》][101] | [JSON](7r6_k52_qji_ABAAAAAABAAA.json) |
| `ABAAAAAABAAB` | 王瑜〔陳使齊者〕 | [《陳書・列傳第十七: 沈君理 王瑒 陸繕》][102]、[《南史・王弘》][1267] | [JSON](7r6_k52_qji_ABAAAAAABAAB.json) |
| `ABAAAAAAC` | 王氏（王錫女，沈文季妻） | [《南齊書・徐孝嗣 沈文季》][1085] | [JSON](7r6_k52_qji_ABAAAAAAC.json) |
| `ABAAAAAB` | 王僧達 | [《宋書・王僧達 顏竣》][2051] | [JSON](7r6_k52_qji_ABAAAAAB.json) |
| `ABAAAAABA` | 王道琰 | [《南齊書・王融 謝朓》][1108]、[《南齊書・王融 謝朓》][1107]、[《南史・王弘》][1257]、[《宋書・王僧達 顏竣》][2051] | [JSON](7r6_k52_qji_ABAAAAABA.json) |
| `ABAAAAABAA` | 王融（南齊） | [《南齊書・王融 謝朓》][1108]、[《南齊書・王融 謝朓》][1107] | [JSON](7r6_k52_qji_ABAAAAABAA.json) |
| `ABAAAAB` | 王虞 | [《南史・王弘》][1258] | [JSON](7r6_k52_qji_ABAAAAB.json) |
| `ABAAAABA` | 王深 | [《南史・王弘》][1258] | [JSON](7r6_k52_qji_ABAAAABA.json) |
| `ABAAAAC` | 王柳 | [《南史・王弘》][1258]、[《南史・王弘》][1269]、[《宋書・劉穆之 王弘》][1888] | [JSON](7r6_k52_qji_ABAAAAC.json) |
| `ABAAAACA` | 王猷（字世倫） | [《南史・王弘》][1269] | [JSON](7r6_k52_qji_ABAAAACA.json) |
| `ABAAAACAA` | 王瞻 | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][821]、[《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][820] | [JSON](7r6_k52_qji_ABAAAACAA.json) |
| `ABAAAACAAA` | 王長玄 | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][821]、[《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][820]、[《南史・王弘》][1269] | [JSON](7r6_k52_qji_ABAAAACAAA.json) |
| `ABAAAAD` | 王孺 | [《南史・王弘》][1258]、[《宋書・劉穆之 王弘》][1888] | [JSON](7r6_k52_qji_ABAAAAD.json) |
| `ABAAAADA` | 王微 | [《宋書・羊欣 張敷 王微》][2031] | [JSON](7r6_k52_qji_ABAAAADA.json) |
| `ABAAAAE` | 王曇首 | [《宋書・王華 王曇首 殷景仁 沈演之》][2034] | [JSON](7r6_k52_qji_ABAAAAE.json) |
| `ABAAAAEA` | 王僧綽 | [《宋書・徐湛之 江湛 王僧綽》][2045] | [JSON](7r6_k52_qji_ABAAAAEA.json) |
| `ABAAAAEAA` | 王儉 | [《南史・王曇首》][1277] | [JSON](7r6_k52_qji_ABAAAAEAA.json) |
| `ABAAAAEAA*A` | 王蕣華〔齊和帝皇后〕 | [《南齊書・皇后》][976]、[《南齊書・皇后》][975]、[《南史・后妃上》][1192]、[《南史・后妃上》][1193] | [JSON](7r6_k52_qji_ABAAAAEAA%2AA.json) |
| `ABAAAAEAAA` | 王騫 | [《南史・王曇首》][1278] | [JSON](7r6_k52_qji_ABAAAAEAAA.json) |
| `ABAAAAEAAAA` | 王規 | [《南史・王曇首》][1274] | [JSON](7r6_k52_qji_ABAAAAEAAAA.json) |
| `ABAAAAEAAAAA` | 王褒 | [《舊唐書・列傳第三十九: 狄仁傑 王方慶 姚璹》][758]、[《梁書・王規 劉瑴 宗懍 王承 褚翔 蕭介 從父兄洽 褚球 劉孺 弟覽 遵 劉潛 弟孝勝 孝威 孝先 殷芸 蕭幾》][877]、[《周書・列傳第33 王襃 庾信》][2292] | [JSON](7r6_k52_qji_ABAAAAEAAAAA.json) |
| `ABAAAAEAAAAAA` | 王鼒 | [《舊唐書・列傳第三十九: 狄仁傑 王方慶 姚璹》][758]、[《周書・列傳第33 王襃 庾信》][2292] | [JSON](7r6_k52_qji_ABAAAAEAAAAAA.json) |
| `ABAAAAEAAAAAAA` | 王弘直 | [《舊唐書・列傳第三十九: 狄仁傑 王方慶 姚璹》][758]、[《新唐書・王綝　韋思謙　陸元方　王及善　李日知　杜景佺　李懷遠》][2250] | [JSON](7r6_k52_qji_ABAAAAEAAAAAAA.json) |
| `ABAAAAEAAAAAAAA` | 王方慶 | [《舊唐書・列傳第三十九: 狄仁傑 王方慶 姚璹》][758]、[《新唐書・王綝　韋思謙　陸元方　王及善　李日知　杜景佺　李懷遠》][2250] | [JSON](7r6_k52_qji_ABAAAAEAAAAAAAA.json) |
| `ABAAAAEAAAAAAAAA` | 王光輔 | [《舊唐書・列傳第三十九: 狄仁傑 王方慶 姚璹》][758] | [JSON](7r6_k52_qji_ABAAAAEAAAAAAAAA.json) |
| `ABAAAAEAAAAAAAAB` | 王晙 | [《舊唐書・列傳第三十九: 狄仁傑 王方慶 姚璹》][758] | [JSON](7r6_k52_qji_ABAAAAEAAAAAAAAB.json) |
| `ABAAAAEAAAB` | 王靈賓（梁簡文帝皇后） | [《梁書・皇后》][788]、[《南史・后妃下》][1211] | [JSON](7r6_k52_qji_ABAAAAEAAAB.json) |
| `ABAAAAEAAB` | 王暕（字思晦） | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][816] | [JSON](7r6_k52_qji_ABAAAAEAAB.json) |
| `ABAAAAEAABA` | 王承（字安期，王暕子） | [《南史・王曇首》][1272] | [JSON](7r6_k52_qji_ABAAAAEAABA.json) |
| `ABAAAAEAABB` | 王幼（王承弟） | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][816]、[《南史・王曇首》][1272]、[《南史・王曇首》][1276] | [JSON](7r6_k52_qji_ABAAAAEAABB.json) |
| `ABAAAAEAABC` | 王訓（字懷範） | [《南史・王曇首》][1285] | [JSON](7r6_k52_qji_ABAAAAEAABC.json) |
| `ABAAAAEAABD` | 王訏（王暕子） | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][816] | [JSON](7r6_k52_qji_ABAAAAEAABD.json) |
| `ABAAAAEAAC` | 王儉女（隨郡王子隆妃） | — | [JSON](7r6_k52_qji_ABAAAAEAAC.json) |
| `ABAAAAEAB` | 王遜 | [《南齊書・褚淵 淵弟澄 徐嗣 王儉》][980]、[《南史・王曇首》][1277] | [JSON](7r6_k52_qji_ABAAAAEAB.json) |
| `ABAAAAEB` | 王僧虔 | [《南齊書・王僧虔 張緒》][1012] | [JSON](7r6_k52_qji_ABAAAAEB.json) |
| `ABAAAAEBA` | 王慈 | [《南史・王曇首》][1273] | [JSON](7r6_k52_qji_ABAAAAEBA.json) |
| `ABAAAAEBAA` | 王泰（字仲通） | [《南史・王曇首》][1282] | [JSON](7r6_k52_qji_ABAAAAEBAA.json) |
| `ABAAAAEBAAA` | 王廓（王泰子） | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][818]、[《南史・王曇首》][1282] | [JSON](7r6_k52_qji_ABAAAAEBAAA.json) |
| `ABAAAAEBAB` | 王觀（王慈子） | [《南齊書・王秀之 王慈 蔡約 陸慧曉 顧憲之 蕭惠基》][1103]、[《南史・王曇首》][1273] | [JSON](7r6_k52_qji_ABAAAAEBAB.json) |
| `ABAAAAEBAC` | 王慈女（江夏王鋒妃） | [《南齊書・王秀之 王慈 蔡約 陸慧曉 顧憲之 蕭惠基》][1103]、[《南齊書・文學》][1140] | [JSON](7r6_k52_qji_ABAAAAEBAC.json) |
| `ABAAAAEBAD` | 王韶明〔齊海陵王妃〕 | [《南齊書・皇后》][974]、[《南齊書・皇后》][973]、[《南史・后妃上》][1190]、[《南史・后妃上》][1191] | [JSON](7r6_k52_qji_ABAAAAEBAD.json) |
| `ABAAAAEBB` | 王寂 | [《南齊書・王僧虔 張緒》][1012] | [JSON](7r6_k52_qji_ABAAAAEBB.json) |
| `ABAAAAEBC` | 王志 | [《南史・王曇首》][1290] | [JSON](7r6_k52_qji_ABAAAAEBC.json) |
| `ABAAAAEBCA` | 王緝 | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][823]、[《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][822]、[《南史・王曇首》][1290]、[《南史・王曇首》][1289] | [JSON](7r6_k52_qji_ABAAAAEBCA.json) |
| `ABAAAAEBCB` | 王休 | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][823]、[《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][822]、[《南史・王曇首》][1290]、[《南史・王曇首》][1289] | [JSON](7r6_k52_qji_ABAAAAEBCB.json) |
| `ABAAAAEBCC` | 王諲 | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][823]、[《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][822]、[《南史・謝晦　謝裕　謝方明　謝靈運》][1249]、[《南史・王曇首》][1290]、[《南史・王曇首》][1289] | [JSON](7r6_k52_qji_ABAAAAEBCC.json) |
| `ABAAAAEBCD` | 王操 | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][823]、[《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][822]、[《南史・王曇首》][1290]、[《南史・王曇首》][1289] | [JSON](7r6_k52_qji_ABAAAAEBCD.json) |
| `ABAAAAEBCE` | 王素 | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][823]、[《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][822]、[《南史・王曇首》][1290]、[《南史・王曇首》][1289] | [JSON](7r6_k52_qji_ABAAAAEBCE.json) |
| `ABAAAAEBD` | 王彬（字思文） | [《南史・王曇首》][1271] | [JSON](7r6_k52_qji_ABAAAAEBD.json) |
| `ABAAAB` | 王瑉 | [《晉書・王導》][531] | [JSON](7r6_k52_qji_ABAAAB.json) |
| `ABAAABA` | 王朗（王瑉子） | [《晉書・王導》][531] | [JSON](7r6_k52_qji_ABAAABA.json) |
| `ABAAABB` | 王練 | [《宋書・劉穆之 王弘》][1888] | [JSON](7r6_k52_qji_ABAAABB.json) |
| `ABAAABBA` | 王釗 | [《宋書・劉穆之 王弘》][1888] | [JSON](7r6_k52_qji_ABAAABBA.json) |
| `ABAAB` | 王悅 | [《晉書・王導》][531] | [JSON](7r6_k52_qji_ABAAB.json) |
| `ABAAC` | 王恬 | [《晉書・王導》][531] | [JSON](7r6_k52_qji_ABAAC.json) |
| `ABAACA` | 王琨 | [《世說新語・排調》][1822] | [JSON](7r6_k52_qji_ABAACA.json) |
| `ABAACAA` | 王嘏 | [《南史・王誕　王華　王惠　王彧》][1293]、[《南史・王誕　王華　王惠　王彧》][1292] | [JSON](7r6_k52_qji_ABAACAA.json) |
| `ABAACAAA` | 王恢（王嘏子） | [《晉書・王導》][531]、[《南史・王誕　王華　王惠　王彧》][1293]、[《南史・王誕　王華　王惠　王彧》][1292] | [JSON](7r6_k52_qji_ABAACAAA.json) |
| `ABAACAAB` | 王偃（字子游，王嘏子） | [《南史・王誕　王華　王惠　王彧》][1293]、[《南史・王誕　王華　王惠　王彧》][1292] | [JSON](7r6_k52_qji_ABAACAAB.json) |
| `ABAACAABA` | 王憲嫄（孝武文穆王皇后） | [《南史・后妃上》][1194]、[《南史・后妃上》][1195] | [JSON](7r6_k52_qji_ABAACAABA.json) |
| `ABAACAABB` | 王藻（王偃長子） | [《南史・王誕　王華　王惠　王彧》][1315]、[《宋書・后妃》][1882] | [JSON](7r6_k52_qji_ABAACAABB.json) |
| `ABAACAABC` | 王懋（字昌業，王藻弟） | [《南史・王誕　王華　王惠　王彧》][1312] | [JSON](7r6_k52_qji_ABAACAABC.json) |
| `ABAACAABCA` | 王瑩（字奉光，王懋子） | [《南史・王誕　王華　王惠　王彧》][1312] | [JSON](7r6_k52_qji_ABAACAABCA.json) |
| `ABAACAABCAA` | 王實（王瑩少子） | [《南史・王誕　王華　王惠　王彧》][1312] | [JSON](7r6_k52_qji_ABAACAABCAA.json) |
| `ABAACAABD` | 王攸（王懋弟） | [《南史・王誕　王華　王惠　王彧》][1303] | [JSON](7r6_k52_qji_ABAACAABD.json) |
| `ABAACAABDA` | 王亮（字奉叔，王攸子） | [《南史・王誕　王華　王惠　王彧》][1303] | [JSON](7r6_k52_qji_ABAACAABDA.json) |
| `ABAACAABE` | 王臻（王攸弟） | [《宋書・后妃》][1882] | [JSON](7r6_k52_qji_ABAACAABE.json) |
| `ABAACAB` | 王誕〔張邵早年府主〕 | [《宋書・庾悅 王誕 謝景仁 袁湛 褚叔度》][2013] | [JSON](7r6_k52_qji_ABAACAB.json) |
| `ABAACABA` | 王詡（王誕子） | [《南史・王誕　王華　王惠　王彧》][1293]、[《南史・王誕　王華　王惠　王彧》][1292]、[《宋書・庾悅 王誕 謝景仁 袁湛 褚叔度》][2013] | [JSON](7r6_k52_qji_ABAACABA.json) |
| `ABAAD` | 王協 | [《晉書・王導》][531] | [JSON](7r6_k52_qji_ABAAD.json) |
| `ABAAE` | 王邵 | [《晉書・王導》][531] | [JSON](7r6_k52_qji_ABAAE.json) |
| `ABAAEA` | 王謐 | [《晉書・王導》][531] | [JSON](7r6_k52_qji_ABAAEA.json) |
| `ABAAEA*A` | 王履（王謐孫，王球兄子） | [《南史・王誕　王華　王惠　王彧》][1307] | [JSON](7r6_k52_qji_ABAAEA%2AA.json) |
| `ABAAEAA` | 王瓘 | [《晉書・王導》][531] | [JSON](7r6_k52_qji_ABAAEAA.json) |
| `ABAAEAB` | 王球 | [《南史・王誕　王華　王惠　王彧》][1307] | [JSON](7r6_k52_qji_ABAAEAB.json) |
| `ABAAEAC` | 王琇 | [《晉書・王導》][531] | [JSON](7r6_k52_qji_ABAAEAC.json) |
| `ABAAED` | 王穆（王劭子） | [《晉書・王導》][531] | [JSON](7r6_k52_qji_ABAAED.json) |
| `ABAAEDA` | 王簡 | [《晉書・王導》][531] | [JSON](7r6_k52_qji_ABAAEDA.json) |
| `ABAAEDB` | 王智 | [《南史・王誕　王華　王惠　王彧》][1313] | [JSON](7r6_k52_qji_ABAAEDB.json) |
| `ABAAEDC` | 王超 | [《晉書・王導》][531] | [JSON](7r6_k52_qji_ABAAEDC.json) |
| `ABAAEE` | 王默（王劭子） | [《晉書・王導》][531] | [JSON](7r6_k52_qji_ABAAEE.json) |
| `ABAAEEA` | 王鑒（王默子） | [《南史・王誕　王華　王惠　王彧》][1301] | [JSON](7r6_k52_qji_ABAAEEA.json) |
| `ABAAEEB` | 王惠 | [《南史・王誕　王華　王惠　王彧》][1301] | [JSON](7r6_k52_qji_ABAAEEB.json) |
| `ABAAEF` | 王恢（王劭子） | [《晉書・王導》][531] | [JSON](7r6_k52_qji_ABAAEF.json) |
| `ABAAF` | 王薈 | [《晉書・王導》][531] | [JSON](7r6_k52_qji_ABAAF.json) |
| `ABAAFA` | 王廞 | [《宋書・王華 王曇首 殷景仁 沈演之》][2034] | [JSON](7r6_k52_qji_ABAAFA.json) |
| `ABAAFAA` | 王泰 | [《晉書・王導》][531]、[《南史・王誕　王華　王惠　王彧》][1298]、[《宋書・王華 王曇首 殷景仁 沈演之》][2034]、[《宋書・王華 王曇首 殷景仁 沈演之》][2035] | [JSON](7r6_k52_qji_ABAAFAA.json) |
| `ABAAFAB` | 王華 | [《宋書・王華 王曇首 殷景仁 沈演之》][2034] | [JSON](7r6_k52_qji_ABAAFAB.json) |
| `ABAAFABA` | 王嗣 | [《宋書・徐湛之 江湛 王僧綽》][2045] | [JSON](7r6_k52_qji_ABAAFABA.json) |
| `ABAAFABAA` | 王長 | [《南齊書・王琨 張岱 褚炫 何戢 王延之 阮韜》][1003]、[《南史・王誕　王華　王惠　王彧》][1302]、[《宋書・王華 王曇首 殷景仁 沈演之》][2034]、[《宋書・王華 王曇首 殷景仁 沈演之》][2035] | [JSON](7r6_k52_qji_ABAAFABAA.json) |
| `ABAAFABAB` | 王終 | [《宋書・王華 王曇首 殷景仁 沈演之》][2034]、[《宋書・王華 王曇首 殷景仁 沈演之》][2035] | [JSON](7r6_k52_qji_ABAAFABAB.json) |
| `ABAAFAC` | 王廞女 | [《宋書・王華 王曇首 殷景仁 沈演之》][2034]、[《宋書・王華 王曇首 殷景仁 沈演之》][2035] | [JSON](7r6_k52_qji_ABAAFAC.json) |
| `ABAAFB` | 王懌 | [《南史・王誕　王華　王惠　王彧》][1302] | [JSON](7r6_k52_qji_ABAAFB.json) |
| `ABAAFBA` | 王琨〔王懌子〕 | [《南史・王誕　王華　王惠　王彧》][1302] | [JSON](7r6_k52_qji_ABAAFBA.json) |
| `ABAB` | 王穎 | [《世說新語・品藻》][1804] | [JSON](7r6_k52_qji_ABAB.json) |
| `ABAC` | 王敞 | [《世說新語・品藻》][1804] | [JSON](7r6_k52_qji_ABAC.json) |
| `ABB` | 王基 | [《晉書・王祥 鄭沖 何曾 石苞》][318] | [JSON](7r6_k52_qji_ABB.json) |
| `ABBA` | 王敦 | [《晉書・叛臣一》][671] | [JSON](7r6_k52_qji_ABBA.json) |
| `ABC` | 王會 | [《晉書・王祥 鄭沖 何曾 石苞》][318] | [JSON](7r6_k52_qji_ABC.json) |
| `ABCA` | 王舒 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][626] | [JSON](7r6_k52_qji_ABCA.json) |
| `ABCAA` | 王晏之 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][626] | [JSON](7r6_k52_qji_ABCAA.json) |
| `ABCAAA` | 王崐之 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][626] | [JSON](7r6_k52_qji_ABCAAA.json) |
| `ABCAAAA` | 王陋之 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][626] | [JSON](7r6_k52_qji_ABCAAAA.json) |
| `ABCAB` | 王允之 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][626] | [JSON](7r6_k52_qji_ABCAB.json) |
| `ABCABA` | 王晞之 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][626] | [JSON](7r6_k52_qji_ABCABA.json) |
| `ABCABAA` | 王肇之 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][626] | [JSON](7r6_k52_qji_ABCABAA.json) |
| `ABD` | 王正 | [《晉書・王祥 鄭沖 何曾 石苞》][318] | [JSON](7r6_k52_qji_ABD.json) |
| `ABDA` | 王廙 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][631] | [JSON](7r6_k52_qji_ABDA.json) |
| `ABDAA` | 王頤之 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][631] | [JSON](7r6_k52_qji_ABDAA.json) |
| `ABDAB` | 王胡之 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][631] | [JSON](7r6_k52_qji_ABDAB.json) |
| `ABDABA` | 王茂之 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][631]、[《南史・范泰　荀伯子　徐廣　鄭鮮之　裴松之　何承天》][1358]、[《宋書・鄭鮮之 裴松之 何承天》][2037]、[《宋書・王敬弘 何尚之》][2041]、[《宋書・王敬弘 何尚之》][2040] | [JSON](7r6_k52_qji_ABDABA.json) |
| `ABDABAA` | 王敬弘 | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1336] | [JSON](7r6_k52_qji_ABDABAA.json) |
| `ABDABAAA` | 王恢之 | [《宋書・王敬弘 何尚之》][2041] | [JSON](7r6_k52_qji_ABDABAAA.json) |
| `ABDABAAB` | 王瓚之 | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1336] | [JSON](7r6_k52_qji_ABDABAAB.json) |
| `ABDABAABA` | 王秀之 | [《南齊書・王秀之 王慈 蔡約 陸慧曉 顧憲之 蕭惠基》][1106] | [JSON](7r6_k52_qji_ABDABAABA.json) |
| `ABDABAABAA` | 王峻 | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][817] | [JSON](7r6_k52_qji_ABDABAABAA.json) |
| `ABDABAABAAA` | 王琮 | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][817]、[《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1336]、[《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1321] | [JSON](7r6_k52_qji_ABDABAABAAA.json) |
| `ABDABAABAAB` | 王玩（王峻子） | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][817] | [JSON](7r6_k52_qji_ABDABAABAAB.json) |
| `ABDABAAC` | 王昇之 | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1336]、[《宋書・王敬弘 何尚之》][2041] | [JSON](7r6_k52_qji_ABDABAAC.json) |
| `ABDABAACA` | 王延之 | [《南齊書・王琨 張岱 褚炫 何戢 王延之 阮韜》][1011] | [JSON](7r6_k52_qji_ABDABAACA.json) |
| `ABDABAACAA` | 王倫之 | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1336]、[《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1335] | [JSON](7r6_k52_qji_ABDABAACAA.json) |
| `ABDABAACAAA` | 王昕（綸之子） | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1336]、[《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1335] | [JSON](7r6_k52_qji_ABDABAACAAA.json) |
| `ABDABAAD` | 王敬弘女（何述之妻，未名） | — | [JSON](7r6_k52_qji_ABDABAAD.json) |
| `ABDABAAE` | 王敬弘女（孔尚妻） | [《宋書・隱逸》][2105] | [JSON](7r6_k52_qji_ABDABAAE.json) |
| `ABDABB` | 王和之（字興道） | [《世說新語・輕詆》][1823] | [JSON](7r6_k52_qji_ABDABB.json) |
| `ABDAC` | 王耆之 | [《世說新語・賞譽》][1798] | [JSON](7r6_k52_qji_ABDAC.json) |
| `ABDACA` | 王隨之 | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1336]、[《宋書・良吏》][2097]、[《宋書・良吏》][2093] | [JSON](7r6_k52_qji_ABDACA.json) |
| `ABDACAA` | 王鎮之 | [《宋書・良吏》][2097]、[《宋書・良吏》][2093] | [JSON](7r6_k52_qji_ABDACAA.json) |
| `ABDACAAA` | 王標之 | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1336]、[《宋書・良吏》][2097]、[《宋書・良吏》][2093] | [JSON](7r6_k52_qji_ABDACAAA.json) |
| `ABDACAB` | 王弘之 | [《宋書・隱逸》][2105] | [JSON](7r6_k52_qji_ABDACAB.json) |
| `ABDACABA` | 王曇生 | [《宋書・隱逸》][2105] | [JSON](7r6_k52_qji_ABDACABA.json) |
| `ABDACABB` | 王普曜（王晏父） | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1332] | [JSON](7r6_k52_qji_ABDACABB.json) |
| `ABDACABBA` | 王詡（王晏弟） | [《南齊書・王晏 蕭諶 蕭坦之 江祏》][1068] | [JSON](7r6_k52_qji_ABDACABBA.json) |
| `ABDACABBB` | 王晏〔齊尚書令〕 | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1332] | [JSON](7r6_k52_qji_ABDACABBB.json) |
| `ABDACABBBA` | 王德元（王晏子，初名湛） | [《南齊書・王晏 蕭諶 蕭坦之 江祏》][1067]、[《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1319] | [JSON](7r6_k52_qji_ABDACABBBA.json) |
| `ABDACABBBB` | 王德和（王德元弟） | [《南齊書・王晏 蕭諶 蕭坦之 江祏》][1067] | [JSON](7r6_k52_qji_ABDACABBBB.json) |
| `ABDACABC` | 王羅雲（王思遠父） | [《古今姓氏書辯證・卷十四》][155]、[《南齊書・江斆 何昌㝢 謝𤅢 王思遠》][1081]、[《南齊書・江斆 何昌㝢 謝𤅢 王思遠》][1082]、[《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1328] | [JSON](7r6_k52_qji_ABDACABC.json) |
| `ABDACABCA` | 王思玄（王思遠長兄） | [《南齊書・江斆 何昌㝢 謝𤅢 王思遠》][1082]、[《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1328] | [JSON](7r6_k52_qji_ABDACABCA.json) |
| `ABDACABCB` | 王思微（南史作思征） | [《南齊書・江斆 何昌㝢 謝𤅢 王思遠》][1080]、[《南齊書・江斆 何昌㝢 謝𤅢 王思遠》][1082]、[《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1328] | [JSON](7r6_k52_qji_ABDACABCB.json) |
| `ABDACABCC` | 王思遠 | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1328] | [JSON](7r6_k52_qji_ABDACABCC.json) |
| `ABDAD` | 王羨之（鎮軍掾） | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1327]、[《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1326]、[《宋書・范泰 王准之 王韶之 荀伯子》][2027] | [JSON](7r6_k52_qji_ABDAD.json) |
| `ABDADA` | 王偉之（王韶之父） | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1327]、[《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1326]、[《宋書・范泰 王准之 王韶之 荀伯子》][2027] | [JSON](7r6_k52_qji_ABDADA.json) |
| `ABDADAA` | 王韶之 | [《宋書・范泰 王准之 王韶之 荀伯子》][2027] | [JSON](7r6_k52_qji_ABDADAA.json) |
| `ABDADAAA` | 王曄（王韶之子） | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1327]、[《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1326]、[《宋書・范泰 王准之 王韶之 荀伯子》][2027] | [JSON](7r6_k52_qji_ABDADAAA.json) |
| `ABDB` | 王彬 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][624] | [JSON](7r6_k52_qji_ABDB.json) |
| `ABDBA` | 王彭之 | [《世說新語・輕詆》][1824] | [JSON](7r6_k52_qji_ABDBA.json) |
| `ABDBAA` | 王建之（字榮妣） | [《王建之墓誌・全文》][138] | [JSON](7r6_k52_qji_ABDBAA.json) |
| `ABDBAAA` | 王玉龜（王建之大女） | [《劉媚子石墓誌・全文》][130]、[《王建之墓誌・全文》][138] | [JSON](7r6_k52_qji_ABDBAAA.json) |
| `ABDBAAB` | 王道末（王建之次女） | [《劉媚子石墓誌・全文》][130]、[《王建之墓誌・全文》][138] | [JSON](7r6_k52_qji_ABDBAAB.json) |
| `ABDBAAC` | 王張願（王建之小女） | [《劉媚子磚墓誌・現可釋讀部分》][129]、[《劉媚子石墓誌・全文》][130]、[《王建之墓誌・全文》][138] | [JSON](7r6_k52_qji_ABDBAAC.json) |
| `ABDBAAD` | 王紀之（字元萬） | [《劉媚子磚墓誌・現可釋讀部分》][129]、[《劉媚子石墓誌・全文》][130]、[《王建之墓誌・全文》][138] | [JSON](7r6_k52_qji_ABDBAAD.json) |
| `ABDBAB` | 王翹之（廬陵太守） | [《王建之墓誌・全文》][138] | [JSON](7r6_k52_qji_ABDBAB.json) |
| `ABDBAC` | 王朔之（王建之弟） | [《王建之墓誌・全文》][138] | [JSON](7r6_k52_qji_ABDBAC.json) |
| `ABDBB` | 王彪之 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][623] | [JSON](7r6_k52_qji_ABDBB.json) |
| `ABDBBA` | 王越之 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][623] | [JSON](7r6_k52_qji_ABDBBA.json) |
| `ABDBBB` | 王臨之 | [《宋書・范泰 王准之 王韶之 荀伯子》][2028] | [JSON](7r6_k52_qji_ABDBBB.json) |
| `ABDBBBA` | 王訥之（字永言） | [《宋書・范泰 王准之 王韶之 荀伯子》][2028] | [JSON](7r6_k52_qji_ABDBBBA.json) |
| `ABDBBBAA` | 王准之 | [《宋書・范泰 王准之 王韶之 荀伯子》][2028] | [JSON](7r6_k52_qji_ABDBBBAA.json) |
| `ABDBBBAAA` | 王興之（王准之子） | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1320]、[《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1334]、[《宋書・范泰 王准之 王韶之 荀伯子》][2028] | [JSON](7r6_k52_qji_ABDBBBAAA.json) |
| `ABDBBBAAAA` | 王進之（王輿之子） | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1320] | [JSON](7r6_k52_qji_ABDBBBAAAA.json) |
| `ABDBBBAAAAA` | 王清（王進之子，中廬公） | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1323] | [JSON](7r6_k52_qji_ABDBBBAAAAA.json) |
| `ABDBBBAAAAAA` | 王猛（字世雄，本名勇） | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1322] | [JSON](7r6_k52_qji_ABDBBBAAAAAA.json) |
| `ABDBBBAAAAAAA` | 王繕（王猛長子） | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1322] | [JSON](7r6_k52_qji_ABDBBBAAAAAAA.json) |
| `ABDBBBAAAAAAB` | 王續（王繕弟） | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1322] | [JSON](7r6_k52_qji_ABDBBBAAAAAAB.json) |
| `ABDBBBB` | 王瑰之（字道茂） | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1325] | [JSON](7r6_k52_qji_ABDBBBB.json) |
| `ABDBBBBA` | 王逡之 | [《南齊書・文學》][1141]、[《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1325] | [JSON](7r6_k52_qji_ABDBBBBA.json) |
| `ABDBC` | 興之〔本誌贛令〕 | [《王閩之墓誌・全文》][140] | [JSON](7r6_k52_qji_ABDBC.json) |
| `ABDBCA` | 王閩之 | [《王閩之墓誌・全文》][140] | [JSON](7r6_k52_qji_ABDBCA.json) |
| `ABE` | 王彥 | [《晉書・叛臣一》][671] | [JSON](7r6_k52_qji_ABE.json) |
| `ABF` | 王琛 | [《晉書・王祥 鄭沖 何曾 石苞》][318] | [JSON](7r6_k52_qji_ABF.json) |
| `ABFA` | 王棱 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][625] | [JSON](7r6_k52_qji_ABFA.json) |
| `ABFB` | 王侃 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][625] | [JSON](7r6_k52_qji_ABFB.json) |

</details>

<details><summary><code>7rc_l18_0o5</code> 劉乂〔劉喬弟、始安太守〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉乂〔劉喬弟、始安太守〕 | [《晉書・周浚 成公簡 苟晞 華軼 劉喬》][479] | [JSON](7rc_l18_0o5.json) |
| `A` | 劉成 | [《晉書・周浚 成公簡 苟晞 華軼 劉喬》][479] | [JSON](7rc_l18_0o5_A.json) |

</details>

<details><summary><code>7s2_h0m_msl</code> 蘇（曹戴伯）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蘇（曹戴伯） | [《史記・管蔡世家》][1662] | [JSON](7s2_h0m_msl.json) |
| `A` | 兕（曹惠伯） | [《史記・管蔡世家》][1662] | [JSON](7s2_h0m_msl_A.json) |
| `AA` | 石甫（曹惠伯子） | [《史記・管蔡世家》][1662] | [JSON](7s2_h0m_msl_AA.json) |

</details>

<details><summary><code>7s4_7ac_lhn</code> 齊威王（孟嘗君列傳候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 齊威王 | [《史記・孟嘗君列傳》][1702] | [JSON](7s4_7ac_lhn.json) |
| `A` | 田嬰 | [《史記・孟嘗君列傳》][1702] | [JSON](7s4_7ac_lhn_A.json) |
| `AA` | 孟嘗君田文 | [《史記・孟嘗君列傳》][1702] | [JSON](7s4_7ac_lhn_AA.json) |

</details>

<details><summary><code>7t3_isp_x7f</code> 拓跋什翼犍（齊書作鬱律旃）（35 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 拓跋什翼犍（齊書作鬱律旃） | [《南齊書・魏虜》][1160] | [JSON](7t3_isp_x7f.json) |
| `A` | 拓跋寔（獻明皇帝） | [《北史・太祖道武帝 太宗明元帝》][3] | [JSON](7t3_isp_x7f_A.json) |
| `AA` | 拓跋珪〔北魏道武帝〕 | [《南齊書・魏虜》][1160] | [JSON](7t3_isp_x7f_AA.json) |
| `AAA` | 北魏太宗明元帝嗣 | [《魏書・崔浩》][2188] | [JSON](7t3_isp_x7f_AAA.json) |
| `AAAA` | 拓跋健（北魏明元帝子，永昌莊王） | [《魏書・明元六王》][2182] | [JSON](7t3_isp_x7f_AAAA.json) |
| `AAAAA` | 永昌王〔張暢傳南侵淮南者〕 | [《宋書・殷淳 張暢 何偃 江智淵》][2025]、[《魏書・明元六王》][2182] | [JSON](7t3_isp_x7f_AAAAA.json) |
| `AAAB` | 北魏世祖太武帝燾 | [《魏書・崔浩》][2188] | [JSON](7t3_isp_x7f_AAAB.json) |
| `AAABA` | 拓跋餘（南安隱王） | [《北史・道武七王 明元六王 太武五王》][16] | [JSON](7t3_isp_x7f_AAABA.json) |
| `AAABB` | 拓跋晃（景穆皇帝） | [《南齊書・魏虜》][1160] | [JSON](7t3_isp_x7f_AAABB.json) |
| `AAABBA` | 拓跋楨（南安惠王） | [《北史・景穆十二王上》][18]、[《北史・景穆十二王下》][19] | [JSON](7t3_isp_x7f_AAABBA.json) |
| `AAABBAA` | 元彬（章武王） | [《北史・景穆十二王下》][19] | [JSON](7t3_isp_x7f_AAABBAA.json) |
| `AAABBAAA` | 元融（章武莊武王） | [《北史・敬宗孝莊帝 節閔帝 廢帝 孝武帝 西魏文帝 西魏廢帝 西魏恭帝 東魏孝靜帝》][9]、[《北史・景穆十二王下》][19] | [JSON](7t3_isp_x7f_AAABBAAA.json) |
| `AAABBAAAA` | 元朗（北魏安定王） | [《北史・敬宗孝莊帝 節閔帝 廢帝 孝武帝 西魏文帝 西魏廢帝 西魏恭帝 東魏孝靜帝》][9] | [JSON](7t3_isp_x7f_AAABBAAAA.json) |
| `AAABBB` | 拓跋太洛（章武敬王） | [《北史・景穆十二王上》][18]、[《北史・景穆十二王下》][19] | [JSON](7t3_isp_x7f_AAABBB.json) |
| `AAABBC` | 拓跋濬（文成皇帝） | [《南齊書・魏虜》][1160] | [JSON](7t3_isp_x7f_AAABBC.json) |
| `AAABBCA` | 拓跋弘（獻文皇帝，字萬民） | [《南齊書・魏虜》][1160] | [JSON](7t3_isp_x7f_AAABBCA.json) |
| `AAABBCAA` | 北魏高祖孝文帝宏 | [《南齊書・魏虜》][1160] | [JSON](7t3_isp_x7f_AAABBCAA.json) |
| `AAABBCAAA` | 元懷（廣平武穆王） | [《北史・敬宗孝莊帝 節閔帝 廢帝 孝武帝 西魏文帝 西魏廢帝 西魏恭帝 東魏孝靜帝》][9]、[《北史・文成五王 獻文六王 孝文六王》][20] | [JSON](7t3_isp_x7f_AAABBCAAA.json) |
| `AAABBCAAAA` | 元修（北魏孝武帝） | [《北史・敬宗孝莊帝 節閔帝 廢帝 孝武帝 西魏文帝 西魏廢帝 西魏恭帝 東魏孝靜帝》][9]、[《北史・后妃上》][11]、[《北史・后妃下》][12] | [JSON](7t3_isp_x7f_AAABBCAAAA.json) |
| `AAABBCAAB` | 元懌（清河文獻王） | [《北史・文成五王 獻文六王 孝文六王》][20] | [JSON](7t3_isp_x7f_AAABBCAAB.json) |
| `AAABBCAABA` | 元亶（清河文宣王） | [《北史・敬宗孝莊帝 節閔帝 廢帝 孝武帝 西魏文帝 西魏廢帝 西魏恭帝 東魏孝靜帝》][9]、[《北史・文成五王 獻文六王 孝文六王》][20] | [JSON](7t3_isp_x7f_AAABBCAABA.json) |
| `AAABBCAABAA` | 元善見（東魏孝靜帝） | [《北史・敬宗孝莊帝 節閔帝 廢帝 孝武帝 西魏文帝 西魏廢帝 西魏恭帝 東魏孝靜帝》][9]、[《北史・高祖神武帝 世宗文襄帝》][10]、[《北史・后妃上》][11]、[《北史・后妃下》][12] | [JSON](7t3_isp_x7f_AAABBCAABAA.json) |
| `AAABBCAAC` | 元氏（淮陽長公主） | [《北史・后妃上》][11] | [JSON](7t3_isp_x7f_AAABBCAAC.json) |
| `AAABBCAAD` | 元愉〔冀州起事〕 | [《北史・敬宗孝莊帝 節閔帝 廢帝 孝武帝 西魏文帝 西魏廢帝 西魏恭帝 東魏孝靜帝》][9]、[《北史・文成五王 獻文六王 孝文六王》][20]、[《魏書・楊播》][2198] | [JSON](7t3_isp_x7f_AAABBCAAD.json) |
| `AAABBCAADA` | 元寶炬（西魏文帝） | [《北史・敬宗孝莊帝 節閔帝 廢帝 孝武帝 西魏文帝 西魏廢帝 西魏恭帝 東魏孝靜帝》][9] | [JSON](7t3_isp_x7f_AAABBCAADA.json) |
| `AAABBCAADAA` | 元欽（西魏廢帝） | [《北史・敬宗孝莊帝 節閔帝 廢帝 孝武帝 西魏文帝 西魏廢帝 西魏恭帝 東魏孝靜帝》][9]、[《北史・后妃上》][11] | [JSON](7t3_isp_x7f_AAABBCAADAA.json) |
| `AAABBCAADAB` | 拓跋廓（西魏恭帝） | [《北史・敬宗孝莊帝 節閔帝 廢帝 孝武帝 西魏文帝 西魏廢帝 西魏恭帝 東魏孝靜帝》][9] | [JSON](7t3_isp_x7f_AAABBCAADAB.json) |
| `AAABBCAADAC` | 元胡摩（西魏晉安公主、周孝閔皇后） | [《北史・后妃下》][12] | [JSON](7t3_isp_x7f_AAABBCAADAC.json) |
| `AAABBCAAE` | 元恪（北魏宣武皇帝） | [《南齊書・魏虜》][1160] | [JSON](7t3_isp_x7f_AAABBCAAE.json) |
| `AAABBCAAEA` | 北魏肅宗孝明帝詡 | [《魏書・楊播》][2198] | [JSON](7t3_isp_x7f_AAABBCAAEA.json) |
| `AAABBCAAF` | 汝南王悅〔楊侃傳〕 | [《北史・文成五王 獻文六王 孝文六王》][20]、[《魏書・楊播》][2197] | [JSON](7t3_isp_x7f_AAABBCAAF.json) |
| `AAABBCAB` | 元勰（北魏彭城王） | [《北史・高祖孝文帝》][7]、[《北史・敬宗孝莊帝 節閔帝 廢帝 孝武帝 西魏文帝 西魏廢帝 西魏恭帝 東魏孝靜帝》][9]、[《北史・文成五王 獻文六王 孝文六王》][20]、[《南齊書・魏虜》][1160] | [JSON](7t3_isp_x7f_AAABBCAB.json) |
| `AAABBCABA` | 北魏孝荘帝子攸 | [《魏書・楊播》][2199] | [JSON](7t3_isp_x7f_AAABBCABA.json) |
| `AAABBCAC` | 廣陵王羽 | [《北史・敬宗孝莊帝 節閔帝 廢帝 孝武帝 西魏文帝 西魏廢帝 西魏恭帝 東魏孝靜帝》][9]、[《北史・文成五王 獻文六王 孝文六王》][20]、[《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2184] | [JSON](7t3_isp_x7f_AAABBCAC.json) |
| `AAABBCACA` | 元恭〔滎陽都督〕 | [《北史・敬宗孝莊帝 節閔帝 廢帝 孝武帝 西魏文帝 西魏廢帝 西魏恭帝 東魏孝靜帝》][9]、[《魏書・楊播》][2198] | [JSON](7t3_isp_x7f_AAABBCACA.json) |

</details>

<details><summary><code>7tm_3ss_4on</code> 周苛（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 周苛 | [《史記・張丞相列傳》][1723] | [JSON](7tm_3ss_4on.json) |
| `*A` | 平（周苛孫） | [《史記・孝景本紀》][1655] | [JSON](7tm_3ss_4on_%2AA.json) |
| `A` | 周成 | [《史記・張丞相列傳》][1723] | [JSON](7tm_3ss_4on_A.json) |

</details>

<details><summary><code>7tt_y7m_x6v</code> 張收〔張載父、蜀郡太守〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張收〔張載父、蜀郡太守〕 | [《晉書・夏侯湛 潘岳 張載》][392] | [JSON](7tt_y7m_x6v.json) |
| `A` | 張載〔著作郎〕 | [《晉書・夏侯湛 潘岳 張載》][392] | [JSON](7tt_y7m_x6v_A.json) |

</details>

<details><summary><code>7ty_d1r_5iv</code> 魏勃父（齊悼惠王世家未名者）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 魏勃父（齊悼惠王世家未名者） | [《史記・齊悼惠王世家》][1679] | [JSON](7ty_d1r_5iv.json) |
| `A` | 魏勃 | [《史記・齊悼惠王世家》][1679] | [JSON](7ty_d1r_5iv_A.json) |

</details>

<details><summary><code>7uk_oqn_ymk</code> 陳宣公杵臼（田世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陳宣公杵臼 | [《史記・田敬仲完世家》][1673] | [JSON](7uk_oqn_ymk.json) |
| `A` | 御寇 | [《史記・田敬仲完世家》][1673] | [JSON](7uk_oqn_ymk_A.json) |

</details>

<details><summary><code>7xa_un5_pdp</code> 昧（鄭世家傳說候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 昧 | [《史記・鄭世家》][1669] | [JSON](7xa_un5_pdp.json) |
| `A` | 臺駘 | [《史記・鄭世家》][1669] | [JSON](7xa_un5_pdp_A.json) |
| `B` | 允格 | [《史記・鄭世家》][1669] | [JSON](7xa_un5_pdp_B.json) |

</details>

<details><summary><code>7xf_6fy_qh7</code> 王肇之〔河東，豫章公相〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王肇之〔河東，豫章公相〕 | [《宋書・良吏》][2091] | [JSON](7xf_6fy_qh7.json) |
| `A` | 王歆之 | [《宋書・良吏》][2091] | [JSON](7xf_6fy_qh7_A.json) |

</details>

<details><summary><code>7y2_w80_i71</code> 司馬允〔淮南王、鎮東將軍〕（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 司馬允〔淮南王、鎮東將軍〕 | [《晉書・武十三王 元四王 簡文三子》][524] | [JSON](7y2_w80_i71.json) |
| `A` | 司馬迪 | [《晉書・武十三王 元四王 簡文三子》][522] | [JSON](7y2_w80_i71_A.json) |
| `B` | 司馬鬱〔淮南王允子、嗣柬〕 | [《晉書・武十三王 元四王 簡文三子》][511] | [JSON](7y2_w80_i71_B.json) |

</details>

<details><summary><code>7y4_5o9_1pi</code> 范達（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 范達 | [《晉書・劉弘 陶侃》][541] | [JSON](7y4_5o9_1pi.json) |
| `A` | 范珧〔華譚薦於朝〕 | [《晉書・郤詵 阮种 華譚》][365]、[《晉書・劉弘 陶侃》][541] | [JSON](7y4_5o9_1pi_A.json) |

</details>

<details><summary><code>7zi_5gs_mq2</code> 華歆（17 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 華歆 | [《三國志・虞陸張駱陸吾朱傳》][1598] | [JSON](7zi_5gs_mq2.json) |
| `A` | 華表〔字偉容〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][343] | [JSON](7zi_5gs_mq2_A.json) |
| `AA` | 華岑〔華表子〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][343] | [JSON](7zi_5gs_mq2_AA.json) |
| `AB` | 華嶠〔字叔駿〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][345] | [JSON](7zi_5gs_mq2_AB.json) |
| `ABA` | 華頤〔長樂內史〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][345] | [JSON](7zi_5gs_mq2_ABA.json) |
| `ABB` | 華徹〔華嶠中子〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][345] | [JSON](7zi_5gs_mq2_ABB.json) |
| `ABC` | 華暢〔華嶠少子〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][345] | [JSON](7zi_5gs_mq2_ABC.json) |
| `AC` | 華鑒〔華表子〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][343] | [JSON](7zi_5gs_mq2_AC.json) |
| `AD` | 華澹〔字玄駿〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][343]、[《晉書・周浚 成公簡 苟晞 華軼 劉喬》][476]、[《晉書・周浚 成公簡 苟晞 華軼 劉喬》][477] | [JSON](7zi_5gs_mq2_AD.json) |
| `ADA` | 華軼 | [《晉書・周浚 成公簡 苟晞 華軼 劉喬》][476] | [JSON](7zi_5gs_mq2_ADA.json) |
| `AE` | 華簡〔華表子〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][343] | [JSON](7zi_5gs_mq2_AE.json) |
| `AF` | 華廙 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][346] | [JSON](7zi_5gs_mq2_AF.json) |
| `AFA` | 華混〔字敬倫，裴注作昆〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][346] | [JSON](7zi_5gs_mq2_AFA.json) |
| `AFAA` | 華陶〔鞏令〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][346] | [JSON](7zi_5gs_mq2_AFAA.json) |
| `AFB` | 華薈 | [《三國志・鍾繇華歆王朗傳》][1471] | [JSON](7zi_5gs_mq2_AFB.json) |
| `B` | 華博〔華歆中子〕 | [《三國志・鍾繇華歆王朗傳》][1470] | [JSON](7zi_5gs_mq2_B.json) |
| `C` | 華周〔華歆少子〕 | [《三國志・鍾繇華歆王朗傳》][1470] | [JSON](7zi_5gs_mq2_C.json) |

</details>

<details><summary><code>7zv_9sd_gug</code> 趙朔（下軍將）（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 趙朔（下軍將） | [《史記・趙世家》][1670] | [JSON](7zv_9sd_gug.json) |
| `A` | 趙武（趙庶子） | [《史記・趙世家》][1670] | [JSON](7zv_9sd_gug_A.json) |
| `AA` | 趙景叔 | [《史記・趙世家》][1670] | [JSON](7zv_9sd_gug_AA.json) |
| `AAA` | 趙鞅 | [《史記・趙世家》][1670] | [JSON](7zv_9sd_gug_AAA.json) |
| `AAAA` | 趙襄子毋卹 | [《史記・趙世家》][1670] | [JSON](7zv_9sd_gug_AAAA.json) |

</details>

<details><summary><code>827_uo5_c9z</code> 盛憲〔吳郡太守、字孝章〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 盛憲〔吳郡太守、字孝章〕 | [《三國志・宗室傳》][1536] | [JSON](827_uo5_c9z.json) |
| `A` | 盛匡〔盛憲子〕 | [《三國志・宗室傳》][1536] | [JSON](827_uo5_c9z_A.json) |

</details>

<details><summary><code>85g_yq3_0w6</code> 王宰（王玄載祖）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王宰（王玄載祖） | [《南齊書・劉懷珍 李安民 王玄載》][992] | [JSON](85g_yq3_0w6.json) |
| `A` | 王蕤（王玄載父，東莞太守） | [《南齊書・劉懷珍 李安民 王玄載》][992]、[《南史・王鎮惡　朱齡石　毛脩之　傅弘之　朱脩之　王玄謨》][1230] | [JSON](85g_yq3_0w6_A.json) |
| `AA` | 王玄載（字彥休） | [《南齊書・劉懷珍 李安民 王玄載》][992] | [JSON](85g_yq3_0w6_AA.json) |
| `AB` | 王玄邈〔齊安北將軍〕 | [《南齊書・劉懷珍 李安民 王玄載》][991] | [JSON](85g_yq3_0w6_AB.json) |

</details>

<details><summary><code>85y_ylz_zs6</code> 張峦（明昌國莊肅公）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張峦（明昌國莊肅公） | [《明史・后妃二》][925] | [JSON](85y_ylz_zs6.json) |
| `A` | 張氏（明孝康敬皇后） | [《明史・后妃二》][925] | [JSON](85y_ylz_zs6_A.json) |

</details>

<details><summary><code>865_b69_cb0</code> 袁術（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 袁術 | [《三國志・孫破虜討逆傳》][1496] | [JSON](865_b69_cb0.json) |
| `A` | 袁氏〔袁術女、孫權夫人〕 | [《三國志・妃嬪傳》][1521] | [JSON](865_b69_cb0_A.json) |

</details>

<details><summary><code>866_0fd_205</code> 劉表（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉表 | [《三國志・二荀賈傳》][1466] | [JSON](866_0fd_205.json) |
| `A` | 劉脩 | [《三國志・任城陳蕭王傳》][1479] | [JSON](866_0fd_205_A.json) |
| `B` | 劉琮 | [《三國志・二荀賈傳》][1466]、[《三國志・周瑜魯肅呂蒙傳》][1565]、[《三國志・周瑜魯肅呂蒙傳》][1566]、[《三國志・周瑜魯肅呂蒙傳》][1567]、[《三國志・吳主五子傳》][1608] | [JSON](866_0fd_205_B.json) |

</details>

<details><summary><code>88w_o81_hjw</code> 許力士（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 許力士 | [《舊唐書・列傳第九: 屈突通 任瓌 丘和 許紹 李襲志 姜謩》][716] | [JSON](88w_o81_hjw.json) |
| `A` | 許欽寂 | [《舊唐書・列傳第九: 屈突通 任瓌 丘和 許紹 李襲志 姜謩》][716] | [JSON](88w_o81_hjw_A.json) |
| `AA` | 許輔乾 | [《舊唐書・列傳第九: 屈突通 任瓌 丘和 許紹 李襲志 姜謩》][716] | [JSON](88w_o81_hjw_AA.json) |
| `B` | 許欽明 | [《舊唐書・列傳第九: 屈突通 任瓌 丘和 許紹 李襲志 姜謩》][716] | [JSON](88w_o81_hjw_B.json) |

</details>

<details><summary><code>89c_afa_3eb</code> 單固父伯龍（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 單固父伯龍 | [《三國志・王毌丘諸葛鄧鍾傳》][1490] | [JSON](89c_afa_3eb.json) |
| `A` | 單固 | [《三國志・王毌丘諸葛鄧鍾傳》][1490] | [JSON](89c_afa_3eb_A.json) |

</details>

<details><summary><code>8c4_l2o_krm</code> 沈說道（巴西、梓潼二郡太守）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 沈說道（巴西、梓潼二郡太守） | [《南齊書・良政》][1145]、[《南齊書・良政》][1147] | [JSON](8c4_l2o_krm.json) |
| `A` | 沈璞之（北中郎行參軍） | [《南齊書・良政》][1145]、[《南齊書・良政》][1147] | [JSON](8c4_l2o_krm_A.json) |
| `AA` | 沈憲（字彥璋） | [《南齊書・良政》][1145] | [JSON](8c4_l2o_krm_AA.json) |
| `AA*A` | 沈浚（字叔源） | [《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][886] | [JSON](8c4_l2o_krm_AA%2AA.json) |

</details>

<details><summary><code>8dg_6jb_3j5</code> 石靈寶（阮令嬴父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 石靈寶（阮令嬴父） | [《梁書・皇后》][787]、[《南史・后妃下》][1208] | [JSON](8dg_6jb_3j5.json) |
| `A` | 阮令嬴（本姓石，梁文宣太后） | [《梁書・元帝》][781]、[《梁書・皇后》][787]、[《梁書・高祖三王》][854]、[《南史・后妃下》][1208] | [JSON](8dg_6jb_3j5_A.json) |

</details>

<details><summary><code>8e8_ca8_29d</code> 王佑（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王佑 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][614] | [JSON](8e8_ca8_29d.json) |
| `A` | 王嶠 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][614] | [JSON](8e8_ca8_29d_A.json) |
| `AA` | 王淡 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][614] | [JSON](8e8_ca8_29d_AA.json) |
| `AAA` | 王度世 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][614] | [JSON](8e8_ca8_29d_AAA.json) |

</details>

<details><summary><code>8fx_ugl_pnj</code> 侯弘遠（侯瑱父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 侯弘遠（侯瑱父） | [《陳書・列傳第三: 侯瑱 歐陽頠 吳明徹 裴子烈》][72] | [JSON](8fx_ugl_pnj.json) |
| `A` | 侯瑱（字伯玉） | [《陳書・列傳第三: 侯瑱 歐陽頠 吳明徹 裴子烈》][72] | [JSON](8fx_ugl_pnj_A.json) |

</details>

<details><summary><code>8h9_qyd_2x6</code> 紀亮〔紀陟父、尚書令〕（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 紀亮〔紀陟父、尚書令〕 | [《晉書・顧榮 紀瞻 賀循 薛兼》][561]、[《三國志・三嗣主傳》][1506] | [JSON](8h9_qyd_2x6.json) |
| `A` | 紀陟〔字子上、光祿大夫〕 | [《三國志・三嗣主傳》][1506] | [JSON](8h9_qyd_2x6_A.json) |
| `AA` | 紀瞻 | [《晉書・顧榮 紀瞻 賀循 薛兼》][561] | [JSON](8h9_qyd_2x6_AA.json) |
| `AAA` | 紀景〔紀瞻長子〕 | [《晉書・顧榮 紀瞻 賀循 薛兼》][561] | [JSON](8h9_qyd_2x6_AAA.json) |
| `AAAA` | 紀友〔紀景子、嗣紀瞻〕 | [《晉書・顧榮 紀瞻 賀循 薛兼》][561] | [JSON](8h9_qyd_2x6_AAAA.json) |
| `AB` | 紀孚〔紀陟子、都亭侯〕 | [《三國志・三嗣主傳》][1506] | [JSON](8h9_qyd_2x6_AB.json) |

</details>

<details><summary><code>8im_m5e_cpy</code> 甘茂（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 甘茂 | [《史記・樗里子甘茂列傳》][1698] | [JSON](8im_m5e_cpy.json) |
| `*A` | 甘羅 | [《史記・樗里子甘茂列傳》][1698] | [JSON](8im_m5e_cpy_%2AA.json) |

</details>

<details><summary><code>8j2_0m4_x5p</code> 樂方〔樂廣父〕（8 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 樂方〔樂廣父〕 | [《晉書・山濤 王戎 郭舒 樂廣》][334] | [JSON](8j2_0m4_x5p.json) |
| `A` | 樂廣 | [《晉書・山濤 王戎 郭舒 樂廣》][334] | [JSON](8j2_0m4_x5p_A.json) |
| `A*****A` | 樂藹（字蔚遠） | [《梁書・宗夬 劉坦 樂藹》][810] | [JSON](8j2_0m4_x5p_A%2A%2A%2A%2A%2AA.json) |
| `AA` | 樂凱〔字弘緒〕 | [《晉書・山濤 王戎 郭舒 樂廣》][334] | [JSON](8j2_0m4_x5p_AA.json) |
| `AB` | 樂肇〔字弘茂〕 | [《晉書・山濤 王戎 郭舒 樂廣》][334] | [JSON](8j2_0m4_x5p_AB.json) |
| `AC` | 樂謨〔字弘範〕 | [《晉書・山濤 王戎 郭舒 樂廣》][334] | [JSON](8j2_0m4_x5p_AC.json) |
| `AD` | 樂廣女〔成都王妃〕 | [《晉書・山濤 王戎 郭舒 樂廣》][334]、[《世說新語・言語》][1765]、[《資治通鑑・晉紀七》][2303] | [JSON](8j2_0m4_x5p_AD.json) |
| `AE` | 樂廣女〔衛玠妻〕 | [《晉書・衞瓘 張華》][323]、[《世說新語・言語》][1765] | [JSON](8j2_0m4_x5p_AE.json) |

</details>

<details><summary><code>8j7_pns_4lu</code> 丘冠先（字道玄，齊使河南）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 丘冠先（字道玄，齊使河南） | [《南齊書・芮芮虜 河南 氐 羌》][1164] | [JSON](8j7_pns_4lu.json) |
| `A` | 丘雄（丘冠先子） | [《南齊書・芮芮虜 河南 氐 羌》][1164] | [JSON](8j7_pns_4lu_A.json) |

</details>

<details><summary><code>8o8_o88_0l8</code> 江禧（江祀弟）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 江禧（江祀弟） | [《南齊書・王晏 蕭諶 蕭坦之 江祏》][1066] | [JSON](8o8_o88_0l8.json) |
| `A` | 江廞（字偉卿，江禧子） | [《南齊書・王晏 蕭諶 蕭坦之 江祏》][1066] | [JSON](8o8_o88_0l8_A.json) |

</details>

<details><summary><code>8po_0xd_0vn</code> 曹仁（子孝）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 曹仁（子孝） | [《三國志・周瑜魯肅呂蒙傳》][1567]、[《三國志・朱治朱然呂範朱桓傳》][1586] | [JSON](8po_0xd_0vn.json) |
| `A` | 曹泰〔魏曹仁子〕 | [《三國志・朱治朱然呂範朱桓傳》][1586] | [JSON](8po_0xd_0vn_A.json) |

</details>

<details><summary><code>8ql_kox_3mb</code> 魏長賢（魏徵父）（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 魏長賢（魏徵父） | [《舊唐書・列傳第二十一: 魏徵》][736] | [JSON](8ql_kox_3mb.json) |
| `A` | 魏徵（字玄成，鄭國公） | [《舊唐書・列傳第二十一: 魏徵》][736] | [JSON](8ql_kox_3mb_A.json) |
| `AA` | 魏叔玉 | [《舊唐書・列傳第二十一: 魏徵》][734] | [JSON](8ql_kox_3mb_AA.json) |
| `AAA` | 魏膺 | [《舊唐書・列傳第二十一: 魏徵》][734] | [JSON](8ql_kox_3mb_AAA.json) |
| `AB` | 魏叔琬 | [《舊唐書・列傳第二十一: 魏徵》][734] | [JSON](8ql_kox_3mb_AB.json) |
| `AC` | 魏叔璘 | [《舊唐書・列傳第二十一: 魏徵》][734] | [JSON](8ql_kox_3mb_AC.json) |
| `AD` | 魏叔瑜 | [《舊唐書・列傳第二十一: 魏徵》][734] | [JSON](8ql_kox_3mb_AD.json) |

</details>

<details><summary><code>8r1_wnc_n5o</code> 西周武公（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 西周武公 | [《史記・周本紀》][1648] | [JSON](8r1_wnc_n5o.json) |
| `A` | 共太子（西周） | [《史記・周本紀》][1648] | [JSON](8r1_wnc_n5o_A.json) |

</details>

<details><summary><code>8rw_c97_jpz</code> 梁伯（晉惠公外家）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 梁伯（晉惠公外家） | [《史記・晉世家》][1666] | [JSON](8rw_c97_jpz.json) |
| `A` | 梁伯女（圉母） | [《史記・晉世家》][1666] | [JSON](8rw_c97_jpz_A.json) |

</details>

<details><summary><code>8s7_pof_xsh</code> 鄭季（衛將軍驃騎列傳候選）（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 鄭季 | [《史記・衛將軍驃騎列傳》][1738] | [JSON](8s7_pof_xsh.json) |
| `A` | 衛青 | [《史記・衛將軍驃騎列傳》][1738] | [JSON](8s7_pof_xsh_A.json) |
| `AA` | 衛青子陰安侯 | [《史記・衛將軍驃騎列傳》][1738] | [JSON](8s7_pof_xsh_AA.json) |
| `AB` | 衛青子發干侯 | [《史記・衛將軍驃騎列傳》][1738] | [JSON](8s7_pof_xsh_AB.json) |
| `AC` | 衛青子宜春侯（來源候選；預設不接父系） | [《史記・外戚世家》][1676] | [JSON](8s7_pof_xsh_AC.json) |
| `AD` | 衛伉 | [《史記・衛將軍驃騎列傳》][1738] | [JSON](8s7_pof_xsh_AD.json) |

</details>

<details><summary><code>8uz_r1g_a0f</code> 溫恕（12 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 溫恕 | [《三國志・劉司馬梁張溫賈傳》][1474] | [JSON](8uz_r1g_a0f.json) |
| `A` | 溫恢 | [《三國志・劉司馬梁張溫賈傳》][1474] | [JSON](8uz_r1g_a0f_A.json) |
| `AA` | 溫生 | [《三國志・劉司馬梁張溫賈傳》][1474] | [JSON](8uz_r1g_a0f_AA.json) |
| `AB` | 溫恭〔濟南太守〕 | [《新唐書・宰相世系二中》][2222] | [JSON](8uz_r1g_a0f_AB.json) |
| `ABA` | 溫羨 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][356] | [JSON](8uz_r1g_a0f_ABA.json) |
| `ABAA` | 溫允〔溫羨子〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][347]、[《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][356] | [JSON](8uz_r1g_a0f_ABAA.json) |
| `ABAB` | 溫祗 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][356] | [JSON](8uz_r1g_a0f_ABAB.json) |
| `ABAC` | 溫裕〔字敬嗣〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][356] | [JSON](8uz_r1g_a0f_ABAC.json) |
| `ABB` | 溫襜〔本傳憺〕 | [《新唐書・宰相世系二中》][2222] | [JSON](8uz_r1g_a0f_ABB.json) |
| `ABBA` | 溫嶠 | [《晉書・溫嶠 郗鑒》][547] | [JSON](8uz_r1g_a0f_ABBA.json) |
| `ABBAA` | 溫放之 | [《晉書・溫嶠 郗鑒》][547] | [JSON](8uz_r1g_a0f_ABBAA.json) |
| `ABBAB` | 溫式之 | [《溫嶠墓誌・節錄》][143] | [JSON](8uz_r1g_a0f_ABBAB.json) |

</details>

<details><summary><code>8vu_a1g_kkt</code> 殷任（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 殷任 | [《陳書・孝行》][114] | [JSON](8vu_a1g_kkt.json) |
| `A` | 殷高明 | [《陳書・孝行》][114] | [JSON](8vu_a1g_kkt_A.json) |
| `AA` | 殷不害 | [《陳書・孝行》][114] | [JSON](8vu_a1g_kkt_AA.json) |
| `AAA` | 殷僧首 | [《陳書・孝行》][114] | [JSON](8vu_a1g_kkt_AAA.json) |
| `AAAA` | 殷嶠〔字開山〕 | [《舊唐書・列傳第八: 唐儉 長孫順德 劉弘基 殷嶠 劉政會 柴紹 武士彠》][715] | [JSON](8vu_a1g_kkt_AAAA.json) |

</details>

<details><summary><code>8x5_e5i_yle</code> 孫秀（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫秀 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][444] | [JSON](8x5_e5i_yle.json) |
| `A` | 孫會 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][444] | [JSON](8x5_e5i_yle_A.json) |

</details>

<details><summary><code>8xz_mlj_r3c</code> 韓千秋（南越列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 韓千秋 | [《史記・南越列傳》][1740] | [JSON](8xz_mlj_r3c.json) |
| `A` | 延年 | [《史記・建元以來侯者年表》][2344] | [JSON](8xz_mlj_r3c_A.json) |

</details>

<details><summary><code>8y9_3bd_cd7</code> 劉虔之（劉康祖父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉虔之（劉康祖父） | [《宋書・胡藩 劉康祖 垣護之 張興世》][1987]、[《宋書・胡藩 劉康祖 垣護之 張興世》][1990] | [JSON](8y9_3bd_cd7.json) |
| `A` | 劉康祖 | [《宋書・胡藩 劉康祖 垣護之 張興世》][1989] | [JSON](8y9_3bd_cd7_A.json) |

</details>

<details><summary><code>8zw_lx6_9le</code> 滕脩〔字顯先、廣州刺史〕（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 滕脩〔字顯先、廣州刺史〕 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][410]、[《三國志・賀全呂周鍾離傳》][1613] | [JSON](8zw_lx6_9le.json) |
| `A` | 滕並〔滕修子、上表改諡〕 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][410] | [JSON](8zw_lx6_9le_A.json) |
| `AA` | 滕含 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][410]、[《資治通鑑・晉紀十六》][2304] | [JSON](8zw_lx6_9le_AA.json) |

</details>

<details><summary><code>908_816_219</code> 呂範（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 呂範 | [《三國志・朱治朱然呂範朱桓傳》][1583] | [JSON](908_816_219.json) |
| `A` | 呂氏〔呂範長子、先卒未載名〕 | [《三國志・朱治朱然呂範朱桓傳》][1583] | [JSON](908_816_219_A.json) |
| `B` | 呂據 | [《三國志・朱治朱然呂範朱桓傳》][1584] | [JSON](908_816_219_B.json) |

</details>

<details><summary><code>92h_q40_d2s</code> 段末波（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 段末波 | [《晉書・邵續 李矩 段匹磾 魏浚 郭默》][492] | [JSON](92h_q40_d2s.json) |
| `A` | 段勤 | [《晉書・邵續 李矩 段匹磾 魏浚 郭默》][492] | [JSON](92h_q40_d2s_A.json) |

</details>

<details><summary><code>989_en9_fv0</code> 陳金寶（宋明帝陳貴妃父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陳金寶（宋明帝陳貴妃父） | [《宋書・后妃》][1876] | [JSON](989_en9_fv0.json) |
| `A` | 陳妙登（宋後廢帝母） | [《梁書・皇后》][786]、[《宋書・后妃》][1876] | [JSON](989_en9_fv0_A.json) |

</details>

<details><summary><code>98i_dd4_aof</code> 多同（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 多同 | [《史記・西南夷列傳》][1743] | [JSON](98i_dd4_aof.json) |
| `A` | 多同子 | [《史記・西南夷列傳》][1743] | [JSON](98i_dd4_aof_A.json) |

</details>

<details><summary><code>98v_uic_i4i</code> 孤竹君（伯夷列傳候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孤竹君 | [《史記・伯夷列傳》][1688] | [JSON](98v_uic_i4i.json) |
| `A` | 伯夷 | [《史記・伯夷列傳》][1688] | [JSON](98v_uic_i4i_A.json) |
| `B` | 叔齊 | [《史記・伯夷列傳》][1688] | [JSON](98v_uic_i4i_B.json) |

</details>

<details><summary><code>995_xas_r98</code> 申（蔡昭侯）（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 申（蔡昭侯） | [《史記・管蔡世家》][1662] | [JSON](995_xas_r98.json) |
| `A` | 朔（蔡成侯） | [《史記・管蔡世家》][1662] | [JSON](995_xas_r98_A.json) |
| `AA` | 產（蔡聲侯） | [《史記・管蔡世家》][1662]、[《史記・六國年表》][2339] | [JSON](995_xas_r98_AA.json) |
| `AAA` | 元侯（蔡君） | [《史記・管蔡世家》][1662] | [JSON](995_xas_r98_AAA.json) |
| `AAAA` | 齊（蔡末侯） | [《史記・管蔡世家》][1662] | [JSON](995_xas_r98_AAAA.json) |
| `B` | 蔡昭侯質吳子（未名） | [《史記・管蔡世家》][1662] | [JSON](995_xas_r98_B.json) |

</details>

<details><summary><code>9ac_ddl_9iz</code> 殷元素（殷寧父，宋南康相）（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 殷元素（殷寧父，宋南康相） | [《南齊書・王奐 從弟繢 張沖》][1125]、[《南史・范岫　傅昭　孔休源　江革　徐勉　許懋　殷鈞》][1412] | [JSON](9ac_ddl_9iz.json) |
| `A` | 殷寧（殷元素子、殷叡父） | [《南史・范岫　傅昭　孔休源　江革　徐勉　許懋　殷鈞》][1412] | [JSON](9ac_ddl_9iz_A.json) |
| `AA` | 殷叡〔齊，殷鈞父〕 | [《南齊書・王奐 從弟繢 張沖》][1125]、[《南史・王誕　王華　王惠　王彧》][1299] | [JSON](9ac_ddl_9iz_AA.json) |
| `AAA` | 殷鈞 | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][840] | [JSON](9ac_ddl_9iz_AAA.json) |
| `AAAA` | 殷構（殷鈞子） | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][840]、[《南史・范岫　傅昭　孔休源　江革　徐勉　許懋　殷鈞》][1411] | [JSON](9ac_ddl_9iz_AAAA.json) |
| `AAAB` | 殷渥（殷鈞子） | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][840]、[《南史・范岫　傅昭　孔休源　江革　徐勉　許懋　殷鈞》][1411] | [JSON](9ac_ddl_9iz_AAAB.json) |

</details>

<details><summary><code>9ag_e3w_3d2</code> 李仲翔（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李仲翔 | [《北史・序傳》][45]、[《晉書・涼武昭王李暠》][642] | [JSON](9ag_e3w_3d2.json) |
| `A` | 李伯考 | [《晉書・涼武昭王李暠》][642] | [JSON](9ag_e3w_3d2_A.json) |

</details>

<details><summary><code>9c1_ff0_1b5</code> 王浚（幽州承制，王沈子）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王浚（幽州承制，王沈子） | [《晉書・王沈 荀顗 荀勖 馮紞》][329] | [JSON](9c1_ff0_1b5.json) |
| `A` | 王氏〔王浚女、段務勿塵妻〕 | [《晉書・邵續 李矩 段匹磾 魏浚 郭默》][492] | [JSON](9c1_ff0_1b5_A.json) |

</details>

<details><summary><code>9c5_a31_807</code> 武沈（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 武沈 | [《晉書・庾亮》][602] | [JSON](9c5_a31_807.json) |
| `A` | 武遵 | [《晉書・庾亮》][602] | [JSON](9c5_a31_807_A.json) |

</details>

<details><summary><code>9c8_izm_hxv</code> 袁綏（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 袁綏 | [《三國志・虞陸張駱陸吾朱傳》][1594] | [JSON](9c8_izm_hxv.json) |
| `A` | 袁迪 | [《三國志・虞陸張駱陸吾朱傳》][1594] | [JSON](9c8_izm_hxv_A.json) |

</details>

<details><summary><code>9cr_7vo_gnp</code> 繆悅（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 繆悅 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][460] | [JSON](9cr_7vo_gnp.json) |
| `A` | 繆播〔字宣則〕 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][460] | [JSON](9cr_7vo_gnp_A.json) |

</details>

<details><summary><code>9d4_1cb_fb9</code> 隨王誕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 隨王誕 | [《宋書・謝莊 王景文》][2072] | [JSON](9d4_1cb_fb9.json) |
| `A` | 劉景粹（劉誕子） | [《南齊書・倖臣》][1157] | [JSON](9d4_1cb_fb9_A.json) |

</details>

<details><summary><code>9fa_127_a71</code> 務勿塵（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 務勿塵 | [《晉書・王沈 荀顗 荀勖 馮紞》][329] | [JSON](9fa_127_a71.json) |
| `A` | 疾陸眷 | [《晉書・王沈 荀顗 荀勖 馮紞》][329] | [JSON](9fa_127_a71_A.json) |

</details>

<details><summary><code>9fp_mpx_v9n</code> 劉氏〔字終嘏，太常卿〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉氏〔字終嘏，太常卿〕 | [《處士石定墓誌・節錄》][135] | [JSON](9fp_mpx_v9n.json) |
| `A` | 劉氏〔石定妻，字貴華〕 | [《處士石定墓誌・節錄》][135] | [JSON](9fp_mpx_v9n_A.json) |

</details>

<details><summary><code>9g3_mn8_3hi</code> 劉氏〔字世穎，步兵校尉〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉氏〔字世穎，步兵校尉〕 | [《晉城陽簡侯石尠墓誌・節錄》][136] | [JSON](9g3_mn8_3hi.json) |
| `A` | 劉氏〔石尠夫人，字阿容〕 | [《晉城陽簡侯石尠墓誌・節錄》][136] | [JSON](9g3_mn8_3hi_A.json) |

</details>

<details><summary><code>9gp_kvn_8ib</code> 袁朗（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 袁朗 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][616] | [JSON](9gp_kvn_8ib.json) |
| `A` | 袁悅之 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][614] | [JSON](9gp_kvn_8ib_A.json) |

</details>

<details><summary><code>9gu_bog_ts5</code> 何遂（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 何遂 | [《三國志・妃嬪傳》][1518] | [JSON](9gu_bog_ts5.json) |
| `A` | 何氏〔孫和何姬、孫皓母〕 | [《三國志・妃嬪傳》][1518] | [JSON](9gu_bog_ts5_A.json) |

</details>

<details><summary><code>9il_q12_qhj</code> 考王（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 考王 | [《史記・周本紀》][1648] | [JSON](9il_q12_qhj.json) |
| `A` | 威烈王 | [《史記・周本紀》][1648] | [JSON](9il_q12_qhj_A.json) |

</details>

<details><summary><code>9jg_lz9_b0r</code> 王詡〔字季胤、王衍弟〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王詡〔字季胤、王衍弟〕 | [《世說新語・容止》][1808] | [JSON](9jg_lz9_b0r.json) |
| `A` | 王氏〔溫嶠前妻〕 | [《溫嶠墓誌・節錄》][143]、[《晉書・溫嶠 郗鑒》][547] | [JSON](9jg_lz9_b0r_A.json) |

</details>

[3]: https://zh.wikisource.org/w/index.php?oldid=9682353
[7]: https://zh.wikisource.org/w/index.php?oldid=1569849
[9]: https://zh.wikisource.org/w/index.php?oldid=1569321
[10]: https://zh.wikisource.org/w/index.php?oldid=2673659
[11]: https://zh.wikisource.org/w/index.php?oldid=2607487
[12]: https://zh.wikisource.org/w/index.php?oldid=7904752
[16]: https://zh.wikisource.org/w/index.php?oldid=1518816
[17]: https://zh.wikisource.org/w/index.php?title=北史/卷016&oldid=1518816
[18]: https://zh.wikisource.org/w/index.php?oldid=2602328
[19]: https://zh.wikisource.org/w/index.php?oldid=2626493
[20]: https://zh.wikisource.org/w/index.php?oldid=11123015
[22]: https://zh.wikisource.org/w/index.php?oldid=14168301
[28]: https://zh.wikisource.org/w/index.php?title=北史/卷044&oldid=2183262
[31]: https://zh.wikisource.org/w/index.php?oldid=14168385
[32]: https://zh.wikisource.org/w/index.php?oldid=11123013
[38]: https://zh.wikisource.org/w/index.php?oldid=14168403
[43]: https://zh.wikisource.org/w/index.php?oldid=14168423
[45]: https://zh.wikisource.org/w/index.php?oldid=14168467
[46]: https://zh.wikisource.org/w/index.php?title=冊府元龜_(四庫全書本)/全覽10&oldid=650326
[51]: https://zh.wikisource.org/w/index.php?oldid=8231316
[62]: https://zh.wikisource.org/w/index.php?oldid=2015446
[63]: https://zh.wikisource.org/w/index.php?oldid=2015446
[64]: https://zh.wikisource.org/w/index.php?oldid=2015446
[65]: https://zh.wikisource.org/w/index.php?oldid=2015446
[66]: https://commons.wikimedia.org/w/index.php?oldid=997527595
[69]: https://zh.wikisource.org/w/index.php?oldid=2015446
[72]: https://zh.wikisource.org/w/index.php?oldid=1488469
[77]: https://zh.wikisource.org/w/index.php?oldid=2262003
[78]: https://zh.wikisource.org/w/index.php?oldid=2262003
[79]: https://zh.wikisource.org/w/index.php?oldid=2262003
[81]: https://zh.wikisource.org/w/index.php?oldid=2261985
[83]: https://zh.wikisource.org/w/index.php?oldid=1544244
[90]: https://zh.wikisource.org/w/index.php?oldid=1544244
[94]: https://zh.wikisource.org/w/index.php?oldid=1514499
[97]: https://zh.wikisource.org/w/index.php?oldid=1514496
[99]: https://zh.wikisource.org/w/index.php?oldid=1514496
[100]: https://zh.wikisource.org/w/index.php?oldid=1514496
[101]: https://zh.wikisource.org/w/index.php?oldid=1514496
[102]: https://zh.wikisource.org/w/index.php?oldid=1514496
[104]: https://zh.wikisource.org/w/index.php?oldid=2063242
[109]: https://zh.wikisource.org/w/index.php?oldid=2581394
[111]: https://zh.wikisource.org/w/index.php?oldid=2581394
[113]: https://zh.wikisource.org/w/index.php?oldid=1511159
[114]: https://zh.wikisource.org/w/index.php?oldid=14167306
[116]: https://zh.wikisource.org/w/index.php?oldid=1512989
[122]: https://guji.10huan.com/Article/7147_7165.html
[129]: https://imgsoflfg-1302780771.cos.ap-shanghai.myqcloud.com/lfgimgs/94b58f207eda4759b6d188b00fc826c6p5.jpg
[130]: https://lfglib.cn/wp-content/uploads/lfgimgs/gujicover/94b58f207eda4759b6d188b00fc826c6p1.jpg
[135]: https://www.dpm.org.cn/collection/impres/230177.html
[136]: https://www.dpm.org.cn/collection/impres/230096.html
[138]: https://img0-cdn.51sdj.cn/data/attachment/uploads/20200615/1592186750291282.jpg
[140]: https://homepage.ntu.edu.tw/~history/public_html/newsletter/public_html/09newsletter/03/newsletter3_09.pdf#page=3
[143]: https://homepage.ntu.edu.tw/~history/public_html/newsletter/public_html/09newsletter/04/newsletter4_23.pdf
[150]: https://www.i-repository.net/il/cont/01/G0000721f/000/756/000756311.jpg
[155]: https://zh.wikisource.org/w/index.php?oldid=636080
[159]: https://github.com/kanripo/KR2a0007/blob/683113d4baf6febecaf2ccb7913df87c4d68d454/KR2a0007_007.txt
[161]: https://zh.wikisource.org/w/index.php?oldid=2315084
[162]: https://zh.wikisource.org/w/index.php?oldid=2154540
[167]: https://zh.wikisource.org/w/index.php?title=漢書/卷041&oldid=2342290
[169]: https://zh.wikisource.org/w/index.php?oldid=1748700
[171]: https://github.com/kanripo/KR2a0007/blob/683113d4baf6febecaf2ccb7913df87c4d68d454/KR2a0007_059.txt
[179]: https://zh.wikisource.org/w/index.php?oldid=2610736
[180]: https://zh.wikisource.org/w/index.php?oldid=8742343
[182]: https://zh.wikisource.org/w/index.php?oldid=2180641
[183]: https://github.com/kanripo/KR2a0007/blob/683113d4baf6febecaf2ccb7913df87c4d68d454/KR2a0007_098.txt
[184]: https://zh.wikisource.org/w/index.php?oldid=9458234
[191]: https://zh.wikisource.org/w/index.php?oldid=2457366
[198]: https://github.com/kanripo/KR2a0009/blob/6db36b6dcbe843b825354c22e9be9193d0137c04/KR2a0009_009.txt
[200]: https://zh.wikisource.org/w/index.php?oldid=8737760
[204]: https://zh.wikisource.org/w/index.php?oldid=2457313
[214]: https://github.com/kanripo/KR2a0009/blob/6db36b6dcbe843b825354c22e9be9193d0137c04/KR2a0009_092.txt
[216]: https://github.com/kanripo/KR2a0009/blob/6db36b6dcbe843b825354c22e9be9193d0137c04/KR2a0009_094.txt
[233]: https://www.quanxue.cn/ls_zhengshi/jinshi/jinshi06.html
[235]: https://www.quanxue.cn/ls_zhengshi/jinshi/jinshi13.html
[302]: https://zh.wikisource.org/w/index.php?oldid=2567072
[308]: https://zh.wikisource.org/w/index.php?oldid=2479706
[309]: https://zh.wikisource.org/w/index.php?oldid=2479706
[312]: https://zh.wikisource.org/w/index.php?oldid=14158627
[313]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7032&oldid=1543614
[316]: https://zh.wikisource.org/w/index.php?oldid=1543614
[317]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7032&oldid=1543614
[318]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7033&oldid=2650519
[319]: https://zh.wikisource.org/w/index.php?oldid=14158631
[321]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7035&oldid=2506399
[322]: https://zh.wikisource.org/w/index.php?oldid=14158637
[323]: https://zh.wikisource.org/w/index.php?oldid=2108231
[329]: https://zh.wikisource.org/w/index.php?title=晉書/卷039&oldid=2108782
[331]: https://zh.wikisource.org/w/index.php?title=晉書/卷042&oldid=2180524
[334]: https://zh.wikisource.org/w/index.php?oldid=2618531
[340]: https://zh.wikisource.org/w/index.php?title=晉書/卷043&oldid=2618531
[342]: https://zh.wikisource.org/w/index.php?oldid=1775345
[343]: https://zh.wikisource.org/w/index.php?oldid=1775345
[345]: https://zh.wikisource.org/w/index.php?oldid=1775345
[346]: https://zh.wikisource.org/w/index.php?oldid=1775345
[347]: https://zh.wikisource.org/w/index.php?oldid=1775345
[349]: https://zh.wikisource.org/w/index.php?oldid=1775345
[354]: https://zh.wikisource.org/w/index.php?oldid=1775345
[356]: https://zh.wikisource.org/w/index.php?oldid=1775345
[361]: https://zh.wikisource.org/w/index.php?oldid=2199702
[365]: https://zh.wikisource.org/w/index.php?oldid=2604575
[373]: https://zh.wikisource.org/w/index.php?oldid=2595666
[380]: https://zh.wikisource.org/w/index.php?oldid=2605147
[381]: https://zh.wikisource.org/w/index.php?oldid=2605147
[382]: https://zh.wikisource.org/w/index.php?oldid=2605147
[386]: https://zh.wikisource.org/w/index.php?oldid=2316433
[392]: https://zh.wikisource.org/w/index.php?oldid=2316433
[403]: https://zh.wikisource.org/w/index.php?oldid=2413329
[409]: https://zh.wikisource.org/w/index.php?oldid=2413329
[410]: https://zh.wikisource.org/w/index.php?oldid=2413329
[412]: https://zh.wikisource.org/w/index.php?oldid=2413329
[435]: https://zh.wikisource.org/w/index.php?title=晉書/卷059&oldid=2650517
[436]: https://zh.wikisource.org/w/index.php?oldid=2650517
[443]: https://zh.wikisource.org/w/index.php?oldid=2650517
[444]: https://zh.wikisource.org/w/index.php?oldid=2650517
[445]: https://zh.wikisource.org/w/index.php?oldid=2650517
[452]: https://zh.wikisource.org/w/index.php?title=晉書/卷059&oldid=2650517
[457]: https://zh.wikisource.org/w/index.php?oldid=2413335
[460]: https://zh.wikisource.org/w/index.php?oldid=2413335
[470]: https://zh.wikisource.org/w/index.php?oldid=2413335
[472]: https://zh.wikisource.org/w/index.php?oldid=2413335
[476]: https://zh.wikisource.org/w/index.php?oldid=7903772
[477]: https://zh.wikisource.org/w/index.php?oldid=7903772
[479]: https://zh.wikisource.org/w/index.php?oldid=7903772
[481]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7061&oldid=7903772
[485]: https://zh.wikisource.org/w/index.php?oldid=2629226
[487]: https://zh.wikisource.org/w/index.php?oldid=2629226
[492]: https://zh.wikisource.org/w/index.php?oldid=2025242
[496]: https://zh.wikisource.org/w/index.php?oldid=2025242
[505]: https://zh.wikisource.org/w/index.php?oldid=2622004
[511]: https://zh.wikisource.org/w/index.php?oldid=2622004
[522]: https://zh.wikisource.org/w/index.php?oldid=2622004
[524]: https://zh.wikisource.org/w/index.php?oldid=2622004
[531]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7065&oldid=1756144
[541]: https://zh.wikisource.org/w/index.php?oldid=1527632
[547]: https://zh.wikisource.org/w/index.php?oldid=2592755
[548]: https://zh.wikisource.org/w/index.php?oldid=2592755
[549]: https://zh.wikisource.org/w/index.php?oldid=2592755
[551]: https://commons.wikimedia.org/w/index.php?oldid=1047611719
[552]: https://zh.wikisource.org/w/index.php?oldid=2592755
[553]: https://commons.wikimedia.org/w/index.php?oldid=1047611719
[554]: https://zh.wikisource.org/w/index.php?oldid=2592755
[558]: https://zh.wikisource.org/w/index.php?oldid=2581578
[561]: https://zh.wikisource.org/w/index.php?oldid=2581578
[566]: https://zh.wikisource.org/w/index.php?oldid=2012453
[576]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7069&oldid=2012453
[581]: https://zh.wikisource.org/w/index.php?oldid=2595540
[602]: https://zh.wikisource.org/w/index.php?oldid=2296501
[603]: https://zh.wikisource.org/w/index.php?oldid=2296501
[604]: https://zh.wikisource.org/w/index.php?oldid=2296501
[609]: https://zh.wikisource.org/w/index.php?oldid=2645530
[611]: https://zh.wikisource.org/w/index.php?oldid=2645530
[614]: https://zh.wikisource.org/w/index.php?title=晉書/卷075&oldid=2645530
[616]: https://zh.wikisource.org/w/index.php?oldid=2645530
[619]: https://zh.wikisource.org/w/index.php?title=晉書/卷075&oldid=2645530
[620]: https://zh.wikisource.org/w/index.php?oldid=2180533
[623]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7076&oldid=2180533
[624]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7076&oldid=2180533
[625]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7076&oldid=2180533
[626]: https://zh.wikisource.org/w/index.php?oldid=2180533
[628]: https://zh.wikisource.org/w/index.php?oldid=2180533
[629]: https://zh.wikisource.org/w/index.php?oldid=2180533
[630]: https://zh.wikisource.org/w/index.php?oldid=2180533
[631]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7076&oldid=2180533
[632]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7077&oldid=8750392
[633]: https://zh.wikisource.org/w/index.php?oldid=1506266
[634]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7079&oldid=2645985
[635]: https://zh.wikisource.org/w/index.php?oldid=2603570
[636]: https://upload.wikimedia.org/wikipedia/commons/3/30/NLC016-HWRB201817005-3307_%E6%99%89%E6%9B%B8_%E4%B8%80%E7%99%BE%E4%B8%89%E5%8D%81%E5%8D%B7_%E9%9F%B3%E7%BE%A9%E4%B8%89%E5%8D%B7_%E7%AC%AC20%E5%86%8A.pdf#page=27
[642]: https://zh.wikisource.org/w/index.php?oldid=14158746
[643]: https://zh.wikisource.org/w/index.php?oldid=2835777
[644]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7089&oldid=2835777
[645]: https://zh.wikisource.org/w/index.php?oldid=2835777
[650]: https://zh.wikisource.org/w/index.php?oldid=1548000
[652]: https://zh.wikisource.org/w/index.php?oldid=14158760
[653]: https://zh.wikisource.org/w/index.php?oldid=1548000
[654]: https://zh.wikisource.org/w/index.php?oldid=1548000
[657]: https://zh.wikisource.org/w/index.php?oldid=2625341
[658]: https://zh.wikisource.org/w/index.php?oldid=2625341
[663]: https://commons.wikimedia.org/w/index.php?oldid=979438884
[664]: https://zh.wikisource.org/w/index.php?oldid=2625341
[670]: https://zh.wikisource.org/w/index.php?title=晉書/卷098&oldid=2614273
[671]: https://zh.wikisource.org/w/index.php?oldid=2614273
[673]: https://zh.wikisource.org/w/index.php?oldid=2614273
[674]: https://zh.wikisource.org/w/index.php?title=晉書/卷099&oldid=2644703
[682]: https://zh.wikisource.org/w/index.php?oldid=2180614
[711]: https://zh.wikisource.org/w/index.php?oldid=2646536
[712]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_051.txt
[714]: https://zh.wikisource.org/w/index.php?oldid=14168859
[715]: https://zh.wikisource.org/w/index.php?oldid=14168859
[716]: https://zh.wikisource.org/w/index.php?oldid=14168861
[718]: https://zh.wikisource.org/w/index.php?oldid=14168871
[720]: https://zh.wikisource.org/w/index.php?oldid=2573897
[721]: https://zh.wikisource.org/w/index.php?oldid=14168875
[723]: https://zh.wikisource.org/w/index.php?oldid=1768276
[724]: https://zh.wikisource.org/w/index.php?oldid=14168877
[725]: https://zh.wikisource.org/w/index.php?oldid=2034579
[732]: https://zh.wikisource.org/w/index.php?oldid=14168887
[734]: https://zh.wikisource.org/w/index.php?oldid=14168889
[736]: https://zh.wikisource.org/w/index.php?oldid=2020238
[743]: https://zh.wikisource.org/w/index.php?oldid=14168903
[744]: https://zh.wikisource.org/w/index.php?oldid=2176917
[748]: https://zh.wikisource.org/w/index.php?oldid=14168911
[750]: https://zh.wikisource.org/w/index.php?oldid=14168913
[758]: https://zh.wikisource.org/w/index.php?title=舊唐書/卷89&oldid=2589393
[781]: https://zh.wikisource.org/w/index.php?oldid=2312810
[786]: https://zh.wikisource.org/w/index.php?oldid=1566494
[787]: https://zh.wikisource.org/w/index.php?oldid=1566494
[788]: https://zh.wikisource.org/w/index.php?oldid=1566494
[790]: https://zh.wikisource.org/w/index.php?oldid=1566494
[791]: https://zh.wikisource.org/w/index.php?oldid=1566494
[801]: https://zh.wikisource.org/w/index.php?title=梁書/卷15&oldid=1506954
[810]: https://zh.wikisource.org/w/index.php?oldid=2063232
[816]: https://zh.wikisource.org/w/index.php?oldid=1544250
[817]: https://zh.wikisource.org/w/index.php?oldid=1544250
[818]: https://zh.wikisource.org/w/index.php?title=梁書/卷21&oldid=1544250
[820]: https://commons.wikimedia.org/w/index.php?oldid=902340163
[821]: https://zh.wikisource.org/w/index.php?oldid=1544250
[822]: https://commons.wikimedia.org/w/index.php?oldid=902340163
[823]: https://zh.wikisource.org/w/index.php?oldid=1544250
[830]: https://zh.wikisource.org/w/index.php?oldid=1511478
[840]: https://zh.wikisource.org/w/index.php?oldid=1511478
[842]: https://zh.wikisource.org/w/index.php?oldid=1511902
[843]: https://zh.wikisource.org/w/index.php?oldid=1511902
[844]: https://zh.wikisource.org/w/index.php?oldid=1511902
[845]: https://zh.wikisource.org/w/index.php?oldid=1511902
[846]: https://zh.wikisource.org/w/index.php?oldid=1511902
[847]: https://zh.wikisource.org/w/index.php?oldid=1511902
[854]: https://zh.wikisource.org/w/index.php?oldid=1538079
[862]: https://zh.wikisource.org/w/index.php?oldid=1538079
[868]: https://zh.wikisource.org/w/index.php?oldid=1514481
[877]: https://zh.wikisource.org/w/index.php?title=梁書/卷41&oldid=1512987
[879]: https://zh.wikisource.org/w/index.php?oldid=1512987
[886]: https://zh.wikisource.org/w/index.php?oldid=2087360
[894]: https://zh.wikisource.org/w/index.php?oldid=2376749
[918]: https://github.com/kanripo/KR2a0038/blob/eccd6fe93126bde61b837240e6142e1343c22639/KR2a0038_017.txt
[919]: https://github.com/kanripo/KR2a0038/blob/eccd6fe93126bde61b837240e6142e1343c22639/KR2a0038_019.txt
[920]: https://github.com/kanripo/KR2a0038/blob/eccd6fe93126bde61b837240e6142e1343c22639/KR2a0038_020.txt
[921]: https://github.com/kanripo/KR2a0038/blob/eccd6fe93126bde61b837240e6142e1343c22639/KR2a0038_021.txt
[922]: https://github.com/kanripo/KR2a0038/blob/eccd6fe93126bde61b837240e6142e1343c22639/KR2a0038_022.txt
[923]: https://github.com/kanripo/KR2a0038/blob/eccd6fe93126bde61b837240e6142e1343c22639/KR2a0038_023.txt
[925]: https://github.com/kanripo/KR2a0038/blob/eccd6fe93126bde61b837240e6142e1343c22639/KR2a0038_114.txt
[929]: https://zh.wikisource.org/w/index.php?oldid=2595107
[930]: https://zh.wikisource.org/w/index.php?oldid=870778
[931]: https://zh.wikisource.org/w/index.php?oldid=870775
[934]: https://zh.wikisource.org/w/index.php?title=南齊書/卷2&oldid=2312009
[958]: https://commons.wikimedia.org/w/index.php?oldid=703777584
[959]: https://zh.wikisource.org/w/index.php?oldid=2074177
[969]: https://commons.wikimedia.org/w/index.php?oldid=703777584
[970]: https://zh.wikisource.org/w/index.php?title=南齊書/卷20&oldid=2074177
[971]: https://commons.wikimedia.org/w/index.php?oldid=703777584
[972]: https://zh.wikisource.org/w/index.php?oldid=2074177
[973]: https://commons.wikimedia.org/w/index.php?oldid=703777584
[974]: https://zh.wikisource.org/w/index.php?oldid=2074177
[975]: https://commons.wikimedia.org/w/index.php?oldid=703777584
[976]: https://zh.wikisource.org/w/index.php?oldid=2074177
[980]: https://zh.wikisource.org/w/index.php?title=南齊書/卷23&oldid=1545488
[991]: https://zh.wikisource.org/w/index.php?oldid=1508012
[992]: https://zh.wikisource.org/w/index.php?oldid=1508012
[997]: https://zh.wikisource.org/w/index.php?oldid=2062531
[1000]: https://zh.wikisource.org/w/index.php?oldid=1513918
[1003]: https://zh.wikisource.org/w/index.php?oldid=1513918
[1005]: https://zh.wikisource.org/w/index.php?oldid=1513918
[1011]: https://zh.wikisource.org/w/index.php?title=%E5%8D%97%E9%BD%8A%E6%9B%B8%2F%E5%8D%B732&oldid=1513918
[1012]: https://github.com/kanripo/KR2a0017/blob/787dd9a7da495542e8f17c26c96900ce37b2c211/KR2a0017_033.txt
[1014]: https://zh.wikisource.org/w/index.php?oldid=1514487
[1015]: https://zh.wikisource.org/w/index.php?oldid=2401782
[1016]: https://zh.wikisource.org/w/index.php?oldid=2401782
[1017]: https://zh.wikisource.org/w/index.php?oldid=2401782
[1018]: https://zh.wikisource.org/w/index.php?oldid=2401782
[1020]: https://zh.wikisource.org/w/index.php?oldid=2401782
[1026]: https://zh.wikisource.org/w/index.php?title=南齊書/卷39&oldid=1545485
[1034]: https://zh.wikisource.org/w/index.php?oldid=2272748
[1036]: https://zh.wikisource.org/w/index.php?oldid=2272748
[1037]: https://zh.wikisource.org/w/index.php?oldid=2272748
[1038]: https://zh.wikisource.org/w/index.php?oldid=2272748
[1039]: https://zh.wikisource.org/w/index.php?oldid=2272748
[1042]: https://zh.wikisource.org/w/index.php?oldid=2272748
[1043]: https://zh.wikisource.org/w/index.php?oldid=2272748
[1044]: https://zh.wikisource.org/w/index.php?oldid=2272748
[1046]: https://zh.wikisource.org/w/index.php?oldid=2272748
[1047]: https://zh.wikisource.org/w/index.php?oldid=2272748
[1048]: https://zh.wikisource.org/w/index.php?oldid=2272748
[1049]: https://zh.wikisource.org/w/index.php?oldid=2272748
[1051]: https://zh.wikisource.org/w/index.php?oldid=2272748
[1053]: https://zh.wikisource.org/w/index.php?oldid=2272748
[1054]: https://zh.wikisource.org/w/index.php?oldid=2272748
[1055]: https://zh.wikisource.org/w/index.php?oldid=2272748
[1057]: https://zh.wikisource.org/w/index.php?oldid=2272748
[1058]: https://zh.wikisource.org/w/index.php?oldid=2272748
[1060]: https://zh.wikisource.org/w/index.php?oldid=2272748
[1064]: https://zh.wikisource.org/w/index.php?oldid=2044621
[1066]: https://zh.wikisource.org/w/index.php?oldid=1507997
[1067]: https://zh.wikisource.org/w/index.php?oldid=1507997
[1068]: https://zh.wikisource.org/w/index.php?oldid=1507997
[1071]: https://zh.wikisource.org/w/index.php?oldid=1507997
[1072]: https://zh.wikisource.org/w/index.php?oldid=1507997
[1076]: https://zh.wikisource.org/w/index.php?oldid=2400356
[1077]: https://zh.wikisource.org/w/index.php?oldid=2400356
[1078]: https://zh.wikisource.org/w/index.php?oldid=2400356
[1079]: https://zh.wikisource.org/w/index.php?oldid=2400356
[1080]: https://zh.wikisource.org/w/index.php?oldid=2400356
[1081]: https://zh.wikisource.org/w/index.php?oldid=2400356
[1082]: https://zh.wikisource.org/w/index.php?oldid=2400356
[1083]: https://zh.wikisource.org/w/index.php?title=南齊書/卷43&oldid=2400356
[1085]: https://zh.wikisource.org/w/index.php?oldid=1507959
[1087]: https://zh.wikisource.org/w/index.php?oldid=1507959
[1089]: https://zh.wikisource.org/w/index.php?oldid=2273185
[1090]: https://zh.wikisource.org/w/index.php?oldid=2273185
[1091]: https://zh.wikisource.org/w/index.php?oldid=2273185
[1099]: https://zh.wikisource.org/w/index.php?oldid=1511897
[1103]: https://zh.wikisource.org/w/index.php?oldid=1511897
[1105]: https://zh.wikisource.org/w/index.php?oldid=1511897
[1106]: https://zh.wikisource.org/w/index.php?title=%E5%8D%97%E9%BD%8A%E6%9B%B8%2F%E5%8D%B746&oldid=1511897
[1107]: https://commons.wikimedia.org/wiki/File:NLC892-411999017142-12542_二十四史_第161冊.pdf
[1108]: https://zh.wikisource.org/w/index.php?oldid=1492435
[1109]: https://zh.wikisource.org/w/index.php?title=南齊書/卷47&oldid=1492435
[1115]: https://zh.wikisource.org/w/index.php?oldid=2261984
[1123]: https://zh.wikisource.org/w/index.php?oldid=2261984
[1125]: https://zh.wikisource.org/w/index.php?oldid=2261984
[1131]: https://zh.wikisource.org/w/index.php?oldid=2272731
[1136]: https://zh.wikisource.org/w/index.php?oldid=1504716
[1138]: https://zh.wikisource.org/w/index.php?oldid=2371079
[1140]: https://zh.wikisource.org/w/index.php?oldid=2371079
[1141]: https://zh.wikisource.org/w/index.php?oldid=2371079
[1145]: https://zh.wikisource.org/w/index.php?oldid=1501803
[1147]: https://zh.wikisource.org/w/index.php?oldid=1501803
[1154]: https://zh.wikisource.org/w/index.php?oldid=1545598
[1157]: https://zh.wikisource.org/w/index.php?oldid=1504717
[1160]: https://zh.wikisource.org/w/index.php?oldid=1999801
[1162]: https://zh.wikisource.org/w/index.php?oldid=2638629
[1164]: https://zh.wikisource.org/w/index.php?oldid=1748911
[1171]: https://commons.wikimedia.org/w/index.php?oldid=1298729844
[1172]: https://zh.wikisource.org/w/index.php?oldid=2288359
[1175]: https://commons.wikimedia.org/w/index.php?oldid=1298729844
[1176]: https://zh.wikisource.org/w/index.php?oldid=2288359
[1177]: https://zh.wikisource.org/w/index.php?oldid=2288359
[1182]: https://zh.wikisource.org/w/index.php?oldid=2288359
[1184]: https://commons.wikimedia.org/w/index.php?oldid=1298729844
[1185]: https://zh.wikisource.org/w/index.php?title=南史/卷11&oldid=2288359
[1190]: https://commons.wikimedia.org/w/index.php?oldid=1298729844
[1191]: https://zh.wikisource.org/w/index.php?oldid=2288359
[1192]: https://commons.wikimedia.org/w/index.php?oldid=1298729844
[1193]: https://zh.wikisource.org/w/index.php?oldid=2288359
[1194]: https://commons.wikimedia.org/w/index.php?oldid=1298729844
[1195]: https://zh.wikisource.org/w/index.php?oldid=2288359
[1196]: https://commons.wikimedia.org/w/index.php?oldid=1298729844
[1197]: https://zh.wikisource.org/w/index.php?oldid=2288359
[1199]: https://zh.wikisource.org/w/index.php?oldid=2288359
[1200]: https://zh.wikisource.org/w/index.php?oldid=2288359
[1201]: https://zh.wikisource.org/w/index.php?title=南史/卷11&oldid=2288359
[1202]: https://zh.wikisource.org/w/index.php?title=南史/卷11&oldid=2288359
[1203]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1205]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1208]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1209]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1210]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1211]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1213]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1217]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1219]: https://zh.wikisource.org/w/index.php?oldid=2268660
[1221]: https://zh.wikisource.org/w/index.php?oldid=1659582
[1222]: https://zh.wikisource.org/w/index.php?oldid=1659582
[1223]: https://zh.wikisource.org/w/index.php?oldid=1963381
[1224]: https://zh.wikisource.org/w/index.php?oldid=1963381
[1225]: https://zh.wikisource.org/w/index.php?oldid=1963381
[1227]: https://zh.wikisource.org/w/index.php?oldid=1963381
[1230]: https://zh.wikisource.org/w/index.php?oldid=1963381
[1237]: https://zh.wikisource.org/w/index.php?oldid=1531762
[1238]: https://zh.wikisource.org/w/index.php?title=南史/卷19&oldid=1531762
[1249]: https://zh.wikisource.org/w/index.php?title=南史/卷19&oldid=1531762
[1256]: https://zh.wikisource.org/w/index.php?oldid=1752646
[1257]: https://zh.wikisource.org/w/index.php?oldid=1752646
[1258]: https://zh.wikisource.org/w/index.php?oldid=1752646
[1261]: https://zh.wikisource.org/w/index.php?oldid=1752646
[1265]: https://zh.wikisource.org/w/index.php?oldid=1752646
[1267]: https://zh.wikisource.org/w/index.php?oldid=1752646
[1269]: https://zh.wikisource.org/w/index.php?oldid=1752646
[1271]: https://zh.wikisource.org/w/index.php?oldid=1477957
[1272]: https://zh.wikisource.org/w/index.php?oldid=1477957
[1273]: https://zh.wikisource.org/w/index.php?oldid=1477957
[1274]: https://zh.wikisource.org/w/index.php?oldid=1477957
[1276]: https://zh.wikisource.org/w/index.php?oldid=1477957
[1277]: https://zh.wikisource.org/w/index.php?title=南史/卷22&oldid=1477957
[1278]: https://zh.wikisource.org/w/index.php?oldid=1477957
[1282]: https://zh.wikisource.org/w/index.php?oldid=1477957
[1285]: https://zh.wikisource.org/w/index.php?oldid=1477957
[1289]: https://zh.wikisource.org/w/index.php?oldid=1477957
[1290]: https://github.com/kanripo/KR2a0024/blob/3c7bdbb072bf8e1eb70d134a94570c4b8de058ea/KR2a0024_022.txt
[1292]: https://commons.wikimedia.org/wiki/File:NLC892-411999017142-12361_二十四史_第247冊.pdf
[1293]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1298]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1299]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1301]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1302]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1303]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1307]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1312]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1313]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1314]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1315]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1318]: https://zh.wikisource.org/w/index.php?oldid=1765279
[1319]: https://zh.wikisource.org/w/index.php?oldid=1765279
[1320]: https://zh.wikisource.org/w/index.php?oldid=1765279
[1321]: https://commons.wikimedia.org/w/index.php?oldid=1158108475
[1322]: https://zh.wikisource.org/w/index.php?oldid=1765279
[1323]: https://zh.wikisource.org/w/index.php?oldid=1765279
[1325]: https://zh.wikisource.org/w/index.php?oldid=1765279
[1326]: https://commons.wikimedia.org/wiki/File:NLC892-411999017142-12361_%E4%BA%8C%E5%8D%81%E5%9B%9B%E5%8F%B2_%E7%AC%AC247%E5%86%8A.pdf
[1327]: https://zh.wikisource.org/w/index.php?oldid=1765279
[1328]: https://zh.wikisource.org/w/index.php?oldid=1765279
[1332]: https://zh.wikisource.org/w/index.php?oldid=1765279
[1333]: https://zh.wikisource.org/w/index.php?oldid=1765279
[1334]: https://zh.wikisource.org/w/index.php?oldid=1765279
[1335]: https://commons.wikimedia.org/w/index.php?oldid=1158108475
[1336]: https://zh.wikisource.org/w/index.php?title=%E5%8D%97%E5%8F%B2%2F%E5%8D%B724&oldid=1765279
[1337]: https://zh.wikisource.org/w/index.php?oldid=12757141
[1348]: https://zh.wikisource.org/w/index.php?oldid=1511857
[1349]: https://zh.wikisource.org/w/index.php?oldid=1511857
[1351]: https://zh.wikisource.org/w/index.php?oldid=1752309
[1358]: https://zh.wikisource.org/w/index.php?title=%E5%8D%97%E5%8F%B2%2F%E5%8D%B733&oldid=1554233
[1363]: https://zh.wikisource.org/w/index.php?oldid=1956596
[1366]: https://zh.wikisource.org/w/index.php?oldid=1569807
[1370]: https://zh.wikisource.org/w/index.php?oldid=2027785
[1374]: https://zh.wikisource.org/w/index.php?oldid=2027785
[1375]: https://zh.wikisource.org/w/index.php?oldid=2027785
[1382]: https://zh.wikisource.org/w/index.php?oldid=2598501
[1384]: https://zh.wikisource.org/w/index.php?title=南史/卷48&oldid=2493997
[1395]: https://zh.wikisource.org/w/index.php?oldid=1518868
[1404]: https://zh.wikisource.org/w/index.php?oldid=513461
[1406]: https://zh.wikisource.org/w/index.php?oldid=513461
[1407]: https://zh.wikisource.org/w/index.php?oldid=513461
[1408]: https://zh.wikisource.org/w/index.php?oldid=1553912
[1409]: https://zh.wikisource.org/w/index.php?oldid=1553912
[1411]: https://zh.wikisource.org/w/index.php?oldid=1495505
[1412]: https://zh.wikisource.org/w/index.php?oldid=1495505
[1419]: https://zh.wikisource.org/w/index.php?oldid=1748901
[1422]: https://www.quanxue.cn/ls_zhengshi/qingshi/qingshi01.html
[1424]: https://www.quanxue.cn/ls_zhengshi/qingshi/qingshi03.html
[1427]: https://www.quanxue.cn/ls_zhengshi/qingshi/qingshi06.html
[1428]: https://www.quanxue.cn/ls_zhengshi/qingshi/qingshi08.html
[1429]: https://www.quanxue.cn/ls_zhengshi/qingshi/qingshi09.html
[1431]: https://www.quanxue.cn/ls_zhengshi/qingshi/qingshi16.html
[1432]: https://www.quanxue.cn/ls_zhengshi/qingshi/qingshi17.html
[1434]: https://www.quanxue.cn/ls_zhengshi/qingshi/qingshi19.html
[1435]: https://www.quanxue.cn/ls_zhengshi/qingshi/qingshi20.html
[1436]: https://www.quanxue.cn/ls_zhengshi/qingshi/qingshi21.html
[1438]: https://www.quanxue.cn/ls_zhengshi/qingshi/qingshi22.html
[1439]: https://www.quanxue.cn/ls_zhengshi/qingshi/qingshi23.html
[1440]: https://zh.wikisource.org/w/index.php?oldid=2170948
[1441]: https://www.quanxue.cn/ls_zhengshi/qingshi/qingshi24.html
[1444]: https://www.quanxue.cn/ls_zhengshi/qingshi/qingshi214.html
[1445]: https://zh.wikisource.org/w/index.php?oldid=2488125
[1447]: https://www.quanxue.cn/ls_zhengshi/qingshi/qingshi216.html
[1449]: https://www.quanxue.cn/ls_zhengshi/qingshi/qingshi218.html
[1450]: https://zh.wikisource.org/w/index.php?oldid=1968913
[1451]: https://www.quanxue.cn/ls_zhengshi/qingshi/qingshi219.html
[1452]: https://zh.wikisource.org/w/index.php?oldid=4469226
[1454]: https://www.quanxue.cn/ls_zhengshi/qingshi/qingshi221.html
[1464]: https://raw.githubusercontent.com/kanripo/KR2a0012/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_009.txt
[1466]: https://github.com/kanripo/KR2a0012/blob/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_010.txt
[1470]: https://zh.wikisource.org/w/index.php?oldid=2331498
[1471]: https://zh.wikisource.org/w/index.php?oldid=2331498
[1474]: https://raw.githubusercontent.com/kanripo/KR2a0012/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_015.txt
[1475]: https://zh.wikisource.org/w/index.php?oldid=14160184
[1479]: https://github.com/kanripo/KR2a0012/blob/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_019.txt
[1488]: https://github.com/kanripo/KR2a0012/blob/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_027.txt
[1490]: https://github.com/kanripo/KR2a0012/blob/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_028.txt
[1496]: https://zh.wikisource.org/w/index.php?oldid=2629010
[1499]: https://zh.wikisource.org/w/index.php?oldid=2602668
[1501]: https://zh.wikisource.org/w/index.php?oldid=2602668
[1506]: https://zh.wikisource.org/w/index.php?oldid=2085142
[1507]: https://zh.wikisource.org/w/index.php?oldid=2085142
[1512]: https://zh.wikisource.org/w/index.php?oldid=2075209
[1513]: https://zh.wikisource.org/w/index.php?oldid=2075209
[1518]: https://zh.wikisource.org/w/index.php?oldid=2085144
[1521]: https://zh.wikisource.org/w/index.php?oldid=2085144
[1531]: https://zh.wikisource.org/w/index.php?oldid=12758417
[1536]: https://zh.wikisource.org/w/index.php?oldid=12758417
[1542]: https://zh.wikisource.org/w/index.php?oldid=2085149
[1562]: https://zh.wikisource.org/w/index.php?oldid=2086397
[1565]: https://zh.wikisource.org/w/index.php?oldid=2387393
[1566]: https://zh.wikisource.org/w/index.php?oldid=2387393
[1567]: https://zh.wikisource.org/w/index.php?oldid=2387393
[1574]: https://zh.wikisource.org/w/index.php?oldid=2603286
[1579]: https://zh.wikisource.org/w/index.php?oldid=2603286
[1580]: https://zh.wikisource.org/w/index.php?oldid=2603286
[1583]: https://zh.wikisource.org/w/index.php?oldid=12760859
[1584]: https://zh.wikisource.org/w/index.php?oldid=12760859
[1586]: https://zh.wikisource.org/w/index.php?oldid=12760859
[1591]: https://zh.wikisource.org/w/index.php?oldid=2638131
[1594]: https://zh.wikisource.org/w/index.php?oldid=2638131
[1597]: https://zh.wikisource.org/w/index.php?oldid=2638131
[1598]: https://zh.wikisource.org/w/index.php?oldid=2638131
[1606]: https://zh.wikisource.org/w/index.php?oldid=2085159
[1608]: https://zh.wikisource.org/w/index.php?oldid=2085159
[1612]: https://zh.wikisource.org/w/index.php?oldid=2120830
[1613]: https://zh.wikisource.org/w/index.php?oldid=2120830
[1616]: https://zh.wikisource.org/w/index.php?oldid=2120830
[1619]: https://zh.wikisource.org/w/index.php?oldid=2085162
[1633]: https://zh.wikisource.org/w/index.php?oldid=2263487
[1635]: https://zh.wikisource.org/w/index.php?oldid=2263487
[1637]: https://zh.wikisource.org/w/index.php?oldid=2263487
[1640]: https://zh.wikisource.org/w/index.php?oldid=2589669
[1642]: https://zh.wikisource.org/w/index.php?oldid=2589669
[1644]: https://zh.wikisource.org/w/index.php?oldid=2589669
[1648]: https://zh.wikisource.org/w/index.php?title=史記/卷004&oldid=7909147
[1649]: https://zh.wikisource.org/w/index.php?title=史記/卷005&oldid=8744286
[1650]: https://zh.wikisource.org/w/index.php?title=史記/卷006&oldid=7907969
[1651]: https://zh.wikisource.org/w/index.php?title=史記/卷007&oldid=5978360
[1652]: https://zh.wikisource.org/w/index.php?title=史記/卷008&oldid=2440965
[1653]: https://zh.wikisource.org/w/index.php?title=史記/卷009&oldid=2087062
[1655]: https://zh.wikisource.org/w/index.php?title=史記/卷011&oldid=2520527
[1658]: https://zh.wikisource.org/w/index.php?title=史記/卷031&oldid=7909287
[1659]: https://zh.wikisource.org/w/index.php?title=史記/卷032&oldid=445042
[1660]: https://zh.wikisource.org/w/index.php?title=史記/魯周公世家&oldid=7909289
[1661]: https://zh.wikisource.org/w/index.php?title=史記/卷034&oldid=2559287
[1662]: https://zh.wikisource.org/w/index.php?title=史記/卷035&oldid=8737302
[1663]: https://zh.wikisource.org/w/index.php?title=史記/卷036&oldid=2588525
[1664]: https://zh.wikisource.org/w/index.php?title=史記/卷037&oldid=5977124
[1665]: https://zh.wikisource.org/w/index.php?title=史記/卷038&oldid=8737306
[1666]: https://zh.wikisource.org/w/index.php?title=史記/卷039&oldid=2588534
[1667]: https://zh.wikisource.org/w/index.php?title=史記/卷040&oldid=8736796
[1668]: https://zh.wikisource.org/w/index.php?title=史記/卷041&oldid=2018395
[1669]: https://zh.wikisource.org/w/index.php?title=史記/卷042&oldid=2016409
[1670]: https://zh.wikisource.org/w/index.php?title=史記/卷043&oldid=7903603
[1671]: https://zh.wikisource.org/w/index.php?title=史記/卷044&oldid=7903606
[1673]: https://zh.wikisource.org/w/index.php?title=史記/卷046&oldid=2560838
[1676]: https://zh.wikisource.org/w/index.php?title=史記/卷049&oldid=7903610
[1679]: https://zh.wikisource.org/w/index.php?title=史記/卷052&oldid=5977113
[1681]: https://zh.wikisource.org/w/index.php?title=史記/卷054&oldid=1490182
[1682]: https://zh.wikisource.org/w/index.php?title=史記/卷055&oldid=2666612
[1684]: https://zh.wikisource.org/w/index.php?title=史記/卷057&oldid=1569360
[1688]: https://zh.wikisource.org/w/index.php?title=史記/卷061&oldid=2621133
[1689]: https://zh.wikisource.org/w/index.php?title=史記/卷062&oldid=7903600
[1690]: https://zh.wikisource.org/w/index.php?title=史記/卷063&oldid=7903601
[1693]: https://zh.wikisource.org/w/index.php?title=史記/卷066&oldid=2621138
[1694]: https://zh.wikisource.org/w/index.php?title=史記/卷067&oldid=7869003
[1696]: https://zh.wikisource.org/w/index.php?title=史記/卷069&oldid=2621145
[1698]: https://zh.wikisource.org/w/index.php?title=史記/卷071&oldid=2621152
[1702]: https://zh.wikisource.org/w/index.php?title=史記/卷075&oldid=1965692
[1707]: https://zh.wikisource.org/w/index.php?title=史記/卷080&oldid=2089316
[1711]: https://zh.wikisource.org/w/index.php?title=史記/卷084&oldid=1568305
[1713]: https://zh.wikisource.org/w/index.php?title=史記/卷086&oldid=2388562
[1714]: https://zh.wikisource.org/w/index.php?title=史記/卷087&oldid=2364605
[1720]: https://zh.wikisource.org/w/index.php?title=史記/卷093&oldid=368019
[1721]: https://zh.wikisource.org/w/index.php?title=史記/卷094&oldid=2171897
[1723]: https://zh.wikisource.org/w/index.php?title=史記/卷096&oldid=8770206
[1724]: https://zh.wikisource.org/w/index.php?title=史記/卷097&oldid=1383195
[1727]: https://zh.wikisource.org/w/index.php?title=史記/卷100&oldid=1965696
[1728]: https://zh.wikisource.org/w/index.php?title=史記/卷101&oldid=368092
[1730]: https://zh.wikisource.org/w/index.php?title=史記/卷103&oldid=2096814
[1731]: https://zh.wikisource.org/w/index.php?title=史記/卷104&oldid=8739534
[1732]: https://zh.wikisource.org/w/index.php?title=史記/卷105&oldid=8842726
[1734]: https://zh.wikisource.org/w/index.php?title=史記/卷107&oldid=2540571
[1736]: https://zh.wikisource.org/w/index.php?title=史記/卷109&oldid=1765440
[1737]: https://zh.wikisource.org/w/index.php?title=史記/卷110&oldid=8735645
[1738]: https://zh.wikisource.org/w/index.php?title=史記/卷111&oldid=8730225
[1740]: https://zh.wikisource.org/w/index.php?title=史記/卷113&oldid=8735632
[1743]: https://zh.wikisource.org/w/index.php?title=史記/卷116&oldid=7903636
[1745]: https://zh.wikisource.org/w/index.php?title=史記/卷118&oldid=7904122
[1749]: https://zh.wikisource.org/w/index.php?title=史記/卷122&oldid=7904124
[1750]: https://zh.wikisource.org/w/index.php?title=史記/卷123&oldid=8736799
[1751]: https://zh.wikisource.org/w/index.php?title=史記/卷124&oldid=367994
[1758]: https://zh.wikisource.org/w/index.php?oldid=2567459
[1763]: https://zh.wikisource.org/w/index.php?oldid=2567459
[1765]: https://zh.wikisource.org/w/index.php?oldid=2567463
[1779]: https://zh.wikisource.org/w/index.php?oldid=2567462
[1783]: https://zh.wikisource.org/w/index.php?oldid=2567465
[1798]: https://zh.wikisource.org/w/index.php?oldid=1532652
[1801]: https://zh.wikisource.org/w/index.php?oldid=1532655
[1804]: https://zh.wikisource.org/w/index.php?oldid=1532655
[1805]: https://zh.wikisource.org/w/index.php?oldid=1504411
[1808]: https://zh.wikisource.org/w/index.php?oldid=1517689
[1820]: https://zh.wikisource.org/w/index.php?oldid=1503586
[1822]: https://zh.wikisource.org/w/index.php?oldid=1503586
[1823]: https://zh.wikisource.org/w/index.php?oldid=2004422
[1824]: https://zh.wikisource.org/w/index.php?oldid=2004422
[1855]: https://raw.githubusercontent.com/kanripo/KR2a0016/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_001.txt
[1866]: https://zh.wikisource.org/w/index.php?oldid=2368147
[1875]: https://zh.wikisource.org/w/index.php?oldid=1748380
[1876]: https://zh.wikisource.org/w/index.php?oldid=2634831
[1877]: https://zh.wikisource.org/w/index.php?oldid=2634831
[1878]: https://zh.wikisource.org/w/index.php?oldid=2634831
[1879]: https://zh.wikisource.org/w/index.php?oldid=2634831
[1880]: https://raw.githubusercontent.com/kanripo/KR2a0016/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_041.txt
[1882]: https://zh.wikisource.org/w/index.php?oldid=2634831
[1883]: https://zh.wikisource.org/w/index.php?oldid=2634831
[1886]: https://zh.wikisource.org/w/index.php?title=宋書/卷41&oldid=2634831
[1888]: https://zh.wikisource.org/w/index.php?title=宋書/卷42&oldid=1478172
[1889]: https://commons.wikimedia.org/w/index.php?title=File:NLC892-411999017142-12779_%E4%BA%8C%E5%8D%81%E5%9B%9B%E5%8F%B2_%E7%AC%AC144%E5%86%8A.pdf&oldid=979637198
[1890]: https://zh.wikisource.org/w/index.php?title=%E5%AE%8B%E6%9B%B8/%E5%8D%B744&oldid=1746033
[1908]: https://zh.wikisource.org/w/index.php?oldid=2118581
[1917]: https://raw.githubusercontent.com/kanripo/KR2a0016/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_047.txt
[1920]: https://zh.wikisource.org/w/index.php?oldid=2190557
[1921]: https://zh.wikisource.org/w/index.php?oldid=2190557
[1922]: https://zh.wikisource.org/w/index.php?oldid=2190557
[1923]: https://zh.wikisource.org/w/index.php?oldid=2190557
[1924]: https://zh.wikisource.org/w/index.php?oldid=2190557
[1926]: https://zh.wikisource.org/w/index.php?oldid=2190557
[1928]: https://zh.wikisource.org/w/index.php?oldid=2190557
[1929]: https://zh.wikisource.org/w/index.php?oldid=2190557
[1930]: https://zh.wikisource.org/w/index.php?oldid=2190557
[1934]: https://zh.wikisource.org/w/index.php?oldid=2190557
[1935]: https://zh.wikisource.org/w/index.php?oldid=2190557
[1936]: https://zh.wikisource.org/w/index.php?oldid=2190557
[1937]: https://zh.wikisource.org/w/index.php?oldid=2190557
[1938]: https://zh.wikisource.org/w/index.php?oldid=2190557
[1939]: https://zh.wikisource.org/w/index.php?oldid=2190557
[1941]: https://zh.wikisource.org/w/index.php?oldid=1791560
[1942]: https://zh.wikisource.org/w/index.php?oldid=1791560
[1953]: https://zh.wikisource.org/w/index.php?oldid=1791560
[1961]: https://zh.wikisource.org/w/index.php?oldid=2118585
[1966]: https://zh.wikisource.org/w/index.php?oldid=2118585
[1987]: https://zh.wikisource.org/w/index.php?oldid=2371899
[1989]: https://zh.wikisource.org/w/index.php?oldid=2371899
[1990]: https://zh.wikisource.org/w/index.php?oldid=2371899
[2003]: https://zh.wikisource.org/w/index.php?oldid=2371899
[2006]: https://zh.wikisource.org/w/index.php?oldid=2371899
[2008]: https://zh.wikisource.org/w/index.php?oldid=1959959
[2009]: https://zh.wikisource.org/w/index.php?oldid=1959959
[2010]: https://zh.wikisource.org/w/index.php?oldid=2190655
[2011]: https://zh.wikisource.org/w/index.php?oldid=2190655
[2013]: https://zh.wikisource.org/w/index.php?oldid=2190655
[2016]: https://zh.wikisource.org/w/index.php?oldid=2190655
[2018]: https://raw.githubusercontent.com/kanripo/KR2a0016/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_053.txt
[2019]: https://zh.wikisource.org/w/index.php?oldid=1996685
[2020]: https://raw.githubusercontent.com/kanripo/KR2a0016/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_053.txt
[2025]: https://raw.githubusercontent.com/kanripo/KR2a0016/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_059.txt
[2026]: https://zh.wikisource.org/w/index.php?title=宋書/卷60&oldid=1996694
[2027]: https://zh.wikisource.org/w/index.php?oldid=1996694
[2028]: https://zh.wikisource.org/w/index.php?oldid=1996694
[2029]: https://zh.wikisource.org/w/index.php?title=%E5%AE%8B%E6%9B%B8/%E5%8D%B760&oldid=1996694
[2031]: https://github.com/kanripo/KR2a0016/blob/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_062.txt
[2033]: https://zh.wikisource.org/w/index.php?oldid=2118589
[2034]: https://zh.wikisource.org/w/index.php?title=宋書/卷63&oldid=2118589
[2035]: https://commons.wikimedia.org/wiki/File:NLC892-411999017142-12245_二十四史_第147冊.pdf
[2037]: https://zh.wikisource.org/w/index.php?title=%E5%AE%8B%E6%9B%B8%2F%E5%8D%B764&oldid=1748217
[2039]: https://zh.wikisource.org/w/index.php?oldid=2069104
[2040]: https://upload.wikimedia.org/wikipedia/commons/c/cb/NLC892-411999017142-12245_%E4%BA%8C%E5%8D%81%E5%9B%9B%E5%8F%B2_%E7%AC%AC147%E5%86%8A.pdf#page=64
[2041]: https://zh.wikisource.org/w/index.php?title=%E5%AE%8B%E6%9B%B8%2F%E5%8D%B766&oldid=2069104
[2042]: https://raw.githubusercontent.com/kanripo/KR2a0016/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_067.txt
[2045]: https://github.com/kanripo/KR2a0016/blob/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_071.txt
[2047]: https://zh.wikisource.org/w/index.php?oldid=1997159
[2048]: https://zh.wikisource.org/w/index.php?oldid=2118597
[2049]: https://zh.wikisource.org/w/index.php?oldid=2118597
[2050]: https://zh.wikisource.org/w/index.php?oldid=2118597
[2051]: https://zh.wikisource.org/w/index.php?title=宋書/卷75&oldid=1997722
[2053]: https://zh.wikisource.org/w/index.php?oldid=1997726
[2058]: https://zh.wikisource.org/w/index.php?oldid=2261200
[2059]: https://zh.wikisource.org/w/index.php?oldid=2261200
[2060]: https://commons.wikimedia.org/w/index.php?oldid=1229668893
[2061]: https://zh.wikisource.org/w/index.php?oldid=2261200
[2062]: https://zh.wikisource.org/w/index.php?oldid=2261200
[2063]: https://zh.wikisource.org/w/index.php?title=宋書/卷80&oldid=2261200
[2064]: https://zh.wikisource.org/w/index.php?oldid=2261200
[2072]: https://github.com/kanripo/KR2a0016/blob/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_085.txt
[2088]: https://zh.wikisource.org/w/index.php?oldid=2195614
[2089]: https://zh.wikisource.org/w/index.php?oldid=2195614
[2090]: https://zh.wikisource.org/w/index.php?oldid=2195614
[2091]: https://zh.wikisource.org/w/index.php?oldid=2195614
[2092]: https://zh.wikisource.org/w/index.php?oldid=2195614
[2093]: https://commons.wikimedia.org/w/index.php?oldid=979439170
[2094]: https://zh.wikisource.org/w/index.php?oldid=2195614
[2095]: https://zh.wikisource.org/w/index.php?oldid=2195614
[2097]: https://zh.wikisource.org/w/index.php?title=%E5%AE%8B%E6%9B%B8%2F%E5%8D%B792&oldid=2195614
[2098]: https://commons.wikimedia.org/wiki/File:NLC016-HWRB201817006-2849_%E5%AE%8B%E6%9B%B8_%E4%B8%80%E7%99%BE%E5%8D%B7_%E7%AC%AC23%E5%86%8A.pdf
[2099]: https://zh.wikisource.org/w/index.php?oldid=1962755
[2105]: https://zh.wikisource.org/w/index.php?title=%E5%AE%8B%E6%9B%B8%2F%E5%8D%B793&oldid=1962755
[2134]: https://zh.wikisource.org/w/index.php?oldid=14167983
[2135]: https://zh.wikisource.org/w/index.php?oldid=11122997
[2150]: https://zh.wikisource.org/w/index.php?oldid=14168011
[2153]: https://zh.wikisource.org/w/index.php?oldid=14168021
[2155]: https://zh.wikisource.org/w/index.php?oldid=2180374
[2157]: https://zh.wikisource.org/w/index.php?oldid=2360010
[2167]: https://zh.wikisource.org/w/index.php?oldid=2607174
[2182]: https://zh.wikisource.org/w/index.php?oldid=1550394
[2183]: https://zh.wikisource.org/w/index.php?title=魏書/卷18&oldid=1550395
[2184]: https://zh.wikisource.org/w/index.php?title=魏書/卷24&oldid=2021236
[2187]: https://zh.wikisource.org/w/index.php?oldid=14167464
[2188]: https://raw.githubusercontent.com/kanripo/KR2a0020/17b6525eb5aaa878b9640f5a61e90da934ce5fc4/KR2a0020_035.txt
[2189]: https://zh.wikisource.org/w/index.php?oldid=1516110
[2190]: https://github.com/kanripo/KR2a0020/blob/17b6525eb5aaa878b9640f5a61e90da934ce5fc4/KR2a0020_038.txt
[2191]: https://zh.wikisource.org/w/index.php?oldid=14167480
[2196]: https://zh.wikisource.org/w/index.php?oldid=1501651
[2197]: https://zh.wikisource.org/w/index.php?title=%E9%AD%8F%E6%9B%B8%2F%E5%8D%B758&oldid=2087998
[2198]: https://zh.wikisource.org/w/index.php?title=%E9%AD%8F%E6%9B%B8%2F%E5%8D%B758&oldid=2087998
[2199]: https://zh.wikisource.org/w/index.php?title=%E9%AD%8F%E6%9B%B8%2F%E5%8D%B758&oldid=2087998
[2206]: https://zh.wikisource.org/w/index.php?oldid=2294110
[2208]: https://zh.wikisource.org/w/index.php?oldid=760052
[2219]: https://zh.wikisource.org/w/index.php?oldid=14169165
[2222]: https://zh.wikisource.org/w/index.php?oldid=1519175
[2223]: https://zh.wikisource.org/w/index.php?oldid=14169167
[2225]: https://zh.wikisource.org/w/index.php?oldid=14169171
[2229]: https://zh.wikisource.org/w/index.php?oldid=2432856
[2233]: https://zh.wikisource.org/w/index.php?oldid=14169214
[2236]: https://zh.wikisource.org/w/index.php?oldid=14169226
[2239]: https://zh.wikisource.org/w/index.php?oldid=14169239
[2243]: https://zh.wikisource.org/w/index.php?oldid=14169246
[2250]: https://zh.wikisource.org/w/index.php?title=新唐書/卷116&oldid=3528844
[2266]: https://zh.wikisource.org/w/index.php?oldid=2610515
[2280]: https://zh.wikisource.org/w/index.php?oldid=14167791
[2283]: https://zh.wikisource.org/w/index.php?oldid=14167799
[2286]: https://zh.wikisource.org/w/index.php?oldid=14167806
[2291]: https://zh.wikisource.org/w/index.php?oldid=14167824
[2292]: https://zh.wikisource.org/w/index.php?title=周書/卷41&oldid=2432538
[2303]: https://zh.wikisource.org/w/index.php?oldid=2454083
[2304]: https://zh.wikisource.org/w/index.php?title=%E8%B3%87%E6%B2%BB%E9%80%9A%E9%91%91/%E5%8D%B7094&oldid=2312212
[2305]: https://zh.wikisource.org/w/index.php?oldid=2617598
[2329]: https://zh.wikisource.org/w/index.php?oldid=14175182
[2337]: https://zh.wikisource.org/w/index.php?title=史記/卷013&oldid=2606991
[2338]: https://zh.wikisource.org/w/index.php?title=史記/卷014&oldid=2607001
[2339]: https://zh.wikisource.org/w/index.php?title=史記/卷015&oldid=2607002
[2342]: https://zh.wikisource.org/w/index.php?title=史記/卷018&oldid=9484995
[2344]: https://zh.wikisource.org/w/index.php?title=史記/卷020&oldid=2607036
