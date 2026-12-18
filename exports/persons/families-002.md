# 人物 JSON 索引

可重建匯出，涵蓋目前已標註資料，包含明示選用的暫定跨篇同指；原 ID、證據與判讀均保留。並非全部史料或完整覆核。

程式可讀取 [index.json](index.json)，再依各筆 `path` 取得人物資料。重新產生：`python3 scripts/export_person_bundles.py`。

出生排行與籍貫結構化欄位仍在逐篇回填；缺欄位不代表來源沒有此資訊。提及頻次依固定見證的獨立位置計算；原始錨點完整保留，同位置節引重出另列raw／duplicate與對應群組，不代表來源權威度。

已接合父系見 [家族組裝資料](../../registry/family-assemblies.json)。`assembled_identity.person_id` 是共用家族根的組裝 ID，`source_person_ids` 保留各篇候選；父子及同指證據可由記錄 ID 回查。缺代節點另有 `ancestor_person_id`、`generation_distance` 與空值中間世代；父親空值不表示它另成一族。

點選家族標題可展開或收起後代。`*` 表示缺名世代，不建立人物，也不表示不同缺名位置是同一人。表內只列家族根後的 ID 尾碼；根人物以「根」表示，完整 ID 保留於家族標題及 JSON。最多提及來源另列一欄，同數並列；提及次數不代表史料優先權。已完成格式遷移的舊 ID 與 JSON 入口已撤除；待身份覆核的來源候選仍分存。

尚未連入同族的人物見 [獨立人物索引](unconnected.md)。

## 可展開家族


[第1頁](README.md) · [第2頁](families-002.md) · [第3頁](families-003.md) · [第4頁](families-004.md)

<details><summary><code>98i_dd4_aof</code> 多同（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 多同 | [《史記・西南夷列傳》][1762] | [JSON](98i_dd4_aof.json) |
| `A` | 多同子 | [《史記・西南夷列傳》][1762] | [JSON](98i_dd4_aof_A.json) |

</details>

<details><summary><code>98v_uic_i4i</code> 孤竹君（伯夷列傳候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孤竹君 | [《史記・伯夷列傳》][1707] | [JSON](98v_uic_i4i.json) |
| `A` | 伯夷 | [《史記・伯夷列傳》][1707] | [JSON](98v_uic_i4i_A.json) |
| `B` | 叔齊 | [《史記・伯夷列傳》][1707] | [JSON](98v_uic_i4i_B.json) |

</details>

<details><summary><code>995_xas_r98</code> 申（蔡昭侯）（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 申（蔡昭侯） | [《史記・管蔡世家》][1681] | [JSON](995_xas_r98.json) |
| `A` | 朔（蔡成侯） | [《史記・管蔡世家》][1681] | [JSON](995_xas_r98_A.json) |
| `AA` | 產（蔡聲侯） | [《史記・管蔡世家》][1681]、[《史記・六國年表》][2380] | [JSON](995_xas_r98_AA.json) |
| `AAA` | 元侯（蔡君） | [《史記・管蔡世家》][1681] | [JSON](995_xas_r98_AAA.json) |
| `AAAA` | 齊（蔡末侯） | [《史記・管蔡世家》][1681] | [JSON](995_xas_r98_AAAA.json) |
| `B` | 蔡昭侯質吳子（未名） | [《史記・管蔡世家》][1681] | [JSON](995_xas_r98_B.json) |

</details>

<details><summary><code>9ac_ddl_9iz</code> 殷元素（殷寧父，宋南康相）（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 殷元素（殷寧父，宋南康相） | [《南齊書・王奐 從弟繢 張沖》][1139]、[《南史・范岫　傅昭　孔休源　江革　徐勉　許懋　殷鈞》][1426] | [JSON](9ac_ddl_9iz.json) |
| `A` | 殷寧（殷元素子、殷叡父） | [《南史・范岫　傅昭　孔休源　江革　徐勉　許懋　殷鈞》][1426] | [JSON](9ac_ddl_9iz_A.json) |
| `AA` | 殷叡〔齊，殷鈞父〕 | [《南齊書・王奐 從弟繢 張沖》][1139]、[《南史・王誕　王華　王惠　王彧》][1313] | [JSON](9ac_ddl_9iz_AA.json) |
| `AAA` | 殷鈞 | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][854] | [JSON](9ac_ddl_9iz_AAA.json) |
| `AAAA` | 殷構（殷鈞子） | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][854]、[《南史・范岫　傅昭　孔休源　江革　徐勉　許懋　殷鈞》][1425] | [JSON](9ac_ddl_9iz_AAAA.json) |
| `AAAB` | 殷渥（殷鈞子） | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][854]、[《南史・范岫　傅昭　孔休源　江革　徐勉　許懋　殷鈞》][1425] | [JSON](9ac_ddl_9iz_AAAB.json) |

</details>

<details><summary><code>9ag_e3w_3d2</code> 李仲翔（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李仲翔 | [《北史・序傳》][48]、[《晉書・涼武昭王李暠》][649] | [JSON](9ag_e3w_3d2.json) |
| `A` | 李伯考 | [《晉書・涼武昭王李暠》][649] | [JSON](9ag_e3w_3d2_A.json) |

</details>

<details><summary><code>9c1_ff0_1b5</code> 王浚（幽州承制，王沈子）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王浚（幽州承制，王沈子） | [《晉書・王沈 荀顗 荀勖 馮紞》][336] | [JSON](9c1_ff0_1b5.json) |
| `A` | 王氏〔王浚女、段務勿塵妻〕 | [《晉書・邵續 李矩 段匹磾 魏浚 郭默》][499] | [JSON](9c1_ff0_1b5_A.json) |

</details>

<details><summary><code>9c5_a31_807</code> 武沈（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 武沈 | [《晉書・庾亮》][609] | [JSON](9c5_a31_807.json) |
| `A` | 武遵 | [《晉書・庾亮》][609] | [JSON](9c5_a31_807_A.json) |

</details>

<details><summary><code>9c8_izm_hxv</code> 袁綏（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 袁綏 | [《三國志・虞陸張駱陸吾朱傳》][1613] | [JSON](9c8_izm_hxv.json) |
| `A` | 袁迪 | [《三國志・虞陸張駱陸吾朱傳》][1613] | [JSON](9c8_izm_hxv_A.json) |

</details>

<details><summary><code>9cr_7vo_gnp</code> 繆悅（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 繆悅 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][467] | [JSON](9cr_7vo_gnp.json) |
| `A` | 繆播〔字宣則〕 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][467] | [JSON](9cr_7vo_gnp_A.json) |

</details>

<details><summary><code>9d4_1cb_fb9</code> 隨王誕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 隨王誕 | [《宋書・謝莊 王景文》][2091] | [JSON](9d4_1cb_fb9.json) |
| `A` | 劉景粹（劉誕子） | [《南齊書・倖臣》][1171] | [JSON](9d4_1cb_fb9_A.json) |

</details>

<details><summary><code>9fa_127_a71</code> 務勿塵（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 務勿塵 | [《晉書・王沈 荀顗 荀勖 馮紞》][336] | [JSON](9fa_127_a71.json) |
| `A` | 疾陸眷 | [《晉書・王沈 荀顗 荀勖 馮紞》][336] | [JSON](9fa_127_a71_A.json) |

</details>

<details><summary><code>9fp_mpx_v9n</code> 劉氏〔字終嘏，太常卿〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉氏〔字終嘏，太常卿〕 | [《處士石定墓誌・節錄》][141] | [JSON](9fp_mpx_v9n.json) |
| `A` | 劉氏〔石定妻，字貴華〕 | [《處士石定墓誌・節錄》][141] | [JSON](9fp_mpx_v9n_A.json) |

</details>

<details><summary><code>9g3_mn8_3hi</code> 劉氏〔字世穎，步兵校尉〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉氏〔字世穎，步兵校尉〕 | [《晉城陽簡侯石尠墓誌・節錄》][142] | [JSON](9g3_mn8_3hi.json) |
| `A` | 劉氏〔石尠夫人，字阿容〕 | [《晉城陽簡侯石尠墓誌・節錄》][142] | [JSON](9g3_mn8_3hi_A.json) |

</details>

<details><summary><code>9gp_kvn_8ib</code> 袁朗（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 袁朗 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][623] | [JSON](9gp_kvn_8ib.json) |
| `A` | 袁悅之 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][621] | [JSON](9gp_kvn_8ib_A.json) |

</details>

<details><summary><code>9gu_bog_ts5</code> 何遂（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 何遂 | [《三國志・妃嬪傳》][1537] | [JSON](9gu_bog_ts5.json) |
| `A` | 何氏〔孫和何姬、孫皓母〕 | [《三國志・妃嬪傳》][1537] | [JSON](9gu_bog_ts5_A.json) |

</details>

<details><summary><code>9il_q12_qhj</code> 考王（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 考王 | [《史記・周本紀》][1667] | [JSON](9il_q12_qhj.json) |
| `A` | 威烈王 | [《史記・周本紀》][1667] | [JSON](9il_q12_qhj_A.json) |

</details>

<details><summary><code>9jg_lz9_b0r</code> 王詡〔字季胤、王衍弟〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王詡〔字季胤、王衍弟〕 | [《世說新語・容止》][1827] | [JSON](9jg_lz9_b0r.json) |
| `A` | 王氏〔溫嶠前妻〕 | [《溫嶠墓誌・節錄》][150]、[《晉書・溫嶠 郗鑒》][554] | [JSON](9jg_lz9_b0r_A.json) |

</details>

<details><summary><code>9l1_d3a_vd2</code> 岑惠甫（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 岑惠甫 | [《周書・列傳第40 蕭詧》][2332] | [JSON](9l1_d3a_vd2.json) |
| `A` | 岑昶 | [《周書・列傳第40 蕭詧》][2332] | [JSON](9l1_d3a_vd2_A.json) |
| `AA` | 岑善方 | [《周書・列傳第40 蕭詧》][2332] | [JSON](9l1_d3a_vd2_AA.json) |
| `AAA` | 岑之象 | [《舊唐書・列傳第二十: 王珪 戴冑 岑文本 杜正倫》][743]、[《新唐書・岑文本　虞世南　李百藥　褚亮　姚思廉　令狐德棻》][2270]、[《周書・列傳第40 蕭詧》][2332] | [JSON](9l1_d3a_vd2_AAA.json) |
| `AAAA` | 岑文本 | [《舊唐書・列傳第二十: 王珪 戴冑 岑文本 杜正倫》][743] | [JSON](9l1_d3a_vd2_AAAA.json) |
| `AAB` | 岑之元 | [《周書・列傳第40 蕭詧》][2332] | [JSON](9l1_d3a_vd2_AAB.json) |
| `AAC` | 岑之利 | [《周書・列傳第40 蕭詧》][2332] | [JSON](9l1_d3a_vd2_AAC.json) |

</details>

<details><summary><code>9nk_3o3_qkj</code> 劉氏〔細陽人、嫁女呂範〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉氏〔細陽人、嫁女呂範〕 | [《三國志・朱治朱然呂範朱桓傳》][1602] | [JSON](9nk_3o3_qkj.json) |
| `A` | 劉氏〔呂範配偶、細陽劉氏女〕 | [《三國志・朱治朱然呂範朱桓傳》][1602] | [JSON](9nk_3o3_qkj_A.json) |

</details>

<details><summary><code>9nr_qwg_vuf</code> 叔孫宣伯（魯）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 叔孫宣伯（魯） | [《史記・齊太公世家》][1678] | [JSON](9nr_qwg_vuf.json) |
| `A` | 景公母（叔孫宣伯女） | [《史記・齊太公世家》][1678] | [JSON](9nr_qwg_vuf_A.json) |

</details>

<details><summary><code>9oa_4bh_lmd</code> 鄭伯（楚莊王圍鄭時）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 鄭伯（楚莊王圍鄭時） | [《史記・鄭世家》][1688] | [JSON](9oa_4bh_lmd.json) |
| `A` | 沸 | [《史記・鄭世家》][1688] | [JSON](9oa_4bh_lmd_A.json) |

</details>

<details><summary><code>9q4_174_0wg</code> 李恢〔趙國〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李恢〔趙國〕 | [《魏書・恩幸》][2229] | [JSON](9q4_174_0wg.json) |
| `A` | 李華〔李恢子〕 | [《魏書・恩幸》][2229] | [JSON](9q4_174_0wg_A.json) |

</details>

<details><summary><code>9qh_f1d_ngk</code> 段德皎（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 段德皎 | [《舊唐書・列傳第一百十七: 趙宗儒 竇易直 李逢吉 段文昌 宋申錫 李程》][777] | [JSON](9qh_f1d_ngk.json) |
| `A` | 段諤 | [《舊唐書・列傳第一百十七: 趙宗儒 竇易直 李逢吉 段文昌 宋申錫 李程》][777] | [JSON](9qh_f1d_ngk_A.json) |
| `AA` | 段文昌 | [《舊唐書・列傳第一百十七: 趙宗儒 竇易直 李逢吉 段文昌 宋申錫 李程》][777] | [JSON](9qh_f1d_ngk_AA.json) |
| `AAA` | 段成式 | [《新唐書・屈突通　尉遲恭　張公謹　秦瓊　唐儉　段志玄》][2255] | [JSON](9qh_f1d_ngk_AAA.json) |
| `AAAA` | 段安節 | [《新唐書・屈突通　尉遲恭　張公謹　秦瓊　唐儉　段志玄》][2255] | [JSON](9qh_f1d_ngk_AAAA.json) |

</details>

<details><summary><code>9th_wsb_dcy</code> 趙希瓐（宋榮文恭王）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 趙希瓐（宋榮文恭王） | [《宋史・本紀第四十一 理宗一》][1868] | [JSON](9th_wsb_dcy.json) |
| `A` | 趙昀（宋理宗） | [《宋史・本紀第四十一 理宗一》][1868]、[《宋史・后妃下》][1872] | [JSON](9th_wsb_dcy_A.json) |

</details>

<details><summary><code>9tt_xur_as1</code> 陶抗〔陶濬弟、陶回父〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陶抗〔陶濬弟、陶回父〕 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][416] | [JSON](9tt_xur_as1.json) |
| `A` | 陶回 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][416]、[《晉書・王舒 王廙 虞潭 顧眾 張闓》][637] | [JSON](9tt_xur_as1_A.json) |

</details>

<details><summary><code>9vq_kh2_cfv</code> 趙達（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 趙達 | [《三國志・吳範劉惇趙達傳》][1649] | [JSON](9vq_kh2_cfv.json) |
| `A` | 趙達女〔孫權就術書錄問，無名〕 | [《三國志・吳範劉惇趙達傳》][1649] | [JSON](9vq_kh2_cfv_A.json) |

</details>

<details><summary><code>9w2_c77_53m</code> 齊桓公（12 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 齊桓公 | [《史記・齊太公世家》][1678] | [JSON](9w2_c77_53m.json) |
| `A` | 元（齊惠公） | [《史記・齊太公世家》][1678] | [JSON](9w2_c77_53m_A.json) |
| `AA` | 無野（齊頃公） | [《史記・齊太公世家》][1678] | [JSON](9w2_c77_53m_AA.json) |
| `AAA` | 環（齊靈公） | [《史記・齊太公世家》][1678] | [JSON](9w2_c77_53m_AAA.json) |
| `AAAA` | 齊莊公（崔杼時） | [《史記・齊太公世家》][1678] | [JSON](9w2_c77_53m_AAAA.json) |
| `B` | 無詭（齊桓公子） | [《史記・齊太公世家》][1678] | [JSON](9w2_c77_53m_B.json) |
| `C` | 昭（齊孝公） | [《史記・齊太公世家》][1678] | [JSON](9w2_c77_53m_C.json) |
| `D` | 潘（齊昭公） | [《史記・齊太公世家》][1678] | [JSON](9w2_c77_53m_D.json) |
| `DA` | 舍（齊昭公子） | [《史記・齊太公世家》][1678] | [JSON](9w2_c77_53m_DA.json) |
| `E` | 商人（齊懿公） | [《史記・齊太公世家》][1678] | [JSON](9w2_c77_53m_E.json) |
| `F` | 雍（齊桓公子） | [《史記・齊太公世家》][1678]、[《史記・楚世家》][1686] | [JSON](9w2_c77_53m_F.json) |
| `G` | 齊姜（申生母） | [《史記・晉世家》][1685] | [JSON](9w2_c77_53m_G.json) |

</details>

<details><summary><code>9w8_tqh_ysn</code> 陳寔（17 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陳寔 | [《後漢書・荀韓鍾陳列傳》][221] | [JSON](9w8_tqh_ysn.json) |
| `A` | 紀（陳羣父） | [《後漢書・荀韓鍾陳列傳》][221]、[《三國志・桓二陳徐衞盧傳》][1502] | [JSON](9w8_tqh_ysn_A.json) |
| `AA` | 陳群 | [《三國志・桓二陳徐衞盧傳》][1502] | [JSON](9w8_tqh_ysn_AA.json) |
| `AAA` | 陳泰 | [《三國志・桓二陳徐衞盧傳》][1502] | [JSON](9w8_tqh_ysn_AAA.json) |
| `AAAA` | 恂（陳泰子） | [《三國志・桓二陳徐衞盧傳》][1502] | [JSON](9w8_tqh_ysn_AAAA.json) |
| `AAB` | 陳羣未名另封子 | [《三國志・桓二陳徐衞盧傳》][1502] | [JSON](9w8_tqh_ysn_AAB.json) |
| `B` | 諶（陳羣叔父） | [《三國志・桓二陳徐衞盧傳》][1502] | [JSON](9w8_tqh_ysn_B.json) |
| `B*A` | 佐（陳諶孫）（來源候選；預設不接父系） | [《三國志・桓二陳徐衞盧傳》][1502] | [JSON](9w8_tqh_ysn_B%2AA.json) |
| `B*AA` | 凖（陳佐子） | [《新唐書・宰相世系一下》][2241] | [JSON](9w8_tqh_ysn_B%2AAA.json) |
| `B*AA*A` | 逵（字林道） | [《三國志・桓二陳徐衞盧傳》][1502] | [JSON](9w8_tqh_ysn_B%2AAA%2AA.json) |
| `B*AB` | 戴（凖弟） | [《三國志・桓二陳徐衞盧傳》][1502] | [JSON](9w8_tqh_ysn_B%2AAB.json) |
| `B*AC` | 徵（凖弟） | [《三國志・桓二陳徐衞盧傳》][1502] | [JSON](9w8_tqh_ysn_B%2AAC.json) |
| `B*B` | 坦（陳佐弟） | [《三國志・桓二陳徐衞盧傳》][1502] | [JSON](9w8_tqh_ysn_B%2AB.json) |
| `C` | 夔〔新唐陳氏序〕 | [《新唐書・宰相世系一下》][2241] | [JSON](9w8_tqh_ysn_C.json) |
| `D` | 洽〔新唐陳氏序〕 | [《新唐書・宰相世系一下》][2241] | [JSON](9w8_tqh_ysn_D.json) |
| `E` | 休〔新唐陳氏序〕 | [《新唐書・宰相世系一下》][2241] | [JSON](9w8_tqh_ysn_E.json) |
| `F` | 光〔新唐陳氏序〕 | [《新唐書・宰相世系一下》][2241] | [JSON](9w8_tqh_ysn_F.json) |

</details>

<details><summary><code>9wm_vgh_vz1</code> 沈僧畟（梁左民尚書）（12 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 沈僧畟（梁左民尚書） | [《陳書・列傳第十七: 沈君理 王瑒 陸繕》][102]、[《陳書・列傳第十七: 沈君理 王瑒 陸繕》][103]、[《周書・列傳第40 蕭詧》][2333] | [JSON](9wm_vgh_vz1.json) |
| `A` | 沈巡（沈君理父，梁少府卿） | [《陳書・列傳第十七: 沈君理 王瑒 陸繕》][102] | [JSON](9wm_vgh_vz1_A.json) |
| `AA` | 沈君理（字仲倫，望蔡貞憲侯） | [《陳書・列傳第十七: 沈君理 王瑒 陸繕》][102] | [JSON](9wm_vgh_vz1_AA.json) |
| `AAA` | 沈婺華（陳後主皇后） | [《陳書・皇后》][69]、[《南史・后妃下》][1224] | [JSON](9wm_vgh_vz1_AAA.json) |
| `AAB` | 沈遵儉（沈君理子） | [《陳書・列傳第十七: 沈君理 王瑒 陸繕》][102] | [JSON](9wm_vgh_vz1_AAB.json) |
| `AB` | 沈君嚴（沈君理長兄） | [《陳書・列傳第十七: 沈君理 王瑒 陸繕》][102] | [JSON](9wm_vgh_vz1_AB.json) |
| `AC` | 沈叔邁（沈君理第五弟） | [《陳書・列傳第十七: 沈君理 王瑒 陸繕》][102] | [JSON](9wm_vgh_vz1_AC.json) |
| `AD` | 沈君高（字季高，諡祁子） | [《陳書・列傳第十七: 沈君理 王瑒 陸繕》][102] | [JSON](9wm_vgh_vz1_AD.json) |
| `ADA` | 沈遵禮（沈君高子，為君理嗣） | [《陳書・列傳第十七: 沈君理 王瑒 陸繕》][102] | [JSON](9wm_vgh_vz1_ADA.json) |
| `ADB` | 沈氏（沈君高女，長沙王妃） | — | [JSON](9wm_vgh_vz1_ADB.json) |
| `AE` | 沈君游（周書校記作君攸） | [《周書・列傳第40 蕭詧》][2333] | [JSON](9wm_vgh_vz1_AE.json) |
| `AF` | 沈君公（沈婺華叔） | [《陳書・皇后》][67] | [JSON](9wm_vgh_vz1_AF.json) |

</details>

<details><summary><code>9yf_c3t_x2w</code> 衛君父引古未名（李斯列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 衛君父引古未名 | [《史記・李斯列傳》][1733] | [JSON](9yf_c3t_x2w.json) |
| `A` | 衛君引古未名 | [《史記・李斯列傳》][1733] | [JSON](9yf_c3t_x2w_A.json) |

</details>

<details><summary><code>9zj_vf7_86a</code> 薄氏〔薄太后之父；靈文侯〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 薄氏〔薄太后之父；靈文侯〕 | [《史記・外戚世家》][1695] | [JSON](9zj_vf7_86a.json) |
| `A` | 薄太后（孝文帝母） | [《史記・外戚世家》][1695] | [JSON](9zj_vf7_86a_A.json) |

</details>

<details><summary><code>a02_614_f84</code> 曹欣之（宋徐州刺史）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 曹欣之（宋徐州刺史） | [《梁書・王茂 曹景宗 柳慶遠》][811] | [JSON](a02_614_f84.json) |
| `A` | 曹景宗（字子震，曹欣之子） | [《梁書・王茂 曹景宗 柳慶遠》][811]、[《南齊書・王奐 從弟繢 張沖》][1142] | [JSON](a02_614_f84_A.json) |

</details>

<details><summary><code>a13_5fp_pek</code> 梁襄王（趙世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 梁襄王 | [《史記・趙世家》][1689] | [JSON](a13_5fp_pek.json) |
| `A` | 嗣 | [《史記・趙世家》][1689] | [JSON](a13_5fp_pek_A.json) |

</details>

<details><summary><code>a15_09z_mzg</code> 劉訥〔劉超子、下邳內史〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉訥〔劉超子、下邳內史〕 | [《晉書・應詹 甘卓 卞壼 劉超 鍾雅》][589] | [JSON](a15_09z_mzg.json) |
| `A` | 劉享 | [《晉書・應詹 甘卓 卞壼 劉超 鍾雅》][589] | [JSON](a15_09z_mzg_A.json) |

</details>

<details><summary><code>a16_cc7_d03</code> 員（馮紞父）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 員（馮紞父） | [《晉書・王沈 荀顗 荀勖 馮紞》][336] | [JSON](a16_cc7_d03.json) |
| `A` | 馮紞 | [《晉書・王沈 荀顗 荀勖 馮紞》][336] | [JSON](a16_cc7_d03_A.json) |
| `AA` | 播（馮紞子） | [《晉書・王沈 荀顗 荀勖 馮紞》][336] | [JSON](a16_cc7_d03_AA.json) |
| `AB` | 熊（馮紞子） | [《晉書・王沈 荀顗 荀勖 馮紞》][336] | [JSON](a16_cc7_d03_AB.json) |

</details>

<details><summary><code>a16_d7f_d7e</code> 長孫道生（26 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 長孫道生 | [《北史・長孫嵩 長孫道生 長孫肥》][23] | [JSON](a16_d7f_d7e.json) |
| `A` | 長孫旃 | [《北史・長孫嵩 長孫道生 長孫肥》][23]、[《新唐書・宰相世系二上》][2243] | [JSON](a16_d7f_d7e_A.json) |
| `AA` | 長孫觀 | [《北史・長孫嵩 長孫道生 長孫肥》][23]、[《新唐書・宰相世系二上》][2243] | [JSON](a16_d7f_d7e_AA.json) |
| `AAA` | 長孫稚〔楊侃傳〕 | [《魏書・楊播》][2219] | [JSON](a16_d7f_d7e_AAA.json) |
| `AAAA` | 彥〔長孫稚子〕 | [《北史・長孫嵩 長孫道生 長孫肥》][23]、[《魏書・楊播》][2219]、[《新唐書・宰相世系二上》][2243] | [JSON](a16_d7f_d7e_AAAA.json) |
| `AAAB` | 長孫紹遠 | [《北史・長孫嵩 長孫道生 長孫肥》][23]、[《隋書・列傳第16 長孫覽》][2156]、[《新唐書・宰相世系二上》][2243]、[《周書・列傳第18 長孫儉 長孫紹遠 弟澄 兄子兕 斛斯徵》][2320] | [JSON](a16_d7f_d7e_AAAB.json) |
| `AAABA` | 長孫覽 | [《隋書・列傳第16 長孫覽》][2156] | [JSON](a16_d7f_d7e_AAABA.json) |
| `AAABAA` | 長孫寬 | [《隋書・列傳第16 長孫覽》][2156] | [JSON](a16_d7f_d7e_AAABAA.json) |
| `AAABAB` | 長孫氏〔蜀王妃〕 | [《隋書・列傳第16 長孫覽》][2156] | [JSON](a16_d7f_d7e_AAABAB.json) |
| `AAABAC` | 長孫洪 | [《隋書・列傳第16 長孫覽》][2156] | [JSON](a16_d7f_d7e_AAABAC.json) |
| `AAABAD` | 長孫操 | [《新唐書・長孫無忌　褚遂良　韓瑗　來濟　李義琰　上官儀》][2274] | [JSON](a16_d7f_d7e_AAABAD.json) |
| `AAABADA` | 長孫詮 | [《新唐書・長孫無忌　褚遂良　韓瑗　來濟　李義琰　上官儀》][2274] | [JSON](a16_d7f_d7e_AAABADA.json) |
| `AAABADB` | 長孫氏〔韓瑗妻〕 | [《新唐書・長孫無忌　褚遂良　韓瑗　來濟　李義琰　上官儀》][2274] | [JSON](a16_d7f_d7e_AAABADB.json) |
| `AAAC` | 長孫裕 | [《北史・長孫嵩 長孫道生 長孫肥》][23]、[《新唐書・宰相世系二上》][2243] | [JSON](a16_d7f_d7e_AAAC.json) |
| `AAACA` | 長孫兕 | [《北史・長孫嵩 長孫道生 長孫肥》][23]、[《舊唐書・列傳第十五: 高士廉 長孫無忌》][732]、[《隋書・列傳第16 長孫覽》][2156]、[《新唐書・宰相世系二上》][2243]、[《新唐書・后妃上》][2249] | [JSON](a16_d7f_d7e_AAACA.json) |
| `AAACAA` | 長孫晟 | [《舊唐書・列傳第十五: 高士廉 長孫無忌》][733] | [JSON](a16_d7f_d7e_AAACAA.json) |
| `AAACAAA` | 長孫無忌 | [《舊唐書・列傳第十五: 高士廉 長孫無忌》][733]、[《舊唐書・列傳第二十八: 于志寧 高季輔 張行成》][756] | [JSON](a16_d7f_d7e_AAACAAA.json) |
| `AAACAAAA` | 長孫沖 | [《長樂公主墓誌・節錄》][123]、[《新唐書・諸帝公主》][2252] | [JSON](a16_d7f_d7e_AAACAAAA.json) |
| `AAACAAB` | 長孫氏〔太宗文德皇后，治母〕 | [《新唐書・諸帝公主》][2252] | [JSON](a16_d7f_d7e_AAACAAB.json) |
| `AAACAB` | 長孫熾 | [《隋書・列傳第16 長孫覽》][2156] | [JSON](a16_d7f_d7e_AAACAB.json) |
| `AAACABA` | 長孫安世 | [《隋書・列傳第16 長孫覽》][2156] | [JSON](a16_d7f_d7e_AAACABA.json) |
| `AAACB` | 長孫義貞 | [《北史・長孫嵩 長孫道生 長孫肥》][23] | [JSON](a16_d7f_d7e_AAACB.json) |
| `AAAD` | 長孫澄〔字士亮〕 | [《北史・長孫嵩 長孫道生 長孫肥》][23] | [JSON](a16_d7f_d7e_AAAD.json) |
| `AAAE` | 長孫季亮 | [《北史・長孫嵩 長孫道生 長孫肥》][23] | [JSON](a16_d7f_d7e_AAAE.json) |
| `B` | 長孫太一 | [《新唐書・宰相世系二上》][2243] | [JSON](a16_d7f_d7e_B.json) |
| `C` | 長孫德一 | [《新唐書・宰相世系二上》][2243] | [JSON](a16_d7f_d7e_C.json) |

</details>

<details><summary><code>a1c_ag0_842</code> 芮祉（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 芮祉 | [《三國志・潘濬陸凱傳》][1641] | [JSON](a1c_ag0_842.json) |
| `A` | 芮玄 | [《三國志・潘濬陸凱傳》][1641] | [JSON](a1c_ag0_842_A.json) |
| `AA` | 芮氏〔芮玄女、孫登妃〕 | [《三國志・潘濬陸凱傳》][1641] | [JSON](a1c_ag0_842_AA.json) |
| `B` | 芮良 | [《三國志・潘濬陸凱傳》][1641] | [JSON](a1c_ag0_842_B.json) |

</details>

<details><summary><code>a1f_f17_ccb</code> 荀衢（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 荀衢 | [《三國志・二荀賈傳》][1485] | [JSON](a1f_f17_ccb.json) |
| `A` | 荀祈 | [《三國志・二荀賈傳》][1485] | [JSON](a1f_f17_ccb_A.json) |

</details>

<details><summary><code>a28_f5c_105</code> 曹洪（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 曹洪 | [《三國志・二荀賈傳》][1485] | [JSON](a28_f5c_105.json) |
| `A` | 曹氏（荀粲妻，曹洪女） | [《三國志・二荀賈傳》][1485] | [JSON](a28_f5c_105_A.json) |

</details>

<details><summary><code>a3a_39z_8pk</code> 張公謹（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張公謹 | [《舊唐書・列傳第十八: 尉遲敬德 秦叔寶 程知節 段志玄 張公謹》][738]、[《新唐書・屈突通　尉遲恭　張公謹　秦瓊　唐儉　段志玄》][2256] | [JSON](a3a_39z_8pk.json) |
| `A` | 張大象 | [《舊唐書・列傳第十八: 尉遲敬德 秦叔寶 程知節 段志玄 張公謹》][738] | [JSON](a3a_39z_8pk_A.json) |
| `B` | 張大素 | [《舊唐書・列傳第十八: 尉遲敬德 秦叔寶 程知節 段志玄 張公謹》][738] | [JSON](a3a_39z_8pk_B.json) |
| `C` | 張大安 | [《舊唐書・列傳第十八: 尉遲敬德 秦叔寶 程知節 段志玄 張公謹》][738] | [JSON](a3a_39z_8pk_C.json) |
| `CA` | 張涚 | [《舊唐書・列傳第十八: 尉遲敬德 秦叔寶 程知節 段志玄 張公謹》][738] | [JSON](a3a_39z_8pk_CA.json) |

</details>

<details><summary><code>a73_yru_cav</code> 元寶暉（臨洮王）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 元寶暉（臨洮王） | [《北史・世宗宣武帝 肅宗孝明帝》][9] | [JSON](a73_yru_cav.json) |
| `A` | 元釗（北魏幼主） | [《北史・世宗宣武帝 肅宗孝明帝》][9] | [JSON](a73_yru_cav_A.json) |

</details>

<details><summary><code>a7e_y62_4rv</code> 陸胤〔字敬宗、陸凱弟〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陸胤〔字敬宗、陸凱弟〕 | [《三國志・潘濬陸凱傳》][1640] | [JSON](a7e_y62_4rv.json) |
| `A` | 陸式〔陸胤子、柴桑督〕 | [《三國志・潘濬陸凱傳》][1640]、[《三國志・潘濬陸凱傳》][1639] | [JSON](a7e_y62_4rv_A.json) |

</details>

<details><summary><code>a7k_sl0_d7u</code> 金王孫（外戚世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 金王孫 | [《史記・外戚世家》][1695] | [JSON](a7k_sl0_d7u.json) |
| `A` | 修成君 | [《史記・外戚世家》][1695]、[《史記・淮南衡山列傳》][1764] | [JSON](a7k_sl0_d7u_A.json) |

</details>

<details><summary><code>a7u_tsx_eo6</code> 崔系之（清河東武城人，崔慧景父）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 崔系之（清河東武城人，崔慧景父） | [《南齊書・裴叔業 崔慧景 張欣泰》][1150] | [JSON](a7u_tsx_eo6.json) |
| `A` | 崔慧景 | [《南齊書・裴叔業 崔慧景 張欣泰》][1150] | [JSON](a7u_tsx_eo6_A.json) |
| `AA` | 崔覺（崔慧景子，南齊直閤將軍） | [《南齊書・裴叔業 崔慧景 張欣泰》][1150] | [JSON](a7u_tsx_eo6_AA.json) |

</details>

<details><summary><code>a8f_ec8_e74</code> 王澤（21 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王澤 | [《三國志・徐胡二王傳》][1507] | [JSON](a8f_ec8_e74.json) |
| `A` | 王昶 | [《三國志・徐胡二王傳》][1507] | [JSON](a8f_ec8_e74_A.json) |
| `AA` | 王湛 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][621] | [JSON](a8f_ec8_e74_AA.json) |
| `AAA` | 王承 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][621] | [JSON](a8f_ec8_e74_AAA.json) |
| `AAAA` | 王述 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][621] | [JSON](a8f_ec8_e74_AAAA.json) |
| `AAAAA` | 王坦之 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][621] | [JSON](a8f_ec8_e74_AAAAA.json) |
| `AAAAAA` | 王愷 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][621] | [JSON](a8f_ec8_e74_AAAAAA.json) |
| `AAAAAB` | 王愉 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][621] | [JSON](a8f_ec8_e74_AAAAAB.json) |
| `AAAAABA` | 王綏 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][621] | [JSON](a8f_ec8_e74_AAAAABA.json) |
| `AAAAAC` | 王國寶 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][621] | [JSON](a8f_ec8_e74_AAAAAC.json) |
| `AAAAAD` | 王忱 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][621] | [JSON](a8f_ec8_e74_AAAAAD.json) |
| `AAAAB` | 王氏（謝萬妻） | [《晉書・謝尚 謝安》][641] | [JSON](a8f_ec8_e74_AAAAB.json) |
| `AAAAC` | 王禕之 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][621]、[《世說新語・品藻》][1821] | [JSON](a8f_ec8_e74_AAAAC.json) |
| `AB` | 王渾 | [《晉書・王渾 王濬 唐彬》][338] | [JSON](a8f_ec8_e74_AB.json) |
| `ABA` | 王尚 | [《晉書・王渾 王濬 唐彬》][338] | [JSON](a8f_ec8_e74_ABA.json) |
| `ABB` | 王濟 | [《晉書・王渾 王濬 唐彬》][338] | [JSON](a8f_ec8_e74_ABB.json) |
| `ABBA` | 王卓 | [《晉書・王渾 王濬 唐彬》][338] | [JSON](a8f_ec8_e74_ABBA.json) |
| `ABBB` | 王聿 | [《晉書・王渾 王濬 唐彬》][338] | [JSON](a8f_ec8_e74_ABBB.json) |
| `ABC` | 王澄〔王濟弟〕 | [《晉書・王渾 王濬 唐彬》][338] | [JSON](a8f_ec8_e74_ABC.json) |
| `ABD` | 楷妻〔王渾女〕 | [《晉書・陳騫 裴秀》][328] | [JSON](a8f_ec8_e74_ABD.json) |
| `AC` | 王深（字道冲，王昶子） | [《三國志・徐胡二王傳》][1507] | [JSON](a8f_ec8_e74_AC.json) |

</details>

<details><summary><code>a9m_987_rss</code> 叔牙（莊公弟）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 叔牙（莊公弟） | [《史記・魯周公世家》][1679] | [JSON](a9m_987_rss.json) |
| `A` | 叔牙子（未名） | [《史記・魯周公世家》][1679] | [JSON](a9m_987_rss_A.json) |

</details>

<details><summary><code>a9v_t0d_3va</code> 晉惠公（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 晉惠公 | [《史記・晉世家》][1685] | [JSON](a9v_t0d_3va.json) |
| `A` | 晉懷公 | [《史記・晉世家》][1685] | [JSON](a9v_t0d_3va_A.json) |
| `B` | 妾（梁伯女所生女） | [《史記・晉世家》][1685] | [JSON](a9v_t0d_3va_B.json) |

</details>

<details><summary><code>aa6_83c_juy</code> 謝裒（79 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 謝裒 | [《南史・謝晦　謝裕　謝方明　謝靈運》][1260] | [JSON](aa6_83c_juy.json) |
| `A` | 謝據 | [《南史・謝晦　謝裕　謝方明　謝靈運》][1260] | [JSON](aa6_83c_juy_A.json) |
| `AA` | 謝朗 | [《晉書・謝尚 謝安》][641] | [JSON](aa6_83c_juy_AA.json) |
| `AAA` | 謝重 | [《晉書・謝尚 謝安》][641] | [JSON](aa6_83c_juy_AAA.json) |
| `AAA*A` | 謝紹 | [《南史・謝晦　謝裕　謝方明　謝靈運》][1260]、[《宋書・謝晦》][1908]、[《宋書・謝晦》][1909] | [JSON](aa6_83c_juy_AAA%2AA.json) |
| `AAA*B` | 謝世猷 | [《宋書・謝晦》][1908]、[《宋書・謝晦》][1909] | [JSON](aa6_83c_juy_AAA%2AB.json) |
| `AAAA` | 謝晦 | [《宋書・謝晦》][1908] | [JSON](aa6_83c_juy_AAAA.json) |
| `AAAAA` | 謝世休 | [《宋書・謝晦》][1908]、[《宋書・謝晦》][1909] | [JSON](aa6_83c_juy_AAAAA.json) |
| `AAAAB` | 謝晦女（彭城王義康妃） | [《南史・謝晦　謝裕　謝方明　謝靈運》][1260] | [JSON](aa6_83c_juy_AAAAB.json) |
| `AAAB` | 謝絢 | [《晉書・謝尚 謝安》][641]、[《南史・謝晦　謝裕　謝方明　謝靈運》][1260] | [JSON](aa6_83c_juy_AAAB.json) |
| `AAABA` | 謝世基 | [《宋書・謝晦》][1908]、[《宋書・謝晦》][1909] | [JSON](aa6_83c_juy_AAABA.json) |
| `AAAC` | 謝氏（荀伯子妻） | [《宋書・范泰 王准之 王韶之 荀伯子》][2048] | [JSON](aa6_83c_juy_AAAC.json) |
| `AAAD` | 謝瞻 | [《宋書・謝瞻 孔琳之》][2040] | [JSON](aa6_83c_juy_AAAD.json) |
| `AAAE` | 㬭 | [《宋書・謝瞻 孔琳之》][2040] | [JSON](aa6_83c_juy_AAAE.json) |
| `AAAEA` | 世平 | [《南史・謝晦　謝裕　謝方明　謝靈運》][1260]、[《宋書・謝晦》][1908]、[《宋書・謝晦》][1909]、[《宋書・謝瞻 孔琳之》][2040] | [JSON](aa6_83c_juy_AAAEA.json) |
| `AAAF` | 謝遯 | [《宋書・謝晦》][1908]、[《宋書・謝晦》][1909] | [JSON](aa6_83c_juy_AAAF.json) |
| `AB` | 謝允 | [《南史・謝晦　謝裕　謝方明　謝靈運》][1264] | [JSON](aa6_83c_juy_AB.json) |
| `ABA` | 謝純 | [《宋書・庾悅 王誕 謝景仁 袁湛 褚叔度》][2033] | [JSON](aa6_83c_juy_ABA.json) |
| `ABA*A` | 謝沈（謝純孫） | [《宋書・庾悅 王誕 謝景仁 袁湛 褚叔度》][2033] | [JSON](aa6_83c_juy_ABA%2AA.json) |
| `ABB` | 謝甝 | [《南史・謝晦　謝裕　謝方明　謝靈運》][1262] | [JSON](aa6_83c_juy_ABB.json) |
| `ABC` | 謝述 | [《宋書・庾悅 王誕 謝景仁 袁湛 褚叔度》][2035] | [JSON](aa6_83c_juy_ABC.json) |
| `ABCA` | 謝約 | [《宋書・庾悅 王誕 謝景仁 袁湛 褚叔度》][2035] | [JSON](aa6_83c_juy_ABCA.json) |
| `ABCB` | 謝緯 | [《宋書・庾悅 王誕 謝景仁 袁湛 褚叔度》][2035] | [JSON](aa6_83c_juy_ABCB.json) |
| `ABCBA` | 謝朓 | [《南史・謝晦　謝裕　謝方明　謝靈運》][1263] | [JSON](aa6_83c_juy_ABCBA.json) |
| `ABCBAA` | 謝謨 | [《南史・謝晦　謝裕　謝方明　謝靈運》][1263] | [JSON](aa6_83c_juy_ABCBAA.json) |
| `ABCC` | 謝綜 | [《宋書・庾悅 王誕 謝景仁 袁湛 褚叔度》][2035] | [JSON](aa6_83c_juy_ABCC.json) |
| `ABD` | 謝景仁 | [《宋書・庾悅 王誕 謝景仁 袁湛 褚叔度》][2034] | [JSON](aa6_83c_juy_ABD.json) |
| `ABDA` | 謝恂 | [《南史・謝晦　謝裕　謝方明　謝靈運》][1264] | [JSON](aa6_83c_juy_ABDA.json) |
| `ABDAA` | 謝孺子 | [《南史・謝晦　謝裕　謝方明　謝靈運》][1264] | [JSON](aa6_83c_juy_ABDAA.json) |
| `ABDAAA` | 謝璟 | [《梁書・文學下》][916]、[《梁書・文學下》][915] | [JSON](aa6_83c_juy_ABDAAA.json) |
| `ABDAAAA` | 謝微 | [《梁書・文學下》][916]、[《梁書・文學下》][915] | [JSON](aa6_83c_juy_ABDAAAA.json) |
| `ABDB` | 謝氏〔廬陵王義真妃〕 | [《宋書・武三王》][2049] | [JSON](aa6_83c_juy_ABDB.json) |
| `B` | 謝安 | [《晉書・謝尚 謝安》][641] | [JSON](aa6_83c_juy_B.json) |
| `B*A` | 謝璞 | [《南史・謝晦　謝裕　謝方明　謝靈運》][1261] | [JSON](aa6_83c_juy_B%2AA.json) |
| `BA` | 謝琰 | [《晉書・謝尚 謝安》][641] | [JSON](aa6_83c_juy_BA.json) |
| `BAA` | 謝肇 | [《晉書・謝尚 謝安》][641] | [JSON](aa6_83c_juy_BAA.json) |
| `BAB` | 謝峻 | [《晉書・謝尚 謝安》][641] | [JSON](aa6_83c_juy_BAB.json) |
| `BAC` | 謝混 | [《南史・謝弘微》][1267] | [JSON](aa6_83c_juy_BAC.json) |
| `BACA` | 謝氏（殷叡妻） | [《宋書・王惠 謝弘微 王球》][2043] | [JSON](aa6_83c_juy_BACA.json) |
| `BB` | 謝氏（王瑉妻） | [《晉書・謝尚 謝安》][641] | [JSON](aa6_83c_juy_BB.json) |
| `BC` | 謝瑤 | [《晉書・謝尚 謝安》][641] | [JSON](aa6_83c_juy_BC.json) |
| `BCA` | 謝澹 | [《南史・謝晦　謝裕　謝方明　謝靈運》][1250] | [JSON](aa6_83c_juy_BCA.json) |
| `BCB` | 謝該 | [《晉書・謝尚 謝安》][641] | [JSON](aa6_83c_juy_BCB.json) |
| `C` | 謝奕 | [《晉書・謝尚 謝安》][641] | [JSON](aa6_83c_juy_C.json) |
| `CA` | 謝康 | [《晉書・謝尚 謝安》][641] | [JSON](aa6_83c_juy_CA.json) |
| `CB` | 謝泉 | [《晉書・謝尚 謝安》][641] | [JSON](aa6_83c_juy_CB.json) |
| `CC` | 謝靖 | [《晉書・謝尚 謝安》][641] | [JSON](aa6_83c_juy_CC.json) |
| `CD` | 謝玄 | [《晉書・謝尚 謝安》][641] | [JSON](aa6_83c_juy_CD.json) |
| `CDA` | 謝瑍 | [《晉書・謝尚 謝安》][641] | [JSON](aa6_83c_juy_CDA.json) |
| `CDAA` | 謝靈運 | [《宋書・謝靈運》][2061] | [JSON](aa6_83c_juy_CDAA.json) |
| `CDAAA` | 鳯（謝靈運子） | [《宋書・謝靈運》][2061] | [JSON](aa6_83c_juy_CDAAA.json) |
| `CDAAB` | 謝鳳 | [《南史・謝晦　謝裕　謝方明　謝靈運》][1249] | [JSON](aa6_83c_juy_CDAAB.json) |
| `CDAABA` | 謝超宗 | [《南齊書・謝超宗 劉祥》][1037]、[《南齊書・謝超宗 劉祥》][1036] | [JSON](aa6_83c_juy_CDAABA.json) |
| `CDAABAA` | 謝才卿 | [《南齊書・謝超宗 劉祥》][1035]、[《南齊書・謝超宗 劉祥》][1037]、[《南齊書・謝超宗 劉祥》][1036]、[《南史・謝晦　謝裕　謝方明　謝靈運》][1257] | [JSON](aa6_83c_juy_CDAABAA.json) |
| `CDAABAAA` | 謝藻 | [《梁書・文學下》][912]、[《梁書・文學下》][913]、[《梁書・文學下》][914]、[《南史・謝晦　謝裕　謝方明　謝靈運》][1265] | [JSON](aa6_83c_juy_CDAABAAA.json) |
| `CDAABAB` | 謝幾卿 | [《梁書・文學下》][912]、[《梁書・文學下》][913] | [JSON](aa6_83c_juy_CDAABAB.json) |
| `CE` | 謝道韞 | [《晉書・列女》][670]、[《晉書・列女》][671] | [JSON](aa6_83c_juy_CE.json) |
| `D` | 謝萬 | [《晉書・謝尚 謝安》][641] | [JSON](aa6_83c_juy_D.json) |
| `DA` | 謝氏（王珣妻） | [《晉書・謝尚 謝安》][641] | [JSON](aa6_83c_juy_DA.json) |
| `DB` | 謝韶 | [《晉書・謝尚 謝安》][641] | [JSON](aa6_83c_juy_DB.json) |
| `DBA` | 謝思 | [《南史・謝弘微》][1267]、[《宋書・王惠 謝弘微 王球》][2043] | [JSON](aa6_83c_juy_DBA.json) |
| `DBAA` | 謝曜 | [《南史・謝弘微》][1267] | [JSON](aa6_83c_juy_DBAA.json) |
| `DBAB` | 謝弘微 | [《宋書・王惠 謝弘微 王球》][2043] | [JSON](aa6_83c_juy_DBAB.json) |
| `DBABA` | 謝莊 | [《宋書・謝莊 王景文》][2091] | [JSON](aa6_83c_juy_DBABA.json) |
| `DBABAA` | 謝颺 | [《南齊書・江斆 何昌㝢 謝𤅢 王思遠》][1097]、[《南史・后妃上》][1212]、[《宋書・謝莊 王景文》][2091] | [JSON](aa6_83c_juy_DBABAA.json) |
| `DBABAAA` | 謝梵境〔宋順帝皇后〕 | [《南史・后妃上》][1212]、[《宋書・后妃》][1904]、[《宋書・后妃》][1903]、[《宋書・謝莊 王景文》][2091] | [JSON](aa6_83c_juy_DBABAAA.json) |
| `DBABAB` | 謝朏 | [《梁書・謝朏 弟子覽》][815] | [JSON](aa6_83c_juy_DBABAB.json) |
| `DBABABA` | 諼〔謝朏子〕 | [《梁書・謝朏 弟子覽》][815] | [JSON](aa6_83c_juy_DBABABA.json) |
| `DBABABB` | 篹〔謝朏次子〕 | [《梁書・謝朏 弟子覽》][815] | [JSON](aa6_83c_juy_DBABABB.json) |
| `DBABAC` | 謝𤅢〔字義潔〕 | [《南齊書・江斆 何昌㝢 謝𤅢 王思遠》][1097] | [JSON](aa6_83c_juy_DBABAC.json) |
| `DBABACA` | 謝舉（字言揚） | [《梁書・王僧孺 張率 劉孝綽 王筠》][884]、[《梁書・王僧孺 張率 劉孝綽 王筠》][883]、[《南史・謝弘微》][1268] | [JSON](aa6_83c_juy_DBABACA.json) |
| `DBABACB` | 謝覽 | [《南史・謝弘微》][1268] | [JSON](aa6_83c_juy_DBABACB.json) |
| `DBABAD` | 顥〔謝𤅢兄，字仁悠〕 | [《南齊書・江斆 何昌㝢 謝𤅢 王思遠》][1097] | [JSON](aa6_83c_juy_DBABAD.json) |
| `DBABAE` | 嵷〔謝𤅢兄〕 | [《南齊書・江斆 何昌㝢 謝𤅢 王思遠》][1097] | [JSON](aa6_83c_juy_DBABAE.json) |
| `DBB` | 恩（謝韶子，晉書079原字） | [《晉書・謝尚 謝安》][641] | [JSON](aa6_83c_juy_DBB.json) |
| `E` | 謝石 | [《晉書・謝尚 謝安》][641] | [JSON](aa6_83c_juy_E.json) |
| `EA` | 謝汪 | [《晉書・謝尚 謝安》][641] | [JSON](aa6_83c_juy_EA.json) |
| `F` | 謝鐵 | [《南史・謝晦　謝裕　謝方明　謝靈運》][1251] | [JSON](aa6_83c_juy_F.json) |
| `FA` | 謝邈 | [《晉書・謝尚 謝安》][641] | [JSON](aa6_83c_juy_FA.json) |

</details>

<details><summary><code>aa9_7e9_5b9</code> 魯宗之（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 魯宗之 | [《晉書・桓彝》][613] | [JSON](aa9_7e9_5b9.json) |
| `A` | 魯軌 | [《宋書・孫處 蒯恩 劉鍾 虞丘進》][1977] | [JSON](aa9_7e9_5b9_A.json) |

</details>

<details><summary><code>acg_se3_w5x</code> 周呂侯（呂后兄）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 周呂侯（呂后兄） | [《史記・呂后本紀》][1672] | [JSON](acg_se3_w5x.json) |
| `A` | 呂台 | [《史記・呂后本紀》][1672] | [JSON](acg_se3_w5x_A.json) |
| `B` | 呂產 | [《史記・呂后本紀》][1672] | [JSON](acg_se3_w5x_B.json) |

</details>

<details><summary><code>acp_3ec_zvn</code> 李頡（李郃父）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李頡（李郃父） | [《後漢書・方術列傳》][226] | [JSON](acp_3ec_zvn.json) |
| `A` | 李郃（字孟節） | [《後漢書・方術列傳》][226] | [JSON](acp_3ec_zvn_A.json) |
| `AA` | 李固 | [《後漢書・李杜列傳》][222] | [JSON](acp_3ec_zvn_AA.json) |

</details>

<details><summary><code>add_0d9_001</code> 虞秀之（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 虞秀之 | [《宋書・張茂度 庾登之 謝方明 江夷》][2038] | [JSON](add_0d9_001.json) |
| `A` | 虞悰 | [《南齊書・到撝 劉悛 虞悰 胡諧之》][1038]、[《南史・荀伯玉　崔祖思　蘇侃　虞悰　胡諧之　虞玩之　劉休　江祏》][1397] | [JSON](add_0d9_001_A.json) |

</details>

<details><summary><code>ae2_620_2bc</code> 袁渙（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 袁渙 | [《三國志・袁張涼國田王邴管傳》][1487] | [JSON](ae2_620_2bc.json) |
| `A` | 袁㝢 | [《三國志・袁張涼國田王邴管傳》][1487] | [JSON](ae2_620_2bc_A.json) |
| `B` | 袁準 | [《三國志・袁張涼國田王邴管傳》][1487] | [JSON](ae2_620_2bc_B.json) |
| `C` | 袁奧 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][626]、[《三國志・袁張涼國田王邴管傳》][1487] | [JSON](ae2_620_2bc_C.json) |
| `D` | 袁侃 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][626] | [JSON](ae2_620_2bc_D.json) |

</details>

<details><summary><code>ae4_588_bdb</code> 鄭泰（10 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 鄭泰 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][364] | [JSON](ae4_588_bdb.json) |
| `A` | 鄭袤〔字林叔〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][364] | [JSON](ae4_588_bdb_A.json) |
| `AA` | 鄭質〔鄭袤子〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][364] | [JSON](ae4_588_bdb_AA.json) |
| `AB` | 鄭舒〔鄭袤子〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][364] | [JSON](ae4_588_bdb_AB.json) |
| `AC` | 鄭詡〔鄭袤子〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][364] | [JSON](ae4_588_bdb_AC.json) |
| `AD` | 鄭稱〔鄭袤子〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][364] | [JSON](ae4_588_bdb_AD.json) |
| `AE` | 鄭予〔鄭袤子〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][364] | [JSON](ae4_588_bdb_AE.json) |
| `AF` | 鄭默〔郭奕傳中庶子〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][365] | [JSON](ae4_588_bdb_AF.json) |
| `AFA` | 鄭球〔字子瑜〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][366] | [JSON](ae4_588_bdb_AFA.json) |
| `AFB` | 鄭豫〔鄭默子〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][365]、[《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][366]、[《三國志・任蘇杜鄭倉傳》][1495] | [JSON](ae4_588_bdb_AFB.json) |

</details>

<details><summary><code>aep_i0n_d9y</code> 孔述睿（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孔述睿 | [《新唐書・隱逸》][2285] | [JSON](aep_i0n_d9y.json) |
| `A` | 孔敏行 | [《新唐書・隱逸》][2285] | [JSON](aep_i0n_d9y_A.json) |

</details>

<details><summary><code>afj_vl8_7fu</code> 安丘侯説（萬石張叔列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 安丘侯説 | [《史記・萬石張叔列傳》][1749] | [JSON](afj_vl8_7fu.json) |
| `A` | 張歐 | [《史記・萬石張叔列傳》][1749] | [JSON](afj_vl8_7fu_A.json) |

</details>

<details><summary><code>agx_sqm_4ou</code> 張耳（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張耳 | [《史記・張耳陳餘列傳》][1735] | [JSON](agx_sqm_4ou.json) |
| `A` | 張敖 | [《史記・張耳陳餘列傳》][1735] | [JSON](agx_sqm_4ou_A.json) |
| `AA` | 張偃 | [《史記・呂后本紀》][1672]、[《史記・張耳陳餘列傳》][1735] | [JSON](agx_sqm_4ou_AA.json) |
| `AB` | 張壽 | [《史記・張耳陳餘列傳》][1735] | [JSON](agx_sqm_4ou_AB.json) |
| `AC` | 張侈 | [《史記・張耳陳餘列傳》][1735] | [JSON](agx_sqm_4ou_AC.json) |

</details>

<details><summary><code>ao3_0fy_d45</code> 秦昭王（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 秦昭王 | [《史記・范睢蔡澤列傳》][1725] | [JSON](ao3_0fy_d45.json) |
| `A` | 秦孝文王 | [《史記・呂不韋列傳》][1731] | [JSON](ao3_0fy_d45_A.json) |
| `AA` | 秦莊襄王 | [《史記・呂不韋列傳》][1731] | [JSON](ao3_0fy_d45_AA.json) |
| `AAA` | 秦始皇帝 | [《史記・秦始皇本紀》][1669] | [JSON](ao3_0fy_d45_AAA.json) |
| `AAAA` | 胡亥 | [《史記・秦始皇本紀》][1669] | [JSON](ao3_0fy_d45_AAAA.json) |
| `AAAB` | 扶蘇 | [《史記・李斯列傳》][1733] | [JSON](ao3_0fy_d45_AAAB.json) |

</details>

<details><summary><code>aov_5js_02b</code> 司馬楷〔蓮扶父，汝南王後裔〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 司馬楷〔蓮扶父，汝南王後裔〕 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][443] | [JSON](aov_5js_02b.json) |
| `A` | 司馬蓮扶〔楷子、襲汝南祀〕 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][443] | [JSON](aov_5js_02b_A.json) |

</details>

<details><summary><code>aoz_jaz_82c</code> 馮朝（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 馮朝 | [《三國志・三嗣主傳》][1526] | [JSON](aoz_jaz_82c.json) |
| `A` | 馮純 | [《三國志・妃嬪傳》][1537] | [JSON](aoz_jaz_82c_A.json) |

</details>

<details><summary><code>ath_xsq_n4i</code> 魯定公（11 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 魯定公 | [《史記・魯周公世家》][1679] | [JSON](ath_xsq_n4i.json) |
| `A` | 魯哀公 | [《史記・魯周公世家》][1679] | [JSON](ath_xsq_n4i_A.json) |
| `AA` | 寧（魯悼公） | [《史記・魯周公世家》][1679] | [JSON](ath_xsq_n4i_AA.json) |
| `AAA` | 嘉（魯元公） | [《史記・魯周公世家》][1679] | [JSON](ath_xsq_n4i_AAA.json) |
| `AAAA` | 顯（魯穆公） | [《史記・魯周公世家》][1679] | [JSON](ath_xsq_n4i_AAAA.json) |
| `AAAAA` | 奮（魯共公） | [《史記・魯周公世家》][1679] | [JSON](ath_xsq_n4i_AAAAA.json) |
| `AAAAAA` | 屯（魯康公） | [《史記・魯周公世家》][1679] | [JSON](ath_xsq_n4i_AAAAAA.json) |
| `AAAAAAA` | 匽（魯景公） | [《史記・魯周公世家》][1679] | [JSON](ath_xsq_n4i_AAAAAAA.json) |
| `AAAAAAAA` | 叔（魯平公） | [《史記・魯周公世家》][1679] | [JSON](ath_xsq_n4i_AAAAAAAA.json) |
| `AAAAAAAAA` | 賈（魯文公） | [《史記・魯周公世家》][1679] | [JSON](ath_xsq_n4i_AAAAAAAAA.json) |
| `AAAAAAAAAA` | 讎（魯頃公） | [《史記・魯周公世家》][1679] | [JSON](ath_xsq_n4i_AAAAAAAAAA.json) |

</details>

<details><summary><code>av0_ly9_952</code> 垣遵（垣護之伯父）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 垣遵（垣護之伯父） | [《宋書・胡藩 劉康祖 垣護之 張興世》][2021] | [JSON](av0_ly9_952.json) |
| `A` | 垣閬（垣遵子） | [《宋書・胡藩 劉康祖 垣護之 張興世》][2015]、[《宋書・胡藩 劉康祖 垣護之 張興世》][2018] | [JSON](av0_ly9_952_A.json) |
| `B` | 垣閎（閬弟，昇明末右衞將軍） | [《宋書・胡藩 劉康祖 垣護之 張興世》][2015]、[《宋書・胡藩 劉康祖 垣護之 張興世》][2017]、[《宋書・胡藩 劉康祖 垣護之 張興世》][2018] | [JSON](av0_ly9_952_B.json) |

</details>

<details><summary><code>ax0_dwk_ohy</code> 丘靈鞠（丘遲父，齊太中大夫）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 丘靈鞠（丘遲父，齊太中大夫） | [《南齊書・文學》][1152] | [JSON](ax0_dwk_ohy.json) |
| `A` | 丘遲（字希範） | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][844]、[《梁書・文學上》][910] | [JSON](ax0_dwk_ohy_A.json) |

</details>

<details><summary><code>axs_5y7_p7w</code> 韋玄（韋叡祖）（11 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 韋玄（韋叡祖） | [《梁書・柳惔 弟忱 席闡文 韋叡 族弟愛》][814] | [JSON](axs_5y7_p7w.json) |
| `A` | 韋祖歸（寧遠長史） | [《梁書・柳惔 弟忱 席闡文 韋叡 族弟愛》][814] | [JSON](axs_5y7_p7w_A.json) |
| `AA` | 韋叡（字懷文） | [《梁書・柳惔 弟忱 席闡文 韋叡 族弟愛》][814] | [JSON](axs_5y7_p7w_AA.json) |
| `AAA` | 韋放（字元直） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][862] | [JSON](axs_5y7_p7w_AAA.json) |
| `AAAA` | 韋粲（《梁書》字長蒨） | [《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][901] | [JSON](axs_5y7_p7w_AAAA.json) |
| `AAAAA` | 韋臧（字君理） | [《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][902]、[《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][903] | [JSON](axs_5y7_p7w_AAAAA.json) |
| `AAAAB` | 韋尼（韋粲子） | [《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][901] | [JSON](axs_5y7_p7w_AAAAB.json) |
| `AAAB` | 韋助（韋粲弟） | [《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][901] | [JSON](axs_5y7_p7w_AAAB.json) |
| `AAAC` | 韋警（韋粲弟） | [《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][901] | [JSON](axs_5y7_p7w_AAAC.json) |
| `AAAD` | 韋構（韋粲弟） | [《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][901] | [JSON](axs_5y7_p7w_AAAD.json) |
| `AAAE` | 韋岐（韋放子，娶張率女） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][862] | [JSON](axs_5y7_p7w_AAAE.json) |

</details>

<details><summary><code>azx_yka_hem</code> 郝相貴（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 郝相貴 | [《舊唐書・列傳第三十四: 劉仁軌 郝處俊 裴行儉》][765]、[《新唐書・狄仁傑　郝處俊　朱敬則》][2280]、[新唐書卷73下宰相世系表（選列）][2399] | [JSON](azx_yka_hem.json) |
| `A` | 郝處俊 | [《舊唐書・列傳第三十四: 劉仁軌 郝處俊 裴行儉》][765] | [JSON](azx_yka_hem_A.json) |
| `AA` | 郝北叟 | [《舊唐書・列傳第三十四: 劉仁軌 郝處俊 裴行儉》][765]、[新唐書卷73下宰相世系表（選列）][2399] | [JSON](azx_yka_hem_AA.json) |

</details>

<details><summary><code>b1r_inb_fts</code> 樊噲（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 樊噲 | [《史記・樊酈滕灌列傳》][1741] | [JSON](b1r_inb_fts.json) |
| `A` | 樊市人 | [《史記・樊酈滕灌列傳》][1741] | [JSON](b1r_inb_fts_A.json) |
| `B` | 樊伉 | [《史記・樊酈滕灌列傳》][1741] | [JSON](b1r_inb_fts_B.json) |

</details>

<details><summary><code>b59_d2b_609</code> 陳伯之（濟陰睢陵人）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陳伯之（濟陰睢陵人） | [《梁書・劉季連 陳伯之》][825]、[《南齊書・江斆 何昌㝢 謝𤅢 王思遠》][1094]、[《南齊書・王奐 從弟繢 張沖》][1137] | [JSON](b59_d2b_609.json) |
| `A` | 陳虎牙（陳伯之子） | [《梁書・劉季連 陳伯之》][825]、[《南齊書・王奐 從弟繢 張沖》][1142] | [JSON](b59_d2b_609_A.json) |

</details>

<details><summary><code>b5c_v7o_svc</code> 徐超之（齊鬱林太守）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 徐超之（齊鬱林太守） | [《陳書・列傳第二十: 徐陵》][108] | [JSON](b5c_v7o_svc.json) |
| `A` | 徐摛（徐陵父，梁太子左衛率） | [《陳書・列傳第二十: 徐陵》][108] | [JSON](b5c_v7o_svc_A.json) |
| `AA` | 徐陵（字孝穆，東海郯人） | [《陳書・列傳第二十: 徐陵》][108] | [JSON](b5c_v7o_svc_AA.json) |

</details>

<details><summary><code>b7k_v7g_vfe</code> 杜元（寧浦太守，杜慧度曾祖）（8 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 杜元（寧浦太守，杜慧度曾祖） | [《南史・循吏》][1431]、[《宋書・良吏》][2100] | [JSON](b7k_v7g_vfe.json) |
| `*A` | 杜瑗（字道言，交州刺史） | [《宋書・良吏》][2101] | [JSON](b7k_v7g_vfe_%2AA.json) |
| `*AA` | 杜玄之（杜瑗第三子） | [《宋書・良吏》][2101] | [JSON](b7k_v7g_vfe_%2AAA.json) |
| `*AB` | 杜慧度（交州刺史） | [《宋書・良吏》][2100] | [JSON](b7k_v7g_vfe_%2AAB.json) |
| `*ABA` | 杜弘文（杜慧度長子） | [《宋書・良吏》][2099] | [JSON](b7k_v7g_vfe_%2AABA.json) |
| `*ABB` | 杜弘猷（杜弘文弟） | [《宋書・良吏》][2099] | [JSON](b7k_v7g_vfe_%2AABB.json) |
| `*AC` | 杜慧期（交阯太守） | [《宋書・良吏》][2100] | [JSON](b7k_v7g_vfe_%2AAC.json) |
| `*AD` | 杜章民（九真太守） | [《宋書・良吏》][2100] | [JSON](b7k_v7g_vfe_%2AAD.json) |

</details>

<details><summary><code>b7u_wxq_h8h</code> 卞延之（卞彬父，上虞令）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 卞延之（卞彬父，上虞令） | [《南齊書・文學》][1152] | [JSON](b7u_wxq_h8h.json) |
| `A` | 卞彬（字士蔚，濟陰冤句人） | [《南齊書・文學》][1152] | [JSON](b7u_wxq_h8h_A.json) |

</details>

<details><summary><code>b8g_vrp_8xc</code> 柳光世（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 柳光世 | [《南史・柳元景》][1378] | [JSON](b8g_vrp_8xc.json) |
| `A` | 柳欣慰 | [《南史・柳元景》][1378] | [JSON](b8g_vrp_8xc_A.json) |

</details>

<details><summary><code>b9q_tts_w9r</code> 殷不佞（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 殷不佞 | [《陳書・孝行》][117] | [JSON](b9q_tts_w9r.json) |
| `A` | 殷梵童 | [《陳書・孝行》][117] | [JSON](b9q_tts_w9r_A.json) |

</details>

<details><summary><code>bau_6jh_5mh</code> 竇章（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 竇章 | [《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2324] | [JSON](bau_6jh_5mh.json) |
| `A` | 竇統 | [《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2324] | [JSON](bau_6jh_5mh_A.json) |

</details>

<details><summary><code>bb6_de0_sx1</code> 章景明（章要兒父，本姓鈕）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 章景明（章要兒父，本姓鈕） | [《陳書・皇后》][72] | [JSON](bb6_de0_sx1.json) |
| `A` | 章要兒（陳武宣皇后） | [《陳書・皇后》][72]、[《南史・后妃下》][1231] | [JSON](bb6_de0_sx1_A.json) |

</details>

<details><summary><code>bbm_gue_n0n</code> 趙弘殷（宋宣祖）（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 趙弘殷（宋宣祖） | [《宋史・本紀第一 太祖一》][1854] | [JSON](bbm_gue_n0n.json) |
| `A` | 趙匡胤（宋太祖） | [《宋史・本紀第一 太祖一》][1854]、[《宋史・本紀第三 太祖三》][1855]、[《宋史・后妃上》][1871] | [JSON](bbm_gue_n0n_A.json) |
| `B` | 趙炅（宋太宗） | [《宋史・本紀第四 太宗一》][1856]、[《宋史・本紀第六 眞宗一》][1857] | [JSON](bbm_gue_n0n_B.json) |
| `BA` | 趙恒（宋真宗） | [《宋史・本紀第六 眞宗一》][1857]、[《宋史・本紀第九 仁宗一》][1858] | [JSON](bbm_gue_n0n_BA.json) |
| `BAA` | 趙禎（宋仁宗） | [《宋史・本紀第九 仁宗一》][1858] | [JSON](bbm_gue_n0n_BAA.json) |

</details>

<details><summary><code>bdx_txf_e62</code> 垣敞（垣護之祖）（9 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 垣敞（垣護之祖） | [《宋書・胡藩 劉康祖 垣護之 張興世》][2011]、[《宋書・胡藩 劉康祖 垣護之 張興世》][2013] | [JSON](bdx_txf_e62.json) |
| `A` | 垣苗（垣護之父） | [《宋書・胡藩 劉康祖 垣護之 張興世》][2021] | [JSON](bdx_txf_e62_A.json) |
| `AA` | 垣護之（字彥宗） | [《宋書・胡藩 劉康祖 垣護之 張興世》][2022] | [JSON](bdx_txf_e62_AA.json) |
| `AAA` | 垣承祖（護之子，承益陽縣侯） | [《宋書・胡藩 劉康祖 垣護之 張興世》][2014]、[《宋書・胡藩 劉康祖 垣護之 張興世》][2015] | [JSON](bdx_txf_e62_AAA.json) |
| `AAAA` | 垣顯宗（承祖子） | [《宋書・胡藩 劉康祖 垣護之 張興世》][2015]、[《宋書・胡藩 劉康祖 垣護之 張興世》][2019] | [JSON](bdx_txf_e62_AAAA.json) |
| `AAB` | 垣恭祖（護之次子） | [《宋書・胡藩 劉康祖 垣護之 張興世》][2015] | [JSON](bdx_txf_e62_AAB.json) |
| `AAC` | 垣襲祖（南史所載護之子、淮陽太守） | [《南史・王懿　到彥之　垣護之　張興世》][1357] | [JSON](bdx_txf_e62_AAC.json) |
| `AB` | 垣詢之（護之弟、崇祖父） | [《宋書・胡藩 劉康祖 垣護之 張興世》][2020] | [JSON](bdx_txf_e62_AB.json) |
| `ABA` | 垣崇祖（字敬遠，一字僧寶） | [《南齊書・垣崇祖 張敬兒》][997] | [JSON](bdx_txf_e62_ABA.json) |

</details>

<details><summary><code>beo_sz4_1mr</code> 江亮之（孝江泌父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 江亮之（孝江泌父） | [《南齊書・孝義》][1168] | [JSON](beo_sz4_1mr.json) |
| `A` | 江泌（字士清，孝江泌） | [《南齊書・孝義》][1168] | [JSON](beo_sz4_1mr_A.json) |

</details>

<details><summary><code>bfr_z7f_dfk</code> 趙誘〔討杜曾〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 趙誘〔討杜曾〕 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][420] | [JSON](bfr_z7f_dfk.json) |
| `A` | 趙龔〔趙誘子、贈新昌太守〕 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][420] | [JSON](bfr_z7f_dfk_A.json) |

</details>

<details><summary><code>bhn_lx0_bk9</code> 鄭興〔中興通儒〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 鄭興〔中興通儒〕 | [《後漢書・吳延史盧趙列傳》][223] | [JSON](bhn_lx0_bk9.json) |
| `A` | 衆〔鄭興子，盧植注〕 | [《後漢書・吳延史盧趙列傳》][223] | [JSON](bhn_lx0_bk9_A.json) |

</details>

<details><summary><code>bic_puf_mq3</code> 劉阜（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉阜 | [《晉書・周浚 成公簡 苟晞 華軼 劉喬》][487] | [JSON](bic_puf_mq3.json) |
| `A` | 劉喬〔王戎參軍〕 | [《晉書・周浚 成公簡 苟晞 華軼 劉喬》][487] | [JSON](bic_puf_mq3_A.json) |
| `AA` | 劉挺 | [《晉書・周浚 成公簡 苟晞 華軼 劉喬》][487] | [JSON](bic_puf_mq3_AA.json) |
| `AAA` | 劉耽〔晉陵內史〕 | [《晉書・周浚 成公簡 苟晞 華軼 劉喬》][485] | [JSON](bic_puf_mq3_AAA.json) |
| `AAAA` | 劉柳 | [《晉書・列女》][670]、[《晉書・列女》][671] | [JSON](bic_puf_mq3_AAAA.json) |
| `AAAB` | 劉惔 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][620] | [JSON](bic_puf_mq3_AAAB.json) |
| `AB` | 劉祐 | [《晉書・周浚 成公簡 苟晞 華軼 劉喬》][487] | [JSON](bic_puf_mq3_AB.json) |

</details>

<details><summary><code>bix_h7i_fs8</code> 司馬瑰〔顒父、太原烈王〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 司馬瑰〔顒父、太原烈王〕 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][455] | [JSON](bix_h7i_fs8.json) |
| `A` | 顒（河間王） | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][455] | [JSON](bix_h7i_fs8_A.json) |

</details>

<details><summary><code>bk0_xrr_dgc</code> 趙萌（更始帝外戚）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 趙萌（更始帝外戚） | [《後漢書・劉玄劉盆子列傳》][213] | [JSON](bk0_xrr_dgc.json) |
| `A` | 趙氏（更始帝夫人） | [《後漢書・劉玄劉盆子列傳》][213] | [JSON](bk0_xrr_dgc_A.json) |

</details>

<details><summary><code>blo_hqh_iqg</code> 小乙（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 小乙 | [《史記・殷本紀》][1666] | [JSON](blo_hqh_iqg.json) |
| `A` | 武丁 | [《史記・殷本紀》][1666] | [JSON](blo_hqh_iqg_A.json) |
| `AA` | 祖庚 | [《史記・殷本紀》][1666]、[《史記・三代世表》][2378] | [JSON](blo_hqh_iqg_AA.json) |

</details>

<details><summary><code>bm8_bzq_1ee</code> 觀起（蔡大夫）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 觀起（蔡大夫） | [《史記・楚世家》][1686] | [JSON](bm8_bzq_1ee.json) |
| `A` | 觀從（楚變亂謀者） | [《史記・楚世家》][1686] | [JSON](bm8_bzq_1ee_A.json) |

</details>

<details><summary><code>bn4_lhp_9h1</code> 姑容（杞桓公）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 姑容（杞桓公） | [《史記・陳杞世家》][1682] | [JSON](bn4_lhp_9h1.json) |
| `A` | 丐（杞孝公） | [《史記・陳杞世家》][1682] | [JSON](bn4_lhp_9h1_A.json) |

</details>

<details><summary><code>bof_yfp_ill</code> 竫公（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 竫公 | [《史記・秦本紀》][1668] | [JSON](bof_yfp_ill.json) |
| `A` | 秦寧公 | [《史記・秦本紀》][1668] | [JSON](bof_yfp_ill_A.json) |

</details>

<details><summary><code>bs4_o8m_o0w</code> 劉弘（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉弘 | [《三國志・先主傳》][1510] | [JSON](bs4_o8m_o0w.json) |
| `A` | 劉玄德（引古） | [《三國志・周瑜魯肅呂蒙傳》][1584] | [JSON](bs4_o8m_o0w_A.json) |
| `AA` | 劉禪 | [《三國志・陸遜傳》][1622] | [JSON](bs4_o8m_o0w_AA.json) |

</details>

<details><summary><code>bvb_d1z_fd0</code> 尉佗（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 尉佗 | [《史記・南越列傳》][1759] | [JSON](bvb_d1z_fd0.json) |
| `*A` | 胡 | [《史記・南越列傳》][1759] | [JSON](bvb_d1z_fd0_%2AA.json) |
| `*AA` | 嬰齊 | [《史記・南越列傳》][1759] | [JSON](bvb_d1z_fd0_%2AAA.json) |
| `*AAA` | 興 | [《史記・南越列傳》][1759] | [JSON](bvb_d1z_fd0_%2AAAA.json) |
| `*AAB` | 次公 | [《史記・南越列傳》][1759] | [JSON](bvb_d1z_fd0_%2AAAB.json) |
| `*AAC` | 建德 | [《史記・南越列傳》][1759] | [JSON](bvb_d1z_fd0_%2AAAC.json) |

</details>

<details><summary><code>bvu_zfh_14y</code> 駱俊（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 駱俊 | [《三國志・虞陸張駱陸吾朱傳》][1614] | [JSON](bvu_zfh_14y.json) |
| `A` | 駱統 | [《三國志・虞陸張駱陸吾朱傳》][1614] | [JSON](bvu_zfh_14y_A.json) |
| `AA` | 駱秀 | [《三國志・陸遜傳》][1622] | [JSON](bvu_zfh_14y_AA.json) |

</details>

<details><summary><code>bwv_ob8_6xi</code> 共敖（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 共敖 | [《史記・項羽本紀》][1670]、[《史記・秦楚之際月表》][2381] | [JSON](bwv_ob8_6xi.json) |
| `A` | 共尉 | [《史記・荊燕世家》][1697]、[《史記・秦楚之際月表》][2381] | [JSON](bwv_ob8_6xi_A.json) |

</details>

<details><summary><code>c0i_eah_y59</code> 咎（韓世家釐王候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 咎 | [《史記・韓世家》][1691] | [JSON](c0i_eah_y59.json) |
| `A` | 桓惠王 | [《史記・韓世家》][1691] | [JSON](c0i_eah_y59_A.json) |
| `AA` | 韓王安 | [《史記・韓世家》][1691]、[《史記・六國年表》][2380] | [JSON](c0i_eah_y59_AA.json) |

</details>

<details><summary><code>c19_xxo_r8f</code> 直不疑（萬石張叔列傳候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 直不疑 | [《史記・萬石張叔列傳》][1749] | [JSON](c19_xxo_r8f.json) |
| `*A` | 望（直不疑孫） | [《史記・萬石張叔列傳》][1749] | [JSON](c19_xxo_r8f_%2AA.json) |
| `A` | 相如（直不疑子） | [《史記・萬石張叔列傳》][1749] | [JSON](c19_xxo_r8f_A.json) |

</details>

<details><summary><code>c1t_5mz_5ia</code> 晉昭公（趙世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 晉昭公 | [《史記・趙世家》][1689] | [JSON](c1t_5mz_5ia.json) |
| `**A` | 驕 | [《史記・趙世家》][1689] | [JSON](c1t_5mz_5ia_%2A%2AA.json) |

</details>

<details><summary><code>c27_590_7e3</code> 賈充（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 賈充 | [《晉書・王沈 荀顗 荀勖 馮紞》][336] | [JSON](c27_590_7e3.json) |
| `A` | 賈充女（荀顗薦選太子妃者） | [《晉書・愍懷太子》][380] | [JSON](c27_590_7e3_A.json) |

</details>

<details><summary><code>c46_2c9_597</code> 唐衡（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 唐衡 | [《三國志・二荀賈傳》][1485] | [JSON](c46_2c9_597.json) |
| `A` | 唐氏（荀彧妻，唐衡女） | [《三國志・二荀賈傳》][1485] | [JSON](c46_2c9_597_A.json) |

</details>

<details><summary><code>c9d_jla_uhp</code> 吳景安（吳明徹祖）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 吳景安（吳明徹祖） | [《陳書・列傳第三: 侯瑱 歐陽頠 吳明徹 裴子烈》][77] | [JSON](c9d_jla_uhp.json) |
| `A` | 吳樹（吳明徹父） | [《陳書・列傳第三: 侯瑱 歐陽頠 吳明徹 裴子烈》][77] | [JSON](c9d_jla_uhp_A.json) |
| `AA` | 吳明徹（字通昭） | [《陳書・列傳第三: 侯瑱 歐陽頠 吳明徹 裴子烈》][77] | [JSON](c9d_jla_uhp_AA.json) |

</details>

<details><summary><code>c9q_ntl_t7s</code> 王諒〔隋王韶父〕（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王諒〔隋王韶父〕 | [《隋書・列傳第27 王韶 元巖 劉行本 梁毗 柳彧 趙綽 裴肅》][2171] | [JSON](c9q_ntl_t7s.json) |
| `A` | 王韶 | [《隋書・列傳第27 王韶 元巖 劉行本 梁毗 柳彧 趙綽 裴肅》][2171] | [JSON](c9q_ntl_t7s_A.json) |
| `AA` | 王士隆 | [《隋書・列傳第27 王韶 元巖 劉行本 梁毗 柳彧 趙綽 裴肅》][2171] | [JSON](c9q_ntl_t7s_AA.json) |

</details>

<details><summary><code>cac_ca2_008</code> 司馬攸（8 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 司馬攸 | [《晉書・王渾 王濬 唐彬》][338] | [JSON](cac_ca2_008.json) |
| `A` | 冏（齊王） | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][442] | [JSON](cac_ca2_008_A.json) |
| `AA` | 司馬超〔齊王冏子、承齊祀〕 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][449] | [JSON](cac_ca2_008_AA.json) |
| `AB` | 冰〔冏子，樂安王〕 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][442] | [JSON](cac_ca2_008_AB.json) |
| `AC` | 英〔冏子，濟陽王〕 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][442] | [JSON](cac_ca2_008_AC.json) |
| `AD` | 司馬冰 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][449] | [JSON](cac_ca2_008_AD.json) |
| `AE` | 司馬英 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][449] | [JSON](cac_ca2_008_AE.json) |
| `AF` | 超〔冏子，淮陵王〕 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][442] | [JSON](cac_ca2_008_AF.json) |

</details>

<details><summary><code>caj_amq_ux4</code> 蘇椿（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蘇椿 | [《北史・周惠達 馮景 蘇綽》][37]、[《周書・列傳第15 蘇綽》][2317] | [JSON](caj_amq_ux4.json) |
| `A` | 蘇植 | [《周書・列傳第15 蘇綽》][2317] | [JSON](caj_amq_ux4_A.json) |

</details>

<details><summary><code>cbq_l6j_8lv</code> 令狐盛（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 令狐盛 | [《晉書・劉琨 祖逖》][491] | [JSON](cbq_l6j_8lv.json) |
| `A` | 令狐泥 | [《晉書・劉琨 祖逖》][491] | [JSON](cbq_l6j_8lv_A.json) |

</details>

<details><summary><code>ccd_af3_98e</code> 建平王宏（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 建平王宏 | [《南齊書・王琨 張岱 褚炫 何戢 王延之 阮韜》][1025]、[《南史・王曇首》][1294]、[《南史・王曇首》][1293]、[《宋書・后妃》][1898]、[《宋書・胡藩 劉康祖 垣護之 張興世》][2025]、[《宋書・徐湛之 江湛 王僧綽》][2064]、[《宋書・徐湛之 江湛 王僧綽》][2062]、[《宋書・徐湛之 江湛 王僧綽》][2063]、[《資治通鑑・宋紀十五》][2354] | [JSON](ccd_af3_98e.json) |
| `A` | 劉景素（宋建平王，劉宏子） | [《南齊書・江斆 何昌㝢 謝𤅢 王思遠》][1090] | [JSON](ccd_af3_98e_A.json) |
| `AA` | 劉景素女（建平王女） | — | [JSON](ccd_af3_98e_AA.json) |

</details>

<details><summary><code>ce8_yhf_283</code> 楊鉉（《隋書》高祖世系）（18 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 楊鉉（《隋書》高祖世系） | [《隋書・帝紀第1 高祖上》][2129] | [JSON](ce8_yhf_283.json) |
| `A` | 楊元壽（《隋書》高祖世系） | [《隋書・帝紀第1 高祖上》][2129] | [JSON](ce8_yhf_283_A.json) |
| `AA` | 楊惠嘏（《隋書》高祖世系） | [《隋書・帝紀第1 高祖上》][2129] | [JSON](ce8_yhf_283_AA.json) |
| `AAA` | 楊烈（楊禎父） | [《隋書・帝紀第1 高祖上》][2129] | [JSON](ce8_yhf_283_AAA.json) |
| `AAAA` | 楊禎（楊忠父） | [《隋書・帝紀第1 高祖上》][2129] | [JSON](ce8_yhf_283_AAAA.json) |
| `AAAAA` | 楊忠（隋文帝父） | [《梁書・高祖三王》][876] | [JSON](ce8_yhf_283_AAAAA.json) |
| `AAAAAA` | 楊堅（隋文帝） | [《隋書・列傳第10 文四子》][2147] | [JSON](ce8_yhf_283_AAAAAA.json) |
| `AAAAAAA` | 楊廣（隋煬帝） | [《隋書・帝紀第3 煬帝上》][2131] | [JSON](ce8_yhf_283_AAAAAAA.json) |
| `AAAAAAAA` | 楊昭（隋元德太子） | [《北史・隋宗室諸王》][43]、[《隋書・帝紀第5 恭帝》][2132]、[《隋書・列傳第24 煬帝三男》][2166]、[《隋書・列傳第24 煬帝三男》][2167] | [JSON](ce8_yhf_283_AAAAAAAA.json) |
| `AAAAAAAAA` | 楊侑（隋恭帝） | [《隋書・帝紀第5 恭帝》][2132] | [JSON](ce8_yhf_283_AAAAAAAAA.json) |
| `AAAAAAAB` | 楊暕〔齊王〕 | [《北史・隋宗室諸王》][43]、[《隋書・列傳第24 煬帝三男》][2166] | [JSON](ce8_yhf_283_AAAAAAAB.json) |
| `AAAAAAAC` | 楊氏〔隋南陽公主〕 | [《隋書・列女》][2182]、[《新唐書・陳叔達　楊恭仁　封倫　裴矩　宇文士及　鄭善果　權萬紀　閻立德　蔣儼　韋弘機　姜師度　張知謇》][2267] | [JSON](ce8_yhf_283_AAAAAAAC.json) |
| `AAAAAAB` | 楊麗華〔隋樂平公主、周宣帝皇后〕 | [《北史・后妃下》][14]、[《隋書・后妃》][2136]、[《隋書・列傳第2 李穆 梁睿》][2138] | [JSON](ce8_yhf_283_AAAAAAB.json) |
| `AAAAAAC` | 楊勇〔房陵王〕 | [《隋書・列傳第10 文四子》][2147]、[《隋書・列傳第10 文四子》][2148] | [JSON](ce8_yhf_283_AAAAAAC.json) |
| `AAAAAAD` | 楊氏〔襄國公主〕 | [《北史・李弼 宇文貴 侯莫陳崇 王雄》][32] | [JSON](ce8_yhf_283_AAAAAAD.json) |
| `AAAAAAE` | 楊俊〔秦孝王〕 | [《隋書・列傳第10 文四子》][2147] | [JSON](ce8_yhf_283_AAAAAAE.json) |
| `AAAAAAF` | 楊秀 | [《隋書・列傳第10 文四子》][2147] | [JSON](ce8_yhf_283_AAAAAAF.json) |
| `AAAAAAG` | 楊諒 | [《隋書・列傳第4 于義 陰壽 竇榮定 元景山 源雄 豆盧勣 賀若誼》][2141]、[《隋書・列傳第10 文四子》][2147] | [JSON](ce8_yhf_283_AAAAAAG.json) |

</details>

<details><summary><code>cek_1yy_pne</code> 奄父（趙世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 奄父 | [《史記・趙世家》][1689] | [JSON](cek_1yy_pne.json) |
| `A` | 叔帶 | [《史記・趙世家》][1689] | [JSON](cek_1yy_pne_A.json) |

</details>

<details><summary><code>cgf_n3i_i5g</code> 朱桓（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 朱桓 | [《三國志・朱治朱然呂範朱桓傳》][1605] | [JSON](cgf_n3i_i5g.json) |
| `A` | 朱異〔吳將、襲孫壹〕 | [《三國志・朱治朱然呂範朱桓傳》][1607] | [JSON](cgf_n3i_i5g_A.json) |

</details>

<details><summary><code>chi_c64_eif</code> 徐真（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 徐真 | [《三國志・妃嬪傳》][1545] | [JSON](chi_c64_eif.json) |
| `A` | 徐琨 | [《三國志・妃嬪傳》][1545] | [JSON](chi_c64_eif_A.json) |
| `AA` | 徐氏〔孫權夫人、徐琨女〕 | [《三國志・妃嬪傳》][1545] | [JSON](chi_c64_eif_AA.json) |

</details>

<details><summary><code>cj9_ogi_si9</code> 邵廣（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 邵廣 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][615] | [JSON](cj9_ogi_si9.json) |
| `A` | 邵雲 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][615] | [JSON](cj9_ogi_si9_A.json) |
| `B` | 邵宗 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][615] | [JSON](cj9_ogi_si9_B.json) |

</details>

<details><summary><code>cjd_ybv_2wu</code> 蜚廉（趙世家祖系候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蜚廉 | [《史記・趙世家》][1689] | [JSON](cjd_ybv_2wu.json) |
| `A` | 惡來 | [《史記・趙世家》][1689] | [JSON](cjd_ybv_2wu_A.json) |

</details>

<details><summary><code>cl5_su9_u9f</code> 懷敬（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 懷敬 | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1936] | [JSON](cl5_su9_u9f.json) |
| `A` | 劉真道 | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1936]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1939] | [JSON](cl5_su9_u9f_A.json) |

</details>

<details><summary><code>cnw_hud_6no</code> 褚逷（褚伯玉父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 褚逷（褚伯玉父） | [《南齊書・高逸》][1166] | [JSON](cnw_hud_6no.json) |
| `A` | 褚伯玉（字元璩，吳郡錢唐） | [《南齊書・高逸》][1166] | [JSON](cnw_hud_6no_A.json) |

</details>

<details><summary><code>crx_tlm_1t6</code> 于休烈（8 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 于休烈 | [《新唐書・于志寧　高季輔　張行成》][2271] | [JSON](crx_tlm_1t6.json) |
| `A` | 于益 | [《新唐書・于志寧　高季輔　張行成》][2271] | [JSON](crx_tlm_1t6_A.json) |
| `B` | 于肅 | [《新唐書・于志寧　高季輔　張行成》][2271] | [JSON](crx_tlm_1t6_B.json) |
| `BA` | 于敖 | [《新唐書・于志寧　高季輔　張行成》][2271] | [JSON](crx_tlm_1t6_BA.json) |
| `BAA` | 于球 | [《新唐書・于志寧　高季輔　張行成》][2271] | [JSON](crx_tlm_1t6_BAA.json) |
| `BAB` | 于珪 | [《新唐書・于志寧　高季輔　張行成》][2271] | [JSON](crx_tlm_1t6_BAB.json) |
| `BAC` | 于瑰 | [《新唐書・于志寧　高季輔　張行成》][2271] | [JSON](crx_tlm_1t6_BAC.json) |
| `BAD` | 于琮 | [《新唐書・于志寧　高季輔　張行成》][2271] | [JSON](crx_tlm_1t6_BAD.json) |

</details>

<details><summary><code>cws_842_o4u</code> 鄧嶽〔本紀來源局部〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 鄧嶽〔本紀來源局部〕 | [《晉書・周處 周訪》][427]、[《晉書・王遜 蔡豹 羊鑒 劉胤 桓宣 朱伺 毛寶 劉遐 鄧嶽 朱序》][646] | [JSON](cws_842_o4u.json) |
| `A` | 鄧遐 | [《晉書・王遜 蔡豹 羊鑒 劉胤 桓宣 朱伺 毛寶 劉遐 鄧嶽 朱序》][645] | [JSON](cws_842_o4u_A.json) |

</details>

<details><summary><code>cwv_baw_sko</code> 蘇協（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蘇協 | [《周書・列傳第15 蘇綽》][2318] | [JSON](cwv_baw_sko.json) |
| `A` | 蘇綽 | [《周書・列傳第15 蘇綽》][2318] | [JSON](cwv_baw_sko_A.json) |
| `AA` | 蘇威 | [《隋書・列傳第6 高熲 蘇威》][2144] | [JSON](cwv_baw_sko_AA.json) |
| `AAA` | 蘇夔 | [《隋書・列傳第6 高熲 蘇威》][2144] | [JSON](cwv_baw_sko_AAA.json) |

</details>

<details><summary><code>cwx_3y8_7ha</code> 華融〔孫登疏所舉〕（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 華融〔孫登疏所舉〕 | [《三國志・諸葛滕二孫濮陽傳》][1653] | [JSON](cwx_3y8_7ha.json) |
| `A` | 華諝（華融子，吳黃門郎） | [《晉書・郤詵 阮种 華譚》][372]、[《晉書・郤詵 阮种 華譚》][373]、[《三國志・諸葛滕二孫濮陽傳》][1653] | [JSON](cwx_3y8_7ha_A.json) |
| `AA` | 華譚 | [《晉書・郤詵 阮种 華譚》][372] | [JSON](cwx_3y8_7ha_AA.json) |
| `AAA` | 華化〔字長風、華譚子〕 | [《晉書・郤詵 阮种 華譚》][372] | [JSON](cwx_3y8_7ha_AAA.json) |
| `AAB` | 華茂〔華譚子、嗣爵〕 | [《晉書・郤詵 阮种 華譚》][372] | [JSON](cwx_3y8_7ha_AAB.json) |
| `B` | 華譚（文士傳所載華融次子，晉秘書監） | [《三國志・諸葛滕二孫濮陽傳》][1653] | [JSON](cwx_3y8_7ha_B.json) |

</details>

<details><summary><code>czx_7wv_kcl</code> 司馬寶（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 司馬寶 | [《晉書・武十三王 元四王 簡文三子》][509]、[《晉書・武十三王 元四王 簡文三子》][512]、[《晉書・武十三王 元四王 簡文三子》][528]、[《晉書・叛臣二》][681] | [JSON](czx_7wv_kcl.json) |
| `A` | 司馬修之 | [《晉書・武十三王 元四王 簡文三子》][512] | [JSON](czx_7wv_kcl_A.json) |

</details>

<details><summary><code>d2s_53o_65p</code> 鎮〔郭配弟，字季南〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 鎮〔郭配弟，字季南〕 | [《三國志・滿田牽郭傳》][1506] | [JSON](d2s_53o_65p.json) |
| `A` | 郭奕 | [《晉書・劉毅 和嶠 武陔 任愷 崔洪 郭奕 侯史光 何攀》][367] | [JSON](d2s_53o_65p_A.json) |

</details>

<details><summary><code>d3p_59x_4er</code> 孫韶（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫韶 | [《三國志・宗室傳》][1555] | [JSON](d3p_59x_4er.json) |
| `A` | 孫越 | [《三國志・宗室傳》][1555] | [JSON](d3p_59x_4er_A.json) |

</details>

<details><summary><code>d50_8f5_wul</code> 嘉〔張茂度高祖〕（33 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 嘉〔張茂度高祖〕 | [《宋書・張茂度 庾登之 謝方明 江夷》][2039] | [JSON](d50_8f5_wul.json) |
| `A` | 澄〔張茂度曾祖〕 | [《宋書・張茂度 庾登之 謝方明 江夷》][2039] | [JSON](d50_8f5_wul_A.json) |
| `AA` | 彭祖〔張茂度祖〕 | [《宋書・張茂度 庾登之 謝方明 江夷》][2039] | [JSON](d50_8f5_wul_AA.json) |
| `AAA` | 張敞〔邵父〕 | [《宋書・趙倫之 王懿 張邵》][1920] | [JSON](d50_8f5_wul_AAA.json) |
| `AAAA` | 張裕〔字茂度〕 | [《宋書・張茂度 庾登之 謝方明 江夷》][2039] | [JSON](d50_8f5_wul_AAAA.json) |
| `AAAAA` | 張演〔046／053父系歧異〕 | [《宋書・張茂度 庾登之 謝方明 江夷》][2039] | [JSON](d50_8f5_wul_AAAAA.json) |
| `AAAAB` | 張鏡〔046／053父系歧異〕 | [《南齊書・王琨 張岱 褚炫 何戢 王延之 阮韜》][1021]、[《南齊書・王琨 張岱 褚炫 何戢 王延之 阮韜》][1022] | [JSON](d50_8f5_wul_AAAAB.json) |
| `AAAAC` | 張寅 | [《南齊書・王琨 張岱 褚炫 何戢 王延之 阮韜》][1021] | [JSON](d50_8f5_wul_AAAAC.json) |
| `AAAACA` | 張緒 | [《南齊書・孝義》][1168] | [JSON](d50_8f5_wul_AAAACA.json) |
| `AAAACAA` | 張充（字延符） | [《梁書・王亮 張稷 王瑩》][821]、[《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][838] | [JSON](d50_8f5_wul_AAAACAA.json) |
| `AAAAD` | 張岱（字景山，張茂度子） | [《南齊書・王琨 張岱 褚炫 何戢 王延之 阮韜》][1021] | [JSON](d50_8f5_wul_AAAAD.json) |
| `AAAAE` | 張永（字景雲） | [《南齊書・高逸》][1166] | [JSON](d50_8f5_wul_AAAAE.json) |
| `AAAAEA` | 張瑰（字祖逸） | [《南齊書・王琨 張岱 褚炫 何戢 王延之 阮韜》][1023]、[《南史・張裕》][1366] | [JSON](d50_8f5_wul_AAAAEA.json) |
| `AAAAEAA` | 張率（字士簡） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][862] | [JSON](d50_8f5_wul_AAAAEAA.json) |
| `AAAAEB` | 張稷 | [《梁書・王亮 張稷 王瑩》][821] | [JSON](d50_8f5_wul_AAAAEB.json) |
| `AAAAEBA` | 張楚瑗（張稷長女） | [《梁書・王亮 張稷 王瑩》][819]、[《梁書・王亮 張稷 王瑩》][820] | [JSON](d50_8f5_wul_AAAAEBA.json) |
| `AAAAEBB` | 張嵊（字四山） | [《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][904] | [JSON](d50_8f5_wul_AAAAEBB.json) |
| `AAAAEBC` | 張伊（字懷尹，張嵊弟） | [《南史・張裕》][1369] | [JSON](d50_8f5_wul_AAAAEBC.json) |
| `AAAAF` | 張辨（廣州刺史，宋書作辯） | [《南齊書・王琨 張岱 褚炫 何戢 王延之 阮韜》][1021] | [JSON](d50_8f5_wul_AAAAF.json) |
| `AAAAG` | 張恕（張岱弟、張瓌叔） | [《南齊書・王琨 張岱 褚炫 何戢 王延之 阮韜》][1023] | [JSON](d50_8f5_wul_AAAAG.json) |
| `AAAB` | 張褘〔059亦禕，046偉；張暢父〕 | [《宋書・殷淳 張暢 何偃 江智淵》][2044] | [JSON](d50_8f5_wul_AAAB.json) |
| `AAABA` | 張暢 | [《宋書・殷淳 張暢 何偃 江智淵》][2044] | [JSON](d50_8f5_wul_AAABA.json) |
| `AAABAA` | 張浩〔張暢子〕 | [《宋書・殷淳 張暢 何偃 江智淵》][2044] | [JSON](d50_8f5_wul_AAABAA.json) |
| `AAABAB` | 張淹〔張暢子〕 | [《宋書・殷淳 張暢 何偃 江智淵》][2044] | [JSON](d50_8f5_wul_AAABAB.json) |
| `AAABAC` | 張融（字思光） | [《南齊書・張融 周顒》][1076] | [JSON](d50_8f5_wul_AAABAC.json) |
| `AAABB` | 張牧〔張暢弟〕 | [《宋書・趙倫之 王懿 張邵》][1915]、[《宋書・殷淳 張暢 何偃 江智淵》][2044] | [JSON](d50_8f5_wul_AAABB.json) |
| `AAABC` | 張說〔046作悦〕 | [《宋書・趙倫之 王懿 張邵》][1924] | [JSON](d50_8f5_wul_AAABC.json) |
| `AAAC` | 張邵 | [《宋書・趙倫之 王懿 張邵》][1920] | [JSON](d50_8f5_wul_AAAC.json) |
| `AAACA` | 張敷 | [《宋書・趙倫之 王懿 張邵》][1920] | [JSON](d50_8f5_wul_AAACA.json) |
| `AAACB` | 張柬〔敷弟〕 | [《宋書・胡藩 劉康祖 垣護之 張興世》][2020] | [JSON](d50_8f5_wul_AAACB.json) |
| `AAACBA` | 張式〔柬子〕 | [《宋書・趙倫之 王懿 張邵》][1920]、[《宋書・趙倫之 王懿 張邵》][1921] | [JSON](d50_8f5_wul_AAACBA.json) |
| `AAACBB` | 張沖（字思約，張柬子，出繼張敷） | [《南齊書・王奐 從弟繢 張沖》][1142] | [JSON](d50_8f5_wul_AAACBB.json) |
| `AAACBBA` | 張孜（郢州刺史張沖子） | [《南齊書・王奐 從弟繢 張沖》][1142] | [JSON](d50_8f5_wul_AAACBBA.json) |

</details>

<details><summary><code>d5x_77n_qxq</code> 陸閑（字遐業）（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陸閑（字遐業） | [《南齊書・孝義》][1168] | [JSON](d5x_77n_qxq.json) |
| `A` | 陸襄（字師卿） | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][849] | [JSON](d5x_77n_qxq_A.json) |
| `B` | 陸厥（陸閑子，字韓卿） | [《南齊書・文學》][1154] | [JSON](d5x_77n_qxq_B.json) |
| `C` | 陸絳（陸閑第二子，字魏卿） | [《南齊書・孝義》][1168]、[《南史・陸澄　陸慧曉　陸杲》][1402] | [JSON](d5x_77n_qxq_C.json) |
| `D` | 陸完（陸閑子，陸雲公父） | [《南史・陸澄　陸慧曉　陸杲》][1402] | [JSON](d5x_77n_qxq_D.json) |
| `DA` | 陸雲公（陸完子，字子龍） | [《南史・陸澄　陸慧曉　陸杲》][1402] | [JSON](d5x_77n_qxq_DA.json) |

</details>

<details><summary><code>d7a_zcs_5bb</code> 劉悛（劉繪兄，太常）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉悛（劉繪兄，太常） | [《南齊書・袁彖 孔稚珪 劉繪》][1126] | [JSON](d7a_zcs_5bb.json) |
| `A` | 劉氏（劉悛女，蕭寶晊妃） | [《南齊書・袁彖 孔稚珪 劉繪》][1126] | [JSON](d7a_zcs_5bb_A.json) |

</details>

<details><summary><code>d7u_bgr_wdi</code> 蟲達（史表作蠱逢）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蟲達（史表作蠱逢） | [《漢書・髙惠髙后文功臣表》曲成列][2388] | [JSON](d7u_bgr_wdi.json) |
| `***A` | 宣（蟲達玄孫） | [《漢書・髙惠髙后文功臣表》曲成列][2388] | [JSON](d7u_bgr_wdi_%2A%2A%2AA.json) |
| `*A` | 皇柔（史表作皋柔） | [《史記・高祖功臣侯者年表》][2383] | [JSON](d7u_bgr_wdi_%2AA.json) |
| `A` | 捷（曲城侯） | [《漢書・髙惠髙后文功臣表》曲成列][2388]、[《史記・高祖功臣侯者年表》][2383] | [JSON](d7u_bgr_wdi_A.json) |

</details>

<details><summary><code>d91_oe3_mrc</code> 馮莎（齊書所載北魏昌黎王）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 馮莎（齊書所載北魏昌黎王） | [《南齊書・魏虜》][1174] | [JSON](d91_oe3_mrc.json) |
| `A` | 馮氏（北魏孝文幽后，齊書大馮） | [《南齊書・魏虜》][1174] | [JSON](d91_oe3_mrc_A.json) |
| `B` | 馮氏（北魏孝文廢后，齊書小馮） | [《南齊書・魏虜》][1174] | [JSON](d91_oe3_mrc_B.json) |

</details>

<details><summary><code>d96_1fa_e9a</code> 劉聰（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉聰 | [《晉書・劉琨 祖逖》][491] | [JSON](d96_1fa_e9a.json) |
| `A` | 劉粲〔字士光〕 | [《晉書・邵續 李矩 段匹磾 魏浚 郭默》][501] | [JSON](d96_1fa_e9a_A.json) |

</details>

<details><summary><code>d9b_790_9f0</code> 毛寶（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 毛寶 | [《晉書・庾亮》][610] | [JSON](d9b_790_9f0.json) |
| `A` | 毛穆之（字憲祖，虎生／武生） | [《晉書・王遜 蔡豹 羊鑒 劉胤 桓宣 朱伺 毛寶 劉遐 鄧嶽 朱序》][647] | [JSON](d9b_790_9f0_A.json) |
| `AA` | 毛珍（毛穆之子） | [《晉書・王遜 蔡豹 羊鑒 劉胤 桓宣 朱伺 毛寶 劉遐 鄧嶽 朱序》][647] | [JSON](d9b_790_9f0_AA.json) |
| `AB` | 毛瑾（毛脩之父） | [《晉書・王遜 蔡豹 羊鑒 劉胤 桓宣 朱伺 毛寶 劉遐 鄧嶽 朱序》][647]、[《宋書・朱齡石 毛脩之 傅弘之》][1964] | [JSON](d9b_790_9f0_AB.json) |
| `ABA` | 毛修之 | [《宋書・朱齡石 毛脩之 傅弘之》][1964] | [JSON](d9b_790_9f0_ABA.json) |
| `ABAA` | 毛元矯（毛脩之子） | [《宋書・朱齡石 毛脩之 傅弘之》][1963]、[《宋書・朱齡石 毛脩之 傅弘之》][1964]、[《宋書・朱齡石 毛脩之 傅弘之》][1965] | [JSON](d9b_790_9f0_ABAA.json) |
| `ABAB` | 毛法仁（毛脩之子） | [《魏書・嚴棱 毛修之 唐和 劉休賓 房法夀》][2214] | [JSON](d9b_790_9f0_ABAB.json) |

</details>

<details><summary><code>dad_b77_b38</code> 魏武（引古）（11 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 魏武（引古） | [《三國志・二荀賈傳》][1485] | [JSON](dad_b77_b38.json) |
| `A` | 安陽公主 | [《三國志・二荀賈傳》][1485] | [JSON](dad_b77_b38_A.json) |
| `B` | 曹彰〔曹操子、孫賁女夫〕 | [《三國志・武文世王公傳》][1499]、[《三國志・孫破虜討逆傳》][1515]、[《三國志・朱治朱然呂範朱桓傳》][1608] | [JSON](dad_b77_b38_B.json) |
| `C` | 曹節 | [《後漢書・皇后紀》][212] | [JSON](dad_b77_b38_C.json) |
| `D` | 宇（燕王） | [《三國志・三少帝紀》][1480]、[《三國志・諸夏侯曹傳》][1482]、[《三國志・武文世王公傳》][1499] | [JSON](dad_b77_b38_D.json) |
| `DA` | 曹奐〔字景明〕 | [《三國志・三少帝紀》][1480] | [JSON](dad_b77_b38_DA.json) |
| `E` | 魏文帝 | [《三國志・吳主傳》][1520] | [JSON](dad_b77_b38_E.json) |
| `EA` | 明帝（魏，荀勖引古） | [《三國志・諸夏侯曹傳》][1483] | [JSON](dad_b77_b38_EA.json) |
| `EAA` | 淑（平原懿公主） | [《三國志・桓二陳徐衞盧傳》][1502] | [JSON](dad_b77_b38_EAA.json) |
| `EB` | 曹霖（魏東海定王） | [《三國志・三少帝紀》][1478]、[《三國志・武文世王公傳》][1499] | [JSON](dad_b77_b38_EB.json) |
| `EBA` | 曹髦 | [《晉書・王沈 荀顗 荀勖 馮紞》][336] | [JSON](dad_b77_b38_EBA.json) |

</details>

<details><summary><code>dbe_0d2_b5l</code> 烏喇那拉费扬古（內大臣）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 烏喇那拉费扬古（內大臣） | [《清史稿・卷214》][1458] | [JSON](dbe_0d2_b5l.json) |
| `A` | 烏喇那拉氏（清孝敬憲皇后） | [《清史稿・卷214》][1458] | [JSON](dbe_0d2_b5l_A.json) |

</details>

<details><summary><code>dfe_i2m_vi2</code> 孔潛（17 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孔潛 | [《金石錄・卷25》][246]、[《六藝之一錄・卷67》][920] | [JSON](dfe_i2m_vi2.json) |
| `A` | 孔竺 | [《金石錄・卷25》][246]、[《六藝之一錄・卷67》][920] | [JSON](dfe_i2m_vi2_A.json) |
| `AA` | 孔沖 | [《金石錄・卷25》][246]、[《六藝之一錄・卷67》][920]、[《南史・范岫　傅昭　孔休源　江革　徐勉　許懋　殷鈞》][1424] | [JSON](dfe_i2m_vi2_AA.json) |
| `AAA` | 孔偘 | [《金石錄・卷25》][246]、[《六藝之一錄・卷67》][920] | [JSON](dfe_i2m_vi2_AAA.json) |
| `AAAA` | 孔滔〔秘書監〕 | [《金石錄・卷25》][246]、[《六藝之一錄・卷67》][920] | [JSON](dfe_i2m_vi2_AAAA.json) |
| `AAAAA` | 孔侯 | [《金石錄・卷25》][246]、[《六藝之一錄・卷67》][920] | [JSON](dfe_i2m_vi2_AAAAA.json) |
| `AAAAAA` | 孔幼 | [《金石錄・卷25》][246]、[《六藝之一錄・卷67》][920] | [JSON](dfe_i2m_vi2_AAAAAA.json) |
| `AAAAAAA` | 孔遙之 | [《金石錄・卷25》][246]、[《六藝之一錄・卷67》][920] | [JSON](dfe_i2m_vi2_AAAAAAA.json) |
| `AAAAAAAA` | 孔曄〔珮父〕 | [《金石錄・卷25》][246]、[《六藝之一錄・卷67》][920] | [JSON](dfe_i2m_vi2_AAAAAAAA.json) |
| `AAAAAAAAA` | 孔珮 | [《金石錄・卷25》][246]、[《六藝之一錄・卷67》][920] | [JSON](dfe_i2m_vi2_AAAAAAAAA.json) |
| `AAAAAAAAAA` | 孔休源 | [《梁書・孔休源 江革》][889]、[《南史・范岫　傅昭　孔休源　江革　徐勉　許懋　殷鈞》][1424] | [JSON](dfe_i2m_vi2_AAAAAAAAAA.json) |
| `AAAAAAAAAAA` | 孔雲童 | [《梁書・孔休源 江革》][889]、[《南史・范岫　傅昭　孔休源　江革　徐勉　許懋　殷鈞》][1424] | [JSON](dfe_i2m_vi2_AAAAAAAAAAA.json) |
| `AAAAAAAAAAB` | 孔宗軌 | [《金石錄・卷25》][246]、[《六藝之一錄・卷67》][920] | [JSON](dfe_i2m_vi2_AAAAAAAAAAB.json) |
| `AAAAAAAAAABA` | 孔伯魚 | [《金石錄・卷25》][246]、[《六藝之一錄・卷67》][920] | [JSON](dfe_i2m_vi2_AAAAAAAAAABA.json) |
| `AAAAAAAAAABAA` | 孔德紹 | [《金石錄・卷25》][246]、[《六藝之一錄・卷67》][920] | [JSON](dfe_i2m_vi2_AAAAAAAAAABAA.json) |
| `AAAAAAAAAABAAA` | 孔昌寓 | [《金石錄・卷25》][246]、[《六藝之一錄・卷67》][920]、[《新唐書・隱逸》][2285] | [JSON](dfe_i2m_vi2_AAAAAAAAAABAAA.json) |
| `AAAAAAAAAABAAAA` | 孔祖舜 | [《新唐書・隱逸》][2285] | [JSON](dfe_i2m_vi2_AAAAAAAAAABAAAA.json) |

</details>

<details><summary><code>dh7_epf_8e7</code> 卞俊（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 卞俊 | [《晉書・應詹 甘卓 卞壼 劉超 鍾雅》][585] | [JSON](dh7_epf_8e7.json) |
| `A` | 卞敦 | [《晉書・應詹 甘卓 卞壼 劉超 鍾雅》][585] | [JSON](dh7_epf_8e7_A.json) |

</details>

<details><summary><code>dhq_jrq_2tw</code> 鬻熊（楚先祖）（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 鬻熊（楚先祖） | [《史記・楚世家》][1686] | [JSON](dhq_jrq_2tw.json) |
| `A` | 熊麗（楚先祖） | [《史記・楚世家》][1686] | [JSON](dhq_jrq_2tw_A.json) |
| `AA` | 熊狂（楚先祖） | [《史記・楚世家》][1686] | [JSON](dhq_jrq_2tw_AA.json) |
| `AAA` | 熊繹（楚先祖） | [《史記・楚世家》][1686] | [JSON](dhq_jrq_2tw_AAA.json) |
| `AAAA` | 熊艾（楚先祖） | [《史記・楚世家》][1686] | [JSON](dhq_jrq_2tw_AAAA.json) |
| `AAAAA` | 熊亶（楚先祖） | [《史記・楚世家》][1686] | [JSON](dhq_jrq_2tw_AAAAA.json) |
| `AAAAAA` | 熊勝（楚先祖） | [《史記・楚世家》][1686] | [JSON](dhq_jrq_2tw_AAAAAA.json) |

</details>

<details><summary><code>dhr_0jp_zkp</code> 鍾徽（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 鍾徽 | [《晉書・列女》][674]、[《晉書・列女》][673] | [JSON](dhr_0jp_zkp.json) |
| `A` | 鍾氏（字琰） | [《晉書・列女》][674]、[《晉書・列女》][673] | [JSON](dhr_0jp_zkp_A.json) |

</details>

<details><summary><code>di4_fhv_vs2</code> 刁攸（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 刁攸 | [《晉書・劉隗 刁協 戴若思 周顗》][575] | [JSON](di4_fhv_vs2.json) |
| `A` | 刁協 | [《晉書・劉隗 刁協 戴若思 周顗》][575] | [JSON](di4_fhv_vs2_A.json) |
| `AA` | 刁彝 | [《晉書・劉隗 刁協 戴若思 周顗》][575]、[《晉書・劉隗 刁協 戴若思 周顗》][576] | [JSON](di4_fhv_vs2_AA.json) |

</details>

<details><summary><code>djf_s6z_9gj</code> 愛新覺羅倫柱（順承郡王）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 愛新覺羅倫柱（順承郡王） | [《清史稿・卷216》][1460] | [JSON](djf_s6z_9gj.json) |
| `A` | 愛新覺羅春山（順承郡王） | [《清史稿・卷216》][1460] | [JSON](djf_s6z_9gj_A.json) |
| `AA` | 愛新覺羅慶恩（順承郡王） | [《清史稿・卷216》][1460] | [JSON](djf_s6z_9gj_AA.json) |
| `AAA` | 愛新覺羅訥勒赫（順承郡王） | [《清史稿・卷25》][1456]、[《清史稿・卷216》][1460] | [JSON](djf_s6z_9gj_AAA.json) |

</details>

<details><summary><code>djo_u3b_i9w</code> 殷羨（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 殷羨 | [《晉書・陸曄 何充 褚翜 蔡謨 諸葛恢 殷浩》][639] | [JSON](djo_u3b_i9w.json) |
| `A` | 殷浩 | [《晉書・陸曄 何充 褚翜 蔡謨 諸葛恢 殷浩》][639] | [JSON](djo_u3b_i9w_A.json) |
| `AA` | 殷涓 | [《晉書・叛臣一》][677] | [JSON](djo_u3b_i9w_AA.json) |

</details>

<details><summary><code>dkn_ge4_286</code> 司馬鈞（99 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 司馬鈞 | [《晉書・高祖宣帝》][247] | [JSON](dkn_ge4_286.json) |
| `A` | 司馬量 | [《晉書・高祖宣帝》][247] | [JSON](dkn_ge4_286_A.json) |
| `AA` | 司馬儁 | [《晉書・高祖宣帝》][247] | [JSON](dkn_ge4_286_AA.json) |
| `AAA` | 司馬防 | [《晉書・高祖宣帝》][247] | [JSON](dkn_ge4_286_AAA.json) |
| `AAAA` | 司馬懿 | [《三國志・諸夏侯曹傳》][1483] | [JSON](dkn_ge4_286_AAAA.json) |
| `AAAAA` | 司馬伷 | [《晉書・宣五王 文六王》][335]、[《三國志・三嗣主傳》][1525] | [JSON](dkn_ge4_286_AAAAA.json) |
| `AAAAAA` | 司馬覲 | [《晉書・宣五王 文六王》][335] | [JSON](dkn_ge4_286_AAAAAA.json) |
| `AAAAAAA` | 晉元帝 | [《晉書・王導》][538] | [JSON](dkn_ge4_286_AAAAAAA.json) |
| `AAAAAAAA` | 晉明帝 | [《晉書・庾亮》][610] | [JSON](dkn_ge4_286_AAAAAAAA.json) |
| `AAAAAAAAA` | 晉成帝 | [《晉書・庾亮》][610] | [JSON](dkn_ge4_286_AAAAAAAAA.json) |
| `AAAAAAAAAA` | 晉哀帝 | [《晉書・孝宗穆帝 哀帝 廢帝海西公》][292]、[《晉書・后妃下》][318]、[《晉書・武十三王 元四王 簡文三子》][516] | [JSON](dkn_ge4_286_AAAAAAAAAA.json) |
| `AAAAAAAAAB` | 司馬奕〔成帝子、嗣沖〕 | [《晉書・武十三王 元四王 簡文三子》][516] | [JSON](dkn_ge4_286_AAAAAAAAAB.json) |
| `AAAAAAAAB` | 南康主 | [《晉書・叛臣二》][681] | [JSON](dkn_ge4_286_AAAAAAAAB.json) |
| `AAAAAAAAC` | 廬陵公主〔晉明帝女〕 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][620] | [JSON](dkn_ge4_286_AAAAAAAAC.json) |
| `AAAAAAAB` | 琅邪孝王裒 | [《晉書・武十三王 元四王 簡文三子》][535] | [JSON](dkn_ge4_286_AAAAAAAB.json) |
| `AAAAAAABA` | 司馬安國 | [《晉書・武十三王 元四王 簡文三子》][535] | [JSON](dkn_ge4_286_AAAAAAABA.json) |
| `AAAAAAAC` | 東海哀王沖 | [《晉書・武十三王 元四王 簡文三子》][510] | [JSON](dkn_ge4_286_AAAAAAAC.json) |
| `AAAAAAAD` | 武陵威王晞 | [《晉書・武十三王 元四王 簡文三子》][524]、[《晉書・王舒 王廙 虞潭 顧眾 張闓》][630] | [JSON](dkn_ge4_286_AAAAAAAD.json) |
| `AAAAAAADA` | 司馬㻱 | [《晉書・武十三王 元四王 簡文三子》][524] | [JSON](dkn_ge4_286_AAAAAAADA.json) |
| `AAAAAAADAA` | 司馬和 | [《晉書・武十三王 元四王 簡文三子》][521] | [JSON](dkn_ge4_286_AAAAAAADAA.json) |
| `AAAAAAADAAA` | 司馬珍之 | [《晉書・武十三王 元四王 簡文三子》][521] | [JSON](dkn_ge4_286_AAAAAAADAAA.json) |
| `AAAAAAADB` | 武陵王遵 | [《晉書・叛臣二》][681] | [JSON](dkn_ge4_286_AAAAAAADB.json) |
| `AAAAAAADBA` | 司馬季度 | [《晉書・武十三王 元四王 簡文三子》][533] | [JSON](dkn_ge4_286_AAAAAAADBA.json) |
| `AAAAAAADBAA` | 司馬球之 | [《晉書・武十三王 元四王 簡文三子》][533] | [JSON](dkn_ge4_286_AAAAAAADBAA.json) |
| `AAAAAAADC` | 司馬綜 | [《晉書・武十三王 元四王 簡文三子》][524] | [JSON](dkn_ge4_286_AAAAAAADC.json) |
| `AAAAAAAE` | 琅邪悼王煥 | [《晉書・武十三王 元四王 簡文三子》][516] | [JSON](dkn_ge4_286_AAAAAAAE.json) |
| `AAAAAAAF` | 晉簡文帝 | [《晉書・叛臣一》][677] | [JSON](dkn_ge4_286_AAAAAAAF.json) |
| `AAAAAAAFA` | 司馬道子 | [《晉書・武十三王 元四王 簡文三子》][512] | [JSON](dkn_ge4_286_AAAAAAAFA.json) |
| `AAAAAAAFAA` | 司馬元顯 | [《晉書・武十三王 元四王 簡文三子》][512] | [JSON](dkn_ge4_286_AAAAAAAFAA.json) |
| `AAAAAAAFAAA` | 司馬彥璋〔會稽忠王次子、襲東海〕 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][456]、[《晉書・武十三王 元四王 簡文三子》][510]、[《晉書・武十三王 元四王 簡文三子》][512] | [JSON](dkn_ge4_286_AAAAAAAFAAA.json) |
| `AAAAAAAFB` | 司馬道福 | [《太平御覽・皇親部十五》][2187] | [JSON](dkn_ge4_286_AAAAAAAFB.json) |
| `AAAAAAAFC` | 晉孝武帝 | [《晉書・后妃下》][318] | [JSON](dkn_ge4_286_AAAAAAAFC.json) |
| `AAAAAAAFCA` | 鄱陽公主（王嘏妻） | [《晉書・王導》][538]、[《南史・王誕　王華　王惠　王彧》][1307]、[《南史・王誕　王華　王惠　王彧》][1306] | [JSON](dkn_ge4_286_AAAAAAAFCA.json) |
| `AAAAAAAFCB` | 晉恭帝德文 | [《晉書・武十三王 元四王 簡文三子》][516]、[《晉書・叛臣二》][681]、[《宋書・王華 王曇首 殷景仁 沈演之》][2053] | [JSON](dkn_ge4_286_AAAAAAAFCB.json) |
| `AAAAAAAFCBA` | 司馬茂英〔海鹽公主、宋少帝皇后〕 | [《宋書・后妃》][1900] | [JSON](dkn_ge4_286_AAAAAAAFCBA.json) |
| `AAAAAAAFCC` | 晉安帝德宗 | [《晉書・叛臣二》][681] | [JSON](dkn_ge4_286_AAAAAAAFCC.json) |
| `AAAAAAAG` | 尋陽公主 | [《晉書・后妃下》][324] | [JSON](dkn_ge4_286_AAAAAAAG.json) |
| `AAAAAAB` | 司馬渾 | [《晉書・宣五王 文六王》][335]、[《晉書・武十三王 元四王 簡文三子》][516]、[《晉書・武十三王 元四王 簡文三子》][535] | [JSON](dkn_ge4_286_AAAAAAB.json) |
| `AAAAAB` | 司馬澹 | [《晉書・愍懷太子》][380] | [JSON](dkn_ge4_286_AAAAAB.json) |
| `AAAAAC` | 司馬繇 | [《晉書・山濤 王戎 郭舒 樂廣》][347] | [JSON](dkn_ge4_286_AAAAAC.json) |
| `AAAAAD` | 司馬漼 | [《晉書・宣五王 文六王》][335] | [JSON](dkn_ge4_286_AAAAAD.json) |
| `AAAAB` | 司馬幹 | [《晉書・王沈 荀顗 荀勖 馮紞》][336] | [JSON](dkn_ge4_286_AAAAB.json) |
| `AAAAC` | 司馬亮 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][459] | [JSON](dkn_ge4_286_AAAAC.json) |
| `AAAACA` | 司馬粹 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][444] | [JSON](dkn_ge4_286_AAAACA.json) |
| `AAAACB` | 司馬矩 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][445] | [JSON](dkn_ge4_286_AAAACB.json) |
| `AAAACBA` | 司馬祐〔汝南威王、司馬矩子〕 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][443] | [JSON](dkn_ge4_286_AAAACBA.json) |
| `AAAACC` | 司馬羕 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][459] | [JSON](dkn_ge4_286_AAAACC.json) |
| `AAAACC*A` | 瑉（羕孫） | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][459] | [JSON](dkn_ge4_286_AAAACC%2AA.json) |
| `AAAACC*B` | 崧（羕孫、生父未名） | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][459]、[《資治通鑑・晉紀十六》][2341] | [JSON](dkn_ge4_286_AAAACC%2AB.json) |
| `AAAACCA` | 播（羕世子） | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][459] | [JSON](dkn_ge4_286_AAAACCA.json) |
| `AAAACCB` | 充（羕子、播弟） | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][459]、[《資治通鑑・晉紀十六》][2341] | [JSON](dkn_ge4_286_AAAACCB.json) |
| `AAAACCC` | 司馬播〔西陽王羕世子〕 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][447] | [JSON](dkn_ge4_286_AAAACCC.json) |
| `AAAACD` | 司馬宗 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][448] | [JSON](dkn_ge4_286_AAAACD.json) |
| `AAAACDA` | 司馬超〔南頓王宗子〕 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][448] | [JSON](dkn_ge4_286_AAAACDA.json) |
| `AAAACDB` | 司馬綽 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][448] | [JSON](dkn_ge4_286_AAAACDB.json) |
| `AAAACDC` | 司馬演 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][448] | [JSON](dkn_ge4_286_AAAACDC.json) |
| `AAAACDD` | 司馬柔之〔南頓王宗子、襲齊祀〕 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][449] | [JSON](dkn_ge4_286_AAAACDD.json) |
| `AAAACDDA` | 司馬建之〔司馬柔之子〕 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][449] | [JSON](dkn_ge4_286_AAAACDDA.json) |
| `AAAACE` | 司馬熙 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][444]、[《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][446]、[《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][459] | [JSON](dkn_ge4_286_AAAACE.json) |
| `AAAACF` | 輿妻〔亮女〕 | [《晉書・陳騫 裴秀》][328] | [JSON](dkn_ge4_286_AAAACF.json) |
| `AAAAD` | 司馬京 | [《晉書・宣五王 文六王》][335] | [JSON](dkn_ge4_286_AAAAD.json) |
| `AAAAE` | 司馬駿 | [《晉書・宣五王 文六王》][335]、[《晉書・王沈 荀顗 荀勖 馮紞》][336]、[《晉書・王渾 王濬 唐彬》][338]、[《晉書・江統 孫楚》][406] | [JSON](dkn_ge4_286_AAAAE.json) |
| `AAAAF` | 司馬肜 | [《晉書・周處 周訪》][424]、[《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][451] | [JSON](dkn_ge4_286_AAAAF.json) |
| `AAAAG` | 司馬倫 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][451] | [JSON](dkn_ge4_286_AAAAG.json) |
| `AAAAGA` | 司馬荂〔趙王倫世子〕 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][451] | [JSON](dkn_ge4_286_AAAAGA.json) |
| `AAAAGB` | 司馬虔〔趙王倫子〕 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][451] | [JSON](dkn_ge4_286_AAAAGB.json) |
| `AAAAH` | 司馬景王 | [《晉書・山濤 王戎 郭舒 樂廣》][343]、[《三國志・諸夏侯曹傳》][1483] | [JSON](dkn_ge4_286_AAAAH.json) |
| `AAAAI` | 司馬文王 | [《晉書・王沈 荀顗 荀勖 馮紞》][336] | [JSON](dkn_ge4_286_AAAAI.json) |
| `AAAAIA` | 晉武帝 | [《晉書・王沈 荀顗 荀勖 馮紞》][336] | [JSON](dkn_ge4_286_AAAAIA.json) |
| `AAAAIAA` | 襄城公主〔晉武帝女、王敦妻〕 | [《晉書・叛臣一》][678] | [JSON](dkn_ge4_286_AAAAIAA.json) |
| `AAAAIAB` | 滎陽公主〔晉武帝女〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][356] | [JSON](dkn_ge4_286_AAAAIAB.json) |
| `AAAAIAC` | 司馬瑋 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][452] | [JSON](dkn_ge4_286_AAAAIAC.json) |
| `AAAAIACA` | 司馬義〔楚王瑋子、嗣軌〕 | [《晉書・武十三王 元四王 簡文三子》][515] | [JSON](dkn_ge4_286_AAAAIACA.json) |
| `AAAAIACB` | 司馬范〔楚王瑋子、襄陽王〕 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][452]、[《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][456] | [JSON](dkn_ge4_286_AAAAIACB.json) |
| `AAAAIAD` | 乂（長沙王） | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][457] | [JSON](dkn_ge4_286_AAAAIAD.json) |
| `AAAAIADA` | 碩〔乂子〕 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][457] | [JSON](dkn_ge4_286_AAAAIADA.json) |
| `AAAAIADB` | 司馬碩〔長沙王乂嗣子〕 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][453] | [JSON](dkn_ge4_286_AAAAIADB.json) |
| `AAAAIAE` | 晉惠帝〔原稱〕 | [《晉書・王沈 荀顗 荀勖 馮紞》][336] | [JSON](dkn_ge4_286_AAAAIAE.json) |
| `AAAAIAEA` | 愍懷太子（王浚/孫慮害者） | [《晉書・愍懷太子》][380] | [JSON](dkn_ge4_286_AAAAIAEA.json) |
| `AAAAIAEAA` | 司馬虨〔字道文、追封南陽王〕 | [《晉書・愍懷太子》][380] | [JSON](dkn_ge4_286_AAAAIAEAA.json) |
| `AAAAIAEAB` | 司馬臧〔字敬文、濮陽哀王〕 | [《晉書・愍懷太子》][383] | [JSON](dkn_ge4_286_AAAAIAEAB.json) |
| `AAAAIAEAC` | 司馬尚〔字敬仁、沖太孫〕 | [《晉書・愍懷太子》][382] | [JSON](dkn_ge4_286_AAAAIAEAC.json) |
| `AAAAIAF` | 司馬熾（晉懷帝） | [《晉書・孝懷帝 孝愍帝》][262] | [JSON](dkn_ge4_286_AAAAIAF.json) |
| `AAAAIAG` | 司馬穎〔成都王〕 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][454] | [JSON](dkn_ge4_286_AAAAIAG.json) |
| `AAAAIAGA` | 司馬普〔成都王穎子、廬江王〕 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][454] | [JSON](dkn_ge4_286_AAAAIAGA.json) |
| `AAAAIAGB` | 司馬廓〔成都王穎子、中都王〕 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][454] | [JSON](dkn_ge4_286_AAAAIAGB.json) |
| `AAAAJ` | 高陵宣公主（晉宣帝第二女，杜預妻） | [《陳書・列傳第十一: 王沖 王通 袁敬》][93]、[《晉書・羊祜 杜預》][326] | [JSON](dkn_ge4_286_AAAAJ.json) |
| `AAAB` | 司馬朗 | [《晉書・高祖宣帝》][247] | [JSON](dkn_ge4_286_AAAB.json) |
| `AAAC` | 孚（安平獻王） | [《晉書・宗室》][334] | [JSON](dkn_ge4_286_AAAC.json) |
| `AAAD` | 馗（宣帝弟、權父） | [《晉書・宗室》][334] | [JSON](dkn_ge4_286_AAAD.json) |
| `AAADA` | 彭城穆王權 | [《晉書・宗室》][334] | [JSON](dkn_ge4_286_AAADA.json) |
| `AAADAA` | 彭城元王植 | [《晉書・宗室》][334] | [JSON](dkn_ge4_286_AAADAA.json) |
| `AAADAAA` | 彭城康王釋 | [《晉書・宗室》][334] | [JSON](dkn_ge4_286_AAADAAA.json) |
| `AAADAAAA` | 彭城王雄 | [《晉書・宗室》][334]、[《資治通鑑・晉紀十六》][2341] | [JSON](dkn_ge4_286_AAADAAAA.json) |
| `AAADAAAB` | 紘（釋子） | [《晉書・宗室》][334] | [JSON](dkn_ge4_286_AAADAAAB.json) |
| `AAAE` | 恂（八達之一） | [《晉書・宗室》][334] | [JSON](dkn_ge4_286_AAAE.json) |
| `AAAF` | 進（八達之一） | [《晉書・宗室》][334] | [JSON](dkn_ge4_286_AAAF.json) |
| `AAAG` | 通（八達之一） | [《晉書・宗室》][334] | [JSON](dkn_ge4_286_AAAG.json) |
| `AAAH` | 敏（八達之一） | [《晉書・宗室》][334] | [JSON](dkn_ge4_286_AAAH.json) |

</details>

<details><summary><code>dng_dw6_2qy</code> 顏無繇（弟子列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 顏無繇 | [《史記・仲尼弟子列傳》][1713] | [JSON](dng_dw6_2qy.json) |
| `A` | 顏淵 | [《史記・仲尼弟子列傳》][1713] | [JSON](dng_dw6_2qy_A.json) |

</details>

<details><summary><code>dq6_ovk_58c</code> 張釋之（張釋之馮唐列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張釋之 | [《史記・張釋之馮唐列傳》][1748] | [JSON](dq6_ovk_58c.json) |
| `A` | 張摯 | [《史記・張釋之馮唐列傳》][1748] | [JSON](dq6_ovk_58c_A.json) |

</details>

<details><summary><code>dru_jrj_5uh</code> 劉靖〔魏鎮北將軍、劉馥子〕（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉靖〔魏鎮北將軍、劉馥子〕 | [《晉書・劉弘 陶侃》][541] | [JSON](dru_jrj_5uh.json) |
| `A` | 劉弘〔荊州刺史〕 | [《晉書・劉弘 陶侃》][541] | [JSON](dru_jrj_5uh_A.json) |
| `AA` | 劉璠〔劉弘子〕 | [《晉書・劉弘 陶侃》][541] | [JSON](dru_jrj_5uh_AA.json) |

</details>

<details><summary><code>dwn_73u_zfj</code> 杜道鞠（杜京產父）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 杜道鞠（杜京產父） | [《南齊書・高逸》][1166] | [JSON](dwn_73u_zfj.json) |
| `A` | 杜京產（字景齊） | [《南齊書・高逸》][1166] | [JSON](dwn_73u_zfj_A.json) |
| `AA` | 杜栖（杜京產子） | [《南齊書・孝義》][1168] | [JSON](dwn_73u_zfj_AA.json) |

</details>

<details><summary><code>dwr_is1_jaf</code> 劉簡之（劉康祖伯父、劉道產父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉簡之（劉康祖伯父、劉道產父） | [《宋書・胡藩 劉康祖 垣護之 張興世》][2006] | [JSON](dwr_is1_jaf.json) |
| `A` | 劉道產 | [《宋書・謝晦》][1908]、[《宋書・謝晦》][1909]、[《宋書・吉翰 劉道產 杜驥 申恬》][2057] | [JSON](dwr_is1_jaf_A.json) |

</details>

<details><summary><code>dwy_q6y_ar9</code> 孟觀〔擒齊萬年〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孟觀〔擒齊萬年〕 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][466] | [JSON](dwy_q6y_ar9.json) |
| `A` | 孟平 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][466] | [JSON](dwy_q6y_ar9_A.json) |

</details>

<details><summary><code>dz2_3x3_7ke</code> 何邃〔溫嶠妻父〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 何邃〔溫嶠妻父〕 | [《世說新語・假譎》][1845] | [JSON](dz2_3x3_7ke.json) |
| `A` | 何氏〔溫嶠後妻〕 | [《晉書・溫嶠 郗鑒》][554] | [JSON](dz2_3x3_7ke_A.json) |

</details>

<details><summary><code>dzw_yu2_gto</code> 蕭隆子（蕭赤斧祖）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蕭隆子（蕭赤斧祖） | [《南齊書・蕭景先 蕭赤斧 子穎冑》][1039] | [JSON](dzw_yu2_gto.json) |
| `A` | 蕭始之（蕭赤斧父） | [《南齊書・蕭景先 蕭赤斧 子穎冑》][1039] | [JSON](dzw_yu2_gto_A.json) |
| `AA` | 蕭赤斧（齊太子詹事，南豐縣伯） | [《南齊書・蕭景先 蕭赤斧 子穎冑》][1039]、[《南齊書・武十七王》][1057] | [JSON](dzw_yu2_gto_AA.json) |

</details>

<details><summary><code>e00_pe1_zri</code> 無諸（東越列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 無諸 | [《史記・東越列傳》][1760] | [JSON](e00_pe1_zri.json) |
| `*A` | 丑 | [《史記・東越列傳》][1760] | [JSON](e00_pe1_zri_%2AA.json) |

</details>

<details><summary><code>e1z_w57_m3h</code> 滕牧（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 滕牧 | [《三國志・妃嬪傳》][1542] | [JSON](e1z_w57_m3h.json) |
| `A` | 滕氏〔孫皓皇后、滕牧女〕 | [《三國志・三嗣主傳》][1525]、[《三國志・妃嬪傳》][1542] | [JSON](e1z_w57_m3h_A.json) |

</details>

<details><summary><code>e2r_5iw_ui0</code> 劉穎之（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉穎之 | [《宋書・殷孝祖 劉勔》][2092] | [JSON](e2r_5iw_ui0.json) |
| `A` | 劉勔 | [《宋書・薛安都 沈文秀 崔道固》][2094] | [JSON](e2r_5iw_ui0_A.json) |
| `AA` | 劉繪（字士章） | [《南齊書・袁彖 孔稚珪 劉繪》][1126] | [JSON](e2r_5iw_ui0_AA.json) |
| `AAA` | 劉潛（字孝儀） | [《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][901] | [JSON](e2r_5iw_ui0_AAA.json) |
| `AAB` | 劉孝綽 | [《梁書・王僧孺 張率 劉孝綽 王筠》][881]、[《梁書・王僧孺 張率 劉孝綽 王筠》][884]、[《梁書・王僧孺 張率 劉孝綽 王筠》][883]、[《南史・王曇首》][1302]、[《南史・王曇首》][1301] | [JSON](e2r_5iw_ui0_AAB.json) |

</details>

<details><summary><code>e3f_e69_af5</code> 楊濟（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 楊濟 | [《晉書・愍懷太子》][380] | [JSON](e3f_e69_af5.json) |
| `A` | 楊毖〔楊濟子〕 | [《晉書・愍懷太子》][380] | [JSON](e3f_e69_af5_A.json) |

</details>

<details><summary><code>e6b_238_635</code> 胡烈（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 胡烈 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][410] | [JSON](e6b_238_635.json) |
| `A` | 胡淵〔胡烈子、字世元〕 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][410] | [JSON](e6b_238_635_A.json) |

</details>

<details><summary><code>e80_d84_9me</code> 索湛（8 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 索湛 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][473] | [JSON](e80_d84_9me.json) |
| `A` | 索靖 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][473] | [JSON](e80_d84_9me_A.json) |
| `AA` | 索綣 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][473] | [JSON](e80_d84_9me_AA.json) |
| `AB` | 索聿 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][473] | [JSON](e80_d84_9me_AB.json) |
| `AC` | 索鯁 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][473] | [JSON](e80_d84_9me_AC.json) |
| `AD` | 索綝 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][472] | [JSON](e80_d84_9me_AD.json) |
| `ADA` | 索石元 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][472] | [JSON](e80_d84_9me_ADA.json) |
| `AE` | 索璆 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][473] | [JSON](e80_d84_9me_AE.json) |

</details>

<details><summary><code>e8b_fms_9mk</code> 王曄之（齊文安皇后父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王曄之（齊文安皇后父） | [《南齊書・皇后》][986]、[《南齊書・皇后》][985]、[《南史・后妃上》][1202]、[《南史・后妃上》][1203] | [JSON](e8b_fms_9mk.json) |
| `A` | 王寶明（齊文安皇后） | [《南齊書・文二王 明七王》][1145]、[《南史・后妃上》][1202]、[《南史・后妃上》][1203] | [JSON](e8b_fms_9mk_A.json) |

</details>

<details><summary><code>e8h_aeo_zy8</code> 孫輔〔孫權從兄、駱統妻父〕（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫輔〔孫權從兄、駱統妻父〕 | [《三國志・宗室傳》][1549] | [JSON](e8h_aeo_zy8.json) |
| `A` | 孫氏〔孫輔女、駱統妻〕 | [《三國志・虞陸張駱陸吾朱傳》][1614] | [JSON](e8h_aeo_zy8_A.json) |
| `B` | 孫興 | [《三國志・宗室傳》][1549] | [JSON](e8h_aeo_zy8_B.json) |
| `C` | 孫昭〔孫輔子〕 | [《三國志・宗室傳》][1549] | [JSON](e8h_aeo_zy8_C.json) |
| `D` | 孫偉 | [《三國志・宗室傳》][1549] | [JSON](e8h_aeo_zy8_D.json) |
| `E` | 孫昕 | [《三國志・宗室傳》][1549] | [JSON](e8h_aeo_zy8_E.json) |

</details>

<details><summary><code>ea8_yum_lvj</code> 契（14 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 契 | [《史記・殷本紀》][1666] | [JSON](ea8_yum_lvj.json) |
| `A` | 昭明 | [《史記・殷本紀》][1666]、[《史記・三代世表》][2378] | [JSON](ea8_yum_lvj_A.json) |
| `AA` | 相土 | [《史記・殷本紀》][1666]、[《史記・三代世表》][2378] | [JSON](ea8_yum_lvj_AA.json) |
| `AAA` | 昌若 | [《史記・殷本紀》][1666]、[《史記・三代世表》][2378] | [JSON](ea8_yum_lvj_AAA.json) |
| `AAAA` | 曹圉 | [《史記・殷本紀》][1666]、[《史記・三代世表》][2378] | [JSON](ea8_yum_lvj_AAAA.json) |
| `AAAAA` | 冥（商先祖） | [《史記・殷本紀》][1666]、[《史記・三代世表》][2378] | [JSON](ea8_yum_lvj_AAAAA.json) |
| `AAAAAA` | 振（商先祖） | [《史記・殷本紀》][1666]、[《史記・三代世表》][2378] | [JSON](ea8_yum_lvj_AAAAAA.json) |
| `AAAAAAA` | 微（商先祖） | [《史記・殷本紀》][1666]、[《史記・三代世表》][2378] | [JSON](ea8_yum_lvj_AAAAAAA.json) |
| `AAAAAAAA` | 報丁 | [《史記・殷本紀》][1666]、[《史記・三代世表》][2378] | [JSON](ea8_yum_lvj_AAAAAAAA.json) |
| `AAAAAAAAA` | 報乙 | [《史記・殷本紀》][1666]、[《史記・三代世表》][2378] | [JSON](ea8_yum_lvj_AAAAAAAAA.json) |
| `AAAAAAAAAA` | 報丙 | [《史記・殷本紀》][1666]、[《史記・三代世表》][2378] | [JSON](ea8_yum_lvj_AAAAAAAAAA.json) |
| `AAAAAAAAAAA` | 主壬 | [《史記・殷本紀》][1666]、[《史記・三代世表》][2378] | [JSON](ea8_yum_lvj_AAAAAAAAAAA.json) |
| `AAAAAAAAAAAA` | 主癸 | [《史記・殷本紀》][1666]、[《史記・三代世表》][2378] | [JSON](ea8_yum_lvj_AAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAA` | 湯 | [《史記・殷本紀》][1666] | [JSON](ea8_yum_lvj_AAAAAAAAAAAAA.json) |

</details>

<details><summary><code>eaj_zin_zxy</code> 休先〔新唐陳氏序〕（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 休先〔新唐陳氏序〕 | [《陳書・列傳第八: 衡陽獻王昌 南康愍王曇朗》][79]、[《新唐書・宰相世系一下》][2241] | [JSON](eaj_zin_zxy.json) |
| `A` | 陳曇朗（南康愍王） | [《陳書・列傳第八: 衡陽獻王昌 南康愍王曇朗》][79] | [JSON](eaj_zin_zxy_A.json) |
| `AA` | 陳方泰（陳曇朗子） | [《陳書・列傳第八: 衡陽獻王昌 南康愍王曇朗》][79] | [JSON](eaj_zin_zxy_AA.json) |
| `AB` | 陳方慶（臨汝縣侯） | [《陳書・列傳第八: 衡陽獻王昌 南康愍王曇朗》][80] | [JSON](eaj_zin_zxy_AB.json) |

</details>

<details><summary><code>egx_xax_4ic</code> 蕭承之（21 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蕭承之 | [《南齊書・宗室》][1103]、[《南史・后妃上》][1183]、[《南史・后妃上》][1184] | [JSON](egx_xax_4ic.json) |
| `A` | 蕭道度 | [《南齊書・宗室》][1103] | [JSON](egx_xax_4ic_A.json) |
| `B` | 蕭道生 | [《南齊書・宗室》][1104]、[《南史・齊宗室》][1381] | [JSON](egx_xax_4ic_B.json) |
| `BA` | 蕭鳳 | [《南齊書・宗室》][1104] | [JSON](egx_xax_4ic_BA.json) |
| `BAA` | 蕭遙光 | [《南齊書・宗室》][1104] | [JSON](egx_xax_4ic_BAA.json) |
| `BAB` | 蕭遙昌（字季暉，豐城公） | [《南齊書・宗室》][1104] | [JSON](egx_xax_4ic_BAB.json) |
| `BB` | 蕭緬（字景業，安陸昭王） | [《南齊書・宗室》][1106] | [JSON](egx_xax_4ic_BB.json) |
| `BBA` | 蕭寶晊（安陸王緬子，湘東王） | [《南齊書・宗室》][1106] | [JSON](egx_xax_4ic_BBA.json) |
| `BBB` | 蕭寶覽（江陵公，後為始安王） | [《南齊書・武十七王》][1050]、[《南齊書・宗室》][1104]、[《南齊書・宗室》][1106]、[《南齊書・宗室》][1111] | [JSON](egx_xax_4ic_BBB.json) |
| `BC` | 齊明帝鸞 | [《南齊書・裴叔業 崔慧景 張欣泰》][1150] | [JSON](egx_xax_4ic_BC.json) |
| `BCA` | 蕭寶卷 | [《南齊書・裴叔業 崔慧景 張欣泰》][1150] | [JSON](egx_xax_4ic_BCA.json) |
| `BCAA` | 蕭誦（齊東昏侯皇太子） | [《建康實錄・卷十五》][234]、[《建康實錄・卷十五》][235]、[《南齊書・皇后》][973]、[《南齊書・皇后》][972]、[《南史・廢帝鬱林王　廢帝海陵恭王　高宗明皇帝　廢帝東昏侯　和帝》][1180]、[《南史・后妃上》][1185]、[《南史・后妃上》][1186]、[《資治通鑑・齊紀十》][2359] | [JSON](egx_xax_4ic_BCAA.json) |
| `BCB` | 蕭寶玄 | [《南齊書・裴叔業 崔慧景 張欣泰》][1150] | [JSON](egx_xax_4ic_BCB.json) |
| `BCC` | 蕭寶義 | [《南齊書・文二王 明七王》][1145] | [JSON](egx_xax_4ic_BCC.json) |
| `BCD` | 蕭寶夤（字智亮） | [《南齊書・文二王 明七王》][1145] | [JSON](egx_xax_4ic_BCD.json) |
| `BCE` | 蕭寶源（字智淵） | [《南齊書・文二王 明七王》][1145] | [JSON](egx_xax_4ic_BCE.json) |
| `BCF` | 齊和帝寶融（字智昭） | [《南齊書・裴叔業 崔慧景 張欣泰》][1150] | [JSON](egx_xax_4ic_BCF.json) |
| `BCG` | 山陰公主（齊明帝長女） | [《南史・后妃上》][1185]、[《南史・后妃上》][1186] | [JSON](egx_xax_4ic_BCG.json) |
| `BCH` | 蕭寶貞（桂陽王） | [《南齊書・文二王 明七王》][1145] | [JSON](egx_xax_4ic_BCH.json) |
| `BCI` | 蕭寶嵩（字智靖，晉熙王） | [《南齊書・文二王 明七王》][1145] | [JSON](egx_xax_4ic_BCI.json) |
| `BCJ` | 蕭寶攸（字智宣，邵陵王） | [《南齊書・文二王 明七王》][1145] | [JSON](egx_xax_4ic_BCJ.json) |

</details>

<details><summary><code>ei2_qej_czn</code> 公乘氏（張耳陳餘列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 公乘氏 | [《史記・張耳陳餘列傳》][1735] | [JSON](ei2_qej_czn.json) |
| `A` | 陳餘妻未名 | [《史記・張耳陳餘列傳》][1735] | [JSON](ei2_qej_czn_A.json) |

</details>

<details><summary><code>ei7_fai_lvy</code> 丑（鄭世家共公候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 丑 | [《史記・鄭世家》][1688] | [JSON](ei7_fai_lvy.json) |
| `A` | 已 | [《史記・鄭世家》][1688] | [JSON](ei7_fai_lvy_A.json) |

</details>

<details><summary><code>ej1_px0_oja</code> 沃甲（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 沃甲 | [《史記・殷本紀》][1666] | [JSON](ej1_px0_oja.json) |
| `A` | 南庚 | [《史記・殷本紀》][1666] | [JSON](ej1_px0_oja_A.json) |

</details>

<details><summary><code>ejj_vdz_hxw</code> 朱據（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 朱據 | [《三國志・虞陸張駱陸吾朱傳》][1619] | [JSON](ejj_vdz_hxw.json) |
| `A` | 朱熊〔朱據子〕 | [《三國志・諸葛滕二孫濮陽傳》][1653] | [JSON](ejj_vdz_hxw_A.json) |
| `AA` | 朱宣〔朱熊子〕 | [《三國志・虞陸張駱陸吾朱傳》][1619] | [JSON](ejj_vdz_hxw_AA.json) |
| `B` | 朱損〔朱據子〕 | [《三國志・諸葛滕二孫濮陽傳》][1653] | [JSON](ejj_vdz_hxw_B.json) |
| `C` | 朱氏〔孫休皇后、朱據女〕 | [《三國志・三嗣主傳》][1525] | [JSON](ejj_vdz_hxw_C.json) |

</details>

<details><summary><code>el7_dms_xl7</code> 羅式〔羅尚父、牂柯太守〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 羅式〔羅尚父、牂柯太守〕 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][413] | [JSON](el7_dms_xl7.json) |
| `A` | 羅尚〔王戎參軍〕 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][413] | [JSON](el7_dms_xl7_A.json) |

</details>

<details><summary><code>em3_mum_s8d</code> 朱愷之（晉右衞將軍）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 朱愷之（晉右衞將軍） | [《宋書・隱逸》][2122] | [JSON](em3_mum_s8d.json) |
| `A` | 朱濤（揚州主簿） | [《宋書・隱逸》][2122] | [JSON](em3_mum_s8d_A.json) |
| `AA` | 朱百年（會稽山陰人） | [《南齊書・武十七王》][1057]、[《宋書・隱逸》][2120]、[《宋書・隱逸》][2122]、[《宋書・隱逸》][2123] | [JSON](em3_mum_s8d_AA.json) |

</details>

<details><summary><code>eom_42c_5zd</code> 華恆〔廷尉〕（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 華恆〔廷尉〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][351] | [JSON](eom_42c_5zd.json) |
| `A` | 華俊〔華恆子〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][351] | [JSON](eom_42c_5zd_A.json) |
| `AA` | 華仰之〔大長秋〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][351] | [JSON](eom_42c_5zd_AA.json) |

</details>

<details><summary><code>epw_zt5_h5e</code> 盧洪（19 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 盧洪 | [《北史・盧玄 盧柔 盧觀 盧同 盧誕》][27]、[《魏書・盧玄》][2217] | [JSON](epw_zt5_h5e.json) |
| `A` | 盧崇 | [《北史・盧玄 盧柔 盧觀 盧同 盧誕》][27] | [JSON](epw_zt5_h5e_A.json) |
| `AA` | 盧柔 | [《周書・列傳第24 申徽 陸通 弟逞 柳敏 盧柔 唐瑾》][2327] | [JSON](epw_zt5_h5e_AA.json) |
| `AAA` | 盧愷 | [《盧甫墓誌・節錄》][137]、[《盧婉墓誌・節錄》][138]、[《隋書・列傳第21 盧愷 令狐熙 薛冑 宇文㢸 張衡 楊汪》][2162]、[《周書・列傳第24 申徽 陸通 弟逞 柳敏 盧柔 唐瑾》][2327] | [JSON](epw_zt5_h5e_AAA.json) |
| `AAAA` | 盧玄成 | [《盧婉墓誌・節錄》][138] | [JSON](epw_zt5_h5e_AAAA.json) |
| `AAAAA` | 盧元懿 | [《盧婉墓誌・節錄》][138]、[《全唐文・卷360》][1473] | [JSON](epw_zt5_h5e_AAAAA.json) |
| `AAAAAA` | 盧元哲 | [《全唐文・卷360》][1473] | [JSON](epw_zt5_h5e_AAAAAA.json) |
| `AAAAAAA` | 盧氏〔杜審言繼室〕 | [《全唐文・卷360》][1473] | [JSON](epw_zt5_h5e_AAAAAAA.json) |
| `AAAAAB` | 盧謙 | [《盧婉墓誌・節錄》][138] | [JSON](epw_zt5_h5e_AAAAAB.json) |
| `AAAAABA` | 盧婉 | [《盧婉墓誌・節錄》][138] | [JSON](epw_zt5_h5e_AAAAABA.json) |
| `AAAB` | 盧義恭 | [《盧甫墓誌・節錄》][137]、[《司馬公夫人盧氏墓誌・節錄》][143]、[《隋書・列傳第21 盧愷 令狐熙 薛冑 宇文㢸 張衡 楊汪》][2162] | [JSON](epw_zt5_h5e_AAAB.json) |
| `AAABA` | 盧少儒 | [《盧甫墓誌・節錄》][137]、[《司馬公夫人盧氏墓誌・節錄》][143] | [JSON](epw_zt5_h5e_AAABA.json) |
| `AAABAA` | 盧初慶 | [《盧甫墓誌・節錄》][137] | [JSON](epw_zt5_h5e_AAABAA.json) |
| `AAABAAA` | 盧氏〔盧甫父〕 | [《盧甫墓誌・節錄》][137] | [JSON](epw_zt5_h5e_AAABAAA.json) |
| `AAABAAAA` | 盧甫 | [《盧甫墓誌・節錄》][137] | [JSON](epw_zt5_h5e_AAABAAAA.json) |
| `AAABAAAAA` | 盧穆 | [《盧甫墓誌・節錄》][137] | [JSON](epw_zt5_h5e_AAABAAAAA.json) |
| `AAABAB` | 盧貞慶 | [《司馬公夫人盧氏墓誌・節錄》][143] | [JSON](epw_zt5_h5e_AAABAB.json) |
| `AAABABA` | 盧氏〔司馬公夫人〕 | [《司馬公夫人盧氏墓誌・節錄》][143] | [JSON](epw_zt5_h5e_AAABABA.json) |
| `B` | 盧仲義 | [《北史・盧玄 盧柔 盧觀 盧同 盧誕》][27]、[《魏書・盧玄》][2217] | [JSON](epw_zt5_h5e_B.json) |

</details>

<details><summary><code>eqx_u1r_wax</code> 鄭札〔鄭冑父、從事中郎〕（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 鄭札〔鄭冑父、從事中郎〕 | [《三國志・吳主傳》][1520] | [JSON](eqx_u1r_wax.json) |
| `A` | 鄭冑〔字敬先、沛國人〕 | [《三國志・吳主傳》][1520] | [JSON](eqx_u1r_wax_A.json) |
| `AA` | 鄭豐〔字曼季、鄭冑子〕 | [《三國志・吳主傳》][1520] | [JSON](eqx_u1r_wax_AA.json) |

</details>

<details><summary><code>ere_ume_47r</code> 吳景〔吳夫人弟〕（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 吳景〔吳夫人弟〕 | [《三國志・妃嬪傳》][1543] | [JSON](ere_ume_47r.json) |
| `A` | 吳奮 | [《三國志・妃嬪傳》][1543] | [JSON](ere_ume_47r_A.json) |
| `AA` | 吳安 | [《三國志・妃嬪傳》][1543]、[《三國志・吳主五子傳》][1624] | [JSON](ere_ume_47r_AA.json) |

</details>

<details><summary><code>esh_e0a_jrw</code> 石奮父未名（萬石張叔列傳候選）（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 石奮父未名 | [《史記・萬石張叔列傳》][1749] | [JSON](esh_e0a_jrw.json) |
| `A` | 石奮 | [《史記・萬石張叔列傳》][1749] | [JSON](esh_e0a_jrw_A.json) |
| `AA` | 建（石奮長子） | [《史記・萬石張叔列傳》][1749] | [JSON](esh_e0a_jrw_AA.json) |
| `AB` | 甲（石奮次子失名佔位） | [《史記・萬石張叔列傳》][1749] | [JSON](esh_e0a_jrw_AB.json) |
| `AC` | 乙（石奮次子失名佔位） | [《史記・萬石張叔列傳》][1749] | [JSON](esh_e0a_jrw_AC.json) |
| `AD` | 慶（石奮子） | [《史記・萬石張叔列傳》][1749] | [JSON](esh_e0a_jrw_AD.json) |
| `ADA` | 德（石慶中子） | [《史記・萬石張叔列傳》][1749] | [JSON](esh_e0a_jrw_ADA.json) |

</details>

<details><summary><code>eti_fp9_fq5</code> 張方（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張方 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][478] | [JSON](eti_fp9_fq5.json) |
| `A` | 張羆 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][478] | [JSON](eti_fp9_fq5_A.json) |

</details>

<details><summary><code>eva_gs1_9n5</code> 魏文侯（趙世家候選）（8 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 魏文侯 | [《史記・趙世家》][1689] | [JSON](eva_gs1_9n5.json) |
| `A` | 撃 | [《史記・魏世家》][1690] | [JSON](eva_gs1_9n5_A.json) |
| `AA` | 罃 | [《史記・魏世家》][1690] | [JSON](eva_gs1_9n5_AA.json) |
| `AAA` | 襄王 | [《史記・魏世家》][1690] | [JSON](eva_gs1_9n5_AAA.json) |
| `AAAA` | 哀王 | [《史記・魏世家》][1690] | [JSON](eva_gs1_9n5_AAAA.json) |
| `AAAAA` | 昭王 | [《史記・魏世家》][1690] | [JSON](eva_gs1_9n5_AAAAA.json) |
| `AAAAAA` | 安釐王 | [《史記・魏公子列傳》][1723] | [JSON](eva_gs1_9n5_AAAAAA.json) |
| `AAAAAB` | 信陵君無忌 | [《史記・魏公子列傳》][1723] | [JSON](eva_gs1_9n5_AAAAAB.json) |

</details>

<details><summary><code>evj_3wb_3l3</code> 姚信（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 姚信 | [《陳書・列傳第二十一: 江總 姚察》][109]、[《三國志・虞陸張駱陸吾朱傳》][1612]、[《三國志・陸遜傳》][1622]、[《三國志・吳主五子傳》][1627]、[《三國志・潘濬陸凱傳》][1638]、[《周書・藝術》][2331] | [JSON](evj_3wb_3l3.json) |
| `****A` | 姚郢（姚僧垣曾祖） | [《周書・藝術》][2331] | [JSON](evj_3wb_3l3_%2A%2A%2A%2AA.json) |
| `****A*A` | 姚菩提（梁高平令） | [《周書・藝術》][2331] | [JSON](evj_3wb_3l3_%2A%2A%2A%2AA%2AA.json) |
| `****A*AA` | 姚僧垣（字法衞） | [《周書・藝術》][2331] | [JSON](evj_3wb_3l3_%2A%2A%2A%2AA%2AAA.json) |
| `****A*AAA` | 姚察（字伯審） | [《陳書・列傳第二十一: 江總 姚察》][109] | [JSON](evj_3wb_3l3_%2A%2A%2A%2AA%2AAAA.json) |
| `****A*AAAA` | 姚思廉（姚察子，奉詔續成梁陳史） | [《陳書・列傳第二十一: 江總 姚察》][109] | [JSON](evj_3wb_3l3_%2A%2A%2A%2AA%2AAAAA.json) |

</details>

<details><summary><code>ex7_8jy_o48</code> 郭洪之（郭祚父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 郭洪之（郭祚父） | [《魏書・郭祚 張彝》][2225] | [JSON](ex7_8jy_o48.json) |
| `A` | 郭祚（字季祐） | [《魏書・郭祚 張彝》][2225] | [JSON](ex7_8jy_o48_A.json) |

</details>

<details><summary><code>eya_qj3_tev</code> 酈食其（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 酈食其 | [《史記・酈生陸賈列傳》][1743] | [JSON](eya_qj3_tev.json) |
| `A` | 疥（酈食其子） | [《史記・酈生陸賈列傳》][1743] | [JSON](eya_qj3_tev_A.json) |

</details>

<details><summary><code>f04_rc9_xqn</code> 太史敫（田世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 太史敫 | [《史記・田敬仲完世家》][1692] | [JSON](f04_rc9_xqn.json) |
| `A` | 君王后 | [《史記・田敬仲完世家》][1692] | [JSON](f04_rc9_xqn_A.json) |

</details>

<details><summary><code>f1g_lsv_jzc</code> 郭瑗（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 郭瑗 | [《晉書・郭璞 葛洪》][604] | [JSON](f1g_lsv_jzc.json) |
| `A` | 郭璞 | [《晉書・郭璞 葛洪》][604] | [JSON](f1g_lsv_jzc_A.json) |
| `AA` | 郭驁 | [《晉書・郭璞 葛洪》][604] | [JSON](f1g_lsv_jzc_AA.json) |

</details>

<details><summary><code>f2z_47w_81j</code> 商玄石（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 商玄石 | [《宋書・謝晦》][1908]、[《宋書・謝晦》][1909] | [JSON](f2z_47w_81j.json) |
| `A` | 商懷福 | [《宋書・謝晦》][1908]、[《宋書・謝晦》][1909] | [JSON](f2z_47w_81j_A.json) |

</details>

<details><summary><code>f41_ulg_3u1</code> 衛滿（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 衛滿 | [《史記・朝鮮列傳》][1761] | [JSON](f41_ulg_3u1.json) |
| `*A` | 右渠 | [《史記・朝鮮列傳》][1761] | [JSON](f41_ulg_3u1_%2AA.json) |
| `*AA` | 長（右渠子） | [《史記・朝鮮列傳》][1761] | [JSON](f41_ulg_3u1_%2AAA.json) |

</details>

<details><summary><code>f84_da6_42a</code> 孔愉（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孔愉 | [《晉書・孔愉 丁潭 陶回》][640] | [JSON](f84_da6_42a.json) |
| `A` | 孔誾（孔愉子、孔靖父） | [《南史・孔靖　孔琳之　殷景仁》][1361] | [JSON](f84_da6_42a_A.json) |
| `AA` | 孔靖（字季恭，晉書作靜） | [《南史・孔靖　孔琳之　殷景仁》][1361] | [JSON](f84_da6_42a_AA.json) |
| `AAA` | 孔靈運（孔琇之父） | [《南齊書・良政》][1158]、[《南齊書・良政》][1159] | [JSON](f84_da6_42a_AAA.json) |
| `AAAA` | 孔琇之（會稽山陰人，孔靈運子） | [《南齊書・良政》][1159] | [JSON](f84_da6_42a_AAAA.json) |

</details>

<details><summary><code>f89_ad1_61d</code> 王凌（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王凌 | [《三國志・王毌丘諸葛鄧鍾傳》][1509] | [JSON](f89_ad1_61d.json) |
| `A` | 王廣 | [《三國志・王毌丘諸葛鄧鍾傳》][1509] | [JSON](f89_ad1_61d_A.json) |

</details>

<details><summary><code>f8d_j5p_nop</code> 孔防叔（孔子世家候選）（14 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孔防叔 | [《史記・孔子世家》][1693] | [JSON](f8d_j5p_nop.json) |
| `A` | 伯夏 | [《史記・孔子世家》][1693] | [JSON](f8d_j5p_nop_A.json) |
| `AA` | 叔梁紇 | [《史記・孔子世家》][1693] | [JSON](f8d_j5p_nop_AA.json) |
| `AAA` | 孔子 | [《史記・孔子世家》][1693] | [JSON](f8d_j5p_nop_AAA.json) |
| `AAAA` | 鯉 | [《史記・孔子世家》][1693] | [JSON](f8d_j5p_nop_AAAA.json) |
| `AAAAA` | 伋 | [《史記・孔子世家》][1693] | [JSON](f8d_j5p_nop_AAAAA.json) |
| `AAAAAA` | 白 | [《史記・孔子世家》][1693] | [JSON](f8d_j5p_nop_AAAAAA.json) |
| `AAAAAAA` | 求 | [《史記・孔子世家》][1693] | [JSON](f8d_j5p_nop_AAAAAAA.json) |
| `AAAAAAAA` | 箕 | [《史記・孔子世家》][1693] | [JSON](f8d_j5p_nop_AAAAAAAA.json) |
| `AAAAAAAAA` | 穿 | [《史記・孔子世家》][1693] | [JSON](f8d_j5p_nop_AAAAAAAAA.json) |
| `AAAAAAAAAA` | 子慎 | [《史記・孔子世家》][1693] | [JSON](f8d_j5p_nop_AAAAAAAAAA.json) |
| `AAAAAAAAAAA` | 鮒 | [《史記・孔子世家》][1693] | [JSON](f8d_j5p_nop_AAAAAAAAAAA.json) |
| `AAAB` | 孔鯉 | [《史記・仲尼弟子列傳》][1713] | [JSON](f8d_j5p_nop_AAAB.json) |
| `AAAC` | 孔子之女 | [《史記・仲尼弟子列傳》][1713] | [JSON](f8d_j5p_nop_AAAC.json) |

</details>

<details><summary><code>f90_933_c35</code> 猗盧（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 猗盧 | [《南齊書・魏虜》][1174] | [JSON](f90_933_c35.json) |
| `A` | 日律孫 | [《晉書・王沈 荀顗 荀勖 馮紞》][336] | [JSON](f90_933_c35_A.json) |
| `B` | 利孫（齊書所稱猗盧子） | [《南齊書・魏虜》][1174] | [JSON](f90_933_c35_B.json) |

</details>

<details><summary><code>faf_5al_ikw</code> 鄭武公（老韓列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 鄭武公 | [《史記・老子韓非列傳》][1709] | [JSON](faf_5al_ikw.json) |
| `A` | 鄭武公之子 | [《史記・老子韓非列傳》][1709] | [JSON](faf_5al_ikw_A.json) |

</details>

<details><summary><code>fcu_pw8_tkw</code> 蔡興宗（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蔡興宗 | [《南齊書・王秀之 王慈 蔡約 陸慧曉 顧憲之 蕭惠基》][1113]、[《南齊書・王融 謝朓》][1123]、[《南齊書・袁彖 孔稚珪 劉繪》][1128]、[《南齊書・良政》][1159]、[《南史・謝晦　謝裕　謝方明　謝靈運》][1263]、[《南史・王曇首》][1287]、[《南史・王曇首》][1294]、[《南史・王曇首》][1293]、[《宋書・徐湛之 江湛 王僧綽》][2064]、[《宋書・徐湛之 江湛 王僧綽》][2062]、[《宋書・徐湛之 江湛 王僧綽》][2063] | [JSON](fcu_pw8_tkw.json) |
| `A` | 蔡約 | [《南齊書・王秀之 王慈 蔡約 陸慧曉 顧憲之 蕭惠基》][1113] | [JSON](fcu_pw8_tkw_A.json) |

</details>

<details><summary><code>fcu_wmz_tug</code> 梁禦（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 梁禦 | [《周書・列傳第9 梁禦 若干惠 怡峯 劉亮 王德》][2313] | [JSON](fcu_wmz_tug.json) |
| `A` | 梁睿 | [《隋書・列傳第2 李穆 梁睿》][2137] | [JSON](fcu_wmz_tug_A.json) |
| `AA` | 梁洋 | [《隋書・列傳第2 李穆 梁睿》][2137] | [JSON](fcu_wmz_tug_AA.json) |

</details>

<details><summary><code>fd3_tly_1lo</code> 沸（魯魏公）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 沸（魯魏公） | [《史記・魯周公世家》][1679] | [JSON](fd3_tly_1lo.json) |
| `A` | 擢（魯厲公） | [《史記・魯周公世家》][1679]、[《史記・三代世表》][2378] | [JSON](fd3_tly_1lo_A.json) |

</details>

<details><summary><code>fd5_0ae_506</code> 屈丐〔崔浩傳夏主〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 屈丐〔崔浩傳夏主〕 | [《宋書・朱齡石 毛脩之 傅弘之》][1961]、[《宋書・朱齡石 毛脩之 傅弘之》][1964]、[《魏書・崔浩》][2209] | [JSON](fd5_0ae_506.json) |
| `A` | 赫連璝（赫連勃勃長子，宋書作瓌） | [《宋書・朱齡石 毛脩之 傅弘之》][1961] | [JSON](fd5_0ae_506_A.json) |

</details>

<details><summary><code>fd9_3qc_637</code> 大費（秦本紀）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 大費（秦本紀） | [《史記・秦本紀》][1668] | [JSON](fd9_3qc_637.json) |
| `A` | 若木 | [《史記・秦本紀》][1668] | [JSON](fd9_3qc_637_A.json) |
| `B` | 大廉 | [《史記・秦本紀》][1668] | [JSON](fd9_3qc_637_B.json) |

</details>

<details><summary><code>fdb_6pb_gux</code> 蒯聵（太史公自序候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蒯聵 | [《史記・太史公自序》][1776] | [JSON](fdb_6pb_gux.json) |
| `***A` | 司馬卬 | [《史記・高祖本紀》][1671]、[《史記・太史公自序》][1776] | [JSON](fdb_6pb_gux_%2A%2A%2AA.json) |

</details>

<details><summary><code>fh0_oxc_05e</code> 韋旭（韋世康祖）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 韋旭（韋世康祖） | [《隋書・列傳第12 韋世康 柳機》][2151] | [JSON](fh0_oxc_05e.json) |
| `A` | 韋夐（韋世康父） | [《隋書・列傳第12 韋世康 柳機》][2151] | [JSON](fh0_oxc_05e_A.json) |
| `AA` | 韋世康（京兆杜陵） | [《隋書・列傳第12 韋世康 柳機》][2151]、[《隋書・列傳第12 韋世康 柳機》][2152] | [JSON](fh0_oxc_05e_AA.json) |
| `AB` | 韋洸（字世穆） | [《隋書・列傳第12 韋世康 柳機》][2151] | [JSON](fh0_oxc_05e_AB.json) |

</details>

<details><summary><code>fk8_hsc_b4m</code> 段威（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 段威 | [《邳國夫人段氏墓誌・節錄》][128]、[《隋書・列傳第25 崔仲方 于仲文 段文振》][2169] | [JSON](fk8_hsc_b4m.json) |
| `A` | 段文振 | [《邳國夫人段氏墓誌・節錄》][128]、[《隋書・列傳第25 崔仲方 于仲文 段文振》][2169]、[《新唐書・諸帝公主》][2252] | [JSON](fk8_hsc_b4m_A.json) |
| `AA` | 段綸 | [《邳國夫人段氏墓誌・節錄》][128]、[《文安縣主墓誌・節錄》][149]、[《新唐書・諸帝公主》][2252] | [JSON](fk8_hsc_b4m_AA.json) |
| `AAA` | 段簡璧〔邳國夫人〕 | [《邳國夫人段氏墓誌・節錄》][128] | [JSON](fk8_hsc_b4m_AAA.json) |
| `AAB` | 段儼 | [《文安縣主墓誌・節錄》][149] | [JSON](fk8_hsc_b4m_AAB.json) |

</details>

<details><summary><code>fm2_09a_e2z</code> 竇武（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 竇武 | [《後漢書・吳延史盧趙列傳》][223] | [JSON](fm2_09a_e2z.json) |
| `A` | 皇后〔竇武女，盧植傳〕 | [《後漢書・皇后紀》][211]、[《後漢書・吳延史盧趙列傳》][223] | [JSON](fm2_09a_e2z_A.json) |

</details>

<details><summary><code>fm7_rr1_se3</code> 劉輿〔劉琨兄、後為范陽王長史〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉輿〔劉琨兄、後為范陽王長史〕 | [《晉書・劉琨 祖逖》][494] | [JSON](fm7_rr1_se3.json) |
| `A` | 劉演〔劉琨兄子〕 | [《晉書・劉琨 祖逖》][493] | [JSON](fm7_rr1_se3_A.json) |

</details>

<details><summary><code>fmh_dmt_cql</code> 汲黯（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 汲黯 | [《史記・汲鄭列傳》][1766] | [JSON](fmh_dmt_cql.json) |
| `A` | 汲偃 | [《漢書・張馮汲鄭傳》][175]、[《史記・汲鄭列傳》][1766] | [JSON](fmh_dmt_cql_A.json) |

</details>

<details><summary><code>fom_gr9_c8v</code> 孫叔敖（循吏列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫叔敖 | [《史記・循吏列傳》][1765]、[《史記・滑稽列傳》][1772] | [JSON](fom_gr9_c8v.json) |
| `A` | 孫叔敖子（未名） | [《史記・滑稽列傳》][1772] | [JSON](fom_gr9_c8v_A.json) |

</details>

<details><summary><code>fqm_297_n6h</code> 畢軌父子禮（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 畢軌父子禮 | [《三國志・諸夏侯曹傳》][1483] | [JSON](fqm_297_n6h.json) |
| `A` | 畢軌 | [《三國志・諸夏侯曹傳》][1483] | [JSON](fqm_297_n6h_A.json) |
| `AA` | 畢軌子 | [《三國志・諸夏侯曹傳》][1483] | [JSON](fqm_297_n6h_AA.json) |

</details>

<details><summary><code>fr3_x62_cai</code> 河亶甲（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 河亶甲 | [《史記・殷本紀》][1666] | [JSON](fr3_x62_cai.json) |
| `A` | 祖乙 | [《史記・殷本紀》][1666] | [JSON](fr3_x62_cai_A.json) |
| `AA` | 祖辛 | [《史記・殷本紀》][1666]、[《史記・三代世表》][2378] | [JSON](fr3_x62_cai_AA.json) |
| `AAA` | 祖丁 | [《史記・殷本紀》][1666] | [JSON](fr3_x62_cai_AAA.json) |
| `AAAA` | 陽甲 | [《史記・殷本紀》][1666] | [JSON](fr3_x62_cai_AAAA.json) |

</details>

<details><summary><code>frh_ly7_3h0</code> 虞權（11 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 虞權 | [《陳書・列傳第十三: 沈炯 虞荔 馬樞》][95] | [JSON](frh_ly7_3h0.json) |
| `A` | 虞檢 | [《陳書・列傳第十三: 沈炯 虞荔 馬樞》][95]、[《舊唐書・列傳第二十二: 虞世南 李百藥 褚亮》][748] | [JSON](frh_ly7_3h0_A.json) |
| `AA` | 虞荔 | [《陳書・列傳第十三: 沈炯 虞荔 馬樞》][95] | [JSON](frh_ly7_3h0_AA.json) |
| `AAA` | 虞世南 | [《舊唐書・列傳第二十二: 虞世南 李百藥 褚亮》][748] | [JSON](frh_ly7_3h0_AAA.json) |
| `AAAA` | 虞昶 | [《舊唐書・列傳第二十二: 虞世南 李百藥 褚亮》][748] | [JSON](frh_ly7_3h0_AAAA.json) |
| `AAB` | 虞世基 | [《隋書・列傳第32 虞世基 裴蘊 裴矩》][2176] | [JSON](frh_ly7_3h0_AAB.json) |
| `AABA` | 虞肅 | [《隋書・列傳第32 虞世基 裴蘊 裴矩》][2176] | [JSON](frh_ly7_3h0_AABA.json) |
| `AABB` | 虞熙 | [《隋書・列傳第32 虞世基 裴蘊 裴矩》][2176] | [JSON](frh_ly7_3h0_AABB.json) |
| `AABC` | 虞柔 | [《隋書・列傳第32 虞世基 裴蘊 裴矩》][2176] | [JSON](frh_ly7_3h0_AABC.json) |
| `AABD` | 虞晦 | [《隋書・列傳第32 虞世基 裴蘊 裴矩》][2176] | [JSON](frh_ly7_3h0_AABD.json) |
| `AB` | 虞寄 | [《陳書・列傳第十三: 沈炯 虞荔 馬樞》][95] | [JSON](frh_ly7_3h0_AB.json) |

</details>

<details><summary><code>fs1_z3i_d4r</code> 趙遐（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 趙遐 | [《崔混墓誌・節錄》][125] | [JSON](fs1_z3i_d4r.json) |
| `A` | 趙氏（崔混妻） | [《崔混墓誌・節錄》][125] | [JSON](fs1_z3i_d4r_A.json) |

</details>

<details><summary><code>fsr_uvs_8av</code> 蔣欽（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蔣欽 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1596] | [JSON](fsr_uvs_8av.json) |
| `A` | 蔣壹 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1596] | [JSON](fsr_uvs_8av_A.json) |

</details>

<details><summary><code>fum_370_iq6</code> 結〔楊播高祖〕（28 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 結〔楊播高祖〕 | [《魏書・楊播》][2219] | [JSON](fum_370_iq6.json) |
| `A` | 珍〔楊播曾祖〕 | [《魏書・楊播》][2219]、[《魏書・楊播》][2220] | [JSON](fum_370_iq6_A.json) |
| `AA` | 真〔楊播祖〕 | [《楊舒墓誌・全文》][155]、[《魏書・楊播》][2219]、[《魏書・楊播》][2220] | [JSON](fum_370_iq6_AA.json) |
| `AAA` | 懿〔楊播父〕 | [《魏書・楊播》][2219] | [JSON](fum_370_iq6_AAA.json) |
| `AAAA` | 楊播 | [《魏書・楊播》][2219] | [JSON](fum_370_iq6_AAAA.json) |
| `AAAAA` | 侃〔楊播子，字士業〕 | [《魏書・楊播》][2219] | [JSON](fum_370_iq6_AAAAA.json) |
| `AAAAAA` | 師沖〔楊侃長子，北史作師仲〕 | [《魏書・楊播》][2219] | [JSON](fum_370_iq6_AAAAAA.json) |
| `AAAAAB` | 純陀〔楊侃嗣子〕 | [《魏書・楊播》][2219] | [JSON](fum_370_iq6_AAAAAB.json) |
| `AAAB` | 楊椿 | [《魏書・楊播》][2220] | [JSON](fum_370_iq6_AAAB.json) |
| `AAABA` | 楊昱 | [《魏書・楊播》][2220] | [JSON](fum_370_iq6_AAABA.json) |
| `AAABAA` | 孝邕〔楊昱子〕 | [《魏書・楊播》][2220] | [JSON](fum_370_iq6_AAABAA.json) |
| `AAAC` | 穎〔楊椿弟，字惠哲〕 | [《魏書・楊播》][2220] | [JSON](fum_370_iq6_AAAC.json) |
| `AAACA` | 叔良〔楊穎子〕 | [《魏書・楊播》][2220] | [JSON](fum_370_iq6_AAACA.json) |
| `AAAD` | 順〔楊穎弟，字延和〕 | [《魏書・楊播》][2220] | [JSON](fum_370_iq6_AAAD.json) |
| `AAADA` | 辯〔楊順子，字僧達〕 | [《魏書・楊播》][2220] | [JSON](fum_370_iq6_AAADA.json) |
| `AAADB` | 仲宣〔楊順子〕 | [《魏書・楊播》][2220] | [JSON](fum_370_iq6_AAADB.json) |
| `AAADBA` | 玄就〔楊仲宣子〕 | [《魏書・楊播》][2220] | [JSON](fum_370_iq6_AAADBA.json) |
| `AAADC` | 測〔楊仲宣弟〕 | [《魏書・楊播》][2220] | [JSON](fum_370_iq6_AAADC.json) |
| `AAADD` | 稚卿〔楊測弟〕 | [《魏書・楊播》][2220] | [JSON](fum_370_iq6_AAADD.json) |
| `AAAE` | 楊津〔字羅漢，本名延祚〕 | [《魏書・楊播》][2221] | [JSON](fum_370_iq6_AAAE.json) |
| `AAAEA` | 楊遁〔字山才，津長子〕 | [《魏書・楊播》][2221] | [JSON](fum_370_iq6_AAAEA.json) |
| `AAAEB` | 楊逸〔字遵道，津第二子〕 | [《魏書・楊播》][2221] | [JSON](fum_370_iq6_AAAEB.json) |
| `AAAEC` | 楊謐〔字遵智，逸弟〕 | [《魏書・楊播》][2221] | [JSON](fum_370_iq6_AAAEC.json) |
| `AAAED` | 楊遵彥〔謐弟〕 | [《北齊書・補列傳第二六 楊愔 燕子獻 宋欽道 鄭頤》][3] | [JSON](fum_370_iq6_AAAED.json) |
| `AAAF` | 楊暐〔字延季，津弟〕 | [《魏書・楊播》][2221] | [JSON](fum_370_iq6_AAAF.json) |
| `AAAFA` | 楊元讓〔暐子〕 | [《魏書・楊播》][2221] | [JSON](fum_370_iq6_AAAFA.json) |
| `AAB` | 洛州恒農簡公〔楊舒墓誌父〕 | [《楊舒墓誌・全文》][155] | [JSON](fum_370_iq6_AAB.json) |
| `AABA` | 舒〔楊昱第六叔〕 | [《楊舒墓誌・全文》][155] | [JSON](fum_370_iq6_AABA.json) |

</details>

<details><summary><code>fv1_k6x_jeu</code> 虛閭權渠單于（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 虛閭權渠單于 | [《漢書・匈奴傳》][185] | [JSON](fv1_k6x_jeu.json) |
| `A` | 呼韓邪單于（稽侯狦） | [《漢書・匈奴傳》][185] | [JSON](fv1_k6x_jeu_A.json) |

</details>

<details><summary><code>fvm_66f_0k3</code> 周緤（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 周緤 | [《史記・傅靳蒯成列傳》][1744] | [JSON](fvm_66f_0k3.json) |
| `A` | 周昌（蒯成侯之子） | [《漢書・樊酈滕灌傅靳周傳》][174]、[《史記・傅靳蒯成列傳》][1744]、[《史記・高祖功臣侯者年表》][2383] | [JSON](fvm_66f_0k3_A.json) |
| `C` | 周應 | [《漢書・樊酈滕灌傅靳周傳》][174] | [JSON](fvm_66f_0k3_C.json) |
| `CA` | 周仲居 | [《史記・高祖功臣侯者年表》][2383] | [JSON](fvm_66f_0k3_CA.json) |

</details>

<details><summary><code>g2n_d4n_mzr</code> 楊難當（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 楊難當 | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1936]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1939] | [JSON](g2n_d4n_mzr.json) |
| `A` | 虎〔楊難當第三息〕 | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1936]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1939] | [JSON](g2n_d4n_mzr_A.json) |
| `B` | 和〔楊難當子〕 | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1936]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1939] | [JSON](g2n_d4n_mzr_B.json) |

</details>

<details><summary><code>g83_41s_o52</code> 焦文珪（南安氐人，焦度祖）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 焦文珪（南安氐人，焦度祖） | [《南齊書・薛淵 戴僧靜 桓康 焦度 曹虎》][1009] | [JSON](g83_41s_o52.json) |
| `*A` | 焦度（字文續） | [《南齊書・薛淵 戴僧靜 桓康 焦度 曹虎》][1009] | [JSON](g83_41s_o52_%2AA.json) |

</details>

<details><summary><code>g9h_5ih_ug1</code> 伍奢（伍胥列傳候選）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 伍奢 | [《史記・伍子胥列傳》][1712] | [JSON](g9h_5ih_ug1.json) |
| `A` | 伍子胥 | [《史記・伍子胥列傳》][1712] | [JSON](g9h_5ih_ug1_A.json) |
| `AA` | 伍子胥之子 | [《史記・伍子胥列傳》][1712] | [JSON](g9h_5ih_ug1_AA.json) |
| `B` | 伍尚 | [《史記・伍子胥列傳》][1712] | [JSON](g9h_5ih_ug1_B.json) |

</details>

<details><summary><code>ga6_jt5_6g1</code> 圉（衛孔文子）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 圉（衛孔文子） | [《史記・衛康叔世家》][1683] | [JSON](ga6_jt5_6g1.json) |
| `A` | 悝（衛孔氏） | [《史記・衛康叔世家》][1683] | [JSON](ga6_jt5_6g1_A.json) |

</details>

<details><summary><code>gal_56b_ihz</code> 奇渥溫鐵木真（元太祖）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 奇渥溫鐵木真（元太祖） | [《元史・本紀第一: 太祖》][2289]、[《元史・本紀第二: 太宗 定宗》][2290] | [JSON](gal_56b_ihz.json) |
| `A` | 奇渥溫窩闊台（元太宗） | [《元史・本紀第二: 太宗 定宗》][2290] | [JSON](gal_56b_ihz_A.json) |
| `AA` | 奇渥溫貴由（元定宗） | [《元史・本紀第二: 太宗 定宗》][2290] | [JSON](gal_56b_ihz_AA.json) |

</details>

<details><summary><code>gcb_rf3_coi</code> 費王（晉穆侯）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 費王（晉穆侯） | [《史記・晉世家》][1685] | [JSON](gcb_rf3_coi.json) |
| `A` | 仇（晉文侯） | [《史記・晉世家》][1685] | [JSON](gcb_rf3_coi_A.json) |
| `AA` | 伯（晉昭侯） | [《史記・晉世家》][1685] | [JSON](gcb_rf3_coi_AA.json) |
| `B` | 成師（曲沃桓叔） | [《史記・晉世家》][1685] | [JSON](gcb_rf3_coi_B.json) |

</details>

<details><summary><code>gcu_93j_y97</code> 鄭遵（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 鄭遵 | [《南史・范泰　荀伯子　徐廣　鄭鮮之　裴松之　何承天》][1373] | [JSON](gcu_93j_y97.json) |
| `A` | 鄭鮮之 | [《南史・范泰　荀伯子　徐廣　鄭鮮之　裴松之　何承天》][1373] | [JSON](gcu_93j_y97_A.json) |

</details>

<details><summary><code>gde_5zz_7rg</code> 熊楊（楚先祖）（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 熊楊（楚先祖） | [《史記・楚世家》][1686] | [JSON](gde_5zz_7rg.json) |
| `A` | 熊渠（楚先祖） | [《史記・楚世家》][1686] | [JSON](gde_5zz_7rg_A.json) |
| `AA` | 康（熊渠長子句亶王） | [《史記・楚世家》][1686] | [JSON](gde_5zz_7rg_AA.json) |
| `AB` | 紅（熊渠中子鄂王） | [《史記・楚世家》][1686] | [JSON](gde_5zz_7rg_AB.json) |
| `AC` | 熊摯紅（熊渠後繼） | [《史記・楚世家》][1686] | [JSON](gde_5zz_7rg_AC.json) |
| `AD` | 執疵（越章王） | [《史記・楚世家》][1686] | [JSON](gde_5zz_7rg_AD.json) |

</details>

<details><summary><code>gdj_k53_v1x</code> 王翦（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王翦 | [《史記・白起王翦列傳》][1719] | [JSON](gdj_k53_v1x.json) |
| `*A` | 王離 | [《史記・白起王翦列傳》][1719] | [JSON](gdj_k53_v1x_%2AA.json) |
| `A` | 王賁 | [《史記・白起王翦列傳》][1719] | [JSON](gdj_k53_v1x_A.json) |

</details>

<details><summary><code>ghg_5p7_q21</code> 遂（杞釐公）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 遂（杞釐公） | [《史記・陳杞世家》][1682] | [JSON](ghg_5p7_q21.json) |
| `A` | 維（杞湣公） | [《史記・陳杞世家》][1682] | [JSON](ghg_5p7_q21_A.json) |
| `AA` | 敕（杞出公） | [《史記・陳杞世家》][1682] | [JSON](ghg_5p7_q21_AA.json) |
| `AAA` | 春（杞簡公） | [《史記・陳杞世家》][1682] | [JSON](ghg_5p7_q21_AAA.json) |

</details>

<details><summary><code>gjl_f5h_2a6</code> 劉景猷（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉景猷 | [《南齊書・皇后》][991]、[《南齊書・皇后》][992]、[《南史・后妃上》][1192]、[《南史・后妃上》][1193] | [JSON](gjl_f5h_2a6.json) |
| `A` | 劉惠端 | [《南齊書・皇后》][991]、[《南齊書・皇后》][992]、[《南史・后妃上》][1192]、[《南史・后妃上》][1193]、[《昭明文選・卷五十八》][2235]、[《昭明文選・卷五十八》][2236]、[《昭明文選・卷五十八》][2237] | [JSON](gjl_f5h_2a6_A.json) |
| `B` | 劉暄 | [《南齊書・王晏 蕭諶 蕭坦之 江祏》][1080] | [JSON](gjl_f5h_2a6_B.json) |

</details>

<details><summary><code>gm4_alk_hn7</code> 劉玄之（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉玄之 | [《南齊書・皇后》][982]、[《南齊書・皇后》][981]、[《南史・后妃上》][1194]、[《南史・后妃上》][1195] | [JSON](gm4_alk_hn7.json) |
| `A` | 劉壽之 | [《南齊書・皇后》][982]、[《南齊書・皇后》][981]、[《南史・后妃上》][1194]、[《南史・后妃上》][1195] | [JSON](gm4_alk_hn7_A.json) |
| `AA` | 劉智容 | [《南史・后妃上》][1194]、[《南史・后妃上》][1195] | [JSON](gm4_alk_hn7_AA.json) |
| `AB` | 劉興道 | [《南齊書・皇后》][982]、[《南齊書・皇后》][981] | [JSON](gm4_alk_hn7_AB.json) |
| `AC` | 劉文蔚 | [《南齊書・皇后》][982]、[《南齊書・皇后》][981] | [JSON](gm4_alk_hn7_AC.json) |
| `AD` | 劉義徽 | [《南齊書・皇后》][982]、[《南齊書・皇后》][981] | [JSON](gm4_alk_hn7_AD.json) |
| `AE` | 劉義倫 | [《南齊書・皇后》][982]、[《南齊書・皇后》][981] | [JSON](gm4_alk_hn7_AE.json) |

</details>

<details><summary><code>gn7_br7_32m</code> 伯州犁（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 伯州犁 | [《史記・吳太伯世家》][1677] | [JSON](gn7_br7_32m.json) |
| `*A` | 伯嚭 | [《史記・吳太伯世家》][1677] | [JSON](gn7_br7_32m_%2AA.json) |

</details>

<details><summary><code>goh_vpj_95z</code> 高賓（高熲父）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 高賓（高熲父） | [《隋書・列傳第6 高熲 蘇威》][2146] | [JSON](goh_vpj_95z.json) |
| `A` | 高熲（字昭玄，一名敏） | [《隋書・列傳第6 高熲 蘇威》][2146] | [JSON](goh_vpj_95z_A.json) |
| `AA` | 高德弘（高熲子） | [《資治通鑑・隋紀一》][2365] | [JSON](goh_vpj_95z_AA.json) |

</details>

<details><summary><code>gpf_jcl_85k</code> 胡隨（胡藩祖）（10 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 胡隨（胡藩祖） | [《宋書・胡藩 劉康祖 垣護之 張興世》][2000] | [JSON](gpf_jcl_85k.json) |
| `A` | 胡仲任（胡藩父） | [《宋書・胡藩 劉康祖 垣護之 張興世》][2000] | [JSON](gpf_jcl_85k_A.json) |
| `AA` | 胡藩 | [《宋書・胡藩 劉康祖 垣護之 張興世》][2000] | [JSON](gpf_jcl_85k_AA.json) |
| `AAA` | 胡隆世（胡藩子） | [《宋書・胡藩 劉康祖 垣護之 張興世》][1998]、[《宋書・胡藩 劉康祖 垣護之 張興世》][2002] | [JSON](gpf_jcl_85k_AAA.json) |
| `AAAA` | 胡乾秀（胡隆世子） | [《宋書・胡藩 劉康祖 垣護之 張興世》][1998]、[《宋書・胡藩 劉康祖 垣護之 張興世》][2003] | [JSON](gpf_jcl_85k_AAAA.json) |
| `AAB` | 胡遵世（胡藩第十四子） | [《宋書・胡藩 劉康祖 垣護之 張興世》][1998]、[《宋書・胡藩 劉康祖 垣護之 張興世》][2005] | [JSON](gpf_jcl_85k_AAB.json) |
| `AAC` | 胡誕世（胡藩第十六子） | [《宋書・胡藩 劉康祖 垣護之 張興世》][1998] | [JSON](gpf_jcl_85k_AAC.json) |
| `AAD` | 胡茂世（胡藩第十七子） | [《宋書・胡藩 劉康祖 垣護之 張興世》][1998]、[《宋書・胡藩 劉康祖 垣護之 張興世》][1999] | [JSON](gpf_jcl_85k_AAD.json) |
| `AAE` | 胡景世（誕世兄） | [《宋書・胡藩 劉康祖 垣護之 張興世》][1998]、[《宋書・胡藩 劉康祖 垣護之 張興世》][2001] | [JSON](gpf_jcl_85k_AAE.json) |
| `AAF` | 胡寶世（景世弟） | [《宋書・胡藩 劉康祖 垣護之 張興世》][1998]、[《宋書・胡藩 劉康祖 垣護之 張興世》][2001] | [JSON](gpf_jcl_85k_AAF.json) |

</details>

<details><summary><code>gqj_xdu_8rf</code> 張騫（李將軍列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張騫 | [《史記・大宛列傳》][1769] | [JSON](gqj_xdu_8rf.json) |
| `A` | 張騫子（未名） | [《史記・大宛列傳》][1769] | [JSON](gqj_xdu_8rf_A.json) |

</details>

<details><summary><code>grw_7mn_87d</code> 許弘（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 許弘 | [《舊唐書・列傳第九: 屈突通 任瓌 丘和 許紹 李襲志 姜謩》][725] | [JSON](grw_7mn_87d.json) |
| `A` | 許法光 | [《舊唐書・列傳第九: 屈突通 任瓌 丘和 許紹 李襲志 姜謩》][725]、[《新唐書・劉弘基　殷開山　劉政會　許紹　程知節　柴紹　任瑰　丘和》][2258] | [JSON](grw_7mn_87d_A.json) |
| `AA` | 許紹 | [《舊唐書・列傳第九: 屈突通 任瓌 丘和 許紹 李襲志 姜謩》][725] | [JSON](grw_7mn_87d_AA.json) |
| `AAA` | 許智仁 | [《舊唐書・列傳第九: 屈突通 任瓌 丘和 許紹 李襲志 姜謩》][725] | [JSON](grw_7mn_87d_AAA.json) |
| `AAB` | 許圉師 | [《舊唐書・列傳第九: 屈突通 任瓌 丘和 許紹 李襲志 姜謩》][725] | [JSON](grw_7mn_87d_AAB.json) |
| `AABA` | 許自然 | [《舊唐書・列傳第九: 屈突通 任瓌 丘和 許紹 李襲志 姜謩》][725] | [JSON](grw_7mn_87d_AABA.json) |

</details>

<details><summary><code>gtj_19g_u2l</code> 殷道矜（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 殷道矜 | [《南齊書・王奐 從弟繢 張沖》][1138] | [JSON](gtj_19g_u2l.json) |
| `A` | 殷恒（字昭度，殷道矜子） | [《南齊書・王奐 從弟繢 張沖》][1138] | [JSON](gtj_19g_u2l_A.json) |

</details>

<details><summary><code>gts_42q_flu</code> 睔（鄭世家成公候選）（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 睔 | [《史記・鄭世家》][1688] | [JSON](gts_42q_flu.json) |
| `A` | 惲 | [《史記・鄭世家》][1688] | [JSON](gts_42q_flu_A.json) |
| `AA` | 嘉 | [《史記・鄭世家》][1688] | [JSON](gts_42q_flu_AA.json) |
| `AAA` | 寧 | [《史記・鄭世家》][1688] | [JSON](gts_42q_flu_AAA.json) |
| `AAAA` | 蠆 | [《史記・鄭世家》][1688] | [JSON](gts_42q_flu_AAAA.json) |
| `AAAAA` | 勝 | [《史記・鄭世家》][1688] | [JSON](gts_42q_flu_AAAAA.json) |
| `AAAAAA` | 易 | [《史記・鄭世家》][1688] | [JSON](gts_42q_flu_AAAAAA.json) |

</details>

<details><summary><code>gyg_hql_qdj</code> 慕容永（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 慕容永 | [《晉書・溫嶠 郗鑒》][559] | [JSON](gyg_hql_qdj.json) |
| `A` | 慕容弘〔常山公、慕容永子〕 | [《晉書・溫嶠 郗鑒》][559]、[《資治通鑑・晉紀三十》][2350] | [JSON](gyg_hql_qdj_A.json) |

</details>

<details><summary><code>gyj_vvj_38e</code> 劉和〔琅邪國上軍將軍〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉和〔琅邪國上軍將軍〕 | [《晉書・應詹 甘卓 卞壼 劉超 鍾雅》][589] | [JSON](gyj_vvj_38e.json) |
| `A` | 劉超〔右衛將軍〕 | [《晉書・應詹 甘卓 卞壼 劉超 鍾雅》][589] | [JSON](gyj_vvj_38e_A.json) |

</details>

<details><summary><code>gz0_xuu_ont</code> 樂毅（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 樂毅 | [《史記・樂毅列傳》][1726] | [JSON](gz0_xuu_ont.json) |
| `A` | 樂閒（昌國君） | [《史記・樂毅列傳》][1726] | [JSON](gz0_xuu_ont_A.json) |

</details>

<details><summary><code>gzc_9vs_o43</code> 孟嘉〔字萬年〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孟嘉〔字萬年〕 | [《晉書・叛臣一》][679] | [JSON](gzc_9vs_o43.json) |
| `A` | 孟氏〔孟嘉第四女、陶淵明母〕 | — | [JSON](gzc_9vs_o43_A.json) |

</details>

<details><summary><code>h15_bxq_n5u</code> 周優〔周翼父〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 周優〔周翼父〕 | [《世說新語・德行》][1781] | [JSON](h15_bxq_n5u.json) |
| `A` | 周翼〔字子卿，郗鑒外甥〕 | [《世說新語・德行》][1781] | [JSON](h15_bxq_n5u_A.json) |

</details>

<details><summary><code>h1w_44g_vef</code> 張孟（魏其武安侯列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張孟 | [《史記・魏其武安列傳》][1753] | [JSON](h1w_44g_vef.json) |
| `A` | 灌夫 | [《史記・魏其武安列傳》][1753] | [JSON](h1w_44g_vef_A.json) |

</details>

<details><summary><code>h4f_d5f_vdl</code> 蟬封（大宛列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蟬封 | [《史記・大宛列傳》][1769] | [JSON](h4f_d5f_vdl.json) |
| `A` | 蟬封子（入質，未名） | [《史記・大宛列傳》][1769] | [JSON](h4f_d5f_vdl_A.json) |

</details>

<details><summary><code>h6m_t08_wbd</code> 顧向（10 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 顧向 | [《三國志・張顧諸葛步傳》][1563] | [JSON](h6m_t08_wbd.json) |
| `A` | 顧悌 | [《三國志・張顧諸葛步傳》][1563] | [JSON](h6m_t08_wbd_A.json) |
| `AA` | 顧彥〔顧悌子〕 | [《三國志・張顧諸葛步傳》][1563] | [JSON](h6m_t08_wbd_AA.json) |
| `AB` | 顧禮 | [《三國志・張顧諸葛步傳》][1563] | [JSON](h6m_t08_wbd_AB.json) |
| `AC` | 顧謙 | [《三國志・張顧諸葛步傳》][1563] | [JSON](h6m_t08_wbd_AC.json) |
| `AD` | 顧秘 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][412]、[《晉書・王舒 王廙 虞潭 顧眾 張闓》][627]、[《三國志・張顧諸葛步傳》][1563] | [JSON](h6m_t08_wbd_AD.json) |
| `ADA` | 顧衆 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][627] | [JSON](h6m_t08_wbd_ADA.json) |
| `ADAA` | 顧昌 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][627] | [JSON](h6m_t08_wbd_ADAA.json) |
| `ADAB` | 顧會 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][627] | [JSON](h6m_t08_wbd_ADAB.json) |
| `ADB` | 顧參 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][412] | [JSON](h6m_t08_wbd_ADB.json) |

</details>

<details><summary><code>h77_7g6_r43</code> 江祚〔江統父、南安太守〕（10 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 江祚〔江統父、南安太守〕 | [《晉書・江統 孫楚》][403] | [JSON](h77_7g6_r43.json) |
| `A` | 江統〔字應元〕 | [《晉書・江統 孫楚》][403] | [JSON](h77_7g6_r43_A.json) |
| `A*****A` | 江法成（奉朝請） | [《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][897]、[《南史・江子一　胡僧祐　徐文盛　陰子春　杜崱　王琳　張彪》][1428] | [JSON](h77_7g6_r43_A%2A%2A%2A%2A%2AA.json) |
| `A*****AA` | 江子一（《梁書》字元貞） | [《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][897] | [JSON](h77_7g6_r43_A%2A%2A%2A%2A%2AAA.json) |
| `A*****AB` | 江子四（江子一弟） | [《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][895]、[《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][897] | [JSON](h77_7g6_r43_A%2A%2A%2A%2A%2AAB.json) |
| `A*****AC` | 江子五（江子一弟） | [《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][897] | [JSON](h77_7g6_r43_A%2A%2A%2A%2A%2AAC.json) |
| `AA` | 江惇〔江統子、字思悛〕 | [《晉書・江統 孫楚》][402] | [JSON](h77_7g6_r43_AA.json) |
| `AB` | 江虨 | [《晉書・江統 孫楚》][401] | [JSON](h77_7g6_r43_AB.json) |
| `ABA` | 江敳〔江虨子、琅邪內史〕 | [《晉書・江統 孫楚》][401] | [JSON](h77_7g6_r43_ABA.json) |
| `ABAA` | 江恆〔江敳子、西中郎長史〕 | [《晉書・江統 孫楚》][401] | [JSON](h77_7g6_r43_ABAA.json) |

</details>

<details><summary><code>h7n_w5t_i1c</code> 曹休未名祖父（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 曹休未名祖父 | [《三國志・諸夏侯曹傳》][1482] | [JSON](h7n_w5t_i1c.json) |
| `A` | 曹休未名父 | [《三國志・諸夏侯曹傳》][1482] | [JSON](h7n_w5t_i1c_A.json) |
| `AA` | 曹休 | [《三國志・諸夏侯曹傳》][1482] | [JSON](h7n_w5t_i1c_AA.json) |
| `AAA` | 肇（曹攄祖、曹休子） | [《三國志・諸夏侯曹傳》][1482] | [JSON](h7n_w5t_i1c_AAA.json) |
| `AAA*A` | 曹顏遠 | [《晉書・良吏》][653] | [JSON](h7n_w5t_i1c_AAA%2AA.json) |
| `AAAA` | 興（肇子） | [《三國志・諸夏侯曹傳》][1482] | [JSON](h7n_w5t_i1c_AAAA.json) |
| `AAB` | 纂（肇弟） | [《三國志・諸夏侯曹傳》][1482] | [JSON](h7n_w5t_i1c_AAB.json) |

</details>

<details><summary><code>h9n_acw_xpo</code> 戴碩子（法興父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 戴碩子（法興父） | [《宋書・恩倖》][2125] | [JSON](h9n_acw_xpo.json) |
| `A` | 戴法興（會稽山陰人） | [《宋書・恩倖》][2125] | [JSON](h9n_acw_xpo_A.json) |

</details>

<details><summary><code>ha5_uxt_6zf</code> 崔靈延（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 崔靈延 | [《北史・崔光 崔亮》][29]、[《魏書・崔光》][2226] | [JSON](ha5_uxt_6zf.json) |
| `A` | 崔光 | [《北史・崔光 崔亮》][29] | [JSON](ha5_uxt_6zf_A.json) |

</details>

<details><summary><code>hcb_rd5_q8a</code> 凌操（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 凌操 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1597] | [JSON](hcb_rd5_q8a.json) |
| `A` | 凌統 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1597] | [JSON](hcb_rd5_q8a_A.json) |
| `AA` | 凌烈 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1597] | [JSON](hcb_rd5_q8a_AA.json) |
| `AB` | 凌封〔凌統子、承烈爵〕 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1597] | [JSON](hcb_rd5_q8a_AB.json) |

</details>

<details><summary><code>hi6_u7c_msf</code> 王橋〔字法生〕（18 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王橋〔字法生〕 | [《魏書・恩幸》][2229] | [JSON](hi6_u7c_msf.json) |
| `A` | 王叡〔字洛誠〕 | [《魏書・恩幸》][2229] | [JSON](hi6_u7c_msf_A.json) |
| `AA` | 王氏〔李延賓妻〕 | [《魏書・恩幸》][2229] | [JSON](hi6_u7c_msf_AA.json) |
| `AB` | 王氏〔李華妻〕 | [《魏書・恩幸》][2229] | [JSON](hi6_u7c_msf_AB.json) |
| `AC` | 王襲〔字元孫〕 | [《魏書・恩幸》][2229] | [JSON](hi6_u7c_msf_AC.json) |
| `ACA` | 王忻〔肆州刺史〕 | [《魏書・恩幸》][2229] | [JSON](hi6_u7c_msf_ACA.json) |
| `ACAA` | 王子暄〔王忻子〕 | [《魏書・恩幸》][2229] | [JSON](hi6_u7c_msf_ACAA.json) |
| `ACAB` | 王子景 | [《全唐文・卷264》][1472]、[新唐書卷72中宰相世系表（選列）][2397] | [JSON](hi6_u7c_msf_ACAB.json) |
| `ACABA` | 王元季 | [《全唐文・卷264》][1472]、[新唐書卷72中宰相世系表（選列）][2397] | [JSON](hi6_u7c_msf_ACABA.json) |
| `ACABAA` | 王有方 | [《全唐文・卷264》][1472]、[《新唐書・郭孝恪　張儉　王方翼　蘇烈　薛仁貴　程務挺　王孝傑　唐璿　張仁愿　王晙》][2278]、[新唐書卷72中宰相世系表（選列）][2397] | [JSON](hi6_u7c_msf_ACABAA.json) |
| `ACABAAA` | 王行果 | [《全唐文・卷264》][1472]、[《新唐書・郭孝恪　張儉　王方翼　蘇烈　薛仁貴　程務挺　王孝傑　唐璿　張仁愿　王晙》][2278]、[新唐書卷72中宰相世系表（選列）][2397] | [JSON](hi6_u7c_msf_ACABAAA.json) |
| `ACABAAAA` | 王晙〔滄州景城〕 | [《舊唐書・列傳第四十三: 婁師德 王孝傑 唐休璟 張仁愿 薛訥 王晙》][772]、[《舊唐書・列傳第四十三: 婁師德 王孝傑 唐休璟 張仁愿 薛訥 王晙》][773]、[《新唐書・郭孝恪　張儉　王方翼　蘇烈　薛仁貴　程務挺　王孝傑　唐璿　張仁愿　王晙》][2278] | [JSON](hi6_u7c_msf_ACABAAAA.json) |
| `ACB` | 王誕〔字永安〕 | [《魏書・恩幸》][2229] | [JSON](hi6_u7c_msf_ACB.json) |
| `ACBA` | 王希雲 | [《魏書・恩幸》][2229] | [JSON](hi6_u7c_msf_ACBA.json) |
| `ACC` | 王殖〔字永興〕 | [《魏書・恩幸》][2229] | [JSON](hi6_u7c_msf_ACC.json) |
| `ACCA` | 王祖幹 | [《魏書・恩幸》][2229] | [JSON](hi6_u7c_msf_ACCA.json) |
| `ACD` | 王永業 | [《魏書・恩幸》][2229] | [JSON](hi6_u7c_msf_ACD.json) |
| `AD` | 王椿〔字元壽〕 | [《魏書・恩幸》][2229] | [JSON](hi6_u7c_msf_AD.json) |

</details>

<details><summary><code>hn6_2su_rwh</code> 孫忠（明安國恭憲公）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫忠（明安國恭憲公） | [《明史・后妃一》][938] | [JSON](hn6_2su_rwh.json) |
| `A` | 孫氏（明孝恭章皇后） | [《明史・后妃一》][938] | [JSON](hn6_2su_rwh_A.json) |

</details>

<details><summary><code>hnf_v9o_0ps</code> 蘇稚（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蘇稚 | [《北史・周惠達 馮景 蘇綽》][37] | [JSON](hnf_v9o_0ps.json) |
| `A` | 蘇祐 | [《北史・周惠達 馮景 蘇綽》][37] | [JSON](hnf_v9o_0ps_A.json) |
| `AA` | 蘇亮 | [《北史・周惠達 馮景 蘇綽》][37] | [JSON](hnf_v9o_0ps_AA.json) |
| `AAA` | 蘇師 | [《北史・周惠達 馮景 蘇綽》][37] | [JSON](hnf_v9o_0ps_AAA.json) |

</details>

<details><summary><code>hr9_4pm_hbn</code> 蔡大寶（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蔡大寶 | [《北史・韓襃 趙肅 張軌 李彥 郭彥 梁昕 皇甫璠 辛慶之 王子直 杜杲 呂思禮 徐招 檀翥 孟信 宗懍 劉璠 柳遐》][42] | [JSON](hr9_4pm_hbn.json) |
| `A` | 蔡氏〔柳莊字思敬妻〕 | [《北史・韓襃 趙肅 張軌 李彥 郭彥 梁昕 皇甫璠 辛慶之 王子直 杜杲 呂思禮 徐招 檀翥 孟信 宗懍 劉璠 柳遐》][42] | [JSON](hr9_4pm_hbn_A.json) |

</details>

<details><summary><code>hsd_7jd_t7u</code> 迪（鍾繇父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 迪（鍾繇父） | [《後漢書・荀韓鍾陳列傳》][221] | [JSON](hsd_7jd_t7u.json) |
| `A` | 鍾繇 | [《三國志・二荀賈傳》][1485] | [JSON](hsd_7jd_t7u_A.json) |

</details>

<details><summary><code>hsg_2fk_32h</code> 范諸農（齊書所載林邑王，文款父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 范諸農（齊書所載林邑王，文款父） | [《南齊書・蠻 東南夷》][1176] | [JSON](hsg_2fk_32h.json) |
| `A` | 文款（范諸農子） | [《南齊書・蠻 東南夷》][1176] | [JSON](hsg_2fk_32h_A.json) |

</details>

<details><summary><code>hx8_hzi_iq5</code> 孫處（字季高）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫處（字季高） | [《宋書・孫處 蒯恩 劉鍾 虞丘進》][1988] | [JSON](hx8_hzi_iq5.json) |
| `A` | 孫宗世（孫處子） | [《宋書・孫處 蒯恩 劉鍾 虞丘進》][1987]、[《宋書・孫處 蒯恩 劉鍾 虞丘進》][1991] | [JSON](hx8_hzi_iq5_A.json) |
| `AA` | 孫欽公（孫宗世子） | [《宋書・孫處 蒯恩 劉鍾 虞丘進》][1987]、[《宋書・孫處 蒯恩 劉鍾 虞丘進》][1989] | [JSON](hx8_hzi_iq5_AA.json) |
| `AAA` | 孫彥祖（孫欽公子） | [《宋書・孫處 蒯恩 劉鍾 虞丘進》][1987]、[《宋書・孫處 蒯恩 劉鍾 虞丘進》][1990] | [JSON](hx8_hzi_iq5_AAA.json) |

</details>

<details><summary><code>hxn_tox_kna</code> 宗叔獻（宗靈秀父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 宗叔獻（宗靈秀父） | [《宋書・朱脩之 宗愨 王玄謨》][2072] | [JSON](hxn_tox_kna.json) |
| `A` | 宗靈秀（宋黃門侍郎） | [《宋書・朱脩之 宗愨 王玄謨》][2072] | [JSON](hxn_tox_kna_A.json) |

</details>

<details><summary><code>i1v_ajd_qr0</code> 武陵昭王曄〔齊；本傳王號暫定〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 武陵昭王曄〔齊；本傳王號暫定〕 | [《梁書・裴子野 顧協 徐摛 鮑泉》][879]、[《梁書・王亮 張稷 王瑩》][821]、[《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][837]、[《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][836]、[《南齊書・宗室》][1103]、[《南齊書・王秀之 王慈 蔡約 陸慧曉 顧憲之 蕭惠基》][1115] | [JSON](i1v_ajd_qr0.json) |
| `A` | 蕭子坦（蕭曄第三子） | [《南齊書・宗室》][1103] | [JSON](i1v_ajd_qr0_A.json) |

</details>

<details><summary><code>i30_mjq_6q8</code> 呂公（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 呂公 | [《史記・高祖本紀》][1671] | [JSON](i30_mjq_6q8.json) |
| `A` | 呂雉 | [《史記・呂后本紀》][1672] | [JSON](i30_mjq_6q8_A.json) |

</details>

<details><summary><code>i3f_9l9_g53</code> 陳平（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陳平 | [《史記・陳丞相世家》][1702] | [JSON](i3f_9l9_g53.json) |
| `**A` | 陳掌 | [《史記・陳丞相世家》][1702] | [JSON](i3f_9l9_g53_%2A%2AA.json) |
| `A` | 買 | [《史記・陳丞相世家》][1702] | [JSON](i3f_9l9_g53_A.json) |
| `AA` | 恢 | [《史記・陳丞相世家》][1702] | [JSON](i3f_9l9_g53_AA.json) |
| `AAA` | 何 | [《史記・陳丞相世家》][1702] | [JSON](i3f_9l9_g53_AAA.json) |

</details>

<details><summary><code>i57_eql_nh7</code> 朱元璋（明太祖）（36 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 朱元璋（明太祖） | [《明史・本紀第一 太祖一》][922]、[《明史・本紀第五 成祖一》][924]、[《明史・后妃一》][938]、[《明史・列傳第三 興宗孝康皇帝 睿宗興獻皇帝》][940]、[《明史・諸王一》][941]、[《明史・諸王三》][942] | [JSON](i57_eql_nh7.json) |
| `A` | 朱桱（唐定王） | [《明史・諸王三》][942]、[《明史》卷102（宗支表格選錄）][2391] | [JSON](i57_eql_nh7_A.json) |
| `AA` | 朱瓊烴（唐靖王） | [《明史・諸王三》][942] | [JSON](i57_eql_nh7_AA.json) |
| `AB` | 朱瓊炟（唐憲王） | [《明史・諸王三》][942]、[《明史》卷102（宗支表格選錄）][2391] | [JSON](i57_eql_nh7_AB.json) |
| `ABA` | 朱芝址（唐莊王） | [《明史・諸王三》][942] | [JSON](i57_eql_nh7_ABA.json) |
| `ABAA` | 朱彌鍗（唐成王） | [《明史・諸王三》][942] | [JSON](i57_eql_nh7_ABAA.json) |
| `ABAB` | 朱彌鉗（文城王） | [《明史・諸王三》][942] | [JSON](i57_eql_nh7_ABAB.json) |
| `ABABA` | 朱宇溫（唐敬王） | [《明史・諸王三》][942] | [JSON](i57_eql_nh7_ABABA.json) |
| `ABABAA` | 朱宙栐（唐順王） | [《明史・諸王三》][942] | [JSON](i57_eql_nh7_ABABAA.json) |
| `ABABAAA` | 朱碩熿（唐端王） | [《明史・諸王三》][942] | [JSON](i57_eql_nh7_ABABAAA.json) |
| `ABABAAAA` | 朱器墭（唐世子） | [《明史》卷102（宗支表格選錄）][2391] | [JSON](i57_eql_nh7_ABABAAAA.json) |
| `ABABAAAAA` | 朱聿鍵（唐王） | [《明史・諸王三》][942] | [JSON](i57_eql_nh7_ABABAAAAA.json) |
| `ABABAAAAB` | 朱聿鐭（唐王） | [《南疆繹史勘本・卷4》][945] | [JSON](i57_eql_nh7_ABABAAAAB.json) |
| `B` | 朱檀（魯荒王） | [《明史・諸王一》][941] | [JSON](i57_eql_nh7_B.json) |
| `BA` | 朱肇煇（魯靖王） | [《明史・諸王一》][941]、[《明史》卷101（宗支表格選錄）][2390] | [JSON](i57_eql_nh7_BA.json) |
| `BAA` | 朱泰堪（魯惠王） | [《明史・諸王一》][941]、[《明史》卷101（宗支表格選錄）][2390] | [JSON](i57_eql_nh7_BAA.json) |
| `BAAA` | 朱陽鑄（魯莊王） | [《明史・諸王一》][941] | [JSON](i57_eql_nh7_BAAA.json) |
| `BAAAA` | 朱當漎（魯世子） | [《明史・諸王一》][941] | [JSON](i57_eql_nh7_BAAAA.json) |
| `BAAAAA` | 朱健杙 | [《明史・諸王一》][941] | [JSON](i57_eql_nh7_BAAAAA.json) |
| `BAAAAAA` | 朱觀𤊟（魯端王） | [《明史・諸王一》][941] | [JSON](i57_eql_nh7_BAAAAAA.json) |
| `BAAAAAAA` | 朱頤坦（魯恭王） | [《明史》卷101（宗支表格選錄）][2390] | [JSON](i57_eql_nh7_BAAAAAAA.json) |
| `BAAAAAAAA` | 朱壽鏞（魯肅王） | [《皇明監國魯王壙誌・皇明監國魯王壙誌》][921]、[《明史・諸王一》][941]、[《明史》卷101（宗支表格選錄）][2390] | [JSON](i57_eql_nh7_BAAAAAAAA.json) |
| `BAAAAAAAAA` | 朱以派（魯王） | [《明史・諸王一》][941] | [JSON](i57_eql_nh7_BAAAAAAAAA.json) |
| `BAAAAAAAAB` | 朱以海（魯王） | [《皇明監國魯王壙誌・皇明監國魯王壙誌》][921] | [JSON](i57_eql_nh7_BAAAAAAAAB.json) |
| `BAAAAAAAB` | 朱壽鋐（魯憲王） | [《明史・諸王一》][941]、[《明史》卷101（宗支表格選錄）][2390] | [JSON](i57_eql_nh7_BAAAAAAAB.json) |
| `BAAAAAAAC` | 朱壽鏳（魯敬王） | [《明史・諸王一》][941]、[《明史》卷101（宗支表格選錄）][2390] | [JSON](i57_eql_nh7_BAAAAAAAC.json) |
| `C` | 朱標（明懿文太子） | [《明史・本紀第四 恭閔帝》][923]、[《明史・列傳第三 興宗孝康皇帝 睿宗興獻皇帝》][940] | [JSON](i57_eql_nh7_C.json) |
| `CA` | 朱允炆（明惠帝） | [《明史・本紀第四 恭閔帝》][923] | [JSON](i57_eql_nh7_CA.json) |
| `D` | 朱棣（明成祖） | [《明史・本紀第五 成祖一》][924]、[《明史・本紀第八 仁宗》][925]、[《明史・后妃一》][938] | [JSON](i57_eql_nh7_D.json) |
| `DA` | 朱高熾（明仁宗） | [《明史・本紀第八 仁宗》][925]、[《明史・本紀第九 宣宗》][926]、[《明史・后妃一》][938] | [JSON](i57_eql_nh7_DA.json) |
| `DAA` | 朱瞻基（明宣宗） | [《明史・后妃一》][938] | [JSON](i57_eql_nh7_DAA.json) |
| `DAAA` | 朱祁鎮（明英宗） | [《明史・本紀第十 英宗前紀》][927]、[《明史・本紀第十三 憲宗一》][929]、[《明史・后妃一》][938] | [JSON](i57_eql_nh7_DAAA.json) |
| `DAAAA` | 朱見深（明憲宗） | [《明史・本紀第十三 憲宗一》][929]、[《明史・本紀第十五 孝宗》][930] | [JSON](i57_eql_nh7_DAAAA.json) |
| `DAAAAA` | 朱祐樘（明孝宗） | [《明史・本紀第十五 孝宗》][930]、[《明史・本紀第十六 武宗》][931]、[《明史・后妃二》][939] | [JSON](i57_eql_nh7_DAAAAA.json) |
| `DAAAAAA` | 朱厚照（明武宗） | [《明史・本紀第十六 武宗》][931] | [JSON](i57_eql_nh7_DAAAAAA.json) |
| `DAAB` | 朱祁鈺（明景帝） | [《明史・本紀第十一 景帝》][928]、[《明史・后妃一》][938] | [JSON](i57_eql_nh7_DAAB.json) |

</details>

<details><summary><code>i5k_wnf_vn6</code> 華豪（華寶父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 華豪（華寶父） | [《南齊書・孝義》][1168] | [JSON](i5k_wnf_vn6.json) |
| `A` | 華寶（晉陵無錫人） | [《南齊書・孝義》][1168] | [JSON](i5k_wnf_vn6_A.json) |

</details>

<details><summary><code>i5r_vby_q00</code> 殷禮（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 殷禮 | [《三國志・張顧諸葛步傳》][1561] | [JSON](i5r_vby_q00.json) |
| `A` | 殷基 | [《三國志・張顧諸葛步傳》][1561] | [JSON](i5r_vby_q00_A.json) |
| `AA` | 殷巨 | [《三國志・張顧諸葛步傳》][1561] | [JSON](i5r_vby_q00_AA.json) |
| `AB` | 殷祐 | [《三國志・張顧諸葛步傳》][1561] | [JSON](i5r_vby_q00_AB.json) |

</details>

<details><summary><code>i7p_ylk_gna</code> 羅蒙〔羅憲父、蜀廣漢太守〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 羅蒙〔羅憲父、蜀廣漢太守〕 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][414] | [JSON](i7p_ylk_gna.json) |
| `A` | 羅憲〔字令則、守永安〕 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][414] | [JSON](i7p_ylk_gna_A.json) |

</details>

<details><summary><code>i8i_rvh_4lp</code> 燬（衛文公）（8 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 燬（衛文公） | [《史記・衛康叔世家》][1683] | [JSON](i8i_rvh_4lp.json) |
| `A` | 鄭（衛成公） | [《史記・衛康叔世家》][1683] | [JSON](i8i_rvh_4lp_A.json) |
| `AA` | 遫（衛穆公） | [《史記・衛康叔世家》][1683] | [JSON](i8i_rvh_4lp_AA.json) |
| `AAA` | 臧（衛定公） | [《史記・衛康叔世家》][1683] | [JSON](i8i_rvh_4lp_AAA.json) |
| `AAAA` | 衎（衛獻公） | [《史記・衛康叔世家》][1683] | [JSON](i8i_rvh_4lp_AAAA.json) |
| `AAAAA` | 惡（衛襄公） | [《史記・衛康叔世家》][1683] | [JSON](i8i_rvh_4lp_AAAAA.json) |
| `AAAAAA` | 元（衛靈公） | [《史記・衛康叔世家》][1683] | [JSON](i8i_rvh_4lp_AAAAAA.json) |
| `AAAAAAA` | 郢（衛子南） | [《史記・衛康叔世家》][1683] | [JSON](i8i_rvh_4lp_AAAAAAA.json) |

</details>

<details><summary><code>i9a_dz0_c47</code> 司馬植（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 司馬植 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][455] | [JSON](i9a_dz0_c47.json) |
| `A` | 司馬融〔彭城王植子、入嗣顒〕 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][455] | [JSON](i9a_dz0_c47_A.json) |

</details>

<details><summary><code>i9w_mm6_m7t</code> 顧謙（字公讓，顧覬之高祖）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 顧謙（字公讓，顧覬之高祖） | [《宋書・劉秀之 顧琛 顧覬之》][2084] | [JSON](i9w_mm6_m7t.json) |
| `*A` | 顧崇（大司農，顧覬之祖） | [《宋書・劉秀之 顧琛 顧覬之》][2084] | [JSON](i9w_mm6_m7t_%2AA.json) |
| `*AA` | 顧黃老（司徒左西掾） | [《宋書・劉秀之 顧琛 顧覬之》][2084] | [JSON](i9w_mm6_m7t_%2AAA.json) |
| `*AAA` | 顧覬之（字偉仁，山陰令） | [《南齊書・張融 周顒》][1076] | [JSON](i9w_mm6_m7t_%2AAAA.json) |

</details>

<details><summary><code>iat_7nc_mhk</code> 劉砥（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉砥 | [《晉書・劉隗 刁協 戴若思 周顗》][582] | [JSON](iat_7nc_mhk.json) |
| `A` | 劉隗 | [《晉書・叛臣一》][678] | [JSON](iat_7nc_mhk_A.json) |
| `AA` | 劉綏〔劉隗子〕 | [《晉書・劉隗 刁協 戴若思 周顗》][582] | [JSON](iat_7nc_mhk_AA.json) |

</details>

<details><summary><code>ibb_kni_gts</code> 宇文護（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 宇文護 | [《周書・列傳第7 寇洛 李弼 弟標 于謹 子寔》][2311] | [JSON](ibb_kni_gts.json) |
| `A` | 宇文氏〔新興公主〕 | [《隋書・列傳第6 高熲 蘇威》][2144]、[《隋書・列傳第6 高熲 蘇威》][2145]、[《周書・列傳第15 蘇綽》][2318] | [JSON](ibb_kni_gts_A.json) |

</details>

<details><summary><code>ibt_i7u_ykp</code> 呂蒙〔字子明〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 呂蒙〔字子明〕 | [《三國志・周瑜魯肅呂蒙傳》][1585] | [JSON](ibt_i7u_ykp.json) |
| `A` | 呂霸 | [《三國志・周瑜魯肅呂蒙傳》][1585] | [JSON](ibt_i7u_ykp_A.json) |

</details>

<details><summary><code>iby_117_6rw</code> 黃蓋（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 黃蓋 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1595] | [JSON](iby_117_6rw.json) |
| `A` | 黃柄 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1595] | [JSON](iby_117_6rw_A.json) |

</details>

<details><summary><code>icd_mkz_d9n</code> 陳宣帝頊（10 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陳宣帝頊 | [《陳書・列傳第十七: 沈君理 王瑒 陸繕》][100]、[《陳書・列傳第十七: 沈君理 王瑒 陸繕》][102] | [JSON](icd_mkz_d9n.json) |
| `A` | 陳叔寶（陳後主） | [《陳書・列傳第三十: 始興王叔陵 新安王伯固》][120] | [JSON](icd_mkz_d9n_A.json) |
| `AA` | 陳深（字承源，陳後主皇太子） | [《陳書・列傳第二十二: 世祖九王 高宗二十九王 後主諸子》][115] | [JSON](icd_mkz_d9n_AA.json) |
| `AB` | 陳胤（字承業，吳興王） | [《陳書・列傳第二十二: 世祖九王 高宗二十九王 後主諸子》][113] | [JSON](icd_mkz_d9n_AB.json) |
| `AC` | 陳莊（字承肅，會稽王） | [《陳書・列傳第二十二: 世祖九王 高宗二十九王 後主諸子》][115] | [JSON](icd_mkz_d9n_AC.json) |
| `AD` | 陳虔（字承恪，南海王） | [《陳書・列傳第二十二: 世祖九王 高宗二十九王 後主諸子》][115] | [JSON](icd_mkz_d9n_AD.json) |
| `AE` | 陳恬（字承惔，錢塘王） | [《陳書・列傳第二十二: 世祖九王 高宗二十九王 後主諸子》][115] | [JSON](icd_mkz_d9n_AE.json) |
| `B` | 陳叔陵（陳宣帝第二子，始興王） | [《陳書・列傳第三十: 始興王叔陵 新安王伯固》][120] | [JSON](icd_mkz_d9n_B.json) |
| `C` | 陳叔獻（字子恭，河東王） | [《陳書・列傳第二十二: 世祖九王 高宗二十九王 後主諸子》][110] | [JSON](icd_mkz_d9n_C.json) |
| `D` | 陳叔堅（字子成，陳宣帝第四子） | [《陳書・列傳第二十二: 世祖九王 高宗二十九王 後主諸子》][111] | [JSON](icd_mkz_d9n_D.json) |

</details>

<details><summary><code>ifp_uh1_p09</code> 杜淹（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 杜淹 | [《全唐文・卷232》][1471] | [JSON](ifp_uh1_p09.json) |
| `A` | 杜氏〔鄭氏母〕 | [《全唐文・卷232》][1471] | [JSON](ifp_uh1_p09_A.json) |

</details>

<details><summary><code>ihq_dec_98j</code> 豆盧什伐（15 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 豆盧什伐 | [《周少保幽州刺史豆盧公之碑・碑文節錄》][122] | [JSON](ihq_dec_98j.json) |
| `A` | 豆盧萇 | [《北史・豆盧寧 楊紹 王雅 韓雄 賀若敦》][39]、[《周少保幽州刺史豆盧公之碑・碑文節錄》][122]、[《大隋故通議大夫大理卿楚國公墓誌銘・節錄》][127]、[《舊唐書・列傳第四十: 王及善 杜景儉 朱敬則 楊再思 李懷遠 豆盧欽望》][771]、[《隋書・列傳第4 于義 陰壽 竇榮定 元景山 源雄 豆盧勣 賀若誼》][2141]、[《周書・列傳第11 達奚武 子震 侯莫陳順 豆盧寧 宇文貴 楊忠 王雄》][2314] | [JSON](ihq_dec_98j_A.json) |
| `AA` | 豆盧永恩 | [《周書・列傳第11 達奚武 子震 侯莫陳順 豆盧寧 宇文貴 楊忠 王雄》][2314] | [JSON](ihq_dec_98j_AA.json) |
| `AAA` | 豆盧勣 | [《隋書・列傳第4 于義 陰壽 竇榮定 元景山 源雄 豆盧勣 賀若誼》][2141] | [JSON](ihq_dec_98j_AAA.json) |
| `AAAA` | 豆盧氏〔漢王妃〕 | [《隋書・列傳第4 于義 陰壽 竇榮定 元景山 源雄 豆盧勣 賀若誼》][2141] | [JSON](ihq_dec_98j_AAAA.json) |
| `AAAB` | 豆盧賢 | [《隋書・列傳第4 于義 陰壽 竇榮定 元景山 源雄 豆盧勣 賀若誼》][2141] | [JSON](ihq_dec_98j_AAAB.json) |
| `AAAC` | 豆盧毓 | [《隋書・列傳第4 于義 陰壽 竇榮定 元景山 源雄 豆盧勣 賀若誼》][2141] | [JSON](ihq_dec_98j_AAAC.json) |
| `AAACA` | 豆盧願師 | [《隋書・列傳第4 于義 陰壽 竇榮定 元景山 源雄 豆盧勣 賀若誼》][2141] | [JSON](ihq_dec_98j_AAACA.json) |
| `AAB` | 豆盧通 | [《隋書・列傳第4 于義 陰壽 竇榮定 元景山 源雄 豆盧勣 賀若誼》][2141] | [JSON](ihq_dec_98j_AAB.json) |
| `AABA` | 豆盧寬 | [《舊唐書・列傳第四十: 王及善 杜景儉 朱敬則 楊再思 李懷遠 豆盧欽望》][771] | [JSON](ihq_dec_98j_AABA.json) |
| `AABAA` | 豆盧仁業 | [《舊唐書・列傳第四十: 王及善 杜景儉 朱敬則 楊再思 李懷遠 豆盧欽望》][771] | [JSON](ihq_dec_98j_AABAA.json) |
| `AABAAA` | 豆盧欽望 | [《舊唐書・列傳第四十: 王及善 杜景儉 朱敬則 楊再思 李懷遠 豆盧欽望》][771]、[《新唐書・崔融　徐彥伯　蘇味道　豆盧欽望》][2279] | [JSON](ihq_dec_98j_AABAAA.json) |
| `AABAB` | 豆盧懷讓 | [《舊唐書・列傳第四十: 王及善 杜景儉 朱敬則 楊再思 李懷遠 豆盧欽望》][771]、[《新唐書・諸帝公主》][2252] | [JSON](ihq_dec_98j_AABAB.json) |
| `AB` | 豆盧寧 | [《北史・豆盧寧 楊紹 王雅 韓雄 賀若敦》][39] | [JSON](ihq_dec_98j_AB.json) |
| `ABA` | 豆盧讚 | [《周書・列傳第11 達奚武 子震 侯莫陳順 豆盧寧 宇文貴 楊忠 王雄》][2314] | [JSON](ihq_dec_98j_ABA.json) |

</details>

<details><summary><code>iij_zqi_k5l</code> 齊平公（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 齊平公 | [《史記・齊太公世家》][1678] | [JSON](iij_zqi_k5l.json) |
| `A` | 積（齊宣公） | [《史記・齊太公世家》][1678] | [JSON](iij_zqi_k5l_A.json) |
| `AA` | 貸（齊康公） | [《史記・齊太公世家》][1678] | [JSON](iij_zqi_k5l_AA.json) |

</details>

<details><summary><code>ijh_3fs_6u2</code> 豫章王嶷（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 豫章王嶷 | [《南齊書・高逸》][1166] | [JSON](ijh_3fs_6u2.json) |
| `A` | 蕭子恪（齊豫章王嶷第二子） | [《梁書・蕭子恪 弟子範 子顯 子雲》][888]、[《南齊書・武十七王》][1050] | [JSON](ijh_3fs_6u2_A.json) |
| `B` | 蕭子範（梁書卷七作子范，字景則） | [《梁書・蕭子恪 弟子範 子顯 子雲》][888] | [JSON](ijh_3fs_6u2_B.json) |

</details>

<details><summary><code>imo_djf_mce</code> 桓公（考王弟）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 桓公（考王弟） | [《史記・周本紀》][1667] | [JSON](imo_djf_mce.json) |
| `A` | 威公（西周） | [《史記・周本紀》][1667] | [JSON](imo_djf_mce_A.json) |
| `AA` | 惠公（西周） | [《史記・周本紀》][1667] | [JSON](imo_djf_mce_AA.json) |
| `AAA` | 東周惠公 | [《史記・周本紀》][1667] | [JSON](imo_djf_mce_AAA.json) |

</details>

<details><summary><code>inr_w1g_bu5</code> 子襄（孔子世家候選）（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 子襄 | [《史記・孔子世家》][1693] | [JSON](inr_w1g_bu5.json) |
| `A` | 忠 | [《史記・孔子世家》][1693] | [JSON](inr_w1g_bu5_A.json) |
| `AA` | 武 | [《史記・孔子世家》][1693] | [JSON](inr_w1g_bu5_AA.json) |
| `AAA` | 延年 | [《史記・孔子世家》][1693] | [JSON](inr_w1g_bu5_AAA.json) |
| `AAB` | 安國 | [《史記・孔子世家》][1693] | [JSON](inr_w1g_bu5_AAB.json) |
| `AABA` | 卬 | [《史記・孔子世家》][1693] | [JSON](inr_w1g_bu5_AABA.json) |
| `AABAA` | 驩 | [《史記・孔子世家》][1693] | [JSON](inr_w1g_bu5_AABAA.json) |

</details>

<details><summary><code>iop_qvt_un3</code> 庚丁（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 庚丁 | [《史記・殷本紀》][1666] | [JSON](iop_qvt_un3.json) |
| `A` | 武乙 | [《史記・殷本紀》][1666] | [JSON](iop_qvt_un3_A.json) |
| `AA` | 太丁（武乙子） | [《史記・殷本紀》][1666] | [JSON](iop_qvt_un3_AA.json) |
| `AAA` | 帝乙 | [《史記・殷本紀》][1666] | [JSON](iop_qvt_un3_AAA.json) |
| `AAAA` | 微子啓 | [《史記・宋微子世家》][1684] | [JSON](iop_qvt_un3_AAAA.json) |
| `AAAB` | 紂 | [《史記・殷本紀》][1666] | [JSON](iop_qvt_un3_AAAB.json) |
| `AAABA` | 武庚 | [《史記・衛康叔世家》][1683] | [JSON](iop_qvt_un3_AAABA.json) |

</details>

<details><summary><code>iqs_91w_s5e</code> 少典（25 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 少典 | [《史記・五帝本紀》][1664] | [JSON](iqs_91w_s5e.json) |
| `A` | 黃帝 | [《史記・孝武本紀》][1675] | [JSON](iqs_91w_s5e_A.json) |
| `AA` | 玄囂 | [《史記・三代世表》][2378] | [JSON](iqs_91w_s5e_AA.json) |
| `AAA` | 蟜極 | [《史記・三代世表》][2378] | [JSON](iqs_91w_s5e_AAA.json) |
| `AAAA` | 帝嚳 | [《史記・五帝本紀》][1664] | [JSON](iqs_91w_s5e_AAAA.json) |
| `AAAAA` | 帝摯 | [《史記・五帝本紀》][1664] | [JSON](iqs_91w_s5e_AAAAA.json) |
| `AAAAB` | 堯 | [《史記・五帝本紀》][1664] | [JSON](iqs_91w_s5e_AAAAB.json) |
| `AAAABA` | 丹朱 | [《史記・五帝本紀》][1664] | [JSON](iqs_91w_s5e_AAAABA.json) |
| `AB` | 昌意 | [《史記・三代世表》][2378] | [JSON](iqs_91w_s5e_AB.json) |
| `ABA` | 顓頊 | [《史記・五帝本紀》][1664] | [JSON](iqs_91w_s5e_ABA.json) |
| `ABAA` | 稱（顓頊子楚篇祖系） | [《史記・楚世家》][1686] | [JSON](iqs_91w_s5e_ABAA.json) |
| `ABAAA` | 巻章（楚篇祖系） | [《史記・楚世家》][1686] | [JSON](iqs_91w_s5e_ABAAA.json) |
| `ABAAAA` | 重黎（楚篇祖系） | [《史記・楚世家》][1686] | [JSON](iqs_91w_s5e_ABAAAA.json) |
| `ABAB` | 鯀 | [《史記・夏本紀》][1665] | [JSON](iqs_91w_s5e_ABAB.json) |
| `ABABA` | 禹 | [《史記・夏本紀》][1665] | [JSON](iqs_91w_s5e_ABABA.json) |
| `ABABAA` | 啓 | [《史記・夏本紀》][1665] | [JSON](iqs_91w_s5e_ABABAA.json) |
| `ABABAAA` | 太康 | [《史記・夏本紀》][1665] | [JSON](iqs_91w_s5e_ABABAAA.json) |
| `ABAC` | 窮蟬 | [《史記・五帝本紀》][1664] | [JSON](iqs_91w_s5e_ABAC.json) |
| `ABACA` | 敬康 | [《史記・五帝本紀》][1664]、[《史記・三代世表》][2378] | [JSON](iqs_91w_s5e_ABACA.json) |
| `ABACAA` | 句望 | [《史記・五帝本紀》][1664]、[《史記・三代世表》][2378] | [JSON](iqs_91w_s5e_ABACAA.json) |
| `ABACAAA` | 橋牛 | [《史記・五帝本紀》][1664]、[《史記・三代世表》][2378] | [JSON](iqs_91w_s5e_ABACAAA.json) |
| `ABACAAAA` | 瞽叟 | [《史記・五帝本紀》][1664] | [JSON](iqs_91w_s5e_ABACAAAA.json) |
| `ABACAAAAA` | 象 | [《史記・五帝本紀》][1664] | [JSON](iqs_91w_s5e_ABACAAAAA.json) |
| `ABACAAAAB` | 舜 | [《史記・五帝本紀》][1664] | [JSON](iqs_91w_s5e_ABACAAAAB.json) |
| `ABACAAAABA` | 商均 | [《史記・五帝本紀》][1664]、[《史記・夏本紀》][1665] | [JSON](iqs_91w_s5e_ABACAAAABA.json) |

</details>

<details><summary><code>isp_zt5_brn</code> 葉赫那拉惠征（三等承恩端恪公）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 葉赫那拉惠征（三等承恩端恪公） | [《清史稿・卷214》][1458] | [JSON](isp_zt5_brn.json) |
| `A` | 葉赫那拉氏（清孝欽顯皇后） | [《清史稿・卷214》][1458] | [JSON](isp_zt5_brn_A.json) |

</details>

<details><summary><code>itp_cr4_7pm</code> 沈法深（沈妙容父）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 沈法深（沈妙容父） | [《陳書・皇后》][66]、[《陳書・皇后》][69]、[《南史・后妃下》][1223] | [JSON](itp_cr4_7pm.json) |
| `A` | 沈妙容（陳文帝皇后） | [《陳書・皇后》][66]、[《陳書・皇后》][69]、[《陳書・列傳第二十二: 世祖九王 高宗二十九王 後主諸子》][112]、[《南史・后妃下》][1223] | [JSON](itp_cr4_7pm_A.json) |
| `B` | 沈欽（沈妙容兄） | [《陳書・皇后》][66]、[《南史・后妃下》][1223] | [JSON](itp_cr4_7pm_B.json) |
| `BA` | 沈觀（沈欽子） | [《陳書・皇后》][66]、[《陳書・皇后》][69]、[《南史・后妃下》][1223] | [JSON](itp_cr4_7pm_BA.json) |

</details>

<details><summary><code>iuc_mqu_3jm</code> 周魴（9 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 周魴 | [《三國志・賀全呂周鍾離傳》][1636] | [JSON](iuc_mqu_3jm.json) |
| `A` | 周處〔字子隱，周魴子〕 | [《晉書・周處 周訪》][424] | [JSON](iuc_mqu_3jm_A.json) |
| `AA` | 周劄〔字宣季〕 | [《晉書・周處 周訪》][436] | [JSON](iuc_mqu_3jm_AA.json) |
| `AAA` | 周澹〔周劄長子〕 | [《晉書・周處 周訪》][425] | [JSON](iuc_mqu_3jm_AAA.json) |
| `AAB` | 周稚〔周劄次子〕 | [《晉書・周處 周訪》][425] | [JSON](iuc_mqu_3jm_AAB.json) |
| `AB` | 周玘 | [《晉書・周處 周訪》][430] | [JSON](iuc_mqu_3jm_AB.json) |
| `ABA` | 周勰〔周玘子、字彥和〕 | [《晉書・周處 周訪》][433] | [JSON](iuc_mqu_3jm_ABA.json) |
| `AC` | 周靖〔周處子、早卒〕 | [《晉書・周處 周訪》][424] | [JSON](iuc_mqu_3jm_AC.json) |
| `ACA` | 周懋〔周靖子、晉陵太守〕 | [《晉書・周處 周訪》][436] | [JSON](iuc_mqu_3jm_ACA.json) |

</details>

<details><summary><code>iuq_5o2_wum</code> 江逌（江秉之祖，晉太常）（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 江逌（江秉之祖，晉太常） | [《宋書・良吏》][2102] | [JSON](iuq_5o2_wum.json) |
| `A` | 江纂（給事中，江秉之父） | [《宋書・良吏》][2102] | [JSON](iuq_5o2_wum_A.json) |
| `AA` | 江秉之（字玄叔） | [《宋書・良吏》][2102] | [JSON](iuq_5o2_wum_AA.json) |
| `AAA` | 江徽（江秉之子，吳令） | [《宋書・良吏》][2103] | [JSON](iuq_5o2_wum_AAA.json) |
| `AAAA` | 江謐（字令和，江徽子） | [《南齊書・江謐 荀伯玉》][1010] | [JSON](iuq_5o2_wum_AAAA.json) |

</details>

<details><summary><code>iwk_2cq_3ar</code> 夏侯莊〔夏侯湛父、淮南太守〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 夏侯莊〔夏侯湛父、淮南太守〕 | [《晉書・夏侯湛 潘岳 張載》][396] | [JSON](iwk_2cq_3ar.json) |
| `A` | 夏侯湛 | [《晉書・夏侯湛 潘岳 張載》][396] | [JSON](iwk_2cq_3ar_A.json) |

</details>

<details><summary><code>ixk_6fg_v6f</code> 竇后父（外戚世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 竇后父 | [《史記・外戚世家》][1695] | [JSON](ixk_6fg_v6f.json) |
| `A` | 竇太后（孝文帝皇后） | [《史記・梁孝王世家》][1704] | [JSON](ixk_6fg_v6f_A.json) |

</details>

<details><summary><code>j32_wtj_khz</code> 袁盎父未名（袁盎鼂錯列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 袁盎父未名 | [《史記・袁盎鼂錯列傳》][1747] | [JSON](j32_wtj_khz.json) |
| `A` | 袁盎 | [《史記・袁盎鼂錯列傳》][1747] | [JSON](j32_wtj_khz_A.json) |

</details>

<details><summary><code>j35_tp4_0x8</code> 謝渠伯（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 謝渠伯 | [《宋史・后妃下》][1872] | [JSON](j35_tp4_0x8.json) |
| `A` | 謝道清（宋壽和聖福皇太后） | [《宋史・后妃下》][1872] | [JSON](j35_tp4_0x8_A.json) |

</details>

<details><summary><code>j6f_ufq_av2</code> 沈瑀（字伯瑜）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 沈瑀（字伯瑜） | [《陳書・列傳第十三: 沈炯 虞荔 馬樞》][96] | [JSON](j6f_ufq_av2.json) |
| `A` | 沈續（王府記室參軍） | [《陳書・列傳第十三: 沈炯 虞荔 馬樞》][96] | [JSON](j6f_ufq_av2_A.json) |
| `AA` | 沈炯（字禮明） | [《陳書・列傳第十三: 沈炯 虞荔 馬樞》][96]、[《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][895] | [JSON](j6f_ufq_av2_AA.json) |

</details>

<details><summary><code>j8u_2q7_0db</code> 段偃師（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 段偃師 | [《舊唐書・列傳第十八: 尉遲敬德 秦叔寶 程知節 段志玄 張公謹》][739] | [JSON](j8u_2q7_0db.json) |
| `A` | 段志玄 | [《舊唐書・列傳第十八: 尉遲敬德 秦叔寶 程知節 段志玄 張公謹》][739] | [JSON](j8u_2q7_0db_A.json) |
| `AA` | 段瓚 | [《舊唐書・列傳第十八: 尉遲敬德 秦叔寶 程知節 段志玄 張公謹》][739] | [JSON](j8u_2q7_0db_AA.json) |
| `AAA` | 段懷簡 | [《舊唐書・列傳第十八: 尉遲敬德 秦叔寶 程知節 段志玄 張公謹》][739] | [JSON](j8u_2q7_0db_AAA.json) |

</details>

<details><summary><code>j9n_viq_5o8</code> 九侯（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 九侯 | [《史記・殷本紀》][1666]、[《史記・魯仲連鄒陽列傳》][1729] | [JSON](j9n_viq_5o8.json) |
| `A` | 九侯之女 | [《史記・殷本紀》][1666] | [JSON](j9n_viq_5o8_A.json) |

</details>

<details><summary><code>jai_n7f_2lj</code> 扃（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 扃 | [《史記・夏本紀》][1665] | [JSON](jai_n7f_2lj.json) |
| `A` | 廑 | [《史記・夏本紀》][1665] | [JSON](jai_n7f_2lj_A.json) |

</details>

<details><summary><code>jc5_7wi_qy7</code> 蕭濬（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蕭濬 | [《蕭處仁墓誌・節錄》][152] | [JSON](jc5_7wi_qy7.json) |
| `A` | 蕭元 | [《蕭處仁墓誌・節錄》][152] | [JSON](jc5_7wi_qy7_A.json) |
| `AA` | 蕭符 | [《蕭處仁墓誌・節錄》][152] | [JSON](jc5_7wi_qy7_AA.json) |
| `AAA` | 蕭處仁 | [《蕭處仁墓誌・節錄》][152] | [JSON](jc5_7wi_qy7_AAA.json) |
| `AAAA` | 蕭守勳 | [《蕭處仁墓誌・節錄》][152] | [JSON](jc5_7wi_qy7_AAAA.json) |
| `AAAB` | 蕭守彬 | [《蕭處仁墓誌・節錄》][152] | [JSON](jc5_7wi_qy7_AAAB.json) |
| `AAAC` | 蕭氏〔康懷正妻〕 | [《蕭處仁墓誌・節錄》][152] | [JSON](jc5_7wi_qy7_AAAC.json) |

</details>

<details><summary><code>jg1_ag9_033</code> 老子（孔子世家候選）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 老子 | [《史記・老子韓非列傳》][1709] | [JSON](jg1_ag9_033.json) |
| `A` | 宗 | [《史記・老子韓非列傳》][1709] | [JSON](jg1_ag9_033_A.json) |
| `AA` | 注 | [《史記・老子韓非列傳》][1709] | [JSON](jg1_ag9_033_AA.json) |
| `AAA` | 宮 | [《史記・老子韓非列傳》][1709] | [JSON](jg1_ag9_033_AAA.json) |

</details>

<details><summary><code>jgo_o5m_l1f</code> 劉秉（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉秉 | [《南齊書・王秀之 王慈 蔡約 陸慧曉 顧憲之 蕭惠基》][1119] | [JSON](jgo_o5m_l1f.json) |
| `A` | 劉秉女（王慈妻） | [《南齊書・王秀之 王慈 蔡約 陸慧曉 顧憲之 蕭惠基》][1117] | [JSON](jgo_o5m_l1f_A.json) |

</details>

<details><summary><code>jhj_lss_ks5</code> 顧徽（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 顧徽 | [《三國志・張顧諸葛步傳》][1563] | [JSON](jhj_lss_ks5.json) |
| `A` | 顧裕〔字季則〕 | [《三國志・張顧諸葛步傳》][1563] | [JSON](jhj_lss_ks5_A.json) |

</details>

<details><summary><code>jjl_irg_zke</code> 盧綰父未名（韓信盧綰列傳候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 盧綰父未名 | [《史記・韓信盧綰列傳》][1739] | [JSON](jjl_irg_zke.json) |
| `A` | 盧綰 | [《史記・韓信盧綰列傳》][1739] | [JSON](jjl_irg_zke_A.json) |
| `A*A` | 盧他之 | [《史記・韓信盧綰列傳》][1739] | [JSON](jjl_irg_zke_A%2AA.json) |

</details>

<details><summary><code>jo4_4bf_0ra</code> 劉澤（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉澤 | [《史記・荊燕世家》][1697] | [JSON](jo4_4bf_0ra.json) |
| `A` | 嘉（燕康王） | [《史記・荊燕世家》][1697] | [JSON](jo4_4bf_0ra_A.json) |
| `AA` | 定國 | [《史記・荊燕世家》][1697] | [JSON](jo4_4bf_0ra_AA.json) |
| `AAA` | 定國所生男（荊燕世家未名者） | [《史記・荊燕世家》][1697] | [JSON](jo4_4bf_0ra_AAA.json) |
| `AB` | 田蚡夫人（燕康王女，未名） | [《史記・魏其武安列傳》][1753] | [JSON](jo4_4bf_0ra_AB.json) |

</details>

<details><summary><code>jqx_jns_jae</code> 虞豫（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 虞豫 | [《晉書・后妃下》][324] | [JSON](jqx_jns_jae.json) |
| `A` | 虞孟母 | [《晉書・后妃下》][324] | [JSON](jqx_jns_jae_A.json) |

</details>

<details><summary><code>jqy_1fv_u7v</code> 后稷（40 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 后稷 | [《史記・周本紀》][1667] | [JSON](jqy_1fv_u7v.json) |
| `A` | 不窋 | [《史記・周本紀》][1667] | [JSON](jqy_1fv_u7v_A.json) |
| `AA` | 鞠 | [《史記・周本紀》][1667]、[《史記・三代世表》][2378] | [JSON](jqy_1fv_u7v_AA.json) |
| `AAA` | 公劉 | [《史記・周本紀》][1667] | [JSON](jqy_1fv_u7v_AAA.json) |
| `AAAA` | 慶節 | [《史記・周本紀》][1667]、[《史記・三代世表》][2378] | [JSON](jqy_1fv_u7v_AAAA.json) |
| `AAAAA` | 皇仆 | [《史記・周本紀》][1667]、[《史記・三代世表》][2378] | [JSON](jqy_1fv_u7v_AAAAA.json) |
| `AAAAAA` | 差弗 | [《史記・周本紀》][1667]、[《史記・三代世表》][2378] | [JSON](jqy_1fv_u7v_AAAAAA.json) |
| `AAAAAAA` | 毀隃 | [《史記・周本紀》][1667]、[《史記・三代世表》][2378] | [JSON](jqy_1fv_u7v_AAAAAAA.json) |
| `AAAAAAAA` | 公非 | [《史記・周本紀》][1667]、[《史記・三代世表》][2378] | [JSON](jqy_1fv_u7v_AAAAAAAA.json) |
| `AAAAAAAAA` | 高圉 | [《史記・周本紀》][1667]、[《史記・三代世表》][2378] | [JSON](jqy_1fv_u7v_AAAAAAAAA.json) |
| `AAAAAAAAAA` | 亞圉 | [《史記・周本紀》][1667]、[《史記・三代世表》][2378] | [JSON](jqy_1fv_u7v_AAAAAAAAAA.json) |
| `AAAAAAAAAAA` | 公叔祖類 | [《史記・周本紀》][1667]、[《史記・三代世表》][2378] | [JSON](jqy_1fv_u7v_AAAAAAAAAAA.json) |
| `AAAAAAAAAAAA` | 古公亶父 | [《史記・周本紀》][1667] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAA` | 仲雍 | [《史記・吳太伯世家》][1677] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAA` | 季簡 | [《史記・吳太伯世家》][1677] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAA` | 叔達 | [《史記・吳太伯世家》][1677] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAA` | 周章（吳君） | [《史記・吳太伯世家》][1677] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAA` | 熊遂 | [《史記・吳太伯世家》][1677] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAA` | 柯相 | [《史記・吳太伯世家》][1677] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAA` | 彊鳩夷 | [《史記・吳太伯世家》][1677] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAA` | 餘橋疑吾 | [《史記・吳太伯世家》][1677] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAA` | 柯盧 | [《史記・吳太伯世家》][1677] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAAA` | 周繇 | [《史記・吳太伯世家》][1677] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAAAA` | 屈羽 | [《史記・吳太伯世家》][1677] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAA` | 夷吾（吳君） | [《史記・吳太伯世家》][1677] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAAA` | 禽處 | [《史記・吳太伯世家》][1677] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAAAA` | 轉（吳君） | [《史記・吳太伯世家》][1677] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAAAAA` | 頗髙 | [《史記・吳太伯世家》][1677] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAAAAAA` | 句卑 | [《史記・吳太伯世家》][1677] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAAAAAAA` | 去齊 | [《史記・吳太伯世家》][1677] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAAAAAAAA` | 壽夢 | [《史記・吳太伯世家》][1677] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA` | 諸樊 | [《史記・吳太伯世家》][1677] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA` | 闔閭 | [《史記・吳太伯世家》][1677] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA` | 夫差 | [《史記・越王勾踐世家》][1687] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB` | 餘祭 | [《史記・吳太伯世家》][1677] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAC` | 餘眛 | [《史記・吳太伯世家》][1677] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAC.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA` | 僚（吳王） | [《史記・吳太伯世家》][1677] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA.json) |
| `AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD` | 季札 | [《史記・吳太伯世家》][1677] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD.json) |
| `AAAAAAAAAAAAB` | 太伯 | [《史記・吳太伯世家》][1677] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAB.json) |
| `AAAAAAAAAAAAC` | 虞仲 | [《史記・周本紀》][1667] | [JSON](jqy_1fv_u7v_AAAAAAAAAAAAC.json) |

</details>

<details><summary><code>jr4_rog_dnq</code> 孫纂〔孫楚子、孫統與孫綽父〕（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫纂〔孫楚子、孫統與孫綽父〕 | [《晉書・江統 孫楚》][406] | [JSON](jr4_rog_dnq.json) |
| `A` | 孫綽 | [《晉書・江統 孫楚》][407] | [JSON](jr4_rog_dnq_A.json) |
| `AA` | 孫嗣〔孫綽子、中軍參軍〕 | [《晉書・江統 孫楚》][407] | [JSON](jr4_rog_dnq_AA.json) |
| `B` | 孫統〔字承公、餘姚令〕 | [《晉書・江統 孫楚》][408] | [JSON](jr4_rog_dnq_B.json) |
| `BA` | 孫騰〔孫統子、廷尉〕 | [《晉書・江統 孫楚》][408] | [JSON](jr4_rog_dnq_BA.json) |

</details>

<details><summary><code>jru_oiq_x0q</code> 楚成王（鄭世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 楚成王 | [《史記・鄭世家》][1688] | [JSON](jru_oiq_x0q.json) |
| `A` | 商臣 | [《史記・鄭世家》][1688] | [JSON](jru_oiq_x0q_A.json) |

</details>

<details><summary><code>jss_82r_1ct</code> 陸萬載（陸慧曉祖，侍中）（11 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陸萬載（陸慧曉祖，侍中） | [《南齊書・王秀之 王慈 蔡約 陸慧曉 顧憲之 蕭惠基》][1115]、[《南齊書・王秀之 王慈 蔡約 陸慧曉 顧憲之 蕭惠基》][1116] | [JSON](jss_82r_1ct.json) |
| `A` | 陸子真（陸慧曉父，宋海陵太守） | [《南齊書・王秀之 王慈 蔡約 陸慧曉 顧憲之 蕭惠基》][1115] | [JSON](jss_82r_1ct_A.json) |
| `AA` | 陸慧曉（字叔明，陳書作惠曉） | [《南齊書・王秀之 王慈 蔡約 陸慧曉 顧憲之 蕭惠基》][1115] | [JSON](jss_82r_1ct_AA.json) |
| `AAA` | 陸任（梁御史中丞，陸繕父） | [《陳書・列傳第十七: 沈君理 王瑒 陸繕》][100]、[《南史・陸澄　陸慧曉　陸杲》][1401] | [JSON](jss_82r_1ct_AAA.json) |
| `AAAA` | 陸繕（字士繻，諡安子） | [《陳書・列傳第十七: 沈君理 王瑒 陸繕》][100] | [JSON](jss_82r_1ct_AAAA.json) |
| `AAAAA` | 陸辯惠（字敬仁，南史作辯慧） | [《陳書・列傳第十七: 沈君理 王瑒 陸繕》][100] | [JSON](jss_82r_1ct_AAAAA.json) |
| `AAAB` | 陸繕兄（陸見賢父，名未載） | — | [JSON](jss_82r_1ct_AAAB.json) |
| `AAABA` | 陸見賢（陸繕兄子，諡平子） | [《陳書・列傳第十七: 沈君理 王瑒 陸繕》][100] | [JSON](jss_82r_1ct_AAABA.json) |
| `AAB` | 陸倕 | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][847] | [JSON](jss_82r_1ct_AAB.json) |
| `AABA` | 陸纘（陸倕第四子） | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][847]、[《南史・陸澄　陸慧曉　陸杲》][1399] | [JSON](jss_82r_1ct_AABA.json) |
| `AABB` | 陸緬（南史陸倕傳「次緬」） | [《南史・陸澄　陸慧曉　陸杲》][1399] | [JSON](jss_82r_1ct_AABB.json) |

</details>

<details><summary><code>jx9_cov_qe0</code> 欒布（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 欒布 | [《史記・季布欒布列傳》][1746] | [JSON](jx9_cov_qe0.json) |
| `A` | 賁（欒布子） | [《史記・季布欒布列傳》][1746]、[《史記・惠景間侯者年表》][2384] | [JSON](jx9_cov_qe0_A.json) |

</details>

<details><summary><code>jyf_yg2_dqk</code> 沈劭之（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 沈劭之 | [《宋書・薛安都 沈文秀 崔道固》][2095] | [JSON](jyf_yg2_dqk.json) |
| `A` | 沈文秀 | [《南齊書・劉懷珍 李安民 王玄載》][1005] | [JSON](jyf_yg2_dqk_A.json) |

</details>

<details><summary><code>k08_xhu_k3k</code> 司馬晏〔晉吳王，陸雲所事〕（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 司馬晏〔晉吳王，陸雲所事〕 | [《晉書・陸機 陸雲》][388] | [JSON](k08_xhu_k3k.json) |
| `A` | 司馬祥 | [《晉書・武十三王 元四王 簡文三子》][527]、[《晉書・武十三王 元四王 簡文三子》][531] | [JSON](k08_xhu_k3k_A.json) |
| `B` | 司馬固 | [《晉書・武十三王 元四王 簡文三子》][527] | [JSON](k08_xhu_k3k_B.json) |
| `C` | 晉湣帝 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][477] | [JSON](k08_xhu_k3k_C.json) |
| `D` | 司馬衍〔吳王晏子、濟陰王〕 | [《晉書・武十三王 元四王 簡文三子》][527] | [JSON](k08_xhu_k3k_D.json) |

</details>

<details><summary><code>k2p_5ol_dwh</code> 蒙驁（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蒙驁 | [《史記・蒙恬列傳》][1734] | [JSON](k2p_5ol_dwh.json) |
| `A` | 蒙武 | [《史記・蒙恬列傳》][1734] | [JSON](k2p_5ol_dwh_A.json) |
| `AA` | 蒙恬 | [《史記・蒙恬列傳》][1734] | [JSON](k2p_5ol_dwh_AA.json) |
| `AB` | 蒙毅 | [《史記・蒙恬列傳》][1734] | [JSON](k2p_5ol_dwh_AB.json) |

</details>

<details><summary><code>k5z_d58_n7p</code> 熊元（楚考烈王）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 熊元（楚考烈王） | [《史記・春申君列傳》][1724] | [JSON](k5z_d58_n7p.json) |
| `A` | 悍（楚幽王） | [《史記・春申君列傳》][1724] | [JSON](k5z_d58_n7p_A.json) |

</details>

<details><summary><code>k8y_b40_7i2</code> 陸駿（11 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陸駿 | [《三國志・陸遜傳》][1622] | [JSON](k8y_b40_7i2.json) |
| `A` | 陸遜 | [《三國志・陸遜傳》][1622] | [JSON](k8y_b40_7i2_A.json) |
| `AA` | 陸延 | [《三國志・陸遜傳》][1622] | [JSON](k8y_b40_7i2_AA.json) |
| `AB` | 陸抗〔字幼節〕 | [《三國志・陸遜傳》][1621] | [JSON](k8y_b40_7i2_AB.json) |
| `ABA` | 陸景 | [《三國志・陸遜傳》][1621] | [JSON](k8y_b40_7i2_ABA.json) |
| `ABB` | 陸晏 | [《三國志・陸遜傳》][1621] | [JSON](k8y_b40_7i2_ABB.json) |
| `ABC` | 陸玄 | [《三國志・陸遜傳》][1621] | [JSON](k8y_b40_7i2_ABC.json) |
| `ABD` | 陸雲 | [《晉書・陸機 陸雲》][388] | [JSON](k8y_b40_7i2_ABD.json) |
| `ABE` | 陸機 | [《晉書・陸機 陸雲》][386] | [JSON](k8y_b40_7i2_ABE.json) |
| `ABEA` | 陸夏〔陸機子〕 | [《晉書・陸機 陸雲》][386] | [JSON](k8y_b40_7i2_ABEA.json) |
| `ABEB` | 陸蔚〔陸機子〕 | [《晉書・陸機 陸雲》][386] | [JSON](k8y_b40_7i2_ABEB.json) |

</details>

<details><summary><code>kby_3az_44u</code> 盧承泰（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 盧承泰 | [《舊唐書・列傳第三十一: 崔敦禮 盧承慶 劉祥道 李敬玄 李義琰 孫處約 樂彥瑋 趙仁本》][762] | [JSON](kby_3az_44u.json) |
| `A` | 盧齊卿 | [《舊唐書・列傳第三十一: 崔敦禮 盧承慶 劉祥道 李敬玄 李義琰 孫處約 樂彥瑋 趙仁本》][762] | [JSON](kby_3az_44u_A.json) |

</details>

<details><summary><code>kfj_bhr_cdz</code> 祖甲（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 祖甲 | [《史記・殷本紀》][1666] | [JSON](kfj_bhr_cdz.json) |
| `A` | 廩辛 | [《史記・殷本紀》][1666]、[《史記・三代世表》][2378] | [JSON](kfj_bhr_cdz_A.json) |

</details>

<details><summary><code>km0_joi_0ag</code> 孫羌（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫羌 | [《三國志・宗室傳》][1548] | [JSON](km0_joi_0ag.json) |
| `A` | 孫賁 | [《三國志・宗室傳》][1548] | [JSON](km0_joi_0ag_A.json) |
| `AA` | 孫鄰 | [《三國志・宗室傳》][1548] | [JSON](km0_joi_0ag_AA.json) |
| `AAA` | 孫苗 | [《三國志・宗室傳》][1548] | [JSON](km0_joi_0ag_AAA.json) |
| `AAB` | 孫述〔吳將〕 | [《晉書・山濤 王戎 郭舒 樂廣》][347]、[《三國志・宗室傳》][1548] | [JSON](km0_joi_0ag_AAB.json) |
| `AB` | 孫氏〔孫賁女、曹彰妻〕 | [《三國志・朱治朱然呂範朱桓傳》][1608] | [JSON](km0_joi_0ag_AB.json) |

</details>

<details><summary><code>kno_b60_igh</code> 潘芘〔潘岳父、琅邪內史〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 潘芘〔潘岳父、琅邪內史〕 | [《晉書・夏侯湛 潘岳 張載》][393] | [JSON](kno_b60_igh.json) |
| `A` | 潘岳 | [《晉書・夏侯湛 潘岳 張載》][393] | [JSON](kno_b60_igh_A.json) |

</details>

<details><summary><code>kok_m7n_tux</code> 陳敏（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陳敏 | [《晉書・周處 周訪》][430] | [JSON](kok_m7n_tux.json) |
| `A` | 陳景 | [《晉書・應詹 甘卓 卞壼 劉超 鍾雅》][588] | [JSON](kok_m7n_tux_A.json) |

</details>

<details><summary><code>koy_6jg_gcc</code> 周勃（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 周勃 | [《史記・絳侯周勃世家》][1703] | [JSON](koy_6jg_gcc.json) |
| `A` | 勝之 | [《史記・絳侯周勃世家》][1703] | [JSON](koy_6jg_gcc_A.json) |
| `B` | 堅 | [《史記・絳侯周勃世家》][1703] | [JSON](koy_6jg_gcc_B.json) |
| `BA` | 建德 | [《史記・絳侯周勃世家》][1703] | [JSON](koy_6jg_gcc_BA.json) |
| `C` | 周亞夫 | [《史記・絳侯周勃世家》][1703] | [JSON](koy_6jg_gcc_C.json) |
| `CA` | 亞夫子 | [《史記・絳侯周勃世家》][1703] | [JSON](koy_6jg_gcc_CA.json) |

</details>

<details><summary><code>ks4_7z0_n17</code> 吳祺（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 吳祺 | [《三國志・妃嬪傳》][1543] | [JSON](ks4_7z0_n17.json) |
| `A` | 吳纂 | [《三國志・妃嬪傳》][1543] | [JSON](ks4_7z0_n17_A.json) |

</details>

<details><summary><code>kt3_nto_6zk</code> 盧九〔吳書載琅邪王夫人父名〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 盧九〔吳書載琅邪王夫人父名〕 | [《三國志・妃嬪傳》][1538] | [JSON](kt3_nto_6zk.json) |
| `A` | 王氏〔琅邪、孫和母〕 | [《三國志・吳主五子傳》][1627] | [JSON](kt3_nto_6zk_A.json) |

</details>

<details><summary><code>kt8_3kv_44r</code> 頑（衛昭伯）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 頑（衛昭伯） | [《史記・衛康叔世家》][1683] | [JSON](kt8_3kv_44r.json) |
| `A` | 申（衛戴公） | [《史記・衛康叔世家》][1683] | [JSON](kt8_3kv_44r_A.json) |

</details>

<details><summary><code>ktk_wbg_wnm</code> 鄧公（袁盎鼂錯列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 鄧公 | [《史記・袁盎鼂錯列傳》][1747] | [JSON](ktk_wbg_wnm.json) |
| `A` | 章（鄧公子） | [《史記・袁盎鼂錯列傳》][1747] | [JSON](ktk_wbg_wnm_A.json) |

</details>

<details><summary><code>ktl_ffa_08j</code> 楊怡（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 楊怡 | [《全唐文・卷654》][1475] | [JSON](ktl_ffa_08j.json) |
| `A` | 楊氏〔杜甫妻〕 | [《全唐文・卷654》][1475] | [JSON](ktl_ffa_08j_A.json) |

</details>

<details><summary><code>kva_4gj_0ry</code> 劉宗之（16 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉宗之 | [《魏書・劉藻 傅永 傅竪眼 李神》][2227] | [JSON](kva_4gj_0ry.json) |
| `A` | 劉藻（北魏秦州刺史） | [《魏書・劉藻 傅永 傅竪眼 李神》][2227] | [JSON](kva_4gj_0ry_A.json) |
| `AA` | 劉紹珍 | [《魏書・劉藻 傅永 傅竪眼 李神》][2227] | [JSON](kva_4gj_0ry_AA.json) |
| `AAA` | 劉洪業 | [《魏書・劉藻 傅永 傅竪眼 李神》][2227] | [JSON](kva_4gj_0ry_AAA.json) |
| `AB` | 劉矜 | [《大唐故秘書少監劉府君墓志銘並序・節錄》][134] | [JSON](kva_4gj_0ry_AB.json) |
| `ABA` | 劉會〔濮陽太守〕 | [《大唐故秘書少監劉府君墓志銘並序・節錄》][134] | [JSON](kva_4gj_0ry_ABA.json) |
| `ABAA` | 劉林甫 | [《舊唐書・列傳第七十五: 張鎰 劉從一 蕭復 柳渾》][776] | [JSON](kva_4gj_0ry_ABAA.json) |
| `ABAAA` | 劉祥道 | [《舊唐書・列傳第七十五: 張鎰 劉從一 蕭復 柳渾》][776] | [JSON](kva_4gj_0ry_ABAAA.json) |
| `ABAAAA` | 劉景先 | [《舊唐書・列傳第三十一: 崔敦禮 盧承慶 劉祥道 李敬玄 李義琰 孫處約 樂彥瑋 趙仁本》][762] | [JSON](kva_4gj_0ry_ABAAAA.json) |
| `ABAAB` | 劉應道 | [《大唐故秘書少監劉府君墓志銘並序・節錄》][134]、[《大唐故聞喜縣主墓志・節錄》][135]、[《新唐書・杜正倫　崔知溫　高智周　郭正一　趙弘智　崔敦禮　楊弘禮　盧承慶　劉祥道　李敬玄　劉德威　孫處約　邢文偉》][2275] | [JSON](kva_4gj_0ry_ABAAB.json) |
| `ABAABA` | 劉令植 | [《舊唐書・列傳第七十五: 張鎰 劉從一 蕭復 柳渾》][776]、[《新唐書・杜正倫　崔知溫　高智周　郭正一　趙弘智　崔敦禮　楊弘禮　盧承慶　劉祥道　李敬玄　劉德威　孫處約　邢文偉》][2275] | [JSON](kva_4gj_0ry_ABAABA.json) |
| `ABAABAA` | 劉孺之 | [《舊唐書・列傳第七十五: 張鎰 劉從一 蕭復 柳渾》][776] | [JSON](kva_4gj_0ry_ABAABAA.json) |
| `ABAABAAA` | 劉從一 | [《舊唐書・列傳第七十五: 張鎰 劉從一 蕭復 柳渾》][776] | [JSON](kva_4gj_0ry_ABAABAAA.json) |
| `ABAABB` | 劉獻臣 | [《大唐故秘書少監劉府君墓志銘並序・節錄》][134] | [JSON](kva_4gj_0ry_ABAABB.json) |
| `ABAABC` | 劉廣業 | [《大唐故秘書少監劉府君墓志銘並序・節錄》][134] | [JSON](kva_4gj_0ry_ABAABC.json) |
| `ABAABD` | 劉友賢 | [《大唐故秘書少監劉府君墓志銘並序・節錄》][134] | [JSON](kva_4gj_0ry_ABAABD.json) |

</details>

[3]: https://zh.wikisource.org/w/index.php?oldid=2432527
[9]: https://zh.wikisource.org/w/index.php?oldid=1569084
[14]: https://zh.wikisource.org/w/index.php?oldid=7904752
[23]: https://zh.wikisource.org/w/index.php?oldid=14168301
[27]: https://zh.wikisource.org/w/index.php?oldid=14168317
[29]: https://zh.wikisource.org/w/index.php?title=北史/卷044&oldid=2183262
[32]: https://zh.wikisource.org/w/index.php?oldid=14168382
[37]: https://zh.wikisource.org/w/index.php?oldid=14168389
[39]: https://zh.wikisource.org/w/index.php?oldid=14168399
[42]: https://zh.wikisource.org/w/index.php?oldid=14168403
[43]: https://zh.wikisource.org/w/index.php?oldid=1557656
[48]: https://zh.wikisource.org/w/index.php?oldid=14168467
[66]: https://zh.wikisource.org/w/index.php?oldid=2015446
[67]: https://zh.wikisource.org/w/index.php?oldid=2015446
[69]: https://commons.wikimedia.org/w/index.php?oldid=997527595
[72]: https://zh.wikisource.org/w/index.php?oldid=2015446
[77]: https://zh.wikisource.org/w/index.php?oldid=1488469
[79]: https://zh.wikisource.org/w/index.php?oldid=2262003
[80]: https://zh.wikisource.org/w/index.php?oldid=2262003
[93]: https://zh.wikisource.org/w/index.php?oldid=1544244
[95]: https://zh.wikisource.org/w/index.php?oldid=14167274
[96]: https://zh.wikisource.org/w/index.php?oldid=2132781
[100]: https://zh.wikisource.org/w/index.php?oldid=1514496
[102]: https://zh.wikisource.org/w/index.php?oldid=1514496
[103]: https://zh.wikisource.org/w/index.php?oldid=1514496
[108]: https://zh.wikisource.org/w/index.php?oldid=2132678
[109]: https://zh.wikisource.org/w/index.php?oldid=1463644
[110]: https://zh.wikisource.org/w/index.php?oldid=2581394
[111]: https://zh.wikisource.org/w/index.php?oldid=2581394
[112]: https://zh.wikisource.org/w/index.php?oldid=2581394
[113]: https://zh.wikisource.org/w/index.php?oldid=2581394
[115]: https://zh.wikisource.org/w/index.php?oldid=2581394
[117]: https://zh.wikisource.org/w/index.php?oldid=14167306
[120]: https://zh.wikisource.org/w/index.php?oldid=1530928
[122]: https://yoonsb.com/2025/03/28/5558/
[123]: https://zh.wikisource.org/w/index.php?oldid=287616
[125]: https://guji.10huan.com/Article/7147_7165.html
[127]: https://ir.lib.cyut.edu.tw/bitstream/310901800/41404/1/1.pdf#page=4
[128]: https://higrid.net/show/ancient/87-57.html
[134]: https://www.newton.com.tw/wiki/劉應道/13002065
[135]: https://www.qiwentop.com/ji-zang/wen-zong-ji/tang-dai-mu-zhi-hui-bian-xu-ji/1/
[137]: https://ygx.sxu.edu.cn/db/%E5%AD%A6%E4%BD%8D/Y1514257.pdf#page=94
[138]: https://ygx.sxu.edu.cn/db/%E5%AD%A6%E4%BD%8D/Y1514257.pdf#page=94
[141]: https://www.dpm.org.cn/collection/impres/230177.html
[142]: https://www.dpm.org.cn/collection/impres/230096.html
[143]: https://ygx.sxu.edu.cn/db/%E5%AD%A6%E4%BD%8D/Y1514257.pdf#page=95
[149]: https://upload.wikimedia.org/wikipedia/commons/1/14/SSID-11568887_%E8%81%9A%E5%AD%B8%E8%BB%92%E5%8F%A2%E6%9B%B8_%E7%AC%AC4%E9%9B%86_%E9%9A%8B%E5%94%90%E7%9F%B3%E5%88%BB%E6%8B%BE%E9%81%BA_%E4%B8%8A.pdf#page=38
[150]: https://homepage.ntu.edu.tw/~history/public_html/newsletter/public_html/09newsletter/04/newsletter4_23.pdf
[152]: https://ihparchive.ihp.sinica.edu.tw/ihpkm/upload/dk/000000007/3698000b/xiaochuren20161213.pdf
[155]: http://csid.zju.edu.cn/tomb/stone/detail?id=40288b955bd07752015bfb74a80002de
[174]: https://zh.wikisource.org/w/index.php?title=漢書/卷041&oldid=2342290
[175]: https://github.com/kanripo/KR2a0007/blob/683113d4baf6febecaf2ccb7913df87c4d68d454/KR2a0007_050.txt
[185]: https://zh.wikisource.org/w/index.php?oldid=2605445
[211]: https://zh.wikisource.org/w/index.php?oldid=2457313
[212]: https://zh.wikisource.org/w/index.php?oldid=2457313
[213]: https://zh.wikisource.org/w/index.php?oldid=2457461
[221]: https://github.com/kanripo/KR2a0009/blob/6db36b6dcbe843b825354c22e9be9193d0137c04/KR2a0009_092.txt
[222]: https://zh.wikisource.org/w/index.php?oldid=7904703
[223]: https://github.com/kanripo/KR2a0009/blob/6db36b6dcbe843b825354c22e9be9193d0137c04/KR2a0009_094.txt
[226]: https://zh.wikisource.org/w/index.php?oldid=1458097
[234]: https://commons.wikimedia.org/w/index.php?oldid=1269465774
[235]: https://zh.wikisource.org/w/index.php?oldid=740760
[246]: https://upload.wikimedia.org/wikipedia/commons/8/8a/NLC892-411999019316-38634_%E9%87%91%E7%9F%B3%E9%8C%84_%E7%AC%AC5%E5%86%8A.pdf#page=53
[247]: https://zh.wikisource.org/w/index.php?oldid=2603565
[262]: https://zh.wikisource.org/w/index.php?oldid=7904721
[292]: https://zh.wikisource.org/w/index.php?oldid=2644502
[318]: https://zh.wikisource.org/w/index.php?oldid=1543614
[324]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7032&oldid=1543614
[326]: https://zh.wikisource.org/w/index.php?oldid=14158631
[328]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7035&oldid=2506399
[334]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7037&oldid=2630018
[335]: https://zh.wikisource.org/w/index.php?oldid=2444513
[336]: https://zh.wikisource.org/w/index.php?title=晉書/卷039&oldid=2108782
[338]: https://zh.wikisource.org/w/index.php?title=晉書/卷042&oldid=2180524
[343]: https://zh.wikisource.org/w/index.php?oldid=2618531
[347]: https://zh.wikisource.org/w/index.php?title=晉書/卷043&oldid=2618531
[351]: https://zh.wikisource.org/w/index.php?oldid=1775345
[356]: https://zh.wikisource.org/w/index.php?oldid=1775345
[364]: https://zh.wikisource.org/w/index.php?oldid=1775345
[365]: https://zh.wikisource.org/w/index.php?oldid=1775345
[366]: https://zh.wikisource.org/w/index.php?oldid=1775345
[367]: https://zh.wikisource.org/w/index.php?title=晉書/卷045&oldid=2595687
[372]: https://zh.wikisource.org/w/index.php?oldid=2604575
[373]: https://zh.wikisource.org/w/index.php?oldid=2604575
[380]: https://zh.wikisource.org/w/index.php?oldid=2595666
[382]: https://zh.wikisource.org/w/index.php?oldid=2595666
[383]: https://zh.wikisource.org/w/index.php?oldid=2595666
[386]: https://zh.wikisource.org/w/index.php?oldid=2605147
[388]: https://zh.wikisource.org/w/index.php?oldid=2605147
[393]: https://zh.wikisource.org/w/index.php?oldid=2316433
[396]: https://zh.wikisource.org/w/index.php?oldid=2316433
[401]: https://zh.wikisource.org/w/index.php?oldid=1557685
[402]: https://zh.wikisource.org/w/index.php?oldid=1557685
[403]: https://zh.wikisource.org/w/index.php?oldid=1557685
[406]: https://zh.wikisource.org/w/index.php?oldid=1557685
[407]: https://zh.wikisource.org/w/index.php?oldid=1557685
[408]: https://zh.wikisource.org/w/index.php?oldid=1557685
[410]: https://zh.wikisource.org/w/index.php?oldid=2413329
[412]: https://zh.wikisource.org/w/index.php?oldid=2413329
[413]: https://zh.wikisource.org/w/index.php?oldid=2413329
[414]: https://zh.wikisource.org/w/index.php?oldid=2413329
[416]: https://zh.wikisource.org/w/index.php?oldid=2413329
[420]: https://zh.wikisource.org/w/index.php?oldid=2413329
[424]: https://zh.wikisource.org/w/index.php?oldid=1775463
[425]: https://zh.wikisource.org/w/index.php?oldid=1775463
[427]: https://zh.wikisource.org/w/index.php?oldid=1775463
[430]: https://zh.wikisource.org/w/index.php?oldid=1775463
[433]: https://zh.wikisource.org/w/index.php?oldid=1775463
[436]: https://zh.wikisource.org/w/index.php?oldid=1775463
[442]: https://zh.wikisource.org/w/index.php?title=晉書/卷059&oldid=2650517
[443]: https://zh.wikisource.org/w/index.php?oldid=2650517
[444]: https://zh.wikisource.org/w/index.php?oldid=2650517
[445]: https://zh.wikisource.org/w/index.php?oldid=2650517
[446]: https://zh.wikisource.org/w/index.php?oldid=2650517
[447]: https://zh.wikisource.org/w/index.php?oldid=2650517
[448]: https://zh.wikisource.org/w/index.php?oldid=2650517
[449]: https://zh.wikisource.org/w/index.php?oldid=2650517
[451]: https://zh.wikisource.org/w/index.php?oldid=2650517
[452]: https://zh.wikisource.org/w/index.php?oldid=2650517
[453]: https://zh.wikisource.org/w/index.php?oldid=2650517
[454]: https://zh.wikisource.org/w/index.php?oldid=2650517
[455]: https://zh.wikisource.org/w/index.php?oldid=2650517
[456]: https://zh.wikisource.org/w/index.php?oldid=2650517
[457]: https://zh.wikisource.org/w/index.php?title=晉書/卷059&oldid=2650517
[459]: https://zh.wikisource.org/w/index.php?title=晉書/卷059&oldid=2650517
[466]: https://zh.wikisource.org/w/index.php?oldid=2413335
[467]: https://zh.wikisource.org/w/index.php?oldid=2413335
[472]: https://zh.wikisource.org/w/index.php?oldid=2413335
[473]: https://zh.wikisource.org/w/index.php?oldid=2413335
[477]: https://zh.wikisource.org/w/index.php?oldid=2413335
[478]: https://zh.wikisource.org/w/index.php?oldid=2413335
[485]: https://zh.wikisource.org/w/index.php?oldid=7903772
[487]: https://zh.wikisource.org/w/index.php?oldid=7903772
[491]: https://zh.wikisource.org/w/index.php?oldid=2629226
[493]: https://zh.wikisource.org/w/index.php?oldid=2629226
[494]: https://zh.wikisource.org/w/index.php?oldid=2629226
[499]: https://zh.wikisource.org/w/index.php?oldid=2025242
[501]: https://zh.wikisource.org/w/index.php?oldid=2025242
[509]: https://zh.wikisource.org/w/index.php?oldid=2622004
[510]: https://zh.wikisource.org/w/index.php?oldid=2622004
[512]: https://zh.wikisource.org/w/index.php?oldid=2622004
[515]: https://zh.wikisource.org/w/index.php?oldid=2622004
[516]: https://zh.wikisource.org/w/index.php?oldid=2622004
[521]: https://zh.wikisource.org/w/index.php?oldid=2622004
[524]: https://zh.wikisource.org/w/index.php?oldid=2622004
[527]: https://zh.wikisource.org/w/index.php?oldid=2622004
[528]: https://zh.wikisource.org/w/index.php?oldid=2622004
[531]: https://zh.wikisource.org/w/index.php?oldid=2622004
[533]: https://zh.wikisource.org/w/index.php?oldid=2622004
[535]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7064&oldid=2622004
[538]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7065&oldid=1756144
[541]: https://zh.wikisource.org/w/index.php?oldid=1527632
[554]: https://zh.wikisource.org/w/index.php?oldid=2592755
[559]: https://zh.wikisource.org/w/index.php?oldid=2592755
[575]: https://zh.wikisource.org/w/index.php?oldid=2012453
[576]: https://zh.wikisource.org/w/index.php?oldid=2012453
[582]: https://zh.wikisource.org/w/index.php?oldid=2012453
[585]: https://zh.wikisource.org/w/index.php?oldid=2595540
[588]: https://zh.wikisource.org/w/index.php?oldid=2595540
[589]: https://zh.wikisource.org/w/index.php?oldid=2595540
[604]: https://zh.wikisource.org/w/index.php?oldid=2595548
[609]: https://zh.wikisource.org/w/index.php?oldid=2296501
[610]: https://zh.wikisource.org/w/index.php?oldid=2296501
[613]: https://zh.wikisource.org/w/index.php?title=晉書/卷074&oldid=1536331
[615]: https://zh.wikisource.org/w/index.php?oldid=2645530
[620]: https://zh.wikisource.org/w/index.php?oldid=2645530
[621]: https://zh.wikisource.org/w/index.php?title=晉書/卷075&oldid=2645530
[623]: https://zh.wikisource.org/w/index.php?oldid=2645530
[626]: https://zh.wikisource.org/w/index.php?title=晉書/卷075&oldid=2645530
[627]: https://zh.wikisource.org/w/index.php?oldid=2180533
[630]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7076&oldid=2180533
[637]: https://zh.wikisource.org/w/index.php?oldid=2180533
[639]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7077&oldid=8750392
[640]: https://zh.wikisource.org/w/index.php?oldid=1506266
[641]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7079&oldid=2645985
[645]: https://zh.wikisource.org/w/index.php?oldid=11237683
[646]: https://zh.wikisource.org/w/index.php?oldid=11237683
[647]: https://zh.wikisource.org/w/index.php?oldid=11237683
[649]: https://zh.wikisource.org/w/index.php?oldid=14158746
[653]: https://zh.wikisource.org/w/index.php?title=晉書/卷090&oldid=2835599
[670]: https://commons.wikimedia.org/w/index.php?oldid=979438884
[671]: https://zh.wikisource.org/w/index.php?oldid=2625341
[673]: https://commons.wikimedia.org/w/index.php?oldid=979438884
[674]: https://zh.wikisource.org/w/index.php?title=晉書/卷096&oldid=2625341
[677]: https://zh.wikisource.org/w/index.php?title=晉書/卷098&oldid=2614273
[678]: https://zh.wikisource.org/w/index.php?oldid=2614273
[679]: https://zh.wikisource.org/w/index.php?oldid=2614273
[681]: https://zh.wikisource.org/w/index.php?title=晉書/卷099&oldid=2644703
[725]: https://zh.wikisource.org/w/index.php?oldid=14168861
[732]: https://zh.wikisource.org/w/index.php?oldid=14168875
[733]: https://zh.wikisource.org/w/index.php?oldid=1768276
[738]: https://zh.wikisource.org/w/index.php?oldid=14168881
[739]: https://zh.wikisource.org/w/index.php?oldid=14168881
[743]: https://zh.wikisource.org/w/index.php?oldid=14168887
[748]: https://zh.wikisource.org/w/index.php?oldid=14168892
[756]: https://zh.wikisource.org/w/index.php?oldid=14168905
[762]: https://zh.wikisource.org/w/index.php?oldid=14168913
[765]: https://zh.wikisource.org/w/index.php?oldid=14168919
[771]: https://zh.wikisource.org/w/index.php?oldid=14168935
[772]: https://zh.wikisource.org/w/index.php?oldid=14168941
[773]: https://zh.wikisource.org/w/index.php?title=舊唐書/卷93&oldid=2588711
[776]: https://zh.wikisource.org/w/index.php?oldid=14168559
[777]: https://zh.wikisource.org/w/index.php?oldid=14168658
[811]: https://zh.wikisource.org/w/index.php?oldid=1508511
[814]: https://zh.wikisource.org/w/index.php?oldid=1514504
[815]: https://zh.wikisource.org/w/index.php?title=梁書/卷15&oldid=1506954
[819]: https://zh.wikisource.org/w/index.php?oldid=1508503
[820]: https://zh.wikisource.org/w/index.php?oldid=1508503
[821]: https://zh.wikisource.org/w/index.php?oldid=1508503
[825]: https://zh.wikisource.org/w/index.php?oldid=1506948
[836]: https://commons.wikimedia.org/w/index.php?oldid=902340163
[837]: https://zh.wikisource.org/w/index.php?oldid=1544250
[838]: https://zh.wikisource.org/w/index.php?oldid=1544250
[844]: https://zh.wikisource.org/w/index.php?oldid=1511478
[847]: https://zh.wikisource.org/w/index.php?oldid=1511478
[849]: https://zh.wikisource.org/w/index.php?oldid=1511478
[854]: https://zh.wikisource.org/w/index.php?oldid=1511478
[862]: https://zh.wikisource.org/w/index.php?oldid=1511902
[876]: https://zh.wikisource.org/w/index.php?oldid=1538079
[879]: https://zh.wikisource.org/w/index.php?title=%E6%A2%81%E6%9B%B8%2F%E5%8D%B730&oldid=1508510
[881]: https://zh.wikisource.org/w/index.php?oldid=1514481
[883]: https://commons.wikimedia.org/wiki/File:NLC892-411999017142-12700_二十四史_第167冊.pdf
[884]: https://zh.wikisource.org/w/index.php?oldid=1514481
[888]: https://zh.wikisource.org/w/index.php?oldid=1552297
[889]: https://zh.wikisource.org/w/index.php?oldid=14167197
[895]: https://zh.wikisource.org/w/index.php?oldid=2087360
[897]: https://zh.wikisource.org/w/index.php?oldid=2087360
[901]: https://zh.wikisource.org/w/index.php?oldid=2087360
[902]: https://zh.wikisource.org/w/index.php?oldid=2087360
[903]: https://zh.wikisource.org/w/index.php?oldid=2087360
[904]: https://zh.wikisource.org/w/index.php?oldid=2087360
[910]: https://zh.wikisource.org/w/index.php?oldid=1500650
[912]: https://commons.wikimedia.org/w/index.php?oldid=703777627
[913]: https://zh.wikisource.org/w/index.php?title=梁書/卷50&oldid=1514482
[914]: https://zh.wikisource.org/w/index.php?title=梁書/卷50&oldid=1514482
[915]: https://commons.wikimedia.org/w/index.php?oldid=703777627
[916]: https://zh.wikisource.org/w/index.php?title=梁書/卷50&oldid=1514482
[920]: https://zh.wikisource.org/w/index.php?oldid=764032
[921]: https://zh.wikisource.org/w/index.php?oldid=2109016
[922]: https://github.com/kanripo/KR2a0038/blob/eccd6fe93126bde61b837240e6142e1343c22639/KR2a0038_001.txt
[923]: https://github.com/kanripo/KR2a0038/blob/eccd6fe93126bde61b837240e6142e1343c22639/KR2a0038_004.txt
[924]: https://github.com/kanripo/KR2a0038/blob/eccd6fe93126bde61b837240e6142e1343c22639/KR2a0038_005.txt
[925]: https://github.com/kanripo/KR2a0038/blob/eccd6fe93126bde61b837240e6142e1343c22639/KR2a0038_008.txt
[926]: https://github.com/kanripo/KR2a0038/blob/eccd6fe93126bde61b837240e6142e1343c22639/KR2a0038_009.txt
[927]: https://github.com/kanripo/KR2a0038/blob/eccd6fe93126bde61b837240e6142e1343c22639/KR2a0038_010.txt
[928]: https://github.com/kanripo/KR2a0038/blob/eccd6fe93126bde61b837240e6142e1343c22639/KR2a0038_011.txt
[929]: https://github.com/kanripo/KR2a0038/blob/eccd6fe93126bde61b837240e6142e1343c22639/KR2a0038_013.txt
[930]: https://github.com/kanripo/KR2a0038/blob/eccd6fe93126bde61b837240e6142e1343c22639/KR2a0038_015.txt
[931]: https://github.com/kanripo/KR2a0038/blob/eccd6fe93126bde61b837240e6142e1343c22639/KR2a0038_016.txt
[938]: https://github.com/kanripo/KR2a0038/blob/eccd6fe93126bde61b837240e6142e1343c22639/KR2a0038_113.txt
[939]: https://github.com/kanripo/KR2a0038/blob/eccd6fe93126bde61b837240e6142e1343c22639/KR2a0038_114.txt
[940]: https://github.com/kanripo/KR2a0038/blob/eccd6fe93126bde61b837240e6142e1343c22639/KR2a0038_115.txt
[941]: https://zh.wikisource.org/w/index.php?oldid=2594733
[942]: https://zh.wikisource.org/w/index.php?oldid=2625890
[945]: https://zh.wikisource.org/w/index.php?oldid=870775
[972]: https://commons.wikimedia.org/w/index.php?oldid=703777584
[973]: https://zh.wikisource.org/w/index.php?oldid=2074177
[981]: https://commons.wikimedia.org/w/index.php?oldid=703777584
[982]: https://zh.wikisource.org/w/index.php?title=南齊書/卷20&oldid=2074177
[985]: https://commons.wikimedia.org/w/index.php?oldid=703777584
[986]: https://zh.wikisource.org/w/index.php?oldid=2074177
[991]: https://commons.wikimedia.org/w/index.php?oldid=703777584
[992]: https://zh.wikisource.org/w/index.php?title=南齊書/卷20&oldid=2074177
[997]: https://zh.wikisource.org/w/index.php?oldid=12827614
[1005]: https://zh.wikisource.org/w/index.php?oldid=1508012
[1009]: https://zh.wikisource.org/w/index.php?oldid=1513917
[1010]: https://zh.wikisource.org/w/index.php?oldid=2062531
[1021]: https://zh.wikisource.org/w/index.php?oldid=1513918
[1022]: https://zh.wikisource.org/w/index.php?oldid=1513918
[1023]: https://zh.wikisource.org/w/index.php?oldid=1513918
[1025]: https://zh.wikisource.org/w/index.php?title=%E5%8D%97%E9%BD%8A%E6%9B%B8%2F%E5%8D%B732&oldid=1513918
[1035]: https://zh.wikisource.org/w/index.php?title=南齊書/卷36&oldid=1492438
[1036]: https://commons.wikimedia.org/w/index.php?oldid=1154634011
[1037]: https://zh.wikisource.org/w/index.php?title=南齊書/卷36&oldid=1492438
[1038]: https://zh.wikisource.org/w/index.php?oldid=2180629
[1039]: https://zh.wikisource.org/w/index.php?oldid=2273226
[1050]: https://zh.wikisource.org/w/index.php?oldid=2272748
[1057]: https://zh.wikisource.org/w/index.php?oldid=2272748
[1076]: https://zh.wikisource.org/w/index.php?oldid=2044621
[1080]: https://zh.wikisource.org/w/index.php?oldid=1507997
[1090]: https://zh.wikisource.org/w/index.php?oldid=2400356
[1094]: https://zh.wikisource.org/w/index.php?oldid=2400356
[1097]: https://zh.wikisource.org/w/index.php?title=南齊書/卷43&oldid=2400356
[1103]: https://zh.wikisource.org/w/index.php?oldid=2273185
[1104]: https://zh.wikisource.org/w/index.php?oldid=2273185
[1106]: https://zh.wikisource.org/w/index.php?oldid=2273185
[1111]: https://zh.wikisource.org/w/index.php?oldid=2273185
[1113]: https://zh.wikisource.org/w/index.php?oldid=1511897
[1115]: https://zh.wikisource.org/w/index.php?oldid=1511897
[1116]: https://zh.wikisource.org/w/index.php?oldid=1511897
[1117]: https://zh.wikisource.org/w/index.php?oldid=1511897
[1119]: https://zh.wikisource.org/w/index.php?oldid=1511897
[1123]: https://zh.wikisource.org/w/index.php?title=南齊書/卷47&oldid=1492435
[1126]: https://zh.wikisource.org/w/index.php?oldid=1511898
[1128]: https://zh.wikisource.org/w/index.php?oldid=1511898
[1137]: https://zh.wikisource.org/w/index.php?oldid=2261984
[1138]: https://zh.wikisource.org/w/index.php?oldid=2261984
[1139]: https://zh.wikisource.org/w/index.php?oldid=2261984
[1142]: https://zh.wikisource.org/w/index.php?oldid=2261984
[1145]: https://zh.wikisource.org/w/index.php?oldid=2272731
[1150]: https://zh.wikisource.org/w/index.php?oldid=1504716
[1152]: https://zh.wikisource.org/w/index.php?oldid=2371079
[1154]: https://zh.wikisource.org/w/index.php?oldid=2371079
[1158]: https://zh.wikisource.org/w/index.php?oldid=1501803
[1159]: https://zh.wikisource.org/w/index.php?oldid=1501803
[1166]: https://zh.wikisource.org/w/index.php?oldid=1762878
[1168]: https://zh.wikisource.org/w/index.php?oldid=1545598
[1171]: https://zh.wikisource.org/w/index.php?oldid=1504717
[1174]: https://zh.wikisource.org/w/index.php?oldid=1999801
[1176]: https://zh.wikisource.org/w/index.php?oldid=2638629
[1180]: https://zh.wikisource.org/w/index.php?oldid=2027696
[1183]: https://commons.wikimedia.org/w/index.php?oldid=1298729844
[1184]: https://zh.wikisource.org/w/index.php?oldid=2288359
[1185]: https://commons.wikimedia.org/w/index.php?oldid=1298729844
[1186]: https://zh.wikisource.org/w/index.php?oldid=2288359
[1192]: https://commons.wikimedia.org/w/index.php?oldid=1298729844
[1193]: https://zh.wikisource.org/w/index.php?oldid=2288359
[1194]: https://commons.wikimedia.org/w/index.php?oldid=1298729844
[1195]: https://zh.wikisource.org/w/index.php?oldid=2288359
[1202]: https://commons.wikimedia.org/w/index.php?oldid=1298729844
[1203]: https://zh.wikisource.org/w/index.php?oldid=2288359
[1212]: https://zh.wikisource.org/w/index.php?oldid=2288359
[1223]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1224]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1231]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1249]: https://zh.wikisource.org/w/index.php?oldid=1531762
[1250]: https://zh.wikisource.org/w/index.php?title=南史/卷19&oldid=1531762
[1251]: https://zh.wikisource.org/w/index.php?oldid=1531762
[1257]: https://zh.wikisource.org/w/index.php?title=南史/卷19&oldid=1531762
[1260]: https://zh.wikisource.org/w/index.php?title=南史/卷19&oldid=1531762
[1261]: https://zh.wikisource.org/w/index.php?title=南史/卷19&oldid=1531762
[1262]: https://zh.wikisource.org/w/index.php?title=南史/卷19&oldid=1531762
[1263]: https://zh.wikisource.org/w/index.php?title=南史/卷19&oldid=1531762
[1264]: https://zh.wikisource.org/w/index.php?title=南史/卷19&oldid=1531762
[1265]: https://zh.wikisource.org/w/index.php?title=南史/卷19&oldid=1531762
[1267]: https://github.com/kanripo/KR2a0024/blob/3c7bdbb072bf8e1eb70d134a94570c4b8de058ea/KR2a0024_020.txt
[1268]: https://zh.wikisource.org/w/index.php?oldid=513423
[1287]: https://zh.wikisource.org/w/index.php?oldid=1477957
[1293]: https://commons.wikimedia.org/wiki/File:NLC892-411999017142-12360_二十四史_第246冊.pdf
[1294]: https://zh.wikisource.org/w/index.php?title=南史/卷22&oldid=1477957
[1301]: https://commons.wikimedia.org/wiki/File:NLC892-411999017142-12360_二十四史_第246冊.pdf
[1302]: https://zh.wikisource.org/w/index.php?oldid=1477957
[1306]: https://commons.wikimedia.org/wiki/File:NLC892-411999017142-12361_二十四史_第247冊.pdf
[1307]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1313]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1357]: https://zh.wikisource.org/w/index.php?oldid=12757141
[1361]: https://zh.wikisource.org/w/index.php?oldid=1611067
[1366]: https://zh.wikisource.org/w/index.php?oldid=8730255
[1369]: https://zh.wikisource.org/w/index.php?oldid=8730255
[1373]: https://zh.wikisource.org/w/index.php?title=南史/卷33&oldid=1554233
[1378]: https://zh.wikisource.org/w/index.php?oldid=14168160
[1381]: https://zh.wikisource.org/w/index.php?oldid=1552313
[1397]: https://zh.wikisource.org/w/index.php?oldid=2598501
[1399]: https://zh.wikisource.org/w/index.php?oldid=2493997
[1401]: https://zh.wikisource.org/w/index.php?oldid=2493997
[1402]: https://zh.wikisource.org/w/index.php?oldid=2493997
[1424]: https://zh.wikisource.org/w/index.php?oldid=14168205
[1425]: https://zh.wikisource.org/w/index.php?oldid=1495505
[1426]: https://zh.wikisource.org/w/index.php?oldid=1495505
[1428]: https://zh.wikisource.org/w/index.php?oldid=1748895
[1431]: https://zh.wikisource.org/w/index.php?oldid=1748901
[1456]: https://zh.wikisource.org/w/index.php?oldid=2692357
[1458]: https://www.quanxue.cn/ls_zhengshi/qingshi/qingshi214.html
[1460]: https://zh.wikisource.org/w/index.php?oldid=1777304
[1471]: https://zh.wikisource.org/w/index.php?oldid=1973153
[1472]: https://zh.wikisource.org/w/index.php?oldid=1981513
[1473]: https://zh.wikisource.org/w/index.php?oldid=1142614
[1475]: https://zh.wikisource.org/w/index.php?oldid=1970404
[1478]: https://zh.wikisource.org/w/index.php?oldid=8746774
[1480]: https://zh.wikisource.org/w/index.php?oldid=8746774
[1482]: https://raw.githubusercontent.com/kanripo/KR2a0012/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_009.txt
[1483]: https://raw.githubusercontent.com/kanripo/KR2a0012/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_009.txt
[1485]: https://github.com/kanripo/KR2a0012/blob/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_010.txt
[1487]: https://zh.wikisource.org/w/index.php?title=三國志/卷11&oldid=2373044
[1495]: https://zh.wikisource.org/w/index.php?oldid=2610840
[1499]: https://zh.wikisource.org/w/index.php?oldid=2393407
[1502]: https://raw.githubusercontent.com/kanripo/KR2a0012/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_022.txt
[1506]: https://github.com/kanripo/KR2a0012/blob/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_026.txt
[1507]: https://github.com/kanripo/KR2a0012/blob/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_027.txt
[1509]: https://github.com/kanripo/KR2a0012/blob/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_028.txt
[1510]: https://zh.wikisource.org/w/index.php?oldid=2583378
[1515]: https://zh.wikisource.org/w/index.php?oldid=2629010
[1520]: https://zh.wikisource.org/w/index.php?oldid=2602668
[1525]: https://zh.wikisource.org/w/index.php?oldid=2085142
[1526]: https://zh.wikisource.org/w/index.php?oldid=2085142
[1537]: https://zh.wikisource.org/w/index.php?oldid=2085144
[1538]: https://zh.wikisource.org/w/index.php?oldid=2085144
[1542]: https://zh.wikisource.org/w/index.php?oldid=2085144
[1543]: https://zh.wikisource.org/w/index.php?oldid=2085144
[1545]: https://zh.wikisource.org/w/index.php?oldid=2085144
[1548]: https://zh.wikisource.org/w/index.php?oldid=12758417
[1549]: https://zh.wikisource.org/w/index.php?oldid=12758417
[1555]: https://zh.wikisource.org/w/index.php?oldid=12758417
[1561]: https://zh.wikisource.org/w/index.php?oldid=2085149
[1563]: https://zh.wikisource.org/w/index.php?oldid=2085149
[1584]: https://zh.wikisource.org/w/index.php?oldid=2387393
[1585]: https://zh.wikisource.org/w/index.php?oldid=2387393
[1595]: https://zh.wikisource.org/w/index.php?oldid=2603286
[1596]: https://zh.wikisource.org/w/index.php?oldid=2603286
[1597]: https://zh.wikisource.org/w/index.php?oldid=2603286
[1602]: https://zh.wikisource.org/w/index.php?oldid=12760859
[1605]: https://zh.wikisource.org/w/index.php?oldid=12760859
[1607]: https://zh.wikisource.org/w/index.php?oldid=12760859
[1608]: https://zh.wikisource.org/w/index.php?oldid=12760859
[1612]: https://zh.wikisource.org/w/index.php?oldid=2638131
[1613]: https://zh.wikisource.org/w/index.php?oldid=2638131
[1614]: https://zh.wikisource.org/w/index.php?oldid=2638131
[1619]: https://zh.wikisource.org/w/index.php?oldid=2638131
[1621]: https://zh.wikisource.org/w/index.php?oldid=2131313
[1622]: https://zh.wikisource.org/w/index.php?oldid=2131313
[1624]: https://zh.wikisource.org/w/index.php?oldid=2085159
[1627]: https://zh.wikisource.org/w/index.php?oldid=2085159
[1636]: https://zh.wikisource.org/w/index.php?oldid=2120830
[1638]: https://zh.wikisource.org/w/index.php?oldid=2085162
[1639]: https://commons.wikimedia.org/w/index.php?oldid=1234131586
[1640]: https://zh.wikisource.org/w/index.php?oldid=2085162
[1641]: https://zh.wikisource.org/w/index.php?oldid=2085162
[1649]: https://zh.wikisource.org/w/index.php?oldid=2188657
[1653]: https://zh.wikisource.org/w/index.php?oldid=2263487
[1664]: https://zh.wikisource.org/w/index.php?title=史記/卷001&oldid=7903634
[1665]: https://zh.wikisource.org/w/index.php?title=史記/卷002&oldid=7903612
[1666]: https://zh.wikisource.org/w/index.php?title=史記/卷003&oldid=7909145
[1667]: https://zh.wikisource.org/w/index.php?title=史記/卷004&oldid=7909147
[1668]: https://zh.wikisource.org/w/index.php?title=史記/卷005&oldid=8744286
[1669]: https://zh.wikisource.org/w/index.php?title=史記/卷006&oldid=7907969
[1670]: https://zh.wikisource.org/w/index.php?title=史記/卷007&oldid=5978360
[1671]: https://zh.wikisource.org/w/index.php?title=史記/卷008&oldid=2440965
[1672]: https://zh.wikisource.org/w/index.php?title=史記/卷009&oldid=2087062
[1675]: https://zh.wikisource.org/w/index.php?title=史記/卷012&oldid=8733061
[1677]: https://zh.wikisource.org/w/index.php?title=史記/卷031&oldid=7909287
[1678]: https://zh.wikisource.org/w/index.php?title=史記/卷032&oldid=445042
[1679]: https://zh.wikisource.org/w/index.php?title=史記/魯周公世家&oldid=7909289
[1681]: https://zh.wikisource.org/w/index.php?title=史記/卷035&oldid=8737302
[1682]: https://zh.wikisource.org/w/index.php?title=史記/卷036&oldid=2588525
[1683]: https://zh.wikisource.org/w/index.php?title=史記/卷037&oldid=5977124
[1684]: https://zh.wikisource.org/w/index.php?title=史記/卷038&oldid=8737306
[1685]: https://zh.wikisource.org/w/index.php?title=史記/卷039&oldid=2588534
[1686]: https://zh.wikisource.org/w/index.php?title=史記/卷040&oldid=8736796
[1687]: https://zh.wikisource.org/w/index.php?title=史記/卷041&oldid=2018395
[1688]: https://zh.wikisource.org/w/index.php?title=史記/卷042&oldid=2016409
[1689]: https://zh.wikisource.org/w/index.php?title=史記/卷043&oldid=7903603
[1690]: https://zh.wikisource.org/w/index.php?title=史記/卷044&oldid=7903606
[1691]: https://zh.wikisource.org/w/index.php?title=史記/卷045&oldid=7903607
[1692]: https://zh.wikisource.org/w/index.php?title=史記/卷046&oldid=2560838
[1693]: https://zh.wikisource.org/w/index.php?title=史記/卷047&oldid=7903609
[1695]: https://zh.wikisource.org/w/index.php?title=史記/卷049&oldid=7903610
[1697]: https://zh.wikisource.org/w/index.php?title=史記/卷051&oldid=2380315
[1702]: https://zh.wikisource.org/w/index.php?title=史記/卷056&oldid=1961615
[1703]: https://zh.wikisource.org/w/index.php?title=史記/卷057&oldid=1569360
[1704]: https://zh.wikisource.org/w/index.php?title=史記/卷058&oldid=8735555
[1707]: https://zh.wikisource.org/w/index.php?title=史記/卷061&oldid=2621133
[1709]: https://zh.wikisource.org/w/index.php?title=史記/卷063&oldid=7903601
[1712]: https://zh.wikisource.org/w/index.php?title=史記/卷066&oldid=2621138
[1713]: https://zh.wikisource.org/w/index.php?title=史記/卷067&oldid=7869003
[1719]: https://zh.wikisource.org/w/index.php?title=史記/卷073&oldid=7909285
[1723]: https://zh.wikisource.org/w/index.php?title=史記/卷077&oldid=367917
[1724]: https://zh.wikisource.org/w/index.php?title=史記/卷078&oldid=2089016
[1725]: https://zh.wikisource.org/w/index.php?title=史記/卷079&oldid=2549307
[1726]: https://zh.wikisource.org/w/index.php?title=史記/卷080&oldid=2089316
[1729]: https://zh.wikisource.org/w/index.php?title=史記/卷083&oldid=2089252
[1731]: https://zh.wikisource.org/w/index.php?title=史記/卷085&oldid=2027911
[1733]: https://zh.wikisource.org/w/index.php?title=史記/卷087&oldid=2364605
[1734]: https://zh.wikisource.org/w/index.php?title=史記/卷088&oldid=1965690
[1735]: https://zh.wikisource.org/w/index.php?title=史記/卷089&oldid=8744143
[1739]: https://zh.wikisource.org/w/index.php?title=史記/卷093&oldid=368019
[1741]: https://zh.wikisource.org/w/index.php?title=史記/卷095&oldid=2298709
[1743]: https://zh.wikisource.org/w/index.php?title=史記/卷097&oldid=1383195
[1744]: https://zh.wikisource.org/w/index.php?title=史記/卷098&oldid=1490318
[1746]: https://zh.wikisource.org/w/index.php?title=史記/卷100&oldid=1965696
[1747]: https://zh.wikisource.org/w/index.php?title=史記/卷101&oldid=368092
[1748]: https://zh.wikisource.org/w/index.php?title=史記/卷102&oldid=1753957
[1749]: https://zh.wikisource.org/w/index.php?title=史記/卷103&oldid=2096814
[1753]: https://zh.wikisource.org/w/index.php?title=史記/卷107&oldid=2540571
[1759]: https://zh.wikisource.org/w/index.php?title=史記/卷113&oldid=8735632
[1760]: https://zh.wikisource.org/w/index.php?title=史記/卷114&oldid=8735633
[1761]: https://zh.wikisource.org/w/index.php?title=史記/卷115&oldid=439220
[1762]: https://zh.wikisource.org/w/index.php?title=史記/卷116&oldid=7903636
[1764]: https://zh.wikisource.org/w/index.php?title=史記/卷118&oldid=7904122
[1765]: https://zh.wikisource.org/w/index.php?title=史記/卷119&oldid=7904123
[1766]: https://zh.wikisource.org/w/index.php?title=史記/卷120&oldid=9166127
[1769]: https://zh.wikisource.org/w/index.php?title=史記/卷123&oldid=8736799
[1772]: https://zh.wikisource.org/w/index.php?title=史記/卷126&oldid=2609358
[1776]: https://zh.wikisource.org/w/index.php?title=史記/卷130&oldid=2609362
[1781]: https://zh.wikisource.org/w/index.php?oldid=2567459
[1821]: https://zh.wikisource.org/w/index.php?oldid=1532655
[1827]: https://zh.wikisource.org/w/index.php?oldid=1517689
[1845]: https://zh.wikisource.org/w/index.php?oldid=1500502
[1854]: https://github.com/kanripo/KR2a0032/blob/144d5640186b8e519673e5603a18667e55b1f449/KR2a0032_001.txt
[1855]: https://github.com/kanripo/KR2a0032/blob/144d5640186b8e519673e5603a18667e55b1f449/KR2a0032_003.txt
[1856]: https://github.com/kanripo/KR2a0032/blob/144d5640186b8e519673e5603a18667e55b1f449/KR2a0032_004.txt
[1857]: https://github.com/kanripo/KR2a0032/blob/144d5640186b8e519673e5603a18667e55b1f449/KR2a0032_006.txt
[1858]: https://github.com/kanripo/KR2a0032/blob/144d5640186b8e519673e5603a18667e55b1f449/KR2a0032_009.txt
[1868]: https://github.com/kanripo/KR2a0032/blob/144d5640186b8e519673e5603a18667e55b1f449/KR2a0032_041.txt
[1871]: https://zh.wikisource.org/w/index.php?oldid=2258685
[1872]: https://github.com/kanripo/KR2a0032/blob/144d5640186b8e519673e5603a18667e55b1f449/KR2a0032_243.txt
[1898]: https://zh.wikisource.org/w/index.php?oldid=2634831
[1900]: https://zh.wikisource.org/w/index.php?oldid=2634831
[1903]: https://commons.wikimedia.org/w/index.php?oldid=979637190
[1904]: https://zh.wikisource.org/w/index.php?oldid=2634831
[1908]: https://commons.wikimedia.org/w/index.php?title=File:NLC892-411999017142-12779_%E4%BA%8C%E5%8D%81%E5%9B%9B%E5%8F%B2_%E7%AC%AC144%E5%86%8A.pdf&oldid=979637198
[1909]: https://zh.wikisource.org/w/index.php?title=%E5%AE%8B%E6%9B%B8/%E5%8D%B744&oldid=1746033
[1915]: https://zh.wikisource.org/w/index.php?oldid=2118581
[1920]: https://raw.githubusercontent.com/kanripo/KR2a0016/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_046.txt
[1921]: https://zh.wikisource.org/w/index.php?oldid=2118581
[1924]: https://zh.wikisource.org/w/index.php?oldid=2118581
[1936]: https://raw.githubusercontent.com/kanripo/KR2a0016/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_047.txt
[1939]: https://zh.wikisource.org/w/index.php?oldid=2190557
[1961]: https://zh.wikisource.org/w/index.php?oldid=1791560
[1963]: https://zh.wikisource.org/w/index.php?oldid=1791560
[1964]: https://zh.wikisource.org/w/index.php?oldid=1791560
[1965]: https://zh.wikisource.org/w/index.php?oldid=1791560
[1977]: https://zh.wikisource.org/w/index.php?oldid=2118585
[1987]: https://zh.wikisource.org/w/index.php?oldid=2118585
[1988]: https://zh.wikisource.org/w/index.php?oldid=2118585
[1989]: https://zh.wikisource.org/w/index.php?oldid=2118585
[1990]: https://zh.wikisource.org/w/index.php?oldid=2118585
[1991]: https://zh.wikisource.org/w/index.php?oldid=2118585
[1998]: https://zh.wikisource.org/w/index.php?oldid=2371899
[1999]: https://zh.wikisource.org/w/index.php?oldid=2371899
[2000]: https://zh.wikisource.org/w/index.php?oldid=2371899
[2001]: https://zh.wikisource.org/w/index.php?oldid=2371899
[2002]: https://zh.wikisource.org/w/index.php?oldid=2371899
[2003]: https://zh.wikisource.org/w/index.php?oldid=2371899
[2005]: https://zh.wikisource.org/w/index.php?oldid=2371899
[2006]: https://zh.wikisource.org/w/index.php?oldid=2371899
[2011]: https://zh.wikisource.org/w/index.php?oldid=2371899
[2013]: https://zh.wikisource.org/w/index.php?oldid=2371899
[2014]: https://zh.wikisource.org/w/index.php?oldid=2371899
[2015]: https://zh.wikisource.org/w/index.php?oldid=2371899
[2017]: https://zh.wikisource.org/w/index.php?oldid=2371899
[2018]: https://zh.wikisource.org/w/index.php?oldid=2371899
[2019]: https://zh.wikisource.org/w/index.php?oldid=2371899
[2020]: https://zh.wikisource.org/w/index.php?oldid=2371899
[2021]: https://zh.wikisource.org/w/index.php?oldid=2371899
[2022]: https://zh.wikisource.org/w/index.php?oldid=2371899
[2025]: https://zh.wikisource.org/w/index.php?oldid=2371899
[2033]: https://zh.wikisource.org/w/index.php?oldid=2190655
[2034]: https://zh.wikisource.org/w/index.php?oldid=2190655
[2035]: https://zh.wikisource.org/w/index.php?oldid=2190655
[2038]: https://zh.wikisource.org/w/index.php?oldid=1996685
[2039]: https://raw.githubusercontent.com/kanripo/KR2a0016/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_053.txt
[2040]: https://raw.githubusercontent.com/kanripo/KR2a0016/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_056.txt
[2043]: https://github.com/kanripo/KR2a0016/blob/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_058.txt
[2044]: https://raw.githubusercontent.com/kanripo/KR2a0016/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_059.txt
[2048]: https://zh.wikisource.org/w/index.php?title=%E5%AE%8B%E6%9B%B8/%E5%8D%B760&oldid=1996694
[2049]: https://zh.wikisource.org/w/index.php?title=宋書/卷61&oldid=2410188
[2053]: https://zh.wikisource.org/w/index.php?title=宋書/卷63&oldid=2118589
[2057]: https://zh.wikisource.org/w/index.php?oldid=2110981
[2061]: https://raw.githubusercontent.com/kanripo/KR2a0016/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_067.txt
[2062]: https://zh.wikisource.org/w/index.php?title=宋書/卷71&oldid=2485515
[2063]: https://commons.wikimedia.org/wiki/File:NLC892-411999017142-12246_二十四史_第148冊.pdf
[2064]: https://github.com/kanripo/KR2a0016/blob/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_071.txt
[2072]: https://zh.wikisource.org/w/index.php?oldid=1997726
[2084]: https://zh.wikisource.org/w/index.php?oldid=2069213
[2091]: https://github.com/kanripo/KR2a0016/blob/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_085.txt
[2092]: https://zh.wikisource.org/w/index.php?title=宋書/卷86&oldid=2069103
[2094]: https://zh.wikisource.org/w/index.php?title=宋書/卷88&oldid=2069210
[2095]: https://zh.wikisource.org/w/index.php?title=宋書/卷88&oldid=2069210
[2099]: https://zh.wikisource.org/w/index.php?oldid=2195614
[2100]: https://zh.wikisource.org/w/index.php?oldid=2195614
[2101]: https://zh.wikisource.org/w/index.php?oldid=2195614
[2102]: https://zh.wikisource.org/w/index.php?oldid=2195614
[2103]: https://zh.wikisource.org/w/index.php?oldid=2195614
[2120]: https://zh.wikisource.org/w/index.php?oldid=1962755
[2122]: https://zh.wikisource.org/w/index.php?oldid=1962755
[2123]: https://zh.wikisource.org/w/index.php?oldid=1962755
[2125]: https://zh.wikisource.org/w/index.php?oldid=2195835
[2129]: https://zh.wikisource.org/w/index.php?oldid=8230488
[2131]: https://zh.wikisource.org/w/index.php?oldid=2034222
[2132]: https://github.com/kanripo/KR2a0023/blob/250b9592f59c5f803e853616630294bd8d4e7b5b/KR2a0023_005.txt
[2136]: https://github.com/kanripo/KR2a0023/blob/250b9592f59c5f803e853616630294bd8d4e7b5b/KR2a0023_036.txt
[2137]: https://zh.wikisource.org/w/index.php?oldid=14167961
[2138]: https://zh.wikisource.org/w/index.php?oldid=2180375
[2141]: https://zh.wikisource.org/w/index.php?oldid=14167965
[2144]: https://zh.wikisource.org/w/index.php?oldid=14167969
[2145]: https://zh.wikisource.org/w/index.php?oldid=11122985
[2146]: https://zh.wikisource.org/w/index.php?oldid=11122985
[2147]: https://zh.wikisource.org/w/index.php?oldid=14167977
[2148]: https://zh.wikisource.org/w/index.php?oldid=2180371
[2151]: https://zh.wikisource.org/w/index.php?oldid=2180354
[2152]: https://zh.wikisource.org/w/index.php?oldid=582080
[2156]: https://zh.wikisource.org/w/index.php?oldid=14167989
[2162]: https://zh.wikisource.org/w/index.php?oldid=14167999
[2166]: https://zh.wikisource.org/w/index.php?oldid=2180376
[2167]: https://zh.wikisource.org/w/index.php?oldid=2180376
[2169]: https://zh.wikisource.org/w/index.php?oldid=11122990
[2171]: https://zh.wikisource.org/w/index.php?oldid=11122965
[2176]: https://zh.wikisource.org/w/index.php?oldid=14168023
[2182]: https://zh.wikisource.org/w/index.php?oldid=14168052
[2187]: https://zh.wikisource.org/w/index.php?oldid=2607174
[2209]: https://raw.githubusercontent.com/kanripo/KR2a0020/17b6525eb5aaa878b9640f5a61e90da934ce5fc4/KR2a0020_035.txt
[2214]: https://zh.wikisource.org/w/index.php?oldid=1516113
[2217]: https://zh.wikisource.org/w/index.php?oldid=14167497
[2219]: https://zh.wikisource.org/w/index.php?title=%E9%AD%8F%E6%9B%B8%2F%E5%8D%B758&oldid=2087998
[2220]: https://zh.wikisource.org/w/index.php?title=%E9%AD%8F%E6%9B%B8%2F%E5%8D%B758&oldid=2087998
[2221]: https://zh.wikisource.org/w/index.php?title=%E9%AD%8F%E6%9B%B8%2F%E5%8D%B758&oldid=2087998
[2225]: https://zh.wikisource.org/w/index.php?oldid=1513419
[2226]: https://zh.wikisource.org/w/index.php?title=魏書/卷67&oldid=468068
[2227]: https://zh.wikisource.org/w/index.php?oldid=14167556
[2229]: https://zh.wikisource.org/w/index.php?oldid=14167615
[2235]: https://commons.wikimedia.org/w/index.php?oldid=1130546999
[2236]: https://zh.wikisource.org/w/index.php?oldid=2004220
[2237]: https://commons.wikimedia.org/w/index.php?oldid=1130546999
[2241]: https://zh.wikisource.org/w/index.php?title=%E6%96%B0%E5%94%90%E6%9B%B8%2F%E5%8D%B7071%E4%B8%8B&oldid=2405769
[2243]: https://zh.wikisource.org/w/index.php?oldid=14169165
[2249]: https://zh.wikisource.org/w/index.php?oldid=14169186
[2252]: https://zh.wikisource.org/w/index.php?oldid=2432856
[2255]: https://zh.wikisource.org/w/index.php?oldid=14169212
[2256]: https://zh.wikisource.org/w/index.php?oldid=1757056
[2258]: https://zh.wikisource.org/w/index.php?oldid=14169214
[2267]: https://zh.wikisource.org/w/index.php?oldid=14169234
[2270]: https://zh.wikisource.org/w/index.php?oldid=14169239
[2271]: https://zh.wikisource.org/w/index.php?oldid=14169244
[2274]: https://zh.wikisource.org/w/index.php?oldid=14169246
[2275]: https://zh.wikisource.org/w/index.php?oldid=14169248
[2278]: https://zh.wikisource.org/w/index.php?oldid=14169258
[2279]: https://zh.wikisource.org/w/index.php?oldid=14169265
[2280]: https://zh.wikisource.org/w/index.php?oldid=14169267
[2285]: https://zh.wikisource.org/w/index.php?oldid=14169447
[2289]: https://www.quanxue.cn/ls_zhengshi/yuanshi/yuanshi01.html
[2290]: https://www.quanxue.cn/ls_zhengshi/yuanshi/yuanshi02.html
[2311]: https://zh.wikisource.org/w/index.php?oldid=14167777
[2313]: https://zh.wikisource.org/w/index.php?oldid=14167781
[2314]: https://zh.wikisource.org/w/index.php?oldid=14167785
[2317]: https://zh.wikisource.org/w/index.php?oldid=14167793
[2318]: https://zh.wikisource.org/w/index.php?oldid=14167793
[2320]: https://zh.wikisource.org/w/index.php?oldid=14167799
[2324]: https://zh.wikisource.org/w/index.php?oldid=14167809
[2327]: https://zh.wikisource.org/w/index.php?oldid=14167814
[2331]: https://zh.wikisource.org/w/index.php?oldid=2432541
[2332]: https://zh.wikisource.org/w/index.php?oldid=14167848
[2333]: https://zh.wikisource.org/w/index.php?oldid=2432546
[2341]: https://zh.wikisource.org/w/index.php?title=%E8%B3%87%E6%B2%BB%E9%80%9A%E9%91%91/%E5%8D%B7094&oldid=2312212
[2350]: https://zh.wikisource.org/w/index.php?oldid=1497680
[2354]: https://zh.wikisource.org/w/index.php?oldid=1552077
[2359]: https://zh.wikisource.org/w/index.php?oldid=803184
[2365]: https://zh.wikisource.org/w/index.php?oldid=1960991
[2378]: https://zh.wikisource.org/w/index.php?title=史記/卷013&oldid=2606991
[2380]: https://zh.wikisource.org/w/index.php?title=史記/卷015&oldid=2607002
[2381]: https://zh.wikisource.org/w/index.php?title=史記/卷016&oldid=2607007
[2383]: https://zh.wikisource.org/w/index.php?title=史記/卷018&oldid=9484995
[2384]: https://zh.wikisource.org/w/index.php?title=史記/卷019&oldid=6359260
