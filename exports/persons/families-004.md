# 人物 JSON 索引

可重建匯出，涵蓋目前已標註資料，包含明示選用的暫定跨篇同指；原 ID、證據與判讀均保留。並非全部史料或完整覆核。

程式可讀取 [index.json](index.json)，再依各筆 `path` 取得人物資料。重新產生：`python3 scripts/export_person_bundles.py`。

出生排行與籍貫結構化欄位仍在逐篇回填；缺欄位不代表來源沒有此資訊。提及頻次依固定見證的獨立位置計算；原始錨點完整保留，同位置節引重出另列raw／duplicate與對應群組，不代表來源權威度。

已接合父系見 [家族組裝資料](../../registry/family-assemblies.json)。`assembled_identity.person_id` 是共用家族根的組裝 ID，`source_person_ids` 保留各篇候選；父子及同指證據可由記錄 ID 回查。缺代節點另有 `ancestor_person_id`、`generation_distance` 與空值中間世代；父親空值不表示它另成一族。

點選家族標題可展開或收起後代。`*` 表示缺名世代，不建立人物，也不表示不同缺名位置是同一人。表內只列家族根後的 ID 尾碼；根人物以「根」表示，完整 ID 保留於家族標題及 JSON。最多提及來源另列一欄，同數並列；提及次數不代表史料優先權。已完成格式遷移的舊 ID 與 JSON 入口已撤除；待身份覆核的來源候選仍分存。

尚未連入同族的人物見 [獨立人物索引](unconnected.md)。

## 可展開家族


[第1頁](README.md) · [第2頁](families-002.md) · [第3頁](families-003.md) · [第4頁](families-004.md)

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
| `根` | 伍奢 | [《史記・楚世家》][1582] | [JSON](zk0_g6b_nbq.json) |
| `A` | 伍尚 | [《史記・楚世家》][1582] | [JSON](zk0_g6b_nbq_A.json) |
| `B` | 伍胥 | [《史記・楚世家》][1582] | [JSON](zk0_g6b_nbq_B.json) |

</details>

<details><summary><code>zql_k3t_8ro</code> 先軫（重耳五士）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 先軫（重耳五士） | [《史記・晉世家》][1581] | [JSON](zql_k3t_8ro.json) |
| `A` | 先縠（右行將） | [《史記・晉世家》][1581] | [JSON](zql_k3t_8ro_A.json) |

</details>

<details><summary><code>zrx_2ip_d1p</code> 張負（陳丞相世家候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張負 | [《史記・陳丞相世家》][1598] | [JSON](zrx_2ip_d1p.json) |
| `*A` | 張氏女 | [《史記・陳丞相世家》][1598] | [JSON](zrx_2ip_d1p_%2AA.json) |
| `A` | 張仲 | [《史記・陳丞相世家》][1598] | [JSON](zrx_2ip_d1p_A.json) |

</details>

<details><summary><code>zuk_gqq_7g8</code> 趙昚（宋孝宗）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 趙昚（宋孝宗） | [《宋史・本紀第三十三 孝宗一》][1761]、[《宋史・本紀第三十六 光宗》][1762] | [JSON](zuk_gqq_7g8.json) |
| `A` | 趙惇（宋光宗） | [《宋史・本紀第三十六 光宗》][1762]、[《宋史・本紀第三十七 寧宗一》][1763]、[《宋史・后妃下》][1768] | [JSON](zuk_gqq_7g8_A.json) |
| `AA` | 趙擴（宋寧宗） | [《宋史・本紀第三十七 寧宗一》][1763] | [JSON](zuk_gqq_7g8_AA.json) |

</details>

<details><summary><code>zwr_jel_e3l</code> 齊宣公（田世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 齊宣公 | [《史記・田敬仲完世家》][1588] | [JSON](zwr_jel_e3l.json) |
| `A` | 康公貸 | [《史記・田敬仲完世家》][1588] | [JSON](zwr_jel_e3l_A.json) |

</details>

<details><summary><code>zyu_yrx_2pz</code> 宇文述（宇文化及父）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 宇文述（宇文化及父） | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][674]、[《隋書・列傳第50 序言 宇文化及 王充》][2056]、[《新唐書・高祖諸子》][2107] | [JSON](zyu_yrx_2pz.json) |
| `A` | 宇文化及（宇文述子） | [《陳書・皇后》][49]、[《隋書・列傳第50 序言 宇文化及 王充》][2056] | [JSON](zyu_yrx_2pz_A.json) |
| `B` | 宇文氏〔高祖宇文昭儀，元嘉母〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][674] | [JSON](zyu_yrx_2pz_B.json) |

</details>

<details><summary><code>zz1_0tr_xni</code> 夏侯詳（字叔業，夏侯亶父）（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 夏侯詳（字叔業，夏侯亶父） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][776] | [JSON](zz1_0tr_xni.json) |
| `A` | 夏侯亶（字世龍，夏侯詳長子） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][776] | [JSON](zz1_0tr_xni_A.json) |
| `AA` | 夏侯誼（夏侯亶子，襲豐城公） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][776] | [JSON](zz1_0tr_xni_AA.json) |
| `AB` | 夏侯損（夏侯誼弟） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][776] | [JSON](zz1_0tr_xni_AB.json) |
| `B` | 夏侯夔（字季龍，夏侯亶弟） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][777] | [JSON](zz1_0tr_xni_B.json) |
| `BA` | 夏侯撰（夏侯夔子，太僕卿） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][777] | [JSON](zz1_0tr_xni_BA.json) |
| `BB` | 夏侯譒（夏侯撰弟） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][777] | [JSON](zz1_0tr_xni_BB.json) |

</details>

[49]: https://zh.wikisource.org/w/index.php?oldid=2015446
[60]: https://zh.wikisource.org/w/index.php?oldid=1488472
[674]: https://zh.wikisource.org/w/index.php?oldid=2573897
[776]: https://zh.wikisource.org/w/index.php?oldid=1511902
[777]: https://zh.wikisource.org/w/index.php?oldid=1511902
[1581]: https://zh.wikisource.org/w/index.php?title=史記/卷039&oldid=2588534
[1582]: https://zh.wikisource.org/w/index.php?title=史記/卷040&oldid=8736796
[1588]: https://zh.wikisource.org/w/index.php?title=史記/卷046&oldid=2560838
[1598]: https://zh.wikisource.org/w/index.php?title=史記/卷056&oldid=1961615
[1761]: https://github.com/kanripo/KR2a0032/blob/144d5640186b8e519673e5603a18667e55b1f449/KR2a0032_033.txt
[1762]: https://github.com/kanripo/KR2a0032/blob/144d5640186b8e519673e5603a18667e55b1f449/KR2a0032_036.txt
[1763]: https://github.com/kanripo/KR2a0032/blob/144d5640186b8e519673e5603a18667e55b1f449/KR2a0032_037.txt
[1768]: https://github.com/kanripo/KR2a0032/blob/144d5640186b8e519673e5603a18667e55b1f449/KR2a0032_243.txt
[2056]: https://zh.wikisource.org/w/index.php?oldid=2180348
[2107]: https://zh.wikisource.org/w/index.php?oldid=2611199
