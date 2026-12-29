# Song chancellors

The [ministers reader](../ministers.html#song) begins with the three Later Zhou chancellors retained at the founding of Song and their successor. Each of the four readings covers the main biography, attached family material and the separate judgment at the end of the volume. These are AI drafts based on digital transcriptions. The formal CBR ledger still requires registered, annotated paragraphs. No new person identifiers or ledger entries were issued.

## What the annual names mean

The five parts of the table span [960–1032](https://zh.wikisource.org/w/index.php?oldid=14170157), [1033–1085](https://zh.wikisource.org/w/index.php?oldid=14170160), [1086–1126](https://zh.wikisource.org/w/index.php?oldid=14170162), [1127–1224](https://zh.wikisource.org/w/index.php?oldid=14170165) and [1225–1276](https://zh.wikisource.org/w/index.php?oldid=14170168). Each year points to a volume and one-based raw line. The third column contains appointments and a short list of names. The fourth gives departures. The last two cover other senior appointments and departures. CBR has volume identifiers for these witnesses. There are no registered Song table cell IDs in this checkout.

After separating joined names and consulting the appointment text for difficult forms, the third-column lists yield 133 distinct lookup names. There are 71 through 1126 and 63 from 1127, with 張邦昌 on both sides. The preface gives 72 and 61 for its own two periods. The difference remains open. The 1176 and 1177 rows have empty chancellor columns. The recorded years are a finding aid. For instance, the 988 row includes 呂蒙正 in the appointment text but only 趙普 in the summary. In 1245 the appointment and death of 杜範 can be followed even though the summary omits him. The lookup entries flag both cases.

In volume 212 line 90 the string 王黼京 is separated using the dismissal of 王黼 and return of 蔡京 in the same row. Line 94 contains a character description after 唐恪. Compare the replacement of 唐恪 in [volume 353, line 17](https://zh.wikisource.org/w/index.php?oldid=14170575). Volume 213 line 19 divides 呂頤浩 incorrectly before the name 杜充. The table forms 魏〈木巳〉 and 游佀 are compared with 魏杞 and 游似 in the biographies. The watch list preserves the distinction between candidates found in the directory and identified passages.

Four further cases are kept outside that count. 李庭芝 and 陸秀夫 have appointment notices after the final list. 李庭芝 is called right chancellor in the annals and summoned as left chancellor in his biography. The title of 賈餘慶 in 文天祥’s account needs separate examination. The [Chinese Wikipedia list](https://zh.wikipedia.org/wiki/中國宰相列表) suggested checking 范仲淹. The 1043 row records his appointments in the other senior officials column. The [English account of Zhao Pu](https://en.wikipedia.org/wiki/Zhao_Pu) extends his third term through 992. Volume 210 line 118 puts his departure for the Western Capital in 990, while the biography records his subsequent appointment as Grand Preceptor in 992. These are different points in his career.

## Opening readings

[Volume 249](https://zh.wikisource.org/w/index.php?oldid=14170277) assigns 范質 lines 10–31, 王溥 lines 54–74 and 魏仁浦 lines 78–96. Line 121 assesses the three together. The family notices preserve the conflict between the reported paternal mourning of 王溥 and his father's later activity, and distinguish two people called 貽孫. [Volume 256](https://zh.wikisource.org/w/index.php?oldid=14170297) assigns 趙普 lines 11–87. The exchange about the northern campaign separates his memorial, the emperor's reply and his response. The final judgment on prior knowledge of the Chenqiao uprising is qualified. The attached account of 安易 ends at line 111.

The references in `corpus/song-minister-readings.json` distinguish the views of 楊鎮魁 on 范質’s last wishes and 田志光 on retirement from the evidence in the biographies. The discussion of the conditions for the Chenqiao uprising uses the National Taiwan University abstract only. The edition of the printed text and its images remain unchecked. The Wikisource contributors' transcriptions are available under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The excerpts already registered in CBR from the Wenyuan Pavilion copy belong to a different witness.

## Verification

```sh
python3 -m scripts.song_ministers --check --witnesses ../song-chancellors/witnesses --fetch --csv ../song-chancellors/CBR-Song-biographies.csv
python3 -m unittest discover -s tests
```

Omit `--fetch` when using the existing private cache. The exporter checks volume identifiers, revision digests, years, source ranges, candidate headings and research links. The reader verifies the full revision hash before displaying an expanded passage. The next group in the annual lists begins in volume 264 with 薛居正, 沈倫, 盧多遜 and 宋琪.
