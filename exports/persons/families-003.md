# 人物 JSON 索引

可重建匯出，涵蓋目前已標註資料，包含明示選用的暫定跨篇同指；原 ID、證據與判讀均保留。並非全部史料或完整覆核。

程式可讀取 [index.json](index.json)，再依各筆 `path` 取得人物資料。重新產生：`python3 scripts/export_person_bundles.py`。

出生排行與籍貫結構化欄位仍在逐篇回填；缺欄位不代表來源沒有此資訊。提及頻次依固定見證的獨立位置計算；原始錨點完整保留，同位置節引重出另列raw／duplicate與對應群組，不代表來源權威度。

已接合父系見 [家族組裝資料](../../registry/family-assemblies.json)。`assembled_identity.person_id` 是共用家族根的組裝 ID，`source_person_ids` 保留各篇候選；父子及同指證據可由記錄 ID 回查。缺代節點另有 `ancestor_person_id`、`generation_distance` 與空值中間世代；父親空值不表示它另成一族。

點選家族標題可展開或收起後代。`*` 表示缺名世代，不建立人物，也不表示不同缺名位置是同一人。表內只列家族根後的 ID 尾碼；根人物以「根」表示，完整 ID 保留於家族標題及 JSON。最多提及來源另列一欄，同數並列；提及次數不代表史料優先權。已完成格式遷移的舊 ID 與 JSON 入口已撤除；待身份覆核的來源候選仍分存。

尚未連入同族的人物見 [獨立人物索引](unconnected.md)。

## 可展開家族


[第1頁](README.md) · [第2頁](families-002.md) · [第3頁](families-003.md) · [第4頁](families-004.md)

<details><summary><code>lpo_z63_vzb</code> 諸葛瑾（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 諸葛瑾 | [《三國志・張顧諸葛步傳》][1549] | [JSON](lpo_z63_vzb.json) |
| `A` | 諸葛氏〔諸葛瑾女、張承妻〕 | [《三國志・張顧諸葛步傳》][1543] | [JSON](lpo_z63_vzb_A.json) |
| `B` | 諸葛融 | [《三國志・張顧諸葛步傳》][1550] | [JSON](lpo_z63_vzb_B.json) |
| `C` | 諸葛恪 | [《三國志・諸葛滕二孫濮陽傳》][1634] | [JSON](lpo_z63_vzb_C.json) |
| `CA` | 諸葛建 | [《三國志・諸葛滕二孫濮陽傳》][1634] | [JSON](lpo_z63_vzb_CA.json) |
| `CB` | 諸葛竦（諸葛恪子、滕胤女婿） | [《三國志・諸葛滕二孫濮陽傳》][1634] | [JSON](lpo_z63_vzb_CB.json) |
| `CC` | 諸葛綽（諸葛恪長子，騎都尉） | [《三國志・諸葛滕二孫濮陽傳》][1634] | [JSON](lpo_z63_vzb_CC.json) |

</details>

<details><summary><code>lq1_g7a_qay</code> 解結〔和郁宣詔之副〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 解結〔和郁宣詔之副〕 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][466] | [JSON](lq1_g7a_qay.json) |
| `A` | 解氏〔解結女、未適裴氏〕 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][466] | [JSON](lq1_g7a_qay_A.json) |

</details>

<details><summary><code>lrg_cze_g1l</code> 蘇峻（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蘇峻 | [《晉書・溫嶠 郗鑒》][546]、[《晉書・庾亮》][602]、[《晉書・叛臣三》][677] | [JSON](lrg_cze_g1l.json) |
| `A` | 蘇碩 | [《晉書・叛臣三》][677] | [JSON](lrg_cze_g1l_A.json) |

</details>

<details><summary><code>lrq_cdc_wxj</code> 叡（王懿兄，字元德）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 叡（王懿兄，字元德） | [《宋書・趙倫之 王懿 張邵》][1892]、[《宋書・趙倫之 王懿 張邵》][1891] | [JSON](lrq_cdc_wxj.json) |
| `A` | 方回（元德子） | [《南史・王懿　到彥之　垣護之　張興世》][1336]、[《宋書・趙倫之 王懿 張邵》][1892]、[《宋書・趙倫之 王懿 張邵》][1891] | [JSON](lrq_cdc_wxj_A.json) |

</details>

<details><summary><code>lt4_hpv_4ku</code> 武成王（燕君）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 武成王（燕君） | [《史記・燕召公世家》][1658] | [JSON](lt4_hpv_4ku.json) |
| `A` | 孝王（燕君） | [《史記・燕召公世家》][1658] | [JSON](lt4_hpv_4ku_A.json) |
| `AA` | 燕王喜 | [《史記・燕召公世家》][1658] | [JSON](lt4_hpv_4ku_AA.json) |

</details>

<details><summary><code>lws_bqy_5uq</code> 孫宏〔孫楚父、南陽太守〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫宏〔孫楚父、南陽太守〕 | [《晉書・江統 孫楚》][398] | [JSON](lws_bqy_5uq.json) |
| `A` | 孫楚 | [《晉書・江統 孫楚》][398] | [JSON](lws_bqy_5uq_A.json) |

</details>

<details><summary><code>lxy_zsx_o2z</code> 崔參〔清河、溫嶠外祖〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 崔參〔清河、溫嶠外祖〕 | [《世說新語・尤悔》][1826] | [JSON](lxy_zsx_o2z.json) |
| `A` | 清河崔氏〔溫嶠母〕 | [《晉書・溫嶠 郗鑒》][546]、[《世說新語・尤悔》][1826] | [JSON](lxy_zsx_o2z_A.json) |

</details>

<details><summary><code>m0b_b5e_153</code> 田常（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 田常 | [《史記・齊太公世家》][1656] | [JSON](m0b_b5e_153.json) |
| `**A` | 田和 | [《史記・六國年表》][2335] | [JSON](m0b_b5e_153_%2A%2AA.json) |

</details>

<details><summary><code>m2s_dhe_1kk</code> 鍾曅（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 鍾曅 | [《晉書・應詹 甘卓 卞壼 劉超 鍾雅》][584] | [JSON](m2s_dhe_1kk.json) |
| `A` | 鍾雅〔本紀來源局部〕 | [《晉書・劉琨 祖逖》][488] | [JSON](m2s_dhe_1kk_A.json) |

</details>

<details><summary><code>m3u_w8n_d2k</code> 蕤〔東萊王，顒表所舉〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蕤〔東萊王，顒表所舉〕 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][441]、[《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][443]、[《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][446]、[《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][434] | [JSON](m3u_w8n_d2k.json) |
| `A` | 司馬遵〔東萊王蕤子、為成都王穎嗣〕 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][446] | [JSON](m3u_w8n_d2k_A.json) |

</details>

<details><summary><code>m47_vf8_hdq</code> 韓術（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 韓術 | [《新唐書・宰相世系三上》][2222] | [JSON](m47_vf8_hdq.json) |
| `A` | 韓純 | [《新唐書・宰相世系三上》][2222] | [JSON](m47_vf8_hdq_A.json) |
| `AA` | 韓暨 | [《三國志・桓二陳徐衞盧傳》][1481] | [JSON](m47_vf8_hdq_AA.json) |

</details>

<details><summary><code>m4d_lon_pyg</code> 王廣之（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王廣之 | [《南齊書・劉懷珍 李安民 王玄載》][986] | [JSON](m4d_lon_pyg.json) |
| `A` | 王珍國（字德重） | [《梁書・王珍國 馬仙琕 張齊》][807] | [JSON](m4d_lon_pyg_A.json) |

</details>

<details><summary><code>m59_oif_ju9</code> 元顥〔楊侃傳〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 元顥〔楊侃傳〕 | [《魏書・楊播》][2195] | [JSON](m59_oif_ju9.json) |
| `A` | 冠受〔元顥子〕 | [《魏書・楊播》][2194] | [JSON](m59_oif_ju9_A.json) |

</details>

<details><summary><code>m5k_t3s_umk</code> 簫宏〔臨川王，楊舒墓誌〕（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 簫宏〔臨川王，楊舒墓誌〕 | [《梁書・太祖五王》][827] | [JSON](m5k_t3s_umk.json) |
| `A` | 蕭正德（字公和，臨賀王） | [《南史・梁宗室上》][1390] | [JSON](m5k_t3s_umk_A.json) |
| `B` | 蕭正立（字公山，建安侯） | [《梁書・太祖五王》][827] | [JSON](m5k_t3s_umk_B.json) |
| `BA` | 蕭賁（字世文，建安侯） | [《梁書・太祖五王》][827]、[《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][883] | [JSON](m5k_t3s_umk_BA.json) |

</details>

<details><summary><code>m6g_q90_4ks</code> 唐岳（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 唐岳 | [《唐儉墓誌・節錄》][137] | [JSON](m6g_q90_4ks.json) |
| `A` | 唐靈芝 | [《唐儉墓誌・節錄》][137] | [JSON](m6g_q90_4ks_A.json) |
| `AA` | 唐邕 | [《唐儉墓誌・節錄》][137]、[《舊唐書・列傳第八: 唐儉 長孫順德 劉弘基 殷嶠 劉政會 柴紹 武士彠》][714]、[《新唐書・屈突通　尉遲恭　張公謹　秦瓊　唐儉　段志玄》][2228] | [JSON](m6g_q90_4ks_AA.json) |
| `AAA` | 唐鑒 | [《唐儉墓誌・節錄》][137]、[《舊唐書・列傳第八: 唐儉 長孫順德 劉弘基 殷嶠 劉政會 柴紹 武士彠》][714]、[《新唐書・屈突通　尉遲恭　張公謹　秦瓊　唐儉　段志玄》][2228] | [JSON](m6g_q90_4ks_AAA.json) |
| `AAAA` | 唐儉 | [《舊唐書・列傳第八: 唐儉 長孫順德 劉弘基 殷嶠 劉政會 柴紹 武士彠》][714] | [JSON](m6g_q90_4ks_AAAA.json) |
| `AAAAA` | 唐義識 | [《舊唐書・列傳第八: 唐儉 長孫順德 劉弘基 殷嶠 劉政會 柴紹 武士彠》][714]、[《新唐書・諸帝公主》][2226] | [JSON](m6g_q90_4ks_AAAAA.json) |
| `AAAAB` | 唐觀 | [《舊唐書・列傳第八: 唐儉 長孫順德 劉弘基 殷嶠 劉政會 柴紹 武士彠》][714] | [JSON](m6g_q90_4ks_AAAAB.json) |

</details>

<details><summary><code>m83_vub_zec</code> 孔煒（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孔煒 | [《晉書・邵續 李矩 段匹磾 魏浚 郭默》][492] | [JSON](m83_vub_zec.json) |
| `A` | 孔氏〔孔煒女、蓋肫所略〕 | [《晉書・邵續 李矩 段匹磾 魏浚 郭默》][492] | [JSON](m83_vub_zec_A.json) |

</details>

<details><summary><code>m8d_pnd_ias</code> 惠侯（燕君）（10 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 惠侯（燕君） | [《史記・燕召公世家》][1658] | [JSON](m8d_pnd_ias.json) |
| `A` | 釐侯（燕君） | [《史記・燕召公世家》][1658] | [JSON](m8d_pnd_ias_A.json) |
| `AA` | 頃侯（燕君） | [《史記・燕召公世家》][1658] | [JSON](m8d_pnd_ias_AA.json) |
| `AAA` | 哀侯（燕君） | [《史記・燕召公世家》][1658] | [JSON](m8d_pnd_ias_AAA.json) |
| `AAAA` | 鄭侯（燕君） | [《史記・燕召公世家》][1658] | [JSON](m8d_pnd_ias_AAAA.json) |
| `AAAAA` | 繆侯（燕君） | [《史記・燕召公世家》][1658] | [JSON](m8d_pnd_ias_AAAAA.json) |
| `AAAAAA` | 宣侯（燕君） | [《史記・燕召公世家》][1658] | [JSON](m8d_pnd_ias_AAAAAA.json) |
| `AAAAAAA` | 桓侯（燕君） | [《史記・燕召公世家》][1658] | [JSON](m8d_pnd_ias_AAAAAAA.json) |
| `AAAAAAAA` | 燕莊公 | [《史記・齊太公世家》][1656]、[《史記・燕召公世家》][1658] | [JSON](m8d_pnd_ias_AAAAAAAA.json) |
| `AAAAAAAAA` | 襄公（燕君） | [《史記・燕召公世家》][1658] | [JSON](m8d_pnd_ias_AAAAAAAAA.json) |

</details>

<details><summary><code>m8n_ntm_79h</code> 盧植（24 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 盧植 | [《後漢書・吳延史盧趙列傳》][215] | [JSON](m8n_ntm_79h.json) |
| `A` | 盧毓 | [《三國志・桓二陳徐衞盧傳》][1481] | [JSON](m8n_ntm_79h_A.json) |
| `A*A` | 藩〔盧毓孫〕 | [《三國志・桓二陳徐衞盧傳》][1481] | [JSON](m8n_ntm_79h_A%2AA.json) |
| `AA` | 盧欽〔舉王衍者〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][350] | [JSON](m8n_ntm_79h_AA.json) |
| `AAA` | 盧浮 | [《三國志・桓二陳徐衞盧傳》][1481] | [JSON](m8n_ntm_79h_AAA.json) |
| `AB` | 盧珽 | [《三國志・桓二陳徐衞盧傳》][1481] | [JSON](m8n_ntm_79h_AB.json) |
| `ABA` | 皓〔盧珽子〕 | [《三國志・桓二陳徐衞盧傳》][1481] | [JSON](m8n_ntm_79h_ABA.json) |
| `ABB` | 盧志 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][352] | [JSON](m8n_ntm_79h_ABB.json) |
| `ABBA` | 盧諶 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][348] | [JSON](m8n_ntm_79h_ABBA.json) |
| `ABBA*A` | 盧嘏（盧循父） | [《晉書・叛臣三》][676]、[《宋書・孫處 蒯恩 劉鍾 虞丘進》][1966]、[《宋書・良吏》][2078] | [JSON](m8n_ntm_79h_ABBA%2AA.json) |
| `ABBA*AA` | 盧循 | [《宋書・良吏》][2078] | [JSON](m8n_ntm_79h_ABBA%2AAA.json) |
| `ABBAA` | 偃〔盧諶子〕 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2182]、[《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2183] | [JSON](m8n_ntm_79h_ABBAA.json) |
| `ABBAAA` | 邈〔偃子〕 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2182]、[《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2183]、[《魏書・盧玄》][2192] | [JSON](m8n_ntm_79h_ABBAAA.json) |
| `ABBAAAA` | 盧玄〔字子真〕 | [《魏書・盧玄》][2192] | [JSON](m8n_ntm_79h_ABBAAAA.json) |
| `ABBAAAAA` | 盧度世 | [《魏書・盧玄》][2191] | [JSON](m8n_ntm_79h_ABBAAAAA.json) |
| `ABBAAAAAA` | 盧淵 | [《魏書・盧玄》][2191] | [JSON](m8n_ntm_79h_ABBAAAAAA.json) |
| `ABBAAAAAAA` | 盧道亮 | [《魏書・刁雍 王慧龍 韓延之 袁式》][2187] | [JSON](m8n_ntm_79h_ABBAAAAAAA.json) |
| `ABBAAAAAAAA` | 盧思道 | [《隋書・列傳第22 盧思道 李孝貞 薛道衡》][2141] | [JSON](m8n_ntm_79h_ABBAAAAAAAA.json) |
| `ABBAAAAAAAAA` | 盧赤松 | [《舊唐書・列傳第三十一: 崔敦禮 盧承慶 劉祥道 李敬玄 李義琰 孫處約 樂彥瑋 趙仁本》][749]、[《隋書・列傳第22 盧思道 李孝貞 薛道衡》][2141]、[《新唐書・杜正倫　崔知溫　高智周　郭正一　趙弘智　崔敦禮　楊弘禮　盧承慶　劉祥道　李敬玄　劉德威　孫處約　邢文偉》][2241] | [JSON](m8n_ntm_79h_ABBAAAAAAAAA.json) |
| `ABBAAAAAAAAAA` | 盧承慶 | [《舊唐書・列傳第三十一: 崔敦禮 盧承慶 劉祥道 李敬玄 李義琰 孫處約 樂彥瑋 趙仁本》][749] | [JSON](m8n_ntm_79h_ABBAAAAAAAAAA.json) |
| `ABBAAAAAAB` | 盧道將 | [《北史・盧玄 盧柔 盧觀 盧同 盧誕》][25]、[《魏書・盧玄》][2191] | [JSON](m8n_ntm_79h_ABBAAAAAAB.json) |
| `ABBAAAAAAC` | 盧道舒 | [《魏書・盧玄》][2191] | [JSON](m8n_ntm_79h_ABBAAAAAAC.json) |
| `ABBB` | 盧謐〔盧志子〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][352] | [JSON](m8n_ntm_79h_ABBB.json) |
| `ABBC` | 盧詵〔盧志子〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][352] | [JSON](m8n_ntm_79h_ABBC.json) |

</details>

<details><summary><code>m9n_b6v_wo0</code> 梁孝王（本卷未名）（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 梁孝王（本卷未名） | [《史記・孝景本紀》][1652] | [JSON](m9n_b6v_wo0.json) |
| `A` | 明（梁孝王子） | [《史記・孝景本紀》][1652] | [JSON](m9n_b6v_wo0_A.json) |
| `B` | 彭離（梁孝王子） | [《史記・孝景本紀》][1652] | [JSON](m9n_b6v_wo0_B.json) |
| `C` | 定（梁孝王子） | [《史記・孝景本紀》][1652] | [JSON](m9n_b6v_wo0_C.json) |
| `D` | 不識（梁孝王子） | [《史記・孝景本紀》][1652] | [JSON](m9n_b6v_wo0_D.json) |

</details>

<details><summary><code>mad_l88_njl</code> 王珪之（撰《齊職儀》）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王珪之（撰《齊職儀》） | [《南齊書・文學》][1139] | [JSON](mad_l88_njl.json) |
| `A` | 王顥（王珪之子） | [《南齊書・文學》][1139]、[《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1323] | [JSON](mad_l88_njl_A.json) |

</details>

<details><summary><code>maz_aq2_t5g</code> 季勝（趙世家祖系候選）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 季勝 | [《史記・趙世家》][1667] | [JSON](maz_aq2_t5g.json) |
| `A` | 孟增 | [《史記・趙世家》][1667] | [JSON](maz_aq2_t5g_A.json) |
| `AA` | 衡父 | [《史記・趙世家》][1667] | [JSON](maz_aq2_t5g_AA.json) |
| `AAA` | 造父 | [《史記・趙世家》][1667] | [JSON](maz_aq2_t5g_AAA.json) |

</details>

<details><summary><code>mce_o3w_ao1</code> 于翻〔永超〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 于翻〔永超〕 | [《魏書・于栗磾》][2184] | [JSON](mce_o3w_ao1.json) |
| `A` | 于世衡 | [《魏書・于栗磾》][2184] | [JSON](mce_o3w_ao1_A.json) |

</details>

<details><summary><code>mfd_id2_bu3</code> 劉乂（脩武令）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉乂（脩武令） | [《劉媚子石墓誌・全文》][130] | [JSON](mfd_id2_bu3.json) |
| `A` | 劉璞（光祿勳、東昌男） | [《劉媚子磚墓誌・現可釋讀部分》][129]、[《劉媚子石墓誌・全文》][130] | [JSON](mfd_id2_bu3_A.json) |
| `AA` | 劉媚子（王建之妻） | [《劉媚子磚墓誌・現可釋讀部分》][129]、[《劉媚子石墓誌・全文》][130] | [JSON](mfd_id2_bu3_AA.json) |

</details>

<details><summary><code>mgg_1cx_qzf</code> 葛悌（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 葛悌 | [《晉書・郭璞 葛洪》][595] | [JSON](mgg_1cx_qzf.json) |
| `A` | 葛洪 | [《晉書・郭璞 葛洪》][595] | [JSON](mgg_1cx_qzf_A.json) |

</details>

<details><summary><code>mgh_3bh_rit</code> 周厲王（鄭世家候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 周厲王 | [《史記・鄭世家》][1666] | [JSON](mgh_3bh_rit.json) |
| `A` | 友 | [《史記・鄭世家》][1666] | [JSON](mgh_3bh_rit_A.json) |
| `AA` | 掘突 | [《史記・鄭世家》][1666] | [JSON](mgh_3bh_rit_AA.json) |

</details>

<details><summary><code>mgo_0pm_n6l</code> 柳軌〔晉吏部尚書〕（43 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 柳軌〔晉吏部尚書〕 | [《新唐書・宰相世系三上》][2221] | [JSON](mgo_0pm_n6l.json) |
| `A` | 柳景猷 | [《新唐書・宰相世系三上》][2221] | [JSON](mgo_0pm_n6l_A.json) |
| `AA` | 柳耆 | [《新唐書・宰相世系三上》][2221] | [JSON](mgo_0pm_n6l_AA.json) |
| `AB` | 柳純〔平陽太守不拜〕 | [《新唐書・宰相世系三上》][2221] | [JSON](mgo_0pm_n6l_AB.json) |
| `ABA` | 柳卓 | [《宋書・柳元景 顏師伯 沈慶之》][2053]、[《新唐書・宰相世系三上》][2221]、[《周書・列傳第34 蕭撝 蕭世怡 蕭圓肅 蕭大圜 宗懍 劉璠 柳霞》][2289] | [JSON](mgo_0pm_n6l_ABA.json) |
| `ABAA` | 柳恬 | [《宋書・柳元景 顏師伯 沈慶之》][2053]、[《新唐書・宰相世系三上》][2221]、[新唐書卷73上宰相世系表（選列）][2353] | [JSON](mgo_0pm_n6l_ABAA.json) |
| `ABAAA` | 柳憑 | [《南齊書・柳世隆 張瑰》][980]、[《宋書・柳元景 顏師伯 沈慶之》][2053]、[新唐書卷73上宰相世系表（選列）][2353] | [JSON](mgo_0pm_n6l_ABAAA.json) |
| `ABAAAA` | 柳叔宗 | [《南齊書・柳世隆 張瑰》][980]、[《南史・柳元景》][1362]、[新唐書卷73上宰相世系表（選列）][2353] | [JSON](mgo_0pm_n6l_ABAAAA.json) |
| `ABAAAAA` | 柳世隆 | [《梁書・柳惔 弟忱 席闡文 韋叡 族弟愛》][797]、[《南齊書・柳世隆 張瑰》][980]、[《南史・柳元景》][1362] | [JSON](mgo_0pm_n6l_ABAAAAA.json) |
| `ABAAAAAA` | 柳惲（字文暢） | [《南史・柳元景》][1364] | [JSON](mgo_0pm_n6l_ABAAAAAA.json) |
| `ABAAAAAAA` | 柳偃（字彥遊） | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][812]、[《南史・柳元景》][1364] | [JSON](mgo_0pm_n6l_ABAAAAAAA.json) |
| `ABAAAAAAAA` | 柳敬言（陳宣帝皇后） | [《陳書・列傳第三十: 始興王叔陵 新安王伯固》][117] | [JSON](mgo_0pm_n6l_ABAAAAAAAA.json) |
| `ABAAAAAAAB` | 柳盼（柳敬言弟） | [《陳書・皇后》][62] | [JSON](mgo_0pm_n6l_ABAAAAAAAB.json) |
| `ABAAAAAB` | 柳悅 | [《南史・柳元景》][1362] | [JSON](mgo_0pm_n6l_ABAAAAAB.json) |
| `ABAAAAAC` | 柳惔 | [《梁書・柳惔 弟忱 席闡文 韋叡 族弟愛》][797] | [JSON](mgo_0pm_n6l_ABAAAAAC.json) |
| `ABAAAAACA` | 柳照 | [《梁書・柳惔 弟忱 席闡文 韋叡 族弟愛》][797]、[《南史・柳元景》][1362] | [JSON](mgo_0pm_n6l_ABAAAAACA.json) |
| `ABAAAAAD` | 柳忱 | [《梁書・柳惔 弟忱 席闡文 韋叡 族弟愛》][797] | [JSON](mgo_0pm_n6l_ABAAAAAD.json) |
| `ABAAAAADA` | 柳範 | [《梁書・柳惔 弟忱 席闡文 韋叡 族弟愛》][797] | [JSON](mgo_0pm_n6l_ABAAAAADA.json) |
| `ABAAAB` | 柳元景 | [《宋書・朱脩之 宗愨 王玄謨》][2050] | [JSON](mgo_0pm_n6l_ABAAAB.json) |
| `ABAAABA` | 柳慶宗 | [《宋書・柳元景 顏師伯 沈慶之》][2052] | [JSON](mgo_0pm_n6l_ABAAABA.json) |
| `ABAAABB` | 柳嗣宗 | [《宋書・柳元景 顏師伯 沈慶之》][2052] | [JSON](mgo_0pm_n6l_ABAAABB.json) |
| `ABAAABBA` | 柳纂〔柳嗣宗子〕 | [《宋書・柳元景 顏師伯 沈慶之》][2052] | [JSON](mgo_0pm_n6l_ABAAABBA.json) |
| `ABAAABC` | 柳紹宗 | [《宋書・柳元景 顏師伯 沈慶之》][2052] | [JSON](mgo_0pm_n6l_ABAAABC.json) |
| `ABAAABD` | 柳共宗 | [《宋書・柳元景 顏師伯 沈慶之》][2052] | [JSON](mgo_0pm_n6l_ABAAABD.json) |
| `ABAAABE` | 柳孝宗 | [《宋書・柳元景 顏師伯 沈慶之》][2052] | [JSON](mgo_0pm_n6l_ABAAABE.json) |
| `ABAAABF` | 柳文宗 | [《宋書・柳元景 顏師伯 沈慶之》][2052] | [JSON](mgo_0pm_n6l_ABAAABF.json) |
| `ABAAABG` | 柳仲宗 | [《宋書・柳元景 顏師伯 沈慶之》][2052] | [JSON](mgo_0pm_n6l_ABAAABG.json) |
| `ABAAABH` | 柳成宗 | [《宋書・柳元景 顏師伯 沈慶之》][2052] | [JSON](mgo_0pm_n6l_ABAAABH.json) |
| `ABAAABI` | 柳季宗 | [《宋書・柳元景 顏師伯 沈慶之》][2052] | [JSON](mgo_0pm_n6l_ABAAABI.json) |
| `ABAAABJ` | 柳承宗 | [《宋書・柳元景 顏師伯 沈慶之》][2052] | [JSON](mgo_0pm_n6l_ABAAABJ.json) |
| `ABAAAC` | 柳僧景（柳元景弟） | [《宋書・朱脩之 宗愨 王玄謨》][2050] | [JSON](mgo_0pm_n6l_ABAAAC.json) |
| `ABAAAD` | 柳叔珍（義陽內史） | [《南史・柳元景》][1363] | [JSON](mgo_0pm_n6l_ABAAAD.json) |
| `ABAAADA` | 柳慶遠（字文和） | [《梁書・王茂 曹景宗 柳慶遠》][794]、[《南史・柳元景》][1363] | [JSON](mgo_0pm_n6l_ABAAADA.json) |
| `ABAAADAA` | 柳津（字元舉） | [《南史・柳元景》][1363] | [JSON](mgo_0pm_n6l_ABAAADAA.json) |
| `ABAAADAAA` | 柳仲禮（司州刺史） | [《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][883]、[《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][885] | [JSON](mgo_0pm_n6l_ABAAADAAA.json) |
| `ABAAADAAB` | 柳敬禮（柳仲禮弟） | [《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][883] | [JSON](mgo_0pm_n6l_ABAAADAAB.json) |
| `ABAAADB` | 柳季遠 | [《北史・韓襃 趙肅 張軌 李彥 郭彥 梁昕 皇甫璠 辛慶之 王子直 杜杲 呂思禮 徐招 檀翥 孟信 宗懍 劉璠 柳遐》][39]、[《隋書・列傳第31 李諤 鮑宏 裴政 柳莊 源師 郎茂 高構 張虔威 榮毗 陸知命 房彥謙》][2151]、[《周書・列傳第34 蕭撝 蕭世怡 蕭圓肅 蕭大圜 宗懍 劉璠 柳霞》][2289] | [JSON](mgo_0pm_n6l_ABAAADB.json) |
| `ABAAADBA` | 柳遐 | [《北史・韓襃 趙肅 張軌 李彥 郭彥 梁昕 皇甫璠 辛慶之 王子直 杜杲 呂思禮 徐招 檀翥 孟信 宗懍 劉璠 柳遐》][39]、[《周書・列傳第34 蕭撝 蕭世怡 蕭圓肅 蕭大圜 宗懍 劉璠 柳霞》][2289] | [JSON](mgo_0pm_n6l_ABAAADBA.json) |
| `ABAAADBAA` | 柳莊〔字思敬〕 | [《北史・韓襃 趙肅 張軌 李彥 郭彥 梁昕 皇甫璠 辛慶之 王子直 杜杲 呂思禮 徐招 檀翥 孟信 宗懍 劉璠 柳遐》][39] | [JSON](mgo_0pm_n6l_ABAAADBAA.json) |
| `ABAAADBAB` | 柳靖 | [《北史・韓襃 趙肅 張軌 李彥 郭彥 梁昕 皇甫璠 辛慶之 王子直 杜杲 呂思禮 徐招 檀翥 孟信 宗懍 劉璠 柳遐》][39] | [JSON](mgo_0pm_n6l_ABAAADBAB.json) |
| `ABAB` | 柳輔〔卓子〕 | [《新唐書・宰相世系三上》][2221] | [JSON](mgo_0pm_n6l_ABAB.json) |
| `ABAC` | 柳傑〔卓子〕 | [《新唐書・宰相世系三上》][2221] | [JSON](mgo_0pm_n6l_ABAC.json) |
| `ABAD` | 柳奮〔卓子〕 | [《新唐書・宰相世系三上》][2221] | [JSON](mgo_0pm_n6l_ABAD.json) |

</details>

<details><summary><code>mgw_dol_v8g</code> 李義琛（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李義琛 | [《新唐書・長孫無忌　褚遂良　韓瑗　來濟　李義琰　上官儀》][2237] | [JSON](mgw_dol_v8g.json) |
| `A` | 李綰 | [《新唐書・長孫無忌　褚遂良　韓瑗　來濟　李義琰　上官儀》][2237] | [JSON](mgw_dol_v8g_A.json) |

</details>

<details><summary><code>mj8_5ic_4kk</code> 殷道鸞（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 殷道鸞 | [《宋書・謝晦》][1886]、[《宋書・謝晦》][1887] | [JSON](mj8_5ic_4kk.json) |
| `A` | 殷琰 | [《宋書・胡藩 劉康祖 垣護之 張興世》][2003] | [JSON](mj8_5ic_4kk_A.json) |

</details>

<details><summary><code>mnv_izb_7w3</code> 蕭景〔吳平侯〕（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蕭景〔吳平侯〕 | [《梁書・裴子野 顧協 徐摛 鮑泉》][863]、[《南史・梁宗室上》][1389] | [JSON](mnv_izb_7w3.json) |
| `A` | 蕭勸（字文肅） | [《南史・梁宗室上》][1389] | [JSON](mnv_izb_7w3_A.json) |
| `B` | 蕭勉（字文祗） | [《南史・梁宗室上》][1389] | [JSON](mnv_izb_7w3_B.json) |
| `C` | 蕭勃（曲江鄕侯） | [《陳書・列傳第十一: 王沖 王通 袁敬》][86]、[《南史・王誕　王華　王惠　王彧》][1302]、[《南史・梁宗室上》][1389] | [JSON](mnv_izb_7w3_C.json) |
| `D` | 蕭勱〔吳平侯〕 | [《南史・梁宗室上》][1389] | [JSON](mnv_izb_7w3_D.json) |

</details>

<details><summary><code>mo6_e25_hpq</code> 張允（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張允 | [《三國志・虞陸張駱陸吾朱傳》][1596] | [JSON](mo6_e25_hpq.json) |
| `A` | 張祗 | [《三國志・虞陸張駱陸吾朱傳》][1596] | [JSON](mo6_e25_hpq_A.json) |
| `B` | 張溫 | [《三國志・虞陸張駱陸吾朱傳》][1596] | [JSON](mo6_e25_hpq_B.json) |

</details>

<details><summary><code>mq9_7si_c7i</code> 愛新覺羅奕劻（慶親王）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 愛新覺羅奕劻（慶親王） | [《清史稿・卷25》][1440] | [JSON](mq9_7si_c7i.json) |
| `A` | 愛新覺羅載振（慶親王） | [《慶親王載振承襲冊頁・慶親王載振承襲冊頁》][1419] | [JSON](mq9_7si_c7i_A.json) |

</details>

<details><summary><code>mr2_8h9_bgl</code> 沈曇慶（徐州刺史，沈儼之父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 沈曇慶（徐州刺史，沈儼之父） | [《南齊書・高逸》][1150] | [JSON](mr2_8h9_bgl.json) |
| `A` | 沈儼之（字士恭） | [《南齊書・高逸》][1150] | [JSON](mr2_8h9_bgl_A.json) |

</details>

<details><summary><code>ms3_fa1_ps9</code> 田生（荊燕世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 田生 | [《史記・荊燕世家》][1675] | [JSON](ms3_fa1_ps9.json) |
| `A` | 田生子 | [《史記・荊燕世家》][1675] | [JSON](ms3_fa1_ps9_A.json) |

</details>

<details><summary><code>muq_yy8_8er</code> 寤生（鄭世家莊公候選）（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 寤生 | [《史記・鄭世家》][1666] | [JSON](muq_yy8_8er.json) |
| `A` | 忽 | [《史記・鄭世家》][1666] | [JSON](muq_yy8_8er_A.json) |
| `B` | 突 | [《史記・鄭世家》][1666] | [JSON](muq_yy8_8er_B.json) |
| `BA` | 鄭文公（重耳過國者） | [《史記・鄭世家》][1666] | [JSON](muq_yy8_8er_BA.json) |
| `BAA` | 蘭 | [《史記・鄭世家》][1666] | [JSON](muq_yy8_8er_BAA.json) |

</details>

<details><summary><code>muy_lgq_eek</code> 孫曆（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫曆 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][462] | [JSON](muy_lgq_eek.json) |
| `A` | 孫旂 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][462] | [JSON](muy_lgq_eek_A.json) |
| `AA` | 孫弼〔趙王倫黨、宣化闥被斬〕 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][462] | [JSON](muy_lgq_eek_AA.json) |
| `AB` | 孫回 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][462] | [JSON](muy_lgq_eek_AB.json) |

</details>

<details><summary><code>mwc_md4_l0g</code> 王含（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王含 | [《晉書・叛臣一》][670] | [JSON](mwc_md4_l0g.json) |
| `A` | 王應 | [《晉書・叛臣一》][670] | [JSON](mwc_md4_l0g_A.json) |
| `B` | 王瑜〔王含子、散騎常侍〕 | [《晉書・叛臣一》][670] | [JSON](mwc_md4_l0g_B.json) |

</details>

<details><summary><code>mx1_9wy_76l</code> 淳于伯（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 淳于伯 | [《晉書・劉隗 刁協 戴若思 周顗》][574] | [JSON](mx1_9wy_76l.json) |
| `A` | 淳于忠〔淳于伯子〕 | [《晉書・劉隗 刁協 戴若思 周顗》][574] | [JSON](mx1_9wy_76l_A.json) |

</details>

<details><summary><code>mxz_qw8_acd</code> 王揖（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王揖 | [《南史・王曇首》][1284]、[《南史・王曇首》][1288] | [JSON](mxz_qw8_acd.json) |
| `A` | 王筠 | [《梁書・王僧孺 張率 劉孝綽 王筠》][868]、[《梁書・王僧孺 張率 劉孝綽 王筠》][867] | [JSON](mxz_qw8_acd_A.json) |
| `AA` | 王祥（王筠子） | [《南史・王曇首》][1286]、[《南史・王曇首》][1285]、[《隋書・文學》][2157] | [JSON](mxz_qw8_acd_AA.json) |
| `AAA` | 王胄（字承基） | [《隋書・文學》][2157] | [JSON](mxz_qw8_acd_AAA.json) |

</details>

<details><summary><code>myp_54w_ksk</code> 明僧胤（明僧紹長兄，宋冀州刺史）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 明僧胤（明僧紹長兄，宋冀州刺史） | [《南齊書・高逸》][1150] | [JSON](myp_54w_ksk.json) |
| `A` | 明惠照（明僧胤子，巴州刺史） | [《南齊書・高逸》][1150]、[《南齊書・芮芮虜 河南 氐 羌》][1162] | [JSON](myp_54w_ksk_A.json) |

</details>

<details><summary><code>n0e_ty8_aqx</code> 郤晞〔郤詵父、尚書左丞〕（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 郤晞〔郤詵父、尚書左丞〕 | [《晉書・郤詵 阮种 華譚》][367] | [JSON](n0e_ty8_aqx.json) |
| `A` | 郤詵〔字廣基、雍州刺史〕 | [《晉書・郤詵 阮种 華譚》][367] | [JSON](n0e_ty8_aqx_A.json) |
| `AA` | 郤延登〔郤詵子、州別駕〕 | [《晉書・郤詵 阮种 華譚》][367] | [JSON](n0e_ty8_aqx_AA.json) |

</details>

<details><summary><code>n0i_g82_0n2</code> 蒯聵（衛莊公）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蒯聵（衛莊公） | [《史記・衛康叔世家》][1661] | [JSON](n0i_g82_0n2.json) |
| `A` | 輒（衛出公） | [《史記・衛康叔世家》][1661] | [JSON](n0i_g82_0n2_A.json) |
| `AA` | 出公子（衛黔所攻者未名） | [《史記・衛康叔世家》][1661] | [JSON](n0i_g82_0n2_AA.json) |

</details>

<details><summary><code>n2x_d8l_n0d</code> 嵇翰（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 嵇翰 | [《晉書・忠義》][643] | [JSON](n2x_d8l_n0d.json) |
| `*A` | 嵇曠 | [《晉書・忠義》][643] | [JSON](n2x_d8l_n0d_%2AA.json) |

</details>

<details><summary><code>n3u_6wg_kay</code> 隆（張次公父）（衛將軍驃騎列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 隆（張次公父） | [《史記・衛將軍驃騎列傳》][1735] | [JSON](n3u_6wg_kay.json) |
| `A` | 張次公 | [《史記・衛將軍驃騎列傳》][1735] | [JSON](n3u_6wg_kay_A.json) |

</details>

<details><summary><code>n4f_fqh_04q</code> 易王（燕君）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 易王（燕君） | [《史記・蘇秦列傳》][1693] | [JSON](n4f_fqh_04q.json) |
| `A` | 燕噲（本篇燕君） | [《史記・燕召公世家》][1658] | [JSON](n4f_fqh_04q_A.json) |

</details>

<details><summary><code>nbb_y6s_bfz</code> 明玩（明僧紹祖）（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 明玩（明僧紹祖） | [《南齊書・高逸》][1147]、[《南齊書・高逸》][1150] | [JSON](nbb_y6s_bfz.json) |
| `A` | 明略（明僧紹父） | [《南齊書・高逸》][1147]、[《南齊書・高逸》][1150] | [JSON](nbb_y6s_bfz_A.json) |
| `AA` | 明僧紹（字承烈，一字休烈） | [《南齊書・高逸》][1150] | [JSON](nbb_y6s_bfz_AA.json) |
| `AAA` | 明山賓（字孝若） | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][835] | [JSON](nbb_y6s_bfz_AAA.json) |
| `AAAA` | 明震（字興道，明山賓子） | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][835] | [JSON](nbb_y6s_bfz_AAAA.json) |
| `AAB` | 明元琳（南齊書明僧紹傳字仲璋） | [《南齊書・高逸》][1148]、[《南齊書・高逸》][1150] | [JSON](nbb_y6s_bfz_AAB.json) |
| `AAC` | 明仲璋（梁書明山賓傳之兄，南史與元琳並列） | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][835]、[《南史・劉瓛　明僧紹　庾易　劉虬》][1388] | [JSON](nbb_y6s_bfz_AAC.json) |

</details>

<details><summary><code>nek_dsn_nih</code> 康王（10 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 康王 | [《史記・周本紀》][1645] | [JSON](nek_dsn_nih.json) |
| `A` | 昭王 | [《史記・周本紀》][1645] | [JSON](nek_dsn_nih_A.json) |
| `AA` | 穆王 | [《史記・周本紀》][1645] | [JSON](nek_dsn_nih_AA.json) |
| `AAA` | 共王 | [《史記・周本紀》][1645] | [JSON](nek_dsn_nih_AAA.json) |
| `AAAA` | 懿王 | [《史記・周本紀》][1645] | [JSON](nek_dsn_nih_AAAA.json) |
| `AAAAA` | 夷王 | [《史記・周本紀》][1645] | [JSON](nek_dsn_nih_AAAAA.json) |
| `AAAAAA` | 厲王 | [《史記・周本紀》][1645] | [JSON](nek_dsn_nih_AAAAAA.json) |
| `AAAAAAA` | 宣王 | [《史記・周本紀》][1645] | [JSON](nek_dsn_nih_AAAAAAA.json) |
| `AAAAAAAA` | 幽王 | [《史記・周本紀》][1645] | [JSON](nek_dsn_nih_AAAAAAAA.json) |
| `AAAAAAAAA` | 平王 | [《史記・周本紀》][1645] | [JSON](nek_dsn_nih_AAAAAAAAA.json) |

</details>

<details><summary><code>nf1_c66_863</code> 楊季主（游俠列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 楊季主 | [《史記・游俠列傳》][1748] | [JSON](nf1_c66_863.json) |
| `A` | 楊季主子（未名縣掾） | [《史記・游俠列傳》][1748] | [JSON](nf1_c66_863_A.json) |

</details>

<details><summary><code>nfj_6w2_8mn</code> 增（魏世家景湣王候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 增 | [《史記・魏世家》][1668] | [JSON](nfj_6w2_8mn.json) |
| `A` | 假 | [《史記・魏世家》][1668] | [JSON](nfj_6w2_8mn_A.json) |

</details>

<details><summary><code>ngw_hmv_7k0</code> 蕭爰之（蕭景先祖）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蕭爰之（蕭景先祖） | [《南齊書・蕭景先 蕭赤斧 子穎冑》][1023] | [JSON](ngw_hmv_7k0.json) |
| `A` | 蕭敬宗（蕭景先父） | [《南齊書・蕭景先 蕭赤斧 子穎冑》][1023] | [JSON](ngw_hmv_7k0_A.json) |
| `AA` | 蕭景先（本名道先，齊中領軍） | [《南齊書・蕭景先 蕭赤斧 子穎冑》][1023] | [JSON](ngw_hmv_7k0_AA.json) |

</details>

<details><summary><code>nh5_xej_ohu</code> 陶濬〔徐陵督、孫皓將〕（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陶濬〔徐陵督、孫皓將〕 | [《三國志・三嗣主傳》][1503] | [JSON](nh5_xej_ohu.json) |
| `A` | 陶湮〔陶濬子、字恭之〕 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][408] | [JSON](nh5_xej_ohu_A.json) |
| `AA` | 陶馥〔陶湮子、於湖令〕 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][408] | [JSON](nh5_xej_ohu_AA.json) |

</details>

<details><summary><code>nhc_h7i_rdd</code> 愛新覺羅慶惠（克勤郡王）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 愛新覺羅慶惠（克勤郡王） | [《清史稿・卷216》][1444] | [JSON](nhc_h7i_rdd.json) |
| `A` | 愛新覺羅晉祺（克勤郡王） | [《清史稿・卷216》][1444] | [JSON](nhc_h7i_rdd_A.json) |
| `AA` | 愛新覺羅崧傑（克勤郡王） | [《清史稿・卷216》][1444] | [JSON](nhc_h7i_rdd_AA.json) |
| `AAA` | 愛新覺羅晏森（克勤郡王） | [《清史稿・卷216》][1444] | [JSON](nhc_h7i_rdd_AAA.json) |

</details>

<details><summary><code>njz_yar_gp4</code> 董鄂鄂硕（內大臣）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 董鄂鄂硕（內大臣） | [《清史稿・卷214》][1442] | [JSON](njz_yar_gp4.json) |
| `A` | 董鄂氏（清孝獻皇后） | [《清史稿・卷214》][1442] | [JSON](njz_yar_gp4_A.json) |

</details>

<details><summary><code>nk7_4nm_hyk</code> 愛新覺羅慶至（鄭親王）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 愛新覺羅慶至（鄭親王） | [《清史稿・卷215》][1443] | [JSON](nk7_4nm_hyk.json) |
| `A` | 愛新覺羅凱泰（鄭親王） | [《清史稿・卷215》][1443] | [JSON](nk7_4nm_hyk_A.json) |
| `AA` | 愛新覺羅昭煦（鄭親王） | [《清史稿・卷215》][1443] | [JSON](nk7_4nm_hyk_AA.json) |

</details>

<details><summary><code>nkd_lkj_t7g</code> 周榮（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 周榮 | [《後漢書・袁張韓周列傳》][208] | [JSON](nkd_lkj_t7g.json) |
| `A` | 周興〔後漢周榮子、周景父〕 | [《後漢書・袁張韓周列傳》][209] | [JSON](nkd_lkj_t7g_A.json) |

</details>

<details><summary><code>nl3_v2w_t8o</code> 劉建（謝萬北征將軍）（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉建（謝萬北征將軍） | [《晉書・謝尚 謝安》][633]、[《晉書・王恭 庾楷 劉牢之 殷仲堪 楊佺期》][640]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1915] | [JSON](nl3_v2w_t8o.json) |
| `A` | 劉牢之 | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1915] | [JSON](nl3_v2w_t8o_A.json) |
| `AA` | 劉敬宣 | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1915] | [JSON](nl3_v2w_t8o_AA.json) |
| `AAA` | 劉祖（南史作光祖） | [《南史・劉敬宣　劉懷肅　劉粹　孫處　蒯恩　向靖　劉鍾　虞丘進　孟懷玉　胡藩　劉康祖》][1231]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1909]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1911] | [JSON](nl3_v2w_t8o_AAA.json) |
| `AAB` | 劉敬宣女（受賜婚費，未名） | — | [JSON](nl3_v2w_t8o_AAB.json) |

</details>

<details><summary><code>nob_lzg_evx</code> 慎（周珌父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 慎（周珌父） | [《後漢書・孝獻帝紀》][197] | [JSON](nob_lzg_evx.json) |
| `A` | 周珌 | [《後漢書・孝獻帝紀》][197] | [JSON](nob_lzg_evx_A.json) |

</details>

<details><summary><code>nod_wy2_fzn</code> 鈕祜祿凌柱（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 鈕祜祿凌柱 | [《清史稿・卷214》][1442] | [JSON](nod_wy2_fzn.json) |
| `A` | 鈕祜祿氏（清孝聖憲皇后） | [《清史稿・卷214》][1442] | [JSON](nod_wy2_fzn_A.json) |

</details>

<details><summary><code>nq5_lpv_7bc</code> 愛新覺羅如松（信恪郡王）（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 愛新覺羅如松（信恪郡王） | [《清史稿・卷218》][1446] | [JSON](nq5_lpv_7bc.json) |
| `A` | 愛新覺羅淳穎（睿親王） | [《清史稿・卷218》][1446] | [JSON](nq5_lpv_7bc_A.json) |
| `AA` | 愛新覺羅寶恩（睿親王） | [《清史稿・卷218》][1446] | [JSON](nq5_lpv_7bc_AA.json) |
| `AB` | 愛新覺羅端恩（睿親王） | [《清史稿・卷218》][1446]、[《清史稿》卷162（宗支表格選錄）][2348] | [JSON](nq5_lpv_7bc_AB.json) |
| `ABA` | 愛新覺羅仁壽（睿親王） | [《清史稿・卷19》][1431]、[《清史稿・卷218》][1446] | [JSON](nq5_lpv_7bc_ABA.json) |
| `ABAA` | 愛新覺羅德長（睿親王） | [《清史稿・卷218》][1446] | [JSON](nq5_lpv_7bc_ABAA.json) |
| `ABAAA` | 愛新覺羅魁斌（睿親王） | [《清史稿・卷24》][1438]、[《清史稿・卷218》][1446] | [JSON](nq5_lpv_7bc_ABAAA.json) |

</details>

<details><summary><code>nrd_0cq_zyz</code> 趙奢（趙世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 趙奢 | [《史記・廉頗藺相如列傳》][1705] | [JSON](nrd_0cq_zyz.json) |
| `A` | 趙括 | [《史記・廉頗藺相如列傳》][1705] | [JSON](nrd_0cq_zyz_A.json) |

</details>

<details><summary><code>ns6_cve_54k</code> 愛新覺羅載瀅（貝勒）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 愛新覺羅載瀅（貝勒） | [《清史稿・卷221》][1451] | [JSON](ns6_cve_54k.json) |
| `A` | 愛新覺羅溥偉（恭親王） | [《清史稿・卷24》][1438]、[《清史稿・卷221》][1451] | [JSON](ns6_cve_54k_A.json) |

</details>

<details><summary><code>ns8_c2p_f80</code> 夏侯文寧（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 夏侯文寧 | [《三國志・諸夏侯曹傳》][1461] | [JSON](ns8_c2p_f80.json) |
| `A` | 令女 | [《三國志・諸夏侯曹傳》][1461] | [JSON](ns8_c2p_f80_A.json) |

</details>

<details><summary><code>nsp_6nq_wdq</code> 王神念（8 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王神念 | [《舊唐書・列傳第二十: 王珪 戴冑 岑文本 杜正倫》][730]、[《梁書・元法僧 元樹 元願達 王神念 楊華 羊侃 子鶤 羊鴉仁》][874] | [JSON](nsp_6nq_wdq.json) |
| `A` | 王僧辯 | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][842] | [JSON](nsp_6nq_wdq_A.json) |
| `AA` | 王僧辯女（杜龕妻） | [《南史・江子一　胡僧祐　徐文盛　陰子春　杜崱　王琳　張彪》][1411] | [JSON](nsp_6nq_wdq_AA.json) |
| `AB` | 王顗 | [《舊唐書・列傳第二十: 王珪 戴冑 岑文本 杜正倫》][730] | [JSON](nsp_6nq_wdq_AB.json) |
| `ABA` | 王珪 | [《舊唐書・列傳第二十: 王珪 戴冑 岑文本 杜正倫》][730] | [JSON](nsp_6nq_wdq_ABA.json) |
| `ABAA` | 王崇基 | [《舊唐書・列傳第二十: 王珪 戴冑 岑文本 杜正倫》][730] | [JSON](nsp_6nq_wdq_ABAA.json) |
| `ABAB` | 王敬直 | [《舊唐書・列傳第二十: 王珪 戴冑 岑文本 杜正倫》][730] | [JSON](nsp_6nq_wdq_ABAB.json) |
| `B` | 王尊業 | [《梁書・元法僧 元樹 元願達 王神念 楊華 羊侃 子鶤 羊鴉仁》][874] | [JSON](nsp_6nq_wdq_B.json) |

</details>

<details><summary><code>nta_q3n_rhr</code> 愛新覺羅永錫（肅親王）（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 愛新覺羅永錫（肅親王） | [《清史稿・卷219》][1448] | [JSON](nta_q3n_rhr.json) |
| `A` | 愛新覺羅敬敏（肅親王） | [《清史稿・卷219》][1448] | [JSON](nta_q3n_rhr_A.json) |
| `AA` | 愛新覺羅華豐（肅親王） | [《清史稿・卷219》][1448] | [JSON](nta_q3n_rhr_AA.json) |
| `AAA` | 愛新覺羅隆懃（肅親王） | [《清史稿・卷219》][1448] | [JSON](nta_q3n_rhr_AAA.json) |
| `AAAA` | 愛新覺羅善耆（肅親王） | [《清史稿・卷219》][1448] | [JSON](nta_q3n_rhr_AAAA.json) |

</details>

<details><summary><code>ntv_ei7_aqh</code> 吳範（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 吳範 | [《三國志・吳範劉惇趙達傳》][1626] | [JSON](ntv_ei7_aqh.json) |
| `A` | 吳範長子〔未具名、先卒〕 | [《三國志・吳範劉惇趙達傳》][1626] | [JSON](ntv_ei7_aqh_A.json) |
| `B` | 吳範少子〔未具名、黃武五年尚幼〕 | [《三國志・吳範劉惇趙達傳》][1626] | [JSON](ntv_ei7_aqh_B.json) |

</details>

<details><summary><code>nuf_tb9_fjs</code> 竇嬰父（未名）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 竇嬰父（未名） | [《史記・魏其武安列傳》][1731] | [JSON](nuf_tb9_fjs.json) |
| `A` | 竇嬰 | [《史記・魏其武安列傳》][1731] | [JSON](nuf_tb9_fjs_A.json) |
| `AA` | 竇嬰子未名 | [《史記・魏其武安列傳》][1731] | [JSON](nuf_tb9_fjs_AA.json) |

</details>

<details><summary><code>nux_k6o_mxn</code> 卞粹〔中書令，顒遣襲乂者〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 卞粹〔中書令，顒遣襲乂者〕 | [《晉書・應詹 甘卓 卞壼 劉超 鍾雅》][578] | [JSON](nux_k6o_mxn.json) |
| `A` | 卞壼〔本紀來源局部〕 | [《晉書・應詹 甘卓 卞壼 劉超 鍾雅》][578] | [JSON](nux_k6o_mxn_A.json) |

</details>

<details><summary><code>nxl_qt6_cpl</code> 畢萬（魏世家候選）（9 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 畢萬 | [《史記・魏世家》][1668] | [JSON](nxl_qt6_cpl.json) |
| `A` | 魏武子 | [《史記・魏世家》][1668] | [JSON](nxl_qt6_cpl_A.json) |
| `AA` | 魏悼子 | [《史記・魏世家》][1668] | [JSON](nxl_qt6_cpl_AA.json) |
| `AAA` | 魏絳 | [《史記・魏世家》][1668] | [JSON](nxl_qt6_cpl_AAA.json) |
| `AAAA` | 魏嬴 | [《史記・魏世家》][1668] | [JSON](nxl_qt6_cpl_AAAA.json) |
| `AAAAA` | 魏獻子 | [《史記・魏世家》][1668] | [JSON](nxl_qt6_cpl_AAAAA.json) |
| `AAAAAA` | 魏侈 | [《史記・魏世家》][1668] | [JSON](nxl_qt6_cpl_AAAAAA.json) |
| `AAAAAA*A` | 魏桓子 | [《史記・魏世家》][1668] | [JSON](nxl_qt6_cpl_AAAAAA%2AA.json) |
| `AAAAAA*A*A` | 都 | [《史記・魏世家》][1668] | [JSON](nxl_qt6_cpl_AAAAAA%2AA%2AA.json) |

</details>

<details><summary><code>nye_x8g_zwl</code> 陳桓公鮑（田世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陳桓公鮑 | [《史記・田敬仲完世家》][1670] | [JSON](nye_x8g_zwl.json) |
| `A` | 陳莊公林 | [《史記・田敬仲完世家》][1670] | [JSON](nye_x8g_zwl_A.json) |

</details>

<details><summary><code>nyj_dya_hs8</code> 顯王（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 顯王 | [《史記・周本紀》][1645] | [JSON](nyj_dya_hs8.json) |
| `A` | 慎靚王 | [《史記・周本紀》][1645] | [JSON](nyj_dya_hs8_A.json) |
| `AA` | 周赧王 | [《史記・周本紀》][1645] | [JSON](nyj_dya_hs8_AA.json) |

</details>

<details><summary><code>o0l_em5_5v9</code> 吳芮（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 吳芮 | [《史記・高祖本紀》][1649] | [JSON](o0l_em5_5v9.json) |
| `A` | 臣（吳芮子） | [《史記・呂后本紀》][1650]、[《史記・黥布列傳》][1715]、[《史記・漢興以來諸侯王年表》][2337] | [JSON](o0l_em5_5v9_A.json) |
| `B` | 英布妻未名 | [《史記・黥布列傳》][1715] | [JSON](o0l_em5_5v9_B.json) |

</details>

<details><summary><code>o7e_h2m_qed</code> 何鑠（何求父，宜都太守）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 何鑠（何求父，宜都太守） | [《南齊書・高逸》][1150] | [JSON](o7e_h2m_qed.json) |
| `A` | 何求（字子有） | [《南齊書・高逸》][1150] | [JSON](o7e_h2m_qed_A.json) |

</details>

<details><summary><code>o95_mxh_v7s</code> 虞望之（虞愿父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 虞望之（虞愿父） | [《南齊書・良政》][1143] | [JSON](o95_mxh_v7s.json) |
| `A` | 虞愿（字士恭，會稽餘姚人） | [《南齊書・良政》][1143] | [JSON](o95_mxh_v7s_A.json) |

</details>

<details><summary><code>odl_r9a_hli</code> 戴顒（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 戴顒 | [《南史・張邵》][1354]、[《宋書・隱逸》][2102] | [JSON](odl_r9a_hli.json) |
| `A` | 戴顒女（張沖母，未具名） | — | [JSON](odl_r9a_hli_A.json) |

</details>

<details><summary><code>ogi_smr_m75</code> 文聘（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 文聘 | [《三國志・陸遜傳》][1600] | [JSON](ogi_smr_m75.json) |
| `A` | 文休 | [《三國志・陸遜傳》][1600] | [JSON](ogi_smr_m75_A.json) |

</details>

<details><summary><code>oix_a6t_ovk</code> 朱治〔字君理〕（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 朱治〔字君理〕 | [《三國志・朱治朱然呂範朱桓傳》][1586] | [JSON](oix_a6t_ovk.json) |
| `A` | 朱才〔朱治子、字君業〕 | [《三國志・朱治朱然呂範朱桓傳》][1586] | [JSON](oix_a6t_ovk_A.json) |
| `AA` | 朱琬 | [《三國志・朱治朱然呂範朱桓傳》][1586]、[《三國志・陸遜傳》][1599] | [JSON](oix_a6t_ovk_AA.json) |

</details>

<details><summary><code>ok4_rea_3g7</code> 乙弗瑗（兗州刺史）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 乙弗瑗（兗州刺史） | [《北史・后妃上》][11] | [JSON](ok4_rea_3g7.json) |
| `A` | 乙弗氏（西魏文皇后） | [《北史・敬宗孝莊帝 節閔帝 廢帝 孝武帝 西魏文帝 西魏廢帝 西魏恭帝 東魏孝靜帝》][9]、[《北史・后妃上》][11] | [JSON](ok4_rea_3g7_A.json) |

</details>

<details><summary><code>okp_1tg_9jv</code> 薛聰（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 薛聰 | [《隋書・列傳第22 盧思道 李孝貞 薛道衡》][2140] | [JSON](okp_1tg_9jv.json) |
| `A` | 薛孝通 | [《隋書・列傳第22 盧思道 李孝貞 薛道衡》][2140] | [JSON](okp_1tg_9jv_A.json) |
| `AA` | 薛道衡 | [《舊唐書・列傳第二十三: 薛收 姚思廉 顏師古 令狐德棻 孔穎達》][739]、[《隋書・列傳第22 盧思道 李孝貞 薛道衡》][2140]、[《隋書・列傳第22 盧思道 李孝貞 薛道衡》][2142] | [JSON](okp_1tg_9jv_AA.json) |
| `AAA` | 薛收 | [《舊唐書・列傳第二十三: 薛收 姚思廉 顏師古 令狐德棻 孔穎達》][738]、[《舊唐書・列傳第二十三: 薛收 姚思廉 顏師古 令狐德棻 孔穎達》][739] | [JSON](okp_1tg_9jv_AAA.json) |
| `AAAA` | 薛元超 | [《舊唐書・列傳第二十三: 薛收 姚思廉 顏師古 令狐德棻 孔穎達》][738] | [JSON](okp_1tg_9jv_AAAA.json) |
| `AAAAA` | 薛曜 | [《舊唐書・列傳第二十三: 薛收 姚思廉 顏師古 令狐德棻 孔穎達》][738] | [JSON](okp_1tg_9jv_AAAAA.json) |

</details>

<details><summary><code>omr_fgg_qde</code> 郭昌（郭聖通父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 郭昌（郭聖通父） | [《後漢書・皇后紀》][199] | [JSON](omr_fgg_qde.json) |
| `A` | 郭聖通 | [《後漢書・皇后紀》][199] | [JSON](omr_fgg_qde_A.json) |

</details>

<details><summary><code>onu_di0_tco</code> 蕭欣祖（蕭坦之父，武進令）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蕭欣祖（蕭坦之父，武進令） | [《南齊書・王晏 蕭諶 蕭坦之 江祏》][1070] | [JSON](onu_di0_tco.json) |
| `A` | 蕭坦之 | [《南齊書・王晏 蕭諶 蕭坦之 江祏》][1070] | [JSON](onu_di0_tco_A.json) |
| `AA` | 蕭賞（蕭坦之子，祕書郎） | [《南齊書・王晏 蕭諶 蕭坦之 江祏》][1070] | [JSON](onu_di0_tco_AA.json) |

</details>

<details><summary><code>opr_t0a_l8g</code> 淳于公（齊太倉令）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 淳于公（齊太倉令） | [《史記・扁鵲倉公列傳》][1729] | [JSON](opr_t0a_l8g.json) |
| `A` | 緹縈 | [《史記・扁鵲倉公列傳》][1729] | [JSON](opr_t0a_l8g_A.json) |

</details>

<details><summary><code>osu_yvw_bwr</code> 熊惲（楚成王候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 熊惲 | [《史記・楚世家》][1664] | [JSON](osu_yvw_bwr.json) |
| `A` | 職（楚成王欲立之子） | [《史記・楚世家》][1664] | [JSON](osu_yvw_bwr_A.json) |

</details>

<details><summary><code>oua_bzm_5yi</code> 魏悅〔鉅鹿〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 魏悅〔鉅鹿〕 | [《魏書・恩幸》][2204] | [JSON](oua_bzm_5yi.json) |
| `A` | 魏氏〔王椿妻〕 | [《魏書・恩幸》][2204] | [JSON](oua_bzm_5yi_A.json) |

</details>

<details><summary><code>oxl_n4y_fx3</code> 上官弘（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 上官弘 | [《上官氏墓誌・全文》][220]、[《舊唐書・列傳第三十: 褚遂良 韓瑗 來濟 上官儀》][748]、[《新唐書・長孫無忌　褚遂良　韓瑗　來濟　李義琰　上官儀》][2238] | [JSON](oxl_n4y_fx3.json) |
| `A` | 上官儀 | [《上官氏墓誌・全文》][220]、[《舊唐書・后妃上》][710]、[《舊唐書・列傳第三十: 褚遂良 韓瑗 來濟 上官儀》][746]、[《舊唐書・列傳第三十: 褚遂良 韓瑗 來濟 上官儀》][748]、[《新唐書・長孫無忌　褚遂良　韓瑗　來濟　李義琰　上官儀》][2238] | [JSON](oxl_n4y_fx3_A.json) |
| `AA` | 上官庭芝 | [《上官氏墓誌・全文》][220]、[《舊唐書・后妃上》][710]、[《舊唐書・列傳第三十: 褚遂良 韓瑗 來濟 上官儀》][746] | [JSON](oxl_n4y_fx3_AA.json) |
| `AAA` | 上官婉兒〔昭容〕 | [《上官氏墓誌・全文》][220] | [JSON](oxl_n4y_fx3_AAA.json) |

</details>

<details><summary><code>ozn_wl2_nrm</code> 緼〔郭淮父；清考異文縕/蘊〕（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 緼〔郭淮父；清考異文縕/蘊〕 | [《三國志・滿田牽郭傳》][1484] | [JSON](ozn_wl2_nrm.json) |
| `A` | 郭淮 | [《三國志・滿田牽郭傳》][1484] | [JSON](ozn_wl2_nrm_A.json) |
| `AA` | 統〔郭淮子〕 | [《三國志・滿田牽郭傳》][1484] | [JSON](ozn_wl2_nrm_AA.json) |
| `AAA` | 正〔郭統子〕 | [《三國志・滿田牽郭傳》][1484] | [JSON](ozn_wl2_nrm_AAA.json) |

</details>

<details><summary><code>p0j_2w8_6mv</code> 茹千秋（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 茹千秋 | [《晉書・武十三王 元四王 簡文三子》][504] | [JSON](p0j_2w8_6mv.json) |
| `A` | 茹壽齡 | [《晉書・武十三王 元四王 簡文三子》][504] | [JSON](p0j_2w8_6mv_A.json) |

</details>

<details><summary><code>p3f_nlh_ukk</code> 元澄（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 元澄 | [《王令媛墓誌・節錄》][139] | [JSON](p3f_nlh_ukk.json) |
| `A` | 元氏〔任城文宣王女〕 | [《王令媛墓誌・節錄》][139] | [JSON](p3f_nlh_ukk_A.json) |

</details>

<details><summary><code>p6n_a0q_flh</code> 程普〔字德謀〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 程普〔字德謀〕 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1567] | [JSON](p6n_a0q_flh.json) |
| `A` | 程咨 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1567] | [JSON](p6n_a0q_flh_A.json) |

</details>

<details><summary><code>p6s_2qn_p8n</code> 平原侯植（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 平原侯植 | [《三國志・任城陳蕭王傳》][1476] | [JSON](p6s_2qn_p8n.json) |
| `A` | 曹志〔字允恭〕 | [《晉書・曹志 庾峻 郭象 庾純 秦秀》][361] | [JSON](p6s_2qn_p8n_A.json) |

</details>

<details><summary><code>p93_tgr_t8r</code> 王遠（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王遠 | [《南史・王弘》][1266] | [JSON](p93_tgr_t8r.json) |
| `A` | 王僧祐 | [《南齊書・王秀之 王慈 蔡約 陸慧曉 顧憲之 蕭惠基》][1104]、[《南史・王弘》][1261] | [JSON](p93_tgr_t8r_A.json) |
| `AA` | 王籍〔字文海〕 | [《梁書・文學下》][895]、[《南史・王弘》][1258] | [JSON](p93_tgr_t8r_AA.json) |
| `AAA` | 王碧（王籍子） | [《梁書・文學下》][895] | [JSON](p93_tgr_t8r_AAA.json) |

</details>

<details><summary><code>p9l_wy7_y7m</code> 魏文侯（孫吳列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 魏文侯 | [《史記・孫子吳起列傳》][1689] | [JSON](p9l_wy7_y7m.json) |
| `A` | 魏武侯 | [《史記・孫子吳起列傳》][1689] | [JSON](p9l_wy7_y7m_A.json) |

</details>

<details><summary><code>pac_7ch_rqo</code> 趙與芮（宋福王）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 趙與芮（宋福王） | [《宋史・本紀第四十六 度宗》][1847] | [JSON](pac_7ch_rqo.json) |
| `A` | 趙禥（宋度宗） | [《宋史・本紀第四十六 度宗》][1847]、[《宋史・本紀第四十七 瀛國公 益王 衞王》][1848] | [JSON](pac_7ch_rqo_A.json) |
| `AA` | 趙㬎（宋恭帝） | [《宋史・本紀第四十七 瀛國公 益王 衞王》][1848] | [JSON](pac_7ch_rqo_AA.json) |

</details>

<details><summary><code>pac_tt7_hs3</code> 潘濬（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 潘濬 | [《三國志・潘濬陸凱傳》][1619] | [JSON](pac_tt7_hs3.json) |
| `A` | 潘翥 | [《三國志・潘濬陸凱傳》][1619] | [JSON](pac_tt7_hs3_A.json) |
| `B` | 潘氏〔潘濬女、建昌侯孫慮妻〕 | [《三國志・潘濬陸凱傳》][1619] | [JSON](pac_tt7_hs3_B.json) |

</details>

<details><summary><code>peq_fze_t0g</code> 曹韶（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 曹韶 | [《世說新語・德行》][1761] | [JSON](peq_fze_t0g.json) |
| `A` | 曹淑 | [《晉書・王導》][530] | [JSON](peq_fze_t0g_A.json) |

</details>

<details><summary><code>pev_wez_mab</code> 宋富人（老韓列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 宋富人 | [《史記・老子韓非列傳》][1687] | [JSON](pev_wez_mab.json) |
| `A` | 富人之子 | [《史記・老子韓非列傳》][1687] | [JSON](pev_wez_mab_A.json) |

</details>

<details><summary><code>pg6_rqk_vuk</code> 如姬父未名（魏公子列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 如姬父未名 | [《史記・魏公子列傳》][1701] | [JSON](pg6_rqk_vuk.json) |
| `A` | 如姬 | [《史記・魏公子列傳》][1701] | [JSON](pg6_rqk_vuk_A.json) |

</details>

<details><summary><code>pgd_uvb_jwn</code> 羊瞻（南中郎長史）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 羊瞻（南中郎長史） | [《宋書・后妃》][1874] | [JSON](pgd_uvb_jwn.json) |
| `A` | 羊瞻女（宋前廢帝為太子時良娣） | — | [JSON](pgd_uvb_jwn_A.json) |

</details>

<details><summary><code>ph1_ms8_hyq</code> 亮〔孝懿蕭后祖；字保祚〕（8 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 亮〔孝懿蕭后祖；字保祚〕 | [《宋書・后妃》][1877] | [JSON](ph1_ms8_hyq.json) |
| `A` | 蕭卓 | [《宋書・后妃》][1877] | [JSON](ph1_ms8_hyq_A.json) |
| `AA` | 蕭文夀〔孝懿皇后〕 | [《宋書・后妃》][1877] | [JSON](ph1_ms8_hyq_AA.json) |
| `AB` | 源之〔蕭卓子〕 | [《宋書・后妃》][1877] | [JSON](ph1_ms8_hyq_AB.json) |
| `ABA` | 蕭思話 | [《宋書・胡藩 劉康祖 垣護之 張興世》][2000] | [JSON](ph1_ms8_hyq_ABA.json) |
| `ABAA` | 蕭惠基 | [《南齊書・王秀之 王慈 蔡約 陸慧曉 顧憲之 蕭惠基》][1103] | [JSON](ph1_ms8_hyq_ABAA.json) |
| `ABAB` | 蕭惠明（蕭思話次子） | [《南史・王誕　王華　王惠　王彧》][1312]、[《宋書・蕭思話 劉延孫》][2054] | [JSON](ph1_ms8_hyq_ABAB.json) |
| `ABAC` | 蕭惠開（劉宋益州刺史） | [《南齊書・張融 周顒》][1062]、[《南齊書・倖臣》][1155] | [JSON](ph1_ms8_hyq_ABAC.json) |

</details>

<details><summary><code>pib_5me_1wm</code> 陳肇之（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陳肇之 | [《南齊書・皇后》][955]、[《南齊書・皇后》][954] | [JSON](pib_5me_1wm.json) |
| `A` | 陳道止 | [《南史・后妃上》][1167]、[《南史・后妃上》][1168] | [JSON](pib_5me_1wm_A.json) |

</details>

<details><summary><code>pj2_fyq_mqy</code> 王濬〔王鑒父、御史中丞〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王濬〔王鑒父、御史中丞〕 | [《晉書・孫惠 熊遠 王鑒 陳頵 高崧》][590] | [JSON](pj2_fyq_mqy.json) |
| `A` | 王鑒〔字茂高、堂邑人〕 | [《晉書・孫惠 熊遠 王鑒 陳頵 高崧》][590]、[《晉書・孫惠 熊遠 王鑒 陳頵 高崧》][591]、[《晉書・孫惠 熊遠 王鑒 陳頵 高崧》][593] | [JSON](pj2_fyq_mqy_A.json) |

</details>

<details><summary><code>pj3_k53_wtj</code> 觸龍（趙世家左師候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 觸龍 | [《史記・趙世家》][1667] | [JSON](pj3_k53_wtj.json) |
| `A` | 舒祺 | [《史記・趙世家》][1667] | [JSON](pj3_k53_wtj_A.json) |

</details>

<details><summary><code>pll_n3c_og5</code> 裴玄〔字彥黃〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 裴玄〔字彥黃〕 | [《三國志・張嚴程闞薛傳》][1554] | [JSON](pll_n3c_og5.json) |
| `A` | 裴欽 | [《三國志・張嚴程闞薛傳》][1554] | [JSON](pll_n3c_og5_A.json) |

</details>

<details><summary><code>pme_eis_xqi</code> 司馬錯（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 司馬錯 | [《史記・秦本紀》][1646] | [JSON](pme_eis_xqi.json) |
| `*A` | 司馬靳 | [《史記・太史公自序》][1754] | [JSON](pme_eis_xqi_%2AA.json) |
| `*A*A` | 司馬昌 | [《史記・太史公自序》][1754] | [JSON](pme_eis_xqi_%2AA%2AA.json) |
| `*A*AA` | 司馬無澤 | [《史記・太史公自序》][1754] | [JSON](pme_eis_xqi_%2AA%2AAA.json) |
| `*A*AAA` | 司馬喜 | [《史記・太史公自序》][1754] | [JSON](pme_eis_xqi_%2AA%2AAAA.json) |
| `*A*AAAA` | 司馬談 | [《史記・太史公自序》][1754] | [JSON](pme_eis_xqi_%2AA%2AAAAA.json) |
| `*A*AAAAA` | 司馬遷 | [《史記・太史公自序》][1754] | [JSON](pme_eis_xqi_%2AA%2AAAAAA.json) |

</details>

<details><summary><code>pmj_7rz_ujq</code> 謝煚（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 謝煚 | [《三國志・妃嬪傳》][1522] | [JSON](pmj_7rz_ujq.json) |
| `A` | 謝承 | [《三國志・妃嬪傳》][1522] | [JSON](pmj_7rz_ujq_A.json) |
| `AA` | 謝崇 | [《三國志・妃嬪傳》][1522] | [JSON](pmj_7rz_ujq_AA.json) |
| `B` | 謝氏〔孫權夫人、謝煚女〕 | [《三國志・妃嬪傳》][1522] | [JSON](pmj_7rz_ujq_B.json) |

</details>

<details><summary><code>pne_ii9_42q</code> 王廣〔西揚州刺史〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王廣〔西揚州刺史〕 | [《太平御覽・人事部八十一》][2170] | [JSON](pne_ii9_42q.json) |
| `A` | 王氏〔西揚州刺史王廣女〕 | [《晉書・列女》][659]、[《晉書・列女》][658]、[《太平御覽・人事部八十一》][2170]、[《太平御覽・宗親部九》][2172] | [JSON](pne_ii9_42q_A.json) |

</details>

<details><summary><code>pqa_k01_mx5</code> 周虓〔字孟威、梓潼太守〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 周虓〔字孟威、梓潼太守〕 | [《晉書・周處 周訪》][424] | [JSON](pqa_k01_mx5.json) |
| `A` | 周興 | [《晉書・王渾 王濬 唐彬》][330]、[《晉書・周處 周訪》][424] | [JSON](pqa_k01_mx5_A.json) |

</details>

<details><summary><code>pqp_6tp_uvg</code> 張国纪（太康伯）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張国纪（太康伯） | [《明史・后妃二》][923] | [JSON](pqp_6tp_uvg.json) |
| `A` | 張氏（明懿安皇后） | [《明史・后妃二》][923] | [JSON](pqp_6tp_uvg_A.json) |

</details>

<details><summary><code>ptn_sz3_vro</code> 劉義慶（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉義慶 | [《宋書・謝靈運》][2039] | [JSON](ptn_sz3_vro.json) |
| `A` | 臨川王義慶女（王僧達妻，未名） | [《宋書・王僧達 顏竣》][2048] | [JSON](ptn_sz3_vro_A.json) |
| `B` | 劉燁（字景舒，臨川哀王） | [《南史・宋宗室及諸王上》][1216] | [JSON](ptn_sz3_vro_B.json) |
| `BA` | 劉綽（宋宗室） | [《南史・后妃上》][1194]、[《南史・后妃上》][1195]、[《南史・宋宗室及諸王上》][1216]、[《宋書・后妃》][1880] | [JSON](ptn_sz3_vro_BA.json) |

</details>

<details><summary><code>pu1_sk3_x8r</code> 張次惠（張尚柔祖）（10 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張次惠（張尚柔祖） | [《梁書・皇后》][790]、[《新唐書・宰相世系二下》][2220] | [JSON](pu1_sk3_x8r.json) |
| `A` | 張穆之（字思靜） | [《梁書・皇后》][790] | [JSON](pu1_sk3_x8r_A.json) |
| `AA` | 張尚柔（梁太祖獻皇后） | [《梁書・皇后》][790]、[《南史・后妃下》][1212]、[《南史・后妃下》][1214] | [JSON](pu1_sk3_x8r_AA.json) |
| `AB` | 張弘籍（字真藝） | [《南史・后妃下》][1214] | [JSON](pu1_sk3_x8r_AB.json) |
| `B` | 張安之 | [《新唐書・宰相世系二下》][2220] | [JSON](pu1_sk3_x8r_B.json) |
| `BA` | 張弘策 | [《南史・張弘策　庾域　鄭紹叔　呂僧珍　樂藹》][1400] | [JSON](pu1_sk3_x8r_BA.json) |
| `BAA` | 張緬（字元長） | [《梁書・張緬 弟纘 綰》][870] | [JSON](pu1_sk3_x8r_BAA.json) |
| `BAAA` | 張傅 | [《梁書・張緬 弟纘 綰》][870] | [JSON](pu1_sk3_x8r_BAAA.json) |
| `BAB` | 張纘 | [《南史・張弘策　庾域　鄭紹叔　呂僧珍　樂藹》][1400] | [JSON](pu1_sk3_x8r_BAB.json) |
| `BABA` | 張希 | [《南史・張弘策　庾域　鄭紹叔　呂僧珍　樂藹》][1400] | [JSON](pu1_sk3_x8r_BABA.json) |

</details>

<details><summary><code>pwc_kif_3q2</code> 程知節（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 程知節 | [《舊唐書・列傳第十八: 尉遲敬德 秦叔寶 程知節 段志玄 張公謹》][726] | [JSON](pwc_kif_3q2.json) |
| `A` | 程處默 | [《舊唐書・列傳第十八: 尉遲敬德 秦叔寶 程知節 段志玄 張公謹》][726] | [JSON](pwc_kif_3q2_A.json) |
| `B` | 程懷亮 | [《舊唐書・列傳第十八: 尉遲敬德 秦叔寶 程知節 段志玄 張公謹》][726]、[《新唐書・諸帝公主》][2226] | [JSON](pwc_kif_3q2_B.json) |
| `C` | 程處弼 | [《舊唐書・列傳第十八: 尉遲敬德 秦叔寶 程知節 段志玄 張公謹》][726] | [JSON](pwc_kif_3q2_C.json) |
| `CA` | 程伯獻 | [《舊唐書・列傳第十八: 尉遲敬德 秦叔寶 程知節 段志玄 張公謹》][726] | [JSON](pwc_kif_3q2_CA.json) |

</details>

<details><summary><code>pyb_nda_bwz</code> 鄖公與懷之父（伍胥列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 鄖公與懷之父 | [《史記・伍子胥列傳》][1690] | [JSON](pyb_nda_bwz.json) |
| `A` | 懷 | [《史記・伍子胥列傳》][1690] | [JSON](pyb_nda_bwz_A.json) |

</details>

<details><summary><code>q1y_uet_htw</code> 伯州犁（伍胥列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 伯州犁 | [《史記・伍子胥列傳》][1690] | [JSON](q1y_uet_htw.json) |
| `*A` | 伯嚭 | [《史記・伍子胥列傳》][1690] | [JSON](q1y_uet_htw_%2AA.json) |

</details>

<details><summary><code>q2y_1wy_vgd</code> 李休（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李休 | [《三國志・諸夏侯曹傳》][1461] | [JSON](q2y_1wy_vgd.json) |
| `A` | 李勝 | [《三國志・諸夏侯曹傳》][1461] | [JSON](q2y_1wy_vgd_A.json) |

</details>

<details><summary><code>q4c_ppp_p5h</code> 徐熙（濮陽太守）（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 徐熙（濮陽太守） | [《南史・張邵》][1355] | [JSON](q4c_ppp_p5h.json) |
| `A` | 徐秋夫（射陽令） | [《南史・張邵》][1355] | [JSON](q4c_ppp_p5h_A.json) |
| `AA` | 徐道度（蘭陵太守，徐文伯父） | [《南史・張邵》][1355] | [JSON](q4c_ppp_p5h_AA.json) |
| `AAA` | 徐文伯（字德秀，徐道度子） | [《南史・張邵》][1355] | [JSON](q4c_ppp_p5h_AAA.json) |
| `AB` | 徐叔向（徐嗣伯父） | [《南史・張邵》][1355] | [JSON](q4c_ppp_p5h_AB.json) |
| `ABA` | 徐嗣伯（字叔紹，徐叔向子） | [《南史・張邵》][1355] | [JSON](q4c_ppp_p5h_ABA.json) |

</details>

<details><summary><code>q5s_4qc_41v</code> 元怡（扶風王）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 元怡（扶風王） | [《北史・景穆十二王下》][19] | [JSON](q5s_4qc_41v.json) |
| `A` | 元曄（北魏長廣王） | [《北史・景穆十二王下》][19] | [JSON](q5s_4qc_41v_A.json) |

</details>

<details><summary><code>q60_34y_1zh</code> 章（楚惠王）（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 章（楚惠王） | [《史記・楚世家》][1664] | [JSON](q60_34y_1zh.json) |
| `A` | 中（楚簡王） | [《史記・楚世家》][1664] | [JSON](q60_34y_1zh_A.json) |
| `AA` | 當（楚聲王） | [《史記・楚世家》][1664] | [JSON](q60_34y_1zh_AA.json) |
| `AAA` | 熊疑（楚悼王） | [《史記・范睢蔡澤列傳》][1703] | [JSON](q60_34y_1zh_AAA.json) |
| `AAAA` | 臧（楚肅王） | [《史記・楚世家》][1664] | [JSON](q60_34y_1zh_AAAA.json) |

</details>

<details><summary><code>q63_4br_3of</code> 江德隣（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 江德隣 | [《南史・荀伯玉　崔祖思　蘇侃　虞悰　胡諧之　虞玩之　劉休　江祏》][1380] | [JSON](q63_4br_3of.json) |
| `A` | 江祏 | [《南齊書・王晏 蕭諶 蕭坦之 江祏》][1064] | [JSON](q63_4br_3of_A.json) |
| `B` | 江祀 | [《南齊書・王晏 蕭諶 蕭坦之 江祏》][1064] | [JSON](q63_4br_3of_B.json) |

</details>

<details><summary><code>q69_35n_f3h</code> 公孫弘（平津侯主父列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 公孫弘 | [《史記・平津侯主父列傳》][1736] | [JSON](q69_35n_f3h.json) |
| `A` | 公孫度 | [《史記・平津侯主父列傳》][1736] | [JSON](q69_35n_f3h_A.json) |

</details>

<details><summary><code>q71_dto_v57</code> 秦宜禄（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 秦宜禄 | [《三國志・諸夏侯曹傳》][1461] | [JSON](q71_dto_v57.json) |
| `A` | 秦朗 | [《三國志・諸夏侯曹傳》][1461] | [JSON](q71_dto_v57_A.json) |

</details>

<details><summary><code>q7c_rp0_s04</code> 趙主父（楚篇懷王奔趙時）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 趙主父（楚篇懷王奔趙時） | [《史記・楚世家》][1664] | [JSON](q7c_rp0_s04.json) |
| `A` | 趙惠王（楚篇初立者） | [《史記・楚世家》][1664] | [JSON](q7c_rp0_s04_A.json) |

</details>

<details><summary><code>q7m_r8k_2vn</code> 王僧朗（45 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王僧朗 | [《南史・王誕　王華　王惠　王彧》][1311]、[《南史・范岫　傅昭　孔休源　江革　徐勉　許懋　殷鈞》][1410] | [JSON](q7m_r8k_2vn.json) |
| `A` | 王粹 | [《晉書・陸機 陸雲》][378] | [JSON](q7m_r8k_2vn_A.json) |
| `AA` | 王奐 | [《南齊書・王奐 從弟繢 張沖》][1115] | [JSON](q7m_r8k_2vn_AA.json) |
| `AAA` | 王琛 | [《南史・王誕　王華　王惠　王彧》][1297] | [JSON](q7m_r8k_2vn_AAA.json) |
| `AAAA` | 王翊 | [《王翊墓誌・節錄》][141] | [JSON](q7m_r8k_2vn_AAAA.json) |
| `AAAAA` | 王令媛 | [《王令媛墓誌・節錄》][139] | [JSON](q7m_r8k_2vn_AAAAA.json) |
| `AAB` | 王融（王奐長子） | [《南齊書・王奐 從弟繢 張沖》][1116]、[《南史・王誕　王華　王惠　王彧》][1297] | [JSON](q7m_r8k_2vn_AAB.json) |
| `AAC` | 王彪（王奐第三子） | [《南齊書・王奐 從弟繢 張沖》][1115] | [JSON](q7m_r8k_2vn_AAC.json) |
| `AAD` | 王爽（王彪弟） | [《南齊書・王奐 從弟繢 張沖》][1115]、[《南齊書・王奐 從弟繢 張沖》][1116]、[《南史・王誕　王華　王惠　王彧》][1297] | [JSON](q7m_r8k_2vn_AAD.json) |
| `AAE` | 王弼（王彪弟） | [《南齊書・王奐 從弟繢 張沖》][1115]、[《南齊書・王奐 從弟繢 張沖》][1116]、[《南史・王誕　王華　王惠　王彧》][1297] | [JSON](q7m_r8k_2vn_AAE.json) |
| `AAF` | 王秉（字文政） | [《魏書・王肅 宋弁》][2198] | [JSON](q7m_r8k_2vn_AAF.json) |
| `AAG` | 王奐女（殷叡妻） | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][836]、[《南史・王誕　王華　王惠　王彧》][1297] | [JSON](q7m_r8k_2vn_AAG.json) |
| `AAH` | 王肅〔北魏尚書令〕 | [《南齊書・魏虜》][1158] | [JSON](q7m_r8k_2vn_AAH.json) |
| `AB` | 王份 | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][813] | [JSON](q7m_r8k_2vn_AB.json) |
| `ABA` | 王琳 | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][813]、[《南史・王誕　王華　王惠　王彧》][1292]、[《南史・王誕　王華　王惠　王彧》][1293] | [JSON](q7m_r8k_2vn_ABA.json) |
| `ABAA` | 王銓 | [《南史・王誕　王華　王惠　王彧》][1292] | [JSON](q7m_r8k_2vn_ABAA.json) |
| `ABAAA` | 王溥（字伯淮） | [《南史・王誕　王華　王惠　王彧》][1292] | [JSON](q7m_r8k_2vn_ABAAA.json) |
| `ABAB` | 王錫 | [《南史・王誕　王華　王惠　王彧》][1307] | [JSON](q7m_r8k_2vn_ABAB.json) |
| `ABABA` | 王㳬 | [《周書・列傳第40 蕭詧》][2294] | [JSON](q7m_r8k_2vn_ABABA.json) |
| `ABABAA` | 王瓘 | [《周書・列傳第40 蕭詧》][2294] | [JSON](q7m_r8k_2vn_ABABAA.json) |
| `ABABB` | 王湜 | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][811]、[《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][813]、[《南史・王誕　王華　王惠　王彧》][1289]、[《南史・王誕　王華　王惠　王彧》][1307]、[《周書・列傳第40 蕭詧》][2294] | [JSON](q7m_r8k_2vn_ABABB.json) |
| `ABABBA` | 王懷 | [《周書・列傳第40 蕭詧》][2294] | [JSON](q7m_r8k_2vn_ABABBA.json) |
| `ABAC` | 王通 | [《陳書・列傳第十一: 王沖 王通 袁敬》][88] | [JSON](q7m_r8k_2vn_ABAC.json) |
| `ABAD` | 王質 | [《南史・王誕　王華　王惠　王彧》][1314] | [JSON](q7m_r8k_2vn_ABAD.json) |
| `ABAE` | 王固 | [《南史・王誕　王華　王惠　王彧》][1294] | [JSON](q7m_r8k_2vn_ABAE.json) |
| `ABAEA` | 王寬 | [《陳書・列傳第十五: 謝哲 蕭乾 謝嘏 張種 王固 孔奐 蕭允》][95]、[《南史・王誕　王華　王惠　王彧》][1294] | [JSON](q7m_r8k_2vn_ABAEA.json) |
| `ABAEB` | 陳廢帝王皇后（王固女，臨海王妃） | [《陳書・本紀第三: 世祖》][47]、[《陳書・本紀第四: 廢帝》][49]、[《陳書・皇后》][65]、[《陳書・皇后》][66]、[《南史・后妃下》][1201] | [JSON](q7m_r8k_2vn_ABAEB.json) |
| `ABAF` | 王僉（字公會） | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][813] | [JSON](q7m_r8k_2vn_ABAF.json) |
| `ABAFA` | 王氏（梁敬帝皇后、王僉女） | [《梁書・敬帝》][782]、[《南史・后妃下》][1204] | [JSON](q7m_r8k_2vn_ABAFA.json) |
| `ABAG` | 王勱（陳書字公濟、南史字公齊） | [《陳書・列傳第十一: 王沖 王通 袁敬》][86] | [JSON](q7m_r8k_2vn_ABAG.json) |
| `AC` | 王伷（王奐弟） | [《南齊書・王奐 從弟繢 張沖》][1116]、[《南史・王誕　王華　王惠　王彧》][1297] | [JSON](q7m_r8k_2vn_AC.json) |
| `ACA` | 王伷女（長沙王晃妃） | [《南齊書・王奐 從弟繢 張沖》][1116]、[《南史・王誕　王華　王惠　王彧》][1297] | [JSON](q7m_r8k_2vn_ACA.json) |
| `B` | 王貞風（明恭王皇后） | [《南史・后妃上》][1194]、[《南史・后妃上》][1195] | [JSON](q7m_r8k_2vn_B.json) |
| `C` | 王楷（王蘊父） | [《古今姓氏書辯證・卷十四》][153]、[《南史・王誕　王華　王惠　王彧》][1312] | [JSON](q7m_r8k_2vn_C.json) |
| `CA` | 王蘊〔宋元徽刺史〕 | [《南史・王誕　王華　王惠　王彧》][1312] | [JSON](q7m_r8k_2vn_CA.json) |
| `D` | 王彧姊（宋書載墓開，未名） | — | [JSON](q7m_r8k_2vn_D.json) |
| `E` | 王氏（王僧朗女，殷元素妻） | — | [JSON](q7m_r8k_2vn_E.json) |
| `F` | 王彧 | [《南史・王誕　王華　王惠　王彧》][1311] | [JSON](q7m_r8k_2vn_F.json) |
| `FA` | 王絢（字長素，王彧長子） | [《南史・王誕　王華　王惠　王彧》][1309] | [JSON](q7m_r8k_2vn_FA.json) |
| `FAA` | 王婼（王絢子） | [《宋書・謝莊 王景文》][2067] | [JSON](q7m_r8k_2vn_FAA.json) |
| `FB` | 王繢（字叔素，王彧子） | [《南史・王誕　王華　王惠　王彧》][1298] | [JSON](q7m_r8k_2vn_FB.json) |
| `FBA` | 王雋（王繢長子） | [《南史・王誕　王華　王惠　王彧》][1298] | [JSON](q7m_r8k_2vn_FBA.json) |
| `FBAA` | 王克（王雋子） | [《南史・王誕　王華　王惠　王彧》][1298] | [JSON](q7m_r8k_2vn_FBAA.json) |
| `FBB` | 王繢女（齊安陸王子敬妃） | [《南齊書・王奐 從弟繢 張沖》][1119]、[《南史・王誕　王華　王惠　王彧》][1298] | [JSON](q7m_r8k_2vn_FBB.json) |
| `FC` | 王約（王繢弟） | [《南史・王誕　王華　王惠　王彧》][1298] | [JSON](q7m_r8k_2vn_FC.json) |

</details>

<details><summary><code>q9f_cb5_6q3</code> 許昌〔句章、自稱陽明皇帝〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 許昌〔句章、自稱陽明皇帝〕 | [《三國志・孫破虜討逆傳》][1494] | [JSON](q9f_cb5_6q3.json) |
| `A` | 許韶〔許昌子〕 | [《三國志・孫破虜討逆傳》][1494] | [JSON](q9f_cb5_6q3_A.json) |

</details>

<details><summary><code>qaa_0pb_mq5</code> 張孟成（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張孟成 | [《新唐書・宰相世系二下》][2220] | [JSON](qaa_0pb_mq5.json) |
| `A` | 張平〔魏漁陽郡守〕 | [《新唐書・宰相世系二下》][2220] | [JSON](qaa_0pb_mq5_A.json) |
| `AA` | 張華 | [《晉書・陸機 陸雲》][380]、[《晉書・忠義》][643] | [JSON](qaa_0pb_mq5_AA.json) |
| `AAA` | 張禕（張華子，字彥仲） | [《晉書・衞瓘 張華》][324] | [JSON](qaa_0pb_mq5_AAA.json) |
| `AAAA` | 張輿（字公安） | [《晉書・衞瓘 張華》][324] | [JSON](qaa_0pb_mq5_AAAA.json) |
| `AAB` | 張韙（張華子） | [《晉書・衞瓘 張華》][324] | [JSON](qaa_0pb_mq5_AAB.json) |

</details>

<details><summary><code>qdt_1oy_jci</code> 杵臼（陳宣公）（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 杵臼（陳宣公） | [《史記・陳杞世家》][1660] | [JSON](qdt_1oy_jci.json) |
| `A` | 款（陳穆公） | [《史記・陳杞世家》][1660] | [JSON](qdt_1oy_jci_A.json) |
| `AA` | 朔（陳共公） | [《史記・陳杞世家》][1660] | [JSON](qdt_1oy_jci_AA.json) |
| `AAA` | 平國（陳靈公） | [《史記・陳杞世家》][1660] | [JSON](qdt_1oy_jci_AAA.json) |
| `AAAA` | 午（陳成公） | [《史記・陳杞世家》][1660] | [JSON](qdt_1oy_jci_AAAA.json) |
| `AAAAA` | 哀公（陳君） | [《史記・陳杞世家》][1660] | [JSON](qdt_1oy_jci_AAAAA.json) |
| `B` | 御寇（陳宣公太子） | [《史記・陳杞世家》][1660] | [JSON](qdt_1oy_jci_B.json) |

</details>

<details><summary><code>qfe_gev_wl7</code> 馮該（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 馮該 | [《晉書・叛臣二》][673] | [JSON](qfe_gev_wl7.json) |
| `A` | 山靖〔馮該子〕 | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1914]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1913] | [JSON](qfe_gev_wl7_A.json) |

</details>

<details><summary><code>qfk_09j_fhe</code> 胡綜（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 胡綜 | [《三國志・是儀胡綜傳》][1621] | [JSON](qfk_09j_fhe.json) |
| `A` | 胡沖 | [《三國志・是儀胡綜傳》][1621] | [JSON](qfk_09j_fhe_A.json) |

</details>

<details><summary><code>qg7_n12_fne</code> 審食其（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 審食其 | [《史記・酈生陸賈列傳》][1721] | [JSON](qg7_n12_fne.json) |
| `*A` | 審卿 | [《史記・淮南衡山列傳》][1742] | [JSON](qg7_n12_fne_%2AA.json) |

</details>

<details><summary><code>qg9_1fj_csb</code> 愛新覺羅錫春（禮親王）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 愛新覺羅錫春（禮親王） | [《清史稿・卷216》][1444] | [JSON](qg9_1fj_csb.json) |
| `A` | 愛新覺羅全齡（禮親王） | [《清史稿・卷216》][1444]、[《清史稿》卷162（宗支表格選錄）][2348] | [JSON](qg9_1fj_csb_A.json) |
| `AA` | 愛新覺羅世鐸（禮親王） | [《清史稿・卷24》][1438]、[《清史稿・卷216》][1444]、[《清史稿》卷162（宗支表格選錄）][2348] | [JSON](qg9_1fj_csb_AA.json) |
| `AAA` | 愛新覺羅誠厚（禮親王） | [《清史稿・卷216》][1444] | [JSON](qg9_1fj_csb_AAA.json) |

</details>

<details><summary><code>qh8_95j_eh2</code> 獻舞（蔡哀侯）（10 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 獻舞（蔡哀侯） | [《史記・管蔡世家》][1659] | [JSON](qh8_95j_eh2.json) |
| `A` | 肸（蔡繆侯） | [《史記・管蔡世家》][1659] | [JSON](qh8_95j_eh2_A.json) |
| `AA` | 果（蔡莊侯） | [《史記・管蔡世家》][1659] | [JSON](qh8_95j_eh2_AA.json) |
| `AAA` | 申（蔡文侯） | [《史記・管蔡世家》][1659] | [JSON](qh8_95j_eh2_AAA.json) |
| `AAAA` | 固（蔡景侯） | [《史記・管蔡世家》][1659] | [JSON](qh8_95j_eh2_AAAA.json) |
| `AAAAA` | 般（蔡靈侯） | [《史記・管蔡世家》][1659] | [JSON](qh8_95j_eh2_AAAAA.json) |
| `AAAAAA` | 友（蔡隱太子） | [《史記・管蔡世家》][1659] | [JSON](qh8_95j_eh2_AAAAAA.json) |
| `AAAAAAA` | 東國（蔡悼侯） | [《史記・管蔡世家》][1659] | [JSON](qh8_95j_eh2_AAAAAAA.json) |
| `AAAAB` | 廬（蔡平侯） | [《史記・管蔡世家》][1659] | [JSON](qh8_95j_eh2_AAAAB.json) |
| `AAAABA` | 平侯子（被東國攻者未名） | [《史記・管蔡世家》][1659] | [JSON](qh8_95j_eh2_AAAABA.json) |

</details>

<details><summary><code>qhp_lk5_t1e</code> 李延年父（未名）（佞幸列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李延年父（未名） | [《史記・佞幸列傳》][1749] | [JSON](qhp_lk5_t1e.json) |
| `A` | 李延年 | [《史記・佞幸列傳》][1749] | [JSON](qhp_lk5_t1e_A.json) |

</details>

<details><summary><code>qid_wbb_2pi</code> 孔景偉（孔範曾祖）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孔景偉（孔範曾祖） | [《南史・恩倖》][1418] | [JSON](qid_wbb_2pi.json) |
| `A` | 孔滔（孔範祖） | [《南史・恩倖》][1418] | [JSON](qid_wbb_2pi_A.json) |
| `AA` | 孔岱（孔範父） | [《南史・恩倖》][1418] | [JSON](qid_wbb_2pi_AA.json) |
| `AAA` | 孔範（字法言） | [《南史・恩倖》][1418] | [JSON](qid_wbb_2pi_AAA.json) |

</details>

<details><summary><code>qil_wym_gc2</code> 歐陽景達（歐陽頠祖）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 歐陽景達（歐陽頠祖） | [《陳書・列傳第三: 侯瑱 歐陽頠 吳明徹 裴子烈》][73] | [JSON](qil_wym_gc2.json) |
| `A` | 歐陽僧寶（歐陽頠父） | [《陳書・列傳第三: 侯瑱 歐陽頠 吳明徹 裴子烈》][73] | [JSON](qil_wym_gc2_A.json) |
| `AA` | 歐陽頠（字靖世） | [《陳書・列傳第三: 侯瑱 歐陽頠 吳明徹 裴子烈》][73]、[《陳書・列傳第十一: 王沖 王通 袁敬》][89] | [JSON](qil_wym_gc2_AA.json) |
| `AAA` | 歐陽紇（歐陽頠子，字奉聖） | [《陳書・列傳第十一: 王沖 王通 袁敬》][89] | [JSON](qil_wym_gc2_AAA.json) |

</details>

<details><summary><code>qjs_3hl_6ck</code> 公子發（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 公子發 | [《春秋左傳注疏・卷三十》][2332] | [JSON](qjs_3hl_6ck.json) |
| `A` | 子産 | [《史記・鄭世家》][1666] | [JSON](qjs_3hl_6ck_A.json) |

</details>

<details><summary><code>qk9_ejk_fnc</code> 洩父（9 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 洩父 | [《史記・周本紀》][1645] | [JSON](qk9_ejk_fnc.json) |
| `A` | 桓王 | [《史記・周本紀》][1645] | [JSON](qk9_ejk_fnc_A.json) |
| `AA` | 莊王 | [《史記・周本紀》][1645] | [JSON](qk9_ejk_fnc_AA.json) |
| `AAA` | 胡〔張昭論所稱周莊王子〕 | [《三國志・張顧諸葛步傳》][1546] | [JSON](qk9_ejk_fnc_AAA.json) |
| `AAB` | 釐王 | [《史記・周本紀》][1645] | [JSON](qk9_ejk_fnc_AAB.json) |
| `AABA` | 惠王 | [《史記・周本紀》][1645] | [JSON](qk9_ejk_fnc_AABA.json) |
| `AABAA` | 襄王 | [《史記・周本紀》][1645] | [JSON](qk9_ejk_fnc_AABAA.json) |
| `AABAAA` | 頃王 | [《史記・周本紀》][1645] | [JSON](qk9_ejk_fnc_AABAAA.json) |
| `AABAAAA` | 匡王 | [《史記・周本紀》][1645] | [JSON](qk9_ejk_fnc_AABAAAA.json) |

</details>

<details><summary><code>qkm_hps_nmk</code> 劉爽（劉秀之祖）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉爽（劉秀之祖） | [《宋書・劉秀之 顧琛 顧覬之》][2063] | [JSON](qkm_hps_nmk.json) |
| `A` | 劉仲道（劉秀之父） | [《宋書・劉秀之 顧琛 顧覬之》][2063] | [JSON](qkm_hps_nmk_A.json) |
| `AA` | 劉秀之（字道寶） | [《宋書・劉秀之 顧琛 顧覬之》][2063] | [JSON](qkm_hps_nmk_AA.json) |

</details>

<details><summary><code>qok_ik2_99j</code> 壽（齊悼惠王世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 壽 | [《史記・齊悼惠王世家》][1676] | [JSON](qok_ik2_99j.json) |
| `A` | 次景 | [《史記・齊悼惠王世家》][1676] | [JSON](qok_ik2_99j_A.json) |

</details>

<details><summary><code>qpj_a5j_hdv</code> 愛新覺羅載灃（清醇親王）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 愛新覺羅載灃（清醇親王） | [《清史稿・卷25》][1441]、[《清史稿・卷221》][1451] | [JSON](qpj_a5j_hdv.json) |
| `A` | 愛新覺羅溥儀（清皇帝） | [《清史稿・卷25》][1441] | [JSON](qpj_a5j_hdv_A.json) |

</details>

<details><summary><code>qpk_4pt_y6r</code> 晉康帝（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 晉康帝 | [《晉書・庾亮》][601] | [JSON](qpk_4pt_y6r.json) |
| `A` | 晉穆帝 | [《晉書・后妃下》][310] | [JSON](qpk_4pt_y6r_A.json) |

</details>

<details><summary><code>qsd_v11_ya1</code> 宏（王懿祖）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 宏（王懿祖） | [《南史・王懿　到彥之　垣護之　張興世》][1340]、[《宋書・趙倫之 王懿 張邵》][1892]、[《宋書・趙倫之 王懿 張邵》][1891] | [JSON](qsd_v11_ya1.json) |
| `A` | 苖（王懿父） | [《南史・王懿　到彥之　垣護之　張興世》][1340]、[《宋書・趙倫之 王懿 張邵》][1892]、[《宋書・趙倫之 王懿 張邵》][1891] | [JSON](qsd_v11_ya1_A.json) |
| `AA` | 王仲徳〔劉義隆鎮北將軍〕 | [《宋書・趙倫之 王懿 張邵》][1892]、[《宋書・趙倫之 王懿 張邵》][1891] | [JSON](qsd_v11_ya1_AA.json) |
| `AAA` | 正脩（王懿子） | [《南史・王懿　到彥之　垣護之　張興世》][1339]、[《宋書・趙倫之 王懿 張邵》][1892]、[《宋書・趙倫之 王懿 張邵》][1891] | [JSON](qsd_v11_ya1_AAA.json) |

</details>

<details><summary><code>qvt_eq1_lcf</code> 蕭道賜（57 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蕭道賜 | [《梁書・武帝上》][766] | [JSON](qvt_eq1_lcf.json) |
| `A` | 蕭順之 | [《資治通鑑・齊紀三》][2314] | [JSON](qvt_eq1_lcf_A.json) |
| `AA` | 蕭恢 | [《梁書・太祖五王》][825] | [JSON](qvt_eq1_lcf_AA.json) |
| `AAA` | 蕭循（宜豐侯） | [《陳書・列傳第十一: 王沖 王通 袁敬》][86]、[《南史・王誕　王華　王惠　王彧》][1302]、[《資治通鑑・梁紀二十》][2323] | [JSON](qvt_eq1_lcf_AAA.json) |
| `AAB` | 蕭範（字世儀，鄱陽王） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][842] | [JSON](qvt_eq1_lcf_AAB.json) |
| `AABA` | 蕭嗣（字長胤） | [《梁書・太祖五王》][826]、[《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][842]、[《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][885] | [JSON](qvt_eq1_lcf_AABA.json) |
| `AB` | 蕭令嫕（義興昭長公主） | [《南史・王誕　王華　王惠　王彧》][1292] | [JSON](qvt_eq1_lcf_AB.json) |
| `AC` | 蕭懿（長沙宣武王） | [《南齊書・魏虜》][1158] | [JSON](qvt_eq1_lcf_AC.json) |
| `ACA` | 蕭淵明（梁貞陽侯，長沙宣武王懿子） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][848] | [JSON](qvt_eq1_lcf_ACA.json) |
| `AD` | 蕭敷（永陽昭王） | [《梁書・皇后》][790]、[《南史・后妃下》][1212]、[《南史・后妃下》][1214] | [JSON](qvt_eq1_lcf_AD.json) |
| `AE` | 蕭暢（衡陽宣王） | [《南齊書・宗室》][1088] | [JSON](qvt_eq1_lcf_AE.json) |
| `AF` | 蕭偉（南平元襄王） | [《梁書・太祖五王》][823] | [JSON](qvt_eq1_lcf_AF.json) |
| `AG` | 新安公主〔梁武帝妹〕 | [《陳書・列傳第十一: 王沖 王通 袁敬》][83]、[《陳書・列傳第十一: 王沖 王通 袁敬》][90] | [JSON](qvt_eq1_lcf_AG.json) |
| `AH` | 始興王憺 | [《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1334]、[《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1319] | [JSON](qvt_eq1_lcf_AH.json) |
| `AHA` | 繁昌主 | [《梁書・王瞻 王志 王峻 王暕 子訓 王泰 王份 孫鍚 僉 張充 柳惲 蔡撙 江蒨》][815]、[《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1334]、[《南史・王裕之　王鎮之　王韶之　王悅之　王准之》][1319] | [JSON](qvt_eq1_lcf_AHA.json) |
| `AI` | 梁武帝衍 | [《梁書・謝朏 弟子覽》][799] | [JSON](qvt_eq1_lcf_AI.json) |
| `AIA` | 蕭玉姚 | [《梁書・皇后》][787]、[《梁書・皇后》][788]、[《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][838]、[《南史・后妃下》][1210] | [JSON](qvt_eq1_lcf_AIA.json) |
| `AIB` | 蕭玉婉 | [《梁書・皇后》][787]、[《梁書・皇后》][788]、[《南史・后妃下》][1210] | [JSON](qvt_eq1_lcf_AIB.json) |
| `AIC` | 蕭績（字世謹） | [《梁書・高祖三王》][856] | [JSON](qvt_eq1_lcf_AIC.json) |
| `AICA` | 蕭會理（字長才，南康王績子） | [《梁書・高祖三王》][853] | [JSON](qvt_eq1_lcf_AICA.json) |
| `AICB` | 蕭通理（字仲宣，祁陽侯） | [《梁書・高祖三王》][853] | [JSON](qvt_eq1_lcf_AICB.json) |
| `AICC` | 蕭乂理（字季英，安樂侯） | [《梁書・高祖三王》][862] | [JSON](qvt_eq1_lcf_AICC.json) |
| `AID` | 蕭紀（武陵王） | [《梁書・高祖三王》][852]、[《梁書・豫章王綜 武陵王紀 臨賀王正德 河東王譽》][903] | [JSON](qvt_eq1_lcf_AID.json) |
| `AIE` | 蕭玉志（梁安吉公主，王實妻） | [《南史・王誕　王華　王惠　王彧》][1310] | [JSON](qvt_eq1_lcf_AIE.json) |
| `AIF` | 梁永嘉公主（王銓妻） | [《南史・王誕　王華　王惠　王彧》][1292]、[《文獻通考・卷二百五十八》][2207] | [JSON](qvt_eq1_lcf_AIF.json) |
| `AIG` | 蕭續（梁廬陵威王） | [《梁書・高祖三王》][861] | [JSON](qvt_eq1_lcf_AIG.json) |
| `AIGA` | 蕭安（梁書所載蕭續長子） | [《梁書・高祖三王》][861] | [JSON](qvt_eq1_lcf_AIGA.json) |
| `AIH` | 蕭玉嬛（梁永康公主） | [《梁書・皇后》][788]、[《南史・后妃下》][1210] | [JSON](qvt_eq1_lcf_AIH.json) |
| `AII` | 長城公主（梁武帝女、柳偃妻） | [《陳書・皇后》][62] | [JSON](qvt_eq1_lcf_AII.json) |
| `AIJ` | 蕭統 | [《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][833]、[《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][835] | [JSON](qvt_eq1_lcf_AIJ.json) |
| `AIJA` | 蕭譽（梁河東王） | [《陳書・列傳第十一: 王沖 王通 袁敬》][86]、[《梁書・高祖三王》][860] | [JSON](qvt_eq1_lcf_AIJA.json) |
| `AIJB` | 蕭詧（字理孫，梁昭明太子統第三子） | [《周書・列傳第40 蕭詧》][2293] | [JSON](qvt_eq1_lcf_AIJB.json) |
| `AIJBA` | 蕭巋（字仁遠，後梁明帝） | [《周書・列傳第40 蕭詧》][2293] | [JSON](qvt_eq1_lcf_AIJBA.json) |
| `AIJBAA` | 蕭瓛（字欽文，後梁義興王） | [《周書・列傳第40 蕭詧》][2292] | [JSON](qvt_eq1_lcf_AIJBAA.json) |
| `AIJBAB` | 蕭氏（隋皇后） | [《北史・隋宗室諸王》][40]、[《隋書・后妃》][2113]、[《隋書・后妃》][2114] | [JSON](qvt_eq1_lcf_AIJBAB.json) |
| `AIJBAZ` | 蕭瑀〔宋國公〕 | [《舊唐書・列傳第十三: 封倫 蕭瑀 裴矩 宇文士及》][718] | [JSON](qvt_eq1_lcf_AIJBAZ.json) |
| `AIJBAZA` | 蕭銳 | [《舊唐書・列傳第十三: 封倫 蕭瑀 裴矩 宇文士及》][718]、[《唐會要・卷六　公主》][2175]、[《新唐書・諸帝公主》][2226] | [JSON](qvt_eq1_lcf_AIJBAZA.json) |
| `AIJBB` | 蕭巖（字義遠，後梁安平王） | [《周書・列傳第40 蕭詧》][2293] | [JSON](qvt_eq1_lcf_AIJBB.json) |
| `AIK` | 邵陵王綸 | [《梁書・高祖三王》][860] | [JSON](qvt_eq1_lcf_AIK.json) |
| `AIKA` | 蕭堅（字長白，邵陵王綸長子） | [《南史・梁武帝諸子》][1394] | [JSON](qvt_eq1_lcf_AIKA.json) |
| `AIKB` | 蕭確（字仲正，永安侯） | [《梁書・高祖三王》][859] | [JSON](qvt_eq1_lcf_AIKB.json) |
| `AIKC` | 蕭躓（大寶元年隨邵陵王綸出走） | [《資治通鑑・梁紀十九》][2321] | [JSON](qvt_eq1_lcf_AIKC.json) |
| `AIL` | 蕭繹（梁元帝） | [《梁書・元帝》][777]、[《梁書・敬帝》][781] | [JSON](qvt_eq1_lcf_AIL.json) |
| `AIM` | 蕭綱 | [《南史・張弘策　庾域　鄭紹叔　呂僧珍　樂藹》][1400] | [JSON](qvt_eq1_lcf_AIM.json) |
| `AIMA` | 蕭大器（宣城王，哀太子） | [《梁書・昭明太子 哀太子 愍懷太子》][792] | [JSON](qvt_eq1_lcf_AIMA.json) |
| `AIMB` | 梁余姚公主（王溥妻） | [《南史・王誕　王華　王惠　王彧》][1292]、[《文獻通考・卷二百五十八》][2207] | [JSON](qvt_eq1_lcf_AIMB.json) |
| `AIMC` | 蕭大連（梁南郡王，字仁靖） | [《梁書・太宗十一王 世祖二子》][890] | [JSON](qvt_eq1_lcf_AIMC.json) |
| `AIMD` | 蕭妙䂮（梁長山公主，南史作妙挈） | [《梁書・皇后》][786]、[《南史・后妃下》][1209] | [JSON](qvt_eq1_lcf_AIMD.json) |
| `AIME` | 蕭大心（梁尋陽王，初封當陽公） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][842] | [JSON](qvt_eq1_lcf_AIME.json) |
| `AIMF` | 海鹽公主〔梁簡文帝第九女〕 | [《南史・張弘策　庾域　鄭紹叔　呂僧珍　樂藹》][1400] | [JSON](qvt_eq1_lcf_AIMF.json) |
| `AIMG` | 安陽公主〔梁簡文帝第十一女〕 | [《梁書・張緬 弟纘 綰》][870]、[《南史・張弘策　庾域　鄭紹叔　呂僧珍　樂藹》][1400] | [JSON](qvt_eq1_lcf_AIMG.json) |
| `AIN` | 湘東王繹 | [《梁書・高祖三王》][860] | [JSON](qvt_eq1_lcf_AIN.json) |
| `AINA` | 蕭方等（忠壯世子，字實相） | [《梁書・太宗十一王 世祖二子》][892] | [JSON](qvt_eq1_lcf_AINA.json) |
| `AINB` | 蕭含貞（益昌公主） | [《梁書・皇后》][789]、[《南史・后妃下》][1211] | [JSON](qvt_eq1_lcf_AINB.json) |
| `AINC` | 蕭方諸（貞惠世子，字智相） | [《梁書・太宗十一王 世祖二子》][892] | [JSON](qvt_eq1_lcf_AINC.json) |
| `AIND` | 蕭方矩（改名元良，愍懷太子） | [《陳書・列傳第十一: 王沖 王通 袁敬》][83] | [JSON](qvt_eq1_lcf_AIND.json) |
| `AIO` | 富陽公主〔梁武帝第四女〕 | [《南史・張弘策　庾域　鄭紹叔　呂僧珍　樂藹》][1400] | [JSON](qvt_eq1_lcf_AIO.json) |

</details>

<details><summary><code>qwt_zhw_3ki</code> 李昞（唐世祖）（128 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李昞（唐世祖） | [《越王李貞墓誌・節錄》][133]、[《舊唐書・本紀第一: 高祖》][685]、[《新唐書・高祖》][2213] | [JSON](qwt_zhw_3ki.json) |
| `A` | 李淵（唐高祖） | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][719]、[《唐會要・卷六　公主》][2175] | [JSON](qwt_zhw_3ki_A.json) |
| `AA` | 李建成〔隱太子〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][719] | [JSON](qwt_zhw_3ki_AA.json) |
| `AAA` | 李承宗〔太原王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][719] | [JSON](qwt_zhw_3ki_AAA.json) |
| `AAB` | 李承道〔安陸王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][719] | [JSON](qwt_zhw_3ki_AAB.json) |
| `AAC` | 李承德〔河東王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][719] | [JSON](qwt_zhw_3ki_AAC.json) |
| `AAD` | 李承訓〔武安王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][719] | [JSON](qwt_zhw_3ki_AAD.json) |
| `AAE` | 李承明〔汝南王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][719] | [JSON](qwt_zhw_3ki_AAE.json) |
| `AAF` | 李承義〔鉅鹿王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][719] | [JSON](qwt_zhw_3ki_AAF.json) |
| `AAG` | 李婉順 | [《大唐故秘書少監劉府君墓志銘並序・節錄》][131] | [JSON](qwt_zhw_3ki_AAG.json) |
| `AB` | 李玄霸〔衛王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][719] | [JSON](qwt_zhw_3ki_AB.json) |
| `AC` | 李元吉〔巢王〕 | [《文安縣主墓誌・節錄》][142]、[《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][719] | [JSON](qwt_zhw_3ki_AC.json) |
| `ACA` | 李氏〔文安縣主〕 | [《文安縣主墓誌・節錄》][142] | [JSON](qwt_zhw_3ki_ACA.json) |
| `AD` | 李智雲〔楚王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][719] | [JSON](qwt_zhw_3ki_AD.json) |
| `AE` | 李元亨〔酆王〕 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][716]、[《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][719] | [JSON](qwt_zhw_3ki_AE.json) |
| `AF` | 李元景〔荊王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][719] | [JSON](qwt_zhw_3ki_AF.json) |
| `AG` | 李元昌〔漢王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][719] | [JSON](qwt_zhw_3ki_AG.json) |
| `AH` | 李元嘉〔韓王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][719] | [JSON](qwt_zhw_3ki_AH.json) |
| `AI` | 李靈夔〔魯王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][719] | [JSON](qwt_zhw_3ki_AI.json) |
| `AJ` | 李元裕〔鄧王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][719] | [JSON](qwt_zhw_3ki_AJ.json) |
| `AK` | 李元祥〔江王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][719] | [JSON](qwt_zhw_3ki_AK.json) |
| `AL` | 李元名〔舒王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][719] | [JSON](qwt_zhw_3ki_AL.json) |
| `AM` | 李元禮〔徐王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][719] | [JSON](qwt_zhw_3ki_AM.json) |
| `AN` | 李元慶〔道王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][719] | [JSON](qwt_zhw_3ki_AN.json) |
| `AO` | 李鳳〔虢王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][719] | [JSON](qwt_zhw_3ki_AO.json) |
| `AP` | 李元軌〔霍王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][719] | [JSON](qwt_zhw_3ki_AP.json) |
| `AQ` | 李元懿〔鄭王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][719] | [JSON](qwt_zhw_3ki_AQ.json) |
| `AR` | 李元嬰〔滕王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][719] | [JSON](qwt_zhw_3ki_AR.json) |
| `AS` | 李元則〔彭王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][719] | [JSON](qwt_zhw_3ki_AS.json) |
| `AT` | 李元曉〔密王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][719] | [JSON](qwt_zhw_3ki_AT.json) |
| `AU` | 李元方〔周王〕 | [《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][719] | [JSON](qwt_zhw_3ki_AU.json) |
| `AV` | 李氏〔長沙公主，高祖女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_AV.json) |
| `AW` | 李氏〔襄陽公主，高祖女〕 | [《竇誕墓誌・節錄》][123]、[《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][716]、[《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_AW.json) |
| `AX` | 李氏〔平陽昭公主，高祖女〕 | [《舊唐書・列傳第八: 唐儉 長孫順德 劉弘基 殷嶠 劉政會 柴紹 武士彠》][713]、[《唐會要・卷六　公主》][2175]、[《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_AX.json) |
| `AY` | 李氏〔高密公主，高祖女〕 | [《邳國夫人段氏墓誌・節錄》][125] | [JSON](qwt_zhw_3ki_AY.json) |
| `AZ` | 李氏〔長廣公主，高祖女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_AZ.json) |
| `AΓ` | 李氏〔萬春公主，高祖女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%CE%93.json) |
| `AΔ` | 李氏〔房陵公主，高祖女〕 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][716]、[《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%CE%94.json) |
| `AΘ` | 李氏〔九江公主，高祖女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%CE%98.json) |
| `AΛ` | 李氏〔廬陵公主，高祖女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%CE%9B.json) |
| `AΞ` | 李氏〔南昌公主，高祖女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%CE%9E.json) |
| `AΠ` | 李氏〔安平公主，高祖女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%CE%A0.json) |
| `AΣ` | 李氏〔淮南公主，高祖女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%CE%A3.json) |
| `AΦ` | 李氏〔真定公主，高祖女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%CE%A6.json) |
| `AΨ` | 李氏〔衡陽公主，高祖女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%CE%A8.json) |
| `AΩ` | 李氏〔丹陽公主，高祖女〕 | [《舊唐書・列傳第十九: 侯君集 張亮 薛萬徹》][728]、[《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%CE%A9.json) |
| `AБ` | 李氏〔臨海公主，高祖女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%91.json) |
| `AД` | 李氏〔館陶公主，高祖女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%94.json) |
| `AЖ` | 李氏〔安定公主，高祖女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%96.json) |
| `AЗ` | 李氏〔常樂公主，高祖女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%97.json) |
| `AИ` | 李世民（唐太宗） | [《長樂公主墓誌・節錄》][120]、[《邳國夫人段氏墓誌・節錄》][125]、[《越王李貞墓誌・節錄》][133]、[《汝南公主墓誌・節錄》][134]、[《大唐永泰公主誌・全文》][148]、[《舊唐書・本紀第二: 太宗上》][686]、[《舊唐書・本紀第三: 太宗下》][689]、[《舊唐書・本紀第四: 高宗上》][690]、[《舊唐書・后妃上》][710]、[《舊唐書・列傳第十四: 高祖二十二子 隱太子建成 衛王玄霸 巢王元吉 楚王智雲 荊王元景 漢王元昌 酆王元亨 周王元方 徐王元禮 韓王元嘉 彭王元則 鄭王元懿 霍王元軌 虢王鳳道王元慶 鄧王元裕 舒王元名 魯王靈夔 江王元祥 密王元曉 滕王元嬰》][719]、[《舊唐書・列傳第二十六: 太宗諸子》][741]、[《唐會要・卷六　公主》][2175]、[《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%98.json) |
| `AИA` | 李承乾〔恆山王〕 | [《舊唐書・列傳第二十六: 太宗諸子》][741] | [JSON](qwt_zhw_3ki_A%D0%98A.json) |
| `AИB` | 李泰〔濮王〕 | [《舊唐書・列傳第二十六: 太宗諸子》][741] | [JSON](qwt_zhw_3ki_A%D0%98B.json) |
| `AИC` | 李恪〔吳王〕 | [《舊唐書・列傳第二十六: 太宗諸子》][741] | [JSON](qwt_zhw_3ki_A%D0%98C.json) |
| `AИD` | 李愔〔蜀王〕 | [《舊唐書・列傳第二十六: 太宗諸子》][741] | [JSON](qwt_zhw_3ki_A%D0%98D.json) |
| `AИE` | 李祐〔庶人〕 | [《舊唐書・列傳第二十六: 太宗諸子》][741] | [JSON](qwt_zhw_3ki_A%D0%98E.json) |
| `AИF` | 李貞〔越王〕 | [《越王李貞墓誌・節錄》][133]、[《舊唐書・列傳第二十六: 太宗諸子》][741] | [JSON](qwt_zhw_3ki_A%D0%98F.json) |
| `AИG` | 李囂〔江王〕 | [《舊唐書・列傳第二十六: 太宗諸子》][741] | [JSON](qwt_zhw_3ki_A%D0%98G.json) |
| `AИH` | 李慎〔紀王〕 | [《舊唐書・列傳第二十六: 太宗諸子》][741] | [JSON](qwt_zhw_3ki_A%D0%98H.json) |
| `AИI` | 李福〔趙王〕 | [《舊唐書・列傳第二十六: 太宗諸子》][741] | [JSON](qwt_zhw_3ki_A%D0%98I.json) |
| `AИJ` | 李明〔曹王〕 | [《舊唐書・列傳第二十六: 太宗諸子》][741] | [JSON](qwt_zhw_3ki_A%D0%98J.json) |
| `AИK` | 李惲〔蔣王〕 | [《舊唐書・列傳第二十六: 太宗諸子》][741] | [JSON](qwt_zhw_3ki_A%D0%98K.json) |
| `AИL` | 李寬〔楚王〕 | [《舊唐書・列傳第二十六: 太宗諸子》][741] | [JSON](qwt_zhw_3ki_A%D0%98L.json) |
| `AИM` | 李簡〔代王〕 | [《舊唐書・列傳第二十六: 太宗諸子》][741] | [JSON](qwt_zhw_3ki_A%D0%98M.json) |
| `AИN` | 李氏〔襄城公主，太宗女〕 | [《舊唐書・列傳第十三: 封倫 蕭瑀 裴矩 宇文士及》][718]、[《唐會要・卷六　公主》][2175]、[《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%98N.json) |
| `AИO` | 李氏〔汝南公主，太宗女〕 | [《汝南公主墓誌・節錄》][134]、[《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%98O.json) |
| `AИP` | 李氏〔南平公主，太宗女〕 | [《舊唐書・列傳第二十: 王珪 戴冑 岑文本 杜正倫》][730]、[《唐會要・卷六　公主》][2175]、[《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%98P.json) |
| `AИQ` | 李氏〔遂安公主，太宗女〕 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][716]、[《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%98Q.json) |
| `AИR` | 李氏〔長樂公主，太宗女〕 | [《長樂公主墓誌・節錄》][120] | [JSON](qwt_zhw_3ki_A%D0%98R.json) |
| `AИS` | 李氏〔豫章公主，太宗女〕 | [《舊唐書・列傳第八: 唐儉 長孫順德 劉弘基 殷嶠 劉政會 柴紹 武士彠》][714]、[《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%98S.json) |
| `AИT` | 李氏〔巴陵公主，太宗女〕 | [《舊唐書・列傳第八: 唐儉 長孫順德 劉弘基 殷嶠 劉政會 柴紹 武士彠》][713]、[《新唐書・諸帝公主》][2226]、[《資治通鑑・唐紀十五》][2325] | [JSON](qwt_zhw_3ki_A%D0%98T.json) |
| `AИU` | 李氏〔普安公主，太宗女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%98U.json) |
| `AИV` | 李氏〔東陽公主，太宗女〕 | [《舊唐書・列傳第十五: 高士廉 長孫無忌》][720]、[《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%98V.json) |
| `AИW` | 李氏〔臨川公主，太宗女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%98W.json) |
| `AИX` | 李敬〔清河公主，太宗女〕 | [《舊唐書・列傳第十八: 尉遲敬德 秦叔寶 程知節 段志玄 張公謹》][726]、[《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%98X.json) |
| `AИY` | 李淑〔蘭陵公主，太宗女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%98Y.json) |
| `AИZ` | 李氏〔晉安公主，太宗女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%98Z.json) |
| `AИΓ` | 李氏〔安康公主，太宗女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%98%CE%93.json) |
| `AИΔ` | 李氏〔新興公主，太宗女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%98%CE%94.json) |
| `AИΘ` | 李氏〔城陽公主，太宗女〕 | [《薛崇簡墓誌・節錄》][145]、[《薛崇允墓誌・節錄》][146]、[《舊唐書・列傳第十六: 房玄齡 杜如晦》][723]、[《新唐書・諸帝公主》][2226]、[《新唐書・房玄齡　杜如晦》][2233] | [JSON](qwt_zhw_3ki_A%D0%98%CE%98.json) |
| `AИΛ` | 李氏〔高陽公主，太宗女〕 | [《舊唐書・列傳第十六: 房玄齡 杜如晦》][723]、[《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%98%CE%9B.json) |
| `AИΞ` | 李氏〔金山公主，太宗女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%98%CE%9E.json) |
| `AИΠ` | 李氏〔晉陽公主，太宗女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A0.json) |
| `AИΣ` | 李氏〔常山公主，太宗女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A3.json) |
| `AИΦ` | 李氏〔新城公主，太宗女〕 | [《新唐書・諸帝公主》][2226]、[《新唐書・長孫無忌　褚遂良　韓瑗　來濟　李義琰　上官儀》][2239] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A6.json) |
| `AИΨ` | 李治（唐高宗） | [《舊唐書・本紀第七: 中宗 睿宗》][694] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8.json) |
| `AИΨA` | 李賢〔章懷太子〕 | [《舊唐書・列傳第三十六: 高宗中宗諸子》][755] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8A.json) |
| `AИΨB` | 李忠〔燕王〕 | [《舊唐書・列傳第三十六: 高宗中宗諸子》][755] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8B.json) |
| `AИΨC` | 李孝〔原王〕 | [《舊唐書・列傳第三十六: 高宗中宗諸子》][755] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8C.json) |
| `AИΨD` | 李上金〔澤王〕 | [《舊唐書・列傳第三十六: 高宗中宗諸子》][755] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8D.json) |
| `AИΨE` | 李素節〔許王〕 | [《舊唐書・列傳第三十六: 高宗中宗諸子》][755] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8E.json) |
| `AИΨF` | 李氏〔義陽公主，高宗女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8F.json) |
| `AИΨG` | 李氏〔高安公主，高宗女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8G.json) |
| `AИΨH` | 李氏〔太平公主，高宗女〕 | [《資治通鑑・唐紀二十》][2327] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8H.json) |
| `AИΨI` | 李弘（唐孝敬皇帝） | [《舊唐書・列傳第三十六: 高宗中宗諸子》][755]、[《舊唐書・列傳第三十六: 高宗中宗諸子》][756] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8I.json) |
| `AИΨJ` | 李旦（唐睿宗） | [《舊唐書・本紀第七: 中宗 睿宗》][694]、[《舊唐書・本紀第八: 玄宗上》][696]、[《舊唐書・列傳第三十六: 高宗中宗諸子》][755]、[《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8J.json) |
| `AИΨJA` | 李氏〔壽昌公主，睿宗女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JA.json) |
| `AИΨJB` | 李氏〔安興昭懷公主，睿宗女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JB.json) |
| `AИΨJC` | 李氏〔荊山公主，睿宗女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JC.json) |
| `AИΨJD` | 李氏〔淮陽公主，睿宗女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JD.json) |
| `AИΨJE` | 李華〔代國公主，睿宗女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JE.json) |
| `AИΨJF` | 李氏〔涼國公主，睿宗女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JF.json) |
| `AИΨJG` | 李氏〔薛國公主，睿宗女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JG.json) |
| `AИΨJH` | 李氏〔鄎國公主，睿宗女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JH.json) |
| `AИΨJI` | 李氏〔金仙公主，睿宗女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JI.json) |
| `AИΨJJ` | 李氏〔玉真公主，睿宗女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JJ.json) |
| `AИΨJK` | 李氏〔霍國公主，睿宗女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JK.json) |
| `AИΨJL` | 李隆基（唐玄宗） | [《舊唐書・本紀第八: 玄宗上》][696]、[《舊唐書・本紀第十: 肅宗》][697] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JL.json) |
| `AИΨJLA` | 李亨（唐肅宗） | [《舊唐書・本紀第十: 肅宗》][697]、[《舊唐書・本紀第十一: 代宗》][698] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JLA.json) |
| `AИΨJLAA` | 李豫（唐代宗） | [《舊唐書・本紀第十一: 代宗》][698]、[《舊唐書・本紀第十二: 德宗上》][700] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JLAA.json) |
| `AИΨJLAAA` | 李适（唐德宗） | [《舊唐書・本紀第十二: 德宗上》][700]、[《舊唐書・本紀第十四: 順宗 憲宗上》][701] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JLAAA.json) |
| `AИΨJLAAAA` | 李誦（唐順宗） | [《舊唐書・本紀第十四: 順宗 憲宗上》][701] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JLAAAA.json) |
| `AИΨJLAAAAA` | 李純（唐憲宗） | [《舊唐書・本紀第十四: 順宗 憲宗上》][701]、[《舊唐書・本紀第十六: 穆宗》][702]、[《舊唐書・本紀第十八下: 宣宗》][705] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JLAAAAA.json) |
| `AИΨJLAAAAAA` | 李忱（唐宣宗） | [《舊唐書・本紀第十八下: 宣宗》][705]、[《舊唐書・本紀第十九上: 懿宗》][706] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JLAAAAAA.json) |
| `AИΨJLAAAAAAA` | 李漼（唐懿宗） | [《舊唐書・本紀第十九上: 懿宗》][706]、[《舊唐書・本紀第十九下: 僖宗》][707] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JLAAAAAAA.json) |
| `AИΨJLAAAAAAAA` | 李儇（唐僖宗） | [《舊唐書・本紀第十九下: 僖宗》][707] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JLAAAAAAAA.json) |
| `AИΨJLAAAAAB` | 李恒（唐穆宗） | [《舊唐書・本紀第十六: 穆宗》][702]、[《舊唐書・本紀第十七上: 敬宗 文宗上》][703]、[《舊唐書・本紀第十八上: 武宗》][704] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JLAAAAAB.json) |
| `AИΨJLAAAAABA` | 李湛（唐敬宗） | [《舊唐書・本紀第十七上: 敬宗 文宗上》][703] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JLAAAAABA.json) |
| `AИΨJLAAAAABB` | 李炎（唐武宗） | [《舊唐書・本紀第十八上: 武宗》][704] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8JLAAAAABB.json) |
| `AИΨK` | 李顯（唐中宗） | [《大唐永泰公主誌・全文》][148]、[《舊唐書・本紀第七: 中宗 睿宗》][694]、[《舊唐書・后妃上》][710]、[《舊唐書・后妃上》][711]、[《舊唐書・列傳第三十六: 高宗中宗諸子》][755]、[《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8K.json) |
| `AИΨKA` | 李氏〔新都公主，中宗女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8KA.json) |
| `AИΨKB` | 李氏〔宜城公主，中宗女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8KB.json) |
| `AИΨKC` | 李氏〔長寧公主，中宗女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8KC.json) |
| `AИΨKD` | 李氏〔永泰公主，中宗女〕 | [《大唐永泰公主誌・全文》][148]、[《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8KD.json) |
| `AИΨKE` | 李氏〔定安公主，中宗女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8KE.json) |
| `AИΨKF` | 李氏〔永壽公主，中宗女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8KF.json) |
| `AИΨKG` | 李裹兒〔安樂公主，中宗女〕 | [《舊唐書・外戚》][764]、[《新唐書・三宗諸子》][2225]、[《新唐書・諸帝公主》][2226]、[《資治通鑑・唐紀二十五》][2328] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8KG.json) |
| `AИΨKH` | 李氏〔成安公主，中宗女〕 | [《新唐書・諸帝公主》][2226] | [JSON](qwt_zhw_3ki_A%D0%98%CE%A8KH.json) |

</details>

<details><summary><code>qxa_jm7_zmy</code> 黔（衛悼公）（10 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 黔（衛悼公） | [《史記・衛康叔世家》][1661] | [JSON](qxa_jm7_zmy.json) |
| `A` | 弗（衛敬公） | [《史記・衛康叔世家》][1661] | [JSON](qxa_jm7_zmy_A.json) |
| `AA` | 糾（衛昭公） | [《史記・衛康叔世家》][1661] | [JSON](qxa_jm7_zmy_AA.json) |
| `AB` | 適（衛公子） | [《史記・衛康叔世家》][1661] | [JSON](qxa_jm7_zmy_AB.json) |
| `ABA` | 穨（衛愼公） | [《史記・衛康叔世家》][1661] | [JSON](qxa_jm7_zmy_ABA.json) |
| `ABAA` | 訓（衛聲公） | [《史記・衛康叔世家》][1661] | [JSON](qxa_jm7_zmy_ABAA.json) |
| `ABAAA` | 遫（衛成侯） | [《史記・衛康叔世家》][1661] | [JSON](qxa_jm7_zmy_ABAAA.json) |
| `ABAAAA` | 平侯（衛成侯子） | [《史記・衛康叔世家》][1661] | [JSON](qxa_jm7_zmy_ABAAAA.json) |
| `ABAAAAA` | 嗣君（衛平侯子） | [《史記・衛康叔世家》][1661] | [JSON](qxa_jm7_zmy_ABAAAAA.json) |
| `ABAAAAAA` | 懷君（衛嗣君子） | [《史記・衛康叔世家》][1661] | [JSON](qxa_jm7_zmy_ABAAAAAA.json) |

</details>

<details><summary><code>qy1_adc_gam</code> 晉（衛宣公）（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 晉（衛宣公） | [《史記・衛康叔世家》][1661] | [JSON](qy1_adc_gam.json) |
| `A` | 伋（衛宣公太子） | [《史記・衛康叔世家》][1661] | [JSON](qy1_adc_gam_A.json) |
| `AA` | 太子伋之子（未名） | [《史記・衛康叔世家》][1661] | [JSON](qy1_adc_gam_AA.json) |
| `B` | 壽（衛宣公子） | [《史記・衛康叔世家》][1661] | [JSON](qy1_adc_gam_B.json) |
| `C` | 朔（衛惠公） | [《史記・衛康叔世家》][1661] | [JSON](qy1_adc_gam_C.json) |
| `CA` | 赤（衛懿公） | [《史記・衛康叔世家》][1661] | [JSON](qy1_adc_gam_CA.json) |

</details>

<details><summary><code>r47_sjf_b7s</code> 劉蕃（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉蕃 | [《晉書・劉琨 祖逖》][483] | [JSON](r47_sjf_b7s.json) |
| `A` | 劉琨 | [《晉書・劉琨 祖逖》][483] | [JSON](r47_sjf_b7s_A.json) |
| `AA` | 劉群〔劉琨子〕 | [《晉書・劉琨 祖逖》][484] | [JSON](r47_sjf_b7s_AA.json) |
| `AB` | 劉遵〔劉琨庶長子、質於猗盧〕 | [《晉書・劉琨 祖逖》][483] | [JSON](r47_sjf_b7s_AB.json) |

</details>

<details><summary><code>r5n_x7v_cwf</code> 彪〔孝穆趙后祖；字世範〕（8 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 彪〔孝穆趙后祖；字世範〕 | [《宋書・后妃》][1877] | [JSON](r5n_x7v_cwf.json) |
| `A` | 趙裔 | [《宋書・后妃》][1877] | [JSON](r5n_x7v_cwf_A.json) |
| `AA` | 宣之〔趙裔長子〕 | [《宋書・后妃》][1877] | [JSON](r5n_x7v_cwf_AA.json) |
| `AB` | 趙安〔孝穆皇后；本見證，高祖之母〕 | [《宋書・后妃》][1877] | [JSON](r5n_x7v_cwf_AB.json) |
| `AC` | 倫之〔宣之弟〕 | [《宋書・趙倫之 王懿 張邵》][1905] | [JSON](r5n_x7v_cwf_AC.json) |
| `ACA` | 趙伯符（字潤遠） | [《宋書・趙倫之 王懿 張邵》][1904] | [JSON](r5n_x7v_cwf_ACA.json) |
| `ACA*A` | 趙勗（趙伯符孫） | [《宋書・趙倫之 王懿 張邵》][1903]、[《宋書・趙倫之 王懿 張邵》][1907] | [JSON](r5n_x7v_cwf_ACA%2AA.json) |
| `ACAA` | 趙倩（趙伯符子） | [《宋書・趙倫之 王懿 張邵》][1903]、[《宋書・趙倫之 王懿 張邵》][1906] | [JSON](r5n_x7v_cwf_ACAA.json) |

</details>

<details><summary><code>r6c_fhk_jo9</code> 韓太傅（儒林列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 韓太傅 | [《史記・儒林列傳》][1745] | [JSON](r6c_fhk_jo9.json) |
| `*A` | 韓生孫商 | [《史記・儒林列傳》][1745] | [JSON](r6c_fhk_jo9_%2AA.json) |

</details>

<details><summary><code>r79_nmy_bv0</code> 竇略（25 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 竇略 | [《北史・王盟 獨孤信 竇熾 賀蘭祥 叱列伏龜 閻慶 史寧 權景宣》][31]、[《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2284] | [JSON](r79_nmy_bv0.json) |
| `A` | 竇熾 | [《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2284] | [JSON](r79_nmy_bv0_A.json) |
| `AA` | 竇恭 | [《北史・王盟 獨孤信 竇熾 賀蘭祥 叱列伏龜 閻慶 史寧 權景宣》][31]、[《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][716]、[《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2284] | [JSON](r79_nmy_bv0_AA.json) |
| `AAA` | 竇軌 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][716] | [JSON](r79_nmy_bv0_AAA.json) |
| `AAAA` | 竇奉節 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][716]、[《新唐書・諸帝公主》][2226] | [JSON](r79_nmy_bv0_AAAA.json) |
| `AAB` | 竇琮 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][716] | [JSON](r79_nmy_bv0_AAB.json) |
| `AB` | 竇威 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][716] | [JSON](r79_nmy_bv0_AB.json) |
| `ABA` | 竇惲 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][716] | [JSON](r79_nmy_bv0_ABA.json) |
| `AC` | 竇茂 | [《北史・王盟 獨孤信 竇熾 賀蘭祥 叱列伏龜 閻慶 史寧 權景宣》][31] | [JSON](r79_nmy_bv0_AC.json) |
| `B` | 竇善 | [《北史・王盟 獨孤信 竇熾 賀蘭祥 叱列伏龜 閻慶 史寧 權景宣》][31]、[《竇誕墓誌・節錄》][123]、[《隋書・列傳第4 于義 陰壽 竇榮定 元景山 源雄 豆盧勣 賀若誼》][2120] | [JSON](r79_nmy_bv0_B.json) |
| `BA` | 竇榮定 | [《隋書・列傳第4 于義 陰壽 竇榮定 元景山 源雄 豆盧勣 賀若誼》][2118] | [JSON](r79_nmy_bv0_BA.json) |
| `BAA` | 竇抗 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][716] | [JSON](r79_nmy_bv0_BAA.json) |
| `BAAA` | 竇衍 | [《新唐書・高儉　竇威》][2232] | [JSON](r79_nmy_bv0_BAAA.json) |
| `BAAB` | 竇靜 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][716]、[《新唐書・高儉　竇威》][2232] | [JSON](r79_nmy_bv0_BAAB.json) |
| `BAABA` | 竇逵 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][716]、[《新唐書・諸帝公主》][2226] | [JSON](r79_nmy_bv0_BAABA.json) |
| `BAAC` | 竇誕 | [《竇誕墓誌・節錄》][123]、[《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][716]、[《新唐書・諸帝公主》][2226]、[《新唐書・高儉　竇威》][2232] | [JSON](r79_nmy_bv0_BAAC.json) |
| `BAACA` | 竇孝慈 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][716] | [JSON](r79_nmy_bv0_BAACA.json) |
| `BAACAA` | 竇希玠 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][716] | [JSON](r79_nmy_bv0_BAACAA.json) |
| `BAACB` | 竇孝諶 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][716] | [JSON](r79_nmy_bv0_BAACB.json) |
| `BAB` | 竇璡 | [《北史・王盟 獨孤信 竇熾 賀蘭祥 叱列伏龜 閻慶 史寧 權景宣》][31]、[《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][716] | [JSON](r79_nmy_bv0_BAB.json) |
| `BABA` | 竇氏〔酆王妃〕 | [《舊唐書・列傳第十一: 溫大雅 陳叔達 竇威》][716] | [JSON](r79_nmy_bv0_BABA.json) |
| `BAC` | 竇慶 | [《北史・王盟 獨孤信 竇熾 賀蘭祥 叱列伏龜 閻慶 史寧 權景宣》][31] | [JSON](r79_nmy_bv0_BAC.json) |
| `C` | 竇岳 | [《北史・王盟 獨孤信 竇熾 賀蘭祥 叱列伏龜 閻慶 史寧 權景宣》][31] | [JSON](r79_nmy_bv0_C.json) |
| `CA` | 竇毅〔神武公〕 | [《北史・王盟 獨孤信 竇熾 賀蘭祥 叱列伏龜 閻慶 史寧 權景宣》][31]、[《舊唐書・后妃上》][711]、[《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2286] | [JSON](r79_nmy_bv0_CA.json) |
| `CAA` | 竇氏（唐太穆皇后） | [《舊唐書・后妃上》][711] | [JSON](r79_nmy_bv0_CAA.json) |

</details>

<details><summary><code>r9j_2e4_j6o</code> 韓韶（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 韓韶 | [《後漢書・荀韓鍾陳列傳》][213] | [JSON](r9j_2e4_j6o.json) |
| `A` | 韓融 | [《後漢書・孝獻帝紀》][197]、[《後漢書・荀韓鍾陳列傳》][213] | [JSON](r9j_2e4_j6o_A.json) |

</details>

<details><summary><code>ra9_o4d_rli</code> 竇長君（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 竇長君 | [《史記・外戚世家》][1673]、[《史記・季布欒布列傳》][1724] | [JSON](ra9_o4d_rli.json) |
| `A` | 彭祖 | [《史記・外戚世家》][1673] | [JSON](ra9_o4d_rli_A.json) |

</details>

<details><summary><code>rae_wmi_v64</code> 愔〔陽平太守，王戎從弟〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 愔〔陽平太守，王戎從弟〕 | [《晉書・山濤 王戎 郭舒 樂廣》][339] | [JSON](rae_wmi_v64.json) |
| `A` | 愔子〔王戎奉嗣者，未名〕 | [《晉書・山濤 王戎 郭舒 樂廣》][339] | [JSON](rae_wmi_v64_A.json) |

</details>

<details><summary><code>rdb_pcr_z28</code> 楊廣香（楊難當族弟）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 楊廣香（楊難當族弟） | [《南齊書・芮芮虜 河南 氐 羌》][1162] | [JSON](rdb_pcr_z28.json) |
| `A` | 楊炅（楊廣香子，陰平王） | [《南齊書・芮芮虜 河南 氐 羌》][1162] | [JSON](rdb_pcr_z28_A.json) |
| `AA` | 楊崇祖（楊炅子，陰平王） | [《南齊書・芮芮虜 河南 氐 羌》][1162] | [JSON](rdb_pcr_z28_AA.json) |

</details>

<details><summary><code>rdo_wsn_30x</code> 東樓公（杞君）（8 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 東樓公（杞君） | [《史記・陳杞世家》][1660] | [JSON](rdo_wsn_30x.json) |
| `A` | 西樓公（杞君） | [《史記・陳杞世家》][1660] | [JSON](rdo_wsn_30x_A.json) |
| `AA` | 題公（杞君） | [《史記・陳杞世家》][1660] | [JSON](rdo_wsn_30x_AA.json) |
| `AAA` | 謀娶公（杞君） | [《史記・陳杞世家》][1660] | [JSON](rdo_wsn_30x_AAA.json) |
| `AAAA` | 武公（杞君） | [《史記・陳杞世家》][1660] | [JSON](rdo_wsn_30x_AAAA.json) |
| `AAAAA` | 靖公（杞君） | [《史記・陳杞世家》][1660] | [JSON](rdo_wsn_30x_AAAAA.json) |
| `AAAAAA` | 共公（杞君） | [《史記・陳杞世家》][1660] | [JSON](rdo_wsn_30x_AAAAAA.json) |
| `AAAAAAA` | 德公（杞君） | [《史記・陳杞世家》][1660] | [JSON](rdo_wsn_30x_AAAAAAA.json) |

</details>

<details><summary><code>ret_r51_eip</code> 謝模（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 謝模 | [《晉書・謝尚 謝安》][633] | [JSON](ret_r51_eip.json) |
| `A` | 承伯〔謝模子〕 | [《晉書・謝尚 謝安》][633] | [JSON](ret_r51_eip_A.json) |

</details>

<details><summary><code>rex_cs0_mfo</code> 鮑革（宋文公）（12 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 鮑革（宋文公） | [《史記・宋微子世家》][1662] | [JSON](rex_cs0_mfo.json) |
| `A` | 瑕（宋共公） | [《史記・宋微子世家》][1662] | [JSON](rex_cs0_mfo_A.json) |
| `AA` | 戌（本版宋平公） | [《史記・宋微子世家》][1662] | [JSON](rex_cs0_mfo_AA.json) |
| `AAA` | 佐（宋元公） | [《史記・宋微子世家》][1662] | [JSON](rex_cs0_mfo_AAA.json) |
| `AAAA` | 頭曼（宋景公） | [《史記・宋微子世家》][1662] | [JSON](rex_cs0_mfo_AAAA.json) |
| `AAAB` | 褍秦（宋元公少子） | [《史記・宋微子世家》][1662] | [JSON](rex_cs0_mfo_AAAB.json) |
| `AAABA` | 糾（宋公孫） | [《史記・宋微子世家》][1662] | [JSON](rex_cs0_mfo_AAABA.json) |
| `AAABAA` | 特（後宋昭公） | [《史記・宋微子世家》][1662] | [JSON](rex_cs0_mfo_AAABAA.json) |
| `AAABAAA` | 購由（宋悼公） | [《史記・宋微子世家》][1662] | [JSON](rex_cs0_mfo_AAABAAA.json) |
| `AAABAAAA` | 田（宋休公） | [《史記・宋微子世家》][1662] | [JSON](rex_cs0_mfo_AAABAAAA.json) |
| `AAABAAAAA` | 辟兵（宋辟公） | [《史記・宋微子世家》][1662] | [JSON](rex_cs0_mfo_AAABAAAAA.json) |
| `AAABAAAAAA` | 剔成（宋君） | [《史記・宋微子世家》][1662] | [JSON](rex_cs0_mfo_AAABAAAAAA.json) |

</details>

<details><summary><code>rfj_zkr_p9t</code> 孔靈產（孔稚珪父，晉安太守）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孔靈產（孔稚珪父，晉安太守） | [《南齊書・袁彖 孔稚珪 劉繪》][1109] | [JSON](rfj_zkr_p9t.json) |
| `A` | 孔珪 | [《南齊書・袁彖 孔稚珪 劉繪》][1109] | [JSON](rfj_zkr_p9t_A.json) |

</details>

<details><summary><code>rj2_m1s_n3l</code> 渾〔王戎父，涼州刺史〕（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 渾〔王戎父，涼州刺史〕 | [《晉書・山濤 王戎 郭舒 樂廣》][339] | [JSON](rj2_m1s_n3l.json) |
| `A` | 王戎 | [《晉書・山濤 王戎 郭舒 樂廣》][339] | [JSON](rj2_m1s_n3l_A.json) |
| `AA` | 王綏〔本段父戎〕 | [《晉書・陳騫 裴秀》][320]、[《世說新語・賞譽》][1791] | [JSON](rj2_m1s_n3l_AA.json) |
| `AB` | 王戎女〔裴頠妻〕 | [《世說新語・任誕》][1814] | [JSON](rj2_m1s_n3l_AB.json) |
| `AC` | 興〔王戎庶子〕 | [《晉書・山濤 王戎 郭舒 樂廣》][339] | [JSON](rj2_m1s_n3l_AC.json) |

</details>

<details><summary><code>rkl_dpn_fmg</code> 江播（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 江播 | [《晉書・叛臣一》][669] | [JSON](rkl_dpn_fmg.json) |
| `A` | 江彪 | [《晉書・叛臣一》][669] | [JSON](rkl_dpn_fmg_A.json) |

</details>

<details><summary><code>rl6_a40_3hj</code> 馮唐祖父未名（張釋之馮唐列傳候選）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 馮唐祖父未名 | [《史記・張釋之馮唐列傳》][1726] | [JSON](rl6_a40_3hj.json) |
| `A` | 馮唐父未名 | [《史記・張釋之馮唐列傳》][1726] | [JSON](rl6_a40_3hj_A.json) |
| `AA` | 馮唐 | [《史記・張釋之馮唐列傳》][1726] | [JSON](rl6_a40_3hj_AA.json) |
| `AAA` | 馮遂 | [《史記・張釋之馮唐列傳》][1726] | [JSON](rl6_a40_3hj_AAA.json) |

</details>

<details><summary><code>rlk_lzd_86c</code> 澄〔王衍弟，荊州刺史〕（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 澄〔王衍弟，荊州刺史〕 | [《晉書・山濤 王戎 郭舒 樂廣》][337] | [JSON](rlk_lzd_86c.json) |
| `A` | 王詹〔王澄長子〕 | [《晉書・山濤 王戎 郭舒 樂廣》][337] | [JSON](rlk_lzd_86c_A.json) |
| `B` | 王徽〔王澄子，右軍司馬〕 | [《世說新語・言語》][1763] | [JSON](rlk_lzd_86c_B.json) |

</details>

<details><summary><code>rlv_clg_euu</code> 丕鄭（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 丕鄭 | [《史記・晉世家》][1663] | [JSON](rlv_clg_euu.json) |
| `A` | 丕豹 | [《史記・秦本紀》][1646] | [JSON](rlv_clg_euu_A.json) |

</details>

<details><summary><code>roi_rz4_ute</code> 張昭（吳，字子布）（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張昭（吳，字子布） | [《三國志・張顧諸葛步傳》][1546] | [JSON](roi_rz4_ute.json) |
| `A` | 張休 | [《三國志・張顧諸葛步傳》][1545] | [JSON](roi_rz4_ute_A.json) |
| `B` | 張承 | [《三國志・張顧諸葛步傳》][1543] | [JSON](roi_rz4_ute_B.json) |
| `BA` | 張震 | [《三國志・張顧諸葛步傳》][1543] | [JSON](roi_rz4_ute_BA.json) |
| `BB` | 張氏〔張承女、孫和嫡妃〕 | [《三國志・吳主五子傳》][1605] | [JSON](roi_rz4_ute_BB.json) |
| `BC` | 張氏〔張承女、陸景母〕 | [《三國志・陸遜傳》][1599] | [JSON](roi_rz4_ute_BC.json) |

</details>

<details><summary><code>rpj_ksb_fh9</code> 陳武〔吳字子烈、陳表父〕（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陳武〔吳字子烈、陳表父〕 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1568] | [JSON](rpj_ksb_fh9.json) |
| `A` | 陳脩 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1566]、[《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1568] | [JSON](rpj_ksb_fh9_A.json) |
| `AA` | 陳延 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1566] | [JSON](rpj_ksb_fh9_AA.json) |
| `B` | 陳表〔字文奧〕 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1566] | [JSON](rpj_ksb_fh9_B.json) |
| `BA` | 陳敖 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1566] | [JSON](rpj_ksb_fh9_BA.json) |

</details>

<details><summary><code>rr8_o9c_jc1</code> 負芻（曹成公）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 負芻（曹成公） | [《史記・管蔡世家》][1659] | [JSON](rr8_o9c_jc1.json) |
| `A` | 勝（曹武公） | [《史記・管蔡世家》][1659] | [JSON](rr8_o9c_jc1_A.json) |
| `AA` | 平公（曹武公子） | [《史記・管蔡世家》][1659] | [JSON](rr8_o9c_jc1_AA.json) |
| `AAA` | 午（曹悼公） | [《史記・管蔡世家》][1659] | [JSON](rr8_o9c_jc1_AAA.json) |

</details>

<details><summary><code>rsj_lxc_cbh</code> 橋公（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 橋公 | [《三國志・周瑜魯肅呂蒙傳》][1564] | [JSON](rsj_lxc_cbh.json) |
| `A` | 大橋〔橋公女、孫策所納〕 | [《三國志・周瑜魯肅呂蒙傳》][1564] | [JSON](rsj_lxc_cbh_A.json) |
| `B` | 小橋〔橋公女、周瑜所納〕 | [《三國志・周瑜魯肅呂蒙傳》][1564] | [JSON](rsj_lxc_cbh_B.json) |

</details>

<details><summary><code>s11_z5r_y2z</code> 東方朔（滑稽列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 東方朔 | [《史記・滑稽列傳》][1750] | [JSON](s11_z5r_y2z.json) |
| `A` | 東方朔子（未名） | [《史記・滑稽列傳》][1750] | [JSON](s11_z5r_y2z_A.json) |

</details>

<details><summary><code>s3q_2k0_k83</code> 卞眕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 卞眕 | [《晉書・應詹 甘卓 卞壼 劉超 鍾雅》][578] | [JSON](s3q_2k0_k83.json) |
| `A` | 卞誕 | [《晉書・應詹 甘卓 卞壼 劉超 鍾雅》][578] | [JSON](s3q_2k0_k83_A.json) |

</details>

<details><summary><code>s40_196_jwu</code> 愛新覺羅西朗阿（輔國公）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 愛新覺羅西朗阿（輔國公） | [《清史稿・卷215》][1443] | [JSON](s40_196_jwu.json) |
| `A` | 愛新覺羅承志（鄭親王） | [《清史稿・卷215》][1443] | [JSON](s40_196_jwu_A.json) |

</details>

<details><summary><code>s52_ysc_gyl</code> 太史慈（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 太史慈 | [《三國志・劉繇太史慈士燮傳》][1511] | [JSON](s52_ysc_gyl.json) |
| `A` | 太史享（太史慈子，字元復） | [《三國志・劉繇太史慈士燮傳》][1511] | [JSON](s52_ysc_gyl_A.json) |

</details>

<details><summary><code>s6a_2u6_j6l</code> 武承嗣（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 武承嗣 | [《舊唐書・外戚》][764]、[《新唐書・諸帝公主》][2226] | [JSON](s6a_2u6_j6l.json) |
| `A` | 武延基 | [《舊唐書・外戚》][764]、[《新唐書・諸帝公主》][2226] | [JSON](s6a_2u6_j6l_A.json) |
| `B` | 武延秀 | [《舊唐書・外戚》][764] | [JSON](s6a_2u6_j6l_B.json) |

</details>

<details><summary><code>s9b_vip_kc8</code> 陳化〔字元耀、汝南人〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陳化〔字元耀、汝南人〕 | [《三國志・吳主傳》][1498] | [JSON](s9b_vip_kc8.json) |
| `A` | 陳熾〔字公熙、陳化長子〕 | [《三國志・吳主傳》][1498] | [JSON](s9b_vip_kc8_A.json) |

</details>

<details><summary><code>sa0_w3e_z3k</code> 太庚（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 太庚 | [《史記・殷本紀》][1644] | [JSON](sa0_w3e_z3k.json) |
| `A` | 小甲 | [《史記・殷本紀》][1644]、[《史記・三代世表》][2333] | [JSON](sa0_w3e_z3k_A.json) |

</details>

<details><summary><code>sde_n8n_9ko</code> 路興之（路惠男父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 路興之（路惠男父） | [《南史・后妃上》][1180]、[《宋書・后妃》][1876] | [JSON](sde_n8n_9ko.json) |
| `A` | 路惠男（宋孝武帝母） | [《梁書・皇后》][784]、[《南史・后妃上》][1180]、[《南史・后妃下》][1203]、[《宋書・后妃》][1876] | [JSON](sde_n8n_9ko_A.json) |

</details>

<details><summary><code>sj9_pfu_fwh</code> 灌嬰（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 灌嬰 | [《史記・樊酈滕灌列傳》][1719] | [JSON](sj9_pfu_fwh.json) |
| `*A` | 灌賢 | [《史記・魏其武安列傳》][1731] | [JSON](sj9_pfu_fwh_%2AA.json) |
| `A` | 灌阿 | [《史記・樊酈滕灌列傳》][1719] | [JSON](sj9_pfu_fwh_A.json) |
| `AA` | 灌彊 | [《史記・樊酈滕灌列傳》][1719] | [JSON](sj9_pfu_fwh_AA.json) |

</details>

<details><summary><code>sjw_4mo_dlf</code> 徐生（儒林列傳候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 徐生 | [《史記・儒林列傳》][1745] | [JSON](sjw_4mo_dlf.json) |
| `*A` | 徐延 | [《史記・儒林列傳》][1745] | [JSON](sjw_4mo_dlf_%2AA.json) |
| `*B` | 徐襄 | [《史記・儒林列傳》][1745] | [JSON](sjw_4mo_dlf_%2AB.json) |

</details>

<details><summary><code>sk1_f2q_pzy</code> 周景（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 周景 | [《三國志・周瑜魯肅呂蒙傳》][1564] | [JSON](sk1_f2q_pzy.json) |
| `A` | 周忠 | [《後漢書・袁張韓周列傳》][210]、[《三國志・周瑜魯肅呂蒙傳》][1564] | [JSON](sk1_f2q_pzy_A.json) |
| `AA` | 周暉〔忠子、洛陽令〕 | [《後漢書・袁張韓周列傳》][210] | [JSON](sk1_f2q_pzy_AA.json) |

</details>

<details><summary><code>smo_e2h_sw9</code> 段務勿塵（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 段務勿塵 | [《晉書・邵續 李矩 段匹磾 魏浚 郭默》][491] | [JSON](smo_e2h_sw9.json) |
| `A` | 段匹磾〔東部鮮卑〕 | [《晉書・劉琨 祖逖》][483] | [JSON](smo_e2h_sw9_A.json) |
| `B` | 段眷 | [《晉書・邵續 李矩 段匹磾 魏浚 郭默》][491] | [JSON](smo_e2h_sw9_B.json) |

</details>

<details><summary><code>sn4_yf4_esv</code> 蒯恩（字道恩）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蒯恩（字道恩） | [《宋書・孫處 蒯恩 劉鍾 虞丘進》][1955] | [JSON](sn4_yf4_esv.json) |
| `A` | 蒯國才（蒯恩子） | [《宋書・孫處 蒯恩 劉鍾 虞丘進》][1954]、[《宋書・孫處 蒯恩 劉鍾 虞丘進》][1956] | [JSON](sn4_yf4_esv_A.json) |
| `AA` | 蒯慧度（蒯國才子） | [《宋書・孫處 蒯恩 劉鍾 虞丘進》][1954]、[《宋書・孫處 蒯恩 劉鍾 虞丘進》][1957] | [JSON](sn4_yf4_esv_AA.json) |

</details>

<details><summary><code>sno_cph_i2h</code> 周泰〔吳字幼平〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 周泰〔吳字幼平〕 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1578] | [JSON](sno_cph_i2h.json) |
| `A` | 周邵 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1578] | [JSON](sno_cph_i2h_A.json) |

</details>

<details><summary><code>snv_2iq_jes</code> 步騭（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 步騭 | [《三國志・張顧諸葛步傳》][1536] | [JSON](snv_2iq_jes.json) |
| `A` | 步協 | [《三國志・張顧諸葛步傳》][1536] | [JSON](snv_2iq_jes_A.json) |
| `AA` | 步璣 | [《三國志・張顧諸葛步傳》][1536] | [JSON](snv_2iq_jes_AA.json) |
| `AB` | 步璿 | [《三國志・張顧諸葛步傳》][1536] | [JSON](snv_2iq_jes_AB.json) |

</details>

<details><summary><code>snw_ypx_j41</code> 張汪〔張春華父〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張汪〔張春華父〕 | [《晉書・后妃上》][306] | [JSON](snw_ypx_j41.json) |
| `A` | 張春華〔宣穆皇后〕 | [《晉書・后妃上》][306] | [JSON](snw_ypx_j41_A.json) |

</details>

<details><summary><code>spx_gk1_rrr</code> 徐湛之（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 徐湛之 | [《南史・王曇首》][1278]、[《宋書・徐湛之 江湛 王僧綽》][2042]、[《宋書・徐湛之 江湛 王僧綽》][2040]、[《宋書・徐湛之 江湛 王僧綽》][2041] | [JSON](spx_gk1_rrr.json) |
| `A` | 徐湛之女（隨王誕妃，未名） | [《宋書・徐湛之 江湛 王僧綽》][2042] | [JSON](spx_gk1_rrr_A.json) |

</details>

<details><summary><code>sq3_9p2_9n3</code> 敬王（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 敬王 | [《史記・周本紀》][1645] | [JSON](sq3_9p2_9n3.json) |
| `A` | 元王 | [《史記・周本紀》][1645] | [JSON](sq3_9p2_9n3_A.json) |
| `AA` | 定王（介） | [《史記・周本紀》][1645] | [JSON](sq3_9p2_9n3_AA.json) |
| `AAA` | 哀王 | [《史記・周本紀》][1645] | [JSON](sq3_9p2_9n3_AAA.json) |

</details>

<details><summary><code>sqi_qy6_6bu</code> 杜靈啓（杜崱祖）（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 杜靈啓（杜崱祖） | [《梁書・胡僧祐 徐文盛 杜崱 兄岸 弟幼安 兄子龕 陰子春》][893] | [JSON](sqi_qy6_6bu.json) |
| `A` | 杜懷寶（杜崱父） | [《梁書・胡僧祐 徐文盛 杜崱 兄岸 弟幼安 兄子龕 陰子春》][893] | [JSON](sqi_qy6_6bu_A.json) |
| `AA` | 杜崱（京兆杜陵） | [《梁書・胡僧祐 徐文盛 杜崱 兄岸 弟幼安 兄子龕 陰子春》][893] | [JSON](sqi_qy6_6bu_AA.json) |
| `AB` | 杜岑（杜崱兄） | [《梁書・胡僧祐 徐文盛 杜崱 兄岸 弟幼安 兄子龕 陰子春》][893] | [JSON](sqi_qy6_6bu_AB.json) |
| `ABA` | 杜龕（杜岑子，王僧辯婿） | [《南史・江子一　胡僧祐　徐文盛　陰子春　杜崱　王琳　張彪》][1411] | [JSON](sqi_qy6_6bu_ABA.json) |

</details>

<details><summary><code>ssf_8zq_awl</code> 劉彊〔東海王，諸葛恪引古〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉彊〔東海王，諸葛恪引古〕 | [《後漢書・皇后紀》][199]、[《三國志・吳主五子傳》][1604] | [JSON](ssf_8zq_awl.json) |
| `A` | 沘陽公主 | [《後漢書・皇后紀》][199] | [JSON](ssf_8zq_awl_A.json) |

</details>

<details><summary><code>sun_iqk_5jk</code> 孫堅父〔卷四十六未具名〕（40 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫堅父〔卷四十六未具名〕 | [《三國志・孫破虜討逆傳》][1494] | [JSON](sun_iqk_5jk.json) |
| `A` | 孫堅 | [《三國志・孫破虜討逆傳》][1494] | [JSON](sun_iqk_5jk_A.json) |
| `AA` | 孫仲謀（引古） | [《三國志・吳主傳》][1498] | [JSON](sun_iqk_5jk_AA.json) |
| `AAA` | 孫和〔字子孝〕 | [《三國志・吳主五子傳》][1605] | [JSON](sun_iqk_5jk_AAA.json) |
| `AAAA` | 孫德 | [《三國志・吳主五子傳》][1605] | [JSON](sun_iqk_5jk_AAAA.json) |
| `AAAB` | 孫謙〔孫和子、永安侯〕 | [《三國志・吳主五子傳》][1605] | [JSON](sun_iqk_5jk_AAAB.json) |
| `AAAC` | 孫俊〔張承外孫、孫和子〕 | [《三國志・吳主五子傳》][1605] | [JSON](sun_iqk_5jk_AAAC.json) |
| `AAAD` | 孫皓 | [《三國志・三嗣主傳》][1503] | [JSON](sun_iqk_5jk_AAAD.json) |
| `AAADA` | 孫瑾〔吳末太子、孫皓子〕 | [《三國志・三嗣主傳》][1503] | [JSON](sun_iqk_5jk_AAADA.json) |
| `AAB` | 孫霸〔魯王〕 | [《三國志・吳主五子傳》][1602] | [JSON](sun_iqk_5jk_AAB.json) |
| `AABA` | 孫基 | [《三國志・吳主五子傳》][1602] | [JSON](sun_iqk_5jk_AABA.json) |
| `AABB` | 孫壹〔孫霸子，吳志考證疑名字〕 | [《三國志・吳主五子傳》][1602] | [JSON](sun_iqk_5jk_AABB.json) |
| `AAC` | 孫登〔吳太子，字子高〕 | [《三國志・吳主五子傳》][1603] | [JSON](sun_iqk_5jk_AAC.json) |
| `AACA` | 孫璠 | [《三國志・吳主五子傳》][1603] | [JSON](sun_iqk_5jk_AACA.json) |
| `AACB` | 孫希 | [《三國志・吳主五子傳》][1603] | [JSON](sun_iqk_5jk_AACB.json) |
| `AACC` | 孫英〔孫登子、吳侯〕 | [《三國志・吳主五子傳》][1603] | [JSON](sun_iqk_5jk_AACC.json) |
| `AAD` | 孫慮〔建昌侯，字子智〕 | [《三國志・吳主五子傳》][1606] | [JSON](sun_iqk_5jk_AAD.json) |
| `AAE` | 孫奮〔齊王，字子揚〕 | [《三國志・吳主五子傳》][1604] | [JSON](sun_iqk_5jk_AAE.json) |
| `AAF` | 孫休（吳景帝，字子烈） | [《三國志・三嗣主傳》][1505] | [JSON](sun_iqk_5jk_AAF.json) |
| `AAFA` | 孫𩅦〔孫休太子、字莔〕 | [《三國志・三嗣主傳》][1505] | [JSON](sun_iqk_5jk_AAFA.json) |
| `AAFB` | 孫𩃙〔孫休次子、字𧟨〕 | [《三國志・三嗣主傳》][1505] | [JSON](sun_iqk_5jk_AAFB.json) |
| `AAFC` | 孫壾〔孫休子、字昷〕 | [《三國志・三嗣主傳》][1505] | [JSON](sun_iqk_5jk_AAFC.json) |
| `AAFD` | 孫𠅬〔孫休子、字㷏〕 | [《三國志・三嗣主傳》][1505] | [JSON](sun_iqk_5jk_AAFD.json) |
| `AAG` | 孫氏〔孫魯育、朱據妻〕 | [《三國志・妃嬪傳》][1524] | [JSON](sun_iqk_5jk_AAG.json) |
| `AAH` | 孫氏〔吳曆所載孫權中女、劉纂前妻〕 | [《三國志・妃嬪傳》][1514] | [JSON](sun_iqk_5jk_AAH.json) |
| `AAI` | 孫魯班 | [《三國志・妃嬪傳》][1524] | [JSON](sun_iqk_5jk_AAI.json) |
| `AB` | 孫氏〔孫權妹、劉備夫人〕 | [《三國志・龐統法正傳》][1490] | [JSON](sun_iqk_5jk_AB.json) |
| `AC` | 孫策 | [《三國志・孫破虜討逆傳》][1493] | [JSON](sun_iqk_5jk_AC.json) |
| `ACA` | 孫氏〔孫策女、顧邵妻〕 | [《三國志・張顧諸葛步傳》][1539] | [JSON](sun_iqk_5jk_ACA.json) |
| `ACB` | 孫氏〔孫策女、陸遜妻〕 | [《三國志・陸遜傳》][1600] | [JSON](sun_iqk_5jk_ACB.json) |
| `ACC` | 孫氏〔孫策女、朱紀妻〕 | [《三國志・朱治朱然呂範朱桓傳》][1586] | [JSON](sun_iqk_5jk_ACC.json) |
| `ACD` | 孫紹〔孫策子、上虞侯〕 | [《三國志・孫破虜討逆傳》][1493] | [JSON](sun_iqk_5jk_ACD.json) |
| `ACDA` | 孫奉〔上虞侯〕 | [《三國志・孫破虜討逆傳》][1493] | [JSON](sun_iqk_5jk_ACDA.json) |
| `AD` | 孫匡 | [《三國志・宗室傳》][1532] | [JSON](sun_iqk_5jk_AD.json) |
| `ADA` | 孫泰〔孫匡子、曹氏甥〕 | [《三國志・宗室傳》][1532] | [JSON](sun_iqk_5jk_ADA.json) |
| `ADAA` | 孫秀〔孫泰子、吳夏口督奔晉〕 | [《三國志・宗室傳》][1532] | [JSON](sun_iqk_5jk_ADAA.json) |
| `ADAAA` | 孫儉〔孫秀子、字仲節〕 | [《三國志・宗室傳》][1532] | [JSON](sun_iqk_5jk_ADAAA.json) |
| `AE` | 孫翊 | [《三國志・宗室傳》][1533] | [JSON](sun_iqk_5jk_AE.json) |
| `AEA` | 孫松 | [《三國志・宗室傳》][1534] | [JSON](sun_iqk_5jk_AEA.json) |
| `AF` | 孫朗 | [《三國志・孫破虜討逆傳》][1494]、[《三國志・宗室傳》][1532] | [JSON](sun_iqk_5jk_AF.json) |

</details>

<details><summary><code>svv_22p_5lj</code> 王諶〔字厚誠〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 王諶〔字厚誠〕 | [《魏書・恩幸》][2204] | [JSON](svv_22p_5lj.json) |
| `A` | 王翔〔字元鳳〕 | [《魏書・恩幸》][2204] | [JSON](svv_22p_5lj_A.json) |

</details>

<details><summary><code>syc_ik6_bq5</code> 顧奉（9 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 顧奉 | [《三國志・張顧諸葛步傳》][1541] | [JSON](syc_ik6_bq5.json) |
| `**A` | 顧雍 | [《三國志・張顧諸葛步傳》][1541] | [JSON](syc_ik6_bq5_%2A%2AA.json) |
| `**AA` | 顧邵 | [《三國志・張顧諸葛步傳》][1539] | [JSON](syc_ik6_bq5_%2A%2AAA.json) |
| `**AAA` | 顧譚 | [《三國志・張顧諸葛步傳》][1540] | [JSON](syc_ik6_bq5_%2A%2AAAA.json) |
| `**AAB` | 顧承 | [《三國志・張顧諸葛步傳》][1540] | [JSON](syc_ik6_bq5_%2A%2AAAB.json) |
| `**AB` | 顧裕〔一名穆〕 | [《三國志・張顧諸葛步傳》][1541] | [JSON](syc_ik6_bq5_%2A%2AAB.json) |
| `**ABA` | 顧榮 | [《晉書・顧榮 紀瞻 賀循 薛兼》][555] | [JSON](syc_ik6_bq5_%2A%2AABA.json) |
| `**ABAA` | 顧毗〔顧榮子〕 | [《晉書・顧榮 紀瞻 賀循 薛兼》][555] | [JSON](syc_ik6_bq5_%2A%2AABAA.json) |
| `**AC` | 顧濟 | [《三國志・張顧諸葛步傳》][1541] | [JSON](syc_ik6_bq5_%2A%2AAC.json) |

</details>

<details><summary><code>szg_rhg_18d</code> 嚴畯（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 嚴畯 | [《三國志・張嚴程闞薛傳》][1558] | [JSON](szg_rhg_18d.json) |
| `A` | 嚴凱 | [《三國志・張嚴程闞薛傳》][1558] | [JSON](szg_rhg_18d_A.json) |
| `B` | 嚴爽 | [《三國志・張嚴程闞薛傳》][1558] | [JSON](szg_rhg_18d_B.json) |

</details>

<details><summary><code>t3o_f3m_uog</code> 解修（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 解修 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][467] | [JSON](t3o_f3m_uog.json) |
| `A` | 解系〔雍州刺史、六陌之役〕 | [《晉書・解系 孫旂 孟觀 牽秀 繆播 皇甫重 張輔 李含 張方 閻鼎 索靖 賈疋》][467] | [JSON](t3o_f3m_uog_A.json) |

</details>

<details><summary><code>t4b_ak9_4nx</code> 裴曄（26 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 裴曄 | [《新唐書・宰相世系一上》][2214] | [JSON](t4b_ak9_4nx.json) |
| `A` | 裴茂 | [《後漢書・孝獻帝紀》][195]、[《晉書・陳騫 裴秀》][319]、[《新唐書・宰相世系一上》][2214] | [JSON](t4b_ak9_4nx_A.json) |
| `AA` | 裴潛 | [《三國志・劉司馬梁張溫賈傳》][1471] | [JSON](t4b_ak9_4nx_AA.json) |
| `AAA` | 裴秀 | [《晉書・陳騫 裴秀》][319]、[《晉書・王沈 荀顗 荀勖 馮紞》][328] | [JSON](t4b_ak9_4nx_AAA.json) |
| `AAAA` | 裴浚 | [《晉書・陳騫 裴秀》][319] | [JSON](t4b_ak9_4nx_AAAA.json) |
| `AAAAA` | 裴憬 | [《晉書・陳騫 裴秀》][319] | [JSON](t4b_ak9_4nx_AAAAA.json) |
| `AAAB` | 頠〔秀子，八裴之一〕 | [《晉書・山濤 王戎 郭舒 樂廣》][339] | [JSON](t4b_ak9_4nx_AAAB.json) |
| `AAABA` | 裴該 | [《晉書・陳騫 裴秀》][319] | [JSON](t4b_ak9_4nx_AAABA.json) |
| `AAABB` | 裴嵩 | [《晉書・陳騫 裴秀》][319] | [JSON](t4b_ak9_4nx_AAABB.json) |
| `AB` | 裴徽 | [《晉書・陳騫 裴秀》][320]、[《南齊書・裴叔業 崔慧景 張欣泰》][1134] | [JSON](t4b_ak9_4nx_AB.json) |
| `ABA` | 裴楷 | [《晉書・陳騫 裴秀》][320] | [JSON](t4b_ak9_4nx_ABA.json) |
| `ABAA` | 遜〔楷子〕 | [《晉書・陳騫 裴秀》][320] | [JSON](t4b_ak9_4nx_ABAA.json) |
| `ABAB` | 禮〔楷子〕 | [《晉書・陳騫 裴秀》][320] | [JSON](t4b_ak9_4nx_ABAB.json) |
| `ABAC` | 瓚〔楷子，字國寶〕 | [《晉書・陳騫 裴秀》][320] | [JSON](t4b_ak9_4nx_ABAC.json) |
| `ABAD` | 裴憲 | [《晉書・陳騫 裴秀》][320] | [JSON](t4b_ak9_4nx_ABAD.json) |
| `ABADA` | 㲄〔憲子，原字不改〕 | [《晉書・陳騫 裴秀》][320] | [JSON](t4b_ak9_4nx_ABADA.json) |
| `ABADB` | 挹〔憲子〕 | [《晉書・陳騫 裴秀》][320] | [JSON](t4b_ak9_4nx_ABADB.json) |
| `ABAE` | 楷女〔適衛瓘子〕 | [《晉書・陳騫 裴秀》][320] | [JSON](t4b_ak9_4nx_ABAE.json) |
| `ABAF` | 輿〔楷長子，字祖明〕 | [《晉書・陳騫 裴秀》][320] | [JSON](t4b_ak9_4nx_ABAF.json) |
| `ABB` | 裴黎（晉游擊將軍，裴徽子） | [《南齊書・裴叔業 崔慧景 張欣泰》][1134] | [JSON](t4b_ak9_4nx_ABB.json) |
| `ABC` | 康〔晉太子左率，子野遠祖〕 | [《晉書・陳騫 裴秀》][320] | [JSON](t4b_ak9_4nx_ABC.json) |
| `ABCA` | 盾〔康子〕 | [《晉書・陳騫 裴秀》][320] | [JSON](t4b_ak9_4nx_ABCA.json) |
| `ABCAA` | 盾女〔固妻〕 | [《晉書・陳騫 裴秀》][320] | [JSON](t4b_ak9_4nx_ABCAA.json) |
| `ABD` | 綽〔康弟，楷弟〕 | [《晉書・陳騫 裴秀》][320] | [JSON](t4b_ak9_4nx_ABD.json) |
| `ABDA` | 遐〔綽子〕 | [《晉書・陳騫 裴秀》][320] | [JSON](t4b_ak9_4nx_ABDA.json) |
| `AC` | 裴輯 | [《新唐書・宰相世系一上》][2214] | [JSON](t4b_ak9_4nx_AC.json) |

</details>

<details><summary><code>t6q_oe6_hom</code> 伏生（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 伏生 | [《史記・儒林列傳》][1745] | [JSON](t6q_oe6_hom.json) |
| `*A` | 伏生孫（未名） | [《史記・儒林列傳》][1745] | [JSON](t6q_oe6_hom_%2AA.json) |

</details>

<details><summary><code>t6x_0wm_0k5</code> 陸徽（字休猷，益州刺史）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陸徽（字休猷，益州刺史） | [《宋書・良吏》][2083] | [JSON](t6x_0wm_0k5.json) |
| `A` | 陸叡（陸徽子，陸杲父） | [《南史・陸澄　陸慧曉　陸杲》][1384]、[《宋書・良吏》][2084] | [JSON](t6x_0wm_0k5_A.json) |
| `AA` | 陸杲（字明霞） | [《南史・陸澄　陸慧曉　陸杲》][1384] | [JSON](t6x_0wm_0k5_AA.json) |

</details>

<details><summary><code>t7q_vt4_ktj</code> 山（齊獻公）（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 山（齊獻公） | [《史記・齊太公世家》][1656] | [JSON](t7q_vt4_ktj.json) |
| `A` | 壽（齊武公） | [《史記・齊太公世家》][1656] | [JSON](t7q_vt4_ktj_A.json) |
| `AA` | 無忌（齊厲公） | [《史記・齊太公世家》][1656] | [JSON](t7q_vt4_ktj_AA.json) |
| `AAA` | 赤（齊文公） | [《史記・齊太公世家》][1656] | [JSON](t7q_vt4_ktj_AAA.json) |
| `AAAA` | 脫（齊成公） | [《史記・齊太公世家》][1656] | [JSON](t7q_vt4_ktj_AAAA.json) |
| `AAAAA` | 購（齊莊公） | [《史記・齊太公世家》][1656] | [JSON](t7q_vt4_ktj_AAAAA.json) |
| `AAAAAA` | 祿甫（齊釐公） | [《史記・齊太公世家》][1656] | [JSON](t7q_vt4_ktj_AAAAAA.json) |

</details>

<details><summary><code>t89_cwg_wjl</code> 司馬釋（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 司馬釋 | [《晉書・周浚 成公簡 苟晞 華軼 劉喬》][479] | [JSON](t89_cwg_wjl.json) |
| `A` | 司馬欽〔彭城王釋子、入嗣融〕 | [《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][447] | [JSON](t89_cwg_wjl_A.json) |

</details>

<details><summary><code>t8a_uoo_qhb</code> 虞丘進（字豫之）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 虞丘進（字豫之） | [《宋書・孫處 蒯恩 劉鍾 虞丘進》][1972] | [JSON](t8a_uoo_qhb.json) |
| `A` | 虞丘耕（虞丘進子） | [《宋書・孫處 蒯恩 劉鍾 虞丘進》][1970]、[《宋書・孫處 蒯恩 劉鍾 虞丘進》][1971] | [JSON](t8a_uoo_qhb_A.json) |
| `AA` | 虞丘襲祖（虞丘耕子） | [《宋書・孫處 蒯恩 劉鍾 虞丘進》][1970]、[《宋書・孫處 蒯恩 劉鍾 虞丘進》][1974] | [JSON](t8a_uoo_qhb_AA.json) |

</details>

<details><summary><code>t9b_lqo_yfi</code> 熊縉（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 熊縉 | [《晉書・孫惠 熊遠 王鑒 陳頵 高崧》][592] | [JSON](t9b_lqo_yfi.json) |
| `A` | 熊鳴鵠 | [《晉書・孫惠 熊遠 王鑒 陳頵 高崧》][592] | [JSON](t9b_lqo_yfi_A.json) |

</details>

<details><summary><code>ta6_n0m_glj</code> 太戊（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 太戊 | [《史記・殷本紀》][1644] | [JSON](ta6_n0m_glj.json) |
| `A` | 中丁 | [《史記・殷本紀》][1644] | [JSON](ta6_n0m_glj_A.json) |

</details>

<details><summary><code>taw_n8v_eh1</code> 中康（12 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 中康 | [《史記・夏本紀》][1643] | [JSON](taw_n8v_eh1.json) |
| `A` | 相 | [《史記・夏本紀》][1643]、[《史記・吳太伯世家》][1655] | [JSON](taw_n8v_eh1_A.json) |
| `AA` | 少康 | [《史記・吳太伯世家》][1655] | [JSON](taw_n8v_eh1_AA.json) |
| `AAA` | 予（夏王） | [《史記・夏本紀》][1643] | [JSON](taw_n8v_eh1_AAA.json) |
| `AAAA` | 槐 | [《史記・夏本紀》][1643] | [JSON](taw_n8v_eh1_AAAA.json) |
| `AAAAA` | 芒 | [《史記・夏本紀》][1643] | [JSON](taw_n8v_eh1_AAAAA.json) |
| `AAAAAA` | 泄 | [《史記・夏本紀》][1643] | [JSON](taw_n8v_eh1_AAAAAA.json) |
| `AAAAAAA` | 不降 | [《史記・夏本紀》][1643]、[《史記・三代世表》][2333] | [JSON](taw_n8v_eh1_AAAAAAA.json) |
| `AAAAAAAA` | 孔甲 | [《史記・夏本紀》][1643] | [JSON](taw_n8v_eh1_AAAAAAAA.json) |
| `AAAAAAAAA` | 皋（夏王） | [《史記・夏本紀》][1643] | [JSON](taw_n8v_eh1_AAAAAAAAA.json) |
| `AAAAAAAAAA` | 發（夏王） | [《史記・夏本紀》][1643] | [JSON](taw_n8v_eh1_AAAAAAAAAA.json) |
| `AAAAAAAAAAA` | 桀 | [《史記・夏本紀》][1643] | [JSON](taw_n8v_eh1_AAAAAAAAAAA.json) |

</details>

<details><summary><code>tea_k9o_naj</code> 戴昌（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 戴昌 | [《晉書・劉隗 刁協 戴若思 周顗》][565] | [JSON](tea_k9o_naj.json) |
| `A` | 戴若思 | [《晉書・劉隗 刁協 戴若思 周顗》][565]、[《晉書・劉隗 刁協 戴若思 周顗》][575] | [JSON](tea_k9o_naj_A.json) |

</details>

<details><summary><code>tfy_qzo_rqx</code> 陸康（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陸康 | [《三國志・陸遜傳》][1600] | [JSON](tfy_qzo_rqx.json) |
| `A` | 陸績 | [《三國志・虞陸張駱陸吾朱傳》][1590] | [JSON](tfy_qzo_rqx_A.json) |
| `AA` | 陸宏 | [《三國志・虞陸張駱陸吾朱傳》][1590] | [JSON](tfy_qzo_rqx_AA.json) |
| `AB` | 陸睿 | [《三國志・虞陸張駱陸吾朱傳》][1590] | [JSON](tfy_qzo_rqx_AB.json) |
| `AC` | 陸鬱生 | [《三國志・虞陸張駱陸吾朱傳》][1590] | [JSON](tfy_qzo_rqx_AC.json) |

</details>

<details><summary><code>tig_euy_xnr</code> 于栗磾（39 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 于栗磾 | [《魏書・于栗磾》][2184] | [JSON](tig_euy_xnr.json) |
| `A` | 于洛拔 | [《魏書・于栗磾》][2184]、[《新唐書・宰相世系二下》][2220] | [JSON](tig_euy_xnr_A.json) |
| `AA` | 于烈 | [《魏書・于栗磾》][2184] | [JSON](tig_euy_xnr_AA.json) |
| `AAA` | 于祚 | [《魏書・于栗磾》][2184] | [JSON](tig_euy_xnr_AAA.json) |
| `AAAA` | 于若 | [《魏書・于栗磾》][2184] | [JSON](tig_euy_xnr_AAAA.json) |
| `AAAAA` | 于順 | [《魏書・于栗磾》][2184] | [JSON](tig_euy_xnr_AAAAA.json) |
| `AAAAAA` | 于馥 | [《魏書・于栗磾》][2184] | [JSON](tig_euy_xnr_AAAAAA.json) |
| `AAB` | 于忠〔字思賢〕 | [《魏書・于栗磾》][2184] | [JSON](tig_euy_xnr_AAB.json) |
| `AB` | 于敦 | [《魏書・于栗磾》][2184] | [JSON](tig_euy_xnr_AB.json) |
| `ABA` | 于昕 | [《魏書・于栗磾》][2184] | [JSON](tig_euy_xnr_ABA.json) |
| `ABAA` | 于揚仁 | [《魏書・于栗磾》][2184] | [JSON](tig_euy_xnr_ABAA.json) |
| `ABAB` | 于叉羅 | [《魏書・于栗磾》][2184] | [JSON](tig_euy_xnr_ABAB.json) |
| `AC` | 于果 | [《北史・于栗磾》][23]、[《魏書・于栗磾》][2184] | [JSON](tig_euy_xnr_AC.json) |
| `ACA` | 于礫 | [《魏書・于栗磾》][2184] | [JSON](tig_euy_xnr_ACA.json) |
| `ACAA` | 于暉〔礫子〕 | [《魏書・于栗磾》][2184] | [JSON](tig_euy_xnr_ACAA.json) |
| `ACAB` | 于道揚 | [《魏書・于栗磾》][2184] | [JSON](tig_euy_xnr_ACAB.json) |
| `ACB` | 于祇 | [《魏書・于栗磾》][2184] | [JSON](tig_euy_xnr_ACB.json) |
| `ACBA` | 于元伯 | [《魏書・于栗磾》][2184] | [JSON](tig_euy_xnr_ACBA.json) |
| `AD` | 于勁 | [《北史・于栗磾》][23] | [JSON](tig_euy_xnr_AD.json) |
| `ADA` | 于氏〔宣武順皇后〕 | [《北史・于栗磾》][23] | [JSON](tig_euy_xnr_ADA.json) |
| `AE` | 于洎 | [《新唐書・宰相世系二下》][2220] | [JSON](tig_euy_xnr_AE.json) |
| `AF` | 于天恩 | [《北史・于栗磾》][23]、[《新唐書・宰相世系二下》][2220] | [JSON](tig_euy_xnr_AF.json) |
| `AFA` | 于婆 | [《北史・于栗磾》][23]、[《新唐書・宰相世系二下》][2220] | [JSON](tig_euy_xnr_AFA.json) |
| `AFAA` | 于安定 | [《北史・于栗磾》][23]、[《新唐書・宰相世系二下》][2220] | [JSON](tig_euy_xnr_AFAA.json) |
| `AFAAA` | 于提 | [《新唐書・宰相世系二下》][2220] | [JSON](tig_euy_xnr_AFAAA.json) |
| `AFAAAA` | 于謹 | [《周書・列傳第7 寇洛 李弼 弟標 于謹 子寔》][2271] | [JSON](tig_euy_xnr_AFAAAA.json) |
| `AFAAAAA` | 于義 | [《隋書・列傳第4 于義 陰壽 竇榮定 元景山 源雄 豆盧勣 賀若誼》][2119] | [JSON](tig_euy_xnr_AFAAAAA.json) |
| `AFAAAAAA` | 于宣道 | [《隋書・列傳第4 于義 陰壽 竇榮定 元景山 源雄 豆盧勣 賀若誼》][2119] | [JSON](tig_euy_xnr_AFAAAAAA.json) |
| `AFAAAAAAA` | 于志寧 | [《舊唐書・列傳第二十八: 于志寧 高季輔 張行成》][744] | [JSON](tig_euy_xnr_AFAAAAAAA.json) |
| `AFAAAAAAAA` | 于立政 | [《舊唐書・列傳第二十八: 于志寧 高季輔 張行成》][744] | [JSON](tig_euy_xnr_AFAAAAAAAA.json) |
| `AFAAAAAB` | 于宣敏 | [《隋書・列傳第4 于義 陰壽 竇榮定 元景山 源雄 豆盧勣 賀若誼》][2119] | [JSON](tig_euy_xnr_AFAAAAAB.json) |
| `AFAAAAB` | 于寔 | [《周書・列傳第7 寇洛 李弼 弟標 于謹 子寔》][2271] | [JSON](tig_euy_xnr_AFAAAAB.json) |
| `AFAAAABA` | 于顗 | [《周書・列傳第7 寇洛 李弼 弟標 于謹 子寔》][2271] | [JSON](tig_euy_xnr_AFAAAABA.json) |
| `AFAAAABB` | 于仲文 | [《周書・列傳第7 寇洛 李弼 弟標 于謹 子寔》][2271] | [JSON](tig_euy_xnr_AFAAAABB.json) |
| `AFAAAABC` | 于象賢 | [《周書・列傳第7 寇洛 李弼 弟標 于謹 子寔》][2271] | [JSON](tig_euy_xnr_AFAAAABC.json) |
| `AFAAAAC` | 于翼 | [《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2285] | [JSON](tig_euy_xnr_AFAAAAC.json) |
| `AFAAAACA` | 于讓 | [《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2285] | [JSON](tig_euy_xnr_AFAAAACA.json) |
| `AFAAAACB` | 于璽 | [《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2285] | [JSON](tig_euy_xnr_AFAAAACB.json) |
| `AFAAAACC` | 于詮 | [《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2285] | [JSON](tig_euy_xnr_AFAAAACC.json) |

</details>

<details><summary><code>tkc_9z3_91l</code> 朱建（酈生陸賈列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 朱建 | [《史記・酈生陸賈列傳》][1721] | [JSON](tkc_9z3_91l.json) |
| `A` | 朱建子未名 | [《史記・酈生陸賈列傳》][1721] | [JSON](tkc_9z3_91l_A.json) |

</details>

<details><summary><code>tlt_5h1_n6y</code> 太丁（湯子）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 太丁（湯子） | [《史記・殷本紀》][1644] | [JSON](tlt_5h1_n6y.json) |
| `A` | 太甲 | [《史記・殷本紀》][1644] | [JSON](tlt_5h1_n6y_A.json) |
| `AA` | 沃丁 | [《史記・殷本紀》][1644] | [JSON](tlt_5h1_n6y_AA.json) |

</details>

<details><summary><code>tni_m8t_28z</code> 宇文泰（周文帝）（26 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 宇文泰（周文帝） | [《北史・后妃上》][11]、[《北史・后妃下》][12]、[《北史・李弼 宇文貴 侯莫陳崇 王雄》][29]、[《周書・帝紀第1 文帝上》][2263]、[《周書・帝紀第3 孝閔帝》][2264]、[《周書・帝紀第4 明帝》][2266]、[《周書・帝紀第5 武帝上》][2267]、[《周書・列傳第5 文閔明武宣諸子》][2270]、[《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2285]、[《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2286] | [JSON](tni_m8t_28z.json) |
| `A` | 宇文氏（西魏廢帝皇后） | [《北史・后妃上》][11] | [JSON](tni_m8t_28z_A.json) |
| `B` | 宇文震〔宋獻公〕 | [《周書・列傳第5 文閔明武宣諸子》][2270] | [JSON](tni_m8t_28z_B.json) |
| `C` | 宇文直〔衞剌王〕 | [《周書・列傳第5 文閔明武宣諸子》][2270] | [JSON](tni_m8t_28z_C.json) |
| `D` | 宇文憲〔齊王〕 | [《周書・列傳第5 文閔明武宣諸子》][2270] | [JSON](tni_m8t_28z_D.json) |
| `E` | 宇文招〔趙王〕 | [《周書・列傳第5 文閔明武宣諸子》][2270] | [JSON](tni_m8t_28z_E.json) |
| `F` | 宇文儉〔譙孝王〕 | [《周書・列傳第5 文閔明武宣諸子》][2270]、[《周書・列傳第7 寇洛 李弼 弟標 于謹 子寔》][2271] | [JSON](tni_m8t_28z_F.json) |
| `G` | 宇文純〔陳王〕 | [《周書・列傳第5 文閔明武宣諸子》][2270] | [JSON](tni_m8t_28z_G.json) |
| `H` | 宇文盛〔越王〕 | [《周書・列傳第5 文閔明武宣諸子》][2270] | [JSON](tni_m8t_28z_H.json) |
| `I` | 宇文達〔代王〕 | [《周書・列傳第5 文閔明武宣諸子》][2270] | [JSON](tni_m8t_28z_I.json) |
| `J` | 宇文通〔冀康公〕 | [《周書・列傳第5 文閔明武宣諸子》][2270] | [JSON](tni_m8t_28z_J.json) |
| `K` | 宇文逌〔滕王〕 | [《周書・列傳第5 文閔明武宣諸子》][2270] | [JSON](tni_m8t_28z_K.json) |
| `L` | 宇文邕（周武帝） | [《周書・列傳第5 文閔明武宣諸子》][2270] | [JSON](tni_m8t_28z_L.json) |
| `LA` | 宇文氏〔清都公主〕 | [《北史・王盟 獨孤信 竇熾 賀蘭祥 叱列伏龜 閻慶 史寧 權景宣》][32] | [JSON](tni_m8t_28z_LA.json) |
| `LB` | 宇文贊〔漢王〕 | [《周書・列傳第5 文閔明武宣諸子》][2270] | [JSON](tni_m8t_28z_LB.json) |
| `LC` | 宇文贇（周宣帝） | [《隋書・后妃》][2114]、[《周書・帝紀第7 宣帝》][2268]、[《周書・帝紀第8 靜帝》][2269] | [JSON](tni_m8t_28z_LC.json) |
| `LCA` | 宇文闡（周靜帝） | [《周書・帝紀第8 靜帝》][2269] | [JSON](tni_m8t_28z_LCA.json) |
| `M` | 宇文毓（周明帝） | [《周書・列傳第5 文閔明武宣諸子》][2270] | [JSON](tni_m8t_28z_M.json) |
| `MA` | 宇文貞〔酆王〕 | [《周書・列傳第5 文閔明武宣諸子》][2270] | [JSON](tni_m8t_28z_MA.json) |
| `MB` | 宇文賢〔畢王〕 | [《周書・列傳第5 文閔明武宣諸子》][2270] | [JSON](tni_m8t_28z_MB.json) |
| `MC` | 宇文寔〔宋王〕 | [《周書・列傳第5 文閔明武宣諸子》][2270] | [JSON](tni_m8t_28z_MC.json) |
| `N` | 宇文氏〔周襄陽長公主〕 | [《舊唐書・后妃上》][711]、[《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2286] | [JSON](tni_m8t_28z_N.json) |
| `O` | 宇文覺（周孝閔帝） | [《北史・后妃下》][12]、[《周書・列傳第5 文閔明武宣諸子》][2270] | [JSON](tni_m8t_28z_O.json) |
| `OA` | 宇文康〔紀厲王〕 | [《周書・列傳第5 文閔明武宣諸子》][2270] | [JSON](tni_m8t_28z_OA.json) |
| `P` | 宇文氏〔平原公主〕 | [《周書・列傳第22 竇熾 兄子毅 于翼 李穆》][2285] | [JSON](tni_m8t_28z_P.json) |
| `Q` | 宇文氏〔義安長公主〕 | [《北史・李弼 宇文貴 侯莫陳崇 王雄》][29] | [JSON](tni_m8t_28z_Q.json) |

</details>

<details><summary><code>tp8_bk2_zv1</code> 獨孤信〔河內郡公〕（11 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 獨孤信〔河內郡公〕 | [《周書・列傳第8 趙貴 獨孤信 侯莫陳崇 十二大將軍》][2272] | [JSON](tp8_bk2_zv1.json) |
| `A` | 獨孤氏〔周明敬皇后〕 | [《北史・后妃下》][13]、[《隋書・后妃》][2114]、[《周書・列傳第8 趙貴 獨孤信 侯莫陳崇 十二大將軍》][2272] | [JSON](tp8_bk2_zv1_A.json) |
| `B` | 獨孤氏〔唐元貞皇后〕 | [《新唐書・高祖》][2213]、[《周書・列傳第8 趙貴 獨孤信 侯莫陳崇 十二大將軍》][2272] | [JSON](tp8_bk2_zv1_B.json) |
| `C` | 獨孤善 | [《獨孤信墓誌・全文》][126]、[《周書・列傳第8 趙貴 獨孤信 侯莫陳崇 十二大將軍》][2272] | [JSON](tp8_bk2_zv1_C.json) |
| `D` | 獨孤藏 | [《獨孤信墓誌・全文》][126] | [JSON](tp8_bk2_zv1_D.json) |
| `E` | 獨孤震 | [《獨孤信墓誌・全文》][126] | [JSON](tp8_bk2_zv1_E.json) |
| `F` | 獨孤穆 | [《周書・列傳第8 趙貴 獨孤信 侯莫陳崇 十二大將軍》][2272] | [JSON](tp8_bk2_zv1_F.json) |
| `G` | 獨孤順 | [《周書・列傳第8 趙貴 獨孤信 侯莫陳崇 十二大將軍》][2272] | [JSON](tp8_bk2_zv1_G.json) |
| `H` | 獨孤陁 | [《周書・列傳第8 趙貴 獨孤信 侯莫陳崇 十二大將軍》][2272] | [JSON](tp8_bk2_zv1_H.json) |
| `I` | 獨孤羅 | [《周書・列傳第8 趙貴 獨孤信 侯莫陳崇 十二大將軍》][2272] | [JSON](tp8_bk2_zv1_I.json) |
| `J` | 獨孤氏（隋文獻皇后） | [《隋書・帝紀第3 煬帝上》][2108]、[《隋書・后妃》][2114]、[《隋書・列傳第10 文四子》][2126]、[《周書・列傳第8 趙貴 獨孤信 侯莫陳崇 十二大將軍》][2272] | [JSON](tp8_bk2_zv1_J.json) |

</details>

<details><summary><code>tpj_u6z_dq1</code> 劉景彥（劉師知父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉景彥（劉師知父） | [《陳書・列傳第十: 趙知禮 蔡景歷 劉師知 謝岐》][80] | [JSON](tpj_u6z_dq1.json) |
| `A` | 劉師知（陳中書舍人） | [《陳書・皇后》][66] | [JSON](tpj_u6z_dq1_A.json) |

</details>

<details><summary><code>tq8_cse_vib</code> 陳訢（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陳訢 | [《晉書・孫惠 熊遠 王鑒 陳頵 高崧》][586] | [JSON](tq8_cse_vib.json) |
| `A` | 陳頵 | [《晉書・孫惠 熊遠 王鑒 陳頵 高崧》][586] | [JSON](tq8_cse_vib_A.json) |

</details>

<details><summary><code>tut_0t1_tb8</code> 朱然〔字義封〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 朱然〔字義封〕 | [《三國志・朱治朱然呂範朱桓傳》][1584] | [JSON](tut_0t1_tb8.json) |
| `A` | 施績 | [《三國志・朱治朱然呂範朱桓傳》][1582] | [JSON](tut_0t1_tb8_A.json) |

</details>

<details><summary><code>txj_z8z_5me</code> 肅侯（趙世家候選）（8 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 肅侯 | [《史記・趙世家》][1667] | [JSON](txj_z8z_5me.json) |
| `A` | 趙武靈王 | [《史記・趙世家》][1667] | [JSON](txj_z8z_5me_A.json) |
| `AA` | 公子章 | [《史記・趙世家》][1667] | [JSON](txj_z8z_5me_AA.json) |
| `AB` | 何 | [《史記・趙世家》][1667] | [JSON](txj_z8z_5me_AB.json) |
| `ABA` | 丹 | [《史記・平原君虞卿列傳》][1700] | [JSON](txj_z8z_5me_ABA.json) |
| `ABAA` | 偃 | [《史記・趙世家》][1667] | [JSON](txj_z8z_5me_ABAA.json) |
| `ABAAA` | 趙王遷 | [《史記・趙世家》][1667] | [JSON](txj_z8z_5me_ABAAA.json) |
| `ABAAB` | 代王嘉 | [《史記・秦始皇本紀》][1647]、[《史記・六國年表》][2335] | [JSON](txj_z8z_5me_ABAAB.json) |

</details>

<details><summary><code>ty3_b5z_pfs</code> 范師蔓（扶南王）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 范師蔓（扶南王） | [《南齊書・蠻 東南夷》][1160] | [JSON](ty3_b5z_pfs.json) |
| `A` | 金生（范師蔓子） | [《南齊書・蠻 東南夷》][1160] | [JSON](ty3_b5z_pfs_A.json) |
| `B` | 長（范師蔓少子） | [《南齊書・蠻 東南夷》][1160] | [JSON](ty3_b5z_pfs_B.json) |

</details>

<details><summary><code>tyd_5an_o3d</code> 周恂（周顒父，歸鄉相）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 周恂（周顒父，歸鄉相） | [《南齊書・張融 周顒》][1062] | [JSON](tyd_5an_o3d.json) |
| `A` | 周顒（字彥倫，汝南安城人） | [《南齊書・張融 周顒》][1062] | [JSON](tyd_5an_o3d_A.json) |

</details>

<details><summary><code>tyh_fzo_pb6</code> 懷慎（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 懷慎 | [《宋書・王鎮惡 檀韶 向靖 劉懷慎 劉粹》][1889]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1914]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1916] | [JSON](tyh_fzo_pb6.json) |
| `A` | 劉榮祖（劉懷慎庶長子） | [《宋書・王鎮惡 檀韶 向靖 劉懷慎 劉粹》][1889]、[《宋書・朱齡石 毛脩之 傅弘之》][1947] | [JSON](tyh_fzo_pb6_A.json) |
| `B` | 蔚祖 | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1914]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1916] | [JSON](tyh_fzo_pb6_B.json) |
| `BA` | 道存 | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1910]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1914] | [JSON](tyh_fzo_pb6_BA.json) |

</details>

<details><summary><code>tz9_dhl_ifo</code> 樛樂（南越列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 樛樂 | [《史記・南越列傳》][1737] | [JSON](tz9_dhl_ifo.json) |
| `A` | 廣德 | [《史記・建元以來侯者年表》][2340] | [JSON](tz9_dhl_ifo_A.json) |

</details>

<details><summary><code>tze_8ng_ef5</code> 盧紹之（字子緒，范陽人）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 盧紹之（字子緒，范陽人） | [《南齊書・魏虜》][1158] | [JSON](tze_8ng_ef5.json) |
| `A` | 盧奐（盧紹之子） | [《南齊書・魏虜》][1158] | [JSON](tze_8ng_ef5_A.json) |

</details>

<details><summary><code>u3k_51j_4ul</code> 薛廣（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 薛廣 | [《宋書・薛安都 沈文秀 崔道固》][2075] | [JSON](u3k_51j_4ul.json) |
| `A` | 薛安都 | [《北史・崔光 崔亮》][28]、[《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2181] | [JSON](u3k_51j_4ul_A.json) |

</details>

<details><summary><code>u3z_kcn_2cf</code> 崔敬友（11 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 崔敬友 | [《崔混墓誌・節錄》][122] | [JSON](u3z_kcn_2cf.json) |
| `A` | 崔鵾 | [《北史・崔光 崔亮》][27]、[《崔鴻墓誌・節錄》][121]、[《魏書・崔光》][2201] | [JSON](u3z_kcn_2cf_A.json) |
| `B` | 崔鷫 | [《崔鴻墓誌・節錄》][121] | [JSON](u3z_kcn_2cf_B.json) |
| `C` | 崔鴻 | [《魏書・崔光》][2201] | [JSON](u3z_kcn_2cf_C.json) |
| `CA` | 崔子文 | [《崔鴻墓誌・節錄》][121] | [JSON](u3z_kcn_2cf_CA.json) |
| `CB` | 崔子真 | [《崔鴻墓誌・節錄》][121] | [JSON](u3z_kcn_2cf_CB.json) |
| `CC` | 崔子長 | [《崔鴻墓誌・節錄》][121] | [JSON](u3z_kcn_2cf_CC.json) |
| `CD` | 崔子發 | [《崔鴻墓誌・節錄》][121] | [JSON](u3z_kcn_2cf_CD.json) |
| `CE` | 崔子房 | [《崔鴻墓誌・節錄》][121] | [JSON](u3z_kcn_2cf_CE.json) |
| `CF` | 崔元華 | [《崔鴻墓誌・節錄》][121] | [JSON](u3z_kcn_2cf_CF.json) |
| `CG` | 崔混 | [《北史・崔光 崔亮》][27]、[《崔混墓誌・節錄》][122]、[《魏書・崔光》][2201] | [JSON](u3z_kcn_2cf_CG.json) |

</details>

<details><summary><code>u40_zod_c8p</code> 虞𩦎（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 虞𩦎 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][626]、[《世說新語・品藻》][1798] | [JSON](u40_zod_c8p.json) |
| `A` | 虞谷 | [《晉書・王舒 王廙 虞潭 顧眾 張闓》][626] | [JSON](u40_zod_c8p_A.json) |

</details>

<details><summary><code>u5p_0ho_1em</code> 長孫仁〔南部大人〕（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 長孫仁〔南部大人〕 | [《北史・長孫嵩 長孫道生 長孫肥》][22] | [JSON](u5p_0ho_1em.json) |
| `A` | 長孫嵩 | [《北史・長孫嵩 長孫道生 長孫肥》][22] | [JSON](u5p_0ho_1em_A.json) |
| `AA` | 長孫頹 | [《北史・長孫嵩 長孫道生 長孫肥》][22] | [JSON](u5p_0ho_1em_AA.json) |
| `AAA` | 長孫敦〔字孝友〕 | [《北史・長孫嵩 長孫道生 長孫肥》][22] | [JSON](u5p_0ho_1em_AAA.json) |
| `AAAA` | 長孫道〔字念僧〕 | [《北史・長孫嵩 長孫道生 長孫肥》][22] | [JSON](u5p_0ho_1em_AAAA.json) |
| `AAAAA` | 長孫悅 | [《北史・長孫嵩 長孫道生 長孫肥》][22] | [JSON](u5p_0ho_1em_AAAAA.json) |

</details>

<details><summary><code>u61_ylg_6av</code> 石季龍（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 石季龍 | [《晉書・邵續 李矩 段匹磾 魏浚 郭默》][491] | [JSON](u61_ylg_6av.json) |
| `A` | 石世 | [《晉書・孝宗穆帝 哀帝 廢帝海西公》][289] | [JSON](u61_ylg_6av_A.json) |

</details>

<details><summary><code>u63_dpj_nji</code> 夏侯淳〔字孝沖、弋陽太守〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 夏侯淳〔字孝沖、弋陽太守〕 | [《晉書・夏侯湛 潘岳 張載》][388] | [JSON](u63_dpj_nji.json) |
| `A` | 夏侯承〔字文子、晉南平太守〕 | [《晉書・夏侯湛 潘岳 張載》][386] | [JSON](u63_dpj_nji_A.json) |

</details>

<details><summary><code>u6r_u8t_vd8</code> 陶丹（18 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陶丹 | [《晉書・劉弘 陶侃》][540] | [JSON](u6r_u8t_vd8.json) |
| `A` | 陶侃 | [《晉書・劉弘 陶侃》][540] | [JSON](u6r_u8t_vd8_A.json) |
| `AA` | 陶氏〔陶侃第十女、孟嘉妻〕 | — | [JSON](u6r_u8t_vd8_AA.json) |
| `AB` | 陶琦 | [《晉書・劉弘 陶侃》][539]、[《晉書・劉弘 陶侃》][542] | [JSON](u6r_u8t_vd8_AB.json) |
| `AC` | 陶旗 | [《晉書・劉弘 陶侃》][539]、[《晉書・劉弘 陶侃》][541] | [JSON](u6r_u8t_vd8_AC.json) |
| `ACA` | 陶定 | [《晉書・劉弘 陶侃》][541] | [JSON](u6r_u8t_vd8_ACA.json) |
| `ACAA` | 陶襲之 | [《晉書・劉弘 陶侃》][541] | [JSON](u6r_u8t_vd8_ACAA.json) |
| `ACAAA` | 陶謙之 | [《晉書・劉弘 陶侃》][541] | [JSON](u6r_u8t_vd8_ACAAA.json) |
| `AD` | 陶岱 | [《晉書・劉弘 陶侃》][536]、[《晉書・劉弘 陶侃》][539] | [JSON](u6r_u8t_vd8_AD.json) |
| `AE` | 陶稱 | [《晉書・王導》][530] | [JSON](u6r_u8t_vd8_AE.json) |
| `AF` | 陶瞻〔本紀來源局部〕 | [《晉書・劉弘 陶侃》][540]、[《晉書・叛臣一》][670] | [JSON](u6r_u8t_vd8_AF.json) |
| `AFA` | 陶弘〔陶瞻子，襲陶侃爵〕 | [《晉書・劉弘 陶侃》][544] | [JSON](u6r_u8t_vd8_AFA.json) |
| `AFAA` | 陶綽之 | [《晉書・劉弘 陶侃》][544] | [JSON](u6r_u8t_vd8_AFAA.json) |
| `AFAAA` | 陶延壽 | [《晉書・劉弘 陶侃》][544]、[《晉書・叛臣二》][673] | [JSON](u6r_u8t_vd8_AFAAA.json) |
| `AG` | 陶洪 | [《晉書・劉弘 陶侃》][538]、[《晉書・劉弘 陶侃》][539]、[《晉書・劉弘 陶侃》][540] | [JSON](u6r_u8t_vd8_AG.json) |
| `AH` | 陶范 | [《晉書・劉弘 陶侃》][537]、[《晉書・劉弘 陶侃》][539] | [JSON](u6r_u8t_vd8_AH.json) |
| `AI` | 陶斌 | [《晉書・劉弘 陶侃》][534]、[《晉書・劉弘 陶侃》][539]、[《晉書・劉弘 陶侃》][540]、[《晉書・劉弘 陶侃》][544] | [JSON](u6r_u8t_vd8_AI.json) |
| `AJ` | 陶夏 | [《晉書・劉弘 陶侃》][544] | [JSON](u6r_u8t_vd8_AJ.json) |

</details>

<details><summary><code>u7b_5aq_5wa</code> 薛德充（10 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 薛德充 | [《薛崇允墓誌・節錄》][146] | [JSON](u7b_5aq_5wa.json) |
| `A` | 薛懷昱 | [《薛崇簡墓誌・節錄》][145]、[《薛崇允墓誌・節錄》][146] | [JSON](u7b_5aq_5wa_A.json) |
| `AA` | 薛瓘 | [《薛崇簡墓誌・節錄》][145]、[《薛崇允墓誌・節錄》][146]、[《新唐書・諸帝公主》][2226] | [JSON](u7b_5aq_5wa_AA.json) |
| `AAA` | 薛顗 | [《資治通鑑・唐紀二十》][2327] | [JSON](u7b_5aq_5wa_AAA.json) |
| `AAB` | 薛緒 | [《資治通鑑・唐紀二十》][2327] | [JSON](u7b_5aq_5wa_AAB.json) |
| `AABA` | 薛崇允 | [《薛崇允墓誌・節錄》][146] | [JSON](u7b_5aq_5wa_AABA.json) |
| `AABAA` | 薛因 | [《薛崇允墓誌・節錄》][146] | [JSON](u7b_5aq_5wa_AABAA.json) |
| `AABAB` | 薛固 | [《薛崇允墓誌・節錄》][146] | [JSON](u7b_5aq_5wa_AABAB.json) |
| `AAC` | 薛紹 | [《新唐書・諸帝公主》][2226]、[《資治通鑑・唐紀二十》][2327] | [JSON](u7b_5aq_5wa_AAC.json) |
| `AACA` | 薛崇簡 | [《新唐書・諸帝公主》][2226] | [JSON](u7b_5aq_5wa_AACA.json) |

</details>

<details><summary><code>u87_cc1_7vm</code> 田儋（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 田儋 | [《史記・田儋列傳》][1718] | [JSON](u87_cc1_7vm.json) |
| `A` | 田市 | [《史記・田儋列傳》][1718] | [JSON](u87_cc1_7vm_A.json) |

</details>

<details><summary><code>u9s_w6j_8mc</code> 桓顥（42 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 桓顥 | [《晉書・桓彝》][605] | [JSON](u9s_w6j_8mc.json) |
| `A` | 桓彝 | [《晉書・桓彝》][605] | [JSON](u9s_w6j_8mc_A.json) |
| `AA` | 桓溫 | [《晉書・叛臣一》][669] | [JSON](u9s_w6j_8mc_AA.json) |
| `AAA` | 桓熙 | [《晉書・叛臣一》][669] | [JSON](u9s_w6j_8mc_AAA.json) |
| `AAB` | 桓濟 | [《晉書・叛臣一》][669] | [JSON](u9s_w6j_8mc_AAB.json) |
| `AABA` | 桓亮 | [《晉書・叛臣二》][673] | [JSON](u9s_w6j_8mc_AABA.json) |
| `AAC` | 桓歆 | [《晉書・叛臣二》][673] | [JSON](u9s_w6j_8mc_AAC.json) |
| `AAD` | 桓禕 | [《晉書・叛臣一》][669] | [JSON](u9s_w6j_8mc_AAD.json) |
| `AAE` | 桓偉 | [《晉書・叛臣二》][673] | [JSON](u9s_w6j_8mc_AAE.json) |
| `AAEA` | 桓浚 | [《晉書・叛臣二》][673] | [JSON](u9s_w6j_8mc_AAEA.json) |
| `AAEB` | 桓邈 | [《晉書・叛臣二》][673] | [JSON](u9s_w6j_8mc_AAEB.json) |
| `AAF` | 桓玄 | [《晉書・叛臣二》][673] | [JSON](u9s_w6j_8mc_AAF.json) |
| `AAFA` | 桓升 | [《晉書・叛臣二》][673] | [JSON](u9s_w6j_8mc_AAFA.json) |
| `AAG` | 桓氏（字伯子，桓溫第二女） | [《世說新語・方正》][1776] | [JSON](u9s_w6j_8mc_AAG.json) |
| `AB` | 桓雲 | [《晉書・桓彝》][605] | [JSON](u9s_w6j_8mc_AB.json) |
| `AB*A` | 桓放之 | [《晉書・叛臣二》][673] | [JSON](u9s_w6j_8mc_AB%2AA.json) |
| `ABA` | 桓序 | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1915] | [JSON](u9s_w6j_8mc_ABA.json) |
| `AC` | 桓豁 | [《晉書・桓彝》][605] | [JSON](u9s_w6j_8mc_AC.json) |
| `ACA` | 桓石虔 | [《晉書・桓彝》][605] | [JSON](u9s_w6j_8mc_ACA.json) |
| `ACAA` | 桓誕 | [《晉書・桓彝》][605] | [JSON](u9s_w6j_8mc_ACAA.json) |
| `ACAB` | 桓洪 | [《晉書・桓彝》][605] | [JSON](u9s_w6j_8mc_ACAB.json) |
| `ACAC` | 桓振 | [《晉書・桓彝》][605] | [JSON](u9s_w6j_8mc_ACAC.json) |
| `ACB` | 桓石秀 | [《晉書・桓彝》][605] | [JSON](u9s_w6j_8mc_ACB.json) |
| `ACBA` | 桓稚玉 | [《晉書・桓彝》][605] | [JSON](u9s_w6j_8mc_ACBA.json) |
| `ACC` | 桓石民 | [《晉書・桓彝》][605] | [JSON](u9s_w6j_8mc_ACC.json) |
| `ACD` | 桓石生 | [《晉書・桓彝》][605] | [JSON](u9s_w6j_8mc_ACD.json) |
| `ACE` | 桓石綏 | [《晉書・桓彝》][605] | [JSON](u9s_w6j_8mc_ACE.json) |
| `ACF` | 桓石康 | [《晉書・叛臣二》][673] | [JSON](u9s_w6j_8mc_ACF.json) |
| `ACG` | 桓權 | [《晉書・叛臣二》][673] | [JSON](u9s_w6j_8mc_ACG.json) |
| `AD` | 桓秘 | [《晉書・桓彝》][605] | [JSON](u9s_w6j_8mc_AD.json) |
| `ADA` | 桓蔚 | [《晉書・叛臣二》][673] | [JSON](u9s_w6j_8mc_ADA.json) |
| `AE` | 桓沖 | [《晉書・桓彝》][605] | [JSON](u9s_w6j_8mc_AE.json) |
| `AEA` | 桓嗣 | [《晉書・桓彝》][605] | [JSON](u9s_w6j_8mc_AEA.json) |
| `AEAA` | 桓胤 | [《晉書・叛臣二》][673] | [JSON](u9s_w6j_8mc_AEAA.json) |
| `AEB` | 桓謙 | [《晉書・桓彝》][605] | [JSON](u9s_w6j_8mc_AEB.json) |
| `AEC` | 桓修 | [《晉書・桓彝》][605] | [JSON](u9s_w6j_8mc_AEC.json) |
| `AECA` | 桓修長女〔王琨妻〕 | — | [JSON](u9s_w6j_8mc_AECA.json) |
| `AECB` | 桓修小女〔庾敬度妻〕 | — | [JSON](u9s_w6j_8mc_AECB.json) |
| `AED` | 桓崇 | [《晉書・桓彝》][605] | [JSON](u9s_w6j_8mc_AED.json) |
| `AEE` | 桓弘 | [《晉書・桓彝》][605]、[《晉書・叛臣二》][673] | [JSON](u9s_w6j_8mc_AEE.json) |
| `AEF` | 桓羨 | [《晉書・桓彝》][605] | [JSON](u9s_w6j_8mc_AEF.json) |
| `AEG` | 桓怡 | [《晉書・桓彝》][605] | [JSON](u9s_w6j_8mc_AEG.json) |

</details>

<details><summary><code>uay_2h8_ps8</code> 師（陳悼太子）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 師（陳悼太子） | [《史記・陳杞世家》][1660] | [JSON](uay_2h8_ps8.json) |
| `A` | 吳（陳惠公） | [《史記・陳杞世家》][1660] | [JSON](uay_2h8_ps8_A.json) |
| `AA` | 柳（陳懷公） | [《史記・陳杞世家》][1660] | [JSON](uay_2h8_ps8_AA.json) |
| `AAA` | 越（陳湣公） | [《史記・陳杞世家》][1660] | [JSON](uay_2h8_ps8_AAA.json) |

</details>

<details><summary><code>uc9_bup_ecd</code> 完顏珣（金宣宗）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 完顏珣（金宣宗） | [《金史・本紀第十四: 宣宗上》][235]、[《金史・本紀第十七: 哀宗上》][236] | [JSON](uc9_bup_ecd.json) |
| `A` | 完顏守緒（金哀宗） | [《金史・本紀第十七: 哀宗上》][236] | [JSON](uc9_bup_ecd_A.json) |

</details>

<details><summary><code>uei_vr9_n3j</code> 竇長君（絳侯周勃世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 竇長君 | [《史記・絳侯周勃世家》][1681] | [JSON](uei_vr9_n3j.json) |
| `A` | 彭祖 | [《史記・絳侯周勃世家》][1681] | [JSON](uei_vr9_n3j_A.json) |

</details>

<details><summary><code>ufr_eoj_xit</code> 石奢父（未名）（循吏列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 石奢父（未名） | [《史記・循吏列傳》][1743] | [JSON](ufr_eoj_xit.json) |
| `A` | 石奢 | [《史記・循吏列傳》][1743] | [JSON](ufr_eoj_xit_A.json) |

</details>

<details><summary><code>uij_ufp_1a6</code> 賈弼之（南史作弼）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 賈弼之（南史作弼） | [《南齊書・文學》][1137]、[《南齊書・文學》][1138] | [JSON](uij_ufp_1a6.json) |
| `A` | 賈匪之（譜家，賈弼之子） | [《南史・江淹　任昉　王僧孺》][1407] | [JSON](uij_ufp_1a6_A.json) |
| `AA` | 賈淵（字希鏡，南史作深） | [《南齊書・文學》][1138] | [JSON](uij_ufp_1a6_AA.json) |
| `AAA` | 賈棲長（賈淵子） | [《南齊書・文學》][1138] | [JSON](uij_ufp_1a6_AAA.json) |

</details>

<details><summary><code>uj9_x5q_yir</code> 宋義（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 宋義 | [《史記・項羽本紀》][1648] | [JSON](uj9_x5q_yir.json) |
| `A` | 宋襄 | [《史記・項羽本紀》][1648] | [JSON](uj9_x5q_yir_A.json) |

</details>

<details><summary><code>uk3_s1y_7c7</code> 呉回（楚篇祖系）（10 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 呉回（楚篇祖系） | [《史記・楚世家》][1664] | [JSON](uk3_s1y_7c7.json) |
| `A` | 陸終（楚篇祖系） | [《史記・楚世家》][1664] | [JSON](uk3_s1y_7c7_A.json) |
| `AA` | 昆吾（陸終長子） | [《史記・楚世家》][1664] | [JSON](uk3_s1y_7c7_AA.json) |
| `AB` | 曹姓（陸終子稱） | [《史記・楚世家》][1664] | [JSON](uk3_s1y_7c7_AB.json) |
| `AC` | 彭祖（陸終子） | [《史記・楚世家》][1664] | [JSON](uk3_s1y_7c7_AC.json) |
| `AD` | 會人（陸終子） | [《史記・楚世家》][1664] | [JSON](uk3_s1y_7c7_AD.json) |
| `AE` | 季連（楚篇祖系） | [《史記・楚世家》][1664] | [JSON](uk3_s1y_7c7_AE.json) |
| `AEA` | 附沮（楚篇祖系） | [《史記・楚世家》][1664] | [JSON](uk3_s1y_7c7_AEA.json) |
| `AEAA` | 穴熊（楚篇祖系） | [《史記・楚世家》][1664] | [JSON](uk3_s1y_7c7_AEAA.json) |
| `AF` | 參胡（陸終次子） | [《史記・楚世家》][1664] | [JSON](uk3_s1y_7c7_AF.json) |

</details>

<details><summary><code>uo0_d4m_gyl</code> 范堅（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 范堅 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][607] | [JSON](uo0_d4m_gyl.json) |
| `A` | 范啟 | [《晉書・王湛 荀崧 范汪 劉惔 張憑 韓伯》][607] | [JSON](uo0_d4m_gyl_A.json) |

</details>

<details><summary><code>us5_6hk_3qm</code> 屠者（留侯世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 屠者 | [《史記・留侯世家》][1679] | [JSON](us5_6hk_3qm.json) |
| `A` | 秦嶢下軍將 | [《史記・留侯世家》][1679] | [JSON](us5_6hk_3qm_A.json) |

</details>

<details><summary><code>uti_8b5_tcd</code> 蔡款（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 蔡款 | [《三國志・張顧諸葛步傳》][1543] | [JSON](uti_8b5_tcd.json) |
| `A` | 蔡條 | [《三國志・張顧諸葛步傳》][1543] | [JSON](uti_8b5_tcd_A.json) |
| `B` | 蔡機 | [《三國志・張顧諸葛步傳》][1543] | [JSON](uti_8b5_tcd_B.json) |

</details>

<details><summary><code>uud_qa6_4u1</code> 郁（杞平公）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 郁（杞平公） | [《史記・陳杞世家》][1660] | [JSON](uud_qa6_4u1.json) |
| `A` | 成（杞悼公） | [《史記・陳杞世家》][1660] | [JSON](uud_qa6_4u1_A.json) |
| `AA` | 乞（杞隱公） | [《史記・陳杞世家》][1660] | [JSON](uud_qa6_4u1_AA.json) |

</details>

<details><summary><code>v0t_lw5_yr1</code> 李敏〔漢河內太守〕（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李敏〔漢河內太守〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][347] | [JSON](v0t_lw5_yr1.json) |
| `A` | 李信〔李胤父〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][347]、[《新唐書・宰相世系二上》][2217] | [JSON](v0t_lw5_yr1_A.json) |
| `AA` | 李胤 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][347] | [JSON](v0t_lw5_yr1_AA.json) |
| `AAA` | 李固〔字萬基〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][347] | [JSON](v0t_lw5_yr1_AAA.json) |
| `AAAA` | 李志〔字彥道〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][347] | [JSON](v0t_lw5_yr1_AAAA.json) |
| `AAB` | 李真長〔太僕卿〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][347] | [JSON](v0t_lw5_yr1_AAB.json) |
| `AAC` | 李修〔太弟中庶子〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][347] | [JSON](v0t_lw5_yr1_AAC.json) |

</details>

<details><summary><code>v4f_db2_eqv</code> 潘璋〔字文珪〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 潘璋〔字文珪〕 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1576] | [JSON](v4f_db2_eqv.json) |
| `A` | 潘平 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1576] | [JSON](v4f_db2_eqv_A.json) |

</details>

<details><summary><code>v7u_l04_724</code> 愛新覺羅永諲（禮親王）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 愛新覺羅永諲（禮親王） | [《清史稿・卷216》][1444] | [JSON](v7u_l04_724.json) |
| `A` | 愛新覺羅麟趾（禮親王） | [《清史稿・卷216》][1444] | [JSON](v7u_l04_724_A.json) |

</details>

<details><summary><code>v8m_39s_b9x</code> 寇脩之（字延期，寇讚、寇謙之父）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 寇脩之（字延期，寇讚、寇謙之父） | [《魏書・薛辯 寇贊 酈範 韓秀 堯暄》][2189] | [JSON](v8m_39s_b9x.json) |
| `A` | 寇讚（字奉國） | [《魏書・薛辯 寇贊 酈範 韓秀 堯暄》][2189] | [JSON](v8m_39s_b9x_A.json) |
| `B` | 寇謙之（字輔真，嵩高道士） | [《魏書・薛辯 寇贊 酈範 韓秀 堯暄》][2189] | [JSON](v8m_39s_b9x_B.json) |

</details>

<details><summary><code>v8q_vsn_lno</code> 齊獻武王〔楊孝邕應盟〕（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 齊獻武王〔楊孝邕應盟〕 | [《北史・高祖神武帝 世宗文襄帝》][10]、[《北史・后妃上》][11] | [JSON](v8q_vsn_lno.json) |
| `A` | 高澄（北齊文襄帝） | [《北史・高祖神武帝 世宗文襄帝》][10]、[《北史・后妃下》][12] | [JSON](v8q_vsn_lno_A.json) |
| `B` | 高氏（北魏孝武帝皇后） | [《北史・后妃上》][11] | [JSON](v8q_vsn_lno_B.json) |
| `C` | 高氏（東魏孝靜帝皇后） | [《北史・后妃上》][11] | [JSON](v8q_vsn_lno_C.json) |

</details>

<details><summary><code>v9c_ciy_5ba</code> 士賜（士燮父，日南太守）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 士賜（士燮父，日南太守） | [《三國志・劉繇太史慈士燮傳》][1510] | [JSON](v9c_ciy_5ba.json) |
| `A` | 士燮〔交阯，字威彥〕 | [《三國志・劉繇太史慈士燮傳》][1510] | [JSON](v9c_ciy_5ba_A.json) |
| `AA` | 士廞（士燮子，質於吳） | [《三國志・劉繇太史慈士燮傳》][1510] | [JSON](v9c_ciy_5ba_AA.json) |
| `AB` | 士徽 | [《三國志・劉繇太史慈士燮傳》][1510] | [JSON](v9c_ciy_5ba_AB.json) |

</details>

<details><summary><code>v9j_1fp_kma</code> 檀憑（宋書卷九十七所載檀和之父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 檀憑（宋書卷九十七所載檀和之父） | [《宋書・夷蠻》][2104] | [JSON](v9j_1fp_kma.json) |
| `A` | 檀和之（雲杜縣子） | [《宋書・夷蠻》][2104] | [JSON](v9j_1fp_kma_A.json) |

</details>

<details><summary><code>va2_iz4_653</code> 全柔〔全琮父、桂陽太守〕（9 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 全柔〔全琮父、桂陽太守〕 | [《三國志・賀全呂周鍾離傳》][1611] | [JSON](va2_iz4_653.json) |
| `A` | 全琮 | [《三國志・賀全呂周鍾離傳》][1611] | [JSON](va2_iz4_653_A.json) |
| `AA` | 全寄 | [《三國志・張顧諸葛步傳》][1540] | [JSON](va2_iz4_653_AA.json) |
| `AB` | 全緒 | [《三國志・張顧諸葛步傳》][1540]、[《三國志・賀全呂周鍾離傳》][1611] | [JSON](va2_iz4_653_AB.json) |
| `ABA` | 全禕 | [《三國志・三嗣主傳》][1504]、[《三國志・妃嬪傳》][1519]、[《三國志・賀全呂周鍾離傳》][1611] | [JSON](va2_iz4_653_ABA.json) |
| `ABB` | 全氏〔全緒一子，以東關功封亭侯〕 | [《三國志・賀全呂周鍾離傳》][1611] | [JSON](va2_iz4_653_ABB.json) |
| `ABC` | 全儀 | [《三國志・三嗣主傳》][1504]、[《三國志・妃嬪傳》][1519]、[《三國志・賀全呂周鍾離傳》][1611] | [JSON](va2_iz4_653_ABC.json) |
| `AC` | 全吳〔全琮小子、孫權外孫〕 | [《三國志・賀全呂周鍾離傳》][1611] | [JSON](va2_iz4_653_AC.json) |
| `AD` | 全懌 | [《三國志・賀全呂周鍾離傳》][1611] | [JSON](va2_iz4_653_AD.json) |

</details>

<details><summary><code>vbr_ff1_yc4</code> 主父偃（平津侯主父列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 主父偃 | [《史記・平津侯主父列傳》][1736] | [JSON](vbr_ff1_yc4.json) |
| `A` | 主父偃女（齊悼惠王世家未名者） | [《史記・齊悼惠王世家》][1676] | [JSON](vbr_ff1_yc4_A.json) |

</details>

<details><summary><code>vcd_ee3_q63</code> 劉鍾（字世之）（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉鍾（字世之） | [《宋書・孫處 蒯恩 劉鍾 虞丘進》][1963] | [JSON](vcd_ee3_q63.json) |
| `A` | 劉敬義（劉鍾子） | [《宋書・孫處 蒯恩 劉鍾 虞丘進》][1958]、[《宋書・孫處 蒯恩 劉鍾 虞丘進》][1962] | [JSON](vcd_ee3_q63_A.json) |
| `AA` | 劉國重（劉敬義子） | [《南齊書・徐孝嗣 沈文季》][1083]、[《宋書・孫處 蒯恩 劉鍾 虞丘進》][1958]、[《宋書・孫處 蒯恩 劉鍾 虞丘進》][1960] | [JSON](vcd_ee3_q63_AA.json) |
| `B` | 劉敬順（劉鍾次子） | [《宋書・孫處 蒯恩 劉鍾 虞丘進》][1958] | [JSON](vcd_ee3_q63_B.json) |
| `BA` | 劉國須（劉敬順子） | [《宋書・孫處 蒯恩 劉鍾 虞丘進》][1958]、[《宋書・孫處 蒯恩 劉鍾 虞丘進》][1959] | [JSON](vcd_ee3_q63_BA.json) |

</details>

<details><summary><code>vcm_d77_tsz</code> 昌〔祖沖之祖〕（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 昌〔祖沖之祖〕 | [《南齊書・文學》][1140] | [JSON](vcm_d77_tsz.json) |
| `A` | 朔之〔祖沖之父〕 | [《南齊書・文學》][1140] | [JSON](vcm_d77_tsz_A.json) |
| `AA` | 祖沖之 | [《南齊書・文學》][1140] | [JSON](vcm_d77_tsz_AA.json) |

</details>

<details><summary><code>vcx_xzo_9bw</code> 滕冑（滕胤父，為孫權潤色書疏）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 滕冑（滕胤父，為孫權潤色書疏） | [《三國志・諸葛滕二孫濮陽傳》][1633] | [JSON](vcx_xzo_9bw.json) |
| `A` | 滕胤 | [《三國志・諸葛滕二孫濮陽傳》][1631] | [JSON](vcx_xzo_9bw_A.json) |
| `AA` | 滕氏〔滕胤女、吳纂妻〕 | [《三國志・妃嬪傳》][1521] | [JSON](vcx_xzo_9bw_AA.json) |

</details>

<details><summary><code>vcz_cx7_88z</code> 李宣〔鄴郡守〕（17 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李宣〔鄴郡守〕 | [新唐書卷72上宰相世系表（選列）][2351] | [JSON](vcz_cx7_88z.json) |
| `A` | 李貴〔李弼祖〕 | [《故周大將軍汝南郡公徒何府君墓誌・節錄》][128]、[《周書・列傳第7 寇洛 李弼 弟標 于謹 子寔》][2271]、[新唐書卷72上宰相世系表（選列）][2351] | [JSON](vcz_cx7_88z_A.json) |
| `AA` | 李永 | [《北史・李弼 宇文貴 侯莫陳崇 王雄》][29]、[《故周大將軍汝南郡公徒何府君墓誌・節錄》][128]、[《周書・列傳第7 寇洛 李弼 弟標 于謹 子寔》][2271]、[新唐書卷72上宰相世系表（選列）][2351] | [JSON](vcz_cx7_88z_AA.json) |
| `AAA` | 李弼 | [《周書・列傳第7 寇洛 李弼 弟標 于謹 子寔》][2271] | [JSON](vcz_cx7_88z_AAA.json) |
| `AAAA` | 李曜 | [《北史・李弼 宇文貴 侯莫陳崇 王雄》][29] | [JSON](vcz_cx7_88z_AAAA.json) |
| `AAAAA` | 李寬〔蒲山郡公〕 | [《北史・李弼 宇文貴 侯莫陳崇 王雄》][29] | [JSON](vcz_cx7_88z_AAAAA.json) |
| `AAAAAA` | 李密 | [《北史・李弼 宇文貴 侯莫陳崇 王雄》][29]、[《隋書・列傳第35 楊玄感 李密》][2155]、[《新唐書・李密》][2227]、[新唐書卷72上宰相世系表（選列）][2351] | [JSON](vcz_cx7_88z_AAAAAA.json) |
| `AAAAAAA` | 李知古 | [新唐書卷72上宰相世系表（選列）][2351] | [JSON](vcz_cx7_88z_AAAAAAA.json) |
| `AAAB` | 李暉 | [《北史・李弼 宇文貴 侯莫陳崇 王雄》][29] | [JSON](vcz_cx7_88z_AAAB.json) |
| `AAAC` | 李衍 | [《北史・李弼 宇文貴 侯莫陳崇 王雄》][29]、[《隋書・列傳第19 王長述 李衍 伊婁謙 田仁恭 元亨 杜整 李徹 崔彭》][2137]、[《周書・列傳第7 寇洛 李弼 弟標 于謹 子寔》][2271] | [JSON](vcz_cx7_88z_AAAC.json) |
| `AAACA` | 李仲威 | [《北史・李弼 宇文貴 侯莫陳崇 王雄》][29]、[《隋書・列傳第19 王長述 李衍 伊婁謙 田仁恭 元亨 杜整 李徹 崔彭》][2137] | [JSON](vcz_cx7_88z_AAACA.json) |
| `AAAD` | 李綸 | [《北史・李弼 宇文貴 侯莫陳崇 王雄》][29]、[《周書・列傳第7 寇洛 李弼 弟標 于謹 子寔》][2271] | [JSON](vcz_cx7_88z_AAAD.json) |
| `AAADA` | 李長雅 | [《北史・李弼 宇文貴 侯莫陳崇 王雄》][29]、[《周書・列傳第7 寇洛 李弼 弟標 于謹 子寔》][2271] | [JSON](vcz_cx7_88z_AAADA.json) |
| `AAAE` | 李晏 | [《北史・李弼 宇文貴 侯莫陳崇 王雄》][29]、[《周書・列傳第7 寇洛 李弼 弟標 于謹 子寔》][2271] | [JSON](vcz_cx7_88z_AAAE.json) |
| `AAAEA` | 李憬 | [《北史・李弼 宇文貴 侯莫陳崇 王雄》][29]、[《周書・列傳第7 寇洛 李弼 弟標 于謹 子寔》][2271] | [JSON](vcz_cx7_88z_AAAEA.json) |
| `AAAF` | 李椿 | [《周書・列傳第7 寇洛 李弼 弟標 于謹 子寔》][2271] | [JSON](vcz_cx7_88z_AAAF.json) |
| `AAB` | 李㯹 | [《周書・列傳第7 寇洛 李弼 弟標 于謹 子寔》][2271] | [JSON](vcz_cx7_88z_AAB.json) |

</details>

<details><summary><code>vew_yxo_3j1</code> 甘寧（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 甘寧 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1571] | [JSON](vew_yxo_3j1.json) |
| `A` | 甘瓌〔甘寧子〕 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1571] | [JSON](vew_yxo_3j1_A.json) |

</details>

<details><summary><code>vfh_ufx_cdv</code> 張慶之（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張慶之 | [《崔鴻墓誌・節錄》][121]、[《崔混墓誌・節錄》][122] | [JSON](vfh_ufx_cdv.json) |
| `A` | 張氏（崔鴻妻） | [《崔混墓誌・節錄》][122] | [JSON](vfh_ufx_cdv_A.json) |

</details>

<details><summary><code>vfu_y18_ovs</code> 郝迴（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 郝迴 | [新唐書卷73下宰相世系表（選列）][2354] | [JSON](vfu_y18_ovs.json) |
| `A` | 郝破敵 | [新唐書卷73下宰相世系表（選列）][2354] | [JSON](vfu_y18_ovs_A.json) |

</details>

<details><summary><code>vfy_bek_4n1</code> 武三思（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 武三思 | [《新唐書・三宗諸子》][2225] | [JSON](vfy_bek_4n1.json) |
| `A` | 武氏〔方城縣主〕 | [《薛崇簡墓誌・節錄》][145] | [JSON](vfy_bek_4n1_A.json) |
| `B` | 武崇訓 | [《新唐書・三宗諸子》][2225] | [JSON](vfy_bek_4n1_B.json) |

</details>

<details><summary><code>vgg_tso_418</code> 月氏王（被殺）（大宛列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 月氏王（被殺） | [《史記・大宛列傳》][1747] | [JSON](vgg_tso_418.json) |
| `A` | 月氏太子（繼王） | [《史記・大宛列傳》][1747] | [JSON](vgg_tso_418_A.json) |

</details>

<details><summary><code>vhw_07a_wzm</code> 孔惔（淳之祖）（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孔惔（淳之祖） | [《宋書・隱逸》][2102] | [JSON](vhw_07a_wzm.json) |
| `A` | 孔粲（淳之父） | [《宋書・隱逸》][2102] | [JSON](vhw_07a_wzm_A.json) |
| `AA` | 孔淳之 | [《宋書・隱逸》][2102] | [JSON](vhw_07a_wzm_AA.json) |
| `AAA` | 孔尚 | [《宋書・隱逸》][2102] | [JSON](vhw_07a_wzm_AAA.json) |
| `AB` | 孔默之 | [《宋書・隱逸》][2102] | [JSON](vhw_07a_wzm_AB.json) |
| `ABA` | 孔熙先 | [《宋書・胡藩 劉康祖 垣護之 張興世》][1976]、[《宋書・胡藩 劉康祖 垣護之 張興世》][1983]、[《宋書・隱逸》][2102] | [JSON](vhw_07a_wzm_ABA.json) |

</details>

<details><summary><code>vji_mqe_2dj</code> 配〔郭淮弟，字仲南〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 配〔郭淮弟，字仲南〕 | [《三國志・滿田牽郭傳》][1484] | [JSON](vji_mqe_2dj.json) |
| `A` | 展〔郭配子，字泰舒〕 | [《三國志・滿田牽郭傳》][1484] | [JSON](vji_mqe_2dj_A.json) |

</details>

<details><summary><code>vl3_bta_0h1</code> 全尚（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 全尚 | [《三國志・諸葛滕二孫濮陽傳》][1631] | [JSON](vl3_bta_0h1.json) |
| `A` | 全氏〔孫亮皇后、全尚女〕 | [《三國志・三嗣主傳》][1504]、[《三國志・妃嬪傳》][1519] | [JSON](vl3_bta_0h1_A.json) |
| `B` | 全紀（全尚子，黃門侍郎） | [《三國志・諸葛滕二孫濮陽傳》][1631] | [JSON](vl3_bta_0h1_B.json) |

</details>

<details><summary><code>vna_am7_jn5</code> 韋賢（張丞相列傳候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 韋賢 | [《史記・張丞相列傳》][1720] | [JSON](vna_am7_jn5.json) |
| `A` | 韋玄成 | [《史記・張丞相列傳》][1720] | [JSON](vna_am7_jn5_A.json) |
| `B` | 韋賢長子未名 | [《史記・張丞相列傳》][1720] | [JSON](vna_am7_jn5_B.json) |

</details>

<details><summary><code>vpu_ikf_hdu</code> 潘滿〔潘尼父、平原內史〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 潘滿〔潘尼父、平原內史〕 | [《晉書・夏侯湛 潘岳 張載》][384] | [JSON](vpu_ikf_hdu.json) |
| `A` | 潘尼〔字正叔、太常卿〕 | [《晉書・夏侯湛 潘岳 張載》][384] | [JSON](vpu_ikf_hdu_A.json) |

</details>

<details><summary><code>vpv_xx8_o0o</code> 李暅〔溫嶠妻父〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李暅〔溫嶠妻父〕 | [《世說新語・假譎》][1823] | [JSON](vpv_xx8_o0o.json) |
| `A` | 李氏〔高平、溫嶠妻〕 | — | [JSON](vpv_xx8_o0o_A.json) |

</details>

<details><summary><code>vpy_180_2oi</code> 昧〔裴松之祖〕（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 昧〔裴松之祖〕 | [《南史・范泰　荀伯子　徐廣　鄭鮮之　裴松之　何承天》][1356]、[《宋書・鄭鮮之 裴松之 何承天》][2034] | [JSON](vpy_180_2oi.json) |
| `A` | 珪〔裴松之父〕 | [《南史・范泰　荀伯子　徐廣　鄭鮮之　裴松之　何承天》][1356]、[《宋書・鄭鮮之 裴松之 何承天》][2034] | [JSON](vpy_180_2oi_A.json) |
| `AA` | 裴松之 | [《南史・范泰　荀伯子　徐廣　鄭鮮之　裴松之　何承天》][1356]、[《宋書・鄭鮮之 裴松之 何承天》][2034] | [JSON](vpy_180_2oi_AA.json) |
| `AAA` | 駰〔裴松之子〕 | [《南史・范泰　荀伯子　徐廣　鄭鮮之　裴松之　何承天》][1356] | [JSON](vpy_180_2oi_AAA.json) |
| `AAAA` | 昭明〔裴子野父〕 | [《南史・范泰　荀伯子　徐廣　鄭鮮之　裴松之　何承天》][1356] | [JSON](vpy_180_2oi_AAAA.json) |
| `AAAAA` | 裴子野 | [《南史・范泰　荀伯子　徐廣　鄭鮮之　裴松之　何承天》][1356] | [JSON](vpy_180_2oi_AAAAA.json) |
| `AAAAAA` | 謇〔子野子；南史作騫〕 | [《梁書・裴子野 顧協 徐摛 鮑泉》][863]、[《南史・范泰　荀伯子　徐廣　鄭鮮之　裴松之　何承天》][1356] | [JSON](vpy_180_2oi_AAAAAA.json) |

</details>

<details><summary><code>vs4_n7e_1qh</code> 武（曹繆公）（8 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 武（曹繆公） | [《史記・管蔡世家》][1659] | [JSON](vs4_n7e_1qh.json) |
| `A` | 終生（曹桓公） | [《史記・管蔡世家》][1659] | [JSON](vs4_n7e_1qh_A.json) |
| `AA` | 夕姑（曹莊公） | [《史記・管蔡世家》][1659] | [JSON](vs4_n7e_1qh_AA.json) |
| `AAA` | 夷（曹釐公） | [《史記・管蔡世家》][1659] | [JSON](vs4_n7e_1qh_AAA.json) |
| `AAAA` | 班（曹昭公） | [《史記・管蔡世家》][1659] | [JSON](vs4_n7e_1qh_AAAA.json) |
| `AAAAA` | 襄（曹共公） | [《史記・管蔡世家》][1659] | [JSON](vs4_n7e_1qh_AAAAA.json) |
| `AAAAAA` | 壽（曹文公） | [《史記・管蔡世家》][1659] | [JSON](vs4_n7e_1qh_AAAAAA.json) |
| `AAAAAAA` | 彊（曹宣公） | [《史記・管蔡世家》][1659] | [JSON](vs4_n7e_1qh_AAAAAAA.json) |

</details>

<details><summary><code>vs9_1es_k35</code> 田氏（鄭阿春前夫）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 田氏（鄭阿春前夫） | [《晉書・后妃下》][316] | [JSON](vs9_1es_k35.json) |
| `A` | 鄭阿春前婚所生子（未名） | [《晉書・后妃下》][316] | [JSON](vs9_1es_k35_A.json) |

</details>

<details><summary><code>vtu_yuj_kdz</code> 齊王建（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 齊王建 | [《史記・秦始皇本紀》][1647]、[《史記・田儋列傳》][1718] | [JSON](vtu_yuj_kdz.json) |
| `*A` | 田安 | [《史記・項羽本紀》][1648]、[《史記・田儋列傳》][1718] | [JSON](vtu_yuj_kdz_%2AA.json) |

</details>

<details><summary><code>vty_3n0_0ed</code> 病疽卒父（孫吳列傳候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 病疽卒父 | [《史記・孫子吳起列傳》][1689] | [JSON](vty_3n0_0ed.json) |
| `A` | 病疽卒 | [《史記・孫子吳起列傳》][1689] | [JSON](vty_3n0_0ed_A.json) |

</details>

<details><summary><code>vwm_w8o_188</code> 桓範（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 桓範 | [《三國志・諸夏侯曹傳》][1461] | [JSON](vwm_w8o_188.json) |
| `A` | 桓範子 | [《三國志・諸夏侯曹傳》][1461] | [JSON](vwm_w8o_188_A.json) |

</details>

<details><summary><code>vwy_7cv_69j</code> 桓子（趙世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 桓子 | [《史記・趙世家》][1667] | [JSON](vwy_7cv_69j.json) |
| `A` | 桓子之子（趙世家未名者） | [《史記・趙世家》][1667] | [JSON](vwy_7cv_69j_A.json) |

</details>

<details><summary><code>vzp_xqn_w3p</code> 張布（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張布 | [《三國志・三嗣主傳》][1505] | [JSON](vzp_xqn_w3p.json) |
| `A` | 張氏〔張布女、孫皓美人〕 | [《三國志・妃嬪傳》][1515] | [JSON](vzp_xqn_w3p_A.json) |
| `B` | 張氏〔張布長女、馮純前妻〕 | [《三國志・妃嬪傳》][1515] | [JSON](vzp_xqn_w3p_B.json) |

</details>

<details><summary><code>w0d_iri_t3m</code> 許嘉（平恩侯）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 許嘉（平恩侯） | [《漢書・外戚傳》][179] | [JSON](w0d_iri_t3m.json) |
| `A` | 許氏（孝成許皇后） | [《漢書・外戚傳》][179] | [JSON](w0d_iri_t3m_A.json) |

</details>

<details><summary><code>w0o_kpn_mvo</code> 唐從心（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 唐從心 | [《舊唐書・列傳第八: 唐儉 長孫順德 劉弘基 殷嶠 劉政會 柴紹 武士彠》][714] | [JSON](w0o_kpn_mvo.json) |
| `A` | 唐晙 | [《舊唐書・列傳第八: 唐儉 長孫順德 劉弘基 殷嶠 劉政會 柴紹 武士彠》][714] | [JSON](w0o_kpn_mvo_A.json) |

</details>

<details><summary><code>w24_xki_l2n</code> 崔邪利（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 崔邪利 | [《南齊書・孝義》][1152] | [JSON](w24_xki_l2n.json) |
| `A` | 崔懷慎（清河東武城，南史作懷順） | [《南齊書・孝義》][1152] | [JSON](w24_xki_l2n_A.json) |

</details>

<details><summary><code>w3a_mm0_hw1</code> 劉昶（平原劉懷珍祖）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 劉昶（平原劉懷珍祖） | [《南齊書・劉懷珍 李安民 王玄載》][983] | [JSON](w3a_mm0_hw1.json) |
| `*A` | 劉懷珍（字道玉） | [《南齊書・劉懷珍 李安民 王玄載》][983]、[《南齊書・劉懷珍 李安民 王玄載》][986]、[《南史・庾杲之　王諶　孔珪　劉懷珍》][1387] | [JSON](w3a_mm0_hw1_%2AA.json) |

</details>

<details><summary><code>w3t_yhv_rcr</code> 愛新覺羅載敦（怡親王）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 愛新覺羅載敦（怡親王） | [《清史稿・卷220》][1450]、[《清史稿》卷164（宗支表格選錄）][2349] | [JSON](w3t_yhv_rcr.json) |
| `A` | 愛新覺羅溥靜（怡親王） | [《清史稿・卷24》][1438]、[《清史稿・卷220》][1450]、[《清史稿》卷164（宗支表格選錄）][2349] | [JSON](w3t_yhv_rcr_A.json) |

</details>

<details><summary><code>w44_37v_bcb</code> 和（宋穆公）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 和（宋穆公） | [《史記・宋微子世家》][1662] | [JSON](w44_37v_bcb.json) |
| `A` | 馮（宋莊公） | [《史記・宋微子世家》][1662] | [JSON](w44_37v_bcb_A.json) |
| `AA` | 捷（宋湣公） | [《史記・宋微子世家》][1662] | [JSON](w44_37v_bcb_AA.json) |

</details>

<details><summary><code>w44_xqc_lhx</code> 趙允讓（宋濮安懿王）（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 趙允讓（宋濮安懿王） | [《宋史・本紀第十三 英宗》][1837] | [JSON](w44_xqc_lhx.json) |
| `A` | 趙曙（宋英宗） | [《宋史・本紀第十三 英宗》][1837]、[《宋史・本紀第十四 神宗一》][1838]、[《宋史・后妃上》][1849] | [JSON](w44_xqc_lhx_A.json) |
| `AA` | 趙頊（宋神宗） | [《宋史・本紀第十四 神宗一》][1838]、[《宋史・本紀第十七 哲宗一》][1839]、[《宋史・本紀第十九 徽宗一》][1840]、[《宋史・后妃上》][1849]、[《宋史・后妃下》][1850] | [JSON](w44_xqc_lhx_AA.json) |
| `AAA` | 趙佶（宋徽宗） | [《宋史・本紀第十九 徽宗一》][1840]、[《宋史・本紀第二十三 欽宗》][1841]、[《宋史・本紀第二十四 高宗一》][1842] | [JSON](w44_xqc_lhx_AAA.json) |
| `AAAA` | 趙構（宋高宗） | [《宋史・本紀第二十四 高宗一》][1842] | [JSON](w44_xqc_lhx_AAAA.json) |
| `AAAB` | 趙桓（宋欽宗） | [《宋史・本紀第二十三 欽宗》][1841] | [JSON](w44_xqc_lhx_AAAB.json) |
| `AAB` | 趙煦（宋哲宗） | [《宋史・本紀第十七 哲宗一》][1839]、[《宋史・后妃下》][1850] | [JSON](w44_xqc_lhx_AAB.json) |

</details>

<details><summary><code>w5x_5os_6i0</code> 盧敬（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 盧敬 | [《舊唐書・列傳第四十四: 蘇味道 李嶠 崔融 盧藏用 徐彥伯》][761] | [JSON](w5x_5os_6i0.json) |
| `A` | 盧藏用 | [《舊唐書・列傳第四十四: 蘇味道 李嶠 崔融 盧藏用 徐彥伯》][761] | [JSON](w5x_5os_6i0_A.json) |

</details>

<details><summary><code>w7g_m9m_4la</code> 庾道驥（庾易父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 庾道驥（庾易父） | [《南齊書・高逸》][1150] | [JSON](w7g_m9m_4la.json) |
| `A` | 庾易（字幼簡） | [《南齊書・高逸》][1150] | [JSON](w7g_m9m_4la_A.json) |

</details>

<details><summary><code>w8j_vnd_rs4</code> 傅寬（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 傅寬 | [《漢書・樊酈滕灌傅靳周傳》][166] | [JSON](w8j_vnd_rs4.json) |
| `A` | 傅精 | [《史記・傅靳蒯成列傳》][1722]、[《史記・高祖功臣侯者年表》][2338] | [JSON](w8j_vnd_rs4_A.json) |
| `AA` | 傅則 | [《史記・傅靳蒯成列傳》][1722]、[《史記・高祖功臣侯者年表》][2338] | [JSON](w8j_vnd_rs4_AA.json) |
| `AAA` | 傅偃 | [《史記・高祖功臣侯者年表》][2338] | [JSON](w8j_vnd_rs4_AAA.json) |

</details>

<details><summary><code>w9b_n1i_kar</code> 安王（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 安王 | [《史記・周本紀》][1645] | [JSON](w9b_n1i_kar.json) |
| `A` | 烈王 | [《史記・周本紀》][1645] | [JSON](w9b_n1i_kar_A.json) |

</details>

<details><summary><code>wc5_hn7_a5w</code> 羊繇（車騎掾）（6 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 羊繇（車騎掾） | [《世說新語・方正》][1775] | [JSON](wc5_hn7_a5w.json) |
| `A` | 羊忱（字長和） | [《世說新語・方正》][1775] | [JSON](wc5_hn7_a5w_A.json) |
| `AA` | 羊權（黃門郎） | [《南史・羊欣　羊玄保　沈演之　江夷　江秉之》][1360] | [JSON](wc5_hn7_a5w_AA.json) |
| `AAA` | 羊不疑（桂陽太守） | [《南史・羊欣　羊玄保　沈演之　江夷　江秉之》][1360] | [JSON](wc5_hn7_a5w_AAA.json) |
| `AAAA` | 羊徽（字敬猷） | [《南史・羊欣　羊玄保　沈演之　江夷　江秉之》][1360] | [JSON](wc5_hn7_a5w_AAAA.json) |
| `AAAB` | 羊欣 | [《南齊書・王僧虔 張緒》][1010]、[《南史・王曇首》][1279] | [JSON](wc5_hn7_a5w_AAAB.json) |

</details>

<details><summary><code>wch_0gk_whm</code> 郗燁（南史作曄，郗徽父）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 郗燁（南史作曄，郗徽父） | [《梁書・皇后》][788] | [JSON](wch_0gk_whm.json) |
| `A` | 郗泛（郗燁子） | [《梁書・皇后》][788] | [JSON](wch_0gk_whm_A.json) |
| `B` | 郗徽 | [《梁書・皇后》][788]、[《南史・后妃下》][1210] | [JSON](wch_0gk_whm_B.json) |

</details>

<details><summary><code>wdv_sir_mbd</code> 博爾濟吉特寨桑（清忠親王）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 博爾濟吉特寨桑（清忠親王） | [《清史稿・卷214》][1442] | [JSON](wdv_sir_mbd.json) |
| `A` | 博爾濟吉特氏（清孝莊文皇后） | [《清史稿・卷214》][1442] | [JSON](wdv_sir_mbd_A.json) |

</details>

<details><summary><code>we4_jj1_9ic</code> 周敏〔周訪父、左中郎將〕（8 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 周敏〔周訪父、左中郎將〕 | [《晉書・周處 周訪》][418]、[《晉書・周處 周訪》][429] | [JSON](we4_jj1_9ic.json) |
| `A` | 周訪 | [《晉書・周處 周訪》][418] | [JSON](we4_jj1_9ic_A.json) |
| `AA` | 周訪女〔陶瞻妻、未名〕 | [《晉書・周處 周訪》][418] | [JSON](we4_jj1_9ic_AA.json) |
| `AB` | 周光〔斬錢鳳〕 | [《晉書・周處 周訪》][420] | [JSON](we4_jj1_9ic_AB.json) |
| `AC` | 周撫 | [《晉書・周處 周訪》][419] | [JSON](we4_jj1_9ic_AC.json) |
| `ACA` | 周楚 | [《晉書・周處 周訪》][415] | [JSON](we4_jj1_9ic_ACA.json) |
| `ACAA` | 周詩〔周楚子、平李高〕 | [《晉書・周處 周訪》][415] | [JSON](we4_jj1_9ic_ACAA.json) |
| `ACAB` | 周瓊〔周楚嗣子、梁州刺史〕 | [《晉書・周處 周訪》][423] | [JSON](we4_jj1_9ic_ACAB.json) |

</details>

<details><summary><code>wip_vh5_2zm</code> 朱綽〔襄陽戰時〕（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 朱綽〔襄陽戰時〕 | [《宋書・朱齡石 毛脩之 傅弘之》][1945]、[《宋書・朱齡石 毛脩之 傅弘之》][1948] | [JSON](wip_vh5_2zm.json) |
| `A` | 朱齡石 | [《宋書・朱齡石 毛脩之 傅弘之》][1950] | [JSON](wip_vh5_2zm_A.json) |
| `AA` | 朱景符 | [《宋書・朱齡石 毛脩之 傅弘之》][1945]、[《宋書・朱齡石 毛脩之 傅弘之》][1946]、[《宋書・朱齡石 毛脩之 傅弘之》][1949] | [JSON](wip_vh5_2zm_AA.json) |
| `AAA` | 朱祖宣 | [《宋書・朱齡石 毛脩之 傅弘之》][1945]、[《宋書・朱齡石 毛脩之 傅弘之》][1946] | [JSON](wip_vh5_2zm_AAA.json) |
| `AAB` | 朱隆 | [《宋書・朱齡石 毛脩之 傅弘之》][1945]、[《宋書・朱齡石 毛脩之 傅弘之》][1946]、[《宋書・朱齡石 毛脩之 傅弘之》][1951] | [JSON](wip_vh5_2zm_AAB.json) |

</details>

<details><summary><code>wjt_htu_081</code> 頭曼（匈奴列傳）（13 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 頭曼（匈奴列傳） | [《史記・匈奴列傳》][1734] | [JSON](wjt_htu_081.json) |
| `A` | 冒頓（匈奴列傳第6段） | [《史記・匈奴列傳》][1734] | [JSON](wjt_htu_081_A.json) |
| `AA` | 稽粥（匈奴列傳第18至20段） | [《史記・匈奴列傳》][1734] | [JSON](wjt_htu_081_AA.json) |
| `AAA` | 軍臣（匈奴列傳第27段） | [《史記・匈奴列傳》][1734] | [JSON](wjt_htu_081_AAA.json) |
| `AAAA` | 於單（匈奴列傳第31至32段） | [《史記・匈奴列傳》][1734] | [JSON](wjt_htu_081_AAAA.json) |
| `AAB` | 伊稚斜（匈奴列傳第31至32段） | [《史記・衛將軍驃騎列傳》][1735] | [JSON](wjt_htu_081_AAB.json) |
| `AABA` | 烏維（匈奴列傳第42至43段） | [《史記・匈奴列傳》][1734] | [JSON](wjt_htu_081_AABA.json) |
| `AABAA` | 烏師廬（匈奴列傳第49段） | [《史記・匈奴列傳》][1734] | [JSON](wjt_htu_081_AABAA.json) |
| `AABAAA` | 兒單于之子（未名） | [《史記・匈奴列傳》][1734] | [JSON](wjt_htu_081_AABAAA.json) |
| `AABB` | 呴犁湖（匈奴列傳第53段） | [《史記・匈奴列傳》][1734] | [JSON](wjt_htu_081_AABB.json) |
| `AABC` | 且鞮侯（匈奴列傳第56段） | [《史記・匈奴列傳》][1734] | [JSON](wjt_htu_081_AABC.json) |
| `AABCA` | 且鞮侯之女（未名，妻李陵者） | [《史記・李將軍列傳》][1733]、[《史記・匈奴列傳》][1734] | [JSON](wjt_htu_081_AABCA.json) |
| `B` | 少子（匈奴列傳第6段） | [《史記・匈奴列傳》][1734] | [JSON](wjt_htu_081_B.json) |

</details>

<details><summary><code>wtu_qvi_0rz</code> 李矩（李充父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 李矩（李充父） | [《晉書・文苑》][648] | [JSON](wtu_qvi_0rz.json) |
| `A` | 李充 | [《晉書・文苑》][648] | [JSON](wtu_qvi_0rz_A.json) |

</details>

<details><summary><code>wuz_yxe_b9k</code> 齊景公（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 齊景公 | [《史記・齊太公世家》][1656] | [JSON](wuz_yxe_b9k.json) |
| `A` | 齊悼公 | [《史記・齊太公世家》][1656] | [JSON](wuz_yxe_b9k_A.json) |
| `AA` | 齊簡公 | [《史記・齊太公世家》][1656] | [JSON](wuz_yxe_b9k_AA.json) |
| `B` | 孺子（齊） | [《史記・齊太公世家》][1656] | [JSON](wuz_yxe_b9k_B.json) |

</details>

<details><summary><code>wwi_1cy_1ui</code> 韓壽〔字德真〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 韓壽〔字德真〕 | [《晉書・鄭袤 李胤 盧欽 華表 石鑒 溫羨》][345]、[《晉書・愍懷太子》][372]、[《晉書・汝南王亮 楚王瑋 趙王倫 齊王冏 長沙王乂 成都王潁 河間王顒 東海王越》][443] | [JSON](wwi_1cy_1ui.json) |
| `A` | 韓壽女〔議婚未成〕 | [《晉書・愍懷太子》][372] | [JSON](wwi_1cy_1ui_A.json) |

</details>

<details><summary><code>wwt_o8m_vtt</code> 韓當（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 韓當 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1572] | [JSON](wwt_o8m_vtt.json) |
| `A` | 韓綜 | [《三國志・程黃韓蔣周陳董甘淩徐潘丁傳》][1572] | [JSON](wwt_o8m_vtt_A.json) |

</details>

[9]: https://zh.wikisource.org/w/index.php?oldid=1569321
[10]: https://zh.wikisource.org/w/index.php?oldid=2673659
[11]: https://zh.wikisource.org/w/index.php?oldid=2607487
[12]: https://zh.wikisource.org/w/index.php?oldid=7904752
[13]: https://zh.wikisource.org/w/index.php?oldid=7904752
[19]: https://zh.wikisource.org/w/index.php?oldid=2626493
[22]: https://zh.wikisource.org/w/index.php?oldid=14168301
[23]: https://zh.wikisource.org/w/index.php?oldid=14168303
[25]: https://zh.wikisource.org/w/index.php?oldid=14168317
[27]: https://zh.wikisource.org/w/index.php?title=北史/卷044&oldid=2183262
[28]: https://zh.wikisource.org/w/index.php?title=北史/卷044&oldid=2183262
[29]: https://zh.wikisource.org/w/index.php?oldid=14168382
[31]: https://zh.wikisource.org/w/index.php?oldid=14168385
[32]: https://zh.wikisource.org/w/index.php?oldid=11123013
[39]: https://zh.wikisource.org/w/index.php?oldid=14168403
[40]: https://zh.wikisource.org/w/index.php?oldid=1557656
[47]: https://zh.wikisource.org/w/index.php?oldid=2361318
[49]: https://zh.wikisource.org/w/index.php?oldid=8231316
[62]: https://zh.wikisource.org/w/index.php?oldid=2015446
[65]: https://zh.wikisource.org/w/index.php?oldid=2015446
[66]: https://commons.wikimedia.org/w/index.php?oldid=997527595
[73]: https://zh.wikisource.org/w/index.php?oldid=1488469
[80]: https://zh.wikisource.org/w/index.php?oldid=2261985
[83]: https://zh.wikisource.org/w/index.php?oldid=1544244
[86]: https://zh.wikisource.org/w/index.php?oldid=1544244
[88]: https://zh.wikisource.org/w/index.php?oldid=1544244
[89]: https://zh.wikisource.org/w/index.php?oldid=1544244
[90]: https://zh.wikisource.org/w/index.php?oldid=1544244
[95]: https://zh.wikisource.org/w/index.php?title=陳書/卷21&oldid=1511909
[117]: https://zh.wikisource.org/w/index.php?oldid=1530928
[120]: https://zh.wikisource.org/w/index.php?oldid=287616
[121]: https://www.sohu.com/a/259439652_258370
[122]: https://guji.10huan.com/Article/7147_7165.html
[123]: https://www.qiwentop.com/ji-zang/wen-zong-ji/tang-dai-mu-zhi-hui-bian-xu-ji/1/
[125]: https://higrid.net/show/ancient/87-57.html
[126]: https://www.chnmuseum.cn/zp/zpml/kgfjp/202111/P020220803537230322645.jpg
[128]: https://img.dpm.org.cn/Uploads/File/2020/02/18/u5e4bab6ab3fc7.pdf#page=12
[129]: https://imgsoflfg-1302780771.cos.ap-shanghai.myqcloud.com/lfgimgs/94b58f207eda4759b6d188b00fc826c6p5.jpg
[130]: https://lfglib.cn/wp-content/uploads/lfgimgs/gujicover/94b58f207eda4759b6d188b00fc826c6p1.jpg
[131]: https://www.newton.com.tw/wiki/劉應道/13002065
[133]: https://zh.wikipedia.org/w/index.php?title=李貞_(唐朝)&oldid=88835388
[134]: https://zh.wikisource.org/w/index.php?oldid=486699
[137]: https://tangclan.com/
[139]: https://www.i-repository.net/il/cont/01/G0000721f/000/756/000756292.jpg
[141]: https://www.sohu.com/a/279761580_738227
[142]: https://upload.wikimedia.org/wikipedia/commons/1/14/SSID-11568887_%E8%81%9A%E5%AD%B8%E8%BB%92%E5%8F%A2%E6%9B%B8_%E7%AC%AC4%E9%9B%86_%E9%9A%8B%E5%94%90%E7%9F%B3%E5%88%BB%E6%8B%BE%E9%81%BA_%E4%B8%8A.pdf#page=38
[145]: https://zh.wikipedia.org/w/index.php?title=薛崇简&oldid=93843978#墓志铭
[146]: https://zh.wikipedia.org/w/index.php?title=薛瓘&oldid=88835218
[148]: https://zh.wikisource.org/w/index.php?oldid=2620701
[153]: https://zh.wikisource.org/w/index.php?oldid=636080
[166]: https://zh.wikisource.org/w/index.php?title=漢書/卷041&oldid=2342290
[179]: https://zh.wikisource.org/w/index.php?oldid=8742343
[195]: https://zh.wikisource.org/w/index.php?oldid=14158299
[197]: https://github.com/kanripo/KR2a0009/blob/6db36b6dcbe843b825354c22e9be9193d0137c04/KR2a0009_009.txt
[199]: https://zh.wikisource.org/w/index.php?oldid=8737760
[208]: https://zh.wikisource.org/w/index.php?oldid=2191216
[209]: https://zh.wikisource.org/w/index.php?oldid=2191216
[210]: https://zh.wikisource.org/w/index.php?oldid=2191216
[213]: https://github.com/kanripo/KR2a0009/blob/6db36b6dcbe843b825354c22e9be9193d0137c04/KR2a0009_092.txt
[215]: https://github.com/kanripo/KR2a0009/blob/6db36b6dcbe843b825354c22e9be9193d0137c04/KR2a0009_094.txt
[220]: https://zh.wikisource.org/w/index.php?oldid=12727875
[235]: https://www.quanxue.cn/ls_zhengshi/jinshi/jinshi14.html
[236]: https://www.quanxue.cn/ls_zhengshi/jinshi/jinshi17.html
[289]: https://raw.githubusercontent.com/kanripo/KR2a0015/82291520954e5af1fdade894971a2f5810fd4e31/KR2a0015_008.txt
[306]: https://zh.wikisource.org/w/index.php?oldid=2479706
[310]: https://zh.wikisource.org/w/index.php?oldid=1543614
[316]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7032&oldid=1543614
[319]: https://zh.wikisource.org/w/index.php?oldid=14158634
[320]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7035&oldid=2506399
[324]: https://zh.wikisource.org/w/index.php?oldid=2108231
[328]: https://zh.wikisource.org/w/index.php?title=晉書/卷039&oldid=2108782
[330]: https://zh.wikisource.org/w/index.php?title=晉書/卷042&oldid=2180524
[337]: https://zh.wikisource.org/w/index.php?oldid=2618531
[339]: https://zh.wikisource.org/w/index.php?title=晉書/卷043&oldid=2618531
[345]: https://zh.wikisource.org/w/index.php?oldid=1775345
[347]: https://zh.wikisource.org/w/index.php?oldid=1775345
[348]: https://zh.wikisource.org/w/index.php?oldid=1775345
[350]: https://zh.wikisource.org/w/index.php?oldid=1775345
[352]: https://zh.wikisource.org/w/index.php?oldid=1775345
[361]: https://zh.wikisource.org/w/index.php?oldid=2305862
[367]: https://zh.wikisource.org/w/index.php?oldid=2604575
[372]: https://zh.wikisource.org/w/index.php?oldid=2595666
[378]: https://zh.wikisource.org/w/index.php?oldid=2605147
[380]: https://zh.wikisource.org/w/index.php?oldid=2605147
[384]: https://zh.wikisource.org/w/index.php?oldid=2316433
[386]: https://zh.wikisource.org/w/index.php?oldid=2316433
[388]: https://zh.wikisource.org/w/index.php?oldid=2316433
[398]: https://zh.wikisource.org/w/index.php?oldid=1557685
[408]: https://zh.wikisource.org/w/index.php?oldid=2413329
[415]: https://zh.wikisource.org/w/index.php?oldid=1775463
[418]: https://zh.wikisource.org/w/index.php?oldid=1775463
[419]: https://zh.wikisource.org/w/index.php?oldid=1775463
[420]: https://zh.wikisource.org/w/index.php?oldid=1775463
[423]: https://zh.wikisource.org/w/index.php?oldid=1775463
[424]: https://zh.wikisource.org/w/index.php?oldid=1775463
[429]: https://zh.wikisource.org/w/index.php?oldid=1775463
[434]: https://zh.wikisource.org/w/index.php?title=晉書/卷059&oldid=2650517
[441]: https://zh.wikisource.org/w/index.php?oldid=2650517
[443]: https://zh.wikisource.org/w/index.php?oldid=2650517
[446]: https://zh.wikisource.org/w/index.php?oldid=2650517
[447]: https://zh.wikisource.org/w/index.php?oldid=2650517
[462]: https://zh.wikisource.org/w/index.php?oldid=2413335
[466]: https://zh.wikisource.org/w/index.php?oldid=2413335
[467]: https://zh.wikisource.org/w/index.php?oldid=2413335
[479]: https://zh.wikisource.org/w/index.php?oldid=7903772
[483]: https://zh.wikisource.org/w/index.php?oldid=2629226
[484]: https://zh.wikisource.org/w/index.php?oldid=2629226
[488]: https://zh.wikisource.org/w/index.php?oldid=2629226
[491]: https://zh.wikisource.org/w/index.php?oldid=2025242
[492]: https://zh.wikisource.org/w/index.php?oldid=2025242
[504]: https://zh.wikisource.org/w/index.php?oldid=2622004
[530]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7065&oldid=1756144
[534]: https://zh.wikisource.org/w/index.php?oldid=1527632
[536]: https://zh.wikisource.org/w/index.php?oldid=1527632
[537]: https://zh.wikisource.org/w/index.php?oldid=1527632
[538]: https://zh.wikisource.org/w/index.php?oldid=1527632
[539]: https://zh.wikisource.org/w/index.php?oldid=1527632
[540]: https://zh.wikisource.org/w/index.php?oldid=1527632
[541]: https://zh.wikisource.org/w/index.php?oldid=1527632
[542]: https://zh.wikisource.org/w/index.php?oldid=1527632
[544]: https://zh.wikisource.org/w/index.php?oldid=1527632
[546]: https://zh.wikisource.org/w/index.php?oldid=2592755
[555]: https://zh.wikisource.org/w/index.php?oldid=2581578
[565]: https://zh.wikisource.org/w/index.php?oldid=2012453
[574]: https://zh.wikisource.org/w/index.php?oldid=2012453
[575]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7069&oldid=2012453
[578]: https://zh.wikisource.org/w/index.php?oldid=2595540
[584]: https://zh.wikisource.org/w/index.php?oldid=2595540
[586]: https://zh.wikisource.org/w/index.php?oldid=2595541
[590]: https://zh.wikisource.org/w/index.php?oldid=2595541
[591]: https://zh.wikisource.org/w/index.php?oldid=2595541
[592]: https://zh.wikisource.org/w/index.php?oldid=2595541
[593]: https://zh.wikisource.org/w/index.php?oldid=2595541
[595]: https://zh.wikisource.org/w/index.php?oldid=2595548
[601]: https://zh.wikisource.org/w/index.php?oldid=2296501
[602]: https://zh.wikisource.org/w/index.php?oldid=2296501
[605]: https://zh.wikisource.org/w/index.php?title=晉書/卷074&oldid=1536331
[607]: https://zh.wikisource.org/w/index.php?oldid=2645530
[626]: https://zh.wikisource.org/w/index.php?oldid=2180533
[633]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7079&oldid=2645985
[640]: https://zh.wikisource.org/w/index.php?oldid=2837495
[643]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7089&oldid=2835777
[648]: https://zh.wikisource.org/w/index.php?oldid=2835641
[658]: https://commons.wikimedia.org/w/index.php?oldid=979438884
[659]: https://zh.wikisource.org/w/index.php?oldid=2625341
[669]: https://zh.wikisource.org/w/index.php?title=晉書/卷098&oldid=2614273
[670]: https://zh.wikisource.org/w/index.php?oldid=2614273
[673]: https://zh.wikisource.org/w/index.php?title=晉書/卷099&oldid=2644703
[676]: https://zh.wikisource.org/w/index.php?oldid=2614279
[677]: https://zh.wikisource.org/w/index.php?title=%E6%99%89%E6%9B%B8%2F%E5%8D%B7100&oldid=2614279
[685]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_001.txt
[686]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_002.txt
[689]: https://zh.wikisource.org/w/index.php?oldid=2488779
[690]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_004.txt
[694]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_007.txt
[696]: https://zh.wikisource.org/w/index.php?oldid=2543063
[697]: https://zh.wikisource.org/w/index.php?oldid=2317162
[698]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_011.txt
[700]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_012.txt
[701]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_014.txt
[702]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_016.txt
[703]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_017.txt
[704]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_018.txt
[705]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_018.txt
[706]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_019.txt
[707]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_019.txt
[710]: https://zh.wikisource.org/w/index.php?oldid=2646536
[711]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_051.txt
[713]: https://zh.wikisource.org/w/index.php?oldid=14168859
[714]: https://zh.wikisource.org/w/index.php?oldid=14168859
[716]: https://zh.wikisource.org/w/index.php?oldid=14168867
[718]: https://zh.wikisource.org/w/index.php?oldid=1508179
[719]: https://zh.wikisource.org/w/index.php?oldid=2573897
[720]: https://zh.wikisource.org/w/index.php?oldid=14168875
[723]: https://zh.wikisource.org/w/index.php?oldid=14168877
[726]: https://zh.wikisource.org/w/index.php?oldid=14168881
[728]: https://zh.wikisource.org/w/index.php?oldid=14168883
[730]: https://zh.wikisource.org/w/index.php?oldid=14168887
[738]: https://zh.wikisource.org/w/index.php?oldid=14168894
[739]: https://zh.wikisource.org/w/index.php?oldid=2164590
[741]: https://zh.wikisource.org/w/index.php?oldid=2606315
[744]: https://zh.wikisource.org/w/index.php?oldid=14168905
[746]: https://zh.wikisource.org/w/index.php?oldid=14168911
[748]: https://zh.wikisource.org/w/index.php?oldid=2588763
[749]: https://zh.wikisource.org/w/index.php?oldid=14168913
[755]: https://zh.wikisource.org/w/index.php?oldid=2294034
[756]: https://github.com/kanripo/KR2a0026/blob/d9dad87d92de19bffeaf97a85c58d2967fafda92/KR2a0026_086.txt
[761]: https://zh.wikisource.org/w/index.php?oldid=14168943
[764]: https://zh.wikisource.org/w/index.php?oldid=14168698
[766]: https://zh.wikisource.org/w/index.php?oldid=1729539
[777]: https://github.com/kanripo/KR2a0018/blob/fa86a299a7e5de5b467353c190b5f00ec1d972c1/KR2a0018_005.txt
[781]: https://github.com/kanripo/KR2a0018/blob/fa86a299a7e5de5b467353c190b5f00ec1d972c1/KR2a0018_006.txt
[782]: https://zh.wikisource.org/w/index.php?oldid=2311629
[784]: https://zh.wikisource.org/w/index.php?oldid=1566494
[786]: https://zh.wikisource.org/w/index.php?oldid=1566494
[787]: https://zh.wikisource.org/w/index.php?title=梁書/卷07&oldid=1566494
[788]: https://zh.wikisource.org/w/index.php?oldid=1566494
[789]: https://zh.wikisource.org/w/index.php?oldid=1566494
[790]: https://zh.wikisource.org/w/index.php?oldid=1566494
[792]: https://zh.wikisource.org/w/index.php?oldid=1538023
[794]: https://zh.wikisource.org/w/index.php?oldid=14167139
[797]: https://zh.wikisource.org/w/index.php?oldid=14167146
[799]: https://zh.wikisource.org/w/index.php?title=梁書/卷15&oldid=1506954
[807]: https://zh.wikisource.org/w/index.php?oldid=1508017
[811]: https://zh.wikisource.org/w/index.php?title=梁書/卷21&oldid=1544250
[812]: https://zh.wikisource.org/w/index.php?oldid=1544250
[813]: https://zh.wikisource.org/w/index.php?title=梁書/卷21&oldid=1544250
[815]: https://zh.wikisource.org/w/index.php?oldid=1544250
[823]: https://zh.wikisource.org/w/index.php?oldid=1513347
[825]: https://zh.wikisource.org/w/index.php?oldid=1513347
[826]: https://zh.wikisource.org/w/index.php?oldid=1513347
[827]: https://zh.wikisource.org/w/index.php?oldid=1513347
[833]: https://zh.wikisource.org/w/index.php?oldid=1511478
[835]: https://zh.wikisource.org/w/index.php?oldid=1511478
[836]: https://zh.wikisource.org/w/index.php?oldid=1511478
[838]: https://zh.wikisource.org/w/index.php?oldid=1511478
[842]: https://zh.wikisource.org/w/index.php?oldid=1511902
[848]: https://zh.wikisource.org/w/index.php?oldid=1511902
[852]: https://zh.wikisource.org/w/index.php?oldid=1538079
[853]: https://zh.wikisource.org/w/index.php?oldid=1538079
[856]: https://zh.wikisource.org/w/index.php?oldid=1538079
[859]: https://zh.wikisource.org/w/index.php?oldid=1538079
[860]: https://zh.wikisource.org/w/index.php?oldid=1538079
[861]: https://zh.wikisource.org/w/index.php?oldid=1538079
[862]: https://zh.wikisource.org/w/index.php?oldid=1538079
[863]: https://zh.wikisource.org/w/index.php?title=%E6%A2%81%E6%9B%B8%2F%E5%8D%B730&oldid=1508510
[867]: https://commons.wikimedia.org/wiki/File:NLC892-411999017142-12700_二十四史_第167冊.pdf
[868]: https://zh.wikisource.org/w/index.php?oldid=1514481
[870]: https://zh.wikisource.org/w/index.php?oldid=14167193
[874]: https://zh.wikisource.org/w/index.php?oldid=14167204
[883]: https://zh.wikisource.org/w/index.php?oldid=2087360
[885]: https://zh.wikisource.org/w/index.php?oldid=2087360
[890]: https://zh.wikisource.org/w/index.php?oldid=2376749
[892]: https://zh.wikisource.org/w/index.php?oldid=2376749
[893]: https://zh.wikisource.org/w/index.php?oldid=2197034
[895]: https://zh.wikisource.org/w/index.php?oldid=1514482
[903]: https://zh.wikisource.org/w/index.php?oldid=1530936
[923]: https://github.com/kanripo/KR2a0038/blob/eccd6fe93126bde61b837240e6142e1343c22639/KR2a0038_114.txt
[954]: https://commons.wikimedia.org/w/index.php?oldid=703777584
[955]: https://zh.wikisource.org/w/index.php?oldid=2074177
[980]: https://zh.wikisource.org/w/index.php?title=南齊書/卷24&oldid=1507882
[983]: https://zh.wikisource.org/w/index.php?oldid=1508012
[986]: https://zh.wikisource.org/w/index.php?oldid=1508012
[1010]: https://github.com/kanripo/KR2a0017/blob/787dd9a7da495542e8f17c26c96900ce37b2c211/KR2a0017_033.txt
[1023]: https://zh.wikisource.org/w/index.php?oldid=2273226
[1062]: https://zh.wikisource.org/w/index.php?oldid=2044621
[1064]: https://zh.wikisource.org/w/index.php?oldid=1507997
[1070]: https://zh.wikisource.org/w/index.php?oldid=1507997
[1083]: https://zh.wikisource.org/w/index.php?oldid=1507959
[1088]: https://zh.wikisource.org/w/index.php?oldid=2273185
[1103]: https://zh.wikisource.org/w/index.php?oldid=1511897
[1104]: https://zh.wikisource.org/w/index.php?title=%E5%8D%97%E9%BD%8A%E6%9B%B8%2F%E5%8D%B746&oldid=1511897
[1109]: https://zh.wikisource.org/w/index.php?oldid=1511898
[1115]: https://zh.wikisource.org/w/index.php?oldid=2261984
[1116]: https://zh.wikisource.org/w/index.php?oldid=2261984
[1119]: https://zh.wikisource.org/w/index.php?oldid=2261984
[1134]: https://zh.wikisource.org/w/index.php?oldid=1504716
[1137]: https://zh.wikisource.org/w/index.php?oldid=2371079
[1138]: https://zh.wikisource.org/w/index.php?oldid=2371079
[1139]: https://zh.wikisource.org/w/index.php?oldid=2371079
[1140]: https://github.com/kanripo/KR2a0017/blob/787dd9a7da495542e8f17c26c96900ce37b2c211/KR2a0017_052.txt
[1143]: https://zh.wikisource.org/w/index.php?oldid=1501803
[1147]: https://zh.wikisource.org/w/index.php?oldid=1762878
[1148]: https://zh.wikisource.org/w/index.php?oldid=1762878
[1150]: https://zh.wikisource.org/w/index.php?oldid=1762878
[1152]: https://zh.wikisource.org/w/index.php?oldid=1545598
[1155]: https://zh.wikisource.org/w/index.php?oldid=1504717
[1158]: https://zh.wikisource.org/w/index.php?oldid=1999801
[1160]: https://zh.wikisource.org/w/index.php?oldid=2638629
[1162]: https://zh.wikisource.org/w/index.php?oldid=1748911
[1167]: https://commons.wikimedia.org/w/index.php?oldid=1298729844
[1168]: https://zh.wikisource.org/w/index.php?oldid=2288359
[1180]: https://zh.wikisource.org/w/index.php?oldid=2288359
[1194]: https://commons.wikimedia.org/w/index.php?oldid=1298729844
[1195]: https://zh.wikisource.org/w/index.php?oldid=2288359
[1201]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1203]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1204]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1209]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1210]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1211]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1212]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1214]: https://zh.wikisource.org/w/index.php?oldid=2060595
[1216]: https://zh.wikisource.org/w/index.php?oldid=2268660
[1231]: https://zh.wikisource.org/w/index.php?oldid=2190531
[1258]: https://zh.wikisource.org/w/index.php?oldid=1752646
[1261]: https://zh.wikisource.org/w/index.php?oldid=1752646
[1266]: https://zh.wikisource.org/w/index.php?oldid=1752646
[1278]: https://zh.wikisource.org/w/index.php?title=南史/卷22&oldid=1477957
[1279]: https://zh.wikisource.org/w/index.php?oldid=1477957
[1284]: https://zh.wikisource.org/w/index.php?oldid=1477957
[1285]: https://commons.wikimedia.org/wiki/File:NLC892-411999017142-12360_二十四史_第246冊.pdf
[1286]: https://zh.wikisource.org/w/index.php?oldid=1477957
[1288]: https://github.com/kanripo/KR2a0024/blob/3c7bdbb072bf8e1eb70d134a94570c4b8de058ea/KR2a0024_022.txt
[1289]: https://zh.wikisource.org/w/index.php?title=南史/卷23&oldid=2478204
[1292]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1293]: https://zh.wikisource.org/w/index.php?title=南史/卷23&oldid=2478204
[1294]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1297]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1298]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1302]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1307]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1309]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1310]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1311]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1312]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1314]: https://zh.wikisource.org/w/index.php?oldid=2478204
[1319]: https://commons.wikimedia.org/w/index.php?oldid=1158108475
[1323]: https://zh.wikisource.org/w/index.php?oldid=1765279
[1334]: https://zh.wikisource.org/w/index.php?title=%E5%8D%97%E5%8F%B2%2F%E5%8D%B724&oldid=1765279
[1336]: https://zh.wikisource.org/w/index.php?oldid=12757141
[1339]: https://zh.wikisource.org/w/index.php?oldid=12757141
[1340]: https://upload.wikimedia.org/wikipedia/commons/a/a5/NLC892-411999017142-12361_%E4%BA%8C%E5%8D%81%E5%9B%9B%E5%8F%B2_%E7%AC%AC247%E5%86%8A.pdf#page=49
[1354]: https://zh.wikisource.org/w/index.php?oldid=1494939
[1355]: https://zh.wikisource.org/w/index.php?oldid=1494939
[1356]: https://zh.wikisource.org/w/index.php?title=%E5%8D%97%E5%8F%B2%2F%E5%8D%B733&oldid=1554233
[1360]: https://zh.wikisource.org/w/index.php?oldid=1489333
[1362]: https://zh.wikisource.org/w/index.php?oldid=14168160
[1363]: https://zh.wikisource.org/w/index.php?oldid=1569807
[1364]: https://zh.wikisource.org/w/index.php?oldid=1569807
[1380]: https://zh.wikisource.org/w/index.php?oldid=2598501
[1384]: https://zh.wikisource.org/w/index.php?oldid=2493997
[1387]: https://zh.wikisource.org/w/index.php?oldid=12945115
[1388]: https://zh.wikisource.org/w/index.php?oldid=1748892
[1389]: https://zh.wikisource.org/w/index.php?oldid=2027179
[1390]: https://zh.wikisource.org/w/index.php?oldid=2027179
[1394]: https://zh.wikisource.org/w/index.php?oldid=1518868
[1400]: https://zh.wikisource.org/w/index.php?oldid=14168197
[1407]: https://zh.wikisource.org/w/index.php?oldid=1553912
[1410]: https://zh.wikisource.org/w/index.php?oldid=1495505
[1411]: https://zh.wikisource.org/w/index.php?oldid=1748895
[1418]: https://zh.wikisource.org/w/index.php?oldid=2124272
[1419]: https://www.dpm.org.cn/Uploads/pdf/1955/T00017_00.pdf#page=1
[1431]: https://zh.wikisource.org/w/index.php?oldid=2630077
[1438]: https://zh.wikisource.org/w/index.php?oldid=2170948
[1440]: https://zh.wikisource.org/w/index.php?oldid=2692357
[1441]: https://www.quanxue.cn/ls_zhengshi/qingshi/qingshi25.html
[1442]: https://www.quanxue.cn/ls_zhengshi/qingshi/qingshi214.html
[1443]: https://zh.wikisource.org/w/index.php?oldid=2488125
[1444]: https://zh.wikisource.org/w/index.php?oldid=1777304
[1446]: https://zh.wikisource.org/w/index.php?oldid=2433560
[1448]: https://zh.wikisource.org/w/index.php?oldid=1968913
[1450]: https://zh.wikisource.org/w/index.php?oldid=4469226
[1451]: https://zh.wikisource.org/w/index.php?oldid=2551217
[1461]: https://raw.githubusercontent.com/kanripo/KR2a0012/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_009.txt
[1471]: https://raw.githubusercontent.com/kanripo/KR2a0012/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_015.txt
[1476]: https://github.com/kanripo/KR2a0012/blob/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_019.txt
[1481]: https://raw.githubusercontent.com/kanripo/KR2a0012/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_022.txt
[1484]: https://github.com/kanripo/KR2a0012/blob/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_026.txt
[1490]: https://zh.wikisource.org/w/index.php?oldid=2583384
[1493]: https://zh.wikisource.org/w/index.php?oldid=2629010
[1494]: https://zh.wikisource.org/w/index.php?oldid=2629010
[1498]: https://zh.wikisource.org/w/index.php?oldid=2602668
[1503]: https://zh.wikisource.org/w/index.php?oldid=2085142
[1504]: https://zh.wikisource.org/w/index.php?oldid=2085142
[1505]: https://zh.wikisource.org/w/index.php?oldid=2085142
[1510]: https://zh.wikisource.org/w/index.php?oldid=2075209
[1511]: https://zh.wikisource.org/w/index.php?oldid=2075209
[1514]: https://zh.wikisource.org/w/index.php?oldid=2085144
[1515]: https://zh.wikisource.org/w/index.php?oldid=2085144
[1519]: https://zh.wikisource.org/w/index.php?oldid=2085144
[1521]: https://zh.wikisource.org/w/index.php?oldid=2085144
[1522]: https://zh.wikisource.org/w/index.php?oldid=2085144
[1524]: https://zh.wikisource.org/w/index.php?oldid=2085144
[1532]: https://zh.wikisource.org/w/index.php?oldid=12758417
[1533]: https://zh.wikisource.org/w/index.php?oldid=12758417
[1534]: https://zh.wikisource.org/w/index.php?oldid=12758417
[1536]: https://zh.wikisource.org/w/index.php?oldid=2085149
[1539]: https://zh.wikisource.org/w/index.php?oldid=2085149
[1540]: https://zh.wikisource.org/w/index.php?oldid=2085149
[1541]: https://zh.wikisource.org/w/index.php?oldid=2085149
[1543]: https://zh.wikisource.org/w/index.php?oldid=2085149
[1545]: https://zh.wikisource.org/w/index.php?oldid=2085149
[1546]: https://zh.wikisource.org/w/index.php?oldid=2085149
[1549]: https://zh.wikisource.org/w/index.php?oldid=2085149
[1550]: https://zh.wikisource.org/w/index.php?oldid=2085149
[1554]: https://zh.wikisource.org/w/index.php?oldid=2086397
[1558]: https://zh.wikisource.org/w/index.php?oldid=2086397
[1564]: https://zh.wikisource.org/w/index.php?oldid=2387393
[1566]: https://zh.wikisource.org/w/index.php?oldid=2603286
[1567]: https://zh.wikisource.org/w/index.php?oldid=2603286
[1568]: https://zh.wikisource.org/w/index.php?oldid=2603286
[1571]: https://zh.wikisource.org/w/index.php?oldid=2603286
[1572]: https://zh.wikisource.org/w/index.php?oldid=2603286
[1576]: https://zh.wikisource.org/w/index.php?oldid=2603286
[1578]: https://zh.wikisource.org/w/index.php?oldid=2603286
[1582]: https://zh.wikisource.org/w/index.php?oldid=12760859
[1584]: https://zh.wikisource.org/w/index.php?oldid=12760859
[1586]: https://zh.wikisource.org/w/index.php?oldid=12760859
[1590]: https://zh.wikisource.org/w/index.php?oldid=2638131
[1596]: https://zh.wikisource.org/w/index.php?oldid=2638131
[1599]: https://zh.wikisource.org/w/index.php?oldid=2131313
[1600]: https://zh.wikisource.org/w/index.php?oldid=2131313
[1602]: https://zh.wikisource.org/w/index.php?oldid=2085159
[1603]: https://zh.wikisource.org/w/index.php?oldid=2085159
[1604]: https://zh.wikisource.org/w/index.php?oldid=2085159
[1605]: https://zh.wikisource.org/w/index.php?oldid=2085159
[1606]: https://zh.wikisource.org/w/index.php?oldid=2085159
[1611]: https://zh.wikisource.org/w/index.php?oldid=2120830
[1619]: https://zh.wikisource.org/w/index.php?oldid=2085162
[1621]: https://zh.wikisource.org/w/index.php?oldid=2623289
[1626]: https://zh.wikisource.org/w/index.php?oldid=2188657
[1631]: https://zh.wikisource.org/w/index.php?oldid=2263487
[1633]: https://zh.wikisource.org/w/index.php?oldid=2263487
[1634]: https://zh.wikisource.org/w/index.php?oldid=2263487
[1643]: https://zh.wikisource.org/w/index.php?title=史記/卷002&oldid=7903612
[1644]: https://zh.wikisource.org/w/index.php?title=史記/卷003&oldid=7909145
[1645]: https://zh.wikisource.org/w/index.php?title=史記/卷004&oldid=7909147
[1646]: https://zh.wikisource.org/w/index.php?title=史記/卷005&oldid=8744286
[1647]: https://zh.wikisource.org/w/index.php?title=史記/卷006&oldid=7907969
[1648]: https://zh.wikisource.org/w/index.php?title=史記/卷007&oldid=5978360
[1649]: https://zh.wikisource.org/w/index.php?title=史記/卷008&oldid=2440965
[1650]: https://zh.wikisource.org/w/index.php?title=史記/卷009&oldid=2087062
[1652]: https://zh.wikisource.org/w/index.php?title=史記/卷011&oldid=2520527
[1655]: https://zh.wikisource.org/w/index.php?title=史記/卷031&oldid=7909287
[1656]: https://zh.wikisource.org/w/index.php?title=史記/卷032&oldid=445042
[1658]: https://zh.wikisource.org/w/index.php?title=史記/卷034&oldid=2559287
[1659]: https://zh.wikisource.org/w/index.php?title=史記/卷035&oldid=8737302
[1660]: https://zh.wikisource.org/w/index.php?title=史記/卷036&oldid=2588525
[1661]: https://zh.wikisource.org/w/index.php?title=史記/卷037&oldid=5977124
[1662]: https://zh.wikisource.org/w/index.php?title=史記/卷038&oldid=8737306
[1663]: https://zh.wikisource.org/w/index.php?title=史記/卷039&oldid=2588534
[1664]: https://zh.wikisource.org/w/index.php?title=史記/卷040&oldid=8736796
[1666]: https://zh.wikisource.org/w/index.php?title=史記/卷042&oldid=2016409
[1667]: https://zh.wikisource.org/w/index.php?title=史記/卷043&oldid=7903603
[1668]: https://zh.wikisource.org/w/index.php?title=史記/卷044&oldid=7903606
[1670]: https://zh.wikisource.org/w/index.php?title=史記/卷046&oldid=2560838
[1673]: https://zh.wikisource.org/w/index.php?title=史記/卷049&oldid=7903610
[1675]: https://zh.wikisource.org/w/index.php?title=史記/卷051&oldid=2380315
[1676]: https://zh.wikisource.org/w/index.php?title=史記/卷052&oldid=5977113
[1679]: https://zh.wikisource.org/w/index.php?title=史記/卷055&oldid=2666612
[1681]: https://zh.wikisource.org/w/index.php?title=史記/卷057&oldid=1569360
[1687]: https://zh.wikisource.org/w/index.php?title=史記/卷063&oldid=7903601
[1689]: https://zh.wikisource.org/w/index.php?title=史記/卷065&oldid=2567048
[1690]: https://zh.wikisource.org/w/index.php?title=史記/卷066&oldid=2621138
[1693]: https://zh.wikisource.org/w/index.php?title=史記/卷069&oldid=2621145
[1700]: https://zh.wikisource.org/w/index.php?title=史記/卷076&oldid=7909284
[1701]: https://zh.wikisource.org/w/index.php?title=史記/卷077&oldid=367917
[1703]: https://zh.wikisource.org/w/index.php?title=史記/卷079&oldid=2549307
[1705]: https://zh.wikisource.org/w/index.php?title=史記/卷081&oldid=8735558
[1715]: https://zh.wikisource.org/w/index.php?title=史記/卷091&oldid=2509940
[1718]: https://zh.wikisource.org/w/index.php?title=史記/卷094&oldid=2171897
[1719]: https://zh.wikisource.org/w/index.php?title=史記/卷095&oldid=2298709
[1720]: https://zh.wikisource.org/w/index.php?title=史記/卷096&oldid=8770206
[1721]: https://zh.wikisource.org/w/index.php?title=史記/卷097&oldid=1383195
[1722]: https://zh.wikisource.org/w/index.php?title=史記/卷098&oldid=1490318
[1724]: https://zh.wikisource.org/w/index.php?title=史記/卷100&oldid=1965696
[1726]: https://zh.wikisource.org/w/index.php?title=史記/卷102&oldid=1753957
[1729]: https://zh.wikisource.org/w/index.php?title=史記/卷105&oldid=8842726
[1731]: https://zh.wikisource.org/w/index.php?title=史記/卷107&oldid=2540571
[1733]: https://zh.wikisource.org/w/index.php?title=史記/卷109&oldid=1765440
[1734]: https://zh.wikisource.org/w/index.php?title=史記/卷110&oldid=8735645
[1735]: https://zh.wikisource.org/w/index.php?title=史記/卷111&oldid=8730225
[1736]: https://zh.wikisource.org/w/index.php?title=史記/卷112&oldid=2089420
[1737]: https://zh.wikisource.org/w/index.php?title=史記/卷113&oldid=8735632
[1742]: https://zh.wikisource.org/w/index.php?title=史記/卷118&oldid=7904122
[1743]: https://zh.wikisource.org/w/index.php?title=史記/卷119&oldid=7904123
[1745]: https://zh.wikisource.org/w/index.php?title=史記/卷121&oldid=8735621
[1747]: https://zh.wikisource.org/w/index.php?title=史記/卷123&oldid=8736799
[1748]: https://zh.wikisource.org/w/index.php?title=史記/卷124&oldid=367994
[1749]: https://zh.wikisource.org/w/index.php?title=史記/卷125&oldid=2273599
[1750]: https://zh.wikisource.org/w/index.php?title=史記/卷126&oldid=2609358
[1754]: https://zh.wikisource.org/w/index.php?title=史記/卷130&oldid=2609362
[1761]: https://zh.wikisource.org/w/index.php?oldid=2567459
[1763]: https://zh.wikisource.org/w/index.php?oldid=2567463
[1775]: https://zh.wikisource.org/w/index.php?oldid=2567462
[1776]: https://zh.wikisource.org/w/index.php?oldid=2567462
[1791]: https://zh.wikisource.org/w/index.php?oldid=1532652
[1798]: https://zh.wikisource.org/w/index.php?oldid=1532655
[1814]: https://zh.wikisource.org/w/index.php?oldid=2274839
[1823]: https://zh.wikisource.org/w/index.php?oldid=1500502
[1826]: https://zh.wikisource.org/w/index.php?oldid=1500491
[1837]: https://github.com/kanripo/KR2a0032/blob/144d5640186b8e519673e5603a18667e55b1f449/KR2a0032_013.txt
[1838]: https://zh.wikisource.org/w/index.php?oldid=2325088
[1839]: https://zh.wikisource.org/w/index.php?oldid=7908323
[1840]: https://github.com/kanripo/KR2a0032/blob/144d5640186b8e519673e5603a18667e55b1f449/KR2a0032_019.txt
[1841]: https://github.com/kanripo/KR2a0032/blob/144d5640186b8e519673e5603a18667e55b1f449/KR2a0032_023.txt
[1842]: https://github.com/kanripo/KR2a0032/blob/144d5640186b8e519673e5603a18667e55b1f449/KR2a0032_024.txt
[1847]: https://github.com/kanripo/KR2a0032/blob/144d5640186b8e519673e5603a18667e55b1f449/KR2a0032_046.txt
[1848]: https://github.com/kanripo/KR2a0032/blob/144d5640186b8e519673e5603a18667e55b1f449/KR2a0032_047.txt
[1849]: https://zh.wikisource.org/w/index.php?oldid=2258685
[1850]: https://github.com/kanripo/KR2a0032/blob/144d5640186b8e519673e5603a18667e55b1f449/KR2a0032_243.txt
[1874]: https://zh.wikisource.org/w/index.php?oldid=2634831
[1876]: https://zh.wikisource.org/w/index.php?oldid=2634831
[1877]: https://raw.githubusercontent.com/kanripo/KR2a0016/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_041.txt
[1880]: https://zh.wikisource.org/w/index.php?oldid=2634831
[1886]: https://commons.wikimedia.org/w/index.php?title=File:NLC892-411999017142-12779_%E4%BA%8C%E5%8D%81%E5%9B%9B%E5%8F%B2_%E7%AC%AC144%E5%86%8A.pdf&oldid=979637198
[1887]: https://zh.wikisource.org/w/index.php?title=%E5%AE%8B%E6%9B%B8/%E5%8D%B744&oldid=1746033
[1889]: https://zh.wikisource.org/w/index.php?oldid=2196532
[1891]: https://zh.wikisource.org/w/index.php?oldid=2118581
[1892]: https://raw.githubusercontent.com/kanripo/KR2a0016/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_046.txt
[1903]: https://zh.wikisource.org/w/index.php?oldid=2118581
[1904]: https://zh.wikisource.org/w/index.php?oldid=2118581
[1905]: https://zh.wikisource.org/w/index.php?oldid=2118581
[1906]: https://zh.wikisource.org/w/index.php?oldid=2118581
[1907]: https://zh.wikisource.org/w/index.php?oldid=2118581
[1909]: https://zh.wikisource.org/w/index.php?oldid=2190557
[1910]: https://zh.wikisource.org/w/index.php?oldid=2190557
[1911]: https://zh.wikisource.org/w/index.php?oldid=2190557
[1913]: https://zh.wikisource.org/w/index.php?oldid=2190557
[1914]: https://raw.githubusercontent.com/kanripo/KR2a0016/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_047.txt
[1915]: https://zh.wikisource.org/w/index.php?oldid=2190557
[1916]: https://zh.wikisource.org/w/index.php?oldid=2190557
[1945]: https://zh.wikisource.org/w/index.php?oldid=1791560
[1946]: https://zh.wikisource.org/w/index.php?oldid=1791560
[1947]: https://zh.wikisource.org/w/index.php?oldid=1791560
[1948]: https://zh.wikisource.org/w/index.php?oldid=1791560
[1949]: https://zh.wikisource.org/w/index.php?oldid=1791560
[1950]: https://zh.wikisource.org/w/index.php?oldid=1791560
[1951]: https://zh.wikisource.org/w/index.php?oldid=1791560
[1954]: https://zh.wikisource.org/w/index.php?oldid=2118585
[1955]: https://zh.wikisource.org/w/index.php?oldid=2118585
[1956]: https://zh.wikisource.org/w/index.php?oldid=2118585
[1957]: https://zh.wikisource.org/w/index.php?oldid=2118585
[1958]: https://zh.wikisource.org/w/index.php?oldid=2118585
[1959]: https://zh.wikisource.org/w/index.php?oldid=2118585
[1960]: https://zh.wikisource.org/w/index.php?oldid=2118585
[1962]: https://zh.wikisource.org/w/index.php?oldid=2118585
[1963]: https://zh.wikisource.org/w/index.php?oldid=2118585
[1966]: https://zh.wikisource.org/w/index.php?oldid=2118585
[1970]: https://zh.wikisource.org/w/index.php?oldid=2118585
[1971]: https://zh.wikisource.org/w/index.php?oldid=2118585
[1972]: https://zh.wikisource.org/w/index.php?oldid=2118585
[1974]: https://zh.wikisource.org/w/index.php?oldid=2118585
[1976]: https://zh.wikisource.org/w/index.php?oldid=2371899
[1983]: https://zh.wikisource.org/w/index.php?oldid=2371899
[2000]: https://zh.wikisource.org/w/index.php?oldid=2371899
[2003]: https://zh.wikisource.org/w/index.php?oldid=2371899
[2034]: https://zh.wikisource.org/w/index.php?title=%E5%AE%8B%E6%9B%B8%2F%E5%8D%B764&oldid=1748217
[2039]: https://raw.githubusercontent.com/kanripo/KR2a0016/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_067.txt
[2040]: https://zh.wikisource.org/w/index.php?title=宋書/卷71&oldid=2485515
[2041]: https://commons.wikimedia.org/wiki/File:NLC892-411999017142-12246_二十四史_第148冊.pdf
[2042]: https://github.com/kanripo/KR2a0016/blob/e80c057667e3c8684f11d5088251e10244d5a264/KR2a0016_071.txt
[2048]: https://zh.wikisource.org/w/index.php?title=宋書/卷75&oldid=1997722
[2050]: https://zh.wikisource.org/w/index.php?oldid=1997726
[2052]: https://zh.wikisource.org/w/index.php?oldid=14165076
[2053]: https://zh.wikisource.org/w/index.php?title=宋書/卷77&oldid=1997730
[2054]: https://zh.wikisource.org/w/index.php?oldid=2069112
[2063]: https://zh.wikisource.org/w/index.php?oldid=2069213
[2067]: https://zh.wikisource.org/w/index.php?oldid=2069101
[2075]: https://zh.wikisource.org/w/index.php?title=宋書/卷88&oldid=2069210
[2078]: https://zh.wikisource.org/w/index.php?oldid=2195614
[2083]: https://zh.wikisource.org/w/index.php?oldid=2195614
[2084]: https://zh.wikisource.org/w/index.php?oldid=2195614
[2102]: https://zh.wikisource.org/w/index.php?title=%E5%AE%8B%E6%9B%B8%2F%E5%8D%B793&oldid=1962755
[2104]: https://zh.wikisource.org/w/index.php?oldid=2638628
[2108]: https://github.com/kanripo/KR2a0023/blob/250b9592f59c5f803e853616630294bd8d4e7b5b/KR2a0023_003.txt
[2113]: https://zh.wikisource.org/w/index.php?oldid=1566404
[2114]: https://github.com/kanripo/KR2a0023/blob/250b9592f59c5f803e853616630294bd8d4e7b5b/KR2a0023_036.txt
[2118]: https://zh.wikisource.org/w/index.php?oldid=14167965
[2119]: https://zh.wikisource.org/w/index.php?oldid=14167965
[2120]: https://zh.wikisource.org/w/index.php?oldid=11122987
[2126]: https://zh.wikisource.org/w/index.php?oldid=2180371
[2137]: https://zh.wikisource.org/w/index.php?oldid=14167995
[2140]: https://zh.wikisource.org/w/index.php?oldid=14168001
[2141]: https://zh.wikisource.org/w/index.php?oldid=14168001
[2142]: https://zh.wikisource.org/w/index.php?oldid=1517594
[2151]: https://zh.wikisource.org/w/index.php?oldid=14168021
[2155]: https://zh.wikisource.org/w/index.php?oldid=14168029
[2157]: https://zh.wikisource.org/w/index.php?title=隋書/卷76&oldid=2616529
[2170]: https://zh.wikisource.org/w/index.php?oldid=2587734
[2172]: https://zh.wikisource.org/w/index.php?oldid=2587825
[2175]: https://zh.wikisource.org/w/index.php?oldid=1485233
[2181]: https://zh.wikisource.org/w/index.php?title=魏書/卷24&oldid=2021236
[2182]: https://raw.githubusercontent.com/kanripo/KR2a0020/17b6525eb5aaa878b9640f5a61e90da934ce5fc4/KR2a0020_024.txt
[2183]: https://zh.wikisource.org/w/index.php?oldid=2021236
[2184]: https://zh.wikisource.org/w/index.php?oldid=14167464
[2187]: https://github.com/kanripo/KR2a0020/blob/17b6525eb5aaa878b9640f5a61e90da934ce5fc4/KR2a0020_038.txt
[2189]: https://zh.wikisource.org/w/index.php?oldid=1516111
[2191]: https://zh.wikisource.org/w/index.php?oldid=14167497
[2192]: https://zh.wikisource.org/w/index.php?oldid=2120299
[2194]: https://zh.wikisource.org/w/index.php?title=%E9%AD%8F%E6%9B%B8%2F%E5%8D%B758&oldid=2087998
[2195]: https://zh.wikisource.org/w/index.php?title=%E9%AD%8F%E6%9B%B8%2F%E5%8D%B758&oldid=2087998
[2198]: https://zh.wikisource.org/w/index.php?oldid=1513418
[2201]: https://zh.wikisource.org/w/index.php?title=魏書/卷67&oldid=468068
[2204]: https://zh.wikisource.org/w/index.php?oldid=14167615
[2207]: https://zh.wikisource.org/w/index.php?oldid=760052
[2213]: https://zh.wikisource.org/w/index.php?oldid=2017024
[2214]: https://zh.wikisource.org/w/index.php?oldid=14169160
[2217]: https://zh.wikisource.org/w/index.php?oldid=14169165
[2220]: https://zh.wikisource.org/w/index.php?oldid=14169167
[2221]: https://zh.wikisource.org/w/index.php?oldid=14169171
[2222]: https://zh.wikisource.org/w/index.php?oldid=14169171
[2225]: https://zh.wikisource.org/w/index.php?oldid=14169196
[2226]: https://zh.wikisource.org/w/index.php?oldid=2432856
[2227]: https://zh.wikisource.org/w/index.php?oldid=14169202
[2228]: https://zh.wikisource.org/w/index.php?oldid=14169212
[2232]: https://zh.wikisource.org/w/index.php?oldid=14169224
[2233]: https://zh.wikisource.org/w/index.php?oldid=14169226
[2237]: https://zh.wikisource.org/w/index.php?oldid=14169246
[2238]: https://zh.wikisource.org/w/index.php?oldid=14169246
[2239]: https://zh.wikisource.org/w/index.php?oldid=14169246
[2241]: https://zh.wikisource.org/w/index.php?oldid=14169248
[2263]: https://github.com/kanripo/KR2a0022/blob/77b2c618f45b941323c7483db7fcf3764fb96126/KR2a0022_001.txt
[2264]: https://github.com/kanripo/KR2a0022/blob/77b2c618f45b941323c7483db7fcf3764fb96126/KR2a0022_003.txt
[2266]: https://github.com/kanripo/KR2a0022/blob/77b2c618f45b941323c7483db7fcf3764fb96126/KR2a0022_004.txt
[2267]: https://github.com/kanripo/KR2a0022/blob/77b2c618f45b941323c7483db7fcf3764fb96126/KR2a0022_005.txt
[2268]: https://github.com/kanripo/KR2a0022/blob/77b2c618f45b941323c7483db7fcf3764fb96126/KR2a0022_007.txt
[2269]: https://zh.wikisource.org/w/index.php?oldid=2589012
[2270]: https://zh.wikisource.org/w/index.php?oldid=2432582
[2271]: https://zh.wikisource.org/w/index.php?oldid=14167777
[2272]: https://zh.wikisource.org/w/index.php?oldid=2432549
[2284]: https://zh.wikisource.org/w/index.php?oldid=14167809
[2285]: https://zh.wikisource.org/w/index.php?oldid=14167809
[2286]: https://zh.wikisource.org/w/index.php?oldid=2174762
[2289]: https://zh.wikisource.org/w/index.php?oldid=14167834
[2292]: https://zh.wikisource.org/w/index.php?oldid=2432546
[2293]: https://zh.wikisource.org/w/index.php?oldid=2432546
[2294]: https://zh.wikisource.org/w/index.php?title=周書/卷48&oldid=2432546
[2314]: https://zh.wikisource.org/w/index.php?oldid=803179
[2321]: https://zh.wikisource.org/w/index.php?oldid=803203
[2323]: https://zh.wikisource.org/w/index.php?oldid=2310031
[2325]: https://zh.wikisource.org/w/index.php?oldid=14175182
[2327]: https://zh.wikisource.org/w/index.php?oldid=14175192
[2328]: https://zh.wikisource.org/w/index.php?oldid=14175202
[2332]: https://github.com/kanripo/KR1e0004/blob/685a6ddca22d98535cac38038afdff7308273d23/KR1e0004_030.txt#L776-L776
[2333]: https://zh.wikisource.org/w/index.php?title=史記/卷013&oldid=2606991
[2335]: https://zh.wikisource.org/w/index.php?title=史記/卷015&oldid=2607002
[2337]: https://zh.wikisource.org/w/index.php?title=史記/卷017&oldid=2607010
[2338]: https://zh.wikisource.org/w/index.php?title=史記/卷018&oldid=9484995
[2340]: https://zh.wikisource.org/w/index.php?title=史記/卷020&oldid=2607036
