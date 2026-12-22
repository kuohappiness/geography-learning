# 地理學習網

給國中生使用的地理互動學習網（國中社會 1上）。目前有第 5 章「天氣與氣候」和第 6 章「水文」。

| 路徑 | 用途 |
| --- | --- |
| `data/l0N.js`、`data/l0Nx.js` | 每一課的課文、讀圖步驟、比較卡與題目 |
| `js/`、`css/` | 互動程式與樣式（`js/google.js` 是網站版的 Google 登入） |
| `img/` | 課本圖片 |
| `tools/check.js` | 檢查題目資料：`node tools/check.js` |
| `tools/build-site.py` | 產生網站版：`python3 tools/build-site.py <空資料夾>`，內容放在 `gh-pages` 分支 |
| `firestore-geo.rules` | 要加進 Firestore 的一段規則。Firebase 專案和番茄園、歷史 APP 共用，只能加這一段，不要整份覆蓋 |

課文內容與課本圖片出自翰林出版社國中《社會》課本（115 學年度，1 上地理），著作權屬於翰林出版社及原作者，僅供學生個人學習複習使用，請勿轉載、下載散布或作商業用途。
