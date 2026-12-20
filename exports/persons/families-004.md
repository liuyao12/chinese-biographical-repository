# 人物 JSON 索引

可重建匯出，涵蓋目前已標註資料，包含明示選用的暫定跨篇同指；原 ID、證據與判讀均保留。並非全部史料或完整覆核。

程式可讀取 [index.json](index.json)，再依各筆 `path` 取得人物資料。重新產生：`python3 scripts/export_person_bundles.py`。

出生排行與籍貫結構化欄位仍在逐篇回填；缺欄位不代表來源沒有此資訊。提及頻次依固定見證的獨立位置計算；原始錨點完整保留，同位置節引重出另列raw／duplicate與對應群組，不代表來源權威度。

已接合父系見 [家族組裝資料](../../registry/family-assemblies.json)。`assembled_identity.person_id` 是共用家族根的組裝 ID，`source_person_ids` 保留各篇候選；父子及同指證據可由記錄 ID 回查。缺代節點另有 `ancestor_person_id`、`generation_distance` 與空值中間世代；父親空值不表示它另成一族。

點選家族標題可展開或收起後代。`*` 表示缺名世代，不建立人物，也不表示不同缺名位置是同一人。表內只列家族根後的 ID 尾碼；根人物以「根」表示，完整 ID 保留於家族標題及 JSON。最多提及來源另列一欄，同數並列；提及次數不代表史料優先權。已完成格式遷移的舊 ID 與 JSON 入口已撤除；待身份覆核的來源候選仍分存。

尚未連入同族的人物見 [獨立人物索引](unconnected.md)。

## 可展開家族


[第1頁](README.md) · [第2頁](families-002.md) · [第3頁](families-003.md) · [第4頁](families-004.md)

<details><summary><code>spx_gk1_rrr</code> 徐湛之（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 徐湛之 | [《南史・王曇首》][1359]、[《宋書・徐湛之 江湛 王僧綽》][2140]、[《宋書・徐湛之 江湛 王僧綽》][2138]、[《宋書・徐湛之 江湛 王僧綽》][2139] | [JSON](spx_gk1_rrr.json) |
| `A` | 徐湛之女（隨王誕妃，未名） | [《宋書・徐湛之 江湛 王僧綽》][2140] | [JSON](spx_gk1_rrr_A.json) |

</details>

<details><summary><code>sq3_9p2_9n3</code> 敬王（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 敬王 | [《史記・周本紀》][1742] | [JSON](sq3_9p2_9n3.json) |
| `A` | 元王 | [《史記・周本紀》][1742] | [JSON](sq3_9p2_9n3_A.json) |
| `AA` | 定王（介） | [《史記・周本紀》][1742] | [JSON](sq3_9p2_9n3_AA.json) |
| `AAA` | 哀王 | [《史記・周本紀》][1742] | [JSON](sq3_9p2_9n3_AAA.json) |

</details>

<details><summary><code>sqi_qy6_6bu</code> 杜靈啓（杜崱祖）（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 杜靈啓（杜崱祖） | [《梁書・胡僧祐 徐文盛 杜崱 兄岸 弟幼安 兄子龕 陰子春》][974] | [JSON](sqi_qy6_6bu.json) |
| `A` | 杜懷寶（杜崱父） | [《梁書・胡僧祐 徐文盛 杜崱 兄岸 弟幼安 兄子龕 陰子春》][974] | [JSON](sqi_qy6_6bu_A.json) |
| `AA` | 杜崱（京兆杜陵） | [《梁書・胡僧祐 徐文盛 杜崱 兄岸 弟幼安 兄子龕 陰子春》][974] | [JSON](sqi_qy6_6bu_AA.json) |
| `AB` | 杜岑（杜崱兄） | [《梁書・胡僧祐 徐文盛 杜崱 兄岸 弟幼安 兄子龕 陰子春》][974] | [JSON](sqi_qy6_6bu_AB.json) |
| `ABA` | 杜龕（杜岑子，王僧辯婿） | [《南史・江子一　胡僧祐　徐文盛　陰子春　杜崱　王琳　張彪》][1492] | [JSON](sqi_qy6_6bu_ABA.json) |

</details>

<details><summary><code>ssf_8zq_awl</code> 劉彊〔東海王，諸葛恪引古〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉彊〔東海王，諸葛恪引古〕 | [《後漢書・皇后紀》][242]、[《後漢書・竇融列傳》][251]、[《三國志・吳主五子傳》][1701] | [JSON](ssf_8zq_awl.json) |
| `A` | 沘陽公主 | [《後漢書・皇后紀》][242]、[《後漢書・皇后紀》][244]、[《後漢書・竇融列傳》][251] | [JSON](ssf_8zq_awl_A.json) |

</details>

<details><summary><code>sun_iqk_5jk</code> 孫堅父〔卷四十六未具名〕（40 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫堅父〔卷四十六未具名〕 | [《三國志・孫破虜討逆傳》][1591] | [JSON](sun_iqk_5jk.json) |
| `A` | 孫堅 | [《三國志・孫破虜討逆傳》][1591] | [JSON](sun_iqk_5jk_A.json) |
| `AA` | 孫仲謀（引古） | [《三國志・吳主傳》][1595] | [JSON](sun_iqk_5jk_AA.json) |
| `AAA` | 孫和〔字子孝〕 | [《三國志・吳主五子傳》][1702] | [JSON](sun_iqk_5jk_AAA.json) |
| `AAAA` | 孫德 | [《三國志・吳主五子傳》][1702] | [JSON](sun_iqk_5jk_AAAA.json) |
| `AAAB` | 孫謙〔孫和子、永安侯〕 | [《三國志・吳主五子傳》][1702] | [JSON](sun_iqk_5jk_AAAB.json) |
| `AAAC` | 孫俊〔張承外孫、孫和子〕 | [《三國志・吳主五子傳》][1702] | [JSON](sun_iqk_5jk_AAAC.json) |
| `AAAD` | 孫皓 | [《三國志・三嗣主傳》][1600] | [JSON](sun_iqk_5jk_AAAD.json) |
| `AAADA` | 孫瑾〔吳末太子、孫皓子〕 | [《三國志・三嗣主傳》][1600] | [JSON](sun_iqk_5jk_AAADA.json) |
| `AAB` | 孫霸〔魯王〕 | [《三國志・吳主五子傳》][1699] | [JSON](sun_iqk_5jk_AAB.json) |
| `AABA` | 孫基 | [《三國志・吳主五子傳》][1699] | [JSON](sun_iqk_5jk_AABA.json) |
| `AABB` | 孫壹〔孫霸子，吳志考證疑名字〕 | [《三國志・吳主五子傳》][1699] | [JSON](sun_iqk_5jk_AABB.json) |
| `AAC` | 孫登〔吳太子，字子高〕 | [《三國志・吳主五子傳》][1700] | [JSON](sun_iqk_5jk_AAC.json) |
| `AACA` | 孫璠 | [《三國志・吳主五子傳》][1700] | [JSON](sun_iqk_5jk_AACA.json) |
| `AACB` | 孫希 | [《三國志・吳主五子傳》][1700] | [JSON](sun_iqk_5jk_AACB.json) |
| `AACC` | 孫英〔孫登子、吳侯〕 | [《三國志・吳主五子傳》][1700] | [JSON](sun_iqk_5jk_AACC.json) |
| `AAD` | 孫慮〔建昌侯，字子智〕 | [《三國志・吳主五子傳》][1703] | [JSON](sun_iqk_5jk_AAD.json) |
| `AAE` | 孫奮〔齊王，字子揚〕 | [《三國志・吳主五子傳》][1701] | [JSON](sun_iqk_5jk_AAE.json) |
| `AAF` | 孫休（吳景帝，字子烈） | [《三國志・三嗣主傳》][1602] | [JSON](sun_iqk_5jk_AAF.json) |
| `AAFA` | 孫𩅦〔孫休太子、字莔〕 | [《三國志・三嗣主傳》][1602] | [JSON](sun_iqk_5jk_AAFA.json) |
| `AAFB` | 孫𩃙〔孫休次子、字𧟨〕 | [《三國志・三嗣主傳》][1602] | [JSON](sun_iqk_5jk_AAFB.json) |
| `AAFC` | 孫壾〔孫休子、字昷〕 | [《三國志・三嗣主傳》][1602] | [JSON](sun_iqk_5jk_AAFC.json) |
| `AAFD` | 孫𠅬〔孫休子、字㷏〕 | [《三國志・三嗣主傳》][1602] | [JSON](sun_iqk_5jk_AAFD.json) |
| `AAG` | 孫氏〔孫魯育、朱據妻〕 | [《三國志・妃嬪傳》][1621] | [JSON](sun_iqk_5jk_AAG.json) |
| `AAH` | 孫氏〔吳曆所載孫權中女、劉纂前妻〕 | [《三國志・妃嬪傳》][1611] | [JSON](sun_iqk_5jk_AAH.json) |
| `AAI` | 孫魯班 | [《三國志・妃嬪傳》][1621] | [JSON](sun_iqk_5jk_AAI.json) |
| `AB` | 孫氏〔孫權妹、劉備夫人〕 | [《三國志・龐統法正傳》][1587] | [JSON](sun_iqk_5jk_AB.json) |
| `AC` | 孫策 | [《三國志・孫破虜討逆傳》][1590] | [JSON](sun_iqk_5jk_AC.json) |
| `ACA` | 孫氏〔孫策女、顧邵妻〕 | [《三國志・張顧諸葛步傳》][1636] | [JSON](sun_iqk_5jk_ACA.json) |
| `ACB` | 孫氏〔孫策女、陸遜妻〕 | [《三國志・陸遜傳》][1697] | [JSON](sun_iqk_5jk_ACB.json) |
| `ACC` | 孫氏〔孫策女、朱紀妻〕 | [《三國志・朱治朱然呂範朱桓傳》][1683] | [JSON](sun_iqk_5jk_ACC.json) |
| `ACD` | 孫紹〔孫策子、上虞侯〕 | [《三國志・孫破虜討逆傳》][1590] | [JSON](sun_iqk_5jk_ACD.json) |
| `ACDA` | 孫奉〔上虞侯〕 | [《三國志・孫破虜討逆傳》][1590] | [JSON](sun_iqk_5jk_ACDA.json) |
| `AD` | 孫匡 | [《三國志・宗室傳》][1629] | [JSON](sun_iqk_5jk_AD.json) |
| `ADA` | 孫泰〔孫匡子、曹氏甥〕 | [《三國志・宗室傳》][1629] | [JSON](sun_iqk_5jk_ADA.json) |
| `ADAA` | 孫秀〔孫泰子、吳夏口督奔晉〕 | [《三國志・宗室傳》][1629] | [JSON](sun_iqk_5jk_ADAA.json) |
| `ADAAA` | 孫儉〔孫秀子、字仲節〕 | [《三國志・宗室傳》][1629] | [JSON](sun_iqk_5jk_ADAAA.json) |
| `AE` | 孫翊 | [《三國志・宗室傳》][1630] | [JSON](sun_iqk_5jk_AE.json) |
| `AEA` | 孫松 | [《三國志・宗室傳》][1631] | [JSON](sun_iqk_5jk_AEA.json) |
| `AF` | 孫朗 | [《三國志・孫破虜討逆傳》][1591]、[《三國志・宗室傳》][1629] | [JSON](sun_iqk_5jk_AF.json) |

</details>

<details><summary><code>svv_22p_5lj</code> 王諶〔字厚誠〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王諶〔字厚誠〕 | [《魏書・恩幸》][2327] | [JSON](svv_22p_5lj.json) |
| `A` | 王翔〔字元鳳〕 | [《魏書・恩幸》][2327] | [JSON](svv_22p_5lj_A.json) |

</details>

<details><summary><code>syc_ik6_bq5</code> 顧奉（9 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 顧奉 | [《三國志・張顧諸葛步傳》][1638] | [JSON](syc_ik6_bq5.json) |
| `**A` | 顧雍 | [《三國志・張顧諸葛步傳》][1638] | [JSON](syc_ik6_bq5_%2A%2AA.json) |
| `**AA` | 顧邵 | [《三國志・張顧諸葛步傳》][1636] | [JSON](syc_ik6_bq5_%2A%2AAA.json) |
| `**AAA` | 顧譚 | [《三國志・張顧諸葛步傳》][1637] | [JSON](syc_ik6_bq5_%2A%2AAAA.json) |
| `**AAB` | 顧承 | [《三國志・張顧諸葛步傳》][1637] | [JSON](syc_ik6_bq5_%2A%2AAAB.json) |
| `**AB` | 顧裕〔一名穆〕 | [《三國志・張顧諸葛步傳》][1638] | [JSON](syc_ik6_bq5_%2A%2AAB.json) |
| `**ABA` | 顧榮 | [《晉書・顧榮 紀瞻 賀循 薛兼》][605] | [JSON](syc_ik6_bq5_%2A%2AABA.json) |
| `**ABAA` | 顧毗〔顧榮子〕 | [《晉書・顧榮 紀瞻 賀循 薛兼》][605] | [JSON](syc_ik6_bq5_%2A%2AABAA.json) |
| `**AC` | 顧濟 | [《三國志・張顧諸葛步傳》][1638] | [JSON](syc_ik6_bq5_%2A%2AAC.json) |

</details>

<details><summary><code>szg_rhg_18d</code> 嚴畯（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 嚴畯 | [《三國志・張嚴程闞薛傳》][1655] | [JSON](szg_rhg_18d.json) |
| `A` | 嚴凱 | [《三國志・張嚴程闞薛傳》][1655] | [JSON](szg_rhg_18d_A.json) |
| `B` | 嚴爽 | [《三國志・張嚴程闞薛傳》][1655] | [JSON](szg_rhg_18d_B.json) |

</details>

<details><summary><code>t3o_f3m_uog</code> 解修（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 解修 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][517] | [JSON](t3o_f3m_uog.json) |
| `A` | 解系〔雍州刺史、六陌之役〕 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][517] | [JSON](t3o_f3m_uog_A.json) |

</details>

<details><summary><code>t4b_ak9_4nx</code> 裴曄（65 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 裴曄 | [《新唐書・宰相世系一上》][2343] | [JSON](t4b_ak9_4nx.json) |
| `A` | 裴茂 | [《後漢書・孝獻帝紀》][238]、[《晉書・陳騫 裴秀》][368]、[《新唐書・宰相世系一上》][2343] | [JSON](t4b_ak9_4nx_A.json) |
| `AA` | 裴潛 | [《三國志・劉司馬梁張溫賈傳》][1568] | [JSON](t4b_ak9_4nx_AA.json) |
| `AAA` | 裴秀 | [《晉書・陳騫 裴秀》][368]、[《晉書・王沈 荀顗 荀勖 馮紞》][377] | [JSON](t4b_ak9_4nx_AAA.json) |
| `AAAA` | 裴浚 | [《晉書・陳騫 裴秀》][368] | [JSON](t4b_ak9_4nx_AAAA.json) |
| `AAAAA` | 裴憬 | [《晉書・陳騫 裴秀》][368] | [JSON](t4b_ak9_4nx_AAAAA.json) |
| `AAAB` | 頠〔秀子，八裴之一〕 | [《晉書・山濤 王戎 郭舒 樂廣》][388] | [JSON](t4b_ak9_4nx_AAAB.json) |
| `AAABA` | 裴該 | [《晉書・陳騫 裴秀》][368] | [JSON](t4b_ak9_4nx_AAABA.json) |
| `AAABB` | 裴嵩 | [《晉書・陳騫 裴秀》][368] | [JSON](t4b_ak9_4nx_AAABB.json) |
| `AB` | 裴徽 | [《晉書・陳騫 裴秀》][369]、[《南齊書・裴叔業 崔慧景 張欣泰》][1215] | [JSON](t4b_ak9_4nx_AB.json) |
| `ABA` | 裴楷 | [《晉書・陳騫 裴秀》][369] | [JSON](t4b_ak9_4nx_ABA.json) |
| `ABAA` | 遜〔楷子〕 | [《晉書・陳騫 裴秀》][369] | [JSON](t4b_ak9_4nx_ABAA.json) |
| `ABAB` | 禮〔楷子〕 | [《晉書・陳騫 裴秀》][369] | [JSON](t4b_ak9_4nx_ABAB.json) |
| `ABAC` | 瓚〔楷子，字國寶〕 | [《晉書・陳騫 裴秀》][369] | [JSON](t4b_ak9_4nx_ABAC.json) |
| `ABAD` | 裴憲 | [《晉書・陳騫 裴秀》][369] | [JSON](t4b_ak9_4nx_ABAD.json) |
| `ABADA` | 㲄〔憲子，原字不改〕 | [《晉書・陳騫 裴秀》][369] | [JSON](t4b_ak9_4nx_ABADA.json) |
| `ABADB` | 挹〔憲子〕 | [《晉書・陳騫 裴秀》][369] | [JSON](t4b_ak9_4nx_ABADB.json) |
| `ABAE` | 楷女〔適衛瓘子〕 | [《晉書・陳騫 裴秀》][369] | [JSON](t4b_ak9_4nx_ABAE.json) |
| `ABAF` | 輿〔楷長子，字祖明〕 | [《晉書・陳騫 裴秀》][369] | [JSON](t4b_ak9_4nx_ABAF.json) |
| `ABB` | 裴黎（晉游擊將軍，裴徽子） | [《新唐書・宰相世系一上》][2344] | [JSON](t4b_ak9_4nx_ABB.json) |
| `ABBA` | 裴粹 | [《新唐書・宰相世系一上》][2344] | [JSON](t4b_ak9_4nx_ABBA.json) |
| `ABBAA` | 裴詵〔西眷〕 | [《新唐書・宰相世系一上》][2344] | [JSON](t4b_ak9_4nx_ABBAA.json) |
| `ABBAAA` | 裴劭〔西眷〕 | [《新唐書・宰相世系一上》][2344] | [JSON](t4b_ak9_4nx_ABBAAA.json) |
| `ABBAAAA` | 裴和 | [《新唐書・宰相世系一上》][2344] | [JSON](t4b_ak9_4nx_ABBAAAA.json) |
| `ABBAAAAA` | 裴鍾 | [《新唐書・宰相世系一上》][2344] | [JSON](t4b_ak9_4nx_ABBAAAAA.json) |
| `ABBAAAAAA` | 裴景惠 | [《北史・裴駿 裴延雋 裴佗 裴果 裴寬 裴俠 裴文舉 裴仁基》][34]、[《新唐書・宰相世系一上》][2344]、[新唐書卷71上宰相世系表（選列）][2536] | [JSON](t4b_ak9_4nx_ABBAAAAAA.json) |
| `ABBAAAAAAA` | 裴會 | [新唐書卷71上宰相世系表（選列）][2536] | [JSON](t4b_ak9_4nx_ABBAAAAAAA.json) |
| `ABBAAAAAAAA` | 裴韜 | [新唐書卷71上宰相世系表（選列）][2536] | [JSON](t4b_ak9_4nx_ABBAAAAAAAA.json) |
| `ABBAAAAAAAAA` | 裴融 | [《舊唐書・列傳第七: 裴寂 劉文靜》][772]、[新唐書卷71上宰相世系表（選列）][2536] | [JSON](t4b_ak9_4nx_ABBAAAAAAAAA.json) |
| `ABBAAAAAAAAAA` | 裴孝瑜 | [《舊唐書・列傳第七: 裴寂 劉文靜》][772]、[新唐書卷71上宰相世系表（選列）][2536] | [JSON](t4b_ak9_4nx_ABBAAAAAAAAAA.json) |
| `ABBAAAAAAAAAAA` | 裴該〔孝瑜子〕 | [新唐書卷71上宰相世系表（選列）][2536] | [JSON](t4b_ak9_4nx_ABBAAAAAAAAAAA.json) |
| `ABBAAAAAAAAAAB` | 裴褘 | [新唐書卷71上宰相世系表（選列）][2536] | [JSON](t4b_ak9_4nx_ABBAAAAAAAAAAB.json) |
| `ABBAAAAAAAAAAC` | 裴爽 | [新唐書卷71上宰相世系表（選列）][2536] | [JSON](t4b_ak9_4nx_ABBAAAAAAAAAAC.json) |
| `ABBAAAAAAAAAAD` | 裴寂 | [《舊唐書・列傳第七: 裴寂 劉文靜》][772] | [JSON](t4b_ak9_4nx_ABBAAAAAAAAAAD.json) |
| `ABBAAAAAAAAAADA` | 裴律師 | [《舊唐書・列傳第七: 裴寂 劉文靜》][772]、[《新唐書・劉文靜　裴寂》][2362] | [JSON](t4b_ak9_4nx_ABBAAAAAAAAAADA.json) |
| `ABBAAAAAAAAAADAA` | 裴承先 | [《舊唐書・列傳第七: 裴寂 劉文靜》][772]、[《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][784]、[《新唐書・則天皇后　中宗》][2338]、[《新唐書・劉文靜　裴寂》][2362]、[《資治通鑑・唐紀二十》][2510]、[新唐書卷71上宰相世系表（選列）][2536] | [JSON](t4b_ak9_4nx_ABBAAAAAAAAAADAA.json) |
| `ABBAAAAAAAAAADAB` | 裴承祿 | [新唐書卷71上宰相世系表（選列）][2536] | [JSON](t4b_ak9_4nx_ABBAAAAAAAAAADAB.json) |
| `ABBAAAAAAAAAADABA` | 裴景僊 | [新唐書卷71上宰相世系表（選列）][2536] | [JSON](t4b_ak9_4nx_ABBAAAAAAAAAADABA.json) |
| `ABBAAAAAAAAAADB` | 裴法師 | [新唐書卷71上宰相世系表（選列）][2536] | [JSON](t4b_ak9_4nx_ABBAAAAAAAAAADB.json) |
| `ABBAAAAAAAAAADC` | 裴氏〔趙王聘妃〕 | [《舊唐書・列傳第七: 裴寂 劉文靜》][772]、[《新唐書・劉文靜　裴寂》][2362] | [JSON](t4b_ak9_4nx_ABBAAAAAAAAAADC.json) |
| `ABBAAAAAAB` | 裴佗 | [《北史・裴駿 裴延雋 裴佗 裴果 裴寬 裴俠 裴文舉 裴仁基》][34] | [JSON](t4b_ak9_4nx_ABBAAAAAAB.json) |
| `ABBAAAAAABA` | 裴讓之 | [《北史・裴駿 裴延雋 裴佗 裴果 裴寬 裴俠 裴文舉 裴仁基》][34] | [JSON](t4b_ak9_4nx_ABBAAAAAABA.json) |
| `ABBAAAAAABAA` | 裴掞 | [《裴首兒墓誌・節錄》][169] | [JSON](t4b_ak9_4nx_ABBAAAAAABAA.json) |
| `ABBAAAAAABAAA` | 裴恭道 | [《裴首兒墓誌・節錄》][169] | [JSON](t4b_ak9_4nx_ABBAAAAAABAAA.json) |
| `ABBAAAAAABAAAA` | 裴首兒 | [《裴首兒墓誌・節錄》][169] | [JSON](t4b_ak9_4nx_ABBAAAAAABAAAA.json) |
| `ABBAAAAAABB` | 裴訥之 | [《北史・裴駿 裴延雋 裴佗 裴果 裴寬 裴俠 裴文舉 裴仁基》][34] | [JSON](t4b_ak9_4nx_ABBAAAAAABB.json) |
| `ABBAAAAAABBA` | 裴矩 | [《舊唐書・列傳第十三: 封倫 蕭瑀 裴矩 宇文士及》][781] | [JSON](t4b_ak9_4nx_ABBAAAAAABBA.json) |
| `ABBAAAAAABBAA` | 裴宣機 | [《舊唐書・列傳第十三: 封倫 蕭瑀 裴矩 宇文士及》][781]、[新唐書卷71上宰相世系表（選列）][2536] | [JSON](t4b_ak9_4nx_ABBAAAAAABBAA.json) |
| `ABBAAAAAABBAB` | 裴奉高 | [新唐書卷71上宰相世系表（選列）][2536] | [JSON](t4b_ak9_4nx_ABBAAAAAABBAB.json) |
| `ABBAAAAAABBABA` | 裴延慶 | [新唐書卷71上宰相世系表（選列）][2536] | [JSON](t4b_ak9_4nx_ABBAAAAAABBABA.json) |
| `ABBAAAAAABBAC` | 裴善昌 | [新唐書卷71上宰相世系表（選列）][2536] | [JSON](t4b_ak9_4nx_ABBAAAAAABBAC.json) |
| `ABBAAAAAABBAD` | 裴氏〔字淑英〕 | [《舊唐書・列女》][844]、[《新唐書・列女》][2404] | [JSON](t4b_ak9_4nx_ABBAAAAAABBAD.json) |
| `ABBAAAAAABBB` | 裴樊 | [《北史・裴駿 裴延雋 裴佗 裴果 裴寬 裴俠 裴文舉 裴仁基》][34] | [JSON](t4b_ak9_4nx_ABBAAAAAABBB.json) |
| `ABBAAAAAABC` | 裴諏之 | [《北史・裴駿 裴延雋 裴佗 裴果 裴寬 裴俠 裴文舉 裴仁基》][34] | [JSON](t4b_ak9_4nx_ABBAAAAAABC.json) |
| `ABBAAAAAABD` | 裴讞之 | [《北史・裴駿 裴延雋 裴佗 裴果 裴寬 裴俠 裴文舉 裴仁基》][34] | [JSON](t4b_ak9_4nx_ABBAAAAAABD.json) |
| `ABBAAAAAABE` | 裴謀之 | [《北史・裴駿 裴延雋 裴佗 裴果 裴寬 裴俠 裴文舉 裴仁基》][34] | [JSON](t4b_ak9_4nx_ABBAAAAAABE.json) |
| `ABBAAAAAABF` | 裴氏〔皇甫子熙嫂〕 | [《北史・外戚》][59] | [JSON](t4b_ak9_4nx_ABBAAAAAABF.json) |
| `ABBAB` | 裴暅 | [《新唐書・宰相世系一上》][2344] | [JSON](t4b_ak9_4nx_ABBAB.json) |
| `ABBB` | 裴苞 | [《新唐書・宰相世系一上》][2344] | [JSON](t4b_ak9_4nx_ABBB.json) |
| `ABC` | 康〔晉太子左率，子野遠祖〕 | [《晉書・陳騫 裴秀》][369] | [JSON](t4b_ak9_4nx_ABC.json) |
| `ABCA` | 盾〔康子〕 | [《晉書・陳騫 裴秀》][369] | [JSON](t4b_ak9_4nx_ABCA.json) |
| `ABCAA` | 盾女〔固妻〕 | [《晉書・陳騫 裴秀》][369] | [JSON](t4b_ak9_4nx_ABCAA.json) |
| `ABD` | 綽〔康弟，楷弟〕 | [《晉書・陳騫 裴秀》][369] | [JSON](t4b_ak9_4nx_ABD.json) |
| `ABDA` | 遐〔綽子〕 | [《晉書・陳騫 裴秀》][369] | [JSON](t4b_ak9_4nx_ABDA.json) |
| `AC` | 裴輯 | [《新唐書・宰相世系一上》][2343] | [JSON](t4b_ak9_4nx_AC.json) |

</details>

<details><summary><code>t6q_oe6_hom</code> 伏生（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 伏生 | [《史記・儒林列傳》][1842] | [JSON](t6q_oe6_hom.json) |
| `*A` | 伏生孫（未名） | [《史記・儒林列傳》][1842] | [JSON](t6q_oe6_hom_%2AA.json) |

</details>

<details><summary><code>t6x_0wm_0k5</code> 陸徽（字休猷，益州刺史）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陸徽（字休猷，益州刺史） | [《宋書・良吏》][2181] | [JSON](t6x_0wm_0k5.json) |
| `A` | 陸叡（陸徽子，陸杲父） | [《南史・陸澄　陸慧曉　陸杲》][1465]、[《宋書・良吏》][2182] | [JSON](t6x_0wm_0k5_A.json) |
| `AA` | 陸杲（字明霞） | [《南史・陸澄　陸慧曉　陸杲》][1465] | [JSON](t6x_0wm_0k5_AA.json) |

</details>

<details><summary><code>t76_cd9_n0w</code> 皇甫穆（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 皇甫穆 | [《隋書・列傳第3 劉昉 鄭譯 柳裘 皇甫績 盧賁》][2216] | [JSON](t76_cd9_n0w.json) |
| `A` | 皇甫道 | [《隋書・列傳第3 劉昉 鄭譯 柳裘 皇甫績 盧賁》][2216] | [JSON](t76_cd9_n0w_A.json) |
| `AA` | 皇甫績 | [《隋書・列傳第3 劉昉 鄭譯 柳裘 皇甫績 盧賁》][2216] | [JSON](t76_cd9_n0w_AA.json) |
| `AAA` | 皇甫偲 | [《隋書・列傳第3 劉昉 鄭譯 柳裘 皇甫績 盧賁》][2216] | [JSON](t76_cd9_n0w_AAA.json) |

</details>

<details><summary><code>t7q_vt4_ktj</code> 山（齊獻公）（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 山（齊獻公） | [《史記・齊太公世家》][1753] | [JSON](t7q_vt4_ktj.json) |
| `A` | 壽（齊武公） | [《史記・齊太公世家》][1753] | [JSON](t7q_vt4_ktj_A.json) |
| `AA` | 無忌（齊厲公） | [《史記・齊太公世家》][1753] | [JSON](t7q_vt4_ktj_AA.json) |
| `AAA` | 赤（齊文公） | [《史記・齊太公世家》][1753] | [JSON](t7q_vt4_ktj_AAA.json) |
| `AAAA` | 脫（齊成公） | [《史記・齊太公世家》][1753] | [JSON](t7q_vt4_ktj_AAAA.json) |
| `AAAAA` | 購（齊莊公） | [《史記・齊太公世家》][1753] | [JSON](t7q_vt4_ktj_AAAAA.json) |
| `AAAAAA` | 祿甫（齊釐公） | [《史記・齊太公世家》][1753] | [JSON](t7q_vt4_ktj_AAAAAA.json) |

</details>

<details><summary><code>t89_cwg_wjl</code> 司馬釋（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 司馬釋 | [《晉書・周浚 成公簡 苟晞 華軼 劉喬》][529] | [JSON](t89_cwg_wjl.json) |
| `A` | 司馬欽〔彭城王釋子、入嗣融〕 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][497] | [JSON](t89_cwg_wjl_A.json) |

</details>

<details><summary><code>t8a_uoo_qhb</code> 虞丘進（字豫之）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 虞丘進（字豫之） | [《宋書・孫處 蒯恩 劉鍾 虞丘進》][2070] | [JSON](t8a_uoo_qhb.json) |
| `A` | 虞丘耕（虞丘進子） | [《宋書・孫處 蒯恩 劉鍾 虞丘進》][2068]、[《宋書・孫處 蒯恩 劉鍾 虞丘進》][2069] | [JSON](t8a_uoo_qhb_A.json) |
| `AA` | 虞丘襲祖（虞丘耕子） | [《宋書・孫處 蒯恩 劉鍾 虞丘進》][2068]、[《宋書・孫處 蒯恩 劉鍾 虞丘進》][2072] | [JSON](t8a_uoo_qhb_AA.json) |

</details>

<details><summary><code>t9b_lqo_yfi</code> 熊縉（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 熊縉 | [《晉書・孫惠 熊遠 王鑒 陳頵 高崧》][642] | [JSON](t9b_lqo_yfi.json) |
| `A` | 熊鳴鵠 | [《晉書・孫惠 熊遠 王鑒 陳頵 高崧》][642] | [JSON](t9b_lqo_yfi_A.json) |

</details>

<details><summary><code>ta6_n0m_glj</code> 太戊（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 太戊 | [《史記・殷本紀》][1741] | [JSON](ta6_n0m_glj.json) |
| `A` | 中丁 | [《史記・殷本紀》][1741] | [JSON](ta6_n0m_glj_A.json) |

</details>

<details><summary><code>taw_n8v_eh1</code> 中康（12 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 中康 | [《史記・夏本紀》][1740] | [JSON](taw_n8v_eh1.json) |
| `A` | 相 | [《史記・夏本紀》][1740]、[《史記・吳太伯世家》][1752] | [JSON](taw_n8v_eh1_A.json) |
| `AA` | 少康 | [《史記・吳太伯世家》][1752] | [JSON](taw_n8v_eh1_AA.json) |
| `AAA` | 予（夏王） | [《史記・夏本紀》][1740] | [JSON](taw_n8v_eh1_AAA.json) |
| `AAAA` | 槐 | [《史記・夏本紀》][1740] | [JSON](taw_n8v_eh1_AAAA.json) |
| `AAAAA` | 芒 | [《史記・夏本紀》][1740] | [JSON](taw_n8v_eh1_AAAAA.json) |
| `AAAAAA` | 泄 | [《史記・夏本紀》][1740] | [JSON](taw_n8v_eh1_AAAAAA.json) |
| `AAAAAAA` | 不降 | [《史記・夏本紀》][1740]、[《史記・三代世表》][2519] | [JSON](taw_n8v_eh1_AAAAAAA.json) |
| `AAAAAAAA` | 孔甲 | [《史記・夏本紀》][1740] | [JSON](taw_n8v_eh1_AAAAAAAA.json) |
| `AAAAAAAAA` | 皋（夏王） | [《史記・夏本紀》][1740] | [JSON](taw_n8v_eh1_AAAAAAAAA.json) |
| `AAAAAAAAAA` | 發（夏王） | [《史記・夏本紀》][1740] | [JSON](taw_n8v_eh1_AAAAAAAAAA.json) |
| `AAAAAAAAAAA` | 桀 | [《史記・夏本紀》][1740] | [JSON](taw_n8v_eh1_AAAAAAAAAAA.json) |

</details>

<details><summary><code>tck_dvu_p53</code> 獨孤卿雲（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 獨孤卿雲 | [《全唐文・卷229》][1538] | [JSON](tck_dvu_p53.json) |
| `A` | 獨孤氏〔楊執一妻〕 | [《全唐文・卷229》][1538] | [JSON](tck_dvu_p53_A.json) |

</details>

<details><summary><code>tea_k9o_naj</code> 戴昌（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 戴昌 | [《晉書・劉隗 刁協 戴若思 周顗》][615] | [JSON](tea_k9o_naj.json) |
| `A` | 戴若思 | [《晉書・劉隗 刁協 戴若思 周顗》][615]、[《晉書・劉隗 刁協 戴若思 周顗》][625] | [JSON](tea_k9o_naj_A.json) |

</details>

<details><summary><code>tfy_qzo_rqx</code> 陸康（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陸康 | [《三國志・陸遜傳》][1697] | [JSON](tfy_qzo_rqx.json) |
| `A` | 陸績 | [《三國志・虞陸張駱陸吾朱傳》][1687] | [JSON](tfy_qzo_rqx_A.json) |
| `AA` | 陸宏 | [《三國志・虞陸張駱陸吾朱傳》][1687] | [JSON](tfy_qzo_rqx_AA.json) |
| `AB` | 陸睿 | [《三國志・虞陸張駱陸吾朱傳》][1687] | [JSON](tfy_qzo_rqx_AB.json) |
| `AC` | 陸鬱生 | [《三國志・虞陸張駱陸吾朱傳》][1687] | [JSON](tfy_qzo_rqx_AC.json) |

</details>

<details><summary><code>tig_euy_xnr</code> 于栗磾（39 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 于栗磾 | [《魏書・于栗磾》][2303] | [JSON](tig_euy_xnr.json) |
| `A` | 于洛拔 | [《魏書・于栗磾》][2303]、[《新唐書・宰相世系二下》][2350] | [JSON](tig_euy_xnr_A.json) |
| `AA` | 于烈 | [《魏書・于栗磾》][2303] | [JSON](tig_euy_xnr_AA.json) |
| `AAA` | 于祚 | [《魏書・于栗磾》][2303] | [JSON](tig_euy_xnr_AAA.json) |
| `AAAA` | 于若 | [《魏書・于栗磾》][2303] | [JSON](tig_euy_xnr_AAAA.json) |
| `AAAAA` | 于順 | [《魏書・于栗磾》][2303] | [JSON](tig_euy_xnr_AAAAA.json) |
| `AAAAAA` | 于馥 | [《魏書・于栗磾》][2303] | [JSON](tig_euy_xnr_AAAAAA.json) |
| `AAB` | 于忠〔字思賢〕 | [《魏書・于栗磾》][2303] | [JSON](tig_euy_xnr_AAB.json) |
| `AB` | 于敦 | [《魏書・于栗磾》][2303] | [JSON](tig_euy_xnr_AB.json) |
| `ABA` | 于昕 | [《魏書・于栗磾》][2303] | [JSON](tig_euy_xnr_ABA.json) |
| `ABAA` | 于揚仁 | [《魏書・于栗磾》][2303] | [JSON](tig_euy_xnr_ABAA.json) |
| `ABAB` | 于叉羅 | [《魏書・于栗磾》][2303] | [JSON](tig_euy_xnr_ABAB.json) |
| `AC` | 于果 | [《北史・于栗磾》][27]、[《魏書・于栗磾》][2303] | [JSON](tig_euy_xnr_AC.json) |
| `ACA` | 于礫 | [《魏書・于栗磾》][2303] | [JSON](tig_euy_xnr_ACA.json) |
| `ACAA` | 于暉〔礫子〕 | [《魏書・于栗磾》][2303] | [JSON](tig_euy_xnr_ACAA.json) |
| `ACAB` | 于道揚 | [《魏書・于栗磾》][2303] | [JSON](tig_euy_xnr_ACAB.json) |
| `ACB` | 于祇 | [《魏書・于栗磾》][2303] | [JSON](tig_euy_xnr_ACB.json) |
| `ACBA` | 于元伯 | [《魏書・于栗磾》][2303] | [JSON](tig_euy_xnr_ACBA.json) |
| `AD` | 于勁 | [《北史・于栗磾》][27] | [JSON](tig_euy_xnr_AD.json) |
| `ADA` | 于氏〔宣武順皇后〕 | [《北史・于栗磾》][27] | [JSON](tig_euy_xnr_ADA.json) |
| `AE` | 于洎 | [《新唐書・宰相世系二下》][2350] | [JSON](tig_euy_xnr_AE.json) |
| `AF` | 于天恩 | [《北史・于栗磾》][27]、[《新唐書・宰相世系二下》][2350] | [JSON](tig_euy_xnr_AF.json) |
| `AFA` | 于婆 | [《北史・于栗磾》][27]、[《新唐書・宰相世系二下》][2350] | [JSON](tig_euy_xnr_AFA.json) |
| `AFAA` | 于安定 | [《北史・于栗磾》][27]、[《新唐書・宰相世系二下》][2350] | [JSON](tig_euy_xnr_AFAA.json) |
| `AFAAA` | 于提 | [《新唐書・宰相世系二下》][2350] | [JSON](tig_euy_xnr_AFAAA.json) |
| `AFAAAA` | 于謹 | [《周書・列傳第7 寇洛 李弼 弟標 于謹 子寔》][2435] | [JSON](tig_euy_xnr_AFAAAA.json) |
| `AFAAAAA` | 于義 | [《隋書・列傳第4 于義 陰壽 竇榮定 元景山 源雄 豆盧勣 賀若誼》][2219] | [JSON](tig_euy_xnr_AFAAAAA.json) |
| `AFAAAAAA` | 于宣道 | [《隋書・列傳第4 于義 陰壽 竇榮定 元景山 源雄 豆盧勣 賀若誼》][2219] | [JSON](tig_euy_xnr_AFAAAAAA.json) |
| `AFAAAAAAA` | 于志寧 | [《舊唐書・列傳第二十八: 于志寧 高季輔 張行成》][812] | [JSON](tig_euy_xnr_AFAAAAAAA.json) |
| `AFAAAAAAAA` | 于立政 | [《舊唐書・列傳第二十八: 于志寧 高季輔 張行成》][812] | [JSON](tig_euy_xnr_AFAAAAAAAA.json) |
| `AFAAAAAB` | 于宣敏 | [《隋書・列傳第4 于義 陰壽 竇榮定 元景山 源雄 豆盧勣 賀若誼》][2219] | [JSON](tig_euy_xnr_AFAAAAAB.json) |
| `AFAAAAB` | 于寔 | [《周書・列傳第7 寇洛 李弼 弟標 于謹 子寔》][2435] | [JSON](tig_euy_xnr_AFAAAAB.json) |
| `AFAAAABA` | 于顗 | [《周書・列傳第7 寇洛 李弼 弟標 于謹 子寔》][2435] | [JSON](tig_euy_xnr_AFAAAABA.json) |
| `AFAAAABB` | 于仲文 | [《周書・列傳第7 寇洛 李弼 弟標 于謹 子寔》][2435] | [JSON](tig_euy_xnr_AFAAAABB.json) |
| `AFAAAABC` | 于象賢 | [《周書・列傳第7 寇洛 李弼 弟標 于謹 子寔》][2435] | [JSON](tig_euy_xnr_AFAAAABC.json) |
| `AFAAAAC` | 于翼 | [《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2450] | [JSON](tig_euy_xnr_AFAAAAC.json) |
| `AFAAAACA` | 于讓 | [《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2450] | [JSON](tig_euy_xnr_AFAAAACA.json) |
| `AFAAAACB` | 于璽 | [《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2450] | [JSON](tig_euy_xnr_AFAAAACB.json) |
| `AFAAAACC` | 于詮 | [《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2450] | [JSON](tig_euy_xnr_AFAAAACC.json) |

</details>

<details><summary><code>tkc_9z3_91l</code> 朱建（酈生陸賈列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 朱建 | [《史記・酈生陸賈列傳》][1818] | [JSON](tkc_9z3_91l.json) |
| `A` | 朱建子未名 | [《史記・酈生陸賈列傳》][1818] | [JSON](tkc_9z3_91l_A.json) |

</details>

<details><summary><code>tlt_5h1_n6y</code> 太丁（湯子）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 太丁（湯子） | [《史記・殷本紀》][1741] | [JSON](tlt_5h1_n6y.json) |
| `A` | 太甲 | [《史記・殷本紀》][1741] | [JSON](tlt_5h1_n6y_A.json) |
| `AA` | 沃丁 | [《史記・殷本紀》][1741] | [JSON](tlt_5h1_n6y_AA.json) |

</details>

<details><summary><code>tni_m8t_28z</code> 宇文泰（周文帝）（27 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 宇文泰（周文帝） | [《北史・后妃上》][15]、[《北史・后妃下》][16]、[《北史・朱瑞 叱列延慶 斛斯椿 賈顯度 樊子鵠 侯深 賀拔允 侯莫陳悅 念賢 梁覽 雷紹 毛遐 乙弗朗》][39]、[《北史・李弼 宇文貴 侯莫陳崇 王雄》][42]、[《周書・帝紀第1 文帝上》][2422]、[《周書・帝紀第3 孝閔帝》][2423]、[《周書・帝紀第4 明帝》][2425]、[《周書・帝紀第5 武帝上》][2426]、[《周書・列傳第5 文閔明武宣諸子》][2432]、[《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2450]、[《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2451] | [JSON](tni_m8t_28z.json) |
| `A` | 宇文氏（西魏廢帝皇后） | [《北史・后妃上》][15] | [JSON](tni_m8t_28z_A.json) |
| `B` | 宇文震〔宋獻公〕 | [《周書・列傳第5 文閔明武宣諸子》][2432] | [JSON](tni_m8t_28z_B.json) |
| `C` | 宇文直〔衞剌王〕 | [《周書・列傳第5 文閔明武宣諸子》][2432] | [JSON](tni_m8t_28z_C.json) |
| `D` | 宇文憲〔齊王〕 | [《周書・列傳第5 文閔明武宣諸子》][2432] | [JSON](tni_m8t_28z_D.json) |
| `E` | 宇文招〔趙王〕 | [《竇含生墓誌・節錄》][141]、[《周書・列傳第5 文閔明武宣諸子》][2432]、[《周書・列傳第5 文閔明武宣諸子》][2433] | [JSON](tni_m8t_28z_E.json) |
| `F` | 宇文儉〔譙孝王〕 | [《周書・列傳第5 文閔明武宣諸子》][2432]、[《周書・列傳第7 寇洛 李弼 弟標 于謹 子寔》][2435] | [JSON](tni_m8t_28z_F.json) |
| `G` | 宇文純〔陳王〕 | [《周書・列傳第5 文閔明武宣諸子》][2432] | [JSON](tni_m8t_28z_G.json) |
| `H` | 宇文盛〔越王〕 | [《周書・列傳第5 文閔明武宣諸子》][2432] | [JSON](tni_m8t_28z_H.json) |
| `I` | 宇文達〔代王〕 | [《周書・列傳第5 文閔明武宣諸子》][2432] | [JSON](tni_m8t_28z_I.json) |
| `J` | 宇文通〔冀康公〕 | [《周書・列傳第5 文閔明武宣諸子》][2432] | [JSON](tni_m8t_28z_J.json) |
| `K` | 宇文逌〔滕王〕 | [《周書・列傳第5 文閔明武宣諸子》][2432] | [JSON](tni_m8t_28z_K.json) |
| `L` | 宇文邕（周武帝） | [《周書・列傳第5 文閔明武宣諸子》][2432] | [JSON](tni_m8t_28z_L.json) |
| `LA` | 宇文氏〔清都公主〕 | [《北史・王盟 獨孤信 竇熾 賀蘭祥 叱列伏龜 閻慶 史寧 權景宣》][45] | [JSON](tni_m8t_28z_LA.json) |
| `LB` | 宇文贊〔漢王〕 | [《周書・列傳第5 文閔明武宣諸子》][2432] | [JSON](tni_m8t_28z_LB.json) |
| `LC` | 宇文贇（周宣帝） | [《隋書・后妃》][2213]、[《周書・帝紀第7 宣帝》][2429]、[《周書・帝紀第8 靜帝》][2430] | [JSON](tni_m8t_28z_LC.json) |
| `LCA` | 宇文闡（周靜帝） | [《周書・帝紀第8 靜帝》][2430] | [JSON](tni_m8t_28z_LCA.json) |
| `M` | 宇文毓（周明帝） | [《周書・列傳第5 文閔明武宣諸子》][2432] | [JSON](tni_m8t_28z_M.json) |
| `MA` | 宇文貞〔酆王〕 | [《周書・列傳第5 文閔明武宣諸子》][2432] | [JSON](tni_m8t_28z_MA.json) |
| `MB` | 宇文賢〔畢王〕 | [《周書・列傳第5 文閔明武宣諸子》][2432] | [JSON](tni_m8t_28z_MB.json) |
| `MC` | 宇文寔〔宋王〕 | [《周書・列傳第5 文閔明武宣諸子》][2432] | [JSON](tni_m8t_28z_MC.json) |
| `N` | 宇文氏〔周襄陽長公主〕 | [《北史・王盟 獨孤信 竇熾 賀蘭祥 叱列伏龜 閻慶 史寧 權景宣》][46]、[《舊唐書・后妃上》][769]、[《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2451] | [JSON](tni_m8t_28z_N.json) |
| `O` | 宇文覺（周孝閔帝） | [《北史・后妃下》][16]、[《周書・列傳第5 文閔明武宣諸子》][2432] | [JSON](tni_m8t_28z_O.json) |
| `OA` | 宇文康〔紀厲王〕 | [《周書・列傳第5 文閔明武宣諸子》][2432] | [JSON](tni_m8t_28z_OA.json) |
| `P` | 宇文氏〔平原公主〕 | [《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2450] | [JSON](tni_m8t_28z_P.json) |
| `Q` | 宇文氏〔義安長公主〕 | [《北史・李弼 宇文貴 侯莫陳崇 王雄》][42] | [JSON](tni_m8t_28z_Q.json) |
| `R` | 宇文氏〔賀拔緯妻〕 | [《北史・朱瑞 叱列延慶 斛斯椿 賈顯度 樊子鵠 侯深 賀拔允 侯莫陳悅 念賢 梁覽 雷紹 毛遐 乙弗朗》][39] | [JSON](tni_m8t_28z_R.json) |

</details>

<details><summary><code>tp8_bk2_zv1</code> 獨孤信〔河內郡公〕（11 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 獨孤信〔河內郡公〕 | [《周書・列傳第8 趙貴 獨孤信 侯莫陳崇 十二大將軍》][2436] | [JSON](tp8_bk2_zv1.json) |
| `A` | 獨孤氏〔周明敬皇后〕 | [《北史・后妃下》][17]、[《隋書・后妃》][2213]、[《周書・列傳第8 趙貴 獨孤信 侯莫陳崇 十二大將軍》][2436] | [JSON](tp8_bk2_zv1_A.json) |
| `B` | 獨孤氏〔唐元貞皇后〕 | [《新唐書・高祖》][2336]、[《周書・列傳第8 趙貴 獨孤信 侯莫陳崇 十二大將軍》][2436] | [JSON](tp8_bk2_zv1_B.json) |
| `C` | 獨孤善 | [《獨孤信墓誌・全文》][148]、[《周書・列傳第8 趙貴 獨孤信 侯莫陳崇 十二大將軍》][2436] | [JSON](tp8_bk2_zv1_C.json) |
| `D` | 獨孤藏 | [《獨孤信墓誌・全文》][148] | [JSON](tp8_bk2_zv1_D.json) |
| `E` | 獨孤震 | [《獨孤信墓誌・全文》][148] | [JSON](tp8_bk2_zv1_E.json) |
| `F` | 獨孤穆 | [《周書・列傳第8 趙貴 獨孤信 侯莫陳崇 十二大將軍》][2436] | [JSON](tp8_bk2_zv1_F.json) |
| `G` | 獨孤順 | [《周書・列傳第8 趙貴 獨孤信 侯莫陳崇 十二大將軍》][2436] | [JSON](tp8_bk2_zv1_G.json) |
| `H` | 獨孤陁 | [《周書・列傳第8 趙貴 獨孤信 侯莫陳崇 十二大將軍》][2436] | [JSON](tp8_bk2_zv1_H.json) |
| `I` | 獨孤羅 | [《周書・列傳第8 趙貴 獨孤信 侯莫陳崇 十二大將軍》][2436] | [JSON](tp8_bk2_zv1_I.json) |
| `J` | 獨孤氏（隋文獻皇后） | [《隋書・帝紀第3 煬帝上》][2207]、[《隋書・后妃》][2213]、[《隋書・列傳第10 文四子》][2229]、[《周書・列傳第8 趙貴 獨孤信 侯莫陳崇 十二大將軍》][2436] | [JSON](tp8_bk2_zv1_J.json) |

</details>

<details><summary><code>tpj_u6z_dq1</code> 劉景彥（劉師知父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉景彥（劉師知父） | [《陳書・列傳第十: 趙知禮 蔡景歷 劉師知 謝岐》][96] | [JSON](tpj_u6z_dq1.json) |
| `A` | 劉師知（陳中書舍人） | [《陳書・皇后》][82] | [JSON](tpj_u6z_dq1_A.json) |

</details>

<details><summary><code>tq8_cse_vib</code> 陳訢（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陳訢 | [《晉書・孫惠 熊遠 王鑒 陳頵 高崧》][636] | [JSON](tq8_cse_vib.json) |
| `A` | 陳頵 | [《晉書・孫惠 熊遠 王鑒 陳頵 高崧》][636] | [JSON](tq8_cse_vib_A.json) |

</details>

<details><summary><code>tut_0t1_tb8</code> 朱然〔字義封〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 朱然〔字義封〕 | [《三國志・朱治朱然呂範朱桓傳》][1681] | [JSON](tut_0t1_tb8.json) |
| `A` | 施績 | [《三國志・朱治朱然呂範朱桓傳》][1679] | [JSON](tut_0t1_tb8_A.json) |

</details>

<details><summary><code>txj_z8z_5me</code> 肅侯（趙世家候選）（8 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 肅侯 | [《史記・趙世家》][1764] | [JSON](txj_z8z_5me.json) |
| `A` | 趙武靈王 | [《史記・趙世家》][1764] | [JSON](txj_z8z_5me_A.json) |
| `AA` | 公子章 | [《史記・趙世家》][1764] | [JSON](txj_z8z_5me_AA.json) |
| `AB` | 何 | [《史記・趙世家》][1764] | [JSON](txj_z8z_5me_AB.json) |
| `ABA` | 丹 | [《史記・平原君虞卿列傳》][1797] | [JSON](txj_z8z_5me_ABA.json) |
| `ABAA` | 偃 | [《史記・趙世家》][1764] | [JSON](txj_z8z_5me_ABAA.json) |
| `ABAAA` | 趙王遷 | [《史記・趙世家》][1764] | [JSON](txj_z8z_5me_ABAAA.json) |
| `ABAAB` | 代王嘉 | [《史記・秦始皇本紀》][1744]、[《史記・六國年表》][2521] | [JSON](txj_z8z_5me_ABAAB.json) |

</details>

<details><summary><code>ty3_b5z_pfs</code> 范師蔓（扶南王）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 范師蔓（扶南王） | [《南齊書・蠻 東南夷》][1241] | [JSON](ty3_b5z_pfs.json) |
| `A` | 金生（范師蔓子） | [《南齊書・蠻 東南夷》][1241] | [JSON](ty3_b5z_pfs_A.json) |
| `B` | 長（范師蔓少子） | [《南齊書・蠻 東南夷》][1241] | [JSON](ty3_b5z_pfs_B.json) |

</details>

<details><summary><code>tyd_5an_o3d</code> 周恂（周顒父，歸鄉相）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 周恂（周顒父，歸鄉相） | [《南齊書・張融 周顒》][1143] | [JSON](tyd_5an_o3d.json) |
| `A` | 周顒（字彥倫，汝南安城人） | [《南齊書・張融 周顒》][1143] | [JSON](tyd_5an_o3d_A.json) |

</details>

<details><summary><code>tyh_fzo_pb6</code> 懷慎（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 懷慎 | [《宋書・王鎮惡 檀韶 向靖 劉懷慎 劉粹》][1987]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][2012]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][2014] | [JSON](tyh_fzo_pb6.json) |
| `A` | 劉榮祖（劉懷慎庶長子） | [《宋書・王鎮惡 檀韶 向靖 劉懷慎 劉粹》][1987]、[《宋書・朱齡石 毛脩之 傅弘之》][2045] | [JSON](tyh_fzo_pb6_A.json) |
| `B` | 蔚祖 | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][2012]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][2014] | [JSON](tyh_fzo_pb6_B.json) |
| `BA` | 道存 | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][2008]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][2012] | [JSON](tyh_fzo_pb6_BA.json) |

</details>

<details><summary><code>tz9_dhl_ifo</code> 樛樂（南越列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 樛樂 | [《史記・南越列傳》][1834] | [JSON](tz9_dhl_ifo.json) |
| `A` | 廣德 | [《史記・建元以來侯者年表》][2526] | [JSON](tz9_dhl_ifo_A.json) |

</details>

<details><summary><code>tze_8ng_ef5</code> 盧紹之（字子緒，范陽人）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 盧紹之（字子緒，范陽人） | [《南齊書・魏虜》][1239] | [JSON](tze_8ng_ef5.json) |
| `A` | 盧奐（盧紹之子） | [《南齊書・魏虜》][1239] | [JSON](tze_8ng_ef5_A.json) |

</details>

<details><summary><code>u3k_51j_4ul</code> 薛廣（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 薛廣 | [《宋書・薛安都 沈文秀 崔道固》][2173] | [JSON](u3k_51j_4ul.json) |
| `A` | 薛安都 | [《北史・崔光 崔亮》][37]、[《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2298] | [JSON](u3k_51j_4ul_A.json) |

</details>

<details><summary><code>u3z_kcn_2cf</code> 崔敬友（11 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 崔敬友 | [《崔混墓誌・節錄》][139] | [JSON](u3z_kcn_2cf.json) |
| `A` | 崔鵾 | [《北史・崔光 崔亮》][36]、[《崔鴻墓誌・節錄》][138]、[《魏書・崔光》][2322] | [JSON](u3z_kcn_2cf_A.json) |
| `B` | 崔鷫 | [《崔鴻墓誌・節錄》][138] | [JSON](u3z_kcn_2cf_B.json) |
| `C` | 崔鴻 | [《魏書・崔光》][2322] | [JSON](u3z_kcn_2cf_C.json) |
| `CA` | 崔子文 | [《崔鴻墓誌・節錄》][138] | [JSON](u3z_kcn_2cf_CA.json) |
| `CB` | 崔子真 | [《崔鴻墓誌・節錄》][138] | [JSON](u3z_kcn_2cf_CB.json) |
| `CC` | 崔子長 | [《崔鴻墓誌・節錄》][138] | [JSON](u3z_kcn_2cf_CC.json) |
| `CD` | 崔子發 | [《崔鴻墓誌・節錄》][138] | [JSON](u3z_kcn_2cf_CD.json) |
| `CE` | 崔子房 | [《崔鴻墓誌・節錄》][138] | [JSON](u3z_kcn_2cf_CE.json) |
| `CF` | 崔元華 | [《崔鴻墓誌・節錄》][138] | [JSON](u3z_kcn_2cf_CF.json) |
| `CG` | 崔混 | [《北史・崔光 崔亮》][36]、[《崔混墓誌・節錄》][139]、[《魏書・崔光》][2322] | [JSON](u3z_kcn_2cf_CG.json) |

</details>

<details><summary><code>u40_zod_c8p</code> 虞𩦎（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 虞𩦎 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][676]、[《世說新語・品藻》][1896] | [JSON](u40_zod_c8p.json) |
| `A` | 虞谷 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][676] | [JSON](u40_zod_c8p_A.json) |

</details>

<details><summary><code>u5p_0ho_1em</code> 長孫仁〔南部大人〕（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 長孫仁〔南部大人〕 | [《北史・長孫嵩 長孫道生 長孫肥》][26] | [JSON](u5p_0ho_1em.json) |
| `A` | 長孫嵩 | [《北史・長孫嵩 長孫道生 長孫肥》][26] | [JSON](u5p_0ho_1em_A.json) |
| `AA` | 長孫頹 | [《北史・長孫嵩 長孫道生 長孫肥》][26] | [JSON](u5p_0ho_1em_AA.json) |
| `AAA` | 長孫敦〔字孝友〕 | [《北史・長孫嵩 長孫道生 長孫肥》][26] | [JSON](u5p_0ho_1em_AAA.json) |
| `AAAA` | 長孫道〔字念僧〕 | [《北史・長孫嵩 長孫道生 長孫肥》][26] | [JSON](u5p_0ho_1em_AAAA.json) |
| `AAAAA` | 長孫悅 | [《北史・長孫嵩 長孫道生 長孫肥》][26] | [JSON](u5p_0ho_1em_AAAAA.json) |

</details>

<details><summary><code>u61_ylg_6av</code> 石季龍（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 石季龍 | [《晉書・邵續 李矩 段匹磾 魏浚 郭默》][541] | [JSON](u61_ylg_6av.json) |
| `A` | 石世 | [《晉書・孝宗穆帝 哀帝 廢帝海西公》][338] | [JSON](u61_ylg_6av_A.json) |

</details>

<details><summary><code>u63_dpj_nji</code> 夏侯淳〔字孝沖、弋陽太守〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 夏侯淳〔字孝沖、弋陽太守〕 | [《晉書・夏侯湛 潘岳 張載》][438] | [JSON](u63_dpj_nji.json) |
| `A` | 夏侯承〔字文子、晉南平太守〕 | [《晉書・夏侯湛 潘岳 張載》][436] | [JSON](u63_dpj_nji_A.json) |

</details>

<details><summary><code>u6r_u8t_vd8</code> 陶丹（18 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陶丹 | [《晉書・劉弘 陶侃》][590] | [JSON](u6r_u8t_vd8.json) |
| `A` | 陶侃 | [《晉書・劉弘 陶侃》][590] | [JSON](u6r_u8t_vd8_A.json) |
| `AA` | 陶氏〔陶侃第十女、孟嘉妻〕 | — | [JSON](u6r_u8t_vd8_AA.json) |
| `AB` | 陶琦 | [《晉書・劉弘 陶侃》][589]、[《晉書・劉弘 陶侃》][592] | [JSON](u6r_u8t_vd8_AB.json) |
| `AC` | 陶旗 | [《晉書・劉弘 陶侃》][589]、[《晉書・劉弘 陶侃》][591] | [JSON](u6r_u8t_vd8_AC.json) |
| `ACA` | 陶定 | [《晉書・劉弘 陶侃》][591] | [JSON](u6r_u8t_vd8_ACA.json) |
| `ACAA` | 陶襲之 | [《晉書・劉弘 陶侃》][591] | [JSON](u6r_u8t_vd8_ACAA.json) |
| `ACAAA` | 陶謙之 | [《晉書・劉弘 陶侃》][591] | [JSON](u6r_u8t_vd8_ACAAA.json) |
| `AD` | 陶岱 | [《晉書・劉弘 陶侃》][586]、[《晉書・劉弘 陶侃》][589] | [JSON](u6r_u8t_vd8_AD.json) |
| `AE` | 陶稱 | [《晉書・王導》][580] | [JSON](u6r_u8t_vd8_AE.json) |
| `AF` | 陶瞻〔本紀來源局部〕 | [《晉書・劉弘 陶侃》][590]、[《晉書・叛臣一》][720] | [JSON](u6r_u8t_vd8_AF.json) |
| `AFA` | 陶弘〔陶瞻子，襲陶侃爵〕 | [《晉書・劉弘 陶侃》][594] | [JSON](u6r_u8t_vd8_AFA.json) |
| `AFAA` | 陶綽之 | [《晉書・劉弘 陶侃》][594] | [JSON](u6r_u8t_vd8_AFAA.json) |
| `AFAAA` | 陶延壽 | [《晉書・劉弘 陶侃》][594]、[《晉書・叛臣二》][723] | [JSON](u6r_u8t_vd8_AFAAA.json) |
| `AG` | 陶洪 | [《晉書・劉弘 陶侃》][588]、[《晉書・劉弘 陶侃》][589]、[《晉書・劉弘 陶侃》][590] | [JSON](u6r_u8t_vd8_AG.json) |
| `AH` | 陶范 | [《晉書・劉弘 陶侃》][587]、[《晉書・劉弘 陶侃》][589] | [JSON](u6r_u8t_vd8_AH.json) |
| `AI` | 陶斌 | [《晉書・劉弘 陶侃》][584]、[《晉書・劉弘 陶侃》][589]、[《晉書・劉弘 陶侃》][590]、[《晉書・劉弘 陶侃》][594] | [JSON](u6r_u8t_vd8_AI.json) |
| `AJ` | 陶夏 | [《晉書・劉弘 陶侃》][594] | [JSON](u6r_u8t_vd8_AJ.json) |

</details>

<details><summary><code>u7b_5aq_5wa</code> 薛德充（10 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 薛德充 | [《薛崇允墓誌・節錄》][186] | [JSON](u7b_5aq_5wa.json) |
| `A` | 薛懷昱 | [《薛崇簡墓誌・節錄》][185]、[《薛崇允墓誌・節錄》][186] | [JSON](u7b_5aq_5wa_A.json) |
| `AA` | 薛瓘 | [《薛崇簡墓誌・節錄》][185]、[《薛崇允墓誌・節錄》][186]、[《新唐書・諸帝公主》][2358] | [JSON](u7b_5aq_5wa_AA.json) |
| `AAA` | 薛顗 | [《資治通鑑・唐紀二十》][2511] | [JSON](u7b_5aq_5wa_AAA.json) |
| `AAB` | 薛緒 | [《資治通鑑・唐紀二十》][2511] | [JSON](u7b_5aq_5wa_AAB.json) |
| `AABA` | 薛崇允 | [《薛崇允墓誌・節錄》][186] | [JSON](u7b_5aq_5wa_AABA.json) |
| `AABAA` | 薛因 | [《薛崇允墓誌・節錄》][186] | [JSON](u7b_5aq_5wa_AABAA.json) |
| `AABAB` | 薛固 | [《薛崇允墓誌・節錄》][186] | [JSON](u7b_5aq_5wa_AABAB.json) |
| `AAC` | 薛紹 | [《新唐書・諸帝公主》][2358]、[《資治通鑑・唐紀二十》][2511] | [JSON](u7b_5aq_5wa_AAC.json) |
| `AACA` | 薛崇簡 | [《新唐書・諸帝公主》][2358] | [JSON](u7b_5aq_5wa_AACA.json) |

</details>

<details><summary><code>u87_cc1_7vm</code> 田儋（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 田儋 | [《史記・田儋列傳》][1815] | [JSON](u87_cc1_7vm.json) |
| `A` | 田市 | [《史記・田儋列傳》][1815] | [JSON](u87_cc1_7vm_A.json) |

</details>

<details><summary><code>u9s_w6j_8mc</code> 桓顥（42 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 桓顥 | [《晉書・桓彝》][655] | [JSON](u9s_w6j_8mc.json) |
| `A` | 桓彝 | [《晉書・桓彝》][655] | [JSON](u9s_w6j_8mc_A.json) |
| `AA` | 桓溫 | [《晉書・叛臣一》][719] | [JSON](u9s_w6j_8mc_AA.json) |
| `AAA` | 桓熙 | [《晉書・叛臣一》][719] | [JSON](u9s_w6j_8mc_AAA.json) |
| `AAB` | 桓濟 | [《晉書・叛臣一》][719] | [JSON](u9s_w6j_8mc_AAB.json) |
| `AABA` | 桓亮 | [《晉書・叛臣二》][723] | [JSON](u9s_w6j_8mc_AABA.json) |
| `AAC` | 桓歆 | [《晉書・叛臣二》][723] | [JSON](u9s_w6j_8mc_AAC.json) |
| `AAD` | 桓禕 | [《晉書・叛臣一》][719] | [JSON](u9s_w6j_8mc_AAD.json) |
| `AAE` | 桓偉 | [《晉書・叛臣二》][723] | [JSON](u9s_w6j_8mc_AAE.json) |
| `AAEA` | 桓浚 | [《晉書・叛臣二》][723] | [JSON](u9s_w6j_8mc_AAEA.json) |
| `AAEB` | 桓邈 | [《晉書・叛臣二》][723] | [JSON](u9s_w6j_8mc_AAEB.json) |
| `AAF` | 桓玄 | [《晉書・叛臣二》][723] | [JSON](u9s_w6j_8mc_AAF.json) |
| `AAFA` | 桓升 | [《晉書・叛臣二》][723] | [JSON](u9s_w6j_8mc_AAFA.json) |
| `AAG` | 桓氏（字伯子，桓溫第二女） | [《世說新語・方正》][1874] | [JSON](u9s_w6j_8mc_AAG.json) |
| `AB` | 桓雲 | [《晉書・桓彝》][655] | [JSON](u9s_w6j_8mc_AB.json) |
| `AB*A` | 桓放之 | [《晉書・叛臣二》][723] | [JSON](u9s_w6j_8mc_AB%2AA.json) |
| `ABA` | 桓序 | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][2013] | [JSON](u9s_w6j_8mc_ABA.json) |
| `AC` | 桓豁 | [《晉書・桓彝》][655] | [JSON](u9s_w6j_8mc_AC.json) |
| `ACA` | 桓石虔 | [《晉書・桓彝》][655] | [JSON](u9s_w6j_8mc_ACA.json) |
| `ACAA` | 桓誕 | [《晉書・桓彝》][655] | [JSON](u9s_w6j_8mc_ACAA.json) |
| `ACAB` | 桓洪 | [《晉書・桓彝》][655] | [JSON](u9s_w6j_8mc_ACAB.json) |
| `ACAC` | 桓振 | [《晉書・桓彝》][655] | [JSON](u9s_w6j_8mc_ACAC.json) |
| `ACB` | 桓石秀 | [《晉書・桓彝》][655] | [JSON](u9s_w6j_8mc_ACB.json) |
| `ACBA` | 桓稚玉 | [《晉書・桓彝》][655] | [JSON](u9s_w6j_8mc_ACBA.json) |
| `ACC` | 桓石民 | [《晉書・桓彝》][655] | [JSON](u9s_w6j_8mc_ACC.json) |
| `ACD` | 桓石生 | [《晉書・桓彝》][655] | [JSON](u9s_w6j_8mc_ACD.json) |
| `ACE` | 桓石綏 | [《晉書・桓彝》][655] | [JSON](u9s_w6j_8mc_ACE.json) |
| `ACF` | 桓石康 | [《晉書・叛臣二》][723] | [JSON](u9s_w6j_8mc_ACF.json) |
| `ACG` | 桓權 | [《晉書・叛臣二》][723] | [JSON](u9s_w6j_8mc_ACG.json) |
| `AD` | 桓秘 | [《晉書・桓彝》][655] | [JSON](u9s_w6j_8mc_AD.json) |
| `ADA` | 桓蔚 | [《晉書・叛臣二》][723] | [JSON](u9s_w6j_8mc_ADA.json) |
| `AE` | 桓沖 | [《晉書・桓彝》][655] | [JSON](u9s_w6j_8mc_AE.json) |
| `AEA` | 桓嗣 | [《晉書・桓彝》][655] | [JSON](u9s_w6j_8mc_AEA.json) |
| `AEAA` | 桓胤 | [《晉書・叛臣二》][723] | [JSON](u9s_w6j_8mc_AEAA.json) |
| `AEB` | 桓謙 | [《晉書・桓彝》][655] | [JSON](u9s_w6j_8mc_AEB.json) |
| `AEC` | 桓修 | [《晉書・桓彝》][655] | [JSON](u9s_w6j_8mc_AEC.json) |
| `AECA` | 桓修長女〔王琨妻〕 | — | [JSON](u9s_w6j_8mc_AECA.json) |
| `AECB` | 桓修小女〔庾敬度妻〕 | — | [JSON](u9s_w6j_8mc_AECB.json) |
| `AED` | 桓崇 | [《晉書・桓彝》][655] | [JSON](u9s_w6j_8mc_AED.json) |
| `AEE` | 桓弘 | [《晉書・桓彝》][655]、[《晉書・叛臣二》][723] | [JSON](u9s_w6j_8mc_AEE.json) |
| `AEF` | 桓羨 | [《晉書・桓彝》][655] | [JSON](u9s_w6j_8mc_AEF.json) |
| `AEG` | 桓怡 | [《晉書・桓彝》][655] | [JSON](u9s_w6j_8mc_AEG.json) |

</details>

<details><summary><code>uay_2h8_ps8</code> 師（陳悼太子）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 師（陳悼太子） | [《史記・陳杞世家》][1757] | [JSON](uay_2h8_ps8.json) |
| `A` | 吳（陳惠公） | [《史記・陳杞世家》][1757] | [JSON](uay_2h8_ps8_A.json) |
| `AA` | 柳（陳懷公） | [《史記・陳杞世家》][1757] | [JSON](uay_2h8_ps8_AA.json) |
| `AAA` | 越（陳湣公） | [《史記・陳杞世家》][1757] | [JSON](uay_2h8_ps8_AAA.json) |

</details>

<details><summary><code>uc9_bup_ecd</code> 完顏珣（金宣宗）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 完顏珣（金宣宗） | [《金史・本紀第十四: 宣宗上》][284]、[《金史・本紀第十七: 哀宗上》][285] | [JSON](uc9_bup_ecd.json) |
| `A` | 完顏守緒（金哀宗） | [《金史・本紀第十七: 哀宗上》][285] | [JSON](uc9_bup_ecd_A.json) |

</details>

<details><summary><code>uei_vr9_n3j</code> 竇長君（絳侯周勃世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 竇長君 | [《史記・絳侯周勃世家》][1778] | [JSON](uei_vr9_n3j.json) |
| `A` | 彭祖 | [《史記・絳侯周勃世家》][1778] | [JSON](uei_vr9_n3j_A.json) |

</details>

<details><summary><code>ufr_eoj_xit</code> 石奢父（未名）（循吏列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 石奢父（未名） | [《史記・循吏列傳》][1840] | [JSON](ufr_eoj_xit.json) |
| `A` | 石奢 | [《史記・循吏列傳》][1840] | [JSON](ufr_eoj_xit_A.json) |

</details>

<details><summary><code>uia_am7_3bo</code> 房謨（44 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 房謨 | [《北史・孫搴 陳元康 杜弼 子臺卿 房謨 子恭懿 張纂 張亮 趙起 徐遠 張曜 王峻 王紘 敬顯雋 平鑒 唐邕 白建 元文遙 趙彥深 赫連 子悅 馮子琮 子慈明 郎基 子茂》][41] | [JSON](uia_am7_3bo.json) |
| `A` | 房廣 | [《北史・孫搴 陳元康 杜弼 子臺卿 房謨 子恭懿 張纂 張亮 趙起 徐遠 張曜 王峻 王紘 敬顯雋 平鑒 唐邕 白建 元文遙 趙彥深 赫連 子悅 馮子琮 子慈明 郎基 子茂》][41]、[新唐書卷71下宰相世系表（選列）][2541] | [JSON](uia_am7_3bo_A.json) |
| `B` | 房恭懿 | [《北史・孫搴 陳元康 杜弼 子臺卿 房謨 子恭懿 張纂 張亮 趙起 徐遠 張曜 王峻 王紘 敬顯雋 平鑒 唐邕 白建 元文遙 趙彥深 赫連 子悅 馮子琮 子慈明 郎基 子茂》][41]、[新唐書卷71下宰相世系表（選列）][2541] | [JSON](uia_am7_3bo_B.json) |
| `BA` | 房彥雲 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](uia_am7_3bo_BA.json) |
| `BAA` | 房玄基 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](uia_am7_3bo_BAA.json) |
| `BAAA` | 房元陽 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](uia_am7_3bo_BAAA.json) |
| `BAAB` | 房融 | [《舊唐書・列傳第六十一: 崔光遠 房琯 張鎬 高適 暢璀》][834]、[《新唐書・房琯　張鎬　李泌》][2395]、[新唐書卷71下宰相世系表（選列）][2541] | [JSON](uia_am7_3bo_BAAB.json) |
| `BAABA` | 房琯 | [《舊唐書・列傳第六十一: 崔光遠 房琯 張鎬 高適 暢璀》][834]、[《新唐書・房琯　張鎬　李泌》][2395] | [JSON](uia_am7_3bo_BAABA.json) |
| `BAABAA` | 房宗偃 | [《舊唐書・列傳第六十一: 崔光遠 房琯 張鎬 高適 暢璀》][834]、[《新唐書・房琯　張鎬　李泌》][2395]、[新唐書卷71下宰相世系表（選列）][2541] | [JSON](uia_am7_3bo_BAABAA.json) |
| `BAABAB` | 房乘 | [《舊唐書・列傳第六十一: 崔光遠 房琯 張鎬 高適 暢璀》][834]、[新唐書卷71下宰相世系表（選列）][2541] | [JSON](uia_am7_3bo_BAABAB.json) |
| `BAABABA` | 房啟 | [《新唐書・房琯　張鎬　李泌》][2395]、[新唐書卷71下宰相世系表（選列）][2541] | [JSON](uia_am7_3bo_BAABABA.json) |
| `BAABABAA` | 房越 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](uia_am7_3bo_BAABABAA.json) |
| `BAABAC` | 房孺復 | [《舊唐書・列傳第六十一: 崔光遠 房琯 張鎬 高適 暢璀》][834] | [JSON](uia_am7_3bo_BAABAC.json) |
| `BAABB` | 房璩 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](uia_am7_3bo_BAABB.json) |
| `BAABBA` | 房履 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](uia_am7_3bo_BAABBA.json) |
| `BAABBB` | 房潔 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](uia_am7_3bo_BAABBB.json) |
| `BAABBC` | 房覲 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](uia_am7_3bo_BAABBC.json) |
| `BAABBD` | 房興 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](uia_am7_3bo_BAABBD.json) |
| `BAABBE` | 房奉若 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](uia_am7_3bo_BAABBE.json) |
| `BAABBF` | 房濟 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](uia_am7_3bo_BAABBF.json) |
| `BAABC` | 房璋 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](uia_am7_3bo_BAABC.json) |
| `BAABD` | 房瑜 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](uia_am7_3bo_BAABD.json) |
| `BAAC` | 房昶 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](uia_am7_3bo_BAAC.json) |
| `BAB` | 房玄靜 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](uia_am7_3bo_BAB.json) |
| `BABA` | 房肱 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](uia_am7_3bo_BABA.json) |
| `BABAA` | 房岳 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](uia_am7_3bo_BABAA.json) |
| `BABAB` | 房巒 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](uia_am7_3bo_BABAB.json) |
| `BABAC` | 房陟 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](uia_am7_3bo_BABAC.json) |
| `BABAD` | 房武 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](uia_am7_3bo_BABAD.json) |
| `BABADA` | 房次卿 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](uia_am7_3bo_BABADA.json) |
| `BABAE` | 房岱 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](uia_am7_3bo_BABAE.json) |
| `BABAF` | 房密 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](uia_am7_3bo_BABAF.json) |
| `BABAFA` | 房署 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](uia_am7_3bo_BABAFA.json) |
| `BABAG` | 房喦 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](uia_am7_3bo_BABAG.json) |
| `BABAGA` | 房諶〔河南房喦子〕 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](uia_am7_3bo_BABAGA.json) |
| `BABAGAA` | 房全慶 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](uia_am7_3bo_BABAGAA.json) |
| `BABAGB` | 房說 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](uia_am7_3bo_BABAGB.json) |
| `BABAGBA` | 房夷則 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](uia_am7_3bo_BABAGBA.json) |
| `BABAGBAA` | 房千里 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](uia_am7_3bo_BABAGBAA.json) |
| `BABAH` | 房岡 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](uia_am7_3bo_BABAH.json) |
| `BABAI` | 房垂 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](uia_am7_3bo_BABAI.json) |
| `BABAIA` | 房挺 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](uia_am7_3bo_BABAIA.json) |
| `BABAIAA` | 房禋 | [新唐書卷71下宰相世系表（選列）][2541] | [JSON](uia_am7_3bo_BABAIAA.json) |
| `C` | 房子遠 | [《北史・孫搴 陳元康 杜弼 子臺卿 房謨 子恭懿 張纂 張亮 趙起 徐遠 張曜 王峻 王紘 敬顯雋 平鑒 唐邕 白建 元文遙 趙彥深 赫連 子悅 馮子琮 子慈明 郎基 子茂》][41] | [JSON](uia_am7_3bo_C.json) |

</details>

<details><summary><code>uij_ufp_1a6</code> 賈弼之（南史作弼）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 賈弼之（南史作弼） | [《南齊書・文學》][1218]、[《南齊書・文學》][1219] | [JSON](uij_ufp_1a6.json) |
| `A` | 賈匪之（譜家，賈弼之子） | [《南史・江淹　任昉　王僧孺》][1488] | [JSON](uij_ufp_1a6_A.json) |
| `AA` | 賈淵（字希鏡，南史作深） | [《南齊書・文學》][1219] | [JSON](uij_ufp_1a6_AA.json) |
| `AAA` | 賈棲長（賈淵子） | [《南齊書・文學》][1219] | [JSON](uij_ufp_1a6_AAA.json) |

</details>

<details><summary><code>uj9_x5q_yir</code> 宋義（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 宋義 | [《史記・項羽本紀》][1745] | [JSON](uj9_x5q_yir.json) |
| `A` | 宋襄 | [《史記・項羽本紀》][1745] | [JSON](uj9_x5q_yir_A.json) |

</details>

<details><summary><code>uk3_s1y_7c7</code> 呉回（楚篇祖系）（10 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 呉回（楚篇祖系） | [《史記・楚世家》][1761] | [JSON](uk3_s1y_7c7.json) |
| `A` | 陸終（楚篇祖系） | [《史記・楚世家》][1761] | [JSON](uk3_s1y_7c7_A.json) |
| `AA` | 昆吾（陸終長子） | [《史記・楚世家》][1761] | [JSON](uk3_s1y_7c7_AA.json) |
| `AB` | 曹姓（陸終子稱） | [《史記・楚世家》][1761] | [JSON](uk3_s1y_7c7_AB.json) |
| `AC` | 彭祖（陸終子） | [《史記・楚世家》][1761] | [JSON](uk3_s1y_7c7_AC.json) |
| `AD` | 會人（陸終子） | [《史記・楚世家》][1761] | [JSON](uk3_s1y_7c7_AD.json) |
| `AE` | 季連（楚篇祖系） | [《史記・楚世家》][1761] | [JSON](uk3_s1y_7c7_AE.json) |
| `AEA` | 附沮（楚篇祖系） | [《史記・楚世家》][1761] | [JSON](uk3_s1y_7c7_AEA.json) |
| `AEAA` | 穴熊（楚篇祖系） | [《史記・楚世家》][1761] | [JSON](uk3_s1y_7c7_AEAA.json) |
| `AF` | 參胡（陸終次子） | [《史記・楚世家》][1761] | [JSON](uk3_s1y_7c7_AF.json) |

</details>

<details><summary><code>umc_875_z2t</code> 元彧〔魏書058津鈞單元〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 元彧〔魏書058津鈞單元〕 | [《北史・盧玄 盧柔 盧觀 盧同 盧誕》][32]、[《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][928]、[《魏書・楊播》][2317]、[《周書・列傳第24 申徽 陸通 弟逞 柳敏 盧柔 唐瑾》][2453] | [JSON](umc_875_z2t.json) |
| `A` | 元氏〔盧柔妻〕 | [《北史・盧玄 盧柔 盧觀 盧同 盧誕》][32]、[《周書・列傳第24 申徽 陸通 弟逞 柳敏 盧柔 唐瑾》][2453] | [JSON](umc_875_z2t_A.json) |

</details>

<details><summary><code>uo0_d4m_gyl</code> 范堅（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 范堅 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][657] | [JSON](uo0_d4m_gyl.json) |
| `A` | 范啟 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][657] | [JSON](uo0_d4m_gyl_A.json) |

</details>

<details><summary><code>uoo_3lo_4z0</code> 竇融〔歸漢〕（20 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 竇融〔歸漢〕 | [《後漢書・竇融列傳》][251]、[《晉書・應詹 甘卓 卞壼 劉超 鍾雅》][630] | [JSON](uoo_3lo_4z0.json) |
| `A` | 竇穆 | [《後漢書・竇融列傳》][251] | [JSON](uoo_3lo_4z0_A.json) |
| `AA` | 竇勳 | [《後漢書・竇融列傳》][251] | [JSON](uoo_3lo_4z0_AA.json) |
| `AAA` | 竇氏（章德皇后） | [《後漢書・孝和孝殤帝紀》][230]、[《後漢書・孝和孝殤帝紀》][231]、[《後漢書・皇后紀》][242]、[《後漢書・皇后紀》][244] | [JSON](uoo_3lo_4z0_AAA.json) |
| `AAB` | 竇憲 | [《後漢書・竇融列傳》][251] | [JSON](uoo_3lo_4z0_AAB.json) |
| `AAC` | 竇篤 | [《後漢書・竇融列傳》][251] | [JSON](uoo_3lo_4z0_AAC.json) |
| `AAD` | 竇景 | [《後漢書・竇融列傳》][251] | [JSON](uoo_3lo_4z0_AAD.json) |
| `AAE` | 竇瑰 | [《後漢書・竇融列傳》][251] | [JSON](uoo_3lo_4z0_AAE.json) |
| `AAF` | 竇氏〔章德皇后妹〕 | [《後漢書・皇后紀》][244] | [JSON](uoo_3lo_4z0_AAF.json) |
| `AB` | 竇嘉 | [《後漢書・竇融列傳》][251] | [JSON](uoo_3lo_4z0_AB.json) |
| `ABA` | 竇奉 | [《後漢書・竇融列傳》][251]、[《後漢書・竇何列傳》][262] | [JSON](uoo_3lo_4z0_ABA.json) |
| `ABAA` | 竇武 | [《後漢書・吳延史盧趙列傳》][260] | [JSON](uoo_3lo_4z0_ABAA.json) |
| `ABAAA` | 竇妙〔桓思皇后〕 | [《後漢書・孝桓帝紀》][235]、[《後漢書・孝靈帝紀》][237]、[《後漢書・皇后紀》][247]、[《後漢書・吳延史盧趙列傳》][260]、[《後漢書・竇何列傳》][262] | [JSON](uoo_3lo_4z0_ABAAA.json) |
| `ABAAB` | 竇機 | [《後漢書・竇何列傳》][262] | [JSON](uoo_3lo_4z0_ABAAB.json) |
| `ABB` | 竇萬全 | [《後漢書・竇融列傳》][251] | [JSON](uoo_3lo_4z0_ABB.json) |
| `ABBA` | 竇會宗 | [《後漢書・竇融列傳》][251] | [JSON](uoo_3lo_4z0_ABBA.json) |
| `ABBB` | 竇章〔萬全少子〕 | [《後漢書・竇融列傳》][251] | [JSON](uoo_3lo_4z0_ABBB.json) |
| `ABBBA` | 竇唐 | [《後漢書・竇融列傳》][251] | [JSON](uoo_3lo_4z0_ABBBA.json) |
| `ABBBB` | 竇氏〔順帝貴人〕 | [《後漢書・竇融列傳》][251] | [JSON](uoo_3lo_4z0_ABBBB.json) |
| `AC` | 竇宣 | [《後漢書・竇融列傳》][251] | [JSON](uoo_3lo_4z0_AC.json) |

</details>

<details><summary><code>ups_p2q_qlz</code> 長孫頓（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 長孫頓 | [《全唐文・卷393》][1543] | [JSON](ups_p2q_qlz.json) |
| `A` | 長孫子哲 | [《全唐文・卷393》][1543] | [JSON](ups_p2q_qlz_A.json) |
| `B` | 長孫氏〔獨孤通理妻〕 | [《全唐文・卷393》][1543] | [JSON](ups_p2q_qlz_B.json) |

</details>

<details><summary><code>us5_6hk_3qm</code> 屠者（留侯世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 屠者 | [《史記・留侯世家》][1776] | [JSON](us5_6hk_3qm.json) |
| `A` | 秦嶢下軍將 | [《史記・留侯世家》][1776] | [JSON](us5_6hk_3qm_A.json) |

</details>

<details><summary><code>uti_8b5_tcd</code> 蔡款（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蔡款 | [《三國志・張顧諸葛步傳》][1640] | [JSON](uti_8b5_tcd.json) |
| `A` | 蔡條 | [《三國志・張顧諸葛步傳》][1640] | [JSON](uti_8b5_tcd_A.json) |
| `B` | 蔡機 | [《三國志・張顧諸葛步傳》][1640] | [JSON](uti_8b5_tcd_B.json) |

</details>

<details><summary><code>uud_qa6_4u1</code> 郁（杞平公）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 郁（杞平公） | [《史記・陳杞世家》][1757] | [JSON](uud_qa6_4u1.json) |
| `A` | 成（杞悼公） | [《史記・陳杞世家》][1757] | [JSON](uud_qa6_4u1_A.json) |
| `AA` | 乞（杞隱公） | [《史記・陳杞世家》][1757] | [JSON](uud_qa6_4u1_AA.json) |

</details>

<details><summary><code>v0t_lw5_yr1</code> 李敏〔漢河內太守〕（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李敏〔漢河內太守〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][396] | [JSON](v0t_lw5_yr1.json) |
| `A` | 李信〔李胤父〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][396]、[《新唐書・宰相世系二上》][2347] | [JSON](v0t_lw5_yr1_A.json) |
| `AA` | 李胤 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][396] | [JSON](v0t_lw5_yr1_AA.json) |
| `AAA` | 李固〔字萬基〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][396] | [JSON](v0t_lw5_yr1_AAA.json) |
| `AAAA` | 李志〔字彥道〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][396] | [JSON](v0t_lw5_yr1_AAAA.json) |
| `AAB` | 李真長〔太僕卿〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][396] | [JSON](v0t_lw5_yr1_AAB.json) |
| `AAC` | 李修〔太弟中庶子〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][396] | [JSON](v0t_lw5_yr1_AAC.json) |

</details>

<details><summary><code>v4f_db2_eqv</code> 潘璋〔字文珪〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 潘璋〔字文珪〕 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1673] | [JSON](v4f_db2_eqv.json) |
| `A` | 潘平 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1673] | [JSON](v4f_db2_eqv_A.json) |

</details>

<details><summary><code>v7u_l04_724</code> 愛新覺羅永諲（禮親王）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 愛新覺羅永諲（禮親王） | [《清史稿・卷216》][1525] | [JSON](v7u_l04_724.json) |
| `A` | 愛新覺羅麟趾（禮親王） | [《清史稿・卷216》][1525] | [JSON](v7u_l04_724_A.json) |

</details>

<details><summary><code>v8m_39s_b9x</code> 寇脩之（字延期，寇讚、寇謙之父）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 寇脩之（字延期，寇讚、寇謙之父） | [《魏書・薛辯 寇贊 酈範 韓秀 堯暄》][2309] | [JSON](v8m_39s_b9x.json) |
| `A` | 寇讚（字奉國） | [《魏書・薛辯 寇贊 酈範 韓秀 堯暄》][2309] | [JSON](v8m_39s_b9x_A.json) |
| `B` | 寇謙之（字輔真，嵩高道士） | [《魏書・薛辯 寇贊 酈範 韓秀 堯暄》][2309] | [JSON](v8m_39s_b9x_B.json) |

</details>

<details><summary><code>v8q_vsn_lno</code> 齊獻武王〔楊孝邕應盟〕（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 齊獻武王〔楊孝邕應盟〕 | [《北史・高祖神武帝 世宗文襄帝》][13]、[《北史・后妃上》][15] | [JSON](v8q_vsn_lno.json) |
| `A` | 高澄（北齊文襄帝） | [《北史・高祖神武帝 世宗文襄帝》][13]、[《北史・后妃下》][16] | [JSON](v8q_vsn_lno_A.json) |
| `B` | 高氏（北魏孝武帝皇后） | [《北史・后妃上》][15] | [JSON](v8q_vsn_lno_B.json) |
| `C` | 高氏（東魏孝靜帝皇后） | [《北史・后妃上》][15] | [JSON](v8q_vsn_lno_C.json) |

</details>

<details><summary><code>v9c_ciy_5ba</code> 士賜（士燮父，日南太守）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 士賜（士燮父，日南太守） | [《三國志・劉繇太史慈士燮傳》][1607] | [JSON](v9c_ciy_5ba.json) |
| `A` | 士燮〔交阯，字威彥〕 | [《三國志・劉繇太史慈士燮傳》][1607] | [JSON](v9c_ciy_5ba_A.json) |
| `AA` | 士廞（士燮子，質於吳） | [《三國志・劉繇太史慈士燮傳》][1607] | [JSON](v9c_ciy_5ba_AA.json) |
| `AB` | 士徽 | [《三國志・劉繇太史慈士燮傳》][1607] | [JSON](v9c_ciy_5ba_AB.json) |

</details>

<details><summary><code>v9j_1fp_kma</code> 檀憑（宋書卷九十七所載檀和之父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 檀憑（宋書卷九十七所載檀和之父） | [《宋書・夷蠻》][2202] | [JSON](v9j_1fp_kma.json) |
| `A` | 檀和之（雲杜縣子） | [《宋書・夷蠻》][2202] | [JSON](v9j_1fp_kma_A.json) |

</details>

<details><summary><code>va2_iz4_653</code> 全柔〔全琮父、桂陽太守〕（9 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 全柔〔全琮父、桂陽太守〕 | [《三國志・賀全呂周鍾離傳》][1708] | [JSON](va2_iz4_653.json) |
| `A` | 全琮 | [《三國志・賀全呂周鍾離傳》][1708] | [JSON](va2_iz4_653_A.json) |
| `AA` | 全寄 | [《三國志・張顧諸葛步傳》][1637] | [JSON](va2_iz4_653_AA.json) |
| `AB` | 全緒 | [《三國志・張顧諸葛步傳》][1637]、[《三國志・賀全呂周鍾離傳》][1708] | [JSON](va2_iz4_653_AB.json) |
| `ABA` | 全禕 | [《三國志・三嗣主傳》][1601]、[《三國志・妃嬪傳》][1616]、[《三國志・賀全呂周鍾離傳》][1708] | [JSON](va2_iz4_653_ABA.json) |
| `ABB` | 全氏〔全緒一子，以東關功封亭侯〕 | [《三國志・賀全呂周鍾離傳》][1708] | [JSON](va2_iz4_653_ABB.json) |
| `ABC` | 全儀 | [《三國志・三嗣主傳》][1601]、[《三國志・妃嬪傳》][1616]、[《三國志・賀全呂周鍾離傳》][1708] | [JSON](va2_iz4_653_ABC.json) |
| `AC` | 全吳〔全琮小子、孫權外孫〕 | [《三國志・賀全呂周鍾離傳》][1708] | [JSON](va2_iz4_653_AC.json) |
| `AD` | 全懌 | [《三國志・賀全呂周鍾離傳》][1708] | [JSON](va2_iz4_653_AD.json) |

</details>

<details><summary><code>vaq_y8d_klj</code> 陸宜（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陸宜 | [《魏書・陸俟》][2308] | [JSON](vaq_y8d_klj.json) |
| `A` | 陸雋 | [《魏書・陸俟》][2308] | [JSON](vaq_y8d_klj_A.json) |
| `AA` | 陸登 | [《魏書・陸俟》][2308] | [JSON](vaq_y8d_klj_AA.json) |
| `AAA` | 陸匡 | [《魏書・陸俟》][2308] | [JSON](vaq_y8d_klj_AAA.json) |

</details>

<details><summary><code>vbr_ff1_yc4</code> 主父偃（平津侯主父列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 主父偃 | [《史記・平津侯主父列傳》][1833] | [JSON](vbr_ff1_yc4.json) |
| `A` | 主父偃女（齊悼惠王世家未名者） | [《史記・齊悼惠王世家》][1773] | [JSON](vbr_ff1_yc4_A.json) |

</details>

<details><summary><code>vcd_ee3_q63</code> 劉鍾（字世之）（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉鍾（字世之） | [《宋書・孫處 蒯恩 劉鍾 虞丘進》][2061] | [JSON](vcd_ee3_q63.json) |
| `A` | 劉敬義（劉鍾子） | [《宋書・孫處 蒯恩 劉鍾 虞丘進》][2056]、[《宋書・孫處 蒯恩 劉鍾 虞丘進》][2060] | [JSON](vcd_ee3_q63_A.json) |
| `AA` | 劉國重（劉敬義子） | [《南齊書・徐孝嗣 沈文季》][1164]、[《宋書・孫處 蒯恩 劉鍾 虞丘進》][2056]、[《宋書・孫處 蒯恩 劉鍾 虞丘進》][2058] | [JSON](vcd_ee3_q63_AA.json) |
| `B` | 劉敬順（劉鍾次子） | [《宋書・孫處 蒯恩 劉鍾 虞丘進》][2056] | [JSON](vcd_ee3_q63_B.json) |
| `BA` | 劉國須（劉敬順子） | [《宋書・孫處 蒯恩 劉鍾 虞丘進》][2056]、[《宋書・孫處 蒯恩 劉鍾 虞丘進》][2057] | [JSON](vcd_ee3_q63_BA.json) |

</details>

<details><summary><code>vcm_d77_tsz</code> 昌〔祖沖之祖〕（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 昌〔祖沖之祖〕 | [《南齊書・文學》][1221] | [JSON](vcm_d77_tsz.json) |
| `A` | 朔之〔祖沖之父〕 | [《南齊書・文學》][1221] | [JSON](vcm_d77_tsz_A.json) |
| `AA` | 祖沖之 | [《南齊書・文學》][1221] | [JSON](vcm_d77_tsz_AA.json) |

</details>

<details><summary><code>vcx_xzo_9bw</code> 滕冑（滕胤父，為孫權潤色書疏）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 滕冑（滕胤父，為孫權潤色書疏） | [《三國志・諸葛滕二孫濮陽傳》][1730] | [JSON](vcx_xzo_9bw.json) |
| `A` | 滕胤 | [《三國志・諸葛滕二孫濮陽傳》][1728] | [JSON](vcx_xzo_9bw_A.json) |
| `AA` | 滕氏〔滕胤女、吳纂妻〕 | [《三國志・妃嬪傳》][1618] | [JSON](vcx_xzo_9bw_AA.json) |

</details>

<details><summary><code>vcz_cx7_88z</code> 李宣〔鄴郡守〕（17 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李宣〔鄴郡守〕 | [新唐書卷72上宰相世系表（選列）][2537] | [JSON](vcz_cx7_88z.json) |
| `A` | 李貴〔李弼祖〕 | [《故周大將軍汝南郡公徒何府君墓誌・節錄》][152]、[《周書・列傳第7 寇洛 李弼 弟標 于謹 子寔》][2435]、[新唐書卷72上宰相世系表（選列）][2537] | [JSON](vcz_cx7_88z_A.json) |
| `AA` | 李永 | [《北史・李弼 宇文貴 侯莫陳崇 王雄》][42]、[《故周大將軍汝南郡公徒何府君墓誌・節錄》][152]、[《周書・列傳第7 寇洛 李弼 弟標 于謹 子寔》][2435]、[新唐書卷72上宰相世系表（選列）][2537] | [JSON](vcz_cx7_88z_AA.json) |
| `AAA` | 李弼 | [《周書・列傳第7 寇洛 李弼 弟標 于謹 子寔》][2435] | [JSON](vcz_cx7_88z_AAA.json) |
| `AAAA` | 李曜 | [《北史・李弼 宇文貴 侯莫陳崇 王雄》][42] | [JSON](vcz_cx7_88z_AAAA.json) |
| `AAAAA` | 李寬〔蒲山郡公〕 | [《北史・李弼 宇文貴 侯莫陳崇 王雄》][42] | [JSON](vcz_cx7_88z_AAAAA.json) |
| `AAAAAA` | 李密 | [《北史・李弼 宇文貴 侯莫陳崇 王雄》][42]、[《隋書・列傳第35 楊玄感 李密》][2261]、[《新唐書・李密》][2361]、[新唐書卷72上宰相世系表（選列）][2537] | [JSON](vcz_cx7_88z_AAAAAA.json) |
| `AAAAAAA` | 李知古 | [新唐書卷72上宰相世系表（選列）][2537] | [JSON](vcz_cx7_88z_AAAAAAA.json) |
| `AAAB` | 李暉 | [《北史・李弼 宇文貴 侯莫陳崇 王雄》][42] | [JSON](vcz_cx7_88z_AAAB.json) |
| `AAAC` | 李衍 | [《北史・李弼 宇文貴 侯莫陳崇 王雄》][42]、[《隋書・列傳第19 王長述 李衍 伊婁謙 田仁恭 元亨 杜整 李徹 崔彭》][2240]、[《周書・列傳第7 寇洛 李弼 弟標 于謹 子寔》][2435] | [JSON](vcz_cx7_88z_AAAC.json) |
| `AAACA` | 李仲威 | [《北史・李弼 宇文貴 侯莫陳崇 王雄》][42]、[《隋書・列傳第19 王長述 李衍 伊婁謙 田仁恭 元亨 杜整 李徹 崔彭》][2240] | [JSON](vcz_cx7_88z_AAACA.json) |
| `AAAD` | 李綸 | [《北史・李弼 宇文貴 侯莫陳崇 王雄》][42]、[《周書・列傳第7 寇洛 李弼 弟標 于謹 子寔》][2435] | [JSON](vcz_cx7_88z_AAAD.json) |
| `AAADA` | 李長雅 | [《北史・李弼 宇文貴 侯莫陳崇 王雄》][42]、[《周書・列傳第7 寇洛 李弼 弟標 于謹 子寔》][2435] | [JSON](vcz_cx7_88z_AAADA.json) |
| `AAAE` | 李晏 | [《北史・李弼 宇文貴 侯莫陳崇 王雄》][42]、[《周書・列傳第7 寇洛 李弼 弟標 于謹 子寔》][2435] | [JSON](vcz_cx7_88z_AAAE.json) |
| `AAAEA` | 李憬 | [《北史・李弼 宇文貴 侯莫陳崇 王雄》][42]、[《周書・列傳第7 寇洛 李弼 弟標 于謹 子寔》][2435] | [JSON](vcz_cx7_88z_AAAEA.json) |
| `AAAF` | 李椿 | [《周書・列傳第7 寇洛 李弼 弟標 于謹 子寔》][2435] | [JSON](vcz_cx7_88z_AAAF.json) |
| `AAB` | 李㯹 | [《周書・列傳第7 寇洛 李弼 弟標 于謹 子寔》][2435] | [JSON](vcz_cx7_88z_AAB.json) |

</details>

<details><summary><code>vew_yxo_3j1</code> 甘寧（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 甘寧 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1668] | [JSON](vew_yxo_3j1.json) |
| `A` | 甘瓌〔甘寧子〕 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1668] | [JSON](vew_yxo_3j1_A.json) |

</details>

<details><summary><code>vfh_ufx_cdv</code> 張慶之（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張慶之 | [《崔鴻墓誌・節錄》][138]、[《崔混墓誌・節錄》][139] | [JSON](vfh_ufx_cdv.json) |
| `A` | 張氏（崔鴻妻） | [《崔混墓誌・節錄》][139] | [JSON](vfh_ufx_cdv_A.json) |

</details>

<details><summary><code>vfu_y18_ovs</code> 郝迴（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 郝迴 | [新唐書卷73下宰相世系表（選列）][2540] | [JSON](vfu_y18_ovs.json) |
| `A` | 郝破敵 | [新唐書卷73下宰相世系表（選列）][2540] | [JSON](vfu_y18_ovs_A.json) |

</details>

<details><summary><code>vfy_bek_4n1</code> 武三思（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 武三思 | [《新唐書・三宗諸子》][2357] | [JSON](vfy_bek_4n1.json) |
| `A` | 武氏〔方城縣主〕 | [《薛崇簡墓誌・節錄》][185] | [JSON](vfy_bek_4n1_A.json) |
| `B` | 武崇訓 | [《新唐書・三宗諸子》][2357] | [JSON](vfy_bek_4n1_B.json) |

</details>

<details><summary><code>vgg_tso_418</code> 月氏王（被殺）（大宛列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 月氏王（被殺） | [《史記・大宛列傳》][1844] | [JSON](vgg_tso_418.json) |
| `A` | 月氏太子（繼王） | [《史記・大宛列傳》][1844] | [JSON](vgg_tso_418_A.json) |

</details>

<details><summary><code>vhw_07a_wzm</code> 孔惔（淳之祖）（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孔惔（淳之祖） | [《宋書・隱逸》][2200] | [JSON](vhw_07a_wzm.json) |
| `A` | 孔粲（淳之父） | [《宋書・隱逸》][2200] | [JSON](vhw_07a_wzm_A.json) |
| `AA` | 孔淳之 | [《宋書・隱逸》][2200] | [JSON](vhw_07a_wzm_AA.json) |
| `AAA` | 孔尚 | [《宋書・隱逸》][2200] | [JSON](vhw_07a_wzm_AAA.json) |
| `AB` | 孔默之 | [《宋書・隱逸》][2200] | [JSON](vhw_07a_wzm_AB.json) |
| `ABA` | 孔熙先 | [《宋書・胡藩 劉康祖 垣護之 張興世》][2074]、[《宋書・胡藩 劉康祖 垣護之 張興世》][2081]、[《宋書・隱逸》][2200] | [JSON](vhw_07a_wzm_ABA.json) |

</details>

<details><summary><code>vji_mqe_2dj</code> 配〔郭淮弟，字仲南〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 配〔郭淮弟，字仲南〕 | [《三國志・滿田牽郭傳》][1581] | [JSON](vji_mqe_2dj.json) |
| `A` | 展〔郭配子，字泰舒〕 | [《三國志・滿田牽郭傳》][1581] | [JSON](vji_mqe_2dj_A.json) |

</details>

<details><summary><code>vl3_bta_0h1</code> 全尚（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 全尚 | [《三國志・諸葛滕二孫濮陽傳》][1728] | [JSON](vl3_bta_0h1.json) |
| `A` | 全氏〔孫亮皇后、全尚女〕 | [《三國志・三嗣主傳》][1601]、[《三國志・妃嬪傳》][1616] | [JSON](vl3_bta_0h1_A.json) |
| `B` | 全紀（全尚子，黃門侍郎） | [《三國志・諸葛滕二孫濮陽傳》][1728] | [JSON](vl3_bta_0h1_B.json) |

</details>

<details><summary><code>vna_am7_jn5</code> 韋賢（張丞相列傳候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 韋賢 | [《史記・張丞相列傳》][1817] | [JSON](vna_am7_jn5.json) |
| `A` | 韋玄成 | [《史記・張丞相列傳》][1817] | [JSON](vna_am7_jn5_A.json) |
| `B` | 韋賢長子未名 | [《史記・張丞相列傳》][1817] | [JSON](vna_am7_jn5_B.json) |

</details>

<details><summary><code>voc_i52_r0e</code> 賀拔台（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 賀拔台 | [《賀拔亮墓誌・節錄》][149] | [JSON](voc_i52_r0e.json) |
| `A` | 賀拔熲 | [《賀拔亮墓誌・節錄》][149] | [JSON](voc_i52_r0e_A.json) |
| `AA` | 賀拔威 | [《賀拔亮墓誌・節錄》][149] | [JSON](voc_i52_r0e_AA.json) |
| `AAA` | 賀拔亮 | [《賀拔亮墓誌・節錄》][149]、[《資治通鑑・唐紀六》][2503] | [JSON](voc_i52_r0e_AAA.json) |

</details>

<details><summary><code>vpu_ikf_hdu</code> 潘滿〔潘尼父、平原內史〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 潘滿〔潘尼父、平原內史〕 | [《晉書・夏侯湛 潘岳 張載》][434] | [JSON](vpu_ikf_hdu.json) |
| `A` | 潘尼〔字正叔、太常卿〕 | [《晉書・夏侯湛 潘岳 張載》][434] | [JSON](vpu_ikf_hdu_A.json) |

</details>

<details><summary><code>vpv_xx8_o0o</code> 李暅〔溫嶠妻父〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李暅〔溫嶠妻父〕 | [《世說新語・假譎》][1921] | [JSON](vpv_xx8_o0o.json) |
| `A` | 李氏〔高平、溫嶠妻〕 | — | [JSON](vpv_xx8_o0o_A.json) |

</details>

<details><summary><code>vpw_cw8_40v</code> 竇友（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 竇友 | [《後漢書・竇融列傳》][251] | [JSON](vpw_cw8_40v.json) |
| `A` | 竇固 | [《後漢書・竇融列傳》][251] | [JSON](vpw_cw8_40v_A.json) |
| `AA` | 竇彪 | [《後漢書・竇融列傳》][251] | [JSON](vpw_cw8_40v_AA.json) |

</details>

<details><summary><code>vpy_180_2oi</code> 昧〔裴松之祖〕（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 昧〔裴松之祖〕 | [《南史・范泰　荀伯子　徐廣　鄭鮮之　裴松之　何承天》][1437]、[《宋書・鄭鮮之 裴松之 何承天》][2132] | [JSON](vpy_180_2oi.json) |
| `A` | 珪〔裴松之父〕 | [《南史・范泰　荀伯子　徐廣　鄭鮮之　裴松之　何承天》][1437]、[《宋書・鄭鮮之 裴松之 何承天》][2132] | [JSON](vpy_180_2oi_A.json) |
| `AA` | 裴松之 | [《南史・范泰　荀伯子　徐廣　鄭鮮之　裴松之　何承天》][1437]、[《宋書・鄭鮮之 裴松之 何承天》][2132] | [JSON](vpy_180_2oi_AA.json) |
| `AAA` | 駰〔裴松之子〕 | [《南史・范泰　荀伯子　徐廣　鄭鮮之　裴松之　何承天》][1437] | [JSON](vpy_180_2oi_AAA.json) |
| `AAAA` | 昭明〔裴子野父〕 | [《南史・范泰　荀伯子　徐廣　鄭鮮之　裴松之　何承天》][1437] | [JSON](vpy_180_2oi_AAAA.json) |
| `AAAAA` | 裴子野 | [《南史・范泰　荀伯子　徐廣　鄭鮮之　裴松之　何承天》][1437] | [JSON](vpy_180_2oi_AAAAA.json) |
| `AAAAAA` | 謇〔子野子；南史作騫〕 | [《梁書・裴子野 顧協 徐摛 鮑泉》][944]、[《南史・范泰　荀伯子　徐廣　鄭鮮之　裴松之　何承天》][1437] | [JSON](vpy_180_2oi_AAAAAA.json) |

</details>

<details><summary><code>vs4_n7e_1qh</code> 武（曹繆公）（8 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 武（曹繆公） | [《史記・管蔡世家》][1756] | [JSON](vs4_n7e_1qh.json) |
| `A` | 終生（曹桓公） | [《史記・管蔡世家》][1756] | [JSON](vs4_n7e_1qh_A.json) |
| `AA` | 夕姑（曹莊公） | [《史記・管蔡世家》][1756] | [JSON](vs4_n7e_1qh_AA.json) |
| `AAA` | 夷（曹釐公） | [《史記・管蔡世家》][1756] | [JSON](vs4_n7e_1qh_AAA.json) |
| `AAAA` | 班（曹昭公） | [《史記・管蔡世家》][1756] | [JSON](vs4_n7e_1qh_AAAA.json) |
| `AAAAA` | 襄（曹共公） | [《史記・管蔡世家》][1756] | [JSON](vs4_n7e_1qh_AAAAA.json) |
| `AAAAAA` | 壽（曹文公） | [《史記・管蔡世家》][1756] | [JSON](vs4_n7e_1qh_AAAAAA.json) |
| `AAAAAAA` | 彊（曹宣公） | [《史記・管蔡世家》][1756] | [JSON](vs4_n7e_1qh_AAAAAAA.json) |

</details>

<details><summary><code>vs9_1es_k35</code> 田氏（鄭阿春前夫）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 田氏（鄭阿春前夫） | [《晉書・后妃下》][365] | [JSON](vs9_1es_k35.json) |
| `A` | 鄭阿春前婚所生子（未名） | [《晉書・后妃下》][365] | [JSON](vs9_1es_k35_A.json) |

</details>

<details><summary><code>vtu_yuj_kdz</code> 齊王建（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 齊王建 | [《史記・秦始皇本紀》][1744]、[《史記・田儋列傳》][1815] | [JSON](vtu_yuj_kdz.json) |
| `*A` | 田安 | [《史記・項羽本紀》][1745]、[《史記・田儋列傳》][1815] | [JSON](vtu_yuj_kdz_%2AA.json) |

</details>

<details><summary><code>vty_3n0_0ed</code> 病疽卒父（孫吳列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 病疽卒父 | [《史記・孫子吳起列傳》][1786] | [JSON](vty_3n0_0ed.json) |
| `A` | 病疽卒 | [《史記・孫子吳起列傳》][1786] | [JSON](vty_3n0_0ed_A.json) |

</details>

<details><summary><code>vvv_1dd_efl</code> 穆堤（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 穆堤 | [《穆玉容墓誌・節錄》][166] | [JSON](vvv_1dd_efl.json) |
| `A` | 穆袁 | [《穆玉容墓誌・節錄》][166] | [JSON](vvv_1dd_efl_A.json) |
| `AA` | 穆如意 | [《穆玉容墓誌・節錄》][166] | [JSON](vvv_1dd_efl_AA.json) |
| `AAA` | 穆玉容 | [《穆玉容墓誌・節錄》][166] | [JSON](vvv_1dd_efl_AAA.json) |

</details>

<details><summary><code>vwm_w8o_188</code> 桓範（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 桓範 | [《三國志・諸夏侯曹傳》][1558] | [JSON](vwm_w8o_188.json) |
| `A` | 桓範子 | [《三國志・諸夏侯曹傳》][1558] | [JSON](vwm_w8o_188_A.json) |

</details>

<details><summary><code>vwy_7cv_69j</code> 桓子（趙世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 桓子 | [《史記・趙世家》][1764] | [JSON](vwy_7cv_69j.json) |
| `A` | 桓子之子（趙世家未名者） | [《史記・趙世家》][1764] | [JSON](vwy_7cv_69j_A.json) |

</details>

<details><summary><code>vzp_xqn_w3p</code> 張布（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張布 | [《三國志・三嗣主傳》][1602] | [JSON](vzp_xqn_w3p.json) |
| `A` | 張氏〔張布女、孫皓美人〕 | [《三國志・妃嬪傳》][1612] | [JSON](vzp_xqn_w3p_A.json) |
| `B` | 張氏〔張布長女、馮純前妻〕 | [《三國志・妃嬪傳》][1612] | [JSON](vzp_xqn_w3p_B.json) |

</details>

<details><summary><code>w0d_iri_t3m</code> 許嘉（平恩侯）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 許嘉（平恩侯） | [《漢書・外戚傳》][219] | [JSON](w0d_iri_t3m.json) |
| `A` | 許氏（孝成許皇后） | [《漢書・外戚傳》][219] | [JSON](w0d_iri_t3m_A.json) |

</details>

<details><summary><code>w0o_kpn_mvo</code> 唐從心（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 唐從心 | [《舊唐書・列傳第八: 唐儉 長孫順德 劉弘基 殷嶠 劉政會 柴紹 武士彠》][774] | [JSON](w0o_kpn_mvo.json) |
| `A` | 唐晙 | [《舊唐書・列傳第八: 唐儉 長孫順德 劉弘基 殷嶠 劉政會 柴紹 武士彠》][774] | [JSON](w0o_kpn_mvo_A.json) |

</details>

<details><summary><code>w24_xki_l2n</code> 崔邪利（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 崔邪利 | [《南齊書・孝義》][1233] | [JSON](w24_xki_l2n.json) |
| `A` | 崔懷慎（清河東武城，南史作懷順） | [《南齊書・孝義》][1233] | [JSON](w24_xki_l2n_A.json) |

</details>

<details><summary><code>w3a_mm0_hw1</code> 劉昶（平原劉懷珍祖）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉昶（平原劉懷珍祖） | [《南齊書・劉懷珍 李安民 王玄載》][1064] | [JSON](w3a_mm0_hw1.json) |
| `*A` | 劉懷珍（字道玉） | [《南齊書・劉懷珍 李安民 王玄載》][1064]、[《南齊書・劉懷珍 李安民 王玄載》][1067]、[《南史・庾杲之　王諶　孔珪　劉懷珍》][1468] | [JSON](w3a_mm0_hw1_%2AA.json) |

</details>

<details><summary><code>w3t_yhv_rcr</code> 愛新覺羅載敦（怡親王）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 愛新覺羅載敦（怡親王） | [《清史稿・卷220》][1531]、[《清史稿》卷164（宗支表格選錄）][2535] | [JSON](w3t_yhv_rcr.json) |
| `A` | 愛新覺羅溥靜（怡親王） | [《清史稿・卷24》][1519]、[《清史稿・卷220》][1531]、[《清史稿》卷164（宗支表格選錄）][2535] | [JSON](w3t_yhv_rcr_A.json) |

</details>

<details><summary><code>w44_37v_bcb</code> 和（宋穆公）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 和（宋穆公） | [《史記・宋微子世家》][1759] | [JSON](w44_37v_bcb.json) |
| `A` | 馮（宋莊公） | [《史記・宋微子世家》][1759] | [JSON](w44_37v_bcb_A.json) |
| `AA` | 捷（宋湣公） | [《史記・宋微子世家》][1759] | [JSON](w44_37v_bcb_AA.json) |

</details>

<details><summary><code>w44_xqc_lhx</code> 趙允讓（宋濮安懿王）（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 趙允讓（宋濮安懿王） | [《宋史・本紀第十三 英宗》][1935] | [JSON](w44_xqc_lhx.json) |
| `A` | 趙曙（宋英宗） | [《宋史・本紀第十三 英宗》][1935]、[《宋史・本紀第十四 神宗一》][1936]、[《宋史・后妃上》][1947] | [JSON](w44_xqc_lhx_A.json) |
| `AA` | 趙頊（宋神宗） | [《宋史・本紀第十四 神宗一》][1936]、[《宋史・本紀第十七 哲宗一》][1937]、[《宋史・本紀第十九 徽宗一》][1938]、[《宋史・后妃上》][1947]、[《宋史・后妃下》][1948] | [JSON](w44_xqc_lhx_AA.json) |
| `AAA` | 趙佶（宋徽宗） | [《宋史・本紀第十九 徽宗一》][1938]、[《宋史・本紀第二十三 欽宗》][1939]、[《宋史・本紀第二十四 高宗一》][1940] | [JSON](w44_xqc_lhx_AAA.json) |
| `AAAA` | 趙構（宋高宗） | [《宋史・本紀第二十四 高宗一》][1940] | [JSON](w44_xqc_lhx_AAAA.json) |
| `AAAB` | 趙桓（宋欽宗） | [《宋史・本紀第二十三 欽宗》][1939] | [JSON](w44_xqc_lhx_AAAB.json) |
| `AAB` | 趙煦（宋哲宗） | [《宋史・本紀第十七 哲宗一》][1937]、[《宋史・后妃下》][1948] | [JSON](w44_xqc_lhx_AAB.json) |

</details>

<details><summary><code>w5x_5os_6i0</code> 盧敬（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 盧敬 | [《舊唐書・列傳第四十四: 蘇味道 李嶠 崔融 盧藏用 徐彥伯》][832] | [JSON](w5x_5os_6i0.json) |
| `A` | 盧藏用 | [《舊唐書・列傳第四十四: 蘇味道 李嶠 崔融 盧藏用 徐彥伯》][832] | [JSON](w5x_5os_6i0_A.json) |

</details>

<details><summary><code>w7g_m9m_4la</code> 庾道驥（庾易父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 庾道驥（庾易父） | [《南齊書・高逸》][1231] | [JSON](w7g_m9m_4la.json) |
| `A` | 庾易（字幼簡） | [《南齊書・高逸》][1231] | [JSON](w7g_m9m_4la_A.json) |

</details>

<details><summary><code>w82_wna_uy5</code> 皇甫澄（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 皇甫澄 | [《北史・裴駿 裴延雋 裴佗 裴果 裴寬 裴俠 裴文舉 裴仁基》][33] | [JSON](w82_wna_uy5.json) |
| `A` | 皇甫徽 | [《北史・裴駿 裴延雋 裴佗 裴果 裴寬 裴俠 裴文舉 裴仁基》][33] | [JSON](w82_wna_uy5_A.json) |
| `AA` | 皇甫和〔長諧〕 | [《北史・裴駿 裴延雋 裴佗 裴果 裴寬 裴俠 裴文舉 裴仁基》][33] | [JSON](w82_wna_uy5_AA.json) |
| `AAA` | 皇甫聿道 | [《北史・裴駿 裴延雋 裴佗 裴果 裴寬 裴俠 裴文舉 裴仁基》][33] | [JSON](w82_wna_uy5_AAA.json) |
| `AB` | 皇甫亮 | [《北史・裴駿 裴延雋 裴佗 裴果 裴寬 裴俠 裴文舉 裴仁基》][33] | [JSON](w82_wna_uy5_AB.json) |

</details>

<details><summary><code>w8j_vnd_rs4</code> 傅寬（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 傅寬 | [《漢書・樊酈滕灌傅靳周傳》][206] | [JSON](w8j_vnd_rs4.json) |
| `A` | 傅精 | [《史記・傅靳蒯成列傳》][1819]、[《史記・高祖功臣侯者年表》][2524] | [JSON](w8j_vnd_rs4_A.json) |
| `AA` | 傅則 | [《史記・傅靳蒯成列傳》][1819]、[《史記・高祖功臣侯者年表》][2524] | [JSON](w8j_vnd_rs4_AA.json) |
| `AAA` | 傅偃 | [《史記・高祖功臣侯者年表》][2524] | [JSON](w8j_vnd_rs4_AAA.json) |

</details>

<details><summary><code>w9b_n1i_kar</code> 安王（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 安王 | [《史記・周本紀》][1742] | [JSON](w9b_n1i_kar.json) |
| `A` | 烈王 | [《史記・周本紀》][1742] | [JSON](w9b_n1i_kar_A.json) |

</details>

<details><summary><code>wc5_hn7_a5w</code> 羊繇（車騎掾）（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 羊繇（車騎掾） | [《世說新語・方正》][1873] | [JSON](wc5_hn7_a5w.json) |
| `A` | 羊忱（字長和） | [《世說新語・方正》][1873] | [JSON](wc5_hn7_a5w_A.json) |
| `AA` | 羊權（黃門郎） | [《南史・羊欣　羊玄保　沈演之　江夷　江秉之》][1441] | [JSON](wc5_hn7_a5w_AA.json) |
| `AAA` | 羊不疑（桂陽太守） | [《南史・羊欣　羊玄保　沈演之　江夷　江秉之》][1441] | [JSON](wc5_hn7_a5w_AAA.json) |
| `AAAA` | 羊徽（字敬猷） | [《南史・羊欣　羊玄保　沈演之　江夷　江秉之》][1441] | [JSON](wc5_hn7_a5w_AAAA.json) |
| `AAAB` | 羊欣 | [《南齊書・王僧虔 張緒》][1091]、[《南史・王曇首》][1360] | [JSON](wc5_hn7_a5w_AAAB.json) |

</details>

<details><summary><code>wch_0gk_whm</code> 郗燁（南史作曄，郗徽父）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 郗燁（南史作曄，郗徽父） | [《梁書・皇后》][869] | [JSON](wch_0gk_whm.json) |
| `A` | 郗泛（郗燁子） | [《梁書・皇后》][869] | [JSON](wch_0gk_whm_A.json) |
| `B` | 郗徽 | [《梁書・皇后》][869]、[《南史・后妃下》][1291] | [JSON](wch_0gk_whm_B.json) |

</details>

<details><summary><code>wdv_sir_mbd</code> 博爾濟吉特寨桑（清忠親王）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 博爾濟吉特寨桑（清忠親王） | [《清史稿・卷214》][1523] | [JSON](wdv_sir_mbd.json) |
| `A` | 博爾濟吉特氏（清孝莊文皇后） | [《清史稿・卷214》][1523] | [JSON](wdv_sir_mbd_A.json) |

</details>

<details><summary><code>we4_jj1_9ic</code> 周敏〔周訪父、左中郎將〕（8 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 周敏〔周訪父、左中郎將〕 | [《晉書・周處 周訪》][468]、[《晉書・周處 周訪》][479] | [JSON](we4_jj1_9ic.json) |
| `A` | 周訪 | [《晉書・周處 周訪》][468] | [JSON](we4_jj1_9ic_A.json) |
| `AA` | 周訪女〔陶瞻妻、未名〕 | [《晉書・周處 周訪》][468] | [JSON](we4_jj1_9ic_AA.json) |
| `AB` | 周光〔斬錢鳳〕 | [《晉書・周處 周訪》][470] | [JSON](we4_jj1_9ic_AB.json) |
| `AC` | 周撫 | [《晉書・周處 周訪》][469] | [JSON](we4_jj1_9ic_AC.json) |
| `ACA` | 周楚 | [《晉書・周處 周訪》][465] | [JSON](we4_jj1_9ic_ACA.json) |
| `ACAA` | 周詩〔周楚子、平李高〕 | [《晉書・周處 周訪》][465] | [JSON](we4_jj1_9ic_ACAA.json) |
| `ACAB` | 周瓊〔周楚嗣子、梁州刺史〕 | [《晉書・周處 周訪》][473] | [JSON](we4_jj1_9ic_ACAB.json) |

</details>

<details><summary><code>wgz_ktn_gxh</code> 皇甫集（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 皇甫集 | [《北史・外戚》][58] | [JSON](wgz_ktn_gxh.json) |
| `A` | 皇甫子熙 | [《北史・外戚》][58] | [JSON](wgz_ktn_gxh_A.json) |

</details>

<details><summary><code>wip_vh5_2zm</code> 朱綽〔襄陽戰時〕（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 朱綽〔襄陽戰時〕 | [《宋書・朱齡石 毛脩之 傅弘之》][2043]、[《宋書・朱齡石 毛脩之 傅弘之》][2046] | [JSON](wip_vh5_2zm.json) |
| `A` | 朱齡石 | [《宋書・朱齡石 毛脩之 傅弘之》][2048] | [JSON](wip_vh5_2zm_A.json) |
| `AA` | 朱景符 | [《宋書・朱齡石 毛脩之 傅弘之》][2043]、[《宋書・朱齡石 毛脩之 傅弘之》][2044]、[《宋書・朱齡石 毛脩之 傅弘之》][2047] | [JSON](wip_vh5_2zm_AA.json) |
| `AAA` | 朱祖宣 | [《宋書・朱齡石 毛脩之 傅弘之》][2043]、[《宋書・朱齡石 毛脩之 傅弘之》][2044] | [JSON](wip_vh5_2zm_AAA.json) |
| `AAB` | 朱隆 | [《宋書・朱齡石 毛脩之 傅弘之》][2043]、[《宋書・朱齡石 毛脩之 傅弘之》][2044]、[《宋書・朱齡石 毛脩之 傅弘之》][2049] | [JSON](wip_vh5_2zm_AAB.json) |

</details>

<details><summary><code>wjt_htu_081</code> 頭曼（匈奴列傳）（13 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 頭曼（匈奴列傳） | [《史記・匈奴列傳》][1831] | [JSON](wjt_htu_081.json) |
| `A` | 冒頓（匈奴列傳第6段） | [《史記・匈奴列傳》][1831] | [JSON](wjt_htu_081_A.json) |
| `AA` | 稽粥（匈奴列傳第18至20段） | [《史記・匈奴列傳》][1831] | [JSON](wjt_htu_081_AA.json) |
| `AAA` | 軍臣（匈奴列傳第27段） | [《史記・匈奴列傳》][1831] | [JSON](wjt_htu_081_AAA.json) |
| `AAAA` | 於單（匈奴列傳第31至32段） | [《史記・匈奴列傳》][1831] | [JSON](wjt_htu_081_AAAA.json) |
| `AAB` | 伊稚斜（匈奴列傳第31至32段） | [《史記・衛將軍驃騎列傳》][1832] | [JSON](wjt_htu_081_AAB.json) |
| `AABA` | 烏維（匈奴列傳第42至43段） | [《史記・匈奴列傳》][1831] | [JSON](wjt_htu_081_AABA.json) |
| `AABAA` | 烏師廬（匈奴列傳第49段） | [《史記・匈奴列傳》][1831] | [JSON](wjt_htu_081_AABAA.json) |
| `AABAAA` | 兒單于之子（未名） | [《史記・匈奴列傳》][1831] | [JSON](wjt_htu_081_AABAAA.json) |
| `AABB` | 呴犁湖（匈奴列傳第53段） | [《史記・匈奴列傳》][1831] | [JSON](wjt_htu_081_AABB.json) |
| `AABC` | 且鞮侯（匈奴列傳第56段） | [《史記・匈奴列傳》][1831] | [JSON](wjt_htu_081_AABC.json) |
| `AABCA` | 且鞮侯之女（未名，妻李陵者） | [《史記・李將軍列傳》][1830]、[《史記・匈奴列傳》][1831] | [JSON](wjt_htu_081_AABCA.json) |
| `B` | 少子（匈奴列傳第6段） | [《史記・匈奴列傳》][1831] | [JSON](wjt_htu_081_B.json) |

</details>

<details><summary><code>wp7_f5x_pqt</code> 陸堅（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陸堅 | [《新唐書・儒學下》][2402]、[《元和姓纂・卷10》][2407] | [JSON](wp7_f5x_pqt.json) |
| `A` | 陸綰 | [《元和姓纂・卷10》][2407] | [JSON](wp7_f5x_pqt_A.json) |
| `AA` | 陸酇 | [《元和姓纂・卷10》][2407] | [JSON](wp7_f5x_pqt_AA.json) |
| `B` | 陸綜 | [《元和姓纂・卷10》][2407] | [JSON](wp7_f5x_pqt_B.json) |
| `BA` | 陸邳 | [《元和姓纂・卷10》][2407] | [JSON](wp7_f5x_pqt_BA.json) |
| `C` | 陸縯 | [《元和姓纂・卷10》][2407] | [JSON](wp7_f5x_pqt_C.json) |

</details>

<details><summary><code>wtu_qvi_0rz</code> 李矩（李充父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李矩（李充父） | [《晉書・文苑》][698] | [JSON](wtu_qvi_0rz.json) |
| `A` | 李充 | [《晉書・文苑》][698] | [JSON](wtu_qvi_0rz_A.json) |

</details>

<details><summary><code>wuz_yxe_b9k</code> 齊景公（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 齊景公 | [《史記・齊太公世家》][1753] | [JSON](wuz_yxe_b9k.json) |
| `A` | 齊悼公 | [《史記・齊太公世家》][1753] | [JSON](wuz_yxe_b9k_A.json) |
| `AA` | 齊簡公 | [《史記・齊太公世家》][1753] | [JSON](wuz_yxe_b9k_AA.json) |
| `B` | 孺子（齊） | [《史記・齊太公世家》][1753] | [JSON](wuz_yxe_b9k_B.json) |

</details>

<details><summary><code>wwi_1cy_1ui</code> 韓壽〔字德真〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 韓壽〔字德真〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][394]、[《晉書・愍懷太子》][422]、[《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][493] | [JSON](wwi_1cy_1ui.json) |
| `A` | 韓壽女〔議婚未成〕 | [《晉書・愍懷太子》][422] | [JSON](wwi_1cy_1ui_A.json) |

</details>

<details><summary><code>wwt_o8m_vtt</code> 韓當（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 韓當 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1669] | [JSON](wwt_o8m_vtt.json) |
| `A` | 韓綜 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1669] | [JSON](wwt_o8m_vtt_A.json) |

</details>

<details><summary><code>x0d_y49_0ry</code> 韋義遠〔楊侃子婦父〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 韋義遠〔楊侃子婦父〕 | [《魏書・楊播》][2315] | [JSON](x0d_y49_0ry.json) |
| `A` | 侃子婦〔韋義遠女，未名〕 | [《魏書・楊播》][2315] | [JSON](x0d_y49_0ry_A.json) |

</details>

<details><summary><code>x50_1p7_qkk</code> 魯莊公（10 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 魯莊公 | [《史記・魯周公世家》][1754] | [JSON](x50_1p7_qkk.json) |
| `A` | 魯湣公 | [《史記・魯周公世家》][1754] | [JSON](x50_1p7_qkk_A.json) |
| `B` | 魯釐公 | [《史記・魯周公世家》][1754] | [JSON](x50_1p7_qkk_B.json) |
| `BA` | 興（魯文公） | [《史記・魯周公世家》][1754] | [JSON](x50_1p7_qkk_BA.json) |
| `BAA` | 惡（文公子） | [《史記・魯周公世家》][1754] | [JSON](x50_1p7_qkk_BAA.json) |
| `BAB` | 視（文公子） | [《史記・魯周公世家》][1754] | [JSON](x50_1p7_qkk_BAB.json) |
| `BAC` | 俀（魯宣公） | [《史記・魯周公世家》][1754] | [JSON](x50_1p7_qkk_BAC.json) |
| `BACA` | 黑肱（魯成公） | [《史記・魯周公世家》][1754] | [JSON](x50_1p7_qkk_BACA.json) |
| `BACAA` | 午（魯襄公） | [《史記・魯周公世家》][1754] | [JSON](x50_1p7_qkk_BACAA.json) |
| `C` | 斑（莊公子） | [《史記・魯周公世家》][1754] | [JSON](x50_1p7_qkk_C.json) |

</details>

<details><summary><code>x66_w2u_srq</code> 司馬泰〔司空、高密王〕（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 司馬泰〔司空、高密王〕 | [《晉書・愍懷太子》][422]、[《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][498]、[《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][509]、[《晉書・周浚 成公簡 苟晞 華軼 劉喬》][524]、[《晉書・劉琨 祖逖》][533] | [JSON](x66_w2u_srq.json) |
| `A` | 司馬越 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][498] | [JSON](x66_w2u_srq_A.json) |
| `AA` | 司馬毗 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][498] | [JSON](x66_w2u_srq_AA.json) |
| `B` | 司馬略〔司馬泰子〕 | [《晉書・愍懷太子》][422]、[《晉書・劉琨 祖逖》][539]、[《晉書・劉弘 陶侃》][583] | [JSON](x66_w2u_srq_B.json) |

</details>

<details><summary><code>x7h_snt_aaq</code> 諸葛氏〔字長茂，廷尉卿〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 諸葛氏〔字長茂，廷尉卿〕 | [《晉城陽簡侯石尠墓誌・節錄》][172] | [JSON](x7h_snt_aaq.json) |
| `A` | 諸葛氏〔石尠夫人，字男姊〕 | [《晉城陽簡侯石尠墓誌・節錄》][172] | [JSON](x7h_snt_aaq_A.json) |

</details>

<details><summary><code>x8q_2uu_vfw</code> 峙〔憲族人、邁父〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 峙〔憲族人、邁父〕 | [《晉書・陳騫 裴秀》][369] | [JSON](x8q_2uu_vfw.json) |
| `A` | 邁〔峙子、憲嗣〕 | [《晉書・陳騫 裴秀》][369] | [JSON](x8q_2uu_vfw_A.json) |

</details>

<details><summary><code>x90_vgz_2uf</code> 王翹之（晉光祿大夫）（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王翹之（晉光祿大夫） | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1408]、[《宋書・隱逸》][2196] | [JSON](x90_vgz_2uf.json) |
| `A` | 王望之（王素曾祖） | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1408] | [JSON](x90_vgz_2uf_A.json) |
| `AA` | 王泰之（王素祖） | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1408] | [JSON](x90_vgz_2uf_AA.json) |
| `AAA` | 王元弘（平固令） | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1408] | [JSON](x90_vgz_2uf_AAA.json) |
| `AAAA` | 王素（字休業） | [《宋書・隱逸》][2196] | [JSON](x90_vgz_2uf_AAAA.json) |

</details>

<details><summary><code>xaa_ewn_4ro</code> 臧荼（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 臧荼 | [《史記・樊酈滕灌列傳》][1816] | [JSON](xaa_ewn_4ro.json) |
| `A` | 衍（臧荼子） | [《史記・韓信盧綰列傳》][1814] | [JSON](xaa_ewn_4ro_A.json) |

</details>

<details><summary><code>xam_sxa_6bh</code> 來成（9 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 來成 | [《北史・段文振 來護兒 樊子蓋 周羅睺 周法尚 衞玄 劉權 李景 薛世雄》][56] | [JSON](xam_sxa_6bh.json) |
| `A` | 來嶷 | [《北史・段文振 來護兒 樊子蓋 周羅睺 周法尚 衞玄 劉權 李景 薛世雄》][56] | [JSON](xam_sxa_6bh_A.json) |
| `AA` | 來法敏 | [《北史・段文振 來護兒 樊子蓋 周羅睺 周法尚 衞玄 劉權 李景 薛世雄》][56] | [JSON](xam_sxa_6bh_AA.json) |
| `AAA` | 來護兒 | [《北史・段文振 來護兒 樊子蓋 周羅睺 周法尚 衞玄 劉權 李景 薛世雄》][56] | [JSON](xam_sxa_6bh_AAA.json) |
| `AAAA` | 來濟 | [《舊唐書・列傳第三十: 褚遂良 韓瑗 來濟 上官儀》][815] | [JSON](xam_sxa_6bh_AAAA.json) |
| `AAAB` | 來整 | [《北史・段文振 來護兒 樊子蓋 周羅睺 周法尚 衞玄 劉權 李景 薛世雄》][56] | [JSON](xam_sxa_6bh_AAAB.json) |
| `AAAC` | 來弘 | [《北史・段文振 來護兒 樊子蓋 周羅睺 周法尚 衞玄 劉權 李景 薛世雄》][56] | [JSON](xam_sxa_6bh_AAAC.json) |
| `AAAD` | 來恆 | [《北史・段文振 來護兒 樊子蓋 周羅睺 周法尚 衞玄 劉權 李景 薛世雄》][56]、[《新唐書・長孫無忌　褚遂良　韓瑗　來濟　李義琰　上官儀》][2384] | [JSON](xam_sxa_6bh_AAAD.json) |
| `AAAE` | 來楷 | [《北史・段文振 來護兒 樊子蓋 周羅睺 周法尚 衞玄 劉權 李景 薛世雄》][56] | [JSON](xam_sxa_6bh_AAAE.json) |

</details>

<details><summary><code>xcd_q7u_wyq</code> 張麒（彭城恭靖侯）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張麒（彭城恭靖侯） | [《明史・后妃一》][1003] | [JSON](xcd_q7u_wyq.json) |
| `A` | 張氏（明誠孝昭皇后） | [《明史・本紀第九 宣宗》][991]、[《明史・后妃一》][1003] | [JSON](xcd_q7u_wyq_A.json) |

</details>

<details><summary><code>xd8_uww_5ok</code> 蕭何（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蕭何 | [《史記・蕭相國世家》][1774] | [JSON](xd8_uww_5ok.json) |
| `*A` | 系（蕭何孫） | [《史記・孝景本紀》][1749] | [JSON](xd8_uww_5ok_%2AA.json) |

</details>

<details><summary><code>xds_n9o_kdt</code> 趙俊〔晉中護軍、卷五十九作趙浚〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 趙俊〔晉中護軍、卷五十九作趙浚〕 | [《晉書・愍懷太子》][422]、[《晉書・陸機 陸雲》][430]、[《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][493]、[《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][507]、[《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][521] | [JSON](xds_n9o_kdt.json) |
| `A` | 趙驤〔成都王穎將〕 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][496] | [JSON](xds_n9o_kdt_A.json) |

</details>

<details><summary><code>xgd_r31_cmr</code> 崔杼（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 崔杼 | [《史記・齊太公世家》][1753] | [JSON](xgd_r31_cmr.json) |
| `A` | 成（崔杼子） | [《史記・齊太公世家》][1753] | [JSON](xgd_r31_cmr_A.json) |
| `B` | 彊（崔杼子） | [《史記・齊太公世家》][1753] | [JSON](xgd_r31_cmr_B.json) |
| `C` | 明（崔杼子） | [《史記・齊太公世家》][1753] | [JSON](xgd_r31_cmr_C.json) |

</details>

<details><summary><code>xgx_g4a_c28</code> 趙兼（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 趙兼 | [《史記・孝文本紀》][1748]、[《史記・淮南衡山列傳》][1839]、[《史記・酷吏列傳》][1843]、[《史記・惠景間侯者年表》][2525] | [JSON](xgx_g4a_c28.json) |
| `A` | 周陽由 | [《史記・酷吏列傳》][1843] | [JSON](xgx_g4a_c28_A.json) |

</details>

<details><summary><code>xke_dj3_6ba</code> 褚䂮（44 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 褚䂮 | [《晉書・王沈 荀顗 荀勖 馮紞》][377]、[《晉書・外戚》][699] | [JSON](xke_dj3_6ba.json) |
| `A` | 褚洽 | [《新唐書・宰相世系二下》][2350] | [JSON](xke_dj3_6ba_A.json) |
| `AA` | 褚裒 | [《晉書・外戚》][699] | [JSON](xke_dj3_6ba_AA.json) |
| `AAA` | 褚歆 | [《晉書・外戚》][699] | [JSON](xke_dj3_6ba_AAA.json) |
| `AAAA` | 褚爽 | [《晉書・外戚》][700] | [JSON](xke_dj3_6ba_AAAA.json) |
| `AAAAA` | 褚秀之 | [《晉書・外戚》][700]、[《南齊書・褚淵 淵弟澄 徐嗣 王儉》][1058]、[《南齊書・王琨 張岱 褚炫 何戢 王延之 阮韜》][1077]、[《南齊書・江斆 何昌㝢 謝𤅢 王思遠》][1157]、[《南史・褚裕之》][1428]、[《宋書・庾悅 王誕 謝景仁 袁湛 褚叔度》][2106]、[《宋書・庾悅 王誕 謝景仁 袁湛 褚叔度》][2107] | [JSON](xke_dj3_6ba_AAAAA.json) |
| `AAAAAA` | 褚法顯（鄱陽太守） | [《南齊書・王琨 張岱 褚炫 何戢 王延之 阮韜》][1077]、[《南史・褚裕之》][1429] | [JSON](xke_dj3_6ba_AAAAAA.json) |
| `AAAAAAA` | 褚炤（字彥宣） | [《南齊書・王琨 張岱 褚炫 何戢 王延之 阮韜》][1078]、[《南史・褚裕之》][1429] | [JSON](xke_dj3_6ba_AAAAAAA.json) |
| `AAAAAAB` | 褚炫〔天子四友〕 | [《南齊書・王琨 張岱 褚炫 何戢 王延之 阮韜》][1077] | [JSON](xke_dj3_6ba_AAAAAAB.json) |
| `AAAAAABA` | 褚澐 | [《陳書・文學》][131]、[《舊唐書・列傳第二十二: 虞世南 李百藥 褚亮》][804] | [JSON](xke_dj3_6ba_AAAAAABA.json) |
| `AAAAAABAA` | 褚蒙 | [《陳書・文學》][131]、[《舊唐書・列傳第二十二: 虞世南 李百藥 褚亮》][804] | [JSON](xke_dj3_6ba_AAAAAABAA.json) |
| `AAAAAABAAA` | 褚玠 | [《陳書・文學》][131] | [JSON](xke_dj3_6ba_AAAAAABAAA.json) |
| `AAAAAABAAAA` | 褚亮 | [《舊唐書・列傳第二十二: 虞世南 李百藥 褚亮》][804] | [JSON](xke_dj3_6ba_AAAAAABAAAA.json) |
| `AAAAAABAAAAA` | 褚遂賢 | [《舊唐書・列傳第二十二: 虞世南 李百藥 褚亮》][804]、[新唐書卷72下宰相世系表（選列）][2542] | [JSON](xke_dj3_6ba_AAAAAABAAAAA.json) |
| `AAAAAABAAAAAA` | 褚兼藝 | [新唐書卷72下宰相世系表（選列）][2542] | [JSON](xke_dj3_6ba_AAAAAABAAAAAA.json) |
| `AAAAAABAAAAAAA` | 褚琇 | [新唐書卷72下宰相世系表（選列）][2542] | [JSON](xke_dj3_6ba_AAAAAABAAAAAAA.json) |
| `AAAAAABAAAAAAB` | 褚珣 | [新唐書卷72下宰相世系表（選列）][2542] | [JSON](xke_dj3_6ba_AAAAAABAAAAAAB.json) |
| `AAAAAABAAAAAABA` | 褚元方 | [新唐書卷72下宰相世系表（選列）][2542] | [JSON](xke_dj3_6ba_AAAAAABAAAAAABA.json) |
| `AAAAAABAAAAB` | 褚遂良 | [《舊唐書・列傳第三十: 褚遂良 韓瑗 來濟 上官儀》][817]、[《新唐書・長孫無忌　褚遂良　韓瑗　來濟　李義琰　上官儀》][2384] | [JSON](xke_dj3_6ba_AAAAAABAAAAB.json) |
| `AAAAAABAAAABA` | 褚彥甫 | [《新唐書・長孫無忌　褚遂良　韓瑗　來濟　李義琰　上官儀》][2384]、[新唐書卷72下宰相世系表（選列）][2542] | [JSON](xke_dj3_6ba_AAAAAABAAAABA.json) |
| `AAAAAABAAAABAA` | 褚僑 | [新唐書卷72下宰相世系表（選列）][2542] | [JSON](xke_dj3_6ba_AAAAAABAAAABAA.json) |
| `AAAAAABAAAABAB` | 褚休 | [新唐書卷72下宰相世系表（選列）][2542] | [JSON](xke_dj3_6ba_AAAAAABAAAABAB.json) |
| `AAAAAABAAAABB` | 褚彥沖 | [《新唐書・長孫無忌　褚遂良　韓瑗　來濟　李義琰　上官儀》][2384]、[新唐書卷72下宰相世系表（選列）][2542] | [JSON](xke_dj3_6ba_AAAAAABAAAABB.json) |
| `AAAAAABAAAABBA` | 褚倫 | [新唐書卷72下宰相世系表（選列）][2542] | [JSON](xke_dj3_6ba_AAAAAABAAAABBA.json) |
| `AAAAAABAAAABBB` | 褚儼 | [新唐書卷72下宰相世系表（選列）][2542] | [JSON](xke_dj3_6ba_AAAAAABAAAABBB.json) |
| `AAAAAABAAAABC` | 褚彥季 | [新唐書卷72下宰相世系表（選列）][2542] | [JSON](xke_dj3_6ba_AAAAAABAAAABC.json) |
| `AAAAAABAAAABCA` | 褚松 | [新唐書卷72下宰相世系表（選列）][2542] | [JSON](xke_dj3_6ba_AAAAAABAAAABCA.json) |
| `AAAAAABAAAAC` | 褚遂功 | [新唐書卷72下宰相世系表（選列）][2542] | [JSON](xke_dj3_6ba_AAAAAABAAAAC.json) |
| `AAAAAABAAAAD` | 褚逢年 | [新唐書卷72下宰相世系表（選列）][2542] | [JSON](xke_dj3_6ba_AAAAAABAAAAD.json) |
| `AAAAAABAAAADA` | 褚鳴鶴 | [新唐書卷72下宰相世系表（選列）][2542] | [JSON](xke_dj3_6ba_AAAAAABAAAADA.json) |
| `AAAAAABAAAADB` | 褚鳴謙 | [新唐書卷72下宰相世系表（選列）][2542] | [JSON](xke_dj3_6ba_AAAAAABAAAADB.json) |
| `AAAAAABAAAAE` | 褚氏〔王義童妻〕 | [《全唐文・卷193》][1536] | [JSON](xke_dj3_6ba_AAAAAABAAAAE.json) |
| `AAAAAB` | 褚氏（褚秀之女，江湛舊配） | [《南齊書・江斆 何昌㝢 謝𤅢 王思遠》][1157] | [JSON](xke_dj3_6ba_AAAAAB.json) |
| `AAAAB` | 褚炎之 | [《晉書・外戚》][700] | [JSON](xke_dj3_6ba_AAAAB.json) |
| `AAAAC` | 褚喻之 | [《南史・褚裕之》][1427]、[《宋書・庾悅 王誕 謝景仁 袁湛 褚叔度》][2105] | [JSON](xke_dj3_6ba_AAAAC.json) |
| `AAAACA` | 褚寂之（褚叔度第二子） | [《南史・褚裕之》][1427]、[《宋書・庾悅 王誕 謝景仁 袁湛 褚叔度》][2105] | [JSON](xke_dj3_6ba_AAAACA.json) |
| `AAAACAA` | 褚曖（褚寂之子） | [《南史・王誕　王華　王惠　王彧》][1394]、[《南史・褚裕之》][1427]、[《宋書・庾悅 王誕 謝景仁 袁湛 褚叔度》][2105] | [JSON](xke_dj3_6ba_AAAACAA.json) |
| `AAAAD` | 褚靈媛 | [《晉書・后妃下》][358] | [JSON](xke_dj3_6ba_AAAAD.json) |
| `AAAAE` | 褚淡之（字仲源） | [《宋書・庾悅 王誕 謝景仁 袁湛 褚叔度》][2107] | [JSON](xke_dj3_6ba_AAAAE.json) |
| `AAB` | 褚蒜子 | [《晉書・后妃下》][359] | [JSON](xke_dj3_6ba_AAB.json) |
| `B` | 褚頠 | [《新唐書・宰相世系二下》][2350] | [JSON](xke_dj3_6ba_B.json) |
| `C` | 褚說 | [《新唐書・宰相世系二下》][2350] | [JSON](xke_dj3_6ba_C.json) |
| `D` | 褚裕 | [《新唐書・宰相世系二下》][2350] | [JSON](xke_dj3_6ba_D.json) |
| `E` | 褚祥 | [《新唐書・宰相世系二下》][2350] | [JSON](xke_dj3_6ba_E.json) |

</details>

<details><summary><code>xml_q9d_qco</code> 胡廣〔胡奮兄、字宣祖〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 胡廣〔胡奮兄、字宣祖〕 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][452] | [JSON](xml_q9d_qco.json) |
| `A` | 胡喜〔胡廣子、字林甫〕 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][452] | [JSON](xml_q9d_qco_A.json) |

</details>

<details><summary><code>xms_rnf_fpk</code> 何洪（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 何洪 | [《三國志・妃嬪傳》][1612] | [JSON](xms_rnf_fpk.json) |
| `A` | 何邈 | [《三國志・妃嬪傳》][1612] | [JSON](xms_rnf_fpk_A.json) |

</details>

<details><summary><code>xnh_uji_ecj</code> 高悝（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 高悝 | [《晉書・周浚 成公簡 苟晞 華軼 劉喬》][525] | [JSON](xnh_uji_ecj.json) |
| `A` | 高崧 | [《晉書・孫惠 熊遠 王鑒 陳頵 高崧》][637] | [JSON](xnh_uji_ecj_A.json) |
| `AA` | 高耆 | [《晉書・孫惠 熊遠 王鑒 陳頵 高崧》][637] | [JSON](xnh_uji_ecj_AA.json) |

</details>

<details><summary><code>xny_prn_zyi</code> 酈商（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 酈商 | [《史記・樊酈滕灌列傳》][1816] | [JSON](xny_prn_zyi.json) |
| `A` | 酈寄 | [《史記・樊酈滕灌列傳》][1816] | [JSON](xny_prn_zyi_A.json) |
| `B` | 酈堅 | [《史記・樊酈滕灌列傳》][1816] | [JSON](xny_prn_zyi_B.json) |
| `BA` | 酈遂成 | [《史記・樊酈滕灌列傳》][1816] | [JSON](xny_prn_zyi_BA.json) |
| `BAA` | 酈世宗 | [《史記・樊酈滕灌列傳》][1816] | [JSON](xny_prn_zyi_BAA.json) |
| `BAAA` | 酈終根 | [《史記・樊酈滕灌列傳》][1816] | [JSON](xny_prn_zyi_BAAA.json) |

</details>

<details><summary><code>xrt_zof_cbt</code> 和（衛武公）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 和（衛武公） | [《史記・衛康叔世家》][1758] | [JSON](xrt_zof_cbt.json) |
| `A` | 揚（衛莊公） | [《史記・衛康叔世家》][1758] | [JSON](xrt_zof_cbt_A.json) |
| `AA` | 州吁（衛君） | [《史記・衛康叔世家》][1758] | [JSON](xrt_zof_cbt_AA.json) |
| `AB` | 完（衛桓公） | [《史記・衛康叔世家》][1758] | [JSON](xrt_zof_cbt_AB.json) |

</details>

<details><summary><code>xse_vcr_aju</code> 姚萇（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 姚萇 | [《晉書・溫嶠 郗鑒》][601] | [JSON](xse_vcr_aju.json) |
| `A` | 姚興 | [《魏書・崔浩》][2304] | [JSON](xse_vcr_aju_A.json) |
| `AA` | 姚興所獻女〔未名〕 | [《魏書・崔浩》][2304] | [JSON](xse_vcr_aju_AA.json) |

</details>

<details><summary><code>xt5_pzf_pyb</code> 周異（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 周異 | [《三國志・周瑜魯肅呂蒙傳》][1661] | [JSON](xt5_pzf_pyb.json) |
| `A` | 周瑜 | [《三國志・周瑜魯肅呂蒙傳》][1661] | [JSON](xt5_pzf_pyb_A.json) |
| `AA` | 周氏〔周瑜女、孫登妃〕 | [《三國志・張嚴程闞薛傳》][1649]、[《三國志・周瑜魯肅呂蒙傳》][1661] | [JSON](xt5_pzf_pyb_AA.json) |
| `AB` | 周胤 | [《三國志・周瑜魯肅呂蒙傳》][1661] | [JSON](xt5_pzf_pyb_AB.json) |
| `AC` | 周循 | [《三國志・周瑜魯肅呂蒙傳》][1661] | [JSON](xt5_pzf_pyb_AC.json) |

</details>

<details><summary><code>xtk_38i_cg1</code> 沈穆夫（沈田子、沈林子父）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 沈穆夫（沈田子、沈林子父） | [《南史・沈約　范雲》][1482] | [JSON](xtk_38i_cg1.json) |
| `A` | 沈田子（字敬光） | [《南史・沈約　范雲》][1482]、[《宋書・趙倫之 王懿 張邵》][2003]、[《宋書・朱齡石 毛脩之 傅弘之》][2037]、[《宋書・孫處 蒯恩 劉鍾 虞丘進》][2064] | [JSON](xtk_38i_cg1_A.json) |
| `B` | 沈林子 | [《南史・王懿　到彥之　垣護之　張興世》][1419]、[《南史・沈約　范雲》][1482]、[《宋書・趙倫之 王懿 張邵》][1990]、[《宋書・趙倫之 王懿 張邵》][1989] | [JSON](xtk_38i_cg1_B.json) |

</details>

<details><summary><code>xxh_xtr_3f9</code> 袁豹（12 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 袁豹 | [《宋書・庾悅 王誕 謝景仁 袁湛 褚叔度》][2112] | [JSON](xxh_xtr_3f9.json) |
| `A` | 袁洵 | [《梁書・袁昂 子君正》][945]、[《南齊書・袁彖 孔稚珪 劉繪》][1192]、[《南齊書・袁彖 孔稚珪 劉繪》][1193]、[《宋書・庾悅 王誕 謝景仁 袁湛 褚叔度》][2112] | [JSON](xxh_xtr_3f9_A.json) |
| `AA` | 袁顗 | [《南齊書・袁彖 孔稚珪 劉繪》][1193]、[《宋書・胡藩 劉康祖 垣護之 張興世》][2101] | [JSON](xxh_xtr_3f9_AA.json) |
| `AAA` | 袁昂〔吳郡不降梁〕 | [《南史・王曇首》][1364] | [JSON](xxh_xtr_3f9_AAA.json) |
| `AAAA` | 袁君正（梁吳郡太守，字世忠） | [《南史・袁湛》][1424] | [JSON](xxh_xtr_3f9_AAAA.json) |
| `AAAAA` | 袁樞（陳尚書左僕射，字踐言） | [《陳書・列傳第十一: 王沖 王通 袁敬》][106] | [JSON](xxh_xtr_3f9_AAAAA.json) |
| `AAAAB` | 袁憲 | [《陳書・列傳第十八: 周弘正 袁憲》][119] | [JSON](xxh_xtr_3f9_AAAAB.json) |
| `AAAB` | 袁敬（陳左光祿大夫，字子恭） | [《陳書・列傳第十一: 王沖 王通 袁敬》][105] | [JSON](xxh_xtr_3f9_AAAB.json) |
| `AAABA` | 袁元友（袁敬子） | [《陳書・列傳第十一: 王沖 王通 袁敬》][105] | [JSON](xxh_xtr_3f9_AAABA.json) |
| `AB` | 袁覬 | [《南齊書・袁彖 孔稚珪 劉繪》][1193] | [JSON](xxh_xtr_3f9_AB.json) |
| `ABA` | 袁氏（竟陵王子良妃） | [《南齊書・皇后》][1049]、[《南齊書・皇后》][1048]、[《南齊書・武十七王》][1114]、[《南齊書・武十七王》][1122]、[《南史・后妃上》][1263]、[《南史・后妃上》][1264] | [JSON](xxh_xtr_3f9_ABA.json) |
| `ABB` | 袁彖 | [《南齊書・袁彖 孔稚珪 劉繪》][1193] | [JSON](xxh_xtr_3f9_ABB.json) |

</details>

<details><summary><code>y0c_hok_598</code> 李同父未名（平原君虞卿列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李同父未名 | [《史記・平原君虞卿列傳》][1797] | [JSON](y0c_hok_598.json) |
| `A` | 李同 | [《史記・平原君虞卿列傳》][1797] | [JSON](y0c_hok_598_A.json) |

</details>

<details><summary><code>y25_wte_uho</code> 烏雅威武（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 烏雅威武 | [《清史稿・卷214》][1523] | [JSON](y25_wte_uho.json) |
| `A` | 烏雅氏（清孝恭仁皇后） | [《清史稿・卷214》][1523] | [JSON](y25_wte_uho_A.json) |

</details>

<details><summary><code>y3i_rsz_brn</code> 韓厥（14 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 韓厥 | [《史記・韓世家》][1766] | [JSON](y3i_rsz_brn.json) |
| `A` | 韓宣子 | [《史記・韓世家》][1766] | [JSON](y3i_rsz_brn_A.json) |
| `AA` | 韓貞子 | [《史記・韓世家》][1766] | [JSON](y3i_rsz_brn_AA.json) |
| `AAA` | 韓簡子 | [《史記・韓世家》][1766] | [JSON](y3i_rsz_brn_AAA.json) |
| `AAAA` | 韓莊子 | [《史記・韓世家》][1766] | [JSON](y3i_rsz_brn_AAAA.json) |
| `AAAAA` | 韓康子 | [《史記・韓世家》][1766] | [JSON](y3i_rsz_brn_AAAAA.json) |
| `AAAAAA` | 武子 | [《史記・韓世家》][1766] | [JSON](y3i_rsz_brn_AAAAAA.json) |
| `AAAAAAA` | 虔 | [《史記・韓世家》][1766] | [JSON](y3i_rsz_brn_AAAAAAA.json) |
| `AAAAAAAA` | 取 | [《史記・韓世家》][1766] | [JSON](y3i_rsz_brn_AAAAAAAA.json) |
| `AAAAAAAAA` | 韓文侯 | [《史記・韓世家》][1766] | [JSON](y3i_rsz_brn_AAAAAAAAA.json) |
| `AAAAAAAAAA` | 韓哀侯 | [《史記・韓世家》][1766] | [JSON](y3i_rsz_brn_AAAAAAAAAA.json) |
| `AAAAAAAAAAA` | 韓懿侯 | [《史記・韓世家》][1766] | [JSON](y3i_rsz_brn_AAAAAAAAAAA.json) |
| `AAAAAAAAAAAA` | 韓昭侯 | [《史記・韓世家》][1766] | [JSON](y3i_rsz_brn_AAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAA` | 宣惠王 | [《史記・韓世家》][1766] | [JSON](y3i_rsz_brn_AAAAAAAAAAAAA.json) |

</details>

<details><summary><code>y3u_i0l_ztj</code> 韓宣王（趙世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 韓宣王 | [《史記・趙世家》][1764] | [JSON](y3u_i0l_ztj.json) |
| `A` | 倉 | [《史記・趙世家》][1764] | [JSON](y3u_i0l_ztj_A.json) |

</details>

<details><summary><code>y4i_pjk_4gn</code> 季歷（47 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 季歷 | [《史記・周本紀》][1742] | [JSON](y4i_pjk_4gn.json) |
| `A` | 西伯昌 | [《史記・周本紀》][1742] | [JSON](y4i_pjk_4gn_A.json) |
| `AA` | 周武王 | [《史記・周本紀》][1742] | [JSON](y4i_pjk_4gn_AA.json) |
| `AAA` | 晉唐叔 | [《史記・晉世家》][1760] | [JSON](y4i_pjk_4gn_AAA.json) |
| `AAAA` | 燮（晉侯） | [《史記・晉世家》][1760] | [JSON](y4i_pjk_4gn_AAAA.json) |
| `AAAAA` | 寧族（晉武侯） | [《史記・晉世家》][1760] | [JSON](y4i_pjk_4gn_AAAAA.json) |
| `AAAAAA` | 服人（晉成侯） | [《史記・晉世家》][1760] | [JSON](y4i_pjk_4gn_AAAAAA.json) |
| `AAAAAAA` | 福（晉厲侯） | [《史記・晉世家》][1760] | [JSON](y4i_pjk_4gn_AAAAAAA.json) |
| `AAAAAAAA` | 宜臼（晉靖侯） | [《史記・晉世家》][1760] | [JSON](y4i_pjk_4gn_AAAAAAAA.json) |
| `AAAAAAAA*A` | 欒賓（靖侯庶孫） | [《史記・晉世家》][1760] | [JSON](y4i_pjk_4gn_AAAAAAAA%2AA.json) |
| `AB` | 管叔 | [《史記・管蔡世家》][1756] | [JSON](y4i_pjk_4gn_AB.json) |
| `AC` | 蔡叔 | [《史記・管蔡世家》][1756] | [JSON](y4i_pjk_4gn_AC.json) |
| `ACA` | 胡（蔡仲） | [《史記・管蔡世家》][1756] | [JSON](y4i_pjk_4gn_ACA.json) |
| `ACAA` | 荒（蔡伯） | [《史記・管蔡世家》][1756] | [JSON](y4i_pjk_4gn_ACAA.json) |
| `ACAAA` | 宮侯（蔡君） | [《史記・管蔡世家》][1756] | [JSON](y4i_pjk_4gn_ACAAA.json) |
| `ACAAAA` | 厲侯（蔡君） | [《史記・管蔡世家》][1756] | [JSON](y4i_pjk_4gn_ACAAAA.json) |
| `ACAAAAA` | 武侯（蔡君） | [《史記・管蔡世家》][1756] | [JSON](y4i_pjk_4gn_ACAAAAA.json) |
| `ACAAAAAA` | 夷侯（蔡君） | [《史記・管蔡世家》][1756] | [JSON](y4i_pjk_4gn_ACAAAAAA.json) |
| `ACAAAAAAA` | 所事（蔡釐侯） | [《史記・管蔡世家》][1756] | [JSON](y4i_pjk_4gn_ACAAAAAAA.json) |
| `ACAAAAAAAA` | 興（蔡共侯） | [《史記・管蔡世家》][1756] | [JSON](y4i_pjk_4gn_ACAAAAAAAA.json) |
| `ACAAAAAAAAA` | 戴侯（蔡君） | [《史記・管蔡世家》][1756] | [JSON](y4i_pjk_4gn_ACAAAAAAAAA.json) |
| `ACAAAAAAAAAA` | 措父（蔡宣侯） | [《史記・管蔡世家》][1756] | [JSON](y4i_pjk_4gn_ACAAAAAAAAAA.json) |
| `ACAAAAAAAAAAA` | 封人（蔡桓侯） | [《史記・管蔡世家》][1756] | [JSON](y4i_pjk_4gn_ACAAAAAAAAAAA.json) |
| `AD` | 周公 | [《史記・魯周公世家》][1754] | [JSON](y4i_pjk_4gn_AD.json) |
| `ADA` | 伯禽 | [《史記・魯周公世家》][1754] | [JSON](y4i_pjk_4gn_ADA.json) |
| `ADAA` | 酋（魯考公） | [《史記・魯周公世家》][1754]、[《史記・三代世表》][2519] | [JSON](y4i_pjk_4gn_ADAA.json) |
| `AE` | 衛康叔封 | [《史記・衛康叔世家》][1758] | [JSON](y4i_pjk_4gn_AE.json) |
| `AEA` | 康伯（衛康叔子） | [《史記・衛康叔世家》][1758] | [JSON](y4i_pjk_4gn_AEA.json) |
| `AEAA` | 考伯（衛君） | [《史記・衛康叔世家》][1758] | [JSON](y4i_pjk_4gn_AEAA.json) |
| `AEAAA` | 嗣伯（衛君） | [《史記・衛康叔世家》][1758] | [JSON](y4i_pjk_4gn_AEAAA.json) |
| `AEAAAA` | 偼伯（衛君） | [《史記・衛康叔世家》][1758] | [JSON](y4i_pjk_4gn_AEAAAA.json) |
| `AEAAAAA` | 靖伯（衛君） | [《史記・衛康叔世家》][1758] | [JSON](y4i_pjk_4gn_AEAAAAA.json) |
| `AEAAAAAA` | 貞伯（衛君） | [《史記・衛康叔世家》][1758] | [JSON](y4i_pjk_4gn_AEAAAAAA.json) |
| `AEAAAAAAA` | 頃侯（衛君） | [《史記・衛康叔世家》][1758] | [JSON](y4i_pjk_4gn_AEAAAAAAA.json) |
| `AEAAAAAAAA` | 釐侯（衛君） | [《史記・衛康叔世家》][1758] | [JSON](y4i_pjk_4gn_AEAAAAAAAA.json) |
| `AF` | 伯邑考（文王長子） | [《史記・管蔡世家》][1756] | [JSON](y4i_pjk_4gn_AF.json) |
| `AG` | 曹叔振鐸 | [《史記・管蔡世家》][1756] | [JSON](y4i_pjk_4gn_AG.json) |
| `AGA` | 脾（曹太伯） | [《史記・管蔡世家》][1756] | [JSON](y4i_pjk_4gn_AGA.json) |
| `AGAA` | 平（曹仲君） | [《史記・管蔡世家》][1756] | [JSON](y4i_pjk_4gn_AGAA.json) |
| `AGAAA` | 侯（曹宮伯） | [《史記・管蔡世家》][1756] | [JSON](y4i_pjk_4gn_AGAAA.json) |
| `AGAAAA` | 云（曹孝伯） | [《史記・管蔡世家》][1756] | [JSON](y4i_pjk_4gn_AGAAAA.json) |
| `AGAAAAA` | 喜（曹夷伯） | [《史記・管蔡世家》][1756] | [JSON](y4i_pjk_4gn_AGAAAAA.json) |
| `AH` | 成叔武（文王子） | [《史記・管蔡世家》][1756] | [JSON](y4i_pjk_4gn_AH.json) |
| `AI` | 霍叔處（文王子） | [《史記・管蔡世家》][1756] | [JSON](y4i_pjk_4gn_AI.json) |
| `AJ` | 冉季載（文王少子） | [《史記・管蔡世家》][1756] | [JSON](y4i_pjk_4gn_AJ.json) |
| `B` | 虢叔 | [《史記・秦本紀》][1743]、[《史記・晉世家》][1760] | [JSON](y4i_pjk_4gn_B.json) |
| `C` | 虢仲（王季子） | [《史記・晉世家》][1760] | [JSON](y4i_pjk_4gn_C.json) |

</details>

<details><summary><code>y4x_cmp_976</code> 孫靜（18 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫靜 | [《三國志・宗室傳》][1628] | [JSON](y4x_cmp_976.json) |
| `A` | 孫瑜 | [《三國志・宗室傳》][1632] | [JSON](y4x_cmp_976_A.json) |
| `AA` | 孫彌〔孫瑜子〕 | [《三國志・宗室傳》][1632] | [JSON](y4x_cmp_976_AA.json) |
| `AB` | 孫熙〔孫瑜子〕 | [《三國志・宗室傳》][1632] | [JSON](y4x_cmp_976_AB.json) |
| `AC` | 孫耀 | [《三國志・宗室傳》][1632] | [JSON](y4x_cmp_976_AC.json) |
| `AD` | 孫曼 | [《三國志・宗室傳》][1632] | [JSON](y4x_cmp_976_AD.json) |
| `AE` | 孫紘 | [《三國志・宗室傳》][1632] | [JSON](y4x_cmp_976_AE.json) |
| `B` | 孫皎 | [《三國志・宗室傳》][1627] | [JSON](y4x_cmp_976_B.json) |
| `BA` | 孫胤 | [《三國志・宗室傳》][1627] | [JSON](y4x_cmp_976_BA.json) |
| `C` | 孫奐 | [《三國志・宗室傳》][1626] | [JSON](y4x_cmp_976_C.json) |
| `CA` | 孫承 | [《三國志・宗室傳》][1626] | [JSON](y4x_cmp_976_CA.json) |
| `D` | 孫謙〔孫靜子〕 | [《三國志・宗室傳》][1628] | [JSON](y4x_cmp_976_D.json) |
| `E` | 孫暠 | [《三國志・虞陸張駱陸吾朱傳》][1692] | [JSON](y4x_cmp_976_E.json) |
| `EA` | 孫綽〔孫暠子、孫綝父〕 | [《三國志・宗室傳》][1628] | [JSON](y4x_cmp_976_EA.json) |
| `EAA` | 孫綝 | [《三國志・諸葛滕二孫濮陽傳》][1728] | [JSON](y4x_cmp_976_EAA.json) |
| `EB` | 孫超 | [《三國志・宗室傳》][1628] | [JSON](y4x_cmp_976_EB.json) |
| `EC` | 孫恭 | [《三國志・宗室傳》][1628]、[《三國志・諸葛滕二孫濮陽傳》][1729] | [JSON](y4x_cmp_976_EC.json) |
| `ECA` | 孫峻 | [《三國志・諸葛滕二孫濮陽傳》][1731] | [JSON](y4x_cmp_976_ECA.json) |

</details>

<details><summary><code>y5t_2r6_3d5</code> 祖武（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 祖武 | [《晉書・劉琨 祖逖》][539] | [JSON](y5t_2r6_3d5.json) |
| `A` | 祖逖〔玄將投赴者〕 | [《晉書・劉琨 祖逖》][539] | [JSON](y5t_2r6_3d5_A.json) |

</details>

<details><summary><code>y6o_wxm_5o6</code> 獨孤屯（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 獨孤屯 | [《隋書・列傳第20 杜彥 高勱 尒朱敞 周搖 獨孤揩 乞伏慧 張威 和洪 侯莫陳頴》][2243] | [JSON](y6o_wxm_5o6.json) |
| `A` | 獨孤楷 | [《隋書・列傳第20 杜彥 高勱 尒朱敞 周搖 獨孤揩 乞伏慧 張威 和洪 侯莫陳頴》][2243]、[《隋書・列傳第36 誠節 劉弘 皇甫誕 㳺元 馮慈明 張須陁 楊善會 獨孤盛 元文都 盧楚 劉子翊 堯君素》][2263]、[《資治通鑑・唐紀一》][2502] | [JSON](y6o_wxm_5o6_A.json) |
| `AA` | 獨孤淩雲 | [《隋書・列傳第20 杜彥 高勱 尒朱敞 周搖 獨孤揩 乞伏慧 張威 和洪 侯莫陳頴》][2243] | [JSON](y6o_wxm_5o6_AA.json) |
| `AB` | 獨孤平雲 | [《隋書・列傳第20 杜彥 高勱 尒朱敞 周搖 獨孤揩 乞伏慧 張威 和洪 侯莫陳頴》][2243] | [JSON](y6o_wxm_5o6_AB.json) |
| `AC` | 獨孤彥雲 | [《隋書・列傳第20 杜彥 高勱 尒朱敞 周搖 獨孤揩 乞伏慧 張威 和洪 侯莫陳頴》][2243] | [JSON](y6o_wxm_5o6_AC.json) |
| `AD` | 獨孤景雲 | [《隋書・列傳第20 杜彥 高勱 尒朱敞 周搖 獨孤揩 乞伏慧 張威 和洪 侯莫陳頴》][2243] | [JSON](y6o_wxm_5o6_AD.json) |
| `B` | 獨孤盛 | [《隋書・列傳第20 杜彥 高勱 尒朱敞 周搖 獨孤揩 乞伏慧 張威 和洪 侯莫陳頴》][2243]、[《隋書・列傳第36 誠節 劉弘 皇甫誕 㳺元 馮慈明 張須陁 楊善會 獨孤盛 元文都 盧楚 劉子翊 堯君素》][2263]、[《資治通鑑・唐紀一》][2502] | [JSON](y6o_wxm_5o6_B.json) |

</details>

<details><summary><code>y6r_89b_6ft</code> 王接〔河東猗氏，字祖遊〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王接〔河東猗氏，字祖遊〕 | [《晉書・皇甫謐 摯虞 束皙 王接》][412] | [JSON](y6r_89b_6ft.json) |
| `A` | 王愆期〔本紀來源局部〕 | [《晉書・溫嶠 郗鑒》][596] | [JSON](y6r_89b_6ft_A.json) |

</details>

<details><summary><code>y73_ysx_y5x</code> 王牢（王玄謨祖）（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王牢（王玄謨祖） | [《宋書・朱脩之 宗愨 王玄謨》][2148] | [JSON](y73_ysx_y5x.json) |
| `A` | 王秀（王玄謨父） | [《宋書・朱脩之 宗愨 王玄謨》][2148] | [JSON](y73_ysx_y5x_A.json) |
| `AA` | 王玄謨 | [《宋書・朱脩之 宗愨 王玄謨》][2148] | [JSON](y73_ysx_y5x_AA.json) |
| `AAA` | 王深（王玄謨子） | [《南史・王鎮惡　朱齡石　毛脩之　傅弘之　朱脩之　王玄謨》][1307]、[《宋書・朱脩之 宗愨 王玄謨》][2147] | [JSON](y73_ysx_y5x_AAA.json) |
| `AAAA` | 王繢（王深子，王玄謨孫） | [《南史・王鎮惡　朱齡石　毛脩之　傅弘之　朱脩之　王玄謨》][1307]、[《宋書・朱脩之 宗愨 王玄謨》][2147] | [JSON](y73_ysx_y5x_AAAA.json) |
| `AAB` | 王寬（王玄謨子） | [《南齊書・劉懷珍 李安民 王玄載》][1066] | [JSON](y73_ysx_y5x_AAB.json) |
| `AAC` | 王瞻（字明遠，一字叔鸞，王玄謨子） | [《南史・王鎮惡　朱齡石　毛脩之　傅弘之　朱脩之　王玄謨》][1311] | [JSON](y73_ysx_y5x_AAC.json) |

</details>

<details><summary><code>y97_huh_vuz</code> 秦襄公（34 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 秦襄公 | [《史記・秦本紀》][1743] | [JSON](y97_huh_vuz.json) |
| `A` | 秦文公 | [《史記・秦本紀》][1743] | [JSON](y97_huh_vuz_A.json) |
| `AA` | 靜公（卷末世系） | [《史記・秦始皇本紀》][1744] | [JSON](y97_huh_vuz_AA.json) |
| `AAA` | 憲公（卷末世系） | [《史記・秦始皇本紀》][1744] | [JSON](y97_huh_vuz_AAA.json) |
| `AAAA` | 秦德公 | [《史記・秦本紀》][1743] | [JSON](y97_huh_vuz_AAAA.json) |
| `AAAAA` | 秦穆公 | [《史記・秦本紀》][1743] | [JSON](y97_huh_vuz_AAAAA.json) |
| `AAAAAA` | 秦康公 | [《史記・秦本紀》][1743] | [JSON](y97_huh_vuz_AAAAAA.json) |
| `AAAAAAA` | 秦共公 | [《史記・秦本紀》][1743] | [JSON](y97_huh_vuz_AAAAAAA.json) |
| `AAAAAAAA` | 秦桓公 | [《史記・秦本紀》][1743] | [JSON](y97_huh_vuz_AAAAAAAA.json) |
| `AAAAAAAAA` | 秦景公 | [《史記・秦本紀》][1743] | [JSON](y97_huh_vuz_AAAAAAAAA.json) |
| `AAAAAAAAAA` | 秦哀公 | [《史記・秦本紀》][1743] | [JSON](y97_huh_vuz_AAAAAAAAAA.json) |
| `AAAAAAAAAAA` | 秦夷公 | [《史記・秦本紀》][1743] | [JSON](y97_huh_vuz_AAAAAAAAAAA.json) |
| `AAAAAAAAAAAA` | 秦惠公（夷公子） | [《史記・秦本紀》][1743] | [JSON](y97_huh_vuz_AAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAA` | 秦悼公 | [《史記・秦本紀》][1743]、[《史記・秦始皇本紀》][1744] | [JSON](y97_huh_vuz_AAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAA` | 秦厲共公 | [《史記・秦本紀》][1743] | [JSON](y97_huh_vuz_AAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAAA` | 秦躁公 | [《史記・秦本紀》][1743] | [JSON](y97_huh_vuz_AAAAAAAAAAAAAAA.json) |
| `AAAAAAAAAAAAAB` | 剌龔公（本文字形） | [《史記・秦始皇本紀》][1744] | [JSON](y97_huh_vuz_AAAAAAAAAAAAAB.json) |
| `AAAAAAAAAAAAABA` | 秦懷公 | [《史記・秦本紀》][1743] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABA.json) |
| `AAAAAAAAAAAAABAA` | 昭子（秦懷公太子） | [《史記・秦本紀》][1743] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABAA.json) |
| `AAAAAAAAAAAAABAAA` | 秦靈公 | [《史記・秦本紀》][1743] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABAAA.json) |
| `AAAAAAAAAAAAABAAAA` | 秦獻公 | [《史記・秦本紀》][1743] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABAAAA.json) |
| `AAAAAAAAAAAAABAAAAA` | 秦孝公 | [《史記・商君列傳》][1789] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABAAAAA.json) |
| `AAAAAAAAAAAAABAAAAAA` | 秦惠王 | [《史記・張儀列傳》][1791] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABAAAAAA.json) |
| `AAAAAAAAAAAAABAAAAAAA` | 秦武王 | [《史記・樗里子甘茂列傳》][1792] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABAAAAAAA.json) |
| `AAAAAAAAAAAAABAAAAAAB` | 秦惠王女（燕太子婦） | [《史記・燕召公世家》][1755] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABAAAAAAB.json) |
| `AAAAAAAAAAAAABAB` | 秦簡公 | [《史記・秦本紀》][1743] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABAB.json) |
| `AAAAAAAAAAAAABABA` | 秦惠公（簡公子） | [《史記・秦本紀》][1743] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABABA.json) |
| `AAAAAAAAAAAAABABAA` | 出子（秦惠公子） | [《史記・秦本紀》][1743] | [JSON](y97_huh_vuz_AAAAAAAAAAAAABABAA.json) |
| `AAAAAAAAAB` | 畢公（秦卷末世系） | [《史記・秦始皇本紀》][1744] | [JSON](y97_huh_vuz_AAAAAAAAAB.json) |
| `AAAAB` | 秦宣公 | [《史記・秦本紀》][1743] | [JSON](y97_huh_vuz_AAAAB.json) |
| `AAAAC` | 秦成公 | [《史記・秦本紀》][1743] | [JSON](y97_huh_vuz_AAAAC.json) |
| `AAAB` | 秦武公 | [《史記・秦本紀》][1743] | [JSON](y97_huh_vuz_AAAB.json) |
| `AAABA` | 白（秦武公子） | [《史記・秦本紀》][1743] | [JSON](y97_huh_vuz_AAABA.json) |
| `AAAC` | 出子 | [《史記・秦本紀》][1743] | [JSON](y97_huh_vuz_AAAC.json) |

</details>

<details><summary><code>yaj_2vc_98w</code> 吳廣（趙世家娃嬴父候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 吳廣 | [《史記・趙世家》][1764]、[《史記・六國年表》][2521] | [JSON](yaj_2vc_98w.json) |
| `A` | 娃嬴 | [《史記・趙世家》][1764] | [JSON](yaj_2vc_98w_A.json) |

</details>

<details><summary><code>yay_w6f_lis</code> 渾邪（公孫賀父）（衛將軍驃騎列傳候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 渾邪（公孫賀父） | [《史記・衛將軍驃騎列傳》][1832] | [JSON](yay_w6f_lis.json) |
| `A` | 公孫賀 | [《史記・衛將軍驃騎列傳》][1832] | [JSON](yay_w6f_lis_A.json) |
| `AA` | 敬聲（公孫賀子） | [《史記・衛將軍驃騎列傳》][1832] | [JSON](yay_w6f_lis_AA.json) |

</details>

<details><summary><code>yb5_wmb_8wy</code> 奇渥溫海山（元武宗）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 奇渥溫海山（元武宗） | [《元史・本紀第二十二: 武宗一》][2413]、[《元史・本紀第三十一: 明宗》][2417] | [JSON](yb5_wmb_8wy.json) |
| `A` | 奇渥溫和世㻋（元明宗） | [《元史・本紀第三十一: 明宗》][2417]、[《元史・本紀第三十七: 寧宗》][2419]、[《元史・本紀第三十八: 順帝一》][2420] | [JSON](yb5_wmb_8wy_A.json) |
| `AA` | 奇渥溫妥歡帖睦爾（元惠宗） | [《元史・本紀第三十八: 順帝一》][2420] | [JSON](yb5_wmb_8wy_AA.json) |
| `AB` | 奇渥溫懿璘質班（元寧宗） | [《元史・本紀第三十七: 寧宗》][2419] | [JSON](yb5_wmb_8wy_AB.json) |

</details>

<details><summary><code>yb7_oye_f6v</code> 張綰（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張綰 | [《南史・張弘策　庾域　鄭紹叔　呂僧珍　樂藹》][1481] | [JSON](yb7_oye_f6v.json) |
| `A` | 張交 | [《梁書・張緬 弟纘 綰》][951]、[《南史・張弘策　庾域　鄭紹叔　呂僧珍　樂藹》][1481] | [JSON](yb7_oye_f6v_A.json) |

</details>

<details><summary><code>yd9_rqt_a0v</code> 悦〔玄伯祖，北史作悅〕（8 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 悦〔玄伯祖，北史作悅〕 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2299]、[《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2300] | [JSON](yd9_rqt_a0v.json) |
| `A` | 潛〔玄伯父〕 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2299] | [JSON](yd9_rqt_a0v_A.json) |
| `AA` | 崔宏 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2299] | [JSON](yd9_rqt_a0v_AA.json) |
| `AAA` | 簡〔玄伯次子，一名覽〕 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2299] | [JSON](yd9_rqt_a0v_AAA.json) |
| `AAB` | 崔浩 | [《魏書・崔浩》][2304] | [JSON](yd9_rqt_a0v_AAB.json) |
| `AABA` | 崔浩女〔盧遐妻，未名〕 | [《魏書・刁雍 王慧龍 韓延之 袁式》][2306] | [JSON](yd9_rqt_a0v_AABA.json) |
| `AAC` | 崔恬 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2299] | [JSON](yd9_rqt_a0v_AAC.json) |
| `AACA` | 崔恬女〔王慧龍妻，未名〕 | [《魏書・刁雍 王慧龍 韓延之 袁式》][2306] | [JSON](yd9_rqt_a0v_AACA.json) |

</details>

<details><summary><code>yeo_6mv_tut</code> 中潏（17 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 中潏 | [《史記・秦本紀》][1743] | [JSON](yeo_6mv_tut.json) |
| `A` | 蜚廉 | [《史記・秦本紀》][1743] | [JSON](yeo_6mv_tut_A.json) |
| `AA` | 惡來 | [《史記・秦本紀》][1743] | [JSON](yeo_6mv_tut_AA.json) |
| `AAA` | 女防 | [《史記・秦本紀》][1743] | [JSON](yeo_6mv_tut_AAA.json) |
| `AAAA` | 旁皋 | [《史記・秦本紀》][1743] | [JSON](yeo_6mv_tut_AAAA.json) |
| `AAAAA` | 太幾 | [《史記・秦本紀》][1743] | [JSON](yeo_6mv_tut_AAAAA.json) |
| `AAAAAA` | 大駱 | [《史記・秦本紀》][1743] | [JSON](yeo_6mv_tut_AAAAAA.json) |
| `AAAAAAA` | 非子 | [《史記・秦本紀》][1743] | [JSON](yeo_6mv_tut_AAAAAAA.json) |
| `AAAAAAAA` | 秦侯 | [《史記・秦本紀》][1743] | [JSON](yeo_6mv_tut_AAAAAAAA.json) |
| `AAAAAAAAA` | 公伯 | [《史記・秦本紀》][1743] | [JSON](yeo_6mv_tut_AAAAAAAAA.json) |
| `AAAAAAAAAA` | 秦仲 | [《史記・秦本紀》][1743] | [JSON](yeo_6mv_tut_AAAAAAAAAA.json) |
| `AAAAAAAAAAA` | 秦莊公 | [《史記・秦本紀》][1743] | [JSON](yeo_6mv_tut_AAAAAAAAAAA.json) |
| `AAAAAAAAAAAA` | 世父 | [《史記・秦本紀》][1743] | [JSON](yeo_6mv_tut_AAAAAAAAAAAA.json) |
| `AB` | 季勝 | [《史記・秦本紀》][1743] | [JSON](yeo_6mv_tut_AB.json) |
| `ABA` | 孟增 | [《史記・秦本紀》][1743] | [JSON](yeo_6mv_tut_ABA.json) |
| `ABAA` | 衡父 | [《史記・秦本紀》][1743] | [JSON](yeo_6mv_tut_ABAA.json) |
| `ABAAA` | 造父 | [《史記・秦本紀》][1743] | [JSON](yeo_6mv_tut_ABAAA.json) |

</details>

<details><summary><code>yf9_ze1_9ol</code> 李詮（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李詮 | [《舊唐書・列傳第十七: 李靖 李勣》][793] | [JSON](yf9_ze1_9ol.json) |
| `A` | 李靖 | [《舊唐書・列傳第十七: 李靖 李勣》][793] | [JSON](yf9_ze1_9ol_A.json) |

</details>

<details><summary><code>yfm_7fm_2ei</code> 崔朝（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 崔朝 | [《後漢書・崔駰列傳》][256] | [JSON](yfm_7fm_2ei.json) |
| `A` | 崔舒 | [《後漢書・崔駰列傳》][256] | [JSON](yfm_7fm_2ei_A.json) |
| `AA` | 崔篆 | [《後漢書・崔駰列傳》][256] | [JSON](yfm_7fm_2ei_AA.json) |
| `AAA` | 崔毅 | [《後漢書・崔駰列傳》][256] | [JSON](yfm_7fm_2ei_AAA.json) |
| `AAAA` | 崔駰 | [《後漢書・崔駰列傳》][256] | [JSON](yfm_7fm_2ei_AAAA.json) |
| `AAAAA` | 崔瑗 | [《後漢書・崔駰列傳》][256] | [JSON](yfm_7fm_2ei_AAAAA.json) |

</details>

<details><summary><code>ygk_glf_89x</code> 邵乘（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 邵乘 | [《晉書・邵續 李矩 段匹磾 魏浚 郭默》][544] | [JSON](ygk_glf_89x.json) |
| `A` | 邵續 | [《晉書・邵續 李矩 段匹磾 魏浚 郭默》][544] | [JSON](ygk_glf_89x_A.json) |
| `AA` | 邵緝 | [《晉書・邵續 李矩 段匹磾 魏浚 郭默》][544] | [JSON](ygk_glf_89x_AA.json) |
| `AB` | 邵乂 | [《晉書・邵續 李矩 段匹磾 魏浚 郭默》][544] | [JSON](ygk_glf_89x_AB.json) |

</details>

<details><summary><code>ygp_6ym_llq</code> 閻章（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 閻章 | [《後漢書・皇后紀》][247] | [JSON](ygp_6ym_llq.json) |
| `A` | 閻暢 | [《後漢書・皇后紀》][247] | [JSON](ygp_6ym_llq_A.json) |
| `AA` | 閻姬 | [《後漢書・皇后紀》][247] | [JSON](ygp_6ym_llq_AA.json) |

</details>

<details><summary><code>yhm_h9f_8p0</code> 范蠡（越世家候選）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 范蠡 | [《史記・越王勾踐世家》][1762] | [JSON](yhm_h9f_8p0.json) |
| `A` | 朱公長男（越世家未名者） | [《史記・越王勾踐世家》][1762] | [JSON](yhm_h9f_8p0_A.json) |
| `B` | 朱公中男（越世家未名者） | [《史記・越王勾踐世家》][1762] | [JSON](yhm_h9f_8p0_B.json) |
| `C` | 朱公少子（越世家未名者） | [《史記・越王勾踐世家》][1762] | [JSON](yhm_h9f_8p0_C.json) |

</details>

<details><summary><code>yht_8tu_hv4</code> 齊景公（田世家候選）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 齊景公 | [《史記・田敬仲完世家》][1767] | [JSON](yht_8tu_hv4.json) |
| `A` | 荼 | [《史記・田敬仲完世家》][1767] | [JSON](yht_8tu_hv4_A.json) |
| `B` | 陽生 | [《史記・田敬仲完世家》][1767] | [JSON](yht_8tu_hv4_B.json) |
| `BA` | 壬 | [《史記・田敬仲完世家》][1767] | [JSON](yht_8tu_hv4_BA.json) |

</details>

<details><summary><code>yi6_2hu_y7e</code> 袁僧惠（宜都太守）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 袁僧惠（宜都太守） | [《宋書・后妃》][1972] | [JSON](yi6_2hu_y7e.json) |
| `A` | 袁僧惠女（宋前廢帝為太子時保林） | — | [JSON](yi6_2hu_y7e_A.json) |

</details>

<details><summary><code>yje_1c5_9pj</code> 長孫地汾（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 長孫地汾 | [《北史・長孫嵩 長孫道生 長孫肥》][26] | [JSON](yje_1c5_9pj.json) |
| `A` | 長孫酌 | [《北史・長孫嵩 長孫道生 長孫肥》][26] | [JSON](yje_1c5_9pj_A.json) |
| `AA` | 長孫戫 | [《北史・長孫嵩 長孫道生 長孫肥》][26] | [JSON](yje_1c5_9pj_AA.json) |
| `AAA` | 長孫儉 | [《北史・長孫嵩 長孫道生 長孫肥》][26] | [JSON](yje_1c5_9pj_AAA.json) |
| `AAAA` | 長孫平〔字處均〕 | [《北史・長孫嵩 長孫道生 長孫肥》][26] | [JSON](yje_1c5_9pj_AAAA.json) |
| `AAAAA` | 長孫師孝 | [《北史・長孫嵩 長孫道生 長孫肥》][26] | [JSON](yje_1c5_9pj_AAAAA.json) |

</details>

<details><summary><code>yko_j82_b1n</code> 崔慶緒（崔慰祖父，梁州刺史）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 崔慶緒（崔慰祖父，梁州刺史） | [《南齊書・文學》][1219] | [JSON](yko_j82_b1n.json) |
| `A` | 崔慰祖（字悅宗，清河東武城人） | [《南齊書・文學》][1219] | [JSON](yko_j82_b1n_A.json) |

</details>

<details><summary><code>ykp_uqh_6be</code> 張仲子（張興世父，宋書及南史見）（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張仲子（張興世父，宋書及南史見） | [《宋書・胡藩 劉康祖 垣護之 張興世》][2100] | [JSON](ykp_uqh_6be.json) |
| `A` | 張興世（字文德，本名世，竟陵人） | [《宋書・胡藩 劉康祖 垣護之 張興世》][2101] | [JSON](ykp_uqh_6be_A.json) |
| `AA` | 張欣業（宋書記當嗣張興世爵） | [《宋書・胡藩 劉康祖 垣護之 張興世》][2099] | [JSON](ykp_uqh_6be_AA.json) |
| `AB` | 張欣時（張興世子，諸暨令） | [《南齊書・張融 周顒》][1141] | [JSON](ykp_uqh_6be_AB.json) |
| `AC` | 張欣泰（南齊雍州刺史） | [《南齊書・裴叔業 崔慧景 張欣泰》][1215] | [JSON](ykp_uqh_6be_AC.json) |

</details>

<details><summary><code>ylb_ttg_8dr</code> 百里傒（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 百里傒 | [《史記・秦本紀》][1743] | [JSON](ylb_ttg_8dr.json) |
| `A` | 孟明視 | [《史記・秦本紀》][1743] | [JSON](ylb_ttg_8dr_A.json) |

</details>

<details><summary><code>ymr_gcs_kii</code> 熊嚴（楚君）（10 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 熊嚴（楚君） | [《史記・楚世家》][1761] | [JSON](ymr_gcs_kii.json) |
| `A` | 伯霜（熊霜） | [《史記・楚世家》][1761] | [JSON](ymr_gcs_kii_A.json) |
| `B` | 仲雪（熊嚴子） | [《史記・楚世家》][1761] | [JSON](ymr_gcs_kii_B.json) |
| `C` | 叔堪（熊嚴子） | [《史記・楚世家》][1761] | [JSON](ymr_gcs_kii_C.json) |
| `D` | 季徇（熊徇） | [《史記・楚世家》][1761] | [JSON](ymr_gcs_kii_D.json) |
| `DA` | 熊咢（楚君） | [《史記・楚世家》][1761] | [JSON](ymr_gcs_kii_DA.json) |
| `DAA` | 熊儀（若敖） | [《史記・楚世家》][1761] | [JSON](ymr_gcs_kii_DAA.json) |
| `DAAA` | 熊坎（霄敖） | [《史記・楚世家》][1761] | [JSON](ymr_gcs_kii_DAAA.json) |
| `DAAAA` | 熊眴（蚡冒） | [《史記・楚世家》][1761] | [JSON](ymr_gcs_kii_DAAAA.json) |
| `DAAAAA` | 蚡冒子（熊通所弒未名者） | [《史記・楚世家》][1761] | [JSON](ymr_gcs_kii_DAAAAA.json) |

</details>

<details><summary><code>yoo_ox0_545</code> 荀淑（51 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 荀淑 | [《後漢書・荀韓鍾陳列傳》][258] | [JSON](yoo_ox0_545.json) |
| `A` | 荀儉 | [《後漢書・荀韓鍾陳列傳》][258] | [JSON](yoo_ox0_545_A.json) |
| `AA` | 荀恱 | [《後漢書・荀韓鍾陳列傳》][258] | [JSON](yoo_ox0_545_AA.json) |
| `B` | 荀緄 | [《三國志・二荀賈傳》][1560] | [JSON](yoo_ox0_545_B.json) |
| `BA` | 荀彧 | [《三國志・二荀賈傳》][1560] | [JSON](yoo_ox0_545_BA.json) |
| `BAA` | 荀顗 | [《晉書・王沈 荀顗 荀勖 馮紞》][377] | [JSON](yoo_ox0_545_BAA.json) |
| `BAB` | 荀惲 | [《三國志・二荀賈傳》][1560] | [JSON](yoo_ox0_545_BAB.json) |
| `BABA` | 荀甝 | [《三國志・二荀賈傳》][1560] | [JSON](yoo_ox0_545_BABA.json) |
| `BABAA` | 荀頵 | [《三國志・二荀賈傳》][1560] | [JSON](yoo_ox0_545_BABAA.json) |
| `BABAAA` | 荀崧 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][668] | [JSON](yoo_ox0_545_BABAAA.json) |
| `BABAAAA` | 荀蕤 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][668] | [JSON](yoo_ox0_545_BABAAAA.json) |
| `BABAAAAA` | 荀籍 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][664]、[《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][668] | [JSON](yoo_ox0_545_BABAAAAA.json) |
| `BABAAAB` | 荀羨 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][668] | [JSON](yoo_ox0_545_BABAAAB.json) |
| `BABAAABA` | 荀猗 | [《宋書・范泰 王准之 王韶之 荀伯子》][2124] | [JSON](yoo_ox0_545_BABAAABA.json) |
| `BABAAABAA` | 荀伯子 | [《宋書・范泰 王准之 王韶之 荀伯子》][2124] | [JSON](yoo_ox0_545_BABAAABAA.json) |
| `BABAAABAAA` | 荀赤松 | [《宋書・范泰 王准之 王韶之 荀伯子》][2124] | [JSON](yoo_ox0_545_BABAAABAAA.json) |
| `BABAAAC` | 荀灌 | [《晉書・列女》][716]、[《晉書・列女》][714] | [JSON](yoo_ox0_545_BABAAAC.json) |
| `BABB` | 荀霬 | [《三國志・二荀賈傳》][1560] | [JSON](yoo_ox0_545_BABB.json) |
| `BABBA` | 荀愷 | [《三國志・二荀賈傳》][1560] | [JSON](yoo_ox0_545_BABBA.json) |
| `BABBB` | 荀憺 | [《三國志・二荀賈傳》][1560] | [JSON](yoo_ox0_545_BABBB.json) |
| `BABBC` | 荀悝 | [《三國志・二荀賈傳》][1560] | [JSON](yoo_ox0_545_BABBC.json) |
| `BAC` | 荀俁 | [《三國志・二荀賈傳》][1560] | [JSON](yoo_ox0_545_BAC.json) |
| `BACA` | 荀寓 | [《三國志・二荀賈傳》][1560] | [JSON](yoo_ox0_545_BACA.json) |
| `BACAA` | 荀羽 | [《三國志・二荀賈傳》][1560] | [JSON](yoo_ox0_545_BACAA.json) |
| `BAD` | 荀詵 | [《三國志・二荀賈傳》][1560] | [JSON](yoo_ox0_545_BAD.json) |
| `BAE` | 荀粲 | [《三國志・二荀賈傳》][1560] | [JSON](yoo_ox0_545_BAE.json) |
| `BAF` | 荀氏（陳群妻，荀顗姊） | [《晉書・王沈 荀顗 荀勖 馮紞》][377]、[《三國志・二荀賈傳》][1560] | [JSON](yoo_ox0_545_BAF.json) |
| `BB` | 荀衍 | [《三國志・二荀賈傳》][1560] | [JSON](yoo_ox0_545_BB.json) |
| `BBA` | 荀紹 | [《三國志・二荀賈傳》][1560] | [JSON](yoo_ox0_545_BBA.json) |
| `BBAA` | 荀融 | [《三國志・二荀賈傳》][1560] | [JSON](yoo_ox0_545_BBAA.json) |
| `BC` | 荀諶 | [《三國志・二荀賈傳》][1560] | [JSON](yoo_ox0_545_BC.json) |
| `BCA` | 荀閎 | [《三國志・二荀賈傳》][1560] | [JSON](yoo_ox0_545_BCA.json) |
| `C` | 荀靖 | [《後漢書・荀韓鍾陳列傳》][258] | [JSON](yoo_ox0_545_C.json) |
| `D` | 荀燾 | [《後漢書・荀韓鍾陳列傳》][258] | [JSON](yoo_ox0_545_D.json) |
| `E` | 荀汪 | [《後漢書・荀韓鍾陳列傳》][258] | [JSON](yoo_ox0_545_E.json) |
| `F` | 荀爽 | [《後漢書・荀韓鍾陳列傳》][258] | [JSON](yoo_ox0_545_F.json) |
| `FA` | 荀棐 | [《晉書・王沈 荀顗 荀勖 馮紞》][377] | [JSON](yoo_ox0_545_FA.json) |
| `FAA` | 荀肸 | [《晉書・王沈 荀顗 荀勖 馮紞》][377] | [JSON](yoo_ox0_545_FAA.json) |
| `FAAA` | 荀勖 | [《晉書・王沈 荀顗 荀勖 馮紞》][377] | [JSON](yoo_ox0_545_FAAA.json) |
| `FAAAA` | 荀藩 | [《晉書・王沈 荀顗 荀勖 馮紞》][377] | [JSON](yoo_ox0_545_FAAAA.json) |
| `FAAAAA` | 邃（荀藩子） | [《晉書・王沈 荀顗 荀勖 馮紞》][377] | [JSON](yoo_ox0_545_FAAAAA.json) |
| `FAAAAAA` | 汪（荀邃子） | [《晉書・王沈 荀顗 荀勖 馮紞》][377] | [JSON](yoo_ox0_545_FAAAAAA.json) |
| `FAAAAB` | 闓（荀藩子） | [《晉書・王沈 荀顗 荀勖 馮紞》][377] | [JSON](yoo_ox0_545_FAAAAB.json) |
| `FAAAABA` | 達（荀闓子） | [《晉書・王沈 荀顗 荀勖 馮紞》][377] | [JSON](yoo_ox0_545_FAAAABA.json) |
| `FAAAB` | 荀輯 | [《晉書・王沈 荀顗 荀勖 馮紞》][377] | [JSON](yoo_ox0_545_FAAAB.json) |
| `FAAABA` | 畯（荀輯子） | [《晉書・王沈 荀顗 荀勖 馮紞》][377] | [JSON](yoo_ox0_545_FAAABA.json) |
| `FAAABB` | 荀綽 | [《晉書・王沈 荀顗 荀勖 馮紞》][377] | [JSON](yoo_ox0_545_FAAABB.json) |
| `FAAAC` | 荀組 | [《晉書・王沈 荀顗 荀勖 馮紞》][377] | [JSON](yoo_ox0_545_FAAAC.json) |
| `FAAACA` | 奕（荀組子） | [《晉書・王沈 荀顗 荀勖 馮紞》][377] | [JSON](yoo_ox0_545_FAAACA.json) |
| `G` | 荀肅 | [《後漢書・荀韓鍾陳列傳》][258] | [JSON](yoo_ox0_545_G.json) |
| `H` | 荀專 | [《後漢書・荀韓鍾陳列傳》][258] | [JSON](yoo_ox0_545_H.json) |

</details>

<details><summary><code>yph_dkb_w4w</code> 申屠嘉（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 申屠嘉 | [《史記・張丞相列傳》][1817] | [JSON](yph_dkb_w4w.json) |
| `A` | 申屠蔑 | [《史記・張丞相列傳》][1817] | [JSON](yph_dkb_w4w_A.json) |
| `AA` | 申屠去病 | [《史記・張丞相列傳》][1817] | [JSON](yph_dkb_w4w_AA.json) |
| `AAA` | 申屠臾 | [《史記・張丞相列傳》][1817] | [JSON](yph_dkb_w4w_AAA.json) |

</details>

<details><summary><code>yqp_nlb_p1p</code> 太公（漢王父稱）（178 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 太公（漢王父稱） | [《史記・高祖本紀》][1746] | [JSON](yqp_nlb_p1p.json) |
| `A` | 劉邦 | [《史記・高祖本紀》][1746] | [JSON](yqp_nlb_p1p_A.json) |
| `AA` | 劉盈 | [《史記・呂后本紀》][1747] | [JSON](yqp_nlb_p1p_AA.json) |
| `AB` | 劉肥 | [《史記・齊悼惠王世家》][1773] | [JSON](yqp_nlb_p1p_AB.json) |
| `ABA` | 齊哀王（本卷未名） | [《史記・齊悼惠王世家》][1773] | [JSON](yqp_nlb_p1p_ABA.json) |
| `ABB` | 卬（膠西王） | [《史記・吳王濞列傳》][1827] | [JSON](yqp_nlb_p1p_ABB.json) |
| `ABBA` | 膠西王太子德 | [《史記・吳王濞列傳》][1827] | [JSON](yqp_nlb_p1p_ABBA.json) |
| `ABC` | 興居（齊悼惠王子） | [《史記・齊悼惠王世家》][1773] | [JSON](yqp_nlb_p1p_ABC.json) |
| `ABD` | 辟光（濟南王） | [《史記・齊悼惠王世家》][1773] | [JSON](yqp_nlb_p1p_ABD.json) |
| `ABE` | 雄渠（膠東王） | [《史記・齊悼惠王世家》][1773]、[《史記・吳王濞列傳》][1827] | [JSON](yqp_nlb_p1p_ABE.json) |
| `ABF` | 章（城陽景王） | [《史記・齊悼惠王世家》][1773] | [JSON](yqp_nlb_p1p_ABF.json) |
| `ABFA` | 喜（城陽共王） | [《史記・齊悼惠王世家》][1773]、[《史記・漢興以來諸侯王年表》][2523] | [JSON](yqp_nlb_p1p_ABFA.json) |
| `ABFAA` | 延校勘建未定 | [《史記・齊悼惠王世家》][1773] | [JSON](yqp_nlb_p1p_ABFAA.json) |
| `ABFAAA` | 義 | [《史記・齊悼惠王世家》][1773] | [JSON](yqp_nlb_p1p_ABFAAA.json) |
| `ABFAAAA` | 武城陽惠王 | [《史記・齊悼惠王世家》][1773] | [JSON](yqp_nlb_p1p_ABFAAAA.json) |
| `ABFAAAAA` | 順 | [《史記・齊悼惠王世家》][1773] | [JSON](yqp_nlb_p1p_ABFAAAAA.json) |
| `ABFAAAAAA` | 恢城陽戴王 | [《史記・齊悼惠王世家》][1773] | [JSON](yqp_nlb_p1p_ABFAAAAAA.json) |
| `ABFAAAAAAA` | 景城陽末王 | [《史記・齊悼惠王世家》][1773] | [JSON](yqp_nlb_p1p_ABFAAAAAAA.json) |
| `ABFAAAAAB` | 劉憲（式節侯） | [《後漢書・劉玄劉盆子列傳》][249]、[《漢書》王子侯表式侯列][2530] | [JSON](yqp_nlb_p1p_ABFAAAAAB.json) |
| `ABFAAAAABA` | 劉萌（式侯、劉盆子父） | [《後漢書・劉玄劉盆子列傳》][249]、[《漢書》王子侯表式侯列][2530] | [JSON](yqp_nlb_p1p_ABFAAAAABA.json) |
| `ABFAAAAABAA` | 劉盆子（建世帝） | [《後漢書・劉玄劉盆子列傳》][249] | [JSON](yqp_nlb_p1p_ABFAAAAABAA.json) |
| `ABFAB` | 劉福 | [《史記・東越列傳》][1835]、[《史記・建元以來侯者年表》][2526]、[《史記・建元已來王子侯者年表》][2527] | [JSON](yqp_nlb_p1p_ABFAB.json) |
| `ABFAC` | 劉齒 | [《史記・建元已來王子侯者年表》][2527] | [JSON](yqp_nlb_p1p_ABFAC.json) |
| `ABG` | 賢（菑川王） | [《史記・齊悼惠王世家》][1773]、[《史記・吳王濞列傳》][1827] | [JSON](yqp_nlb_p1p_ABG.json) |
| `ABH` | 志（濟北王，後王菑川） | [《史記・齊悼惠王世家》][1773] | [JSON](yqp_nlb_p1p_ABH.json) |
| `ABHA` | 建菑川靖王 | [《史記・齊悼惠王世家》][1773] | [JSON](yqp_nlb_p1p_ABHA.json) |
| `ABHAA` | 遺 | [《史記・齊悼惠王世家》][1773] | [JSON](yqp_nlb_p1p_ABHAA.json) |
| `ABHAAA` | 終古 | [《史記・齊悼惠王世家》][1773] | [JSON](yqp_nlb_p1p_ABHAAA.json) |
| `ABHAAAA` | 尚菑川孝王 | [《史記・齊悼惠王世家》][1773] | [JSON](yqp_nlb_p1p_ABHAAAA.json) |
| `ABHAAAAA` | 橫 | [《史記・齊悼惠王世家》][1773] | [JSON](yqp_nlb_p1p_ABHAAAAA.json) |
| `ABI` | 齊孝王將閭 | [《史記・齊悼惠王世家》][1773] | [JSON](yqp_nlb_p1p_ABI.json) |
| `AC` | 劉恒 | [《史記・孝文本紀》][1748] | [JSON](yqp_nlb_p1p_AC.json) |
| `ACA` | 劉啟 | [《史記・梁孝王世家》][1779] | [JSON](yqp_nlb_p1p_ACA.json) |
| `ACAA` | 劉徹 | [《史記・孝武本紀》][1750] | [JSON](yqp_nlb_p1p_ACAA.json) |
| `ACAAA` | 閎（齊王） | [《史記・三王世家》][1781] | [JSON](yqp_nlb_p1p_ACAAA.json) |
| `ACAAB` | 旦 | [《史記・三王世家》][1781] | [JSON](yqp_nlb_p1p_ACAAB.json) |
| `ACAABA` | 安定侯子 | [《史記・三王世家》][1781] | [JSON](yqp_nlb_p1p_ACAABA.json) |
| `ACAABB` | 建 | [《史記・三王世家》][1781] | [JSON](yqp_nlb_p1p_ACAABB.json) |
| `ACAAC` | 胥 | [《史記・三王世家》][1781] | [JSON](yqp_nlb_p1p_ACAAC.json) |
| `ACAACA` | 朝陽侯子 | [《史記・三王世家》][1781] | [JSON](yqp_nlb_p1p_ACAACA.json) |
| `ACAACB` | 平曲侯子 | [《史記・三王世家》][1781] | [JSON](yqp_nlb_p1p_ACAACB.json) |
| `ACAACC` | 南利侯子 | [《史記・三王世家》][1781] | [JSON](yqp_nlb_p1p_ACAACC.json) |
| `ACAACD` | 弘 | [《史記・三王世家》][1781] | [JSON](yqp_nlb_p1p_ACAACD.json) |
| `ACAAD` | 據 | [《史記・田叔列傳》][1825] | [JSON](yqp_nlb_p1p_ACAAD.json) |
| `ACAADA` | 劉進（史皇孫） | [《漢書・宣帝紀》][199] | [JSON](yqp_nlb_p1p_ACAADA.json) |
| `ACAADAA` | 劉詢 | [《漢書・元帝紀》][200]、[《史記・張丞相列傳》][1817] | [JSON](yqp_nlb_p1p_ACAADAA.json) |
| `ACAADAAA` | 劉奭 | [《史記・張丞相列傳》][1817] | [JSON](yqp_nlb_p1p_ACAADAAA.json) |
| `ACAADAAAA` | 劉驁 | [《漢書・成帝紀》][201]、[《漢書・外戚傳》][219]、[《漢書・外戚傳》][220] | [JSON](yqp_nlb_p1p_ACAADAAAA.json) |
| `ACAADAAAB` | 劉康（定陶恭王） | [《漢書・哀帝紀》][202]、[《漢書・外戚傳》][219] | [JSON](yqp_nlb_p1p_ACAADAAAB.json) |
| `ACAADAAABA` | 劉欣 | [《漢書・哀帝紀》][202]、[《漢書・平帝紀》][203] | [JSON](yqp_nlb_p1p_ACAADAAABA.json) |
| `ACAADAAAC` | 劉興（中山孝王） | [《漢書・外戚傳》][219] | [JSON](yqp_nlb_p1p_ACAADAAAC.json) |
| `ACAADAAACA` | 劉衎 | [《漢書・平帝紀》][203]、[《漢書・外戚傳》][219] | [JSON](yqp_nlb_p1p_ACAADAAACA.json) |
| `ACAADAAB` | 劉囂（楚孝王） | [《漢書・宣元六王傳》][216] | [JSON](yqp_nlb_p1p_ACAADAAB.json) |
| `ACAADAABA` | 劉勳（廣戚煬侯） | [《漢書・宣元六王傳》][216] | [JSON](yqp_nlb_p1p_ACAADAABA.json) |
| `ACAADAABAA` | 劉顯（廣戚侯） | [《漢書・宣元六王傳》][216] | [JSON](yqp_nlb_p1p_ACAADAABAA.json) |
| `ACAADAABAAA` | 劉嬰（孺子嬰） | [《漢書・宣元六王傳》][216]、[《後漢書・光武帝紀》][225] | [JSON](yqp_nlb_p1p_ACAADAABAAA.json) |
| `ACAAE` | 昭帝 | [《史記・三王世家》][1781] | [JSON](yqp_nlb_p1p_ACAAE.json) |
| `ACAAG` | 昌邑哀王髆 | [《漢書・武五子傳》][212] | [JSON](yqp_nlb_p1p_ACAAG.json) |
| `ACAAGA` | 賀（海昬侯） | [《漢書・武五子傳》][212] | [JSON](yqp_nlb_p1p_ACAAGA.json) |
| `ACAB` | 德 | [《史記・五宗世家》][1780] | [JSON](yqp_nlb_p1p_ACAB.json) |
| `ACABA` | 不害 | [《史記・五宗世家》][1780] | [JSON](yqp_nlb_p1p_ACABA.json) |
| `ACABAA` | 基 | [《史記・五宗世家》][1780] | [JSON](yqp_nlb_p1p_ACABAA.json) |
| `ACABAAA` | 授 | [《史記・五宗世家》][1780]、[《史記・漢興以來諸侯王年表》][2523] | [JSON](yqp_nlb_p1p_ACABAAA.json) |
| `ACAC` | 閼于 | [《史記・五宗世家》][1780] | [JSON](yqp_nlb_p1p_ACAC.json) |
| `ACAD` | 發 | [《史記・五宗世家》][1780] | [JSON](yqp_nlb_p1p_ACAD.json) |
| `ACADA` | 庸 | [《史記・五宗世家》][1780]、[《史記・漢興以來諸侯王年表》][2523] | [JSON](yqp_nlb_p1p_ACADA.json) |
| `ACADAA` | 鮒鮈 | [《史記・五宗世家》][1780] | [JSON](yqp_nlb_p1p_ACADAA.json) |
| `ACAE` | 乘 | [《史記・五宗世家》][1780] | [JSON](yqp_nlb_p1p_ACAE.json) |
| `ACAF` | 趙王彭祖 | [《史記・五宗世家》][1780] | [JSON](yqp_nlb_p1p_ACAF.json) |
| `ACAFA` | 劉蒼〔陰城思侯〕 | [《新唐書・宰相世系一上》][2343] | [JSON](yqp_nlb_p1p_ACAFA.json) |
| `ACAG` | 舜（景帝子） | [《史記・五宗世家》][1780] | [JSON](yqp_nlb_p1p_ACAG.json) |
| `ACAGA` | 棁 | [《史記・五宗世家》][1780] | [JSON](yqp_nlb_p1p_ACAGA.json) |
| `ACAGB` | 平 | [《史記・五宗世家》][1780] | [JSON](yqp_nlb_p1p_ACAGB.json) |
| `ACAGC` | 商 | [《史記・五宗世家》][1780] | [JSON](yqp_nlb_p1p_ACAGC.json) |
| `ACAGCA` | 安世 | [《史記・五宗世家》][1780] | [JSON](yqp_nlb_p1p_ACAGCA.json) |
| `ACAH` | 栗太子（本卷未名） | [《史記・五宗世家》][1780] | [JSON](yqp_nlb_p1p_ACAH.json) |
| `ACAI` | 勝（景帝子） | [《史記・五宗世家》][1780] | [JSON](yqp_nlb_p1p_ACAI.json) |
| `ACAIA` | 昌 | [《史記・五宗世家》][1780]、[《史記・漢興以來諸侯王年表》][2523] | [JSON](yqp_nlb_p1p_ACAIA.json) |
| `ACAIAA` | 昆侈 | [《史記・五宗世家》][1780] | [JSON](yqp_nlb_p1p_ACAIAA.json) |
| `ACAJ` | 越（景帝子） | [《史記・五宗世家》][1780] | [JSON](yqp_nlb_p1p_ACAJ.json) |
| `ACAJA` | 齊 | [《史記・五宗世家》][1780] | [JSON](yqp_nlb_p1p_ACAJA.json) |
| `ACAK` | 非（汝南王） | [《史記・五宗世家》][1780] | [JSON](yqp_nlb_p1p_ACAK.json) |
| `ACAKA` | 建 | [《史記・五宗世家》][1780] | [JSON](yqp_nlb_p1p_ACAKA.json) |
| `ACAL` | 餘（淮陽王） | [《史記・田叔列傳》][1825] | [JSON](yqp_nlb_p1p_ACAL.json) |
| `ACALA` | 光 | [《史記・五宗世家》][1780] | [JSON](yqp_nlb_p1p_ACALA.json) |
| `ACAM` | 寄（景帝子） | [《史記・五宗世家》][1780] | [JSON](yqp_nlb_p1p_ACAM.json) |
| `ACAMA` | 賢 | [《史記・五宗世家》][1780] | [JSON](yqp_nlb_p1p_ACAMA.json) |
| `ACAMAA` | 膠東慶 | [《史記・五宗世家》][1780] | [JSON](yqp_nlb_p1p_ACAMAA.json) |
| `ACAMB` | 六安慶 | [《史記・五宗世家》][1780] | [JSON](yqp_nlb_p1p_ACAMB.json) |
| `ACAN` | 端 | [《史記・五宗世家》][1780] | [JSON](yqp_nlb_p1p_ACAN.json) |
| `ACAO` | 劉發（長沙定王） | [《後漢書・光武帝紀》][224] | [JSON](yqp_nlb_p1p_ACAO.json) |
| `ACAOA` | 劉買（舂陵節侯） | [《後漢書・光武帝紀》][224]、[《後漢書・宗室四王三侯列傳》][250] | [JSON](yqp_nlb_p1p_ACAOA.json) |
| `ACAOAA` | 劉外（鬱林太守） | [《後漢書・光武帝紀》][224] | [JSON](yqp_nlb_p1p_ACAOAA.json) |
| `ACAOAAA` | 劉回（鉅鹿都尉） | [《後漢書・光武帝紀》][224] | [JSON](yqp_nlb_p1p_ACAOAAA.json) |
| `ACAOAAAA` | 劉欽（南頓令） | [《後漢書・光武帝紀》][224]、[《後漢書・光武帝紀》][226] | [JSON](yqp_nlb_p1p_ACAOAAAA.json) |
| `ACAOAAAAA` | 劉秀 | [《後漢書・劉玄劉盆子列傳》][249]、[《晉書・溫嶠 郗鑒》][596]、[《三國志・二荀賈傳》][1560]、[《三國志・朱治朱然呂範朱桓傳》][1677] | [JSON](yqp_nlb_p1p_ACAOAAAAA.json) |
| `ACAOAAAAAA` | 劉莊 | [《後漢書・顯宗孝明帝紀》][228]、[《後漢書・光武十王列傳》][252] | [JSON](yqp_nlb_p1p_ACAOAAAAAA.json) |
| `ACAOAAAAAAA` | 劉炟 | [《後漢書・肅宗孝章帝紀》][229] | [JSON](yqp_nlb_p1p_ACAOAAAAAAA.json) |
| `ACAOAAAAAAAA` | 劉肇 | [《後漢書・孝獻帝紀》][240] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAA.json) |
| `ACAOAAAAAAAAA` | 劉隆 | [《後漢書・孝和孝殤帝紀》][230] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAAA.json) |
| `ACAOAAAAAAAB` | 劉慶〔清河孝王、漢安帝父〕 | [《後漢書・章帝八王列傳》][257] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAB.json) |
| `ACAOAAAAAAABA` | 劉祜 | [《後漢書・孝獻帝紀》][240] | [JSON](yqp_nlb_p1p_ACAOAAAAAAABA.json) |
| `ACAOAAAAAAABAA` | 劉保 | [《後漢書・孝獻帝紀》][240] | [JSON](yqp_nlb_p1p_ACAOAAAAAAABAA.json) |
| `ACAOAAAAAAABAAA` | 劉炳 | [《後漢書・孝順孝沖孝質帝紀》][233] | [JSON](yqp_nlb_p1p_ACAOAAAAAAABAAA.json) |
| `ACAOAAAAAAAC` | 劉壽（濟北惠王） | [《後漢書・章帝八王列傳》][257] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAC.json) |
| `ACAOAAAAAAACA` | 劉懿（北鄉侯） | [《後漢書・孝安帝紀》][232] | [JSON](yqp_nlb_p1p_ACAOAAAAAAACA.json) |
| `ACAOAAAAAAAD` | 劉開（河閒孝王） | [《後漢書・章帝八王列傳》][257] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAD.json) |
| `ACAOAAAAAAADA` | 劉翼（蠡吾侯） | [《後漢書・孝桓帝紀》][234]、[《後漢書・皇后紀》][247]、[《後漢書・章帝八王列傳》][257] | [JSON](yqp_nlb_p1p_ACAOAAAAAAADA.json) |
| `ACAOAAAAAAADAA` | 劉志 | [《後漢書・孝獻帝紀》][240] | [JSON](yqp_nlb_p1p_ACAOAAAAAAADAA.json) |
| `ACAOAAAAAAADAAA` | 陽安公主（漢桓帝女） | [《後漢書・皇后紀》][247] | [JSON](yqp_nlb_p1p_ACAOAAAAAAADAAA.json) |
| `ACAOAAAAAAADB` | 劉淑（解瀆亭侯） | [《後漢書・孝靈帝紀》][236]、[《後漢書・章帝八王列傳》][257] | [JSON](yqp_nlb_p1p_ACAOAAAAAAADB.json) |
| `ACAOAAAAAAADBA` | 劉萇（解瀆亭侯） | [《後漢書・孝靈帝紀》][236]、[《後漢書・皇后紀》][247]、[《後漢書・章帝八王列傳》][257] | [JSON](yqp_nlb_p1p_ACAOAAAAAAADBA.json) |
| `ACAOAAAAAAADBAA` | 劉宏 | [《後漢書・吳延史盧趙列傳》][260] | [JSON](yqp_nlb_p1p_ACAOAAAAAAADBAA.json) |
| `ACAOAAAAAAADBAAA` | 劉協 | [《三國志・二荀賈傳》][1560] | [JSON](yqp_nlb_p1p_ACAOAAAAAAADBAAA.json) |
| `ACAOAAAAAAAE` | 劉伉（千乘貞王） | [《後漢書・孝順孝沖孝質帝紀》][233]、[《後漢書・章帝八王列傳》][257] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAE.json) |
| `ACAOAAAAAAAEA` | 劉寵（樂安夷王） | [《後漢書・孝順孝沖孝質帝紀》][233]、[《後漢書・章帝八王列傳》][257] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAEA.json) |
| `ACAOAAAAAAAEAA` | 劉鴻（勃海孝王） | [《後漢書・孝順孝沖孝質帝紀》][233]、[《後漢書・章帝八王列傳》][257] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAEAA.json) |
| `ACAOAAAAAAAEAAA` | 劉纘 | [《後漢書・孝順孝沖孝質帝紀》][233]、[《後漢書・章帝八王列傳》][257] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAEAAA.json) |
| `ACAOAAAAAB` | 劉荊（廣陵思王） | [《後漢書・光武十王列傳》][252] | [JSON](yqp_nlb_p1p_ACAOAAAAAB.json) |
| `ACAOAAAAAC` | 涅陽公主 | [《後漢書・竇融列傳》][251] | [JSON](yqp_nlb_p1p_ACAOAAAAAC.json) |
| `ACAOAB` | 劉熊渠（舂陵戴侯） | [《後漢書・劉玄劉盆子列傳》][249]、[《後漢書・宗室四王三侯列傳》][250] | [JSON](yqp_nlb_p1p_ACAOAB.json) |
| `ACAOABA` | 劉利（蒼梧太守） | [《後漢書・劉玄劉盆子列傳》][249] | [JSON](yqp_nlb_p1p_ACAOABA.json) |
| `ACAOABAA` | 劉子張（劉玄父） | [《後漢書・劉玄劉盆子列傳》][249] | [JSON](yqp_nlb_p1p_ACAOABAA.json) |
| `ACAOABAAA` | 劉玄〔更始帝〕 | [《後漢書・劉玄劉盆子列傳》][249] | [JSON](yqp_nlb_p1p_ACAOABAAA.json) |
| `ACAOABAAAA` | 劉求（襄邑侯） | [《後漢書・劉玄劉盆子列傳》][249] | [JSON](yqp_nlb_p1p_ACAOABAAAA.json) |
| `ACAOABAAAB` | 劉歆（穀孰侯） | [《後漢書・劉玄劉盆子列傳》][249] | [JSON](yqp_nlb_p1p_ACAOABAAAB.json) |
| `ACAOABAAAC` | 劉鯉（壽光侯） | [《後漢書・劉玄劉盆子列傳》][249] | [JSON](yqp_nlb_p1p_ACAOABAAAC.json) |
| `ACB` | 梁懷王 | [《史記・屈原賈生列傳》][1805] | [JSON](yqp_nlb_p1p_ACB.json) |
| `ACC` | 參 | [《史記・梁孝王世家》][1779] | [JSON](yqp_nlb_p1p_ACC.json) |
| `ACCA` | 登 | [《史記・梁孝王世家》][1779] | [JSON](yqp_nlb_p1p_ACCA.json) |
| `ACCAA` | 義 | [《史記・梁孝王世家》][1779] | [JSON](yqp_nlb_p1p_ACCAA.json) |
| `ACD` | 勝 | [《史記・梁孝王世家》][1779] | [JSON](yqp_nlb_p1p_ACD.json) |
| `ACE` | 孝文帝女公主 | [《史記・絳侯周勃世家》][1778] | [JSON](yqp_nlb_p1p_ACE.json) |
| `ACF` | 嫖（長公主） | [《史記・外戚世家》][1770] | [JSON](yqp_nlb_p1p_ACF.json) |
| `ACG` | 梁孝王武 | [《史記・梁孝王世家》][1779] | [JSON](yqp_nlb_p1p_ACG.json) |
| `ACGA` | 買 | [《史記・梁孝王世家》][1779] | [JSON](yqp_nlb_p1p_ACGA.json) |
| `ACGAA` | 襄 | [《史記・梁孝王世家》][1779] | [JSON](yqp_nlb_p1p_ACGAA.json) |
| `ACGAAA` | 無傷 | [《史記・梁孝王世家》][1779] | [JSON](yqp_nlb_p1p_ACGAAA.json) |
| `ACGB` | 明 | [《史記・梁孝王世家》][1779] | [JSON](yqp_nlb_p1p_ACGB.json) |
| `ACGC` | 彭離 | [《史記・梁孝王世家》][1779] | [JSON](yqp_nlb_p1p_ACGC.json) |
| `ACGD` | 定 | [《史記・梁孝王世家》][1779] | [JSON](yqp_nlb_p1p_ACGD.json) |
| `ACGE` | 不識 | [《史記・梁孝王世家》][1779] | [JSON](yqp_nlb_p1p_ACGE.json) |
| `AD` | 恢（高祖子） | [《史記・呂后本紀》][1747] | [JSON](yqp_nlb_p1p_AD.json) |
| `AE` | 友（高祖子） | [《史記・呂后本紀》][1747] | [JSON](yqp_nlb_p1p_AE.json) |
| `AEA` | 遂（趙幽王子） | [《史記・楚元王世家》][1771] | [JSON](yqp_nlb_p1p_AEA.json) |
| `AEB` | 辟彊（趙幽王子） | [《史記・孝文本紀》][1748]、[《史記・楚元王世家》][1771]、[《史記・漢興以來諸侯王年表》][2523] | [JSON](yqp_nlb_p1p_AEB.json) |
| `AEBA` | 福 | [《史記・楚元王世家》][1771]、[《史記・漢興以來諸侯王年表》][2523] | [JSON](yqp_nlb_p1p_AEBA.json) |
| `AF` | 長（高祖子） | [《史記・淮南衡山列傳》][1839] | [JSON](yqp_nlb_p1p_AF.json) |
| `AFA` | 淮南王安 | [《史記・淮南衡山列傳》][1839] | [JSON](yqp_nlb_p1p_AFA.json) |
| `AFAA` | 陵（淮南王女） | [《史記・淮南衡山列傳》][1839] | [JSON](yqp_nlb_p1p_AFAA.json) |
| `AFAB` | 不害 | [《史記・淮南衡山列傳》][1839] | [JSON](yqp_nlb_p1p_AFAB.json) |
| `AFABA` | 建（不害子） | [《史記・淮南衡山列傳》][1839] | [JSON](yqp_nlb_p1p_AFABA.json) |
| `AFAC` | 淮南太子遷 | [《史記・淮南衡山列傳》][1839] | [JSON](yqp_nlb_p1p_AFAC.json) |
| `AFB` | 濟北王勃 | [《史記・淮南衡山列傳》][1839] | [JSON](yqp_nlb_p1p_AFB.json) |
| `AFC` | 衡山王賜 | [《史記・淮南衡山列傳》][1839] | [JSON](yqp_nlb_p1p_AFC.json) |
| `AFCA` | 爽（衡山太子） | [《史記・淮南衡山列傳》][1839] | [JSON](yqp_nlb_p1p_AFCA.json) |
| `AFCB` | 孝（衡山王子） | [《史記・淮南衡山列傳》][1839] | [JSON](yqp_nlb_p1p_AFCB.json) |
| `AFCC` | 無采 | [《史記・淮南衡山列傳》][1839] | [JSON](yqp_nlb_p1p_AFCC.json) |
| `AFD` | 東城侯良 | [《史記・淮南衡山列傳》][1839]、[《史記・惠景間侯者年表》][2525] | [JSON](yqp_nlb_p1p_AFD.json) |
| `AG` | 建（高祖子） | [《史記・高祖本紀》][1746]、[《史記・呂后本紀》][1747]、[《史記・漢興以來諸侯王年表》][2523] | [JSON](yqp_nlb_p1p_AG.json) |
| `AH` | 如意（高祖子） | [《史記・呂后本紀》][1747] | [JSON](yqp_nlb_p1p_AH.json) |
| `AI` | 魯元（本卷稱呼） | [《史記・呂后本紀》][1747] | [JSON](yqp_nlb_p1p_AI.json) |
| `B` | 伯 | [《史記・楚元王世家》][1771] | [JSON](yqp_nlb_p1p_B.json) |
| `BA` | 信羹頡侯 | [《史記・楚元王世家》][1771] | [JSON](yqp_nlb_p1p_BA.json) |
| `C` | 仲 | [《史記・高祖本紀》][1746]、[《史記・吳王濞列傳》][1827] | [JSON](yqp_nlb_p1p_C.json) |
| `CA` | 劉濞 | [《史記・吳王濞列傳》][1827] | [JSON](yqp_nlb_p1p_CA.json) |
| `CAA` | 吳太子被殺未名 | [《漢書・荊燕吳傳》][204]、[《史記・吳王濞列傳》][1827] | [JSON](yqp_nlb_p1p_CAA.json) |
| `CAB` | 吳王少子未名 | [《漢書・荊燕吳傳》][204]、[《史記・吳王濞列傳》][1827] | [JSON](yqp_nlb_p1p_CAB.json) |
| `CAD` | 子華 | [《史記・吳王濞列傳》][1827] | [JSON](yqp_nlb_p1p_CAD.json) |
| `CAE` | 駒（吳王太子；《史記》作子駒） | [《漢書・荊燕吳傳》][204]、[《史記・吳王濞列傳》][1827] | [JSON](yqp_nlb_p1p_CAE.json) |
| `D` | 劉交 | [《史記・楚元王世家》][1771] | [JSON](yqp_nlb_p1p_D.json) |
| `DA` | 藝（楚元王子） | [《史記・孝景本紀》][1749] | [JSON](yqp_nlb_p1p_DA.json) |
| `DB` | 禮（楚元王子） | [《史記・楚元王世家》][1771] | [JSON](yqp_nlb_p1p_DB.json) |
| `DBA` | 道 | [《史記・楚元王世家》][1771] | [JSON](yqp_nlb_p1p_DBA.json) |
| `DBAA` | 注 | [《史記・楚元王世家》][1771] | [JSON](yqp_nlb_p1p_DBAA.json) |
| `DBAAA` | 純 | [《史記・楚元王世家》][1771] | [JSON](yqp_nlb_p1p_DBAAA.json) |
| `DC` | 郢 | [《史記・儒林列傳》][1842] | [JSON](yqp_nlb_p1p_DC.json) |
| `DCA` | 戊（楚王） | [《史記・吳王濞列傳》][1827] | [JSON](yqp_nlb_p1p_DCA.json) |

</details>

<details><summary><code>yt0_0mx_ah5</code> 石碏（衛諫臣）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 石碏（衛諫臣） | [《史記・衛康叔世家》][1758] | [JSON](yt0_0mx_ah5.json) |
| `A` | 石厚 | [《春秋左傳注疏・卷2》][2515] | [JSON](yt0_0mx_ah5_A.json) |

</details>

<details><summary><code>yt7_qwp_k7p</code> 薛綜（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 薛綜 | [《三國志・張嚴程闞薛傳》][1654] | [JSON](yt7_qwp_k7p.json) |
| `A` | 薛瑩 | [《三國志・張嚴程闞薛傳》][1653] | [JSON](yt7_qwp_k7p_A.json) |
| `AA` | 薛兼 | [《晉書・顧榮 紀瞻 賀循 薛兼》][611]、[《三國志・張嚴程闞薛傳》][1653] | [JSON](yt7_qwp_k7p_AA.json) |
| `AAA` | 薛顒〔薛兼子〕 | [《晉書・顧榮 紀瞻 賀循 薛兼》][611] | [JSON](yt7_qwp_k7p_AAA.json) |
| `B` | 薛珝 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][458]、[《三國志・張嚴程闞薛傳》][1653]、[《三國志・張嚴程闞薛傳》][1654] | [JSON](yt7_qwp_k7p_B.json) |

</details>

<details><summary><code>yvq_bp2_1pg</code> 李特〔李雄父〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李特〔李雄父〕 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][455] | [JSON](yvq_bp2_1pg.json) |
| `A` | 李雄〔本紀來源局部〕 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][461] | [JSON](yvq_bp2_1pg_A.json) |

</details>

<details><summary><code>z0l_1wp_de1</code> 趙破奴（匈奴列傳第44段）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 趙破奴（匈奴列傳第44段） | [《史記・匈奴列傳》][1831] | [JSON](z0l_1wp_de1.json) |
| `A` | 安國（趙破奴子） | [《史記・衛將軍驃騎列傳》][1832] | [JSON](z0l_1wp_de1_A.json) |

</details>

<details><summary><code>z1h_j3h_k7e</code> 髙辛氏（鄭世家引語候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 髙辛氏 | [《史記・鄭世家》][1763] | [JSON](z1h_j3h_k7e.json) |
| `A` | 閼伯 | [《史記・鄭世家》][1763] | [JSON](z1h_j3h_k7e_A.json) |
| `B` | 實沈 | [《史記・鄭世家》][1763] | [JSON](z1h_j3h_k7e_B.json) |

</details>

<details><summary><code>z5z_p09_02j</code> 孫孺（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫孺 | [《三國志・宗室傳》][1623] | [JSON](z5z_p09_02j.json) |
| `A` | 孫香〔字文陽〕 | [《三國志・宗室傳》][1623] | [JSON](z5z_p09_02j_A.json) |

</details>

<details><summary><code>z6b_99m_p1s</code> 臧庸民（臧榮緒父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 臧庸民（臧榮緒父） | [《南齊書・高逸》][1231] | [JSON](z6b_99m_p1s.json) |
| `A` | 臧榮緒（東莞莒人，撰晉書） | [《南齊書・高逸》][1231] | [JSON](z6b_99m_p1s_A.json) |

</details>

<details><summary><code>z8c_kq5_fri</code> 安成康王秀〔梁〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 安成康王秀〔梁〕 | [《梁書・裴子野 顧協 徐摛 鮑泉》][944]、[《梁書・太祖五王》][905]、[《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][912] | [JSON](z8c_kq5_fri.json) |
| `A` | 蕭機（安成煬王，字智通） | [《陳書・列傳第十一: 王沖 王通 袁敬》][99] | [JSON](z8c_kq5_fri_A.json) |

</details>

<details><summary><code>z8l_wje_08d</code> 卜商（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 卜商 | [《史記・仲尼弟子列傳》][1788] | [JSON](z8l_wje_08d.json) |
| `A` | 卜商之子 | [《史記・仲尼弟子列傳》][1788] | [JSON](z8l_wje_08d_A.json) |

</details>

<details><summary><code>z9d_qn5_wg8</code> 路人（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 路人 | [《史記・朝鮮列傳》][1836] | [JSON](z9d_qn5_wg8.json) |
| `A` | 最 | [《史記・建元以來侯者年表》][2526] | [JSON](z9d_qn5_wg8_A.json) |

</details>

<details><summary><code>z9e_8iy_7ah</code> 崔輯（11 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 崔輯 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2298] | [JSON](z9e_8iy_7ah.json) |
| `A` | 崔攸之 | [《北史・崔光 崔亮》][37]、[《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2298] | [JSON](z9e_8iy_7ah_A.json) |
| `B` | 崔目連 | [《北史・崔光 崔亮》][37]、[《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2298] | [JSON](z9e_8iy_7ah_B.json) |
| `C` | 崔修之 | [《北史・崔光 崔亮》][37] | [JSON](z9e_8iy_7ah_C.json) |
| `D` | 崔道固 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2298] | [JSON](z9e_8iy_7ah_D.json) |
| `DA` | 崔景微 | [《宋書・薛安都 沈文秀 崔道固》][2172]、[《宋書・薛安都 沈文秀 崔道固》][2173] | [JSON](z9e_8iy_7ah_DA.json) |
| `DB` | 崔景徽 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2298] | [JSON](z9e_8iy_7ah_DB.json) |
| `DBA` | 崔休纂 | [《北史・崔光 崔亮》][37]、[《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2298] | [JSON](z9e_8iy_7ah_DBA.json) |
| `DC` | 崔景業 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2298] | [JSON](z9e_8iy_7ah_DC.json) |
| `DCA` | 崔休緒 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2298] | [JSON](z9e_8iy_7ah_DCA.json) |
| `DD` | 崔景淵 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2298] | [JSON](z9e_8iy_7ah_DD.json) |

</details>

<details><summary><code>zan_qcc_jy5</code> 陳文公（田世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陳文公 | [《史記・田敬仲完世家》][1767] | [JSON](zan_qcc_jy5.json) |
| `A` | 陳厲公他 | [《史記・田敬仲完世家》][1767] | [JSON](zan_qcc_jy5_A.json) |

</details>

<details><summary><code>zba_hzr_ebw</code> 馬援（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 馬援 | [《三國志・徐胡二王傳》][1582] | [JSON](zba_hzr_ebw.json) |
| `A` | 漢明德馬皇后（伏波將軍馬援小女） | [《後漢書・皇后紀》][243]、[《後漢書・皇后紀》][245] | [JSON](zba_hzr_ebw_A.json) |

</details>

<details><summary><code>zf4_z2k_9s8</code> 章道蓋（齊廣平太守）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 章道蓋（齊廣平太守） | [《陳書・列傳第五: 黃法抃 淳于量 章昭達》][91] | [JSON](zf4_z2k_9s8.json) |
| `A` | 章法尚（梁揚州議曹從事） | [《陳書・列傳第五: 黃法抃 淳于量 章昭達》][91] | [JSON](zf4_z2k_9s8_A.json) |
| `AA` | 章昭達（字伯通） | [《陳書・列傳第五: 黃法抃 淳于量 章昭達》][91] | [JSON](zf4_z2k_9s8_AA.json) |

</details>

<details><summary><code>zk0_g6b_nbq</code> 伍奢（楚篇候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 伍奢 | [《史記・楚世家》][1761] | [JSON](zk0_g6b_nbq.json) |
| `A` | 伍尚 | [《史記・楚世家》][1761] | [JSON](zk0_g6b_nbq_A.json) |
| `B` | 伍胥 | [《史記・楚世家》][1761] | [JSON](zk0_g6b_nbq_B.json) |

</details>

<details><summary><code>znf_g0w_422</code> 陸洛侯（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陸洛侯 | [《北史・古弼 張黎 劉潔 丘堆 娥清 伊珝 乙瑰 周幾 豆代田 車伊洛 王洛兒 車路頭 盧魯元 陳建 來大干 宿石 萬安國 周觀 尉撥 陸真 呂洛拔 薛彪子 尉元 慕容白曜 和其奴 苟頹 宇文福》][28]、[《魏書・王建 安同 樓伏連 丘堆 娥清 劉尼 奚眷 車伊洛等》][2302] | [JSON](znf_g0w_422.json) |
| `A` | 陸真 | [《北史・古弼 張黎 劉潔 丘堆 娥清 伊珝 乙瑰 周幾 豆代田 車伊洛 王洛兒 車路頭 盧魯元 陳建 來大干 宿石 萬安國 周觀 尉撥 陸真 呂洛拔 薛彪子 尉元 慕容白曜 和其奴 苟頹 宇文福》][28]、[《魏書・王建 安同 樓伏連 丘堆 娥清 劉尼 奚眷 車伊洛等》][2302] | [JSON](znf_g0w_422_A.json) |
| `AA` | 陸延〔陸真子〕 | [《魏書・王建 安同 樓伏連 丘堆 娥清 劉尼 奚眷 車伊洛等》][2302]、[《資治通鑑・梁紀六》][2494] | [JSON](znf_g0w_422_AA.json) |
| `AB` | 陸什夤 | [《魏書・王建 安同 樓伏連 丘堆 娥清 劉尼 奚眷 車伊洛等》][2302] | [JSON](znf_g0w_422_AB.json) |

</details>

<details><summary><code>zql_k3t_8ro</code> 先軫（重耳五士）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 先軫（重耳五士） | [《史記・晉世家》][1760] | [JSON](zql_k3t_8ro.json) |
| `A` | 先縠（右行將） | [《史記・晉世家》][1760] | [JSON](zql_k3t_8ro_A.json) |

</details>

<details><summary><code>zrx_2ip_d1p</code> 張負（陳丞相世家候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張負 | [《史記・陳丞相世家》][1777] | [JSON](zrx_2ip_d1p.json) |
| `*A` | 張氏女 | [《史記・陳丞相世家》][1777] | [JSON](zrx_2ip_d1p_%2AA.json) |
| `A` | 張仲 | [《史記・陳丞相世家》][1777] | [JSON](zrx_2ip_d1p_A.json) |

</details>

<details><summary><code>zuk_gqq_7g8</code> 趙昚（宋孝宗）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 趙昚（宋孝宗） | [《宋史・本紀第三十三 孝宗一》][1941]、[《宋史・本紀第三十六 光宗》][1942] | [JSON](zuk_gqq_7g8.json) |
| `A` | 趙惇（宋光宗） | [《宋史・本紀第三十六 光宗》][1942]、[《宋史・本紀第三十七 寧宗一》][1943]、[《宋史・后妃下》][1948] | [JSON](zuk_gqq_7g8_A.json) |
| `AA` | 趙擴（宋寧宗） | [《宋史・本紀第三十七 寧宗一》][1943] | [JSON](zuk_gqq_7g8_AA.json) |

</details>

<details><summary><code>zwr_jel_e3l</code> 齊宣公（田世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 齊宣公 | [《史記・田敬仲完世家》][1767] | [JSON](zwr_jel_e3l.json) |
| `A` | 康公貸 | [《史記・田敬仲完世家》][1767] | [JSON](zwr_jel_e3l_A.json) |

</details>

<details><summary><code>zz1_0tr_xni</code> 夏侯詳（字叔業，夏侯亶父）（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 夏侯詳（字叔業，夏侯亶父） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][928] | [JSON](zz1_0tr_xni.json) |
| `A` | 夏侯亶（字世龍，夏侯詳長子） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][928] | [JSON](zz1_0tr_xni_A.json) |
| `AA` | 夏侯誼（夏侯亶子，襲豐城公） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][928] | [JSON](zz1_0tr_xni_AA.json) |
| `AB` | 夏侯損（夏侯誼弟） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][928] | [JSON](zz1_0tr_xni_AB.json) |
| `B` | 夏侯夔（字季龍，夏侯亶弟） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][929] | [JSON](zz1_0tr_xni_B.json) |
| `BA` | 夏侯撰（夏侯夔子，太僕卿） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][929] | [JSON](zz1_0tr_xni_BA.json) |
| `BB` | 夏侯譒（夏侯撰弟） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][929] | [JSON](zz1_0tr_xni_BB.json) |

</details>

[13]: https://zh.wikisource.org/w/index.php?oldid=2673659
[15]: https://zh.wikisource.org/w/index.php?oldid=2607487
[16]: https://zh.wikisource.org/w/index.php?oldid=7904752
[17]: https://zh.wikisource.org/w/index.php?oldid=7904752
[26]: https://zh.wikisource.org/w/index.php?oldid=14168301
[27]: https://zh.wikisource.org/w/index.php?oldid=14168303
[28]: https://zh.wikisource.org/w/index.php?oldid=14168307
[32]: https://zh.wikisource.org/w/index.php?oldid=14168317
[33]: https://zh.wikisource.org/w/index.php?oldid=14168335
[34]: https://zh.wikisource.org/w/index.php?oldid=14168335
[36]: https://zh.wikisource.org/w/index.php?title=北史/卷044&oldid=2183262
[37]: https://zh.wikisource.org/w/index.php?title=北史/卷044&oldid=2183262
[39]: https://zh.wikisource.org/w/index.php?oldid=14168359
[41]: https://zh.wikisource.org/w/index.php?oldid=14168372
[42]: https://zh.wikisource.org/w/index.php?oldid=14168382
[45]: https://zh.wikisource.org/w/index.php?oldid=11123013
[46]: https://zh.wikisource.org/w/index.php?oldid=14168385
[56]: https://zh.wikisource.org/w/index.php?oldid=14168417
[58]: https://zh.wikisource.org/w/index.php?oldid=14168425
[59]: https://zh.wikisource.org/w/index.php?oldid=14168425
[82]: https://commons.wikimedia.org/w/index.php?oldid=997527595
[91]: https://zh.wikisource.org/w/index.php?oldid=1488472
[96]: https://zh.wikisource.org/w/index.php?oldid=2261985
[99]: https://zh.wikisource.org/w/index.php?oldid=1544244
[105]: https://zh.wikisource.org/w/index.php?oldid=1544244
[106]: https://zh.wikisource.org/w/index.php?oldid=1544244
[119]: https://zh.wikisource.org/w/index.php?oldid=1494985
[131]: https://zh.wikisource.org/w/index.php?oldid=14167310
[138]: https://www.sohu.com/a/259439652_258370
[139]: https://guji.10huan.com/Article/7147_7165.html
[141]: https://zh.wikisource.org/w/index.php?oldid=2561802
[148]: https://www.chnmuseum.cn/zp/zpml/kgfjp/202111/P020220803537230322645.jpg
[149]: https://www.kl6mw.com/dfzy/sczl/wwgjp/bmymz/201808/t20180806_930507.html
[152]: https://img.dpm.org.cn/Uploads/File/2020/02/18/u5e4bab6ab3fc7.pdf#page=12
[166]: https://www.qiwentop.com/ji-zang/wen-zong-ji/han-wei-nan-bei-chao-mu-zhi-hui-bian/1/
[169]: https://dlbs.liberal.ntu.edu.tw/FULLTEXT/JR-AN/88443.htm
[172]: https://www.dpm.org.cn/collection/impres/230096.html
[185]: https://zh.wikipedia.org/w/index.php?title=薛崇简&oldid=93843978#墓志铭
[186]: https://zh.wikipedia.org/w/index.php?title=薛瓘&oldid=88835218
[199]: https://zh.wikisource.org/w/index.php?oldid=2562101
[200]: https://zh.wikisource.org/w/index.php?oldid=2315084
[201]: https://zh.wikisource.org/w/index.php?oldid=2154540
[202]: https://zh.wikisource.org/w/index.php?oldid=2154541
[203]: https://zh.wikisource.org/w/index.php?oldid=7903647
[204]: https://zh.wikisource.org/w/index.php?title=漢書/卷035&oldid=2605377
[206]: https://zh.wikisource.org/w/index.php?title=漢書/卷041&oldid=2342290
[212]: https://github.com/kanripo/KR2a0007/blob/683113d4baf6febecaf2ccb7913df87c4d68d454/KR2a0007_063.txt
[216]: https://zh.wikisource.org/w/index.php?oldid=8739370
[219]: https://zh.wikisource.org/w/index.php?oldid=8742343
[220]: https://zh.wikisource.org/w/index.php?oldid=8742343
[224]: https://zh.wikisource.org/w/index.php?oldid=2648654
[225]: https://zh.wikisource.org/w/index.php?oldid=2648654
[226]: https://zh.wikisource.org/w/index.php?oldid=2457360
[228]: https://zh.wikisource.org/w/index.php?oldid=2565683
[229]: https://zh.wikisource.org/w/index.php?oldid=2457363
[230]: https://zh.wikisource.org/w/index.php?oldid=2457366
[231]: https://zh.wikisource.org/w/index.php?oldid=14158161
[232]: https://zh.wikisource.org/w/index.php?oldid=2457367
[233]: https://zh.wikisource.org/w/index.php?oldid=2572969
[234]: https://zh.wikisource.org/w/index.php?oldid=2572965
[235]: https://zh.wikisource.org/w/index.php?oldid=14158236
[236]: https://zh.wikisource.org/w/index.php?oldid=2457393
[237]: https://zh.wikisource.org/w/index.php?oldid=14158268
[238]: https://zh.wikisource.org/w/index.php?oldid=14158299
[240]: https://github.com/kanripo/KR2a0009/blob/6db36b6dcbe843b825354c22e9be9193d0137c04/KR2a0009_009.txt
[242]: https://zh.wikisource.org/w/index.php?oldid=8737760
[243]: https://zh.wikisource.org/w/index.php?oldid=8737760
[244]: https://zh.wikisource.org/w/index.php?oldid=14157971
[245]: https://zh.wikisource.org/w/index.php?oldid=8737760
[247]: https://zh.wikisource.org/w/index.php?oldid=2457313
[249]: https://zh.wikisource.org/w/index.php?oldid=2457461
[250]: https://zh.wikisource.org/w/index.php?oldid=2439328
[251]: https://zh.wikisource.org/w/index.php?oldid=14158095
[252]: https://zh.wikisource.org/w/index.php?oldid=1549947
[256]: https://zh.wikisource.org/w/index.php?title=後漢書/卷52&oldid=1956641
[257]: https://zh.wikisource.org/w/index.php?oldid=1753313
[258]: https://github.com/kanripo/KR2a0009/blob/6db36b6dcbe843b825354c22e9be9193d0137c04/KR2a0009_092.txt
[260]: https://github.com/kanripo/KR2a0009/blob/6db36b6dcbe843b825354c22e9be9193d0137c04/KR2a0009_094.txt
[262]: https://zh.wikisource.org/w/index.php?oldid=14158234
[284]: https://www.quanxue.cn/ls_zhengshi/jinshi/jinshi14.html
[285]: https://www.quanxue.cn/ls_zhengshi/jinshi/jinshi17.html
[338]: https://raw.githubusercontent.com/kanripo/KR2a0015/82291520954e5af1fdade894971a2f5810fd4e31/KR2a0015_008.txt
[358]: https://zh.wikisource.org/w/index.php?oldid=1543614
[359]: https://zh.wikisource.org/w/index.php?oldid=1543614
[365]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7032&oldid=1543614
[368]: https://zh.wikisource.org/w/index.php?oldid=14158634
[369]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7035&oldid=2506399
[377]: https://zh.wikisource.org/w/index.php?title=晉書/卷039&oldid=2108782
[388]: https://zh.wikisource.org/w/index.php?title=晉書/卷043&oldid=2618531
[394]: https://zh.wikisource.org/w/index.php?oldid=1775345
[396]: https://zh.wikisource.org/w/index.php?oldid=1775345
[412]: https://zh.wikisource.org/w/index.php?oldid=7904591
[422]: https://zh.wikisource.org/w/index.php?oldid=2595666
[430]: https://zh.wikisource.org/w/index.php?oldid=2605147
[434]: https://zh.wikisource.org/w/index.php?oldid=2316433
[436]: https://zh.wikisource.org/w/index.php?oldid=2316433
[438]: https://zh.wikisource.org/w/index.php?oldid=2316433
[452]: https://zh.wikisource.org/w/index.php?oldid=2413329
[455]: https://zh.wikisource.org/w/index.php?oldid=2413329
[458]: https://zh.wikisource.org/w/index.php?oldid=2413329
[461]: https://zh.wikisource.org/w/index.php?oldid=2413329
[465]: https://zh.wikisource.org/w/index.php?oldid=1775463
[468]: https://zh.wikisource.org/w/index.php?oldid=1775463
[469]: https://zh.wikisource.org/w/index.php?oldid=1775463
[470]: https://zh.wikisource.org/w/index.php?oldid=1775463
[473]: https://zh.wikisource.org/w/index.php?oldid=1775463
[479]: https://zh.wikisource.org/w/index.php?oldid=1775463
[493]: https://zh.wikisource.org/w/index.php?oldid=2650517
[496]: https://zh.wikisource.org/w/index.php?oldid=2650517
[497]: https://zh.wikisource.org/w/index.php?oldid=2650517
[498]: https://zh.wikisource.org/w/index.php?oldid=2650517
[507]: https://zh.wikisource.org/w/index.php?oldid=2413335
[509]: https://zh.wikisource.org/w/index.php?oldid=2413335
[517]: https://zh.wikisource.org/w/index.php?oldid=2413335
[521]: https://zh.wikisource.org/w/index.php?oldid=2413335
[524]: https://zh.wikisource.org/w/index.php?oldid=7903772
[525]: https://zh.wikisource.org/w/index.php?oldid=7903772
[529]: https://zh.wikisource.org/w/index.php?oldid=7903772
[533]: https://zh.wikisource.org/w/index.php?oldid=2629226
[539]: https://zh.wikisource.org/w/index.php?oldid=2629226
[541]: https://zh.wikisource.org/w/index.php?oldid=2025242
[544]: https://zh.wikisource.org/w/index.php?oldid=2025242
[580]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7065&oldid=1756144
[583]: https://zh.wikisource.org/w/index.php?oldid=1527632
[584]: https://zh.wikisource.org/w/index.php?oldid=1527632
[586]: https://zh.wikisource.org/w/index.php?oldid=1527632
[587]: https://zh.wikisource.org/w/index.php?oldid=1527632
[588]: https://zh.wikisource.org/w/index.php?oldid=1527632
[589]: https://zh.wikisource.org/w/index.php?oldid=1527632
[590]: https://zh.wikisource.org/w/index.php?oldid=1527632
[591]: https://zh.wikisource.org/w/index.php?oldid=1527632
[592]: https://zh.wikisource.org/w/index.php?oldid=1527632
[594]: https://zh.wikisource.org/w/index.php?oldid=1527632
[596]: https://zh.wikisource.org/w/index.php?oldid=2592755
[601]: https://zh.wikisource.org/w/index.php?oldid=2592755
[605]: https://zh.wikisource.org/w/index.php?oldid=2581578
[611]: https://zh.wikisource.org/w/index.php?oldid=2581578
[615]: https://zh.wikisource.org/w/index.php?oldid=2012453
[625]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7069&oldid=2012453
[630]: https://zh.wikisource.org/w/index.php?oldid=2595540
[636]: https://zh.wikisource.org/w/index.php?oldid=2595541
[637]: https://zh.wikisource.org/w/index.php?oldid=2595541
[642]: https://zh.wikisource.org/w/index.php?oldid=2595541
[655]: https://zh.wikisource.org/w/index.php?title=晉書/卷074&oldid=1536331
[657]: https://zh.wikisource.org/w/index.php?oldid=2645530
[664]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8+%28%E5%9B%9B%E5%BA%AB%E5%85%A8%E6%9B%B8%E6%9C%AC%29%2F%E5%8D%B7075&oldid=761900
[668]: https://zh.wikisource.org/w/index.php?title=晉書/卷075&oldid=2645530
[676]: https://zh.wikisource.org/w/index.php?oldid=2180533
[698]: https://zh.wikisource.org/w/index.php?oldid=2835641
[699]: https://zh.wikisource.org/w/index.php?oldid=1548000
[700]: https://zh.wikisource.org/w/index.php?oldid=1548000
[714]: https://commons.wikimedia.org/w/index.php?oldid=979438884
[716]: https://zh.wikisource.org/w/index.php?title=晉書/卷096&oldid=2625341
[719]: https://zh.wikisource.org/w/index.php?title=晉書/卷098&oldid=2614273
[720]: https://zh.wikisource.org/w/index.php?oldid=2614273
[723]: https://zh.wikisource.org/w/index.php?title=晉書/卷099&oldid=2644703
[769]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_051.txt
[772]: https://zh.wikisource.org/w/index.php?oldid=14168857
[774]: https://zh.wikisource.org/w/index.php?oldid=14168859
[781]: https://zh.wikisource.org/w/index.php?oldid=14168871
[784]: https://zh.wikisource.org/w/index.php?oldid=14168873
[793]: https://zh.wikisource.org/w/index.php?oldid=2296327
[804]: https://zh.wikisource.org/w/index.php?oldid=14168892
[812]: https://zh.wikisource.org/w/index.php?oldid=14168905
[815]: https://zh.wikisource.org/w/index.php?oldid=14168911
[817]: https://zh.wikisource.org/w/index.php?oldid=14168911
[832]: https://zh.wikisource.org/w/index.php?oldid=14168943
[834]: https://zh.wikisource.org/w/index.php?oldid=14168529
[844]: https://zh.wikisource.org/w/index.php?oldid=14168736
[869]: https://zh.wikisource.org/w/index.php?oldid=1566494
[905]: https://zh.wikisource.org/w/index.php?oldid=1513347
[912]: https://zh.wikisource.org/w/index.php?oldid=1511478
[928]: https://zh.wikisource.org/w/index.php?oldid=1511902
[929]: https://zh.wikisource.org/w/index.php?oldid=1511902
[944]: https://zh.wikisource.org/w/index.php?title=%E6%A2%81%E6%9B%B8%2F%E5%8D%B730&oldid=1508510
[945]: https://zh.wikisource.org/w/index.php?oldid=1530926
[951]: https://zh.wikisource.org/w/index.php?oldid=14167193
[974]: https://zh.wikisource.org/w/index.php?oldid=2197034
[991]: https://github.com/kanripo/KR2a0038/blob/eccd6fe93126bde61b837240e6142e1343c22639/KR2a0038_009.txt
[1003]: https://github.com/kanripo/KR2a0038/blob/eccd6fe93126bde61b837240e6142e1343c22639/KR2a0038_113.txt
[1048]: https://commons.wikimedia.org/w/index.php?oldid=703777584
[1049]: https://zh.wikisource.org/w/index.php?title=南齊書/卷20&oldid=2074177
[1058]: https://zh.wikisource.org/w/index.php?oldid=1545488
[1064]: https://zh.wikisource.org/w/index.php?oldid=1508012
[1066]: https://zh.wikisource.org/w/index.php?oldid=1508012
[1067]: https://zh.wikisource.org/w/index.php?oldid=1508012
[1077]: https://zh.wikisource.org/w/index.php?oldid=1513918
[1078]: https://zh.wikisource.org/w/index.php?oldid=1513918
[1091]: https://github.com/kanripo/KR2a0017/blob/787dd9a7da495542e8f17c26c96900ce37b2c211/KR2a0017_033.txt
[1114]: https://zh.wikisource.org/w/index.php?title=南齊書/卷40&oldid=2272748
[1122]: https://zh.wikisource.org/w/index.php?oldid=2272748
[1141]: https://zh.wikisource.org/w/index.php?oldid=2044621
[1143]: https://zh.wikisource.org/w/index.php?oldid=2044621
[1157]: https://zh.wikisource.org/w/index.php?oldid=2400356
[1164]: https://zh.wikisource.org/w/index.php?oldid=1507959
[1192]: https://zh.wikisource.org/w/index.php?title=南齊書/卷48&oldid=1511898
[1193]: https://zh.wikisource.org/w/index.php?oldid=1511898
[1215]: https://zh.wikisource.org/w/index.php?oldid=1504716
[1218]: https://zh.wikisource.org/w/index.php?oldid=2371079
[1219]: https://zh.wikisource.org/w/index.php?oldid=2371079
[1221]: https://github.com/kanripo/KR2a0017/blob/787dd9a7da495542e8f17c26c96900ce37b2c211/KR2a0017_052.txt
[1231]: https://zh.wikisource.org/w/index.php?oldid=1762878
[1233]: https://zh.wikisource.org/w/index.php?oldid=1545598
[1239]: https://zh.wikisource.org/w/index.php?oldid=1999801
[1241]: https://zh.wikisource.org/w/index.php?oldid=2638629
[1263]: https://commons.wikimedia.org/w/index.php?oldid=1298729844
[1264]: https://zh.wikisource.org/w/index.php?title=南史/卷11&oldid=2288359
[1291]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1307]: https://zh.wikisource.org/w/index.php?oldid=1963381
[1311]: https://zh.wikisource.org/w/index.php?oldid=1963381
[1359]: https://zh.wikisource.org/w/index.php?title=南史/卷22&oldid=1477957
[1360]: https://zh.wikisource.org/w/index.php?oldid=1477957
[1364]: https://zh.wikisource.org/w/index.php?oldid=1477957
[1394]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1408]: https://zh.wikisource.org/w/index.php?oldid=1765279
[1419]: https://zh.wikisource.org/w/index.php?oldid=12757141
[1424]: https://zh.wikisource.org/w/index.php?oldid=1477359
[1427]: https://zh.wikisource.org/w/index.php?oldid=1511857
[1428]: https://zh.wikisource.org/w/index.php?oldid=1511857
[1429]: https://zh.wikisource.org/w/index.php?oldid=1511857
[1437]: https://zh.wikisource.org/w/index.php?title=%E5%8D%97%E5%8F%B2%2F%E5%8D%B733&oldid=1554233
[1441]: https://zh.wikisource.org/w/index.php?oldid=1489333
[1465]: https://zh.wikisource.org/w/index.php?oldid=2493997
[1468]: https://zh.wikisource.org/w/index.php?oldid=12945115
[1481]: https://zh.wikisource.org/w/index.php?oldid=14168197
[1482]: https://zh.wikisource.org/w/index.php?oldid=1484916
[1488]: https://zh.wikisource.org/w/index.php?oldid=1553912
[1492]: https://zh.wikisource.org/w/index.php?oldid=1748895
[1519]: https://zh.wikisource.org/w/index.php?oldid=2170948
[1523]: https://www.quanxue.cn/ls_zhengshi/qingshi/qingshi214.html
[1525]: https://zh.wikisource.org/w/index.php?oldid=1777304
[1531]: https://zh.wikisource.org/w/index.php?oldid=4469226
[1536]: https://zh.wikisource.org/w/index.php?oldid=8728748
[1538]: https://zh.wikisource.org/w/index.php?oldid=1972660
[1543]: https://zh.wikisource.org/w/index.php?oldid=8731172
[1558]: https://raw.githubusercontent.com/kanripo/KR2a0012/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_009.txt
[1560]: https://github.com/kanripo/KR2a0012/blob/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_010.txt
[1568]: https://raw.githubusercontent.com/kanripo/KR2a0012/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_015.txt
[1581]: https://github.com/kanripo/KR2a0012/blob/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_026.txt
[1582]: https://github.com/kanripo/KR2a0012/blob/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_027.txt
[1587]: https://zh.wikisource.org/w/index.php?oldid=2583384
[1590]: https://zh.wikisource.org/w/index.php?oldid=2629010
[1591]: https://zh.wikisource.org/w/index.php?oldid=2629010
[1595]: https://zh.wikisource.org/w/index.php?oldid=2602668
[1600]: https://zh.wikisource.org/w/index.php?oldid=2085142
[1601]: https://zh.wikisource.org/w/index.php?oldid=2085142
[1602]: https://zh.wikisource.org/w/index.php?oldid=2085142
[1607]: https://zh.wikisource.org/w/index.php?oldid=2075209
[1611]: https://zh.wikisource.org/w/index.php?oldid=2085144
[1612]: https://zh.wikisource.org/w/index.php?oldid=2085144
[1616]: https://zh.wikisource.org/w/index.php?oldid=2085144
[1618]: https://zh.wikisource.org/w/index.php?oldid=2085144
[1621]: https://zh.wikisource.org/w/index.php?oldid=2085144
[1623]: https://zh.wikisource.org/w/index.php?oldid=12758417
[1626]: https://zh.wikisource.org/w/index.php?oldid=12758417
[1627]: https://zh.wikisource.org/w/index.php?oldid=12758417
[1628]: https://zh.wikisource.org/w/index.php?oldid=12758417
[1629]: https://zh.wikisource.org/w/index.php?oldid=12758417
[1630]: https://zh.wikisource.org/w/index.php?oldid=12758417
[1631]: https://zh.wikisource.org/w/index.php?oldid=12758417
[1632]: https://zh.wikisource.org/w/index.php?oldid=12758417
[1636]: https://zh.wikisource.org/w/index.php?oldid=2085149
[1637]: https://zh.wikisource.org/w/index.php?oldid=2085149
[1638]: https://zh.wikisource.org/w/index.php?oldid=2085149
[1640]: https://zh.wikisource.org/w/index.php?oldid=2085149
[1649]: https://zh.wikisource.org/w/index.php?oldid=2086397
[1653]: https://zh.wikisource.org/w/index.php?oldid=2086397
[1654]: https://zh.wikisource.org/w/index.php?oldid=2086397
[1655]: https://zh.wikisource.org/w/index.php?oldid=2086397
[1661]: https://zh.wikisource.org/w/index.php?oldid=2387393
[1668]: https://zh.wikisource.org/w/index.php?oldid=2603286
[1669]: https://zh.wikisource.org/w/index.php?oldid=2603286
[1673]: https://zh.wikisource.org/w/index.php?oldid=2603286
[1677]: https://zh.wikisource.org/w/index.php?oldid=12760859
[1679]: https://zh.wikisource.org/w/index.php?oldid=12760859
[1681]: https://zh.wikisource.org/w/index.php?oldid=12760859
[1683]: https://zh.wikisource.org/w/index.php?oldid=12760859
[1687]: https://zh.wikisource.org/w/index.php?oldid=2638131
[1692]: https://zh.wikisource.org/w/index.php?oldid=2638131
[1697]: https://zh.wikisource.org/w/index.php?oldid=2131313
[1699]: https://zh.wikisource.org/w/index.php?oldid=2085159
[1700]: https://zh.wikisource.org/w/index.php?oldid=2085159
[1701]: https://zh.wikisource.org/w/index.php?oldid=2085159
[1702]: https://zh.wikisource.org/w/index.php?oldid=2085159
[1703]: https://zh.wikisource.org/w/index.php?oldid=2085159
[1708]: https://zh.wikisource.org/w/index.php?oldid=2120830
[1728]: https://zh.wikisource.org/w/index.php?oldid=2263487
[1729]: https://zh.wikisource.org/w/index.php?oldid=2263487
[1730]: https://zh.wikisource.org/w/index.php?oldid=2263487
[1731]: https://zh.wikisource.org/w/index.php?oldid=2263487
[1740]: https://zh.wikisource.org/w/index.php?title=史記/卷002&oldid=7903612
[1741]: https://zh.wikisource.org/w/index.php?title=史記/卷003&oldid=7909145
[1742]: https://zh.wikisource.org/w/index.php?title=史記/卷004&oldid=7909147
[1743]: https://zh.wikisource.org/w/index.php?title=史記/卷005&oldid=8744286
[1744]: https://zh.wikisource.org/w/index.php?title=史記/卷006&oldid=7907969
[1745]: https://zh.wikisource.org/w/index.php?title=史記/卷007&oldid=5978360
[1746]: https://zh.wikisource.org/w/index.php?title=史記/卷008&oldid=2440965
[1747]: https://zh.wikisource.org/w/index.php?title=史記/卷009&oldid=2087062
[1748]: https://zh.wikisource.org/w/index.php?title=史記/卷010&oldid=2599229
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
[1766]: https://zh.wikisource.org/w/index.php?title=史記/卷045&oldid=7903607
[1767]: https://zh.wikisource.org/w/index.php?title=史記/卷046&oldid=2560838
[1770]: https://zh.wikisource.org/w/index.php?title=史記/卷049&oldid=7903610
[1771]: https://zh.wikisource.org/w/index.php?title=史記/卷050&oldid=8737728
[1773]: https://zh.wikisource.org/w/index.php?title=史記/卷052&oldid=5977113
[1774]: https://zh.wikisource.org/w/index.php?title=史記/卷053&oldid=2087971
[1776]: https://zh.wikisource.org/w/index.php?title=史記/卷055&oldid=2666612
[1777]: https://zh.wikisource.org/w/index.php?title=史記/卷056&oldid=1961615
[1778]: https://zh.wikisource.org/w/index.php?title=史記/卷057&oldid=1569360
[1779]: https://zh.wikisource.org/w/index.php?title=史記/卷058&oldid=8735555
[1780]: https://zh.wikisource.org/w/index.php?title=史記/卷059&oldid=2621125
[1781]: https://zh.wikisource.org/w/index.php?title=史記/卷060&oldid=7909290
[1786]: https://zh.wikisource.org/w/index.php?title=史記/卷065&oldid=2567048
[1788]: https://zh.wikisource.org/w/index.php?title=史記/卷067&oldid=7869003
[1789]: https://zh.wikisource.org/w/index.php?title=史記/卷068&oldid=8764712
[1791]: https://zh.wikisource.org/w/index.php?title=史記/卷070&oldid=2621148
[1792]: https://zh.wikisource.org/w/index.php?title=史記/卷071&oldid=2621152
[1797]: https://zh.wikisource.org/w/index.php?title=史記/卷076&oldid=7909284
[1805]: https://zh.wikisource.org/w/index.php?title=史記/卷084&oldid=1568305
[1814]: https://zh.wikisource.org/w/index.php?title=史記/卷093&oldid=368019
[1815]: https://zh.wikisource.org/w/index.php?title=史記/卷094&oldid=2171897
[1816]: https://zh.wikisource.org/w/index.php?title=史記/卷095&oldid=2298709
[1817]: https://zh.wikisource.org/w/index.php?title=史記/卷096&oldid=8770206
[1818]: https://zh.wikisource.org/w/index.php?title=史記/卷097&oldid=1383195
[1819]: https://zh.wikisource.org/w/index.php?title=史記/卷098&oldid=1490318
[1825]: https://zh.wikisource.org/w/index.php?title=史記/卷104&oldid=8739534
[1827]: https://zh.wikisource.org/w/index.php?title=史記/卷106&oldid=405869
[1830]: https://zh.wikisource.org/w/index.php?title=史記/卷109&oldid=1765440
[1831]: https://zh.wikisource.org/w/index.php?title=史記/卷110&oldid=8735645
[1832]: https://zh.wikisource.org/w/index.php?title=史記/卷111&oldid=8730225
[1833]: https://zh.wikisource.org/w/index.php?title=史記/卷112&oldid=2089420
[1834]: https://zh.wikisource.org/w/index.php?title=史記/卷113&oldid=8735632
[1835]: https://zh.wikisource.org/w/index.php?title=史記/卷114&oldid=8735633
[1836]: https://zh.wikisource.org/w/index.php?title=史記/卷115&oldid=439220
[1839]: https://zh.wikisource.org/w/index.php?title=史記/卷118&oldid=7904122
[1840]: https://zh.wikisource.org/w/index.php?title=史記/卷119&oldid=7904123
[1842]: https://zh.wikisource.org/w/index.php?title=史記/卷121&oldid=8735621
[1843]: https://zh.wikisource.org/w/index.php?title=史記/卷122&oldid=7904124
[1844]: https://zh.wikisource.org/w/index.php?title=史記/卷123&oldid=8736799
[1873]: https://zh.wikisource.org/w/index.php?oldid=2567462
[1874]: https://zh.wikisource.org/w/index.php?oldid=2567462
[1896]: https://zh.wikisource.org/w/index.php?oldid=1532655
[1921]: https://zh.wikisource.org/w/index.php?oldid=1500502
[1935]: https://github.com/kanripo/KR2a0032/blob/144d5640186b8e519673e5603a18667e55b1f449/KR2a0032_013.txt
[1936]: https://zh.wikisource.org/w/index.php?oldid=2325088
[1937]: https://zh.wikisource.org/w/index.php?oldid=7908323
[1938]: https://github.com/kanripo/KR2a0032/blob/144d5640186b8e519673e5603a18667e55b1f449/KR2a0032_019.txt
[1939]: https://github.com/kanripo/KR2a0032/blob/144d5640186b8e519673e5603a18667e55b1f449/KR2a0032_023.txt
[1940]: https://github.com/kanripo/KR2a0032/blob/144d5640186b8e519673e5603a18667e55b1f449/KR2a0032_024.txt
[1941]: https://github.com/kanripo/KR2a0032/blob/144d5640186b8e519673e5603a18667e55b1f449/KR2a0032_033.txt
[1942]: https://github.com/kanripo/KR2a0032/blob/144d5640186b8e519673e5603a18667e55b1f449/KR2a0032_036.txt
[1943]: https://github.com/kanripo/KR2a0032/blob/144d5640186b8e519673e5603a18667e55b1f449/KR2a0032_037.txt
[1947]: https://zh.wikisource.org/w/index.php?oldid=2258685
[1948]: https://github.com/kanripo/KR2a0032/blob/144d5640186b8e519673e5603a18667e55b1f449/KR2a0032_243.txt
[1972]: https://zh.wikisource.org/w/index.php?oldid=2634831
[1987]: https://zh.wikisource.org/w/index.php?oldid=2196532
[1989]: https://zh.wikisource.org/w/index.php?oldid=2118581
[1990]: https://raw.githubusercontent.com/kanripo/KR2a0016/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_046.txt
[2003]: https://zh.wikisource.org/w/index.php?oldid=2118581
[2008]: https://zh.wikisource.org/w/index.php?oldid=2190557
[2012]: https://raw.githubusercontent.com/kanripo/KR2a0016/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_047.txt
[2013]: https://zh.wikisource.org/w/index.php?oldid=2190557
[2014]: https://zh.wikisource.org/w/index.php?oldid=2190557
[2037]: https://zh.wikisource.org/w/index.php?oldid=1791560
[2043]: https://zh.wikisource.org/w/index.php?oldid=1791560
[2044]: https://zh.wikisource.org/w/index.php?oldid=1791560
[2045]: https://zh.wikisource.org/w/index.php?oldid=1791560
[2046]: https://zh.wikisource.org/w/index.php?oldid=1791560
[2047]: https://zh.wikisource.org/w/index.php?oldid=1791560
[2048]: https://zh.wikisource.org/w/index.php?oldid=1791560
[2049]: https://zh.wikisource.org/w/index.php?oldid=1791560
[2056]: https://zh.wikisource.org/w/index.php?oldid=2118585
[2057]: https://zh.wikisource.org/w/index.php?oldid=2118585
[2058]: https://zh.wikisource.org/w/index.php?oldid=2118585
[2060]: https://zh.wikisource.org/w/index.php?oldid=2118585
[2061]: https://zh.wikisource.org/w/index.php?oldid=2118585
[2064]: https://zh.wikisource.org/w/index.php?oldid=2118585
[2068]: https://zh.wikisource.org/w/index.php?oldid=2118585
[2069]: https://zh.wikisource.org/w/index.php?oldid=2118585
[2070]: https://zh.wikisource.org/w/index.php?oldid=2118585
[2072]: https://zh.wikisource.org/w/index.php?oldid=2118585
[2074]: https://zh.wikisource.org/w/index.php?oldid=2371899
[2081]: https://zh.wikisource.org/w/index.php?oldid=2371899
[2099]: https://zh.wikisource.org/w/index.php?oldid=2371899
[2100]: https://zh.wikisource.org/w/index.php?oldid=2371899
[2101]: https://zh.wikisource.org/w/index.php?oldid=2371899
[2105]: https://zh.wikisource.org/w/index.php?oldid=2190655
[2106]: https://zh.wikisource.org/w/index.php?oldid=2190655
[2107]: https://zh.wikisource.org/w/index.php?oldid=2190655
[2112]: https://zh.wikisource.org/w/index.php?title=宋書/卷52&oldid=2190655
[2124]: https://zh.wikisource.org/w/index.php?title=%E5%AE%8B%E6%9B%B8/%E5%8D%B760&oldid=1996694
[2132]: https://zh.wikisource.org/w/index.php?title=%E5%AE%8B%E6%9B%B8%2F%E5%8D%B764&oldid=1748217
[2138]: https://zh.wikisource.org/w/index.php?title=宋書/卷71&oldid=2485515
[2139]: https://commons.wikimedia.org/wiki/File:NLC892-411999017142-12246_二十四史_第148冊.pdf
[2140]: https://github.com/kanripo/KR2a0016/blob/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_071.txt
[2147]: https://zh.wikisource.org/w/index.php?oldid=1997726
[2148]: https://zh.wikisource.org/w/index.php?oldid=1997726
[2172]: https://zh.wikisource.org/w/index.php?title=宋書/卷88&oldid=2069210
[2173]: https://zh.wikisource.org/w/index.php?title=宋書/卷88&oldid=2069210
[2181]: https://zh.wikisource.org/w/index.php?oldid=2195614
[2182]: https://zh.wikisource.org/w/index.php?oldid=2195614
[2196]: https://zh.wikisource.org/w/index.php?oldid=1962755
[2200]: https://zh.wikisource.org/w/index.php?title=%E5%AE%8B%E6%9B%B8%2F%E5%8D%B793&oldid=1962755
[2202]: https://zh.wikisource.org/w/index.php?oldid=2638628
[2207]: https://github.com/kanripo/KR2a0023/blob/250b9592f59c5f803e853616630294bd8d4e7b5b/KR2a0023_003.txt
[2213]: https://github.com/kanripo/KR2a0023/blob/250b9592f59c5f803e853616630294bd8d4e7b5b/KR2a0023_036.txt
[2216]: https://zh.wikisource.org/w/index.php?oldid=14167963
[2219]: https://zh.wikisource.org/w/index.php?oldid=14167965
[2229]: https://zh.wikisource.org/w/index.php?oldid=2180371
[2240]: https://zh.wikisource.org/w/index.php?oldid=14167995
[2243]: https://zh.wikisource.org/w/index.php?oldid=14167997
[2261]: https://zh.wikisource.org/w/index.php?oldid=14168029
[2263]: https://zh.wikisource.org/w/index.php?oldid=14168031
[2298]: https://zh.wikisource.org/w/index.php?title=魏書/卷24&oldid=2021236
[2299]: https://raw.githubusercontent.com/kanripo/KR2a0020/17b6525eb5aaa878b9640f5a61e90da934ce5fc4/KR2a0020_024.txt
[2300]: https://zh.wikisource.org/w/index.php?oldid=2021236
[2302]: https://zh.wikisource.org/w/index.php?oldid=14167462
[2303]: https://zh.wikisource.org/w/index.php?oldid=14167464
[2304]: https://raw.githubusercontent.com/kanripo/KR2a0020/17b6525eb5aaa878b9640f5a61e90da934ce5fc4/KR2a0020_035.txt
[2306]: https://github.com/kanripo/KR2a0020/blob/17b6525eb5aaa878b9640f5a61e90da934ce5fc4/KR2a0020_038.txt
[2308]: https://zh.wikisource.org/w/index.php?oldid=14167482
[2309]: https://zh.wikisource.org/w/index.php?oldid=1516111
[2315]: https://zh.wikisource.org/w/index.php?title=%E9%AD%8F%E6%9B%B8%2F%E5%8D%B758&oldid=2087998
[2317]: https://zh.wikisource.org/w/index.php?title=%E9%AD%8F%E6%9B%B8%2F%E5%8D%B758&oldid=2087998
[2322]: https://zh.wikisource.org/w/index.php?title=魏書/卷67&oldid=468068
[2327]: https://zh.wikisource.org/w/index.php?oldid=14167615
[2336]: https://zh.wikisource.org/w/index.php?oldid=2017024
[2338]: https://zh.wikisource.org/w/index.php?oldid=14168986
[2343]: https://zh.wikisource.org/w/index.php?oldid=14169160
[2344]: https://zh.wikisource.org/w/index.php?oldid=14169160
[2347]: https://zh.wikisource.org/w/index.php?oldid=14169165
[2350]: https://zh.wikisource.org/w/index.php?oldid=14169167
[2357]: https://zh.wikisource.org/w/index.php?oldid=14169196
[2358]: https://zh.wikisource.org/w/index.php?oldid=2432856
[2361]: https://zh.wikisource.org/w/index.php?oldid=14169202
[2362]: https://zh.wikisource.org/w/index.php?oldid=14169210
[2384]: https://zh.wikisource.org/w/index.php?oldid=14169246
[2395]: https://zh.wikisource.org/w/index.php?oldid=14169319
[2402]: https://zh.wikisource.org/w/index.php?oldid=14169455
[2404]: https://zh.wikisource.org/w/index.php?oldid=14169465
[2407]: https://zh.wikisource.org/w/index.php?oldid=763303
[2413]: https://www.quanxue.cn/ls_zhengshi/yuanshi/yuanshi22.html
[2417]: https://www.quanxue.cn/ls_zhengshi/yuanshi/yuanshi31.html
[2419]: https://www.quanxue.cn/ls_zhengshi/yuanshi/yuanshi37.html
[2420]: https://www.quanxue.cn/ls_zhengshi/yuanshi/yuanshi38.html
[2422]: https://github.com/kanripo/KR2a0022/blob/77b2c618f45b941323c7483db7fcf3764fb96126/KR2a0022_001.txt
[2423]: https://github.com/kanripo/KR2a0022/blob/77b2c618f45b941323c7483db7fcf3764fb96126/KR2a0022_003.txt
[2425]: https://github.com/kanripo/KR2a0022/blob/77b2c618f45b941323c7483db7fcf3764fb96126/KR2a0022_004.txt
[2426]: https://github.com/kanripo/KR2a0022/blob/77b2c618f45b941323c7483db7fcf3764fb96126/KR2a0022_005.txt
[2429]: https://github.com/kanripo/KR2a0022/blob/77b2c618f45b941323c7483db7fcf3764fb96126/KR2a0022_007.txt
[2430]: https://zh.wikisource.org/w/index.php?oldid=2589012
[2432]: https://zh.wikisource.org/w/index.php?oldid=2432582
[2433]: https://zh.wikisource.org/w/index.php?oldid=14167771
[2435]: https://zh.wikisource.org/w/index.php?oldid=14167777
[2436]: https://zh.wikisource.org/w/index.php?oldid=2432549
[2450]: https://zh.wikisource.org/w/index.php?oldid=14167809
[2451]: https://zh.wikisource.org/w/index.php?oldid=2174762
[2453]: https://zh.wikisource.org/w/index.php?oldid=14167814
[2494]: https://zh.wikisource.org/w/index.php?oldid=14175079
[2502]: https://zh.wikisource.org/w/index.php?oldid=14175153
[2503]: https://zh.wikisource.org/w/index.php?oldid=14175163
[2510]: https://zh.wikisource.org/w/index.php?oldid=14175192
[2511]: https://zh.wikisource.org/w/index.php?oldid=14175192
[2515]: https://zh.wikisource.org/w/index.php?oldid=2689999
[2519]: https://zh.wikisource.org/w/index.php?title=史記/卷013&oldid=2606991
[2521]: https://zh.wikisource.org/w/index.php?title=史記/卷015&oldid=2607002
[2523]: https://zh.wikisource.org/w/index.php?title=史記/卷017&oldid=2607010
[2524]: https://zh.wikisource.org/w/index.php?title=史記/卷018&oldid=9484995
[2525]: https://zh.wikisource.org/w/index.php?title=史記/卷019&oldid=6359260
[2526]: https://zh.wikisource.org/w/index.php?title=史記/卷020&oldid=2607036
[2527]: https://zh.wikisource.org/w/index.php?title=史記/卷021&oldid=2607037
