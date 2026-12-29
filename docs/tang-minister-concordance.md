# Tang chancellors in the two histories

The concordance starts with the eleven parts of the genealogical tables. It preserves 329 names from the prose lists in family order. Eight further subjects have explicit entries in the grids. Another 30 come from comparison with appointment records and other lists. Fifteen entries receive separate treatment because the title, dynasty, or period of actual service needs interpretation. This gives 382 research entries. The figure of 369 belongs to the [conclusion in the New History](https://zh.wikisource.org/w/index.php?oldid=14169183). A count of appointments, a list of biographies and a count of officeholders answer different questions.

The search included every division of the biographical volumes of both histories, their imperial annals, the three chronological tables and both parts of the imperial genealogy. The 370 fixed digital revisions include 320 biographical volume parts. Ranges are provisional editorial selections for comparison. The short biography within another person's account may share the same source line. A heading is a transcription aid. It does not establish whether the original compiler treated that account as independent.

| Classification | New History | Old History |
| --- | ---: | ---: |
| Named heading | 233 | 248 |
| Attached biography | 79 | 62 |
| Unheaded narrative | 25 | 16 |
| Short notice in another account | 8 | 12 |
| Imperial annals for later emperors | 4 | 4 |
| Other evidence only | 33 | 33 |
| No secure passage found | 0 | 7 |

The first three categories coincide for 318 subjects. The seven outstanding Old History searches are 王璿、崔詧、陸希聲、韋弘敏、沈君諒、李景諶、武什方. In particular, the prince in Old History 107 is an unsafe match for the minister 王璿. Absence from this search does not establish textual loss. There is positive evidence for a different case. The [New History, volume 101, line 72](https://zh.wikisource.org/w/index.php?oldid=14169236) explicitly reports the loss of 蕭寘’s biography. The [Old History, volume 179, line 12](https://zh.wikisource.org/w/index.php?oldid=14168682) supplies a genealogical notice in his son's account.

## Sources and choices

The [Chinese](https://zh.wikipedia.org/w/index.php?oldid=95975227) and [English](https://en.wikipedia.org/w/index.php?oldid=1379164314) lists were finding aids. Their notes prompted checks of the provisional appointments in 645, the variant dates for 裴居道, and service under competing administrations in 886. The [opening appointments in the Comprehensive Mirror, volume 185](https://zh.wikisource.org/wiki/資治通鑑/卷185) distinguish the initial title of 李世民 from his later princely title. The Hucker dictionary entry numbered 4826 and Bo Yang references in these lists remain bibliographical leads. I could not inspect those pages.

[賴瑞和, 2015, pp. 84–102, notes](https://tslc.cbpt.cnki.net/portal/journal/portal/client/paper/2e507378548a14b183cc7b8979cbee4b) reports that Zhou Daoji's count changes from 373 to 368 when five princes are set aside. All five appear here. The [2022 study by 정병준, abstract, pp. 25–64](https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002907445) distinguishes several uses of military governors' ministerial titles. The [imperial genealogy](https://zh.wikisource.org/w/index.php?oldid=14169158) counts 李福. Both the [New History](https://zh.wikisource.org/w/index.php?oldid=14169301) and [Old History](https://zh.wikisource.org/w/index.php?oldid=14168668) describe an additional title after his relief expedition. The title alone leaves the question of service at court open.

For 裴居道 compare [the chronological table](https://zh.wikisource.org/w/index.php?oldid=14169118) at lines 835, 859 and 872, [the New History annals](https://zh.wikisource.org/w/index.php?oldid=14168986) at lines 54, 70 and 86, and [the Old History annals](https://zh.wikisource.org/w/index.php?oldid=14168863) at lines 40 and 52. In the first two years of 垂拱 the New History table and annals reverse the order of 內史 and 納言. Retain the three accounts separately.

## Reproduction

Run from CBR with a private cache outside the checkout.

```sh
python3 -m scripts.tang_ministers --check --witnesses ../tang-chancellors/witnesses --fetch
node scripts/tang_concordance.mjs ../tang-chancellors/witnesses ../tang-chancellors
```

The first command checks the directory, original cells, fixed revisions, complete source digests, line bounds and registered CBR passage references. Omit `--fetch` for an offline audit of an existing cache. The second produces a CSV and a private line concordance. Each JSONL record refers to one raw line per book and revision, with one-based line number, SHA-256, source/chapter/paragraph triples when located, and candidate readings. Each mark records a term class with zero-based Unicode code point offsets and an exclusive end in the raw line. The reader highlights the display text separately. No identity, date or kinship assertion follows automatically.

The AI-assisted selections have no human or image review. No registry identities were issued. Only records already documented in the closed-reading ledger count as complete readings. Fixed Wikisource revisions credit the respective contributors under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The reader fetches a revision on demand and verifies it before rendering. The reference index contains no second edition of the source text.
