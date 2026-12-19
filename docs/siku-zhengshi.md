# 《欽定四庫全書總目》史部正史類

[總目](../siku.html)採維基文庫標為浙本的固定修訂，卷四十五含史部總敘、正史類序及二十三條提要，卷四十六續十五條著錄、七條存目。兩處類末總計及案語各存一份，邊欄依著錄或存目取用同一段落。數目錄自見證，不從網頁標題或現存篇數推算。

## 見證及授權

- [卷四十五，修訂 13500207](https://zh.wikisource.org/w/index.php?oldid=13500207)
- [卷四十六，修訂 13500209](https://zh.wikisource.org/w/index.php?oldid=13500209)

轉錄、標點、校記及其改編依維基文庫各版貢獻者的 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 條款共享。未逐頁核對浙本及殿本書影。書前提要僅在《史記》另引[文淵閣本第 243 冊圖 40](https://zh.wikisource.org/w/index.php?oldid=13116708)，未據此改動總目正文。

## 結構與覆核

〈北史〉邊欄可逐頁讀[一九三六年《國立北平圖書館館刊》第十卷第三號](https://commons.wikimedia.org/wiki/Special:Redirect/page/121982118)所刊本。原頁五至十對應影像九至十四，第十頁以〈洛陽伽藍記〉為界。〈北齊書〉短引見[《北齊書》卷六校勘記第七條](https://upload.wikimedia.org/wikipedia/commons/7/7f/SSID-10526280_北齊書_（全二冊）.pdf#page=113)，原頁八七。兩處分別記為期刊本與轉引本。卷三、卷四係結集本的篇目位置，未據此認定期刊與結集本文字相同。

〈北史〉據期刊本逐頁初錄，待人工覆校。三段引《總目》與三段余氏按語依刊本分段，標點略作整理。頁五「父子」之「子」據文意補讀，頁六小字參校[《十七史商榷》卷五十九](https://upload.wikimedia.org/wikipedia/commons/6/69/NLC511-023031404016289-25374_十七史商榷_7.pdf#page=106)。`transcription` 以 `witness_id` 連到原刊書影，`pages` 依段落 ID 和段內 Unicode 碼位記頁首。十九處雙行小字在原段內只錄一次，`notes` 記起訖位置，起點含、終點不含。欄內頁碼、引文及按語標籤、小字外的尖括號均為閱讀器所加。

書影由維基共享資源提供，庫內記外部網址、原檔 SHA-1、頁次與定位資料。`right_edge` 以全頁寬度為單位，供窄屏放大時對準引文右緣。另五則《史通》箋記短引由簡體轉為繁體。〈三國志辨誤〉、〈魏書〉、〈周書〉、〈隋書〉、〈舊唐書〉、〈新唐書〉仍僅列篇目。

余嘉錫考辨另見 `yu-jiaxi.json`。依[史部目錄](https://yujiaxi.wordpress.com/四庫提要弁証/『四庫提要辨証』史部目録/)比對卷三十條、卷四三條。〈三國志辨誤〉屬同名辨誤書。未核到引文者僅列篇目。〈後漢書〉、〈晉書〉、〈宋書〉、〈南齊書〉、〈陳書〉及另篇〈太史公書亡篇考〉的撮要均據[《史通》箋記〈古今正史第二〉轉引](https://mooc1.chaoxing.com/mooc-ans/ztnodedetailcontroller/visitnodedetail?_fromV2_=&_from_=&courseId=83489701&knowledgeId=83489749&rtag=)。以段落 ID 及 Unicode 碼位起訖指向《總目》相應原句，起點含、終點不含。`locator` 供尋找轉引處。未核余氏原書，亦未以其說改訂本文。

兩卷以 `bibliographic_chapter` 保存於 `corpus/siku-zongmu/`，分列卷、篇、段落和書目項 ID。書目項的 `paragraph_ids` 依次指向原文。正文按原段分行，解開維基連結與字形保護標記，拆出書名、卷數、版本。校字保留模板首參數，第二參數與原頁腳註另存於 `notes`，位置以段首起算的 Unicode 碼位數表示。原頁書名、專名、紀年格式僅記為見證標記，不據此建立人物或推定同一身份。書目對讀只用逐項對應的 `target_work_id`。例如《新五代史記》指向 `w-xinwudaishi`，不將《五代史記纂誤》併入。

兩個閱讀入口均經 `data/corpus/siku-zongmu/` 的相對連結讀取正文。部署時由 `scripts/stage_chapter_links.py` 實體化。新增異本須獨立記錄修訂版及篇、段落 ID。

重新核對時，將上述兩個網址追加 `&action=raw` 所得原始位元組置於庫外同一目錄，命名為 `tiyao-13500207.txt` 與 `tiyao-13500209.txt`，執行 `python3 scripts/siku_zhengshi.py RAW_DIR --check`。原檔指紋、逐段歸屬、二十四史書目對應與類末範圍另由 `node --test tests/siku.test.mjs` 覆核。
