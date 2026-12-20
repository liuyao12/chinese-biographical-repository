# 人物 JSON 索引

可重建匯出，涵蓋目前已標註資料，包含明示選用的暫定跨篇同指；原 ID、證據與判讀均保留。並非全部史料或完整覆核。

程式可讀取 [index.json](index.json)，再依各筆 `path` 取得人物資料。重新產生：`python3 scripts/export_person_bundles.py`。

出生排行與籍貫結構化欄位仍在逐篇回填；缺欄位不代表來源沒有此資訊。提及頻次依固定見證的獨立位置計算；原始錨點完整保留，同位置節引重出另列raw／duplicate與對應群組，不代表來源權威度。

已接合父系見 [家族組裝資料](../../registry/family-assemblies.json)。`assembled_identity.person_id` 是共用家族根的組裝 ID，`source_person_ids` 保留各篇候選；父子及同指證據可由記錄 ID 回查。缺代節點另有 `ancestor_person_id`、`generation_distance` 與空值中間世代；父親空值不表示它另成一族。

點選家族標題可展開或收起後代。`*` 表示缺名世代，不建立人物，也不表示不同缺名位置是同一人。表內只列家族根後的 ID 尾碼；根人物以「根」表示，完整 ID 保留於家族標題及 JSON。最多提及來源另列一欄，同數並列；提及次數不代表史料優先權。已完成格式遷移的舊 ID 與 JSON 入口已撤除；待身份覆核的來源候選仍分存。

尚未連入同族的人物見 [獨立人物索引](unconnected.md)。

## 可展開家族


[第1頁](README.md) · [第2頁](families-002.md) · [第3頁](families-003.md) · [第4頁](families-004.md)

<details><summary><code>iqs_91w_s5e</code> 少典（25 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 少典 | [《史記・五帝本紀》][1739] | [JSON](iqs_91w_s5e.json) |
| `A` | 黃帝 | [《史記・孝武本紀》][1750] | [JSON](iqs_91w_s5e_A.json) |
| `AA` | 玄囂 | [《史記・三代世表》][2519] | [JSON](iqs_91w_s5e_AA.json) |
| `AAA` | 蟜極 | [《史記・三代世表》][2519] | [JSON](iqs_91w_s5e_AAA.json) |
| `AAAA` | 帝嚳 | [《史記・五帝本紀》][1739] | [JSON](iqs_91w_s5e_AAAA.json) |
| `AAAAA` | 帝摯 | [《史記・五帝本紀》][1739] | [JSON](iqs_91w_s5e_AAAAA.json) |
| `AAAAB` | 堯 | [《史記・五帝本紀》][1739] | [JSON](iqs_91w_s5e_AAAAB.json) |
| `AAAABA` | 丹朱 | [《史記・五帝本紀》][1739] | [JSON](iqs_91w_s5e_AAAABA.json) |
| `AB` | 昌意 | [《史記・三代世表》][2519] | [JSON](iqs_91w_s5e_AB.json) |
| `ABA` | 顓頊 | [《史記・五帝本紀》][1739] | [JSON](iqs_91w_s5e_ABA.json) |
| `ABAA` | 稱（顓頊子楚篇祖系） | [《史記・楚世家》][1761] | [JSON](iqs_91w_s5e_ABAA.json) |
| `ABAAA` | 巻章（楚篇祖系） | [《史記・楚世家》][1761] | [JSON](iqs_91w_s5e_ABAAA.json) |
| `ABAAAA` | 重黎（楚篇祖系） | [《史記・楚世家》][1761] | [JSON](iqs_91w_s5e_ABAAAA.json) |
| `ABAB` | 鯀 | [《史記・夏本紀》][1740] | [JSON](iqs_91w_s5e_ABAB.json) |
| `ABABA` | 禹 | [《史記・夏本紀》][1740] | [JSON](iqs_91w_s5e_ABABA.json) |
| `ABABAA` | 啓 | [《史記・夏本紀》][1740] | [JSON](iqs_91w_s5e_ABABAA.json) |
| `ABABAAA` | 太康 | [《史記・夏本紀》][1740] | [JSON](iqs_91w_s5e_ABABAAA.json) |
| `ABAC` | 窮蟬 | [《史記・五帝本紀》][1739] | [JSON](iqs_91w_s5e_ABAC.json) |
| `ABACA` | 敬康 | [《史記・五帝本紀》][1739]、[《史記・三代世表》][2519] | [JSON](iqs_91w_s5e_ABACA.json) |
| `ABACAA` | 句望 | [《史記・五帝本紀》][1739]、[《史記・三代世表》][2519] | [JSON](iqs_91w_s5e_ABACAA.json) |
| `ABACAAA` | 橋牛 | [《史記・五帝本紀》][1739]、[《史記・三代世表》][2519] | [JSON](iqs_91w_s5e_ABACAAA.json) |
| `ABACAAAA` | 瞽叟 | [《史記・五帝本紀》][1739] | [JSON](iqs_91w_s5e_ABACAAAA.json) |
| `ABACAAAAA` | 象 | [《史記・五帝本紀》][1739] | [JSON](iqs_91w_s5e_ABACAAAAA.json) |
| `ABACAAAAB` | 舜 | [《史記・五帝本紀》][1739] | [JSON](iqs_91w_s5e_ABACAAAAB.json) |
| `ABACAAAABA` | 商均 | [《史記・五帝本紀》][1739]、[《史記・夏本紀》][1740] | [JSON](iqs_91w_s5e_ABACAAAABA.json) |

</details>

<details><summary><code>isp_zt5_brn</code> 葉赫那拉惠征（三等承恩端恪公）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 葉赫那拉惠征（三等承恩端恪公） | [《清史稿・卷214》][1523] | [JSON](isp_zt5_brn.json) |
| `A` | 葉赫那拉氏（清孝欽顯皇后） | [《清史稿・卷214》][1523] | [JSON](isp_zt5_brn_A.json) |

</details>

<details><summary><code>itp_cr4_7pm</code> 沈法深（沈妙容父）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 沈法深（沈妙容父） | [《陳書・皇后》][79]、[《陳書・皇后》][82]、[《南史・后妃下》][1288] | [JSON](itp_cr4_7pm.json) |
| `A` | 沈妙容（陳文帝皇后） | [《陳書・皇后》][79]、[《陳書・皇后》][82]、[《陳書・列傳第二十二: 世祖九王 高宗二十九王 後主諸子》][125]、[《南史・后妃下》][1288] | [JSON](itp_cr4_7pm_A.json) |
| `B` | 沈欽（沈妙容兄） | [《陳書・皇后》][79]、[《南史・后妃下》][1288] | [JSON](itp_cr4_7pm_B.json) |
| `BA` | 沈觀（沈欽子） | [《陳書・皇后》][79]、[《陳書・皇后》][82]、[《南史・后妃下》][1288] | [JSON](itp_cr4_7pm_BA.json) |

</details>

<details><summary><code>iuc_mqu_3jm</code> 周魴（9 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 周魴 | [《三國志・賀全呂周鍾離傳》][1711] | [JSON](iuc_mqu_3jm.json) |
| `A` | 周處〔字子隱，周魴子〕 | [《晉書・周處 周訪》][466] | [JSON](iuc_mqu_3jm_A.json) |
| `AA` | 周劄〔字宣季〕 | [《晉書・周處 周訪》][478] | [JSON](iuc_mqu_3jm_AA.json) |
| `AAA` | 周澹〔周劄長子〕 | [《晉書・周處 周訪》][467] | [JSON](iuc_mqu_3jm_AAA.json) |
| `AAB` | 周稚〔周劄次子〕 | [《晉書・周處 周訪》][467] | [JSON](iuc_mqu_3jm_AAB.json) |
| `AB` | 周玘 | [《晉書・周處 周訪》][472] | [JSON](iuc_mqu_3jm_AB.json) |
| `ABA` | 周勰〔周玘子、字彥和〕 | [《晉書・周處 周訪》][475] | [JSON](iuc_mqu_3jm_ABA.json) |
| `AC` | 周靖〔周處子、早卒〕 | [《晉書・周處 周訪》][466] | [JSON](iuc_mqu_3jm_AC.json) |
| `ACA` | 周懋〔周靖子、晉陵太守〕 | [《晉書・周處 周訪》][478] | [JSON](iuc_mqu_3jm_ACA.json) |

</details>

<details><summary><code>iuq_5o2_wum</code> 江逌（江秉之祖，晉太常）（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 江逌（江秉之祖，晉太常） | [《宋書・良吏》][2178] | [JSON](iuq_5o2_wum.json) |
| `A` | 江纂（給事中，江秉之父） | [《宋書・良吏》][2178] | [JSON](iuq_5o2_wum_A.json) |
| `AA` | 江秉之（字玄叔） | [《宋書・良吏》][2178] | [JSON](iuq_5o2_wum_AA.json) |
| `AAA` | 江徽（江秉之子，吳令） | [《宋書・良吏》][2179] | [JSON](iuq_5o2_wum_AAA.json) |
| `AAAA` | 江謐（字令和，江徽子） | [《南齊書・江謐 荀伯玉》][1075] | [JSON](iuq_5o2_wum_AAAA.json) |

</details>

<details><summary><code>iwk_2cq_3ar</code> 夏侯莊〔夏侯湛父、淮南太守〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 夏侯莊〔夏侯湛父、淮南太守〕 | [《晉書・夏侯湛 潘岳 張載》][438] | [JSON](iwk_2cq_3ar.json) |
| `A` | 夏侯湛 | [《晉書・夏侯湛 潘岳 張載》][438] | [JSON](iwk_2cq_3ar_A.json) |

</details>

<details><summary><code>ixk_6fg_v6f</code> 竇后父（外戚世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 竇后父 | [《史記・外戚世家》][1770] | [JSON](ixk_6fg_v6f.json) |
| `A` | 竇太后（孝文帝皇后） | [《史記・梁孝王世家》][1779] | [JSON](ixk_6fg_v6f_A.json) |

</details>

<details><summary><code>j32_wtj_khz</code> 袁盎父未名（袁盎鼂錯列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 袁盎父未名 | [《史記・袁盎鼂錯列傳》][1822] | [JSON](j32_wtj_khz.json) |
| `A` | 袁盎 | [《史記・袁盎鼂錯列傳》][1822] | [JSON](j32_wtj_khz_A.json) |

</details>

<details><summary><code>j35_tp4_0x8</code> 謝渠伯（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 謝渠伯 | [《宋史・后妃下》][1948] | [JSON](j35_tp4_0x8.json) |
| `A` | 謝道清（宋壽和聖福皇太后） | [《宋史・后妃下》][1948] | [JSON](j35_tp4_0x8_A.json) |

</details>

<details><summary><code>j6f_ufq_av2</code> 沈瑀（字伯瑜）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 沈瑀（字伯瑜） | [《陳書・列傳第十三: 沈炯 虞荔 馬樞》][109] | [JSON](j6f_ufq_av2.json) |
| `A` | 沈續（王府記室參軍） | [《陳書・列傳第十三: 沈炯 虞荔 馬樞》][109] | [JSON](j6f_ufq_av2_A.json) |
| `AA` | 沈炯（字禮明） | [《陳書・列傳第十三: 沈炯 虞荔 馬樞》][109]、[《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][960] | [JSON](j6f_ufq_av2_AA.json) |

</details>

<details><summary><code>j8u_2q7_0db</code> 段偃師（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 段偃師 | [《舊唐書・列傳第十八: 尉遲敬德 秦叔寶 程知節 段志玄 張公謹》][795] | [JSON](j8u_2q7_0db.json) |
| `A` | 段志玄 | [《舊唐書・列傳第十八: 尉遲敬德 秦叔寶 程知節 段志玄 張公謹》][795] | [JSON](j8u_2q7_0db_A.json) |
| `AA` | 段瓚 | [《舊唐書・列傳第十八: 尉遲敬德 秦叔寶 程知節 段志玄 張公謹》][795] | [JSON](j8u_2q7_0db_AA.json) |
| `AAA` | 段懷簡 | [《舊唐書・列傳第十八: 尉遲敬德 秦叔寶 程知節 段志玄 張公謹》][795] | [JSON](j8u_2q7_0db_AAA.json) |

</details>

<details><summary><code>j9n_viq_5o8</code> 九侯（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 九侯 | [《史記・殷本紀》][1741]、[《史記・魯仲連鄒陽列傳》][1804] | [JSON](j9n_viq_5o8.json) |
| `A` | 九侯之女 | [《史記・殷本紀》][1741] | [JSON](j9n_viq_5o8_A.json) |

</details>

<details><summary><code>jai_n7f_2lj</code> 扃（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 扃 | [《史記・夏本紀》][1740] | [JSON](jai_n7f_2lj.json) |
| `A` | 廑 | [《史記・夏本紀》][1740] | [JSON](jai_n7f_2lj_A.json) |

</details>

<details><summary><code>jc5_7wi_qy7</code> 蕭濬（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蕭濬 | [《蕭處仁墓誌・節錄》][184] | [JSON](jc5_7wi_qy7.json) |
| `A` | 蕭元 | [《蕭處仁墓誌・節錄》][184] | [JSON](jc5_7wi_qy7_A.json) |
| `AA` | 蕭符 | [《蕭處仁墓誌・節錄》][184] | [JSON](jc5_7wi_qy7_AA.json) |
| `AAA` | 蕭處仁 | [《蕭處仁墓誌・節錄》][184] | [JSON](jc5_7wi_qy7_AAA.json) |
| `AAAA` | 蕭守勳 | [《蕭處仁墓誌・節錄》][184] | [JSON](jc5_7wi_qy7_AAAA.json) |
| `AAAB` | 蕭守彬 | [《蕭處仁墓誌・節錄》][184] | [JSON](jc5_7wi_qy7_AAAB.json) |
| `AAAC` | 蕭氏〔康懷正妻〕 | [《蕭處仁墓誌・節錄》][184] | [JSON](jc5_7wi_qy7_AAAC.json) |

</details>

<details><summary><code>jg1_ag9_033</code> 老子（孔子世家候選）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 老子 | [《史記・老子韓非列傳》][1784] | [JSON](jg1_ag9_033.json) |
| `A` | 宗 | [《史記・老子韓非列傳》][1784] | [JSON](jg1_ag9_033_A.json) |
| `AA` | 注 | [《史記・老子韓非列傳》][1784] | [JSON](jg1_ag9_033_AA.json) |
| `AAA` | 宮 | [《史記・老子韓非列傳》][1784] | [JSON](jg1_ag9_033_AAA.json) |

</details>

<details><summary><code>jgo_o5m_l1f</code> 劉秉（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉秉 | [《南齊書・王秀之 王慈 蔡約 陸慧曉 顧憲之 蕭惠基》][1184] | [JSON](jgo_o5m_l1f.json) |
| `A` | 劉秉女（王慈妻） | [《南齊書・王秀之 王慈 蔡約 陸慧曉 顧憲之 蕭惠基》][1182] | [JSON](jgo_o5m_l1f_A.json) |

</details>

<details><summary><code>jhj_lss_ks5</code> 顧徽（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 顧徽 | [《三國志・張顧諸葛步傳》][1638] | [JSON](jhj_lss_ks5.json) |
| `A` | 顧裕〔字季則〕 | [《三國志・張顧諸葛步傳》][1638] | [JSON](jhj_lss_ks5_A.json) |

</details>

<details><summary><code>jjl_irg_zke</code> 盧綰父未名（韓信盧綰列傳候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 盧綰父未名 | [《史記・韓信盧綰列傳》][1814] | [JSON](jjl_irg_zke.json) |
| `A` | 盧綰 | [《史記・韓信盧綰列傳》][1814] | [JSON](jjl_irg_zke_A.json) |
| `A*A` | 盧他之 | [《史記・韓信盧綰列傳》][1814] | [JSON](jjl_irg_zke_A%2AA.json) |

</details>

<details><summary><code>jo4_4bf_0ra</code> 劉澤（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉澤 | [《史記・荊燕世家》][1772] | [JSON](jo4_4bf_0ra.json) |
| `A` | 嘉（燕康王） | [《史記・荊燕世家》][1772] | [JSON](jo4_4bf_0ra_A.json) |
| `AA` | 定國 | [《史記・荊燕世家》][1772] | [JSON](jo4_4bf_0ra_AA.json) |
| `AAA` | 定國所生男（荊燕世家未名者） | [《史記・荊燕世家》][1772] | [JSON](jo4_4bf_0ra_AAA.json) |
| `AB` | 田蚡夫人（燕康王女，未名） | [《史記・魏其武安列傳》][1828] | [JSON](jo4_4bf_0ra_AB.json) |

</details>

<details><summary><code>jqx_jns_jae</code> 虞豫（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 虞豫 | [《晉書・后妃下》][365] | [JSON](jqx_jns_jae.json) |
| `A` | 虞孟母 | [《晉書・后妃下》][365] | [JSON](jqx_jns_jae_A.json) |

</details>

<details><summary><code>jqy_1fv_u7v</code> 后稷（40 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 后稷 | [《史記・周本紀》][1742] | [JSON](jqy_1fv_u7v.json) |
| `A` | 不窋 | [《史記・周本紀》][1742] | [JSON](jqy_1fv_u7v_A.json) |
| `AA` | 鞠 | [《史記・周本紀》][1742]、[《史記・三代世表》][2519] | [JSON](jqy_1fv_u7v_AA.json) |
| `AAA` | 公劉 | [《史記・周本紀》][1742] | [JSON](jqy_1fv_u7v_AAA.json) |
| `AAAA` | 慶節 | [《史記・周本紀》][1742]、[《史記・三代世表》][2519] | [JSON](jqy_1fv_u7v_AAAA.json) |
| `AAAAA` | 皇仆 | [《史記・周本紀》][1742]、[《史記・三代世表》][2519] | [JSON](jqy_1fv_u7v_AAAAA.json) |
| `AAAAAA` | 差弗 | [《史記・周本紀》][1742]、[《史記・三代世表》][2519] | [JSON](jqy_1fv_u7v_AAAAAA.json) |
| `AAAAAAA` | 毀隃 | [《史記・周本紀》][1742]、[《史記・三代世表》][2519] | [JSON](jqy_1fv_u7v_AAAAAAA.json) |
| `AAAAAAAA` | 公非 | [《史記・周本紀》][1742]、[《史記・三代世表》][2519] | [JSON](jqy_1fv_u7v_AAAAAAAA.json) |
| `AAAAAAAAA` | 高圉 | [《史記・周本紀》][1742]、[《史記・三代世表》][2519] | [JSON](jqy_1fv_u7v_AAAAAAAAA.json) |
| `AAAAAAAAAA` | 亞圉 | [《史記・周本紀》][1742]、[《史記・三代世表》][2519] | [JSON](jqy_1fv_u7v_AAAAAAAAAA.json) |
| `AAAAAAAAAAA` | 公叔祖類 | [《史記・周本紀》][1742]、[《史記・三代世表》][2519] | [JSON](jqy_1fv_u7v_AAAAAAAAAAA.json) |
| `AAAAAAAAAAAA` | 古公亶父 | [《史記・周本紀》][1742] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAA` | 仲雍 | [《史記・吳太伯世家》][1752] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAA` | 季簡 | [《史記・吳太伯世家》][1752] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAA` | 叔達 | [《史記・吳太伯世家》][1752] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAA` | 周章（吳君） | [《史記・吳太伯世家》][1752] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAA` | 熊遂 | [《史記・吳太伯世家》][1752] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAA` | 柯相 | [《史記・吳太伯世家》][1752] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAA` | 彊鳩夷 | [《史記・吳太伯世家》][1752] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAA` | 餘橋疑吾 | [《史記・吳太伯世家》][1752] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAA` | 柯盧 | [《史記・吳太伯世家》][1752] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAAA` | 周繇 | [《史記・吳太伯世家》][1752] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAAAA` | 屈羽 | [《史記・吳太伯世家》][1752] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAA` | 夷吾（吳君） | [《史記・吳太伯世家》][1752] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAAA` | 禽處 | [《史記・吳太伯世家》][1752] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAAAA` | 轉（吳君） | [《史記・吳太伯世家》][1752] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAAAAA` | 頗髙 | [《史記・吳太伯世家》][1752] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAAAAAA` | 句卑 | [《史記・吳太伯世家》][1752] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAAAAAAA` | 去齊 | [《史記・吳太伯世家》][1752] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAAAAAAAA` | 壽夢 | [《史記・吳太伯世家》][1752] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA` | 諸樊 | [《史記・吳太伯世家》][1752] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA` | 闔閭 | [《史記・吳太伯世家》][1752] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA` | 夫差 | [《史記・越王勾踐世家》][1762] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB` | 餘祭 | [《史記・吳太伯世家》][1752] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAC` | 餘眛 | [《史記・吳太伯世家》][1752] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAC.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA` | 僚（吳王） | [《史記・吳太伯世家》][1752] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD` | 季札 | [《史記・吳太伯世家》][1752] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD.json) |
| `AAAAAAAAAAAAB` | 太伯 | [《史記・吳太伯世家》][1752] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAB.json) |
| `AAAAAAAAAAAAC` | 虞仲 | [《史記・周本紀》][1742] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAC.json) |

</details>

<details><summary><code>jr4_rog_dnq</code> 孫纂〔孫楚子、孫統與孫綽父〕（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫纂〔孫楚子、孫統與孫綽父〕 | [《晉書・江統 孫楚》][448] | [JSON](jr4_rog_dnq.json) |
| `A` | 孫綽 | [《晉書・江統 孫楚》][449] | [JSON](jr4_rog_dnq_A.json) |
| `AA` | 孫嗣〔孫綽子、中軍參軍〕 | [《晉書・江統 孫楚》][449] | [JSON](jr4_rog_dnq_AA.json) |
| `B` | 孫統〔字承公、餘姚令〕 | [《晉書・江統 孫楚》][450] | [JSON](jr4_rog_dnq_B.json) |
| `BA` | 孫騰〔孫統子、廷尉〕 | [《晉書・江統 孫楚》][450] | [JSON](jr4_rog_dnq_BA.json) |

</details>

<details><summary><code>jru_oiq_x0q</code> 楚成王（鄭世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 楚成王 | [《史記・鄭世家》][1763] | [JSON](jru_oiq_x0q.json) |
| `A` | 商臣 | [《史記・鄭世家》][1763] | [JSON](jru_oiq_x0q_A.json) |

</details>

<details><summary><code>jss_82r_1ct</code> 陸萬載（陸慧曉祖，侍中）（11 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陸萬載（陸慧曉祖，侍中） | [《南齊書・王秀之 王慈 蔡約 陸慧曉 顧憲之 蕭惠基》][1180]、[《南齊書・王秀之 王慈 蔡約 陸慧曉 顧憲之 蕭惠基》][1181] | [JSON](jss_82r_1ct.json) |
| `A` | 陸子真（陸慧曉父，宋海陵太守） | [《南齊書・王秀之 王慈 蔡約 陸慧曉 顧憲之 蕭惠基》][1180] | [JSON](jss_82r_1ct_A.json) |
| `AA` | 陸慧曉（字叔明，陳書作惠曉） | [《南齊書・王秀之 王慈 蔡約 陸慧曉 顧憲之 蕭惠基》][1180] | [JSON](jss_82r_1ct_AA.json) |
| `AAA` | 陸任（梁御史中丞，陸繕父） | [《陳書・列傳第十七: 沈君理 王瑒 陸繕》][113]、[《南史・陸澄　陸慧曉　陸杲》][1466] | [JSON](jss_82r_1ct_AAA.json) |
| `AAAA` | 陸繕（字士繻，諡安子） | [《陳書・列傳第十七: 沈君理 王瑒 陸繕》][113] | [JSON](jss_82r_1ct_AAAA.json) |
| `AAAAA` | 陸辯惠（字敬仁，南史作辯慧） | [《陳書・列傳第十七: 沈君理 王瑒 陸繕》][113] | [JSON](jss_82r_1ct_AAAAA.json) |
| `AAAB` | 陸繕兄（陸見賢父，名未載） | — | [JSON](jss_82r_1ct_AAAB.json) |
| `AAABA` | 陸見賢（陸繕兄子，諡平子） | [《陳書・列傳第十七: 沈君理 王瑒 陸繕》][113] | [JSON](jss_82r_1ct_AAABA.json) |
| `AAB` | 陸倕 | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][912] | [JSON](jss_82r_1ct_AAB.json) |
| `AABA` | 陸纘（陸倕第四子） | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][912]、[《南史・陸澄　陸慧曉　陸杲》][1464] | [JSON](jss_82r_1ct_AABA.json) |
| `AABB` | 陸緬（南史陸倕傳「次緬」） | [《南史・陸澄　陸慧曉　陸杲》][1464] | [JSON](jss_82r_1ct_AABB.json) |

</details>

<details><summary><code>jx9_cov_qe0</code> 欒布（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 欒布 | [《史記・季布欒布列傳》][1821] | [JSON](jx9_cov_qe0.json) |
| `A` | 賁（欒布子） | [《史記・季布欒布列傳》][1821]、[《史記・惠景間侯者年表》][2525] | [JSON](jx9_cov_qe0_A.json) |

</details>

<details><summary><code>jyf_yg2_dqk</code> 沈劭之（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 沈劭之 | [《宋書・薛安都 沈文秀 崔道固》][2171] | [JSON](jyf_yg2_dqk.json) |
| `A` | 沈文秀 | [《南齊書・劉懷珍 李安民 王玄載》][1070] | [JSON](jyf_yg2_dqk_A.json) |

</details>

<details><summary><code>k08_xhu_k3k</code> 司馬晏〔晉吳王，陸雲所事〕（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 司馬晏〔晉吳王，陸雲所事〕 | [《晉書・陸機 陸雲》][430] | [JSON](k08_xhu_k3k.json) |
| `A` | 司馬祥 | [《晉書・武十三王 元四王 簡文三子》][569]、[《晉書・武十三王 元四王 簡文三子》][573] | [JSON](k08_xhu_k3k_A.json) |
| `B` | 司馬固 | [《晉書・武十三王 元四王 簡文三子》][569] | [JSON](k08_xhu_k3k_B.json) |
| `C` | 晉湣帝 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][519] | [JSON](k08_xhu_k3k_C.json) |
| `D` | 司馬衍〔吳王晏子、濟陰王〕 | [《晉書・武十三王 元四王 簡文三子》][569] | [JSON](k08_xhu_k3k_D.json) |

</details>

<details><summary><code>k2p_5ol_dwh</code> 蒙驁（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蒙驁 | [《史記・蒙恬列傳》][1809] | [JSON](k2p_5ol_dwh.json) |
| `A` | 蒙武 | [《史記・蒙恬列傳》][1809] | [JSON](k2p_5ol_dwh_A.json) |
| `AA` | 蒙恬 | [《史記・蒙恬列傳》][1809] | [JSON](k2p_5ol_dwh_AA.json) |
| `AB` | 蒙毅 | [《史記・蒙恬列傳》][1809] | [JSON](k2p_5ol_dwh_AB.json) |

</details>

<details><summary><code>k5z_d58_n7p</code> 熊元（楚考烈王）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 熊元（楚考烈王） | [《史記・春申君列傳》][1799] | [JSON](k5z_d58_n7p.json) |
| `A` | 悍（楚幽王） | [《史記・春申君列傳》][1799] | [JSON](k5z_d58_n7p_A.json) |

</details>

<details><summary><code>k8y_b40_7i2</code> 陸駿（11 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陸駿 | [《三國志・陸遜傳》][1697] | [JSON](k8y_b40_7i2.json) |
| `A` | 陸遜 | [《三國志・陸遜傳》][1697] | [JSON](k8y_b40_7i2_A.json) |
| `AA` | 陸延 | [《三國志・陸遜傳》][1697] | [JSON](k8y_b40_7i2_AA.json) |
| `AB` | 陸抗〔字幼節〕 | [《三國志・陸遜傳》][1696] | [JSON](k8y_b40_7i2_AB.json) |
| `ABA` | 陸景 | [《三國志・陸遜傳》][1696] | [JSON](k8y_b40_7i2_ABA.json) |
| `ABB` | 陸晏 | [《三國志・陸遜傳》][1696] | [JSON](k8y_b40_7i2_ABB.json) |
| `ABC` | 陸玄 | [《三國志・陸遜傳》][1696] | [JSON](k8y_b40_7i2_ABC.json) |
| `ABD` | 陸雲 | [《晉書・陸機 陸雲》][430] | [JSON](k8y_b40_7i2_ABD.json) |
| `ABE` | 陸機 | [《晉書・陸機 陸雲》][428] | [JSON](k8y_b40_7i2_ABE.json) |
| `ABEA` | 陸夏〔陸機子〕 | [《晉書・陸機 陸雲》][428] | [JSON](k8y_b40_7i2_ABEA.json) |
| `ABEB` | 陸蔚〔陸機子〕 | [《晉書・陸機 陸雲》][428] | [JSON](k8y_b40_7i2_ABEB.json) |

</details>

<details><summary><code>kby_3az_44u</code> 盧承泰（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 盧承泰 | [《舊唐書・列傳第三十一: 崔敦禮 盧承慶 劉祥道 李敬玄 李義琰 孫處約 樂彥瑋 趙仁本》][818] | [JSON](kby_3az_44u.json) |
| `A` | 盧齊卿 | [《舊唐書・列傳第三十一: 崔敦禮 盧承慶 劉祥道 李敬玄 李義琰 孫處約 樂彥瑋 趙仁本》][818] | [JSON](kby_3az_44u_A.json) |

</details>

<details><summary><code>kfj_bhr_cdz</code> 祖甲（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 祖甲 | [《史記・殷本紀》][1741] | [JSON](kfj_bhr_cdz.json) |
| `A` | 廩辛 | [《史記・殷本紀》][1741]、[《史記・三代世表》][2519] | [JSON](kfj_bhr_cdz_A.json) |

</details>

<details><summary><code>km0_joi_0ag</code> 孫羌（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫羌 | [《三國志・宗室傳》][1623] | [JSON](km0_joi_0ag.json) |
| `A` | 孫賁 | [《三國志・宗室傳》][1623] | [JSON](km0_joi_0ag_A.json) |
| `AA` | 孫鄰 | [《三國志・宗室傳》][1623] | [JSON](km0_joi_0ag_AA.json) |
| `AAA` | 孫苗 | [《三國志・宗室傳》][1623] | [JSON](km0_joi_0ag_AAA.json) |
| `AAB` | 孫述〔吳將〕 | [《晉書・山濤 王戎 郭舒 樂廣》][388]、[《三國志・宗室傳》][1623] | [JSON](km0_joi_0ag_AAB.json) |
| `AB` | 孫氏〔孫賁女、曹彰妻〕 | [《三國志・朱治朱然呂範朱桓傳》][1683] | [JSON](km0_joi_0ag_AB.json) |

</details>

<details><summary><code>kno_b60_igh</code> 潘芘〔潘岳父、琅邪內史〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 潘芘〔潘岳父、琅邪內史〕 | [《晉書・夏侯湛 潘岳 張載》][435] | [JSON](kno_b60_igh.json) |
| `A` | 潘岳 | [《晉書・夏侯湛 潘岳 張載》][435] | [JSON](kno_b60_igh_A.json) |

</details>

<details><summary><code>knq_g7g_08e</code> 獨孤羅辰（20 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 獨孤羅辰 | [《全唐文・卷393》][1543] | [JSON](knq_g7g_08e.json) |
| `A` | 獨孤萬齡 | [《全唐文・卷393》][1543] | [JSON](knq_g7g_08e_A.json) |
| `AA` | 獨孤稽 | [《全唐文・卷393》][1543] | [JSON](knq_g7g_08e_AA.json) |
| `AAA` | 獨孤歸 | [《全唐文・卷393》][1543] | [JSON](knq_g7g_08e_AAA.json) |
| `AAAA` | 獨孤冀 | [《全唐文・卷393》][1543]、[新唐書卷75下宰相世系表（選列）][2543] | [JSON](knq_g7g_08e_AAAA.json) |
| `AAAAA` | 獨孤永業 | [《全唐文・卷393》][1543]、[新唐書卷75下宰相世系表（選列）][2543] | [JSON](knq_g7g_08e_AAAAA.json) |
| `AAAAAA` | 獨孤子佳 | [《全唐文・卷393》][1543]、[新唐書卷75下宰相世系表（選列）][2543] | [JSON](knq_g7g_08e_AAAAAA.json) |
| `AAAAAAA` | 獨孤義順 | [《全唐文・卷393》][1543]、[新唐書卷75下宰相世系表（選列）][2543] | [JSON](knq_g7g_08e_AAAAAAA.json) |
| `AAAAAAAA` | 獨孤元慶 | [《全唐文・卷393》][1543]、[《全唐文・卷409》][1545]、[新唐書卷75下宰相世系表（選列）][2543] | [JSON](knq_g7g_08e_AAAAAAAA.json) |
| `AAAAAAAAA` | 獨孤思陳 | [《全唐文・卷393》][1543]、[《全唐文・卷409》][1545] | [JSON](knq_g7g_08e_AAAAAAAAA.json) |
| `AAAAAAAAAA` | 獨孤通理 | [《全唐文・卷393》][1543] | [JSON](knq_g7g_08e_AAAAAAAAAA.json) |
| `AAAAAAAAAAA` | 獨孤汜 | [《全唐文・卷393》][1543]、[《全唐文・卷409》][1545]、[《新唐書・姚獨孤顧韋段呂許薛李》][2396]、[新唐書卷75下宰相世系表（選列）][2543] | [JSON](knq_g7g_08e_AAAAAAAAAAA.json) |
| `AAAAAAAAAAB` | 獨孤巨 | [《全唐文・卷393》][1543]、[新唐書卷75下宰相世系表（選列）][2543] | [JSON](knq_g7g_08e_AAAAAAAAAAB.json) |
| `AAAAAAAAAAC` | 獨孤及 | [《新唐書・姚獨孤顧韋段呂許薛李》][2396] | [JSON](knq_g7g_08e_AAAAAAAAAAC.json) |
| `AAAAAAAAAACA` | 獨孤朗 | [《新唐書・姚獨孤顧韋段呂許薛李》][2396] | [JSON](knq_g7g_08e_AAAAAAAAAACA.json) |
| `AAAAAAAAAACB` | 獨孤郁 | [《新唐書・姚獨孤顧韋段呂許薛李》][2396] | [JSON](knq_g7g_08e_AAAAAAAAAACB.json) |
| `AAAAAAAAAACBA` | 獨孤庠 | [《全唐文・卷565》][1547]、[《新唐書・姚獨孤顧韋段呂許薛李》][2396]、[新唐書卷75下宰相世系表（選列）][2543] | [JSON](knq_g7g_08e_AAAAAAAAAACBA.json) |
| `AAAAAAAAAACBB` | 獨孤氏〔郁長子〕 | [《全唐文・卷565》][1547] | [JSON](knq_g7g_08e_AAAAAAAAAACBB.json) |
| `AAAAAAAAAACBC` | 獨孤氏〔郁女〕 | [《全唐文・卷565》][1547] | [JSON](knq_g7g_08e_AAAAAAAAAACBC.json) |
| `AAAAAAAAAAD` | 獨孤正 | [《全唐文・卷393》][1543]、[新唐書卷75下宰相世系表（選列）][2543] | [JSON](knq_g7g_08e_AAAAAAAAAAD.json) |

</details>

<details><summary><code>kok_m7n_tux</code> 陳敏（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陳敏 | [《晉書・周處 周訪》][472] | [JSON](kok_m7n_tux.json) |
| `A` | 陳景 | [《晉書・應詹 甘卓 卞壼 劉超 鍾雅》][630] | [JSON](kok_m7n_tux_A.json) |

</details>

<details><summary><code>koy_6jg_gcc</code> 周勃（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 周勃 | [《史記・絳侯周勃世家》][1778] | [JSON](koy_6jg_gcc.json) |
| `A` | 勝之 | [《史記・絳侯周勃世家》][1778] | [JSON](koy_6jg_gcc_A.json) |
| `B` | 堅 | [《史記・絳侯周勃世家》][1778] | [JSON](koy_6jg_gcc_B.json) |
| `BA` | 建德 | [《史記・絳侯周勃世家》][1778] | [JSON](koy_6jg_gcc_BA.json) |
| `C` | 周亞夫 | [《史記・絳侯周勃世家》][1778] | [JSON](koy_6jg_gcc_C.json) |
| `CA` | 亞夫子 | [《史記・絳侯周勃世家》][1778] | [JSON](koy_6jg_gcc_CA.json) |

</details>

<details><summary><code>ks4_7z0_n17</code> 吳祺（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 吳祺 | [《三國志・妃嬪傳》][1618] | [JSON](ks4_7z0_n17.json) |
| `A` | 吳纂 | [《三國志・妃嬪傳》][1618] | [JSON](ks4_7z0_n17_A.json) |

</details>

<details><summary><code>kt3_nto_6zk</code> 盧九〔吳書載琅邪王夫人父名〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 盧九〔吳書載琅邪王夫人父名〕 | [《三國志・妃嬪傳》][1613] | [JSON](kt3_nto_6zk.json) |
| `A` | 王氏〔琅邪、孫和母〕 | [《三國志・吳主五子傳》][1702] | [JSON](kt3_nto_6zk_A.json) |

</details>

<details><summary><code>kt8_3kv_44r</code> 頑（衛昭伯）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 頑（衛昭伯） | [《史記・衛康叔世家》][1758] | [JSON](kt8_3kv_44r.json) |
| `A` | 申（衛戴公） | [《史記・衛康叔世家》][1758] | [JSON](kt8_3kv_44r_A.json) |

</details>

<details><summary><code>ktk_wbg_wnm</code> 鄧公（袁盎鼂錯列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 鄧公 | [《史記・袁盎鼂錯列傳》][1822] | [JSON](ktk_wbg_wnm.json) |
| `A` | 章（鄧公子） | [《史記・袁盎鼂錯列傳》][1822] | [JSON](ktk_wbg_wnm_A.json) |

</details>

<details><summary><code>ktl_ffa_08j</code> 楊怡（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 楊怡 | [《全唐文・卷654》][1548] | [JSON](ktl_ffa_08j.json) |
| `A` | 楊氏〔杜甫妻〕 | [《全唐文・卷654》][1548] | [JSON](ktl_ffa_08j_A.json) |

</details>

<details><summary><code>kva_4gj_0ry</code> 劉宗之（16 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉宗之 | [《魏書・劉藻 傅永 傅竪眼 李神》][2323] | [JSON](kva_4gj_0ry.json) |
| `A` | 劉藻（北魏秦州刺史） | [《魏書・劉藻 傅永 傅竪眼 李神》][2323] | [JSON](kva_4gj_0ry_A.json) |
| `AA` | 劉紹珍 | [《魏書・劉藻 傅永 傅竪眼 李神》][2323] | [JSON](kva_4gj_0ry_AA.json) |
| `AAA` | 劉洪業 | [《魏書・劉藻 傅永 傅竪眼 李神》][2323] | [JSON](kva_4gj_0ry_AAA.json) |
| `AB` | 劉矜 | [《大唐故秘書少監劉府君墓志銘並序・節錄》][155] | [JSON](kva_4gj_0ry_AB.json) |
| `ABA` | 劉會〔濮陽太守〕 | [《大唐故秘書少監劉府君墓志銘並序・節錄》][155] | [JSON](kva_4gj_0ry_ABA.json) |
| `ABAA` | 劉林甫 | [《舊唐書・列傳第七十五: 張鎰 劉從一 蕭復 柳渾》][836] | [JSON](kva_4gj_0ry_ABAA.json) |
| `ABAAA` | 劉祥道 | [《舊唐書・列傳第七十五: 張鎰 劉從一 蕭復 柳渾》][836] | [JSON](kva_4gj_0ry_ABAAA.json) |
| `ABAAAA` | 劉景先 | [《舊唐書・列傳第三十一: 崔敦禮 盧承慶 劉祥道 李敬玄 李義琰 孫處約 樂彥瑋 趙仁本》][818] | [JSON](kva_4gj_0ry_ABAAAA.json) |
| `ABAAB` | 劉應道 | [《大唐故秘書少監劉府君墓志銘並序・節錄》][155]、[《大唐故聞喜縣主墓志・節錄》][156]、[《新唐書・杜正倫　崔知溫　高智周　郭正一　趙弘智　崔敦禮　楊弘禮　盧承慶　劉祥道　李敬玄　劉德威　孫處約　邢文偉》][2386] | [JSON](kva_4gj_0ry_ABAAB.json) |
| `ABAABA` | 劉令植 | [《舊唐書・列傳第七十五: 張鎰 劉從一 蕭復 柳渾》][836]、[《新唐書・杜正倫　崔知溫　高智周　郭正一　趙弘智　崔敦禮　楊弘禮　盧承慶　劉祥道　李敬玄　劉德威　孫處約　邢文偉》][2386] | [JSON](kva_4gj_0ry_ABAABA.json) |
| `ABAABAA` | 劉孺之 | [《舊唐書・列傳第七十五: 張鎰 劉從一 蕭復 柳渾》][836] | [JSON](kva_4gj_0ry_ABAABAA.json) |
| `ABAABAAA` | 劉從一 | [《舊唐書・列傳第七十五: 張鎰 劉從一 蕭復 柳渾》][836] | [JSON](kva_4gj_0ry_ABAABAAA.json) |
| `ABAABB` | 劉獻臣 | [《大唐故秘書少監劉府君墓志銘並序・節錄》][155] | [JSON](kva_4gj_0ry_ABAABB.json) |
| `ABAABC` | 劉廣業 | [《大唐故秘書少監劉府君墓志銘並序・節錄》][155] | [JSON](kva_4gj_0ry_ABAABC.json) |
| `ABAABD` | 劉友賢 | [《大唐故秘書少監劉府君墓志銘並序・節錄》][155] | [JSON](kva_4gj_0ry_ABAABD.json) |

</details>

<details><summary><code>kwx_czc_d4c</code> 乂〔王衍父，平北將軍〕（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 乂〔王衍父，平北將軍〕 | [《晉書・山濤 王戎 郭舒 樂廣》][388]、[《世說新語・識鑒》][1882] | [JSON](kwx_czc_d4c.json) |
| `A` | 王衍 | [《晉書・山濤 王戎 郭舒 樂廣》][388] | [JSON](kwx_czc_d4c_A.json) |
| `AA` | 王衍長女〔賈后為謐聘之〕 | [《晉書・愍懷太子》][422] | [JSON](kwx_czc_d4c_AA.json) |
| `AB` | 玄〔王衍子，字眉子〕 | [《晉書・山濤 王戎 郭舒 樂廣》][388]、[《世說新語・識鑒》][1883] | [JSON](kwx_czc_d4c_AB.json) |
| `AC` | 王衍幼子〔早喪，未名〕 | [《晉書・山濤 王戎 郭舒 樂廣》][388] | [JSON](kwx_czc_d4c_AC.json) |
| `AD` | 王氏〔字惠風、愍懷太子妃〕 | [《晉書・列女》][711]、[《晉書・列女》][710] | [JSON](kwx_czc_d4c_AD.json) |

</details>

<details><summary><code>l26_15v_yeo</code> 裴方明（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 裴方明 | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][2012] | [JSON](l26_15v_yeo.json) |
| `A` | 裴肅之 | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][2012]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][2015]、[《宋書・氐胡》][2203] | [JSON](l26_15v_yeo_A.json) |

</details>

<details><summary><code>l3c_zg4_f7z</code> 宋襄公（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 宋襄公 | [《史記・宋微子世家》][1759] | [JSON](l3c_zg4_f7z.json) |
| `A` | 王臣（宋成公） | [《史記・宋微子世家》][1759] | [JSON](l3c_zg4_f7z_A.json) |
| `AA` | 杵臼（宋昭公） | [《史記・宋微子世家》][1759] | [JSON](l3c_zg4_f7z_AA.json) |

</details>

<details><summary><code>l8e_pxu_xre</code> 武公（趙世家趙君候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 武公 | [《史記・趙世家》][1764] | [JSON](l8e_pxu_xre.json) |
| `A` | 朝 | [《史記・趙世家》][1764] | [JSON](l8e_pxu_xre_A.json) |

</details>

<details><summary><code>l9e_fbr_36a</code> 倉（韓世家襄王候選）（9 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 倉 | [《史記・韓世家》][1766] | [JSON](l9e_fbr_36a.json) |
| `*A` | 韓王信（韓太尉） | [《史記・韓信盧綰列傳》][1814] | [JSON](l9e_fbr_36a_%2AA.json) |
| `*AA` | 韓王信太子未名 | [《史記・韓信盧綰列傳》][1814] | [JSON](l9e_fbr_36a_%2AAA.json) |
| `*AAA` | 韓嬰 | [《史記・韓信盧綰列傳》][1814] | [JSON](l9e_fbr_36a_%2AAAA.json) |
| `*AB` | 韓穨當 | [《史記・韓信盧綰列傳》][1814] | [JSON](l9e_fbr_36a_%2AAB.json) |
| `*AB*A` | 韓嫣 | [《史記・佞幸列傳》][1846] | [JSON](l9e_fbr_36a_%2AAB%2AA.json) |
| `*AB*B` | 韓說 | [《史記・東越列傳》][1835] | [JSON](l9e_fbr_36a_%2AAB%2AB.json) |
| `*AB*B*A` | 韓曾 | [《史記・韓信盧綰列傳》][1814] | [JSON](l9e_fbr_36a_%2AAB%2AB%2AA.json) |
| `*AB*BA` | 韓說子未名 | [《史記・韓信盧綰列傳》][1814] | [JSON](l9e_fbr_36a_%2AAB%2ABA.json) |

</details>

<details><summary><code>l9m_fpp_ts2</code> 皇甫稜（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 皇甫稜 | [《後漢書・皇甫張段列傳》][261] | [JSON](l9m_fpp_ts2.json) |
| `A` | 皇甫旗 | [《後漢書・皇甫張段列傳》][261] | [JSON](l9m_fpp_ts2_A.json) |
| `AA` | 皇甫規 | [《後漢書・皇甫張段列傳》][261]、[《後漢書・皇甫嵩朱儁列傳》][263] | [JSON](l9m_fpp_ts2_AA.json) |

</details>

<details><summary><code>lc5_nwz_ikf</code> 襲之〔宣之繼者〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 襲之〔宣之繼者〕 | [《宋書・后妃》][1975] | [JSON](lc5_nwz_ikf.json) |
| `A` | 祖憐〔襲之子〕 | [《宋書・后妃》][1975] | [JSON](lc5_nwz_ikf_A.json) |

</details>

<details><summary><code>lc6_cup_v9c</code> 稱（魯孝公）（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 稱（魯孝公） | [《史記・魯周公世家》][1754] | [JSON](lc6_cup_v9c.json) |
| `A` | 弗湟（魯惠公） | [《史記・魯周公世家》][1754] | [JSON](lc6_cup_v9c_A.json) |
| `AA` | 魯隱公 | [《史記・魯周公世家》][1754] | [JSON](lc6_cup_v9c_AA.json) |
| `AB` | 魯桓公 | [《史記・魯周公世家》][1754] | [JSON](lc6_cup_v9c_AB.json) |
| `ABA` | 季友（成季） | [《史記・魯周公世家》][1754] | [JSON](lc6_cup_v9c_ABA.json) |

</details>

<details><summary><code>lca_ywj_jjx</code> 李遜（九真太守）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李遜（九真太守） | [《宋書・良吏》][2177] | [JSON](lca_ywj_jjx.json) |
| `A` | 李弈（李遜子） | [《宋書・良吏》][2176] | [JSON](lca_ywj_jjx_A.json) |
| `B` | 李脫（交州李遜子） | [《宋書・良吏》][2176] | [JSON](lca_ywj_jjx_B.json) |

</details>

<details><summary><code>lcc_msq_vdt</code> 露（曹靖公）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 露（曹靖公） | [《史記・管蔡世家》][1756] | [JSON](lcc_msq_vdt.json) |
| `A` | 伯陽（曹君） | [《史記・管蔡世家》][1756] | [JSON](lcc_msq_vdt_A.json) |

</details>

<details><summary><code>let_bbo_dbf</code> 山曜〔宛句令〕（10 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 山曜〔宛句令〕 | [《晉書・山濤 王戎 郭舒 樂廣》][384] | [JSON](let_bbo_dbf.json) |
| `A` | 山濤 | [《晉書・山濤 王戎 郭舒 樂廣》][384] | [JSON](let_bbo_dbf_A.json) |
| `AA` | 山該〔字伯倫〕 | [《晉書・山濤 王戎 郭舒 樂廣》][384] | [JSON](let_bbo_dbf_AA.json) |
| `AAA` | 山瑋〔字彥祖〕 | [《晉書・山濤 王戎 郭舒 樂廣》][384] | [JSON](let_bbo_dbf_AAA.json) |
| `AAB` | 山世回 | [《晉書・山濤 王戎 郭舒 樂廣》][384] | [JSON](let_bbo_dbf_AAB.json) |
| `AB` | 山淳〔字子玄〕 | [《晉書・山濤 王戎 郭舒 樂廣》][384] | [JSON](let_bbo_dbf_AB.json) |
| `AC` | 山允〔字叔真〕 | [《晉書・山濤 王戎 郭舒 樂廣》][384] | [JSON](let_bbo_dbf_AC.json) |
| `AD` | 山謨〔字季長〕 | [《晉書・山濤 王戎 郭舒 樂廣》][384] | [JSON](let_bbo_dbf_AD.json) |
| `AE` | 山簡〔吊王衍幼子者〕 | [《晉書・山濤 王戎 郭舒 樂廣》][383] | [JSON](let_bbo_dbf_AE.json) |
| `AEA` | 山遐〔字彥林〕 | [《晉書・山濤 王戎 郭舒 樂廣》][385] | [JSON](let_bbo_dbf_AEA.json) |

</details>

<details><summary><code>lh2_c9g_7vs</code> 卓王孫（司馬相如列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 卓王孫 | [《史記・司馬相如列傳》][1838] | [JSON](lh2_c9g_7vs.json) |
| `A` | 文君 | [《史記・司馬相如列傳》][1838] | [JSON](lh2_c9g_7vs_A.json) |

</details>

<details><summary><code>li9_cmb_8ci</code> 滕公（本卷稱呼）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 滕公（本卷稱呼） | [《史記・樊酈滕灌列傳》][1816] | [JSON](li9_cmb_8ci.json) |
| `A` | 夏侯灶 | [《史記・樊酈滕灌列傳》][1816] | [JSON](li9_cmb_8ci_A.json) |
| `AA` | 夏侯賜 | [《史記・樊酈滕灌列傳》][1816] | [JSON](li9_cmb_8ci_AA.json) |
| `AAA` | 夏侯頗 | [《史記・樊酈滕灌列傳》][1816] | [JSON](li9_cmb_8ci_AAA.json) |

</details>

<details><summary><code>lig_lk5_s33</code> 蕭孝孫（蕭叡明父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蕭孝孫（蕭叡明父） | [《南齊書・孝義》][1233] | [JSON](lig_lk5_s33.json) |
| `A` | 蕭叡明（字景濟，南蘭陵人） | [《南齊書・孝義》][1233] | [JSON](lig_lk5_s33_A.json) |

</details>

<details><summary><code>liq_ch0_j1l</code> 侯文捍（南史作捍）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 侯文捍（南史作捍） | [《陳書・列傳第二: 杜僧明 周文育 侯安都》][86]、[《南史・杜僧明　周文育　侯瑱　侯安都　歐陽頠　黃法𣰰　淳于量　章昭達　吳明徹》][1494] | [JSON](liq_ch0_j1l.json) |
| `A` | 侯安都（字成師） | [《陳書・列傳第二: 杜僧明 周文育 侯安都》][86]、[《南史・杜僧明　周文育　侯瑱　侯安都　歐陽頠　黃法𣰰　淳于量　章昭達　吳明徹》][1494] | [JSON](liq_ch0_j1l_A.json) |

</details>

<details><summary><code>ll1_7jh_vr0</code> 鄭合（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 鄭合 | [《晉書・后妃下》][365] | [JSON](ll1_7jh_vr0.json) |
| `A` | 鄭愷 | [《晉書・后妃下》][365] | [JSON](ll1_7jh_vr0_A.json) |
| `AA` | 鄭阿春 | [《晉書・后妃下》][365] | [JSON](ll1_7jh_vr0_AA.json) |
| `AB` | 鄭氏（阿春妹，王褒妻） | [《晉書・后妃下》][365] | [JSON](ll1_7jh_vr0_AB.json) |
| `AC` | 鄭氏（阿春三妹，劉傭妻） | [《晉書・后妃下》][365] | [JSON](ll1_7jh_vr0_AC.json) |
| `AD` | 鄭氏（阿春幼妹，李氏妻） | [《晉書・后妃下》][365] | [JSON](ll1_7jh_vr0_AD.json) |

</details>

<details><summary><code>lmu_nbm_rzo</code> 燮（陳平公）（21 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 燮（陳平公） | [《史記・陳杞世家》][1757] | [JSON](lmu_nbm_rzo.json) |
| `A` | 圉（陳文公） | [《史記・陳杞世家》][1757] | [JSON](lmu_nbm_rzo_A.json) |
| `AA` | 佗（陳厲公） | [《史記・陳杞世家》][1757] | [JSON](lmu_nbm_rzo_AA.json) |
| `AAA` | 完（敬仲） | [《史記・田敬仲完世家》][1767] | [JSON](lmu_nbm_rzo_AAA.json) |
| `AAAA` | 稚孟夷 | [《史記・田敬仲完世家》][1767] | [JSON](lmu_nbm_rzo_AAAA.json) |
| `AAAAA` | 湣孟莊 | [《史記・田敬仲完世家》][1767] | [JSON](lmu_nbm_rzo_AAAAA.json) |
| `AAAAAA` | 田文子須無 | [《史記・田敬仲完世家》][1767] | [JSON](lmu_nbm_rzo_AAAAAA.json) |
| `AAAAAAA` | 田桓子無宇 | [《史記・田敬仲完世家》][1767] | [JSON](lmu_nbm_rzo_AAAAAAA.json) |
| `AAAAAAAA` | 武子開 | [《史記・田敬仲完世家》][1767] | [JSON](lmu_nbm_rzo_AAAAAAAA.json) |
| `AAAAAAAB` | 田釐子乞 | [《史記・田敬仲完世家》][1767] | [JSON](lmu_nbm_rzo_AAAAAAAB.json) |
| `AAAAAAABA` | 田常 | [《史記・田敬仲完世家》][1767] | [JSON](lmu_nbm_rzo_AAAAAAABA.json) |
| `AAAAAAABAA` | 田襄子盤 | [《史記・田敬仲完世家》][1767] | [JSON](lmu_nbm_rzo_AAAAAAABAA.json) |
| `AAAAAAABAAA` | 田莊子白 | [《史記・田敬仲完世家》][1767] | [JSON](lmu_nbm_rzo_AAAAAAABAAA.json) |
| `AAAAAAABAAAA` | 太公和 | [《史記・田敬仲完世家》][1767] | [JSON](lmu_nbm_rzo_AAAAAAABAAAA.json) |
| `AAAAAAABAAAAA` | 桓公午 | [《史記・扁鵲倉公列傳》][1826] | [JSON](lmu_nbm_rzo_AAAAAAABAAAAA.json) |
| `AAAAAAABAAAAAA` | 因齊 | [《史記・田敬仲完世家》][1767] | [JSON](lmu_nbm_rzo_AAAAAAABAAAAAA.json) |
| `AAAAAAABAAAAAAA` | 辟彊 | [《史記・田敬仲完世家》][1767]、[《史記・孟嘗君列傳》][1796] | [JSON](lmu_nbm_rzo_AAAAAAABAAAAAAA.json) |
| `AAAAAAABAAAAAAAA` | 齊湣王 | [《史記・孟嘗君列傳》][1796] | [JSON](lmu_nbm_rzo_AAAAAAABAAAAAAAA.json) |
| `AB` | 鮑（陳桓公） | [《史記・陳杞世家》][1757] | [JSON](lmu_nbm_rzo_AB.json) |
| `ABA` | 免（陳桓公太子） | [《史記・陳杞世家》][1757] | [JSON](lmu_nbm_rzo_ABA.json) |
| `ABB` | 躍（陳利公） | [《史記・陳杞世家》][1757] | [JSON](lmu_nbm_rzo_ABB.json) |

</details>

<details><summary><code>lpo_z63_vzb</code> 諸葛瑾（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 諸葛瑾 | [《三國志・張顧諸葛步傳》][1646] | [JSON](lpo_z63_vzb.json) |
| `A` | 諸葛氏〔諸葛瑾女、張承妻〕 | [《三國志・張顧諸葛步傳》][1640] | [JSON](lpo_z63_vzb_A.json) |
| `B` | 諸葛融 | [《三國志・張顧諸葛步傳》][1647] | [JSON](lpo_z63_vzb_B.json) |
| `C` | 諸葛恪 | [《三國志・諸葛滕二孫濮陽傳》][1731] | [JSON](lpo_z63_vzb_C.json) |
| `CA` | 諸葛建 | [《三國志・諸葛滕二孫濮陽傳》][1731] | [JSON](lpo_z63_vzb_CA.json) |
| `CB` | 諸葛竦（諸葛恪子、滕胤女婿） | [《三國志・諸葛滕二孫濮陽傳》][1731] | [JSON](lpo_z63_vzb_CB.json) |
| `CC` | 諸葛綽（諸葛恪長子，騎都尉） | [《三國志・諸葛滕二孫濮陽傳》][1731] | [JSON](lpo_z63_vzb_CC.json) |

</details>

<details><summary><code>lq1_g7a_qay</code> 解結〔和郁宣詔之副〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 解結〔和郁宣詔之副〕 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][516] | [JSON](lq1_g7a_qay.json) |
| `A` | 解氏〔解結女、未適裴氏〕 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][516] | [JSON](lq1_g7a_qay_A.json) |

</details>

<details><summary><code>lrg_cze_g1l</code> 蘇峻（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蘇峻 | [《晉書・溫嶠 郗鑒》][596]、[《晉書・庾亮》][652]、[《晉書・叛臣三》][727] | [JSON](lrg_cze_g1l.json) |
| `A` | 蘇碩 | [《晉書・叛臣三》][727] | [JSON](lrg_cze_g1l_A.json) |

</details>

<details><summary><code>lrq_cdc_wxj</code> 叡（王懿兄，字元德）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 叡（王懿兄，字元德） | [《宋書・趙倫之 王懿 張邵》][1990]、[《宋書・趙倫之 王懿 張邵》][1989] | [JSON](lrq_cdc_wxj.json) |
| `A` | 方回（元德子） | [《南史・王懿　到彥之　垣護之　張興世》][1417]、[《宋書・趙倫之 王懿 張邵》][1990]、[《宋書・趙倫之 王懿 張邵》][1989] | [JSON](lrq_cdc_wxj_A.json) |

</details>

<details><summary><code>lt4_hpv_4ku</code> 武成王（燕君）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 武成王（燕君） | [《史記・燕召公世家》][1755] | [JSON](lt4_hpv_4ku.json) |
| `A` | 孝王（燕君） | [《史記・燕召公世家》][1755] | [JSON](lt4_hpv_4ku_A.json) |
| `AA` | 燕王喜 | [《史記・燕召公世家》][1755] | [JSON](lt4_hpv_4ku_AA.json) |

</details>

<details><summary><code>lws_bqy_5uq</code> 孫宏〔孫楚父、南陽太守〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫宏〔孫楚父、南陽太守〕 | [《晉書・江統 孫楚》][448] | [JSON](lws_bqy_5uq.json) |
| `A` | 孫楚 | [《晉書・江統 孫楚》][448] | [JSON](lws_bqy_5uq_A.json) |

</details>

<details><summary><code>lxy_zsx_o2z</code> 崔參〔清河、溫嶠外祖〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 崔參〔清河、溫嶠外祖〕 | [《世說新語・尤悔》][1924] | [JSON](lxy_zsx_o2z.json) |
| `A` | 清河崔氏〔溫嶠母〕 | [《晉書・溫嶠 郗鑒》][596]、[《世說新語・尤悔》][1924] | [JSON](lxy_zsx_o2z_A.json) |

</details>

<details><summary><code>m0b_b5e_153</code> 田常（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 田常 | [《史記・齊太公世家》][1753] | [JSON](m0b_b5e_153.json) |
| `**A` | 田和 | [《史記・六國年表》][2521] | [JSON](m0b_b5e_153_%2A%2AA.json) |

</details>

<details><summary><code>m2s_dhe_1kk</code> 鍾曅（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 鍾曅 | [《晉書・應詹 甘卓 卞壼 劉超 鍾雅》][634] | [JSON](m2s_dhe_1kk.json) |
| `A` | 鍾雅〔本紀來源局部〕 | [《晉書・劉琨 祖逖》][538] | [JSON](m2s_dhe_1kk_A.json) |

</details>

<details><summary><code>m3u_w8n_d2k</code> 蕤〔東萊王，顒表所舉〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蕤〔東萊王，顒表所舉〕 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][491]、[《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][493]、[《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][496]、[《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][484] | [JSON](m3u_w8n_d2k.json) |
| `A` | 司馬遵〔東萊王蕤子、為成都王穎嗣〕 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][496] | [JSON](m3u_w8n_d2k_A.json) |

</details>

<details><summary><code>m47_vf8_hdq</code> 韓術（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 韓術 | [《新唐書・宰相世系三上》][2352] | [JSON](m47_vf8_hdq.json) |
| `A` | 韓純 | [《新唐書・宰相世系三上》][2352] | [JSON](m47_vf8_hdq_A.json) |
| `AA` | 韓暨 | [《三國志・桓二陳徐衞盧傳》][1578] | [JSON](m47_vf8_hdq_AA.json) |

</details>

<details><summary><code>m4d_lon_pyg</code> 王廣之（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王廣之 | [《南齊書・劉懷珍 李安民 王玄載》][1067] | [JSON](m4d_lon_pyg.json) |
| `A` | 王珍國（字德重） | [《梁書・王珍國 馬仙琕 張齊》][888] | [JSON](m4d_lon_pyg_A.json) |

</details>

<details><summary><code>m59_oif_ju9</code> 元顥〔楊侃傳〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 元顥〔楊侃傳〕 | [《魏書・楊播》][2316] | [JSON](m59_oif_ju9.json) |
| `A` | 冠受〔元顥子〕 | [《魏書・楊播》][2315] | [JSON](m59_oif_ju9_A.json) |

</details>

<details><summary><code>m5k_t3s_umk</code> 簫宏〔臨川王，楊舒墓誌〕（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 簫宏〔臨川王，楊舒墓誌〕 | [《梁書・太祖五王》][908] | [JSON](m5k_t3s_umk.json) |
| `A` | 蕭正德（字公和，臨賀王） | [《南史・梁宗室上》][1471] | [JSON](m5k_t3s_umk_A.json) |
| `B` | 蕭正立（字公山，建安侯） | [《梁書・太祖五王》][908] | [JSON](m5k_t3s_umk_B.json) |
| `BA` | 蕭賁（字世文，建安侯） | [《梁書・太祖五王》][908]、[《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][964] | [JSON](m5k_t3s_umk_BA.json) |

</details>

<details><summary><code>m6g_q90_4ks</code> 唐岳（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 唐岳 | [《唐儉墓誌・節錄》][174] | [JSON](m6g_q90_4ks.json) |
| `A` | 唐靈芝 | [《唐儉墓誌・節錄》][174] | [JSON](m6g_q90_4ks_A.json) |
| `AA` | 唐邕 | [《唐儉墓誌・節錄》][174]、[《舊唐書・列傳第八: 唐儉 長孫順德 劉弘基 殷嶠 劉政會 柴紹 武士彠》][774]、[《新唐書・屈突通　尉遲恭　張公謹　秦瓊　唐儉　段志玄》][2363] | [JSON](m6g_q90_4ks_AA.json) |
| `AAA` | 唐鑒 | [《唐儉墓誌・節錄》][174]、[《舊唐書・列傳第八: 唐儉 長孫順德 劉弘基 殷嶠 劉政會 柴紹 武士彠》][774]、[《新唐書・屈突通　尉遲恭　張公謹　秦瓊　唐儉　段志玄》][2363] | [JSON](m6g_q90_4ks_AAA.json) |
| `AAAA` | 唐儉 | [《舊唐書・列傳第八: 唐儉 長孫順德 劉弘基 殷嶠 劉政會 柴紹 武士彠》][774] | [JSON](m6g_q90_4ks_AAAA.json) |
| `AAAAA` | 唐義識 | [《舊唐書・列傳第八: 唐儉 長孫順德 劉弘基 殷嶠 劉政會 柴紹 武士彠》][774]、[《新唐書・諸帝公主》][2358] | [JSON](m6g_q90_4ks_AAAAA.json) |
| `AAAAB` | 唐觀 | [《舊唐書・列傳第八: 唐儉 長孫順德 劉弘基 殷嶠 劉政會 柴紹 武士彠》][774] | [JSON](m6g_q90_4ks_AAAAB.json) |

</details>

<details><summary><code>m83_vub_zec</code> 孔煒（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孔煒 | [《晉書・邵續 李矩 段匹磾 魏浚 郭默》][542] | [JSON](m83_vub_zec.json) |
| `A` | 孔氏〔孔煒女、蓋肫所略〕 | [《晉書・邵續 李矩 段匹磾 魏浚 郭默》][542] | [JSON](m83_vub_zec_A.json) |

</details>

<details><summary><code>m8d_pnd_ias</code> 惠侯（燕君）（10 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 惠侯（燕君） | [《史記・燕召公世家》][1755] | [JSON](m8d_pnd_ias.json) |
| `A` | 釐侯（燕君） | [《史記・燕召公世家》][1755] | [JSON](m8d_pnd_ias_A.json) |
| `AA` | 頃侯（燕君） | [《史記・燕召公世家》][1755] | [JSON](m8d_pnd_ias_AA.json) |
| `AAA` | 哀侯（燕君） | [《史記・燕召公世家》][1755] | [JSON](m8d_pnd_ias_AAA.json) |
| `AAAA` | 鄭侯（燕君） | [《史記・燕召公世家》][1755] | [JSON](m8d_pnd_ias_AAAA.json) |
| `AAAAA` | 繆侯（燕君） | [《史記・燕召公世家》][1755] | [JSON](m8d_pnd_ias_AAAAA.json) |
| `AAAAAA` | 宣侯（燕君） | [《史記・燕召公世家》][1755] | [JSON](m8d_pnd_ias_AAAAAA.json) |
| `AAAAAAA` | 桓侯（燕君） | [《史記・燕召公世家》][1755] | [JSON](m8d_pnd_ias_AAAAAAA.json) |
| `AAAAAAAA` | 燕莊公 | [《史記・齊太公世家》][1753]、[《史記・燕召公世家》][1755] | [JSON](m8d_pnd_ias_AAAAAAAA.json) |
| `AAAAAAAAA` | 襄公（燕君） | [《史記・燕召公世家》][1755] | [JSON](m8d_pnd_ias_AAAAAAAAA.json) |

</details>

<details><summary><code>m8n_ntm_79h</code> 盧植（25 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 盧植 | [《後漢書・吳延史盧趙列傳》][260] | [JSON](m8n_ntm_79h.json) |
| `A` | 盧毓 | [《三國志・桓二陳徐衞盧傳》][1578] | [JSON](m8n_ntm_79h_A.json) |
| `A*A` | 藩〔盧毓孫〕 | [《三國志・桓二陳徐衞盧傳》][1578] | [JSON](m8n_ntm_79h_A%2AA.json) |
| `AA` | 盧欽〔舉王衍者〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][399] | [JSON](m8n_ntm_79h_AA.json) |
| `AAA` | 盧浮 | [《三國志・桓二陳徐衞盧傳》][1578] | [JSON](m8n_ntm_79h_AAA.json) |
| `AB` | 盧珽 | [《三國志・桓二陳徐衞盧傳》][1578] | [JSON](m8n_ntm_79h_AB.json) |
| `ABA` | 皓〔盧珽子〕 | [《三國志・桓二陳徐衞盧傳》][1578] | [JSON](m8n_ntm_79h_ABA.json) |
| `ABB` | 盧志 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][401] | [JSON](m8n_ntm_79h_ABB.json) |
| `ABBA` | 盧諶 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][397] | [JSON](m8n_ntm_79h_ABBA.json) |
| `ABBA*A` | 盧嘏（盧循父） | [《晉書・叛臣三》][726]、[《宋書・孫處 蒯恩 劉鍾 虞丘進》][2064]、[《宋書・良吏》][2176] | [JSON](m8n_ntm_79h_ABBA%2AA.json) |
| `ABBA*AA` | 盧循 | [《宋書・良吏》][2176] | [JSON](m8n_ntm_79h_ABBA%2AAA.json) |
| `ABBAA` | 偃〔盧諶子〕 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2299]、[《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2300] | [JSON](m8n_ntm_79h_ABBAA.json) |
| `ABBAAA` | 邈〔偃子〕 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2299]、[《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2300]、[《魏書・盧玄》][2312] | [JSON](m8n_ntm_79h_ABBAAA.json) |
| `ABBAAAA` | 盧玄〔字子真〕 | [《魏書・盧玄》][2312] | [JSON](m8n_ntm_79h_ABBAAAA.json) |
| `ABBAAAAA` | 盧度世 | [《魏書・盧玄》][2311] | [JSON](m8n_ntm_79h_ABBAAAAA.json) |
| `ABBAAAAAA` | 盧淵 | [《魏書・盧玄》][2311] | [JSON](m8n_ntm_79h_ABBAAAAAA.json) |
| `ABBAAAAAAA` | 盧道亮 | [《魏書・刁雍 王慧龍 韓延之 袁式》][2306] | [JSON](m8n_ntm_79h_ABBAAAAAAA.json) |
| `ABBAAAAAAAA` | 盧思道 | [《隋書・列傳第22 盧思道 李孝貞 薛道衡》][2246] | [JSON](m8n_ntm_79h_ABBAAAAAAAA.json) |
| `ABBAAAAAAAAA` | 盧赤松 | [《舊唐書・列傳第三十一: 崔敦禮 盧承慶 劉祥道 李敬玄 李義琰 孫處約 樂彥瑋 趙仁本》][818]、[《隋書・列傳第22 盧思道 李孝貞 薛道衡》][2246]、[《新唐書・杜正倫　崔知溫　高智周　郭正一　趙弘智　崔敦禮　楊弘禮　盧承慶　劉祥道　李敬玄　劉德威　孫處約　邢文偉》][2387] | [JSON](m8n_ntm_79h_ABBAAAAAAAAA.json) |
| `ABBAAAAAAAAAA` | 盧承慶 | [《舊唐書・列傳第三十一: 崔敦禮 盧承慶 劉祥道 李敬玄 李義琰 孫處約 樂彥瑋 趙仁本》][818] | [JSON](m8n_ntm_79h_ABBAAAAAAAAAA.json) |
| `ABBAAAAAAB` | 盧道將 | [《北史・盧玄 盧柔 盧觀 盧同 盧誕》][31]、[《魏書・盧玄》][2311] | [JSON](m8n_ntm_79h_ABBAAAAAAB.json) |
| `ABBAAAAAAC` | 盧道舒 | [《魏書・盧玄》][2311] | [JSON](m8n_ntm_79h_ABBAAAAAAC.json) |
| `ABBAAAAAB` | 盧氏〔陸昕之母〕 | [《魏書・陸俟》][2308] | [JSON](m8n_ntm_79h_ABBAAAAAB.json) |
| `ABBB` | 盧謐〔盧志子〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][401] | [JSON](m8n_ntm_79h_ABBB.json) |
| `ABBC` | 盧詵〔盧志子〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][401] | [JSON](m8n_ntm_79h_ABBC.json) |

</details>

<details><summary><code>m9n_b6v_wo0</code> 梁孝王（本卷未名）（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 梁孝王（本卷未名） | [《史記・孝景本紀》][1749] | [JSON](m9n_b6v_wo0.json) |
| `A` | 明（梁孝王子） | [《史記・孝景本紀》][1749] | [JSON](m9n_b6v_wo0_A.json) |
| `B` | 彭離（梁孝王子） | [《史記・孝景本紀》][1749] | [JSON](m9n_b6v_wo0_B.json) |
| `C` | 定（梁孝王子） | [《史記・孝景本紀》][1749] | [JSON](m9n_b6v_wo0_C.json) |
| `D` | 不識（梁孝王子） | [《史記・孝景本紀》][1749] | [JSON](m9n_b6v_wo0_D.json) |

</details>

<details><summary><code>mad_l88_njl</code> 王珪之（撰《齊職儀》）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王珪之（撰《齊職儀》） | [《南齊書・文學》][1220] | [JSON](mad_l88_njl.json) |
| `A` | 王顥（王珪之子） | [《南齊書・文學》][1220]、[《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1404] | [JSON](mad_l88_njl_A.json) |

</details>

<details><summary><code>maz_aq2_t5g</code> 季勝（趙世家祖系候選）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 季勝 | [《史記・趙世家》][1764] | [JSON](maz_aq2_t5g.json) |
| `A` | 孟增 | [《史記・趙世家》][1764] | [JSON](maz_aq2_t5g_A.json) |
| `AA` | 衡父 | [《史記・趙世家》][1764] | [JSON](maz_aq2_t5g_AA.json) |
| `AAA` | 造父 | [《史記・趙世家》][1764] | [JSON](maz_aq2_t5g_AAA.json) |

</details>

<details><summary><code>mce_o3w_ao1</code> 于翻〔永超〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 于翻〔永超〕 | [《魏書・于栗磾》][2303] | [JSON](mce_o3w_ao1.json) |
| `A` | 于世衡 | [《魏書・于栗磾》][2303] | [JSON](mce_o3w_ao1_A.json) |

</details>

<details><summary><code>mfd_id2_bu3</code> 劉乂（脩武令）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉乂（脩武令） | [《劉媚子石墓誌・全文》][154] | [JSON](mfd_id2_bu3.json) |
| `A` | 劉璞（光祿勳、東昌男） | [《劉媚子磚墓誌・現可釋讀部分》][153]、[《劉媚子石墓誌・全文》][154] | [JSON](mfd_id2_bu3_A.json) |
| `AA` | 劉媚子（王建之妻） | [《劉媚子磚墓誌・現可釋讀部分》][153]、[《劉媚子石墓誌・全文》][154] | [JSON](mfd_id2_bu3_AA.json) |

</details>

<details><summary><code>mgg_1cx_qzf</code> 葛悌（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 葛悌 | [《晉書・郭璞 葛洪》][645] | [JSON](mgg_1cx_qzf.json) |
| `A` | 葛洪 | [《晉書・郭璞 葛洪》][645] | [JSON](mgg_1cx_qzf_A.json) |

</details>

<details><summary><code>mgh_3bh_rit</code> 周厲王（鄭世家候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 周厲王 | [《史記・鄭世家》][1763] | [JSON](mgh_3bh_rit.json) |
| `A` | 友 | [《史記・鄭世家》][1763] | [JSON](mgh_3bh_rit_A.json) |
| `AA` | 掘突 | [《史記・鄭世家》][1763] | [JSON](mgh_3bh_rit_AA.json) |

</details>

<details><summary><code>mgo_0pm_n6l</code> 柳軌〔晉吏部尚書〕（43 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 柳軌〔晉吏部尚書〕 | [《新唐書・宰相世系三上》][2351] | [JSON](mgo_0pm_n6l.json) |
| `A` | 柳景猷 | [《新唐書・宰相世系三上》][2351] | [JSON](mgo_0pm_n6l_A.json) |
| `AA` | 柳耆 | [《新唐書・宰相世系三上》][2351] | [JSON](mgo_0pm_n6l_AA.json) |
| `AB` | 柳純〔平陽太守不拜〕 | [《新唐書・宰相世系三上》][2351] | [JSON](mgo_0pm_n6l_AB.json) |
| `ABA` | 柳卓 | [《宋書・柳元景 顏師伯 沈慶之》][2151]、[《新唐書・宰相世系三上》][2351]、[《周書・列傳第34 蕭撝 蕭世怡 蕭圓肅 蕭大圜 宗懍 劉璠 柳霞》][2457] | [JSON](mgo_0pm_n6l_ABA.json) |
| `ABAA` | 柳恬 | [《宋書・柳元景 顏師伯 沈慶之》][2151]、[《新唐書・宰相世系三上》][2351]、[新唐書卷73上宰相世系表（選列）][2539] | [JSON](mgo_0pm_n6l_ABAA.json) |
| `ABAAA` | 柳憑 | [《南齊書・柳世隆 張瑰》][1061]、[《宋書・柳元景 顏師伯 沈慶之》][2151]、[新唐書卷73上宰相世系表（選列）][2539] | [JSON](mgo_0pm_n6l_ABAAA.json) |
| `ABAAAA` | 柳叔宗 | [《南齊書・柳世隆 張瑰》][1061]、[《南史・柳元景》][1443]、[新唐書卷73上宰相世系表（選列）][2539] | [JSON](mgo_0pm_n6l_ABAAAA.json) |
| `ABAAAAA` | 柳世隆 | [《梁書・柳惔 弟忱 席闡文 韋叡 族弟愛》][878]、[《南齊書・柳世隆 張瑰》][1061]、[《南史・柳元景》][1443] | [JSON](mgo_0pm_n6l_ABAAAAA.json) |
| `ABAAAAAA` | 柳惲（字文暢） | [《南史・柳元景》][1445] | [JSON](mgo_0pm_n6l_ABAAAAAA.json) |
| `ABAAAAAAA` | 柳偃（字彥遊） | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][893]、[《南史・柳元景》][1445] | [JSON](mgo_0pm_n6l_ABAAAAAAA.json) |
| `ABAAAAAAAA` | 柳敬言（陳宣帝皇后） | [《陳書・列傳第三十: 始興王叔陵 新安王伯固》][133] | [JSON](mgo_0pm_n6l_ABAAAAAAAA.json) |
| `ABAAAAAAAB` | 柳盼（柳敬言弟） | [《陳書・皇后》][78] | [JSON](mgo_0pm_n6l_ABAAAAAAAB.json) |
| `ABAAAAAB` | 柳悅 | [《南史・柳元景》][1443] | [JSON](mgo_0pm_n6l_ABAAAAAB.json) |
| `ABAAAAAC` | 柳惔 | [《梁書・柳惔 弟忱 席闡文 韋叡 族弟愛》][878] | [JSON](mgo_0pm_n6l_ABAAAAAC.json) |
| `ABAAAAACA` | 柳照 | [《梁書・柳惔 弟忱 席闡文 韋叡 族弟愛》][878]、[《南史・柳元景》][1443] | [JSON](mgo_0pm_n6l_ABAAAAACA.json) |
| `ABAAAAAD` | 柳忱 | [《梁書・柳惔 弟忱 席闡文 韋叡 族弟愛》][878] | [JSON](mgo_0pm_n6l_ABAAAAAD.json) |
| `ABAAAAADA` | 柳範 | [《梁書・柳惔 弟忱 席闡文 韋叡 族弟愛》][878] | [JSON](mgo_0pm_n6l_ABAAAAADA.json) |
| `ABAAAB` | 柳元景 | [《宋書・朱脩之 宗愨 王玄謨》][2148] | [JSON](mgo_0pm_n6l_ABAAAB.json) |
| `ABAAABA` | 柳慶宗 | [《宋書・柳元景 顏師伯 沈慶之》][2150] | [JSON](mgo_0pm_n6l_ABAAABA.json) |
| `ABAAABB` | 柳嗣宗 | [《宋書・柳元景 顏師伯 沈慶之》][2150] | [JSON](mgo_0pm_n6l_ABAAABB.json) |
| `ABAAABBA` | 柳纂〔柳嗣宗子〕 | [《宋書・柳元景 顏師伯 沈慶之》][2150] | [JSON](mgo_0pm_n6l_ABAAABBA.json) |
| `ABAAABC` | 柳紹宗 | [《宋書・柳元景 顏師伯 沈慶之》][2150] | [JSON](mgo_0pm_n6l_ABAAABC.json) |
| `ABAAABD` | 柳共宗 | [《宋書・柳元景 顏師伯 沈慶之》][2150] | [JSON](mgo_0pm_n6l_ABAAABD.json) |
| `ABAAABE` | 柳孝宗 | [《宋書・柳元景 顏師伯 沈慶之》][2150] | [JSON](mgo_0pm_n6l_ABAAABE.json) |
| `ABAAABF` | 柳文宗 | [《宋書・柳元景 顏師伯 沈慶之》][2150] | [JSON](mgo_0pm_n6l_ABAAABF.json) |
| `ABAAABG` | 柳仲宗 | [《宋書・柳元景 顏師伯 沈慶之》][2150] | [JSON](mgo_0pm_n6l_ABAAABG.json) |
| `ABAAABH` | 柳成宗 | [《宋書・柳元景 顏師伯 沈慶之》][2150] | [JSON](mgo_0pm_n6l_ABAAABH.json) |
| `ABAAABI` | 柳季宗 | [《宋書・柳元景 顏師伯 沈慶之》][2150] | [JSON](mgo_0pm_n6l_ABAAABI.json) |
| `ABAAABJ` | 柳承宗 | [《宋書・柳元景 顏師伯 沈慶之》][2150] | [JSON](mgo_0pm_n6l_ABAAABJ.json) |
| `ABAAAC` | 柳僧景（柳元景弟） | [《宋書・朱脩之 宗愨 王玄謨》][2148] | [JSON](mgo_0pm_n6l_ABAAAC.json) |
| `ABAAAD` | 柳叔珍（義陽內史） | [《南史・柳元景》][1444] | [JSON](mgo_0pm_n6l_ABAAAD.json) |
| `ABAAADA` | 柳慶遠（字文和） | [《梁書・王茂 曹景宗 柳慶遠》][875]、[《南史・柳元景》][1444] | [JSON](mgo_0pm_n6l_ABAAADA.json) |
| `ABAAADAA` | 柳津（字元舉） | [《南史・柳元景》][1444] | [JSON](mgo_0pm_n6l_ABAAADAA.json) |
| `ABAAADAAA` | 柳仲禮（司州刺史） | [《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][964]、[《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][966] | [JSON](mgo_0pm_n6l_ABAAADAAA.json) |
| `ABAAADAAB` | 柳敬禮（柳仲禮弟） | [《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][964] | [JSON](mgo_0pm_n6l_ABAAADAAB.json) |
| `ABAAADB` | 柳季遠 | [《北史・韓襃 趙肅 張軌 李彥 郭彥 梁昕 皇甫璠 辛慶之 王子直 杜杲 呂思禮 徐招 檀翥 孟信 宗懍 劉璠 柳遐》][53]、[《隋書・列傳第31 李諤 鮑宏 裴政 柳莊 源師 郎茂 高構 張虔威 榮毗 陸知命 房彥謙》][2257]、[《周書・列傳第34 蕭撝 蕭世怡 蕭圓肅 蕭大圜 宗懍 劉璠 柳霞》][2457] | [JSON](mgo_0pm_n6l_ABAAADB.json) |
| `ABAAADBA` | 柳遐 | [《北史・韓襃 趙肅 張軌 李彥 郭彥 梁昕 皇甫璠 辛慶之 王子直 杜杲 呂思禮 徐招 檀翥 孟信 宗懍 劉璠 柳遐》][53]、[《周書・列傳第34 蕭撝 蕭世怡 蕭圓肅 蕭大圜 宗懍 劉璠 柳霞》][2457] | [JSON](mgo_0pm_n6l_ABAAADBA.json) |
| `ABAAADBAA` | 柳莊〔字思敬〕 | [《北史・韓襃 趙肅 張軌 李彥 郭彥 梁昕 皇甫璠 辛慶之 王子直 杜杲 呂思禮 徐招 檀翥 孟信 宗懍 劉璠 柳遐》][53] | [JSON](mgo_0pm_n6l_ABAAADBAA.json) |
| `ABAAADBAB` | 柳靖 | [《北史・韓襃 趙肅 張軌 李彥 郭彥 梁昕 皇甫璠 辛慶之 王子直 杜杲 呂思禮 徐招 檀翥 孟信 宗懍 劉璠 柳遐》][53] | [JSON](mgo_0pm_n6l_ABAAADBAB.json) |
| `ABAB` | 柳輔〔卓子〕 | [《新唐書・宰相世系三上》][2351] | [JSON](mgo_0pm_n6l_ABAB.json) |
| `ABAC` | 柳傑〔卓子〕 | [《新唐書・宰相世系三上》][2351] | [JSON](mgo_0pm_n6l_ABAC.json) |
| `ABAD` | 柳奮〔卓子〕 | [《新唐書・宰相世系三上》][2351] | [JSON](mgo_0pm_n6l_ABAD.json) |

</details>

<details><summary><code>mgw_dol_v8g</code> 李義琛（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李義琛 | [《新唐書・長孫無忌　褚遂良　韓瑗　來濟　李義琰　上官儀》][2382] | [JSON](mgw_dol_v8g.json) |
| `A` | 李綰 | [《新唐書・長孫無忌　褚遂良　韓瑗　來濟　李義琰　上官儀》][2382] | [JSON](mgw_dol_v8g_A.json) |

</details>

<details><summary><code>mj8_5ic_4kk</code> 殷道鸞（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 殷道鸞 | [《宋書・謝晦》][1984]、[《宋書・謝晦》][1985] | [JSON](mj8_5ic_4kk.json) |
| `A` | 殷琰 | [《宋書・胡藩 劉康祖 垣護之 張興世》][2101] | [JSON](mj8_5ic_4kk_A.json) |

</details>

<details><summary><code>mnv_izb_7w3</code> 蕭景〔吳平侯〕（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蕭景〔吳平侯〕 | [《梁書・裴子野 顧協 徐摛 鮑泉》][944]、[《南史・梁宗室上》][1470] | [JSON](mnv_izb_7w3.json) |
| `A` | 蕭勸（字文肅） | [《南史・梁宗室上》][1470] | [JSON](mnv_izb_7w3_A.json) |
| `B` | 蕭勉（字文祗） | [《南史・梁宗室上》][1470] | [JSON](mnv_izb_7w3_B.json) |
| `C` | 蕭勃（曲江鄕侯） | [《陳書・列傳第十一: 王沖 王通 袁敬》][102]、[《南史・王誕　王華　王惠　王彧》][1383]、[《南史・梁宗室上》][1470] | [JSON](mnv_izb_7w3_C.json) |
| `D` | 蕭勱〔吳平侯〕 | [《南史・梁宗室上》][1470] | [JSON](mnv_izb_7w3_D.json) |

</details>

<details><summary><code>mo6_e25_hpq</code> 張允（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張允 | [《三國志・虞陸張駱陸吾朱傳》][1693] | [JSON](mo6_e25_hpq.json) |
| `A` | 張祗 | [《三國志・虞陸張駱陸吾朱傳》][1693] | [JSON](mo6_e25_hpq_A.json) |
| `B` | 張溫 | [《三國志・虞陸張駱陸吾朱傳》][1693] | [JSON](mo6_e25_hpq_B.json) |

</details>

<details><summary><code>mq9_7si_c7i</code> 愛新覺羅奕劻（慶親王）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 愛新覺羅奕劻（慶親王） | [《清史稿・卷25》][1521] | [JSON](mq9_7si_c7i.json) |
| `A` | 愛新覺羅載振（慶親王） | [《慶親王載振承襲冊頁・慶親王載振承襲冊頁》][1500] | [JSON](mq9_7si_c7i_A.json) |

</details>

<details><summary><code>mr2_8h9_bgl</code> 沈曇慶（徐州刺史，沈儼之父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 沈曇慶（徐州刺史，沈儼之父） | [《南齊書・高逸》][1231] | [JSON](mr2_8h9_bgl.json) |
| `A` | 沈儼之（字士恭） | [《南齊書・高逸》][1231] | [JSON](mr2_8h9_bgl_A.json) |

</details>

<details><summary><code>ms3_fa1_ps9</code> 田生（荊燕世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 田生 | [《史記・荊燕世家》][1772] | [JSON](ms3_fa1_ps9.json) |
| `A` | 田生子 | [《史記・荊燕世家》][1772] | [JSON](ms3_fa1_ps9_A.json) |

</details>

<details><summary><code>muq_yy8_8er</code> 寤生（鄭世家莊公候選）（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 寤生 | [《史記・鄭世家》][1763] | [JSON](muq_yy8_8er.json) |
| `A` | 忽 | [《史記・鄭世家》][1763] | [JSON](muq_yy8_8er_A.json) |
| `B` | 突 | [《史記・鄭世家》][1763] | [JSON](muq_yy8_8er_B.json) |
| `BA` | 鄭文公（重耳過國者） | [《史記・鄭世家》][1763] | [JSON](muq_yy8_8er_BA.json) |
| `BAA` | 蘭 | [《史記・鄭世家》][1763] | [JSON](muq_yy8_8er_BAA.json) |

</details>

<details><summary><code>muy_lgq_eek</code> 孫曆（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫曆 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][512] | [JSON](muy_lgq_eek.json) |
| `A` | 孫旂 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][512] | [JSON](muy_lgq_eek_A.json) |
| `AA` | 孫弼〔趙王倫黨、宣化闥被斬〕 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][512] | [JSON](muy_lgq_eek_AA.json) |
| `AB` | 孫回 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][512] | [JSON](muy_lgq_eek_AB.json) |

</details>

<details><summary><code>mwc_md4_l0g</code> 王含（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王含 | [《晉書・叛臣一》][720] | [JSON](mwc_md4_l0g.json) |
| `A` | 王應 | [《晉書・叛臣一》][720] | [JSON](mwc_md4_l0g_A.json) |
| `B` | 王瑜〔王含子、散騎常侍〕 | [《晉書・叛臣一》][720] | [JSON](mwc_md4_l0g_B.json) |

</details>

<details><summary><code>mx1_9wy_76l</code> 淳于伯（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 淳于伯 | [《晉書・劉隗 刁協 戴若思 周顗》][624] | [JSON](mx1_9wy_76l.json) |
| `A` | 淳于忠〔淳于伯子〕 | [《晉書・劉隗 刁協 戴若思 周顗》][624] | [JSON](mx1_9wy_76l_A.json) |

</details>

<details><summary><code>mxz_qw8_acd</code> 王揖（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王揖 | [《南史・王曇首》][1365]、[《南史・王曇首》][1369] | [JSON](mxz_qw8_acd.json) |
| `A` | 王筠 | [《梁書・王僧孺 張率 劉孝綽 王筠》][949]、[《梁書・王僧孺 張率 劉孝綽 王筠》][948] | [JSON](mxz_qw8_acd_A.json) |
| `AA` | 王祥（王筠子） | [《南史・王曇首》][1367]、[《南史・王曇首》][1366]、[《隋書・文學》][2265] | [JSON](mxz_qw8_acd_AA.json) |
| `AAA` | 王胄（字承基） | [《隋書・文學》][2265] | [JSON](mxz_qw8_acd_AAA.json) |

</details>

<details><summary><code>myp_54w_ksk</code> 明僧胤（明僧紹長兄，宋冀州刺史）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 明僧胤（明僧紹長兄，宋冀州刺史） | [《南齊書・高逸》][1231] | [JSON](myp_54w_ksk.json) |
| `A` | 明惠照（明僧胤子，巴州刺史） | [《南齊書・高逸》][1231]、[《南齊書・芮芮虜 河南 氐 羌》][1243] | [JSON](myp_54w_ksk_A.json) |

</details>

<details><summary><code>n0e_ty8_aqx</code> 郤晞〔郤詵父、尚書左丞〕（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 郤晞〔郤詵父、尚書左丞〕 | [《晉書・郤詵 阮种 華譚》][417] | [JSON](n0e_ty8_aqx.json) |
| `A` | 郤詵〔字廣基、雍州刺史〕 | [《晉書・郤詵 阮种 華譚》][417] | [JSON](n0e_ty8_aqx_A.json) |
| `AA` | 郤延登〔郤詵子、州別駕〕 | [《晉書・郤詵 阮种 華譚》][417] | [JSON](n0e_ty8_aqx_AA.json) |

</details>

<details><summary><code>n0i_g82_0n2</code> 蒯聵（衛莊公）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蒯聵（衛莊公） | [《史記・衛康叔世家》][1758] | [JSON](n0i_g82_0n2.json) |
| `A` | 輒（衛出公） | [《史記・衛康叔世家》][1758] | [JSON](n0i_g82_0n2_A.json) |
| `AA` | 出公子（衛黔所攻者未名） | [《史記・衛康叔世家》][1758] | [JSON](n0i_g82_0n2_AA.json) |

</details>

<details><summary><code>n2x_d8l_n0d</code> 嵇翰（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 嵇翰 | [《晉書・忠義》][693] | [JSON](n2x_d8l_n0d.json) |
| `*A` | 嵇曠 | [《晉書・忠義》][693] | [JSON](n2x_d8l_n0d_%2AA.json) |

</details>

<details><summary><code>n3u_6wg_kay</code> 隆（張次公父）（衛將軍驃騎列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 隆（張次公父） | [《史記・衛將軍驃騎列傳》][1832] | [JSON](n3u_6wg_kay.json) |
| `A` | 張次公 | [《史記・衛將軍驃騎列傳》][1832] | [JSON](n3u_6wg_kay_A.json) |

</details>

<details><summary><code>n4f_fqh_04q</code> 易王（燕君）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 易王（燕君） | [《史記・蘇秦列傳》][1790] | [JSON](n4f_fqh_04q.json) |
| `A` | 燕噲（本篇燕君） | [《史記・燕召公世家》][1755] | [JSON](n4f_fqh_04q_A.json) |

</details>

<details><summary><code>nbb_y6s_bfz</code> 明玩（明僧紹祖）（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 明玩（明僧紹祖） | [《南齊書・高逸》][1228]、[《南齊書・高逸》][1231] | [JSON](nbb_y6s_bfz.json) |
| `A` | 明略（明僧紹父） | [《南齊書・高逸》][1228]、[《南齊書・高逸》][1231] | [JSON](nbb_y6s_bfz_A.json) |
| `AA` | 明僧紹（字承烈，一字休烈） | [《南齊書・高逸》][1231] | [JSON](nbb_y6s_bfz_AA.json) |
| `AAA` | 明山賓（字孝若） | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][916] | [JSON](nbb_y6s_bfz_AAA.json) |
| `AAAA` | 明震（字興道，明山賓子） | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][916] | [JSON](nbb_y6s_bfz_AAAA.json) |
| `AAB` | 明元琳（南齊書明僧紹傳字仲璋） | [《南齊書・高逸》][1229]、[《南齊書・高逸》][1231] | [JSON](nbb_y6s_bfz_AAB.json) |
| `AAC` | 明仲璋（梁書明山賓傳之兄，南史與元琳並列） | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][916]、[《南史・劉瓛　明僧紹　庾易　劉虬》][1469] | [JSON](nbb_y6s_bfz_AAC.json) |

</details>

<details><summary><code>nek_dsn_nih</code> 康王（10 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 康王 | [《史記・周本紀》][1742] | [JSON](nek_dsn_nih.json) |
| `A` | 昭王 | [《史記・周本紀》][1742] | [JSON](nek_dsn_nih_A.json) |
| `AA` | 穆王 | [《史記・周本紀》][1742] | [JSON](nek_dsn_nih_AA.json) |
| `AAA` | 共王 | [《史記・周本紀》][1742] | [JSON](nek_dsn_nih_AAA.json) |
| `AAAA` | 懿王 | [《史記・周本紀》][1742] | [JSON](nek_dsn_nih_AAAA.json) |
| `AAAAA` | 夷王 | [《史記・周本紀》][1742] | [JSON](nek_dsn_nih_AAAAA.json) |
| `AAAAAA` | 厲王 | [《史記・周本紀》][1742] | [JSON](nek_dsn_nih_AAAAAA.json) |
| `AAAAAAA` | 宣王 | [《史記・周本紀》][1742] | [JSON](nek_dsn_nih_AAAAAAA.json) |
| `AAAAAAAA` | 幽王 | [《史記・周本紀》][1742] | [JSON](nek_dsn_nih_AAAAAAAA.json) |
| `AAAAAAAAA` | 平王 | [《史記・周本紀》][1742] | [JSON](nek_dsn_nih_AAAAAAAAA.json) |

</details>

<details><summary><code>nf1_c66_863</code> 楊季主（游俠列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 楊季主 | [《史記・游俠列傳》][1845] | [JSON](nf1_c66_863.json) |
| `A` | 楊季主子（未名縣掾） | [《史記・游俠列傳》][1845] | [JSON](nf1_c66_863_A.json) |

</details>

<details><summary><code>nfj_6w2_8mn</code> 增（魏世家景湣王候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 增 | [《史記・魏世家》][1765] | [JSON](nfj_6w2_8mn.json) |
| `A` | 假 | [《史記・魏世家》][1765] | [JSON](nfj_6w2_8mn_A.json) |

</details>

<details><summary><code>ngw_hmv_7k0</code> 蕭爰之（蕭景先祖）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蕭爰之（蕭景先祖） | [《南齊書・蕭景先 蕭赤斧 子穎冑》][1104] | [JSON](ngw_hmv_7k0.json) |
| `A` | 蕭敬宗（蕭景先父） | [《南齊書・蕭景先 蕭赤斧 子穎冑》][1104] | [JSON](ngw_hmv_7k0_A.json) |
| `AA` | 蕭景先（本名道先，齊中領軍） | [《南齊書・蕭景先 蕭赤斧 子穎冑》][1104] | [JSON](ngw_hmv_7k0_AA.json) |

</details>

<details><summary><code>ngx_fnx_tbr</code> 穆伽（26 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 穆伽 | [《全唐文・卷784》][1550]、[《元和姓纂・卷10》][2407] | [JSON](ngx_fnx_tbr.json) |
| `A` | 穆宏遠 | [《全唐文・卷784》][1550]、[《元和姓纂・卷10》][2407] | [JSON](ngx_fnx_tbr_A.json) |
| `AA` | 穆固禮 | [《全唐文・卷784》][1550] | [JSON](ngx_fnx_tbr_AA.json) |
| `AAA` | 穆思恭 | [《全唐文・卷784》][1550] | [JSON](ngx_fnx_tbr_AAA.json) |
| `AAAA` | 穆元休 | [《舊唐書・列傳第一百〇四: 穆寧 崔邠 竇群 李遜 薛戎》][838]、[《全唐文・卷784》][1550]、[《元和姓纂・卷10》][2407] | [JSON](ngx_fnx_tbr_AAAA.json) |
| `AAAAA` | 穆寧 | [《舊唐書・本紀第十三: 德宗下》][755]、[《舊唐書・列傳第一百〇四: 穆寧 崔邠 竇群 李遜 薛戎》][838]、[《全唐文・卷784》][1550]、[《新唐書・孔穆崔柳楊馬》][2397] | [JSON](ngx_fnx_tbr_AAAAA.json) |
| `AAAAAA` | 穆贊 | [《舊唐書・本紀第十四: 順宗 憲宗上》][756]、[《舊唐書・列傳第一百〇四: 穆寧 崔邠 竇群 李遜 薛戎》][838]、[《全唐文・卷784》][1550]、[《新唐書・孔穆崔柳楊馬》][2397] | [JSON](ngx_fnx_tbr_AAAAAA.json) |
| `AAAAAB` | 穆質 | [《舊唐書・列傳第一百〇四: 穆寧 崔邠 竇群 李遜 薛戎》][838]、[《全唐文・卷784》][1550]、[《新唐書・孔穆崔柳楊馬》][2397] | [JSON](ngx_fnx_tbr_AAAAAB.json) |
| `AAAAAC` | 穆員 | [《舊唐書・列傳第一百〇四: 穆寧 崔邠 竇群 李遜 薛戎》][838]、[《全唐文・卷784》][1550]、[《新唐書・孔穆崔柳楊馬》][2397]、[《元和姓纂・卷10》][2407] | [JSON](ngx_fnx_tbr_AAAAAC.json) |
| `AAAAACA` | 穆栖梧 | [《元和姓纂・卷10》][2407] | [JSON](ngx_fnx_tbr_AAAAACA.json) |
| `AAAAAD` | 穆賞 | [《舊唐書・列傳第一百〇四: 穆寧 崔邠 竇群 李遜 薛戎》][838]、[《全唐文・卷784》][1550]、[《新唐書・孔穆崔柳楊馬》][2397] | [JSON](ngx_fnx_tbr_AAAAAD.json) |
| `AAAAB` | 穆審 | [《元和姓纂・卷10》][2407] | [JSON](ngx_fnx_tbr_AAAAB.json) |
| `AAAABA` | 穆贄 | [《元和姓纂・卷10》][2407] | [JSON](ngx_fnx_tbr_AAAABA.json) |
| `AAAABAA` | 穆詳 | [《元和姓纂・卷10》][2407] | [JSON](ngx_fnx_tbr_AAAABAA.json) |
| `AAAABAB` | 穆諶 | [《元和姓纂・卷10》][2407] | [JSON](ngx_fnx_tbr_AAAABAB.json) |
| `AAAABABA` | 穆延業 | [《元和姓纂・卷10》][2407] | [JSON](ngx_fnx_tbr_AAAABABA.json) |
| `AB` | 穆固信 | [《元和姓纂・卷10》][2407] | [JSON](ngx_fnx_tbr_AB.json) |
| `ABA` | 穆思順 | [《元和姓纂・卷10》][2407] | [JSON](ngx_fnx_tbr_ABA.json) |
| `ABAA` | 穆子元 | [《元和姓纂・卷10》][2407] | [JSON](ngx_fnx_tbr_ABAA.json) |
| `ABAAA` | 穆凖 | [《元和姓纂・卷10》][2407] | [JSON](ngx_fnx_tbr_ABAAA.json) |
| `ABB` | 穆思泰 | [《元和姓纂・卷10》][2407] | [JSON](ngx_fnx_tbr_ABB.json) |
| `ABBA` | 穆昊 | [《元和姓纂・卷10》][2407] | [JSON](ngx_fnx_tbr_ABBA.json) |
| `ABBB` | 穆周 | [《元和姓纂・卷10》][2407] | [JSON](ngx_fnx_tbr_ABBB.json) |
| `ABBC` | 穆昪 | [《元和姓纂・卷10》][2407] | [JSON](ngx_fnx_tbr_ABBC.json) |
| `ABBD` | 穆昌 | [《元和姓纂・卷10》][2407] | [JSON](ngx_fnx_tbr_ABBD.json) |
| `ABBDA` | 穆寂 | [《元和姓纂・卷10》][2407] | [JSON](ngx_fnx_tbr_ABBDA.json) |

</details>

<details><summary><code>nh5_xej_ohu</code> 陶濬〔徐陵督、孫皓將〕（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陶濬〔徐陵督、孫皓將〕 | [《三國志・三嗣主傳》][1600] | [JSON](nh5_xej_ohu.json) |
| `A` | 陶湮〔陶濬子、字恭之〕 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][458] | [JSON](nh5_xej_ohu_A.json) |
| `AA` | 陶馥〔陶湮子、於湖令〕 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][458] | [JSON](nh5_xej_ohu_AA.json) |

</details>

<details><summary><code>nhc_h7i_rdd</code> 愛新覺羅慶惠（克勤郡王）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 愛新覺羅慶惠（克勤郡王） | [《清史稿・卷216》][1525] | [JSON](nhc_h7i_rdd.json) |
| `A` | 愛新覺羅晉祺（克勤郡王） | [《清史稿・卷216》][1525] | [JSON](nhc_h7i_rdd_A.json) |
| `AA` | 愛新覺羅崧傑（克勤郡王） | [《清史稿・卷216》][1525] | [JSON](nhc_h7i_rdd_AA.json) |
| `AAA` | 愛新覺羅晏森（克勤郡王） | [《清史稿・卷216》][1525] | [JSON](nhc_h7i_rdd_AAA.json) |

</details>

<details><summary><code>njf_i74_q5t</code> 皇甫節（8 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 皇甫節 | [《後漢書・皇甫嵩朱儁列傳》][263] | [JSON](njf_i74_q5t.json) |
| `A` | 皇甫嵩〔討黃巾將軍〕 | [《後漢書・吳延史盧趙列傳》][260] | [JSON](njf_i74_q5t_A.json) |
| `AA` | 皇甫叔獻 | [《世說新語・文學》][1867] | [JSON](njf_i74_q5t_AA.json) |
| `AAA` | 皇甫叔侯 | [《世說新語・文學》][1867] | [JSON](njf_i74_q5t_AAA.json) |
| `AAAA` | 皇甫謐 | [《三國志・諸夏侯曹傳》][1558] | [JSON](njf_i74_q5t_AAAA.json) |
| `AAAAA` | 皇甫方回 | [《晉書・皇甫謐 摯虞 束皙 王接》][411]、[《晉書・劉弘 陶侃》][590]、[《晉書・王舒 王廙 虞潭 顧眾 張闓》][680] | [JSON](njf_i74_q5t_AAAAA.json) |
| `AAAAB` | 皇甫童靈 | [《晉書・皇甫謐 摯虞 束皙 王接》][411] | [JSON](njf_i74_q5t_AAAAB.json) |
| `AB` | 皇甫堅壽 | [《後漢書・皇甫嵩朱儁列傳》][263] | [JSON](njf_i74_q5t_AB.json) |

</details>

<details><summary><code>njz_yar_gp4</code> 董鄂鄂硕（內大臣）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 董鄂鄂硕（內大臣） | [《清史稿・卷214》][1523] | [JSON](njz_yar_gp4.json) |
| `A` | 董鄂氏（清孝獻皇后） | [《清史稿・卷214》][1523] | [JSON](njz_yar_gp4_A.json) |

</details>

<details><summary><code>nk7_4nm_hyk</code> 愛新覺羅慶至（鄭親王）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 愛新覺羅慶至（鄭親王） | [《清史稿・卷215》][1524] | [JSON](nk7_4nm_hyk.json) |
| `A` | 愛新覺羅凱泰（鄭親王） | [《清史稿・卷215》][1524] | [JSON](nk7_4nm_hyk_A.json) |
| `AA` | 愛新覺羅昭煦（鄭親王） | [《清史稿・卷215》][1524] | [JSON](nk7_4nm_hyk_AA.json) |

</details>

<details><summary><code>nkd_lkj_t7g</code> 周榮（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 周榮 | [《後漢書・袁張韓周列傳》][253] | [JSON](nkd_lkj_t7g.json) |
| `A` | 周興〔後漢周榮子、周景父〕 | [《後漢書・袁張韓周列傳》][254] | [JSON](nkd_lkj_t7g_A.json) |

</details>

<details><summary><code>nl3_v2w_t8o</code> 劉建（謝萬北征將軍）（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉建（謝萬北征將軍） | [《晉書・謝尚 謝安》][683]、[《晉書・王恭 庾楷 劉牢之 殷仲堪 楊佺期》][690]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][2013] | [JSON](nl3_v2w_t8o.json) |
| `A` | 劉牢之 | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][2013] | [JSON](nl3_v2w_t8o_A.json) |
| `AA` | 劉敬宣 | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][2013] | [JSON](nl3_v2w_t8o_AA.json) |
| `AAA` | 劉祖（南史作光祖） | [《南史・劉敬宣　劉懷肅　劉粹　孫處　蒯恩　向靖　劉鍾　虞丘進　孟懷玉　胡藩　劉康祖》][1312]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][2007]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][2009] | [JSON](nl3_v2w_t8o_AAA.json) |
| `AAB` | 劉敬宣女（受賜婚費，未名） | — | [JSON](nl3_v2w_t8o_AAB.json) |

</details>

<details><summary><code>nne_kwq_szg</code> 杜依藝（14 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 杜依藝 | [《舊唐書・文苑下》][843]、[《全唐文・卷654》][1548] | [JSON](nne_kwq_szg.json) |
| `A` | 杜審言 | [《新唐書・文藝上》][2403] | [JSON](nne_kwq_szg_A.json) |
| `AA` | 杜閑 | [《全唐文・卷360》][1542]、[《全唐文・卷654》][1548]、[《新唐書・文藝上》][2403] | [JSON](nne_kwq_szg_AA.json) |
| `AAA` | 杜甫 | [《全唐文・卷654》][1548] | [JSON](nne_kwq_szg_AAA.json) |
| `AAAA` | 杜宗武 | [《全唐文・卷654》][1548] | [JSON](nne_kwq_szg_AAAA.json) |
| `AAAAA` | 杜嗣業 | [《全唐文・卷654》][1548] | [JSON](nne_kwq_szg_AAAAA.json) |
| `AB` | 杜並 | [《全唐文・卷360》][1542]、[《新唐書・文藝上》][2403] | [JSON](nne_kwq_szg_AB.json) |
| `AC` | 杜專 | [《全唐文・卷360》][1542] | [JSON](nne_kwq_szg_AC.json) |
| `AD` | 杜登 | [《全唐文・卷360》][1542] | [JSON](nne_kwq_szg_AD.json) |
| `AE` | 杜氏〔魏上瑜妻〕 | [《全唐文・卷360》][1542] | [JSON](nne_kwq_szg_AE.json) |
| `AF` | 杜氏〔裴榮期妻〕 | [《全唐文・卷360》][1542] | [JSON](nne_kwq_szg_AF.json) |
| `AG` | 杜氏〔盧正均妻〕 | [《全唐文・卷360》][1542] | [JSON](nne_kwq_szg_AG.json) |
| `AH` | 杜氏〔王佑妻〕 | [《全唐文・卷360》][1542] | [JSON](nne_kwq_szg_AH.json) |
| `AI` | 杜氏〔賀撝妻〕 | [《全唐文・卷360》][1542] | [JSON](nne_kwq_szg_AI.json) |

</details>

<details><summary><code>nob_lzg_evx</code> 慎（周珌父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 慎（周珌父） | [《後漢書・孝獻帝紀》][240] | [JSON](nob_lzg_evx.json) |
| `A` | 周珌 | [《後漢書・孝獻帝紀》][240] | [JSON](nob_lzg_evx_A.json) |

</details>

<details><summary><code>nod_wy2_fzn</code> 鈕祜祿凌柱（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 鈕祜祿凌柱 | [《清史稿・卷214》][1523] | [JSON](nod_wy2_fzn.json) |
| `A` | 鈕祜祿氏（清孝聖憲皇后） | [《清史稿・卷214》][1523] | [JSON](nod_wy2_fzn_A.json) |

</details>

<details><summary><code>nq5_lpv_7bc</code> 愛新覺羅如松（信恪郡王）（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 愛新覺羅如松（信恪郡王） | [《清史稿・卷218》][1527] | [JSON](nq5_lpv_7bc.json) |
| `A` | 愛新覺羅淳穎（睿親王） | [《清史稿・卷218》][1527] | [JSON](nq5_lpv_7bc_A.json) |
| `AA` | 愛新覺羅寶恩（睿親王） | [《清史稿・卷218》][1527] | [JSON](nq5_lpv_7bc_AA.json) |
| `AB` | 愛新覺羅端恩（睿親王） | [《清史稿・卷218》][1527]、[《清史稿》卷162（宗支表格選錄）][2534] | [JSON](nq5_lpv_7bc_AB.json) |
| `ABA` | 愛新覺羅仁壽（睿親王） | [《清史稿・卷19》][1512]、[《清史稿・卷218》][1527] | [JSON](nq5_lpv_7bc_ABA.json) |
| `ABAA` | 愛新覺羅德長（睿親王） | [《清史稿・卷218》][1527] | [JSON](nq5_lpv_7bc_ABAA.json) |
| `ABAAA` | 愛新覺羅魁斌（睿親王） | [《清史稿・卷24》][1519]、[《清史稿・卷218》][1527] | [JSON](nq5_lpv_7bc_ABAAA.json) |

</details>

<details><summary><code>nrd_0cq_zyz</code> 趙奢（趙世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 趙奢 | [《史記・廉頗藺相如列傳》][1802] | [JSON](nrd_0cq_zyz.json) |
| `A` | 趙括 | [《史記・廉頗藺相如列傳》][1802] | [JSON](nrd_0cq_zyz_A.json) |

</details>

<details><summary><code>ns6_cve_54k</code> 愛新覺羅載瀅（貝勒）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 愛新覺羅載瀅（貝勒） | [《清史稿・卷221》][1532] | [JSON](ns6_cve_54k.json) |
| `A` | 愛新覺羅溥偉（恭親王） | [《清史稿・卷24》][1519]、[《清史稿・卷221》][1532] | [JSON](ns6_cve_54k_A.json) |

</details>

<details><summary><code>ns8_c2p_f80</code> 夏侯文寧（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 夏侯文寧 | [《三國志・諸夏侯曹傳》][1558] | [JSON](ns8_c2p_f80.json) |
| `A` | 令女 | [《三國志・諸夏侯曹傳》][1558] | [JSON](ns8_c2p_f80_A.json) |

</details>

<details><summary><code>nsp_6nq_wdq</code> 王神念（18 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王神念 | [《舊唐書・列傳第二十: 王珪 戴冑 岑文本 杜正倫》][798]、[《梁書・元法僧 元樹 元願達 王神念 楊華 羊侃 子鶤 羊鴉仁》][955]、[新唐書卷72中宰相世系表（選列）][2538] | [JSON](nsp_6nq_wdq.json) |
| `A` | 王僧辯 | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][923] | [JSON](nsp_6nq_wdq_A.json) |
| `AA` | 王僧辯女（杜龕妻） | [《南史・江子一　胡僧祐　徐文盛　陰子春　杜崱　王琳　張彪》][1492] | [JSON](nsp_6nq_wdq_AA.json) |
| `AB` | 王顗 | [《舊唐書・列傳第二十: 王珪 戴冑 岑文本 杜正倫》][798]、[新唐書卷72中宰相世系表（選列）][2538] | [JSON](nsp_6nq_wdq_AB.json) |
| `ABA` | 王珪 | [《舊唐書・列傳第二十: 王珪 戴冑 岑文本 杜正倫》][798] | [JSON](nsp_6nq_wdq_ABA.json) |
| `ABAA` | 王崇基 | [《舊唐書・列傳第二十: 王珪 戴冑 岑文本 杜正倫》][798] | [JSON](nsp_6nq_wdq_ABAA.json) |
| `ABAB` | 王敬直 | [《舊唐書・列傳第二十: 王珪 戴冑 岑文本 杜正倫》][798] | [JSON](nsp_6nq_wdq_ABAB.json) |
| `ABB` | 王珌 | [新唐書卷72中宰相世系表（選列）][2538] | [JSON](nsp_6nq_wdq_ABB.json) |
| `ABBA` | 王閔 | [新唐書卷72中宰相世系表（選列）][2538] | [JSON](nsp_6nq_wdq_ABBA.json) |
| `ABBAA` | 王思泰 | [新唐書卷72中宰相世系表（選列）][2538] | [JSON](nsp_6nq_wdq_ABBAA.json) |
| `ABBAAA` | 王美暢 | [《王美暢夫人長孫氏墓誌・節錄》][179]、[新唐書卷72中宰相世系表（選列）][2538] | [JSON](nsp_6nq_wdq_ABBAAA.json) |
| `ABBAAAA` | 王昕〔美暢子〕 | [《王美暢夫人長孫氏墓誌・節錄》][179]、[新唐書卷72中宰相世系表（選列）][2538] | [JSON](nsp_6nq_wdq_ABBAAAA.json) |
| `ABBAAAB` | 王警 | [新唐書卷72中宰相世系表（選列）][2538] | [JSON](nsp_6nq_wdq_ABBAAAB.json) |
| `ABBAAAC` | 王翼 | [新唐書卷72中宰相世系表（選列）][2538] | [JSON](nsp_6nq_wdq_ABBAAAC.json) |
| `ABBAAAD` | 王弼〔美暢子〕 | [新唐書卷72中宰相世系表（選列）][2538] | [JSON](nsp_6nq_wdq_ABBAAAD.json) |
| `ABBAAAE` | 王玢 | [新唐書卷72中宰相世系表（選列）][2538] | [JSON](nsp_6nq_wdq_ABBAAAE.json) |
| `ABBAAAF` | 王輝 | [新唐書卷72中宰相世系表（選列）][2538] | [JSON](nsp_6nq_wdq_ABBAAAF.json) |
| `B` | 王尊業 | [《梁書・元法僧 元樹 元願達 王神念 楊華 羊侃 子鶤 羊鴉仁》][955] | [JSON](nsp_6nq_wdq_B.json) |

</details>

<details><summary><code>nta_q3n_rhr</code> 愛新覺羅永錫（肅親王）（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 愛新覺羅永錫（肅親王） | [《清史稿・卷219》][1529] | [JSON](nta_q3n_rhr.json) |
| `A` | 愛新覺羅敬敏（肅親王） | [《清史稿・卷219》][1529] | [JSON](nta_q3n_rhr_A.json) |
| `AA` | 愛新覺羅華豐（肅親王） | [《清史稿・卷219》][1529] | [JSON](nta_q3n_rhr_AA.json) |
| `AAA` | 愛新覺羅隆懃（肅親王） | [《清史稿・卷219》][1529] | [JSON](nta_q3n_rhr_AAA.json) |
| `AAAA` | 愛新覺羅善耆（肅親王） | [《清史稿・卷219》][1529] | [JSON](nta_q3n_rhr_AAAA.json) |

</details>

<details><summary><code>ntv_ei7_aqh</code> 吳範（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 吳範 | [《三國志・吳範劉惇趙達傳》][1723] | [JSON](ntv_ei7_aqh.json) |
| `A` | 吳範長子〔未具名、先卒〕 | [《三國志・吳範劉惇趙達傳》][1723] | [JSON](ntv_ei7_aqh_A.json) |
| `B` | 吳範少子〔未具名、黃武五年尚幼〕 | [《三國志・吳範劉惇趙達傳》][1723] | [JSON](ntv_ei7_aqh_B.json) |

</details>

<details><summary><code>nuf_tb9_fjs</code> 竇嬰父（未名）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 竇嬰父（未名） | [《史記・魏其武安列傳》][1828] | [JSON](nuf_tb9_fjs.json) |
| `A` | 竇嬰 | [《史記・魏其武安列傳》][1828] | [JSON](nuf_tb9_fjs_A.json) |
| `AA` | 竇嬰子未名 | [《史記・魏其武安列傳》][1828] | [JSON](nuf_tb9_fjs_AA.json) |

</details>

<details><summary><code>nux_k6o_mxn</code> 卞粹〔中書令，顒遣襲乂者〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 卞粹〔中書令，顒遣襲乂者〕 | [《晉書・應詹 甘卓 卞壼 劉超 鍾雅》][628] | [JSON](nux_k6o_mxn.json) |
| `A` | 卞壼〔本紀來源局部〕 | [《晉書・應詹 甘卓 卞壼 劉超 鍾雅》][628] | [JSON](nux_k6o_mxn_A.json) |

</details>

<details><summary><code>nxl_qt6_cpl</code> 畢萬（魏世家候選）（9 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 畢萬 | [《史記・魏世家》][1765] | [JSON](nxl_qt6_cpl.json) |
| `A` | 魏武子 | [《史記・魏世家》][1765] | [JSON](nxl_qt6_cpl_A.json) |
| `AA` | 魏悼子 | [《史記・魏世家》][1765] | [JSON](nxl_qt6_cpl_AA.json) |
| `AAA` | 魏絳 | [《史記・魏世家》][1765] | [JSON](nxl_qt6_cpl_AAA.json) |
| `AAAA` | 魏嬴 | [《史記・魏世家》][1765] | [JSON](nxl_qt6_cpl_AAAA.json) |
| `AAAAA` | 魏獻子 | [《史記・魏世家》][1765] | [JSON](nxl_qt6_cpl_AAAAA.json) |
| `AAAAAA` | 魏侈 | [《史記・魏世家》][1765] | [JSON](nxl_qt6_cpl_AAAAAA.json) |
| `AAAAAA*A` | 魏桓子 | [《史記・魏世家》][1765] | [JSON](nxl_qt6_cpl_AAAAAA%2AA.json) |
| `AAAAAA*A*A` | 都 | [《史記・魏世家》][1765] | [JSON](nxl_qt6_cpl_AAAAAA%2AA%2AA.json) |

</details>

<details><summary><code>nye_x8g_zwl</code> 陳桓公鮑（田世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陳桓公鮑 | [《史記・田敬仲完世家》][1767] | [JSON](nye_x8g_zwl.json) |
| `A` | 陳莊公林 | [《史記・田敬仲完世家》][1767] | [JSON](nye_x8g_zwl_A.json) |

</details>

<details><summary><code>nyj_dya_hs8</code> 顯王（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 顯王 | [《史記・周本紀》][1742] | [JSON](nyj_dya_hs8.json) |
| `A` | 慎靚王 | [《史記・周本紀》][1742] | [JSON](nyj_dya_hs8_A.json) |
| `AA` | 周赧王 | [《史記・周本紀》][1742] | [JSON](nyj_dya_hs8_AA.json) |

</details>

<details><summary><code>o0l_em5_5v9</code> 吳芮（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 吳芮 | [《史記・高祖本紀》][1746] | [JSON](o0l_em5_5v9.json) |
| `A` | 臣（吳芮子） | [《史記・呂后本紀》][1747]、[《史記・黥布列傳》][1812]、[《史記・漢興以來諸侯王年表》][2523] | [JSON](o0l_em5_5v9_A.json) |
| `B` | 英布妻未名 | [《史記・黥布列傳》][1812] | [JSON](o0l_em5_5v9_B.json) |

</details>

<details><summary><code>o15_yzm_ndr</code> 陸幹（63 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陸幹 | [《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr.json) |
| `A` | 陸引 | [《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_A.json) |
| `AA` | 陸突 | [《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AA.json) |
| `AAA` | 陸俟 | [《魏書・高宗紀》][2293]、[《魏書・陸俟》][2308]、[《周書・列傳第20 史寧 陸騰 賀若敦 權景宣》][2446] | [JSON](o15_yzm_ndr_AAA.json) |
| `AAAA` | 陸馛 | [《陸順華墓誌・節錄》][160]、[《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAA.json) |
| `AAAAA` | 陸琇 | [《陸順華墓誌・節錄》][160]、[《魏書・陸俟》][2308]、[《資治通鑑・齊紀十》][2492] | [JSON](o15_yzm_ndr_AAAAA.json) |
| `AAAAAA` | 陸景祚 | [《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAAAA.json) |
| `AAAAAB` | 陸順華 | [《陸順華墓誌・節錄》][160] | [JSON](o15_yzm_ndr_AAAAAB.json) |
| `AAAAB` | 陸凱〔陸馛子〕 | [《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAAB.json) |
| `AAAABA` | 陸暐 | [《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAABA.json) |
| `AAAABAA` | 陸元規 | [《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAABAA.json) |
| `AAAABB` | 陸恭之 | [《北史・陸俟 源賀 劉尼 薛提》][29]、[《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAABB.json) |
| `AAAABBA` | 陸曄〔陸恭之子〕 | [《北史・陸俟 源賀 劉尼 薛提》][29]、[《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAABBA.json) |
| `AAAABBB` | 陸寬 | [《北史・陸俟 源賀 劉尼 薛提》][29] | [JSON](o15_yzm_ndr_AAAABBB.json) |
| `AAAB` | 陸石跋 | [《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAB.json) |
| `AAAC` | 陸歸 | [《北史・陸俟 源賀 劉尼 薛提》][29]、[《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAC.json) |
| `AAACA` | 陸珍 | [《北史・陸俟 源賀 劉尼 薛提》][29]、[《周書・列傳第20 史寧 陸騰 賀若敦 權景宣》][2446] | [JSON](o15_yzm_ndr_AAACA.json) |
| `AAACAA` | 陸旭 | [《北史・陸俟 源賀 劉尼 薛提》][29]、[《周書・列傳第20 史寧 陸騰 賀若敦 權景宣》][2446] | [JSON](o15_yzm_ndr_AAACAA.json) |
| `AAACAAA` | 陸騰 | [《北史・陸俟 源賀 劉尼 薛提》][29]、[《周書・列傳第20 史寧 陸騰 賀若敦 權景宣》][2446] | [JSON](o15_yzm_ndr_AAACAAA.json) |
| `AAACAAAA` | 陸玄〔陸騰子〕 | [《周書・列傳第20 史寧 陸騰 賀若敦 權景宣》][2446] | [JSON](o15_yzm_ndr_AAACAAAA.json) |
| `AAACAAAB` | 陸融 | [《周書・列傳第20 史寧 陸騰 賀若敦 權景宣》][2446] | [JSON](o15_yzm_ndr_AAACAAAB.json) |
| `AAAD` | 陸尼 | [《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAD.json) |
| `AAAE` | 陸麗 | [《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAE.json) |
| `AAAEA` | 陸定國 | [《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAEA.json) |
| `AAAEAA` | 陸昕之 | [《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAEAA.json) |
| `AAAEAB` | 陸安保 | [《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAEAB.json) |
| `AAAEB` | 陸叡〔陸麗子〕 | [《魏書・陸俟》][2308]、[《資治通鑑・齊紀七》][2489] | [JSON](o15_yzm_ndr_AAAEB.json) |
| `AAAEBA` | 陸希道 | [《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAEBA.json) |
| `AAAEBAA` | 陸士懋 | [《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAEBAA.json) |
| `AAAEBAB` | 陸士宗 | [《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAEBAB.json) |
| `AAAEBAC` | 陸士述 | [《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAEBAC.json) |
| `AAAEBAD` | 陸子彰 | [《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAEBAD.json) |
| `AAAEBADA` | 陸卬 | [《北史・陸俟 源賀 劉尼 薛提》][29]、[《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAEBADA.json) |
| `AAAEBADAA` | 陸乂 | [《北史・陸俟 源賀 劉尼 薛提》][29] | [JSON](o15_yzm_ndr_AAAEBADAA.json) |
| `AAAEBADB` | 陸駿〔陸子彰子〕 | [《北史・陸俟 源賀 劉尼 薛提》][29]、[《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAEBADB.json) |
| `AAAEBADC` | 陸杳 | [《北史・陸俟 源賀 劉尼 薛提》][29]、[《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAEBADC.json) |
| `AAAEBADCA` | 陸玄卿 | [《北史・陸俟 源賀 劉尼 薛提》][29] | [JSON](o15_yzm_ndr_AAAEBADCA.json) |
| `AAAEBADD` | 陸騫 | [《北史・陸俟 源賀 劉尼 薛提》][29] | [JSON](o15_yzm_ndr_AAAEBADD.json) |
| `AAAEBADE` | 陸摶 | [《北史・陸俟 源賀 劉尼 薛提》][29] | [JSON](o15_yzm_ndr_AAAEBADE.json) |
| `AAAEBADF` | 陸彥師 | [《北史・陸俟 源賀 劉尼 薛提》][29] | [JSON](o15_yzm_ndr_AAAEBADF.json) |
| `AAAEBAE` | 陸士廉 | [《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAEBAE.json) |
| `AAAEBAF` | 陸士佩 | [《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAEBAF.json) |
| `AAAEBB` | 陸希悅 | [《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAEBB.json) |
| `AAAEBC` | 陸希謐 | [《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAEBC.json) |
| `AAAEBD` | 陸希靜 | [《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAEBD.json) |
| `AAAEBE` | 陸希質 | [《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAEBE.json) |
| `AAAEBEA` | 陸珣 | [《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAEBEA.json) |
| `AAAEBEB` | 陸瑾 | [《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAEBEB.json) |
| `AAAEBEC` | 陸瓘 | [《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAEBEC.json) |
| `AAAEBED` | 陸悉達 | [《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAEBED.json) |
| `AAAF` | 陸頹 | [《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAF.json) |
| `AAAG` | 陸陵成 | [《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAG.json) |
| `AAAH` | 陸龍成 | [《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAH.json) |
| `AAAHA` | 陸昶 | [《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAHA.json) |
| `AAAI` | 陸騏驎 | [《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAI.json) |
| `AAAIA` | 陸高貴 | [《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAIA.json) |
| `AAAIAA` | 陸操 | [《北史・陸俟 源賀 劉尼 薛提》][29]、[《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAIAA.json) |
| `AAAIAAA` | 陸孔璋 | [《北史・陸俟 源賀 劉尼 薛提》][29] | [JSON](o15_yzm_ndr_AAAIAAA.json) |
| `AAAIAB` | 陸楚 | [《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAIAB.json) |
| `AAAIB` | 陸順宗 | [《隋書・列傳第23 明克讓 魏澹 陸爽 杜臺卿 辛德源 柳䛒 許善心 李文博》][2248]、[《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAIB.json) |
| `AAAIBA` | 陸概之 | [《隋書・列傳第23 明克讓 魏澹 陸爽 杜臺卿 辛德源 柳䛒 許善心 李文博》][2248]、[《魏書・陸俟》][2308] | [JSON](o15_yzm_ndr_AAAIBA.json) |
| `AAAIBAA` | 陸爽 | [《隋書・列傳第23 明克讓 魏澹 陸爽 杜臺卿 辛德源 柳䛒 許善心 李文博》][2248] | [JSON](o15_yzm_ndr_AAAIBAA.json) |
| `AAAIBAAA` | 陸法言 | [《隋書・列傳第23 明克讓 魏澹 陸爽 杜臺卿 辛德源 柳䛒 許善心 李文博》][2248] | [JSON](o15_yzm_ndr_AAAIBAAA.json) |

</details>

<details><summary><code>o3g_zhu_12g</code> 豆盧楷（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 豆盧楷 | [《岐王府祭酒崔公豆盧夫人墓誌・節錄》][137] | [JSON](o3g_zhu_12g.json) |
| `A` | 豆盧玄儼 | [《岐王府祭酒崔公豆盧夫人墓誌・節錄》][137] | [JSON](o3g_zhu_12g_A.json) |
| `AA` | 豆盧志靜 | [《岐王府祭酒崔公豆盧夫人墓誌・節錄》][137] | [JSON](o3g_zhu_12g_AA.json) |
| `AAA` | 豆盧氏〔岐王府祭酒崔公妻〕 | [《岐王府祭酒崔公豆盧夫人墓誌・節錄》][137] | [JSON](o3g_zhu_12g_AAA.json) |

</details>

<details><summary><code>o6l_jg2_mom</code> 豆盧願（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 豆盧願 | [《舊唐書・列傳第一百二十七: 崔慎由 崔珙 盧鈞 裴休 楊收 韋保衡 路巖 夏侯孜 劉瞻 劉瑑 曹確 畢諴 杜審權 劉鄴 豆盧瑑》][840] | [JSON](o6l_jg2_mom.json) |
| `A` | 豆盧籍 | [《舊唐書・列傳第一百二十七: 崔慎由 崔珙 盧鈞 裴休 楊收 韋保衡 路巖 夏侯孜 劉瞻 劉瑑 曹確 畢諴 杜審權 劉鄴 豆盧瑑》][840]、[《舊五代史・唐書四十三: 列傳十九 豆盧革 韋説 盧程 趙鳳 李愚 任圜》][845] | [JSON](o6l_jg2_mom_A.json) |
| `AA` | 豆盧瑑 | [《舊唐書・列傳第一百二十七: 崔慎由 崔珙 盧鈞 裴休 楊收 韋保衡 路巖 夏侯孜 劉瞻 劉瑑 曹確 畢諴 杜審權 劉鄴 豆盧瑑》][840]、[《新唐書・懿宗　僖宗》][2342] | [JSON](o6l_jg2_mom_AA.json) |
| `AB` | 豆盧瓚 | [《舊唐書・列傳第一百二十七: 崔慎由 崔珙 盧鈞 裴休 楊收 韋保衡 路巖 夏侯孜 劉瞻 劉瑑 曹確 畢諴 杜審權 劉鄴 豆盧瑑》][840]、[《舊五代史・唐書四十三: 列傳十九 豆盧革 韋説 盧程 趙鳳 李愚 任圜》][845]、[《新五代史・唐臣傳第十六: 豆盧革 盧程 任圜 趙鳳 李襲吉 張憲 蕭希甫 劉贊 何瓚》][2405] | [JSON](o6l_jg2_mom_AB.json) |
| `ABA` | 豆盧革 | [《舊唐書・列傳第一百二十七: 崔慎由 崔珙 盧鈞 裴休 楊收 韋保衡 路巖 夏侯孜 劉瞻 劉瑑 曹確 畢諴 杜審權 劉鄴 豆盧瑑》][840]、[《舊五代史・唐書四十三: 列傳十九 豆盧革 韋説 盧程 趙鳳 李愚 任圜》][845]、[《新五代史・唐臣傳第十六: 豆盧革 盧程 任圜 趙鳳 李襲吉 張憲 蕭希甫 劉贊 何瓚》][2405]、[《資治通鑑・後唐紀五》][2514] | [JSON](o6l_jg2_mom_ABA.json) |
| `ABAA` | 豆盧升 | [《舊五代史・唐書四十三: 列傳十九 豆盧革 韋説 盧程 趙鳳 李愚 任圜》][845] | [JSON](o6l_jg2_mom_ABAA.json) |
| `AC` | 豆盧璨 | [《舊唐書・列傳第一百二十七: 崔慎由 崔珙 盧鈞 裴休 楊收 韋保衡 路巖 夏侯孜 劉瞻 劉瑑 曹確 畢諴 杜審權 劉鄴 豆盧瑑》][840] | [JSON](o6l_jg2_mom_AC.json) |

</details>

<details><summary><code>o7e_h2m_qed</code> 何鑠（何求父，宜都太守）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 何鑠（何求父，宜都太守） | [《南齊書・高逸》][1231] | [JSON](o7e_h2m_qed.json) |
| `A` | 何求（字子有） | [《南齊書・高逸》][1231] | [JSON](o7e_h2m_qed_A.json) |

</details>

<details><summary><code>o95_mxh_v7s</code> 虞望之（虞愿父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 虞望之（虞愿父） | [《南齊書・良政》][1224] | [JSON](o95_mxh_v7s.json) |
| `A` | 虞愿（字士恭，會稽餘姚人） | [《南齊書・良政》][1224] | [JSON](o95_mxh_v7s_A.json) |

</details>

<details><summary><code>odl_r9a_hli</code> 戴顒（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 戴顒 | [《南史・張邵》][1435]、[《宋書・隱逸》][2200] | [JSON](odl_r9a_hli.json) |
| `A` | 戴顒女（張沖母，未具名） | — | [JSON](odl_r9a_hli_A.json) |

</details>

<details><summary><code>ogi_smr_m75</code> 文聘（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 文聘 | [《三國志・陸遜傳》][1697] | [JSON](ogi_smr_m75.json) |
| `A` | 文休 | [《三國志・陸遜傳》][1697] | [JSON](ogi_smr_m75_A.json) |

</details>

<details><summary><code>oix_a6t_ovk</code> 朱治〔字君理〕（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 朱治〔字君理〕 | [《三國志・朱治朱然呂範朱桓傳》][1683] | [JSON](oix_a6t_ovk.json) |
| `A` | 朱才〔朱治子、字君業〕 | [《三國志・朱治朱然呂範朱桓傳》][1683] | [JSON](oix_a6t_ovk_A.json) |
| `AA` | 朱琬 | [《三國志・朱治朱然呂範朱桓傳》][1683]、[《三國志・陸遜傳》][1696] | [JSON](oix_a6t_ovk_AA.json) |

</details>

<details><summary><code>ok4_rea_3g7</code> 乙弗瑗（兗州刺史）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 乙弗瑗（兗州刺史） | [《北史・后妃上》][15] | [JSON](ok4_rea_3g7.json) |
| `A` | 乙弗氏（西魏文皇后） | [《北史・敬宗孝莊帝 節閔帝 廢帝 孝武帝 西魏文帝 西魏廢帝 西魏恭帝 東魏孝靜帝》][12]、[《北史・后妃上》][15] | [JSON](ok4_rea_3g7_A.json) |

</details>

<details><summary><code>okp_1tg_9jv</code> 薛聰（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 薛聰 | [《隋書・列傳第22 盧思道 李孝貞 薛道衡》][2245] | [JSON](okp_1tg_9jv.json) |
| `A` | 薛孝通 | [《隋書・列傳第22 盧思道 李孝貞 薛道衡》][2245] | [JSON](okp_1tg_9jv_A.json) |
| `AA` | 薛道衡 | [《舊唐書・列傳第二十三: 薛收 姚思廉 顏師古 令狐德棻 孔穎達》][807]、[《隋書・列傳第22 盧思道 李孝貞 薛道衡》][2245]、[《隋書・列傳第22 盧思道 李孝貞 薛道衡》][2247] | [JSON](okp_1tg_9jv_AA.json) |
| `AAA` | 薛收 | [《舊唐書・列傳第二十三: 薛收 姚思廉 顏師古 令狐德棻 孔穎達》][806]、[《舊唐書・列傳第二十三: 薛收 姚思廉 顏師古 令狐德棻 孔穎達》][807] | [JSON](okp_1tg_9jv_AAA.json) |
| `AAAA` | 薛元超 | [《舊唐書・列傳第二十三: 薛收 姚思廉 顏師古 令狐德棻 孔穎達》][806] | [JSON](okp_1tg_9jv_AAAA.json) |
| `AAAAA` | 薛曜 | [《舊唐書・列傳第二十三: 薛收 姚思廉 顏師古 令狐德棻 孔穎達》][806] | [JSON](okp_1tg_9jv_AAAAA.json) |

</details>

<details><summary><code>omr_fgg_qde</code> 郭昌（郭聖通父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 郭昌（郭聖通父） | [《後漢書・皇后紀》][242] | [JSON](omr_fgg_qde.json) |
| `A` | 郭聖通 | [《後漢書・皇后紀》][242] | [JSON](omr_fgg_qde_A.json) |

</details>

<details><summary><code>onu_di0_tco</code> 蕭欣祖（蕭坦之父，武進令）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蕭欣祖（蕭坦之父，武進令） | [《南齊書・王晏 蕭諶 蕭坦之 江祏》][1151] | [JSON](onu_di0_tco.json) |
| `A` | 蕭坦之 | [《南齊書・王晏 蕭諶 蕭坦之 江祏》][1151] | [JSON](onu_di0_tco_A.json) |
| `AA` | 蕭賞（蕭坦之子，祕書郎） | [《南齊書・王晏 蕭諶 蕭坦之 江祏》][1151] | [JSON](onu_di0_tco_AA.json) |

</details>

<details><summary><code>opr_t0a_l8g</code> 淳于公（齊太倉令）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 淳于公（齊太倉令） | [《史記・扁鵲倉公列傳》][1826] | [JSON](opr_t0a_l8g.json) |
| `A` | 緹縈 | [《史記・扁鵲倉公列傳》][1826] | [JSON](opr_t0a_l8g_A.json) |

</details>

<details><summary><code>osu_yvw_bwr</code> 熊惲（楚成王候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 熊惲 | [《史記・楚世家》][1761] | [JSON](osu_yvw_bwr.json) |
| `A` | 職（楚成王欲立之子） | [《史記・楚世家》][1761] | [JSON](osu_yvw_bwr_A.json) |

</details>

<details><summary><code>ou3_c89_or0</code> 穆弼（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 穆弼 | [《魏書・穆崇》][2301] | [JSON](ou3_c89_or0.json) |
| `A` | 穆季齊 | [《魏書・穆崇》][2301] | [JSON](ou3_c89_or0_A.json) |

</details>

<details><summary><code>oua_bzm_5yi</code> 魏悅〔鉅鹿〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 魏悅〔鉅鹿〕 | [《魏書・恩幸》][2327] | [JSON](oua_bzm_5yi.json) |
| `A` | 魏氏〔王椿妻〕 | [《魏書・恩幸》][2327] | [JSON](oua_bzm_5yi_A.json) |

</details>

<details><summary><code>oxl_n4y_fx3</code> 上官弘（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 上官弘 | [《上官氏墓誌・全文》][269]、[《舊唐書・列傳第三十: 褚遂良 韓瑗 來濟 上官儀》][816]、[《新唐書・長孫無忌　褚遂良　韓瑗　來濟　李義琰　上官儀》][2383] | [JSON](oxl_n4y_fx3.json) |
| `A` | 上官儀 | [《上官氏墓誌・全文》][269]、[《舊唐書・后妃上》][767]、[《舊唐書・列傳第三十: 褚遂良 韓瑗 來濟 上官儀》][814]、[《舊唐書・列傳第三十: 褚遂良 韓瑗 來濟 上官儀》][816]、[《新唐書・長孫無忌　褚遂良　韓瑗　來濟　李義琰　上官儀》][2383] | [JSON](oxl_n4y_fx3_A.json) |
| `AA` | 上官庭芝 | [《上官氏墓誌・全文》][269]、[《舊唐書・后妃上》][767]、[《舊唐書・列傳第三十: 褚遂良 韓瑗 來濟 上官儀》][814] | [JSON](oxl_n4y_fx3_AA.json) |
| `AAA` | 上官婉兒〔昭容〕 | [《上官氏墓誌・全文》][269] | [JSON](oxl_n4y_fx3_AAA.json) |

</details>

<details><summary><code>ozn_wl2_nrm</code> 緼〔郭淮父；清考異文縕/蘊〕（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 緼〔郭淮父；清考異文縕/蘊〕 | [《三國志・滿田牽郭傳》][1581] | [JSON](ozn_wl2_nrm.json) |
| `A` | 郭淮 | [《三國志・滿田牽郭傳》][1581] | [JSON](ozn_wl2_nrm_A.json) |
| `AA` | 統〔郭淮子〕 | [《三國志・滿田牽郭傳》][1581] | [JSON](ozn_wl2_nrm_AA.json) |
| `AAA` | 正〔郭統子〕 | [《三國志・滿田牽郭傳》][1581] | [JSON](ozn_wl2_nrm_AAA.json) |

</details>

<details><summary><code>p0j_2w8_6mv</code> 茹千秋（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 茹千秋 | [《晉書・武十三王 元四王 簡文三子》][554] | [JSON](p0j_2w8_6mv.json) |
| `A` | 茹壽齡 | [《晉書・武十三王 元四王 簡文三子》][554] | [JSON](p0j_2w8_6mv_A.json) |

</details>

<details><summary><code>p30_nzf_t89</code> 王僧興（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王僧興 | [《全唐文・卷193》][1536] | [JSON](p30_nzf_t89.json) |
| `A` | 王方駼 | [《全唐文・卷193》][1536] | [JSON](p30_nzf_t89_A.json) |
| `AA` | 王義童 | [《全唐文・卷193》][1536] | [JSON](p30_nzf_t89_AA.json) |
| `AAA` | 王師本 | [《全唐文・卷193》][1536] | [JSON](p30_nzf_t89_AAA.json) |
| `AAB` | 王師表 | [《全唐文・卷193》][1536] | [JSON](p30_nzf_t89_AAB.json) |
| `AAC` | 王師元 | [《全唐文・卷193》][1536] | [JSON](p30_nzf_t89_AAC.json) |
| `AAD` | 王師楚 | [《全唐文・卷193》][1536] | [JSON](p30_nzf_t89_AAD.json) |

</details>

<details><summary><code>p3f_nlh_ukk</code> 元澄（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 元澄 | [《王令媛墓誌・節錄》][176] | [JSON](p3f_nlh_ukk.json) |
| `A` | 元氏〔任城文宣王女〕 | [《王令媛墓誌・節錄》][176] | [JSON](p3f_nlh_ukk_A.json) |

</details>

<details><summary><code>p6n_a0q_flh</code> 程普〔字德謀〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 程普〔字德謀〕 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1664] | [JSON](p6n_a0q_flh.json) |
| `A` | 程咨 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1664] | [JSON](p6n_a0q_flh_A.json) |

</details>

<details><summary><code>p6s_2qn_p8n</code> 平原侯植（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 平原侯植 | [《三國志・任城陳蕭王傳》][1573] | [JSON](p6s_2qn_p8n.json) |
| `A` | 曹志〔字允恭〕 | [《晉書・曹志 庾峻 郭象 庾純 秦秀》][410] | [JSON](p6s_2qn_p8n_A.json) |

</details>

<details><summary><code>p93_tgr_t8r</code> 王遠（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王遠 | [《南史・王弘》][1347] | [JSON](p93_tgr_t8r.json) |
| `A` | 王僧祐 | [《南齊書・王秀之 王慈 蔡約 陸慧曉 顧憲之 蕭惠基》][1185]、[《南史・王弘》][1342] | [JSON](p93_tgr_t8r_A.json) |
| `AA` | 王籍〔字文海〕 | [《梁書・文學下》][976]、[《南史・王弘》][1339] | [JSON](p93_tgr_t8r_AA.json) |
| `AAA` | 王碧（王籍子） | [《梁書・文學下》][976] | [JSON](p93_tgr_t8r_AAA.json) |

</details>

<details><summary><code>p9l_wy7_y7m</code> 魏文侯（孫吳列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 魏文侯 | [《史記・孫子吳起列傳》][1786] | [JSON](p9l_wy7_y7m.json) |
| `A` | 魏武侯 | [《史記・孫子吳起列傳》][1786] | [JSON](p9l_wy7_y7m_A.json) |

</details>

<details><summary><code>pac_7ch_rqo</code> 趙與芮（宋福王）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 趙與芮（宋福王） | [《宋史・本紀第四十六 度宗》][1945] | [JSON](pac_7ch_rqo.json) |
| `A` | 趙禥（宋度宗） | [《宋史・本紀第四十六 度宗》][1945]、[《宋史・本紀第四十七 瀛國公 益王 衞王》][1946] | [JSON](pac_7ch_rqo_A.json) |
| `AA` | 趙㬎（宋恭帝） | [《宋史・本紀第四十七 瀛國公 益王 衞王》][1946] | [JSON](pac_7ch_rqo_AA.json) |

</details>

<details><summary><code>pac_tt7_hs3</code> 潘濬（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 潘濬 | [《三國志・潘濬陸凱傳》][1716] | [JSON](pac_tt7_hs3.json) |
| `A` | 潘翥 | [《三國志・潘濬陸凱傳》][1716] | [JSON](pac_tt7_hs3_A.json) |
| `B` | 潘氏〔潘濬女、建昌侯孫慮妻〕 | [《三國志・潘濬陸凱傳》][1716] | [JSON](pac_tt7_hs3_B.json) |

</details>

<details><summary><code>peq_fze_t0g</code> 曹韶（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 曹韶 | [《世說新語・德行》][1858] | [JSON](peq_fze_t0g.json) |
| `A` | 曹淑 | [《晉書・王導》][580] | [JSON](peq_fze_t0g_A.json) |

</details>

<details><summary><code>pev_wez_mab</code> 宋富人（老韓列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 宋富人 | [《史記・老子韓非列傳》][1784] | [JSON](pev_wez_mab.json) |
| `A` | 富人之子 | [《史記・老子韓非列傳》][1784] | [JSON](pev_wez_mab_A.json) |

</details>

<details><summary><code>pg6_rqk_vuk</code> 如姬父未名（魏公子列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 如姬父未名 | [《史記・魏公子列傳》][1798] | [JSON](pg6_rqk_vuk.json) |
| `A` | 如姬 | [《史記・魏公子列傳》][1798] | [JSON](pg6_rqk_vuk_A.json) |

</details>

<details><summary><code>pgd_uvb_jwn</code> 羊瞻（南中郎長史）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 羊瞻（南中郎長史） | [《宋書・后妃》][1972] | [JSON](pgd_uvb_jwn.json) |
| `A` | 羊瞻女（宋前廢帝為太子時良娣） | — | [JSON](pgd_uvb_jwn_A.json) |

</details>

<details><summary><code>ph1_ms8_hyq</code> 亮〔孝懿蕭后祖；字保祚〕（8 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 亮〔孝懿蕭后祖；字保祚〕 | [《宋書・后妃》][1975] | [JSON](ph1_ms8_hyq.json) |
| `A` | 蕭卓 | [《宋書・后妃》][1975] | [JSON](ph1_ms8_hyq_A.json) |
| `AA` | 蕭文夀〔孝懿皇后〕 | [《宋書・后妃》][1975] | [JSON](ph1_ms8_hyq_AA.json) |
| `AB` | 源之〔蕭卓子〕 | [《宋書・后妃》][1975] | [JSON](ph1_ms8_hyq_AB.json) |
| `ABA` | 蕭思話 | [《宋書・胡藩 劉康祖 垣護之 張興世》][2098] | [JSON](ph1_ms8_hyq_ABA.json) |
| `ABAA` | 蕭惠基 | [《南齊書・王秀之 王慈 蔡約 陸慧曉 顧憲之 蕭惠基》][1184] | [JSON](ph1_ms8_hyq_ABAA.json) |
| `ABAB` | 蕭惠明（蕭思話次子） | [《南史・王誕　王華　王惠　王彧》][1393]、[《宋書・蕭思話 劉延孫》][2152] | [JSON](ph1_ms8_hyq_ABAB.json) |
| `ABAC` | 蕭惠開（劉宋益州刺史） | [《南齊書・張融 周顒》][1143]、[《南齊書・倖臣》][1236] | [JSON](ph1_ms8_hyq_ABAC.json) |

</details>

<details><summary><code>pi1_lat_mg2</code> 盧義丘（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 盧義丘 | [《盧友度墓誌・節錄》][162] | [JSON](pi1_lat_mg2.json) |
| `A` | 盧習訓 | [《盧友度墓誌・節錄》][162] | [JSON](pi1_lat_mg2_A.json) |
| `AA` | 盧友度 | [《盧友度墓誌・節錄》][162] | [JSON](pi1_lat_mg2_AA.json) |

</details>

<details><summary><code>pib_5me_1wm</code> 陳肇之（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陳肇之 | [《南齊書・皇后》][1036]、[《南齊書・皇后》][1035] | [JSON](pib_5me_1wm.json) |
| `A` | 陳道止 | [《南史・后妃上》][1248]、[《南史・后妃上》][1249] | [JSON](pib_5me_1wm_A.json) |

</details>

<details><summary><code>pj2_fyq_mqy</code> 王濬〔王鑒父、御史中丞〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王濬〔王鑒父、御史中丞〕 | [《晉書・孫惠 熊遠 王鑒 陳頵 高崧》][640] | [JSON](pj2_fyq_mqy.json) |
| `A` | 王鑒〔字茂高、堂邑人〕 | [《晉書・孫惠 熊遠 王鑒 陳頵 高崧》][640]、[《晉書・孫惠 熊遠 王鑒 陳頵 高崧》][641]、[《晉書・孫惠 熊遠 王鑒 陳頵 高崧》][643] | [JSON](pj2_fyq_mqy_A.json) |

</details>

<details><summary><code>pj3_k53_wtj</code> 觸龍（趙世家左師候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 觸龍 | [《史記・趙世家》][1764] | [JSON](pj3_k53_wtj.json) |
| `A` | 舒祺 | [《史記・趙世家》][1764] | [JSON](pj3_k53_wtj_A.json) |

</details>

<details><summary><code>pk9_p6x_bv2</code> 皇甫重華（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 皇甫重華 | [《全唐文・卷144》][1535] | [JSON](pk9_p6x_bv2.json) |
| `A` | 皇甫和 | [《全唐文・卷144》][1535]、[《周書・列傳第31 韋瑱 梁昕 皇甫璠 辛慶之 王子直 杜杲》][2455] | [JSON](pk9_p6x_bv2_A.json) |
| `AA` | 皇甫璠 | [《全唐文・卷144》][1535]、[《隋書・列傳第36 誠節 劉弘 皇甫誕 㳺元 馮慈明 張須陁 楊善會 獨孤盛 元文都 盧楚 劉子翊 堯君素》][2262]、[《周書・列傳第31 韋瑱 梁昕 皇甫璠 辛慶之 王子直 杜杲》][2455] | [JSON](pk9_p6x_bv2_AA.json) |
| `AAA` | 皇甫誕 | [《舊唐書・列傳第十二: 李綱 鄭善果 楊恭仁 皇甫無逸 李大亮》][778]、[《全唐文・卷144》][1535]、[《隋書・列傳第36 誠節 劉弘 皇甫誕 㳺元 馮慈明 張須陁 楊善會 獨孤盛 元文都 盧楚 劉子翊 堯君素》][2262]、[《新唐書・溫大雅　皇甫無逸　皇甫希仁　李襲志姜謨　崔善爲　李嗣真》][2367] | [JSON](pk9_p6x_bv2_AAA.json) |
| `AAAA` | 皇甫無逸 | [《舊唐書・列傳第十二: 李綱 鄭善果 楊恭仁 皇甫無逸 李大亮》][778]、[《隋書・列傳第36 誠節 劉弘 皇甫誕 㳺元 馮慈明 張須陁 楊善會 獨孤盛 元文都 盧楚 劉子翊 堯君素》][2262]、[《新唐書・溫大雅　皇甫無逸　皇甫希仁　李襲志姜謨　崔善爲　李嗣真》][2367] | [JSON](pk9_p6x_bv2_AAAA.json) |
| `AAB` | 皇甫諒 | [《周書・列傳第31 韋瑱 梁昕 皇甫璠 辛慶之 王子直 杜杲》][2455] | [JSON](pk9_p6x_bv2_AAB.json) |

</details>

<details><summary><code>pll_n3c_og5</code> 裴玄〔字彥黃〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 裴玄〔字彥黃〕 | [《三國志・張嚴程闞薛傳》][1651] | [JSON](pll_n3c_og5.json) |
| `A` | 裴欽 | [《三國志・張嚴程闞薛傳》][1651] | [JSON](pll_n3c_og5_A.json) |

</details>

<details><summary><code>pme_eis_xqi</code> 司馬錯（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 司馬錯 | [《史記・秦本紀》][1743] | [JSON](pme_eis_xqi.json) |
| `*A` | 司馬靳 | [《史記・太史公自序》][1851] | [JSON](pme_eis_xqi_%2AA.json) |
| `*A*A` | 司馬昌 | [《史記・太史公自序》][1851] | [JSON](pme_eis_xqi_%2AA%2AA.json) |
| `*A*AA` | 司馬無澤 | [《史記・太史公自序》][1851] | [JSON](pme_eis_xqi_%2AA%2AAA.json) |
| `*A*AAA` | 司馬喜 | [《史記・太史公自序》][1851] | [JSON](pme_eis_xqi_%2AA%2AAAA.json) |
| `*A*AAAA` | 司馬談 | [《史記・太史公自序》][1851] | [JSON](pme_eis_xqi_%2AA%2AAAAA.json) |
| `*A*AAAAA` | 司馬遷 | [《史記・太史公自序》][1851] | [JSON](pme_eis_xqi_%2AA%2AAAAAA.json) |

</details>

<details><summary><code>pmj_7rz_ujq</code> 謝煚（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 謝煚 | [《三國志・妃嬪傳》][1619] | [JSON](pmj_7rz_ujq.json) |
| `A` | 謝承 | [《三國志・妃嬪傳》][1619] | [JSON](pmj_7rz_ujq_A.json) |
| `AA` | 謝崇 | [《三國志・妃嬪傳》][1619] | [JSON](pmj_7rz_ujq_AA.json) |
| `B` | 謝氏〔孫權夫人、謝煚女〕 | [《三國志・妃嬪傳》][1619] | [JSON](pmj_7rz_ujq_B.json) |

</details>

<details><summary><code>pne_ii9_42q</code> 王廣〔西揚州刺史〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王廣〔西揚州刺史〕 | [《太平御覽・人事部八十一》][2278] | [JSON](pne_ii9_42q.json) |
| `A` | 王氏〔西揚州刺史王廣女〕 | [《晉書・列女》][709]、[《晉書・列女》][708]、[《太平御覽・人事部八十一》][2278]、[《太平御覽・宗親部九》][2280] | [JSON](pne_ii9_42q_A.json) |

</details>

<details><summary><code>pqa_k01_mx5</code> 周虓〔字孟威、梓潼太守〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 周虓〔字孟威、梓潼太守〕 | [《晉書・周處 周訪》][474] | [JSON](pqa_k01_mx5.json) |
| `A` | 周興 | [《晉書・王渾 王濬 唐彬》][379]、[《晉書・周處 周訪》][474] | [JSON](pqa_k01_mx5_A.json) |

</details>

<details><summary><code>pqp_6tp_uvg</code> 張国纪（太康伯）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張国纪（太康伯） | [《明史・后妃二》][1004] | [JSON](pqp_6tp_uvg.json) |
| `A` | 張氏（明懿安皇后） | [《明史・后妃二》][1004] | [JSON](pqp_6tp_uvg_A.json) |

</details>

<details><summary><code>ptn_sz3_vro</code> 劉義慶（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉義慶 | [《宋書・謝靈運》][2137] | [JSON](ptn_sz3_vro.json) |
| `A` | 臨川王義慶女（王僧達妻，未名） | [《宋書・王僧達 顏竣》][2146] | [JSON](ptn_sz3_vro_A.json) |
| `B` | 劉燁（字景舒，臨川哀王） | [《南史・宋宗室及諸王上》][1297] | [JSON](ptn_sz3_vro_B.json) |
| `BA` | 劉綽（宋宗室） | [《南史・后妃上》][1275]、[《南史・后妃上》][1276]、[《南史・宋宗室及諸王上》][1297]、[《宋書・后妃》][1978] | [JSON](ptn_sz3_vro_BA.json) |

</details>

<details><summary><code>pu1_sk3_x8r</code> 張次惠（張尚柔祖）（10 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張次惠（張尚柔祖） | [《梁書・皇后》][871]、[《新唐書・宰相世系二下》][2350] | [JSON](pu1_sk3_x8r.json) |
| `A` | 張穆之（字思靜） | [《梁書・皇后》][871] | [JSON](pu1_sk3_x8r_A.json) |
| `AA` | 張尚柔（梁太祖獻皇后） | [《梁書・皇后》][871]、[《南史・后妃下》][1293]、[《南史・后妃下》][1295] | [JSON](pu1_sk3_x8r_AA.json) |
| `AB` | 張弘籍（字真藝） | [《南史・后妃下》][1295] | [JSON](pu1_sk3_x8r_AB.json) |
| `B` | 張安之 | [《新唐書・宰相世系二下》][2350] | [JSON](pu1_sk3_x8r_B.json) |
| `BA` | 張弘策 | [《南史・張弘策　庾域　鄭紹叔　呂僧珍　樂藹》][1481] | [JSON](pu1_sk3_x8r_BA.json) |
| `BAA` | 張緬（字元長） | [《梁書・張緬 弟纘 綰》][951] | [JSON](pu1_sk3_x8r_BAA.json) |
| `BAAA` | 張傅 | [《梁書・張緬 弟纘 綰》][951] | [JSON](pu1_sk3_x8r_BAAA.json) |
| `BAB` | 張纘 | [《南史・張弘策　庾域　鄭紹叔　呂僧珍　樂藹》][1481] | [JSON](pu1_sk3_x8r_BAB.json) |
| `BABA` | 張希 | [《南史・張弘策　庾域　鄭紹叔　呂僧珍　樂藹》][1481] | [JSON](pu1_sk3_x8r_BABA.json) |

</details>

<details><summary><code>pwc_kif_3q2</code> 程知節（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 程知節 | [《舊唐書・列傳第十八: 尉遲敬德 秦叔寶 程知節 段志玄 張公謹》][794] | [JSON](pwc_kif_3q2.json) |
| `A` | 程處默 | [《舊唐書・列傳第十八: 尉遲敬德 秦叔寶 程知節 段志玄 張公謹》][794] | [JSON](pwc_kif_3q2_A.json) |
| `B` | 程懷亮 | [《舊唐書・列傳第十八: 尉遲敬德 秦叔寶 程知節 段志玄 張公謹》][794]、[《新唐書・諸帝公主》][2358] | [JSON](pwc_kif_3q2_B.json) |
| `C` | 程處弼 | [《舊唐書・列傳第十八: 尉遲敬德 秦叔寶 程知節 段志玄 張公謹》][794] | [JSON](pwc_kif_3q2_C.json) |
| `CA` | 程伯獻 | [《舊唐書・列傳第十八: 尉遲敬德 秦叔寶 程知節 段志玄 張公謹》][794] | [JSON](pwc_kif_3q2_CA.json) |

</details>

<details><summary><code>pyb_nda_bwz</code> 鄖公與懷之父（伍胥列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 鄖公與懷之父 | [《史記・伍子胥列傳》][1787] | [JSON](pyb_nda_bwz.json) |
| `A` | 懷 | [《史記・伍子胥列傳》][1787] | [JSON](pyb_nda_bwz_A.json) |

</details>

<details><summary><code>q1y_uet_htw</code> 伯州犁（伍胥列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 伯州犁 | [《史記・伍子胥列傳》][1787] | [JSON](q1y_uet_htw.json) |
| `*A` | 伯嚭 | [《史記・伍子胥列傳》][1787] | [JSON](q1y_uet_htw_%2AA.json) |

</details>

<details><summary><code>q2y_1wy_vgd</code> 李休（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李休 | [《三國志・諸夏侯曹傳》][1558] | [JSON](q2y_1wy_vgd.json) |
| `A` | 李勝 | [《三國志・諸夏侯曹傳》][1558] | [JSON](q2y_1wy_vgd_A.json) |

</details>

<details><summary><code>q4c_ppp_p5h</code> 徐熙（濮陽太守）（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 徐熙（濮陽太守） | [《南史・張邵》][1436] | [JSON](q4c_ppp_p5h.json) |
| `A` | 徐秋夫（射陽令） | [《南史・張邵》][1436] | [JSON](q4c_ppp_p5h_A.json) |
| `AA` | 徐道度（蘭陵太守，徐文伯父） | [《南史・張邵》][1436] | [JSON](q4c_ppp_p5h_AA.json) |
| `AAA` | 徐文伯（字德秀，徐道度子） | [《南史・張邵》][1436] | [JSON](q4c_ppp_p5h_AAA.json) |
| `AB` | 徐叔向（徐嗣伯父） | [《南史・張邵》][1436] | [JSON](q4c_ppp_p5h_AB.json) |
| `ABA` | 徐嗣伯（字叔紹，徐叔向子） | [《南史・張邵》][1436] | [JSON](q4c_ppp_p5h_ABA.json) |

</details>

<details><summary><code>q5s_4qc_41v</code> 元怡（扶風王）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 元怡（扶風王） | [《北史・景穆十二王下》][23] | [JSON](q5s_4qc_41v.json) |
| `A` | 元曄（北魏長廣王） | [《北史・景穆十二王下》][23] | [JSON](q5s_4qc_41v_A.json) |

</details>

<details><summary><code>q60_34y_1zh</code> 章（楚惠王）（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 章（楚惠王） | [《史記・楚世家》][1761] | [JSON](q60_34y_1zh.json) |
| `A` | 中（楚簡王） | [《史記・楚世家》][1761] | [JSON](q60_34y_1zh_A.json) |
| `AA` | 當（楚聲王） | [《史記・楚世家》][1761] | [JSON](q60_34y_1zh_AA.json) |
| `AAA` | 熊疑（楚悼王） | [《史記・范睢蔡澤列傳》][1800] | [JSON](q60_34y_1zh_AAA.json) |
| `AAAA` | 臧（楚肅王） | [《史記・楚世家》][1761] | [JSON](q60_34y_1zh_AAAA.json) |

</details>

<details><summary><code>q63_4br_3of</code> 江德隣（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 江德隣 | [《南史・荀伯玉　崔祖思　蘇侃　虞悰　胡諧之　虞玩之　劉休　江祏》][1461] | [JSON](q63_4br_3of.json) |
| `A` | 江祏 | [《南齊書・王晏 蕭諶 蕭坦之 江祏》][1145] | [JSON](q63_4br_3of_A.json) |
| `B` | 江祀 | [《南齊書・王晏 蕭諶 蕭坦之 江祏》][1145] | [JSON](q63_4br_3of_B.json) |

</details>

<details><summary><code>q69_35n_f3h</code> 公孫弘（平津侯主父列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 公孫弘 | [《史記・平津侯主父列傳》][1833] | [JSON](q69_35n_f3h.json) |
| `A` | 公孫度 | [《史記・平津侯主父列傳》][1833] | [JSON](q69_35n_f3h_A.json) |

</details>

<details><summary><code>q71_dto_v57</code> 秦宜禄（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 秦宜禄 | [《三國志・諸夏侯曹傳》][1558] | [JSON](q71_dto_v57.json) |
| `A` | 秦朗 | [《三國志・諸夏侯曹傳》][1558] | [JSON](q71_dto_v57_A.json) |

</details>

<details><summary><code>q7c_rp0_s04</code> 趙主父（楚篇懷王奔趙時）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 趙主父（楚篇懷王奔趙時） | [《史記・楚世家》][1761] | [JSON](q7c_rp0_s04.json) |
| `A` | 趙惠王（楚篇初立者） | [《史記・楚世家》][1761] | [JSON](q7c_rp0_s04_A.json) |

</details>

<details><summary><code>q7m_r8k_2vn</code> 王僧朗（45 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王僧朗 | [《南史・王誕　王華　王惠　王彧》][1392]、[《南史・范岫　傅昭　孔休源　江革　徐勉　許懋　殷鈞》][1491] | [JSON](q7m_r8k_2vn.json) |
| `A` | 王粹 | [《晉書・陸機 陸雲》][428] | [JSON](q7m_r8k_2vn_A.json) |
| `AA` | 王奐 | [《南齊書・王奐 從弟繢 張沖》][1196] | [JSON](q7m_r8k_2vn_AA.json) |
| `AAA` | 王琛 | [《南史・王誕　王華　王惠　王彧》][1378] | [JSON](q7m_r8k_2vn_AAA.json) |
| `AAAA` | 王翊 | [《王翊墓誌・節錄》][178] | [JSON](q7m_r8k_2vn_AAAA.json) |
| `AAAAA` | 王令媛 | [《王令媛墓誌・節錄》][176] | [JSON](q7m_r8k_2vn_AAAAA.json) |
| `AAB` | 王融（王奐長子） | [《南齊書・王奐 從弟繢 張沖》][1197]、[《南史・王誕　王華　王惠　王彧》][1378] | [JSON](q7m_r8k_2vn_AAB.json) |
| `AAC` | 王彪（王奐第三子） | [《南齊書・王奐 從弟繢 張沖》][1196] | [JSON](q7m_r8k_2vn_AAC.json) |
| `AAD` | 王爽（王彪弟） | [《南齊書・王奐 從弟繢 張沖》][1196]、[《南齊書・王奐 從弟繢 張沖》][1197]、[《南史・王誕　王華　王惠　王彧》][1378] | [JSON](q7m_r8k_2vn_AAD.json) |
| `AAE` | 王弼（王彪弟） | [《南齊書・王奐 從弟繢 張沖》][1196]、[《南齊書・王奐 從弟繢 張沖》][1197]、[《南史・王誕　王華　王惠　王彧》][1378] | [JSON](q7m_r8k_2vn_AAE.json) |
| `AAF` | 王秉（字文政） | [《魏書・王肅 宋弁》][2319] | [JSON](q7m_r8k_2vn_AAF.json) |
| `AAG` | 王奐女（殷叡妻） | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][917]、[《南史・王誕　王華　王惠　王彧》][1378] | [JSON](q7m_r8k_2vn_AAG.json) |
| `AAH` | 王肅〔北魏尚書令〕 | [《南齊書・魏虜》][1239] | [JSON](q7m_r8k_2vn_AAH.json) |
| `AB` | 王份 | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][894] | [JSON](q7m_r8k_2vn_AB.json) |
| `ABA` | 王琳 | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][894]、[《南史・王誕　王華　王惠　王彧》][1373]、[《南史・王誕　王華　王惠　王彧》][1374] | [JSON](q7m_r8k_2vn_ABA.json) |
| `ABAA` | 王銓 | [《南史・王誕　王華　王惠　王彧》][1373] | [JSON](q7m_r8k_2vn_ABAA.json) |
| `ABAAA` | 王溥（字伯淮） | [《南史・王誕　王華　王惠　王彧》][1373] | [JSON](q7m_r8k_2vn_ABAAA.json) |
| `ABAB` | 王錫 | [《南史・王誕　王華　王惠　王彧》][1388] | [JSON](q7m_r8k_2vn_ABAB.json) |
| `ABABA` | 王㳬 | [《周書・列傳第40 蕭詧》][2462] | [JSON](q7m_r8k_2vn_ABABA.json) |
| `ABABAA` | 王瓘 | [《周書・列傳第40 蕭詧》][2462] | [JSON](q7m_r8k_2vn_ABABAA.json) |
| `ABABB` | 王湜 | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][892]、[《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][894]、[《南史・王誕　王華　王惠　王彧》][1370]、[《南史・王誕　王華　王惠　王彧》][1388]、[《周書・列傳第40 蕭詧》][2462] | [JSON](q7m_r8k_2vn_ABABB.json) |
| `ABABBA` | 王懷 | [《周書・列傳第40 蕭詧》][2462] | [JSON](q7m_r8k_2vn_ABABBA.json) |
| `ABAC` | 王通 | [《陳書・列傳第十一: 王沖 王通 袁敬》][104] | [JSON](q7m_r8k_2vn_ABAC.json) |
| `ABAD` | 王質 | [《南史・王誕　王華　王惠　王彧》][1395] | [JSON](q7m_r8k_2vn_ABAD.json) |
| `ABAE` | 王固 | [《南史・王誕　王華　王惠　王彧》][1375] | [JSON](q7m_r8k_2vn_ABAE.json) |
| `ABAEA` | 王寬 | [《陳書・列傳第十五: 謝哲 蕭乾 謝嘏 張種 王固 孔奐 蕭允》][111]、[《南史・王誕　王華　王惠　王彧》][1375] | [JSON](q7m_r8k_2vn_ABAEA.json) |
| `ABAEB` | 陳廢帝王皇后（王固女，臨海王妃） | [《陳書・本紀第三: 世祖》][63]、[《陳書・本紀第四: 廢帝》][65]、[《陳書・皇后》][81]、[《陳書・皇后》][82]、[《南史・后妃下》][1282] | [JSON](q7m_r8k_2vn_ABAEB.json) |
| `ABAF` | 王僉（字公會） | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][894] | [JSON](q7m_r8k_2vn_ABAF.json) |
| `ABAFA` | 王氏（梁敬帝皇后、王僉女） | [《梁書・敬帝》][863]、[《南史・后妃下》][1285] | [JSON](q7m_r8k_2vn_ABAFA.json) |
| `ABAG` | 王勱（陳書字公濟、南史字公齊） | [《陳書・列傳第十一: 王沖 王通 袁敬》][102] | [JSON](q7m_r8k_2vn_ABAG.json) |
| `AC` | 王伷（王奐弟） | [《南齊書・王奐 從弟繢 張沖》][1197]、[《南史・王誕　王華　王惠　王彧》][1378] | [JSON](q7m_r8k_2vn_AC.json) |
| `ACA` | 王伷女（長沙王晃妃） | [《南齊書・王奐 從弟繢 張沖》][1197]、[《南史・王誕　王華　王惠　王彧》][1378] | [JSON](q7m_r8k_2vn_ACA.json) |
| `B` | 王貞風（明恭王皇后） | [《南史・后妃上》][1275]、[《南史・后妃上》][1276] | [JSON](q7m_r8k_2vn_B.json) |
| `C` | 王楷（王蘊父） | [《古今姓氏書辯證・卷十四》][193]、[《南史・王誕　王華　王惠　王彧》][1393] | [JSON](q7m_r8k_2vn_C.json) |
| `CA` | 王蘊〔宋元徽刺史〕 | [《南史・王誕　王華　王惠　王彧》][1393] | [JSON](q7m_r8k_2vn_CA.json) |
| `D` | 王彧姊（宋書載墓開，未名） | — | [JSON](q7m_r8k_2vn_D.json) |
| `E` | 王氏（王僧朗女，殷元素妻） | — | [JSON](q7m_r8k_2vn_E.json) |
| `F` | 王彧 | [《南史・王誕　王華　王惠　王彧》][1392] | [JSON](q7m_r8k_2vn_F.json) |
| `FA` | 王絢（字長素，王彧長子） | [《南史・王誕　王華　王惠　王彧》][1390] | [JSON](q7m_r8k_2vn_FA.json) |
| `FAA` | 王婼（王絢子） | [《宋書・謝莊 王景文》][2165] | [JSON](q7m_r8k_2vn_FAA.json) |
| `FB` | 王繢（字叔素，王彧子） | [《南史・王誕　王華　王惠　王彧》][1379] | [JSON](q7m_r8k_2vn_FB.json) |
| `FBA` | 王雋（王繢長子） | [《南史・王誕　王華　王惠　王彧》][1379] | [JSON](q7m_r8k_2vn_FBA.json) |
| `FBAA` | 王克（王雋子） | [《南史・王誕　王華　王惠　王彧》][1379] | [JSON](q7m_r8k_2vn_FBAA.json) |
| `FBB` | 王繢女（齊安陸王子敬妃） | [《南齊書・王奐 從弟繢 張沖》][1200]、[《南史・王誕　王華　王惠　王彧》][1379] | [JSON](q7m_r8k_2vn_FBB.json) |
| `FC` | 王約（王繢弟） | [《南史・王誕　王華　王惠　王彧》][1379] | [JSON](q7m_r8k_2vn_FC.json) |

</details>

<details><summary><code>q9f_cb5_6q3</code> 許昌〔句章、自稱陽明皇帝〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 許昌〔句章、自稱陽明皇帝〕 | [《三國志・孫破虜討逆傳》][1591] | [JSON](q9f_cb5_6q3.json) |
| `A` | 許韶〔許昌子〕 | [《三國志・孫破虜討逆傳》][1591] | [JSON](q9f_cb5_6q3_A.json) |

</details>

<details><summary><code>qaa_0pb_mq5</code> 張孟成（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張孟成 | [《新唐書・宰相世系二下》][2350] | [JSON](qaa_0pb_mq5.json) |
| `A` | 張平〔魏漁陽郡守〕 | [《新唐書・宰相世系二下》][2350] | [JSON](qaa_0pb_mq5_A.json) |
| `AA` | 張華 | [《晉書・陸機 陸雲》][430]、[《晉書・忠義》][693] | [JSON](qaa_0pb_mq5_AA.json) |
| `AAA` | 張禕（張華子，字彥仲） | [《晉書・衞瓘 張華》][373] | [JSON](qaa_0pb_mq5_AAA.json) |
| `AAAA` | 張輿（字公安） | [《晉書・衞瓘 張華》][373] | [JSON](qaa_0pb_mq5_AAAA.json) |
| `AAB` | 張韙（張華子） | [《晉書・衞瓘 張華》][373] | [JSON](qaa_0pb_mq5_AAB.json) |

</details>

<details><summary><code>qdt_1oy_jci</code> 杵臼（陳宣公）（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 杵臼（陳宣公） | [《史記・陳杞世家》][1757] | [JSON](qdt_1oy_jci.json) |
| `A` | 款（陳穆公） | [《史記・陳杞世家》][1757] | [JSON](qdt_1oy_jci_A.json) |
| `AA` | 朔（陳共公） | [《史記・陳杞世家》][1757] | [JSON](qdt_1oy_jci_AA.json) |
| `AAA` | 平國（陳靈公） | [《史記・陳杞世家》][1757] | [JSON](qdt_1oy_jci_AAA.json) |
| `AAAA` | 午（陳成公） | [《史記・陳杞世家》][1757] | [JSON](qdt_1oy_jci_AAAA.json) |
| `AAAAA` | 哀公（陳君） | [《史記・陳杞世家》][1757] | [JSON](qdt_1oy_jci_AAAAA.json) |
| `B` | 御寇（陳宣公太子） | [《史記・陳杞世家》][1757] | [JSON](qdt_1oy_jci_B.json) |

</details>

<details><summary><code>qea_8re_21l</code> 賀拔爾頭（10 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 賀拔爾頭 | [《北齊書・列傳第十一 賀拔允 蔡儁 韓賢 尉長命 王懷 劉貴 任延敬 莫多婁貸文 高市貴 厙狄迴洛 厙狄盛 薛孤延 張保洛 侯莫陳相》][2]、[《北史・朱瑞 叱列延慶 斛斯椿 賈顯度 樊子鵠 侯深 賀拔允 侯莫陳悅 念賢 梁覽 雷紹 毛遐 乙弗朗》][39]、[《魏書・朱瑞 叱列延慶 斛斯椿 賈顯度 樊子鵠 賀拔勝 侯莫陳悅 侯淵》][2326]、[《周書・列傳第6 賀拔勝 弟岳 兄允 侯莫陳悅 念賢》][2434] | [JSON](qea_8re_21l.json) |
| `A` | 賀拔度拔 | [《北齊書・列傳第十一 賀拔允 蔡儁 韓賢 尉長命 王懷 劉貴 任延敬 莫多婁貸文 高市貴 厙狄迴洛 厙狄盛 薛孤延 張保洛 侯莫陳相》][2]、[《北史・朱瑞 叱列延慶 斛斯椿 賈顯度 樊子鵠 侯深 賀拔允 侯莫陳悅 念賢 梁覽 雷紹 毛遐 乙弗朗》][39]、[《魏書・朱瑞 叱列延慶 斛斯椿 賈顯度 樊子鵠 賀拔勝 侯莫陳悅 侯淵》][2326]、[《周書・列傳第6 賀拔勝 弟岳 兄允 侯莫陳悅 念賢》][2434]、[《資治通鑑・梁紀六》][2495] | [JSON](qea_8re_21l_A.json) |
| `AA` | 賀拔允 | [《北齊書・列傳第十一 賀拔允 蔡儁 韓賢 尉長命 王懷 劉貴 任延敬 莫多婁貸文 高市貴 厙狄迴洛 厙狄盛 薛孤延 張保洛 侯莫陳相》][2]、[《北史・敬宗孝莊帝 節閔帝 廢帝 孝武帝 西魏文帝 西魏廢帝 西魏恭帝 東魏孝靜帝》][11]、[《北史・朱瑞 叱列延慶 斛斯椿 賈顯度 樊子鵠 侯深 賀拔允 侯莫陳悅 念賢 梁覽 雷紹 毛遐 乙弗朗》][39]、[《魏書・朱瑞 叱列延慶 斛斯椿 賈顯度 樊子鵠 賀拔勝 侯莫陳悅 侯淵》][2326]、[《周書・列傳第6 賀拔勝 弟岳 兄允 侯莫陳悅 念賢》][2434] | [JSON](qea_8re_21l_AA.json) |
| `AAA` | 賀拔世文 | [《北齊書・列傳第十一 賀拔允 蔡儁 韓賢 尉長命 王懷 劉貴 任延敬 莫多婁貸文 高市貴 厙狄迴洛 厙狄盛 薛孤延 張保洛 侯莫陳相》][2]、[《北史・朱瑞 叱列延慶 斛斯椿 賈顯度 樊子鵠 侯深 賀拔允 侯莫陳悅 念賢 梁覽 雷紹 毛遐 乙弗朗》][39] | [JSON](qea_8re_21l_AAA.json) |
| `AAB` | 賀拔世樂 | [《北齊書・列傳第十一 賀拔允 蔡儁 韓賢 尉長命 王懷 劉貴 任延敬 莫多婁貸文 高市貴 厙狄迴洛 厙狄盛 薛孤延 張保洛 侯莫陳相》][2]、[《北史・朱瑞 叱列延慶 斛斯椿 賈顯度 樊子鵠 侯深 賀拔允 侯莫陳悅 念賢 梁覽 雷紹 毛遐 乙弗朗》][39] | [JSON](qea_8re_21l_AAB.json) |
| `AAC` | 賀拔難陀 | [《北齊書・列傳第十一 賀拔允 蔡儁 韓賢 尉長命 王懷 劉貴 任延敬 莫多婁貸文 高市貴 厙狄迴洛 厙狄盛 薛孤延 張保洛 侯莫陳相》][2]、[《北史・朱瑞 叱列延慶 斛斯椿 賈顯度 樊子鵠 侯深 賀拔允 侯莫陳悅 念賢 梁覽 雷紹 毛遐 乙弗朗》][39] | [JSON](qea_8re_21l_AAC.json) |
| `AB` | 賀拔勝 | [《周書・列傳第6 賀拔勝 弟岳 兄允 侯莫陳悅 念賢》][2434] | [JSON](qea_8re_21l_AB.json) |
| `AC` | 賀拔岳 | [《魏書・朱瑞 叱列延慶 斛斯椿 賈顯度 樊子鵠 賀拔勝 侯莫陳悅 侯淵》][2326]、[《周書・列傳第6 賀拔勝 弟岳 兄允 侯莫陳悅 念賢》][2434] | [JSON](qea_8re_21l_AC.json) |
| `ACA` | 賀拔緯 | [《北史・朱瑞 叱列延慶 斛斯椿 賈顯度 樊子鵠 侯深 賀拔允 侯莫陳悅 念賢 梁覽 雷紹 毛遐 乙弗朗》][39]、[《周書・帝紀第5 武帝上》][2427]、[《周書・列傳第6 賀拔勝 弟岳 兄允 侯莫陳悅 念賢》][2434] | [JSON](qea_8re_21l_ACA.json) |
| `ACB` | 賀拔仲華 | [《周書・列傳第6 賀拔勝 弟岳 兄允 侯莫陳悅 念賢》][2434] | [JSON](qea_8re_21l_ACB.json) |

</details>

<details><summary><code>qfe_gev_wl7</code> 馮該（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 馮該 | [《晉書・叛臣二》][723] | [JSON](qfe_gev_wl7.json) |
| `A` | 山靖〔馮該子〕 | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][2012]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][2011] | [JSON](qfe_gev_wl7_A.json) |

</details>

<details><summary><code>qfk_09j_fhe</code> 胡綜（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 胡綜 | [《三國志・是儀胡綜傳》][1718] | [JSON](qfk_09j_fhe.json) |
| `A` | 胡沖 | [《三國志・是儀胡綜傳》][1718] | [JSON](qfk_09j_fhe_A.json) |

</details>

<details><summary><code>qg7_n12_fne</code> 審食其（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 審食其 | [《史記・酈生陸賈列傳》][1818] | [JSON](qg7_n12_fne.json) |
| `*A` | 審卿 | [《史記・淮南衡山列傳》][1839] | [JSON](qg7_n12_fne_%2AA.json) |

</details>

<details><summary><code>qg9_1fj_csb</code> 愛新覺羅錫春（禮親王）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 愛新覺羅錫春（禮親王） | [《清史稿・卷216》][1525] | [JSON](qg9_1fj_csb.json) |
| `A` | 愛新覺羅全齡（禮親王） | [《清史稿・卷216》][1525]、[《清史稿》卷162（宗支表格選錄）][2534] | [JSON](qg9_1fj_csb_A.json) |
| `AA` | 愛新覺羅世鐸（禮親王） | [《清史稿・卷24》][1519]、[《清史稿・卷216》][1525]、[《清史稿》卷162（宗支表格選錄）][2534] | [JSON](qg9_1fj_csb_AA.json) |
| `AAA` | 愛新覺羅誠厚（禮親王） | [《清史稿・卷216》][1525] | [JSON](qg9_1fj_csb_AAA.json) |

</details>

<details><summary><code>qh8_95j_eh2</code> 獻舞（蔡哀侯）（10 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 獻舞（蔡哀侯） | [《史記・管蔡世家》][1756] | [JSON](qh8_95j_eh2.json) |
| `A` | 肸（蔡繆侯） | [《史記・管蔡世家》][1756] | [JSON](qh8_95j_eh2_A.json) |
| `AA` | 果（蔡莊侯） | [《史記・管蔡世家》][1756] | [JSON](qh8_95j_eh2_AA.json) |
| `AAA` | 申（蔡文侯） | [《史記・管蔡世家》][1756] | [JSON](qh8_95j_eh2_AAA.json) |
| `AAAA` | 固（蔡景侯） | [《史記・管蔡世家》][1756] | [JSON](qh8_95j_eh2_AAAA.json) |
| `AAAAA` | 般（蔡靈侯） | [《史記・管蔡世家》][1756] | [JSON](qh8_95j_eh2_AAAAA.json) |
| `AAAAAA` | 友（蔡隱太子） | [《史記・管蔡世家》][1756] | [JSON](qh8_95j_eh2_AAAAAA.json) |
| `AAAAAAA` | 東國（蔡悼侯） | [《史記・管蔡世家》][1756] | [JSON](qh8_95j_eh2_AAAAAAA.json) |
| `AAAAB` | 廬（蔡平侯） | [《史記・管蔡世家》][1756] | [JSON](qh8_95j_eh2_AAAAB.json) |
| `AAAABA` | 平侯子（被東國攻者未名） | [《史記・管蔡世家》][1756] | [JSON](qh8_95j_eh2_AAAABA.json) |

</details>

<details><summary><code>qhp_lk5_t1e</code> 李延年父（未名）（佞幸列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李延年父（未名） | [《史記・佞幸列傳》][1846] | [JSON](qhp_lk5_t1e.json) |
| `A` | 李延年 | [《史記・佞幸列傳》][1846] | [JSON](qhp_lk5_t1e_A.json) |

</details>

<details><summary><code>qid_wbb_2pi</code> 孔景偉（孔範曾祖）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孔景偉（孔範曾祖） | [《南史・恩倖》][1499] | [JSON](qid_wbb_2pi.json) |
| `A` | 孔滔（孔範祖） | [《南史・恩倖》][1499] | [JSON](qid_wbb_2pi_A.json) |
| `AA` | 孔岱（孔範父） | [《南史・恩倖》][1499] | [JSON](qid_wbb_2pi_AA.json) |
| `AAA` | 孔範（字法言） | [《南史・恩倖》][1499] | [JSON](qid_wbb_2pi_AAA.json) |

</details>

<details><summary><code>qil_wym_gc2</code> 歐陽景達（歐陽頠祖）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 歐陽景達（歐陽頠祖） | [《陳書・列傳第三: 侯瑱 歐陽頠 吳明徹 裴子烈》][89] | [JSON](qil_wym_gc2.json) |
| `A` | 歐陽僧寶（歐陽頠父） | [《陳書・列傳第三: 侯瑱 歐陽頠 吳明徹 裴子烈》][89] | [JSON](qil_wym_gc2_A.json) |
| `AA` | 歐陽頠（字靖世） | [《陳書・列傳第三: 侯瑱 歐陽頠 吳明徹 裴子烈》][89]、[《陳書・列傳第十一: 王沖 王通 袁敬》][105] | [JSON](qil_wym_gc2_AA.json) |
| `AAA` | 歐陽紇（歐陽頠子，字奉聖） | [《陳書・列傳第十一: 王沖 王通 袁敬》][105] | [JSON](qil_wym_gc2_AAA.json) |

</details>

<details><summary><code>qjj_gxp_4nj</code> 鄭子裕（10 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 鄭子裕 | [《全唐文・卷220》][1537] | [JSON](qjj_gxp_4nj.json) |
| `A` | 鄭宏諒 | [《全唐文・卷220》][1537] | [JSON](qjj_gxp_4nj_A.json) |
| `AA` | 鄭仁愷 | [《全唐文・卷220》][1537] | [JSON](qjj_gxp_4nj_AA.json) |
| `AAA` | 鄭愛客 | [《全唐文・卷220》][1537] | [JSON](qjj_gxp_4nj_AAA.json) |
| `AAB` | 鄭真客 | [《全唐文・卷220》][1537] | [JSON](qjj_gxp_4nj_AAB.json) |
| `AAC` | 鄭智度 | [《全唐文・卷220》][1537] | [JSON](qjj_gxp_4nj_AAC.json) |
| `AAD` | 鄭固忠 | [《全唐文・卷220》][1537] | [JSON](qjj_gxp_4nj_AAD.json) |
| `AAE` | 鄭慈明 | [《全唐文・卷220》][1537] | [JSON](qjj_gxp_4nj_AAE.json) |
| `AAF` | 鄭信卿 | [《全唐文・卷220》][1537] | [JSON](qjj_gxp_4nj_AAF.json) |
| `AAG` | 鄭光嚴 | [《全唐文・卷220》][1537] | [JSON](qjj_gxp_4nj_AAG.json) |

</details>

<details><summary><code>qjs_3hl_6ck</code> 公子發（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 公子發 | [《春秋左傳注疏・卷三十》][2518] | [JSON](qjs_3hl_6ck.json) |
| `A` | 子産 | [《史記・鄭世家》][1763] | [JSON](qjs_3hl_6ck_A.json) |

</details>

<details><summary><code>qk9_ejk_fnc</code> 洩父（9 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 洩父 | [《史記・周本紀》][1742] | [JSON](qk9_ejk_fnc.json) |
| `A` | 桓王 | [《史記・周本紀》][1742] | [JSON](qk9_ejk_fnc_A.json) |
| `AA` | 莊王 | [《史記・周本紀》][1742] | [JSON](qk9_ejk_fnc_AA.json) |
| `AAA` | 胡〔張昭論所稱周莊王子〕 | [《三國志・張顧諸葛步傳》][1643] | [JSON](qk9_ejk_fnc_AAA.json) |
| `AAB` | 釐王 | [《史記・周本紀》][1742] | [JSON](qk9_ejk_fnc_AAB.json) |
| `AABA` | 惠王 | [《史記・周本紀》][1742] | [JSON](qk9_ejk_fnc_AABA.json) |
| `AABAA` | 襄王 | [《史記・周本紀》][1742] | [JSON](qk9_ejk_fnc_AABAA.json) |
| `AABAAA` | 頃王 | [《史記・周本紀》][1742] | [JSON](qk9_ejk_fnc_AABAAA.json) |
| `AABAAAA` | 匡王 | [《史記・周本紀》][1742] | [JSON](qk9_ejk_fnc_AABAAAA.json) |

</details>

<details><summary><code>qkm_hps_nmk</code> 劉爽（劉秀之祖）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉爽（劉秀之祖） | [《宋書・劉秀之 顧琛 顧覬之》][2161] | [JSON](qkm_hps_nmk.json) |
| `A` | 劉仲道（劉秀之父） | [《宋書・劉秀之 顧琛 顧覬之》][2161] | [JSON](qkm_hps_nmk_A.json) |
| `AA` | 劉秀之（字道寶） | [《宋書・劉秀之 顧琛 顧覬之》][2161] | [JSON](qkm_hps_nmk_AA.json) |

</details>

<details><summary><code>qok_ik2_99j</code> 壽（齊悼惠王世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 壽 | [《史記・齊悼惠王世家》][1773] | [JSON](qok_ik2_99j.json) |
| `A` | 次景 | [《史記・齊悼惠王世家》][1773] | [JSON](qok_ik2_99j_A.json) |

</details>

<details><summary><code>qpj_a5j_hdv</code> 愛新覺羅載灃（清醇親王）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 愛新覺羅載灃（清醇親王） | [《清史稿・卷25》][1522]、[《清史稿・卷221》][1532] | [JSON](qpj_a5j_hdv.json) |
| `A` | 愛新覺羅溥儀（清皇帝） | [《清史稿・卷25》][1522] | [JSON](qpj_a5j_hdv_A.json) |

</details>

<details><summary><code>qpk_4pt_y6r</code> 晉康帝（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 晉康帝 | [《晉書・庾亮》][651] | [JSON](qpk_4pt_y6r.json) |
| `A` | 晉穆帝 | [《晉書・后妃下》][359] | [JSON](qpk_4pt_y6r_A.json) |

</details>

<details><summary><code>qsd_v11_ya1</code> 宏（王懿祖）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 宏（王懿祖） | [《南史・王懿　到彥之　垣護之　張興世》][1421]、[《宋書・趙倫之 王懿 張邵》][1990]、[《宋書・趙倫之 王懿 張邵》][1989] | [JSON](qsd_v11_ya1.json) |
| `A` | 苖（王懿父） | [《南史・王懿　到彥之　垣護之　張興世》][1421]、[《宋書・趙倫之 王懿 張邵》][1990]、[《宋書・趙倫之 王懿 張邵》][1989] | [JSON](qsd_v11_ya1_A.json) |
| `AA` | 王仲徳〔劉義隆鎮北將軍〕 | [《宋書・趙倫之 王懿 張邵》][1990]、[《宋書・趙倫之 王懿 張邵》][1989] | [JSON](qsd_v11_ya1_AA.json) |
| `AAA` | 正脩（王懿子） | [《南史・王懿　到彥之　垣護之　張興世》][1420]、[《宋書・趙倫之 王懿 張邵》][1990]、[《宋書・趙倫之 王懿 張邵》][1989] | [JSON](qsd_v11_ya1_AAA.json) |

</details>

<details><summary><code>qvt_eq1_lcf</code> 蕭道賜（66 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蕭道賜 | [《梁書・武帝上》][847] | [JSON](qvt_eq1_lcf.json) |
| `A` | 蕭順之 | [《資治通鑑・齊紀三》][2486] | [JSON](qvt_eq1_lcf_A.json) |
| `AA` | 蕭恢 | [《梁書・太祖五王》][906] | [JSON](qvt_eq1_lcf_AA.json) |
| `AAA` | 蕭循（宜豐侯） | [《陳書・列傳第十一: 王沖 王通 袁敬》][102]、[《南史・王誕　王華　王惠　王彧》][1383]、[《資治通鑑・梁紀二十》][2499] | [JSON](qvt_eq1_lcf_AAA.json) |
| `AAB` | 蕭範（字世儀，鄱陽王） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][923] | [JSON](qvt_eq1_lcf_AAB.json) |
| `AABA` | 蕭嗣（字長胤） | [《梁書・太祖五王》][907]、[《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][923]、[《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][966] | [JSON](qvt_eq1_lcf_AABA.json) |
| `AB` | 蕭令嫕（義興昭長公主） | [《南史・王誕　王華　王惠　王彧》][1373] | [JSON](qvt_eq1_lcf_AB.json) |
| `AC` | 蕭懿（長沙宣武王） | [《南齊書・魏虜》][1239] | [JSON](qvt_eq1_lcf_AC.json) |
| `ACA` | 蕭淵明（梁貞陽侯，長沙宣武王懿子） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][929] | [JSON](qvt_eq1_lcf_ACA.json) |
| `AD` | 蕭敷（永陽昭王） | [《梁書・皇后》][871]、[《南史・后妃下》][1293]、[《南史・后妃下》][1295] | [JSON](qvt_eq1_lcf_AD.json) |
| `AE` | 蕭暢（衡陽宣王） | [《南齊書・宗室》][1169] | [JSON](qvt_eq1_lcf_AE.json) |
| `AF` | 蕭偉（南平元襄王） | [《梁書・太祖五王》][904] | [JSON](qvt_eq1_lcf_AF.json) |
| `AG` | 新安公主〔梁武帝妹〕 | [《陳書・列傳第十一: 王沖 王通 袁敬》][99]、[《陳書・列傳第十一: 王沖 王通 袁敬》][106] | [JSON](qvt_eq1_lcf_AG.json) |
| `AH` | 始興王憺 | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1415]、[《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1400] | [JSON](qvt_eq1_lcf_AH.json) |
| `AHA` | 繁昌主 | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][896]、[《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1415]、[《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1400] | [JSON](qvt_eq1_lcf_AHA.json) |
| `AI` | 梁武帝衍 | [《梁書・謝朏 弟子覽》][880] | [JSON](qvt_eq1_lcf_AI.json) |
| `AIA` | 蕭玉姚 | [《梁書・皇后》][868]、[《梁書・皇后》][869]、[《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][919]、[《南史・后妃下》][1291] | [JSON](qvt_eq1_lcf_AIA.json) |
| `AIB` | 蕭玉婉 | [《梁書・皇后》][868]、[《梁書・皇后》][869]、[《南史・后妃下》][1291] | [JSON](qvt_eq1_lcf_AIB.json) |
| `AIC` | 蕭績（字世謹） | [《梁書・高祖三王》][937] | [JSON](qvt_eq1_lcf_AIC.json) |
| `AICA` | 蕭會理（字長才，南康王績子） | [《梁書・高祖三王》][934] | [JSON](qvt_eq1_lcf_AICA.json) |
| `AICB` | 蕭通理（字仲宣，祁陽侯） | [《梁書・高祖三王》][934] | [JSON](qvt_eq1_lcf_AICB.json) |
| `AICC` | 蕭乂理（字季英，安樂侯） | [《梁書・高祖三王》][943] | [JSON](qvt_eq1_lcf_AICC.json) |
| `AID` | 蕭紀（武陵王） | [《梁書・高祖三王》][933]、[《梁書・豫章王綜 武陵王紀 臨賀王正德 河東王譽》][984] | [JSON](qvt_eq1_lcf_AID.json) |
| `AIE` | 蕭玉志（梁安吉公主，王實妻） | [《南史・王誕　王華　王惠　王彧》][1391] | [JSON](qvt_eq1_lcf_AIE.json) |
| `AIF` | 梁永嘉公主（王銓妻） | [《南史・王誕　王華　王惠　王彧》][1373]、[《文獻通考・卷二百五十八》][2330] | [JSON](qvt_eq1_lcf_AIF.json) |
| `AIG` | 蕭續（梁廬陵威王） | [《梁書・高祖三王》][942] | [JSON](qvt_eq1_lcf_AIG.json) |
| `AIGA` | 蕭安（梁書所載蕭續長子） | [《梁書・高祖三王》][942] | [JSON](qvt_eq1_lcf_AIGA.json) |
| `AIH` | 蕭玉嬛（梁永康公主） | [《梁書・皇后》][869]、[《南史・后妃下》][1291] | [JSON](qvt_eq1_lcf_AIH.json) |
| `AII` | 長城公主（梁武帝女、柳偃妻） | [《陳書・皇后》][78] | [JSON](qvt_eq1_lcf_AII.json) |
| `AIJ` | 蕭統 | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][914]、[《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][916] | [JSON](qvt_eq1_lcf_AIJ.json) |
| `AIJA` | 蕭譽（梁河東王） | [《陳書・列傳第十一: 王沖 王通 袁敬》][102]、[《梁書・高祖三王》][941] | [JSON](qvt_eq1_lcf_AIJA.json) |
| `AIJB` | 蕭詧（字理孫，梁昭明太子統第三子） | [《周書・列傳第40 蕭詧》][2461] | [JSON](qvt_eq1_lcf_AIJB.json) |
| `AIJBA` | 蕭巋（字仁遠，後梁明帝） | [《周書・列傳第40 蕭詧》][2461] | [JSON](qvt_eq1_lcf_AIJBA.json) |
| `AIJBAA` | 蕭瓛（字欽文，後梁義興王） | [《周書・列傳第40 蕭詧》][2460] | [JSON](qvt_eq1_lcf_AIJBAA.json) |
| `AIJBAB` | 蕭氏（隋皇后） | [《北史・隋宗室諸王》][54]、[《隋書・后妃》][2212]、[《隋書・后妃》][2213] | [JSON](qvt_eq1_lcf_AIJBAB.json) |
| `AIJBAZ` | 蕭瑀〔宋國公〕 | [《舊唐書・列傳第十三: 封倫 蕭瑀 裴矩 宇文士及》][782] | [JSON](qvt_eq1_lcf_AIJBAZ.json) |
| `AIJBAZA` | 蕭銳 | [《舊唐書・列傳第十三: 封倫 蕭瑀 裴矩 宇文士及》][782]、[《唐會要・卷六　公主》][2284]、[《新唐書・諸帝公主》][2358]、[新唐書卷71下宰相世系表（選列）][2541] | [JSON](qvt_eq1_lcf_AIJBAZA.json) |
| `AIJBAZAA` | 蕭守業 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](qvt_eq1_lcf_AIJBAZAA.json) |
| `AIJBAZAB` | 蕭守道 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](qvt_eq1_lcf_AIJBAZAB.json) |
| `AIJBAZABA` | 蕭籍 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](qvt_eq1_lcf_AIJBAZABA.json) |
| `AIJBAZAC` | 蕭守規 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](qvt_eq1_lcf_AIJBAZAC.json) |
| `AIJBAZB` | 蕭鍇 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](qvt_eq1_lcf_AIJBAZB.json) |
| `AIJBAZC` | 蕭釴 | [《全唐文・卷396》][1544]、[新唐書卷71下宰相世系表（選列）][2541] | [JSON](qvt_eq1_lcf_AIJBAZC.json) |
| `AIJBAZCA` | 惠源 | [《全唐文・卷396》][1544] | [JSON](qvt_eq1_lcf_AIJBAZCA.json) |
| `AIJBAZCB` | 蕭恕 | [《舊唐書・列傳第一百三十五下: 良吏下 裴懷古 張知謇 楊元琰 倪若水 李浚 陽嶠 姜師度 強循 潘好禮 楊茂謙 楊諲 崔隱甫 李尚隱 呂諲 蕭定 蔣沇 李惠登 任迪簡 范傳正 袁滋 薛蘋 閻濟美》][842]、[新唐書卷71下宰相世系表（選列）][2541] | [JSON](qvt_eq1_lcf_AIJBAZCB.json) |
| `AIJBAZCBA` | 蕭定 | [《舊唐書・列傳第一百三十五下: 良吏下 裴懷古 張知謇 楊元琰 倪若水 李浚 陽嶠 姜師度 強循 潘好禮 楊茂謙 楊諲 崔隱甫 李尚隱 呂諲 蕭定 蔣沇 李惠登 任迪簡 范傳正 袁滋 薛蘋 閻濟美》][842] | [JSON](qvt_eq1_lcf_AIJBAZCBA.json) |
| `AIJBB` | 蕭巖（字義遠，後梁安平王） | [《周書・列傳第40 蕭詧》][2461] | [JSON](qvt_eq1_lcf_AIJBB.json) |
| `AIK` | 邵陵王綸 | [《梁書・高祖三王》][941] | [JSON](qvt_eq1_lcf_AIK.json) |
| `AIKA` | 蕭堅（字長白，邵陵王綸長子） | [《南史・梁武帝諸子》][1475] | [JSON](qvt_eq1_lcf_AIKA.json) |
| `AIKB` | 蕭確（字仲正，永安侯） | [《梁書・高祖三王》][940] | [JSON](qvt_eq1_lcf_AIKB.json) |
| `AIKC` | 蕭躓（大寶元年隨邵陵王綸出走） | [《資治通鑑・梁紀十九》][2497] | [JSON](qvt_eq1_lcf_AIKC.json) |
| `AIL` | 蕭繹（梁元帝） | [《梁書・元帝》][858]、[《梁書・敬帝》][862] | [JSON](qvt_eq1_lcf_AIL.json) |
| `AIM` | 蕭綱 | [《南史・張弘策　庾域　鄭紹叔　呂僧珍　樂藹》][1481] | [JSON](qvt_eq1_lcf_AIM.json) |
| `AIMA` | 蕭大器（宣城王，哀太子） | [《梁書・昭明太子 哀太子 愍懷太子》][873] | [JSON](qvt_eq1_lcf_AIMA.json) |
| `AIMB` | 梁余姚公主（王溥妻） | [《南史・王誕　王華　王惠　王彧》][1373]、[《文獻通考・卷二百五十八》][2330] | [JSON](qvt_eq1_lcf_AIMB.json) |
| `AIMC` | 蕭大連（梁南郡王，字仁靖） | [《梁書・太宗十一王 世祖二子》][971] | [JSON](qvt_eq1_lcf_AIMC.json) |
| `AIMD` | 蕭妙䂮（梁長山公主，南史作妙挈） | [《梁書・皇后》][867]、[《南史・后妃下》][1290] | [JSON](qvt_eq1_lcf_AIMD.json) |
| `AIME` | 蕭大心（梁尋陽王，初封當陽公） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][923] | [JSON](qvt_eq1_lcf_AIME.json) |
| `AIMF` | 海鹽公主〔梁簡文帝第九女〕 | [《南史・張弘策　庾域　鄭紹叔　呂僧珍　樂藹》][1481] | [JSON](qvt_eq1_lcf_AIMF.json) |
| `AIMG` | 安陽公主〔梁簡文帝第十一女〕 | [《梁書・張緬 弟纘 綰》][951]、[《南史・張弘策　庾域　鄭紹叔　呂僧珍　樂藹》][1481] | [JSON](qvt_eq1_lcf_AIMG.json) |
| `AIN` | 湘東王繹 | [《梁書・高祖三王》][941] | [JSON](qvt_eq1_lcf_AIN.json) |
| `AINA` | 蕭方等（忠壯世子，字實相） | [《梁書・太宗十一王 世祖二子》][973] | [JSON](qvt_eq1_lcf_AINA.json) |
| `AINB` | 蕭含貞（益昌公主） | [《梁書・皇后》][870]、[《南史・后妃下》][1292] | [JSON](qvt_eq1_lcf_AINB.json) |
| `AINC` | 蕭方諸（貞惠世子，字智相） | [《梁書・太宗十一王 世祖二子》][973] | [JSON](qvt_eq1_lcf_AINC.json) |
| `AIND` | 蕭方矩（改名元良，愍懷太子） | [《陳書・列傳第十一: 王沖 王通 袁敬》][99] | [JSON](qvt_eq1_lcf_AIND.json) |
| `AIO` | 富陽公主〔梁武帝第四女〕 | [《南史・張弘策　庾域　鄭紹叔　呂僧珍　樂藹》][1481] | [JSON](qvt_eq1_lcf_AIO.json) |

</details>

<details><summary><code>qwt_zhw_3ki</code> 李昞（唐世祖）（152 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李昞（唐世祖） | [《越王李貞墓誌・節錄》][157]、[《舊唐書・本紀第一: 高祖》][735]、[《新唐書・高祖》][2336] | [JSON](qwt_zhw_3ki.json) |
| `A` | 李淵（唐高祖） | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][783]、[《唐會要・卷六　公主》][2284] | [JSON](qwt_zhw_3ki_A.json) |
| `AA` | 李建成〔隱太子〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][783] | [JSON](qwt_zhw_3ki_AA.json) |
| `AAA` | 李承宗〔太原王〕 | [《舊唐書・本紀第一: 高祖》][736]、[《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][783] | [JSON](qwt_zhw_3ki_AAA.json) |
| `AAB` | 李承道〔安陸王〕 | [《舊唐書・本紀第一: 高祖》][736]、[《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][783]、[《資治通鑑・唐紀七》][2504] | [JSON](qwt_zhw_3ki_AAB.json) |
| `AAC` | 李承德〔河東王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][783]、[《資治通鑑・唐紀七》][2504] | [JSON](qwt_zhw_3ki_AAC.json) |
| `AAD` | 李承訓〔武安王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][783]、[《資治通鑑・唐紀七》][2504] | [JSON](qwt_zhw_3ki_AAD.json) |
| `AAE` | 李承明〔汝南王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][783]、[《資治通鑑・唐紀七》][2504] | [JSON](qwt_zhw_3ki_AAE.json) |
| `AAF` | 李承義〔鉅鹿王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][783]、[《資治通鑑・唐紀七》][2504] | [JSON](qwt_zhw_3ki_AAF.json) |
| `AAG` | 李婉順 | [《大唐故秘書少監劉府君墓志銘並序・節錄》][155] | [JSON](qwt_zhw_3ki_AAG.json) |
| `AB` | 李玄霸〔衛王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][783] | [JSON](qwt_zhw_3ki_AB.json) |
| `AC` | 李元吉〔巢王〕 | [《文安縣主墓誌・節錄》][181]、[《舊唐書・本紀第一: 高祖》][736]、[《舊唐書・列傳第十二: 李綱 鄭善果 楊恭仁 皇甫無逸 李大亮》][779]、[《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][783]、[《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][785]、[《資治通鑑・唐紀一》][2502]、[《資治通鑑・唐紀七》][2504] | [JSON](qwt_zhw_3ki_AC.json) |
| `ACA` | 李氏〔文安縣主〕 | [《文安縣主墓誌・節錄》][181] | [JSON](qwt_zhw_3ki_ACA.json) |
| `ACB` | 李承業〔梁郡王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][785]、[《資治通鑑・唐紀七》][2504] | [JSON](qwt_zhw_3ki_ACB.json) |
| `ACC` | 李承鸞〔漁陽王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][785]、[《資治通鑑・唐紀七》][2504] | [JSON](qwt_zhw_3ki_ACC.json) |
| `ACD` | 李承獎〔普安王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][785]、[《資治通鑑・唐紀七》][2504] | [JSON](qwt_zhw_3ki_ACD.json) |
| `ACE` | 李承裕〔江夏王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][785]、[《資治通鑑・唐紀七》][2504] | [JSON](qwt_zhw_3ki_ACE.json) |
| `ACF` | 李承度〔義陽王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][785]、[《資治通鑑・唐紀七》][2504] | [JSON](qwt_zhw_3ki_ACF.json) |
| `ACG` | 李氏〔壽春縣主〕 | [《舊唐書・列傳第十二: 李綱 鄭善果 楊恭仁 皇甫無逸 李大亮》][779] | [JSON](qwt_zhw_3ki_ACG.json) |
| `AD` | 李智雲〔楚王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][783] | [JSON](qwt_zhw_3ki_AD.json) |
| `AE` | 李元亨〔酆王〕 | [《舊唐書・本紀第一: 高祖》][736]、[《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][777]、[《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][783] | [JSON](qwt_zhw_3ki_AE.json) |
| `AF` | 李元景〔荊王〕 | [《資治通鑑・唐紀十五》][2508] | [JSON](qwt_zhw_3ki_AF.json) |
| `AFA` | 李氏〔房遺則妻〕 | [《資治通鑑・唐紀十五》][2508] | [JSON](qwt_zhw_3ki_AFA.json) |
| `AG` | 李元昌〔漢王〕 | [《舊唐書・本紀第一: 高祖》][736]、[《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][783] | [JSON](qwt_zhw_3ki_AG.json) |
| `AH` | 李元嘉〔韓王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][783]、[《舊唐書・列傳第十六: 房玄齡 杜如晦》][792]、[《資治通鑑・唐紀十一》][2506] | [JSON](qwt_zhw_3ki_AH.json) |
| `AI` | 李靈夔〔魯王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][783] | [JSON](qwt_zhw_3ki_AI.json) |
| `AJ` | 李元裕〔鄧王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][783] | [JSON](qwt_zhw_3ki_AJ.json) |
| `AK` | 李元祥〔江王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][783] | [JSON](qwt_zhw_3ki_AK.json) |
| `AL` | 李元名〔舒王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][783] | [JSON](qwt_zhw_3ki_AL.json) |
| `AM` | 李元禮〔徐王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][783] | [JSON](qwt_zhw_3ki_AM.json) |
| `AN` | 李元慶〔道王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][783] | [JSON](qwt_zhw_3ki_AN.json) |
| `AO` | 李鳳〔虢王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][783] | [JSON](qwt_zhw_3ki_AO.json) |
| `AP` | 李元軌〔霍王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][783]、[《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][784]、[《新唐書・則天皇后　中宗》][2338]、[《資治通鑑・唐紀二十》][2510] | [JSON](qwt_zhw_3ki_AP.json) |
| `APA` | 李緒 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][784]、[《新唐書・則天皇后　中宗》][2338]、[《資治通鑑・唐紀二十》][2510] | [JSON](qwt_zhw_3ki_APA.json) |
| `AQ` | 李元懿〔鄭王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][783] | [JSON](qwt_zhw_3ki_AQ.json) |
| `AR` | 李元嬰〔滕王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][783] | [JSON](qwt_zhw_3ki_AR.json) |
| `AS` | 李元則〔彭王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][783] | [JSON](qwt_zhw_3ki_AS.json) |
| `AT` | 李元曉〔密王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][783] | [JSON](qwt_zhw_3ki_AT.json) |
| `AU` | 李元方〔周王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][783] | [JSON](qwt_zhw_3ki_AU.json) |
| `AV` | 李氏〔長沙公主，高祖女〕 | [《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_AV.json) |
| `AW` | 李氏〔襄陽公主，高祖女〕 | [《竇誕墓誌・節錄》][140]、[《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][777]、[《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_AW.json) |
| `AX` | 李氏〔平陽昭公主，高祖女〕 | [《舊唐書・列傳第八: 唐儉 長孫順德 劉弘基 殷嶠 劉政會 柴紹 武士彠》][773]、[《唐會要・卷六　公主》][2284]、[《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_AX.json) |
| `AY` | 李氏〔高密公主，高祖女〕 | [《邳國夫人段氏墓誌・節錄》][147] | [JSON](qwt_zhw_3ki_AY.json) |
| `AZ` | 李氏〔長廣公主，高祖女〕 | [《舊唐書・列傳第十二: 李綱 鄭善果 楊恭仁 皇甫無逸 李大亮》][779] | [JSON](qwt_zhw_3ki_AZ.json) |
| `AΓ` | 李氏〔萬春公主，高祖女〕 | [《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%CE%93.json) |
| `AΔ` | 李氏〔房陵公主，高祖女〕 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][777]、[《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%CE%94.json) |
| `AΘ` | 李氏〔九江公主，高祖女〕 | [《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%CE%98.json) |
| `AΛ` | 李氏〔廬陵公主，高祖女〕 | [《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%CE%9B.json) |
| `AΞ` | 李氏〔南昌公主，高祖女〕 | [《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%CE%9E.json) |
| `AΠ` | 李氏〔安平公主，高祖女〕 | [《舊唐書・列傳第十二: 李綱 鄭善果 楊恭仁 皇甫無逸 李大亮》][779]、[《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%CE%A0.json) |
| `AΣ` | 李氏〔淮南公主，高祖女〕 | [《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%CE%A3.json) |
| `AΦ` | 李氏〔真定公主，高祖女〕 | [《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%CE%A6.json) |
| `AΨ` | 李氏〔衡陽公主，高祖女〕 | [《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%CE%A8.json) |
| `AΩ` | 李氏〔丹陽公主，高祖女〕 | [《舊唐書・列傳第十九: 侯君集 張亮 薛萬徹》][796]、[《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%CE%A9.json) |
| `AБ` | 李氏〔臨海公主，高祖女〕 | [《舊唐書・列傳第七: 裴寂 劉文靜》][772]、[《新唐書・諸帝公主》][2358]、[《新唐書・劉文靜　裴寂》][2362] | [JSON](qwt_zhw_3ki_A%D0%91.json) |
| `AД` | 李氏〔館陶公主，高祖女〕 | [《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%D0%94.json) |
| `AЖ` | 李氏〔安定公主，高祖女〕 | [《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%D0%96.json) |
| `AЗ` | 李氏〔常樂公主，高祖女〕 | [《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%D0%97.json) |
| `AИ` | 李世民（唐太宗） | [《長樂公主墓誌・節錄》][136]、[《邳國夫人段氏墓誌・節錄》][147]、[《越王李貞墓誌・節錄》][157]、[《汝南公主墓誌・節錄》][170]、[《大唐永泰公主誌・全文》][188]、[《舊唐書・本紀第二: 太宗上》][738]、[《舊唐書・本紀第三: 太宗下》][741]、[《舊唐書・本紀第四: 高宗上》][742]、[《舊唐書・后妃上》][767]、[《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][783]、[《舊唐書・列傳第二十六: 太宗諸子》][809]、[《唐會要・卷六　公主》][2284]、[《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%D0%98.json) |
| `AИA` | 李承乾〔恆山王〕 | [《舊唐書・本紀第一: 高祖》][736]、[《舊唐書・列傳第二十六: 太宗諸子》][809] | [JSON](qwt_zhw_3ki_A%D0%98A.json) |
| `AИB` | 李泰〔濮王〕 | [《舊唐書・本紀第一: 高祖》][736]、[《舊唐書・列傳第二十六: 太宗諸子》][809] | [JSON](qwt_zhw_3ki_A%D0%98B.json) |
| `AИC` | 李恪〔吳王〕 | [《舊唐書・本紀第一: 高祖》][736]、[《舊唐書・本紀第四: 高宗上》][743]、[《舊唐書・列傳第二十六: 太宗諸子》][809]、[《新唐書・高宗》][2337]、[《資治通鑑・唐紀十五》][2508] | [JSON](qwt_zhw_3ki_A%D0%98C.json) |
| `AИD` | 李愔〔蜀王〕 | [《舊唐書・列傳第二十六: 太宗諸子》][809] | [JSON](qwt_zhw_3ki_A%D0%98D.json) |
| `AИE` | 李祐〔庶人〕 | [《舊唐書・列傳第二十六: 太宗諸子》][809] | [JSON](qwt_zhw_3ki_A%D0%98E.json) |
| `AИF` | 李貞〔越王〕 | [《越王李貞墓誌・節錄》][157]、[《舊唐書・列傳第二十六: 太宗諸子》][809] | [JSON](qwt_zhw_3ki_A%D0%98F.json) |
| `AИG` | 李囂〔江王〕 | [《舊唐書・列傳第二十六: 太宗諸子》][809] | [JSON](qwt_zhw_3ki_A%D0%98G.json) |
| `AИH` | 李慎〔紀王〕 | [《舊唐書・列傳第二十六: 太宗諸子》][809] | [JSON](qwt_zhw_3ki_A%D0%98H.json) |
| `AИI` | 李福〔趙王〕 | [《舊唐書・列傳第二十六: 太宗諸子》][809] | [JSON](qwt_zhw_3ki_A%D0%98I.json) |
| `AИJ` | 李明〔曹王〕 | [《舊唐書・列傳第二十六: 太宗諸子》][809] | [JSON](qwt_zhw_3ki_A%D0%98J.json) |
| `AИK` | 李惲〔蔣王〕 | [《舊唐書・列傳第二十六: 太宗諸子》][809] | [JSON](qwt_zhw_3ki_A%D0%98K.json) |
| `AИL` | 李寬〔楚王〕 | [《舊唐書・列傳第二十六: 太宗諸子》][809] | [JSON](qwt_zhw_3ki_A%D0%98L.json) |
| `AИM` | 李簡〔代王〕 | [《舊唐書・列傳第二十六: 太宗諸子》][809] | [JSON](qwt_zhw_3ki_A%D0%98M.json) |
| `AИN` | 李氏〔襄城公主，太宗女〕 | [《舊唐書・列傳第十三: 封倫 蕭瑀 裴矩 宇文士及》][782]、[《唐會要・卷六　公主》][2284]、[《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%D0%98N.json) |
| `AИO` | 李氏〔汝南公主，太宗女〕 | [《汝南公主墓誌・節錄》][170]、[《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%D0%98O.json) |
| `AИP` | 李氏〔南平公主，太宗女〕 | [《舊唐書・列傳第二十: 王珪 戴冑 岑文本 杜正倫》][798]、[《唐會要・卷六　公主》][2284]、[《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%D0%98P.json) |
| `AИQ` | 李氏〔遂安公主，太宗女〕 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][777]、[《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%D0%98Q.json) |
| `AИR` | 李氏〔長樂公主，太宗女〕 | [《長樂公主墓誌・節錄》][136] | [JSON](qwt_zhw_3ki_A%D0%98R.json) |
| `AИS` | 李氏〔豫章公主，太宗女〕 | [《舊唐書・列傳第八: 唐儉 長孫順德 劉弘基 殷嶠 劉政會 柴紹 武士彠》][774]、[《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%D0%98S.json) |
| `AИT` | 李氏〔巴陵公主，太宗女〕 | [《舊唐書・本紀第四: 高宗上》][743]、[《舊唐書・列傳第八: 唐儉 長孫順德 劉弘基 殷嶠 劉政會 柴紹 武士彠》][773]、[《新唐書・高宗》][2337]、[《新唐書・諸帝公主》][2358]、[《資治通鑑・唐紀十五》][2507]、[《資治通鑑・唐紀十五》][2508] | [JSON](qwt_zhw_3ki_A%D0%98T.json) |
| `AИU` | 李氏〔普安公主，太宗女〕 | [《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%D0%98U.json) |
| `AИV` | 李氏〔東陽公主，太宗女〕 | [《舊唐書・列傳第十五: 高士廉 長孫無忌》][786]、[《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%D0%98V.json) |
| `AИW` | 李氏〔臨川公主，太宗女〕 | [《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%D0%98W.json) |
| `AИX` | 李敬〔清河公主，太宗女〕 | [《舊唐書・列傳第十八: 尉遲敬德 秦叔寶 程知節 段志玄 張公謹》][794]、[《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%D0%98X.json) |
| `AИY` | 李淑〔蘭陵公主，太宗女〕 | [《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%D0%98Y.json) |
| `AИZ` | 李氏〔晉安公主，太宗女〕 | [《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%D0%98Z.json) |
| `AИΓ` | 李氏〔安康公主，太宗女〕 | [《唐會要・卷六　公主》][2285]、[《唐會要・卷21》][2286]、[《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%D0%98%CE%93.json) |
| `AИΔ` | 李氏〔新興公主，太宗女〕 | [《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%D0%98%CE%94.json) |
| `AИΘ` | 李氏〔城陽公主，太宗女〕 | [《薛崇簡墓誌・節錄》][185]、[《薛崇允墓誌・節錄》][186]、[《舊唐書・列傳第十六: 房玄齡 杜如晦》][790]、[《新唐書・諸帝公主》][2358]、[《新唐書・房玄齡　杜如晦》][2370] | [JSON](qwt_zhw_3ki_A%D0%98%CE%98.json) |
| `AИΛ` | 李氏〔高陽公主，太宗女〕 | [《資治通鑑・唐紀十五》][2508] | [JSON](qwt_zhw_3ki_A%D0%98%CE%9B.json) |
| `AИΞ` | 李氏〔金山公主，太宗女〕 | [《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%D0%98%CE%9E.json) |
| `AИΠ` | 李氏〔晉陽公主，太宗女〕 | [《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A0.json) |
| `AИΣ` | 李氏〔常山公主，太宗女〕 | [《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A3.json) |
| `AИΦ` | 李氏〔新城公主，太宗女〕 | [《新唐書・諸帝公主》][2358]、[《新唐書・長孫無忌　褚遂良　韓瑗　來濟　李義琰　上官儀》][2384] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A6.json) |
| `AИΨ` | 李治（唐高宗） | [《舊唐書・本紀第七: 中宗 睿宗》][747] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8.json) |
| `AИΨA` | 李賢〔章懷太子〕 | [《舊唐書・列傳第三十六: 高宗中宗諸子》][825] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8A.json) |
| `AИΨB` | 李忠〔燕王〕 | [《舊唐書・列傳第三十六: 高宗中宗諸子》][825] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8B.json) |
| `AИΨC` | 李孝〔原王〕 | [《舊唐書・列傳第三十六: 高宗中宗諸子》][825] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8C.json) |
| `AИΨD` | 李上金〔澤王〕 | [《舊唐書・列傳第三十六: 高宗中宗諸子》][825] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8D.json) |
| `AИΨE` | 李素節〔許王〕 | [《舊唐書・列傳第三十六: 高宗中宗諸子》][825] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8E.json) |
| `AИΨF` | 李氏〔義陽公主，高宗女〕 | [《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8F.json) |
| `AИΨG` | 李氏〔高安公主，高宗女〕 | [《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8G.json) |
| `AИΨH` | 李氏〔太平公主，高宗女〕 | [《資治通鑑・唐紀二十》][2511] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8H.json) |
| `AИΨI` | 李弘（唐孝敬皇帝） | [《舊唐書・列傳第三十六: 高宗中宗諸子》][825]、[《舊唐書・列傳第三十六: 高宗中宗諸子》][826] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8I.json) |
| `AИΨJ` | 李旦（唐睿宗） | [《舊唐書・列傳第四十五: 睿宗諸子》][833] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8J.json) |
| `AИΨJA` | 李氏〔壽昌公主，睿宗女〕 | [《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JA.json) |
| `AИΨJB` | 李氏〔安興昭懷公主，睿宗女〕 | [《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JB.json) |
| `AИΨJC` | 李氏〔荊山公主，睿宗女〕 | [《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JC.json) |
| `AИΨJD` | 李氏〔淮陽公主，睿宗女〕 | [《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JD.json) |
| `AИΨJE` | 李華〔代國公主，睿宗女〕 | [《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JE.json) |
| `AИΨJF` | 李氏〔涼國公主，睿宗女〕 | [《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JF.json) |
| `AИΨJG` | 李氏〔薛國公主，睿宗女〕 | [《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JG.json) |
| `AИΨJH` | 李氏〔鄎國公主，睿宗女〕 | [《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JH.json) |
| `AИΨJI` | 李氏〔金仙公主，睿宗女〕 | [《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JI.json) |
| `AИΨJJ` | 李氏〔玉真公主，睿宗女〕 | [《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JJ.json) |
| `AИΨJK` | 李氏〔霍國公主，睿宗女〕 | [《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JK.json) |
| `AИΨJL` | 李隆基（唐玄宗） | [《舊唐書・本紀第八: 玄宗上》][749]、[《舊唐書・本紀第十: 肅宗》][750]、[《新唐書・諸帝公主》][2360] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JL.json) |
| `AИΨJLA` | 李亨（唐肅宗） | [《舊唐書・本紀第十: 肅宗》][750]、[《舊唐書・本紀第十一: 代宗》][752]、[《新唐書・諸帝公主》][2360] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JLA.json) |
| `AИΨJLAA` | 李豫（唐代宗） | [《舊唐書・本紀第十一: 代宗》][752]、[《舊唐書・本紀第十二: 德宗上》][754]、[《舊唐書・后妃下》][770]、[《舊唐書・列傳第六十六: 肅宗代宗諸子》][835]、[《唐會要・卷3》][2283]、[《新唐書・后妃下》][2355] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JLAA.json) |
| `AИΨJLAAA` | 李适（唐德宗） | [《舊唐書・本紀第十二: 德宗上》][754]、[《舊唐書・本紀第十四: 順宗 憲宗上》][757] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JLAAA.json) |
| `AИΨJLAAAA` | 李誦（唐順宗） | [《舊唐書・本紀第十四: 順宗 憲宗上》][757] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JLAAAA.json) |
| `AИΨJLAAAAA` | 李純（唐憲宗） | [《舊唐書・本紀第十四: 順宗 憲宗上》][757]、[《舊唐書・本紀第十六: 穆宗》][759]、[《舊唐書・本紀第十八下: 宣宗》][762] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JLAAAAA.json) |
| `AИΨJLAAAAAA` | 李忱（唐宣宗） | [《舊唐書・本紀第十八下: 宣宗》][762]、[《舊唐書・本紀第十九上: 懿宗》][763] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JLAAAAAA.json) |
| `AИΨJLAAAAAAA` | 李漼（唐懿宗） | [《舊唐書・本紀第十九上: 懿宗》][763]、[《舊唐書・本紀第十九下: 僖宗》][764] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JLAAAAAAA.json) |
| `AИΨJLAAAAAAAA` | 李儇（唐僖宗） | [《舊唐書・本紀第十九下: 僖宗》][764] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JLAAAAAAAA.json) |
| `AИΨJLAAAAAB` | 李恒（唐穆宗） | [《舊唐書・本紀第十六: 穆宗》][759]、[《舊唐書・本紀第十七上: 敬宗 文宗上》][760]、[《舊唐書・本紀第十八上: 武宗》][761] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JLAAAAAB.json) |
| `AИΨJLAAAAABA` | 李湛（唐敬宗） | [《舊唐書・本紀第十七上: 敬宗 文宗上》][760] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JLAAAAABA.json) |
| `AИΨJLAAAAABB` | 李炎（唐武宗） | [《舊唐書・本紀第十八上: 武宗》][761] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JLAAAAABB.json) |
| `AИΨJLAAB` | 李迥 | [《舊唐書・本紀第十一: 代宗》][751] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JLAAB.json) |
| `AИΨJLAAC` | 李氏〔華陽公主〕 | [《舊唐書・本紀第十一: 代宗》][751]、[《舊唐書・后妃下》][770]、[《新唐書・后妃下》][2355]、[《新唐書・諸帝公主》][2359] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JLAAC.json) |
| `AИΨJLAB` | 宿國公主 | [《新唐書・諸帝公主》][2360] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JLAB.json) |
| `AИΨJLB` | 衛國公主 | [《新唐書・諸帝公主》][2360] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JLB.json) |
| `AИΨJM` | 李捴 | [《睿宗豆盧貴妃墓誌・節錄》][142]、[《舊唐書・列傳第四十五: 睿宗諸子》][833]、[《新唐書・睿宗　玄宗》][2339] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JM.json) |
| `AИΨJN` | 李憲 | [《舊唐書・列傳第四十五: 睿宗諸子》][833] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JN.json) |
| `AИΨJNA` | 李璡 | [《舊唐書・列傳第四十五: 睿宗諸子》][833] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JNA.json) |
| `AИΨJNB` | 李嗣莊 | [《舊唐書・列傳第四十五: 睿宗諸子》][833] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JNB.json) |
| `AИΨJNC` | 李琳 | [《舊唐書・列傳第四十五: 睿宗諸子》][833] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JNC.json) |
| `AИΨJND` | 李璹 | [《舊唐書・列傳第四十五: 睿宗諸子》][833] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JND.json) |
| `AИΨJNE` | 李珣 | [《舊唐書・列傳第四十五: 睿宗諸子》][833] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JNE.json) |
| `AИΨJNF` | 李瑀 | [《舊唐書・列傳第四十五: 睿宗諸子》][833] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JNF.json) |
| `AИΨJNG` | 李玢 | [《舊唐書・列傳第四十五: 睿宗諸子》][833] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JNG.json) |
| `AИΨJNH` | 李珽 | [《舊唐書・列傳第四十五: 睿宗諸子》][833] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JNH.json) |
| `AИΨJNI` | 李琯 | [《舊唐書・列傳第四十五: 睿宗諸子》][833] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JNI.json) |
| `AИΨJNJ` | 李璀 | [《舊唐書・列傳第四十五: 睿宗諸子》][833] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JNJ.json) |
| `AИΨK` | 李顯（唐中宗） | [《大唐永泰公主誌・全文》][188]、[《舊唐書・本紀第七: 中宗 睿宗》][747]、[《舊唐書・后妃上》][767]、[《舊唐書・后妃上》][769]、[《舊唐書・列傳第三十六: 高宗中宗諸子》][825]、[《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8K.json) |
| `AИΨKA` | 李氏〔新都公主，中宗女〕 | [《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8KA.json) |
| `AИΨKB` | 李氏〔宜城公主，中宗女〕 | [《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8KB.json) |
| `AИΨKC` | 李氏〔長寧公主，中宗女〕 | [《舊唐書・列傳第十二: 李綱 鄭善果 楊恭仁 皇甫無逸 李大亮》][779]、[《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8KC.json) |
| `AИΨKD` | 李氏〔永泰公主，中宗女〕 | [《大唐永泰公主誌・全文》][188]、[《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8KD.json) |
| `AИΨKE` | 李氏〔定安公主，中宗女〕 | [《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8KE.json) |
| `AИΨKF` | 李氏〔永壽公主，中宗女〕 | [《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8KF.json) |
| `AИΨKG` | 李裹兒〔安樂公主，中宗女〕 | [《舊唐書・外戚》][841]、[《新唐書・三宗諸子》][2357]、[《新唐書・諸帝公主》][2358]、[《資治通鑑・唐紀二十五》][2512] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8KG.json) |
| `AИΨKH` | 李氏〔成安公主，中宗女〕 | [《新唐書・諸帝公主》][2358] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8KH.json) |

</details>

<details><summary><code>qxa_jm7_zmy</code> 黔（衛悼公）（10 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 黔（衛悼公） | [《史記・衛康叔世家》][1758] | [JSON](qxa_jm7_zmy.json) |
| `A` | 弗（衛敬公） | [《史記・衛康叔世家》][1758] | [JSON](qxa_jm7_zmy_A.json) |
| `AA` | 糾（衛昭公） | [《史記・衛康叔世家》][1758] | [JSON](qxa_jm7_zmy_AA.json) |
| `AB` | 適（衛公子） | [《史記・衛康叔世家》][1758] | [JSON](qxa_jm7_zmy_AB.json) |
| `ABA` | 穨（衛愼公） | [《史記・衛康叔世家》][1758] | [JSON](qxa_jm7_zmy_ABA.json) |
| `ABAA` | 訓（衛聲公） | [《史記・衛康叔世家》][1758] | [JSON](qxa_jm7_zmy_ABAA.json) |
| `ABAAA` | 遫（衛成侯） | [《史記・衛康叔世家》][1758] | [JSON](qxa_jm7_zmy_ABAAA.json) |
| `ABAAAA` | 平侯（衛成侯子） | [《史記・衛康叔世家》][1758] | [JSON](qxa_jm7_zmy_ABAAAA.json) |
| `ABAAAAA` | 嗣君（衛平侯子） | [《史記・衛康叔世家》][1758] | [JSON](qxa_jm7_zmy_ABAAAAA.json) |
| `ABAAAAAA` | 懷君（衛嗣君子） | [《史記・衛康叔世家》][1758] | [JSON](qxa_jm7_zmy_ABAAAAAA.json) |

</details>

<details><summary><code>qy1_adc_gam</code> 晉（衛宣公）（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 晉（衛宣公） | [《史記・衛康叔世家》][1758] | [JSON](qy1_adc_gam.json) |
| `A` | 伋（衛宣公太子） | [《史記・衛康叔世家》][1758] | [JSON](qy1_adc_gam_A.json) |
| `AA` | 太子伋之子（未名） | [《史記・衛康叔世家》][1758] | [JSON](qy1_adc_gam_AA.json) |
| `B` | 壽（衛宣公子） | [《史記・衛康叔世家》][1758] | [JSON](qy1_adc_gam_B.json) |
| `C` | 朔（衛惠公） | [《史記・衛康叔世家》][1758] | [JSON](qy1_adc_gam_C.json) |
| `CA` | 赤（衛懿公） | [《史記・衛康叔世家》][1758] | [JSON](qy1_adc_gam_CA.json) |

</details>

<details><summary><code>r47_sjf_b7s</code> 劉蕃（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉蕃 | [《晉書・劉琨 祖逖》][533] | [JSON](r47_sjf_b7s.json) |
| `A` | 劉琨 | [《晉書・劉琨 祖逖》][533] | [JSON](r47_sjf_b7s_A.json) |
| `AA` | 劉群〔劉琨子〕 | [《晉書・劉琨 祖逖》][534] | [JSON](r47_sjf_b7s_AA.json) |
| `AB` | 劉遵〔劉琨庶長子、質於猗盧〕 | [《晉書・劉琨 祖逖》][533] | [JSON](r47_sjf_b7s_AB.json) |

</details>

<details><summary><code>r5n_x7v_cwf</code> 彪〔孝穆趙后祖；字世範〕（8 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 彪〔孝穆趙后祖；字世範〕 | [《宋書・后妃》][1975] | [JSON](r5n_x7v_cwf.json) |
| `A` | 趙裔 | [《宋書・后妃》][1975] | [JSON](r5n_x7v_cwf_A.json) |
| `AA` | 宣之〔趙裔長子〕 | [《宋書・后妃》][1975] | [JSON](r5n_x7v_cwf_AA.json) |
| `AB` | 趙安〔孝穆皇后；本見證，高祖之母〕 | [《宋書・后妃》][1975] | [JSON](r5n_x7v_cwf_AB.json) |
| `AC` | 倫之〔宣之弟〕 | [《宋書・趙倫之 王懿 張邵》][2003] | [JSON](r5n_x7v_cwf_AC.json) |
| `ACA` | 趙伯符（字潤遠） | [《宋書・趙倫之 王懿 張邵》][2002] | [JSON](r5n_x7v_cwf_ACA.json) |
| `ACA*A` | 趙勗（趙伯符孫） | [《宋書・趙倫之 王懿 張邵》][2001]、[《宋書・趙倫之 王懿 張邵》][2005] | [JSON](r5n_x7v_cwf_ACA%2AA.json) |
| `ACAA` | 趙倩（趙伯符子） | [《宋書・趙倫之 王懿 張邵》][2001]、[《宋書・趙倫之 王懿 張邵》][2004] | [JSON](r5n_x7v_cwf_ACAA.json) |

</details>

<details><summary><code>r6c_fhk_jo9</code> 韓太傅（儒林列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 韓太傅 | [《史記・儒林列傳》][1842] | [JSON](r6c_fhk_jo9.json) |
| `*A` | 韓生孫商 | [《史記・儒林列傳》][1842] | [JSON](r6c_fhk_jo9_%2AA.json) |

</details>

<details><summary><code>r79_nmy_bv0</code> 竇略（37 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 竇略 | [《北史・王盟 獨孤信 竇熾 賀蘭祥 叱列伏龜 閻慶 史寧 權景宣》][44]、[《竇含生墓誌・節錄》][141]、[《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2449] | [JSON](r79_nmy_bv0.json) |
| `A` | 竇熾 | [《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2449] | [JSON](r79_nmy_bv0_A.json) |
| `AA` | 竇恭 | [《北史・王盟 獨孤信 竇熾 賀蘭祥 叱列伏龜 閻慶 史寧 權景宣》][44]、[《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][777]、[《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2449] | [JSON](r79_nmy_bv0_AA.json) |
| `AAA` | 竇軌 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][777] | [JSON](r79_nmy_bv0_AAA.json) |
| `AAAA` | 竇奉節 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][777]、[《新唐書・諸帝公主》][2358] | [JSON](r79_nmy_bv0_AAAA.json) |
| `AAB` | 竇琮 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][777] | [JSON](r79_nmy_bv0_AAB.json) |
| `AB` | 竇威 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][777] | [JSON](r79_nmy_bv0_AB.json) |
| `ABA` | 竇惲 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][777] | [JSON](r79_nmy_bv0_ABA.json) |
| `AC` | 竇茂 | [《北史・王盟 獨孤信 竇熾 賀蘭祥 叱列伏龜 閻慶 史寧 權景宣》][44] | [JSON](r79_nmy_bv0_AC.json) |
| `AD` | 竇含生 | [《竇含生墓誌・節錄》][141] | [JSON](r79_nmy_bv0_AD.json) |
| `B` | 竇善 | [《北史・王盟 獨孤信 竇熾 賀蘭祥 叱列伏龜 閻慶 史寧 權景宣》][44]、[《竇誕墓誌・節錄》][140]、[《隋書・列傳第4 于義 陰壽 竇榮定 元景山 源雄 豆盧勣 賀若誼》][2220] | [JSON](r79_nmy_bv0_B.json) |
| `BA` | 竇榮定 | [《隋書・列傳第4 于義 陰壽 竇榮定 元景山 源雄 豆盧勣 賀若誼》][2218] | [JSON](r79_nmy_bv0_BA.json) |
| `BAA` | 竇抗 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][777] | [JSON](r79_nmy_bv0_BAA.json) |
| `BAAA` | 竇衍 | [《新唐書・高儉　竇威》][2368] | [JSON](r79_nmy_bv0_BAAA.json) |
| `BAAB` | 竇靜 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][777]、[《新唐書・高儉　竇威》][2368] | [JSON](r79_nmy_bv0_BAAB.json) |
| `BAABA` | 竇逵 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][777]、[《新唐書・諸帝公主》][2358] | [JSON](r79_nmy_bv0_BAABA.json) |
| `BAAC` | 竇誕 | [《竇誕墓誌・節錄》][140]、[《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][777]、[《新唐書・諸帝公主》][2358]、[《新唐書・高儉　竇威》][2368] | [JSON](r79_nmy_bv0_BAAC.json) |
| `BAACA` | 竇孝慈 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][777] | [JSON](r79_nmy_bv0_BAACA.json) |
| `BAACAA` | 竇希玠 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][777] | [JSON](r79_nmy_bv0_BAACAA.json) |
| `BAACB` | 竇孝諶 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][777] | [JSON](r79_nmy_bv0_BAACB.json) |
| `BAB` | 竇璡 | [《北史・王盟 獨孤信 竇熾 賀蘭祥 叱列伏龜 閻慶 史寧 權景宣》][44]、[《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][777] | [JSON](r79_nmy_bv0_BAB.json) |
| `BABA` | 竇氏〔酆王妃〕 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][777] | [JSON](r79_nmy_bv0_BABA.json) |
| `BAC` | 竇慶 | [《北史・王盟 獨孤信 竇熾 賀蘭祥 叱列伏龜 閻慶 史寧 權景宣》][44] | [JSON](r79_nmy_bv0_BAC.json) |
| `C` | 竇岳 | [《北史・王盟 獨孤信 竇熾 賀蘭祥 叱列伏龜 閻慶 史寧 權景宣》][44]、[《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2452] | [JSON](r79_nmy_bv0_C.json) |
| `CA` | 竇毅〔神武公〕 | [《北史・王盟 獨孤信 竇熾 賀蘭祥 叱列伏龜 閻慶 史寧 權景宣》][44]、[《北史・王盟 獨孤信 竇熾 賀蘭祥 叱列伏龜 閻慶 史寧 權景宣》][46]、[《舊唐書・后妃上》][769]、[《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2451]、[《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2452]、[新唐書卷71下宰相世系表（選列）][2541] | [JSON](r79_nmy_bv0_CA.json) |
| `CAA` | 竇氏（唐太穆皇后） | [《舊唐書・后妃上》][769] | [JSON](r79_nmy_bv0_CAA.json) |
| `CAB` | 竇賢 | [《北史・王盟 獨孤信 竇熾 賀蘭祥 叱列伏龜 閻慶 史寧 權景宣》][46]、[《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2452]、[新唐書卷71下宰相世系表（選列）][2541] | [JSON](r79_nmy_bv0_CAB.json) |
| `CABA` | 竇孝宣 | [《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2452]、[新唐書卷71下宰相世系表（選列）][2541] | [JSON](r79_nmy_bv0_CABA.json) |
| `CABAA` | 竇德藏 | [《北史・王盟 獨孤信 竇熾 賀蘭祥 叱列伏龜 閻慶 史寧 權景宣》][46]、[《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2452]、[新唐書卷71下宰相世系表（選列）][2541] | [JSON](r79_nmy_bv0_CABAA.json) |
| `CABAAA` | 竇靈運 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](r79_nmy_bv0_CABAAA.json) |
| `CABAAAA` | 竇琛 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](r79_nmy_bv0_CABAAAA.json) |
| `CABAAAAA` | 竇溫 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](r79_nmy_bv0_CABAAAAA.json) |
| `CABAAAAAA` | 竇承胤 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](r79_nmy_bv0_CABAAAAAA.json) |
| `CABAAAAAAA` | 竇邈 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](r79_nmy_bv0_CABAAAAAAA.json) |
| `CABAAAAAAB` | 竇遂 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](r79_nmy_bv0_CABAAAAAAB.json) |
| `CABAAAAAAC` | 竇連 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](r79_nmy_bv0_CABAAAAAAC.json) |
| `CABB` | 竇紹宣 | [《北史・王盟 獨孤信 竇熾 賀蘭祥 叱列伏龜 閻慶 史寧 權景宣》][46]、[《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2452]、[新唐書卷71下宰相世系表（選列）][2541] | [JSON](r79_nmy_bv0_CABB.json) |

</details>

<details><summary><code>r9j_2e4_j6o</code> 韓韶（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 韓韶 | [《後漢書・荀韓鍾陳列傳》][258] | [JSON](r9j_2e4_j6o.json) |
| `A` | 韓融 | [《後漢書・孝獻帝紀》][240]、[《後漢書・荀韓鍾陳列傳》][258] | [JSON](r9j_2e4_j6o_A.json) |

</details>

<details><summary><code>ra9_o4d_rli</code> 竇長君（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 竇長君 | [《史記・外戚世家》][1770]、[《史記・季布欒布列傳》][1821] | [JSON](ra9_o4d_rli.json) |
| `A` | 彭祖 | [《史記・外戚世家》][1770] | [JSON](ra9_o4d_rli_A.json) |

</details>

<details><summary><code>rae_wmi_v64</code> 愔〔陽平太守，王戎從弟〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 愔〔陽平太守，王戎從弟〕 | [《晉書・山濤 王戎 郭舒 樂廣》][388] | [JSON](rae_wmi_v64.json) |
| `A` | 愔子〔王戎奉嗣者，未名〕 | [《晉書・山濤 王戎 郭舒 樂廣》][388] | [JSON](rae_wmi_v64_A.json) |

</details>

<details><summary><code>rdb_pcr_z28</code> 楊廣香（楊難當族弟）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 楊廣香（楊難當族弟） | [《南齊書・芮芮虜 河南 氐 羌》][1243] | [JSON](rdb_pcr_z28.json) |
| `A` | 楊炅（楊廣香子，陰平王） | [《南齊書・芮芮虜 河南 氐 羌》][1243] | [JSON](rdb_pcr_z28_A.json) |
| `AA` | 楊崇祖（楊炅子，陰平王） | [《南齊書・芮芮虜 河南 氐 羌》][1243] | [JSON](rdb_pcr_z28_AA.json) |

</details>

<details><summary><code>rdo_wsn_30x</code> 東樓公（杞君）（8 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 東樓公（杞君） | [《史記・陳杞世家》][1757] | [JSON](rdo_wsn_30x.json) |
| `A` | 西樓公（杞君） | [《史記・陳杞世家》][1757] | [JSON](rdo_wsn_30x_A.json) |
| `AA` | 題公（杞君） | [《史記・陳杞世家》][1757] | [JSON](rdo_wsn_30x_AA.json) |
| `AAA` | 謀娶公（杞君） | [《史記・陳杞世家》][1757] | [JSON](rdo_wsn_30x_AAA.json) |
| `AAAA` | 武公（杞君） | [《史記・陳杞世家》][1757] | [JSON](rdo_wsn_30x_AAAA.json) |
| `AAAAA` | 靖公（杞君） | [《史記・陳杞世家》][1757] | [JSON](rdo_wsn_30x_AAAAA.json) |
| `AAAAAA` | 共公（杞君） | [《史記・陳杞世家》][1757] | [JSON](rdo_wsn_30x_AAAAAA.json) |
| `AAAAAAA` | 德公（杞君） | [《史記・陳杞世家》][1757] | [JSON](rdo_wsn_30x_AAAAAAA.json) |

</details>

<details><summary><code>ret_r51_eip</code> 謝模（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 謝模 | [《晉書・謝尚 謝安》][683] | [JSON](ret_r51_eip.json) |
| `A` | 承伯〔謝模子〕 | [《晉書・謝尚 謝安》][683] | [JSON](ret_r51_eip_A.json) |

</details>

<details><summary><code>rex_cs0_mfo</code> 鮑革（宋文公）（12 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 鮑革（宋文公） | [《史記・宋微子世家》][1759] | [JSON](rex_cs0_mfo.json) |
| `A` | 瑕（宋共公） | [《史記・宋微子世家》][1759] | [JSON](rex_cs0_mfo_A.json) |
| `AA` | 戌（本版宋平公） | [《史記・宋微子世家》][1759] | [JSON](rex_cs0_mfo_AA.json) |
| `AAA` | 佐（宋元公） | [《史記・宋微子世家》][1759] | [JSON](rex_cs0_mfo_AAA.json) |
| `AAAA` | 頭曼（宋景公） | [《史記・宋微子世家》][1759] | [JSON](rex_cs0_mfo_AAAA.json) |
| `AAAB` | 褍秦（宋元公少子） | [《史記・宋微子世家》][1759] | [JSON](rex_cs0_mfo_AAAB.json) |
| `AAABA` | 糾（宋公孫） | [《史記・宋微子世家》][1759] | [JSON](rex_cs0_mfo_AAABA.json) |
| `AAABAA` | 特（後宋昭公） | [《史記・宋微子世家》][1759] | [JSON](rex_cs0_mfo_AAABAA.json) |
| `AAABAAA` | 購由（宋悼公） | [《史記・宋微子世家》][1759] | [JSON](rex_cs0_mfo_AAABAAA.json) |
| `AAABAAAA` | 田（宋休公） | [《史記・宋微子世家》][1759] | [JSON](rex_cs0_mfo_AAABAAAA.json) |
| `AAABAAAAA` | 辟兵（宋辟公） | [《史記・宋微子世家》][1759] | [JSON](rex_cs0_mfo_AAABAAAAA.json) |
| `AAABAAAAAA` | 剔成（宋君） | [《史記・宋微子世家》][1759] | [JSON](rex_cs0_mfo_AAABAAAAAA.json) |

</details>

<details><summary><code>rfj_zkr_p9t</code> 孔靈產（孔稚珪父，晉安太守）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孔靈產（孔稚珪父，晉安太守） | [《南齊書・袁彖 孔稚珪 劉繪》][1190] | [JSON](rfj_zkr_p9t.json) |
| `A` | 孔珪 | [《南齊書・袁彖 孔稚珪 劉繪》][1190] | [JSON](rfj_zkr_p9t_A.json) |

</details>

<details><summary><code>rh4_4e1_hq7</code> 元禧〔魏書058津鈞單元〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 元禧〔魏書058津鈞單元〕 | [《南齊書・魏虜》][1239] | [JSON](rh4_4e1_hq7.json) |
| `A` | 上庸公主〔陸子彰妻〕 | [《北史・陸俟 源賀 劉尼 薛提》][29]、[《魏書・陸俟》][2308] | [JSON](rh4_4e1_hq7_A.json) |

</details>

<details><summary><code>rj2_m1s_n3l</code> 渾〔王戎父，涼州刺史〕（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 渾〔王戎父，涼州刺史〕 | [《晉書・山濤 王戎 郭舒 樂廣》][388] | [JSON](rj2_m1s_n3l.json) |
| `A` | 王戎 | [《晉書・山濤 王戎 郭舒 樂廣》][388] | [JSON](rj2_m1s_n3l_A.json) |
| `AA` | 王綏〔本段父戎〕 | [《晉書・陳騫 裴秀》][369]、[《世說新語・賞譽》][1889] | [JSON](rj2_m1s_n3l_AA.json) |
| `AB` | 王戎女〔裴頠妻〕 | [《世說新語・任誕》][1912] | [JSON](rj2_m1s_n3l_AB.json) |
| `AC` | 興〔王戎庶子〕 | [《晉書・山濤 王戎 郭舒 樂廣》][388] | [JSON](rj2_m1s_n3l_AC.json) |

</details>

<details><summary><code>rkl_dpn_fmg</code> 江播（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 江播 | [《晉書・叛臣一》][719] | [JSON](rkl_dpn_fmg.json) |
| `A` | 江彪 | [《晉書・叛臣一》][719] | [JSON](rkl_dpn_fmg_A.json) |

</details>

<details><summary><code>rl6_a40_3hj</code> 馮唐祖父未名（張釋之馮唐列傳候選）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 馮唐祖父未名 | [《史記・張釋之馮唐列傳》][1823] | [JSON](rl6_a40_3hj.json) |
| `A` | 馮唐父未名 | [《史記・張釋之馮唐列傳》][1823] | [JSON](rl6_a40_3hj_A.json) |
| `AA` | 馮唐 | [《史記・張釋之馮唐列傳》][1823] | [JSON](rl6_a40_3hj_AA.json) |
| `AAA` | 馮遂 | [《史記・張釋之馮唐列傳》][1823] | [JSON](rl6_a40_3hj_AAA.json) |

</details>

<details><summary><code>rlk_lzd_86c</code> 澄〔王衍弟，荊州刺史〕（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 澄〔王衍弟，荊州刺史〕 | [《晉書・山濤 王戎 郭舒 樂廣》][386] | [JSON](rlk_lzd_86c.json) |
| `A` | 王詹〔王澄長子〕 | [《晉書・山濤 王戎 郭舒 樂廣》][386] | [JSON](rlk_lzd_86c_A.json) |
| `B` | 王徽〔王澄子，右軍司馬〕 | [《世說新語・言語》][1860] | [JSON](rlk_lzd_86c_B.json) |

</details>

<details><summary><code>rlv_clg_euu</code> 丕鄭（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 丕鄭 | [《史記・晉世家》][1760] | [JSON](rlv_clg_euu.json) |
| `A` | 丕豹 | [《史記・秦本紀》][1743] | [JSON](rlv_clg_euu_A.json) |

</details>

<details><summary><code>roi_rz4_ute</code> 張昭（吳，字子布）（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張昭（吳，字子布） | [《三國志・張顧諸葛步傳》][1643] | [JSON](roi_rz4_ute.json) |
| `A` | 張休 | [《三國志・張顧諸葛步傳》][1642] | [JSON](roi_rz4_ute_A.json) |
| `B` | 張承 | [《三國志・張顧諸葛步傳》][1640] | [JSON](roi_rz4_ute_B.json) |
| `BA` | 張震 | [《三國志・張顧諸葛步傳》][1640] | [JSON](roi_rz4_ute_BA.json) |
| `BB` | 張氏〔張承女、孫和嫡妃〕 | [《三國志・吳主五子傳》][1702] | [JSON](roi_rz4_ute_BB.json) |
| `BC` | 張氏〔張承女、陸景母〕 | [《三國志・陸遜傳》][1696] | [JSON](roi_rz4_ute_BC.json) |

</details>

<details><summary><code>rpj_ksb_fh9</code> 陳武〔吳字子烈、陳表父〕（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陳武〔吳字子烈、陳表父〕 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1665] | [JSON](rpj_ksb_fh9.json) |
| `A` | 陳脩 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1663]、[《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1665] | [JSON](rpj_ksb_fh9_A.json) |
| `AA` | 陳延 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1663] | [JSON](rpj_ksb_fh9_AA.json) |
| `B` | 陳表〔字文奧〕 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1663] | [JSON](rpj_ksb_fh9_B.json) |
| `BA` | 陳敖 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1663] | [JSON](rpj_ksb_fh9_BA.json) |

</details>

<details><summary><code>rr8_o9c_jc1</code> 負芻（曹成公）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 負芻（曹成公） | [《史記・管蔡世家》][1756] | [JSON](rr8_o9c_jc1.json) |
| `A` | 勝（曹武公） | [《史記・管蔡世家》][1756] | [JSON](rr8_o9c_jc1_A.json) |
| `AA` | 平公（曹武公子） | [《史記・管蔡世家》][1756] | [JSON](rr8_o9c_jc1_AA.json) |
| `AAA` | 午（曹悼公） | [《史記・管蔡世家》][1756] | [JSON](rr8_o9c_jc1_AAA.json) |

</details>

<details><summary><code>rsj_lxc_cbh</code> 橋公（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 橋公 | [《三國志・周瑜魯肅呂蒙傳》][1661] | [JSON](rsj_lxc_cbh.json) |
| `A` | 大橋〔橋公女、孫策所納〕 | [《三國志・周瑜魯肅呂蒙傳》][1661] | [JSON](rsj_lxc_cbh_A.json) |
| `B` | 小橋〔橋公女、周瑜所納〕 | [《三國志・周瑜魯肅呂蒙傳》][1661] | [JSON](rsj_lxc_cbh_B.json) |

</details>

<details><summary><code>s11_z5r_y2z</code> 東方朔（滑稽列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 東方朔 | [《史記・滑稽列傳》][1847] | [JSON](s11_z5r_y2z.json) |
| `A` | 東方朔子（未名） | [《史記・滑稽列傳》][1847] | [JSON](s11_z5r_y2z_A.json) |

</details>

<details><summary><code>s3q_2k0_k83</code> 卞眕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 卞眕 | [《晉書・應詹 甘卓 卞壼 劉超 鍾雅》][628] | [JSON](s3q_2k0_k83.json) |
| `A` | 卞誕 | [《晉書・應詹 甘卓 卞壼 劉超 鍾雅》][628] | [JSON](s3q_2k0_k83_A.json) |

</details>

<details><summary><code>s40_196_jwu</code> 愛新覺羅西朗阿（輔國公）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 愛新覺羅西朗阿（輔國公） | [《清史稿・卷215》][1524] | [JSON](s40_196_jwu.json) |
| `A` | 愛新覺羅承志（鄭親王） | [《清史稿・卷215》][1524] | [JSON](s40_196_jwu_A.json) |

</details>

<details><summary><code>s52_ysc_gyl</code> 太史慈（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 太史慈 | [《三國志・劉繇太史慈士燮傳》][1608] | [JSON](s52_ysc_gyl.json) |
| `A` | 太史享（太史慈子，字元復） | [《三國志・劉繇太史慈士燮傳》][1608] | [JSON](s52_ysc_gyl_A.json) |

</details>

<details><summary><code>s6a_2u6_j6l</code> 武承嗣（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 武承嗣 | [《舊唐書・外戚》][841]、[《新唐書・諸帝公主》][2358] | [JSON](s6a_2u6_j6l.json) |
| `A` | 武延基 | [《舊唐書・外戚》][841]、[《新唐書・諸帝公主》][2358] | [JSON](s6a_2u6_j6l_A.json) |
| `B` | 武延秀 | [《舊唐書・外戚》][841] | [JSON](s6a_2u6_j6l_B.json) |

</details>

<details><summary><code>s9b_vip_kc8</code> 陳化〔字元耀、汝南人〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陳化〔字元耀、汝南人〕 | [《三國志・吳主傳》][1595] | [JSON](s9b_vip_kc8.json) |
| `A` | 陳熾〔字公熙、陳化長子〕 | [《三國志・吳主傳》][1595] | [JSON](s9b_vip_kc8_A.json) |

</details>

<details><summary><code>sa0_w3e_z3k</code> 太庚（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 太庚 | [《史記・殷本紀》][1741] | [JSON](sa0_w3e_z3k.json) |
| `A` | 小甲 | [《史記・殷本紀》][1741]、[《史記・三代世表》][2519] | [JSON](sa0_w3e_z3k_A.json) |

</details>

<details><summary><code>sde_n8n_9ko</code> 路興之（路惠男父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 路興之（路惠男父） | [《南史・后妃上》][1261]、[《宋書・后妃》][1974] | [JSON](sde_n8n_9ko.json) |
| `A` | 路惠男（宋孝武帝母） | [《梁書・皇后》][865]、[《南史・后妃上》][1261]、[《南史・后妃下》][1284]、[《宋書・后妃》][1974] | [JSON](sde_n8n_9ko_A.json) |

</details>

<details><summary><code>sj9_pfu_fwh</code> 灌嬰（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 灌嬰 | [《史記・樊酈滕灌列傳》][1816] | [JSON](sj9_pfu_fwh.json) |
| `*A` | 灌賢 | [《史記・魏其武安列傳》][1828] | [JSON](sj9_pfu_fwh_%2AA.json) |
| `A` | 灌阿 | [《史記・樊酈滕灌列傳》][1816] | [JSON](sj9_pfu_fwh_A.json) |
| `AA` | 灌彊 | [《史記・樊酈滕灌列傳》][1816] | [JSON](sj9_pfu_fwh_AA.json) |

</details>

<details><summary><code>sjw_4mo_dlf</code> 徐生（儒林列傳候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 徐生 | [《史記・儒林列傳》][1842] | [JSON](sjw_4mo_dlf.json) |
| `*A` | 徐延 | [《史記・儒林列傳》][1842] | [JSON](sjw_4mo_dlf_%2AA.json) |
| `*B` | 徐襄 | [《史記・儒林列傳》][1842] | [JSON](sjw_4mo_dlf_%2AB.json) |

</details>

<details><summary><code>sk1_f2q_pzy</code> 周景（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 周景 | [《三國志・周瑜魯肅呂蒙傳》][1661] | [JSON](sk1_f2q_pzy.json) |
| `A` | 周忠 | [《後漢書・袁張韓周列傳》][255]、[《三國志・周瑜魯肅呂蒙傳》][1661] | [JSON](sk1_f2q_pzy_A.json) |
| `AA` | 周暉〔忠子、洛陽令〕 | [《後漢書・袁張韓周列傳》][255] | [JSON](sk1_f2q_pzy_AA.json) |

</details>

<details><summary><code>smo_e2h_sw9</code> 段務勿塵（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 段務勿塵 | [《晉書・邵續 李矩 段匹磾 魏浚 郭默》][541] | [JSON](smo_e2h_sw9.json) |
| `A` | 段匹磾〔東部鮮卑〕 | [《晉書・劉琨 祖逖》][533] | [JSON](smo_e2h_sw9_A.json) |
| `B` | 段眷 | [《晉書・邵續 李矩 段匹磾 魏浚 郭默》][541] | [JSON](smo_e2h_sw9_B.json) |

</details>

<details><summary><code>sn4_yf4_esv</code> 蒯恩（字道恩）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蒯恩（字道恩） | [《宋書・孫處 蒯恩 劉鍾 虞丘進》][2053] | [JSON](sn4_yf4_esv.json) |
| `A` | 蒯國才（蒯恩子） | [《宋書・孫處 蒯恩 劉鍾 虞丘進》][2052]、[《宋書・孫處 蒯恩 劉鍾 虞丘進》][2054] | [JSON](sn4_yf4_esv_A.json) |
| `AA` | 蒯慧度（蒯國才子） | [《宋書・孫處 蒯恩 劉鍾 虞丘進》][2052]、[《宋書・孫處 蒯恩 劉鍾 虞丘進》][2055] | [JSON](sn4_yf4_esv_AA.json) |

</details>

<details><summary><code>sno_cph_i2h</code> 周泰〔吳字幼平〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 周泰〔吳字幼平〕 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1675] | [JSON](sno_cph_i2h.json) |
| `A` | 周邵 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1675] | [JSON](sno_cph_i2h_A.json) |

</details>

<details><summary><code>snv_2iq_jes</code> 步騭（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 步騭 | [《三國志・張顧諸葛步傳》][1633] | [JSON](snv_2iq_jes.json) |
| `A` | 步協 | [《三國志・張顧諸葛步傳》][1633] | [JSON](snv_2iq_jes_A.json) |
| `AA` | 步璣 | [《三國志・張顧諸葛步傳》][1633] | [JSON](snv_2iq_jes_AA.json) |
| `AB` | 步璿 | [《三國志・張顧諸葛步傳》][1633] | [JSON](snv_2iq_jes_AB.json) |

</details>

<details><summary><code>snw_ypx_j41</code> 張汪〔張春華父〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張汪〔張春華父〕 | [《晉書・后妃上》][355] | [JSON](snw_ypx_j41.json) |
| `A` | 張春華〔宣穆皇后〕 | [《晉書・后妃上》][355] | [JSON](snw_ypx_j41_A.json) |

</details>

[2]: https://zh.wikisource.org/w/index.php?oldid=14167657
[11]: https://zh.wikisource.org/w/index.php?oldid=14168264
[12]: https://zh.wikisource.org/w/index.php?oldid=1569321
[15]: https://zh.wikisource.org/w/index.php?oldid=2607487
[23]: https://zh.wikisource.org/w/index.php?oldid=2626493
[29]: https://zh.wikisource.org/w/index.php?oldid=14168313
[31]: https://zh.wikisource.org/w/index.php?oldid=14168317
[39]: https://zh.wikisource.org/w/index.php?oldid=14168359
[44]: https://zh.wikisource.org/w/index.php?oldid=14168385
[46]: https://zh.wikisource.org/w/index.php?oldid=14168385
[53]: https://zh.wikisource.org/w/index.php?oldid=14168403
[54]: https://zh.wikisource.org/w/index.php?oldid=1557656
[63]: https://zh.wikisource.org/w/index.php?oldid=2361318
[65]: https://zh.wikisource.org/w/index.php?oldid=8231316
[78]: https://zh.wikisource.org/w/index.php?oldid=2015446
[79]: https://zh.wikisource.org/w/index.php?oldid=2015446
[81]: https://zh.wikisource.org/w/index.php?oldid=2015446
[82]: https://commons.wikimedia.org/w/index.php?oldid=997527595
[86]: https://zh.wikisource.org/w/index.php?oldid=1750028
[89]: https://zh.wikisource.org/w/index.php?oldid=1488469
[99]: https://zh.wikisource.org/w/index.php?oldid=1544244
[102]: https://zh.wikisource.org/w/index.php?oldid=1544244
[104]: https://zh.wikisource.org/w/index.php?oldid=1544244
[105]: https://zh.wikisource.org/w/index.php?oldid=1544244
[106]: https://zh.wikisource.org/w/index.php?oldid=1544244
[109]: https://zh.wikisource.org/w/index.php?oldid=2132781
[111]: https://zh.wikisource.org/w/index.php?title=陳書/卷21&oldid=1511909
[113]: https://zh.wikisource.org/w/index.php?oldid=1514496
[125]: https://zh.wikisource.org/w/index.php?oldid=2581394
[133]: https://zh.wikisource.org/w/index.php?oldid=1530928
[136]: https://zh.wikisource.org/w/index.php?oldid=287616
[137]: https://www.diancangwang.cn/lishizhuanji/9ca4ef7fd967/37bd7e6f6a23.html
[140]: https://www.qiwentop.com/ji-zang/wen-zong-ji/tang-dai-mu-zhi-hui-bian-xu-ji/1/
[141]: https://zh.wikisource.org/w/index.php?oldid=2561802
[142]: https://www.meiwendi.com/history/20703.html
[147]: https://higrid.net/show/ancient/87-57.html
[153]: https://imgsoflfg-1302780771.cos.ap-shanghai.myqcloud.com/lfgimgs/94b58f207eda4759b6d188b00fc826c6p5.jpg
[154]: https://lfglib.cn/wp-content/uploads/lfgimgs/gujicover/94b58f207eda4759b6d188b00fc826c6p1.jpg
[155]: https://www.newton.com.tw/wiki/劉應道/13002065
[156]: https://www.qiwentop.com/ji-zang/wen-zong-ji/tang-dai-mu-zhi-hui-bian-xu-ji/1/
[157]: https://zh.wikipedia.org/w/index.php?title=李貞_(唐朝)&oldid=88835388
[160]: https://tcmb.culture.tw/zh-tw/detail?id=14000104355&indexCode=MOCCOLLECTIONS
[162]: https://ygx.sxu.edu.cn/db/%E5%AD%A6%E4%BD%8D/Y1514257.pdf#page=95
[170]: https://zh.wikisource.org/w/index.php?oldid=486699
[174]: https://tangclan.com/
[176]: https://www.i-repository.net/il/cont/01/G0000721f/000/756/000756292.jpg
[178]: https://www.sohu.com/a/279761580_738227
[179]: https://www.reed.edu/new-frontiers/documents/2016/Jessey%20Choo%20transcription.pdf#page=1
[181]: https://upload.wikimedia.org/wikipedia/commons/1/14/SSID-11568887_%E8%81%9A%E5%AD%B8%E8%BB%92%E5%8F%A2%E6%9B%B8_%E7%AC%AC4%E9%9B%86_%E9%9A%8B%E5%94%90%E7%9F%B3%E5%88%BB%E6%8B%BE%E9%81%BA_%E4%B8%8A.pdf#page=38
[184]: https://ihparchive.ihp.sinica.edu.tw/ihpkm/upload/dk/000000007/3698000b/xiaochuren20161213.pdf
[185]: https://zh.wikipedia.org/w/index.php?title=薛崇简&oldid=93843978#墓志铭
[186]: https://zh.wikipedia.org/w/index.php?title=薛瓘&oldid=88835218
[188]: https://zh.wikisource.org/w/index.php?oldid=2620701
[193]: https://zh.wikisource.org/w/index.php?oldid=636080
[240]: https://github.com/kanripo/KR2a0009/blob/6db36b6dcbe843b825354c22e9be9193d0137c04/KR2a0009_009.txt
[242]: https://zh.wikisource.org/w/index.php?oldid=8737760
[253]: https://zh.wikisource.org/w/index.php?oldid=2191216
[254]: https://zh.wikisource.org/w/index.php?oldid=2191216
[255]: https://zh.wikisource.org/w/index.php?oldid=2191216
[258]: https://github.com/kanripo/KR2a0009/blob/6db36b6dcbe843b825354c22e9be9193d0137c04/KR2a0009_092.txt
[260]: https://github.com/kanripo/KR2a0009/blob/6db36b6dcbe843b825354c22e9be9193d0137c04/KR2a0009_094.txt
[261]: https://zh.wikisource.org/w/index.php?oldid=14158226
[263]: https://zh.wikisource.org/w/index.php?oldid=14158242
[269]: https://zh.wikisource.org/w/index.php?oldid=12727875
[355]: https://zh.wikisource.org/w/index.php?oldid=2479706
[359]: https://zh.wikisource.org/w/index.php?oldid=1543614
[365]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7032&oldid=1543614
[369]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7035&oldid=2506399
[373]: https://zh.wikisource.org/w/index.php?oldid=2108231
[379]: https://zh.wikisource.org/w/index.php?title=晉書/卷042&oldid=2180524
[383]: https://zh.wikisource.org/w/index.php?oldid=2618531
[384]: https://zh.wikisource.org/w/index.php?oldid=2618531
[385]: https://zh.wikisource.org/w/index.php?oldid=2618531
[386]: https://zh.wikisource.org/w/index.php?oldid=2618531
[388]: https://zh.wikisource.org/w/index.php?title=晉書/卷043&oldid=2618531
[397]: https://zh.wikisource.org/w/index.php?oldid=1775345
[399]: https://zh.wikisource.org/w/index.php?oldid=1775345
[401]: https://zh.wikisource.org/w/index.php?oldid=1775345
[410]: https://zh.wikisource.org/w/index.php?oldid=2305862
[411]: https://zh.wikisource.org/w/index.php?oldid=14158668
[417]: https://zh.wikisource.org/w/index.php?oldid=2604575
[422]: https://zh.wikisource.org/w/index.php?oldid=2595666
[428]: https://zh.wikisource.org/w/index.php?oldid=2605147
[430]: https://zh.wikisource.org/w/index.php?oldid=2605147
[435]: https://zh.wikisource.org/w/index.php?oldid=2316433
[438]: https://zh.wikisource.org/w/index.php?oldid=2316433
[448]: https://zh.wikisource.org/w/index.php?oldid=1557685
[449]: https://zh.wikisource.org/w/index.php?oldid=1557685
[450]: https://zh.wikisource.org/w/index.php?oldid=1557685
[458]: https://zh.wikisource.org/w/index.php?oldid=2413329
[466]: https://zh.wikisource.org/w/index.php?oldid=1775463
[467]: https://zh.wikisource.org/w/index.php?oldid=1775463
[472]: https://zh.wikisource.org/w/index.php?oldid=1775463
[474]: https://zh.wikisource.org/w/index.php?oldid=1775463
[475]: https://zh.wikisource.org/w/index.php?oldid=1775463
[478]: https://zh.wikisource.org/w/index.php?oldid=1775463
[484]: https://zh.wikisource.org/w/index.php?title=晉書/卷059&oldid=2650517
[491]: https://zh.wikisource.org/w/index.php?oldid=2650517
[493]: https://zh.wikisource.org/w/index.php?oldid=2650517
[496]: https://zh.wikisource.org/w/index.php?oldid=2650517
[512]: https://zh.wikisource.org/w/index.php?oldid=2413335
[516]: https://zh.wikisource.org/w/index.php?oldid=2413335
[519]: https://zh.wikisource.org/w/index.php?oldid=2413335
[533]: https://zh.wikisource.org/w/index.php?oldid=2629226
[534]: https://zh.wikisource.org/w/index.php?oldid=2629226
[538]: https://zh.wikisource.org/w/index.php?oldid=2629226
[541]: https://zh.wikisource.org/w/index.php?oldid=2025242
[542]: https://zh.wikisource.org/w/index.php?oldid=2025242
[554]: https://zh.wikisource.org/w/index.php?oldid=2622004
[569]: https://zh.wikisource.org/w/index.php?oldid=2622004
[573]: https://zh.wikisource.org/w/index.php?oldid=2622004
[580]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7065&oldid=1756144
[590]: https://zh.wikisource.org/w/index.php?oldid=1527632
[596]: https://zh.wikisource.org/w/index.php?oldid=2592755
[624]: https://zh.wikisource.org/w/index.php?oldid=2012453
[628]: https://zh.wikisource.org/w/index.php?oldid=2595540
[630]: https://zh.wikisource.org/w/index.php?oldid=2595540
[634]: https://zh.wikisource.org/w/index.php?oldid=2595540
[640]: https://zh.wikisource.org/w/index.php?oldid=2595541
[641]: https://zh.wikisource.org/w/index.php?oldid=2595541
[643]: https://zh.wikisource.org/w/index.php?oldid=2595541
[645]: https://zh.wikisource.org/w/index.php?oldid=2595548
[651]: https://zh.wikisource.org/w/index.php?oldid=2296501
[652]: https://zh.wikisource.org/w/index.php?oldid=2296501
[680]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7076&oldid=2180533
[683]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7079&oldid=2645985
[690]: https://zh.wikisource.org/w/index.php?oldid=2837495
[693]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7089&oldid=2835777
[708]: https://commons.wikimedia.org/w/index.php?oldid=979438884
[709]: https://zh.wikisource.org/w/index.php?oldid=2625341
[710]: https://commons.wikimedia.org/w/index.php?oldid=979438884
[711]: https://zh.wikisource.org/w/index.php?oldid=2625341
[719]: https://zh.wikisource.org/w/index.php?title=晉書/卷098&oldid=2614273
[720]: https://zh.wikisource.org/w/index.php?oldid=2614273
[723]: https://zh.wikisource.org/w/index.php?title=晉書/卷099&oldid=2644703
[726]: https://zh.wikisource.org/w/index.php?oldid=2614279
[727]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7100&oldid=2614279
[735]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_001.txt
[736]: https://zh.wikisource.org/w/index.php?oldid=14168496
[738]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_002.txt
[741]: https://zh.wikisource.org/w/index.php?oldid=2488779
[742]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_004.txt
[743]: https://zh.wikisource.org/w/index.php?oldid=14168815
[747]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_007.txt
[749]: https://zh.wikisource.org/w/index.php?oldid=2543063
[750]: https://zh.wikisource.org/w/index.php?oldid=2317162
[751]: https://zh.wikisource.org/w/index.php?oldid=14168525
[752]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_011.txt
[754]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_012.txt
[755]: https://zh.wikisource.org/w/index.php?oldid=14168570
[756]: https://zh.wikisource.org/w/index.php?oldid=14168593
[757]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_014.txt
[759]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_016.txt
[760]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_017.txt
[761]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_018.txt
[762]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_018.txt
[763]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_019.txt
[764]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_019.txt
[767]: https://zh.wikisource.org/w/index.php?oldid=2646536
[769]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_051.txt
[770]: https://zh.wikisource.org/w/index.php?oldid=14168847
[772]: https://zh.wikisource.org/w/index.php?oldid=14168857
[773]: https://zh.wikisource.org/w/index.php?oldid=14168859
[774]: https://zh.wikisource.org/w/index.php?oldid=14168859
[777]: https://zh.wikisource.org/w/index.php?oldid=14168867
[778]: https://zh.wikisource.org/w/index.php?oldid=14168869
[779]: https://zh.wikisource.org/w/index.php?oldid=14168869
[782]: https://zh.wikisource.org/w/index.php?oldid=1508179
[783]: https://zh.wikisource.org/w/index.php?oldid=2573897
[784]: https://zh.wikisource.org/w/index.php?oldid=14168873
[785]: https://zh.wikisource.org/w/index.php?oldid=14168873
[786]: https://zh.wikisource.org/w/index.php?oldid=14168875
[790]: https://zh.wikisource.org/w/index.php?oldid=14168877
[792]: https://zh.wikisource.org/w/index.php?oldid=14168877
[794]: https://zh.wikisource.org/w/index.php?oldid=14168881
[795]: https://zh.wikisource.org/w/index.php?oldid=14168881
[796]: https://zh.wikisource.org/w/index.php?oldid=14168883
[798]: https://zh.wikisource.org/w/index.php?oldid=14168887
[806]: https://zh.wikisource.org/w/index.php?oldid=14168894
[807]: https://zh.wikisource.org/w/index.php?oldid=2164590
[809]: https://zh.wikisource.org/w/index.php?oldid=2606315
[814]: https://zh.wikisource.org/w/index.php?oldid=14168911
[816]: https://zh.wikisource.org/w/index.php?oldid=2588763
[818]: https://zh.wikisource.org/w/index.php?oldid=14168913
[825]: https://zh.wikisource.org/w/index.php?oldid=2294034
[826]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_086.txt
[833]: https://zh.wikisource.org/w/index.php?oldid=14168945
[835]: https://zh.wikisource.org/w/index.php?oldid=14168539
[836]: https://zh.wikisource.org/w/index.php?oldid=14168559
[838]: https://zh.wikisource.org/w/index.php?oldid=14168629
[840]: https://zh.wikisource.org/w/index.php?oldid=14168678
[841]: https://zh.wikisource.org/w/index.php?oldid=14168698
[842]: https://zh.wikisource.org/w/index.php?oldid=14168704
[843]: https://zh.wikisource.org/w/index.php?oldid=14168728
[845]: https://zh.wikisource.org/w/index.php?oldid=14153728
[847]: https://zh.wikisource.org/w/index.php?oldid=1729539
[858]: https://github.com/kanripo/KR2a0018/blob/fa86a299a7e5de5b467353c190b5f00ec1d972c1/KR2a0018_005.txt
[862]: https://github.com/kanripo/KR2a0018/blob/fa86a299a7e5de5b467353c190b5f00ec1d972c1/KR2a0018_006.txt
[863]: https://zh.wikisource.org/w/index.php?oldid=2311629
[865]: https://zh.wikisource.org/w/index.php?oldid=1566494
[867]: https://zh.wikisource.org/w/index.php?oldid=1566494
[868]: https://zh.wikisource.org/w/index.php?title=梁書/卷07&oldid=1566494
[869]: https://zh.wikisource.org/w/index.php?oldid=1566494
[870]: https://zh.wikisource.org/w/index.php?oldid=1566494
[871]: https://zh.wikisource.org/w/index.php?oldid=1566494
[873]: https://zh.wikisource.org/w/index.php?oldid=1538023
[875]: https://zh.wikisource.org/w/index.php?oldid=14167139
[878]: https://zh.wikisource.org/w/index.php?oldid=14167146
[880]: https://zh.wikisource.org/w/index.php?title=梁書/卷15&oldid=1506954
[888]: https://zh.wikisource.org/w/index.php?oldid=1508017
[892]: https://zh.wikisource.org/w/index.php?title=梁書/卷21&oldid=1544250
[893]: https://zh.wikisource.org/w/index.php?oldid=1544250
[894]: https://zh.wikisource.org/w/index.php?title=梁書/卷21&oldid=1544250
[896]: https://zh.wikisource.org/w/index.php?oldid=1544250
[904]: https://zh.wikisource.org/w/index.php?oldid=1513347
[906]: https://zh.wikisource.org/w/index.php?oldid=1513347
[907]: https://zh.wikisource.org/w/index.php?oldid=1513347
[908]: https://zh.wikisource.org/w/index.php?oldid=1513347
[912]: https://zh.wikisource.org/w/index.php?oldid=1511478
[914]: https://zh.wikisource.org/w/index.php?oldid=1511478
[916]: https://zh.wikisource.org/w/index.php?oldid=1511478
[917]: https://zh.wikisource.org/w/index.php?oldid=1511478
[919]: https://zh.wikisource.org/w/index.php?oldid=1511478
[923]: https://zh.wikisource.org/w/index.php?oldid=1511902
[929]: https://zh.wikisource.org/w/index.php?oldid=1511902
[933]: https://zh.wikisource.org/w/index.php?oldid=1538079
[934]: https://zh.wikisource.org/w/index.php?oldid=1538079
[937]: https://zh.wikisource.org/w/index.php?oldid=1538079
[940]: https://zh.wikisource.org/w/index.php?oldid=1538079
[941]: https://zh.wikisource.org/w/index.php?oldid=1538079
[942]: https://zh.wikisource.org/w/index.php?oldid=1538079
[943]: https://zh.wikisource.org/w/index.php?oldid=1538079
[944]: https://zh.wikisource.org/w/index.php?title=%E6%A2%81%E6%9B%B8%2F%E5%8D%B730&oldid=1508510
[948]: https://commons.wikimedia.org/wiki/File:NLC892-411999017142-12700_二十四史_第167冊.pdf
[949]: https://zh.wikisource.org/w/index.php?oldid=1514481
[951]: https://zh.wikisource.org/w/index.php?oldid=14167193
[955]: https://zh.wikisource.org/w/index.php?oldid=14167204
[960]: https://zh.wikisource.org/w/index.php?oldid=2087360
[964]: https://zh.wikisource.org/w/index.php?oldid=2087360
[966]: https://zh.wikisource.org/w/index.php?oldid=2087360
[971]: https://zh.wikisource.org/w/index.php?oldid=2376749
[973]: https://zh.wikisource.org/w/index.php?oldid=2376749
[976]: https://zh.wikisource.org/w/index.php?oldid=1514482
[984]: https://zh.wikisource.org/w/index.php?oldid=1530936
[1004]: https://github.com/kanripo/KR2a0038/blob/eccd6fe93126bde61b837240e6142e1343c22639/KR2a0038_114.txt
[1035]: https://commons.wikimedia.org/w/index.php?oldid=703777584
[1036]: https://zh.wikisource.org/w/index.php?oldid=2074177
[1061]: https://zh.wikisource.org/w/index.php?title=南齊書/卷24&oldid=1507882
[1067]: https://zh.wikisource.org/w/index.php?oldid=1508012
[1070]: https://zh.wikisource.org/w/index.php?oldid=1508012
[1075]: https://zh.wikisource.org/w/index.php?oldid=2062531
[1104]: https://zh.wikisource.org/w/index.php?oldid=2273226
[1143]: https://zh.wikisource.org/w/index.php?oldid=2044621
[1145]: https://zh.wikisource.org/w/index.php?oldid=1507997
[1151]: https://zh.wikisource.org/w/index.php?oldid=1507997
[1169]: https://zh.wikisource.org/w/index.php?oldid=2273185
[1180]: https://zh.wikisource.org/w/index.php?oldid=1511897
[1181]: https://zh.wikisource.org/w/index.php?oldid=1511897
[1182]: https://zh.wikisource.org/w/index.php?oldid=1511897
[1184]: https://zh.wikisource.org/w/index.php?oldid=1511897
[1185]: https://zh.wikisource.org/w/index.php?title=%E5%8D%97%E9%BD%8A%E6%9B%B8%2F%E5%8D%B746&oldid=1511897
[1190]: https://zh.wikisource.org/w/index.php?oldid=1511898
[1196]: https://zh.wikisource.org/w/index.php?oldid=2261984
[1197]: https://zh.wikisource.org/w/index.php?oldid=2261984
[1200]: https://zh.wikisource.org/w/index.php?oldid=2261984
[1220]: https://zh.wikisource.org/w/index.php?oldid=2371079
[1224]: https://zh.wikisource.org/w/index.php?oldid=1501803
[1228]: https://zh.wikisource.org/w/index.php?oldid=1762878
[1229]: https://zh.wikisource.org/w/index.php?oldid=1762878
[1231]: https://zh.wikisource.org/w/index.php?oldid=1762878
[1233]: https://zh.wikisource.org/w/index.php?oldid=1545598
[1236]: https://zh.wikisource.org/w/index.php?oldid=1504717
[1239]: https://zh.wikisource.org/w/index.php?oldid=1999801
[1243]: https://zh.wikisource.org/w/index.php?oldid=1748911
[1248]: https://commons.wikimedia.org/w/index.php?oldid=1298729844
[1249]: https://zh.wikisource.org/w/index.php?oldid=2288359
[1261]: https://zh.wikisource.org/w/index.php?oldid=2288359
[1275]: https://commons.wikimedia.org/w/index.php?oldid=1298729844
[1276]: https://zh.wikisource.org/w/index.php?oldid=2288359
[1282]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1284]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1285]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1288]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1290]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1291]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1292]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1293]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1295]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1297]: https://zh.wikisource.org/w/index.php?oldid=2268660
[1312]: https://zh.wikisource.org/w/index.php?oldid=2190531
[1339]: https://zh.wikisource.org/w/index.php?oldid=1752646
[1342]: https://zh.wikisource.org/w/index.php?oldid=1752646
[1347]: https://zh.wikisource.org/w/index.php?oldid=1752646
[1365]: https://zh.wikisource.org/w/index.php?oldid=1477957
[1366]: https://commons.wikimedia.org/wiki/File:NLC892-411999017142-12360_二十四史_第246冊.pdf
[1367]: https://zh.wikisource.org/w/index.php?oldid=1477957
[1369]: https://github.com/kanripo/KR2a0024/blob/3c7bdbb072bf8e1eb70d134a94570c4b8de058ea/KR2a0024_022.txt
[1370]: https://zh.wikisource.org/w/index.php?title=南史/卷23&oldid=2478204
[1373]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1374]: https://zh.wikisource.org/w/index.php?title=南史/卷23&oldid=2478204
[1375]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1378]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1379]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1383]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1388]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1390]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1391]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1392]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1393]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1395]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1400]: https://commons.wikimedia.org/w/index.php?oldid=1158108475
[1404]: https://zh.wikisource.org/w/index.php?oldid=1765279
[1415]: https://zh.wikisource.org/w/index.php?title=%E5%8D%97%E5%8F%B2%2F%E5%8D%B724&oldid=1765279
[1417]: https://zh.wikisource.org/w/index.php?oldid=12757141
[1420]: https://zh.wikisource.org/w/index.php?oldid=12757141
[1421]: https://upload.wikimedia.org/wikipedia/commons/a/a5/NLC892-411999017142-12361_%E4%BA%8C%E5%8D%81%E5%9B%9B%E5%8F%B2_%E7%AC%AC247%E5%86%8A.pdf#page=49
[1435]: https://zh.wikisource.org/w/index.php?oldid=1494939
[1436]: https://zh.wikisource.org/w/index.php?oldid=1494939
[1443]: https://zh.wikisource.org/w/index.php?oldid=14168160
[1444]: https://zh.wikisource.org/w/index.php?oldid=1569807
[1445]: https://zh.wikisource.org/w/index.php?oldid=1569807
[1461]: https://zh.wikisource.org/w/index.php?oldid=2598501
[1464]: https://zh.wikisource.org/w/index.php?oldid=2493997
[1466]: https://zh.wikisource.org/w/index.php?oldid=2493997
[1469]: https://zh.wikisource.org/w/index.php?oldid=1748892
[1470]: https://zh.wikisource.org/w/index.php?oldid=2027179
[1471]: https://zh.wikisource.org/w/index.php?oldid=2027179
[1475]: https://zh.wikisource.org/w/index.php?oldid=1518868
[1481]: https://zh.wikisource.org/w/index.php?oldid=14168197
[1491]: https://zh.wikisource.org/w/index.php?oldid=1495505
[1492]: https://zh.wikisource.org/w/index.php?oldid=1748895
[1494]: https://zh.wikisource.org/w/index.php?oldid=1748897
[1499]: https://zh.wikisource.org/w/index.php?oldid=2124272
[1500]: https://www.dpm.org.cn/Uploads/pdf/1955/T00017_00.pdf#page=1
[1512]: https://zh.wikisource.org/w/index.php?oldid=2630077
[1519]: https://zh.wikisource.org/w/index.php?oldid=2170948
[1521]: https://zh.wikisource.org/w/index.php?oldid=2692357
[1522]: https://www.quanxue.cn/ls_zhengshi/qingshi/qingshi25.html
[1523]: https://www.quanxue.cn/ls_zhengshi/qingshi/qingshi214.html
[1524]: https://zh.wikisource.org/w/index.php?oldid=2488125
[1525]: https://zh.wikisource.org/w/index.php?oldid=1777304
[1527]: https://zh.wikisource.org/w/index.php?oldid=2433560
[1529]: https://zh.wikisource.org/w/index.php?oldid=1968913
[1532]: https://zh.wikisource.org/w/index.php?oldid=2551217
[1535]: https://zh.wikisource.org/w/index.php?oldid=2604405
[1536]: https://zh.wikisource.org/w/index.php?oldid=8728748
[1537]: https://zh.wikisource.org/w/index.php?oldid=1972487
[1542]: https://zh.wikisource.org/w/index.php?oldid=1142614
[1543]: https://zh.wikisource.org/w/index.php?oldid=8731172
[1544]: https://zh.wikisource.org/w/index.php?oldid=1981358
[1545]: https://zh.wikisource.org/w/index.php?oldid=1972638
[1547]: https://zh.wikisource.org/w/index.php?oldid=480537
[1548]: https://zh.wikisource.org/w/index.php?oldid=1970404
[1550]: https://zh.wikisource.org/w/index.php?oldid=2632695
[1558]: https://raw.githubusercontent.com/kanripo/KR2a0012/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_009.txt
[1573]: https://github.com/kanripo/KR2a0012/blob/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_019.txt
[1578]: https://raw.githubusercontent.com/kanripo/KR2a0012/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_022.txt
[1581]: https://github.com/kanripo/KR2a0012/blob/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_026.txt
[1591]: https://zh.wikisource.org/w/index.php?oldid=2629010
[1595]: https://zh.wikisource.org/w/index.php?oldid=2602668
[1600]: https://zh.wikisource.org/w/index.php?oldid=2085142
[1608]: https://zh.wikisource.org/w/index.php?oldid=2075209
[1613]: https://zh.wikisource.org/w/index.php?oldid=2085144
[1618]: https://zh.wikisource.org/w/index.php?oldid=2085144
[1619]: https://zh.wikisource.org/w/index.php?oldid=2085144
[1623]: https://zh.wikisource.org/w/index.php?oldid=12758417
[1633]: https://zh.wikisource.org/w/index.php?oldid=2085149
[1638]: https://zh.wikisource.org/w/index.php?oldid=2085149
[1640]: https://zh.wikisource.org/w/index.php?oldid=2085149
[1642]: https://zh.wikisource.org/w/index.php?oldid=2085149
[1643]: https://zh.wikisource.org/w/index.php?oldid=2085149
[1646]: https://zh.wikisource.org/w/index.php?oldid=2085149
[1647]: https://zh.wikisource.org/w/index.php?oldid=2085149
[1651]: https://zh.wikisource.org/w/index.php?oldid=2086397
[1661]: https://zh.wikisource.org/w/index.php?oldid=2387393
[1663]: https://zh.wikisource.org/w/index.php?oldid=2603286
[1664]: https://zh.wikisource.org/w/index.php?oldid=2603286
[1665]: https://zh.wikisource.org/w/index.php?oldid=2603286
[1675]: https://zh.wikisource.org/w/index.php?oldid=2603286
[1683]: https://zh.wikisource.org/w/index.php?oldid=12760859
[1693]: https://zh.wikisource.org/w/index.php?oldid=2638131
[1696]: https://zh.wikisource.org/w/index.php?oldid=2131313
[1697]: https://zh.wikisource.org/w/index.php?oldid=2131313
[1702]: https://zh.wikisource.org/w/index.php?oldid=2085159
[1711]: https://zh.wikisource.org/w/index.php?oldid=2120830
[1716]: https://zh.wikisource.org/w/index.php?oldid=2085162
[1718]: https://zh.wikisource.org/w/index.php?oldid=2623289
[1723]: https://zh.wikisource.org/w/index.php?oldid=2188657
[1731]: https://zh.wikisource.org/w/index.php?oldid=2263487
[1739]: https://zh.wikisource.org/w/index.php?title=史記/卷001&oldid=7903634
[1740]: https://zh.wikisource.org/w/index.php?title=史記/卷002&oldid=7903612
[1741]: https://zh.wikisource.org/w/index.php?title=史記/卷003&oldid=7909145
[1742]: https://zh.wikisource.org/w/index.php?title=史記/卷004&oldid=7909147
[1743]: https://zh.wikisource.org/w/index.php?title=史記/卷005&oldid=8744286
[1746]: https://zh.wikisource.org/w/index.php?title=史記/卷008&oldid=2440965
[1747]: https://zh.wikisource.org/w/index.php?title=史記/卷009&oldid=2087062
[1749]: https://zh.wikisource.org/w/index.php?title=史記/卷011&oldid=2520527
[1750]: https://zh.wikisource.org/w/index.php?title=史記/卷012&oldid=8733061
[1752]: https://zh.wikisource.org/w/index.php?title=史記/卷031&oldid=7909287
[1753]: https://zh.wikisource.org/w/index.php?title=史記/卷032&oldid=445042
[1754]: https://zh.wikisource.org/w/index.php?title=史記/魯周公世家&oldid=7909289
[1755]: https://zh.wikisource.org/w/index.php?title=史記/卷034&oldid=2559287
[1756]: https://zh.wikisource.org/w/index.php?title=史記/卷035&oldid=8737302
[1757]: https://zh.wikisource.org/w/index.php?title=史記/卷036&oldid=2588525
[1758]: https://zh.wikisource.org/w/index.php?title=史記/卷037&oldid=5977124
[1759]: https://zh.wikisource.org/w/index.php?title=史記/卷038&oldid=8737306
[1760]: https://zh.wikisource.org/w/index.php?title=史記/卷039&oldid=2588534
[1761]: https://zh.wikisource.org/w/index.php?title=史記/卷040&oldid=8736796
[1762]: https://zh.wikisource.org/w/index.php?title=史記/卷041&oldid=2018395
[1763]: https://zh.wikisource.org/w/index.php?title=史記/卷042&oldid=2016409
[1764]: https://zh.wikisource.org/w/index.php?title=史記/卷043&oldid=7903603
[1765]: https://zh.wikisource.org/w/index.php?title=史記/卷044&oldid=7903606
[1766]: https://zh.wikisource.org/w/index.php?title=史記/卷045&oldid=7903607
[1767]: https://zh.wikisource.org/w/index.php?title=史記/卷046&oldid=2560838
[1770]: https://zh.wikisource.org/w/index.php?title=史記/卷049&oldid=7903610
[1772]: https://zh.wikisource.org/w/index.php?title=史記/卷051&oldid=2380315
[1773]: https://zh.wikisource.org/w/index.php?title=史記/卷052&oldid=5977113
[1778]: https://zh.wikisource.org/w/index.php?title=史記/卷057&oldid=1569360
[1779]: https://zh.wikisource.org/w/index.php?title=史記/卷058&oldid=8735555
[1784]: https://zh.wikisource.org/w/index.php?title=史記/卷063&oldid=7903601
[1786]: https://zh.wikisource.org/w/index.php?title=史記/卷065&oldid=2567048
[1787]: https://zh.wikisource.org/w/index.php?title=史記/卷066&oldid=2621138
[1790]: https://zh.wikisource.org/w/index.php?title=史記/卷069&oldid=2621145
[1796]: https://zh.wikisource.org/w/index.php?title=史記/卷075&oldid=1965692
[1798]: https://zh.wikisource.org/w/index.php?title=史記/卷077&oldid=367917
[1799]: https://zh.wikisource.org/w/index.php?title=史記/卷078&oldid=2089016
[1800]: https://zh.wikisource.org/w/index.php?title=史記/卷079&oldid=2549307
[1802]: https://zh.wikisource.org/w/index.php?title=史記/卷081&oldid=8735558
[1804]: https://zh.wikisource.org/w/index.php?title=史記/卷083&oldid=2089252
[1809]: https://zh.wikisource.org/w/index.php?title=史記/卷088&oldid=1965690
[1812]: https://zh.wikisource.org/w/index.php?title=史記/卷091&oldid=2509940
[1814]: https://zh.wikisource.org/w/index.php?title=史記/卷093&oldid=368019
[1816]: https://zh.wikisource.org/w/index.php?title=史記/卷095&oldid=2298709
[1818]: https://zh.wikisource.org/w/index.php?title=史記/卷097&oldid=1383195
[1821]: https://zh.wikisource.org/w/index.php?title=史記/卷100&oldid=1965696
[1822]: https://zh.wikisource.org/w/index.php?title=史記/卷101&oldid=368092
[1823]: https://zh.wikisource.org/w/index.php?title=史記/卷102&oldid=1753957
[1826]: https://zh.wikisource.org/w/index.php?title=史記/卷105&oldid=8842726
[1828]: https://zh.wikisource.org/w/index.php?title=史記/卷107&oldid=2540571
[1832]: https://zh.wikisource.org/w/index.php?title=史記/卷111&oldid=8730225
[1833]: https://zh.wikisource.org/w/index.php?title=史記/卷112&oldid=2089420
[1835]: https://zh.wikisource.org/w/index.php?title=史記/卷114&oldid=8735633
[1838]: https://zh.wikisource.org/w/index.php?title=史記/卷117&oldid=10371549
[1839]: https://zh.wikisource.org/w/index.php?title=史記/卷118&oldid=7904122
[1842]: https://zh.wikisource.org/w/index.php?title=史記/卷121&oldid=8735621
[1845]: https://zh.wikisource.org/w/index.php?title=史記/卷124&oldid=367994
[1846]: https://zh.wikisource.org/w/index.php?title=史記/卷125&oldid=2273599
[1847]: https://zh.wikisource.org/w/index.php?title=史記/卷126&oldid=2609358
[1851]: https://zh.wikisource.org/w/index.php?title=史記/卷130&oldid=2609362
[1858]: https://zh.wikisource.org/w/index.php?oldid=2567459
[1860]: https://zh.wikisource.org/w/index.php?oldid=2567463
[1867]: https://zh.wikisource.org/w/index.php?oldid=2567461
[1882]: https://zh.wikisource.org/w/index.php?oldid=2567464
[1883]: https://zh.wikisource.org/w/index.php?oldid=2567464
[1889]: https://zh.wikisource.org/w/index.php?oldid=1532652
[1912]: https://zh.wikisource.org/w/index.php?oldid=2274839
[1924]: https://zh.wikisource.org/w/index.php?oldid=1500491
[1945]: https://github.com/kanripo/KR2a0032/blob/144d5640186b8e519673e5603a18667e55b1f449/KR2a0032_046.txt
[1946]: https://github.com/kanripo/KR2a0032/blob/144d5640186b8e519673e5603a18667e55b1f449/KR2a0032_047.txt
[1948]: https://github.com/kanripo/KR2a0032/blob/144d5640186b8e519673e5603a18667e55b1f449/KR2a0032_243.txt
[1972]: https://zh.wikisource.org/w/index.php?oldid=2634831
[1974]: https://zh.wikisource.org/w/index.php?oldid=2634831
[1975]: https://raw.githubusercontent.com/kanripo/KR2a0016/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_041.txt
[1978]: https://zh.wikisource.org/w/index.php?oldid=2634831
[1984]: https://commons.wikimedia.org/w/index.php?title=File:NLC892-411999017142-12779_%E4%BA%8C%E5%8D%81%E5%9B%9B%E5%8F%B2_%E7%AC%AC144%E5%86%8A.pdf&oldid=979637198
[1985]: https://zh.wikisource.org/w/index.php?title=%E5%AE%8B%E6%9B%B8/%E5%8D%B744&oldid=1746033
[1989]: https://zh.wikisource.org/w/index.php?oldid=2118581
[1990]: https://raw.githubusercontent.com/kanripo/KR2a0016/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_046.txt
[2001]: https://zh.wikisource.org/w/index.php?oldid=2118581
[2002]: https://zh.wikisource.org/w/index.php?oldid=2118581
[2003]: https://zh.wikisource.org/w/index.php?oldid=2118581
[2004]: https://zh.wikisource.org/w/index.php?oldid=2118581
[2005]: https://zh.wikisource.org/w/index.php?oldid=2118581
[2007]: https://zh.wikisource.org/w/index.php?oldid=2190557
[2009]: https://zh.wikisource.org/w/index.php?oldid=2190557
[2011]: https://zh.wikisource.org/w/index.php?oldid=2190557
[2012]: https://raw.githubusercontent.com/kanripo/KR2a0016/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_047.txt
[2013]: https://zh.wikisource.org/w/index.php?oldid=2190557
[2015]: https://zh.wikisource.org/w/index.php?oldid=2190557
[2052]: https://zh.wikisource.org/w/index.php?oldid=2118585
[2053]: https://zh.wikisource.org/w/index.php?oldid=2118585
[2054]: https://zh.wikisource.org/w/index.php?oldid=2118585
[2055]: https://zh.wikisource.org/w/index.php?oldid=2118585
[2064]: https://zh.wikisource.org/w/index.php?oldid=2118585
[2098]: https://zh.wikisource.org/w/index.php?oldid=2371899
[2101]: https://zh.wikisource.org/w/index.php?oldid=2371899
[2137]: https://raw.githubusercontent.com/kanripo/KR2a0016/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_067.txt
[2146]: https://zh.wikisource.org/w/index.php?title=宋書/卷75&oldid=1997722
[2148]: https://zh.wikisource.org/w/index.php?oldid=1997726
[2150]: https://zh.wikisource.org/w/index.php?oldid=14165076
[2151]: https://zh.wikisource.org/w/index.php?title=宋書/卷77&oldid=1997730
[2152]: https://zh.wikisource.org/w/index.php?oldid=2069112
[2161]: https://zh.wikisource.org/w/index.php?oldid=2069213
[2165]: https://zh.wikisource.org/w/index.php?oldid=2069101
[2171]: https://zh.wikisource.org/w/index.php?title=宋書/卷88&oldid=2069210
[2176]: https://zh.wikisource.org/w/index.php?oldid=2195614
[2177]: https://zh.wikisource.org/w/index.php?oldid=2195614
[2178]: https://zh.wikisource.org/w/index.php?oldid=2195614
[2179]: https://zh.wikisource.org/w/index.php?oldid=2195614
[2200]: https://zh.wikisource.org/w/index.php?title=%E5%AE%8B%E6%9B%B8%2F%E5%8D%B793&oldid=1962755
[2203]: https://zh.wikisource.org/w/index.php?oldid=2228682
[2212]: https://zh.wikisource.org/w/index.php?oldid=1566404
[2213]: https://github.com/kanripo/KR2a0023/blob/250b9592f59c5f803e853616630294bd8d4e7b5b/KR2a0023_036.txt
[2218]: https://zh.wikisource.org/w/index.php?oldid=14167965
[2220]: https://zh.wikisource.org/w/index.php?oldid=11122987
[2245]: https://zh.wikisource.org/w/index.php?oldid=14168001
[2246]: https://zh.wikisource.org/w/index.php?oldid=14168001
[2247]: https://zh.wikisource.org/w/index.php?oldid=1517594
[2248]: https://zh.wikisource.org/w/index.php?oldid=14168004
[2257]: https://zh.wikisource.org/w/index.php?oldid=14168021
[2262]: https://zh.wikisource.org/w/index.php?oldid=14168031
[2265]: https://zh.wikisource.org/w/index.php?title=隋書/卷76&oldid=2616529
[2278]: https://zh.wikisource.org/w/index.php?oldid=2587734
[2280]: https://zh.wikisource.org/w/index.php?oldid=2587825
[2283]: https://zh.wikisource.org/w/index.php?oldid=2288692
[2284]: https://zh.wikisource.org/w/index.php?oldid=1485233
[2285]: https://zh.wikisource.org/w/index.php?oldid=1485233
[2286]: https://zh.wikisource.org/w/index.php?oldid=1485250
[2293]: https://zh.wikisource.org/w/index.php?oldid=14167507
[2299]: https://raw.githubusercontent.com/kanripo/KR2a0020/17b6525eb5aaa878b9640f5a61e90da934ce5fc4/KR2a0020_024.txt
[2300]: https://zh.wikisource.org/w/index.php?oldid=2021236
[2301]: https://zh.wikisource.org/w/index.php?oldid=14167454
[2303]: https://zh.wikisource.org/w/index.php?oldid=14167464
[2306]: https://github.com/kanripo/KR2a0020/blob/17b6525eb5aaa878b9640f5a61e90da934ce5fc4/KR2a0020_038.txt
[2308]: https://zh.wikisource.org/w/index.php?oldid=14167482
[2311]: https://zh.wikisource.org/w/index.php?oldid=14167497
[2312]: https://zh.wikisource.org/w/index.php?oldid=2120299
[2315]: https://zh.wikisource.org/w/index.php?title=%E9%AD%8F%E6%9B%B8%2F%E5%8D%B758&oldid=2087998
[2316]: https://zh.wikisource.org/w/index.php?title=%E9%AD%8F%E6%9B%B8%2F%E5%8D%B758&oldid=2087998
[2319]: https://zh.wikisource.org/w/index.php?oldid=1513418
[2323]: https://zh.wikisource.org/w/index.php?oldid=14167556
[2326]: https://zh.wikisource.org/w/index.php?oldid=14167582
[2327]: https://zh.wikisource.org/w/index.php?oldid=14167615
[2330]: https://zh.wikisource.org/w/index.php?oldid=760052
[2336]: https://zh.wikisource.org/w/index.php?oldid=2017024
[2337]: https://zh.wikisource.org/w/index.php?oldid=14168984
[2338]: https://zh.wikisource.org/w/index.php?oldid=14168986
[2339]: https://zh.wikisource.org/w/index.php?oldid=14168989
[2342]: https://zh.wikisource.org/w/index.php?oldid=14168997
[2350]: https://zh.wikisource.org/w/index.php?oldid=14169167
[2351]: https://zh.wikisource.org/w/index.php?oldid=14169171
[2352]: https://zh.wikisource.org/w/index.php?oldid=14169171
[2355]: https://zh.wikisource.org/w/index.php?oldid=14169188
[2357]: https://zh.wikisource.org/w/index.php?oldid=14169196
[2358]: https://zh.wikisource.org/w/index.php?oldid=2432856
[2359]: https://zh.wikisource.org/w/index.php?oldid=14173165
[2360]: https://zh.wikisource.org/w/index.php?oldid=14173165
[2362]: https://zh.wikisource.org/w/index.php?oldid=14169210
[2363]: https://zh.wikisource.org/w/index.php?oldid=14169212
[2367]: https://zh.wikisource.org/w/index.php?oldid=14169216
[2368]: https://zh.wikisource.org/w/index.php?oldid=14169224
[2370]: https://zh.wikisource.org/w/index.php?oldid=14169226
[2382]: https://zh.wikisource.org/w/index.php?oldid=14169246
[2383]: https://zh.wikisource.org/w/index.php?oldid=14169246
[2384]: https://zh.wikisource.org/w/index.php?oldid=14169246
[2386]: https://zh.wikisource.org/w/index.php?oldid=14169248
[2387]: https://zh.wikisource.org/w/index.php?oldid=14169248
[2396]: https://zh.wikisource.org/w/index.php?oldid=14169371
[2397]: https://zh.wikisource.org/w/index.php?oldid=14169375
[2403]: https://zh.wikisource.org/w/index.php?oldid=14169457
[2405]: https://zh.wikisource.org/w/index.php?oldid=14153387
[2407]: https://zh.wikisource.org/w/index.php?oldid=763303
[2427]: https://zh.wikisource.org/w/index.php?oldid=14167755
[2434]: https://zh.wikisource.org/w/index.php?oldid=14167774
[2446]: https://zh.wikisource.org/w/index.php?oldid=14167803
[2449]: https://zh.wikisource.org/w/index.php?oldid=14167809
[2451]: https://zh.wikisource.org/w/index.php?oldid=2174762
[2452]: https://zh.wikisource.org/w/index.php?oldid=14167809
[2455]: https://zh.wikisource.org/w/index.php?oldid=14167828
[2457]: https://zh.wikisource.org/w/index.php?oldid=14167834
[2460]: https://zh.wikisource.org/w/index.php?oldid=2432546
[2461]: https://zh.wikisource.org/w/index.php?oldid=2432546
[2462]: https://zh.wikisource.org/w/index.php?title=周書/卷48&oldid=2432546
[2486]: https://zh.wikisource.org/w/index.php?oldid=803179
[2489]: https://zh.wikisource.org/w/index.php?oldid=14175058
[2492]: https://zh.wikisource.org/w/index.php?oldid=14175065
[2495]: https://zh.wikisource.org/w/index.php?oldid=14175079
[2497]: https://zh.wikisource.org/w/index.php?oldid=803203
[2499]: https://zh.wikisource.org/w/index.php?oldid=2310031
[2502]: https://zh.wikisource.org/w/index.php?oldid=14175153
[2504]: https://zh.wikisource.org/w/index.php?oldid=14175165
[2506]: https://zh.wikisource.org/w/index.php?oldid=14175174
[2507]: https://zh.wikisource.org/w/index.php?oldid=14175182
[2508]: https://zh.wikisource.org/w/index.php?oldid=14175182
[2510]: https://zh.wikisource.org/w/index.php?oldid=14175192
[2511]: https://zh.wikisource.org/w/index.php?oldid=14175192
[2512]: https://zh.wikisource.org/w/index.php?oldid=14175202
[2514]: https://zh.wikisource.org/w/index.php?oldid=14175350
[2518]: https://github.com/kanripo/KR1e0004/blob/685a6ddca22d98535cac38038afdff7308273d23/KR1e0004_030.txt#L776-L776
[2519]: https://zh.wikisource.org/w/index.php?title=史記/卷013&oldid=2606991
[2521]: https://zh.wikisource.org/w/index.php?title=史記/卷015&oldid=2607002
[2523]: https://zh.wikisource.org/w/index.php?title=史記/卷017&oldid=2607010
[2525]: https://zh.wikisource.org/w/index.php?title=史記/卷019&oldid=6359260
