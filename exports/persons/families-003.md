# 人物 JSON 索引

可重建匯出，涵蓋目前已標註資料，包含明示選用的暫定跨篇同指；原 ID、證據與判讀均保留。並非全部史料或完整覆核。

程式可讀取 [index.json](index.json)，再依各筆 `path` 取得人物資料。重新產生：`python3 scripts/export_person_bundles.py`。

出生排行與籍貫結構化欄位仍在逐篇回填；缺欄位不代表來源沒有此資訊。提及頻次依固定見證的獨立位置計算；原始錨點完整保留，同位置節引重出另列raw／duplicate與對應群組，不代表來源權威度。

已接合父系見 [家族組裝資料](../../registry/family-assemblies.json)。`assembled_identity.person_id` 是共用家族根的組裝 ID，`source_person_ids` 保留各篇候選；父子及同指證據可由記錄 ID 回查。缺代節點另有 `ancestor_person_id`、`generation_distance` 與空值中間世代；父親空值不表示它另成一族。

點選家族標題可展開或收起後代。`*` 表示缺名世代，不建立人物，也不表示不同缺名位置是同一人。表內只列家族根後的 ID 尾碼；根人物以「根」表示，完整 ID 保留於家族標題及 JSON。最多提及來源另列一欄，同數並列；提及次數不代表史料優先權。已完成格式遷移的舊 ID 與 JSON 入口已撤除；待身份覆核的來源候選仍分存。

尚未連入同族的人物見 [獨立人物索引](unconnected.md)。

## 可展開家族


[第1頁](README.md) · [第2頁](families-002.md) · [第3頁](families-003.md) · [第4頁](families-004.md)

<details><summary><code>jqy_1fv_u7v</code> 后稷（40 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 后稷 | [《史記・周本紀》][1714] | [JSON](jqy_1fv_u7v.json) |
| `A` | 不窋 | [《史記・周本紀》][1714] | [JSON](jqy_1fv_u7v_A.json) |
| `AA` | 鞠 | [《史記・周本紀》][1714]、[《史記・三代世表》][2465] | [JSON](jqy_1fv_u7v_AA.json) |
| `AAA` | 公劉 | [《史記・周本紀》][1714] | [JSON](jqy_1fv_u7v_AAA.json) |
| `AAAA` | 慶節 | [《史記・周本紀》][1714]、[《史記・三代世表》][2465] | [JSON](jqy_1fv_u7v_AAAA.json) |
| `AAAAA` | 皇仆 | [《史記・周本紀》][1714]、[《史記・三代世表》][2465] | [JSON](jqy_1fv_u7v_AAAAA.json) |
| `AAAAAA` | 差弗 | [《史記・周本紀》][1714]、[《史記・三代世表》][2465] | [JSON](jqy_1fv_u7v_AAAAAA.json) |
| `AAAAAAA` | 毀隃 | [《史記・周本紀》][1714]、[《史記・三代世表》][2465] | [JSON](jqy_1fv_u7v_AAAAAAA.json) |
| `AAAAAAAA` | 公非 | [《史記・周本紀》][1714]、[《史記・三代世表》][2465] | [JSON](jqy_1fv_u7v_AAAAAAAA.json) |
| `AAAAAAAAA` | 高圉 | [《史記・周本紀》][1714]、[《史記・三代世表》][2465] | [JSON](jqy_1fv_u7v_AAAAAAAAA.json) |
| `AAAAAAAAAA` | 亞圉 | [《史記・周本紀》][1714]、[《史記・三代世表》][2465] | [JSON](jqy_1fv_u7v_AAAAAAAAAA.json) |
| `AAAAAAAAAAA` | 公叔祖類 | [《史記・周本紀》][1714]、[《史記・三代世表》][2465] | [JSON](jqy_1fv_u7v_AAAAAAAAAAA.json) |
| `AAAAAAAAAAAA` | 古公亶父 | [《史記・周本紀》][1714] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAA` | 仲雍 | [《史記・吳太伯世家》][1724] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAA` | 季簡 | [《史記・吳太伯世家》][1724] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAA` | 叔達 | [《史記・吳太伯世家》][1724] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAA` | 周章（吳君） | [《史記・吳太伯世家》][1724] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAA` | 熊遂 | [《史記・吳太伯世家》][1724] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAA` | 柯相 | [《史記・吳太伯世家》][1724] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAA` | 彊鳩夷 | [《史記・吳太伯世家》][1724] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAA` | 餘橋疑吾 | [《史記・吳太伯世家》][1724] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAA` | 柯盧 | [《史記・吳太伯世家》][1724] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAAA` | 周繇 | [《史記・吳太伯世家》][1724] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAAAA` | 屈羽 | [《史記・吳太伯世家》][1724] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAA` | 夷吾（吳君） | [《史記・吳太伯世家》][1724] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAAA` | 禽處 | [《史記・吳太伯世家》][1724] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAAAA` | 轉（吳君） | [《史記・吳太伯世家》][1724] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAAAAA` | 頗髙 | [《史記・吳太伯世家》][1724] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAAAAAA` | 句卑 | [《史記・吳太伯世家》][1724] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAAAAAAA` | 去齊 | [《史記・吳太伯世家》][1724] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAAAAAAAA` | 壽夢 | [《史記・吳太伯世家》][1724] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA` | 諸樊 | [《史記・吳太伯世家》][1724] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA` | 闔閭 | [《史記・吳太伯世家》][1724] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA` | 夫差 | [《史記・越王勾踐世家》][1734] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB` | 餘祭 | [《史記・吳太伯世家》][1724] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAC` | 餘眛 | [《史記・吳太伯世家》][1724] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAC.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA` | 僚（吳王） | [《史記・吳太伯世家》][1724] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD` | 季札 | [《史記・吳太伯世家》][1724] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD.json) |
| `AAAAAAAAAAAAB` | 太伯 | [《史記・吳太伯世家》][1724] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAB.json) |
| `AAAAAAAAAAAAC` | 虞仲 | [《史記・周本紀》][1714] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAC.json) |

</details>

<details><summary><code>jr4_rog_dnq</code> 孫纂〔孫楚子、孫統與孫綽父〕（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫纂〔孫楚子、孫統與孫綽父〕 | [《晉書・江統 孫楚》][430] | [JSON](jr4_rog_dnq.json) |
| `A` | 孫綽 | [《晉書・江統 孫楚》][431] | [JSON](jr4_rog_dnq_A.json) |
| `AA` | 孫嗣〔孫綽子、中軍參軍〕 | [《晉書・江統 孫楚》][431] | [JSON](jr4_rog_dnq_AA.json) |
| `B` | 孫統〔字承公、餘姚令〕 | [《晉書・江統 孫楚》][432] | [JSON](jr4_rog_dnq_B.json) |
| `BA` | 孫騰〔孫統子、廷尉〕 | [《晉書・江統 孫楚》][432] | [JSON](jr4_rog_dnq_BA.json) |

</details>

<details><summary><code>jru_oiq_x0q</code> 楚成王（鄭世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 楚成王 | [《史記・鄭世家》][1735] | [JSON](jru_oiq_x0q.json) |
| `A` | 商臣 | [《史記・鄭世家》][1735] | [JSON](jru_oiq_x0q_A.json) |

</details>

<details><summary><code>jss_82r_1ct</code> 陸萬載（陸慧曉祖，侍中）（11 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陸萬載（陸慧曉祖，侍中） | [《南齊書・王秀之 王慈 蔡約 陸慧曉 顧憲之 蕭惠基》][1156]、[《南齊書・王秀之 王慈 蔡約 陸慧曉 顧憲之 蕭惠基》][1157] | [JSON](jss_82r_1ct.json) |
| `A` | 陸子真（陸慧曉父，宋海陵太守） | [《南齊書・王秀之 王慈 蔡約 陸慧曉 顧憲之 蕭惠基》][1156] | [JSON](jss_82r_1ct_A.json) |
| `AA` | 陸慧曉（字叔明，陳書作惠曉） | [《南齊書・王秀之 王慈 蔡約 陸慧曉 顧憲之 蕭惠基》][1156] | [JSON](jss_82r_1ct_AA.json) |
| `AAA` | 陸任（梁御史中丞，陸繕父） | [《陳書・列傳第十七: 沈君理 王瑒 陸繕》][108]、[《南史・陸澄　陸慧曉　陸杲》][1442] | [JSON](jss_82r_1ct_AAA.json) |
| `AAAA` | 陸繕（字士繻，諡安子） | [《陳書・列傳第十七: 沈君理 王瑒 陸繕》][108] | [JSON](jss_82r_1ct_AAAA.json) |
| `AAAAA` | 陸辯惠（字敬仁，南史作辯慧） | [《陳書・列傳第十七: 沈君理 王瑒 陸繕》][108] | [JSON](jss_82r_1ct_AAAAA.json) |
| `AAAB` | 陸繕兄（陸見賢父，名未載） | — | [JSON](jss_82r_1ct_AAAB.json) |
| `AAABA` | 陸見賢（陸繕兄子，諡平子） | [《陳書・列傳第十七: 沈君理 王瑒 陸繕》][108] | [JSON](jss_82r_1ct_AAABA.json) |
| `AAB` | 陸倕 | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][888] | [JSON](jss_82r_1ct_AAB.json) |
| `AABA` | 陸纘（陸倕第四子） | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][888]、[《南史・陸澄　陸慧曉　陸杲》][1440] | [JSON](jss_82r_1ct_AABA.json) |
| `AABB` | 陸緬（南史陸倕傳「次緬」） | [《南史・陸澄　陸慧曉　陸杲》][1440] | [JSON](jss_82r_1ct_AABB.json) |

</details>

<details><summary><code>jx9_cov_qe0</code> 欒布（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 欒布 | [《史記・季布欒布列傳》][1793] | [JSON](jx9_cov_qe0.json) |
| `A` | 賁（欒布子） | [《史記・季布欒布列傳》][1793]、[《史記・惠景間侯者年表》][2471] | [JSON](jx9_cov_qe0_A.json) |

</details>

<details><summary><code>jyf_yg2_dqk</code> 沈劭之（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 沈劭之 | [《宋書・薛安都 沈文秀 崔道固》][2142] | [JSON](jyf_yg2_dqk.json) |
| `A` | 沈文秀 | [《南齊書・劉懷珍 李安民 王玄載》][1046] | [JSON](jyf_yg2_dqk_A.json) |

</details>

<details><summary><code>k08_xhu_k3k</code> 司馬晏〔晉吳王，陸雲所事〕（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 司馬晏〔晉吳王，陸雲所事〕 | [《晉書・陸機 陸雲》][412] | [JSON](k08_xhu_k3k.json) |
| `A` | 司馬祥 | [《晉書・武十三王 元四王 簡文三子》][551]、[《晉書・武十三王 元四王 簡文三子》][555] | [JSON](k08_xhu_k3k_A.json) |
| `B` | 司馬固 | [《晉書・武十三王 元四王 簡文三子》][551] | [JSON](k08_xhu_k3k_B.json) |
| `C` | 晉湣帝 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][501] | [JSON](k08_xhu_k3k_C.json) |
| `D` | 司馬衍〔吳王晏子、濟陰王〕 | [《晉書・武十三王 元四王 簡文三子》][551] | [JSON](k08_xhu_k3k_D.json) |

</details>

<details><summary><code>k2p_5ol_dwh</code> 蒙驁（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蒙驁 | [《史記・蒙恬列傳》][1781] | [JSON](k2p_5ol_dwh.json) |
| `A` | 蒙武 | [《史記・蒙恬列傳》][1781] | [JSON](k2p_5ol_dwh_A.json) |
| `AA` | 蒙恬 | [《史記・蒙恬列傳》][1781] | [JSON](k2p_5ol_dwh_AA.json) |
| `AB` | 蒙毅 | [《史記・蒙恬列傳》][1781] | [JSON](k2p_5ol_dwh_AB.json) |

</details>

<details><summary><code>k5z_d58_n7p</code> 熊元（楚考烈王）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 熊元（楚考烈王） | [《史記・春申君列傳》][1771] | [JSON](k5z_d58_n7p.json) |
| `A` | 悍（楚幽王） | [《史記・春申君列傳》][1771] | [JSON](k5z_d58_n7p_A.json) |

</details>

<details><summary><code>k8y_b40_7i2</code> 陸駿（11 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陸駿 | [《三國志・陸遜傳》][1669] | [JSON](k8y_b40_7i2.json) |
| `A` | 陸遜 | [《三國志・陸遜傳》][1669] | [JSON](k8y_b40_7i2_A.json) |
| `AA` | 陸延 | [《三國志・陸遜傳》][1669] | [JSON](k8y_b40_7i2_AA.json) |
| `AB` | 陸抗〔字幼節〕 | [《三國志・陸遜傳》][1668] | [JSON](k8y_b40_7i2_AB.json) |
| `ABA` | 陸景 | [《三國志・陸遜傳》][1668] | [JSON](k8y_b40_7i2_ABA.json) |
| `ABB` | 陸晏 | [《三國志・陸遜傳》][1668] | [JSON](k8y_b40_7i2_ABB.json) |
| `ABC` | 陸玄 | [《三國志・陸遜傳》][1668] | [JSON](k8y_b40_7i2_ABC.json) |
| `ABD` | 陸雲 | [《晉書・陸機 陸雲》][412] | [JSON](k8y_b40_7i2_ABD.json) |
| `ABE` | 陸機 | [《晉書・陸機 陸雲》][410] | [JSON](k8y_b40_7i2_ABE.json) |
| `ABEA` | 陸夏〔陸機子〕 | [《晉書・陸機 陸雲》][410] | [JSON](k8y_b40_7i2_ABEA.json) |
| `ABEB` | 陸蔚〔陸機子〕 | [《晉書・陸機 陸雲》][410] | [JSON](k8y_b40_7i2_ABEB.json) |

</details>

<details><summary><code>kby_3az_44u</code> 盧承泰（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 盧承泰 | [《舊唐書・列傳第三十一: 崔敦禮 盧承慶 劉祥道 李敬玄 李義琰 孫處約 樂彥瑋 趙仁本》][796] | [JSON](kby_3az_44u.json) |
| `A` | 盧齊卿 | [《舊唐書・列傳第三十一: 崔敦禮 盧承慶 劉祥道 李敬玄 李義琰 孫處約 樂彥瑋 趙仁本》][796] | [JSON](kby_3az_44u_A.json) |

</details>

<details><summary><code>kfj_bhr_cdz</code> 祖甲（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 祖甲 | [《史記・殷本紀》][1713] | [JSON](kfj_bhr_cdz.json) |
| `A` | 廩辛 | [《史記・殷本紀》][1713]、[《史記・三代世表》][2465] | [JSON](kfj_bhr_cdz_A.json) |

</details>

<details><summary><code>km0_joi_0ag</code> 孫羌（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫羌 | [《三國志・宗室傳》][1595] | [JSON](km0_joi_0ag.json) |
| `A` | 孫賁 | [《三國志・宗室傳》][1595] | [JSON](km0_joi_0ag_A.json) |
| `AA` | 孫鄰 | [《三國志・宗室傳》][1595] | [JSON](km0_joi_0ag_AA.json) |
| `AAA` | 孫苗 | [《三國志・宗室傳》][1595] | [JSON](km0_joi_0ag_AAA.json) |
| `AAB` | 孫述〔吳將〕 | [《晉書・山濤 王戎 郭舒 樂廣》][371]、[《三國志・宗室傳》][1595] | [JSON](km0_joi_0ag_AAB.json) |
| `AB` | 孫氏〔孫賁女、曹彰妻〕 | [《三國志・朱治朱然呂範朱桓傳》][1655] | [JSON](km0_joi_0ag_AB.json) |

</details>

<details><summary><code>kno_b60_igh</code> 潘芘〔潘岳父、琅邪內史〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 潘芘〔潘岳父、琅邪內史〕 | [《晉書・夏侯湛 潘岳 張載》][417] | [JSON](kno_b60_igh.json) |
| `A` | 潘岳 | [《晉書・夏侯湛 潘岳 張載》][417] | [JSON](kno_b60_igh_A.json) |

</details>

<details><summary><code>knq_g7g_08e</code> 獨孤羅辰（20 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 獨孤羅辰 | [《全唐文・卷393》][1517] | [JSON](knq_g7g_08e.json) |
| `A` | 獨孤萬齡 | [《全唐文・卷393》][1517] | [JSON](knq_g7g_08e_A.json) |
| `AA` | 獨孤稽 | [《全唐文・卷393》][1517] | [JSON](knq_g7g_08e_AA.json) |
| `AAA` | 獨孤歸 | [《全唐文・卷393》][1517] | [JSON](knq_g7g_08e_AAA.json) |
| `AAAA` | 獨孤冀 | [《全唐文・卷393》][1517]、[新唐書卷75下宰相世系表（選列）][2489] | [JSON](knq_g7g_08e_AAAA.json) |
| `AAAAA` | 獨孤永業 | [《全唐文・卷393》][1517]、[新唐書卷75下宰相世系表（選列）][2489] | [JSON](knq_g7g_08e_AAAAA.json) |
| `AAAAAA` | 獨孤子佳 | [《全唐文・卷393》][1517]、[新唐書卷75下宰相世系表（選列）][2489] | [JSON](knq_g7g_08e_AAAAAA.json) |
| `AAAAAAA` | 獨孤義順 | [《全唐文・卷393》][1517]、[新唐書卷75下宰相世系表（選列）][2489] | [JSON](knq_g7g_08e_AAAAAAA.json) |
| `AAAAAAAA` | 獨孤元慶 | [《全唐文・卷393》][1517]、[《全唐文・卷409》][1519]、[新唐書卷75下宰相世系表（選列）][2489] | [JSON](knq_g7g_08e_AAAAAAAA.json) |
| `AAAAAAAAA` | 獨孤思陳 | [《全唐文・卷393》][1517]、[《全唐文・卷409》][1519] | [JSON](knq_g7g_08e_AAAAAAAAA.json) |
| `AAAAAAAAAA` | 獨孤通理 | [《全唐文・卷393》][1517] | [JSON](knq_g7g_08e_AAAAAAAAAA.json) |
| `AAAAAAAAAAA` | 獨孤汜 | [《全唐文・卷393》][1517]、[《全唐文・卷409》][1519]、[《新唐書・姚獨孤顧韋段呂許薛李》][2355]、[新唐書卷75下宰相世系表（選列）][2489] | [JSON](knq_g7g_08e_AAAAAAAAAAA.json) |
| `AAAAAAAAAAB` | 獨孤巨 | [《全唐文・卷393》][1517]、[新唐書卷75下宰相世系表（選列）][2489] | [JSON](knq_g7g_08e_AAAAAAAAAAB.json) |
| `AAAAAAAAAAC` | 獨孤及 | [《新唐書・姚獨孤顧韋段呂許薛李》][2355] | [JSON](knq_g7g_08e_AAAAAAAAAAC.json) |
| `AAAAAAAAAACA` | 獨孤朗 | [《新唐書・姚獨孤顧韋段呂許薛李》][2355] | [JSON](knq_g7g_08e_AAAAAAAAAACA.json) |
| `AAAAAAAAAACB` | 獨孤郁 | [《新唐書・姚獨孤顧韋段呂許薛李》][2355] | [JSON](knq_g7g_08e_AAAAAAAAAACB.json) |
| `AAAAAAAAAACBA` | 獨孤庠 | [《全唐文・卷565》][1521]、[《新唐書・姚獨孤顧韋段呂許薛李》][2355]、[新唐書卷75下宰相世系表（選列）][2489] | [JSON](knq_g7g_08e_AAAAAAAAAACBA.json) |
| `AAAAAAAAAACBB` | 獨孤氏〔郁長子〕 | [《全唐文・卷565》][1521] | [JSON](knq_g7g_08e_AAAAAAAAAACBB.json) |
| `AAAAAAAAAACBC` | 獨孤氏〔郁女〕 | [《全唐文・卷565》][1521] | [JSON](knq_g7g_08e_AAAAAAAAAACBC.json) |
| `AAAAAAAAAAD` | 獨孤正 | [《全唐文・卷393》][1517]、[新唐書卷75下宰相世系表（選列）][2489] | [JSON](knq_g7g_08e_AAAAAAAAAAD.json) |

</details>

<details><summary><code>kok_m7n_tux</code> 陳敏（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陳敏 | [《晉書・周處 周訪》][454] | [JSON](kok_m7n_tux.json) |
| `A` | 陳景 | [《晉書・應詹 甘卓 卞壼 劉超 鍾雅》][612] | [JSON](kok_m7n_tux_A.json) |

</details>

<details><summary><code>koy_6jg_gcc</code> 周勃（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 周勃 | [《史記・絳侯周勃世家》][1750] | [JSON](koy_6jg_gcc.json) |
| `A` | 勝之 | [《史記・絳侯周勃世家》][1750] | [JSON](koy_6jg_gcc_A.json) |
| `B` | 堅 | [《史記・絳侯周勃世家》][1750] | [JSON](koy_6jg_gcc_B.json) |
| `BA` | 建德 | [《史記・絳侯周勃世家》][1750] | [JSON](koy_6jg_gcc_BA.json) |
| `C` | 周亞夫 | [《史記・絳侯周勃世家》][1750] | [JSON](koy_6jg_gcc_C.json) |
| `CA` | 亞夫子 | [《史記・絳侯周勃世家》][1750] | [JSON](koy_6jg_gcc_CA.json) |

</details>

<details><summary><code>ks4_7z0_n17</code> 吳祺（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 吳祺 | [《三國志・妃嬪傳》][1590] | [JSON](ks4_7z0_n17.json) |
| `A` | 吳纂 | [《三國志・妃嬪傳》][1590] | [JSON](ks4_7z0_n17_A.json) |

</details>

<details><summary><code>kt3_nto_6zk</code> 盧九〔吳書載琅邪王夫人父名〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 盧九〔吳書載琅邪王夫人父名〕 | [《三國志・妃嬪傳》][1585] | [JSON](kt3_nto_6zk.json) |
| `A` | 王氏〔琅邪、孫和母〕 | [《三國志・吳主五子傳》][1674] | [JSON](kt3_nto_6zk_A.json) |

</details>

<details><summary><code>kt8_3kv_44r</code> 頑（衛昭伯）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 頑（衛昭伯） | [《史記・衛康叔世家》][1730] | [JSON](kt8_3kv_44r.json) |
| `A` | 申（衛戴公） | [《史記・衛康叔世家》][1730] | [JSON](kt8_3kv_44r_A.json) |

</details>

<details><summary><code>ktk_wbg_wnm</code> 鄧公（袁盎鼂錯列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 鄧公 | [《史記・袁盎鼂錯列傳》][1794] | [JSON](ktk_wbg_wnm.json) |
| `A` | 章（鄧公子） | [《史記・袁盎鼂錯列傳》][1794] | [JSON](ktk_wbg_wnm_A.json) |

</details>

<details><summary><code>ktl_ffa_08j</code> 楊怡（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 楊怡 | [《全唐文・卷654》][1522] | [JSON](ktl_ffa_08j.json) |
| `A` | 楊氏〔杜甫妻〕 | [《全唐文・卷654》][1522] | [JSON](ktl_ffa_08j_A.json) |

</details>

<details><summary><code>kva_4gj_0ry</code> 劉宗之（16 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉宗之 | [《魏書・劉藻 傅永 傅竪眼 李神》][2284] | [JSON](kva_4gj_0ry.json) |
| `A` | 劉藻（北魏秦州刺史） | [《魏書・劉藻 傅永 傅竪眼 李神》][2284] | [JSON](kva_4gj_0ry_A.json) |
| `AA` | 劉紹珍 | [《魏書・劉藻 傅永 傅竪眼 李神》][2284] | [JSON](kva_4gj_0ry_AA.json) |
| `AAA` | 劉洪業 | [《魏書・劉藻 傅永 傅竪眼 李神》][2284] | [JSON](kva_4gj_0ry_AAA.json) |
| `AB` | 劉矜 | [《大唐故秘書少監劉府君墓志銘並序・節錄》][150] | [JSON](kva_4gj_0ry_AB.json) |
| `ABA` | 劉會〔濮陽太守〕 | [《大唐故秘書少監劉府君墓志銘並序・節錄》][150] | [JSON](kva_4gj_0ry_ABA.json) |
| `ABAA` | 劉林甫 | [《舊唐書・列傳第七十五: 張鎰 劉從一 蕭復 柳渾》][814] | [JSON](kva_4gj_0ry_ABAA.json) |
| `ABAAA` | 劉祥道 | [《舊唐書・列傳第七十五: 張鎰 劉從一 蕭復 柳渾》][814] | [JSON](kva_4gj_0ry_ABAAA.json) |
| `ABAAAA` | 劉景先 | [《舊唐書・列傳第三十一: 崔敦禮 盧承慶 劉祥道 李敬玄 李義琰 孫處約 樂彥瑋 趙仁本》][796] | [JSON](kva_4gj_0ry_ABAAAA.json) |
| `ABAAB` | 劉應道 | [《大唐故秘書少監劉府君墓志銘並序・節錄》][150]、[《大唐故聞喜縣主墓志・節錄》][151]、[《新唐書・杜正倫　崔知溫　高智周　郭正一　趙弘智　崔敦禮　楊弘禮　盧承慶　劉祥道　李敬玄　劉德威　孫處約　邢文偉》][2345] | [JSON](kva_4gj_0ry_ABAAB.json) |
| `ABAABA` | 劉令植 | [《舊唐書・列傳第七十五: 張鎰 劉從一 蕭復 柳渾》][814]、[《新唐書・杜正倫　崔知溫　高智周　郭正一　趙弘智　崔敦禮　楊弘禮　盧承慶　劉祥道　李敬玄　劉德威　孫處約　邢文偉》][2345] | [JSON](kva_4gj_0ry_ABAABA.json) |
| `ABAABAA` | 劉孺之 | [《舊唐書・列傳第七十五: 張鎰 劉從一 蕭復 柳渾》][814] | [JSON](kva_4gj_0ry_ABAABAA.json) |
| `ABAABAAA` | 劉從一 | [《舊唐書・列傳第七十五: 張鎰 劉從一 蕭復 柳渾》][814] | [JSON](kva_4gj_0ry_ABAABAAA.json) |
| `ABAABB` | 劉獻臣 | [《大唐故秘書少監劉府君墓志銘並序・節錄》][150] | [JSON](kva_4gj_0ry_ABAABB.json) |
| `ABAABC` | 劉廣業 | [《大唐故秘書少監劉府君墓志銘並序・節錄》][150] | [JSON](kva_4gj_0ry_ABAABC.json) |
| `ABAABD` | 劉友賢 | [《大唐故秘書少監劉府君墓志銘並序・節錄》][150] | [JSON](kva_4gj_0ry_ABAABD.json) |

</details>

<details><summary><code>kwx_czc_d4c</code> 乂〔王衍父，平北將軍〕（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 乂〔王衍父，平北將軍〕 | [《晉書・山濤 王戎 郭舒 樂廣》][371]、[《世說新語・識鑒》][1853] | [JSON](kwx_czc_d4c.json) |
| `A` | 王衍 | [《晉書・山濤 王戎 郭舒 樂廣》][371] | [JSON](kwx_czc_d4c_A.json) |
| `AA` | 王衍長女〔賈后為謐聘之〕 | [《晉書・愍懷太子》][404] | [JSON](kwx_czc_d4c_AA.json) |
| `AB` | 玄〔王衍子，字眉子〕 | [《晉書・山濤 王戎 郭舒 樂廣》][371]、[《世說新語・識鑒》][1854] | [JSON](kwx_czc_d4c_AB.json) |
| `AC` | 王衍幼子〔早喪，未名〕 | [《晉書・山濤 王戎 郭舒 樂廣》][371] | [JSON](kwx_czc_d4c_AC.json) |
| `AD` | 王氏〔字惠風、愍懷太子妃〕 | [《晉書・列女》][693]、[《晉書・列女》][692] | [JSON](kwx_czc_d4c_AD.json) |

</details>

<details><summary><code>l26_15v_yeo</code> 裴方明（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 裴方明 | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1983] | [JSON](l26_15v_yeo.json) |
| `A` | 裴肅之 | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1983]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1986]、[《宋書・氐胡》][2174] | [JSON](l26_15v_yeo_A.json) |

</details>

<details><summary><code>l3c_zg4_f7z</code> 宋襄公（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 宋襄公 | [《史記・宋微子世家》][1731] | [JSON](l3c_zg4_f7z.json) |
| `A` | 王臣（宋成公） | [《史記・宋微子世家》][1731] | [JSON](l3c_zg4_f7z_A.json) |
| `AA` | 杵臼（宋昭公） | [《史記・宋微子世家》][1731] | [JSON](l3c_zg4_f7z_AA.json) |

</details>

<details><summary><code>l8e_pxu_xre</code> 武公（趙世家趙君候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 武公 | [《史記・趙世家》][1736] | [JSON](l8e_pxu_xre.json) |
| `A` | 朝 | [《史記・趙世家》][1736] | [JSON](l8e_pxu_xre_A.json) |

</details>

<details><summary><code>l9e_fbr_36a</code> 倉（韓世家襄王候選）（9 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 倉 | [《史記・韓世家》][1738] | [JSON](l9e_fbr_36a.json) |
| `*A` | 韓王信（韓太尉） | [《史記・韓信盧綰列傳》][1786] | [JSON](l9e_fbr_36a_%2AA.json) |
| `*AA` | 韓王信太子未名 | [《史記・韓信盧綰列傳》][1786] | [JSON](l9e_fbr_36a_%2AAA.json) |
| `*AAA` | 韓嬰 | [《史記・韓信盧綰列傳》][1786] | [JSON](l9e_fbr_36a_%2AAAA.json) |
| `*AB` | 韓穨當 | [《史記・韓信盧綰列傳》][1786] | [JSON](l9e_fbr_36a_%2AAB.json) |
| `*AB*A` | 韓嫣 | [《史記・佞幸列傳》][1818] | [JSON](l9e_fbr_36a_%2AAB%2AA.json) |
| `*AB*B` | 韓說 | [《史記・東越列傳》][1807] | [JSON](l9e_fbr_36a_%2AAB%2AB.json) |
| `*AB*B*A` | 韓曾 | [《史記・韓信盧綰列傳》][1786] | [JSON](l9e_fbr_36a_%2AAB%2AB%2AA.json) |
| `*AB*BA` | 韓說子未名 | [《史記・韓信盧綰列傳》][1786] | [JSON](l9e_fbr_36a_%2AAB%2ABA.json) |

</details>

<details><summary><code>lc5_nwz_ikf</code> 襲之〔宣之繼者〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 襲之〔宣之繼者〕 | [《宋書・后妃》][1946] | [JSON](lc5_nwz_ikf.json) |
| `A` | 祖憐〔襲之子〕 | [《宋書・后妃》][1946] | [JSON](lc5_nwz_ikf_A.json) |

</details>

<details><summary><code>lc6_cup_v9c</code> 稱（魯孝公）（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 稱（魯孝公） | [《史記・魯周公世家》][1726] | [JSON](lc6_cup_v9c.json) |
| `A` | 弗湟（魯惠公） | [《史記・魯周公世家》][1726] | [JSON](lc6_cup_v9c_A.json) |
| `AA` | 魯隱公 | [《史記・魯周公世家》][1726] | [JSON](lc6_cup_v9c_AA.json) |
| `AB` | 魯桓公 | [《史記・魯周公世家》][1726] | [JSON](lc6_cup_v9c_AB.json) |
| `ABA` | 季友（成季） | [《史記・魯周公世家》][1726] | [JSON](lc6_cup_v9c_ABA.json) |

</details>

<details><summary><code>lca_ywj_jjx</code> 李遜（九真太守）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李遜（九真太守） | [《宋書・良吏》][2148] | [JSON](lca_ywj_jjx.json) |
| `A` | 李弈（李遜子） | [《宋書・良吏》][2147] | [JSON](lca_ywj_jjx_A.json) |
| `B` | 李脫（交州李遜子） | [《宋書・良吏》][2147] | [JSON](lca_ywj_jjx_B.json) |

</details>

<details><summary><code>lcc_msq_vdt</code> 露（曹靖公）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 露（曹靖公） | [《史記・管蔡世家》][1728] | [JSON](lcc_msq_vdt.json) |
| `A` | 伯陽（曹君） | [《史記・管蔡世家》][1728] | [JSON](lcc_msq_vdt_A.json) |

</details>

<details><summary><code>let_bbo_dbf</code> 山曜〔宛句令〕（10 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 山曜〔宛句令〕 | [《晉書・山濤 王戎 郭舒 樂廣》][367] | [JSON](let_bbo_dbf.json) |
| `A` | 山濤 | [《晉書・山濤 王戎 郭舒 樂廣》][367] | [JSON](let_bbo_dbf_A.json) |
| `AA` | 山該〔字伯倫〕 | [《晉書・山濤 王戎 郭舒 樂廣》][367] | [JSON](let_bbo_dbf_AA.json) |
| `AAA` | 山瑋〔字彥祖〕 | [《晉書・山濤 王戎 郭舒 樂廣》][367] | [JSON](let_bbo_dbf_AAA.json) |
| `AAB` | 山世回 | [《晉書・山濤 王戎 郭舒 樂廣》][367] | [JSON](let_bbo_dbf_AAB.json) |
| `AB` | 山淳〔字子玄〕 | [《晉書・山濤 王戎 郭舒 樂廣》][367] | [JSON](let_bbo_dbf_AB.json) |
| `AC` | 山允〔字叔真〕 | [《晉書・山濤 王戎 郭舒 樂廣》][367] | [JSON](let_bbo_dbf_AC.json) |
| `AD` | 山謨〔字季長〕 | [《晉書・山濤 王戎 郭舒 樂廣》][367] | [JSON](let_bbo_dbf_AD.json) |
| `AE` | 山簡〔吊王衍幼子者〕 | [《晉書・山濤 王戎 郭舒 樂廣》][366] | [JSON](let_bbo_dbf_AE.json) |
| `AEA` | 山遐〔字彥林〕 | [《晉書・山濤 王戎 郭舒 樂廣》][368] | [JSON](let_bbo_dbf_AEA.json) |

</details>

<details><summary><code>lh2_c9g_7vs</code> 卓王孫（司馬相如列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 卓王孫 | [《史記・司馬相如列傳》][1810] | [JSON](lh2_c9g_7vs.json) |
| `A` | 文君 | [《史記・司馬相如列傳》][1810] | [JSON](lh2_c9g_7vs_A.json) |

</details>

<details><summary><code>li9_cmb_8ci</code> 滕公（本卷稱呼）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 滕公（本卷稱呼） | [《史記・樊酈滕灌列傳》][1788] | [JSON](li9_cmb_8ci.json) |
| `A` | 夏侯灶 | [《史記・樊酈滕灌列傳》][1788] | [JSON](li9_cmb_8ci_A.json) |
| `AA` | 夏侯賜 | [《史記・樊酈滕灌列傳》][1788] | [JSON](li9_cmb_8ci_AA.json) |
| `AAA` | 夏侯頗 | [《史記・樊酈滕灌列傳》][1788] | [JSON](li9_cmb_8ci_AAA.json) |

</details>

<details><summary><code>lig_lk5_s33</code> 蕭孝孫（蕭叡明父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蕭孝孫（蕭叡明父） | [《南齊書・孝義》][1209] | [JSON](lig_lk5_s33.json) |
| `A` | 蕭叡明（字景濟，南蘭陵人） | [《南齊書・孝義》][1209] | [JSON](lig_lk5_s33_A.json) |

</details>

<details><summary><code>liq_ch0_j1l</code> 侯文捍（南史作捍）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 侯文捍（南史作捍） | [《陳書・列傳第二: 杜僧明 周文育 侯安都》][81]、[《南史・杜僧明　周文育　侯瑱　侯安都　歐陽頠　黃法𣰰　淳于量　章昭達　吳明徹》][1470] | [JSON](liq_ch0_j1l.json) |
| `A` | 侯安都（字成師） | [《陳書・列傳第二: 杜僧明 周文育 侯安都》][81]、[《南史・杜僧明　周文育　侯瑱　侯安都　歐陽頠　黃法𣰰　淳于量　章昭達　吳明徹》][1470] | [JSON](liq_ch0_j1l_A.json) |

</details>

<details><summary><code>ll1_7jh_vr0</code> 鄭合（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 鄭合 | [《晉書・后妃下》][348] | [JSON](ll1_7jh_vr0.json) |
| `A` | 鄭愷 | [《晉書・后妃下》][348] | [JSON](ll1_7jh_vr0_A.json) |
| `AA` | 鄭阿春 | [《晉書・后妃下》][348] | [JSON](ll1_7jh_vr0_AA.json) |
| `AB` | 鄭氏（阿春妹，王褒妻） | [《晉書・后妃下》][348] | [JSON](ll1_7jh_vr0_AB.json) |
| `AC` | 鄭氏（阿春三妹，劉傭妻） | [《晉書・后妃下》][348] | [JSON](ll1_7jh_vr0_AC.json) |
| `AD` | 鄭氏（阿春幼妹，李氏妻） | [《晉書・后妃下》][348] | [JSON](ll1_7jh_vr0_AD.json) |

</details>

<details><summary><code>lmu_nbm_rzo</code> 燮（陳平公）（21 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 燮（陳平公） | [《史記・陳杞世家》][1729] | [JSON](lmu_nbm_rzo.json) |
| `A` | 圉（陳文公） | [《史記・陳杞世家》][1729] | [JSON](lmu_nbm_rzo_A.json) |
| `AA` | 佗（陳厲公） | [《史記・陳杞世家》][1729] | [JSON](lmu_nbm_rzo_AA.json) |
| `AAA` | 完（敬仲） | [《史記・田敬仲完世家》][1739] | [JSON](lmu_nbm_rzo_AAA.json) |
| `AAAA` | 稚孟夷 | [《史記・田敬仲完世家》][1739] | [JSON](lmu_nbm_rzo_AAAA.json) |
| `AAAAA` | 湣孟莊 | [《史記・田敬仲完世家》][1739] | [JSON](lmu_nbm_rzo_AAAAA.json) |
| `AAAAAA` | 田文子須無 | [《史記・田敬仲完世家》][1739] | [JSON](lmu_nbm_rzo_AAAAAA.json) |
| `AAAAAAA` | 田桓子無宇 | [《史記・田敬仲完世家》][1739] | [JSON](lmu_nbm_rzo_AAAAAAA.json) |
| `AAAAAAAA` | 武子開 | [《史記・田敬仲完世家》][1739] | [JSON](lmu_nbm_rzo_AAAAAAAA.json) |
| `AAAAAAAB` | 田釐子乞 | [《史記・田敬仲完世家》][1739] | [JSON](lmu_nbm_rzo_AAAAAAAB.json) |
| `AAAAAAABA` | 田常 | [《史記・田敬仲完世家》][1739] | [JSON](lmu_nbm_rzo_AAAAAAABA.json) |
| `AAAAAAABAA` | 田襄子盤 | [《史記・田敬仲完世家》][1739] | [JSON](lmu_nbm_rzo_AAAAAAABAA.json) |
| `AAAAAAABAAA` | 田莊子白 | [《史記・田敬仲完世家》][1739] | [JSON](lmu_nbm_rzo_AAAAAAABAAA.json) |
| `AAAAAAABAAAA` | 太公和 | [《史記・田敬仲完世家》][1739] | [JSON](lmu_nbm_rzo_AAAAAAABAAAA.json) |
| `AAAAAAABAAAAA` | 桓公午 | [《史記・扁鵲倉公列傳》][1798] | [JSON](lmu_nbm_rzo_AAAAAAABAAAAA.json) |
| `AAAAAAABAAAAAA` | 因齊 | [《史記・田敬仲完世家》][1739] | [JSON](lmu_nbm_rzo_AAAAAAABAAAAAA.json) |
| `AAAAAAABAAAAAAA` | 辟彊 | [《史記・田敬仲完世家》][1739]、[《史記・孟嘗君列傳》][1768] | [JSON](lmu_nbm_rzo_AAAAAAABAAAAAAA.json) |
| `AAAAAAABAAAAAAAA` | 齊湣王 | [《史記・孟嘗君列傳》][1768] | [JSON](lmu_nbm_rzo_AAAAAAABAAAAAAAA.json) |
| `AB` | 鮑（陳桓公） | [《史記・陳杞世家》][1729] | [JSON](lmu_nbm_rzo_AB.json) |
| `ABA` | 免（陳桓公太子） | [《史記・陳杞世家》][1729] | [JSON](lmu_nbm_rzo_ABA.json) |
| `ABB` | 躍（陳利公） | [《史記・陳杞世家》][1729] | [JSON](lmu_nbm_rzo_ABB.json) |

</details>

<details><summary><code>lpo_z63_vzb</code> 諸葛瑾（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 諸葛瑾 | [《三國志・張顧諸葛步傳》][1618] | [JSON](lpo_z63_vzb.json) |
| `A` | 諸葛氏〔諸葛瑾女、張承妻〕 | [《三國志・張顧諸葛步傳》][1612] | [JSON](lpo_z63_vzb_A.json) |
| `B` | 諸葛融 | [《三國志・張顧諸葛步傳》][1619] | [JSON](lpo_z63_vzb_B.json) |
| `C` | 諸葛恪 | [《三國志・諸葛滕二孫濮陽傳》][1703] | [JSON](lpo_z63_vzb_C.json) |
| `CA` | 諸葛建 | [《三國志・諸葛滕二孫濮陽傳》][1703] | [JSON](lpo_z63_vzb_CA.json) |
| `CB` | 諸葛竦（諸葛恪子、滕胤女婿） | [《三國志・諸葛滕二孫濮陽傳》][1703] | [JSON](lpo_z63_vzb_CB.json) |
| `CC` | 諸葛綽（諸葛恪長子，騎都尉） | [《三國志・諸葛滕二孫濮陽傳》][1703] | [JSON](lpo_z63_vzb_CC.json) |

</details>

<details><summary><code>lq1_g7a_qay</code> 解結〔和郁宣詔之副〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 解結〔和郁宣詔之副〕 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][498] | [JSON](lq1_g7a_qay.json) |
| `A` | 解氏〔解結女、未適裴氏〕 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][498] | [JSON](lq1_g7a_qay_A.json) |

</details>

<details><summary><code>lrg_cze_g1l</code> 蘇峻（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蘇峻 | [《晉書・溫嶠 郗鑒》][578]、[《晉書・庾亮》][634]、[《晉書・叛臣三》][709] | [JSON](lrg_cze_g1l.json) |
| `A` | 蘇碩 | [《晉書・叛臣三》][709] | [JSON](lrg_cze_g1l_A.json) |

</details>

<details><summary><code>lrq_cdc_wxj</code> 叡（王懿兄，字元德）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 叡（王懿兄，字元德） | [《宋書・趙倫之 王懿 張邵》][1961]、[《宋書・趙倫之 王懿 張邵》][1960] | [JSON](lrq_cdc_wxj.json) |
| `A` | 方回（元德子） | [《南史・王懿　到彥之　垣護之　張興世》][1393]、[《宋書・趙倫之 王懿 張邵》][1961]、[《宋書・趙倫之 王懿 張邵》][1960] | [JSON](lrq_cdc_wxj_A.json) |

</details>

<details><summary><code>lt4_hpv_4ku</code> 武成王（燕君）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 武成王（燕君） | [《史記・燕召公世家》][1727] | [JSON](lt4_hpv_4ku.json) |
| `A` | 孝王（燕君） | [《史記・燕召公世家》][1727] | [JSON](lt4_hpv_4ku_A.json) |
| `AA` | 燕王喜 | [《史記・燕召公世家》][1727] | [JSON](lt4_hpv_4ku_AA.json) |

</details>

<details><summary><code>lws_bqy_5uq</code> 孫宏〔孫楚父、南陽太守〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫宏〔孫楚父、南陽太守〕 | [《晉書・江統 孫楚》][430] | [JSON](lws_bqy_5uq.json) |
| `A` | 孫楚 | [《晉書・江統 孫楚》][430] | [JSON](lws_bqy_5uq_A.json) |

</details>

<details><summary><code>lxy_zsx_o2z</code> 崔參〔清河、溫嶠外祖〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 崔參〔清河、溫嶠外祖〕 | [《世說新語・尤悔》][1895] | [JSON](lxy_zsx_o2z.json) |
| `A` | 清河崔氏〔溫嶠母〕 | [《晉書・溫嶠 郗鑒》][578]、[《世說新語・尤悔》][1895] | [JSON](lxy_zsx_o2z_A.json) |

</details>

<details><summary><code>m0b_b5e_153</code> 田常（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 田常 | [《史記・齊太公世家》][1725] | [JSON](m0b_b5e_153.json) |
| `**A` | 田和 | [《史記・六國年表》][2467] | [JSON](m0b_b5e_153_%2A%2AA.json) |

</details>

<details><summary><code>m2s_dhe_1kk</code> 鍾曅（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 鍾曅 | [《晉書・應詹 甘卓 卞壼 劉超 鍾雅》][616] | [JSON](m2s_dhe_1kk.json) |
| `A` | 鍾雅〔本紀來源局部〕 | [《晉書・劉琨 祖逖》][520] | [JSON](m2s_dhe_1kk_A.json) |

</details>

<details><summary><code>m3u_w8n_d2k</code> 蕤〔東萊王，顒表所舉〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蕤〔東萊王，顒表所舉〕 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][473]、[《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][475]、[《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][478]、[《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][466] | [JSON](m3u_w8n_d2k.json) |
| `A` | 司馬遵〔東萊王蕤子、為成都王穎嗣〕 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][478] | [JSON](m3u_w8n_d2k_A.json) |

</details>

<details><summary><code>m47_vf8_hdq</code> 韓術（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 韓術 | [《新唐書・宰相世系三上》][2312] | [JSON](m47_vf8_hdq.json) |
| `A` | 韓純 | [《新唐書・宰相世系三上》][2312] | [JSON](m47_vf8_hdq_A.json) |
| `AA` | 韓暨 | [《三國志・桓二陳徐衞盧傳》][1550] | [JSON](m47_vf8_hdq_AA.json) |

</details>

<details><summary><code>m4d_lon_pyg</code> 王廣之（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王廣之 | [《南齊書・劉懷珍 李安民 王玄載》][1043] | [JSON](m4d_lon_pyg.json) |
| `A` | 王珍國（字德重） | [《梁書・王珍國 馬仙琕 張齊》][864] | [JSON](m4d_lon_pyg_A.json) |

</details>

<details><summary><code>m59_oif_ju9</code> 元顥〔楊侃傳〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 元顥〔楊侃傳〕 | [《魏書・楊播》][2277] | [JSON](m59_oif_ju9.json) |
| `A` | 冠受〔元顥子〕 | [《魏書・楊播》][2276] | [JSON](m59_oif_ju9_A.json) |

</details>

<details><summary><code>m5k_t3s_umk</code> 簫宏〔臨川王，楊舒墓誌〕（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 簫宏〔臨川王，楊舒墓誌〕 | [《梁書・太祖五王》][884] | [JSON](m5k_t3s_umk.json) |
| `A` | 蕭正德（字公和，臨賀王） | [《南史・梁宗室上》][1447] | [JSON](m5k_t3s_umk_A.json) |
| `B` | 蕭正立（字公山，建安侯） | [《梁書・太祖五王》][884] | [JSON](m5k_t3s_umk_B.json) |
| `BA` | 蕭賁（字世文，建安侯） | [《梁書・太祖五王》][884]、[《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][940] | [JSON](m5k_t3s_umk_BA.json) |

</details>

<details><summary><code>m6g_q90_4ks</code> 唐岳（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 唐岳 | [《唐儉墓誌・節錄》][161] | [JSON](m6g_q90_4ks.json) |
| `A` | 唐靈芝 | [《唐儉墓誌・節錄》][161] | [JSON](m6g_q90_4ks_A.json) |
| `AA` | 唐邕 | [《唐儉墓誌・節錄》][161]、[《舊唐書・列傳第八: 唐儉 長孫順德 劉弘基 殷嶠 劉政會 柴紹 武士彠》][753]、[《新唐書・屈突通　尉遲恭　張公謹　秦瓊　唐儉　段志玄》][2323] | [JSON](m6g_q90_4ks_AA.json) |
| `AAA` | 唐鑒 | [《唐儉墓誌・節錄》][161]、[《舊唐書・列傳第八: 唐儉 長孫順德 劉弘基 殷嶠 劉政會 柴紹 武士彠》][753]、[《新唐書・屈突通　尉遲恭　張公謹　秦瓊　唐儉　段志玄》][2323] | [JSON](m6g_q90_4ks_AAA.json) |
| `AAAA` | 唐儉 | [《舊唐書・列傳第八: 唐儉 長孫順德 劉弘基 殷嶠 劉政會 柴紹 武士彠》][753] | [JSON](m6g_q90_4ks_AAAA.json) |
| `AAAAA` | 唐義識 | [《舊唐書・列傳第八: 唐儉 長孫順德 劉弘基 殷嶠 劉政會 柴紹 武士彠》][753]、[《新唐書・諸帝公主》][2318] | [JSON](m6g_q90_4ks_AAAAA.json) |
| `AAAAB` | 唐觀 | [《舊唐書・列傳第八: 唐儉 長孫順德 劉弘基 殷嶠 劉政會 柴紹 武士彠》][753] | [JSON](m6g_q90_4ks_AAAAB.json) |

</details>

<details><summary><code>m83_vub_zec</code> 孔煒（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孔煒 | [《晉書・邵續 李矩 段匹磾 魏浚 郭默》][524] | [JSON](m83_vub_zec.json) |
| `A` | 孔氏〔孔煒女、蓋肫所略〕 | [《晉書・邵續 李矩 段匹磾 魏浚 郭默》][524] | [JSON](m83_vub_zec_A.json) |

</details>

<details><summary><code>m8d_pnd_ias</code> 惠侯（燕君）（10 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 惠侯（燕君） | [《史記・燕召公世家》][1727] | [JSON](m8d_pnd_ias.json) |
| `A` | 釐侯（燕君） | [《史記・燕召公世家》][1727] | [JSON](m8d_pnd_ias_A.json) |
| `AA` | 頃侯（燕君） | [《史記・燕召公世家》][1727] | [JSON](m8d_pnd_ias_AA.json) |
| `AAA` | 哀侯（燕君） | [《史記・燕召公世家》][1727] | [JSON](m8d_pnd_ias_AAA.json) |
| `AAAA` | 鄭侯（燕君） | [《史記・燕召公世家》][1727] | [JSON](m8d_pnd_ias_AAAA.json) |
| `AAAAA` | 繆侯（燕君） | [《史記・燕召公世家》][1727] | [JSON](m8d_pnd_ias_AAAAA.json) |
| `AAAAAA` | 宣侯（燕君） | [《史記・燕召公世家》][1727] | [JSON](m8d_pnd_ias_AAAAAA.json) |
| `AAAAAAA` | 桓侯（燕君） | [《史記・燕召公世家》][1727] | [JSON](m8d_pnd_ias_AAAAAAA.json) |
| `AAAAAAAA` | 燕莊公 | [《史記・齊太公世家》][1725]、[《史記・燕召公世家》][1727] | [JSON](m8d_pnd_ias_AAAAAAAA.json) |
| `AAAAAAAAA` | 襄公（燕君） | [《史記・燕召公世家》][1727] | [JSON](m8d_pnd_ias_AAAAAAAAA.json) |

</details>

<details><summary><code>m8n_ntm_79h</code> 盧植（24 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 盧植 | [《後漢書・吳延史盧趙列傳》][246] | [JSON](m8n_ntm_79h.json) |
| `A` | 盧毓 | [《三國志・桓二陳徐衞盧傳》][1550] | [JSON](m8n_ntm_79h_A.json) |
| `A*A` | 藩〔盧毓孫〕 | [《三國志・桓二陳徐衞盧傳》][1550] | [JSON](m8n_ntm_79h_A%2AA.json) |
| `AA` | 盧欽〔舉王衍者〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][382] | [JSON](m8n_ntm_79h_AA.json) |
| `AAA` | 盧浮 | [《三國志・桓二陳徐衞盧傳》][1550] | [JSON](m8n_ntm_79h_AAA.json) |
| `AB` | 盧珽 | [《三國志・桓二陳徐衞盧傳》][1550] | [JSON](m8n_ntm_79h_AB.json) |
| `ABA` | 皓〔盧珽子〕 | [《三國志・桓二陳徐衞盧傳》][1550] | [JSON](m8n_ntm_79h_ABA.json) |
| `ABB` | 盧志 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][384] | [JSON](m8n_ntm_79h_ABB.json) |
| `ABBA` | 盧諶 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][380] | [JSON](m8n_ntm_79h_ABBA.json) |
| `ABBA*A` | 盧嘏（盧循父） | [《晉書・叛臣三》][708]、[《宋書・孫處 蒯恩 劉鍾 虞丘進》][2035]、[《宋書・良吏》][2147] | [JSON](m8n_ntm_79h_ABBA%2AA.json) |
| `ABBA*AA` | 盧循 | [《宋書・良吏》][2147] | [JSON](m8n_ntm_79h_ABBA%2AAA.json) |
| `ABBAA` | 偃〔盧諶子〕 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2263]、[《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2264] | [JSON](m8n_ntm_79h_ABBAA.json) |
| `ABBAAA` | 邈〔偃子〕 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2263]、[《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2264]、[《魏書・盧玄》][2273] | [JSON](m8n_ntm_79h_ABBAAA.json) |
| `ABBAAAA` | 盧玄〔字子真〕 | [《魏書・盧玄》][2273] | [JSON](m8n_ntm_79h_ABBAAAA.json) |
| `ABBAAAAA` | 盧度世 | [《魏書・盧玄》][2272] | [JSON](m8n_ntm_79h_ABBAAAAA.json) |
| `ABBAAAAAA` | 盧淵 | [《魏書・盧玄》][2272] | [JSON](m8n_ntm_79h_ABBAAAAAA.json) |
| `ABBAAAAAAA` | 盧道亮 | [《魏書・刁雍 王慧龍 韓延之 袁式》][2268] | [JSON](m8n_ntm_79h_ABBAAAAAAA.json) |
| `ABBAAAAAAAA` | 盧思道 | [《隋書・列傳第22 盧思道 李孝貞 薛道衡》][2216] | [JSON](m8n_ntm_79h_ABBAAAAAAAA.json) |
| `ABBAAAAAAAAA` | 盧赤松 | [《舊唐書・列傳第三十一: 崔敦禮 盧承慶 劉祥道 李敬玄 李義琰 孫處約 樂彥瑋 趙仁本》][796]、[《隋書・列傳第22 盧思道 李孝貞 薛道衡》][2216]、[《新唐書・杜正倫　崔知溫　高智周　郭正一　趙弘智　崔敦禮　楊弘禮　盧承慶　劉祥道　李敬玄　劉德威　孫處約　邢文偉》][2346] | [JSON](m8n_ntm_79h_ABBAAAAAAAAA.json) |
| `ABBAAAAAAAAAA` | 盧承慶 | [《舊唐書・列傳第三十一: 崔敦禮 盧承慶 劉祥道 李敬玄 李義琰 孫處約 樂彥瑋 趙仁本》][796] | [JSON](m8n_ntm_79h_ABBAAAAAAAAAA.json) |
| `ABBAAAAAAB` | 盧道將 | [《北史・盧玄 盧柔 盧觀 盧同 盧誕》][29]、[《魏書・盧玄》][2272] | [JSON](m8n_ntm_79h_ABBAAAAAAB.json) |
| `ABBAAAAAAC` | 盧道舒 | [《魏書・盧玄》][2272] | [JSON](m8n_ntm_79h_ABBAAAAAAC.json) |
| `ABBB` | 盧謐〔盧志子〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][384] | [JSON](m8n_ntm_79h_ABBB.json) |
| `ABBC` | 盧詵〔盧志子〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][384] | [JSON](m8n_ntm_79h_ABBC.json) |

</details>

<details><summary><code>m9n_b6v_wo0</code> 梁孝王（本卷未名）（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 梁孝王（本卷未名） | [《史記・孝景本紀》][1721] | [JSON](m9n_b6v_wo0.json) |
| `A` | 明（梁孝王子） | [《史記・孝景本紀》][1721] | [JSON](m9n_b6v_wo0_A.json) |
| `B` | 彭離（梁孝王子） | [《史記・孝景本紀》][1721] | [JSON](m9n_b6v_wo0_B.json) |
| `C` | 定（梁孝王子） | [《史記・孝景本紀》][1721] | [JSON](m9n_b6v_wo0_C.json) |
| `D` | 不識（梁孝王子） | [《史記・孝景本紀》][1721] | [JSON](m9n_b6v_wo0_D.json) |

</details>

<details><summary><code>mad_l88_njl</code> 王珪之（撰《齊職儀》）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王珪之（撰《齊職儀》） | [《南齊書・文學》][1196] | [JSON](mad_l88_njl.json) |
| `A` | 王顥（王珪之子） | [《南齊書・文學》][1196]、[《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1380] | [JSON](mad_l88_njl_A.json) |

</details>

<details><summary><code>maz_aq2_t5g</code> 季勝（趙世家祖系候選）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 季勝 | [《史記・趙世家》][1736] | [JSON](maz_aq2_t5g.json) |
| `A` | 孟增 | [《史記・趙世家》][1736] | [JSON](maz_aq2_t5g_A.json) |
| `AA` | 衡父 | [《史記・趙世家》][1736] | [JSON](maz_aq2_t5g_AA.json) |
| `AAA` | 造父 | [《史記・趙世家》][1736] | [JSON](maz_aq2_t5g_AAA.json) |

</details>

<details><summary><code>mce_o3w_ao1</code> 于翻〔永超〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 于翻〔永超〕 | [《魏書・于栗磾》][2265] | [JSON](mce_o3w_ao1.json) |
| `A` | 于世衡 | [《魏書・于栗磾》][2265] | [JSON](mce_o3w_ao1_A.json) |

</details>

<details><summary><code>mfd_id2_bu3</code> 劉乂（脩武令）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉乂（脩武令） | [《劉媚子石墓誌・全文》][149] | [JSON](mfd_id2_bu3.json) |
| `A` | 劉璞（光祿勳、東昌男） | [《劉媚子磚墓誌・現可釋讀部分》][148]、[《劉媚子石墓誌・全文》][149] | [JSON](mfd_id2_bu3_A.json) |
| `AA` | 劉媚子（王建之妻） | [《劉媚子磚墓誌・現可釋讀部分》][148]、[《劉媚子石墓誌・全文》][149] | [JSON](mfd_id2_bu3_AA.json) |

</details>

<details><summary><code>mgg_1cx_qzf</code> 葛悌（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 葛悌 | [《晉書・郭璞 葛洪》][627] | [JSON](mgg_1cx_qzf.json) |
| `A` | 葛洪 | [《晉書・郭璞 葛洪》][627] | [JSON](mgg_1cx_qzf_A.json) |

</details>

<details><summary><code>mgh_3bh_rit</code> 周厲王（鄭世家候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 周厲王 | [《史記・鄭世家》][1735] | [JSON](mgh_3bh_rit.json) |
| `A` | 友 | [《史記・鄭世家》][1735] | [JSON](mgh_3bh_rit_A.json) |
| `AA` | 掘突 | [《史記・鄭世家》][1735] | [JSON](mgh_3bh_rit_AA.json) |

</details>

<details><summary><code>mgo_0pm_n6l</code> 柳軌〔晉吏部尚書〕（43 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 柳軌〔晉吏部尚書〕 | [《新唐書・宰相世系三上》][2311] | [JSON](mgo_0pm_n6l.json) |
| `A` | 柳景猷 | [《新唐書・宰相世系三上》][2311] | [JSON](mgo_0pm_n6l_A.json) |
| `AA` | 柳耆 | [《新唐書・宰相世系三上》][2311] | [JSON](mgo_0pm_n6l_AA.json) |
| `AB` | 柳純〔平陽太守不拜〕 | [《新唐書・宰相世系三上》][2311] | [JSON](mgo_0pm_n6l_AB.json) |
| `ABA` | 柳卓 | [《宋書・柳元景 顏師伯 沈慶之》][2122]、[《新唐書・宰相世系三上》][2311]、[《周書・列傳第34 蕭撝 蕭世怡 蕭圓肅 蕭大圜 宗懍 劉璠 柳霞》][2410] | [JSON](mgo_0pm_n6l_ABA.json) |
| `ABAA` | 柳恬 | [《宋書・柳元景 顏師伯 沈慶之》][2122]、[《新唐書・宰相世系三上》][2311]、[新唐書卷73上宰相世系表（選列）][2485] | [JSON](mgo_0pm_n6l_ABAA.json) |
| `ABAAA` | 柳憑 | [《南齊書・柳世隆 張瑰》][1037]、[《宋書・柳元景 顏師伯 沈慶之》][2122]、[新唐書卷73上宰相世系表（選列）][2485] | [JSON](mgo_0pm_n6l_ABAAA.json) |
| `ABAAAA` | 柳叔宗 | [《南齊書・柳世隆 張瑰》][1037]、[《南史・柳元景》][1419]、[新唐書卷73上宰相世系表（選列）][2485] | [JSON](mgo_0pm_n6l_ABAAAA.json) |
| `ABAAAAA` | 柳世隆 | [《梁書・柳惔 弟忱 席闡文 韋叡 族弟愛》][854]、[《南齊書・柳世隆 張瑰》][1037]、[《南史・柳元景》][1419] | [JSON](mgo_0pm_n6l_ABAAAAA.json) |
| `ABAAAAAA` | 柳惲（字文暢） | [《南史・柳元景》][1421] | [JSON](mgo_0pm_n6l_ABAAAAAA.json) |
| `ABAAAAAAA` | 柳偃（字彥遊） | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][869]、[《南史・柳元景》][1421] | [JSON](mgo_0pm_n6l_ABAAAAAAA.json) |
| `ABAAAAAAAA` | 柳敬言（陳宣帝皇后） | [《陳書・列傳第三十: 始興王叔陵 新安王伯固》][128] | [JSON](mgo_0pm_n6l_ABAAAAAAAA.json) |
| `ABAAAAAAAB` | 柳盼（柳敬言弟） | [《陳書・皇后》][73] | [JSON](mgo_0pm_n6l_ABAAAAAAAB.json) |
| `ABAAAAAB` | 柳悅 | [《南史・柳元景》][1419] | [JSON](mgo_0pm_n6l_ABAAAAAB.json) |
| `ABAAAAAC` | 柳惔 | [《梁書・柳惔 弟忱 席闡文 韋叡 族弟愛》][854] | [JSON](mgo_0pm_n6l_ABAAAAAC.json) |
| `ABAAAAACA` | 柳照 | [《梁書・柳惔 弟忱 席闡文 韋叡 族弟愛》][854]、[《南史・柳元景》][1419] | [JSON](mgo_0pm_n6l_ABAAAAACA.json) |
| `ABAAAAAD` | 柳忱 | [《梁書・柳惔 弟忱 席闡文 韋叡 族弟愛》][854] | [JSON](mgo_0pm_n6l_ABAAAAAD.json) |
| `ABAAAAADA` | 柳範 | [《梁書・柳惔 弟忱 席闡文 韋叡 族弟愛》][854] | [JSON](mgo_0pm_n6l_ABAAAAADA.json) |
| `ABAAAB` | 柳元景 | [《宋書・朱脩之 宗愨 王玄謨》][2119] | [JSON](mgo_0pm_n6l_ABAAAB.json) |
| `ABAAABA` | 柳慶宗 | [《宋書・柳元景 顏師伯 沈慶之》][2121] | [JSON](mgo_0pm_n6l_ABAAABA.json) |
| `ABAAABB` | 柳嗣宗 | [《宋書・柳元景 顏師伯 沈慶之》][2121] | [JSON](mgo_0pm_n6l_ABAAABB.json) |
| `ABAAABBA` | 柳纂〔柳嗣宗子〕 | [《宋書・柳元景 顏師伯 沈慶之》][2121] | [JSON](mgo_0pm_n6l_ABAAABBA.json) |
| `ABAAABC` | 柳紹宗 | [《宋書・柳元景 顏師伯 沈慶之》][2121] | [JSON](mgo_0pm_n6l_ABAAABC.json) |
| `ABAAABD` | 柳共宗 | [《宋書・柳元景 顏師伯 沈慶之》][2121] | [JSON](mgo_0pm_n6l_ABAAABD.json) |
| `ABAAABE` | 柳孝宗 | [《宋書・柳元景 顏師伯 沈慶之》][2121] | [JSON](mgo_0pm_n6l_ABAAABE.json) |
| `ABAAABF` | 柳文宗 | [《宋書・柳元景 顏師伯 沈慶之》][2121] | [JSON](mgo_0pm_n6l_ABAAABF.json) |
| `ABAAABG` | 柳仲宗 | [《宋書・柳元景 顏師伯 沈慶之》][2121] | [JSON](mgo_0pm_n6l_ABAAABG.json) |
| `ABAAABH` | 柳成宗 | [《宋書・柳元景 顏師伯 沈慶之》][2121] | [JSON](mgo_0pm_n6l_ABAAABH.json) |
| `ABAAABI` | 柳季宗 | [《宋書・柳元景 顏師伯 沈慶之》][2121] | [JSON](mgo_0pm_n6l_ABAAABI.json) |
| `ABAAABJ` | 柳承宗 | [《宋書・柳元景 顏師伯 沈慶之》][2121] | [JSON](mgo_0pm_n6l_ABAAABJ.json) |
| `ABAAAC` | 柳僧景（柳元景弟） | [《宋書・朱脩之 宗愨 王玄謨》][2119] | [JSON](mgo_0pm_n6l_ABAAAC.json) |
| `ABAAAD` | 柳叔珍（義陽內史） | [《南史・柳元景》][1420] | [JSON](mgo_0pm_n6l_ABAAAD.json) |
| `ABAAADA` | 柳慶遠（字文和） | [《梁書・王茂 曹景宗 柳慶遠》][851]、[《南史・柳元景》][1420] | [JSON](mgo_0pm_n6l_ABAAADA.json) |
| `ABAAADAA` | 柳津（字元舉） | [《南史・柳元景》][1420] | [JSON](mgo_0pm_n6l_ABAAADAA.json) |
| `ABAAADAAA` | 柳仲禮（司州刺史） | [《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][940]、[《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][942] | [JSON](mgo_0pm_n6l_ABAAADAAA.json) |
| `ABAAADAAB` | 柳敬禮（柳仲禮弟） | [《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][940] | [JSON](mgo_0pm_n6l_ABAAADAAB.json) |
| `ABAAADB` | 柳季遠 | [《北史・韓襃 趙肅 張軌 李彥 郭彥 梁昕 皇甫璠 辛慶之 王子直 杜杲 呂思禮 徐招 檀翥 孟信 宗懍 劉璠 柳遐》][49]、[《隋書・列傳第31 李諤 鮑宏 裴政 柳莊 源師 郎茂 高構 張虔威 榮毗 陸知命 房彥謙》][2226]、[《周書・列傳第34 蕭撝 蕭世怡 蕭圓肅 蕭大圜 宗懍 劉璠 柳霞》][2410] | [JSON](mgo_0pm_n6l_ABAAADB.json) |
| `ABAAADBA` | 柳遐 | [《北史・韓襃 趙肅 張軌 李彥 郭彥 梁昕 皇甫璠 辛慶之 王子直 杜杲 呂思禮 徐招 檀翥 孟信 宗懍 劉璠 柳遐》][49]、[《周書・列傳第34 蕭撝 蕭世怡 蕭圓肅 蕭大圜 宗懍 劉璠 柳霞》][2410] | [JSON](mgo_0pm_n6l_ABAAADBA.json) |
| `ABAAADBAA` | 柳莊〔字思敬〕 | [《北史・韓襃 趙肅 張軌 李彥 郭彥 梁昕 皇甫璠 辛慶之 王子直 杜杲 呂思禮 徐招 檀翥 孟信 宗懍 劉璠 柳遐》][49] | [JSON](mgo_0pm_n6l_ABAAADBAA.json) |
| `ABAAADBAB` | 柳靖 | [《北史・韓襃 趙肅 張軌 李彥 郭彥 梁昕 皇甫璠 辛慶之 王子直 杜杲 呂思禮 徐招 檀翥 孟信 宗懍 劉璠 柳遐》][49] | [JSON](mgo_0pm_n6l_ABAAADBAB.json) |
| `ABAB` | 柳輔〔卓子〕 | [《新唐書・宰相世系三上》][2311] | [JSON](mgo_0pm_n6l_ABAB.json) |
| `ABAC` | 柳傑〔卓子〕 | [《新唐書・宰相世系三上》][2311] | [JSON](mgo_0pm_n6l_ABAC.json) |
| `ABAD` | 柳奮〔卓子〕 | [《新唐書・宰相世系三上》][2311] | [JSON](mgo_0pm_n6l_ABAD.json) |

</details>

<details><summary><code>mgw_dol_v8g</code> 李義琛（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李義琛 | [《新唐書・長孫無忌　褚遂良　韓瑗　來濟　李義琰　上官儀》][2341] | [JSON](mgw_dol_v8g.json) |
| `A` | 李綰 | [《新唐書・長孫無忌　褚遂良　韓瑗　來濟　李義琰　上官儀》][2341] | [JSON](mgw_dol_v8g_A.json) |

</details>

<details><summary><code>mj8_5ic_4kk</code> 殷道鸞（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 殷道鸞 | [《宋書・謝晦》][1955]、[《宋書・謝晦》][1956] | [JSON](mj8_5ic_4kk.json) |
| `A` | 殷琰 | [《宋書・胡藩 劉康祖 垣護之 張興世》][2072] | [JSON](mj8_5ic_4kk_A.json) |

</details>

<details><summary><code>mnv_izb_7w3</code> 蕭景〔吳平侯〕（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蕭景〔吳平侯〕 | [《梁書・裴子野 顧協 徐摛 鮑泉》][920]、[《南史・梁宗室上》][1446] | [JSON](mnv_izb_7w3.json) |
| `A` | 蕭勸（字文肅） | [《南史・梁宗室上》][1446] | [JSON](mnv_izb_7w3_A.json) |
| `B` | 蕭勉（字文祗） | [《南史・梁宗室上》][1446] | [JSON](mnv_izb_7w3_B.json) |
| `C` | 蕭勃（曲江鄕侯） | [《陳書・列傳第十一: 王沖 王通 袁敬》][97]、[《南史・王誕　王華　王惠　王彧》][1359]、[《南史・梁宗室上》][1446] | [JSON](mnv_izb_7w3_C.json) |
| `D` | 蕭勱〔吳平侯〕 | [《南史・梁宗室上》][1446] | [JSON](mnv_izb_7w3_D.json) |

</details>

<details><summary><code>mo6_e25_hpq</code> 張允（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張允 | [《三國志・虞陸張駱陸吾朱傳》][1665] | [JSON](mo6_e25_hpq.json) |
| `A` | 張祗 | [《三國志・虞陸張駱陸吾朱傳》][1665] | [JSON](mo6_e25_hpq_A.json) |
| `B` | 張溫 | [《三國志・虞陸張駱陸吾朱傳》][1665] | [JSON](mo6_e25_hpq_B.json) |

</details>

<details><summary><code>mq9_7si_c7i</code> 愛新覺羅奕劻（慶親王）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 愛新覺羅奕劻（慶親王） | [《清史稿・卷25》][1497] | [JSON](mq9_7si_c7i.json) |
| `A` | 愛新覺羅載振（慶親王） | [《慶親王載振承襲冊頁・慶親王載振承襲冊頁》][1476] | [JSON](mq9_7si_c7i_A.json) |

</details>

<details><summary><code>mr2_8h9_bgl</code> 沈曇慶（徐州刺史，沈儼之父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 沈曇慶（徐州刺史，沈儼之父） | [《南齊書・高逸》][1207] | [JSON](mr2_8h9_bgl.json) |
| `A` | 沈儼之（字士恭） | [《南齊書・高逸》][1207] | [JSON](mr2_8h9_bgl_A.json) |

</details>

<details><summary><code>ms3_fa1_ps9</code> 田生（荊燕世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 田生 | [《史記・荊燕世家》][1744] | [JSON](ms3_fa1_ps9.json) |
| `A` | 田生子 | [《史記・荊燕世家》][1744] | [JSON](ms3_fa1_ps9_A.json) |

</details>

<details><summary><code>muq_yy8_8er</code> 寤生（鄭世家莊公候選）（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 寤生 | [《史記・鄭世家》][1735] | [JSON](muq_yy8_8er.json) |
| `A` | 忽 | [《史記・鄭世家》][1735] | [JSON](muq_yy8_8er_A.json) |
| `B` | 突 | [《史記・鄭世家》][1735] | [JSON](muq_yy8_8er_B.json) |
| `BA` | 鄭文公（重耳過國者） | [《史記・鄭世家》][1735] | [JSON](muq_yy8_8er_BA.json) |
| `BAA` | 蘭 | [《史記・鄭世家》][1735] | [JSON](muq_yy8_8er_BAA.json) |

</details>

<details><summary><code>muy_lgq_eek</code> 孫曆（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫曆 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][494] | [JSON](muy_lgq_eek.json) |
| `A` | 孫旂 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][494] | [JSON](muy_lgq_eek_A.json) |
| `AA` | 孫弼〔趙王倫黨、宣化闥被斬〕 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][494] | [JSON](muy_lgq_eek_AA.json) |
| `AB` | 孫回 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][494] | [JSON](muy_lgq_eek_AB.json) |

</details>

<details><summary><code>mwc_md4_l0g</code> 王含（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王含 | [《晉書・叛臣一》][702] | [JSON](mwc_md4_l0g.json) |
| `A` | 王應 | [《晉書・叛臣一》][702] | [JSON](mwc_md4_l0g_A.json) |
| `B` | 王瑜〔王含子、散騎常侍〕 | [《晉書・叛臣一》][702] | [JSON](mwc_md4_l0g_B.json) |

</details>

<details><summary><code>mx1_9wy_76l</code> 淳于伯（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 淳于伯 | [《晉書・劉隗 刁協 戴若思 周顗》][606] | [JSON](mx1_9wy_76l.json) |
| `A` | 淳于忠〔淳于伯子〕 | [《晉書・劉隗 刁協 戴若思 周顗》][606] | [JSON](mx1_9wy_76l_A.json) |

</details>

<details><summary><code>mxz_qw8_acd</code> 王揖（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王揖 | [《南史・王曇首》][1341]、[《南史・王曇首》][1345] | [JSON](mxz_qw8_acd.json) |
| `A` | 王筠 | [《梁書・王僧孺 張率 劉孝綽 王筠》][925]、[《梁書・王僧孺 張率 劉孝綽 王筠》][924] | [JSON](mxz_qw8_acd_A.json) |
| `AA` | 王祥（王筠子） | [《南史・王曇首》][1343]、[《南史・王曇首》][1342]、[《隋書・文學》][2233] | [JSON](mxz_qw8_acd_AA.json) |
| `AAA` | 王胄（字承基） | [《隋書・文學》][2233] | [JSON](mxz_qw8_acd_AAA.json) |

</details>

<details><summary><code>myp_54w_ksk</code> 明僧胤（明僧紹長兄，宋冀州刺史）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 明僧胤（明僧紹長兄，宋冀州刺史） | [《南齊書・高逸》][1207] | [JSON](myp_54w_ksk.json) |
| `A` | 明惠照（明僧胤子，巴州刺史） | [《南齊書・高逸》][1207]、[《南齊書・芮芮虜 河南 氐 羌》][1219] | [JSON](myp_54w_ksk_A.json) |

</details>

<details><summary><code>n0e_ty8_aqx</code> 郤晞〔郤詵父、尚書左丞〕（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 郤晞〔郤詵父、尚書左丞〕 | [《晉書・郤詵 阮种 華譚》][399] | [JSON](n0e_ty8_aqx.json) |
| `A` | 郤詵〔字廣基、雍州刺史〕 | [《晉書・郤詵 阮种 華譚》][399] | [JSON](n0e_ty8_aqx_A.json) |
| `AA` | 郤延登〔郤詵子、州別駕〕 | [《晉書・郤詵 阮种 華譚》][399] | [JSON](n0e_ty8_aqx_AA.json) |

</details>

<details><summary><code>n0i_g82_0n2</code> 蒯聵（衛莊公）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蒯聵（衛莊公） | [《史記・衛康叔世家》][1730] | [JSON](n0i_g82_0n2.json) |
| `A` | 輒（衛出公） | [《史記・衛康叔世家》][1730] | [JSON](n0i_g82_0n2_A.json) |
| `AA` | 出公子（衛黔所攻者未名） | [《史記・衛康叔世家》][1730] | [JSON](n0i_g82_0n2_AA.json) |

</details>

<details><summary><code>n2x_d8l_n0d</code> 嵇翰（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 嵇翰 | [《晉書・忠義》][675] | [JSON](n2x_d8l_n0d.json) |
| `*A` | 嵇曠 | [《晉書・忠義》][675] | [JSON](n2x_d8l_n0d_%2AA.json) |

</details>

<details><summary><code>n3u_6wg_kay</code> 隆（張次公父）（衛將軍驃騎列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 隆（張次公父） | [《史記・衛將軍驃騎列傳》][1804] | [JSON](n3u_6wg_kay.json) |
| `A` | 張次公 | [《史記・衛將軍驃騎列傳》][1804] | [JSON](n3u_6wg_kay_A.json) |

</details>

<details><summary><code>n4f_fqh_04q</code> 易王（燕君）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 易王（燕君） | [《史記・蘇秦列傳》][1762] | [JSON](n4f_fqh_04q.json) |
| `A` | 燕噲（本篇燕君） | [《史記・燕召公世家》][1727] | [JSON](n4f_fqh_04q_A.json) |

</details>

<details><summary><code>nbb_y6s_bfz</code> 明玩（明僧紹祖）（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 明玩（明僧紹祖） | [《南齊書・高逸》][1204]、[《南齊書・高逸》][1207] | [JSON](nbb_y6s_bfz.json) |
| `A` | 明略（明僧紹父） | [《南齊書・高逸》][1204]、[《南齊書・高逸》][1207] | [JSON](nbb_y6s_bfz_A.json) |
| `AA` | 明僧紹（字承烈，一字休烈） | [《南齊書・高逸》][1207] | [JSON](nbb_y6s_bfz_AA.json) |
| `AAA` | 明山賓（字孝若） | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][892] | [JSON](nbb_y6s_bfz_AAA.json) |
| `AAAA` | 明震（字興道，明山賓子） | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][892] | [JSON](nbb_y6s_bfz_AAAA.json) |
| `AAB` | 明元琳（南齊書明僧紹傳字仲璋） | [《南齊書・高逸》][1205]、[《南齊書・高逸》][1207] | [JSON](nbb_y6s_bfz_AAB.json) |
| `AAC` | 明仲璋（梁書明山賓傳之兄，南史與元琳並列） | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][892]、[《南史・劉瓛　明僧紹　庾易　劉虬》][1445] | [JSON](nbb_y6s_bfz_AAC.json) |

</details>

<details><summary><code>nek_dsn_nih</code> 康王（10 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 康王 | [《史記・周本紀》][1714] | [JSON](nek_dsn_nih.json) |
| `A` | 昭王 | [《史記・周本紀》][1714] | [JSON](nek_dsn_nih_A.json) |
| `AA` | 穆王 | [《史記・周本紀》][1714] | [JSON](nek_dsn_nih_AA.json) |
| `AAA` | 共王 | [《史記・周本紀》][1714] | [JSON](nek_dsn_nih_AAA.json) |
| `AAAA` | 懿王 | [《史記・周本紀》][1714] | [JSON](nek_dsn_nih_AAAA.json) |
| `AAAAA` | 夷王 | [《史記・周本紀》][1714] | [JSON](nek_dsn_nih_AAAAA.json) |
| `AAAAAA` | 厲王 | [《史記・周本紀》][1714] | [JSON](nek_dsn_nih_AAAAAA.json) |
| `AAAAAAA` | 宣王 | [《史記・周本紀》][1714] | [JSON](nek_dsn_nih_AAAAAAA.json) |
| `AAAAAAAA` | 幽王 | [《史記・周本紀》][1714] | [JSON](nek_dsn_nih_AAAAAAAA.json) |
| `AAAAAAAAA` | 平王 | [《史記・周本紀》][1714] | [JSON](nek_dsn_nih_AAAAAAAAA.json) |

</details>

<details><summary><code>nf1_c66_863</code> 楊季主（游俠列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 楊季主 | [《史記・游俠列傳》][1817] | [JSON](nf1_c66_863.json) |
| `A` | 楊季主子（未名縣掾） | [《史記・游俠列傳》][1817] | [JSON](nf1_c66_863_A.json) |

</details>

<details><summary><code>nfj_6w2_8mn</code> 增（魏世家景湣王候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 增 | [《史記・魏世家》][1737] | [JSON](nfj_6w2_8mn.json) |
| `A` | 假 | [《史記・魏世家》][1737] | [JSON](nfj_6w2_8mn_A.json) |

</details>

<details><summary><code>ngw_hmv_7k0</code> 蕭爰之（蕭景先祖）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蕭爰之（蕭景先祖） | [《南齊書・蕭景先 蕭赤斧 子穎冑》][1080] | [JSON](ngw_hmv_7k0.json) |
| `A` | 蕭敬宗（蕭景先父） | [《南齊書・蕭景先 蕭赤斧 子穎冑》][1080] | [JSON](ngw_hmv_7k0_A.json) |
| `AA` | 蕭景先（本名道先，齊中領軍） | [《南齊書・蕭景先 蕭赤斧 子穎冑》][1080] | [JSON](ngw_hmv_7k0_AA.json) |

</details>

<details><summary><code>nh5_xej_ohu</code> 陶濬〔徐陵督、孫皓將〕（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陶濬〔徐陵督、孫皓將〕 | [《三國志・三嗣主傳》][1572] | [JSON](nh5_xej_ohu.json) |
| `A` | 陶湮〔陶濬子、字恭之〕 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][440] | [JSON](nh5_xej_ohu_A.json) |
| `AA` | 陶馥〔陶湮子、於湖令〕 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][440] | [JSON](nh5_xej_ohu_AA.json) |

</details>

<details><summary><code>nhc_h7i_rdd</code> 愛新覺羅慶惠（克勤郡王）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 愛新覺羅慶惠（克勤郡王） | [《清史稿・卷216》][1501] | [JSON](nhc_h7i_rdd.json) |
| `A` | 愛新覺羅晉祺（克勤郡王） | [《清史稿・卷216》][1501] | [JSON](nhc_h7i_rdd_A.json) |
| `AA` | 愛新覺羅崧傑（克勤郡王） | [《清史稿・卷216》][1501] | [JSON](nhc_h7i_rdd_AA.json) |
| `AAA` | 愛新覺羅晏森（克勤郡王） | [《清史稿・卷216》][1501] | [JSON](nhc_h7i_rdd_AAA.json) |

</details>

<details><summary><code>njz_yar_gp4</code> 董鄂鄂硕（內大臣）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 董鄂鄂硕（內大臣） | [《清史稿・卷214》][1499] | [JSON](njz_yar_gp4.json) |
| `A` | 董鄂氏（清孝獻皇后） | [《清史稿・卷214》][1499] | [JSON](njz_yar_gp4_A.json) |

</details>

<details><summary><code>nk7_4nm_hyk</code> 愛新覺羅慶至（鄭親王）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 愛新覺羅慶至（鄭親王） | [《清史稿・卷215》][1500] | [JSON](nk7_4nm_hyk.json) |
| `A` | 愛新覺羅凱泰（鄭親王） | [《清史稿・卷215》][1500] | [JSON](nk7_4nm_hyk_A.json) |
| `AA` | 愛新覺羅昭煦（鄭親王） | [《清史稿・卷215》][1500] | [JSON](nk7_4nm_hyk_AA.json) |

</details>

<details><summary><code>nkd_lkj_t7g</code> 周榮（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 周榮 | [《後漢書・袁張韓周列傳》][239] | [JSON](nkd_lkj_t7g.json) |
| `A` | 周興〔後漢周榮子、周景父〕 | [《後漢書・袁張韓周列傳》][240] | [JSON](nkd_lkj_t7g_A.json) |

</details>

<details><summary><code>nl3_v2w_t8o</code> 劉建（謝萬北征將軍）（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉建（謝萬北征將軍） | [《晉書・謝尚 謝安》][665]、[《晉書・王恭 庾楷 劉牢之 殷仲堪 楊佺期》][672]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1984] | [JSON](nl3_v2w_t8o.json) |
| `A` | 劉牢之 | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1984] | [JSON](nl3_v2w_t8o_A.json) |
| `AA` | 劉敬宣 | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1984] | [JSON](nl3_v2w_t8o_AA.json) |
| `AAA` | 劉祖（南史作光祖） | [《南史・劉敬宣　劉懷肅　劉粹　孫處　蒯恩　向靖　劉鍾　虞丘進　孟懷玉　胡藩　劉康祖》][1288]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1978]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1980] | [JSON](nl3_v2w_t8o_AAA.json) |
| `AAB` | 劉敬宣女（受賜婚費，未名） | — | [JSON](nl3_v2w_t8o_AAB.json) |

</details>

<details><summary><code>nne_kwq_szg</code> 杜依藝（14 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 杜依藝 | [《舊唐書・文苑下》][819]、[《全唐文・卷654》][1522] | [JSON](nne_kwq_szg.json) |
| `A` | 杜審言 | [《新唐書・文藝上》][2359] | [JSON](nne_kwq_szg_A.json) |
| `AA` | 杜閑 | [《全唐文・卷360》][1516]、[《全唐文・卷654》][1522]、[《新唐書・文藝上》][2359] | [JSON](nne_kwq_szg_AA.json) |
| `AAA` | 杜甫 | [《全唐文・卷654》][1522] | [JSON](nne_kwq_szg_AAA.json) |
| `AAAA` | 杜宗武 | [《全唐文・卷654》][1522] | [JSON](nne_kwq_szg_AAAA.json) |
| `AAAAA` | 杜嗣業 | [《全唐文・卷654》][1522] | [JSON](nne_kwq_szg_AAAAA.json) |
| `AB` | 杜並 | [《全唐文・卷360》][1516]、[《新唐書・文藝上》][2359] | [JSON](nne_kwq_szg_AB.json) |
| `AC` | 杜專 | [《全唐文・卷360》][1516] | [JSON](nne_kwq_szg_AC.json) |
| `AD` | 杜登 | [《全唐文・卷360》][1516] | [JSON](nne_kwq_szg_AD.json) |
| `AE` | 杜氏〔魏上瑜妻〕 | [《全唐文・卷360》][1516] | [JSON](nne_kwq_szg_AE.json) |
| `AF` | 杜氏〔裴榮期妻〕 | [《全唐文・卷360》][1516] | [JSON](nne_kwq_szg_AF.json) |
| `AG` | 杜氏〔盧正均妻〕 | [《全唐文・卷360》][1516] | [JSON](nne_kwq_szg_AG.json) |
| `AH` | 杜氏〔王佑妻〕 | [《全唐文・卷360》][1516] | [JSON](nne_kwq_szg_AH.json) |
| `AI` | 杜氏〔賀撝妻〕 | [《全唐文・卷360》][1516] | [JSON](nne_kwq_szg_AI.json) |

</details>

<details><summary><code>nob_lzg_evx</code> 慎（周珌父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 慎（周珌父） | [《後漢書・孝獻帝紀》][226] | [JSON](nob_lzg_evx.json) |
| `A` | 周珌 | [《後漢書・孝獻帝紀》][226] | [JSON](nob_lzg_evx_A.json) |

</details>

<details><summary><code>nod_wy2_fzn</code> 鈕祜祿凌柱（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 鈕祜祿凌柱 | [《清史稿・卷214》][1499] | [JSON](nod_wy2_fzn.json) |
| `A` | 鈕祜祿氏（清孝聖憲皇后） | [《清史稿・卷214》][1499] | [JSON](nod_wy2_fzn_A.json) |

</details>

<details><summary><code>nq5_lpv_7bc</code> 愛新覺羅如松（信恪郡王）（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 愛新覺羅如松（信恪郡王） | [《清史稿・卷218》][1503] | [JSON](nq5_lpv_7bc.json) |
| `A` | 愛新覺羅淳穎（睿親王） | [《清史稿・卷218》][1503] | [JSON](nq5_lpv_7bc_A.json) |
| `AA` | 愛新覺羅寶恩（睿親王） | [《清史稿・卷218》][1503] | [JSON](nq5_lpv_7bc_AA.json) |
| `AB` | 愛新覺羅端恩（睿親王） | [《清史稿・卷218》][1503]、[《清史稿》卷162（宗支表格選錄）][2480] | [JSON](nq5_lpv_7bc_AB.json) |
| `ABA` | 愛新覺羅仁壽（睿親王） | [《清史稿・卷19》][1488]、[《清史稿・卷218》][1503] | [JSON](nq5_lpv_7bc_ABA.json) |
| `ABAA` | 愛新覺羅德長（睿親王） | [《清史稿・卷218》][1503] | [JSON](nq5_lpv_7bc_ABAA.json) |
| `ABAAA` | 愛新覺羅魁斌（睿親王） | [《清史稿・卷24》][1495]、[《清史稿・卷218》][1503] | [JSON](nq5_lpv_7bc_ABAAA.json) |

</details>

<details><summary><code>nrd_0cq_zyz</code> 趙奢（趙世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 趙奢 | [《史記・廉頗藺相如列傳》][1774] | [JSON](nrd_0cq_zyz.json) |
| `A` | 趙括 | [《史記・廉頗藺相如列傳》][1774] | [JSON](nrd_0cq_zyz_A.json) |

</details>

<details><summary><code>ns6_cve_54k</code> 愛新覺羅載瀅（貝勒）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 愛新覺羅載瀅（貝勒） | [《清史稿・卷221》][1508] | [JSON](ns6_cve_54k.json) |
| `A` | 愛新覺羅溥偉（恭親王） | [《清史稿・卷24》][1495]、[《清史稿・卷221》][1508] | [JSON](ns6_cve_54k_A.json) |

</details>

<details><summary><code>ns8_c2p_f80</code> 夏侯文寧（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 夏侯文寧 | [《三國志・諸夏侯曹傳》][1530] | [JSON](ns8_c2p_f80.json) |
| `A` | 令女 | [《三國志・諸夏侯曹傳》][1530] | [JSON](ns8_c2p_f80_A.json) |

</details>

<details><summary><code>nsp_6nq_wdq</code> 王神念（18 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王神念 | [《舊唐書・列傳第二十: 王珪 戴冑 岑文本 杜正倫》][776]、[《梁書・元法僧 元樹 元願達 王神念 楊華 羊侃 子鶤 羊鴉仁》][931]、[新唐書卷72中宰相世系表（選列）][2484] | [JSON](nsp_6nq_wdq.json) |
| `A` | 王僧辯 | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][899] | [JSON](nsp_6nq_wdq_A.json) |
| `AA` | 王僧辯女（杜龕妻） | [《南史・江子一　胡僧祐　徐文盛　陰子春　杜崱　王琳　張彪》][1468] | [JSON](nsp_6nq_wdq_AA.json) |
| `AB` | 王顗 | [《舊唐書・列傳第二十: 王珪 戴冑 岑文本 杜正倫》][776]、[新唐書卷72中宰相世系表（選列）][2484] | [JSON](nsp_6nq_wdq_AB.json) |
| `ABA` | 王珪 | [《舊唐書・列傳第二十: 王珪 戴冑 岑文本 杜正倫》][776] | [JSON](nsp_6nq_wdq_ABA.json) |
| `ABAA` | 王崇基 | [《舊唐書・列傳第二十: 王珪 戴冑 岑文本 杜正倫》][776] | [JSON](nsp_6nq_wdq_ABAA.json) |
| `ABAB` | 王敬直 | [《舊唐書・列傳第二十: 王珪 戴冑 岑文本 杜正倫》][776] | [JSON](nsp_6nq_wdq_ABAB.json) |
| `ABB` | 王珌 | [新唐書卷72中宰相世系表（選列）][2484] | [JSON](nsp_6nq_wdq_ABB.json) |
| `ABBA` | 王閔 | [新唐書卷72中宰相世系表（選列）][2484] | [JSON](nsp_6nq_wdq_ABBA.json) |
| `ABBAA` | 王思泰 | [新唐書卷72中宰相世系表（選列）][2484] | [JSON](nsp_6nq_wdq_ABBAA.json) |
| `ABBAAA` | 王美暢 | [《王美暢夫人長孫氏墓誌・節錄》][166]、[新唐書卷72中宰相世系表（選列）][2484] | [JSON](nsp_6nq_wdq_ABBAAA.json) |
| `ABBAAAA` | 王昕〔美暢子〕 | [《王美暢夫人長孫氏墓誌・節錄》][166]、[新唐書卷72中宰相世系表（選列）][2484] | [JSON](nsp_6nq_wdq_ABBAAAA.json) |
| `ABBAAAB` | 王警 | [新唐書卷72中宰相世系表（選列）][2484] | [JSON](nsp_6nq_wdq_ABBAAAB.json) |
| `ABBAAAC` | 王翼 | [新唐書卷72中宰相世系表（選列）][2484] | [JSON](nsp_6nq_wdq_ABBAAAC.json) |
| `ABBAAAD` | 王弼〔美暢子〕 | [新唐書卷72中宰相世系表（選列）][2484] | [JSON](nsp_6nq_wdq_ABBAAAD.json) |
| `ABBAAAE` | 王玢 | [新唐書卷72中宰相世系表（選列）][2484] | [JSON](nsp_6nq_wdq_ABBAAAE.json) |
| `ABBAAAF` | 王輝 | [新唐書卷72中宰相世系表（選列）][2484] | [JSON](nsp_6nq_wdq_ABBAAAF.json) |
| `B` | 王尊業 | [《梁書・元法僧 元樹 元願達 王神念 楊華 羊侃 子鶤 羊鴉仁》][931] | [JSON](nsp_6nq_wdq_B.json) |

</details>

<details><summary><code>nta_q3n_rhr</code> 愛新覺羅永錫（肅親王）（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 愛新覺羅永錫（肅親王） | [《清史稿・卷219》][1505] | [JSON](nta_q3n_rhr.json) |
| `A` | 愛新覺羅敬敏（肅親王） | [《清史稿・卷219》][1505] | [JSON](nta_q3n_rhr_A.json) |
| `AA` | 愛新覺羅華豐（肅親王） | [《清史稿・卷219》][1505] | [JSON](nta_q3n_rhr_AA.json) |
| `AAA` | 愛新覺羅隆懃（肅親王） | [《清史稿・卷219》][1505] | [JSON](nta_q3n_rhr_AAA.json) |
| `AAAA` | 愛新覺羅善耆（肅親王） | [《清史稿・卷219》][1505] | [JSON](nta_q3n_rhr_AAAA.json) |

</details>

<details><summary><code>ntv_ei7_aqh</code> 吳範（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 吳範 | [《三國志・吳範劉惇趙達傳》][1695] | [JSON](ntv_ei7_aqh.json) |
| `A` | 吳範長子〔未具名、先卒〕 | [《三國志・吳範劉惇趙達傳》][1695] | [JSON](ntv_ei7_aqh_A.json) |
| `B` | 吳範少子〔未具名、黃武五年尚幼〕 | [《三國志・吳範劉惇趙達傳》][1695] | [JSON](ntv_ei7_aqh_B.json) |

</details>

<details><summary><code>nuf_tb9_fjs</code> 竇嬰父（未名）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 竇嬰父（未名） | [《史記・魏其武安列傳》][1800] | [JSON](nuf_tb9_fjs.json) |
| `A` | 竇嬰 | [《史記・魏其武安列傳》][1800] | [JSON](nuf_tb9_fjs_A.json) |
| `AA` | 竇嬰子未名 | [《史記・魏其武安列傳》][1800] | [JSON](nuf_tb9_fjs_AA.json) |

</details>

<details><summary><code>nux_k6o_mxn</code> 卞粹〔中書令，顒遣襲乂者〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 卞粹〔中書令，顒遣襲乂者〕 | [《晉書・應詹 甘卓 卞壼 劉超 鍾雅》][610] | [JSON](nux_k6o_mxn.json) |
| `A` | 卞壼〔本紀來源局部〕 | [《晉書・應詹 甘卓 卞壼 劉超 鍾雅》][610] | [JSON](nux_k6o_mxn_A.json) |

</details>

<details><summary><code>nxl_qt6_cpl</code> 畢萬（魏世家候選）（9 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 畢萬 | [《史記・魏世家》][1737] | [JSON](nxl_qt6_cpl.json) |
| `A` | 魏武子 | [《史記・魏世家》][1737] | [JSON](nxl_qt6_cpl_A.json) |
| `AA` | 魏悼子 | [《史記・魏世家》][1737] | [JSON](nxl_qt6_cpl_AA.json) |
| `AAA` | 魏絳 | [《史記・魏世家》][1737] | [JSON](nxl_qt6_cpl_AAA.json) |
| `AAAA` | 魏嬴 | [《史記・魏世家》][1737] | [JSON](nxl_qt6_cpl_AAAA.json) |
| `AAAAA` | 魏獻子 | [《史記・魏世家》][1737] | [JSON](nxl_qt6_cpl_AAAAA.json) |
| `AAAAAA` | 魏侈 | [《史記・魏世家》][1737] | [JSON](nxl_qt6_cpl_AAAAAA.json) |
| `AAAAAA*A` | 魏桓子 | [《史記・魏世家》][1737] | [JSON](nxl_qt6_cpl_AAAAAA%2AA.json) |
| `AAAAAA*A*A` | 都 | [《史記・魏世家》][1737] | [JSON](nxl_qt6_cpl_AAAAAA%2AA%2AA.json) |

</details>

<details><summary><code>nye_x8g_zwl</code> 陳桓公鮑（田世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陳桓公鮑 | [《史記・田敬仲完世家》][1739] | [JSON](nye_x8g_zwl.json) |
| `A` | 陳莊公林 | [《史記・田敬仲完世家》][1739] | [JSON](nye_x8g_zwl_A.json) |

</details>

<details><summary><code>nyj_dya_hs8</code> 顯王（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 顯王 | [《史記・周本紀》][1714] | [JSON](nyj_dya_hs8.json) |
| `A` | 慎靚王 | [《史記・周本紀》][1714] | [JSON](nyj_dya_hs8_A.json) |
| `AA` | 周赧王 | [《史記・周本紀》][1714] | [JSON](nyj_dya_hs8_AA.json) |

</details>

<details><summary><code>o0l_em5_5v9</code> 吳芮（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 吳芮 | [《史記・高祖本紀》][1718] | [JSON](o0l_em5_5v9.json) |
| `A` | 臣（吳芮子） | [《史記・呂后本紀》][1719]、[《史記・黥布列傳》][1784]、[《史記・漢興以來諸侯王年表》][2469] | [JSON](o0l_em5_5v9_A.json) |
| `B` | 英布妻未名 | [《史記・黥布列傳》][1784] | [JSON](o0l_em5_5v9_B.json) |

</details>

<details><summary><code>o3g_zhu_12g</code> 豆盧楷（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 豆盧楷 | [《岐王府祭酒崔公豆盧夫人墓誌・節錄》][132] | [JSON](o3g_zhu_12g.json) |
| `A` | 豆盧玄儼 | [《岐王府祭酒崔公豆盧夫人墓誌・節錄》][132] | [JSON](o3g_zhu_12g_A.json) |
| `AA` | 豆盧志靜 | [《岐王府祭酒崔公豆盧夫人墓誌・節錄》][132] | [JSON](o3g_zhu_12g_AA.json) |
| `AAA` | 豆盧氏〔岐王府祭酒崔公妻〕 | [《岐王府祭酒崔公豆盧夫人墓誌・節錄》][132] | [JSON](o3g_zhu_12g_AAA.json) |

</details>

<details><summary><code>o6l_jg2_mom</code> 豆盧願（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 豆盧願 | [《舊唐書・列傳第一百二十七: 崔慎由 崔珙 盧鈞 裴休 楊收 韋保衡 路巖 夏侯孜 劉瞻 劉瑑 曹確 畢諴 杜審權 劉鄴 豆盧瑑》][816] | [JSON](o6l_jg2_mom.json) |
| `A` | 豆盧籍 | [《舊唐書・列傳第一百二十七: 崔慎由 崔珙 盧鈞 裴休 楊收 韋保衡 路巖 夏侯孜 劉瞻 劉瑑 曹確 畢諴 杜審權 劉鄴 豆盧瑑》][816]、[《舊五代史・唐書四十三: 列傳十九 豆盧革 韋説 盧程 趙鳳 李愚 任圜》][821] | [JSON](o6l_jg2_mom_A.json) |
| `AA` | 豆盧瑑 | [《舊唐書・列傳第一百二十七: 崔慎由 崔珙 盧鈞 裴休 楊收 韋保衡 路巖 夏侯孜 劉瞻 劉瑑 曹確 畢諴 杜審權 劉鄴 豆盧瑑》][816]、[《新唐書・懿宗　僖宗》][2302] | [JSON](o6l_jg2_mom_AA.json) |
| `AB` | 豆盧瓚 | [《舊唐書・列傳第一百二十七: 崔慎由 崔珙 盧鈞 裴休 楊收 韋保衡 路巖 夏侯孜 劉瞻 劉瑑 曹確 畢諴 杜審權 劉鄴 豆盧瑑》][816]、[《舊五代史・唐書四十三: 列傳十九 豆盧革 韋説 盧程 趙鳳 李愚 任圜》][821]、[《新五代史・唐臣傳第十六: 豆盧革 盧程 任圜 趙鳳 李襲吉 張憲 蕭希甫 劉贊 何瓚》][2361] | [JSON](o6l_jg2_mom_AB.json) |
| `ABA` | 豆盧革 | [《舊唐書・列傳第一百二十七: 崔慎由 崔珙 盧鈞 裴休 楊收 韋保衡 路巖 夏侯孜 劉瞻 劉瑑 曹確 畢諴 杜審權 劉鄴 豆盧瑑》][816]、[《舊五代史・唐書四十三: 列傳十九 豆盧革 韋説 盧程 趙鳳 李愚 任圜》][821]、[《新五代史・唐臣傳第十六: 豆盧革 盧程 任圜 趙鳳 李襲吉 張憲 蕭希甫 劉贊 何瓚》][2361]、[《資治通鑑・後唐紀五》][2460] | [JSON](o6l_jg2_mom_ABA.json) |
| `ABAA` | 豆盧升 | [《舊五代史・唐書四十三: 列傳十九 豆盧革 韋説 盧程 趙鳳 李愚 任圜》][821] | [JSON](o6l_jg2_mom_ABAA.json) |
| `AC` | 豆盧璨 | [《舊唐書・列傳第一百二十七: 崔慎由 崔珙 盧鈞 裴休 楊收 韋保衡 路巖 夏侯孜 劉瞻 劉瑑 曹確 畢諴 杜審權 劉鄴 豆盧瑑》][816] | [JSON](o6l_jg2_mom_AC.json) |

</details>

<details><summary><code>o7e_h2m_qed</code> 何鑠（何求父，宜都太守）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 何鑠（何求父，宜都太守） | [《南齊書・高逸》][1207] | [JSON](o7e_h2m_qed.json) |
| `A` | 何求（字子有） | [《南齊書・高逸》][1207] | [JSON](o7e_h2m_qed_A.json) |

</details>

<details><summary><code>o95_mxh_v7s</code> 虞望之（虞愿父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 虞望之（虞愿父） | [《南齊書・良政》][1200] | [JSON](o95_mxh_v7s.json) |
| `A` | 虞愿（字士恭，會稽餘姚人） | [《南齊書・良政》][1200] | [JSON](o95_mxh_v7s_A.json) |

</details>

<details><summary><code>odl_r9a_hli</code> 戴顒（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 戴顒 | [《南史・張邵》][1411]、[《宋書・隱逸》][2171] | [JSON](odl_r9a_hli.json) |
| `A` | 戴顒女（張沖母，未具名） | — | [JSON](odl_r9a_hli_A.json) |

</details>

<details><summary><code>ogi_smr_m75</code> 文聘（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 文聘 | [《三國志・陸遜傳》][1669] | [JSON](ogi_smr_m75.json) |
| `A` | 文休 | [《三國志・陸遜傳》][1669] | [JSON](ogi_smr_m75_A.json) |

</details>

<details><summary><code>oix_a6t_ovk</code> 朱治〔字君理〕（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 朱治〔字君理〕 | [《三國志・朱治朱然呂範朱桓傳》][1655] | [JSON](oix_a6t_ovk.json) |
| `A` | 朱才〔朱治子、字君業〕 | [《三國志・朱治朱然呂範朱桓傳》][1655] | [JSON](oix_a6t_ovk_A.json) |
| `AA` | 朱琬 | [《三國志・朱治朱然呂範朱桓傳》][1655]、[《三國志・陸遜傳》][1668] | [JSON](oix_a6t_ovk_AA.json) |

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
| `根` | 薛聰 | [《隋書・列傳第22 盧思道 李孝貞 薛道衡》][2215] | [JSON](okp_1tg_9jv.json) |
| `A` | 薛孝通 | [《隋書・列傳第22 盧思道 李孝貞 薛道衡》][2215] | [JSON](okp_1tg_9jv_A.json) |
| `AA` | 薛道衡 | [《舊唐書・列傳第二十三: 薛收 姚思廉 顏師古 令狐德棻 孔穎達》][785]、[《隋書・列傳第22 盧思道 李孝貞 薛道衡》][2215]、[《隋書・列傳第22 盧思道 李孝貞 薛道衡》][2217] | [JSON](okp_1tg_9jv_AA.json) |
| `AAA` | 薛收 | [《舊唐書・列傳第二十三: 薛收 姚思廉 顏師古 令狐德棻 孔穎達》][784]、[《舊唐書・列傳第二十三: 薛收 姚思廉 顏師古 令狐德棻 孔穎達》][785] | [JSON](okp_1tg_9jv_AAA.json) |
| `AAAA` | 薛元超 | [《舊唐書・列傳第二十三: 薛收 姚思廉 顏師古 令狐德棻 孔穎達》][784] | [JSON](okp_1tg_9jv_AAAA.json) |
| `AAAAA` | 薛曜 | [《舊唐書・列傳第二十三: 薛收 姚思廉 顏師古 令狐德棻 孔穎達》][784] | [JSON](okp_1tg_9jv_AAAAA.json) |

</details>

<details><summary><code>omr_fgg_qde</code> 郭昌（郭聖通父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 郭昌（郭聖通父） | [《後漢書・皇后紀》][228] | [JSON](omr_fgg_qde.json) |
| `A` | 郭聖通 | [《後漢書・皇后紀》][228] | [JSON](omr_fgg_qde_A.json) |

</details>

<details><summary><code>onu_di0_tco</code> 蕭欣祖（蕭坦之父，武進令）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蕭欣祖（蕭坦之父，武進令） | [《南齊書・王晏 蕭諶 蕭坦之 江祏》][1127] | [JSON](onu_di0_tco.json) |
| `A` | 蕭坦之 | [《南齊書・王晏 蕭諶 蕭坦之 江祏》][1127] | [JSON](onu_di0_tco_A.json) |
| `AA` | 蕭賞（蕭坦之子，祕書郎） | [《南齊書・王晏 蕭諶 蕭坦之 江祏》][1127] | [JSON](onu_di0_tco_AA.json) |

</details>

<details><summary><code>opr_t0a_l8g</code> 淳于公（齊太倉令）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 淳于公（齊太倉令） | [《史記・扁鵲倉公列傳》][1798] | [JSON](opr_t0a_l8g.json) |
| `A` | 緹縈 | [《史記・扁鵲倉公列傳》][1798] | [JSON](opr_t0a_l8g_A.json) |

</details>

<details><summary><code>osu_yvw_bwr</code> 熊惲（楚成王候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 熊惲 | [《史記・楚世家》][1733] | [JSON](osu_yvw_bwr.json) |
| `A` | 職（楚成王欲立之子） | [《史記・楚世家》][1733] | [JSON](osu_yvw_bwr_A.json) |

</details>

<details><summary><code>oua_bzm_5yi</code> 魏悅〔鉅鹿〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 魏悅〔鉅鹿〕 | [《魏書・恩幸》][2287] | [JSON](oua_bzm_5yi.json) |
| `A` | 魏氏〔王椿妻〕 | [《魏書・恩幸》][2287] | [JSON](oua_bzm_5yi_A.json) |

</details>

<details><summary><code>oxl_n4y_fx3</code> 上官弘（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 上官弘 | [《上官氏墓誌・全文》][252]、[《舊唐書・列傳第三十: 褚遂良 韓瑗 來濟 上官儀》][794]、[《新唐書・長孫無忌　褚遂良　韓瑗　來濟　李義琰　上官儀》][2342] | [JSON](oxl_n4y_fx3.json) |
| `A` | 上官儀 | [《上官氏墓誌・全文》][252]、[《舊唐書・后妃上》][746]、[《舊唐書・列傳第三十: 褚遂良 韓瑗 來濟 上官儀》][792]、[《舊唐書・列傳第三十: 褚遂良 韓瑗 來濟 上官儀》][794]、[《新唐書・長孫無忌　褚遂良　韓瑗　來濟　李義琰　上官儀》][2342] | [JSON](oxl_n4y_fx3_A.json) |
| `AA` | 上官庭芝 | [《上官氏墓誌・全文》][252]、[《舊唐書・后妃上》][746]、[《舊唐書・列傳第三十: 褚遂良 韓瑗 來濟 上官儀》][792] | [JSON](oxl_n4y_fx3_AA.json) |
| `AAA` | 上官婉兒〔昭容〕 | [《上官氏墓誌・全文》][252] | [JSON](oxl_n4y_fx3_AAA.json) |

</details>

<details><summary><code>ozn_wl2_nrm</code> 緼〔郭淮父；清考異文縕/蘊〕（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 緼〔郭淮父；清考異文縕/蘊〕 | [《三國志・滿田牽郭傳》][1553] | [JSON](ozn_wl2_nrm.json) |
| `A` | 郭淮 | [《三國志・滿田牽郭傳》][1553] | [JSON](ozn_wl2_nrm_A.json) |
| `AA` | 統〔郭淮子〕 | [《三國志・滿田牽郭傳》][1553] | [JSON](ozn_wl2_nrm_AA.json) |
| `AAA` | 正〔郭統子〕 | [《三國志・滿田牽郭傳》][1553] | [JSON](ozn_wl2_nrm_AAA.json) |

</details>

<details><summary><code>p0j_2w8_6mv</code> 茹千秋（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 茹千秋 | [《晉書・武十三王 元四王 簡文三子》][536] | [JSON](p0j_2w8_6mv.json) |
| `A` | 茹壽齡 | [《晉書・武十三王 元四王 簡文三子》][536] | [JSON](p0j_2w8_6mv_A.json) |

</details>

<details><summary><code>p30_nzf_t89</code> 王僧興（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王僧興 | [《全唐文・卷193》][1511] | [JSON](p30_nzf_t89.json) |
| `A` | 王方駼 | [《全唐文・卷193》][1511] | [JSON](p30_nzf_t89_A.json) |
| `AA` | 王義童 | [《全唐文・卷193》][1511] | [JSON](p30_nzf_t89_AA.json) |
| `AAA` | 王師本 | [《全唐文・卷193》][1511] | [JSON](p30_nzf_t89_AAA.json) |
| `AAB` | 王師表 | [《全唐文・卷193》][1511] | [JSON](p30_nzf_t89_AAB.json) |
| `AAC` | 王師元 | [《全唐文・卷193》][1511] | [JSON](p30_nzf_t89_AAC.json) |
| `AAD` | 王師楚 | [《全唐文・卷193》][1511] | [JSON](p30_nzf_t89_AAD.json) |

</details>

<details><summary><code>p3f_nlh_ukk</code> 元澄（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 元澄 | [《王令媛墓誌・節錄》][163] | [JSON](p3f_nlh_ukk.json) |
| `A` | 元氏〔任城文宣王女〕 | [《王令媛墓誌・節錄》][163] | [JSON](p3f_nlh_ukk_A.json) |

</details>

<details><summary><code>p6n_a0q_flh</code> 程普〔字德謀〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 程普〔字德謀〕 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1636] | [JSON](p6n_a0q_flh.json) |
| `A` | 程咨 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1636] | [JSON](p6n_a0q_flh_A.json) |

</details>

<details><summary><code>p6s_2qn_p8n</code> 平原侯植（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 平原侯植 | [《三國志・任城陳蕭王傳》][1545] | [JSON](p6s_2qn_p8n.json) |
| `A` | 曹志〔字允恭〕 | [《晉書・曹志 庾峻 郭象 庾純 秦秀》][393] | [JSON](p6s_2qn_p8n_A.json) |

</details>

<details><summary><code>p93_tgr_t8r</code> 王遠（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王遠 | [《南史・王弘》][1323] | [JSON](p93_tgr_t8r.json) |
| `A` | 王僧祐 | [《南齊書・王秀之 王慈 蔡約 陸慧曉 顧憲之 蕭惠基》][1161]、[《南史・王弘》][1318] | [JSON](p93_tgr_t8r_A.json) |
| `AA` | 王籍〔字文海〕 | [《梁書・文學下》][952]、[《南史・王弘》][1315] | [JSON](p93_tgr_t8r_AA.json) |
| `AAA` | 王碧（王籍子） | [《梁書・文學下》][952] | [JSON](p93_tgr_t8r_AAA.json) |

</details>

<details><summary><code>p9l_wy7_y7m</code> 魏文侯（孫吳列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 魏文侯 | [《史記・孫子吳起列傳》][1758] | [JSON](p9l_wy7_y7m.json) |
| `A` | 魏武侯 | [《史記・孫子吳起列傳》][1758] | [JSON](p9l_wy7_y7m_A.json) |

</details>

<details><summary><code>pac_7ch_rqo</code> 趙與芮（宋福王）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 趙與芮（宋福王） | [《宋史・本紀第四十六 度宗》][1916] | [JSON](pac_7ch_rqo.json) |
| `A` | 趙禥（宋度宗） | [《宋史・本紀第四十六 度宗》][1916]、[《宋史・本紀第四十七 瀛國公 益王 衞王》][1917] | [JSON](pac_7ch_rqo_A.json) |
| `AA` | 趙㬎（宋恭帝） | [《宋史・本紀第四十七 瀛國公 益王 衞王》][1917] | [JSON](pac_7ch_rqo_AA.json) |

</details>

<details><summary><code>pac_tt7_hs3</code> 潘濬（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 潘濬 | [《三國志・潘濬陸凱傳》][1688] | [JSON](pac_tt7_hs3.json) |
| `A` | 潘翥 | [《三國志・潘濬陸凱傳》][1688] | [JSON](pac_tt7_hs3_A.json) |
| `B` | 潘氏〔潘濬女、建昌侯孫慮妻〕 | [《三國志・潘濬陸凱傳》][1688] | [JSON](pac_tt7_hs3_B.json) |

</details>

<details><summary><code>peq_fze_t0g</code> 曹韶（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 曹韶 | [《世說新語・德行》][1830] | [JSON](peq_fze_t0g.json) |
| `A` | 曹淑 | [《晉書・王導》][562] | [JSON](peq_fze_t0g_A.json) |

</details>

<details><summary><code>pev_wez_mab</code> 宋富人（老韓列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 宋富人 | [《史記・老子韓非列傳》][1756] | [JSON](pev_wez_mab.json) |
| `A` | 富人之子 | [《史記・老子韓非列傳》][1756] | [JSON](pev_wez_mab_A.json) |

</details>

<details><summary><code>pg6_rqk_vuk</code> 如姬父未名（魏公子列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 如姬父未名 | [《史記・魏公子列傳》][1770] | [JSON](pg6_rqk_vuk.json) |
| `A` | 如姬 | [《史記・魏公子列傳》][1770] | [JSON](pg6_rqk_vuk_A.json) |

</details>

<details><summary><code>pgd_uvb_jwn</code> 羊瞻（南中郎長史）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 羊瞻（南中郎長史） | [《宋書・后妃》][1943] | [JSON](pgd_uvb_jwn.json) |
| `A` | 羊瞻女（宋前廢帝為太子時良娣） | — | [JSON](pgd_uvb_jwn_A.json) |

</details>

<details><summary><code>ph1_ms8_hyq</code> 亮〔孝懿蕭后祖；字保祚〕（8 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 亮〔孝懿蕭后祖；字保祚〕 | [《宋書・后妃》][1946] | [JSON](ph1_ms8_hyq.json) |
| `A` | 蕭卓 | [《宋書・后妃》][1946] | [JSON](ph1_ms8_hyq_A.json) |
| `AA` | 蕭文夀〔孝懿皇后〕 | [《宋書・后妃》][1946] | [JSON](ph1_ms8_hyq_AA.json) |
| `AB` | 源之〔蕭卓子〕 | [《宋書・后妃》][1946] | [JSON](ph1_ms8_hyq_AB.json) |
| `ABA` | 蕭思話 | [《宋書・胡藩 劉康祖 垣護之 張興世》][2069] | [JSON](ph1_ms8_hyq_ABA.json) |
| `ABAA` | 蕭惠基 | [《南齊書・王秀之 王慈 蔡約 陸慧曉 顧憲之 蕭惠基》][1160] | [JSON](ph1_ms8_hyq_ABAA.json) |
| `ABAB` | 蕭惠明（蕭思話次子） | [《南史・王誕　王華　王惠　王彧》][1369]、[《宋書・蕭思話 劉延孫》][2123] | [JSON](ph1_ms8_hyq_ABAB.json) |
| `ABAC` | 蕭惠開（劉宋益州刺史） | [《南齊書・張融 周顒》][1119]、[《南齊書・倖臣》][1212] | [JSON](ph1_ms8_hyq_ABAC.json) |

</details>

<details><summary><code>pi1_lat_mg2</code> 盧義丘（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 盧義丘 | [《盧友度墓誌・節錄》][155] | [JSON](pi1_lat_mg2.json) |
| `A` | 盧習訓 | [《盧友度墓誌・節錄》][155] | [JSON](pi1_lat_mg2_A.json) |
| `AA` | 盧友度 | [《盧友度墓誌・節錄》][155] | [JSON](pi1_lat_mg2_AA.json) |

</details>

<details><summary><code>pib_5me_1wm</code> 陳肇之（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陳肇之 | [《南齊書・皇后》][1012]、[《南齊書・皇后》][1011] | [JSON](pib_5me_1wm.json) |
| `A` | 陳道止 | [《南史・后妃上》][1224]、[《南史・后妃上》][1225] | [JSON](pib_5me_1wm_A.json) |

</details>

<details><summary><code>pj2_fyq_mqy</code> 王濬〔王鑒父、御史中丞〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王濬〔王鑒父、御史中丞〕 | [《晉書・孫惠 熊遠 王鑒 陳頵 高崧》][622] | [JSON](pj2_fyq_mqy.json) |
| `A` | 王鑒〔字茂高、堂邑人〕 | [《晉書・孫惠 熊遠 王鑒 陳頵 高崧》][622]、[《晉書・孫惠 熊遠 王鑒 陳頵 高崧》][623]、[《晉書・孫惠 熊遠 王鑒 陳頵 高崧》][625] | [JSON](pj2_fyq_mqy_A.json) |

</details>

<details><summary><code>pj3_k53_wtj</code> 觸龍（趙世家左師候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 觸龍 | [《史記・趙世家》][1736] | [JSON](pj3_k53_wtj.json) |
| `A` | 舒祺 | [《史記・趙世家》][1736] | [JSON](pj3_k53_wtj_A.json) |

</details>

<details><summary><code>pll_n3c_og5</code> 裴玄〔字彥黃〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 裴玄〔字彥黃〕 | [《三國志・張嚴程闞薛傳》][1623] | [JSON](pll_n3c_og5.json) |
| `A` | 裴欽 | [《三國志・張嚴程闞薛傳》][1623] | [JSON](pll_n3c_og5_A.json) |

</details>

<details><summary><code>pme_eis_xqi</code> 司馬錯（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 司馬錯 | [《史記・秦本紀》][1715] | [JSON](pme_eis_xqi.json) |
| `*A` | 司馬靳 | [《史記・太史公自序》][1823] | [JSON](pme_eis_xqi_%2AA.json) |
| `*A*A` | 司馬昌 | [《史記・太史公自序》][1823] | [JSON](pme_eis_xqi_%2AA%2AA.json) |
| `*A*AA` | 司馬無澤 | [《史記・太史公自序》][1823] | [JSON](pme_eis_xqi_%2AA%2AAA.json) |
| `*A*AAA` | 司馬喜 | [《史記・太史公自序》][1823] | [JSON](pme_eis_xqi_%2AA%2AAAA.json) |
| `*A*AAAA` | 司馬談 | [《史記・太史公自序》][1823] | [JSON](pme_eis_xqi_%2AA%2AAAAA.json) |
| `*A*AAAAA` | 司馬遷 | [《史記・太史公自序》][1823] | [JSON](pme_eis_xqi_%2AA%2AAAAAA.json) |

</details>

<details><summary><code>pmj_7rz_ujq</code> 謝煚（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 謝煚 | [《三國志・妃嬪傳》][1591] | [JSON](pmj_7rz_ujq.json) |
| `A` | 謝承 | [《三國志・妃嬪傳》][1591] | [JSON](pmj_7rz_ujq_A.json) |
| `AA` | 謝崇 | [《三國志・妃嬪傳》][1591] | [JSON](pmj_7rz_ujq_AA.json) |
| `B` | 謝氏〔孫權夫人、謝煚女〕 | [《三國志・妃嬪傳》][1591] | [JSON](pmj_7rz_ujq_B.json) |

</details>

<details><summary><code>pne_ii9_42q</code> 王廣〔西揚州刺史〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王廣〔西揚州刺史〕 | [《太平御覽・人事部八十一》][2246] | [JSON](pne_ii9_42q.json) |
| `A` | 王氏〔西揚州刺史王廣女〕 | [《晉書・列女》][691]、[《晉書・列女》][690]、[《太平御覽・人事部八十一》][2246]、[《太平御覽・宗親部九》][2248] | [JSON](pne_ii9_42q_A.json) |

</details>

<details><summary><code>pqa_k01_mx5</code> 周虓〔字孟威、梓潼太守〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 周虓〔字孟威、梓潼太守〕 | [《晉書・周處 周訪》][456] | [JSON](pqa_k01_mx5.json) |
| `A` | 周興 | [《晉書・王渾 王濬 唐彬》][362]、[《晉書・周處 周訪》][456] | [JSON](pqa_k01_mx5_A.json) |

</details>

<details><summary><code>pqp_6tp_uvg</code> 張国纪（太康伯）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張国纪（太康伯） | [《明史・后妃二》][980] | [JSON](pqp_6tp_uvg.json) |
| `A` | 張氏（明懿安皇后） | [《明史・后妃二》][980] | [JSON](pqp_6tp_uvg_A.json) |

</details>

<details><summary><code>ptn_sz3_vro</code> 劉義慶（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉義慶 | [《宋書・謝靈運》][2108] | [JSON](ptn_sz3_vro.json) |
| `A` | 臨川王義慶女（王僧達妻，未名） | [《宋書・王僧達 顏竣》][2117] | [JSON](ptn_sz3_vro_A.json) |
| `B` | 劉燁（字景舒，臨川哀王） | [《南史・宋宗室及諸王上》][1273] | [JSON](ptn_sz3_vro_B.json) |
| `BA` | 劉綽（宋宗室） | [《南史・后妃上》][1251]、[《南史・后妃上》][1252]、[《南史・宋宗室及諸王上》][1273]、[《宋書・后妃》][1949] | [JSON](ptn_sz3_vro_BA.json) |

</details>

<details><summary><code>pu1_sk3_x8r</code> 張次惠（張尚柔祖）（10 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張次惠（張尚柔祖） | [《梁書・皇后》][847]、[《新唐書・宰相世系二下》][2310] | [JSON](pu1_sk3_x8r.json) |
| `A` | 張穆之（字思靜） | [《梁書・皇后》][847] | [JSON](pu1_sk3_x8r_A.json) |
| `AA` | 張尚柔（梁太祖獻皇后） | [《梁書・皇后》][847]、[《南史・后妃下》][1269]、[《南史・后妃下》][1271] | [JSON](pu1_sk3_x8r_AA.json) |
| `AB` | 張弘籍（字真藝） | [《南史・后妃下》][1271] | [JSON](pu1_sk3_x8r_AB.json) |
| `B` | 張安之 | [《新唐書・宰相世系二下》][2310] | [JSON](pu1_sk3_x8r_B.json) |
| `BA` | 張弘策 | [《南史・張弘策　庾域　鄭紹叔　呂僧珍　樂藹》][1457] | [JSON](pu1_sk3_x8r_BA.json) |
| `BAA` | 張緬（字元長） | [《梁書・張緬 弟纘 綰》][927] | [JSON](pu1_sk3_x8r_BAA.json) |
| `BAAA` | 張傅 | [《梁書・張緬 弟纘 綰》][927] | [JSON](pu1_sk3_x8r_BAAA.json) |
| `BAB` | 張纘 | [《南史・張弘策　庾域　鄭紹叔　呂僧珍　樂藹》][1457] | [JSON](pu1_sk3_x8r_BAB.json) |
| `BABA` | 張希 | [《南史・張弘策　庾域　鄭紹叔　呂僧珍　樂藹》][1457] | [JSON](pu1_sk3_x8r_BABA.json) |

</details>

<details><summary><code>pwc_kif_3q2</code> 程知節（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 程知節 | [《舊唐書・列傳第十八: 尉遲敬德 秦叔寶 程知節 段志玄 張公謹》][772] | [JSON](pwc_kif_3q2.json) |
| `A` | 程處默 | [《舊唐書・列傳第十八: 尉遲敬德 秦叔寶 程知節 段志玄 張公謹》][772] | [JSON](pwc_kif_3q2_A.json) |
| `B` | 程懷亮 | [《舊唐書・列傳第十八: 尉遲敬德 秦叔寶 程知節 段志玄 張公謹》][772]、[《新唐書・諸帝公主》][2318] | [JSON](pwc_kif_3q2_B.json) |
| `C` | 程處弼 | [《舊唐書・列傳第十八: 尉遲敬德 秦叔寶 程知節 段志玄 張公謹》][772] | [JSON](pwc_kif_3q2_C.json) |
| `CA` | 程伯獻 | [《舊唐書・列傳第十八: 尉遲敬德 秦叔寶 程知節 段志玄 張公謹》][772] | [JSON](pwc_kif_3q2_CA.json) |

</details>

<details><summary><code>pyb_nda_bwz</code> 鄖公與懷之父（伍胥列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 鄖公與懷之父 | [《史記・伍子胥列傳》][1759] | [JSON](pyb_nda_bwz.json) |
| `A` | 懷 | [《史記・伍子胥列傳》][1759] | [JSON](pyb_nda_bwz_A.json) |

</details>

<details><summary><code>q1y_uet_htw</code> 伯州犁（伍胥列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 伯州犁 | [《史記・伍子胥列傳》][1759] | [JSON](q1y_uet_htw.json) |
| `*A` | 伯嚭 | [《史記・伍子胥列傳》][1759] | [JSON](q1y_uet_htw_%2AA.json) |

</details>

<details><summary><code>q2y_1wy_vgd</code> 李休（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李休 | [《三國志・諸夏侯曹傳》][1530] | [JSON](q2y_1wy_vgd.json) |
| `A` | 李勝 | [《三國志・諸夏侯曹傳》][1530] | [JSON](q2y_1wy_vgd_A.json) |

</details>

<details><summary><code>q4c_ppp_p5h</code> 徐熙（濮陽太守）（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 徐熙（濮陽太守） | [《南史・張邵》][1412] | [JSON](q4c_ppp_p5h.json) |
| `A` | 徐秋夫（射陽令） | [《南史・張邵》][1412] | [JSON](q4c_ppp_p5h_A.json) |
| `AA` | 徐道度（蘭陵太守，徐文伯父） | [《南史・張邵》][1412] | [JSON](q4c_ppp_p5h_AA.json) |
| `AAA` | 徐文伯（字德秀，徐道度子） | [《南史・張邵》][1412] | [JSON](q4c_ppp_p5h_AAA.json) |
| `AB` | 徐叔向（徐嗣伯父） | [《南史・張邵》][1412] | [JSON](q4c_ppp_p5h_AB.json) |
| `ABA` | 徐嗣伯（字叔紹，徐叔向子） | [《南史・張邵》][1412] | [JSON](q4c_ppp_p5h_ABA.json) |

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
| `根` | 章（楚惠王） | [《史記・楚世家》][1733] | [JSON](q60_34y_1zh.json) |
| `A` | 中（楚簡王） | [《史記・楚世家》][1733] | [JSON](q60_34y_1zh_A.json) |
| `AA` | 當（楚聲王） | [《史記・楚世家》][1733] | [JSON](q60_34y_1zh_AA.json) |
| `AAA` | 熊疑（楚悼王） | [《史記・范睢蔡澤列傳》][1772] | [JSON](q60_34y_1zh_AAA.json) |
| `AAAA` | 臧（楚肅王） | [《史記・楚世家》][1733] | [JSON](q60_34y_1zh_AAAA.json) |

</details>

<details><summary><code>q63_4br_3of</code> 江德隣（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 江德隣 | [《南史・荀伯玉　崔祖思　蘇侃　虞悰　胡諧之　虞玩之　劉休　江祏》][1437] | [JSON](q63_4br_3of.json) |
| `A` | 江祏 | [《南齊書・王晏 蕭諶 蕭坦之 江祏》][1121] | [JSON](q63_4br_3of_A.json) |
| `B` | 江祀 | [《南齊書・王晏 蕭諶 蕭坦之 江祏》][1121] | [JSON](q63_4br_3of_B.json) |

</details>

<details><summary><code>q69_35n_f3h</code> 公孫弘（平津侯主父列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 公孫弘 | [《史記・平津侯主父列傳》][1805] | [JSON](q69_35n_f3h.json) |
| `A` | 公孫度 | [《史記・平津侯主父列傳》][1805] | [JSON](q69_35n_f3h_A.json) |

</details>

<details><summary><code>q71_dto_v57</code> 秦宜禄（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 秦宜禄 | [《三國志・諸夏侯曹傳》][1530] | [JSON](q71_dto_v57.json) |
| `A` | 秦朗 | [《三國志・諸夏侯曹傳》][1530] | [JSON](q71_dto_v57_A.json) |

</details>

<details><summary><code>q7c_rp0_s04</code> 趙主父（楚篇懷王奔趙時）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 趙主父（楚篇懷王奔趙時） | [《史記・楚世家》][1733] | [JSON](q7c_rp0_s04.json) |
| `A` | 趙惠王（楚篇初立者） | [《史記・楚世家》][1733] | [JSON](q7c_rp0_s04_A.json) |

</details>

<details><summary><code>q7m_r8k_2vn</code> 王僧朗（45 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王僧朗 | [《南史・王誕　王華　王惠　王彧》][1368]、[《南史・范岫　傅昭　孔休源　江革　徐勉　許懋　殷鈞》][1467] | [JSON](q7m_r8k_2vn.json) |
| `A` | 王粹 | [《晉書・陸機 陸雲》][410] | [JSON](q7m_r8k_2vn_A.json) |
| `AA` | 王奐 | [《南齊書・王奐 從弟繢 張沖》][1172] | [JSON](q7m_r8k_2vn_AA.json) |
| `AAA` | 王琛 | [《南史・王誕　王華　王惠　王彧》][1354] | [JSON](q7m_r8k_2vn_AAA.json) |
| `AAAA` | 王翊 | [《王翊墓誌・節錄》][165] | [JSON](q7m_r8k_2vn_AAAA.json) |
| `AAAAA` | 王令媛 | [《王令媛墓誌・節錄》][163] | [JSON](q7m_r8k_2vn_AAAAA.json) |
| `AAB` | 王融（王奐長子） | [《南齊書・王奐 從弟繢 張沖》][1173]、[《南史・王誕　王華　王惠　王彧》][1354] | [JSON](q7m_r8k_2vn_AAB.json) |
| `AAC` | 王彪（王奐第三子） | [《南齊書・王奐 從弟繢 張沖》][1172] | [JSON](q7m_r8k_2vn_AAC.json) |
| `AAD` | 王爽（王彪弟） | [《南齊書・王奐 從弟繢 張沖》][1172]、[《南齊書・王奐 從弟繢 張沖》][1173]、[《南史・王誕　王華　王惠　王彧》][1354] | [JSON](q7m_r8k_2vn_AAD.json) |
| `AAE` | 王弼（王彪弟） | [《南齊書・王奐 從弟繢 張沖》][1172]、[《南齊書・王奐 從弟繢 張沖》][1173]、[《南史・王誕　王華　王惠　王彧》][1354] | [JSON](q7m_r8k_2vn_AAE.json) |
| `AAF` | 王秉（字文政） | [《魏書・王肅 宋弁》][2280] | [JSON](q7m_r8k_2vn_AAF.json) |
| `AAG` | 王奐女（殷叡妻） | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][893]、[《南史・王誕　王華　王惠　王彧》][1354] | [JSON](q7m_r8k_2vn_AAG.json) |
| `AAH` | 王肅〔北魏尚書令〕 | [《南齊書・魏虜》][1215] | [JSON](q7m_r8k_2vn_AAH.json) |
| `AB` | 王份 | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][870] | [JSON](q7m_r8k_2vn_AB.json) |
| `ABA` | 王琳 | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][870]、[《南史・王誕　王華　王惠　王彧》][1349]、[《南史・王誕　王華　王惠　王彧》][1350] | [JSON](q7m_r8k_2vn_ABA.json) |
| `ABAA` | 王銓 | [《南史・王誕　王華　王惠　王彧》][1349] | [JSON](q7m_r8k_2vn_ABAA.json) |
| `ABAAA` | 王溥（字伯淮） | [《南史・王誕　王華　王惠　王彧》][1349] | [JSON](q7m_r8k_2vn_ABAAA.json) |
| `ABAB` | 王錫 | [《南史・王誕　王華　王惠　王彧》][1364] | [JSON](q7m_r8k_2vn_ABAB.json) |
| `ABABA` | 王㳬 | [《周書・列傳第40 蕭詧》][2415] | [JSON](q7m_r8k_2vn_ABABA.json) |
| `ABABAA` | 王瓘 | [《周書・列傳第40 蕭詧》][2415] | [JSON](q7m_r8k_2vn_ABABAA.json) |
| `ABABB` | 王湜 | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][868]、[《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][870]、[《南史・王誕　王華　王惠　王彧》][1346]、[《南史・王誕　王華　王惠　王彧》][1364]、[《周書・列傳第40 蕭詧》][2415] | [JSON](q7m_r8k_2vn_ABABB.json) |
| `ABABBA` | 王懷 | [《周書・列傳第40 蕭詧》][2415] | [JSON](q7m_r8k_2vn_ABABBA.json) |
| `ABAC` | 王通 | [《陳書・列傳第十一: 王沖 王通 袁敬》][99] | [JSON](q7m_r8k_2vn_ABAC.json) |
| `ABAD` | 王質 | [《南史・王誕　王華　王惠　王彧》][1371] | [JSON](q7m_r8k_2vn_ABAD.json) |
| `ABAE` | 王固 | [《南史・王誕　王華　王惠　王彧》][1351] | [JSON](q7m_r8k_2vn_ABAE.json) |
| `ABAEA` | 王寬 | [《陳書・列傳第十五: 謝哲 蕭乾 謝嘏 張種 王固 孔奐 蕭允》][106]、[《南史・王誕　王華　王惠　王彧》][1351] | [JSON](q7m_r8k_2vn_ABAEA.json) |
| `ABAEB` | 陳廢帝王皇后（王固女，臨海王妃） | [《陳書・本紀第三: 世祖》][58]、[《陳書・本紀第四: 廢帝》][60]、[《陳書・皇后》][76]、[《陳書・皇后》][77]、[《南史・后妃下》][1258] | [JSON](q7m_r8k_2vn_ABAEB.json) |
| `ABAF` | 王僉（字公會） | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][870] | [JSON](q7m_r8k_2vn_ABAF.json) |
| `ABAFA` | 王氏（梁敬帝皇后、王僉女） | [《梁書・敬帝》][839]、[《南史・后妃下》][1261] | [JSON](q7m_r8k_2vn_ABAFA.json) |
| `ABAG` | 王勱（陳書字公濟、南史字公齊） | [《陳書・列傳第十一: 王沖 王通 袁敬》][97] | [JSON](q7m_r8k_2vn_ABAG.json) |
| `AC` | 王伷（王奐弟） | [《南齊書・王奐 從弟繢 張沖》][1173]、[《南史・王誕　王華　王惠　王彧》][1354] | [JSON](q7m_r8k_2vn_AC.json) |
| `ACA` | 王伷女（長沙王晃妃） | [《南齊書・王奐 從弟繢 張沖》][1173]、[《南史・王誕　王華　王惠　王彧》][1354] | [JSON](q7m_r8k_2vn_ACA.json) |
| `B` | 王貞風（明恭王皇后） | [《南史・后妃上》][1251]、[《南史・后妃上》][1252] | [JSON](q7m_r8k_2vn_B.json) |
| `C` | 王楷（王蘊父） | [《古今姓氏書辯證・卷十四》][179]、[《南史・王誕　王華　王惠　王彧》][1369] | [JSON](q7m_r8k_2vn_C.json) |
| `CA` | 王蘊〔宋元徽刺史〕 | [《南史・王誕　王華　王惠　王彧》][1369] | [JSON](q7m_r8k_2vn_CA.json) |
| `D` | 王彧姊（宋書載墓開，未名） | — | [JSON](q7m_r8k_2vn_D.json) |
| `E` | 王氏（王僧朗女，殷元素妻） | — | [JSON](q7m_r8k_2vn_E.json) |
| `F` | 王彧 | [《南史・王誕　王華　王惠　王彧》][1368] | [JSON](q7m_r8k_2vn_F.json) |
| `FA` | 王絢（字長素，王彧長子） | [《南史・王誕　王華　王惠　王彧》][1366] | [JSON](q7m_r8k_2vn_FA.json) |
| `FAA` | 王婼（王絢子） | [《宋書・謝莊 王景文》][2136] | [JSON](q7m_r8k_2vn_FAA.json) |
| `FB` | 王繢（字叔素，王彧子） | [《南史・王誕　王華　王惠　王彧》][1355] | [JSON](q7m_r8k_2vn_FB.json) |
| `FBA` | 王雋（王繢長子） | [《南史・王誕　王華　王惠　王彧》][1355] | [JSON](q7m_r8k_2vn_FBA.json) |
| `FBAA` | 王克（王雋子） | [《南史・王誕　王華　王惠　王彧》][1355] | [JSON](q7m_r8k_2vn_FBAA.json) |
| `FBB` | 王繢女（齊安陸王子敬妃） | [《南齊書・王奐 從弟繢 張沖》][1176]、[《南史・王誕　王華　王惠　王彧》][1355] | [JSON](q7m_r8k_2vn_FBB.json) |
| `FC` | 王約（王繢弟） | [《南史・王誕　王華　王惠　王彧》][1355] | [JSON](q7m_r8k_2vn_FC.json) |

</details>

<details><summary><code>q9f_cb5_6q3</code> 許昌〔句章、自稱陽明皇帝〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 許昌〔句章、自稱陽明皇帝〕 | [《三國志・孫破虜討逆傳》][1563] | [JSON](q9f_cb5_6q3.json) |
| `A` | 許韶〔許昌子〕 | [《三國志・孫破虜討逆傳》][1563] | [JSON](q9f_cb5_6q3_A.json) |

</details>

<details><summary><code>qaa_0pb_mq5</code> 張孟成（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張孟成 | [《新唐書・宰相世系二下》][2310] | [JSON](qaa_0pb_mq5.json) |
| `A` | 張平〔魏漁陽郡守〕 | [《新唐書・宰相世系二下》][2310] | [JSON](qaa_0pb_mq5_A.json) |
| `AA` | 張華 | [《晉書・陸機 陸雲》][412]、[《晉書・忠義》][675] | [JSON](qaa_0pb_mq5_AA.json) |
| `AAA` | 張禕（張華子，字彥仲） | [《晉書・衞瓘 張華》][356] | [JSON](qaa_0pb_mq5_AAA.json) |
| `AAAA` | 張輿（字公安） | [《晉書・衞瓘 張華》][356] | [JSON](qaa_0pb_mq5_AAAA.json) |
| `AAB` | 張韙（張華子） | [《晉書・衞瓘 張華》][356] | [JSON](qaa_0pb_mq5_AAB.json) |

</details>

<details><summary><code>qdt_1oy_jci</code> 杵臼（陳宣公）（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 杵臼（陳宣公） | [《史記・陳杞世家》][1729] | [JSON](qdt_1oy_jci.json) |
| `A` | 款（陳穆公） | [《史記・陳杞世家》][1729] | [JSON](qdt_1oy_jci_A.json) |
| `AA` | 朔（陳共公） | [《史記・陳杞世家》][1729] | [JSON](qdt_1oy_jci_AA.json) |
| `AAA` | 平國（陳靈公） | [《史記・陳杞世家》][1729] | [JSON](qdt_1oy_jci_AAA.json) |
| `AAAA` | 午（陳成公） | [《史記・陳杞世家》][1729] | [JSON](qdt_1oy_jci_AAAA.json) |
| `AAAAA` | 哀公（陳君） | [《史記・陳杞世家》][1729] | [JSON](qdt_1oy_jci_AAAAA.json) |
| `B` | 御寇（陳宣公太子） | [《史記・陳杞世家》][1729] | [JSON](qdt_1oy_jci_B.json) |

</details>

<details><summary><code>qea_8re_21l</code> 賀拔爾頭（10 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 賀拔爾頭 | [《北齊書・列傳第十一 賀拔允 蔡儁 韓賢 尉長命 王懷 劉貴 任延敬 莫多婁貸文 高市貴 厙狄迴洛 厙狄盛 薛孤延 張保洛 侯莫陳相》][2]、[《北史・朱瑞 叱列延慶 斛斯椿 賈顯度 樊子鵠 侯深 賀拔允 侯莫陳悅 念賢 梁覽 雷紹 毛遐 乙弗朗》][35]、[《魏書・朱瑞 叱列延慶 斛斯椿 賈顯度 樊子鵠 賀拔勝 侯莫陳悅 侯淵》][2286]、[《周書・列傳第6 賀拔勝 弟岳 兄允 侯莫陳悅 念賢》][2389] | [JSON](qea_8re_21l.json) |
| `A` | 賀拔度拔 | [《北齊書・列傳第十一 賀拔允 蔡儁 韓賢 尉長命 王懷 劉貴 任延敬 莫多婁貸文 高市貴 厙狄迴洛 厙狄盛 薛孤延 張保洛 侯莫陳相》][2]、[《北史・朱瑞 叱列延慶 斛斯椿 賈顯度 樊子鵠 侯深 賀拔允 侯莫陳悅 念賢 梁覽 雷紹 毛遐 乙弗朗》][35]、[《魏書・朱瑞 叱列延慶 斛斯椿 賈顯度 樊子鵠 賀拔勝 侯莫陳悅 侯淵》][2286]、[《周書・列傳第6 賀拔勝 弟岳 兄允 侯莫陳悅 念賢》][2389]、[《資治通鑑・梁紀六》][2441] | [JSON](qea_8re_21l_A.json) |
| `AA` | 賀拔允 | [《北齊書・列傳第十一 賀拔允 蔡儁 韓賢 尉長命 王懷 劉貴 任延敬 莫多婁貸文 高市貴 厙狄迴洛 厙狄盛 薛孤延 張保洛 侯莫陳相》][2]、[《北史・敬宗孝莊帝 節閔帝 廢帝 孝武帝 西魏文帝 西魏廢帝 西魏恭帝 東魏孝靜帝》][11]、[《北史・朱瑞 叱列延慶 斛斯椿 賈顯度 樊子鵠 侯深 賀拔允 侯莫陳悅 念賢 梁覽 雷紹 毛遐 乙弗朗》][35]、[《魏書・朱瑞 叱列延慶 斛斯椿 賈顯度 樊子鵠 賀拔勝 侯莫陳悅 侯淵》][2286]、[《周書・列傳第6 賀拔勝 弟岳 兄允 侯莫陳悅 念賢》][2389] | [JSON](qea_8re_21l_AA.json) |
| `AAA` | 賀拔世文 | [《北齊書・列傳第十一 賀拔允 蔡儁 韓賢 尉長命 王懷 劉貴 任延敬 莫多婁貸文 高市貴 厙狄迴洛 厙狄盛 薛孤延 張保洛 侯莫陳相》][2]、[《北史・朱瑞 叱列延慶 斛斯椿 賈顯度 樊子鵠 侯深 賀拔允 侯莫陳悅 念賢 梁覽 雷紹 毛遐 乙弗朗》][35] | [JSON](qea_8re_21l_AAA.json) |
| `AAB` | 賀拔世樂 | [《北齊書・列傳第十一 賀拔允 蔡儁 韓賢 尉長命 王懷 劉貴 任延敬 莫多婁貸文 高市貴 厙狄迴洛 厙狄盛 薛孤延 張保洛 侯莫陳相》][2]、[《北史・朱瑞 叱列延慶 斛斯椿 賈顯度 樊子鵠 侯深 賀拔允 侯莫陳悅 念賢 梁覽 雷紹 毛遐 乙弗朗》][35] | [JSON](qea_8re_21l_AAB.json) |
| `AAC` | 賀拔難陀 | [《北齊書・列傳第十一 賀拔允 蔡儁 韓賢 尉長命 王懷 劉貴 任延敬 莫多婁貸文 高市貴 厙狄迴洛 厙狄盛 薛孤延 張保洛 侯莫陳相》][2]、[《北史・朱瑞 叱列延慶 斛斯椿 賈顯度 樊子鵠 侯深 賀拔允 侯莫陳悅 念賢 梁覽 雷紹 毛遐 乙弗朗》][35] | [JSON](qea_8re_21l_AAC.json) |
| `AB` | 賀拔勝 | [《周書・列傳第6 賀拔勝 弟岳 兄允 侯莫陳悅 念賢》][2389] | [JSON](qea_8re_21l_AB.json) |
| `AC` | 賀拔岳 | [《魏書・朱瑞 叱列延慶 斛斯椿 賈顯度 樊子鵠 賀拔勝 侯莫陳悅 侯淵》][2286]、[《周書・列傳第6 賀拔勝 弟岳 兄允 侯莫陳悅 念賢》][2389] | [JSON](qea_8re_21l_AC.json) |
| `ACA` | 賀拔緯 | [《北史・朱瑞 叱列延慶 斛斯椿 賈顯度 樊子鵠 侯深 賀拔允 侯莫陳悅 念賢 梁覽 雷紹 毛遐 乙弗朗》][35]、[《周書・帝紀第5 武帝上》][2382]、[《周書・列傳第6 賀拔勝 弟岳 兄允 侯莫陳悅 念賢》][2389] | [JSON](qea_8re_21l_ACA.json) |
| `ACB` | 賀拔仲華 | [《周書・列傳第6 賀拔勝 弟岳 兄允 侯莫陳悅 念賢》][2389] | [JSON](qea_8re_21l_ACB.json) |

</details>

<details><summary><code>qfe_gev_wl7</code> 馮該（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 馮該 | [《晉書・叛臣二》][705] | [JSON](qfe_gev_wl7.json) |
| `A` | 山靖〔馮該子〕 | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1983]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1982] | [JSON](qfe_gev_wl7_A.json) |

</details>

<details><summary><code>qfk_09j_fhe</code> 胡綜（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 胡綜 | [《三國志・是儀胡綜傳》][1690] | [JSON](qfk_09j_fhe.json) |
| `A` | 胡沖 | [《三國志・是儀胡綜傳》][1690] | [JSON](qfk_09j_fhe_A.json) |

</details>

<details><summary><code>qg7_n12_fne</code> 審食其（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 審食其 | [《史記・酈生陸賈列傳》][1790] | [JSON](qg7_n12_fne.json) |
| `*A` | 審卿 | [《史記・淮南衡山列傳》][1811] | [JSON](qg7_n12_fne_%2AA.json) |

</details>

<details><summary><code>qg9_1fj_csb</code> 愛新覺羅錫春（禮親王）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 愛新覺羅錫春（禮親王） | [《清史稿・卷216》][1501] | [JSON](qg9_1fj_csb.json) |
| `A` | 愛新覺羅全齡（禮親王） | [《清史稿・卷216》][1501]、[《清史稿》卷162（宗支表格選錄）][2480] | [JSON](qg9_1fj_csb_A.json) |
| `AA` | 愛新覺羅世鐸（禮親王） | [《清史稿・卷24》][1495]、[《清史稿・卷216》][1501]、[《清史稿》卷162（宗支表格選錄）][2480] | [JSON](qg9_1fj_csb_AA.json) |
| `AAA` | 愛新覺羅誠厚（禮親王） | [《清史稿・卷216》][1501] | [JSON](qg9_1fj_csb_AAA.json) |

</details>

<details><summary><code>qh8_95j_eh2</code> 獻舞（蔡哀侯）（10 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 獻舞（蔡哀侯） | [《史記・管蔡世家》][1728] | [JSON](qh8_95j_eh2.json) |
| `A` | 肸（蔡繆侯） | [《史記・管蔡世家》][1728] | [JSON](qh8_95j_eh2_A.json) |
| `AA` | 果（蔡莊侯） | [《史記・管蔡世家》][1728] | [JSON](qh8_95j_eh2_AA.json) |
| `AAA` | 申（蔡文侯） | [《史記・管蔡世家》][1728] | [JSON](qh8_95j_eh2_AAA.json) |
| `AAAA` | 固（蔡景侯） | [《史記・管蔡世家》][1728] | [JSON](qh8_95j_eh2_AAAA.json) |
| `AAAAA` | 般（蔡靈侯） | [《史記・管蔡世家》][1728] | [JSON](qh8_95j_eh2_AAAAA.json) |
| `AAAAAA` | 友（蔡隱太子） | [《史記・管蔡世家》][1728] | [JSON](qh8_95j_eh2_AAAAAA.json) |
| `AAAAAAA` | 東國（蔡悼侯） | [《史記・管蔡世家》][1728] | [JSON](qh8_95j_eh2_AAAAAAA.json) |
| `AAAAB` | 廬（蔡平侯） | [《史記・管蔡世家》][1728] | [JSON](qh8_95j_eh2_AAAAB.json) |
| `AAAABA` | 平侯子（被東國攻者未名） | [《史記・管蔡世家》][1728] | [JSON](qh8_95j_eh2_AAAABA.json) |

</details>

<details><summary><code>qhp_lk5_t1e</code> 李延年父（未名）（佞幸列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李延年父（未名） | [《史記・佞幸列傳》][1818] | [JSON](qhp_lk5_t1e.json) |
| `A` | 李延年 | [《史記・佞幸列傳》][1818] | [JSON](qhp_lk5_t1e_A.json) |

</details>

<details><summary><code>qid_wbb_2pi</code> 孔景偉（孔範曾祖）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孔景偉（孔範曾祖） | [《南史・恩倖》][1475] | [JSON](qid_wbb_2pi.json) |
| `A` | 孔滔（孔範祖） | [《南史・恩倖》][1475] | [JSON](qid_wbb_2pi_A.json) |
| `AA` | 孔岱（孔範父） | [《南史・恩倖》][1475] | [JSON](qid_wbb_2pi_AA.json) |
| `AAA` | 孔範（字法言） | [《南史・恩倖》][1475] | [JSON](qid_wbb_2pi_AAA.json) |

</details>

<details><summary><code>qil_wym_gc2</code> 歐陽景達（歐陽頠祖）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 歐陽景達（歐陽頠祖） | [《陳書・列傳第三: 侯瑱 歐陽頠 吳明徹 裴子烈》][84] | [JSON](qil_wym_gc2.json) |
| `A` | 歐陽僧寶（歐陽頠父） | [《陳書・列傳第三: 侯瑱 歐陽頠 吳明徹 裴子烈》][84] | [JSON](qil_wym_gc2_A.json) |
| `AA` | 歐陽頠（字靖世） | [《陳書・列傳第三: 侯瑱 歐陽頠 吳明徹 裴子烈》][84]、[《陳書・列傳第十一: 王沖 王通 袁敬》][100] | [JSON](qil_wym_gc2_AA.json) |
| `AAA` | 歐陽紇（歐陽頠子，字奉聖） | [《陳書・列傳第十一: 王沖 王通 袁敬》][100] | [JSON](qil_wym_gc2_AAA.json) |

</details>

<details><summary><code>qjj_gxp_4nj</code> 鄭子裕（10 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 鄭子裕 | [《全唐文・卷220》][1512] | [JSON](qjj_gxp_4nj.json) |
| `A` | 鄭宏諒 | [《全唐文・卷220》][1512] | [JSON](qjj_gxp_4nj_A.json) |
| `AA` | 鄭仁愷 | [《全唐文・卷220》][1512] | [JSON](qjj_gxp_4nj_AA.json) |
| `AAA` | 鄭愛客 | [《全唐文・卷220》][1512] | [JSON](qjj_gxp_4nj_AAA.json) |
| `AAB` | 鄭真客 | [《全唐文・卷220》][1512] | [JSON](qjj_gxp_4nj_AAB.json) |
| `AAC` | 鄭智度 | [《全唐文・卷220》][1512] | [JSON](qjj_gxp_4nj_AAC.json) |
| `AAD` | 鄭固忠 | [《全唐文・卷220》][1512] | [JSON](qjj_gxp_4nj_AAD.json) |
| `AAE` | 鄭慈明 | [《全唐文・卷220》][1512] | [JSON](qjj_gxp_4nj_AAE.json) |
| `AAF` | 鄭信卿 | [《全唐文・卷220》][1512] | [JSON](qjj_gxp_4nj_AAF.json) |
| `AAG` | 鄭光嚴 | [《全唐文・卷220》][1512] | [JSON](qjj_gxp_4nj_AAG.json) |

</details>

<details><summary><code>qjs_3hl_6ck</code> 公子發（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 公子發 | [《春秋左傳注疏・卷三十》][2464] | [JSON](qjs_3hl_6ck.json) |
| `A` | 子産 | [《史記・鄭世家》][1735] | [JSON](qjs_3hl_6ck_A.json) |

</details>

<details><summary><code>qk9_ejk_fnc</code> 洩父（9 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 洩父 | [《史記・周本紀》][1714] | [JSON](qk9_ejk_fnc.json) |
| `A` | 桓王 | [《史記・周本紀》][1714] | [JSON](qk9_ejk_fnc_A.json) |
| `AA` | 莊王 | [《史記・周本紀》][1714] | [JSON](qk9_ejk_fnc_AA.json) |
| `AAA` | 胡〔張昭論所稱周莊王子〕 | [《三國志・張顧諸葛步傳》][1615] | [JSON](qk9_ejk_fnc_AAA.json) |
| `AAB` | 釐王 | [《史記・周本紀》][1714] | [JSON](qk9_ejk_fnc_AAB.json) |
| `AABA` | 惠王 | [《史記・周本紀》][1714] | [JSON](qk9_ejk_fnc_AABA.json) |
| `AABAA` | 襄王 | [《史記・周本紀》][1714] | [JSON](qk9_ejk_fnc_AABAA.json) |
| `AABAAA` | 頃王 | [《史記・周本紀》][1714] | [JSON](qk9_ejk_fnc_AABAAA.json) |
| `AABAAAA` | 匡王 | [《史記・周本紀》][1714] | [JSON](qk9_ejk_fnc_AABAAAA.json) |

</details>

<details><summary><code>qkm_hps_nmk</code> 劉爽（劉秀之祖）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉爽（劉秀之祖） | [《宋書・劉秀之 顧琛 顧覬之》][2132] | [JSON](qkm_hps_nmk.json) |
| `A` | 劉仲道（劉秀之父） | [《宋書・劉秀之 顧琛 顧覬之》][2132] | [JSON](qkm_hps_nmk_A.json) |
| `AA` | 劉秀之（字道寶） | [《宋書・劉秀之 顧琛 顧覬之》][2132] | [JSON](qkm_hps_nmk_AA.json) |

</details>

<details><summary><code>qok_ik2_99j</code> 壽（齊悼惠王世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 壽 | [《史記・齊悼惠王世家》][1745] | [JSON](qok_ik2_99j.json) |
| `A` | 次景 | [《史記・齊悼惠王世家》][1745] | [JSON](qok_ik2_99j_A.json) |

</details>

<details><summary><code>qpj_a5j_hdv</code> 愛新覺羅載灃（清醇親王）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 愛新覺羅載灃（清醇親王） | [《清史稿・卷25》][1498]、[《清史稿・卷221》][1508] | [JSON](qpj_a5j_hdv.json) |
| `A` | 愛新覺羅溥儀（清皇帝） | [《清史稿・卷25》][1498] | [JSON](qpj_a5j_hdv_A.json) |

</details>

<details><summary><code>qpk_4pt_y6r</code> 晉康帝（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 晉康帝 | [《晉書・庾亮》][633] | [JSON](qpk_4pt_y6r.json) |
| `A` | 晉穆帝 | [《晉書・后妃下》][342] | [JSON](qpk_4pt_y6r_A.json) |

</details>

<details><summary><code>qsd_v11_ya1</code> 宏（王懿祖）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 宏（王懿祖） | [《南史・王懿　到彥之　垣護之　張興世》][1397]、[《宋書・趙倫之 王懿 張邵》][1961]、[《宋書・趙倫之 王懿 張邵》][1960] | [JSON](qsd_v11_ya1.json) |
| `A` | 苖（王懿父） | [《南史・王懿　到彥之　垣護之　張興世》][1397]、[《宋書・趙倫之 王懿 張邵》][1961]、[《宋書・趙倫之 王懿 張邵》][1960] | [JSON](qsd_v11_ya1_A.json) |
| `AA` | 王仲徳〔劉義隆鎮北將軍〕 | [《宋書・趙倫之 王懿 張邵》][1961]、[《宋書・趙倫之 王懿 張邵》][1960] | [JSON](qsd_v11_ya1_AA.json) |
| `AAA` | 正脩（王懿子） | [《南史・王懿　到彥之　垣護之　張興世》][1396]、[《宋書・趙倫之 王懿 張邵》][1961]、[《宋書・趙倫之 王懿 張邵》][1960] | [JSON](qsd_v11_ya1_AAA.json) |

</details>

<details><summary><code>qvt_eq1_lcf</code> 蕭道賜（66 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蕭道賜 | [《梁書・武帝上》][823] | [JSON](qvt_eq1_lcf.json) |
| `A` | 蕭順之 | [《資治通鑑・齊紀三》][2435] | [JSON](qvt_eq1_lcf_A.json) |
| `AA` | 蕭恢 | [《梁書・太祖五王》][882] | [JSON](qvt_eq1_lcf_AA.json) |
| `AAA` | 蕭循（宜豐侯） | [《陳書・列傳第十一: 王沖 王通 袁敬》][97]、[《南史・王誕　王華　王惠　王彧》][1359]、[《資治通鑑・梁紀二十》][2445] | [JSON](qvt_eq1_lcf_AAA.json) |
| `AAB` | 蕭範（字世儀，鄱陽王） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][899] | [JSON](qvt_eq1_lcf_AAB.json) |
| `AABA` | 蕭嗣（字長胤） | [《梁書・太祖五王》][883]、[《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][899]、[《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][942] | [JSON](qvt_eq1_lcf_AABA.json) |
| `AB` | 蕭令嫕（義興昭長公主） | [《南史・王誕　王華　王惠　王彧》][1349] | [JSON](qvt_eq1_lcf_AB.json) |
| `AC` | 蕭懿（長沙宣武王） | [《南齊書・魏虜》][1215] | [JSON](qvt_eq1_lcf_AC.json) |
| `ACA` | 蕭淵明（梁貞陽侯，長沙宣武王懿子） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][905] | [JSON](qvt_eq1_lcf_ACA.json) |
| `AD` | 蕭敷（永陽昭王） | [《梁書・皇后》][847]、[《南史・后妃下》][1269]、[《南史・后妃下》][1271] | [JSON](qvt_eq1_lcf_AD.json) |
| `AE` | 蕭暢（衡陽宣王） | [《南齊書・宗室》][1145] | [JSON](qvt_eq1_lcf_AE.json) |
| `AF` | 蕭偉（南平元襄王） | [《梁書・太祖五王》][880] | [JSON](qvt_eq1_lcf_AF.json) |
| `AG` | 新安公主〔梁武帝妹〕 | [《陳書・列傳第十一: 王沖 王通 袁敬》][94]、[《陳書・列傳第十一: 王沖 王通 袁敬》][101] | [JSON](qvt_eq1_lcf_AG.json) |
| `AH` | 始興王憺 | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1391]、[《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1376] | [JSON](qvt_eq1_lcf_AH.json) |
| `AHA` | 繁昌主 | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][872]、[《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1391]、[《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1376] | [JSON](qvt_eq1_lcf_AHA.json) |
| `AI` | 梁武帝衍 | [《梁書・謝朏 弟子覽》][856] | [JSON](qvt_eq1_lcf_AI.json) |
| `AIA` | 蕭玉姚 | [《梁書・皇后》][844]、[《梁書・皇后》][845]、[《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][895]、[《南史・后妃下》][1267] | [JSON](qvt_eq1_lcf_AIA.json) |
| `AIB` | 蕭玉婉 | [《梁書・皇后》][844]、[《梁書・皇后》][845]、[《南史・后妃下》][1267] | [JSON](qvt_eq1_lcf_AIB.json) |
| `AIC` | 蕭績（字世謹） | [《梁書・高祖三王》][913] | [JSON](qvt_eq1_lcf_AIC.json) |
| `AICA` | 蕭會理（字長才，南康王績子） | [《梁書・高祖三王》][910] | [JSON](qvt_eq1_lcf_AICA.json) |
| `AICB` | 蕭通理（字仲宣，祁陽侯） | [《梁書・高祖三王》][910] | [JSON](qvt_eq1_lcf_AICB.json) |
| `AICC` | 蕭乂理（字季英，安樂侯） | [《梁書・高祖三王》][919] | [JSON](qvt_eq1_lcf_AICC.json) |
| `AID` | 蕭紀（武陵王） | [《梁書・高祖三王》][909]、[《梁書・豫章王綜 武陵王紀 臨賀王正德 河東王譽》][960] | [JSON](qvt_eq1_lcf_AID.json) |
| `AIE` | 蕭玉志（梁安吉公主，王實妻） | [《南史・王誕　王華　王惠　王彧》][1367] | [JSON](qvt_eq1_lcf_AIE.json) |
| `AIF` | 梁永嘉公主（王銓妻） | [《南史・王誕　王華　王惠　王彧》][1349]、[《文獻通考・卷二百五十八》][2290] | [JSON](qvt_eq1_lcf_AIF.json) |
| `AIG` | 蕭續（梁廬陵威王） | [《梁書・高祖三王》][918] | [JSON](qvt_eq1_lcf_AIG.json) |
| `AIGA` | 蕭安（梁書所載蕭續長子） | [《梁書・高祖三王》][918] | [JSON](qvt_eq1_lcf_AIGA.json) |
| `AIH` | 蕭玉嬛（梁永康公主） | [《梁書・皇后》][845]、[《南史・后妃下》][1267] | [JSON](qvt_eq1_lcf_AIH.json) |
| `AII` | 長城公主（梁武帝女、柳偃妻） | [《陳書・皇后》][73] | [JSON](qvt_eq1_lcf_AII.json) |
| `AIJ` | 蕭統 | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][890]、[《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][892] | [JSON](qvt_eq1_lcf_AIJ.json) |
| `AIJA` | 蕭譽（梁河東王） | [《陳書・列傳第十一: 王沖 王通 袁敬》][97]、[《梁書・高祖三王》][917] | [JSON](qvt_eq1_lcf_AIJA.json) |
| `AIJB` | 蕭詧（字理孫，梁昭明太子統第三子） | [《周書・列傳第40 蕭詧》][2414] | [JSON](qvt_eq1_lcf_AIJB.json) |
| `AIJBA` | 蕭巋（字仁遠，後梁明帝） | [《周書・列傳第40 蕭詧》][2414] | [JSON](qvt_eq1_lcf_AIJBA.json) |
| `AIJBAA` | 蕭瓛（字欽文，後梁義興王） | [《周書・列傳第40 蕭詧》][2413] | [JSON](qvt_eq1_lcf_AIJBAA.json) |
| `AIJBAB` | 蕭氏（隋皇后） | [《北史・隋宗室諸王》][50]、[《隋書・后妃》][2183]、[《隋書・后妃》][2184] | [JSON](qvt_eq1_lcf_AIJBAB.json) |
| `AIJBAZ` | 蕭瑀〔宋國公〕 | [《舊唐書・列傳第十三: 封倫 蕭瑀 裴矩 宇文士及》][760] | [JSON](qvt_eq1_lcf_AIJBAZ.json) |
| `AIJBAZA` | 蕭銳 | [《舊唐書・列傳第十三: 封倫 蕭瑀 裴矩 宇文士及》][760]、[《唐會要・卷六　公主》][2252]、[《新唐書・諸帝公主》][2318]、[新唐書卷71下宰相世系表（選列）][2487] | [JSON](qvt_eq1_lcf_AIJBAZA.json) |
| `AIJBAZAA` | 蕭守業 | [新唐書卷71下宰相世系表（選列）][2487] | [JSON](qvt_eq1_lcf_AIJBAZAA.json) |
| `AIJBAZAB` | 蕭守道 | [新唐書卷71下宰相世系表（選列）][2487] | [JSON](qvt_eq1_lcf_AIJBAZAB.json) |
| `AIJBAZABA` | 蕭籍 | [新唐書卷71下宰相世系表（選列）][2487] | [JSON](qvt_eq1_lcf_AIJBAZABA.json) |
| `AIJBAZAC` | 蕭守規 | [新唐書卷71下宰相世系表（選列）][2487] | [JSON](qvt_eq1_lcf_AIJBAZAC.json) |
| `AIJBAZB` | 蕭鍇 | [新唐書卷71下宰相世系表（選列）][2487] | [JSON](qvt_eq1_lcf_AIJBAZB.json) |
| `AIJBAZC` | 蕭釴 | [《全唐文・卷396》][1518]、[新唐書卷71下宰相世系表（選列）][2487] | [JSON](qvt_eq1_lcf_AIJBAZC.json) |
| `AIJBAZCA` | 惠源 | [《全唐文・卷396》][1518] | [JSON](qvt_eq1_lcf_AIJBAZCA.json) |
| `AIJBAZCB` | 蕭恕 | [《舊唐書・列傳第一百三十五下: 良吏下 裴懷古 張知謇 楊元琰 倪若水 李浚 陽嶠 姜師度 強循 潘好禮 楊茂謙 楊諲 崔隱甫 李尚隱 呂諲 蕭定 蔣沇 李惠登 任迪簡 范傳正 袁滋 薛蘋 閻濟美》][818]、[新唐書卷71下宰相世系表（選列）][2487] | [JSON](qvt_eq1_lcf_AIJBAZCB.json) |
| `AIJBAZCBA` | 蕭定 | [《舊唐書・列傳第一百三十五下: 良吏下 裴懷古 張知謇 楊元琰 倪若水 李浚 陽嶠 姜師度 強循 潘好禮 楊茂謙 楊諲 崔隱甫 李尚隱 呂諲 蕭定 蔣沇 李惠登 任迪簡 范傳正 袁滋 薛蘋 閻濟美》][818] | [JSON](qvt_eq1_lcf_AIJBAZCBA.json) |
| `AIJBB` | 蕭巖（字義遠，後梁安平王） | [《周書・列傳第40 蕭詧》][2414] | [JSON](qvt_eq1_lcf_AIJBB.json) |
| `AIK` | 邵陵王綸 | [《梁書・高祖三王》][917] | [JSON](qvt_eq1_lcf_AIK.json) |
| `AIKA` | 蕭堅（字長白，邵陵王綸長子） | [《南史・梁武帝諸子》][1451] | [JSON](qvt_eq1_lcf_AIKA.json) |
| `AIKB` | 蕭確（字仲正，永安侯） | [《梁書・高祖三王》][916] | [JSON](qvt_eq1_lcf_AIKB.json) |
| `AIKC` | 蕭躓（大寶元年隨邵陵王綸出走） | [《資治通鑑・梁紀十九》][2443] | [JSON](qvt_eq1_lcf_AIKC.json) |
| `AIL` | 蕭繹（梁元帝） | [《梁書・元帝》][834]、[《梁書・敬帝》][838] | [JSON](qvt_eq1_lcf_AIL.json) |
| `AIM` | 蕭綱 | [《南史・張弘策　庾域　鄭紹叔　呂僧珍　樂藹》][1457] | [JSON](qvt_eq1_lcf_AIM.json) |
| `AIMA` | 蕭大器（宣城王，哀太子） | [《梁書・昭明太子 哀太子 愍懷太子》][849] | [JSON](qvt_eq1_lcf_AIMA.json) |
| `AIMB` | 梁余姚公主（王溥妻） | [《南史・王誕　王華　王惠　王彧》][1349]、[《文獻通考・卷二百五十八》][2290] | [JSON](qvt_eq1_lcf_AIMB.json) |
| `AIMC` | 蕭大連（梁南郡王，字仁靖） | [《梁書・太宗十一王 世祖二子》][947] | [JSON](qvt_eq1_lcf_AIMC.json) |
| `AIMD` | 蕭妙䂮（梁長山公主，南史作妙挈） | [《梁書・皇后》][843]、[《南史・后妃下》][1266] | [JSON](qvt_eq1_lcf_AIMD.json) |
| `AIME` | 蕭大心（梁尋陽王，初封當陽公） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][899] | [JSON](qvt_eq1_lcf_AIME.json) |
| `AIMF` | 海鹽公主〔梁簡文帝第九女〕 | [《南史・張弘策　庾域　鄭紹叔　呂僧珍　樂藹》][1457] | [JSON](qvt_eq1_lcf_AIMF.json) |
| `AIMG` | 安陽公主〔梁簡文帝第十一女〕 | [《梁書・張緬 弟纘 綰》][927]、[《南史・張弘策　庾域　鄭紹叔　呂僧珍　樂藹》][1457] | [JSON](qvt_eq1_lcf_AIMG.json) |
| `AIN` | 湘東王繹 | [《梁書・高祖三王》][917] | [JSON](qvt_eq1_lcf_AIN.json) |
| `AINA` | 蕭方等（忠壯世子，字實相） | [《梁書・太宗十一王 世祖二子》][949] | [JSON](qvt_eq1_lcf_AINA.json) |
| `AINB` | 蕭含貞（益昌公主） | [《梁書・皇后》][846]、[《南史・后妃下》][1268] | [JSON](qvt_eq1_lcf_AINB.json) |
| `AINC` | 蕭方諸（貞惠世子，字智相） | [《梁書・太宗十一王 世祖二子》][949] | [JSON](qvt_eq1_lcf_AINC.json) |
| `AIND` | 蕭方矩（改名元良，愍懷太子） | [《陳書・列傳第十一: 王沖 王通 袁敬》][94] | [JSON](qvt_eq1_lcf_AIND.json) |
| `AIO` | 富陽公主〔梁武帝第四女〕 | [《南史・張弘策　庾域　鄭紹叔　呂僧珍　樂藹》][1457] | [JSON](qvt_eq1_lcf_AIO.json) |

</details>

<details><summary><code>qwt_zhw_3ki</code> 李昞（唐世祖）（152 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李昞（唐世祖） | [《越王李貞墓誌・節錄》][152]、[《舊唐書・本紀第一: 高祖》][717]、[《新唐書・高祖》][2296] | [JSON](qwt_zhw_3ki.json) |
| `A` | 李淵（唐高祖） | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][761]、[《唐會要・卷六　公主》][2252] | [JSON](qwt_zhw_3ki_A.json) |
| `AA` | 李建成〔隱太子〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][761] | [JSON](qwt_zhw_3ki_AA.json) |
| `AAA` | 李承宗〔太原王〕 | [《舊唐書・本紀第一: 高祖》][718]、[《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][761] | [JSON](qwt_zhw_3ki_AAA.json) |
| `AAB` | 李承道〔安陸王〕 | [《舊唐書・本紀第一: 高祖》][718]、[《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][761]、[《資治通鑑・唐紀七》][2450] | [JSON](qwt_zhw_3ki_AAB.json) |
| `AAC` | 李承德〔河東王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][761]、[《資治通鑑・唐紀七》][2450] | [JSON](qwt_zhw_3ki_AAC.json) |
| `AAD` | 李承訓〔武安王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][761]、[《資治通鑑・唐紀七》][2450] | [JSON](qwt_zhw_3ki_AAD.json) |
| `AAE` | 李承明〔汝南王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][761]、[《資治通鑑・唐紀七》][2450] | [JSON](qwt_zhw_3ki_AAE.json) |
| `AAF` | 李承義〔鉅鹿王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][761]、[《資治通鑑・唐紀七》][2450] | [JSON](qwt_zhw_3ki_AAF.json) |
| `AAG` | 李婉順 | [《大唐故秘書少監劉府君墓志銘並序・節錄》][150] | [JSON](qwt_zhw_3ki_AAG.json) |
| `AB` | 李玄霸〔衛王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][761] | [JSON](qwt_zhw_3ki_AB.json) |
| `AC` | 李元吉〔巢王〕 | [《文安縣主墓誌・節錄》][167]、[《舊唐書・本紀第一: 高祖》][718]、[《舊唐書・列傳第十二: 李綱 鄭善果 楊恭仁 皇甫無逸 李大亮》][757]、[《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][761]、[《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][763]、[《資治通鑑・唐紀一》][2448]、[《資治通鑑・唐紀七》][2450] | [JSON](qwt_zhw_3ki_AC.json) |
| `ACA` | 李氏〔文安縣主〕 | [《文安縣主墓誌・節錄》][167] | [JSON](qwt_zhw_3ki_ACA.json) |
| `ACB` | 李承業〔梁郡王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][763]、[《資治通鑑・唐紀七》][2450] | [JSON](qwt_zhw_3ki_ACB.json) |
| `ACC` | 李承鸞〔漁陽王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][763]、[《資治通鑑・唐紀七》][2450] | [JSON](qwt_zhw_3ki_ACC.json) |
| `ACD` | 李承獎〔普安王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][763]、[《資治通鑑・唐紀七》][2450] | [JSON](qwt_zhw_3ki_ACD.json) |
| `ACE` | 李承裕〔江夏王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][763]、[《資治通鑑・唐紀七》][2450] | [JSON](qwt_zhw_3ki_ACE.json) |
| `ACF` | 李承度〔義陽王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][763]、[《資治通鑑・唐紀七》][2450] | [JSON](qwt_zhw_3ki_ACF.json) |
| `ACG` | 李氏〔壽春縣主〕 | [《舊唐書・列傳第十二: 李綱 鄭善果 楊恭仁 皇甫無逸 李大亮》][757] | [JSON](qwt_zhw_3ki_ACG.json) |
| `AD` | 李智雲〔楚王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][761] | [JSON](qwt_zhw_3ki_AD.json) |
| `AE` | 李元亨〔酆王〕 | [《舊唐書・本紀第一: 高祖》][718]、[《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][756]、[《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][761] | [JSON](qwt_zhw_3ki_AE.json) |
| `AF` | 李元景〔荊王〕 | [《資治通鑑・唐紀十五》][2454] | [JSON](qwt_zhw_3ki_AF.json) |
| `AFA` | 李氏〔房遺則妻〕 | [《資治通鑑・唐紀十五》][2454] | [JSON](qwt_zhw_3ki_AFA.json) |
| `AG` | 李元昌〔漢王〕 | [《舊唐書・本紀第一: 高祖》][718]、[《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][761] | [JSON](qwt_zhw_3ki_AG.json) |
| `AH` | 李元嘉〔韓王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][761]、[《舊唐書・列傳第十六: 房玄齡 杜如晦》][770]、[《資治通鑑・唐紀十一》][2452] | [JSON](qwt_zhw_3ki_AH.json) |
| `AI` | 李靈夔〔魯王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][761] | [JSON](qwt_zhw_3ki_AI.json) |
| `AJ` | 李元裕〔鄧王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][761] | [JSON](qwt_zhw_3ki_AJ.json) |
| `AK` | 李元祥〔江王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][761] | [JSON](qwt_zhw_3ki_AK.json) |
| `AL` | 李元名〔舒王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][761] | [JSON](qwt_zhw_3ki_AL.json) |
| `AM` | 李元禮〔徐王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][761] | [JSON](qwt_zhw_3ki_AM.json) |
| `AN` | 李元慶〔道王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][761] | [JSON](qwt_zhw_3ki_AN.json) |
| `AO` | 李鳳〔虢王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][761] | [JSON](qwt_zhw_3ki_AO.json) |
| `AP` | 李元軌〔霍王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][761]、[《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][762]、[《新唐書・則天皇后　中宗》][2298]、[《資治通鑑・唐紀二十》][2456] | [JSON](qwt_zhw_3ki_AP.json) |
| `APA` | 李緒 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][762]、[《新唐書・則天皇后　中宗》][2298]、[《資治通鑑・唐紀二十》][2456] | [JSON](qwt_zhw_3ki_APA.json) |
| `AQ` | 李元懿〔鄭王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][761] | [JSON](qwt_zhw_3ki_AQ.json) |
| `AR` | 李元嬰〔滕王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][761] | [JSON](qwt_zhw_3ki_AR.json) |
| `AS` | 李元則〔彭王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][761] | [JSON](qwt_zhw_3ki_AS.json) |
| `AT` | 李元曉〔密王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][761] | [JSON](qwt_zhw_3ki_AT.json) |
| `AU` | 李元方〔周王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][761] | [JSON](qwt_zhw_3ki_AU.json) |
| `AV` | 李氏〔長沙公主，高祖女〕 | [《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_AV.json) |
| `AW` | 李氏〔襄陽公主，高祖女〕 | [《竇誕墓誌・節錄》][135]、[《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][756]、[《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_AW.json) |
| `AX` | 李氏〔平陽昭公主，高祖女〕 | [《舊唐書・列傳第八: 唐儉 長孫順德 劉弘基 殷嶠 劉政會 柴紹 武士彠》][752]、[《唐會要・卷六　公主》][2252]、[《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_AX.json) |
| `AY` | 李氏〔高密公主，高祖女〕 | [《邳國夫人段氏墓誌・節錄》][142] | [JSON](qwt_zhw_3ki_AY.json) |
| `AZ` | 李氏〔長廣公主，高祖女〕 | [《舊唐書・列傳第十二: 李綱 鄭善果 楊恭仁 皇甫無逸 李大亮》][757] | [JSON](qwt_zhw_3ki_AZ.json) |
| `AΓ` | 李氏〔萬春公主，高祖女〕 | [《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%CE%93.json) |
| `AΔ` | 李氏〔房陵公主，高祖女〕 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][756]、[《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%CE%94.json) |
| `AΘ` | 李氏〔九江公主，高祖女〕 | [《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%CE%98.json) |
| `AΛ` | 李氏〔廬陵公主，高祖女〕 | [《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%CE%9B.json) |
| `AΞ` | 李氏〔南昌公主，高祖女〕 | [《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%CE%9E.json) |
| `AΠ` | 李氏〔安平公主，高祖女〕 | [《舊唐書・列傳第十二: 李綱 鄭善果 楊恭仁 皇甫無逸 李大亮》][757]、[《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%CE%A0.json) |
| `AΣ` | 李氏〔淮南公主，高祖女〕 | [《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%CE%A3.json) |
| `AΦ` | 李氏〔真定公主，高祖女〕 | [《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%CE%A6.json) |
| `AΨ` | 李氏〔衡陽公主，高祖女〕 | [《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%CE%A8.json) |
| `AΩ` | 李氏〔丹陽公主，高祖女〕 | [《舊唐書・列傳第十九: 侯君集 張亮 薛萬徹》][774]、[《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%CE%A9.json) |
| `AБ` | 李氏〔臨海公主，高祖女〕 | [《舊唐書・列傳第七: 裴寂 劉文靜》][751]、[《新唐書・諸帝公主》][2318]、[《新唐書・劉文靜　裴寂》][2322] | [JSON](qwt_zhw_3ki_A%D0%91.json) |
| `AД` | 李氏〔館陶公主，高祖女〕 | [《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%D0%94.json) |
| `AЖ` | 李氏〔安定公主，高祖女〕 | [《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%D0%96.json) |
| `AЗ` | 李氏〔常樂公主，高祖女〕 | [《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%D0%97.json) |
| `AИ` | 李世民（唐太宗） | [《長樂公主墓誌・節錄》][131]、[《邳國夫人段氏墓誌・節錄》][142]、[《越王李貞墓誌・節錄》][152]、[《汝南公主墓誌・節錄》][157]、[《大唐永泰公主誌・全文》][174]、[《舊唐書・本紀第二: 太宗上》][720]、[《舊唐書・本紀第三: 太宗下》][723]、[《舊唐書・本紀第四: 高宗上》][724]、[《舊唐書・后妃上》][746]、[《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][761]、[《舊唐書・列傳第二十六: 太宗諸子》][787]、[《唐會要・卷六　公主》][2252]、[《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%D0%98.json) |
| `AИA` | 李承乾〔恆山王〕 | [《舊唐書・本紀第一: 高祖》][718]、[《舊唐書・列傳第二十六: 太宗諸子》][787] | [JSON](qwt_zhw_3ki_A%D0%98A.json) |
| `AИB` | 李泰〔濮王〕 | [《舊唐書・本紀第一: 高祖》][718]、[《舊唐書・列傳第二十六: 太宗諸子》][787] | [JSON](qwt_zhw_3ki_A%D0%98B.json) |
| `AИC` | 李恪〔吳王〕 | [《舊唐書・本紀第一: 高祖》][718]、[《舊唐書・本紀第四: 高宗上》][725]、[《舊唐書・列傳第二十六: 太宗諸子》][787]、[《新唐書・高宗》][2297]、[《資治通鑑・唐紀十五》][2454] | [JSON](qwt_zhw_3ki_A%D0%98C.json) |
| `AИD` | 李愔〔蜀王〕 | [《舊唐書・列傳第二十六: 太宗諸子》][787] | [JSON](qwt_zhw_3ki_A%D0%98D.json) |
| `AИE` | 李祐〔庶人〕 | [《舊唐書・列傳第二十六: 太宗諸子》][787] | [JSON](qwt_zhw_3ki_A%D0%98E.json) |
| `AИF` | 李貞〔越王〕 | [《越王李貞墓誌・節錄》][152]、[《舊唐書・列傳第二十六: 太宗諸子》][787] | [JSON](qwt_zhw_3ki_A%D0%98F.json) |
| `AИG` | 李囂〔江王〕 | [《舊唐書・列傳第二十六: 太宗諸子》][787] | [JSON](qwt_zhw_3ki_A%D0%98G.json) |
| `AИH` | 李慎〔紀王〕 | [《舊唐書・列傳第二十六: 太宗諸子》][787] | [JSON](qwt_zhw_3ki_A%D0%98H.json) |
| `AИI` | 李福〔趙王〕 | [《舊唐書・列傳第二十六: 太宗諸子》][787] | [JSON](qwt_zhw_3ki_A%D0%98I.json) |
| `AИJ` | 李明〔曹王〕 | [《舊唐書・列傳第二十六: 太宗諸子》][787] | [JSON](qwt_zhw_3ki_A%D0%98J.json) |
| `AИK` | 李惲〔蔣王〕 | [《舊唐書・列傳第二十六: 太宗諸子》][787] | [JSON](qwt_zhw_3ki_A%D0%98K.json) |
| `AИL` | 李寬〔楚王〕 | [《舊唐書・列傳第二十六: 太宗諸子》][787] | [JSON](qwt_zhw_3ki_A%D0%98L.json) |
| `AИM` | 李簡〔代王〕 | [《舊唐書・列傳第二十六: 太宗諸子》][787] | [JSON](qwt_zhw_3ki_A%D0%98M.json) |
| `AИN` | 李氏〔襄城公主，太宗女〕 | [《舊唐書・列傳第十三: 封倫 蕭瑀 裴矩 宇文士及》][760]、[《唐會要・卷六　公主》][2252]、[《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%D0%98N.json) |
| `AИO` | 李氏〔汝南公主，太宗女〕 | [《汝南公主墓誌・節錄》][157]、[《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%D0%98O.json) |
| `AИP` | 李氏〔南平公主，太宗女〕 | [《舊唐書・列傳第二十: 王珪 戴冑 岑文本 杜正倫》][776]、[《唐會要・卷六　公主》][2252]、[《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%D0%98P.json) |
| `AИQ` | 李氏〔遂安公主，太宗女〕 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][756]、[《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%D0%98Q.json) |
| `AИR` | 李氏〔長樂公主，太宗女〕 | [《長樂公主墓誌・節錄》][131] | [JSON](qwt_zhw_3ki_A%D0%98R.json) |
| `AИS` | 李氏〔豫章公主，太宗女〕 | [《舊唐書・列傳第八: 唐儉 長孫順德 劉弘基 殷嶠 劉政會 柴紹 武士彠》][753]、[《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%D0%98S.json) |
| `AИT` | 李氏〔巴陵公主，太宗女〕 | [《舊唐書・本紀第四: 高宗上》][725]、[《舊唐書・列傳第八: 唐儉 長孫順德 劉弘基 殷嶠 劉政會 柴紹 武士彠》][752]、[《新唐書・高宗》][2297]、[《新唐書・諸帝公主》][2318]、[《資治通鑑・唐紀十五》][2453]、[《資治通鑑・唐紀十五》][2454] | [JSON](qwt_zhw_3ki_A%D0%98T.json) |
| `AИU` | 李氏〔普安公主，太宗女〕 | [《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%D0%98U.json) |
| `AИV` | 李氏〔東陽公主，太宗女〕 | [《舊唐書・列傳第十五: 高士廉 長孫無忌》][764]、[《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%D0%98V.json) |
| `AИW` | 李氏〔臨川公主，太宗女〕 | [《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%D0%98W.json) |
| `AИX` | 李敬〔清河公主，太宗女〕 | [《舊唐書・列傳第十八: 尉遲敬德 秦叔寶 程知節 段志玄 張公謹》][772]、[《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%D0%98X.json) |
| `AИY` | 李淑〔蘭陵公主，太宗女〕 | [《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%D0%98Y.json) |
| `AИZ` | 李氏〔晉安公主，太宗女〕 | [《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%D0%98Z.json) |
| `AИΓ` | 李氏〔安康公主，太宗女〕 | [《唐會要・卷六　公主》][2253]、[《唐會要・卷21》][2254]、[《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%D0%98%CE%93.json) |
| `AИΔ` | 李氏〔新興公主，太宗女〕 | [《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%D0%98%CE%94.json) |
| `AИΘ` | 李氏〔城陽公主，太宗女〕 | [《薛崇簡墓誌・節錄》][171]、[《薛崇允墓誌・節錄》][172]、[《舊唐書・列傳第十六: 房玄齡 杜如晦》][768]、[《新唐書・諸帝公主》][2318]、[《新唐書・房玄齡　杜如晦》][2329] | [JSON](qwt_zhw_3ki_A%D0%98%CE%98.json) |
| `AИΛ` | 李氏〔高陽公主，太宗女〕 | [《資治通鑑・唐紀十五》][2454] | [JSON](qwt_zhw_3ki_A%D0%98%CE%9B.json) |
| `AИΞ` | 李氏〔金山公主，太宗女〕 | [《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%D0%98%CE%9E.json) |
| `AИΠ` | 李氏〔晉陽公主，太宗女〕 | [《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A0.json) |
| `AИΣ` | 李氏〔常山公主，太宗女〕 | [《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A3.json) |
| `AИΦ` | 李氏〔新城公主，太宗女〕 | [《新唐書・諸帝公主》][2318]、[《新唐書・長孫無忌　褚遂良　韓瑗　來濟　李義琰　上官儀》][2343] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A6.json) |
| `AИΨ` | 李治（唐高宗） | [《舊唐書・本紀第七: 中宗 睿宗》][729] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8.json) |
| `AИΨA` | 李賢〔章懷太子〕 | [《舊唐書・列傳第三十六: 高宗中宗諸子》][803] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8A.json) |
| `AИΨB` | 李忠〔燕王〕 | [《舊唐書・列傳第三十六: 高宗中宗諸子》][803] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8B.json) |
| `AИΨC` | 李孝〔原王〕 | [《舊唐書・列傳第三十六: 高宗中宗諸子》][803] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8C.json) |
| `AИΨD` | 李上金〔澤王〕 | [《舊唐書・列傳第三十六: 高宗中宗諸子》][803] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8D.json) |
| `AИΨE` | 李素節〔許王〕 | [《舊唐書・列傳第三十六: 高宗中宗諸子》][803] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8E.json) |
| `AИΨF` | 李氏〔義陽公主，高宗女〕 | [《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8F.json) |
| `AИΨG` | 李氏〔高安公主，高宗女〕 | [《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8G.json) |
| `AИΨH` | 李氏〔太平公主，高宗女〕 | [《資治通鑑・唐紀二十》][2457] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8H.json) |
| `AИΨI` | 李弘（唐孝敬皇帝） | [《舊唐書・列傳第三十六: 高宗中宗諸子》][803]、[《舊唐書・列傳第三十六: 高宗中宗諸子》][804] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8I.json) |
| `AИΨJ` | 李旦（唐睿宗） | [《舊唐書・列傳第四十五: 睿宗諸子》][811] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8J.json) |
| `AИΨJA` | 李氏〔壽昌公主，睿宗女〕 | [《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JA.json) |
| `AИΨJB` | 李氏〔安興昭懷公主，睿宗女〕 | [《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JB.json) |
| `AИΨJC` | 李氏〔荊山公主，睿宗女〕 | [《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JC.json) |
| `AИΨJD` | 李氏〔淮陽公主，睿宗女〕 | [《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JD.json) |
| `AИΨJE` | 李華〔代國公主，睿宗女〕 | [《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JE.json) |
| `AИΨJF` | 李氏〔涼國公主，睿宗女〕 | [《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JF.json) |
| `AИΨJG` | 李氏〔薛國公主，睿宗女〕 | [《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JG.json) |
| `AИΨJH` | 李氏〔鄎國公主，睿宗女〕 | [《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JH.json) |
| `AИΨJI` | 李氏〔金仙公主，睿宗女〕 | [《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JI.json) |
| `AИΨJJ` | 李氏〔玉真公主，睿宗女〕 | [《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JJ.json) |
| `AИΨJK` | 李氏〔霍國公主，睿宗女〕 | [《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JK.json) |
| `AИΨJL` | 李隆基（唐玄宗） | [《舊唐書・本紀第八: 玄宗上》][731]、[《舊唐書・本紀第十: 肅宗》][732]、[《新唐書・諸帝公主》][2320] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JL.json) |
| `AИΨJLA` | 李亨（唐肅宗） | [《舊唐書・本紀第十: 肅宗》][732]、[《舊唐書・本紀第十一: 代宗》][734]、[《新唐書・諸帝公主》][2320] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JLA.json) |
| `AИΨJLAA` | 李豫（唐代宗） | [《舊唐書・本紀第十一: 代宗》][734]、[《舊唐書・本紀第十二: 德宗上》][736]、[《舊唐書・后妃下》][749]、[《舊唐書・列傳第六十六: 肅宗代宗諸子》][813]、[《唐會要・卷3》][2251]、[《新唐書・后妃下》][2315] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JLAA.json) |
| `AИΨJLAAA` | 李适（唐德宗） | [《舊唐書・本紀第十二: 德宗上》][736]、[《舊唐書・本紀第十四: 順宗 憲宗上》][737] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JLAAA.json) |
| `AИΨJLAAAA` | 李誦（唐順宗） | [《舊唐書・本紀第十四: 順宗 憲宗上》][737] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JLAAAA.json) |
| `AИΨJLAAAAA` | 李純（唐憲宗） | [《舊唐書・本紀第十四: 順宗 憲宗上》][737]、[《舊唐書・本紀第十六: 穆宗》][738]、[《舊唐書・本紀第十八下: 宣宗》][741] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JLAAAAA.json) |
| `AИΨJLAAAAAA` | 李忱（唐宣宗） | [《舊唐書・本紀第十八下: 宣宗》][741]、[《舊唐書・本紀第十九上: 懿宗》][742] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JLAAAAAA.json) |
| `AИΨJLAAAAAAA` | 李漼（唐懿宗） | [《舊唐書・本紀第十九上: 懿宗》][742]、[《舊唐書・本紀第十九下: 僖宗》][743] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JLAAAAAAA.json) |
| `AИΨJLAAAAAAAA` | 李儇（唐僖宗） | [《舊唐書・本紀第十九下: 僖宗》][743] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JLAAAAAAAA.json) |
| `AИΨJLAAAAAB` | 李恒（唐穆宗） | [《舊唐書・本紀第十六: 穆宗》][738]、[《舊唐書・本紀第十七上: 敬宗 文宗上》][739]、[《舊唐書・本紀第十八上: 武宗》][740] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JLAAAAAB.json) |
| `AИΨJLAAAAABA` | 李湛（唐敬宗） | [《舊唐書・本紀第十七上: 敬宗 文宗上》][739] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JLAAAAABA.json) |
| `AИΨJLAAAAABB` | 李炎（唐武宗） | [《舊唐書・本紀第十八上: 武宗》][740] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JLAAAAABB.json) |
| `AИΨJLAAB` | 李迥 | [《舊唐書・本紀第十一: 代宗》][733] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JLAAB.json) |
| `AИΨJLAAC` | 李氏〔華陽公主〕 | [《舊唐書・本紀第十一: 代宗》][733]、[《舊唐書・后妃下》][749]、[《新唐書・后妃下》][2315]、[《新唐書・諸帝公主》][2319] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JLAAC.json) |
| `AИΨJLAB` | 宿國公主 | [《新唐書・諸帝公主》][2320] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JLAB.json) |
| `AИΨJLB` | 衛國公主 | [《新唐書・諸帝公主》][2320] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JLB.json) |
| `AИΨJM` | 李捴 | [《睿宗豆盧貴妃墓誌・節錄》][137]、[《舊唐書・列傳第四十五: 睿宗諸子》][811]、[《新唐書・睿宗　玄宗》][2299] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JM.json) |
| `AИΨJN` | 李憲 | [《舊唐書・列傳第四十五: 睿宗諸子》][811] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JN.json) |
| `AИΨJNA` | 李璡 | [《舊唐書・列傳第四十五: 睿宗諸子》][811] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JNA.json) |
| `AИΨJNB` | 李嗣莊 | [《舊唐書・列傳第四十五: 睿宗諸子》][811] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JNB.json) |
| `AИΨJNC` | 李琳 | [《舊唐書・列傳第四十五: 睿宗諸子》][811] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JNC.json) |
| `AИΨJND` | 李璹 | [《舊唐書・列傳第四十五: 睿宗諸子》][811] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JND.json) |
| `AИΨJNE` | 李珣 | [《舊唐書・列傳第四十五: 睿宗諸子》][811] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JNE.json) |
| `AИΨJNF` | 李瑀 | [《舊唐書・列傳第四十五: 睿宗諸子》][811] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JNF.json) |
| `AИΨJNG` | 李玢 | [《舊唐書・列傳第四十五: 睿宗諸子》][811] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JNG.json) |
| `AИΨJNH` | 李珽 | [《舊唐書・列傳第四十五: 睿宗諸子》][811] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JNH.json) |
| `AИΨJNI` | 李琯 | [《舊唐書・列傳第四十五: 睿宗諸子》][811] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JNI.json) |
| `AИΨJNJ` | 李璀 | [《舊唐書・列傳第四十五: 睿宗諸子》][811] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JNJ.json) |
| `AИΨK` | 李顯（唐中宗） | [《大唐永泰公主誌・全文》][174]、[《舊唐書・本紀第七: 中宗 睿宗》][729]、[《舊唐書・后妃上》][746]、[《舊唐書・后妃上》][748]、[《舊唐書・列傳第三十六: 高宗中宗諸子》][803]、[《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8K.json) |
| `AИΨKA` | 李氏〔新都公主，中宗女〕 | [《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8KA.json) |
| `AИΨKB` | 李氏〔宜城公主，中宗女〕 | [《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8KB.json) |
| `AИΨKC` | 李氏〔長寧公主，中宗女〕 | [《舊唐書・列傳第十二: 李綱 鄭善果 楊恭仁 皇甫無逸 李大亮》][757]、[《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8KC.json) |
| `AИΨKD` | 李氏〔永泰公主，中宗女〕 | [《大唐永泰公主誌・全文》][174]、[《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8KD.json) |
| `AИΨKE` | 李氏〔定安公主，中宗女〕 | [《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8KE.json) |
| `AИΨKF` | 李氏〔永壽公主，中宗女〕 | [《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8KF.json) |
| `AИΨKG` | 李裹兒〔安樂公主，中宗女〕 | [《舊唐書・外戚》][817]、[《新唐書・三宗諸子》][2317]、[《新唐書・諸帝公主》][2318]、[《資治通鑑・唐紀二十五》][2458] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8KG.json) |
| `AИΨKH` | 李氏〔成安公主，中宗女〕 | [《新唐書・諸帝公主》][2318] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8KH.json) |

</details>

<details><summary><code>qxa_jm7_zmy</code> 黔（衛悼公）（10 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 黔（衛悼公） | [《史記・衛康叔世家》][1730] | [JSON](qxa_jm7_zmy.json) |
| `A` | 弗（衛敬公） | [《史記・衛康叔世家》][1730] | [JSON](qxa_jm7_zmy_A.json) |
| `AA` | 糾（衛昭公） | [《史記・衛康叔世家》][1730] | [JSON](qxa_jm7_zmy_AA.json) |
| `AB` | 適（衛公子） | [《史記・衛康叔世家》][1730] | [JSON](qxa_jm7_zmy_AB.json) |
| `ABA` | 穨（衛愼公） | [《史記・衛康叔世家》][1730] | [JSON](qxa_jm7_zmy_ABA.json) |
| `ABAA` | 訓（衛聲公） | [《史記・衛康叔世家》][1730] | [JSON](qxa_jm7_zmy_ABAA.json) |
| `ABAAA` | 遫（衛成侯） | [《史記・衛康叔世家》][1730] | [JSON](qxa_jm7_zmy_ABAAA.json) |
| `ABAAAA` | 平侯（衛成侯子） | [《史記・衛康叔世家》][1730] | [JSON](qxa_jm7_zmy_ABAAAA.json) |
| `ABAAAAA` | 嗣君（衛平侯子） | [《史記・衛康叔世家》][1730] | [JSON](qxa_jm7_zmy_ABAAAAA.json) |
| `ABAAAAAA` | 懷君（衛嗣君子） | [《史記・衛康叔世家》][1730] | [JSON](qxa_jm7_zmy_ABAAAAAA.json) |

</details>

<details><summary><code>qy1_adc_gam</code> 晉（衛宣公）（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 晉（衛宣公） | [《史記・衛康叔世家》][1730] | [JSON](qy1_adc_gam.json) |
| `A` | 伋（衛宣公太子） | [《史記・衛康叔世家》][1730] | [JSON](qy1_adc_gam_A.json) |
| `AA` | 太子伋之子（未名） | [《史記・衛康叔世家》][1730] | [JSON](qy1_adc_gam_AA.json) |
| `B` | 壽（衛宣公子） | [《史記・衛康叔世家》][1730] | [JSON](qy1_adc_gam_B.json) |
| `C` | 朔（衛惠公） | [《史記・衛康叔世家》][1730] | [JSON](qy1_adc_gam_C.json) |
| `CA` | 赤（衛懿公） | [《史記・衛康叔世家》][1730] | [JSON](qy1_adc_gam_CA.json) |

</details>

<details><summary><code>r47_sjf_b7s</code> 劉蕃（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉蕃 | [《晉書・劉琨 祖逖》][515] | [JSON](r47_sjf_b7s.json) |
| `A` | 劉琨 | [《晉書・劉琨 祖逖》][515] | [JSON](r47_sjf_b7s_A.json) |
| `AA` | 劉群〔劉琨子〕 | [《晉書・劉琨 祖逖》][516] | [JSON](r47_sjf_b7s_AA.json) |
| `AB` | 劉遵〔劉琨庶長子、質於猗盧〕 | [《晉書・劉琨 祖逖》][515] | [JSON](r47_sjf_b7s_AB.json) |

</details>

<details><summary><code>r5n_x7v_cwf</code> 彪〔孝穆趙后祖；字世範〕（8 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 彪〔孝穆趙后祖；字世範〕 | [《宋書・后妃》][1946] | [JSON](r5n_x7v_cwf.json) |
| `A` | 趙裔 | [《宋書・后妃》][1946] | [JSON](r5n_x7v_cwf_A.json) |
| `AA` | 宣之〔趙裔長子〕 | [《宋書・后妃》][1946] | [JSON](r5n_x7v_cwf_AA.json) |
| `AB` | 趙安〔孝穆皇后；本見證，高祖之母〕 | [《宋書・后妃》][1946] | [JSON](r5n_x7v_cwf_AB.json) |
| `AC` | 倫之〔宣之弟〕 | [《宋書・趙倫之 王懿 張邵》][1974] | [JSON](r5n_x7v_cwf_AC.json) |
| `ACA` | 趙伯符（字潤遠） | [《宋書・趙倫之 王懿 張邵》][1973] | [JSON](r5n_x7v_cwf_ACA.json) |
| `ACA*A` | 趙勗（趙伯符孫） | [《宋書・趙倫之 王懿 張邵》][1972]、[《宋書・趙倫之 王懿 張邵》][1976] | [JSON](r5n_x7v_cwf_ACA%2AA.json) |
| `ACAA` | 趙倩（趙伯符子） | [《宋書・趙倫之 王懿 張邵》][1972]、[《宋書・趙倫之 王懿 張邵》][1975] | [JSON](r5n_x7v_cwf_ACAA.json) |

</details>

<details><summary><code>r6c_fhk_jo9</code> 韓太傅（儒林列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 韓太傅 | [《史記・儒林列傳》][1814] | [JSON](r6c_fhk_jo9.json) |
| `*A` | 韓生孫商 | [《史記・儒林列傳》][1814] | [JSON](r6c_fhk_jo9_%2AA.json) |

</details>

<details><summary><code>r79_nmy_bv0</code> 竇略（37 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 竇略 | [《北史・王盟 獨孤信 竇熾 賀蘭祥 叱列伏龜 閻慶 史寧 權景宣》][40]、[《竇含生墓誌・節錄》][136]、[《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2403] | [JSON](r79_nmy_bv0.json) |
| `A` | 竇熾 | [《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2403] | [JSON](r79_nmy_bv0_A.json) |
| `AA` | 竇恭 | [《北史・王盟 獨孤信 竇熾 賀蘭祥 叱列伏龜 閻慶 史寧 權景宣》][40]、[《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][756]、[《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2403] | [JSON](r79_nmy_bv0_AA.json) |
| `AAA` | 竇軌 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][756] | [JSON](r79_nmy_bv0_AAA.json) |
| `AAAA` | 竇奉節 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][756]、[《新唐書・諸帝公主》][2318] | [JSON](r79_nmy_bv0_AAAA.json) |
| `AAB` | 竇琮 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][756] | [JSON](r79_nmy_bv0_AAB.json) |
| `AB` | 竇威 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][756] | [JSON](r79_nmy_bv0_AB.json) |
| `ABA` | 竇惲 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][756] | [JSON](r79_nmy_bv0_ABA.json) |
| `AC` | 竇茂 | [《北史・王盟 獨孤信 竇熾 賀蘭祥 叱列伏龜 閻慶 史寧 權景宣》][40] | [JSON](r79_nmy_bv0_AC.json) |
| `AD` | 竇含生 | [《竇含生墓誌・節錄》][136] | [JSON](r79_nmy_bv0_AD.json) |
| `B` | 竇善 | [《北史・王盟 獨孤信 竇熾 賀蘭祥 叱列伏龜 閻慶 史寧 權景宣》][40]、[《竇誕墓誌・節錄》][135]、[《隋書・列傳第4 于義 陰壽 竇榮定 元景山 源雄 豆盧勣 賀若誼》][2190] | [JSON](r79_nmy_bv0_B.json) |
| `BA` | 竇榮定 | [《隋書・列傳第4 于義 陰壽 竇榮定 元景山 源雄 豆盧勣 賀若誼》][2188] | [JSON](r79_nmy_bv0_BA.json) |
| `BAA` | 竇抗 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][756] | [JSON](r79_nmy_bv0_BAA.json) |
| `BAAA` | 竇衍 | [《新唐書・高儉　竇威》][2327] | [JSON](r79_nmy_bv0_BAAA.json) |
| `BAAB` | 竇靜 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][756]、[《新唐書・高儉　竇威》][2327] | [JSON](r79_nmy_bv0_BAAB.json) |
| `BAABA` | 竇逵 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][756]、[《新唐書・諸帝公主》][2318] | [JSON](r79_nmy_bv0_BAABA.json) |
| `BAAC` | 竇誕 | [《竇誕墓誌・節錄》][135]、[《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][756]、[《新唐書・諸帝公主》][2318]、[《新唐書・高儉　竇威》][2327] | [JSON](r79_nmy_bv0_BAAC.json) |
| `BAACA` | 竇孝慈 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][756] | [JSON](r79_nmy_bv0_BAACA.json) |
| `BAACAA` | 竇希玠 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][756] | [JSON](r79_nmy_bv0_BAACAA.json) |
| `BAACB` | 竇孝諶 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][756] | [JSON](r79_nmy_bv0_BAACB.json) |
| `BAB` | 竇璡 | [《北史・王盟 獨孤信 竇熾 賀蘭祥 叱列伏龜 閻慶 史寧 權景宣》][40]、[《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][756] | [JSON](r79_nmy_bv0_BAB.json) |
| `BABA` | 竇氏〔酆王妃〕 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][756] | [JSON](r79_nmy_bv0_BABA.json) |
| `BAC` | 竇慶 | [《北史・王盟 獨孤信 竇熾 賀蘭祥 叱列伏龜 閻慶 史寧 權景宣》][40] | [JSON](r79_nmy_bv0_BAC.json) |
| `C` | 竇岳 | [《北史・王盟 獨孤信 竇熾 賀蘭祥 叱列伏龜 閻慶 史寧 權景宣》][40]、[《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2406] | [JSON](r79_nmy_bv0_C.json) |
| `CA` | 竇毅〔神武公〕 | [《北史・王盟 獨孤信 竇熾 賀蘭祥 叱列伏龜 閻慶 史寧 權景宣》][40]、[《北史・王盟 獨孤信 竇熾 賀蘭祥 叱列伏龜 閻慶 史寧 權景宣》][42]、[《舊唐書・后妃上》][748]、[《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2405]、[《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2406]、[新唐書卷71下宰相世系表（選列）][2487] | [JSON](r79_nmy_bv0_CA.json) |
| `CAA` | 竇氏（唐太穆皇后） | [《舊唐書・后妃上》][748] | [JSON](r79_nmy_bv0_CAA.json) |
| `CAB` | 竇賢 | [《北史・王盟 獨孤信 竇熾 賀蘭祥 叱列伏龜 閻慶 史寧 權景宣》][42]、[《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2406]、[新唐書卷71下宰相世系表（選列）][2487] | [JSON](r79_nmy_bv0_CAB.json) |
| `CABA` | 竇孝宣 | [《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2406]、[新唐書卷71下宰相世系表（選列）][2487] | [JSON](r79_nmy_bv0_CABA.json) |
| `CABAA` | 竇德藏 | [《北史・王盟 獨孤信 竇熾 賀蘭祥 叱列伏龜 閻慶 史寧 權景宣》][42]、[《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2406]、[新唐書卷71下宰相世系表（選列）][2487] | [JSON](r79_nmy_bv0_CABAA.json) |
| `CABAAA` | 竇靈運 | [新唐書卷71下宰相世系表（選列）][2487] | [JSON](r79_nmy_bv0_CABAAA.json) |
| `CABAAAA` | 竇琛 | [新唐書卷71下宰相世系表（選列）][2487] | [JSON](r79_nmy_bv0_CABAAAA.json) |
| `CABAAAAA` | 竇溫 | [新唐書卷71下宰相世系表（選列）][2487] | [JSON](r79_nmy_bv0_CABAAAAA.json) |
| `CABAAAAAA` | 竇承胤 | [新唐書卷71下宰相世系表（選列）][2487] | [JSON](r79_nmy_bv0_CABAAAAAA.json) |
| `CABAAAAAAA` | 竇邈 | [新唐書卷71下宰相世系表（選列）][2487] | [JSON](r79_nmy_bv0_CABAAAAAAA.json) |
| `CABAAAAAAB` | 竇遂 | [新唐書卷71下宰相世系表（選列）][2487] | [JSON](r79_nmy_bv0_CABAAAAAAB.json) |
| `CABAAAAAAC` | 竇連 | [新唐書卷71下宰相世系表（選列）][2487] | [JSON](r79_nmy_bv0_CABAAAAAAC.json) |
| `CABB` | 竇紹宣 | [《北史・王盟 獨孤信 竇熾 賀蘭祥 叱列伏龜 閻慶 史寧 權景宣》][42]、[《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2406]、[新唐書卷71下宰相世系表（選列）][2487] | [JSON](r79_nmy_bv0_CABB.json) |

</details>

<details><summary><code>r9j_2e4_j6o</code> 韓韶（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 韓韶 | [《後漢書・荀韓鍾陳列傳》][244] | [JSON](r9j_2e4_j6o.json) |
| `A` | 韓融 | [《後漢書・孝獻帝紀》][226]、[《後漢書・荀韓鍾陳列傳》][244] | [JSON](r9j_2e4_j6o_A.json) |

</details>

<details><summary><code>ra9_o4d_rli</code> 竇長君（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 竇長君 | [《史記・外戚世家》][1742]、[《史記・季布欒布列傳》][1793] | [JSON](ra9_o4d_rli.json) |
| `A` | 彭祖 | [《史記・外戚世家》][1742] | [JSON](ra9_o4d_rli_A.json) |

</details>

<details><summary><code>rae_wmi_v64</code> 愔〔陽平太守，王戎從弟〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 愔〔陽平太守，王戎從弟〕 | [《晉書・山濤 王戎 郭舒 樂廣》][371] | [JSON](rae_wmi_v64.json) |
| `A` | 愔子〔王戎奉嗣者，未名〕 | [《晉書・山濤 王戎 郭舒 樂廣》][371] | [JSON](rae_wmi_v64_A.json) |

</details>

<details><summary><code>rdb_pcr_z28</code> 楊廣香（楊難當族弟）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 楊廣香（楊難當族弟） | [《南齊書・芮芮虜 河南 氐 羌》][1219] | [JSON](rdb_pcr_z28.json) |
| `A` | 楊炅（楊廣香子，陰平王） | [《南齊書・芮芮虜 河南 氐 羌》][1219] | [JSON](rdb_pcr_z28_A.json) |
| `AA` | 楊崇祖（楊炅子，陰平王） | [《南齊書・芮芮虜 河南 氐 羌》][1219] | [JSON](rdb_pcr_z28_AA.json) |

</details>

<details><summary><code>rdo_wsn_30x</code> 東樓公（杞君）（8 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 東樓公（杞君） | [《史記・陳杞世家》][1729] | [JSON](rdo_wsn_30x.json) |
| `A` | 西樓公（杞君） | [《史記・陳杞世家》][1729] | [JSON](rdo_wsn_30x_A.json) |
| `AA` | 題公（杞君） | [《史記・陳杞世家》][1729] | [JSON](rdo_wsn_30x_AA.json) |
| `AAA` | 謀娶公（杞君） | [《史記・陳杞世家》][1729] | [JSON](rdo_wsn_30x_AAA.json) |
| `AAAA` | 武公（杞君） | [《史記・陳杞世家》][1729] | [JSON](rdo_wsn_30x_AAAA.json) |
| `AAAAA` | 靖公（杞君） | [《史記・陳杞世家》][1729] | [JSON](rdo_wsn_30x_AAAAA.json) |
| `AAAAAA` | 共公（杞君） | [《史記・陳杞世家》][1729] | [JSON](rdo_wsn_30x_AAAAAA.json) |
| `AAAAAAA` | 德公（杞君） | [《史記・陳杞世家》][1729] | [JSON](rdo_wsn_30x_AAAAAAA.json) |

</details>

<details><summary><code>ret_r51_eip</code> 謝模（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 謝模 | [《晉書・謝尚 謝安》][665] | [JSON](ret_r51_eip.json) |
| `A` | 承伯〔謝模子〕 | [《晉書・謝尚 謝安》][665] | [JSON](ret_r51_eip_A.json) |

</details>

<details><summary><code>rex_cs0_mfo</code> 鮑革（宋文公）（12 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 鮑革（宋文公） | [《史記・宋微子世家》][1731] | [JSON](rex_cs0_mfo.json) |
| `A` | 瑕（宋共公） | [《史記・宋微子世家》][1731] | [JSON](rex_cs0_mfo_A.json) |
| `AA` | 戌（本版宋平公） | [《史記・宋微子世家》][1731] | [JSON](rex_cs0_mfo_AA.json) |
| `AAA` | 佐（宋元公） | [《史記・宋微子世家》][1731] | [JSON](rex_cs0_mfo_AAA.json) |
| `AAAA` | 頭曼（宋景公） | [《史記・宋微子世家》][1731] | [JSON](rex_cs0_mfo_AAAA.json) |
| `AAAB` | 褍秦（宋元公少子） | [《史記・宋微子世家》][1731] | [JSON](rex_cs0_mfo_AAAB.json) |
| `AAABA` | 糾（宋公孫） | [《史記・宋微子世家》][1731] | [JSON](rex_cs0_mfo_AAABA.json) |
| `AAABAA` | 特（後宋昭公） | [《史記・宋微子世家》][1731] | [JSON](rex_cs0_mfo_AAABAA.json) |
| `AAABAAA` | 購由（宋悼公） | [《史記・宋微子世家》][1731] | [JSON](rex_cs0_mfo_AAABAAA.json) |
| `AAABAAAA` | 田（宋休公） | [《史記・宋微子世家》][1731] | [JSON](rex_cs0_mfo_AAABAAAA.json) |
| `AAABAAAAA` | 辟兵（宋辟公） | [《史記・宋微子世家》][1731] | [JSON](rex_cs0_mfo_AAABAAAAA.json) |
| `AAABAAAAAA` | 剔成（宋君） | [《史記・宋微子世家》][1731] | [JSON](rex_cs0_mfo_AAABAAAAAA.json) |

</details>

<details><summary><code>rfj_zkr_p9t</code> 孔靈產（孔稚珪父，晉安太守）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孔靈產（孔稚珪父，晉安太守） | [《南齊書・袁彖 孔稚珪 劉繪》][1166] | [JSON](rfj_zkr_p9t.json) |
| `A` | 孔珪 | [《南齊書・袁彖 孔稚珪 劉繪》][1166] | [JSON](rfj_zkr_p9t_A.json) |

</details>

<details><summary><code>rj2_m1s_n3l</code> 渾〔王戎父，涼州刺史〕（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 渾〔王戎父，涼州刺史〕 | [《晉書・山濤 王戎 郭舒 樂廣》][371] | [JSON](rj2_m1s_n3l.json) |
| `A` | 王戎 | [《晉書・山濤 王戎 郭舒 樂廣》][371] | [JSON](rj2_m1s_n3l_A.json) |
| `AA` | 王綏〔本段父戎〕 | [《晉書・陳騫 裴秀》][352]、[《世說新語・賞譽》][1860] | [JSON](rj2_m1s_n3l_AA.json) |
| `AB` | 王戎女〔裴頠妻〕 | [《世說新語・任誕》][1883] | [JSON](rj2_m1s_n3l_AB.json) |
| `AC` | 興〔王戎庶子〕 | [《晉書・山濤 王戎 郭舒 樂廣》][371] | [JSON](rj2_m1s_n3l_AC.json) |

</details>

<details><summary><code>rkl_dpn_fmg</code> 江播（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 江播 | [《晉書・叛臣一》][701] | [JSON](rkl_dpn_fmg.json) |
| `A` | 江彪 | [《晉書・叛臣一》][701] | [JSON](rkl_dpn_fmg_A.json) |

</details>

<details><summary><code>rl6_a40_3hj</code> 馮唐祖父未名（張釋之馮唐列傳候選）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 馮唐祖父未名 | [《史記・張釋之馮唐列傳》][1795] | [JSON](rl6_a40_3hj.json) |
| `A` | 馮唐父未名 | [《史記・張釋之馮唐列傳》][1795] | [JSON](rl6_a40_3hj_A.json) |
| `AA` | 馮唐 | [《史記・張釋之馮唐列傳》][1795] | [JSON](rl6_a40_3hj_AA.json) |
| `AAA` | 馮遂 | [《史記・張釋之馮唐列傳》][1795] | [JSON](rl6_a40_3hj_AAA.json) |

</details>

<details><summary><code>rlk_lzd_86c</code> 澄〔王衍弟，荊州刺史〕（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 澄〔王衍弟，荊州刺史〕 | [《晉書・山濤 王戎 郭舒 樂廣》][369] | [JSON](rlk_lzd_86c.json) |
| `A` | 王詹〔王澄長子〕 | [《晉書・山濤 王戎 郭舒 樂廣》][369] | [JSON](rlk_lzd_86c_A.json) |
| `B` | 王徽〔王澄子，右軍司馬〕 | [《世說新語・言語》][1832] | [JSON](rlk_lzd_86c_B.json) |

</details>

<details><summary><code>rlv_clg_euu</code> 丕鄭（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 丕鄭 | [《史記・晉世家》][1732] | [JSON](rlv_clg_euu.json) |
| `A` | 丕豹 | [《史記・秦本紀》][1715] | [JSON](rlv_clg_euu_A.json) |

</details>

<details><summary><code>roi_rz4_ute</code> 張昭（吳，字子布）（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張昭（吳，字子布） | [《三國志・張顧諸葛步傳》][1615] | [JSON](roi_rz4_ute.json) |
| `A` | 張休 | [《三國志・張顧諸葛步傳》][1614] | [JSON](roi_rz4_ute_A.json) |
| `B` | 張承 | [《三國志・張顧諸葛步傳》][1612] | [JSON](roi_rz4_ute_B.json) |
| `BA` | 張震 | [《三國志・張顧諸葛步傳》][1612] | [JSON](roi_rz4_ute_BA.json) |
| `BB` | 張氏〔張承女、孫和嫡妃〕 | [《三國志・吳主五子傳》][1674] | [JSON](roi_rz4_ute_BB.json) |
| `BC` | 張氏〔張承女、陸景母〕 | [《三國志・陸遜傳》][1668] | [JSON](roi_rz4_ute_BC.json) |

</details>

<details><summary><code>rpj_ksb_fh9</code> 陳武〔吳字子烈、陳表父〕（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陳武〔吳字子烈、陳表父〕 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1637] | [JSON](rpj_ksb_fh9.json) |
| `A` | 陳脩 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1635]、[《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1637] | [JSON](rpj_ksb_fh9_A.json) |
| `AA` | 陳延 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1635] | [JSON](rpj_ksb_fh9_AA.json) |
| `B` | 陳表〔字文奧〕 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1635] | [JSON](rpj_ksb_fh9_B.json) |
| `BA` | 陳敖 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1635] | [JSON](rpj_ksb_fh9_BA.json) |

</details>

<details><summary><code>rr8_o9c_jc1</code> 負芻（曹成公）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 負芻（曹成公） | [《史記・管蔡世家》][1728] | [JSON](rr8_o9c_jc1.json) |
| `A` | 勝（曹武公） | [《史記・管蔡世家》][1728] | [JSON](rr8_o9c_jc1_A.json) |
| `AA` | 平公（曹武公子） | [《史記・管蔡世家》][1728] | [JSON](rr8_o9c_jc1_AA.json) |
| `AAA` | 午（曹悼公） | [《史記・管蔡世家》][1728] | [JSON](rr8_o9c_jc1_AAA.json) |

</details>

<details><summary><code>rsj_lxc_cbh</code> 橋公（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 橋公 | [《三國志・周瑜魯肅呂蒙傳》][1633] | [JSON](rsj_lxc_cbh.json) |
| `A` | 大橋〔橋公女、孫策所納〕 | [《三國志・周瑜魯肅呂蒙傳》][1633] | [JSON](rsj_lxc_cbh_A.json) |
| `B` | 小橋〔橋公女、周瑜所納〕 | [《三國志・周瑜魯肅呂蒙傳》][1633] | [JSON](rsj_lxc_cbh_B.json) |

</details>

<details><summary><code>s11_z5r_y2z</code> 東方朔（滑稽列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 東方朔 | [《史記・滑稽列傳》][1819] | [JSON](s11_z5r_y2z.json) |
| `A` | 東方朔子（未名） | [《史記・滑稽列傳》][1819] | [JSON](s11_z5r_y2z_A.json) |

</details>

<details><summary><code>s3q_2k0_k83</code> 卞眕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 卞眕 | [《晉書・應詹 甘卓 卞壼 劉超 鍾雅》][610] | [JSON](s3q_2k0_k83.json) |
| `A` | 卞誕 | [《晉書・應詹 甘卓 卞壼 劉超 鍾雅》][610] | [JSON](s3q_2k0_k83_A.json) |

</details>

<details><summary><code>s40_196_jwu</code> 愛新覺羅西朗阿（輔國公）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 愛新覺羅西朗阿（輔國公） | [《清史稿・卷215》][1500] | [JSON](s40_196_jwu.json) |
| `A` | 愛新覺羅承志（鄭親王） | [《清史稿・卷215》][1500] | [JSON](s40_196_jwu_A.json) |

</details>

<details><summary><code>s52_ysc_gyl</code> 太史慈（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 太史慈 | [《三國志・劉繇太史慈士燮傳》][1580] | [JSON](s52_ysc_gyl.json) |
| `A` | 太史享（太史慈子，字元復） | [《三國志・劉繇太史慈士燮傳》][1580] | [JSON](s52_ysc_gyl_A.json) |

</details>

<details><summary><code>s6a_2u6_j6l</code> 武承嗣（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 武承嗣 | [《舊唐書・外戚》][817]、[《新唐書・諸帝公主》][2318] | [JSON](s6a_2u6_j6l.json) |
| `A` | 武延基 | [《舊唐書・外戚》][817]、[《新唐書・諸帝公主》][2318] | [JSON](s6a_2u6_j6l_A.json) |
| `B` | 武延秀 | [《舊唐書・外戚》][817] | [JSON](s6a_2u6_j6l_B.json) |

</details>

<details><summary><code>s9b_vip_kc8</code> 陳化〔字元耀、汝南人〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陳化〔字元耀、汝南人〕 | [《三國志・吳主傳》][1567] | [JSON](s9b_vip_kc8.json) |
| `A` | 陳熾〔字公熙、陳化長子〕 | [《三國志・吳主傳》][1567] | [JSON](s9b_vip_kc8_A.json) |

</details>

<details><summary><code>sa0_w3e_z3k</code> 太庚（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 太庚 | [《史記・殷本紀》][1713] | [JSON](sa0_w3e_z3k.json) |
| `A` | 小甲 | [《史記・殷本紀》][1713]、[《史記・三代世表》][2465] | [JSON](sa0_w3e_z3k_A.json) |

</details>

<details><summary><code>sde_n8n_9ko</code> 路興之（路惠男父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 路興之（路惠男父） | [《南史・后妃上》][1237]、[《宋書・后妃》][1945] | [JSON](sde_n8n_9ko.json) |
| `A` | 路惠男（宋孝武帝母） | [《梁書・皇后》][841]、[《南史・后妃上》][1237]、[《南史・后妃下》][1260]、[《宋書・后妃》][1945] | [JSON](sde_n8n_9ko_A.json) |

</details>

<details><summary><code>sj9_pfu_fwh</code> 灌嬰（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 灌嬰 | [《史記・樊酈滕灌列傳》][1788] | [JSON](sj9_pfu_fwh.json) |
| `*A` | 灌賢 | [《史記・魏其武安列傳》][1800] | [JSON](sj9_pfu_fwh_%2AA.json) |
| `A` | 灌阿 | [《史記・樊酈滕灌列傳》][1788] | [JSON](sj9_pfu_fwh_A.json) |
| `AA` | 灌彊 | [《史記・樊酈滕灌列傳》][1788] | [JSON](sj9_pfu_fwh_AA.json) |

</details>

<details><summary><code>sjw_4mo_dlf</code> 徐生（儒林列傳候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 徐生 | [《史記・儒林列傳》][1814] | [JSON](sjw_4mo_dlf.json) |
| `*A` | 徐延 | [《史記・儒林列傳》][1814] | [JSON](sjw_4mo_dlf_%2AA.json) |
| `*B` | 徐襄 | [《史記・儒林列傳》][1814] | [JSON](sjw_4mo_dlf_%2AB.json) |

</details>

<details><summary><code>sk1_f2q_pzy</code> 周景（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 周景 | [《三國志・周瑜魯肅呂蒙傳》][1633] | [JSON](sk1_f2q_pzy.json) |
| `A` | 周忠 | [《後漢書・袁張韓周列傳》][241]、[《三國志・周瑜魯肅呂蒙傳》][1633] | [JSON](sk1_f2q_pzy_A.json) |
| `AA` | 周暉〔忠子、洛陽令〕 | [《後漢書・袁張韓周列傳》][241] | [JSON](sk1_f2q_pzy_AA.json) |

</details>

<details><summary><code>smo_e2h_sw9</code> 段務勿塵（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 段務勿塵 | [《晉書・邵續 李矩 段匹磾 魏浚 郭默》][523] | [JSON](smo_e2h_sw9.json) |
| `A` | 段匹磾〔東部鮮卑〕 | [《晉書・劉琨 祖逖》][515] | [JSON](smo_e2h_sw9_A.json) |
| `B` | 段眷 | [《晉書・邵續 李矩 段匹磾 魏浚 郭默》][523] | [JSON](smo_e2h_sw9_B.json) |

</details>

<details><summary><code>sn4_yf4_esv</code> 蒯恩（字道恩）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蒯恩（字道恩） | [《宋書・孫處 蒯恩 劉鍾 虞丘進》][2024] | [JSON](sn4_yf4_esv.json) |
| `A` | 蒯國才（蒯恩子） | [《宋書・孫處 蒯恩 劉鍾 虞丘進》][2023]、[《宋書・孫處 蒯恩 劉鍾 虞丘進》][2025] | [JSON](sn4_yf4_esv_A.json) |
| `AA` | 蒯慧度（蒯國才子） | [《宋書・孫處 蒯恩 劉鍾 虞丘進》][2023]、[《宋書・孫處 蒯恩 劉鍾 虞丘進》][2026] | [JSON](sn4_yf4_esv_AA.json) |

</details>

<details><summary><code>sno_cph_i2h</code> 周泰〔吳字幼平〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 周泰〔吳字幼平〕 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1647] | [JSON](sno_cph_i2h.json) |
| `A` | 周邵 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1647] | [JSON](sno_cph_i2h_A.json) |

</details>

<details><summary><code>snv_2iq_jes</code> 步騭（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 步騭 | [《三國志・張顧諸葛步傳》][1605] | [JSON](snv_2iq_jes.json) |
| `A` | 步協 | [《三國志・張顧諸葛步傳》][1605] | [JSON](snv_2iq_jes_A.json) |
| `AA` | 步璣 | [《三國志・張顧諸葛步傳》][1605] | [JSON](snv_2iq_jes_AA.json) |
| `AB` | 步璿 | [《三國志・張顧諸葛步傳》][1605] | [JSON](snv_2iq_jes_AB.json) |

</details>

<details><summary><code>snw_ypx_j41</code> 張汪〔張春華父〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張汪〔張春華父〕 | [《晉書・后妃上》][338] | [JSON](snw_ypx_j41.json) |
| `A` | 張春華〔宣穆皇后〕 | [《晉書・后妃上》][338] | [JSON](snw_ypx_j41_A.json) |

</details>

<details><summary><code>spx_gk1_rrr</code> 徐湛之（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 徐湛之 | [《南史・王曇首》][1335]、[《宋書・徐湛之 江湛 王僧綽》][2111]、[《宋書・徐湛之 江湛 王僧綽》][2109]、[《宋書・徐湛之 江湛 王僧綽》][2110] | [JSON](spx_gk1_rrr.json) |
| `A` | 徐湛之女（隨王誕妃，未名） | [《宋書・徐湛之 江湛 王僧綽》][2111] | [JSON](spx_gk1_rrr_A.json) |

</details>

<details><summary><code>sq3_9p2_9n3</code> 敬王（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 敬王 | [《史記・周本紀》][1714] | [JSON](sq3_9p2_9n3.json) |
| `A` | 元王 | [《史記・周本紀》][1714] | [JSON](sq3_9p2_9n3_A.json) |
| `AA` | 定王（介） | [《史記・周本紀》][1714] | [JSON](sq3_9p2_9n3_AA.json) |
| `AAA` | 哀王 | [《史記・周本紀》][1714] | [JSON](sq3_9p2_9n3_AAA.json) |

</details>

<details><summary><code>sqi_qy6_6bu</code> 杜靈啓（杜崱祖）（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 杜靈啓（杜崱祖） | [《梁書・胡僧祐 徐文盛 杜崱 兄岸 弟幼安 兄子龕 陰子春》][950] | [JSON](sqi_qy6_6bu.json) |
| `A` | 杜懷寶（杜崱父） | [《梁書・胡僧祐 徐文盛 杜崱 兄岸 弟幼安 兄子龕 陰子春》][950] | [JSON](sqi_qy6_6bu_A.json) |
| `AA` | 杜崱（京兆杜陵） | [《梁書・胡僧祐 徐文盛 杜崱 兄岸 弟幼安 兄子龕 陰子春》][950] | [JSON](sqi_qy6_6bu_AA.json) |
| `AB` | 杜岑（杜崱兄） | [《梁書・胡僧祐 徐文盛 杜崱 兄岸 弟幼安 兄子龕 陰子春》][950] | [JSON](sqi_qy6_6bu_AB.json) |
| `ABA` | 杜龕（杜岑子，王僧辯婿） | [《南史・江子一　胡僧祐　徐文盛　陰子春　杜崱　王琳　張彪》][1468] | [JSON](sqi_qy6_6bu_ABA.json) |

</details>

<details><summary><code>ssf_8zq_awl</code> 劉彊〔東海王，諸葛恪引古〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉彊〔東海王，諸葛恪引古〕 | [《後漢書・皇后紀》][228]、[《後漢書・竇融列傳》][237]、[《三國志・吳主五子傳》][1673] | [JSON](ssf_8zq_awl.json) |
| `A` | 沘陽公主 | [《後漢書・皇后紀》][228]、[《後漢書・皇后紀》][230]、[《後漢書・竇融列傳》][237] | [JSON](ssf_8zq_awl_A.json) |

</details>

<details><summary><code>sun_iqk_5jk</code> 孫堅父〔卷四十六未具名〕（40 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫堅父〔卷四十六未具名〕 | [《三國志・孫破虜討逆傳》][1563] | [JSON](sun_iqk_5jk.json) |
| `A` | 孫堅 | [《三國志・孫破虜討逆傳》][1563] | [JSON](sun_iqk_5jk_A.json) |
| `AA` | 孫仲謀（引古） | [《三國志・吳主傳》][1567] | [JSON](sun_iqk_5jk_AA.json) |
| `AAA` | 孫和〔字子孝〕 | [《三國志・吳主五子傳》][1674] | [JSON](sun_iqk_5jk_AAA.json) |
| `AAAA` | 孫德 | [《三國志・吳主五子傳》][1674] | [JSON](sun_iqk_5jk_AAAA.json) |
| `AAAB` | 孫謙〔孫和子、永安侯〕 | [《三國志・吳主五子傳》][1674] | [JSON](sun_iqk_5jk_AAAB.json) |
| `AAAC` | 孫俊〔張承外孫、孫和子〕 | [《三國志・吳主五子傳》][1674] | [JSON](sun_iqk_5jk_AAAC.json) |
| `AAAD` | 孫皓 | [《三國志・三嗣主傳》][1572] | [JSON](sun_iqk_5jk_AAAD.json) |
| `AAADA` | 孫瑾〔吳末太子、孫皓子〕 | [《三國志・三嗣主傳》][1572] | [JSON](sun_iqk_5jk_AAADA.json) |
| `AAB` | 孫霸〔魯王〕 | [《三國志・吳主五子傳》][1671] | [JSON](sun_iqk_5jk_AAB.json) |
| `AABA` | 孫基 | [《三國志・吳主五子傳》][1671] | [JSON](sun_iqk_5jk_AABA.json) |
| `AABB` | 孫壹〔孫霸子，吳志考證疑名字〕 | [《三國志・吳主五子傳》][1671] | [JSON](sun_iqk_5jk_AABB.json) |
| `AAC` | 孫登〔吳太子，字子高〕 | [《三國志・吳主五子傳》][1672] | [JSON](sun_iqk_5jk_AAC.json) |
| `AACA` | 孫璠 | [《三國志・吳主五子傳》][1672] | [JSON](sun_iqk_5jk_AACA.json) |
| `AACB` | 孫希 | [《三國志・吳主五子傳》][1672] | [JSON](sun_iqk_5jk_AACB.json) |
| `AACC` | 孫英〔孫登子、吳侯〕 | [《三國志・吳主五子傳》][1672] | [JSON](sun_iqk_5jk_AACC.json) |
| `AAD` | 孫慮〔建昌侯，字子智〕 | [《三國志・吳主五子傳》][1675] | [JSON](sun_iqk_5jk_AAD.json) |
| `AAE` | 孫奮〔齊王，字子揚〕 | [《三國志・吳主五子傳》][1673] | [JSON](sun_iqk_5jk_AAE.json) |
| `AAF` | 孫休（吳景帝，字子烈） | [《三國志・三嗣主傳》][1574] | [JSON](sun_iqk_5jk_AAF.json) |
| `AAFA` | 孫𩅦〔孫休太子、字莔〕 | [《三國志・三嗣主傳》][1574] | [JSON](sun_iqk_5jk_AAFA.json) |
| `AAFB` | 孫𩃙〔孫休次子、字𧟨〕 | [《三國志・三嗣主傳》][1574] | [JSON](sun_iqk_5jk_AAFB.json) |
| `AAFC` | 孫壾〔孫休子、字昷〕 | [《三國志・三嗣主傳》][1574] | [JSON](sun_iqk_5jk_AAFC.json) |
| `AAFD` | 孫𠅬〔孫休子、字㷏〕 | [《三國志・三嗣主傳》][1574] | [JSON](sun_iqk_5jk_AAFD.json) |
| `AAG` | 孫氏〔孫魯育、朱據妻〕 | [《三國志・妃嬪傳》][1593] | [JSON](sun_iqk_5jk_AAG.json) |
| `AAH` | 孫氏〔吳曆所載孫權中女、劉纂前妻〕 | [《三國志・妃嬪傳》][1583] | [JSON](sun_iqk_5jk_AAH.json) |
| `AAI` | 孫魯班 | [《三國志・妃嬪傳》][1593] | [JSON](sun_iqk_5jk_AAI.json) |
| `AB` | 孫氏〔孫權妹、劉備夫人〕 | [《三國志・龐統法正傳》][1559] | [JSON](sun_iqk_5jk_AB.json) |
| `AC` | 孫策 | [《三國志・孫破虜討逆傳》][1562] | [JSON](sun_iqk_5jk_AC.json) |
| `ACA` | 孫氏〔孫策女、顧邵妻〕 | [《三國志・張顧諸葛步傳》][1608] | [JSON](sun_iqk_5jk_ACA.json) |
| `ACB` | 孫氏〔孫策女、陸遜妻〕 | [《三國志・陸遜傳》][1669] | [JSON](sun_iqk_5jk_ACB.json) |
| `ACC` | 孫氏〔孫策女、朱紀妻〕 | [《三國志・朱治朱然呂範朱桓傳》][1655] | [JSON](sun_iqk_5jk_ACC.json) |
| `ACD` | 孫紹〔孫策子、上虞侯〕 | [《三國志・孫破虜討逆傳》][1562] | [JSON](sun_iqk_5jk_ACD.json) |
| `ACDA` | 孫奉〔上虞侯〕 | [《三國志・孫破虜討逆傳》][1562] | [JSON](sun_iqk_5jk_ACDA.json) |
| `AD` | 孫匡 | [《三國志・宗室傳》][1601] | [JSON](sun_iqk_5jk_AD.json) |
| `ADA` | 孫泰〔孫匡子、曹氏甥〕 | [《三國志・宗室傳》][1601] | [JSON](sun_iqk_5jk_ADA.json) |
| `ADAA` | 孫秀〔孫泰子、吳夏口督奔晉〕 | [《三國志・宗室傳》][1601] | [JSON](sun_iqk_5jk_ADAA.json) |
| `ADAAA` | 孫儉〔孫秀子、字仲節〕 | [《三國志・宗室傳》][1601] | [JSON](sun_iqk_5jk_ADAAA.json) |
| `AE` | 孫翊 | [《三國志・宗室傳》][1602] | [JSON](sun_iqk_5jk_AE.json) |
| `AEA` | 孫松 | [《三國志・宗室傳》][1603] | [JSON](sun_iqk_5jk_AEA.json) |
| `AF` | 孫朗 | [《三國志・孫破虜討逆傳》][1563]、[《三國志・宗室傳》][1601] | [JSON](sun_iqk_5jk_AF.json) |

</details>

<details><summary><code>svv_22p_5lj</code> 王諶〔字厚誠〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王諶〔字厚誠〕 | [《魏書・恩幸》][2287] | [JSON](svv_22p_5lj.json) |
| `A` | 王翔〔字元鳳〕 | [《魏書・恩幸》][2287] | [JSON](svv_22p_5lj_A.json) |

</details>

<details><summary><code>syc_ik6_bq5</code> 顧奉（9 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 顧奉 | [《三國志・張顧諸葛步傳》][1610] | [JSON](syc_ik6_bq5.json) |
| `**A` | 顧雍 | [《三國志・張顧諸葛步傳》][1610] | [JSON](syc_ik6_bq5_%2A%2AA.json) |
| `**AA` | 顧邵 | [《三國志・張顧諸葛步傳》][1608] | [JSON](syc_ik6_bq5_%2A%2AAA.json) |
| `**AAA` | 顧譚 | [《三國志・張顧諸葛步傳》][1609] | [JSON](syc_ik6_bq5_%2A%2AAAA.json) |
| `**AAB` | 顧承 | [《三國志・張顧諸葛步傳》][1609] | [JSON](syc_ik6_bq5_%2A%2AAAB.json) |
| `**AB` | 顧裕〔一名穆〕 | [《三國志・張顧諸葛步傳》][1610] | [JSON](syc_ik6_bq5_%2A%2AAB.json) |
| `**ABA` | 顧榮 | [《晉書・顧榮 紀瞻 賀循 薛兼》][587] | [JSON](syc_ik6_bq5_%2A%2AABA.json) |
| `**ABAA` | 顧毗〔顧榮子〕 | [《晉書・顧榮 紀瞻 賀循 薛兼》][587] | [JSON](syc_ik6_bq5_%2A%2AABAA.json) |
| `**AC` | 顧濟 | [《三國志・張顧諸葛步傳》][1610] | [JSON](syc_ik6_bq5_%2A%2AAC.json) |

</details>

<details><summary><code>szg_rhg_18d</code> 嚴畯（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 嚴畯 | [《三國志・張嚴程闞薛傳》][1627] | [JSON](szg_rhg_18d.json) |
| `A` | 嚴凱 | [《三國志・張嚴程闞薛傳》][1627] | [JSON](szg_rhg_18d_A.json) |
| `B` | 嚴爽 | [《三國志・張嚴程闞薛傳》][1627] | [JSON](szg_rhg_18d_B.json) |

</details>

<details><summary><code>t3o_f3m_uog</code> 解修（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 解修 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][499] | [JSON](t3o_f3m_uog.json) |
| `A` | 解系〔雍州刺史、六陌之役〕 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][499] | [JSON](t3o_f3m_uog_A.json) |

</details>

<details><summary><code>t4b_ak9_4nx</code> 裴曄（65 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 裴曄 | [《新唐書・宰相世系一上》][2303] | [JSON](t4b_ak9_4nx.json) |
| `A` | 裴茂 | [《後漢書・孝獻帝紀》][224]、[《晉書・陳騫 裴秀》][351]、[《新唐書・宰相世系一上》][2303] | [JSON](t4b_ak9_4nx_A.json) |
| `AA` | 裴潛 | [《三國志・劉司馬梁張溫賈傳》][1540] | [JSON](t4b_ak9_4nx_AA.json) |
| `AAA` | 裴秀 | [《晉書・陳騫 裴秀》][351]、[《晉書・王沈 荀顗 荀勖 馮紞》][360] | [JSON](t4b_ak9_4nx_AAA.json) |
| `AAAA` | 裴浚 | [《晉書・陳騫 裴秀》][351] | [JSON](t4b_ak9_4nx_AAAA.json) |
| `AAAAA` | 裴憬 | [《晉書・陳騫 裴秀》][351] | [JSON](t4b_ak9_4nx_AAAAA.json) |
| `AAAB` | 頠〔秀子，八裴之一〕 | [《晉書・山濤 王戎 郭舒 樂廣》][371] | [JSON](t4b_ak9_4nx_AAAB.json) |
| `AAABA` | 裴該 | [《晉書・陳騫 裴秀》][351] | [JSON](t4b_ak9_4nx_AAABA.json) |
| `AAABB` | 裴嵩 | [《晉書・陳騫 裴秀》][351] | [JSON](t4b_ak9_4nx_AAABB.json) |
| `AB` | 裴徽 | [《晉書・陳騫 裴秀》][352]、[《南齊書・裴叔業 崔慧景 張欣泰》][1191] | [JSON](t4b_ak9_4nx_AB.json) |
| `ABA` | 裴楷 | [《晉書・陳騫 裴秀》][352] | [JSON](t4b_ak9_4nx_ABA.json) |
| `ABAA` | 遜〔楷子〕 | [《晉書・陳騫 裴秀》][352] | [JSON](t4b_ak9_4nx_ABAA.json) |
| `ABAB` | 禮〔楷子〕 | [《晉書・陳騫 裴秀》][352] | [JSON](t4b_ak9_4nx_ABAB.json) |
| `ABAC` | 瓚〔楷子，字國寶〕 | [《晉書・陳騫 裴秀》][352] | [JSON](t4b_ak9_4nx_ABAC.json) |
| `ABAD` | 裴憲 | [《晉書・陳騫 裴秀》][352] | [JSON](t4b_ak9_4nx_ABAD.json) |
| `ABADA` | 㲄〔憲子，原字不改〕 | [《晉書・陳騫 裴秀》][352] | [JSON](t4b_ak9_4nx_ABADA.json) |
| `ABADB` | 挹〔憲子〕 | [《晉書・陳騫 裴秀》][352] | [JSON](t4b_ak9_4nx_ABADB.json) |
| `ABAE` | 楷女〔適衛瓘子〕 | [《晉書・陳騫 裴秀》][352] | [JSON](t4b_ak9_4nx_ABAE.json) |
| `ABAF` | 輿〔楷長子，字祖明〕 | [《晉書・陳騫 裴秀》][352] | [JSON](t4b_ak9_4nx_ABAF.json) |
| `ABB` | 裴黎（晉游擊將軍，裴徽子） | [《新唐書・宰相世系一上》][2304] | [JSON](t4b_ak9_4nx_ABB.json) |
| `ABBA` | 裴粹 | [《新唐書・宰相世系一上》][2304] | [JSON](t4b_ak9_4nx_ABBA.json) |
| `ABBAA` | 裴詵〔西眷〕 | [《新唐書・宰相世系一上》][2304] | [JSON](t4b_ak9_4nx_ABBAA.json) |
| `ABBAAA` | 裴劭〔西眷〕 | [《新唐書・宰相世系一上》][2304] | [JSON](t4b_ak9_4nx_ABBAAA.json) |
| `ABBAAAA` | 裴和 | [《新唐書・宰相世系一上》][2304] | [JSON](t4b_ak9_4nx_ABBAAAA.json) |
| `ABBAAAAA` | 裴鍾 | [《新唐書・宰相世系一上》][2304] | [JSON](t4b_ak9_4nx_ABBAAAAA.json) |
| `ABBAAAAAA` | 裴景惠 | [《北史・裴駿 裴延雋 裴佗 裴果 裴寬 裴俠 裴文舉 裴仁基》][31]、[《新唐書・宰相世系一上》][2304]、[新唐書卷71上宰相世系表（選列）][2482] | [JSON](t4b_ak9_4nx_ABBAAAAAA.json) |
| `ABBAAAAAAA` | 裴會 | [新唐書卷71上宰相世系表（選列）][2482] | [JSON](t4b_ak9_4nx_ABBAAAAAAA.json) |
| `ABBAAAAAAAA` | 裴韜 | [新唐書卷71上宰相世系表（選列）][2482] | [JSON](t4b_ak9_4nx_ABBAAAAAAAA.json) |
| `ABBAAAAAAAAA` | 裴融 | [《舊唐書・列傳第七: 裴寂 劉文靜》][751]、[新唐書卷71上宰相世系表（選列）][2482] | [JSON](t4b_ak9_4nx_ABBAAAAAAAAA.json) |
| `ABBAAAAAAAAAA` | 裴孝瑜 | [《舊唐書・列傳第七: 裴寂 劉文靜》][751]、[新唐書卷71上宰相世系表（選列）][2482] | [JSON](t4b_ak9_4nx_ABBAAAAAAAAAA.json) |
| `ABBAAAAAAAAAAA` | 裴該〔孝瑜子〕 | [新唐書卷71上宰相世系表（選列）][2482] | [JSON](t4b_ak9_4nx_ABBAAAAAAAAAAA.json) |
| `ABBAAAAAAAAAAB` | 裴褘 | [新唐書卷71上宰相世系表（選列）][2482] | [JSON](t4b_ak9_4nx_ABBAAAAAAAAAAB.json) |
| `ABBAAAAAAAAAAC` | 裴爽 | [新唐書卷71上宰相世系表（選列）][2482] | [JSON](t4b_ak9_4nx_ABBAAAAAAAAAAC.json) |
| `ABBAAAAAAAAAAD` | 裴寂 | [《舊唐書・列傳第七: 裴寂 劉文靜》][751] | [JSON](t4b_ak9_4nx_ABBAAAAAAAAAAD.json) |
| `ABBAAAAAAAAAADA` | 裴律師 | [《舊唐書・列傳第七: 裴寂 劉文靜》][751]、[《新唐書・劉文靜　裴寂》][2322] | [JSON](t4b_ak9_4nx_ABBAAAAAAAAAADA.json) |
| `ABBAAAAAAAAAADAA` | 裴承先 | [《舊唐書・列傳第七: 裴寂 劉文靜》][751]、[《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][762]、[《新唐書・則天皇后　中宗》][2298]、[《新唐書・劉文靜　裴寂》][2322]、[《資治通鑑・唐紀二十》][2456]、[新唐書卷71上宰相世系表（選列）][2482] | [JSON](t4b_ak9_4nx_ABBAAAAAAAAAADAA.json) |
| `ABBAAAAAAAAAADAB` | 裴承祿 | [新唐書卷71上宰相世系表（選列）][2482] | [JSON](t4b_ak9_4nx_ABBAAAAAAAAAADAB.json) |
| `ABBAAAAAAAAAADABA` | 裴景僊 | [新唐書卷71上宰相世系表（選列）][2482] | [JSON](t4b_ak9_4nx_ABBAAAAAAAAAADABA.json) |
| `ABBAAAAAAAAAADB` | 裴法師 | [新唐書卷71上宰相世系表（選列）][2482] | [JSON](t4b_ak9_4nx_ABBAAAAAAAAAADB.json) |
| `ABBAAAAAAAAAADC` | 裴氏〔趙王聘妃〕 | [《舊唐書・列傳第七: 裴寂 劉文靜》][751]、[《新唐書・劉文靜　裴寂》][2322] | [JSON](t4b_ak9_4nx_ABBAAAAAAAAAADC.json) |
| `ABBAAAAAAB` | 裴佗 | [《北史・裴駿 裴延雋 裴佗 裴果 裴寬 裴俠 裴文舉 裴仁基》][31] | [JSON](t4b_ak9_4nx_ABBAAAAAAB.json) |
| `ABBAAAAAABA` | 裴讓之 | [《北史・裴駿 裴延雋 裴佗 裴果 裴寬 裴俠 裴文舉 裴仁基》][31] | [JSON](t4b_ak9_4nx_ABBAAAAAABA.json) |
| `ABBAAAAAABAA` | 裴掞 | [《裴首兒墓誌・節錄》][156] | [JSON](t4b_ak9_4nx_ABBAAAAAABAA.json) |
| `ABBAAAAAABAAA` | 裴恭道 | [《裴首兒墓誌・節錄》][156] | [JSON](t4b_ak9_4nx_ABBAAAAAABAAA.json) |
| `ABBAAAAAABAAAA` | 裴首兒 | [《裴首兒墓誌・節錄》][156] | [JSON](t4b_ak9_4nx_ABBAAAAAABAAAA.json) |
| `ABBAAAAAABB` | 裴訥之 | [《北史・裴駿 裴延雋 裴佗 裴果 裴寬 裴俠 裴文舉 裴仁基》][31] | [JSON](t4b_ak9_4nx_ABBAAAAAABB.json) |
| `ABBAAAAAABBA` | 裴矩 | [《舊唐書・列傳第十三: 封倫 蕭瑀 裴矩 宇文士及》][759] | [JSON](t4b_ak9_4nx_ABBAAAAAABBA.json) |
| `ABBAAAAAABBAA` | 裴宣機 | [《舊唐書・列傳第十三: 封倫 蕭瑀 裴矩 宇文士及》][759]、[新唐書卷71上宰相世系表（選列）][2482] | [JSON](t4b_ak9_4nx_ABBAAAAAABBAA.json) |
| `ABBAAAAAABBAB` | 裴奉高 | [新唐書卷71上宰相世系表（選列）][2482] | [JSON](t4b_ak9_4nx_ABBAAAAAABBAB.json) |
| `ABBAAAAAABBABA` | 裴延慶 | [新唐書卷71上宰相世系表（選列）][2482] | [JSON](t4b_ak9_4nx_ABBAAAAAABBABA.json) |
| `ABBAAAAAABBAC` | 裴善昌 | [新唐書卷71上宰相世系表（選列）][2482] | [JSON](t4b_ak9_4nx_ABBAAAAAABBAC.json) |
| `ABBAAAAAABBAD` | 裴氏〔字淑英〕 | [《舊唐書・列女》][820]、[《新唐書・列女》][2360] | [JSON](t4b_ak9_4nx_ABBAAAAAABBAD.json) |
| `ABBAAAAAABBB` | 裴樊 | [《北史・裴駿 裴延雋 裴佗 裴果 裴寬 裴俠 裴文舉 裴仁基》][31] | [JSON](t4b_ak9_4nx_ABBAAAAAABBB.json) |
| `ABBAAAAAABC` | 裴諏之 | [《北史・裴駿 裴延雋 裴佗 裴果 裴寬 裴俠 裴文舉 裴仁基》][31] | [JSON](t4b_ak9_4nx_ABBAAAAAABC.json) |
| `ABBAAAAAABD` | 裴讞之 | [《北史・裴駿 裴延雋 裴佗 裴果 裴寬 裴俠 裴文舉 裴仁基》][31] | [JSON](t4b_ak9_4nx_ABBAAAAAABD.json) |
| `ABBAAAAAABE` | 裴謀之 | [《北史・裴駿 裴延雋 裴佗 裴果 裴寬 裴俠 裴文舉 裴仁基》][31] | [JSON](t4b_ak9_4nx_ABBAAAAAABE.json) |
| `ABBAAAAAABF` | 裴氏〔皇甫子熙嫂〕 | [《北史・外戚》][54] | [JSON](t4b_ak9_4nx_ABBAAAAAABF.json) |
| `ABBAB` | 裴暅 | [《新唐書・宰相世系一上》][2304] | [JSON](t4b_ak9_4nx_ABBAB.json) |
| `ABBB` | 裴苞 | [《新唐書・宰相世系一上》][2304] | [JSON](t4b_ak9_4nx_ABBB.json) |
| `ABC` | 康〔晉太子左率，子野遠祖〕 | [《晉書・陳騫 裴秀》][352] | [JSON](t4b_ak9_4nx_ABC.json) |
| `ABCA` | 盾〔康子〕 | [《晉書・陳騫 裴秀》][352] | [JSON](t4b_ak9_4nx_ABCA.json) |
| `ABCAA` | 盾女〔固妻〕 | [《晉書・陳騫 裴秀》][352] | [JSON](t4b_ak9_4nx_ABCAA.json) |
| `ABD` | 綽〔康弟，楷弟〕 | [《晉書・陳騫 裴秀》][352] | [JSON](t4b_ak9_4nx_ABD.json) |
| `ABDA` | 遐〔綽子〕 | [《晉書・陳騫 裴秀》][352] | [JSON](t4b_ak9_4nx_ABDA.json) |
| `AC` | 裴輯 | [《新唐書・宰相世系一上》][2303] | [JSON](t4b_ak9_4nx_AC.json) |

</details>

<details><summary><code>t6q_oe6_hom</code> 伏生（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 伏生 | [《史記・儒林列傳》][1814] | [JSON](t6q_oe6_hom.json) |
| `*A` | 伏生孫（未名） | [《史記・儒林列傳》][1814] | [JSON](t6q_oe6_hom_%2AA.json) |

</details>

<details><summary><code>t6x_0wm_0k5</code> 陸徽（字休猷，益州刺史）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陸徽（字休猷，益州刺史） | [《宋書・良吏》][2152] | [JSON](t6x_0wm_0k5.json) |
| `A` | 陸叡（陸徽子，陸杲父） | [《南史・陸澄　陸慧曉　陸杲》][1441]、[《宋書・良吏》][2153] | [JSON](t6x_0wm_0k5_A.json) |
| `AA` | 陸杲（字明霞） | [《南史・陸澄　陸慧曉　陸杲》][1441] | [JSON](t6x_0wm_0k5_AA.json) |

</details>

<details><summary><code>t7q_vt4_ktj</code> 山（齊獻公）（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 山（齊獻公） | [《史記・齊太公世家》][1725] | [JSON](t7q_vt4_ktj.json) |
| `A` | 壽（齊武公） | [《史記・齊太公世家》][1725] | [JSON](t7q_vt4_ktj_A.json) |
| `AA` | 無忌（齊厲公） | [《史記・齊太公世家》][1725] | [JSON](t7q_vt4_ktj_AA.json) |
| `AAA` | 赤（齊文公） | [《史記・齊太公世家》][1725] | [JSON](t7q_vt4_ktj_AAA.json) |
| `AAAA` | 脫（齊成公） | [《史記・齊太公世家》][1725] | [JSON](t7q_vt4_ktj_AAAA.json) |
| `AAAAA` | 購（齊莊公） | [《史記・齊太公世家》][1725] | [JSON](t7q_vt4_ktj_AAAAA.json) |
| `AAAAAA` | 祿甫（齊釐公） | [《史記・齊太公世家》][1725] | [JSON](t7q_vt4_ktj_AAAAAA.json) |

</details>

<details><summary><code>t89_cwg_wjl</code> 司馬釋（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 司馬釋 | [《晉書・周浚 成公簡 苟晞 華軼 劉喬》][511] | [JSON](t89_cwg_wjl.json) |
| `A` | 司馬欽〔彭城王釋子、入嗣融〕 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][479] | [JSON](t89_cwg_wjl_A.json) |

</details>

<details><summary><code>t8a_uoo_qhb</code> 虞丘進（字豫之）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 虞丘進（字豫之） | [《宋書・孫處 蒯恩 劉鍾 虞丘進》][2041] | [JSON](t8a_uoo_qhb.json) |
| `A` | 虞丘耕（虞丘進子） | [《宋書・孫處 蒯恩 劉鍾 虞丘進》][2039]、[《宋書・孫處 蒯恩 劉鍾 虞丘進》][2040] | [JSON](t8a_uoo_qhb_A.json) |
| `AA` | 虞丘襲祖（虞丘耕子） | [《宋書・孫處 蒯恩 劉鍾 虞丘進》][2039]、[《宋書・孫處 蒯恩 劉鍾 虞丘進》][2043] | [JSON](t8a_uoo_qhb_AA.json) |

</details>

<details><summary><code>t9b_lqo_yfi</code> 熊縉（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 熊縉 | [《晉書・孫惠 熊遠 王鑒 陳頵 高崧》][624] | [JSON](t9b_lqo_yfi.json) |
| `A` | 熊鳴鵠 | [《晉書・孫惠 熊遠 王鑒 陳頵 高崧》][624] | [JSON](t9b_lqo_yfi_A.json) |

</details>

<details><summary><code>ta6_n0m_glj</code> 太戊（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 太戊 | [《史記・殷本紀》][1713] | [JSON](ta6_n0m_glj.json) |
| `A` | 中丁 | [《史記・殷本紀》][1713] | [JSON](ta6_n0m_glj_A.json) |

</details>

<details><summary><code>taw_n8v_eh1</code> 中康（12 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 中康 | [《史記・夏本紀》][1712] | [JSON](taw_n8v_eh1.json) |
| `A` | 相 | [《史記・夏本紀》][1712]、[《史記・吳太伯世家》][1724] | [JSON](taw_n8v_eh1_A.json) |
| `AA` | 少康 | [《史記・吳太伯世家》][1724] | [JSON](taw_n8v_eh1_AA.json) |
| `AAA` | 予（夏王） | [《史記・夏本紀》][1712] | [JSON](taw_n8v_eh1_AAA.json) |
| `AAAA` | 槐 | [《史記・夏本紀》][1712] | [JSON](taw_n8v_eh1_AAAA.json) |
| `AAAAA` | 芒 | [《史記・夏本紀》][1712] | [JSON](taw_n8v_eh1_AAAAA.json) |
| `AAAAAA` | 泄 | [《史記・夏本紀》][1712] | [JSON](taw_n8v_eh1_AAAAAA.json) |
| `AAAAAAA` | 不降 | [《史記・夏本紀》][1712]、[《史記・三代世表》][2465] | [JSON](taw_n8v_eh1_AAAAAAA.json) |
| `AAAAAAAA` | 孔甲 | [《史記・夏本紀》][1712] | [JSON](taw_n8v_eh1_AAAAAAAA.json) |
| `AAAAAAAAA` | 皋（夏王） | [《史記・夏本紀》][1712] | [JSON](taw_n8v_eh1_AAAAAAAAA.json) |
| `AAAAAAAAAA` | 發（夏王） | [《史記・夏本紀》][1712] | [JSON](taw_n8v_eh1_AAAAAAAAAA.json) |
| `AAAAAAAAAAA` | 桀 | [《史記・夏本紀》][1712] | [JSON](taw_n8v_eh1_AAAAAAAAAAA.json) |

</details>

<details><summary><code>tck_dvu_p53</code> 獨孤卿雲（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 獨孤卿雲 | [《全唐文・卷229》][1513] | [JSON](tck_dvu_p53.json) |
| `A` | 獨孤氏〔楊執一妻〕 | [《全唐文・卷229》][1513] | [JSON](tck_dvu_p53_A.json) |

</details>

<details><summary><code>tea_k9o_naj</code> 戴昌（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 戴昌 | [《晉書・劉隗 刁協 戴若思 周顗》][597] | [JSON](tea_k9o_naj.json) |
| `A` | 戴若思 | [《晉書・劉隗 刁協 戴若思 周顗》][597]、[《晉書・劉隗 刁協 戴若思 周顗》][607] | [JSON](tea_k9o_naj_A.json) |

</details>

<details><summary><code>tfy_qzo_rqx</code> 陸康（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陸康 | [《三國志・陸遜傳》][1669] | [JSON](tfy_qzo_rqx.json) |
| `A` | 陸績 | [《三國志・虞陸張駱陸吾朱傳》][1659] | [JSON](tfy_qzo_rqx_A.json) |
| `AA` | 陸宏 | [《三國志・虞陸張駱陸吾朱傳》][1659] | [JSON](tfy_qzo_rqx_AA.json) |
| `AB` | 陸睿 | [《三國志・虞陸張駱陸吾朱傳》][1659] | [JSON](tfy_qzo_rqx_AB.json) |
| `AC` | 陸鬱生 | [《三國志・虞陸張駱陸吾朱傳》][1659] | [JSON](tfy_qzo_rqx_AC.json) |

</details>

[2]: https://zh.wikisource.org/w/index.php?oldid=14167657
[11]: https://zh.wikisource.org/w/index.php?oldid=14168264
[12]: https://zh.wikisource.org/w/index.php?oldid=1569321
[15]: https://zh.wikisource.org/w/index.php?oldid=2607487
[23]: https://zh.wikisource.org/w/index.php?oldid=2626493
[29]: https://zh.wikisource.org/w/index.php?oldid=14168317
[31]: https://zh.wikisource.org/w/index.php?oldid=14168335
[35]: https://zh.wikisource.org/w/index.php?oldid=14168359
[40]: https://zh.wikisource.org/w/index.php?oldid=14168385
[42]: https://zh.wikisource.org/w/index.php?oldid=14168385
[49]: https://zh.wikisource.org/w/index.php?oldid=14168403
[50]: https://zh.wikisource.org/w/index.php?oldid=1557656
[54]: https://zh.wikisource.org/w/index.php?oldid=14168425
[58]: https://zh.wikisource.org/w/index.php?oldid=2361318
[60]: https://zh.wikisource.org/w/index.php?oldid=8231316
[73]: https://zh.wikisource.org/w/index.php?oldid=2015446
[76]: https://zh.wikisource.org/w/index.php?oldid=2015446
[77]: https://commons.wikimedia.org/w/index.php?oldid=997527595
[81]: https://zh.wikisource.org/w/index.php?oldid=1750028
[84]: https://zh.wikisource.org/w/index.php?oldid=1488469
[94]: https://zh.wikisource.org/w/index.php?oldid=1544244
[97]: https://zh.wikisource.org/w/index.php?oldid=1544244
[99]: https://zh.wikisource.org/w/index.php?oldid=1544244
[100]: https://zh.wikisource.org/w/index.php?oldid=1544244
[101]: https://zh.wikisource.org/w/index.php?oldid=1544244
[106]: https://zh.wikisource.org/w/index.php?title=陳書/卷21&oldid=1511909
[108]: https://zh.wikisource.org/w/index.php?oldid=1514496
[128]: https://zh.wikisource.org/w/index.php?oldid=1530928
[131]: https://zh.wikisource.org/w/index.php?oldid=287616
[132]: https://www.diancangwang.cn/lishizhuanji/9ca4ef7fd967/37bd7e6f6a23.html
[135]: https://www.qiwentop.com/ji-zang/wen-zong-ji/tang-dai-mu-zhi-hui-bian-xu-ji/1/
[136]: https://zh.wikisource.org/w/index.php?oldid=2561802
[137]: https://www.meiwendi.com/history/20703.html
[142]: https://higrid.net/show/ancient/87-57.html
[148]: https://imgsoflfg-1302780771.cos.ap-shanghai.myqcloud.com/lfgimgs/94b58f207eda4759b6d188b00fc826c6p5.jpg
[149]: https://lfglib.cn/wp-content/uploads/lfgimgs/gujicover/94b58f207eda4759b6d188b00fc826c6p1.jpg
[150]: https://www.newton.com.tw/wiki/劉應道/13002065
[151]: https://www.qiwentop.com/ji-zang/wen-zong-ji/tang-dai-mu-zhi-hui-bian-xu-ji/1/
[152]: https://zh.wikipedia.org/w/index.php?title=李貞_(唐朝)&oldid=88835388
[155]: https://ygx.sxu.edu.cn/db/%E5%AD%A6%E4%BD%8D/Y1514257.pdf#page=95
[156]: https://dlbs.liberal.ntu.edu.tw/FULLTEXT/JR-AN/88443.htm
[157]: https://zh.wikisource.org/w/index.php?oldid=486699
[161]: https://tangclan.com/
[163]: https://www.i-repository.net/il/cont/01/G0000721f/000/756/000756292.jpg
[165]: https://www.sohu.com/a/279761580_738227
[166]: https://www.reed.edu/new-frontiers/documents/2016/Jessey%20Choo%20transcription.pdf#page=1
[167]: https://upload.wikimedia.org/wikipedia/commons/1/14/SSID-11568887_%E8%81%9A%E5%AD%B8%E8%BB%92%E5%8F%A2%E6%9B%B8_%E7%AC%AC4%E9%9B%86_%E9%9A%8B%E5%94%90%E7%9F%B3%E5%88%BB%E6%8B%BE%E9%81%BA_%E4%B8%8A.pdf#page=38
[171]: https://zh.wikipedia.org/w/index.php?title=薛崇简&oldid=93843978#墓志铭
[172]: https://zh.wikipedia.org/w/index.php?title=薛瓘&oldid=88835218
[174]: https://zh.wikisource.org/w/index.php?oldid=2620701
[179]: https://zh.wikisource.org/w/index.php?oldid=636080
[224]: https://zh.wikisource.org/w/index.php?oldid=14158299
[226]: https://github.com/kanripo/KR2a0009/blob/6db36b6dcbe843b825354c22e9be9193d0137c04/KR2a0009_009.txt
[228]: https://zh.wikisource.org/w/index.php?oldid=8737760
[230]: https://zh.wikisource.org/w/index.php?oldid=14157971
[237]: https://zh.wikisource.org/w/index.php?oldid=14158095
[239]: https://zh.wikisource.org/w/index.php?oldid=2191216
[240]: https://zh.wikisource.org/w/index.php?oldid=2191216
[241]: https://zh.wikisource.org/w/index.php?oldid=2191216
[244]: https://github.com/kanripo/KR2a0009/blob/6db36b6dcbe843b825354c22e9be9193d0137c04/KR2a0009_092.txt
[246]: https://github.com/kanripo/KR2a0009/blob/6db36b6dcbe843b825354c22e9be9193d0137c04/KR2a0009_094.txt
[252]: https://zh.wikisource.org/w/index.php?oldid=12727875
[338]: https://zh.wikisource.org/w/index.php?oldid=2479706
[342]: https://zh.wikisource.org/w/index.php?oldid=1543614
[348]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7032&oldid=1543614
[351]: https://zh.wikisource.org/w/index.php?oldid=14158634
[352]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7035&oldid=2506399
[356]: https://zh.wikisource.org/w/index.php?oldid=2108231
[360]: https://zh.wikisource.org/w/index.php?title=晉書/卷039&oldid=2108782
[362]: https://zh.wikisource.org/w/index.php?title=晉書/卷042&oldid=2180524
[366]: https://zh.wikisource.org/w/index.php?oldid=2618531
[367]: https://zh.wikisource.org/w/index.php?oldid=2618531
[368]: https://zh.wikisource.org/w/index.php?oldid=2618531
[369]: https://zh.wikisource.org/w/index.php?oldid=2618531
[371]: https://zh.wikisource.org/w/index.php?title=晉書/卷043&oldid=2618531
[380]: https://zh.wikisource.org/w/index.php?oldid=1775345
[382]: https://zh.wikisource.org/w/index.php?oldid=1775345
[384]: https://zh.wikisource.org/w/index.php?oldid=1775345
[393]: https://zh.wikisource.org/w/index.php?oldid=2305862
[399]: https://zh.wikisource.org/w/index.php?oldid=2604575
[404]: https://zh.wikisource.org/w/index.php?oldid=2595666
[410]: https://zh.wikisource.org/w/index.php?oldid=2605147
[412]: https://zh.wikisource.org/w/index.php?oldid=2605147
[417]: https://zh.wikisource.org/w/index.php?oldid=2316433
[430]: https://zh.wikisource.org/w/index.php?oldid=1557685
[431]: https://zh.wikisource.org/w/index.php?oldid=1557685
[432]: https://zh.wikisource.org/w/index.php?oldid=1557685
[440]: https://zh.wikisource.org/w/index.php?oldid=2413329
[454]: https://zh.wikisource.org/w/index.php?oldid=1775463
[456]: https://zh.wikisource.org/w/index.php?oldid=1775463
[466]: https://zh.wikisource.org/w/index.php?title=晉書/卷059&oldid=2650517
[473]: https://zh.wikisource.org/w/index.php?oldid=2650517
[475]: https://zh.wikisource.org/w/index.php?oldid=2650517
[478]: https://zh.wikisource.org/w/index.php?oldid=2650517
[479]: https://zh.wikisource.org/w/index.php?oldid=2650517
[494]: https://zh.wikisource.org/w/index.php?oldid=2413335
[498]: https://zh.wikisource.org/w/index.php?oldid=2413335
[499]: https://zh.wikisource.org/w/index.php?oldid=2413335
[501]: https://zh.wikisource.org/w/index.php?oldid=2413335
[511]: https://zh.wikisource.org/w/index.php?oldid=7903772
[515]: https://zh.wikisource.org/w/index.php?oldid=2629226
[516]: https://zh.wikisource.org/w/index.php?oldid=2629226
[520]: https://zh.wikisource.org/w/index.php?oldid=2629226
[523]: https://zh.wikisource.org/w/index.php?oldid=2025242
[524]: https://zh.wikisource.org/w/index.php?oldid=2025242
[536]: https://zh.wikisource.org/w/index.php?oldid=2622004
[551]: https://zh.wikisource.org/w/index.php?oldid=2622004
[555]: https://zh.wikisource.org/w/index.php?oldid=2622004
[562]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7065&oldid=1756144
[578]: https://zh.wikisource.org/w/index.php?oldid=2592755
[587]: https://zh.wikisource.org/w/index.php?oldid=2581578
[597]: https://zh.wikisource.org/w/index.php?oldid=2012453
[606]: https://zh.wikisource.org/w/index.php?oldid=2012453
[607]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7069&oldid=2012453
[610]: https://zh.wikisource.org/w/index.php?oldid=2595540
[612]: https://zh.wikisource.org/w/index.php?oldid=2595540
[616]: https://zh.wikisource.org/w/index.php?oldid=2595540
[622]: https://zh.wikisource.org/w/index.php?oldid=2595541
[623]: https://zh.wikisource.org/w/index.php?oldid=2595541
[624]: https://zh.wikisource.org/w/index.php?oldid=2595541
[625]: https://zh.wikisource.org/w/index.php?oldid=2595541
[627]: https://zh.wikisource.org/w/index.php?oldid=2595548
[633]: https://zh.wikisource.org/w/index.php?oldid=2296501
[634]: https://zh.wikisource.org/w/index.php?oldid=2296501
[665]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7079&oldid=2645985
[672]: https://zh.wikisource.org/w/index.php?oldid=2837495
[675]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7089&oldid=2835777
[690]: https://commons.wikimedia.org/w/index.php?oldid=979438884
[691]: https://zh.wikisource.org/w/index.php?oldid=2625341
[692]: https://commons.wikimedia.org/w/index.php?oldid=979438884
[693]: https://zh.wikisource.org/w/index.php?oldid=2625341
[701]: https://zh.wikisource.org/w/index.php?title=晉書/卷098&oldid=2614273
[702]: https://zh.wikisource.org/w/index.php?oldid=2614273
[705]: https://zh.wikisource.org/w/index.php?title=晉書/卷099&oldid=2644703
[708]: https://zh.wikisource.org/w/index.php?oldid=2614279
[709]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7100&oldid=2614279
[717]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_001.txt
[718]: https://zh.wikisource.org/w/index.php?oldid=14168496
[720]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_002.txt
[723]: https://zh.wikisource.org/w/index.php?oldid=2488779
[724]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_004.txt
[725]: https://zh.wikisource.org/w/index.php?oldid=14168815
[729]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_007.txt
[731]: https://zh.wikisource.org/w/index.php?oldid=2543063
[732]: https://zh.wikisource.org/w/index.php?oldid=2317162
[733]: https://zh.wikisource.org/w/index.php?oldid=14168525
[734]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_011.txt
[736]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_012.txt
[737]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_014.txt
[738]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_016.txt
[739]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_017.txt
[740]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_018.txt
[741]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_018.txt
[742]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_019.txt
[743]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_019.txt
[746]: https://zh.wikisource.org/w/index.php?oldid=2646536
[748]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_051.txt
[749]: https://zh.wikisource.org/w/index.php?oldid=14168847
[751]: https://zh.wikisource.org/w/index.php?oldid=14168857
[752]: https://zh.wikisource.org/w/index.php?oldid=14168859
[753]: https://zh.wikisource.org/w/index.php?oldid=14168859
[756]: https://zh.wikisource.org/w/index.php?oldid=14168867
[757]: https://zh.wikisource.org/w/index.php?oldid=14168869
[759]: https://zh.wikisource.org/w/index.php?oldid=14168871
[760]: https://zh.wikisource.org/w/index.php?oldid=1508179
[761]: https://zh.wikisource.org/w/index.php?oldid=2573897
[762]: https://zh.wikisource.org/w/index.php?oldid=14168873
[763]: https://zh.wikisource.org/w/index.php?oldid=14168873
[764]: https://zh.wikisource.org/w/index.php?oldid=14168875
[768]: https://zh.wikisource.org/w/index.php?oldid=14168877
[770]: https://zh.wikisource.org/w/index.php?oldid=14168877
[772]: https://zh.wikisource.org/w/index.php?oldid=14168881
[774]: https://zh.wikisource.org/w/index.php?oldid=14168883
[776]: https://zh.wikisource.org/w/index.php?oldid=14168887
[784]: https://zh.wikisource.org/w/index.php?oldid=14168894
[785]: https://zh.wikisource.org/w/index.php?oldid=2164590
[787]: https://zh.wikisource.org/w/index.php?oldid=2606315
[792]: https://zh.wikisource.org/w/index.php?oldid=14168911
[794]: https://zh.wikisource.org/w/index.php?oldid=2588763
[796]: https://zh.wikisource.org/w/index.php?oldid=14168913
[803]: https://zh.wikisource.org/w/index.php?oldid=2294034
[804]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_086.txt
[811]: https://zh.wikisource.org/w/index.php?oldid=14168945
[813]: https://zh.wikisource.org/w/index.php?oldid=14168539
[814]: https://zh.wikisource.org/w/index.php?oldid=14168559
[816]: https://zh.wikisource.org/w/index.php?oldid=14168678
[817]: https://zh.wikisource.org/w/index.php?oldid=14168698
[818]: https://zh.wikisource.org/w/index.php?oldid=14168704
[819]: https://zh.wikisource.org/w/index.php?oldid=14168728
[820]: https://zh.wikisource.org/w/index.php?oldid=14168736
[821]: https://zh.wikisource.org/w/index.php?oldid=14153728
[823]: https://zh.wikisource.org/w/index.php?oldid=1729539
[834]: https://github.com/kanripo/KR2a0018/blob/fa86a299a7e5de5b467353c190b5f00ec1d972c1/KR2a0018_005.txt
[838]: https://github.com/kanripo/KR2a0018/blob/fa86a299a7e5de5b467353c190b5f00ec1d972c1/KR2a0018_006.txt
[839]: https://zh.wikisource.org/w/index.php?oldid=2311629
[841]: https://zh.wikisource.org/w/index.php?oldid=1566494
[843]: https://zh.wikisource.org/w/index.php?oldid=1566494
[844]: https://zh.wikisource.org/w/index.php?title=梁書/卷07&oldid=1566494
[845]: https://zh.wikisource.org/w/index.php?oldid=1566494
[846]: https://zh.wikisource.org/w/index.php?oldid=1566494
[847]: https://zh.wikisource.org/w/index.php?oldid=1566494
[849]: https://zh.wikisource.org/w/index.php?oldid=1538023
[851]: https://zh.wikisource.org/w/index.php?oldid=14167139
[854]: https://zh.wikisource.org/w/index.php?oldid=14167146
[856]: https://zh.wikisource.org/w/index.php?title=梁書/卷15&oldid=1506954
[864]: https://zh.wikisource.org/w/index.php?oldid=1508017
[868]: https://zh.wikisource.org/w/index.php?title=梁書/卷21&oldid=1544250
[869]: https://zh.wikisource.org/w/index.php?oldid=1544250
[870]: https://zh.wikisource.org/w/index.php?title=梁書/卷21&oldid=1544250
[872]: https://zh.wikisource.org/w/index.php?oldid=1544250
[880]: https://zh.wikisource.org/w/index.php?oldid=1513347
[882]: https://zh.wikisource.org/w/index.php?oldid=1513347
[883]: https://zh.wikisource.org/w/index.php?oldid=1513347
[884]: https://zh.wikisource.org/w/index.php?oldid=1513347
[888]: https://zh.wikisource.org/w/index.php?oldid=1511478
[890]: https://zh.wikisource.org/w/index.php?oldid=1511478
[892]: https://zh.wikisource.org/w/index.php?oldid=1511478
[893]: https://zh.wikisource.org/w/index.php?oldid=1511478
[895]: https://zh.wikisource.org/w/index.php?oldid=1511478
[899]: https://zh.wikisource.org/w/index.php?oldid=1511902
[905]: https://zh.wikisource.org/w/index.php?oldid=1511902
[909]: https://zh.wikisource.org/w/index.php?oldid=1538079
[910]: https://zh.wikisource.org/w/index.php?oldid=1538079
[913]: https://zh.wikisource.org/w/index.php?oldid=1538079
[916]: https://zh.wikisource.org/w/index.php?oldid=1538079
[917]: https://zh.wikisource.org/w/index.php?oldid=1538079
[918]: https://zh.wikisource.org/w/index.php?oldid=1538079
[919]: https://zh.wikisource.org/w/index.php?oldid=1538079
[920]: https://zh.wikisource.org/w/index.php?title=%E6%A2%81%E6%9B%B8%2F%E5%8D%B730&oldid=1508510
[924]: https://commons.wikimedia.org/wiki/File:NLC892-411999017142-12700_二十四史_第167冊.pdf
[925]: https://zh.wikisource.org/w/index.php?oldid=1514481
[927]: https://zh.wikisource.org/w/index.php?oldid=14167193
[931]: https://zh.wikisource.org/w/index.php?oldid=14167204
[940]: https://zh.wikisource.org/w/index.php?oldid=2087360
[942]: https://zh.wikisource.org/w/index.php?oldid=2087360
[947]: https://zh.wikisource.org/w/index.php?oldid=2376749
[949]: https://zh.wikisource.org/w/index.php?oldid=2376749
[950]: https://zh.wikisource.org/w/index.php?oldid=2197034
[952]: https://zh.wikisource.org/w/index.php?oldid=1514482
[960]: https://zh.wikisource.org/w/index.php?oldid=1530936
[980]: https://github.com/kanripo/KR2a0038/blob/eccd6fe93126bde61b837240e6142e1343c22639/KR2a0038_114.txt
[1011]: https://commons.wikimedia.org/w/index.php?oldid=703777584
[1012]: https://zh.wikisource.org/w/index.php?oldid=2074177
[1037]: https://zh.wikisource.org/w/index.php?title=南齊書/卷24&oldid=1507882
[1043]: https://zh.wikisource.org/w/index.php?oldid=1508012
[1046]: https://zh.wikisource.org/w/index.php?oldid=1508012
[1080]: https://zh.wikisource.org/w/index.php?oldid=2273226
[1119]: https://zh.wikisource.org/w/index.php?oldid=2044621
[1121]: https://zh.wikisource.org/w/index.php?oldid=1507997
[1127]: https://zh.wikisource.org/w/index.php?oldid=1507997
[1145]: https://zh.wikisource.org/w/index.php?oldid=2273185
[1156]: https://zh.wikisource.org/w/index.php?oldid=1511897
[1157]: https://zh.wikisource.org/w/index.php?oldid=1511897
[1160]: https://zh.wikisource.org/w/index.php?oldid=1511897
[1161]: https://zh.wikisource.org/w/index.php?title=%E5%8D%97%E9%BD%8A%E6%9B%B8%2F%E5%8D%B746&oldid=1511897
[1166]: https://zh.wikisource.org/w/index.php?oldid=1511898
[1172]: https://zh.wikisource.org/w/index.php?oldid=2261984
[1173]: https://zh.wikisource.org/w/index.php?oldid=2261984
[1176]: https://zh.wikisource.org/w/index.php?oldid=2261984
[1191]: https://zh.wikisource.org/w/index.php?oldid=1504716
[1196]: https://zh.wikisource.org/w/index.php?oldid=2371079
[1200]: https://zh.wikisource.org/w/index.php?oldid=1501803
[1204]: https://zh.wikisource.org/w/index.php?oldid=1762878
[1205]: https://zh.wikisource.org/w/index.php?oldid=1762878
[1207]: https://zh.wikisource.org/w/index.php?oldid=1762878
[1209]: https://zh.wikisource.org/w/index.php?oldid=1545598
[1212]: https://zh.wikisource.org/w/index.php?oldid=1504717
[1215]: https://zh.wikisource.org/w/index.php?oldid=1999801
[1219]: https://zh.wikisource.org/w/index.php?oldid=1748911
[1224]: https://commons.wikimedia.org/w/index.php?oldid=1298729844
[1225]: https://zh.wikisource.org/w/index.php?oldid=2288359
[1237]: https://zh.wikisource.org/w/index.php?oldid=2288359
[1251]: https://commons.wikimedia.org/w/index.php?oldid=1298729844
[1252]: https://zh.wikisource.org/w/index.php?oldid=2288359
[1258]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1260]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1261]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1266]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1267]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1268]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1269]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1271]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1273]: https://zh.wikisource.org/w/index.php?oldid=2268660
[1288]: https://zh.wikisource.org/w/index.php?oldid=2190531
[1315]: https://zh.wikisource.org/w/index.php?oldid=1752646
[1318]: https://zh.wikisource.org/w/index.php?oldid=1752646
[1323]: https://zh.wikisource.org/w/index.php?oldid=1752646
[1335]: https://zh.wikisource.org/w/index.php?title=南史/卷22&oldid=1477957
[1341]: https://zh.wikisource.org/w/index.php?oldid=1477957
[1342]: https://commons.wikimedia.org/wiki/File:NLC892-411999017142-12360_二十四史_第246冊.pdf
[1343]: https://zh.wikisource.org/w/index.php?oldid=1477957
[1345]: https://github.com/kanripo/KR2a0024/blob/3c7bdbb072bf8e1eb70d134a94570c4b8de058ea/KR2a0024_022.txt
[1346]: https://zh.wikisource.org/w/index.php?title=南史/卷23&oldid=2478204
[1349]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1350]: https://zh.wikisource.org/w/index.php?title=南史/卷23&oldid=2478204
[1351]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1354]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1355]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1359]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1364]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1366]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1367]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1368]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1369]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1371]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1376]: https://commons.wikimedia.org/w/index.php?oldid=1158108475
[1380]: https://zh.wikisource.org/w/index.php?oldid=1765279
[1391]: https://zh.wikisource.org/w/index.php?title=%E5%8D%97%E5%8F%B2%2F%E5%8D%B724&oldid=1765279
[1393]: https://zh.wikisource.org/w/index.php?oldid=12757141
[1396]: https://zh.wikisource.org/w/index.php?oldid=12757141
[1397]: https://upload.wikimedia.org/wikipedia/commons/a/a5/NLC892-411999017142-12361_%E4%BA%8C%E5%8D%81%E5%9B%9B%E5%8F%B2_%E7%AC%AC247%E5%86%8A.pdf#page=49
[1411]: https://zh.wikisource.org/w/index.php?oldid=1494939
[1412]: https://zh.wikisource.org/w/index.php?oldid=1494939
[1419]: https://zh.wikisource.org/w/index.php?oldid=14168160
[1420]: https://zh.wikisource.org/w/index.php?oldid=1569807
[1421]: https://zh.wikisource.org/w/index.php?oldid=1569807
[1437]: https://zh.wikisource.org/w/index.php?oldid=2598501
[1440]: https://zh.wikisource.org/w/index.php?oldid=2493997
[1441]: https://zh.wikisource.org/w/index.php?oldid=2493997
[1442]: https://zh.wikisource.org/w/index.php?oldid=2493997
[1445]: https://zh.wikisource.org/w/index.php?oldid=1748892
[1446]: https://zh.wikisource.org/w/index.php?oldid=2027179
[1447]: https://zh.wikisource.org/w/index.php?oldid=2027179
[1451]: https://zh.wikisource.org/w/index.php?oldid=1518868
[1457]: https://zh.wikisource.org/w/index.php?oldid=14168197
[1467]: https://zh.wikisource.org/w/index.php?oldid=1495505
[1468]: https://zh.wikisource.org/w/index.php?oldid=1748895
[1470]: https://zh.wikisource.org/w/index.php?oldid=1748897
[1475]: https://zh.wikisource.org/w/index.php?oldid=2124272
[1476]: https://www.dpm.org.cn/Uploads/pdf/1955/T00017_00.pdf#page=1
[1488]: https://zh.wikisource.org/w/index.php?oldid=2630077
[1495]: https://zh.wikisource.org/w/index.php?oldid=2170948
[1497]: https://zh.wikisource.org/w/index.php?oldid=2692357
[1498]: https://www.quanxue.cn/ls_zhengshi/qingshi/qingshi25.html
[1499]: https://www.quanxue.cn/ls_zhengshi/qingshi/qingshi214.html
[1500]: https://zh.wikisource.org/w/index.php?oldid=2488125
[1501]: https://zh.wikisource.org/w/index.php?oldid=1777304
[1503]: https://zh.wikisource.org/w/index.php?oldid=2433560
[1505]: https://zh.wikisource.org/w/index.php?oldid=1968913
[1508]: https://zh.wikisource.org/w/index.php?oldid=2551217
[1511]: https://zh.wikisource.org/w/index.php?oldid=8728748
[1512]: https://zh.wikisource.org/w/index.php?oldid=1972487
[1513]: https://zh.wikisource.org/w/index.php?oldid=1972660
[1516]: https://zh.wikisource.org/w/index.php?oldid=1142614
[1517]: https://zh.wikisource.org/w/index.php?oldid=8731172
[1518]: https://zh.wikisource.org/w/index.php?oldid=1981358
[1519]: https://zh.wikisource.org/w/index.php?oldid=1972638
[1521]: https://zh.wikisource.org/w/index.php?oldid=480537
[1522]: https://zh.wikisource.org/w/index.php?oldid=1970404
[1530]: https://raw.githubusercontent.com/kanripo/KR2a0012/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_009.txt
[1540]: https://raw.githubusercontent.com/kanripo/KR2a0012/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_015.txt
[1545]: https://github.com/kanripo/KR2a0012/blob/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_019.txt
[1550]: https://raw.githubusercontent.com/kanripo/KR2a0012/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_022.txt
[1553]: https://github.com/kanripo/KR2a0012/blob/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_026.txt
[1559]: https://zh.wikisource.org/w/index.php?oldid=2583384
[1562]: https://zh.wikisource.org/w/index.php?oldid=2629010
[1563]: https://zh.wikisource.org/w/index.php?oldid=2629010
[1567]: https://zh.wikisource.org/w/index.php?oldid=2602668
[1572]: https://zh.wikisource.org/w/index.php?oldid=2085142
[1574]: https://zh.wikisource.org/w/index.php?oldid=2085142
[1580]: https://zh.wikisource.org/w/index.php?oldid=2075209
[1583]: https://zh.wikisource.org/w/index.php?oldid=2085144
[1585]: https://zh.wikisource.org/w/index.php?oldid=2085144
[1590]: https://zh.wikisource.org/w/index.php?oldid=2085144
[1591]: https://zh.wikisource.org/w/index.php?oldid=2085144
[1593]: https://zh.wikisource.org/w/index.php?oldid=2085144
[1595]: https://zh.wikisource.org/w/index.php?oldid=12758417
[1601]: https://zh.wikisource.org/w/index.php?oldid=12758417
[1602]: https://zh.wikisource.org/w/index.php?oldid=12758417
[1603]: https://zh.wikisource.org/w/index.php?oldid=12758417
[1605]: https://zh.wikisource.org/w/index.php?oldid=2085149
[1608]: https://zh.wikisource.org/w/index.php?oldid=2085149
[1609]: https://zh.wikisource.org/w/index.php?oldid=2085149
[1610]: https://zh.wikisource.org/w/index.php?oldid=2085149
[1612]: https://zh.wikisource.org/w/index.php?oldid=2085149
[1614]: https://zh.wikisource.org/w/index.php?oldid=2085149
[1615]: https://zh.wikisource.org/w/index.php?oldid=2085149
[1618]: https://zh.wikisource.org/w/index.php?oldid=2085149
[1619]: https://zh.wikisource.org/w/index.php?oldid=2085149
[1623]: https://zh.wikisource.org/w/index.php?oldid=2086397
[1627]: https://zh.wikisource.org/w/index.php?oldid=2086397
[1633]: https://zh.wikisource.org/w/index.php?oldid=2387393
[1635]: https://zh.wikisource.org/w/index.php?oldid=2603286
[1636]: https://zh.wikisource.org/w/index.php?oldid=2603286
[1637]: https://zh.wikisource.org/w/index.php?oldid=2603286
[1647]: https://zh.wikisource.org/w/index.php?oldid=2603286
[1655]: https://zh.wikisource.org/w/index.php?oldid=12760859
[1659]: https://zh.wikisource.org/w/index.php?oldid=2638131
[1665]: https://zh.wikisource.org/w/index.php?oldid=2638131
[1668]: https://zh.wikisource.org/w/index.php?oldid=2131313
[1669]: https://zh.wikisource.org/w/index.php?oldid=2131313
[1671]: https://zh.wikisource.org/w/index.php?oldid=2085159
[1672]: https://zh.wikisource.org/w/index.php?oldid=2085159
[1673]: https://zh.wikisource.org/w/index.php?oldid=2085159
[1674]: https://zh.wikisource.org/w/index.php?oldid=2085159
[1675]: https://zh.wikisource.org/w/index.php?oldid=2085159
[1688]: https://zh.wikisource.org/w/index.php?oldid=2085162
[1690]: https://zh.wikisource.org/w/index.php?oldid=2623289
[1695]: https://zh.wikisource.org/w/index.php?oldid=2188657
[1703]: https://zh.wikisource.org/w/index.php?oldid=2263487
[1712]: https://zh.wikisource.org/w/index.php?title=史記/卷002&oldid=7903612
[1713]: https://zh.wikisource.org/w/index.php?title=史記/卷003&oldid=7909145
[1714]: https://zh.wikisource.org/w/index.php?title=史記/卷004&oldid=7909147
[1715]: https://zh.wikisource.org/w/index.php?title=史記/卷005&oldid=8744286
[1718]: https://zh.wikisource.org/w/index.php?title=史記/卷008&oldid=2440965
[1719]: https://zh.wikisource.org/w/index.php?title=史記/卷009&oldid=2087062
[1721]: https://zh.wikisource.org/w/index.php?title=史記/卷011&oldid=2520527
[1724]: https://zh.wikisource.org/w/index.php?title=史記/卷031&oldid=7909287
[1725]: https://zh.wikisource.org/w/index.php?title=史記/卷032&oldid=445042
[1726]: https://zh.wikisource.org/w/index.php?title=史記/魯周公世家&oldid=7909289
[1727]: https://zh.wikisource.org/w/index.php?title=史記/卷034&oldid=2559287
[1728]: https://zh.wikisource.org/w/index.php?title=史記/卷035&oldid=8737302
[1729]: https://zh.wikisource.org/w/index.php?title=史記/卷036&oldid=2588525
[1730]: https://zh.wikisource.org/w/index.php?title=史記/卷037&oldid=5977124
[1731]: https://zh.wikisource.org/w/index.php?title=史記/卷038&oldid=8737306
[1732]: https://zh.wikisource.org/w/index.php?title=史記/卷039&oldid=2588534
[1733]: https://zh.wikisource.org/w/index.php?title=史記/卷040&oldid=8736796
[1734]: https://zh.wikisource.org/w/index.php?title=史記/卷041&oldid=2018395
[1735]: https://zh.wikisource.org/w/index.php?title=史記/卷042&oldid=2016409
[1736]: https://zh.wikisource.org/w/index.php?title=史記/卷043&oldid=7903603
[1737]: https://zh.wikisource.org/w/index.php?title=史記/卷044&oldid=7903606
[1738]: https://zh.wikisource.org/w/index.php?title=史記/卷045&oldid=7903607
[1739]: https://zh.wikisource.org/w/index.php?title=史記/卷046&oldid=2560838
[1742]: https://zh.wikisource.org/w/index.php?title=史記/卷049&oldid=7903610
[1744]: https://zh.wikisource.org/w/index.php?title=史記/卷051&oldid=2380315
[1745]: https://zh.wikisource.org/w/index.php?title=史記/卷052&oldid=5977113
[1750]: https://zh.wikisource.org/w/index.php?title=史記/卷057&oldid=1569360
[1756]: https://zh.wikisource.org/w/index.php?title=史記/卷063&oldid=7903601
[1758]: https://zh.wikisource.org/w/index.php?title=史記/卷065&oldid=2567048
[1759]: https://zh.wikisource.org/w/index.php?title=史記/卷066&oldid=2621138
[1762]: https://zh.wikisource.org/w/index.php?title=史記/卷069&oldid=2621145
[1768]: https://zh.wikisource.org/w/index.php?title=史記/卷075&oldid=1965692
[1770]: https://zh.wikisource.org/w/index.php?title=史記/卷077&oldid=367917
[1771]: https://zh.wikisource.org/w/index.php?title=史記/卷078&oldid=2089016
[1772]: https://zh.wikisource.org/w/index.php?title=史記/卷079&oldid=2549307
[1774]: https://zh.wikisource.org/w/index.php?title=史記/卷081&oldid=8735558
[1781]: https://zh.wikisource.org/w/index.php?title=史記/卷088&oldid=1965690
[1784]: https://zh.wikisource.org/w/index.php?title=史記/卷091&oldid=2509940
[1786]: https://zh.wikisource.org/w/index.php?title=史記/卷093&oldid=368019
[1788]: https://zh.wikisource.org/w/index.php?title=史記/卷095&oldid=2298709
[1790]: https://zh.wikisource.org/w/index.php?title=史記/卷097&oldid=1383195
[1793]: https://zh.wikisource.org/w/index.php?title=史記/卷100&oldid=1965696
[1794]: https://zh.wikisource.org/w/index.php?title=史記/卷101&oldid=368092
[1795]: https://zh.wikisource.org/w/index.php?title=史記/卷102&oldid=1753957
[1798]: https://zh.wikisource.org/w/index.php?title=史記/卷105&oldid=8842726
[1800]: https://zh.wikisource.org/w/index.php?title=史記/卷107&oldid=2540571
[1804]: https://zh.wikisource.org/w/index.php?title=史記/卷111&oldid=8730225
[1805]: https://zh.wikisource.org/w/index.php?title=史記/卷112&oldid=2089420
[1807]: https://zh.wikisource.org/w/index.php?title=史記/卷114&oldid=8735633
[1810]: https://zh.wikisource.org/w/index.php?title=史記/卷117&oldid=10371549
[1811]: https://zh.wikisource.org/w/index.php?title=史記/卷118&oldid=7904122
[1814]: https://zh.wikisource.org/w/index.php?title=史記/卷121&oldid=8735621
[1817]: https://zh.wikisource.org/w/index.php?title=史記/卷124&oldid=367994
[1818]: https://zh.wikisource.org/w/index.php?title=史記/卷125&oldid=2273599
[1819]: https://zh.wikisource.org/w/index.php?title=史記/卷126&oldid=2609358
[1823]: https://zh.wikisource.org/w/index.php?title=史記/卷130&oldid=2609362
[1830]: https://zh.wikisource.org/w/index.php?oldid=2567459
[1832]: https://zh.wikisource.org/w/index.php?oldid=2567463
[1853]: https://zh.wikisource.org/w/index.php?oldid=2567464
[1854]: https://zh.wikisource.org/w/index.php?oldid=2567464
[1860]: https://zh.wikisource.org/w/index.php?oldid=1532652
[1883]: https://zh.wikisource.org/w/index.php?oldid=2274839
[1895]: https://zh.wikisource.org/w/index.php?oldid=1500491
[1916]: https://github.com/kanripo/KR2a0032/blob/144d5640186b8e519673e5603a18667e55b1f449/KR2a0032_046.txt
[1917]: https://github.com/kanripo/KR2a0032/blob/144d5640186b8e519673e5603a18667e55b1f449/KR2a0032_047.txt
[1943]: https://zh.wikisource.org/w/index.php?oldid=2634831
[1945]: https://zh.wikisource.org/w/index.php?oldid=2634831
[1946]: https://raw.githubusercontent.com/kanripo/KR2a0016/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_041.txt
[1949]: https://zh.wikisource.org/w/index.php?oldid=2634831
[1955]: https://commons.wikimedia.org/w/index.php?title=File:NLC892-411999017142-12779_%E4%BA%8C%E5%8D%81%E5%9B%9B%E5%8F%B2_%E7%AC%AC144%E5%86%8A.pdf&oldid=979637198
[1956]: https://zh.wikisource.org/w/index.php?title=%E5%AE%8B%E6%9B%B8/%E5%8D%B744&oldid=1746033
[1960]: https://zh.wikisource.org/w/index.php?oldid=2118581
[1961]: https://raw.githubusercontent.com/kanripo/KR2a0016/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_046.txt
[1972]: https://zh.wikisource.org/w/index.php?oldid=2118581
[1973]: https://zh.wikisource.org/w/index.php?oldid=2118581
[1974]: https://zh.wikisource.org/w/index.php?oldid=2118581
[1975]: https://zh.wikisource.org/w/index.php?oldid=2118581
[1976]: https://zh.wikisource.org/w/index.php?oldid=2118581
[1978]: https://zh.wikisource.org/w/index.php?oldid=2190557
[1980]: https://zh.wikisource.org/w/index.php?oldid=2190557
[1982]: https://zh.wikisource.org/w/index.php?oldid=2190557
[1983]: https://raw.githubusercontent.com/kanripo/KR2a0016/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_047.txt
[1984]: https://zh.wikisource.org/w/index.php?oldid=2190557
[1986]: https://zh.wikisource.org/w/index.php?oldid=2190557
[2023]: https://zh.wikisource.org/w/index.php?oldid=2118585
[2024]: https://zh.wikisource.org/w/index.php?oldid=2118585
[2025]: https://zh.wikisource.org/w/index.php?oldid=2118585
[2026]: https://zh.wikisource.org/w/index.php?oldid=2118585
[2035]: https://zh.wikisource.org/w/index.php?oldid=2118585
[2039]: https://zh.wikisource.org/w/index.php?oldid=2118585
[2040]: https://zh.wikisource.org/w/index.php?oldid=2118585
[2041]: https://zh.wikisource.org/w/index.php?oldid=2118585
[2043]: https://zh.wikisource.org/w/index.php?oldid=2118585
[2069]: https://zh.wikisource.org/w/index.php?oldid=2371899
[2072]: https://zh.wikisource.org/w/index.php?oldid=2371899
[2108]: https://raw.githubusercontent.com/kanripo/KR2a0016/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_067.txt
[2109]: https://zh.wikisource.org/w/index.php?title=宋書/卷71&oldid=2485515
[2110]: https://commons.wikimedia.org/wiki/File:NLC892-411999017142-12246_二十四史_第148冊.pdf
[2111]: https://github.com/kanripo/KR2a0016/blob/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_071.txt
[2117]: https://zh.wikisource.org/w/index.php?title=宋書/卷75&oldid=1997722
[2119]: https://zh.wikisource.org/w/index.php?oldid=1997726
[2121]: https://zh.wikisource.org/w/index.php?oldid=14165076
[2122]: https://zh.wikisource.org/w/index.php?title=宋書/卷77&oldid=1997730
[2123]: https://zh.wikisource.org/w/index.php?oldid=2069112
[2132]: https://zh.wikisource.org/w/index.php?oldid=2069213
[2136]: https://zh.wikisource.org/w/index.php?oldid=2069101
[2142]: https://zh.wikisource.org/w/index.php?title=宋書/卷88&oldid=2069210
[2147]: https://zh.wikisource.org/w/index.php?oldid=2195614
[2148]: https://zh.wikisource.org/w/index.php?oldid=2195614
[2152]: https://zh.wikisource.org/w/index.php?oldid=2195614
[2153]: https://zh.wikisource.org/w/index.php?oldid=2195614
[2171]: https://zh.wikisource.org/w/index.php?title=%E5%AE%8B%E6%9B%B8%2F%E5%8D%B793&oldid=1962755
[2174]: https://zh.wikisource.org/w/index.php?oldid=2228682
[2183]: https://zh.wikisource.org/w/index.php?oldid=1566404
[2184]: https://github.com/kanripo/KR2a0023/blob/250b9592f59c5f803e853616630294bd8d4e7b5b/KR2a0023_036.txt
[2188]: https://zh.wikisource.org/w/index.php?oldid=14167965
[2190]: https://zh.wikisource.org/w/index.php?oldid=11122987
[2215]: https://zh.wikisource.org/w/index.php?oldid=14168001
[2216]: https://zh.wikisource.org/w/index.php?oldid=14168001
[2217]: https://zh.wikisource.org/w/index.php?oldid=1517594
[2226]: https://zh.wikisource.org/w/index.php?oldid=14168021
[2233]: https://zh.wikisource.org/w/index.php?title=隋書/卷76&oldid=2616529
[2246]: https://zh.wikisource.org/w/index.php?oldid=2587734
[2248]: https://zh.wikisource.org/w/index.php?oldid=2587825
[2251]: https://zh.wikisource.org/w/index.php?oldid=2288692
[2252]: https://zh.wikisource.org/w/index.php?oldid=1485233
[2253]: https://zh.wikisource.org/w/index.php?oldid=1485233
[2254]: https://zh.wikisource.org/w/index.php?oldid=1485250
[2263]: https://raw.githubusercontent.com/kanripo/KR2a0020/17b6525eb5aaa878b9640f5a61e90da934ce5fc4/KR2a0020_024.txt
[2264]: https://zh.wikisource.org/w/index.php?oldid=2021236
[2265]: https://zh.wikisource.org/w/index.php?oldid=14167464
[2268]: https://github.com/kanripo/KR2a0020/blob/17b6525eb5aaa878b9640f5a61e90da934ce5fc4/KR2a0020_038.txt
[2272]: https://zh.wikisource.org/w/index.php?oldid=14167497
[2273]: https://zh.wikisource.org/w/index.php?oldid=2120299
[2276]: https://zh.wikisource.org/w/index.php?title=%E9%AD%8F%E6%9B%B8%2F%E5%8D%B758&oldid=2087998
[2277]: https://zh.wikisource.org/w/index.php?title=%E9%AD%8F%E6%9B%B8%2F%E5%8D%B758&oldid=2087998
[2280]: https://zh.wikisource.org/w/index.php?oldid=1513418
[2284]: https://zh.wikisource.org/w/index.php?oldid=14167556
[2286]: https://zh.wikisource.org/w/index.php?oldid=14167582
[2287]: https://zh.wikisource.org/w/index.php?oldid=14167615
[2290]: https://zh.wikisource.org/w/index.php?oldid=760052
[2296]: https://zh.wikisource.org/w/index.php?oldid=2017024
[2297]: https://zh.wikisource.org/w/index.php?oldid=14168984
[2298]: https://zh.wikisource.org/w/index.php?oldid=14168986
[2299]: https://zh.wikisource.org/w/index.php?oldid=14168989
[2302]: https://zh.wikisource.org/w/index.php?oldid=14168997
[2303]: https://zh.wikisource.org/w/index.php?oldid=14169160
[2304]: https://zh.wikisource.org/w/index.php?oldid=14169160
[2310]: https://zh.wikisource.org/w/index.php?oldid=14169167
[2311]: https://zh.wikisource.org/w/index.php?oldid=14169171
[2312]: https://zh.wikisource.org/w/index.php?oldid=14169171
[2315]: https://zh.wikisource.org/w/index.php?oldid=14169188
[2317]: https://zh.wikisource.org/w/index.php?oldid=14169196
[2318]: https://zh.wikisource.org/w/index.php?oldid=2432856
[2319]: https://zh.wikisource.org/w/index.php?oldid=14173165
[2320]: https://zh.wikisource.org/w/index.php?oldid=14173165
[2322]: https://zh.wikisource.org/w/index.php?oldid=14169210
[2323]: https://zh.wikisource.org/w/index.php?oldid=14169212
[2327]: https://zh.wikisource.org/w/index.php?oldid=14169224
[2329]: https://zh.wikisource.org/w/index.php?oldid=14169226
[2341]: https://zh.wikisource.org/w/index.php?oldid=14169246
[2342]: https://zh.wikisource.org/w/index.php?oldid=14169246
[2343]: https://zh.wikisource.org/w/index.php?oldid=14169246
[2345]: https://zh.wikisource.org/w/index.php?oldid=14169248
[2346]: https://zh.wikisource.org/w/index.php?oldid=14169248
[2355]: https://zh.wikisource.org/w/index.php?oldid=14169371
[2359]: https://zh.wikisource.org/w/index.php?oldid=14169457
[2360]: https://zh.wikisource.org/w/index.php?oldid=14169465
[2361]: https://zh.wikisource.org/w/index.php?oldid=14153387
[2382]: https://zh.wikisource.org/w/index.php?oldid=14167755
[2389]: https://zh.wikisource.org/w/index.php?oldid=14167774
[2403]: https://zh.wikisource.org/w/index.php?oldid=14167809
[2405]: https://zh.wikisource.org/w/index.php?oldid=2174762
[2406]: https://zh.wikisource.org/w/index.php?oldid=14167809
[2410]: https://zh.wikisource.org/w/index.php?oldid=14167834
[2413]: https://zh.wikisource.org/w/index.php?oldid=2432546
[2414]: https://zh.wikisource.org/w/index.php?oldid=2432546
[2415]: https://zh.wikisource.org/w/index.php?title=周書/卷48&oldid=2432546
[2435]: https://zh.wikisource.org/w/index.php?oldid=803179
[2441]: https://zh.wikisource.org/w/index.php?oldid=14175079
[2443]: https://zh.wikisource.org/w/index.php?oldid=803203
[2445]: https://zh.wikisource.org/w/index.php?oldid=2310031
[2448]: https://zh.wikisource.org/w/index.php?oldid=14175153
[2450]: https://zh.wikisource.org/w/index.php?oldid=14175165
[2452]: https://zh.wikisource.org/w/index.php?oldid=14175174
[2453]: https://zh.wikisource.org/w/index.php?oldid=14175182
[2454]: https://zh.wikisource.org/w/index.php?oldid=14175182
[2456]: https://zh.wikisource.org/w/index.php?oldid=14175192
[2457]: https://zh.wikisource.org/w/index.php?oldid=14175192
[2458]: https://zh.wikisource.org/w/index.php?oldid=14175202
[2460]: https://zh.wikisource.org/w/index.php?oldid=14175350
[2464]: https://github.com/kanripo/KR1e0004/blob/685a6ddca22d98535cac38038afdff7308273d23/KR1e0004_030.txt#L776-L776
[2465]: https://zh.wikisource.org/w/index.php?title=史記/卷013&oldid=2606991
[2467]: https://zh.wikisource.org/w/index.php?title=史記/卷015&oldid=2607002
[2469]: https://zh.wikisource.org/w/index.php?title=史記/卷017&oldid=2607010
[2471]: https://zh.wikisource.org/w/index.php?title=史記/卷019&oldid=6359260
