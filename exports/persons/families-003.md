# 人物 JSON 索引

可重建匯出，涵蓋目前已標註資料，包含明示選用的暫定跨篇同指；原 ID、證據與判讀均保留。並非全部史料或完整覆核。

程式可讀取 [index.json](index.json)，再依各筆 `path` 取得人物資料。重新產生：`python3 scripts/export_person_bundles.py`。

出生排行與籍貫結構化欄位仍在逐篇回填；缺欄位不代表來源沒有此資訊。提及頻次依固定見證的獨立位置計算；原始錨點完整保留，同位置節引重出另列raw／duplicate與對應群組，不代表來源權威度。

已接合父系見 [家族組裝資料](../../registry/family-assemblies.json)。`assembled_identity.person_id` 是共用家族根的組裝 ID，`source_person_ids` 保留各篇候選；父子及同指證據可由記錄 ID 回查。缺代節點另有 `ancestor_person_id`、`generation_distance` 與空值中間世代；父親空值不表示它另成一族。

點選家族標題可展開或收起後代。`*` 表示缺名世代，不建立人物，也不表示不同缺名位置是同一人。表內只列家族根後的 ID 尾碼；根人物以「根」表示，完整 ID 保留於家族標題及 JSON。最多提及來源另列一欄，同數並列；提及次數不代表史料優先權。已完成格式遷移的舊 ID 與 JSON 入口已撤除；待身份覆核的來源候選仍分存。

尚未連入同族的人物見 [獨立人物索引](unconnected.md)。

## 可展開家族


[第1頁](README.md) · [第2頁](families-002.md) · [第3頁](families-003.md)

<details><summary><code>yqp_nlb_p1p</code> 太公（漢王父稱）（175 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 太公（漢王父稱） | [《史記・高祖本紀》][1514] | [JSON](yqp_nlb_p1p.json) |
| `A` | 劉邦 | [《史記・高祖本紀》][1514] | [JSON](yqp_nlb_p1p_A.json) |
| `AA` | 劉盈 | [《史記・呂后本紀》][1515] | [JSON](yqp_nlb_p1p_AA.json) |
| `AB` | 劉肥 | [《史記・齊悼惠王世家》][1541] | [JSON](yqp_nlb_p1p_AB.json) |
| `ABA` | 齊哀王（本卷未名） | [《史記・齊悼惠王世家》][1541] | [JSON](yqp_nlb_p1p_ABA.json) |
| `ABB` | 卬（膠西王） | [《史記・吳王濞列傳》][1595] | [JSON](yqp_nlb_p1p_ABB.json) |
| `ABBA` | 膠西王太子德 | [《史記・吳王濞列傳》][1595] | [JSON](yqp_nlb_p1p_ABBA.json) |
| `ABC` | 興居（齊悼惠王子） | [《史記・齊悼惠王世家》][1541] | [JSON](yqp_nlb_p1p_ABC.json) |
| `ABD` | 辟光（濟南王） | [《史記・齊悼惠王世家》][1541] | [JSON](yqp_nlb_p1p_ABD.json) |
| `ABE` | 雄渠（膠東王） | [《史記・齊悼惠王世家》][1541]、[《史記・吳王濞列傳》][1595] | [JSON](yqp_nlb_p1p_ABE.json) |
| `ABF` | 章（城陽景王） | [《史記・齊悼惠王世家》][1541] | [JSON](yqp_nlb_p1p_ABF.json) |
| `ABFA` | 喜（城陽共王） | [《史記・齊悼惠王世家》][1541]、[《史記・漢興以來諸侯王年表》][2100] | [JSON](yqp_nlb_p1p_ABFA.json) |
| `ABFAA` | 延校勘建未定 | [《史記・齊悼惠王世家》][1541] | [JSON](yqp_nlb_p1p_ABFAA.json) |
| `ABFAAA` | 義 | [《史記・齊悼惠王世家》][1541] | [JSON](yqp_nlb_p1p_ABFAAA.json) |
| `ABFAAAA` | 武城陽惠王 | [《史記・齊悼惠王世家》][1541] | [JSON](yqp_nlb_p1p_ABFAAAA.json) |
| `ABFAAAAA` | 順 | [《史記・齊悼惠王世家》][1541] | [JSON](yqp_nlb_p1p_ABFAAAAA.json) |
| `ABFAAAAAA` | 恢城陽戴王 | [《史記・齊悼惠王世家》][1541] | [JSON](yqp_nlb_p1p_ABFAAAAAA.json) |
| `ABFAAAAAAA` | 景城陽末王 | [《史記・齊悼惠王世家》][1541] | [JSON](yqp_nlb_p1p_ABFAAAAAAA.json) |
| `ABFAAAAAB` | 劉憲（式節侯） | [《後漢書・劉玄劉盆子列傳》][150]、[《漢書》王子侯表式侯列][2107] | [JSON](yqp_nlb_p1p_ABFAAAAAB.json) |
| `ABFAAAAABA` | 劉萌（式侯、劉盆子父） | [《後漢書・劉玄劉盆子列傳》][150]、[《漢書》王子侯表式侯列][2107] | [JSON](yqp_nlb_p1p_ABFAAAAABA.json) |
| `ABFAAAAABAA` | 劉盆子（建世帝） | [《後漢書・劉玄劉盆子列傳》][150] | [JSON](yqp_nlb_p1p_ABFAAAAABAA.json) |
| `ABFAB` | 劉福 | [《史記・東越列傳》][1603]、[《史記・建元以來侯者年表》][2103]、[《史記・建元已來王子侯者年表》][2104] | [JSON](yqp_nlb_p1p_ABFAB.json) |
| `ABFAC` | 劉齒 | [《史記・建元已來王子侯者年表》][2104] | [JSON](yqp_nlb_p1p_ABFAC.json) |
| `ABG` | 賢（菑川王） | [《史記・齊悼惠王世家》][1541]、[《史記・吳王濞列傳》][1595] | [JSON](yqp_nlb_p1p_ABG.json) |
| `ABH` | 志（濟北王，後王菑川） | [《史記・齊悼惠王世家》][1541] | [JSON](yqp_nlb_p1p_ABH.json) |
| `ABHA` | 建菑川靖王 | [《史記・齊悼惠王世家》][1541] | [JSON](yqp_nlb_p1p_ABHA.json) |
| `ABHAA` | 遺 | [《史記・齊悼惠王世家》][1541] | [JSON](yqp_nlb_p1p_ABHAA.json) |
| `ABHAAA` | 終古 | [《史記・齊悼惠王世家》][1541] | [JSON](yqp_nlb_p1p_ABHAAA.json) |
| `ABHAAAA` | 尚菑川孝王 | [《史記・齊悼惠王世家》][1541] | [JSON](yqp_nlb_p1p_ABHAAAA.json) |
| `ABHAAAAA` | 橫 | [《史記・齊悼惠王世家》][1541] | [JSON](yqp_nlb_p1p_ABHAAAAA.json) |
| `ABI` | 齊孝王將閭 | [《史記・齊悼惠王世家》][1541] | [JSON](yqp_nlb_p1p_ABI.json) |
| `AC` | 劉恒 | [《史記・孝文本紀》][1516] | [JSON](yqp_nlb_p1p_AC.json) |
| `ACA` | 劉啟 | [《史記・梁孝王世家》][1547] | [JSON](yqp_nlb_p1p_ACA.json) |
| `ACAA` | 劉徹 | [《史記・孝武本紀》][1518] | [JSON](yqp_nlb_p1p_ACAA.json) |
| `ACAAA` | 閎（齊王） | [《史記・三王世家》][1549] | [JSON](yqp_nlb_p1p_ACAAA.json) |
| `ACAAB` | 旦 | [《史記・三王世家》][1549] | [JSON](yqp_nlb_p1p_ACAAB.json) |
| `ACAABA` | 安定侯子 | [《史記・三王世家》][1549] | [JSON](yqp_nlb_p1p_ACAABA.json) |
| `ACAABB` | 建 | [《史記・三王世家》][1549] | [JSON](yqp_nlb_p1p_ACAABB.json) |
| `ACAAC` | 胥 | [《史記・三王世家》][1549] | [JSON](yqp_nlb_p1p_ACAAC.json) |
| `ACAACA` | 朝陽侯子 | [《史記・三王世家》][1549] | [JSON](yqp_nlb_p1p_ACAACA.json) |
| `ACAACB` | 平曲侯子 | [《史記・三王世家》][1549] | [JSON](yqp_nlb_p1p_ACAACB.json) |
| `ACAACC` | 南利侯子 | [《史記・三王世家》][1549] | [JSON](yqp_nlb_p1p_ACAACC.json) |
| `ACAACD` | 弘 | [《史記・三王世家》][1549] | [JSON](yqp_nlb_p1p_ACAACD.json) |
| `ACAAD` | 據 | [《史記・田叔列傳》][1593] | [JSON](yqp_nlb_p1p_ACAAD.json) |
| `ACAADA` | 劉進（史皇孫） | [《漢書・宣帝紀》][105] | [JSON](yqp_nlb_p1p_ACAADA.json) |
| `ACAADAA` | 劉詢 | [《漢書・元帝紀》][106]、[《史記・張丞相列傳》][1585] | [JSON](yqp_nlb_p1p_ACAADAA.json) |
| `ACAADAAA` | 劉奭 | [《史記・張丞相列傳》][1585] | [JSON](yqp_nlb_p1p_ACAADAAA.json) |
| `ACAADAAAA` | 劉驁 | [《漢書・成帝紀》][107]、[《漢書・外戚傳》][125]、[《漢書・外戚傳》][126] | [JSON](yqp_nlb_p1p_ACAADAAAA.json) |
| `ACAADAAAB` | 劉康（定陶恭王） | [《漢書・哀帝紀》][108]、[《漢書・外戚傳》][125] | [JSON](yqp_nlb_p1p_ACAADAAAB.json) |
| `ACAADAAABA` | 劉欣 | [《漢書・哀帝紀》][108]、[《漢書・平帝紀》][109] | [JSON](yqp_nlb_p1p_ACAADAAABA.json) |
| `ACAADAAAC` | 劉興（中山孝王） | [《漢書・外戚傳》][125] | [JSON](yqp_nlb_p1p_ACAADAAAC.json) |
| `ACAADAAACA` | 劉衎 | [《漢書・平帝紀》][109]、[《漢書・外戚傳》][125] | [JSON](yqp_nlb_p1p_ACAADAAACA.json) |
| `ACAADAAB` | 劉囂（楚孝王） | [《漢書・宣元六王傳》][122] | [JSON](yqp_nlb_p1p_ACAADAAB.json) |
| `ACAADAABA` | 劉勳（廣戚煬侯） | [《漢書・宣元六王傳》][122] | [JSON](yqp_nlb_p1p_ACAADAABA.json) |
| `ACAADAABAA` | 劉顯（廣戚侯） | [《漢書・宣元六王傳》][122] | [JSON](yqp_nlb_p1p_ACAADAABAA.json) |
| `ACAADAABAAA` | 劉嬰（孺子嬰） | [《漢書・宣元六王傳》][122]、[《後漢書・光武帝紀》][131] | [JSON](yqp_nlb_p1p_ACAADAABAAA.json) |
| `ACAAE` | 昭帝 | [《史記・三王世家》][1549] | [JSON](yqp_nlb_p1p_ACAAE.json) |
| `ACAAFA` | 賀（海昬侯） | [《漢書・武五子傳》][118] | [JSON](yqp_nlb_p1p_ACAAFA.json) |
| `ACAAG` | 昌邑哀王髆 | [《漢書・武五子傳》][118] | [JSON](yqp_nlb_p1p_ACAAG.json) |
| `ACAB` | 德 | [《史記・五宗世家》][1548] | [JSON](yqp_nlb_p1p_ACAB.json) |
| `ACABA` | 不害 | [《史記・五宗世家》][1548] | [JSON](yqp_nlb_p1p_ACABA.json) |
| `ACABAA` | 基 | [《史記・五宗世家》][1548] | [JSON](yqp_nlb_p1p_ACABAA.json) |
| `ACABAAA` | 授 | [《史記・五宗世家》][1548]、[《史記・漢興以來諸侯王年表》][2100] | [JSON](yqp_nlb_p1p_ACABAAA.json) |
| `ACAC` | 閼于 | [《史記・五宗世家》][1548] | [JSON](yqp_nlb_p1p_ACAC.json) |
| `ACAD` | 發 | [《史記・五宗世家》][1548] | [JSON](yqp_nlb_p1p_ACAD.json) |
| `ACADA` | 庸 | [《史記・五宗世家》][1548]、[《史記・漢興以來諸侯王年表》][2100] | [JSON](yqp_nlb_p1p_ACADA.json) |
| `ACADAA` | 鮒鮈 | [《史記・五宗世家》][1548] | [JSON](yqp_nlb_p1p_ACADAA.json) |
| `ACAE` | 乘 | [《史記・五宗世家》][1548] | [JSON](yqp_nlb_p1p_ACAE.json) |
| `ACAF` | 趙王彭祖 | [《史記・五宗世家》][1548] | [JSON](yqp_nlb_p1p_ACAF.json) |
| `ACAG` | 舜（景帝子） | [《史記・五宗世家》][1548] | [JSON](yqp_nlb_p1p_ACAG.json) |
| `ACAGA` | 棁 | [《史記・五宗世家》][1548] | [JSON](yqp_nlb_p1p_ACAGA.json) |
| `ACAGB` | 平 | [《史記・五宗世家》][1548] | [JSON](yqp_nlb_p1p_ACAGB.json) |
| `ACAGC` | 商 | [《史記・五宗世家》][1548] | [JSON](yqp_nlb_p1p_ACAGC.json) |
| `ACAGCA` | 安世 | [《史記・五宗世家》][1548] | [JSON](yqp_nlb_p1p_ACAGCA.json) |
| `ACAH` | 栗太子（本卷未名） | [《史記・五宗世家》][1548] | [JSON](yqp_nlb_p1p_ACAH.json) |
| `ACAI` | 勝（景帝子） | [《史記・五宗世家》][1548] | [JSON](yqp_nlb_p1p_ACAI.json) |
| `ACAIA` | 昌 | [《史記・五宗世家》][1548]、[《史記・漢興以來諸侯王年表》][2100] | [JSON](yqp_nlb_p1p_ACAIA.json) |
| `ACAIAA` | 昆侈 | [《史記・五宗世家》][1548] | [JSON](yqp_nlb_p1p_ACAIAA.json) |
| `ACAJ` | 越（景帝子） | [《史記・五宗世家》][1548] | [JSON](yqp_nlb_p1p_ACAJ.json) |
| `ACAJA` | 齊 | [《史記・五宗世家》][1548] | [JSON](yqp_nlb_p1p_ACAJA.json) |
| `ACAK` | 非（汝南王） | [《史記・五宗世家》][1548] | [JSON](yqp_nlb_p1p_ACAK.json) |
| `ACAKA` | 建 | [《史記・五宗世家》][1548] | [JSON](yqp_nlb_p1p_ACAKA.json) |
| `ACAL` | 餘（淮陽王） | [《史記・田叔列傳》][1593] | [JSON](yqp_nlb_p1p_ACAL.json) |
| `ACALA` | 光 | [《史記・五宗世家》][1548] | [JSON](yqp_nlb_p1p_ACALA.json) |
| `ACAM` | 寄（景帝子） | [《史記・五宗世家》][1548] | [JSON](yqp_nlb_p1p_ACAM.json) |
| `ACAMA` | 賢 | [《史記・五宗世家》][1548] | [JSON](yqp_nlb_p1p_ACAMA.json) |
| `ACAMAA` | 膠東慶 | [《史記・五宗世家》][1548] | [JSON](yqp_nlb_p1p_ACAMAA.json) |
| `ACAMB` | 六安慶 | [《史記・五宗世家》][1548] | [JSON](yqp_nlb_p1p_ACAMB.json) |
| `ACAN` | 端 | [《史記・五宗世家》][1548] | [JSON](yqp_nlb_p1p_ACAN.json) |
| `ACAO` | 劉發（長沙定王） | [《後漢書・光武帝紀》][130] | [JSON](yqp_nlb_p1p_ACAO.json) |
| `ACAOA` | 劉買（舂陵節侯） | [《後漢書・光武帝紀》][130]、[《後漢書・宗室四王三侯列傳》][151] | [JSON](yqp_nlb_p1p_ACAOA.json) |
| `ACAOAA` | 劉外（鬱林太守） | [《後漢書・光武帝紀》][130] | [JSON](yqp_nlb_p1p_ACAOAA.json) |
| `ACAOAAA` | 劉回（鉅鹿都尉） | [《後漢書・光武帝紀》][130] | [JSON](yqp_nlb_p1p_ACAOAAA.json) |
| `ACAOAAAA` | 劉欽（南頓令） | [《後漢書・光武帝紀》][130]、[《後漢書・光武帝紀》][132] | [JSON](yqp_nlb_p1p_ACAOAAAA.json) |
| `ACAOAAAAA` | 劉秀 | [《後漢書・劉玄劉盆子列傳》][150]、[《晉書・溫嶠 郗鑒》][484]、[《三國志・二荀賈傳》][1330]、[《三國志・朱治朱然呂範朱桓傳》][1445] | [JSON](yqp_nlb_p1p_ACAOAAAAA.json) |
| `ACAOAAAAAA` | 劉莊 | [《後漢書・顯宗孝明帝紀》][134]、[《後漢書・光武十王列傳》][152] | [JSON](yqp_nlb_p1p_ACAOAAAAAA.json) |
| `ACAOAAAAAAA` | 劉炟 | [《後漢書・肅宗孝章帝紀》][135] | [JSON](yqp_nlb_p1p_ACAOAAAAAAA.json) |
| `ACAOAAAAAAAA` | 劉肇 | [《後漢書・孝獻帝紀》][142] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAA.json) |
| `ACAOAAAAAAAAA` | 劉隆 | [《後漢書・孝和孝殤帝紀》][136] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAAA.json) |
| `ACAOAAAAAAAB` | 劉慶〔清河孝王、漢安帝父〕 | [《後漢書・章帝八王列傳》][157] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAB.json) |
| `ACAOAAAAAAABA` | 劉祜 | [《後漢書・孝獻帝紀》][142] | [JSON](yqp_nlb_p1p_ACAOAAAAAAABA.json) |
| `ACAOAAAAAAABAA` | 劉保 | [《後漢書・孝獻帝紀》][142] | [JSON](yqp_nlb_p1p_ACAOAAAAAAABAA.json) |
| `ACAOAAAAAAABAAA` | 劉炳 | [《後漢書・孝順孝沖孝質帝紀》][138] | [JSON](yqp_nlb_p1p_ACAOAAAAAAABAAA.json) |
| `ACAOAAAAAAAC` | 劉壽（濟北惠王） | [《後漢書・章帝八王列傳》][157] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAC.json) |
| `ACAOAAAAAAACA` | 劉懿（北鄉侯） | [《後漢書・孝安帝紀》][137] | [JSON](yqp_nlb_p1p_ACAOAAAAAAACA.json) |
| `ACAOAAAAAAAD` | 劉開（河閒孝王） | [《後漢書・章帝八王列傳》][157] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAD.json) |
| `ACAOAAAAAAADA` | 劉翼（蠡吾侯） | [《後漢書・孝桓帝紀》][139]、[《後漢書・皇后紀》][148]、[《後漢書・章帝八王列傳》][157] | [JSON](yqp_nlb_p1p_ACAOAAAAAAADA.json) |
| `ACAOAAAAAAADAA` | 劉志 | [《後漢書・孝獻帝紀》][142] | [JSON](yqp_nlb_p1p_ACAOAAAAAAADAA.json) |
| `ACAOAAAAAAADAAA` | 陽安公主（漢桓帝女） | [《後漢書・皇后紀》][148] | [JSON](yqp_nlb_p1p_ACAOAAAAAAADAAA.json) |
| `ACAOAAAAAAADB` | 劉淑（解瀆亭侯） | [《後漢書・孝靈帝紀》][140]、[《後漢書・章帝八王列傳》][157] | [JSON](yqp_nlb_p1p_ACAOAAAAAAADB.json) |
| `ACAOAAAAAAADBA` | 劉萇（解瀆亭侯） | [《後漢書・孝靈帝紀》][140]、[《後漢書・皇后紀》][148]、[《後漢書・章帝八王列傳》][157] | [JSON](yqp_nlb_p1p_ACAOAAAAAAADBA.json) |
| `ACAOAAAAAAADBAA` | 劉宏 | [《後漢書・吳延史盧趙列傳》][160] | [JSON](yqp_nlb_p1p_ACAOAAAAAAADBAA.json) |
| `ACAOAAAAAAADBAAA` | 劉協 | [《三國志・二荀賈傳》][1330] | [JSON](yqp_nlb_p1p_ACAOAAAAAAADBAAA.json) |
| `ACAOAAAAAAAE` | 劉伉（千乘貞王） | [《後漢書・孝順孝沖孝質帝紀》][138]、[《後漢書・章帝八王列傳》][157] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAE.json) |
| `ACAOAAAAAAAEA` | 劉寵（樂安夷王） | [《後漢書・孝順孝沖孝質帝紀》][138]、[《後漢書・章帝八王列傳》][157] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAEA.json) |
| `ACAOAAAAAAAEAA` | 劉鴻（勃海孝王） | [《後漢書・孝順孝沖孝質帝紀》][138]、[《後漢書・章帝八王列傳》][157] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAEAA.json) |
| `ACAOAAAAAAAEAAA` | 劉纘 | [《後漢書・孝順孝沖孝質帝紀》][138]、[《後漢書・章帝八王列傳》][157] | [JSON](yqp_nlb_p1p_ACAOAAAAAAAEAAA.json) |
| `ACAOAB` | 劉熊渠（舂陵戴侯） | [《後漢書・劉玄劉盆子列傳》][150]、[《後漢書・宗室四王三侯列傳》][151] | [JSON](yqp_nlb_p1p_ACAOAB.json) |
| `ACAOABA` | 劉利（蒼梧太守） | [《後漢書・劉玄劉盆子列傳》][150] | [JSON](yqp_nlb_p1p_ACAOABA.json) |
| `ACAOABAA` | 劉子張（劉玄父） | [《後漢書・劉玄劉盆子列傳》][150] | [JSON](yqp_nlb_p1p_ACAOABAA.json) |
| `ACAOABAAA` | 劉玄〔更始帝〕 | [《後漢書・劉玄劉盆子列傳》][150] | [JSON](yqp_nlb_p1p_ACAOABAAA.json) |
| `ACAOABAAAA` | 劉求（襄邑侯） | [《後漢書・劉玄劉盆子列傳》][150] | [JSON](yqp_nlb_p1p_ACAOABAAAA.json) |
| `ACAOABAAAB` | 劉歆（穀孰侯） | [《後漢書・劉玄劉盆子列傳》][150] | [JSON](yqp_nlb_p1p_ACAOABAAAB.json) |
| `ACAOABAAAC` | 劉鯉（壽光侯） | [《後漢書・劉玄劉盆子列傳》][150] | [JSON](yqp_nlb_p1p_ACAOABAAAC.json) |
| `ACB` | 梁懷王 | [《史記・屈原賈生列傳》][1573] | [JSON](yqp_nlb_p1p_ACB.json) |
| `ACC` | 參 | [《史記・梁孝王世家》][1547] | [JSON](yqp_nlb_p1p_ACC.json) |
| `ACCA` | 登 | [《史記・梁孝王世家》][1547] | [JSON](yqp_nlb_p1p_ACCA.json) |
| `ACCAA` | 義 | [《史記・梁孝王世家》][1547] | [JSON](yqp_nlb_p1p_ACCAA.json) |
| `ACD` | 勝 | [《史記・梁孝王世家》][1547] | [JSON](yqp_nlb_p1p_ACD.json) |
| `ACE` | 孝文帝女公主 | [《史記・絳侯周勃世家》][1546] | [JSON](yqp_nlb_p1p_ACE.json) |
| `ACF` | 嫖（長公主） | [《史記・外戚世家》][1538] | [JSON](yqp_nlb_p1p_ACF.json) |
| `ACG` | 梁孝王武 | [《史記・梁孝王世家》][1547] | [JSON](yqp_nlb_p1p_ACG.json) |
| `ACGA` | 買 | [《史記・梁孝王世家》][1547] | [JSON](yqp_nlb_p1p_ACGA.json) |
| `ACGAA` | 襄 | [《史記・梁孝王世家》][1547] | [JSON](yqp_nlb_p1p_ACGAA.json) |
| `ACGAAA` | 無傷 | [《史記・梁孝王世家》][1547] | [JSON](yqp_nlb_p1p_ACGAAA.json) |
| `ACGB` | 明 | [《史記・梁孝王世家》][1547] | [JSON](yqp_nlb_p1p_ACGB.json) |
| `ACGC` | 彭離 | [《史記・梁孝王世家》][1547] | [JSON](yqp_nlb_p1p_ACGC.json) |
| `ACGD` | 定 | [《史記・梁孝王世家》][1547] | [JSON](yqp_nlb_p1p_ACGD.json) |
| `ACGE` | 不識 | [《史記・梁孝王世家》][1547] | [JSON](yqp_nlb_p1p_ACGE.json) |
| `AD` | 恢（高祖子） | [《史記・呂后本紀》][1515] | [JSON](yqp_nlb_p1p_AD.json) |
| `AE` | 友（高祖子） | [《史記・呂后本紀》][1515] | [JSON](yqp_nlb_p1p_AE.json) |
| `AEA` | 遂（趙幽王子） | [《史記・楚元王世家》][1539] | [JSON](yqp_nlb_p1p_AEA.json) |
| `AEB` | 辟彊（趙幽王子） | [《史記・孝文本紀》][1516]、[《史記・楚元王世家》][1539]、[《史記・漢興以來諸侯王年表》][2100] | [JSON](yqp_nlb_p1p_AEB.json) |
| `AEBA` | 福 | [《史記・楚元王世家》][1539]、[《史記・漢興以來諸侯王年表》][2100] | [JSON](yqp_nlb_p1p_AEBA.json) |
| `AF` | 長（高祖子） | [《史記・淮南衡山列傳》][1607] | [JSON](yqp_nlb_p1p_AF.json) |
| `AFA` | 淮南王安 | [《史記・淮南衡山列傳》][1607] | [JSON](yqp_nlb_p1p_AFA.json) |
| `AFAA` | 陵（淮南王女） | [《史記・淮南衡山列傳》][1607] | [JSON](yqp_nlb_p1p_AFAA.json) |
| `AFAB` | 不害 | [《史記・淮南衡山列傳》][1607] | [JSON](yqp_nlb_p1p_AFAB.json) |
| `AFABA` | 建（不害子） | [《史記・淮南衡山列傳》][1607] | [JSON](yqp_nlb_p1p_AFABA.json) |
| `AFAC` | 淮南太子遷 | [《史記・淮南衡山列傳》][1607] | [JSON](yqp_nlb_p1p_AFAC.json) |
| `AFB` | 濟北王勃 | [《史記・淮南衡山列傳》][1607] | [JSON](yqp_nlb_p1p_AFB.json) |
| `AFC` | 衡山王賜 | [《史記・淮南衡山列傳》][1607] | [JSON](yqp_nlb_p1p_AFC.json) |
| `AFCA` | 爽（衡山太子） | [《史記・淮南衡山列傳》][1607] | [JSON](yqp_nlb_p1p_AFCA.json) |
| `AFCB` | 孝（衡山王子） | [《史記・淮南衡山列傳》][1607] | [JSON](yqp_nlb_p1p_AFCB.json) |
| `AFCC` | 無采 | [《史記・淮南衡山列傳》][1607] | [JSON](yqp_nlb_p1p_AFCC.json) |
| `AFD` | 東城侯良 | [《史記・淮南衡山列傳》][1607]、[《史記・惠景間侯者年表》][2102] | [JSON](yqp_nlb_p1p_AFD.json) |
| `AG` | 建（高祖子） | [《史記・高祖本紀》][1514]、[《史記・呂后本紀》][1515]、[《史記・漢興以來諸侯王年表》][2100] | [JSON](yqp_nlb_p1p_AG.json) |
| `AH` | 如意（高祖子） | [《史記・呂后本紀》][1515] | [JSON](yqp_nlb_p1p_AH.json) |
| `AI` | 魯元（本卷稱呼） | [《史記・呂后本紀》][1515] | [JSON](yqp_nlb_p1p_AI.json) |
| `B` | 伯 | [《史記・楚元王世家》][1539] | [JSON](yqp_nlb_p1p_B.json) |
| `BA` | 信羹頡侯 | [《史記・楚元王世家》][1539] | [JSON](yqp_nlb_p1p_BA.json) |
| `C` | 仲 | [《史記・高祖本紀》][1514]、[《史記・吳王濞列傳》][1595] | [JSON](yqp_nlb_p1p_C.json) |
| `CA` | 劉濞 | [《史記・吳王濞列傳》][1595] | [JSON](yqp_nlb_p1p_CA.json) |
| `CAA` | 吳太子被殺未名 | [《漢書・荊燕吳傳》][110]、[《史記・吳王濞列傳》][1595] | [JSON](yqp_nlb_p1p_CAA.json) |
| `CAB` | 吳王少子未名 | [《漢書・荊燕吳傳》][110]、[《史記・吳王濞列傳》][1595] | [JSON](yqp_nlb_p1p_CAB.json) |
| `CAD` | 子華 | [《史記・吳王濞列傳》][1595] | [JSON](yqp_nlb_p1p_CAD.json) |
| `CAE` | 駒（吳王太子；《史記》作子駒） | [《漢書・荊燕吳傳》][110]、[《史記・吳王濞列傳》][1595] | [JSON](yqp_nlb_p1p_CAE.json) |
| `D` | 劉交 | [《史記・楚元王世家》][1539] | [JSON](yqp_nlb_p1p_D.json) |
| `DA` | 藝（楚元王子） | [《史記・孝景本紀》][1517] | [JSON](yqp_nlb_p1p_DA.json) |
| `DB` | 禮（楚元王子） | [《史記・楚元王世家》][1539] | [JSON](yqp_nlb_p1p_DB.json) |
| `DBA` | 道 | [《史記・楚元王世家》][1539] | [JSON](yqp_nlb_p1p_DBA.json) |
| `DBAA` | 注 | [《史記・楚元王世家》][1539] | [JSON](yqp_nlb_p1p_DBAA.json) |
| `DBAAA` | 純 | [《史記・楚元王世家》][1539] | [JSON](yqp_nlb_p1p_DBAAA.json) |
| `DC` | 郢 | [《史記・儒林列傳》][1610] | [JSON](yqp_nlb_p1p_DC.json) |
| `DCA` | 戊（楚王） | [《史記・吳王濞列傳》][1595] | [JSON](yqp_nlb_p1p_DCA.json) |

</details>

<details><summary><code>yt0_0mx_ah5</code> 石碏（衛諫臣）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 石碏（衛諫臣） | [《史記・衛康叔世家》][1526] | [JSON](yt0_0mx_ah5.json) |
| `A` | 石厚 | [《春秋左傳注疏・卷2》][2092] | [JSON](yt0_0mx_ah5_A.json) |

</details>

<details><summary><code>z0l_1wp_de1</code> 趙破奴（匈奴列傳第44段）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 趙破奴（匈奴列傳第44段） | [《史記・匈奴列傳》][1599] | [JSON](z0l_1wp_de1.json) |
| `A` | 安國（趙破奴子） | [《史記・衛將軍驃騎列傳》][1600] | [JSON](z0l_1wp_de1_A.json) |

</details>

<details><summary><code>z0n_1jd_fda</code> 胡奮（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 胡奮 | [《晉書・羅憲 滕脩 馬隆 胡奮 陶璜 吾彥 張光 趙誘》][340] | [JSON](z0n_1jd_fda.json) |
| `A` | 胡芳〔武帝貴嬪〕 | [《晉書・后妃上》][250] | [JSON](z0n_1jd_fda_A.json) |

</details>

<details><summary><code>z5z_p09_02j</code> 孫孺（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孫孺 | [《三國志・宗室傳》][1391] | [JSON](z5z_p09_02j.json) |
| `A` | 孫香〔字文陽〕 | [《三國志・宗室傳》][1391] | [JSON](z5z_p09_02j_A.json) |

</details>

<details><summary><code>z8c_kq5_fri</code> 安成康王秀〔梁〕（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 安成康王秀〔梁〕 | [《梁書・裴子野 顧協 徐摛 鮑泉》][739]、[《梁書・太祖五王》][700]、[《梁書・陸倕 到洽 明山賓 殷鈞 陸襄》][707] | [JSON](z8c_kq5_fri.json) |
| `A` | 蕭機（安成煬王，字智通） | [《陳書・列傳第十一: 王沖 王通 袁敬》][49] | [JSON](z8c_kq5_fri_A.json) |

</details>

<details><summary><code>z8l_wje_08d</code> 卜商（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 卜商 | [《史記・仲尼弟子列傳》][1556] | [JSON](z8l_wje_08d.json) |
| `A` | 卜商之子 | [《史記・仲尼弟子列傳》][1556] | [JSON](z8l_wje_08d_A.json) |

</details>

<details><summary><code>z8m_9y0_s2w</code> 江統〔字應元〕（5 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 江統〔字應元〕 | [《晉書・江統 孫楚》][333] | [JSON](z8m_9y0_s2w.json) |
| `*****A` | 江法成（奉朝請） | [《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][754]、[《南史・江子一　胡僧祐　徐文盛　陰子春　杜崱　王琳　張彪》][1280] | [JSON](z8m_9y0_s2w_%2A%2A%2A%2A%2AA.json) |
| `*****AA` | 江子一（《梁書》字元貞） | [《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][754] | [JSON](z8m_9y0_s2w_%2A%2A%2A%2A%2AAA.json) |
| `*****AB` | 江子四（江子一弟） | [《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][752]、[《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][754] | [JSON](z8m_9y0_s2w_%2A%2A%2A%2A%2AAB.json) |
| `*****AC` | 江子五（江子一弟） | [《梁書・韋粲 江子一 弟子四 子五 張嵊 沈浚 柳敬禮》][754] | [JSON](z8m_9y0_s2w_%2A%2A%2A%2A%2AAC.json) |

</details>

<details><summary><code>z9d_qn5_wg8</code> 路人（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 路人 | [《史記・朝鮮列傳》][1604] | [JSON](z9d_qn5_wg8.json) |
| `A` | 最 | [《史記・建元以來侯者年表》][2103] | [JSON](z9d_qn5_wg8_A.json) |

</details>

<details><summary><code>z9e_8iy_7ah</code> 崔輯（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 崔輯 | [《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2005] | [JSON](z9e_8iy_7ah.json) |
| `A` | 崔攸之 | [《北史・崔光 崔亮》][10]、[《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2005] | [JSON](z9e_8iy_7ah_A.json) |
| `B` | 崔目連 | [《北史・崔光 崔亮》][10]、[《魏書・燕鳳 許謙 張衮 崔玄伯 鄧淵》][2005] | [JSON](z9e_8iy_7ah_B.json) |
| `C` | 崔修之 | [《北史・崔光 崔亮》][10] | [JSON](z9e_8iy_7ah_C.json) |

</details>

<details><summary><code>zan_qcc_jy5</code> 陳文公（田世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 陳文公 | [《史記・田敬仲完世家》][1535] | [JSON](zan_qcc_jy5.json) |
| `A` | 陳厲公他 | [《史記・田敬仲完世家》][1535] | [JSON](zan_qcc_jy5_A.json) |

</details>

<details><summary><code>zba_hzr_ebw</code> 馬援（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 馬援 | [《三國志・徐胡二王傳》][1350] | [JSON](zba_hzr_ebw.json) |
| `A` | 漢明德馬皇后（伏波將軍馬援小女） | [《後漢書・皇后紀》][145]、[《後漢書・皇后紀》][146] | [JSON](zba_hzr_ebw_A.json) |

</details>

<details><summary><code>zf4_z2k_9s8</code> 章道蓋（齊廣平太守）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 章道蓋（齊廣平太守） | [《陳書・列傳第五: 黃法抃 淳于量 章昭達》][41] | [JSON](zf4_z2k_9s8.json) |
| `A` | 章法尚（梁揚州議曹從事） | [《陳書・列傳第五: 黃法抃 淳于量 章昭達》][41] | [JSON](zf4_z2k_9s8_A.json) |
| `AA` | 章昭達（字伯通） | [《陳書・列傳第五: 黃法抃 淳于量 章昭達》][41] | [JSON](zf4_z2k_9s8_AA.json) |

</details>

<details><summary><code>zk0_g6b_nbq</code> 伍奢（楚篇候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 伍奢 | [《史記・楚世家》][1529] | [JSON](zk0_g6b_nbq.json) |
| `A` | 伍尚 | [《史記・楚世家》][1529] | [JSON](zk0_g6b_nbq_A.json) |
| `B` | 伍胥 | [《史記・楚世家》][1529] | [JSON](zk0_g6b_nbq_B.json) |

</details>

<details><summary><code>zql_k3t_8ro</code> 先軫（重耳五士）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 先軫（重耳五士） | [《史記・晉世家》][1528] | [JSON](zql_k3t_8ro.json) |
| `A` | 先縠（右行將） | [《史記・晉世家》][1528] | [JSON](zql_k3t_8ro_A.json) |

</details>

<details><summary><code>zqu_pqr_kgp</code> 愛新覺羅端恩（睿親王）（4 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 愛新覺羅端恩（睿親王） | [《清史稿・卷218》][1314]、[《清史稿》卷162（宗支表格選錄）][2111] | [JSON](zqu_pqr_kgp.json) |
| `A` | 愛新覺羅仁壽（睿親王） | [《清史稿・卷19》][1299]、[《清史稿・卷218》][1314] | [JSON](zqu_pqr_kgp_A.json) |
| `AA` | 愛新覺羅德長（睿親王） | [《清史稿・卷218》][1314] | [JSON](zqu_pqr_kgp_AA.json) |
| `AAA` | 愛新覺羅魁斌（睿親王） | [《清史稿・卷24》][1306]、[《清史稿・卷218》][1314] | [JSON](zqu_pqr_kgp_AAA.json) |

</details>

<details><summary><code>zrx_2ip_d1p</code> 張負（陳丞相世家候選）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 張負 | [《史記・陳丞相世家》][1545] | [JSON](zrx_2ip_d1p.json) |
| `*A` | 張氏女 | [《史記・陳丞相世家》][1545] | [JSON](zrx_2ip_d1p_%2AA.json) |
| `A` | 張仲 | [《史記・陳丞相世家》][1545] | [JSON](zrx_2ip_d1p_A.json) |

</details>

<details><summary><code>zuf_v5v_18s</code> 孟懷玉（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 孟懷玉 | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1785] | [JSON](zuf_v5v_18s.json) |
| `A` | 孟元（孟懷玉子） | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1783]、[《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1790] | [JSON](zuf_v5v_18s_A.json) |
| `B` | 孟慧熙（孟懷玉子） | [《宋書・劉懷肅 孟懷玉 劉敬宣 檀祗》][1783] | [JSON](zuf_v5v_18s_B.json) |

</details>

<details><summary><code>zut_or9_3j4</code> 朱瓊炟（唐憲王）（3 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 朱瓊炟（唐憲王） | [《明史・諸王三》][798]、[《明史》卷102（宗支表格選錄）][2109] | [JSON](zut_or9_3j4.json) |
| `A` | 朱芝址（唐莊王） | [《明史・諸王三》][798] | [JSON](zut_or9_3j4_A.json) |
| `AA` | 朱彌鍗（唐成王） | [《明史・諸王三》][798] | [JSON](zut_or9_3j4_AA.json) |

</details>

<details><summary><code>zwr_jel_e3l</code> 齊宣公（田世家候選）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 齊宣公 | [《史記・田敬仲完世家》][1535] | [JSON](zwr_jel_e3l.json) |
| `A` | 康公貸 | [《史記・田敬仲完世家》][1535] | [JSON](zwr_jel_e3l_A.json) |

</details>

<details><summary><code>zyu_yrx_2pz</code> 宇文述（宇文化及父）（2 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 宇文述（宇文化及父） | [《隋書・列傳第50 序言 宇文化及 王充》][1985] | [JSON](zyu_yrx_2pz.json) |
| `A` | 宇文化及（宇文述子） | [《陳書・皇后》][30]、[《隋書・列傳第50 序言 宇文化及 王充》][1985] | [JSON](zyu_yrx_2pz_A.json) |

</details>

<details><summary><code>zz1_0tr_xni</code> 夏侯詳（字叔業，夏侯亶父）（7 名）</summary>

| ID 尾碼 | 人物 | 最多提及來源 | JSON |
|---|---|---|---|
| `根` | 夏侯詳（字叔業，夏侯亶父） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][723] | [JSON](zz1_0tr_xni.json) |
| `A` | 夏侯亶（字世龍，夏侯詳長子） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][723] | [JSON](zz1_0tr_xni_A.json) |
| `AA` | 夏侯誼（夏侯亶子，襲豐城公） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][723] | [JSON](zz1_0tr_xni_AA.json) |
| `AB` | 夏侯損（夏侯誼弟） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][723] | [JSON](zz1_0tr_xni_AB.json) |
| `B` | 夏侯夔（字季龍，夏侯亶弟） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][724] | [JSON](zz1_0tr_xni_B.json) |
| `BA` | 夏侯撰（夏侯夔子，太僕卿） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][724] | [JSON](zz1_0tr_xni_BA.json) |
| `BB` | 夏侯譒（夏侯撰弟） | [《梁書・裴邃 兄子之高 之平 之橫 夏侯亶 弟夔 魚弘附 韋放》][724] | [JSON](zz1_0tr_xni_BB.json) |

</details>

[10]: https://zh.wikisource.org/w/index.php?title=北史/卷044&oldid=2183262
[30]: https://zh.wikisource.org/w/index.php?oldid=2015446
[41]: https://zh.wikisource.org/w/index.php?oldid=1488472
[49]: https://zh.wikisource.org/w/index.php?oldid=1544244
[105]: https://zh.wikisource.org/w/index.php?oldid=2562101
[106]: https://zh.wikisource.org/w/index.php?oldid=2315084
[107]: https://zh.wikisource.org/w/index.php?oldid=2154540
[108]: https://zh.wikisource.org/w/index.php?oldid=2154541
[109]: https://zh.wikisource.org/w/index.php?oldid=7903647
[110]: https://zh.wikisource.org/w/index.php?title=漢書/卷035&oldid=2605377
[118]: https://github.com/kanripo/KR2a0007/blob/683113d4baf6febecaf2ccb7913df87c4d68d454/KR2a0007_063.txt
[122]: https://zh.wikisource.org/w/index.php?oldid=8739370
[125]: https://zh.wikisource.org/w/index.php?oldid=8742343
[126]: https://zh.wikisource.org/w/index.php?oldid=8742343
[130]: https://zh.wikisource.org/w/index.php?oldid=2648654
[131]: https://zh.wikisource.org/w/index.php?oldid=2648654
[132]: https://zh.wikisource.org/w/index.php?oldid=2457360
[134]: https://zh.wikisource.org/w/index.php?oldid=2565683
[135]: https://zh.wikisource.org/w/index.php?oldid=2457363
[136]: https://zh.wikisource.org/w/index.php?oldid=2457366
[137]: https://zh.wikisource.org/w/index.php?oldid=2457367
[138]: https://zh.wikisource.org/w/index.php?oldid=2572969
[139]: https://zh.wikisource.org/w/index.php?oldid=2572965
[140]: https://zh.wikisource.org/w/index.php?oldid=2457393
[142]: https://github.com/kanripo/KR2a0009/blob/6db36b6dcbe843b825354c22e9be9193d0137c04/KR2a0009_009.txt
[145]: https://zh.wikisource.org/w/index.php?oldid=8737760
[146]: https://zh.wikisource.org/w/index.php?oldid=8737760
[148]: https://zh.wikisource.org/w/index.php?oldid=2457313
[150]: https://zh.wikisource.org/w/index.php?oldid=2457461
[151]: https://zh.wikisource.org/w/index.php?oldid=2439328
[152]: https://zh.wikisource.org/w/index.php?oldid=1549947
[157]: https://zh.wikisource.org/w/index.php?oldid=1753313
[160]: https://github.com/kanripo/KR2a0009/blob/6db36b6dcbe843b825354c22e9be9193d0137c04/KR2a0009_094.txt
[250]: https://zh.wikisource.org/w/index.php?oldid=2479706
[333]: https://zh.wikisource.org/w/index.php?oldid=1557685
[340]: https://zh.wikisource.org/w/index.php?oldid=2413329
[484]: https://zh.wikisource.org/w/index.php?oldid=2592755
[700]: https://zh.wikisource.org/w/index.php?oldid=1513347
[707]: https://zh.wikisource.org/w/index.php?oldid=1511478
[723]: https://zh.wikisource.org/w/index.php?oldid=1511902
[724]: https://zh.wikisource.org/w/index.php?oldid=1511902
[739]: https://zh.wikisource.org/w/index.php?title=%E6%A2%81%E6%9B%B8%2F%E5%8D%B730&oldid=1508510
[752]: https://zh.wikisource.org/w/index.php?oldid=2087360
[754]: https://zh.wikisource.org/w/index.php?oldid=2087360
[798]: https://zh.wikisource.org/w/index.php?oldid=2625890
[1280]: https://zh.wikisource.org/w/index.php?oldid=1748895
[1299]: https://zh.wikisource.org/w/index.php?oldid=2630077
[1306]: https://zh.wikisource.org/w/index.php?oldid=2170948
[1314]: https://zh.wikisource.org/w/index.php?oldid=2433560
[1330]: https://github.com/kanripo/KR2a0012/blob/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_010.txt
[1350]: https://github.com/kanripo/KR2a0012/blob/214fcafa79894355909c9d8c2c1533089e7791c6/KR2a0012_027.txt
[1391]: https://zh.wikisource.org/w/index.php?oldid=12758417
[1445]: https://zh.wikisource.org/w/index.php?oldid=12760859
[1514]: https://zh.wikisource.org/w/index.php?title=史記/卷008&oldid=2440965
[1515]: https://zh.wikisource.org/w/index.php?title=史記/卷009&oldid=2087062
[1516]: https://zh.wikisource.org/w/index.php?title=史記/卷010&oldid=2599229
[1517]: https://zh.wikisource.org/w/index.php?title=史記/卷011&oldid=2520527
[1518]: https://zh.wikisource.org/w/index.php?title=史記/卷012&oldid=8733061
[1526]: https://zh.wikisource.org/w/index.php?title=史記/卷037&oldid=5977124
[1528]: https://zh.wikisource.org/w/index.php?title=史記/卷039&oldid=2588534
[1529]: https://zh.wikisource.org/w/index.php?title=史記/卷040&oldid=8736796
[1535]: https://zh.wikisource.org/w/index.php?title=史記/卷046&oldid=2560838
[1538]: https://zh.wikisource.org/w/index.php?title=史記/卷049&oldid=7903610
[1539]: https://zh.wikisource.org/w/index.php?title=史記/卷050&oldid=8737728
[1541]: https://zh.wikisource.org/w/index.php?title=史記/卷052&oldid=5977113
[1545]: https://zh.wikisource.org/w/index.php?title=史記/卷056&oldid=1961615
[1546]: https://zh.wikisource.org/w/index.php?title=史記/卷057&oldid=1569360
[1547]: https://zh.wikisource.org/w/index.php?title=史記/卷058&oldid=8735555
[1548]: https://zh.wikisource.org/w/index.php?title=史記/卷059&oldid=2621125
[1549]: https://zh.wikisource.org/w/index.php?title=史記/卷060&oldid=7909290
[1556]: https://zh.wikisource.org/w/index.php?title=史記/卷067&oldid=7869003
[1573]: https://zh.wikisource.org/w/index.php?title=史記/卷084&oldid=1568305
[1585]: https://zh.wikisource.org/w/index.php?title=史記/卷096&oldid=8770206
[1593]: https://zh.wikisource.org/w/index.php?title=史記/卷104&oldid=8739534
[1595]: https://zh.wikisource.org/w/index.php?title=史記/卷106&oldid=405869
[1599]: https://zh.wikisource.org/w/index.php?title=史記/卷110&oldid=8735645
[1600]: https://zh.wikisource.org/w/index.php?title=史記/卷111&oldid=8730225
[1603]: https://zh.wikisource.org/w/index.php?title=史記/卷114&oldid=8735633
[1604]: https://zh.wikisource.org/w/index.php?title=史記/卷115&oldid=439220
[1607]: https://zh.wikisource.org/w/index.php?title=史記/卷118&oldid=7904122
[1610]: https://zh.wikisource.org/w/index.php?title=史記/卷121&oldid=8735621
[1783]: https://zh.wikisource.org/w/index.php?oldid=2190557
[1785]: https://zh.wikisource.org/w/index.php?oldid=2190557
[1790]: https://zh.wikisource.org/w/index.php?oldid=2190557
[1985]: https://zh.wikisource.org/w/index.php?oldid=2180348
[2005]: https://zh.wikisource.org/w/index.php?title=魏書/卷24&oldid=2021236
[2092]: https://zh.wikisource.org/w/index.php?oldid=2689999
[2100]: https://zh.wikisource.org/w/index.php?title=史記/卷017&oldid=2607010
[2102]: https://zh.wikisource.org/w/index.php?title=史記/卷019&oldid=6359260
[2103]: https://zh.wikisource.org/w/index.php?title=史記/卷020&oldid=2607036
[2104]: https://zh.wikisource.org/w/index.php?title=史記/卷021&oldid=2607037
