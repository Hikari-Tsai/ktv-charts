<p align="center">
  <img src="site/assets/logo.svg" alt="ktv-charts logo" width="120">
</p>

# KTV 點歌排行榜

[![Update rankings](https://github.com/Hikari-Tsai/ktv-charts/actions/workflows/update.yml/badge.svg)](https://github.com/Hikari-Tsai/ktv-charts/actions/workflows/update.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**網站：<https://hikari-tsai.github.io/ktv-charts/>**

彙整台灣與日本四家 KTV 的點歌排行榜，加上 KKBOX 風雲榜的串流排行與 VTuber 翻唱排行，每天由 GitHub Actions 自動抓取並發布成靜態網頁。

| 地區 | KTV | 收錄榜單 |
|---|---|---|
| 台灣 | 好樂迪 | 國、台、粵、英、日、韓、越語點播，國台語新歌 |
| 台灣 | 錢櫃 | 國、台、粵、日、英語點播，國台語新歌 |
| 日本 | JOYSOUND | 綜合日／週／月榜，動畫、VOCALOID、演歌、西洋週榜 |
| 日本 | DAM | 綜合日／週／月榜，急上昇、動畫、VOCALOID、VTuber、演歌、外國曲、對唱週榜 |
| 台灣 | KKBOX（串流） | 華語、台語、西洋、日語、韓語、粵語單曲日榜與週榜，華語新歌週榜 |
| 台港澳 | VTuber 翻唱（YouTube） | 依翻唱次數排名：累計（翻唱至少 3 次的歌）、近 90 天（全部列出） |

## 功能

- **六個來源 48 張榜**：好樂迪與錢櫃每榜 30 名，JOYSOUND 與 DAM 每榜 100 名，KKBOX 每榜 50 名，VTuber 翻唱累計榜列出翻唱至少 3 次的歌，近 90 天榜全部列出；網頁每次顯示 100 首，捲到底自動載入下一批。
- **VTuber 翻唱排行**：統計社群整理的[台灣 Vtuber Cover 華語&港馬歌曲總整理](https://www.youtube.com/playlist?list=PLg42Bx1jWLfnUmAMCEEwsKE0yNUW5X6Jl)播放清單（約 3,000 部），依每首歌被翻唱的次數排名。歌手旁的「翻唱 N 次」連到最新的一部翻唱，下方列出翻唱者（上傳頻道的名稱，新的在前，點名字看那一部），見「VTuber 翻唱排行」。
- **三種語言**：中文、English、日本語，純前端即時切換，預設中文。選擇會記在瀏覽器裡，也可以用 `?lang=en` 或 `?lang=ja` 直接指定。
- **專輯封面**：每首歌左邊顯示 Apple 提供的專輯封面，點封面開啟這首歌的 Apple Music 頁面。沒有對到 iTunes 曲目的歌顯示音符圖示，見「曲風標籤與試聽連結的來源」。
- **曲風標籤**：歌名後面以不同顏色標出曲風，例如華語流行、台語流行、J-Pop、演歌、動畫、搖滾。曲風取自 iTunes Search API 的 Apple Music 分類，同一曲風在三種語言下顏色一致。
- **BPM**：歌手後面標出歌曲速度，用 [Beat This!](https://github.com/CPJKU/beat_this) 模型的 ONNX 版本 [aaatmy/beat-this-onnx](https://huggingface.co/aaatmy/beat-this-onnx) 分析 iTunes 的 30 秒試聽估算。
- **副歌音域與男女生建議**：歌手下方顯示副歌的最低音到最高音（例如 `D3–D4`）、一條迷你音域條與「適合男生／適合女生／男女皆宜」，點行尾的「鍵盤・移調」按鈕展開鋼琴鍵盤圖、移調試算，以及男女生各自是否舒適、偏高或偏低與建議升降幾個 Key。先用 UVR MDX-Net 分離人聲，再用 openvpi 的 [GAME](https://github.com/openvpi/GAME) 模型轉成音符，並用演算法過濾鬼點，見「音域」。網頁底部附男女生音域範圍說明。
- **音域找歌**：最後一個分頁把所有排行榜中有副歌音域的歌合併成一份清單（同一首歌只列一次），選擇自己唱得舒服的最低音、最高音、可接受的移調幅度與地區，就列出唱得了的歌，並標出 KTV 要升降幾個 Key。條件會寫進網址，也可以直接用 GET 參數開啟，例如 `?low=C3&high=G4&shift=2&region=tw`，見「音域找歌」。
- **AI 美學評分（星等）**：每首歌右邊顯示 SongEval 模型對 30 秒試聽的五個面向評分（連貫性、音樂性、記憶點、清晰度、自然度，各 1 到 5 分），以星星數量表示，最上面是五項平均的「綜合評分」，見「AI 美學評分」。只代表模型的判斷，不影響排名。
- **Hashtag 標籤**：接在歌名與曲風後面，用同樣的圓角標籤，依風格、情緒、樂器、人聲分組以不同顏色標出「抒情、放鬆、鋼琴、女聲」這類標籤（不加 #），用 Essentia 的 Discogs-EffNet 模型分析試聽得來，每組都有門檻與數量上限。
- **出版資訊**：歌手下方顯示發行年份、發行公司、作詞與作曲，點一下展開編曲、製作人、混音、錄音、母帶後製、專輯、發行日期、ISRC、版權標示、歌詞連結與資料來源。台灣的歌查國家圖書館 ISRC 資料，其他歌查 MusicBrainz，年份與版權標示另外取自 Apple，見「出版資訊」。
- **四個連結**：每首歌附「在YouTube搜尋」、「Apple Music 試聽」、「KKBOX 試聽」、「Spotify 試聽」。
  - YouTube 以「歌名 歌手」當關鍵字開啟 `https://www.youtube.com/results?search_query=`。
  - 點「Apple Music 試聽」或「KKBOX 試聽」會在該首歌下方展開官方嵌入播放器，同時只開一個，再點一次收起。按住 Ctrl 或 ⌘ 點擊則改為開新分頁。
  - Apple Music 播放器使用 `embed.music.apple.com`，未登入時播放 30 秒試聽。
  - KKBOX 播放器使用官方 widget。曲目 ID 來自 KKBOX 排行榜與好樂迪資料，再依歌名歌手套用到其他來源。
  - Spotify 播放器使用 `open.spotify.com/embed/track/{id}`，未登入時播放 30 秒試聽。曲目 ID 由 Spotify Web API 搜尋取得，見「Spotify 曲目」。
  - 播放器只在點擊時才載入，不會一次載入整張榜。瀏覽器可能擋下自動播放，這時要在播放器裡再按一次播放。
  - 找不到對應曲目時，Apple Music、KKBOX 與 Spotify 改成灰色虛線框的「搜尋」連結。
- **名次升降**：顯示在名次下方。好樂迪、錢櫃與 KKBOX 使用官方提供的上期名次；日本兩家由本站比對前一期快照自行計算，第一次收錄時顯示「–」。
- **可直接分享**：網址 hash 記錄目前的 KTV 與榜單，例如 `#dam/anime-weekly`。
- **容錯**：某張榜抓取失敗時保留上一次的資料並在頁面標示，其他榜照常更新。
- **手機與深色模式**：版面支援窄螢幕，配色跟隨系統的深淺色設定。

## 運作方式

```
GitHub Actions（每天 03:17 UTC，台灣時間 11:17）
  ├─ 跑單元測試
  ├─ python -m scraper        抓六個來源的資料（好樂迪連不上時改由台灣的 Mac 抓，見下方）
  │    ├─ site/data/*.json    網頁讀取的最新資料
  │    └─ data/history/       每張榜每一期的快照
  ├─ python -m scraper.enrich 查詢新歌的曲風與 Apple Music 曲目，每次最多 300 首
  │    ├─ data/itunes.json    查詢結果快取，查不到的歌 30 天後重試
  │    └─ data/kkbox-ids.json 歌名歌手對應的 KKBOX 曲目 ID
  ├─ python -m scraper.spotify 用 Spotify Web API 查新歌的曲目 ID
  │    └─ data/spotify.json   Spotify 曲目 ID 永久快取
  ├─ python -m scraper.credits 查出版資訊：Apple 專輯、國家圖書館 ISRC、MusicBrainz
  │    ├─ data/apple-albums.json 專輯、發行日期、℗/© 版權標示與封面網址
  │    ├─ data/ncl-isrc.json  國家圖書館 ISRC 紀錄（詞曲、編曲、製作人、發行公司）
  │    └─ data/musicbrainz.json MusicBrainz 詞曲與製作人
  ├─ python -m scraper.bpm    用 Beat This! 分析試聽音訊的 BPM，每次最多 300 首
  │    └─ data/bpm.json       BPM 永久快取
  ├─ python -m scraper.tags   用 Essentia 模型分析風格、情緒、樂器與人聲
  │    └─ data/essentia.json  模型分數永久快取
  ├─ python -m scraper.vocal  分離人聲後用 GAME 轉成音符，過濾鬼點，取最低音與最高音
  │    └─ data/vocal-range.json 音域永久快取
  ├─ 有變動才 commit 回 main
  └─ 部署 site/ 到 GitHub Pages
```

- 排行榜與曲風查詢只用 Python 標準函式庫；只有 BPM、hashtag 與音域分析需要 ffmpeg、numpy 與 onnxruntime。
- 網頁是純 HTML、CSS、JavaScript，沒有框架也沒有建置步驟。
- 每個請求間隔 1 秒，每天只執行一次。iTunes 每分鐘約限 20 次請求，所以查詢間隔 3.2 秒，只查沒看過的歌。
- 曲風查詢失敗不會影響排行榜更新，只是當天少一些標籤。
- `data/itunes.json` 與 `data/kkbox-ids.json` 是永久快取，只增不減：已找到的歌不會再查，也不會被之後的查詢結果降級；快取檔讀不出來時程式會停止查詢，不會覆寫它。所有版本也都保留在 git 歷史裡。

各家端點、參數與頁面結構的細節見 [docs/KTV-chart-api.md](docs/KTV-chart-api.md)。

### 好樂迪改在本機抓取

2026-12-23 起，好樂迪的伺服器不再回應 GitHub Actions 的機器（連線逾時，9 張榜每天全部失敗），但從台灣的網路連線一切正常，推測是擋掉了國外或雲端機房的連線。因此好樂迪改由一台在台灣的 Mac 抓取：

```
Mac 上的 launchd（每天 10:30；睡眠中則醒來後補跑，關機則當天略過）
  └─ scripts/update-holiday.sh
       ├─ 在專用 clone（~/Library/Application Support/ktv-charts-holiday/repo）重設到最新 main
       ├─ python -m scraper holiday
       ├─ 榜單內容沒變（只有抓取時間不同）就結束，不 commit
       └─ 有變（約每週一次）就只 commit site/data/holiday.json 與 data/history/holiday/ 並推送
            └─ 推送觸發 GitHub Actions：查新歌的曲風、試聽與分析，然後部署
```

- 專用 clone 與平常編輯的工作目錄分開，排程不會動到你正在改的檔案。推送用的是這台 Mac 的 GitHub SSH 金鑰。
- GitHub Actions 仍會先試抓好樂迪的第一張榜（國語點播）。失敗就跳過其餘 8 張，直接進入錢櫃，只多花約 1.5 分鐘（原本 9 張各等一次逾時，約 15 分鐘）。哪天 GitHub 又連得上，Action 就會照常抓全部。
- Action 抓失敗時保留 Mac 抓到的資料。榜單每週更新，所以 8 天內抓到的資料不算過期；超過 8 天（例如 Mac 長期關機）才標成「資料過期」。這兩項設定是 `scraper/sources/holiday.py` 的 `fail_fast` 與 `stale_days`。
- 安裝或更新排程：`scripts/install-holiday-job.sh`；移除：`scripts/install-holiday-job.sh --uninstall`。
- 立即執行一次：`launchctl kickstart gui/$(id -u)/io.github.hikari-tsai.ktv-charts.holiday`；只看會改什麼不推送：`scripts/update-holiday.sh --dry-run`。
- 記錄檔：`~/Library/Logs/ktv-charts-holiday.log`。
- 若之後 GitHub 又穩定連得上好樂迪，移除排程即可，Action 會自己接手。

## 曲風標籤與試聽連結的來源

| 項目 | 來源 | 說明 |
|---|---|---|
| 曲風標籤 | iTunes Search API 回傳的 `primaryGenreName` | Apple 商店的分類，由唱片公司或發行商上架時填寫，不是分析音訊得來的。查詢時加 `lang=en_us` 取得英文名稱，網頁再翻成中文或日文 |
| 專輯封面 | iTunes Lookup API 回傳的 `artworkUrl100` | 只存網址，不下載圖檔，由瀏覽器直接向 Apple 的 `mzstatic.com` 載入（88×88，高解析螢幕 176×176，每張約 7 KB；手機上顯示 56×56），捲到才載入。照 Apple 提供的樣子顯示，不裁切、不加濾鏡，點封面開啟該曲的 Apple Music 頁面。和 Apple Music 試聽是同一個曲目時才顯示 |
| Apple Music 試聽 | iTunes 比對到的 `trackId` | 嵌入 `https://embed.music.apple.com/{tw 或 jp}/song/{trackId}`，可試聽 30 秒 |
| KKBOX 試聽 | KKBOX 風雲榜的 `song_id`，以及好樂迪排行榜 `songurl` 裡的 KKBOX 曲目 ID | 嵌入 KKBOX 官方 widget。其他來源的同一首歌依歌名歌手套用 |
| Spotify 試聽 | Spotify Web API 搜尋到的曲目 ID | 嵌入 `https://open.spotify.com/embed/track/{id}`，比對規則與 iTunes 相同 |
| Spotify 封面 | Spotify oEmbed 回傳的 `thumbnail_url` | 只在沒有 iTunes 曲目、但有 Spotify 曲目的歌使用，見「Spotify 曲目」 |
| 在YouTube搜尋 | 歌名與歌手 | 開啟 YouTube 搜尋結果，不指定特定影片 |
| BPM | Beat This! 模型分析 iTunes 30 秒試聽 | 見下方「BPM 識別方式」 |
| Hashtag 標籤 | Essentia Discogs-EffNet 模型分析 iTunes 30 秒試聽 | 見下方「Hashtag 標籤」 |

**顏色**：每個曲風有固定的色相，三種語言下顏色一致。不在對照表裡的曲風顯示英文原名，顏色由名稱算出，每次都相同。

**灰色虛線按鈕**：代表沒有找到對應曲目，點下去是 Apple Music 或 KKBOX 的搜尋頁，不是試聽。

### 怎麼判斷有沒有找到

1. 把歌名去掉括號、副標與 feat. 段落，加上第一位歌手，向 iTunes 查詢。台灣來源先查台灣商店，日本來源先查日本商店，每次取 10 筆結果。`supercell feat.初音ミク` 這種 feat. 後面沒有空白的寫法，也只取 supercell。
2. 每筆結果的歌名正規化後，相似度要至少 0.85。比對前先用 `match.fold()` 統一繁體與日文的異體字（淚／涙、惠／恵、妳／你）。
3. 歌手和第一位歌手或完整歌手名稱比對，相似度要至少 0.6。括號裡的另一個名字也算，兩邊都是：`太妍 (TAEYEON)` 對得到 TAEYEON，`supercell` 對得到 iTunes 上的 `ryo (supercell)`。
4. 排除 live、instrumental、karaoke、remix、mix、カラオケ、伴奏等版本，除非原本查的就是這種版本。
5. 多筆符合時，歌名和原始歌名完全相同的優先，再比歌名相似度、歌手相似度。所以「怪獣の花唄」會選原曲，不會選「怪獣の花唄 - replica -」。
6. 第一個商店沒有符合的結果，依序再試以下查詢，找到就停（`enrich.search_plan()`）：
   - 另一個商店（台灣／日本）。
   - 搜尋字串換成日文字形（`淚そうそう` → `涙そうそう`），以及換成歌手括號裡的另一個名字（`Good Goodbye 華莎` → `Good Goodbye HWASA`），兩個商店各查一次。
   - 歌名與歌手都是拉丁字母時，再查美國商店。台灣與日本商店會把西洋歌手顯示成中文或日文譯名（Britney Spears → 布蘭妮·斯皮爾斯、ブリトニー・スピアーズ），歌手永遠對不上；美國商店顯示原名。連結與試聽就用美國商店的曲目。

   都沒有，就記為「查不到」，30 天後重查。比對規則改版時（`MATCH_VERSION`），以前查不到的歌會不等 30 天、直接用新規則重查一次。
7. 規則救不了的歌（歌名寫法不同、歌手在 iTunes 上是另一個名字），可以寫進例外表 `data/itunes-overrides.json` 直接指定曲目，見「例外表與異體字表的維護」。

KKBOX 曲目 ID 的跨來源對應：歌名歌手正規化後完全相同就套用；不同時，同一位歌手、其中一個歌名以另一個開頭、長度至少 3 個字、而且只對到一首，也會套用，例如「甲乙丙丁」對到「甲乙丙丁Strangers」。

這些都是相似度判斷，不是百分之百準確。同名同歌手的不同版本可能選錯；KTV 的歌名寫法和原曲不同（雪の花／雪の華、瞳を閉じて／瞳をとじて），或歌手在 iTunes 上是完全不同的名字（チャゲ&飛鳥／CHAGE and ASKA）時，仍然查不到。有些日文歌在日本商店的資料本身就是羅馬拼音（back number〈チェックのワンピース〉是 Check No One Piece），歌名也對不上。前兩批在 GitHub 上查了 600 首，找到 559 首。規則救不了的這類歌，改用例外表直接指定曲目（第 7 步）。

## Spotify 曲目

`scraper/spotify.py` 用 Spotify Web API 的搜尋查每首歌的曲目 ID，再用 `open.spotify.com/embed/track/{id}` 嵌入播放器。

- **授權方式**：client credentials，只需要 App 的 Client ID 與 Client Secret，不需要使用者登入。兩者存在 GitHub Secrets 的 `SPOTIFY_CLIENT_ID` 與 `SPOTIFY_CLIENT_SECRET`。
- **比對規則**：和 iTunes 相同（歌名相似度 ≥ 0.85、歌手 ≥ 0.6、排除 live 與伴奏等版本）。台灣來源先查 TW 市場，日本來源先查 JP，查不到再換另一邊。
- **快取**：結果存在 `data/spotify.json`，找到的永遠不再查，查不到的 30 天後重試。
- **速度**：開發模式的配額沒有公開。一次送出約 700 個搜尋後，Spotify 回了 24 小時的 `Retry-After`，所以每次執行最多查 150 首、間隔 1.5 秒。收到長時間的限流時，截止時間會寫進 `data/spotify-pause.json`，在那之前的執行直接跳過查詢。
- **Premium 的限制**：從 2026 年起，開發模式的 App 只在擁有者有 Spotify Premium 時才能呼叫 API。Premium 到期後查詢步驟會記錄警告並跳過，但嵌入播放器不需要 API，已查到 ID 的歌照常顯示「Spotify 試聽」，新歌則顯示灰色的「Spotify 搜尋」。重新訂閱後，下一次執行會自動補查這段期間的新歌。
- **Spotify 封面**：iTunes 沒有、但 Spotify 有的歌（例如 VTuber 翻唱榜的〈fiction模樣〉），改用 Spotify 的專輯封面。
  - 來源是公開的 oEmbed（`https://open.spotify.com/oembed?url=https://open.spotify.com/track/{id}`），不需要 Client ID，所以沒有 Secret 或 Premium 過期時也會補。
  - 只把圖片 ID（40 個十六進位字元）存進 `data/spotify.json` 的 `art` 欄位，網頁再組成 `https://i.scdn.co/image/{id}`（300×300），不下載圖檔。查不到時存 `null`，不再重查。
  - 照 Spotify 提供的樣子顯示，不裁切、不加濾鏡，點封面開啟該曲的 Spotify 頁面，和「Spotify 試聽」是同一首。
  - 有 iTunes 曲目的歌一律用 Apple 的封面，不混用兩邊。
  - 封面只用來顯示。BPM、hashtag、音域與 AI 評分只分析 iTunes 試聽，沒有 iTunes 曲目的歌不會有這些資料；Spotify 的開發者條款也不允許拿它的內容做模型分析。

設定 Secret（會提示輸入值，不會留在 shell 歷史裡）：

```bash
gh secret set SPOTIFY_CLIENT_ID --repo <你的帳號>/ktv-charts
```

```bash
gh secret set SPOTIFY_CLIENT_SECRET --repo <你的帳號>/ktv-charts
```

## 出版資訊

歌手下方的一行是重要的出版資訊，例如 `2015 · 華研國際音樂 · 詞 徐世珍、吳輝福 · 曲 JerryC`。作詞與作曲是同一人時合併成「詞曲」。點這一行會展開其他資訊：編曲、製作人、混音、錄音、母帶後製、專輯、發行日期、製作公司、類別、ISRC、℗/© 版權標示、歌詞連結，以及連回原始紀錄的資料來源。

**歌詞**：歌詞受著作權保護，本站不抓取也不收錄歌詞，只連到授權的歌詞頁。有 KKBOX 曲目 ID 的歌連到 KKBOX 歌曲頁（含歌詞），沒有的連到 KKBOX 搜尋；日本來源或歌名有假名的歌，另外附歌ネット（Uta-Net）的曲名搜尋。

程式在 `scraper/credits.py`（查詢）與 `scraper/info.py`（合併），每個來源有自己的永久快取，以歌名歌手的 song key 為鍵。

| 來源 | 查哪些歌 | 取得的欄位 | 方式與速度 |
|---|---|---|---|
| Apple（iTunes Lookup API） | 所有對到 iTunes 曲目的歌 | 專輯、發行日期、℗/© 版權標示（從中取出發行公司）、專輯封面網址 | 一次查 100 首，間隔 3.2 秒 |
| [國家圖書館 ISRC 查詢系統](https://isrc-web.ncl.edu.tw/C200/C200) | 台灣來源中，歌名或歌手含中日文的歌 | 表演者、作詞、作曲、編曲、製作人、錄音員、發行公司、製作公司、發行日期、ISRC、出版類別 | 以「曲名 AND 表演者」查詢，查不到再只用曲名查，請求間隔 1.5 秒 |
| [MusicBrainz](https://musicbrainz.org/) | 國家圖書館沒有詞曲資料的歌 | 作詞、作曲、編曲、製作人、混音、錄音、母帶後製、首次發行日期、ISRC | 搜尋錄音再查作品關聯，每秒 1 次 |

**國家圖書館 ISRC**：國家圖書館是台灣的 ISRC 管理中心，在台灣發行的唱片公司申請 ISRC 時會登記每首錄音的表演者與詞曲等資料，所以這是台灣歌最完整的來源。同一批紀錄也以 [政府資料開放平臺 36940 號資料集](https://data.gov.tw/dataset/36940) 公開（政府資料開放授權條款第 1 版），但只有最近幾個半年度的 CSV；查詢系統則涵蓋 2003 年以後的紀錄，所以改用查詢系統。

**怎麼選出正確的紀錄**：

- 曲名相似度 ≥ 0.85、表演者相似度 ≥ 0.6，規則和 iTunes 相同。
- 排除伴奏、kala、導唱、純音樂、演奏版、demo 等錄音，除非榜單歌名本身就是這種版本。
- 同一首歌有多筆紀錄（單曲、專輯、精選輯）時，取發行日期最早的一筆當原始發行。詞曲取同一個 ISRC 中資料最完整的一筆。
- MusicBrainz 的第一個符合錄音常常還沒連到作品，所以最多試 3 個符合的錄音，直到找到詞曲為止。

**合併規則**（`scraper/info.py`）：

- 詞曲、編曲、製作人、混音、錄音、母帶後製：每個角色都是國家圖書館優先，沒有的才用 MusicBrainz。國家圖書館沒有混音欄位，所以混音只會來自 MusicBrainz。MusicBrainz 的 writer 同時當作作詞與作曲。
- 發行年份：取三個來源中最早的日期，因為數位重新發行與精選輯的日期比原始發行晚。
- 發行公司：國家圖書館登記的發行公司優先，否則取 Apple ℗/© 標示中的公司名稱（去掉年份與 under license to 之後的文字）。

**解析規則改版**：`NCL_VERSION` 或 `MB_VERSION` 加一時，舊版本的紀錄（包括已找到的）會重查一次；重查沒找到時保留原本的結果。

**分批與重試**：每次執行國家圖書館最多 200 首、MusicBrainz 最多 300 首，整步最多 20 分鐘，排名高的先查。查不到的歌 60 天後重試，已找到的永遠不再查。連續 5 次連線失敗就停止當次查詢，排行榜照常發布。

**限制**：

- 國家圖書館只有在台灣申請 ISRC 的錄音。中國、香港與國外唱片公司發行的歌通常查不到，有些紀錄是簡體字。
- MusicBrainz 是社群編輯的資料庫，日本與歐美歌曲的詞曲比較齊全，華語歌很少。
- Apple 的發行日期可能是數位上架或重新發行的日期，所以只在其他來源沒有更早日期時採用。
- 都是依歌名與歌手自動比對，翻唱或同名歌曲可能對到別的錄音。例如翻唱歌曲會顯示原曲的詞曲作者，這通常是正確的，但發行公司可能是原唱的版本。

## BPM 識別方式

每首歌的 BPM 是用 Beat This! 節拍偵測模型分析 iTunes 的 30 秒試聽估算的。程式在 `scraper/bpm.py`，前後處理逐段移植自 [aaatmy/bpm-detector](https://huggingface.co/spaces/aaatmy/bpm-detector) Space 的 JavaScript，所以結果應與該 Space 一致。

### 模型

| 項目 | 內容 |
|---|---|
| 模型 | [aaatmy/beat-this-onnx](https://huggingface.co/aaatmy/beat-this-onnx) 的 `beat-this-final0.onnx`，約 82 MB |
| 來源 | [CPJKU/beat_this](https://github.com/CPJKU/beat_this) 的 final0 預訓練權重轉成 ONNX，不是重新訓練 |
| 版本 | 固定在 commit `e2c0d43`，下載後驗證 SHA-256 `e5e37b7d…c1b078` |
| 輸入 | log-mel 頻譜，形狀 `[1, 幀數, 128]` |
| 輸出 | `beat` 與 `downbeat`，每一幀是節拍與重拍的 logit，形狀 `[1, 幀數]` |
| 執行 | onnxruntime CPU，不需要 GPU |
| 授權 | MIT，版權屬 Institute of Computational Perception, JKU Linz |

### 流程

1. **選歌**：只分析已經對到 iTunes 曲目的歌，依各榜最佳名次由高到低處理。快取裡已有結果、而且對到的曲目沒變的歌會跳過。
2. **取得試聽**：用 iTunes lookup 一次查最多 100 個曲目 ID，取得 30 秒試聽的 `previewUrl`。請求間隔 3.2 秒，和曲風查詢共用 Apple 每分鐘約 20 次的額度。
3. **解碼**：用 ffmpeg 把 m4a 轉成 22,050 Hz 單聲道的 32 位元浮點數。整段幾乎無聲時不分析。
4. **頻譜**：
   - 用 1,024 點 FFT 計算頻譜，搭配週期性 Hann 視窗。
   - hop 是 441 個取樣點，換算成每秒 50 幀；30 秒約 1,501 幀。
   - 兩端以反射方式補值，振幅除以 √1,024。
   - 套上 `frontend.json` 的 128 個 Slaney mel 濾波器，最後取 `log1p(1000 × mel)`。
5. **推論**：
   - 每 1,500 幀切成一塊送進模型，相鄰兩塊重疊，每塊邊緣各 6 幀不採用。30 秒的試聽會切成兩塊。
   - 從最後一塊往前寫回，重疊處以較前面的一塊為準，和原始實作的 keep_first 一致。
6. **找節拍**：
   - logit 大於 0、而且是前後各 3 幀（共 7 幀）中最大值的位置，就當成一個峰值。
   - 相距不超過 1 幀的峰值合併成一個，取平均位置。
   - 幀號除以 50 得到秒數。重拍用同樣方式找，再對齊到最近的節拍。
7. **算速度**：
   - **拍號**：至少 3 個重拍，而且每兩個重拍之間的節拍數都相同，才判定拍號，例如 4 代表 4 拍一小節。
   - **constant**：至少 5 拍、拍號穩定、對節拍時間做線性迴歸後最大誤差不超過 30 毫秒，就用迴歸得到的拍長。
   - **variable**：至少 5 拍但最大誤差超過 30 毫秒，代表速度有變化，改用平均拍長。
   - **average**：不到 5 拍，或誤差在 30 毫秒內但拍號不穩定，也用平均拍長。
   - 平均拍長是「最後一拍減第一拍，再除以拍數減一」。BPM 等於 60 除以拍長（秒）。
   - 少於 2 拍時無法估算，記為「節拍太少」。
8. **存檔**：結果寫進 `data/bpm.json`，網頁顯示四捨五入後的整數 BPM。

### 快取欄位

| 欄位 | 說明 |
|---|---|
| `status` | `ok` 表示有 BPM；`none` 表示沒有，原因寫在 `reason` |
| `reason` | `no_preview` 沒有試聽，`few_beats` 節拍太少；兩種都會在 30 天後重試 |
| `bpm` | 主要 BPM，依上面的 constant、variable、average 規則算出 |
| `avg_bpm` | 整段偵測到的節拍的平均 BPM |
| `mode` | `constant`、`variable` 或 `average` |
| `signature` | 每小節的拍數，無法判定時是 `null` |
| `beats` | 偵測到的節拍數 |
| `track` | 分析用的 iTunes 曲目，格式 `地區/trackId`；曲目換了就會重算 |
| `model` | 使用的模型，目前是 `beat-this-final0` |
| `checked` | 分析日期 |

### 實測對照

| 歌曲 | 估算 BPM | 一般公開的速度 |
|---|---|---|
| APT. | 149 | 149 |
| First Love | 90 | 90 |
| My Heart Will Go On | 99 | 約 99 |
| Lemon | 91 | 87 |

### 限制

- **只看 30 秒**：試聽通常是副歌附近的片段，速度有變化的歌只代表那一段。
- **半速或倍速**：節拍偵測可能抓到實際速度的一半或兩倍，例如目前最高值 280 很可能是倍速。網頁上 BPM 的提示文字有說明這點。
- **對錯版本**：iTunes 對到 live、remix 等不同版本時，BPM 會是那個版本的速度。對到的曲目被更正後會自動重算。
- **和 Space 的差異**：Space 用瀏覽器重取樣，這裡用 ffmpeg，數值可能有極小差距。

在本機重算的方法見「本機開發」。

## Hashtag 標籤

歌名與曲風後面的「抒情、放鬆、鋼琴、女聲」這類圓角標籤是用 MTG（Universitat Pompeu Fabra）的 [Essentia](https://essentia.upf.edu/models.html) Discogs-EffNet 模型分析 iTunes 30 秒試聽得來的，分成四組，各用一種顏色：

| 組別 | 來源模型 | 規則 |
|---|---|---|
| 風格 | `discogs-effnet-bsdynamic-1`（Discogs 400 種風格） | 分數至少 0.15，最多 2 個；第 2 個要有第 1 個的一半分數 |
| 情緒 | `mood_happy`、`mood_sad`、`mood_relaxed`、`mood_aggressive`、`mood_party`、`danceability` 二元分類，加上 `mtg_jamendo_moodtheme` | 二元分類至少 0.85，最多 2 個；再從 mood/theme 裡挑 1 個分數至少 0.2 的情緒類標籤 |
| 樂器 | `mtg_jamendo_instrument`（40 種） | 分數至少 0.35，最多 3 個；鼓和貝斯幾乎每首流行歌都有，要 0.6 以上才標 |
| 人聲 | `voice_instrumental`、`gender` | 有人聲機率 ≥ 0.6 且女聲 ≥ 0.9 或 ≤ 0.1 才標女聲或男聲；有人聲機率 ≤ 0.2 標純音樂 |

### 避免標籤氾濫的規則

門檻是用 300 首榜上歌曲的實際分數分佈訂的。以這些規則，平均每首約 3.6 個標籤，最多 8 個，有些歌一個都沒有。

- **不標國家或語言風格**：Discogs 的 400 類沒有華語流行，K-pop 常被套在華語和日語歌上（在 74 首排第一的歌裡只有 18 首真的是 K-Pop）。所以 K-pop、J-pop、歌謠曲、Schlager、Laïkó 這類以地區定義的風格一律不標，地區交給 iTunes 曲風標籤。
- **不重複上層分類**：已經有電吉他或木吉他時不標吉他，有鋼琴或合成器時不標鍵盤。人聲由人聲組負責，不出現在樂器組；節拍、電腦音色、取樣器、Pad 這類含糊的類別不標。
- **不標互相矛盾的情緒**：例如快樂與悲傷、放鬆與派對、放鬆與適合跳舞，只留分數較高的那個。
- **情境標籤不算情緒**：mood/theme 裡的 advertising、film、christmas、corporate 這類用途標籤不使用。
- **性別要很有把握**：門檻設在 0.9，合唱或聲線模糊的歌不標，避免把男歌手標成女聲。

### 流程與快取

1. 和 BPM 一樣，只分析有 iTunes 曲目的歌，iTunes 對到的曲目換了就重算。
2. ffmpeg 把試聽轉成 16 kHz，左右聲道平均成單聲道，用 soxr 重新取樣。這和 Essentia 官方的 MonoLoader 最接近，ffmpeg 預設的 `-ac 1` 會讓音量偏大約 3 dB、分數明顯偏掉。
3. numpy 算 96 頻帶 log-mel，參數和 Essentia 的 `TensorflowInputMusiCNN` 相同（512 點對稱 Hann 窗、hop 256、Slaney mel、`log10(1 + 10000·x)`），已和 Essentia 本身比對過。
4. 每 2 秒一段送進 EffNet，所有分類頭共用同一份 embedding，結果對各段取平均。
5. `data/essentia.json` 永久快取每首歌的分數（風格前 20、樂器前 15、mood/theme 前 15，以及 10 個二元分類），**不是**最後的 hashtag。門檻與 Top-K 寫在 `scraper/hashtags.py`，寫入網站資料時才套用，所以之後要調整，不必重新分析音訊。

模型檔從 essentia.upf.edu 下載並用 SHA-256 鎖定，存在 Actions 快取裡，每首歌分析加下載約 1 秒。也可以在 [aaatmy/essentia-music-tagger](https://huggingface.co/spaces/aaatmy/essentia-music-tagger) 用瀏覽器試同一組模型。

### 限制

- **只聽 30 秒**：試聽片段通常是副歌附近，不代表整首歌。
- **以西方音樂訓練**：二胡、古箏這類樂器沒有對應類別，華語、日語歌的風格常被歸到最接近的西方風格，例如華語抒情歌多半標成「抒情」。
- **模型判斷不是事實**：這些是機率最高的猜測，可能出錯，網頁的提示文字也標明是模型分析。

## 音域

歌手下方的「副歌音域 D3–D4 · 適合男生」是分析 iTunes 30 秒試聽的歌聲得來的。iTunes 試聽多半截自副歌附近，所以網頁標成「副歌音域」，不是整首歌的音域。最低音與最高音和建議放在外面，點一下展開鍵盤圖、跨度與男女生各自的建議。

**視覺化**（`site/app.js` 的 `rangeBar`、`rangeKeys`）：

- **迷你音域條**：音名旁邊的小橫條，所有歌共用 G2–A5 同一把尺，往下捲就能比出哪首比較高。淡藍是男生舒適區，淡粉是女生舒適區，黑色短條是這首副歌。
- **鋼琴鍵盤圖**：展開後是 E2–E6 的鋼琴鍵盤，黑鍵較短、較窄，副歌用到的音會亮起。上方兩條是男生與女生的舒適區，接著的褐色段是「偏高」。
- **移調試算**：拖動滑桿可以升降 ±7 Key，亮起的鍵、音域與男女生判斷會即時更新；超出時會提示「低八度唱就舒適」或「高八度唱就舒適」。預設停在原調，旁邊的「男生建議」「女生建議」按鈕直接跳到建議的 Key。判斷規則與 `scraper/singrange.py` 相同，前端的 `VOICE_ZONES` 由測試確認和 Python 端一致。
- 鍵盤只在第一次展開時才產生，一頁上百首歌也不會多出大量元素。程式在 `scraper/vocal.py`（模型與音訊）和 `scraper/singrange.py`（過濾與建議，只用標準函式庫）。

### 模型

| 用途 | 模型 | 來源 | 授權 |
|---|---|---|---|
| 人聲分離 | UVR MDX-Net `Kim_Vocal_2.onnx` | [aaatmy/uvr-mdx-net-onnx](https://huggingface.co/aaatmy/uvr-mdx-net-onnx)（UVR 官方檔案的原樣鏡像） | 作者 KimberleyJensen 公開同意任意使用，詳見鏡像的 NOTICE |
| 歌聲轉音符 | GAME Small v1.0.3（openvpi，Generative Adaptive MIDI Extractor） | [aaatmy/game-small-onnx](https://huggingface.co/aaatmy/game-small-onnx)（官方 ONNX 的原樣鏡像） | CC BY-NC-SA 4.0，僅限非商業使用 |

兩個模型都鎖定 Hugging Face 的 commit，下載後用 SHA-256 檢查，存在 Actions 快取 `.cache/vocal/`，約 118 MB。

### 流程

1. **選歌**：和 BPM 一樣，只分析有 iTunes 曲目的歌，排名高的先做；iTunes 對到的曲目換了就重算。
2. **解碼**：ffmpeg 把試聽轉成 44,100 Hz 雙聲道。
3. **分離人聲**：MDX-Net 以 n_fft 7680、hop 1024 做 STFT，取前 3,072 個頻率、每段 256 格，預測人聲頻譜再轉回波形。前奏的貝斯、鋼琴與吉他因此不會被當成音符。實測直接把混音交給 GAME 時，越南歌與演歌的前奏被轉成 C2–B2 之類不合理的音域；先分離後，這些歌因為唱的音不夠而不給結果。
4. **轉成音符**：GAME 每 8 秒一段、前後各多看 1 秒，依官方流程跑 encoder、segmenter（8 步 D3PM，t = i/8）、estimator，語言設為通用，邊界與有聲門檻 0.2。輸出每個音的起點、長度與浮點 MIDI 音高。
5. **過濾鬼點**（`filter_notes()`），依序：

   | 規則 | 設定 | 處理的問題 |
   |---|---|---|
   | 太短的音 | 短於 0.1 秒 | 子音、換氣、切段雜訊 |
   | 不可能的音 | C2（MIDI 36）以下或 C7（96）以上 | 明顯的錯誤 |
   | 尖峰 | 短於 0.3 秒，且和前後相鄰（1 秒內）的音都差 7 個半音以上 | 八度誤判、瞬間的樂器殘留 |
   | 脫離主體 | 從時長加權的中位音高往上下延伸，遇到相差 5 個半音以上、中間沒有音的空隙就停，空隙外的音全部丟掉 | 殘留的前奏低音、和聲或效果音 |
   | 極值要有支撐 | 最低音與最高音必須合計唱滿 0.25 秒，或出現 2 次以上，不然往內退一個 | 只閃過一下的音 |
   | 唱得太少 | 過濾後不到 12 個音或不到 4 秒 | 純音樂、前奏很長的試聽，不給結果 |

6. **存檔**：最低音、最高音（MIDI 整數）、音名、保留的音數、丟掉的音數與總長寫進 `data/vocal-range.json`。

### 男女生建議

建議在寫入網站資料時才由 `advise()` 計算，所以調整門檻不必重新分析音訊。舒適範圍以沒受過訓練的一般人在 KTV 用真聲唱為準：

| | 舒適 | 偏高 | 很高 |
|---|---|---|---|
| 男生 | A2–F#4（MIDI 45–66） | 最高音 G4–A4 | 最高音 A#4 以上 |
| 女生 | F3–C5（MIDI 53–72） | 最高音 C#5–E5 | 最高音 F5 以上 |

- 最低音低於舒適範圍是「偏低」，高低都超出是「音域很寬」。
- 原調剛好在某一方的舒適範圍內，就標「適合男生」或「適合女生」，兩邊都在範圍內標「男女皆宜」。只適合一方時，後面附上另一方的判斷，例如「適合女生 · 男生偏高」；兩邊都不舒適時，直接列出兩邊的判斷，例如「男生很高 · 女生偏低」。男生上限參考日本卡拉 OK 常用的男性平均音域（約到 mid2G，也就是 G4）。
- 不舒適的一方會給建議：在 ±7 個 Key 之內，找能讓整段音域落在舒適範圍的最小升降，也考慮男生低八度、女生高八度唱。例如〈晴天〉D3–D4 對女生偏低，建議「高八度唱，降 2 Key」。找不到時顯示「升降 Key 也不容易唱得舒服」。
- 網頁底部的「關於音域與男女生建議」列出上面的範圍、男低音到女高音的參考音域，以及音名的讀法（C4 是中央 C，1 Key 是 1 個半音）。

### 快取欄位

| 欄位 | 說明 |
|---|---|
| `status` | `ok` 表示有音域；`none` 表示沒有，原因寫在 `reason`（`no_preview` 或 `few_notes`） |
| `low`、`high` | 過濾後的最低音與最高音，MIDI 整數（60 = C4） |
| `low_name`、`high_name` | 音名，例如 `D3` |
| `notes`、`dropped` | 保留與丟掉的音數 |
| `voiced` | 保留的音合計秒數 |
| `track`、`model`、`v`、`checked` | 分析的 iTunes 曲目、模型、流程版本與日期；`v` 比程式的 `VERSION` 舊就重算 |

### 限制

- **只聽 30 秒**：試聽通常在副歌附近，主歌更低或結尾更高的音可能沒聽到，網頁的提示文字也有說明。
- **和聲與合唱**：分離出來的人聲包含和聲與合唱，男女對唱會把兩個人的音域算在一起。
- **饒舌、假音、重效果器**：GAME 以一般歌聲訓練，這些情況比較容易出錯。
- **隨機性**：GAME 的 D3PM 取樣理論上有隨機成分。實測〈晴天〉、〈Lemon〉、〈アイドル〉各重跑 4 次，過濾後的音域完全相同，但其他歌仍可能差一個半音。
- **舒適範圍因人而異**：上面的範圍是一般參考，不是每個人都適用。

## AI 美學評分

每首歌右邊的評分卡是 [SongEval](https://github.com/ASLP-lab/SongEval) 美學評分模型對 iTunes 30 秒試聽的判斷。五個面向各 1 到 5 分，用部分填滿的星星表示（3.4 分是 3 顆滿星加 0.4 顆）；最上面的「綜合評分」是五項的算術平均，顯示到小數點後一位。手機上評分卡移到歌曲下方。程式在 `scraper/songeval.py`，前端是 `site/app.js` 的 `scoreBlock`。

| 面向 | 說明 |
|---|---|
| 連貫性（Coherence） | 段落銜接與整體結構是否流暢一致 |
| 音樂性（Musicality） | 旋律、和聲與編曲的整體音樂品質 |
| 記憶點（Memorability） | 旋律或副歌是否讓人印象深刻、容易記住 |
| 清晰度（Clarity） | 人聲與樂器是否清楚、混音是否乾淨 |
| 自然度（Naturalness） | 演唱與聲音是否自然、不生硬 |

### 模型

官方評分器用騰訊 AI Lab 的 [MuQ-large-msd-iter](https://huggingface.co/OpenMuQ/MuQ-large-msd-iter)（12 層 Conformer）抽出第 6 層特徵，再接 SongEval 的小型評分頭。本站使用 [aaatmy/songeval-muq6-onnx](https://huggingface.co/aaatmy/songeval-muq6-onnx)：第 7 到 12 層不影響分數，所以只保留前 6 層並轉成 ONNX，和官方 PyTorch 版本的分數差距在 0.00011 以內。模型約 750 MB，鎖定 Hugging Face 的 commit、下載後用 SHA-256 檢查，存在 Actions 快取 `.cache/songeval/`。同一個模型可以在 [SongEval Aesthetic Scorer](https://huggingface.co/spaces/aaatmy/songeval-scorer) 用瀏覽器試用。

### 流程

1. **選歌**：和 BPM 一樣，只評有 iTunes 曲目的歌，排名高的先做；iTunes 對到的曲目換了就重評。
2. **解碼**：ffmpeg 把試聽轉成 24 kHz 單聲道。不到 5 秒或幾乎無聲的音訊不評分。
3. **頻譜**：和 MuQ 內部的 torchaudio `MelSpectrogram` + `AmplitudeToDB` 相同：n_fft 2048、hop 240、週期型漢寧窗、反射補邊、功率譜、128 個 HTK mel 頻帶（不正規化）、`10·log10(max(x, 1e-10))`、去掉最後一格，再以 `(x − 6.768445) / 18.417923` 正規化。實測確認 numpy 版和 Space 的 `mel_fb.bin`、`mel.js` 一致（濾波器差 1.3e-5，頻譜差 6e-5）。
4. **評分**：整段 30 秒一次送進模型（輸入 `mel` `[1, 128, T]`，輸出 `score` `[1, 5]`），分數夾在 1 到 5 之間，存到小數點後三位。
5. **寫入網站**：`enrich.apply_files()` 把五個分數四捨五入到兩位，寫成每列的 `aes` 欄位，順序是連貫性、音樂性、記憶點、清晰度、自然度。平均在前端計算。

### 快取欄位

`data/songeval.json`，每首歌評一次後永久保留：

| 欄位 | 說明 |
|---|---|
| `status` | `ok` 表示有分數；`none` 表示沒有，原因寫在 `reason`（`no_preview` 或 `too_short`） |
| `scores` | 五個分數，順序同上 |
| `track`、`model`、`v`、`checked` | 評分的 iTunes 曲目、模型、流程版本與日期；`v` 比程式的 `VERSION` 舊就重評 |

### 限制

- **只聽 30 秒**：官方評分器是整首歌一次評分。MuQ 的特徵會隨長度改變，片段的分數不等於整首的分數，模型說明實測偏移約 +0.05 到 +0.4 分。
- **訓練資料**：SongEval 是 AI 生成的中英文歌，對真人錄音與其他語言（日文、台語、粵語等）可能不準。
- **和品質無關的因素**：分數可能受音量等因素影響。
- **只是參考**：分數只代表模型的判斷，不代表歌曲好壞，也不影響排名。網頁底部的「關於 AI 美學評分（星等）」寫了同樣的說明與授權。

## 音域找歌

每次 `scraper.enrich.apply_files` 寫回排行榜檔案後（抓榜、曲風、BPM、Hashtag、音域每個步驟最後都會執行），`scraper/rangeindex.py` 會另外產生 `site/data/range.json`：

- 收錄所有排行榜中有副歌音域、也有原唱的歌，依歌名加歌手（和全站相同的比對鍵）去重。VTuber 翻唱中原唱無法確認（顯示「--」）的歌不收錄。
- 每首歌保留名次最好那一筆的欄位（缺的欄位由其他筆補上），並記錄出現在哪些榜、第幾名（`seen`），網頁顯示前三個，點一下跳到那張榜。
- 清單依上榜次數、最佳名次排序，作為大致的熱門程度。

網頁的「音域找歌」分頁讀這份清單，在瀏覽器裡篩選，不需要後端：

| 參數 | 說明 | 例子 |
|---|---|---|
| `low` | 唱得舒服的最低音；也接受 MIDI 編號 | `C3`、`Bb2`、`F%234`（即 `F#4`，見下方注意事項）、`48` |
| `high` | 唱得舒服的最高音 | `G4` |
| `shift` | 可接受的移調幅度，0 到 7 個半音，預設 0 | `2` |
| `region` | 只看台灣或日本排行榜上的歌，預設全部 | `tw`、`jp` |

- **符合條件**：副歌的最低音不低於 `low`、最高音不高於 `high`。只填一邊時只檢查那一邊；`low` 比 `high` 高時自動對調。
- **移調**：允許移調時，取能放進音域的最小升降幅度；升與降一樣多時，取讓副歌最接近你音域中間的那個。原調就能唱的歌排在前面，再依熱門程度排序。名次下方顯示「原調」或 `+2`、`−3` 這類 KTV 的升降 Key 數，欄位標題也改成「移調」。
- **快速設定**：「男生一般」A2–F#4、「女生一般」F3–C5，和網頁底部男女生建議用的舒適範圍相同。
- 網址有這些參數、但沒有指定分頁時，直接打開「音域找歌」；在分頁裡改條件會同步更新網址，方便分享或加入書籤。

**GET 參數的注意事項**

- **不是 API**：網站是 GitHub Pages 上的靜態網頁，伺服器不會依參數篩選，也不會回傳 JSON。參數由瀏覽器裡的 `app.js` 讀取，再從完整的 `data/range.json`（壓縮後約 230 KB）篩選。程式要用的話，請直接下載 `https://hikari-tsai.github.io/ktv-charts/data/range.json` 自行篩選：每首歌的 `range.low`、`range.high` 是 MIDI 編號，`seen` 是 `[來源, 榜單, 名次]`。
- **音名寫法**：字母 A–G（大小寫皆可），加上可省略的升記號 `#`、`♯` 或降記號 `b`、`♭`，再加八度數字。中央 C 是 `C4`（MIDI 60），所以 `C3` 是低八度的 C。不接受德式的 `H`，也不接受 Do Re Mi。
- **升記號要編碼**：網址裡的 `#` 會被瀏覽器當成分頁位置的開頭，正式寫法是 `%23`，例如 F#4 寫 `F%234`。直接寫 `?high=F#4` 也能用：網頁會把它接回去，並把網址列改成 `%23`。但分享到其他地方時，有些程式會把 `#` 後面截掉，所以最保險的是改用同音的降記號（`Gb4`），或用 MIDI 編號（`66`）。
- **MIDI 編號**：12 到 120 的整數都可以，例如 `48` 是 C3。
- **超出選單的音**：選單只列 C2–C6，但網址可以指定範圍外的音，例如 `?low=A1`。網頁會照樣篩選，選單也會多出那個音。
- **無效的值會被忽略**：看不懂的音名當成「不限」；`shift` 有小數時取整數部分，小於 0 當成 0、大於 7 當成 7，看不懂時當成 0；`region` 不是 `tw` 或 `jp` 時當成全部。網頁會把網址改成實際使用的條件，例如 `?low=G4&high=C3` 會改成 `?low=C3&high=G4`。
- **和分頁位置一起用**：網址同時有參數和其他分頁的位置時（例如 `?low=C3#dam/all-daily`），以分頁位置為準，會打開 DAM 的榜單，參數也會從網址移除。要打開音域找歌，可以不寫分頁位置，或寫成 `#range`。
- **和其他參數一起用**：`?lang=en&low=C3&high=G4` 這類組合可以，`lang` 等其他參數會保留。
- **只在開啟時讀取**：參數只在載入網頁時讀一次。之後在網頁上改條件會用 `history.replaceState` 改寫網址，不會新增瀏覽紀錄，所以「上一頁」不會回到前一組條件。離開這個分頁時，網址上的這些參數會移除。
- **資料每天更新**：同一組參數在不同天打開，結果可能不同，因為排行榜和音域資料每天都會變。

這裡的音域只看 30 秒試聽估算的副歌，主歌或其他段落可能更高或更低，見「音域」。

## VTuber 翻唱排行

程式在 `scraper/sources/vtuber.py`（YouTube 與排名）和 `scraper/covers.py`（標題解析，只用標準函式庫）。

### 流程

1. **讀播放清單**：用 YouTube Data API v3 的 `playlistItems.list` 每頁 50 部讀完整份清單，一輪約 62 次請求、62 個配額單位。這麼長的清單，API 的分頁偶爾會重疊而漏掉影片（實測一輪漏了 2,929 部中的 32 部），所以會再讀一輪取聯集，直到某一輪沒有新影片為止，最多三輪，每天約 124 到 186 個配額單位，遠低於免費的 10,000。金鑰放在 GitHub secret `YOUTUBE_API_KEY`，用 `X-Goog-Api-Key` 標頭傳送，不會出現在網址或紀錄裡。
2. **去重**：同一個影片 ID 只算一次（清單裡有重複收錄的影片）。已刪除與私人影片略過。
3. **解析標題**：翻唱標題的寫法很多，例如 `numb numb - TAK｜白月心宿 × 埃穆亞 (cover)`、`【Cover】要不然我們就這樣一萬年／黃霄雲｜Cover by 阿絲塔Aasta`、`蕭敬騰 - 皮囊 ／ 昴 Pleiades【Cover】`。程式先拿掉【Cover】【歌ってみた】這類標記、`covered by ...` 之後的演唱者、hashtag、@帳號、表情符號，以及和上傳頻道同名的片段（包括「艾琳妮雅·裴利」這種頻道名加上姓氏的全名，和「浠Mizuki・響Hibiki」這類含上傳者的合唱名單），再用 `/`、`｜`、` - `、裝飾符號切成幾段。歌名與原唱通常是前兩段，但順序不一定。
   - **頻道的其他名字**：有些頻道每部標題都會寫自己的英文名或系列名，例如凌潮的 `凌潮 raxio 『Stellar Stellar』cover`，raxio 不是頻道名稱，單看一個標題無法判斷，曾讓他的 5 部翻唱被合併成一首叫「raxio」的歌。所以程式會比對同一個頻道的所有標題：某段文字出現在 3 部以上影片、每次搭配的內容都不同，而且 iTunes 從沒把它當成歌名或原唱，就當作頻道的名字拿掉（`channel_aliases()`）。一個頻道唱很多首星街すいせい的歌時，「星街すいせい」也會重複出現，但它是 iTunes 確認過的原唱，所以會保留。
4. **辨識歌曲**：用前兩段向 iTunes 搜尋（有假名先查日本商店，否則先查台灣），結果的歌名要等於其中一段、歌手要等於另一段或出現在標題裡，才算找到。這樣不必猜哪段是歌名。查詢結果依搜尋字串永久快取，只查新出現的標題；找不到的 30 天後重試。
   - **異體字**：台灣的標題常把日文歌名寫成繁體字（晚餐歌、偽顏、戀愛裁判），iTunes 上是日文漢字（晩餐歌、偽顔、恋愛裁判）。比對歌名、歌手與分組時，`match.fold()` 先把約 200 組繁體與日文新字體的異體字統一；搜尋不到時，再用日文字形重查一次。這只用在 VTuber 翻唱的比對，其他快取的鍵（`match.norm()`）不變。
5. **分組與排名**（累計榜不列翻唱少於 3 次的歌，近 90 天榜全部列出）：找到的歌依 iTunes 歌名（去掉括號副標）加第一位歌手分組，所以單曲與專輯版本算同一首。標題只寫歌名、沒寫原唱時，只接受歌名完全相同的結果，並選最早發行的版本，避免對到 iTunes 上別人的翻唱；但同名的老歌可能比較早（例如米津玄師的〈JANE DOE〉對到 Mr. Big 的同名歌），所以這種沒有原唱佐證的影片，以及 iTunes 找不到的影片，會併入標題有寫原唱、歌名相同的那首（有好幾首時併入翻唱最多的）。沒有這樣的歌時，同名的影片併在一起，iTunes 找不到的則以解析出的歌名自成一組。「標題有寫原唱」容許異體字與寫法差異（緑黄色社会／緑黃色社會、Official髭男dism／Official鬍子男dism）。這些沒有佐證的歌，只有原唱在清單裡別首歌被確認過時才顯示原唱名（例如米津玄師），否則網頁顯示「--」，也不拿來查曲風、BPM 與音域，以免顯示別首歌的資料。依翻唱次數排名，同次數同名次，最新翻唱較近的排前面。
6. **例外表**：標題沒寫原唱的歌，iTunes 常先找到別人的翻唱或音樂盒版本，程式為了不顯示錯的資料，會把原唱標成「--」，也不分析音訊。確認過是哪一首原曲的歌，可以寫進 `data/vtuber-overrides.json`，指定 iTunes 曲目（維護方式見「例外表與異體字表的維護」）：

   ```json
   {"songs": [
     {"title": "Departures", "apple": "jp/1537785429", "aka": ["Departures 〜あなたにおくるアイの歌〜"], "note": "EGOIST"}
   ]}
   ```

   - `title`：榜上顯示的歌名，比對時不分大小寫、空白、符號與異體字；`aka` 列出其他寫法（可省略）。
   - `apple`：`商店代碼/曲目 ID`。曲目 ID 是 Apple Music 歌曲網址裡 `?i=` 後面的數字，商店代碼是網址裡的 `jp`、`tw`、`us`。
   - 抓排行榜時，程式用 iTunes Lookup API 查一次曲名、原唱與曲風（快取在 `data/vtuber-songs.json` 的 `apple:jp/…`），再把榜上所有同名的翻唱併成這一首。之後的試聽連結、BPM、音域與 AI 美學評分都會自動補上。
   - iTunes 根本沒有的歌（VTuber 原創曲、同人曲）沒有試聽可以分析，例外表也補不了音訊。
   - iTunes 沒有、但知道原唱的歌，可以只寫原唱，不寫 `apple`：`{"title": "99次我愛他", "artist": "元若藍"}`。榜上同名的翻唱會併成這一首並顯示原唱，Spotify 步驟就能用歌名加原唱找到曲目，補上「Spotify 試聽」與 Spotify 封面。
7. **翻唱者**：每首歌列出上傳頻道的名稱，去掉「Ch.」「Channel」與【…所屬】，有中日文名時只留中日文名（例如「森森鈴蘭 / Lily Linglan【箱箱The Box所屬】」顯示成「森森鈴蘭」）。同一個頻道翻唱兩次只列一次，連到較新的那部。合唱影片只列上傳的頻道。

YouTube Data API 沒有提供影片的音樂資訊：網頁上「這部影片中的音樂」來自 Content ID，只在網頁顯示，API 拿不到，翻唱影片也常沒被辨識，所以改用 iTunes 判斷是不是同一首歌。

**分批**：iTunes 每分鐘約 20 次，第一次約有 2,000 個不同的搜尋字串，所以抓排行榜時最多花 10 分鐘查詢（約 190 個），翻唱次數多的先查。整個播放清單已先在本機查過一輪，之後每天只需查新加入的影片。

**快取**：`data/vtuber-covers.json` 是最近一次讀到的播放清單（影片 ID、標題、頻道、發布日），`data/vtuber-songs.json` 是每個搜尋字串的 iTunes 結果。找到的歌同時寫進 `data/itunes.json`，曲風、Apple Music、BPM、音域等就和其他榜單共用。

### 辨識演算法

上面的流程是概要，這裡列出每一步實際的規則與門檻。一部影片的標題經過五個步驟變成榜上的一首歌：

```mermaid
flowchart LR
  A[影片標題＋頻道名] --> B["切段<br>covers.segments()"]
  B --> C["搜尋字串<br>covers.query()"]
  C --> D["iTunes 搜尋<br>vtuber.identify()"]
  D --> E["挑選結果<br>covers.pick()"]
  E --> F["分組與排名<br>vtuber.group_covers()"]
  G[(例外表)] --> F
```

| 標題（上傳頻道） | 切出的片段 | 搜尋字串 |
|---|---|---|
| `numb numb - TAK｜白月心宿 × 埃穆亞 (cover)`（白月心宿 Ch.） | numb numb、TAK | `numb numb TAK` |
| `【Cover】要不然我們就這樣一萬年／黃霄雲｜Cover by 阿絲塔Aasta`（阿絲塔Aasta） | 要不然我們就這樣一萬年、黃霄雲 | `要不然我們就這樣一萬年 黃霄雲` |
| `蕭敬騰 - 皮囊 ／ 昴 Pleiades【Cover】`（昴 Pleiades） | 蕭敬騰、皮囊 | `蕭敬騰 皮囊` |
| `【歌ってみた】晚餐歌 / tuki.｜Covered by 蒔楠shinan`（蒔楠shinan） | 晚餐歌、tuki | `晚餐歌 tuki`，查不到再查 `晩餐歌 tuki` |

#### 0. 比對用的三個函式（`scraper/match.py`）

- `norm()`：NFKC 正規化、轉小寫、去掉空白與符號。`ＣＨ４ＮＧＥ`、`ch4nge` 都變成 `ch4nge`。快取的鍵都用它。
- `fold()`：`norm()` 之後再把約 200 組繁體與日文新字體的異體字統一（晚→晩、顏→顔、戀→恋、會→会）。只用在 VTuber 翻唱的比對。
- `similarity(a, b)`：兩邊相同是 1.0；較短的一邊至少 2 個字、而且整個包含在另一邊裡是 0.9；其他情況用 `difflib.SequenceMatcher` 的相似度（0 到 1）。

#### 1. 切段（`covers.segments()`）

1. **清字元**：NFKC 把裝飾字體轉回一般字母（𝑺𝒊𝒔 → Sis），表情符號與 ♪ ☆ ✿ 這類符號當作分隔，零寬字元刪掉。
2. **去標記**：刪掉 hashtag 與 @帳號。如果刪完什麼都不剩，改成保留 hashtag 的文字再切一次（`#超絶かわいい // covered by …` 的歌名就在 hashtag 裡）。
3. **括號**：括號裡有 cover、歌ってみた、翻唱、中文字幕、ver、MV、周年、生日、合唱等字的，整個括號拿掉；沒有這些字的（`【メメントモリ】`、`「僕は…」`）可能就是歌名，留下來排在其他片段後面。被拿掉的括號去掉這些字後的剩餘部分（`【天ノ弱 Piano Ver.】` → 天ノ弱），只有在其他片段都不剩時才用。
4. **切開**：用 `/`、`｜`、` - `、`～`、`•`、`✧` 等符號，以及 ` by `（`可愛くてごめん by HoneyWorks`）切開；`covered by` 之後到結尾都刪掉。
5. **丟掉演唱者**：以下片段丟掉：
   - 只剩描述影片的字（`中文字幕`、`mashup ver`）。
   - 上傳頻道的名字：頻道名去掉 Ch.、Channel、括號後，整串與每個單字都算（`緹露 Tilu Ch.` → 緹露tilu、緹露、tilu）。片段等於其中一個、被其中一個包含，或某個名字佔了片段七成以上，就算是頻道名。
   - 用 ×、&、頓號或逗號連起來、其中有上傳者的名單（`白月心宿 × 埃穆亞`）。
   - 片段裡夾著上傳者名字的單字會被拿掉（`春日影 瓦西瓦瓦` → 春日影）。
6. **頻道的其他名字**（`vtuber.channel_aliases()`）：同一個頻道的所有標題裡，某個片段出現在 3 部以上影片、每次和它一起出現的其他片段都不同，而且 iTunes 從沒把它確認為歌名或原唱，就當成頻道的名字拿掉（凌潮的 raxio）。
7. 重複的片段只留第一個，其餘照原本順序。

#### 2. 搜尋字串（`covers.query()`）

只用前兩個片段，因為歌名與原唱通常在最前面，但順序不一定：

- 第一段：拿掉括號裡的副標，在 × 處截斷。
- 第二段：只留第一位歌手（在 &、×、頓號、feat. 處截斷）；`徐佳瑩Lala Tsu` 這種中文名後接英文名的只留中文名，兩種寫法都在時 iTunes 會搜尋不到。

兩段用空白接起來就是搜尋字串，`norm(搜尋字串)` 是 `data/vtuber-songs.json` 的鍵，所以不同影片寫法只差空白、大小寫或符號時共用一次查詢。

#### 3. iTunes 搜尋（`vtuber.identify()`）

- **要查哪些**：快取裡沒有的、上次找不到且已過 30 天的，以及上次找不到、但含異體字還沒用日文字形查過的。依「有幾部影片用這個搜尋字串」由多到少排，每次最多 200 個、10 分鐘。
- **怎麼查**：iTunes Search API，`entity=song`、每次 15 筆。字串裡有假名先查日本商店再查台灣，否則先查台灣再查日本。兩家都找不到、而字串裡有繁體異體字時，把它換成日文字形，再查日本與台灣。任一次挑到結果就停。
- **存什麼**：找到的存 iTunes 曲目 ID、歌名、歌手、曲風與商店；找不到的存 `status: none` 與查詢日期。

#### 4. 挑選結果（`covers.pick()`）

15 筆結果逐一檢查，只看歌曲：

1. iTunes 的歌名或專輯寫著 live、instrumental、karaoke、remix、acoustic、cover、カラオケ、伴奏、純音樂等版本字樣的跳過，除非翻唱標題本身也寫了。
2. 把前五個片段做 `fold(clean_title())`，和結果的歌名比 `similarity()`，最高的那個是**歌名相似度** `t_sim`，那個片段就當作歌名。
3. 其他片段和結果的歌手（完整名稱與第一位歌手）比 `similarity()`，最高的是**歌手相似度** `a_sim`。
4. 結果的第一位歌手（至少 2 個字）如果出現在標題的其他地方，`a_sim` 至少算 0.9（`一生懸命 米津玄師 IRIS OUT` 這種歌手不在前兩段的標題）。
5. 接受條件：

   | 情況 | 條件 |
   |---|---|
   | `t_sim ≥ 0.85`，標題還有其他片段 | `a_sim ≥ 0.6` |
   | `t_sim ≥ 0.85`，標題只有一個片段 | 歌名完全相同（`t_sim = 1.0`），或歌手出現在標題裡 |
   | `t_sim < 0.85`（歌名和歌手黏在同一段） | 結果的歌名至少 3 個字、整個出現在標題裡，而且歌手也出現在標題裡 |

6. 通過的結果依序比：`a_sim` 高的優先 → 歌名完全相同的優先 → 標題只有一個片段時，發行日最早的優先（iTunes 上同名的翻唱通常比原曲晚） → iTunes 原本的排序。

#### 5. 分組與排名（`vtuber.group_covers()`、`rank_rows()`）

每部影片依辨識結果分成三種：

- **確認**：找到了，而且原唱寫在標題裡（`_confirms()`：第一位歌手 `fold()` 後至少 2 個字、出現在歌名以外的地方，或其他片段和歌手的相似度 ≥ 0.6）。依 `fold(歌名)|fold(第一位歌手)` 分組，歌名先用 `clean_title()` 去掉括號、feat. 與副標，所以單曲與專輯版本算同一首。
- **未確認**：找到了，但標題沒寫原唱，可能對到同名的別首歌。
- **找不到**：用 `covers.guess()` 猜歌名，第一段是清單裡確認過的原唱時取第二段，否則取第一段。

合併的順序：

1. 有**確認**的歌名：同歌名（`fold()` 後相同）的未確認與找不到的影片，都併入這個歌名下翻唱最多的那首。
2. 沒有確認的歌名：同歌名的未確認影片併成一首，用其中最多影片對到的那個 iTunes 結果。找不到的影片也併進去，沒有可併的就以猜出的歌名自成一組。
3. 沒有確認的歌，原唱只有在清單裡別首歌被確認過時才顯示（例如米津玄師），否則顯示「--」，也不拿去查曲風、BPM、音域與評分。
4. 最後套用例外表：歌名（含 `aka`）相同的組都併成指定的 iTunes 曲目。

排名依翻唱次數，同次數同名次，最新一部翻唱較近的排前面。累計榜只列翻唱至少 3 次的歌，近 90 天榜以影片發布日計算、全部列出。

### 限制

- 標題沒寫原唱、只寫中文或羅馬拼音譯名、或 iTunes 沒有上架的歌（同人曲、遊戲曲、VTuber 原創曲）比較容易辨識不到，會以標題解析出的歌名計算。
- 清單由社群整理，收錄範圍與時間以清單為準；同一首歌的不同語言版本（例如中文填詞）可能被算成另一首。
- 「近 90 天」以影片在 YouTube 的發布日計算，不是加入清單的日期。

## 例外表與異體字表的維護

比對規則再怎麼調整，總有寫法特殊的歌。規則救不了的歌，用兩張人工維護的例外表直接指定；繁體與日文漢字的對照，則集中在一張異體字映射表。三者都是一般的文字檔，改完推送到 `main` 就會由 Action 套用。

| 檔案 | 用在哪裡 | 用什麼對應 |
|---|---|---|
| `data/itunes-overrides.json` | 好樂迪、錢櫃、JOYSOUND、DAM、KKBOX（以及 VTuber 榜上原唱確定的歌） | 榜上的歌名＋歌手 |
| `data/vtuber-overrides.json` | VTuber 翻唱榜 | 歌名（翻唱標題常沒寫原唱） |
| `scraper/match.py` 的 `_KANJI_FOLD` | 所有 iTunes 與 Spotify 比對、VTuber 翻唱比對與分組 | 單一字元對單一字元 |

### 全站 iTunes 例外表（`data/itunes-overrides.json`）

```json
{"songs": [
  {"title": "雪の花", "artist": "中島美嘉", "apple": "jp/1535611619", "note": "正確歌名是「雪の華」"},
  {"title": "伯方の塩", "artist": "塩谷信廣", "apple": null, "note": "廣告歌，iTunes 上沒有"}
]}
```

- `title`、`artist`：照排行榜上的寫法填（從網頁複製最保險）。比對時和全站一樣用 song key（`match.song_key()`：去掉括號與副標、不分大小寫、空白與符號），所以 `White Christmas [ホワイト・クリスマス]` 寫成 `White Christmas` 也可以。同一首歌在不同榜寫法不同（例如 JOYSOUND 全大寫、DAM 加日文譯名），song key 一樣時寫一筆就好，不一樣時每種寫法各寫一筆。
- `apple`：`商店代碼/曲目 ID`，從 Apple Music 歌曲網址取得：`https://music.apple.com/jp/album/…?i=1535611619` 的商店代碼是 `jp`、曲目 ID 是 `?i=` 後面的數字。台灣、日本、美國商店（`tw`、`jp`、`us`）最常用；只有其他國家商店才有的歌（例如韓國 `kr`）也可以。
- `apple: null`：確定 iTunes 上沒有（廣告歌、KTV 自製曲、未上架的歌），以後不再搜尋，網頁顯示搜尋連結。也可以用來擋掉自動比對對錯的歌。
- `note`：給人看的備註，程式不讀。建議寫為什麼要指定，例如「正確歌名是『雪の華』」「iTunes 上是 CHAGE and ASKA」。

**程式怎麼套用**（`enrich.load_overrides()`、`resolve_overrides()`）：

1. 每次「查曲風與試聽連結」步驟開始時讀這個檔，格式錯的那筆略過並在 Action 紀錄留下警告（`Bad iTunes override`）。
2. 新增或改了曲目的那筆，用 iTunes Lookup API 依曲目 ID 查一次曲名、歌手與曲風（一次最多 100 首），寫進 `data/itunes.json`，標記 `"override": true`。ID 查不到時留下警告（`iTunes override not found`），那首歌維持原狀。
3. 標記過的歌不再自動搜尋，也不會被之後的比對規則蓋掉。
4. 封面、試聽、出版資訊、BPM、標籤、音域與 AI 評分都跟著新曲目自動重做：這些快取都會檢查對到的曲目有沒有變。
5. 從檔案刪掉某一筆後，那首歌會清掉人工指定的結果，下次照一般規則重新搜尋。

**手動映射的步驟**：

1. **列出還沒對到的歌。** 網頁上沒有封面、Apple Music 按鈕是灰色虛線「搜尋」的就是。要一次列出全部，在專案資料夾執行：

   ```bash
   python3 -c "
   from scraper import enrich, match
   seen = {}
   for src, chart, r in enrich.iter_rows(enrich.load_sites()):
       if src != 'vtuber' and not r.get('apple'):
           seen.setdefault(match.song_key(r['title'], r['artist']), (src, r['rank'], r['title'], r['artist']))
   for row in sorted(seen.values()): print(*row, sep=' | ')
   "
   ```

   已經寫成 `"apple": null` 的歌也會列出來，跳過即可。

2. **搜尋曲目。** 可以在 Apple Music 網頁搜尋，也可以直接開 iTunes Search API（瀏覽器打開就是 JSON）：

   ```text
   https://itunes.apple.com/search?term=雪の華+中島美嘉&country=jp&media=music&entity=song&limit=10
   ```

   結果的 `trackId` 是曲目 ID，`trackName`、`artistName`、`collectionName`、`releaseDate` 用來判斷版本。搜不到時依序試：

   - **換寫法**：改成正確歌名（雪の花→雪の華、革命途中→革命道中），或換成歌手在那個商店的名字：日文名（鄧麗君→テレサ・テン）、本名或舊名義（松任谷由実早期作品→荒井由実）、英文或韓文名（玄彬→Hyun Bin、河莉秀→Harisu）。
   - **換商店**：日文歌用 `jp`、華語用 `tw`、西洋歌用 `us`、韓文歌可以試 `kr`。同一首歌在不同商店可能有不同名字。
   - **翻歌手的全部作品**：新歌或歌手名字不同時，搜尋常常找不到，但歌手作品裡有。先用 `entity=musicArtist` 找歌手 ID，再列出他的歌，在結果裡找歌名：

     ```text
     https://itunes.apple.com/search?term=潘姵莉&country=tw&entity=musicArtist&limit=3
     https://itunes.apple.com/lookup?id=1492673005&country=tw&entity=song&limit=200
     ```

     例如潘姵莉在 iTunes 上是「潘佩莉」，三首新歌都是這樣找到的。
   - **翻專輯曲目**：KKBOX 歌手寫「Various Artists」或遊戲、影集名稱的歌，多半是合輯或原聲帶。先查任一首已知曲目的 `collectionId`，再列出整張專輯：`https://itunes.apple.com/lookup?id=<collectionId>&country=us&entity=song`。《Grand Theft Auto VI: The Album》的 18 首就是這樣對到實際演唱者。

   iTunes API 每分鐘大約只能查 20 次，連續查詢時每次間隔幾秒，太快會暫時被擋。

3. **挑對版本。** 選原唱的錄音室版本，單曲或原收錄專輯優先。不要選：live、remix、`mix`、重錄（Rerecorded、2024 New Mix）、From THE FIRST TAKE、伴奏、カラオケ、オルゴール、鋼琴版、翻唱（Cover、歌っちゃ王 這類 KTV 伴奏廠牌）。榜上指定版本的歌（例如「右肩の蝶〈レンver.〉」）選對應的版本。榜上歌手名和 iTunes 不同時，確認是同一個人或同一組合（チャゲ&飛鳥＝CHAGE and ASKA）。

4. **確認曲目 ID。** 用 Lookup API 查一次，確認歌名與歌手正確：

   ```text
   https://itunes.apple.com/lookup?id=1535611619&country=jp
   ```

5. **決定要不要寫。**
   - 找到原唱錄音：寫 `"apple": "商店代碼/曲目 ID"`。
   - 確定 iTunes 上不會有，例如廣告歌、沒有固定原唱的童謠：寫 `"apple": null`，以後不再搜尋。
   - 只找到其他版本、或無法確定是不是同一首（同名不同歌、歌名差一個字）：**不要寫**。網頁會顯示 Apple Music 搜尋連結，比指定一首錯的歌好；之後上架了再補。

6. **加進 `data/itunes-overrides.json`。** `title`、`artist` 從網頁或排行榜照抄，`note` 寫為什麼要指定（例如「正確歌名是『雪の華』」「iTunes 歌手名是『潘佩莉』」），方便以後檢查。改完用 `python3 -m json.tool data/itunes-overrides.json` 確認 JSON 格式正確。

7. **在本機確認。** 執行：

   ```bash
   python3 -m scraper.enrich --max 0
   ```

   這只會套用例外表、不搜尋新歌。輸出第一行是「N overrides, M looked up」；如果出現 `Bad iTunes override`（格式錯）或 `iTunes override not found`（ID 查不到）的警告，回頭檢查那一筆。要在本機看到封面，再執行 `python3 -m scraper.credits --only apple` 與 `python3 -m scraper.enrich --no-network`，然後開本機網頁看那首歌。

8. **推送到 `main`。** 改到 `data/itunes-overrides.json` 或 `data/vtuber-overrides.json` 的推送會觸發 Action，套用例外表並補上封面與音訊分析。

注意：歌名去掉括號與副標後只剩符號的歌（例如 DAM 的「～↑↑ -KARAAGE-」，song key 的歌名是空的）不能寫進例外表，會被當成格式錯誤略過。KKBOX 上歌手寫「Various Artists」或遊戲名稱（例如「Grand Theft Auto VI」）的歌，照榜上寫法填，曲目指定實際演唱的版本即可。

### VTuber 翻唱例外表（`data/vtuber-overrides.json`）

格式與欄位見「VTuber 翻唱排行」流程第 6 步。和全站例外表的差別：

- 只寫歌名（`title`，可加 `aka` 列出其他寫法），不寫歌手，因為翻唱標題常沒寫原唱。榜上所有同歌名（不分大小寫、符號與異體字）的翻唱都會併進指定的曲目。
- 歌名很普通的歌（例如 `MORE`、`Departures`）要小心：以後所有同名的翻唱都會算成同一首。
- 新增的步驟同上：在 Apple Music 確認翻唱的是哪一個原唱版本，填 `apple`，推送後由 Action 套用。
- iTunes 找不到原曲時，先到 Spotify 網頁（`https://open.spotify.com/search/歌名`，不用登入）找原唱。找得到就只填 `artist`（見上面第 6 步），Spotify 步驟會補上試聽與封面；兩邊都沒有的歌就不要寫，維持「--」。
- 格式不對的條目（`apple` 不是 `商店代碼/數字`，或沒有 `apple` 也沒有 `artist`）會被略過，Action 記錄裡會出現 `Bad VTuber override` 警告。

### 異體字映射表（`_KANJI_FOLD`）

台灣的標題與 KTV 歌單常把日文歌名寫成繁體字（晚餐歌、偽顏、淚そうそう），iTunes 上是日文新字體（晩餐歌、偽顔、涙そうそう）。`scraper/match.py` 的 `_KANJI_FOLD` 是一張「繁體 → 日文新字體」的單字對照表（目前 199 組），`match.fold()` 先做 `norm()` 再查這張表，讓兩種寫法比對時相等。

用在哪裡：

- iTunes 與 Spotify 比對（`enrich.pick_best()`）的歌名與歌手相似度。
- iTunes 搜尋找不到時，把搜尋字串換成日文字形再查一次（`enrich.search_plan()`、VTuber 的 `identify()`）。
- VTuber 翻唱的比對、分組、原唱確認與例外表的歌名比對。

**不會**用在快取的鍵：`match.norm()`、`match.song_key()` 不經過這張表，所以增減對照不會讓 BPM、音域、評分等快取失效。

**新增對照的原則**：

1. 一個字對一個字，左邊是台灣常用的繁體字，右邊是 iTunes 日文歌名用的字（`"戀": "恋"`）。
2. 只加兩邊確實是同一個字的異體（`顏／顔`、`淚／涙`）。右邊的日文字如果在中文裡是另一個常用字，要先想清楚：例如日文的「缶」是「罐」的新字體，但中文的「缶」是另一個字，對照後不相關的中文歌名可能被當成相同，這種就不要加。表裡的 `藝→芸` 是少數例外：中文的「芸」很少出現在歌名，日文歌名的「芸」卻常見，所以保留。
3. 少數同一個意思的繁體異體也可以加（`"妳": "你"`），讓〈喜歡妳〉與〈喜歡你〉相等。
4. 同一個字不要同時出現在左邊和右邊，避免串接。
5. 加完在 `tests/test_scraper.py` 補一個例子，跑測試：

   ```bash
   python3 -m unittest tests.test_scraper
   ```

**讓以前查不到的歌重查**：查不到的結果會快取 30 天。新增對照後想立刻生效：

- 全站 iTunes：把 `scraper/enrich.py` 的 `MATCH_VERSION` 加 1，以前查不到的歌會在下次執行時用新規則重查一次（每次最多 300 首、20 分鐘，查不完下次接著查）。
- VTuber 翻唱：已經用日文字形重查過的搜尋字串（快取裡有 `"folded": true`）會等 30 天後的例行重查；急的話可以從 `data/vtuber-songs.json` 刪掉那幾筆 `status: none` 的紀錄。

## iTunes 試聽的使用方式與條款風險

BPM、hashtag、音域與 AI 美學評分都是分析 iTunes 的 30 秒試聽得來的。這一節記錄程式實際怎麼取得試聽、Apple 的條款怎麼寫，以及兩者對不上的地方。

**試聽連結是什麼**：iTunes Search / Lookup API 回傳的 `previewUrl` 指向 `audio-ssl.itunes.apple.com` 上的一個靜態音檔（AAC `.m4a`，約 1 MB、30 秒），不是 HLS 之類的串流協定。瀏覽器是邊下載邊播放，程式送一個 GET 就能拿到整個檔案。

**程式怎麼使用**：

- `scraper.bpm`、`scraper.tags`、`scraper.vocal`、`scraper.songeval` 四個步驟各自用 `get_bytes(previewUrl)` 把整個檔案讀進記憶體，寫進 `tempfile.NamedTemporaryFile`（ffmpeg 讀 m4a 需要可以跳轉的檔案），解碼後交給模型，離開 `with` 區塊時暫存檔就刪除。
- 每首歌每個步驟只分析一次。快取（`data/bpm.json` 等）只存分析出來的數字與曲目 ID，不存音訊。
- GitHub Actions 的 `actions/cache` 只快取模型檔，不快取試聽。網站不提供試聽下載，播放試聽一律用 Apple Music 官方嵌入播放器。
- 網站底部的資料來源說明與 BPM、標籤、音域、AI 評分的提示文字，都標示試聽由 iTunes 提供（Provided courtesy of iTunes）。

**Apple 的條款**（[Search API 條款](https://performance-partners.apple.com/search-api)，2017 年的[舊版文件](https://developer.apple.com/library/archive/documentation/AudioVideo/Conceptual/iTuneSearchAPI/index.html)內容相同）對歌曲試聽這類「Promo Content」的要求：

1. 只能放在推銷該內容的頁面，用途是推銷 Apple 商店的內容，不能當成娛樂內容本身。
2. 要放在 Apple 核可的商店徽章附近，徽章直接連到 iTunes 或 App Store 的頁面。
3. 要標示由 iTunes 提供。
4. 只能串流，不能下載、儲存或快取。
5. 不能用來推銷其他商品或服務；Apple 要求時要立刻移除。

**對不上的地方**：

- 程式整檔下載並寫進暫存檔，照第 4 點的字面就是下載與儲存，即使分析完馬上刪除。
- 分析是為了產生 BPM、音域等資料，不是第 1 點說的推銷用途。條款沒有提到分析或機器學習，既沒有允許也沒有禁止。Apple 開發者論壇上有人問過用試聽做音訊分析、教學用途算不算推銷，查詢時（2026 年 12 月）沒有看到 Apple 的回覆。
- 第 3 點的標示已經補上。第 2 點目前是每首歌旁的「Apple Music 試聽」按鈕與連到 Apple Music 的封面，不是 Apple 的官方徽章圖。

所以這部分的使用屬於灰色地帶，保守來看不符合條款。要有確定答案，只能用書面向 Apple 詢問（Apple Services Performance Partners 或 Apple Developer Support）。

**如果 Apple 要求停止**：刪掉 `.github/workflows/update.yml` 裡 Detect BPM、Detect hashtags、Detect vocal range、Score song aesthetics 四個步驟（以及它們的模型快取步驟），再清空 `data/bpm.json`、`data/essentia.json`、`data/vocal-range.json`、`data/songeval.json` 並執行 `python -m scraper.enrich --no-network`，網站就不再顯示這些資料。曲風、封面與 Apple Music 連結只用 API 的文字資料與 Apple 提供的封面網址，不受這部分影響。

## 分批查詢機制

iTunes 每分鐘約只接受 20 次請求，第一次要查的歌有約 1,400 首，所以查詢分成多次 Action 執行完成。

| 規則 | 設定 |
|---|---|
| 每次執行的上限 | 最多 300 首或 25 分鐘，先到先停 |
| 查詢順序 | 依每首歌在所有榜單中的最佳名次，排名高的先查 |
| 存檔頻率 | 每查 10 首存一次快取；查詢步驟結束後一定會提交 |
| 剩下的歌 | 留給下一次執行，從還沒查的歌繼續 |
| 被 iTunes 限流 | 收到 403 時當次停止，已查到的結果保留 |
| 查不到的歌 | 30 天後重試；已找到的歌永遠不再查 |
| 失敗時 | 查詢步驟設成失敗也繼續，排行榜照常發布，只是少一些標籤 |
| BPM 分析 | 同樣的規則：每次最多 300 首或 20 分鐘，排名高的先做，每 10 首存一次 |
| Hashtag 分析 | 每首約 1 秒，所以每次最多 1,500 首或 20 分鐘，每 25 首存一次 |
| 音域分析 | 人聲分離加 GAME 每首約 20 到 40 秒，所以每次最多 80 首或 25 分鐘，排名高的先做，每 10 首存一次 |
| AI 美學評分 | 模型約 750 MB，第一次執行先下載再存進 Actions 快取；之後每次最多 400 首或 20 分鐘，排名高的先做，每 10 首存一次 |
| 出版資訊 | 國家圖書館每首 2 到 6 秒、MusicBrainz 每首 2 到 7 秒，每次最多 20 分鐘，每 25 首存一次 |

**什麼時候會執行**：每天排程一次；推送 `site/`、`scraper/`、`tests/` 或工作流程檔的變更時；以及在 Actions 頁面按 **Run workflow** 手動執行。目前不會自己再開一次 Action 接續，所以首次補齊約需 5 次執行。之後每天新進榜的歌約 10 到 30 首，一次就能查完。想加快補齊，可以手動多執行幾次；同一時間只會跑一個，其他會排隊。

```bash
gh workflow run update.yml
```

**時間限制**：曲風查詢最多 25 分鐘，Spotify 查詢最多 10 分鐘，出版資訊最多 20 分鐘，BPM 與 hashtag 分析各最多 20 分鐘，音域分析最多 25 分鐘，AI 美學評分最多 20 分鐘，每個步驟另有自己的逾時上限。整個 job 上限 165 分鐘，遠低於 GitHub 單一 job 的 6 小時，所以不會因為歌曲太多而逾時。

## 專案結構

```
scraper/               Python 抓取程式
  sources/             每個來源一個模組：holiday、cashbox、joysound、dam、kkbox、vtuber
  covers.py            VTuber 翻唱標題解析與 iTunes 比對規則（只用標準函式庫）
  history.py           歷史快照與升降計算
  match.py             歌名歌手正規化與相似度、異體字映射表 _KANJI_FOLD
  enrich.py            曲風、Apple Music 與 KKBOX 連結
  spotify.py           Spotify 曲目 ID 查詢
  credits.py           出版資訊查詢：Apple 專輯、國家圖書館 ISRC、MusicBrainz
  info.py              合併三個來源成網頁的 info 欄位（只用標準函式庫）
  bpm.py               Beat This! BPM 分析，需要 ffmpeg、numpy、onnxruntime
  tags.py              Essentia 模型分析，需要 ffmpeg、numpy、onnxruntime
  hashtags.py          模型分數轉成 hashtag 的門檻與規則（只用標準函式庫）
  vocal.py             人聲分離與 GAME 音域分析，需要 ffmpeg、numpy、onnxruntime
  singrange.py         鬼點過濾與男女生建議（只用標準函式庫）
  songeval.py          SongEval AI 美學評分，需要 ffmpeg、numpy、onnxruntime
  rangeindex.py        合併所有排行榜的音域清單 site/data/range.json（只用標準函式庫）
  net.py               HTTP 請求、重試與請求間隔
  __main__.py          進入點，寫出 site/data/*.json
site/                  靜態網頁，原樣發布到 GitHub Pages
  index.html
  app.js               渲染與三語字典
  style.css
  data/                抓取結果
data/history/          歷史快照
data/itunes.json       iTunes 查詢快取
data/itunes-overrides.json 全站 iTunes 例外表（人工指定曲目）
data/kkbox-ids.json    KKBOX 曲目 ID
data/spotify.json      Spotify 曲目 ID
data/apple-albums.json Apple 專輯、發行日期、版權標示與封面網址
data/ncl-isrc.json     國家圖書館 ISRC 紀錄
data/musicbrainz.json  MusicBrainz 詞曲資料
data/bpm.json          BPM 快取
data/essentia.json     Essentia 模型分數快取
data/vocal-range.json  音域快取
data/songeval.json     AI 美學評分快取
data/vtuber-covers.json VTuber 翻唱播放清單快照
data/vtuber-songs.json  翻唱標題的 iTunes 辨識快取
data/vtuber-overrides.json VTuber 翻唱例外表（人工指定曲目）
requirements-bpm.txt   BPM、hashtag、音域與美學評分需要的套件
tests/                 離線單元測試
scripts/               好樂迪本機抓取（update-holiday.sh）與 launchd 排程安裝（install-holiday-job.sh）
docs/                  API 手冊
.github/workflows/     每日排程與部署
```

## 本機開發

需要 Python 3.10 以上。

抓取全部資料：

```bash
python3 -m scraper
```

只抓某幾家，可用的 id 有 `holiday`、`cashbox`、`joysound`、`dam`、`kkbox`、`vtuber`：

```bash
python3 -m scraper holiday dam
```

VTuber 翻唱排行需要 YouTube Data API 金鑰，放在環境變數裡：

```bash
YOUTUBE_API_KEY=你的金鑰 python3 -m scraper vtuber
```

`VTUBER_LOOKUP_BUDGET`（秒，預設 600）與 `VTUBER_LOOKUP_MAX`（預設 200）控制每次最多花多少時間、查幾個新標題。

執行測試：

```bash
python3 -m unittest discover -s tests -t .
```

查詢曲風與連結；`--no-network` 只用快取重新標註：

```bash
python3 -m scraper.enrich --max 300
```

分析 BPM。需要先安裝 ffmpeg，第一次執行會從 Hugging Face 下載約 82 MB 的模型到 `.cache/beat-this/`：

```bash
python3 -m pip install -r requirements-bpm.txt
```

```bash
python3 -m scraper.bpm --max 50
```

分析 hashtag。第一次執行會從 essentia.upf.edu 下載約 31 MB 的模型到 `.cache/essentia/`：

```bash
python3 -m scraper.tags --max 50
```

分析音域。第一次執行會從 Hugging Face 下載約 118 MB 的模型到 `.cache/vocal/`：

```bash
python3 -m scraper.vocal --max 20
```

只改了 `scraper/hashtags.py` 或 `scraper/singrange.py` 裡建議的門檻時，用快取重新標註就好：

```bash
python3 -m scraper.enrich --no-network
```

預覽網頁，然後打開 <http://localhost:8000/>：

```bash
python3 -m http.server 8000 -d site
```

## 部署到自己的帳號

1. Fork 或複製這個 repository，預設分支用 `main`。
2. 到 Settings → Pages，把 Source 設成 **GitHub Actions**。
3. 到 Actions 分頁手動執行一次 **Update rankings**。
4. 之後每天自動更新。GitHub 的排程可能延遲數十分鐘。

如果 Settings → Actions → General 的 Workflow permissions 被設成唯讀，請改成 Read and write，否則工作流程無法提交資料。

VTuber 翻唱排行需要 YouTube Data API 金鑰：在 Google Cloud Console 啟用 YouTube Data API v3、建立 API 金鑰（建議限制只能呼叫這個 API），再加到 repository 的 secret `YOUTUBE_API_KEY`。沒有金鑰時只有這個分頁維持前一次的資料（第一次則是空的），其他排行榜照常更新。

## 新增一個來源

1. 在 `scraper/sources/` 新增模組，定義 `SOURCE` 與 `JOBS`。格式見 `scraper/sources/__init__.py` 的說明。
2. 把模組加進同一檔案的 `ALL` 清單。
3. 站名與榜單名稱都用 `{"zh": ..., "en": ..., "ja": ...}` 提供三種語言。
4. 在 `tests/` 補上用小段合成 HTML 或 JSON 的解析測試。

## 免責聲明

- 本專案與好樂迪、錢櫃、JOYSOUND（株式会社エクシング）、DAM（株式会社第一興商）、KKBOX、Spotify、YouTube 沒有任何關係，也和 VTuber 翻唱播放清單的整理者無關。
- VTuber 翻唱排行依社群整理的公開播放清單計算，歌曲由標題自動辨識，可能算錯或漏算。
- 排行榜資料取自各家官方網站的公開頁面與網站內部介面，著作權與相關權利屬原網站所有。這些介面沒有官方文件，網站改版時可能失效。
- 曲風、專輯封面與 Apple Music 連結來自 Apple 的 iTunes Search API，曲風是 Apple 商店的分類，不是分析音訊得來的，也可能對到不同版本。專輯封面的著作權屬各唱片公司，本站不保存圖檔，只連到 Apple 提供的圖片並連回 Apple Music。
- BPM、hashtag 與音域是模型分析 iTunes 提供的 30 秒試聽得到的估計，可能出錯；男女生建議只是一般參考。試聽只在分析時暫時讀取，分析完即刪除，不保存也不轉載；這種用法和 Apple 條款的關係見「iTunes 試聽的使用方式與條款風險」。
- AI 美學評分是 SongEval 模型對 30 秒試聽的判斷，模型以 AI 生成的歌曲訓練，不代表歌曲好壞，也不影響排名。
- 出版資訊依歌名與歌手自動比對國家圖書館 ISRC、MusicBrainz 與 Apple 的資料，可能對到翻唱或同名的錄音。
- 網頁底部也有免責聲明：曲風、BPM、音域與男女生建議、特色標籤、AI 美學評分與出版資訊由人工智慧模型與自動比對產生，人工智慧有其極限，可能有錯誤或遺漏，僅供參考。
- 如果你要自行部署或轉載資料，請先確認各網站的使用條款，並保留來源標示與連回官網的連結。

## 授權

程式碼以 [MIT License](LICENSE) 授權。BPM 使用的 Beat This! 模型權重同樣是 MIT 授權，版權屬 Institute of Computational Perception, JKU Linz。Hashtag 使用的 Essentia 模型由 Music Technology Group（Universitat Pompeu Fabra）以 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) 授權，僅限非商業使用；本專案不散布模型檔，執行時才從官方網站下載（論文：Alonso-Jiménez, Serra & Bogdanov, ISMIR 2022）。音域使用的 GAME 模型由 [openvpi](https://github.com/openvpi/GAME) 以 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) 授權，僅限非商業使用；人聲分離使用 [Ultimate Vocal Remover](https://github.com/Anjok07/ultimatevocalremovergui) 收錄、KimberleyJensen 訓練的 MDX-Net Kim_Vocal_2 模型，架構來自 kuielab 的 MDX-Net。兩者都從 [aaatmy](https://huggingface.co/aaatmy) 的原樣鏡像下載，本專案不散布模型檔。AI 美學評分使用的 [aaatmy/songeval-muq6-onnx](https://huggingface.co/aaatmy/songeval-muq6-onnx) 衍生自 Tencent AI Lab 的 [MuQ-large-msd-iter](https://huggingface.co/OpenMuQ/MuQ-large-msd-iter)（CC BY-NC 4.0，論文 [arXiv:2501.01108](https://arxiv.org/abs/2501.01108)）與 ASLP-lab 的 [SongEval](https://github.com/ASLP-lab/SongEval)（CC BY-NC-SA 4.0），以 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) 授權，僅限非商業使用；執行時才下載，本專案不散布模型檔。按鈕上的 Apple Music 與 Spotify 圖示取自 [Simple Icons](https://simpleicons.org/)（CC0），KKBOX 圖示取自 KKBOX 官網的 App 圖示，商標皆屬各自的所有者，僅用來標示連往該服務的連結。出版資訊來自國家圖書館 ISRC 資料（[政府資料開放授權條款第 1 版](https://data.gov.tw/license)）、MusicBrainz（核心資料為 [CC0](https://creativecommons.org/publicdomain/zero/1.0/)）與 Apple 的 iTunes API。MIT 授權只涵蓋本專案的程式碼與文件，不涵蓋 `site/data/` 與 `data/history/` 中取自第三方網站的排行榜資料。
