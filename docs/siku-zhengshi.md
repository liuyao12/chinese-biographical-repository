# 《欽定四庫全書總目》史部正史類

[總目](../siku.html)採維基文庫標為浙本的固定修訂，卷四十五含史部總敘、正史類序及二十三條提要，卷四十六續十五條著錄、七條存目。兩處類末總計及案語各存一份，邊欄依著錄或存目取用同一段落。數目錄自見證，不從網頁標題或現存篇數推算。

## 見證及授權

- [卷四十五，修訂 13500207](https://zh.wikisource.org/w/index.php?oldid=13500207)
- [卷四十六，修訂 13500209](https://zh.wikisource.org/w/index.php?oldid=13500209)

轉錄、標點、校記及其改編依維基文庫各版貢獻者的 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 條款共享。未逐頁核對浙本及殿本書影。書前提要僅在《史記》另引[文淵閣本第 243 冊圖 40](https://zh.wikisource.org/w/index.php?oldid=13116708)，未據此改動總目正文。

## 結構與覆核

兩卷以 `bibliographic_chapter` 保存於 `corpus/siku-zongmu/`，分列卷、篇、段落和書目項 ID。書目項的 `paragraph_ids` 依次指向原文。正文按原段分行，解開維基連結與字形保護標記，拆出書名、卷數、版本。校字保留模板首參數，第二參數與原頁腳註另存於 `notes`，位置以段首起算的 Unicode 碼位數表示。原頁書名、專名、紀年格式僅記為見證標記，不據此建立人物或推定同一身份。書目對讀只用逐項對應的 `target_work_id`。例如《新五代史記》指向 `w-xinwudaishi`，不將《五代史記纂誤》併入。

兩個閱讀入口均經 `data/corpus/siku-zongmu/` 的相對連結讀取正文。部署時由 `scripts/stage_chapter_links.py` 實體化。新增異本須獨立記錄修訂版及篇、段落 ID。

重新核對時，將上述兩個網址追加 `&action=raw` 所得原始位元組置於庫外同一目錄，命名為 `tiyao-13500207.txt` 與 `tiyao-13500209.txt`，執行 `python3 scripts/siku_zhengshi.py RAW_DIR --check`。原檔指紋、逐段歸屬、二十四史書目對應與類末範圍另由 `node --test tests/siku.test.mjs` 覆核。
