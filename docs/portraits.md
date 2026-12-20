# 繪畫與照片

人文[圖錄](../portraits.html)以圖本為單位。圖本可以是整卷、冊頁、局部或某張照片的數位翻攝。檔案數與原作數分計。同題、同底片、同一人均不足以判定是同一圖檔。合影可有多個人物指向。未辨名的后像依圖錄題名保存，不憑配偶關係推定人選。

## 來源

[維基共享資源](https://commons.wikimedia.org/)各檔的來源頁以頁碼連結。首批依檔案所列 Public domain 或 CC0 選取。可查閱[宋代帝半身像冊](https://commons.wikimedia.org/wiki/Category:Album_of_Song_Emperor_Portraits)、國立故宮博物院[至聖先賢半身像冊孔子](https://digitalarchive.npm.gov.tw/Collection/Detail/18011?dep=P)及[慈禧太后照片](https://commons.wikimedia.org/wiki/Category:Photographs_of_Empress_Dowager_Cixi)。傳唐《帝王圖卷》須兼看[全卷說明](https://scrolls.uchicago.edu/view-scroll/61)，卷有後補，個別圖像不據此確定年代。所載作品年代、傳稱作者、圖檔修訂日及人物生年各自獨立。晚出畫像只是後世所繪，不能證明所畫即當年容貌。

[克里夫蘭藝術博物館開放資料](https://openaccess-api.clevelandart.org/)首批取文化分類 China、種類 Painting、提供圖像、標示 CC0、館方年代上界不晚於 1911 的條目，保留館方題名、著者及藏品號。這一批選取條件不限制 CBR 的收錄年代。長卷、山水及其他無人物指向的作品可單獨查找。圖錄中的權利標記取自各別來源，不構成全庫授權。

## 圖本與人物

`data/portraits.json` 保存館方或 Commons 的整數識別號，兩者由有無 `accession` 區分。Commons 記錄保留原檔名、修訂時間和原檔 SHA-1。高解析圖與縮圖各有獨立網址。作品年代不詳時省略，不能用上傳日或生卒年補入。人物指向須經題籤、圖說與現有人物身分比對，`person` 及 `others` 為待覆核判讀。跨人文舊檔與 CBR 人物檔不因同名自動合併。

每人至多一筆 `frame`，依次為寬度、左距、上距相對方框的百分數。優先用留存較早或面貌較清楚且能定位到本人的圖本。其餘可由圖錄查看。改動後執行 `python3 scripts/export_portraits.py`，以 `--check` 核對產物。小程式的 `utils/profile-emblem.js` 使用相同選錄，模組邊界由 `node scripts/sync_jiapu_layout.mjs <小程式目錄> --profile-only` 轉換，轉換後重驗。小程式只取人物卡選錄。

## 本機存檔

依 [RIGHTS.md](../RIGHTS.md)，圖檔存於版本庫外。執行 `python3 scripts/archive_portraits.py ../CBR-portraits` 可續存館方網頁版及 Commons 縮圖。預設上限 320 MiB，保留 1536 MiB 空間。每圖另有下載時的紀錄及本機檔案 SHA-256。加 `--verify` 離線核對，已存檔案改變或缺件會報錯。來源若更換影像須另核對，舊本不得直接覆寫。網頁依圖錄連往圖源，圖源無法連線時人物卡保留印記。
