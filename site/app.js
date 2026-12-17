"use strict";

/* ---------- i18n ---------- */

const LANGS = ["zh", "en", "ja"];
const DEFAULT_LANG = "zh";
const HTML_LANG = { zh: "zh-Hant", en: "en", ja: "ja" };
const LOCALE = { zh: "zh-TW", en: "en-US", ja: "ja-JP" };

const I18N = {
  zh: {
    title: "KTV 點歌排行榜",
    colon: "：",
    subtitle: "好樂迪、錢櫃、JOYSOUND、DAM、KKBOX 與 VTuber 翻唱每日自動更新",
    colRank: "名次",
    colChange: "升降",
    colSong: "歌曲",
    colLink: "YouTube",
    ytSearch: "在YouTube搜尋",
    ytAria: "在 YouTube 搜尋「{q}」",
    appleListen: "Apple Music 試聽",
    artHint: "在 Apple Music 開啟〈{title}〉",
    artHintSpotify: "在 Spotify 開啟〈{title}〉",
    appleSearch: "Apple Music 搜尋",
    kkboxListen: "KKBOX 試聽",
    kkboxSearch: "KKBOX 搜尋",
    spotifyListen: "Spotify 試聽",
    spotifySearch: "Spotify 搜尋",
    playerTitle: "{service} 播放器：{q}",
    closePlayer: "再點一次收起播放器",
    searchHint: "沒有找到對應曲目，改為搜尋「{q}」",
    genreHint: "曲風：{g}（Apple Music 分類）",
    genreCredit: "曲風、專輯封面與 Apple Music 連結來自 iTunes Search API（封面著作權屬各唱片公司，點封面開啟 Apple Music），Spotify 曲目來自 Spotify Web API（iTunes 沒有的歌改用 Spotify 的封面，點封面開啟 Spotify）；BPM（Beat This! 模型）、特色標籤（Essentia MTG Discogs-EffNet 模型）、副歌音域（GAME 模型）與 AI 美學評分（SongEval 模型）都是分析 30 秒試聽估算。試聽音訊由 iTunes 提供（Provided courtesy of iTunes），只在分析時暫時讀取，分析完即刪除，不保存也不轉載。",
    tagHint: "{group}：{tag}（Essentia 模型分析 iTunes 提供的 30 秒試聽）",
    tagGroup_genre: "風格",
    tagGroup_mood: "情緒",
    tagGroup_instrument: "樂器",
    tagGroup_vocal: "人聲",
    aboutTagsTitle: "關於特色標籤",
    aboutTagsIntro: "歌名後面除了曲風以外的彩色特色標籤，是用西班牙龐培法布拉大學音樂科技研究組（MTG）的 Essentia Discogs-EffNet 模型分析 iTunes 30 秒試聽得來的。模型先把音訊轉成特徵向量，再由多個小型分類器判斷風格、情緒、樂器與人聲。",
    aboutTagsGenre: "Discogs 的 400 種音樂風格，最多 2 個。",
    aboutTagsMood: "快樂、悲傷、放鬆、派對、愛情等情緒，最多 3 個。",
    aboutTagsInstrument: "40 種樂器，最多 3 個。",
    aboutTagsVocal: "女聲、男聲或純音樂，只在模型很有把握時才標。",
    aboutTagsRules: "為了避免標籤太多，每組都有分數門檻與數量上限，平均每首約 3 到 4 個，有些歌一個都沒有。K-pop、J-pop 這類依國家或語言定義的風格不標，地區請看歌名旁的曲風標籤；互相矛盾的情緒（例如快樂與悲傷）只留分數較高的一個。",
    aboutTagsLimits: "這些是模型根據 30 秒試聽做的推測，可能出錯。模型以西方音樂訓練，二胡、古箏等樂器沒有對應類別，華語抒情歌多半會標成「抒情」。",
    aboutTagsLicense: "模型以 CC BY-NC-SA 4.0 授權，僅限非商業使用。",
    aboutTagsDemo: "在瀏覽器試用同一組模型",
    aboutTagsMore: "完整規則",
    infoLyricist: "詞",
    infoComposer: "曲",
    infoWriter: "詞曲",
    infoArranger: "編曲",
    infoProducer: "製作人",
    infoMix: "混音",
    infoRecording: "錄音",
    infoMastering: "母帶後製",
    infoLyrics: "歌詞",
    lyricsKkbox: "KKBOX 歌詞頁",
    lyricsKkboxSearch: "在 KKBOX 搜尋",
    lyricsUtaNet: "在歌ネット搜尋",
    infoAlbum: "專輯",
    infoReleased: "發行日期",
    infoYear: "發行年份",
    infoLabel: "發行公司",
    infoMaker: "製作公司",
    infoIsrc: "ISRC",
    infoType: "類別",
    infoCopyright: "版權標示",
    infoSources: "資料來源",
    infoMore: "點一下展開完整出版資訊",
    infoSrc_ncl: "國家圖書館 ISRC",
    infoSrc_mb: "MusicBrainz",
    infoSrc_apple: "Apple Music",
    infoCredit: "出版資訊（詞曲、編曲、製作人、混音、錄音、發行公司、年份、ISRC）來自國家圖書館 ISRC 資料（政府資料開放授權條款第 1 版）、MusicBrainz（CC0）與 iTunes，自動比對歌名與歌手，可能有誤。歌詞受著作權保護，本站不收錄，只連到 KKBOX 等授權歌詞頁。",
    nameSep: "、",
    aesTotal: "綜合評分",
    aes_coh: "連貫性",
    aes_mus: "音樂性",
    aes_mem: "記憶點",
    aes_cla: "清晰度",
    aes_nat: "自然度",
    aesDim_coh: "段落銜接與整體結構是否流暢一致",
    aesDim_mus: "旋律、和聲與編曲的整體音樂品質",
    aesDim_mem: "旋律或副歌是否讓人印象深刻、容易記住",
    aesDim_cla: "人聲與樂器是否清楚、混音是否乾淨",
    aesDim_nat: "演唱與聲音是否自然、不生硬",
    aesHint: "AI 美學評估：SongEval 模型分析 iTunes 提供的 30 秒試聽，五個面向各 1–5 分，綜合評分是五項的平均。只代表模型的判斷，僅供參考。",
    aesAria: "AI 美學評估綜合 {avg} 分（滿分 5）：{list}",
    listJoin: "、",
    aboutAesTitle: "關於 AI 美學評分（星等）",
    aboutAesIntro: "每首歌右邊的星等是 AI 美學評分：SongEval 模型從五個面向各給 1 到 5 分，「綜合評分」是五項的平均。星星依分數比例填滿，例如 3.4 分就是 3 顆滿星加 0.4 顆。",
    aboutAesModel: "模型：SongEval 是 ASLP-lab 發表的歌曲美學評估資料集與評分模型。官方評分器先用騰訊 AI Lab 的音樂表徵模型 MuQ-large-msd-iter（12 層 Conformer）抽取第 6 層的特徵，再接一個小型評分頭。本站使用 aaatmy/songeval-muq6-onnx：因為第 7 到 12 層不影響分數，只保留前 6 層並轉成 ONNX，和官方 PyTorch 版本的分數差距在 0.00011 以內。",
    aboutAesSteps: "算法：",
    aboutAesStep1: "取 iTunes 的 30 秒試聽，轉成 24 kHz 單聲道。",
    aboutAesStep2: "計算 128 個頻帶的 log-mel 頻譜（n_fft 2048、hop 240、HTK mel 刻度、10·log10），去掉最後一格，再依 MuQ 訓練時的平均值與標準差正規化。",
    aboutAesStep3: "把頻譜送進模型，輸出五個 1 到 5 的分數。",
    aboutAesStep4: "綜合評分 = 五項分數的算術平均，網頁顯示到小數點後一位。",
    aboutAesLimits: "限制：官方評分器是整首歌一次評分，本站只有 30 秒試聽，片段的分數不等於整首的分數（模型說明實測偏移約 +0.05 到 +0.4 分）。模型是用 AI 生成的中英文歌訓練的，對真人錄音與其他語言可能不準，也可能受音量等和音樂品質無關的因素影響。分數只代表模型的判斷，不代表歌曲好壞，也不影響排名。",
    aboutAesLicense: "授權：本站使用的 ONNX 模型衍生自 MuQ-large-msd-iter（騰訊 AI Lab，CC BY-NC 4.0）與 SongEval（ASLP-lab，CC BY-NC-SA 4.0），以 CC BY-NC-SA 4.0 授權，僅限非商業使用。本站是非商業的個人專案，依授權條款標示出處。",
    aboutAesDemo: "在瀏覽器試用同一個模型",
    aiDisclaimer: "免責聲明：本站的曲風、BPM、音域與男女生建議、特色標籤、AI 美學評分與出版資訊，是由人工智慧模型與自動比對程式產生的。人工智慧有其極限，結果可能有錯誤或遺漏，僅供參考，請以唱片公司、KTV 業者與各官方來源公布的資料為準。",
    rangeLabel: "副歌音域",
    rangeHint: "GAME 模型分析 iTunes 提供的 30 秒試聽（多半是副歌）的人聲，過濾鬼點後的最低音與最高音。整首歌的音域可能更寬。點一下打開鋼琴鍵盤、移調試算與男女生建議",
    rangeSemis: "{n} 個半音",
    rangeSpan: "跨度",
    rangeAdvice: "建議",
    fit_both: "男女皆宜",
    fit_m: "適合男生",
    fit_f: "適合女生",
    voice_m: "男生",
    voice_f: "女生",
    voiceVerdict: "{g}{v}",
    v_ok: "舒適",
    v_high: "偏高",
    v_vhigh: "很高",
    v_low: "偏低",
    v_wide: "音域很寬",
    keyUp: "升 {n} Key",
    keyDown: "降 {n} Key",
    octUp: "高八度唱",
    octDown: "低八度唱",
    keyNone: "升降 Key 也不容易唱得舒服",
    keyJoin: "，",
    rangeBarLabel: "副歌音域 {r}，{fit}",
    rangeKeysLabel: "鍵盤上亮起的是副歌用到的音：{r}",
    rangeOpen: "鍵盤・移調",
    rangeShift: "移調",
    rangeOriginal: "原調",
    rangeApply: "{g}建議",
    rangeLegendSong: "副歌用到的音",
    octFits: "，{o}就舒適",
    rangeNote: "這是副歌音域：依 30 秒試聽（多半是副歌附近）估算，主歌等其他段落可能更高或更低。",
    aboutRangeTitle: "關於副歌音域與男女生建議",
    aboutRangeIntro: "歌手下方的「副歌音域」是先用 UVR MDX-Net（Kim_Vocal_2）把 30 秒試聽裡的人聲分離出來，再用 openvpi 的 GAME 模型把歌聲轉成音符，取最低音與最高音。iTunes 試聽多半截自副歌附近，所以標成副歌音域。",
    aboutRangeFilter: "模型轉出來的音符可能有鬼點，所以會先過濾：太短的音（0.1 秒以下）、超出人聲範圍（C2 到 C7 以外）的音、前後都差 7 個半音以上的短音（常見的八度誤判）、和主要旋律相差 5 個半音以上、中間沒有其他音的孤立音，最低音與最高音也要唱滿 0.25 秒或出現 2 次以上才算數。唱的音太少（不到 4 秒）的歌不顯示。",
    aboutRangeMale: "一般男生舒適音域約 A2–F#4，G4–A4 偏高，A#4 以上很高。參考：男低音約 E2–E4、男中音約 A2–A4、男高音約 C3–C5。",
    aboutRangeFemale: "一般女生舒適音域約 F3–C5，C#5–E5 偏高，F5 以上很高。參考：女低音約 F3–F5、女中音約 A3–A5、女高音約 C4–C6。",
    aboutRangeNotes: "音名用國際標準：C4 是鋼琴正中間的 Do（中央 C），A4 = 440 Hz，數字加 1 就高一個八度。KTV 的 1 Key 等於 1 個半音。男生唱女生的歌常低八度唱，女生唱男生的歌常高八度唱，建議裡的「高八度／低八度」就是這個意思。",
    aboutRangeLimits: "這是模型的推測，只看 30 秒試聽：合唱、和聲、饒舌、假音與很重的效果器都可能讓結果偏差。舒適音域因人而異，請當作參考。",
    aboutRangeLicense: "GAME 模型以 CC BY-NC-SA 4.0 授權，僅限非商業使用；UVR MDX-Net 模型依 UVR 與作者的授權使用。",
    aboutRangeMore: "完整規則",
    bpmHint: "由 Beat This! 模型分析 iTunes 提供的 30 秒試聽估算，可能是實際速度的一半或兩倍",
    region_tw: "台灣",
    region_jp: "日本",
    streaming: "串流",
    period: "集計期間",
    fetched: "抓取時間",
    official: "官方頁面",
    songNo: "曲號",
    coversCount: "翻唱 {n} 次",
    moreRows: "顯示更多（還有 {n} 首）",
    coverArtists: "翻唱",
    coverArtistHint: "看 {name} 的翻唱",
    coverMoreAria: "顯示其他 {n} 位翻唱者",
    coversHint: "播放清單裡有 {n} 部 VTuber 翻唱這首歌，點一下看最新的一部",
    newEntry: "新進",
    noPrev: "尚無上期資料",
    prevRank: "上期第 {n} 名",
    changeFromHistory: "升降依本站前次記錄計算，第一次收錄時不顯示。",
    stale: "這張榜本次更新失敗，顯示的是 {time} 的資料。",
    loading: "載入中…",
    loadError: "資料載入失敗，請稍後再試。",
    empty: "這張榜沒有資料。",
    intro_holiday: "好樂迪官網公開的點播排行，分國、台、粵、英、日、韓、越語，另有國台語新歌榜。每天自動更新。",
    intro_cashbox: "錢櫃官網公開的點播排行，分國、台、粵、日、英語，另有國台語新歌榜。每天自動更新。",
    intro_joysound: "日本 JOYSOUND 官網的卡拉 OK 點歌排行：綜合日榜、週榜、月榜，以及動畫、VOCALOID、演歌、西洋週榜。每天自動更新。",
    intro_dam: "日本 DAM（第一興商）官網的卡拉 OK 點歌排行：綜合日榜、週榜、月榜，以及急上昇、動畫、VOCALOID、VTuber、演歌、外國曲等週榜。每天自動更新。",
    intro_kkbox: "KKBOX 風雲榜的串流播放排行（不是 KTV 點歌）：華語、台語、西洋、日語、韓語、粵語單曲日榜與週榜，以及華語新歌週榜。每天自動更新。",
    intro_vtuber: "依 YouTube 播放清單「台灣 Vtuber Cover 華語&港馬歌曲總整理」，用 YouTube Data API 計算每首歌被翻唱的次數。歌曲由影片標題自動辨識，原唱無法確認時顯示「--」。每天自動更新。",
    introThanks_vtuber: "特別感謝{curator}長期整理這份播放清單。",
    introLink_vtuber: "前往播放清單 ↗",
    rangeTabName: "音域找歌",
    rangeTabSub: "依音域篩選",
    intro_range: "從各排行榜中有副歌音域資料的歌曲裡，找出適合你音域的歌。選擇你唱得舒服的最低音與最高音；允許移調時，會標出 KTV 要升降幾個 Key。設定會寫進網址，可以分享或加入書籤，也可以直接用網址參數，例如 ?low=C3&high=G4&shift=2&region=tw。",
    rfLow: "最低音",
    rfHigh: "最高音",
    rfAny: "不限",
    rfShift: "可移調",
    rfShift0: "不移調",
    rfShiftN: "±{n} Key 內",
    rfRegion: "地區",
    rfRegionAll: "全部",
    rfPresets: "快速設定",
    rfPreset_m: "男生一般",
    rfPreset_f: "女生一般",
    rfClear: "清除",
    rfCount: "符合 {n} 首，共 {total} 首有音域資料",
    rfNone: "沒有符合的歌。試著放寬音域，或允許移調。",
    rfUpdated: "資料時間",
    colKey: "移調",
    keyOriginal: "原調",
    keyShiftHint: "KTV 移調 {s} 後，副歌 {r} 落在你的音域內",
    keyOriginalHint: "原調的副歌 {r} 就在你的音域內",
    seenLabel: "上榜",
    disclaimer: "資料取自各 KTV 與 KKBOX 官方網站公開頁面，著作權屬原網站所有；VTuber 翻唱排行依社群整理的 YouTube 公開播放清單，透過 YouTube Data API 計算。本站與各業者無關。",
    sources: "資料來源",
    starCta: "在 GitHub 給我星星",
    starAria: "到 GitHub 為這個專案按星星，目前 {n} 顆",
    authorLabel: "作者",
    sourceCode: "GitHub 原始碼",
  },
  en: {
    title: "KTV Song Rankings",
    colon: ": ",
    subtitle: "Holiday KTV, Cashbox, JOYSOUND, DAM, KKBOX and VTuber covers, updated daily",
    colRank: "Rank",
    colChange: "Move",
    colSong: "Song",
    colLink: "YouTube",
    ytSearch: "Search on YouTube",
    ytAria: "Search YouTube for “{q}”",
    appleListen: "Listen on Apple Music",
    artHint: "Open “{title}” in Apple Music",
    artHintSpotify: "Open “{title}” on Spotify",
    appleSearch: "Search Apple Music",
    kkboxListen: "Listen on KKBOX",
    kkboxSearch: "Search KKBOX",
    spotifyListen: "Listen on Spotify",
    spotifySearch: "Search Spotify",
    playerTitle: "{service} player: {q}",
    closePlayer: "Click again to close the player",
    searchHint: "No matching track found; searches for “{q}”",
    genreHint: "Genre: {g} (Apple Music category)",
    genreCredit: "Genres, cover art and Apple Music links come from the iTunes Search API (cover art belongs to its labels; click a cover to open it in Apple Music), and Spotify tracks from the Spotify Web API (songs missing from iTunes show Spotify's cover art, which opens Spotify); BPM (Beat This! model), song tags (Essentia's MTG Discogs-EffNet models), chorus range (GAME model) and AI ratings (SongEval model) are estimated from 30-second previews provided courtesy of iTunes, which are read only for the analysis, deleted right after, and never stored or redistributed.",
    tagHint: "{group}: {tag} (Essentia models on a 30-second iTunes preview)",
    tagGroup_genre: "Style",
    tagGroup_mood: "Mood",
    tagGroup_instrument: "Instrument",
    tagGroup_vocal: "Vocals",
    aboutTagsTitle: "About the song tags",
    aboutTagsIntro: "The coloured song tags after each title, besides the genre, come from the Essentia Discogs-EffNet models by the Music Technology Group (MTG) at Universitat Pompeu Fabra, run on the 30-second iTunes preview. The model turns the audio into an embedding, and small classifiers on top of it judge style, mood, instruments and vocals.",
    aboutTagsGenre: "one or two of Discogs' 400 music styles.",
    aboutTagsMood: "up to three moods such as happy, sad, relaxed, party or love.",
    aboutTagsInstrument: "up to three of 40 instruments.",
    aboutTagsVocal: "female vocals, male vocals or instrumental, only when the model is very sure.",
    aboutTagsRules: "To keep tags sparse, every group has a minimum score and a cap, so a song gets about 3 to 4 tags on average and some get none. Country- or language-based styles such as K-pop and J-pop are left out (the genre label next to the title covers that), and of two contradicting moods, such as happy and sad, only the stronger one is kept.",
    aboutTagsLimits: "These are the model's guesses from a 30-second preview and can be wrong. It was trained mostly on Western music, so instruments such as erhu or guzheng have no class.",
    aboutTagsLicense: "The models are licensed CC BY-NC-SA 4.0, for non-commercial use only.",
    aboutTagsDemo: "Try the same models in your browser",
    aboutTagsMore: "Full rules",
    infoLyricist: "Lyrics",
    infoComposer: "Music",
    infoWriter: "Words & music",
    infoArranger: "Arranger",
    infoProducer: "Producer",
    infoMix: "Mixing",
    infoRecording: "Recording",
    infoMastering: "Mastering",
    infoLyrics: "Lyrics",
    lyricsKkbox: "KKBOX lyrics page",
    lyricsKkboxSearch: "Search on KKBOX",
    lyricsUtaNet: "Search on Uta-Net",
    infoAlbum: "Album",
    infoReleased: "Released",
    infoYear: "Release year",
    infoLabel: "Label",
    infoMaker: "Production company",
    infoIsrc: "ISRC",
    infoType: "Category",
    infoCopyright: "Copyright",
    infoSources: "Sources",
    infoMore: "Click for full publishing details",
    infoSrc_ncl: "National Central Library ISRC",
    infoSrc_mb: "MusicBrainz",
    infoSrc_apple: "Apple Music",
    infoCredit: "Publishing details (songwriters, arranger, producer, mixing, recording, label, year, ISRC) come from Taiwan's National Central Library ISRC records (Open Government Data License v1), MusicBrainz (CC0) and iTunes, matched automatically by title and artist, so some may be wrong. Lyrics are copyrighted, so the site does not copy them and only links to licensed lyrics pages such as KKBOX.",
    nameSep: ", ",
    aesTotal: "Overall",
    aes_coh: "Coherence",
    aes_mus: "Musicality",
    aes_mem: "Memorability",
    aes_cla: "Clarity",
    aes_nat: "Naturalness",
    aesDim_coh: "how smoothly the sections connect and the structure holds together",
    aesDim_mus: "overall musical quality of melody, harmony and arrangement",
    aesDim_mem: "how catchy and memorable the melody or chorus is",
    aesDim_cla: "how clear the vocals and instruments are and how clean the mix is",
    aesDim_nat: "how natural the singing and sound feel",
    aesHint: "AI aesthetic rating: the SongEval model scores the 30-second iTunes preview from 1 to 5 on five aspects; the overall score is their average. It is only the model's view.",
    aesAria: "AI aesthetic rating {avg} out of 5: {list}",
    listJoin: ", ",
    aboutAesTitle: "About the AI aesthetic rating (stars)",
    aboutAesIntro: "The stars on the right of each song are an AI aesthetic rating: the SongEval model scores five aspects from 1 to 5, and “Overall” is their average. Stars fill in proportion to the score, so 3.4 shows three full stars and 0.4 of the fourth.",
    aboutAesModel: "Model: SongEval is ASLP-lab's song aesthetics dataset and scorer. The official scorer takes layer-6 features from Tencent AI Lab's music representation model MuQ-large-msd-iter (a 12-layer Conformer) and feeds them into a small scoring head. This site uses aaatmy/songeval-muq6-onnx: layers 7 to 12 never affect the score, so only the first six are kept and exported to ONNX, with scores within 0.00011 of the official PyTorch version.",
    aboutAesSteps: "Algorithm:",
    aboutAesStep1: "Take the 30-second iTunes preview and convert it to 24 kHz mono.",
    aboutAesStep2: "Compute a 128-band log-mel spectrogram (n_fft 2048, hop 240, HTK mel scale, 10·log10), drop the last frame, and normalize it with MuQ's training mean and standard deviation.",
    aboutAesStep3: "Run the model on the spectrogram to get five scores from 1 to 5.",
    aboutAesStep4: "Overall = the arithmetic mean of the five scores, shown to one decimal place.",
    aboutAesLimits: "Limits: the official scorer rates a whole song in one pass, but this site only has a 30-second preview, and segment scores are not the same as whole-song scores (the model card measured shifts of about +0.05 to +0.4). The model was trained on AI-generated Chinese and English songs, so it may be unreliable on human recordings and other languages, and it can react to things unrelated to musical quality, such as loudness. The scores are only the model's view: they do not say whether a song is good and do not affect the rankings.",
    aboutAesLicense: "License: the ONNX model used here is derived from MuQ-large-msd-iter (Tencent AI Lab, CC BY-NC 4.0) and SongEval (ASLP-lab, CC BY-NC-SA 4.0) and is licensed under CC BY-NC-SA 4.0 for non-commercial use only. This site is a non-commercial personal project and credits the sources as the licenses require.",
    aboutAesDemo: "Try the same model in your browser",
    aiDisclaimer: "Disclaimer: genres, BPM, vocal ranges and voice advice, song tags, AI aesthetic ratings and publishing details on this site are produced by AI models and automatic matching. AI has limits, so results may contain errors or omissions. Treat them as a reference only and rely on information published by labels, KTV operators and other official sources.",
    rangeLabel: "Chorus range",
    rangeHint: "Lowest and highest sung note in the 30-second iTunes preview (usually the chorus), from the GAME model after filtering ghost notes. The full song may span more. Click for a keyboard, key changes and advice for male and female voices",
    rangeSemis: "{n} semitones",
    rangeSpan: "Span",
    rangeAdvice: "Advice",
    fit_both: "Fits any voice",
    fit_m: "Male voice",
    fit_f: "Female voice",
    voice_m: "Male",
    voice_f: "Female",
    voiceVerdict: "{g} {v}",
    v_ok: "comfortable",
    v_high: "high",
    v_vhigh: "very high",
    v_low: "low",
    v_wide: "very wide",
    keyUp: "key +{n}",
    keyDown: "key −{n}",
    octUp: "sing an octave up",
    octDown: "sing an octave down",
    keyNone: "hard to fit even with a key change",
    keyJoin: ", ",
    rangeBarLabel: "Chorus range {r}, {fit}",
    rangeKeysLabel: "Keys lit are the chorus notes: {r}",
    rangeOpen: "Keyboard & key",
    rangeShift: "Key",
    rangeOriginal: "Original key",
    rangeApply: "{g} advice",
    rangeLegendSong: "chorus notes",
    octFits: ", comfortable if you {o}",
    rangeNote: "This is the chorus range, estimated from a 30-second preview that is usually around the chorus; verses and other parts may go higher or lower.",
    aboutRangeTitle: "About chorus range and voice advice",
    aboutRangeIntro: "The chorus range under each artist comes from separating the vocals in the 30-second preview with UVR MDX-Net (Kim_Vocal_2), transcribing them into notes with openvpi's GAME model, and taking the lowest and highest note. iTunes previews are usually cut from around the chorus, hence “chorus range”.",
    aboutRangeFilter: "The transcription can contain ghost notes, so they are filtered first: notes under 0.1 s, notes outside the human range (C2 to C7), short notes 7 or more semitones away from both neighbours (typical octave errors), and isolated notes 5 or more semitones away from the main melody with nothing in between. The lowest and highest note must also last 0.25 s in total or occur at least twice. Songs with under 4 seconds of singing show no range.",
    aboutRangeMale: "A typical male voice is comfortable around A2–F#4; G4–A4 is high and A#4 and above is very high. For reference: bass about E2–E4, baritone A2–A4, tenor C3–C5.",
    aboutRangeFemale: "A typical female voice is comfortable around F3–C5; C#5–E5 is high and F5 and above is very high. For reference: alto about F3–F5, mezzo-soprano A3–A5, soprano C4–C6.",
    aboutRangeNotes: "Note names use scientific pitch: C4 is middle C, A4 = 440 Hz, and each number up is one octave higher. One karaoke key step is one semitone. Men often sing women's songs an octave down and women sing men's songs an octave up; that is what “octave up/down” in the advice means.",
    aboutRangeLimits: "These are model estimates from a 30-second preview only. Duets, harmonies, rap, falsetto and heavy effects can skew them, and comfortable ranges differ from person to person.",
    aboutRangeLicense: "The GAME model is licensed CC BY-NC-SA 4.0 (non-commercial use only); the UVR MDX-Net model is used under the terms given by UVR and its author.",
    aboutRangeMore: "Full rules",
    bpmHint: "Estimated from a 30-second iTunes preview with the Beat This! model; may be half or double the real tempo",
    region_tw: "Taiwan",
    region_jp: "Japan",
    streaming: "Streaming",
    period: "Period",
    fetched: "Fetched",
    official: "Official page",
    songNo: "Song no.",
    coversCount: "{n} covers",
    moreRows: "Show more ({n} left)",
    coverArtists: "Covered by",
    coverArtistHint: "Watch the cover by {name}",
    coverMoreAria: "Show {n} more singers",
    coversHint: "{n} VTuber covers of this song in the playlist. Click to watch the newest one",
    newEntry: "NEW",
    noPrev: "No previous data yet",
    prevRank: "Last time: #{n}",
    changeFromHistory: "Movement is computed from this site's previous snapshot and is blank on first capture.",
    stale: "This chart failed to update; showing data from {time}.",
    loading: "Loading…",
    loadError: "Could not load data. Please try again later.",
    empty: "No data for this chart.",
    intro_holiday: "Request rankings published on Holiday's website, by language (Mandarin, Taiwanese, Cantonese, English, Japanese, Korean, Vietnamese), plus new Mandarin and Taiwanese songs. Updated daily.",
    intro_cashbox: "Request rankings published on Cashbox's website, by language (Mandarin, Taiwanese, Cantonese, Japanese, English), plus new Mandarin and Taiwanese songs. Updated daily.",
    intro_joysound: "Karaoke request rankings from JOYSOUND's website in Japan: overall daily, weekly and monthly, plus weekly anime, VOCALOID, enka and Western charts. Updated daily.",
    intro_dam: "Karaoke request rankings from DAM's (Daiichikosho) website in Japan: overall daily, weekly and monthly, plus weekly rising, anime, VOCALOID, VTuber, enka and foreign-song charts. Updated daily.",
    intro_kkbox: "KKBOX streaming charts (not karaoke requests): daily and weekly singles in Mandarin, Taiwanese, Western, Japanese, Korean and Cantonese, plus weekly new Mandarin releases. Updated daily.",
    intro_vtuber: "How many times each song has been covered in the YouTube playlist \"台灣 Vtuber Cover 華語&港馬歌曲總整理\", counted with the YouTube Data API. Songs are identified from video titles automatically; \"--\" means the original artist could not be confirmed. Updated daily.",
    introThanks_vtuber: "Special thanks to {curator} for curating this playlist.",
    introLink_vtuber: "Open the playlist ↗",
    rangeTabName: "Range finder",
    rangeTabSub: "By vocal range",
    intro_range: "Find songs that suit your voice among every charted song with a chorus range. Pick the lowest and highest notes you sing comfortably; if you allow a key change, each song shows how many keys to raise or lower it at karaoke. The settings go into the address so you can share or bookmark them, or set them directly, e.g. ?low=C3&high=G4&shift=2&region=tw.",
    rfLow: "Lowest",
    rfHigh: "Highest",
    rfAny: "Any",
    rfShift: "Key change",
    rfShift0: "None",
    rfShiftN: "Up to ±{n}",
    rfRegion: "Region",
    rfRegionAll: "All",
    rfPresets: "Presets",
    rfPreset_m: "Typical male",
    rfPreset_f: "Typical female",
    rfClear: "Clear",
    rfCount: "{n} songs fit, of {total} with a known range",
    rfNone: "No songs fit. Try a wider range or allow a key change.",
    rfUpdated: "Data as of",
    colKey: "Key",
    keyOriginal: "As is",
    keyShiftHint: "With the key changed by {s}, the chorus ({r}) is in your range",
    keyOriginalHint: "In the original key the chorus ({r}) is in your range",
    seenLabel: "Charts",
    disclaimer: "Data comes from the public websites of each KTV operator and KKBOX; rights belong to the original sites. The VTuber cover ranking counts a public, community-curated YouTube playlist through the YouTube Data API. This site is not affiliated with any of them.",
    sources: "Sources",
    starCta: "Star on GitHub",
    starAria: "Star this project on GitHub ({n} stars so far)",
    authorLabel: "Author",
    sourceCode: "Source on GitHub",
  },
  ja: {
    title: "カラオケ人気ランキング",
    colon: "：",
    subtitle: "好樂迪・錢櫃・JOYSOUND・DAM・KKBOX・VTuber カバーを毎日自動更新",
    colRank: "順位",
    colChange: "変動",
    colSong: "曲",
    colLink: "YouTube",
    ytSearch: "YouTubeで検索",
    ytAria: "YouTube で「{q}」を検索",
    appleListen: "Apple Music で試聴",
    artHint: "Apple Music で「{title}」を開く",
    artHintSpotify: "Spotify で「{title}」を開く",
    appleSearch: "Apple Music で検索",
    kkboxListen: "KKBOX で試聴",
    kkboxSearch: "KKBOX で検索",
    spotifyListen: "Spotify で試聴",
    spotifySearch: "Spotify で検索",
    playerTitle: "{service} プレーヤー：{q}",
    closePlayer: "もう一度押すとプレーヤーを閉じます",
    searchHint: "該当曲が見つからないため「{q}」を検索します",
    genreHint: "ジャンル：{g}（Apple Music の分類）",
    genreCredit: "ジャンル、ジャケット画像、Apple Music のリンクは iTunes Search API（ジャケットの著作権は各レーベルに帰属。クリックで Apple Music を開きます）、Spotify の曲は Spotify Web API から取得（iTunes にない曲は Spotify のジャケットを表示し、クリックで Spotify を開きます）。BPM（Beat This! モデル）、特徴タグ（Essentia の MTG Discogs-EffNet モデル）、サビ音域（GAME モデル）、AI 美的評価（SongEval モデル）は 30 秒の試聴音源から推定しています。試聴音源は iTunes 提供（Provided courtesy of iTunes）で、分析時に一時的に読み込み、分析後すぐに削除しています。保存・転載はしていません。",
    tagHint: "{group}：{tag}（Essentia モデルで iTunes の 30 秒の試聴音源から推定）",
    tagGroup_genre: "スタイル",
    tagGroup_mood: "ムード",
    tagGroup_instrument: "楽器",
    tagGroup_vocal: "ボーカル",
    aboutTagsTitle: "特徴タグについて",
    aboutTagsIntro: "曲名の後ろに表示される、ジャンル以外の色付きの特徴タグは、ポンペウ・ファブラ大学 Music Technology Group（MTG）の Essentia Discogs-EffNet モデルで iTunes の 30 秒試聴音源を分析したものです。音声を特徴ベクトルに変換し、その上の小さな分類器がスタイル、ムード、楽器、ボーカルを判定します。",
    aboutTagsGenre: "Discogs の 400 種類の音楽スタイルから最大 2 個。",
    aboutTagsMood: "ハッピー、切ない、リラックス、パーティー、ラブなどのムードを最大 3 個。",
    aboutTagsInstrument: "40 種類の楽器から最大 3 個。",
    aboutTagsVocal: "女性ボーカル、男性ボーカル、インスト。モデルの確信度が高いときだけ表示します。",
    aboutTagsRules: "タグが増えすぎないよう、グループごとにスコアの下限と個数の上限を設けています。平均は 1 曲 3〜4 個で、タグがない曲もあります。K-pop や J-pop など国や言語で決まるスタイルは付けず（地域は曲名横のジャンルタグを参照）、ハッピーと切ないのように矛盾するムードはスコアの高い方だけを残します。",
    aboutTagsLimits: "30 秒の試聴音源にもとづくモデルの推定なので、間違うこともあります。主に欧米の音楽で学習しているため、二胡や古箏などの楽器には対応するクラスがありません。",
    aboutTagsLicense: "モデルは CC BY-NC-SA 4.0 ライセンスで、非商用利用に限られます。",
    aboutTagsDemo: "同じモデルをブラウザで試す",
    aboutTagsMore: "詳しいルール",
    infoLyricist: "作詞",
    infoComposer: "作曲",
    infoWriter: "作詞・作曲",
    infoArranger: "編曲",
    infoProducer: "プロデューサー",
    infoMix: "ミックス",
    infoRecording: "レコーディング",
    infoMastering: "マスタリング",
    infoLyrics: "歌詞",
    lyricsKkbox: "KKBOX の歌詞ページ",
    lyricsKkboxSearch: "KKBOX で検索",
    lyricsUtaNet: "歌ネットで検索",
    infoAlbum: "アルバム",
    infoReleased: "発売日",
    infoYear: "発売年",
    infoLabel: "レーベル",
    infoMaker: "制作会社",
    infoIsrc: "ISRC",
    infoType: "区分",
    infoCopyright: "著作権表示",
    infoSources: "出典",
    infoMore: "クリックで出版情報をすべて表示",
    infoSrc_ncl: "台湾国家図書館 ISRC",
    infoSrc_mb: "MusicBrainz",
    infoSrc_apple: "Apple Music",
    infoCredit: "出版情報（作詞・作曲・編曲・プロデューサー・ミックス・レコーディング・レーベル・発売年・ISRC）は台湾国家図書館の ISRC データ（政府資料開放授権条款 第1版）、MusicBrainz（CC0）、iTunes から曲名と歌手名で自動照合しているため、誤りがある場合があります。歌詞は著作権で保護されているため掲載せず、KKBOX などの正規の歌詞ページへリンクしています。",
    nameSep: "、",
    aesTotal: "総合評価",
    aes_coh: "一貫性",
    aes_mus: "音楽性",
    aes_mem: "印象度",
    aes_cla: "明瞭さ",
    aes_nat: "自然さ",
    aesDim_coh: "セクションのつながりと全体の構成がまとまっているか",
    aesDim_mus: "メロディ・ハーモニー・アレンジの総合的な音楽的品質",
    aesDim_mem: "メロディやサビが印象に残り覚えやすいか",
    aesDim_cla: "歌声と楽器がはっきり聞こえ、ミックスがクリアか",
    aesDim_nat: "歌唱やサウンドが自然で不自然さがないか",
    aesHint: "AI 美的評価：SongEval モデルが iTunes の 30 秒の試聴音源を 5 つの観点でそれぞれ 1〜5 点で評価し、総合評価はその平均です。モデルの判断にすぎず、参考情報です。",
    aesAria: "AI 美的評価 総合 {avg} 点（5 点満点）：{list}",
    listJoin: "、",
    aboutAesTitle: "AI 美的評価（星）について",
    aboutAesIntro: "各曲の右側の星は AI 美的評価です。SongEval モデルが 5 つの観点をそれぞれ 1〜5 点で評価し、「総合評価」はその平均です。星は点数に比例して塗られ、たとえば 3.4 点なら星 3 つと 4 つ目の 0.4 です。",
    aboutAesModel: "モデル：SongEval は ASLP-lab が公開した楽曲の美的評価データセットと採点モデルです。公式の採点器は Tencent AI Lab の音楽表現モデル MuQ-large-msd-iter（12 層 Conformer）の第 6 層の特徴を取り出し、小さな採点ヘッドに入力します。本サイトでは aaatmy/songeval-muq6-onnx を使用しています。第 7〜12 層は点数に影響しないため最初の 6 層だけを残して ONNX に変換したもので、公式の PyTorch 版との差は 0.00011 以内です。",
    aboutAesSteps: "アルゴリズム：",
    aboutAesStep1: "iTunes の 30 秒の試聴音源を 24 kHz モノラルに変換します。",
    aboutAesStep2: "128 バンドの log-mel スペクトログラム（n_fft 2048、hop 240、HTK メル尺度、10·log10）を計算し、最後のフレームを除いて、MuQ の学習時の平均と標準偏差で正規化します。",
    aboutAesStep3: "スペクトログラムをモデルに入力し、1〜5 の 5 つの点数を得ます。",
    aboutAesStep4: "総合評価 = 5 つの点数の算術平均で、小数点以下 1 桁まで表示します。",
    aboutAesLimits: "限界：公式の採点器は曲全体を一度に評価しますが、本サイトには 30 秒の試聴音源しかなく、部分の点数は曲全体の点数と同じではありません（モデルの説明では約 +0.05〜+0.4 点のずれが測定されています）。モデルは AI が生成した中国語と英語の曲で学習されているため、人間の録音や他の言語では不正確な場合があり、音量など音楽の質と関係ない要因にも反応することがあります。点数はモデルの判断にすぎず、曲の良し悪しを示すものではなく、ランキングにも影響しません。",
    aboutAesLicense: "ライセンス：本サイトで使う ONNX モデルは MuQ-large-msd-iter（Tencent AI Lab、CC BY-NC 4.0）と SongEval（ASLP-lab、CC BY-NC-SA 4.0）の派生物で、CC BY-NC-SA 4.0 ライセンス（非商用のみ）です。本サイトは非営利の個人プロジェクトで、ライセンスに従い出典を表示しています。",
    aboutAesDemo: "同じモデルをブラウザで試す",
    aiDisclaimer: "免責事項：本サイトのジャンル、BPM、音域と男女別アドバイス、特徴タグ、AI 美的評価、出版情報は AI モデルと自動照合によって生成されています。AI には限界があり、誤りや抜けが含まれる場合があります。参考情報としてご利用いただき、正確な情報はレコード会社・カラオケ事業者などの公式発表をご確認ください。",
    rangeLabel: "サビ音域",
    rangeHint: "GAME モデルで iTunes の 30 秒の試聴音源（主にサビ）の歌声を分析し、ゴーストノートを除いた最低音と最高音。曲全体ではもっと広い場合があります。クリックで鍵盤、キー変更、男女別のアドバイス",
    rangeSemis: "{n} 半音",
    rangeSpan: "幅",
    rangeAdvice: "アドバイス",
    fit_both: "男女どちらも",
    fit_m: "男性向け",
    fit_f: "女性向け",
    voice_m: "男性",
    voice_f: "女性",
    voiceVerdict: "{g}{v}",
    v_ok: "歌いやすい",
    v_high: "やや高い",
    v_vhigh: "かなり高い",
    v_low: "やや低い",
    v_wide: "音域が広い",
    keyUp: "キー +{n}",
    keyDown: "キー −{n}",
    octUp: "1 オクターブ上で",
    octDown: "1 オクターブ下で",
    keyNone: "キーを変えても歌いにくい",
    keyJoin: "、",
    rangeBarLabel: "サビ音域 {r}、{fit}",
    rangeKeysLabel: "光っている鍵盤がサビで使う音：{r}",
    rangeOpen: "鍵盤・キー変更",
    rangeShift: "キー",
    rangeOriginal: "原曲キー",
    rangeApply: "{g}向け",
    rangeLegendSong: "サビで使う音",
    octFits: "、{o}歌えば歌いやすい",
    rangeNote: "サビの音域です。30 秒の試聴音源（主にサビ付近）から推定しているため、A メロなど他の部分はもっと高い・低い場合があります。",
    aboutRangeTitle: "サビ音域と男女別アドバイスについて",
    aboutRangeIntro: "歌手名の下の「サビ音域」は、30 秒の試聴音源から UVR MDX-Net（Kim_Vocal_2）で歌声を分離し、openvpi の GAME モデルで音符に変換して、最低音と最高音を求めたものです。iTunes の試聴音源は主にサビ付近なので「サビ音域」としています。",
    aboutRangeFilter: "変換結果にはゴーストノートが混じるため、先に除外します：0.1 秒未満の音、人の声の範囲（C2〜C7）外の音、前後どちらとも 7 半音以上離れた短い音（よくあるオクターブ誤認）、主旋律から 5 半音以上離れ、間に音がない孤立した音。最低音と最高音は合計 0.25 秒以上か 2 回以上出てくる必要があります。歌声が 4 秒未満の曲は表示しません。",
    aboutRangeMale: "一般的な男性が歌いやすいのは A2〜F#4（lowA〜mid2F#）くらいで、G4〜A4 はやや高く、A#4 以上はかなり高めです。参考：バス E2〜E4、バリトン A2〜A4、テノール C3〜C5。",
    aboutRangeFemale: "一般的な女性が歌いやすいのは F3〜C5（mid1F〜hiC）くらいで、C#5〜E5 はやや高く、F5 以上はかなり高めです。参考：アルト F3〜F5、メゾソプラノ A3〜A5、ソプラノ C4〜C6。",
    aboutRangeNotes: "音名は国際式で、C4 がピアノ中央のド（mid2C）、A4 = 440 Hz、数字が 1 増えると 1 オクターブ上です。カラオケのキー 1 つは半音 1 つ分。男性が女性曲を 1 オクターブ下で、女性が男性曲を 1 オクターブ上で歌うことが多く、アドバイスの「オクターブ上／下」はその意味です。",
    aboutRangeLimits: "30 秒の試聴音源だけを使ったモデルの推定です。デュエット、ハモリ、ラップ、裏声、強いエフェクトで結果がずれることがあり、歌いやすい音域も人によって違います。",
    aboutRangeLicense: "GAME モデルは CC BY-NC-SA 4.0（非商用のみ）、UVR MDX-Net モデルは UVR と作者が示す条件で利用しています。",
    aboutRangeMore: "詳しいルール",
    bpmHint: "Beat This! モデルで iTunes の 30 秒の試聴音源から推定。実際のテンポの半分または倍の場合があります",
    region_tw: "台湾",
    region_jp: "日本",
    streaming: "ストリーミング",
    period: "集計期間",
    fetched: "取得日時",
    official: "公式ページ",
    songNo: "曲番",
    coversCount: "カバー {n} 件",
    moreRows: "もっと見る（残り {n} 曲）",
    coverArtists: "カバー",
    coverArtistHint: "{name} のカバーを見る",
    coverMoreAria: "ほかの {n} 人を表示",
    coversHint: "再生リストにこの曲の VTuber カバーが {n} 本あります。クリックで最新のカバーを再生",
    newEntry: "NEW",
    noPrev: "前回データなし",
    prevRank: "前回 {n} 位",
    changeFromHistory: "変動は本サイトの前回記録から算出しています。初回取得時は表示されません。",
    stale: "このランキングは今回の更新に失敗しました。{time} 時点のデータを表示しています。",
    loading: "読み込み中…",
    loadError: "データを読み込めませんでした。しばらくしてから再度お試しください。",
    empty: "このランキングにはデータがありません。",
    intro_holiday: "好樂迪 (Holiday) の公式サイトで公開されているリクエストランキング。北京語・台湾語・広東語・英語・日本語・韓国語・ベトナム語別と、北京語・台湾語の新曲ランキング。毎日自動更新。",
    intro_cashbox: "錢櫃 (Cashbox) の公式サイトで公開されているリクエストランキング。北京語・台湾語・広東語・日本語・英語別と、北京語・台湾語の新曲ランキング。毎日自動更新。",
    intro_joysound: "JOYSOUND 公式サイトのカラオケランキング。総合のデイリー・週間・月間と、アニメ・ボカロ・演歌・洋楽の週間ランキング。毎日自動更新。",
    intro_dam: "DAM（第一興商）公式サイトのカラオケランキング。総合のデイリー・週間・月間と、急上昇・アニメ・ボーカロイド・VTuber・演歌・外国曲などの週間ランキング。毎日自動更新。",
    intro_kkbox: "KKBOX 風雲榜のストリーミングランキング（カラオケのリクエストではありません）。華語・台湾語・洋楽・日本語・韓国語・広東語のデイリーと週間、華語新曲の週間ランキング。毎日自動更新。",
    intro_vtuber: "YouTube の再生リスト「台灣 Vtuber Cover 華語&港馬歌曲總整理」で各曲が何回カバーされたかを YouTube Data API で集計しています。曲は動画タイトルから自動で判別し、原曲アーティストを確認できないものは「--」と表示します。毎日自動更新。",
    introThanks_vtuber: "この再生リストを整理している{curator}さんに感謝します。",
    introLink_vtuber: "再生リストを開く ↗",
    rangeTabName: "音域で探す",
    rangeTabSub: "音域で絞り込み",
    intro_range: "各ランキングのサビ音域が分かる曲から、あなたの音域に合う曲を探します。無理なく歌える最低音と最高音を選んでください。キー変更を許可すると、カラオケで何キー上げ下げすればよいかを表示します。設定は URL に保存されるので共有やブックマークができ、?low=C3&high=G4&shift=2&region=tw のように直接指定することもできます。",
    rfLow: "最低音",
    rfHigh: "最高音",
    rfAny: "指定なし",
    rfShift: "キー変更",
    rfShift0: "しない",
    rfShiftN: "±{n} まで",
    rfRegion: "地域",
    rfRegionAll: "すべて",
    rfPresets: "プリセット",
    rfPreset_m: "男性の標準",
    rfPreset_f: "女性の標準",
    rfClear: "クリア",
    rfCount: "{n} 曲が該当（音域データのある {total} 曲中）",
    rfNone: "該当する曲がありません。音域を広げるか、キー変更を許可してください。",
    rfUpdated: "データ更新",
    colKey: "キー",
    keyOriginal: "原曲キー",
    keyShiftHint: "キーを {s} 変えるとサビ（{r}）があなたの音域に収まります",
    keyOriginalHint: "原曲キーのままでサビ（{r}）があなたの音域に収まります",
    seenLabel: "ランクイン",
    disclaimer: "データは各カラオケ事業者と KKBOX の公式サイトの公開ページから取得しています。権利は各サイトに帰属します。VTuber カバーのランキングは、コミュニティが整理した YouTube の公開再生リストを YouTube Data API で集計しています。本サイトは各事業者とは関係ありません。",
    sources: "データ提供元",
    starCta: "GitHub でスターをください",
    starAria: "GitHub でこのプロジェクトにスターを付ける（現在 {n}）",
    authorLabel: "作者",
    sourceCode: "GitHub のソースコード",
  },
};

function t(key, vars) {
  const dict = I18N[state.lang] || I18N[DEFAULT_LANG];
  let s = dict[key] ?? I18N[DEFAULT_LANG][key] ?? key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, v);
  return s;
}

/** Pick the current language from a {zh, en, ja} object, or return a plain string as-is. */
function pick(value) {
  if (value && typeof value === "object") return value[state.lang] ?? value[DEFAULT_LANG] ?? "";
  return value ?? "";
}

/* ---------- state ---------- */

const state = {
  lang: DEFAULT_LANG,
  index: null,
  source: null,
  chart: null,
  cache: new Map(),
  range: { low: null, high: null, shift: 0, region: "all" },  // the range finder's filter
};

function storageGet(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function storageSet(key, value) {
  try { localStorage.setItem(key, value); } catch { /* private mode etc. */ }
}

function initialLang() {
  const q = new URLSearchParams(location.search).get("lang");
  if (LANGS.includes(q)) return q;
  const saved = storageGet("ktv-lang");
  return LANGS.includes(saved) ? saved : DEFAULT_LANG;
}

function readHash() {
  const [source, chart] = decodeURIComponent(location.hash.slice(1)).split("/");
  return { source: source || null, chart: chart || null };
}

function writeHash() {
  const hash = state.source === RANGE_ID ? `#${RANGE_ID}` : `#${state.source}/${state.chart}`;
  const search = rangeSearch(state.source === RANGE_ID ? state.range : null);
  if (location.hash !== hash || location.search !== search) {
    history.replaceState(null, "", location.pathname + search + hash);
  }
}

/* ---------- dom helpers ---------- */

const $ = (sel) => document.querySelector(sel);

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === "class") node.className = v;
    else if (k === "text") node.textContent = v;
    else if (k.startsWith("on")) node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v === true ? "" : v);
  }
  for (const c of children) if (c != null) node.append(c);
  return node;
}

/* Genre names come from iTunes in English; hue picks the tag colour. Unknown genres
   keep the English name and get a stable colour from a hash of the name. */
const GENRES = {
  "Pop": { zh: "流行", ja: "ポップ", h: 330 },
  "Mandopop": { zh: "華語流行", ja: "華語ポップ", h: 350 },
  "Cantopop": { zh: "粵語流行", ja: "広東語ポップ", h: 15 },
  "Tai-Pop": { zh: "台語流行", ja: "台湾語ポップ", h: 28 },
  "J-Pop": { zh: "J-Pop", ja: "J-Pop", h: 300 },
  "K-Pop": { zh: "K-Pop", ja: "K-Pop", h: 275 },
  "Kayokyoku": { zh: "歌謠曲", ja: "歌謡曲", h: 40 },
  "Enka": { zh: "演歌", ja: "演歌", h: 45 },
  "Anime": { zh: "動畫", ja: "アニメ", h: 190 },
  "Rock": { zh: "搖滾", ja: "ロック", h: 5 },
  "Hard Rock": { zh: "硬式搖滾", ja: "ハードロック", h: 0 },
  "Metal": { zh: "金屬", ja: "メタル", h: 0 },
  "Punk": { zh: "龐克", ja: "パンク", h: 10 },
  "Alternative": { zh: "另類", ja: "オルタナティブ", h: 20 },
  "Indie Pop": { zh: "獨立流行", ja: "インディーポップ", h: 320 },
  "Hip-Hop/Rap": { zh: "嘻哈／饒舌", ja: "ヒップホップ／ラップ", h: 255 },
  "Hip-Hop": { zh: "嘻哈", ja: "ヒップホップ", h: 255 },
  "Rap": { zh: "饒舌", ja: "ラップ", h: 250 },
  "R&B/Soul": { zh: "R&B／靈魂", ja: "R&B／ソウル", h: 230 },
  "Soul": { zh: "靈魂樂", ja: "ソウル", h: 230 },
  "Electronic": { zh: "電子", ja: "エレクトロニック", h: 180 },
  "Dance": { zh: "舞曲", ja: "ダンス", h: 170 },
  "House": { zh: "浩室", ja: "ハウス", h: 175 },
  "Soundtrack": { zh: "原聲帶", ja: "サウンドトラック", h: 140 },
  "Original Score": { zh: "配樂", ja: "スコア", h: 145 },
  "Musicals": { zh: "音樂劇", ja: "ミュージカル", h: 150 },
  "Singer/Songwriter": { zh: "創作歌手", ja: "シンガーソングライター", h: 95 },
  "Folk": { zh: "民謠", ja: "フォーク", h: 85 },
  "Country": { zh: "鄉村", ja: "カントリー", h: 70 },
  "Jazz": { zh: "爵士", ja: "ジャズ", h: 50 },
  "Blues": { zh: "藍調", ja: "ブルース", h: 215 },
  "Classical": { zh: "古典", ja: "クラシック", h: 205 },
  "Vocal": { zh: "人聲", ja: "ヴォーカル", h: 60 },
  "Easy Listening": { zh: "輕音樂", ja: "イージーリスニング", h: 120 },
  "New Age": { zh: "新世紀", ja: "ニューエイジ", h: 160 },
  "Reggae": { zh: "雷鬼", ja: "レゲエ", h: 110 },
  "Latin": { zh: "拉丁", ja: "ラテン", h: 35 },
  "World": { zh: "世界音樂", ja: "ワールド", h: 100 },
  "Children's Music": { zh: "兒童音樂", ja: "キッズ", h: 55 },
  "Holiday": { zh: "節慶", ja: "ホリデー", h: 125 },
  "Christmas": { zh: "聖誕", ja: "クリスマス", h: 125 },
};

/* Hashtags from the Essentia models (scraper/hashtags.py). Keys are the models' English
   class names; [zh, ja] translations, English is the key itself (styles keep their
   Discogs names unless listed). */
const TAG_GROUPS = ["genre", "mood", "instrument", "vocal"];
const TAG_NAMES = {
  genre: {
    "Ballad": ["抒情", "バラード"], "Pop Rock": ["流行搖滾", "ポップロック"], "Dance-pop": ["舞曲流行", "ダンスポップ"],
    "Synth-pop": ["合成器流行", "シンセポップ"], "Alternative Rock": ["另類搖滾", "オルタナティブロック"],
    "Indie Rock": ["獨立搖滾", "インディーロック"], "Indie Pop": ["獨立流行", "インディーポップ"],
    "Hard Rock": ["硬式搖滾", "ハードロック"], "Soft Rock": ["軟式搖滾", "ソフトロック"], "Folk Rock": ["民謠搖滾", "フォークロック"],
    "Punk": ["龐克", "パンク"], "Pop Punk": ["流行龐克", "ポップパンク"], "Folk": ["民謠", "フォーク"],
    "Vocal Pop": ["人聲流行", "ボーカルポップ"], "City Pop": ["City Pop", "シティポップ"], "Bubblegum": ["泡泡糖流行", "バブルガムポップ"],
    "House": ["浩室", "ハウス"], "Electro": ["電子", "エレクトロ"], "Trance": ["迷幻舞曲", "トランス"], "Trap": ["陷阱", "トラップ"],
    "Cloud Rap": ["雲端饒舌", "クラウドラップ"], "Pop Rap": ["流行饒舌", "ポップラップ"], "Contemporary R&B": ["當代 R&B", "コンテンポラリー R&B"],
    "RnB/Swing": ["R&B 搖擺", "R&B スウィング"], "Soul": ["靈魂樂", "ソウル"], "Funk": ["放克", "ファンク"], "Disco": ["迪斯可", "ディスコ"],
    "Downtempo": ["慢拍", "ダウンテンポ"], "Ambient": ["氛圍", "アンビエント"], "Acoustic": ["原聲", "アコースティック"],
    "Soundtrack": ["原聲帶", "サウンドトラック"], "Score": ["配樂", "スコア"], "Musical": ["音樂劇", "ミュージカル"],
    "Emo": ["Emo", "エモ"], "Metalcore": ["金屬核", "メタルコア"], "Reggaeton": ["雷鬼動", "レゲトン"],
  },
  mood: {
    happy: ["快樂", "ハッピー"], sad: ["悲傷", "切ない"], relaxed: ["放鬆", "リラックス"], aggressive: ["激烈", "アグレッシブ"],
    party: ["派對", "パーティー"], danceable: ["適合跳舞", "踊れる"], calm: ["平靜", "穏やか"], dark: ["黑暗", "ダーク"],
    dramatic: ["戲劇性", "ドラマチック"], dream: ["夢幻", "ドリーミー"], emotional: ["感性", "エモーショナル"],
    energetic: ["活力", "エネルギッシュ"], epic: ["壯闊", "壮大"], groovy: ["律動", "グルーヴィー"], heavy: ["沉重", "ヘヴィ"],
    hopeful: ["希望", "希望"], love: ["愛情", "ラブ"], melancholic: ["憂鬱", "メランコリック"], powerful: ["強烈", "パワフル"],
    romantic: ["浪漫", "ロマンチック"], sexy: ["性感", "セクシー"], soft: ["柔和", "やさしい"], uplifting: ["振奮", "高揚感"],
  },
  instrument: {
    accordion: ["手風琴", "アコーディオン"], acousticbassguitar: ["原聲貝斯", "アコースティックベース"],
    acousticguitar: ["木吉他", "アコースティックギター"], bass: ["貝斯", "ベース"], bell: ["鐘聲", "ベル"], bongo: ["邦哥鼓", "ボンゴ"],
    brass: ["銅管", "ブラス"], cello: ["大提琴", "チェロ"], clarinet: ["單簧管", "クラリネット"], classicalguitar: ["古典吉他", "クラシックギター"],
    doublebass: ["低音提琴", "コントラバス"], drummachine: ["鼓機", "ドラムマシン"], drums: ["鼓", "ドラム"], electricguitar: ["電吉他", "エレキギター"],
    electricpiano: ["電鋼琴", "エレクトリックピアノ"], flute: ["長笛", "フルート"], guitar: ["吉他", "ギター"], harmonica: ["口琴", "ハーモニカ"],
    harp: ["豎琴", "ハープ"], horn: ["號", "ホルン"], keyboard: ["鍵盤", "キーボード"], oboe: ["雙簧管", "オーボエ"],
    orchestra: ["管弦樂", "オーケストラ"], organ: ["風琴", "オルガン"], percussion: ["打擊樂", "パーカッション"], piano: ["鋼琴", "ピアノ"],
    pipeorgan: ["管風琴", "パイプオルガン"], rhodes: ["Rhodes 電鋼琴", "ローズ"], saxophone: ["薩克斯風", "サックス"], strings: ["弦樂", "ストリングス"],
    synthesizer: ["合成器", "シンセサイザー"], trombone: ["長號", "トロンボーン"], trumpet: ["小號", "トランペット"], viola: ["中提琴", "ヴィオラ"],
    violin: ["小提琴", "バイオリン"],
  },
  vocal: { female: ["女聲", "女性ボーカル"], male: ["男聲", "男性ボーカル"], instrumental: ["純音樂", "インスト"] },
};
const TAG_EN = {
  acousticbassguitar: "acoustic bass", acousticguitar: "acoustic guitar", classicalguitar: "classical guitar",
  doublebass: "double bass", drummachine: "drum machine", electricguitar: "electric guitar", electricpiano: "electric piano",
  pipeorgan: "pipe organ", female: "female vocals", male: "male vocals",
};

function tagLabel(group, key) {
  const names = TAG_NAMES[group]?.[key];
  if (state.lang === "zh" && names) return names[0];
  if (state.lang === "ja" && names) return names[1];
  return TAG_EN[key] || key;
}

// Song tags sit beside the title as pills, next to the genre tag.
function hashtagTags(row) {
  if (!row.tags) return [];
  return TAG_GROUPS.flatMap((group) => (row.tags[group] || []).map((key) => {
    const label = tagLabel(group, key);
    return el("span", {
      class: `tag hashtag ${group}`,
      title: t("tagHint", { group: t(`tagGroup_${group}`), tag: label }),
      text: label,
    });
  }));
}

function genreInfo(name) {
  const g = GENRES[name];
  if (g) return { label: state.lang === "en" ? name : g[state.lang], hue: g.h };
  let hash = 0;
  for (const ch of name) hash = (hash * 31 + ch.codePointAt(0)) % 360;
  return { label: name, hue: hash };
}

function sourceRegion() {
  return state.index?.sources.find((s) => s.id === state.source)?.region || "tw";
}

function songQuery(row) {
  return [row.title, row.artist].filter(Boolean).join(" ");
}

function appleLink(row) {
  if (row.apple) {
    const [cc, id] = row.apple.split("/");
    return {
      href: `https://music.apple.com/${cc}/song/${id}`,
      embed: `https://embed.music.apple.com/${cc}/song/${id}`,
      label: t("appleListen"),
      direct: true,
    };
  }
  return {
    href: `https://music.apple.com/${sourceRegion()}/search?term=` + encodeURIComponent(songQuery(row)),
    label: t("appleSearch"),
    direct: false,
  };
}

// Cover art from the iTunes API: row.art is the path between this host and the size
// (scraper/enrich.py art_path). Shown as Apple supplies it, linked to the song on Apple Music.
const ART_HOST = "https://is1-ssl.mzstatic.com/image/thumb/";

function artUrl(art, size) {
  return art.startsWith("http") ? art : `${ART_HOST}${art}/${size}x${size}bb.jpg`;
}

const NOTE_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M9 17.5V6.2l10-2.2v11.3a3 3 0 1 1-2-2.83V7.3l-6 1.33v8.87a3 3 0 1 1-2-2.83z"/></svg>';

// A song with no Apple track may have Spotify's cover instead: row.sp_art is the image id
// (scraper/spotify.py fill_art), shown as supplied and linked to the same track on Spotify.
const SPOTIFY_ART_HOST = "https://i.scdn.co/image/";

function coverArt(row) {
  let cover = null;
  if (row.art && row.apple) {
    cover = { href: appleLink(row).href, label: t("artHint", { title: row.title }),
              src: artUrl(row.art, 88), srcset: `${artUrl(row.art, 88)} 1x, ${artUrl(row.art, 176)} 2x` };
  } else if (row.sp_art && row.spotify && /^[0-9a-f]{40}$/.test(row.sp_art)) {
    const src = SPOTIFY_ART_HOST + row.sp_art;  // 300px, enough for the 88px cover at 2x
    cover = { href: spotifyLink(row).href, label: t("artHintSpotify", { title: row.title }), src, srcset: null };
  }
  if (!cover) {
    // No cover: a note in its place keeps the rows lined up.
    const empty = el("span", { class: "song-art song-art-empty", "aria-hidden": "true" });
    empty.innerHTML = NOTE_ICON;
    return empty;
  }
  const label = cover.label;
  return el("a", { class: "song-art", href: cover.href, target: "_blank", rel: "noopener", title: label, "aria-label": label },
    el("img", {
      src: cover.src,
      srcset: cover.srcset,
      alt: "",
      width: "88",
      height: "88",
      loading: "lazy",
      decoding: "async",
      referrerpolicy: "no-referrer",
    }));
}

function kkboxLink(row) {
  if (row.kkbox) {
    const widget = "https://widget.kkbox.com/v1/?id=" + encodeURIComponent(row.kkbox) + "&type=song&terr=tw&lang=tc";
    return { href: widget + "&autoplay=true", embed: widget + "&autoplay=true", label: t("kkboxListen"), direct: true };
  }
  return {
    href: "https://www.kkbox.com/tw/tc/search?q=" + encodeURIComponent(songQuery(row)),
    label: t("kkboxSearch"),
    direct: false,
  };
}

function spotifyLink(row) {
  if (row.spotify) {
    const id = encodeURIComponent(row.spotify);
    return {
      href: `https://open.spotify.com/track/${id}`,
      embed: `https://open.spotify.com/embed/track/${id}?utm_source=generator`,
      label: t("spotifyListen"),
      direct: true,
    };
  }
  return {
    href: "https://open.spotify.com/search/" + encodeURIComponent(songQuery(row)),
    label: t("spotifySearch"),
    direct: false,
  };
}

const YT_ICON =
  '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .6 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2 2.1c2 .5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.7 15.1V8.9l5.8 3.1-5.8 3.1Z"/></svg>';

// Brand marks: Apple Music and Spotify glyphs from Simple Icons (CC0 path data); KKBOX app icon from kkbox.com.
// Trademarks belong to their owners and are used only to label links to their services.
const APPLE_ICON =
  '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M23.994 6.124a9.23 9.23 0 00-.24-2.19c-.317-1.31-1.062-2.31-2.18-3.043a5.022 5.022 0 00-1.877-.726 10.496 10.496 0 00-1.564-.15c-.04-.003-.083-.01-.124-.013H5.986c-.152.01-.303.017-.455.026-.747.043-1.49.123-2.193.4-1.336.53-2.3 1.452-2.865 2.78-.192.448-.292.925-.363 1.408-.056.392-.088.785-.1 1.18 0 .032-.007.062-.01.093v12.223c.01.14.017.283.027.424.05.815.154 1.624.497 2.373.65 1.42 1.738 2.353 3.234 2.801.42.127.856.187 1.293.228.555.053 1.11.06 1.667.06h11.03a12.5 12.5 0 001.57-.1c.822-.106 1.596-.35 2.295-.81a5.046 5.046 0 001.88-2.207c.186-.42.293-.87.37-1.324.113-.675.138-1.358.137-2.04-.002-3.8 0-7.595-.003-11.393zm-6.423 3.99v5.712c0 .417-.058.827-.244 1.206-.29.59-.76.962-1.388 1.14-.35.1-.706.157-1.07.173-.95.045-1.773-.6-1.943-1.536a1.88 1.88 0 011.038-2.022c.323-.16.67-.25 1.018-.324.378-.082.758-.153 1.134-.24.274-.063.457-.23.51-.516a.904.904 0 00.02-.193c0-1.815 0-3.63-.002-5.443a.725.725 0 00-.026-.185c-.04-.15-.15-.243-.304-.234-.16.01-.318.035-.475.066-.76.15-1.52.303-2.28.456l-2.325.47-1.374.278c-.016.003-.032.01-.048.013-.277.077-.377.203-.39.49-.002.042 0 .086 0 .13-.002 2.602 0 5.204-.003 7.805 0 .42-.047.836-.215 1.227-.278.64-.77 1.04-1.434 1.233-.35.1-.71.16-1.075.172-.96.036-1.755-.6-1.92-1.544-.14-.812.23-1.685 1.154-2.075.357-.15.73-.232 1.108-.31.287-.06.575-.116.86-.177.383-.083.583-.323.6-.714v-.15c0-2.96 0-5.922.002-8.882 0-.123.013-.25.042-.37.07-.285.273-.448.546-.518.255-.066.515-.112.774-.165.733-.15 1.466-.296 2.2-.444l2.27-.46c.67-.134 1.34-.27 2.01-.403.22-.043.442-.088.663-.106.31-.025.523.17.554.482.008.073.012.148.012.223.002 1.91.002 3.822 0 5.732z"/></svg>';
const SPOTIFY_ICON =
  '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>';
const KKBOX_ICON_SRC = "assets/kkbox.png";

function brandIcon(kind) {
  if (kind === "apple" || kind === "spotify") {
    const span = el("span", { class: "icon" });
    span.innerHTML = kind === "apple" ? APPLE_ICON : SPOTIFY_ICON;
    return span;
  }
  return el("img", { class: "icon", src: KKBOX_ICON_SRC, alt: "", width: "14", height: "14", decoding: "async" });
}

function youtubeUrl(row) {
  const q = [row.title, row.artist].filter(Boolean).join(" ");
  return "https://www.youtube.com/results?search_query=" + encodeURIComponent(q);
}

function formatTime(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat(LOCALE[state.lang], {
    year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit",
  }).format(d);
}

/* ---------- data ---------- */

async function getJson(path) {
  const res = await fetch(path, { cache: "no-cache" });
  if (!res.ok) throw new Error(`${path}: HTTP ${res.status}`);
  return res.json();
}

async function loadSource(id) {
  if (!state.cache.has(id)) state.cache.set(id, getJson(`data/${id}.json`));
  try {
    return await state.cache.get(id);
  } catch (err) {
    state.cache.delete(id); // allow a retry on next selection
    throw err;
  }
}

/* ---------- render ---------- */

function applyStaticText() {
  document.documentElement.lang = HTML_LANG[state.lang];
  document.title = t("title");
  for (const node of document.querySelectorAll("[data-i18n]")) node.textContent = t(node.dataset.i18n);
  for (const btn of document.querySelectorAll(".lang button")) {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === state.lang));
  }
  $("#genre-credit").textContent = t("genreCredit");
  $("#info-credit").textContent = t("infoCredit");
  renderStars();
  const links = $("#source-links");
  links.replaceChildren(t("sources") + t("colon"));
  (state.index?.sources || []).forEach((s, i) => {
    if (i) links.append(" · ");
    links.append(el("a", { href: s.site_url, target: "_blank", rel: "noopener", text: pick(s.name) }));
  });
}

function renderSourceTabs() {
  const nav = $("#sources");
  nav.replaceChildren(
    ...state.index.sources.map((s) =>
      el("button", {
        type: "button",
        role: "tab",
        "aria-selected": String(s.id === state.source),
        onclick: () => selectSource(s.id),
      },
      el("span", { text: s.kind === "range" ? t("rangeTabName") : pick(s.name).replace(/\s*\(.*\)$/, "") }),
      el("span", { class: "region", text: s.kind === "range" ? t("rangeTabSub")
        : t("region_" + s.region) + (s.kind === "streaming" ? " · " + t("streaming") : s.kind === "cover" ? " · YouTube" : "") }))
    )
  );
}

// Plain-text note on where the open tab's data comes from; the VTuber tab also credits
// the playlist's curator (linked to their channel) and links to the playlist.
const CURATORS = {
  vtuber: { name: "語風薯薯", url: "https://www.youtube.com/channel/UCLHSj-ZnzmpQlZuUcnXMoVg" },
};

function renderSourceIntro() {
  const box = $("#source-intro");
  const s = state.index.sources.find((x) => x.id === state.source);
  box.hidden = !s || !I18N[DEFAULT_LANG]["intro_" + s.id];
  if (box.hidden) return;
  const parts = [el("span", { text: t("intro_" + s.id) })];
  const thanks = el("span", { class: "intro-thanks" });
  const curator = CURATORS[s.id];
  if (I18N[state.lang]["introThanks_" + s.id] && curator) {
    const [before, after] = t("introThanks_" + s.id).split("{curator}");
    thanks.append(el("span", {}, before,
      el("a", { class: "intro-curator", href: curator.url, target: "_blank", rel: "noopener", text: curator.name }),
      after ?? ""));
  }
  if (I18N[state.lang]["introLink_" + s.id]) {
    thanks.append(el("a", { class: "intro-link", href: s.site_url, target: "_blank", rel: "noopener",
                            text: t("introLink_" + s.id) }));
  }
  if (thanks.childNodes.length) parts.push(thanks);
  box.replaceChildren(...parts);
}

function renderChartPills(data) {
  const nav = $("#charts");
  nav.replaceChildren(
    ...data.charts.map((c) =>
      el("button", {
        type: "button",
        "aria-pressed": String(c.id === state.chart),
        onclick: () => selectChart(c.id),
        text: pick(c.title),
      })
    )
  );
  nav.querySelector('[aria-pressed="true"]')?.scrollIntoView({ block: "nearest", inline: "nearest" });
}

function changeCell(row, chart) {
  if (row.is_new === true) return el("span", { class: "new", text: t("newEntry") });
  if (row.last_rank == null) {
    return el("span", { class: "none", title: t("noPrev"), "aria-label": t("noPrev"), text: "–" });
  }
  const diff = row.last_rank - row.rank;
  const title = t("prevRank", { n: row.last_rank });
  if (diff > 0) return el("span", { class: "up", title, text: `↑${diff}` });
  if (diff < 0) return el("span", { class: "down", title, text: `↓${-diff}` });
  return el("span", { class: "same", title, text: "→" });
}

/* ---------- embedded players ---------- */

const PLAYER = {
  apple: {
    service: "Apple Music",
    height: 175,
    allow: "autoplay *; encrypted-media *; clipboard-write",
    sandbox: "allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation",
  },
  kkbox: { service: "KKBOX", height: 112, allow: "autoplay; encrypted-media", sandbox: null },
  spotify: {
    service: "Spotify",
    height: 152,
    allow: "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture",
    sandbox: null,
  },
};

let openPlayer = null; // { row: <tr>, button }

function closePlayer() {
  if (!openPlayer) return;
  openPlayer.row.remove();
  openPlayer.button.setAttribute("aria-expanded", "false");
  openPlayer = null;
}

function togglePlayer(songRow, button, kind, src, query) {
  const reopen = !(openPlayer && openPlayer.button === button);
  closePlayer();
  if (!reopen) return;
  const cfg = PLAYER[kind];
  const iframe = el("iframe", {
    class: `player player-${kind}`,
    src,
    title: t("playerTitle", { service: cfg.service, q: query }),
    allow: cfg.allow,
    sandbox: cfg.sandbox,
    loading: "eager",
    referrerpolicy: "strict-origin-when-cross-origin",
  });
  iframe.style.height = cfg.height + "px";
  const row = el("tr", { class: "player-row" }, el("td", { colspan: "2", class: "player-cell" }, iframe));
  songRow.after(row);
  button.setAttribute("aria-expanded", "true");
  openPlayer = { row, button };
}

const INFO_ROLES = ["lyricist", "composer", "arranger", "producer"];
const INFO_SRC_URL = {
  ncl: (info) => info.ncl ? `https://isrc-web.ncl.edu.tw/C100/C102/${info.ncl}` : "https://isrc-web.ncl.edu.tw/C200/C200",
  mb: (info) => info.mb ? `https://musicbrainz.org/recording/${info.mb}` : null,
  apple: () => null,
};

function names(list, max = 99) {
  const shown = list.slice(0, max).join(t("nameSep"));
  return list.length > max ? shown + " …" : shown;
}

// Links to licensed lyrics pages only: lyrics are copyrighted, so the site never copies them.
function lyricsLinks(row) {
  const out = el("span", {});
  const link = (href, key) => el("a", { href, target: "_blank", rel: "noopener", text: `${t(key)} ↗` });
  if (row.kkbox) out.append(link(`https://www.kkbox.com/tw/tc/song/${encodeURIComponent(row.kkbox)}`, "lyricsKkbox"));
  else out.append(link("https://www.kkbox.com/tw/tc/search?q=" + encodeURIComponent(songQuery(row)), "lyricsKkboxSearch"));
  if (sourceRegion() === "jp" || /[\u3040-\u30ff]/.test(row.title || "")) {
    out.append(" · ", link("https://www.uta-net.com/search/?Aselect=2&Bselect=3&Keyword=" + encodeURIComponent(row.title || ""), "lyricsUtaNet"));
  }
  return out;
}

const NOTE_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const noteName = (midi) => `${NOTE_NAMES[midi % 12]}${Math.floor(midi / 12) - 1}`;

function keyAdvice(item) {
  if (item.v === "ok") return "";
  if (item.key === undefined) return t("keyNone");
  const parts = [];
  if (item.oct > 0) parts.push(t("octUp"));
  if (item.oct < 0) parts.push(t("octDown"));
  if (item.key > 0) parts.push(t("keyUp", { n: item.key }));
  if (item.key < 0) parts.push(t("keyDown", { n: -item.key }));
  return parts.join(t("keyJoin"));
}

// "Fits any voice", or "Female voice · male high", or both verdicts when neither fits.
function fitText(r) {
  const verdict = (g) => t("voiceVerdict", { g: t(`voice_${g}`), v: t(`v_${r[g].v}`) });
  if (r.fit === "both") return t("fit_both");
  if (r[r.fit]?.v === "ok") return `${t(`fit_${r.fit}`)} · ${verdict(r.fit === "m" ? "f" : "m")}`;
  return ["m", "f"].map(verdict).join(" · ");
}

// Comfortable top and "high" limit per voice: the same zones as scraper/singrange.py (a test keeps them equal).
const VOICE_ZONES = { m: [45, 66, 69], f: [53, 72, 76] };
const BAR_SCALE = [43, 82];   // G2 to A5: the mini bar in the list uses one scale for every song
const KEYS_SCALE = [40, 89];  // E2 to E6: the keyboard leaves room for a key change of up to 7 either way
const MAX_SHIFT = 7;
const BLACK_KEYS = new Set([1, 3, 6, 8, 10]);

function zoneVerdict(low, high, [lo, hi, hard]) {
  const tooLow = low < lo, tooHigh = high > hi;
  if (tooLow && tooHigh) return "wide";
  if (tooHigh) return high > hard ? "vhigh" : "high";
  return tooLow ? "low" : "ok";
}

// Verdict for one voice at a given range, plus "an octave down is comfortable" when that fixes it.
function shiftedVerdict(g, low, high) {
  const zone = VOICE_ZONES[g];
  const v = zoneVerdict(low, high, zone);
  let text = t("voiceVerdict", { g: t(`voice_${g}`), v: t(`v_${v}`) });
  if (v !== "ok") {
    const oct = [-12, 12].find((o) => zoneVerdict(low + o, high + o, zone) === "ok");
    if (oct) text += t("octFits", { o: t(oct < 0 ? "octDown" : "octUp") });
  }
  return { v, text };
}

// Position of the semitones [from, to) on a scale, as CSS left and width.
function span(from, to, [a, b]) {
  const pos = (m) => (Math.min(Math.max(m, a), b) - a) / (b - a) * 100;
  return `left:${pos(from).toFixed(2)}%;width:${(pos(to) - pos(from)).toFixed(2)}%`;
}

// Small keyboard icon for the "open the keyboard" chip.
function pianoIcon() {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 14 10");
  svg.setAttribute("aria-hidden", "true");
  const rect = (x, y, w, h, fill) => {
    const r = document.createElementNS(ns, "rect");
    for (const [k, v] of Object.entries({ x, y, width: w, height: h, fill })) r.setAttribute(k, v);
    svg.append(r);
  };
  rect(0.5, 0.5, 13, 9, "none");
  svg.lastChild.setAttribute("stroke", "currentColor");
  for (const x of [3.5, 6.75, 10]) rect(x, 0.5, 0.6, 9, "currentColor");  // gaps between four white keys
  for (const x of [2.6, 5.85]) rect(x, 0.5, 2.2, 5.5, "currentColor");    // two black keys
  return svg;
}

const rangeText = (low, high) => `${noteName(low)}–${noteName(high)}`;

// Mini bar beside the notes: tinted comfortable zones for male and female voices, the chorus on top.
function rangeBar(r) {
  const seg = (cls, from, to) => el("span", { class: cls, style: span(from, to, BAR_SCALE) });
  return el("span", { class: "range-bar", role: "img", "aria-label": t("rangeBarLabel", { r: rangeText(r.low, r.high), fit: fitText(r) }) },
    seg("rb-zone rb-m", VOICE_ZONES.m[0], VOICE_ZONES.m[1] + 1),
    seg("rb-zone rb-f", VOICE_ZONES.f[0], VOICE_ZONES.f[1] + 1),
    seg("rb-song", r.low, r.high + 1));
}

// Keyboard with each voice's comfortable and high zones, the chorus notes lit, and a key slider.
// Piano layout: white keys side by side, each black key narrower and centred on the gap between two whites.
// Returns a note's [left, right] edge in percent of the keyboard width.
function pianoLayout([a, b]) {
  const whites = [];
  for (let m = a; m < b; m++) if (!BLACK_KEYS.has(m % 12)) whites.push(m);
  const w = 100 / whites.length;
  const box = (m) => {
    const i = whites.indexOf(BLACK_KEYS.has(m % 12) ? m + 1 : m);
    return BLACK_KEYS.has(m % 12) ? [i * w - w * 0.3, i * w + w * 0.3] : [i * w, (i + 1) * w];
  };
  // From the left edge of the lowest note to the right edge of the highest, as CSS left and width.
  const edges = (left, right) => `left:${left.toFixed(2)}%;width:${(right - left).toFixed(2)}%`;
  const spanNotes = (lo, hi) => edges(box(Math.max(lo, a))[0], box(Math.min(hi, b - 1))[1]);
  // A zone that continues right after the note `after`, so neighbouring zones never overlap.
  const spanAfter = (after, hi) => edges(box(after)[1], box(Math.min(hi, b - 1))[1]);
  return { box, spanNotes, spanAfter };
}

// Keyboard with each voice's comfortable and high zones, the chorus notes lit, and a key slider.
function rangeKeys(r) {
  const [a, b] = KEYS_SCALE;
  const { box, spanNotes, spanAfter } = pianoLayout(KEYS_SCALE);
  const lanes = ["m", "f"].flatMap((g) => {
    const [lo, hi, hard] = VOICE_ZONES[g];
    return [el("span", { class: "rk-label", text: t(`voice_${g}`) }),
      el("span", { class: "rk-track" },
        el("span", { class: `rk-ok rk-${g}`, style: spanNotes(lo, hi) }),
        el("span", { class: "rk-high", style: spanAfter(hi, hard) }))];
  });
  const keys = [];
  const ticks = [];
  for (let m = a; m < b; m++) {
    const black = BLACK_KEYS.has(m % 12);
    const [left, right] = box(m);
    keys.push(el("span", black
      ? { class: "rk-key rk-black", style: `left:${left.toFixed(2)}%;width:${(right - left).toFixed(2)}%` }
      : { class: "rk-key rk-white" }));
    if (m % 12 === 0) ticks.push(el("span", { class: "rk-tick", style: `left:${((left + right) / 2).toFixed(2)}%`, text: noteName(m) }));
  }
  const board = el("span", { class: "rk-keys", role: "img" }, ...keys);
  const legend = el("span", { class: "rk-legend" },
    el("span", { class: "rk-swatch rk-swatch-ok" }), t("v_ok"),
    el("span", { class: "rk-swatch rk-swatch-high" }), t("v_high"),
    el("span", { class: "rk-swatch rk-swatch-song" }), t("rangeLegendSong"));

  const slider = el("input", { type: "range", min: -MAX_SHIFT, max: MAX_SHIFT, step: 1, value: 0, "aria-label": t("rangeShift") });
  const shown = el("output", { class: "rk-shift" });
  const notes = el("span", { class: "range-notes" });
  const verdicts = el("span", { class: "rk-verdicts", "aria-live": "polite" });
  const presets = [el("button", { type: "button", class: "rk-apply", "data-k": 0, text: t("rangeOriginal") })];
  for (const g of ["m", "f"]) {
    if (r[g].v !== "ok" && r[g].key !== undefined && r[g].key !== 0) {
      presets.push(el("button", { type: "button", class: "rk-apply", "data-k": r[g].key, text: t("rangeApply", { g: t(`voice_${g}`) }) }));
    }
  }
  const update = () => {
    const k = Number(slider.value);
    const low = r.low + k, high = r.high + k;
    keys.forEach((key, i) => key.classList.toggle("on", a + i >= low && a + i <= high));
    const label = k === 0 ? t("rangeOriginal") : t(k > 0 ? "keyUp" : "keyDown", { n: Math.abs(k) });
    shown.textContent = label;
    slider.setAttribute("aria-valuetext", label);
    notes.textContent = rangeText(low, high);
    board.setAttribute("aria-label", t("rangeKeysLabel", { r: rangeText(low, high) }));
    verdicts.replaceChildren(...["m", "f"].map((g) => {
      const { v, text } = shiftedVerdict(g, low, high);
      return el("span", { class: `rk-verdict v-${v}`, text });
    }));
    for (const p of presets) p.setAttribute("aria-pressed", String(Number(p.dataset.k) === k));
  };
  slider.addEventListener("input", update);
  for (const p of presets) p.addEventListener("click", () => { slider.value = p.dataset.k; update(); });
  update();
  return [
    el("span", { class: "rk" }, ...lanes, el("span"), board, el("span"), el("span", { class: "rk-ticks", "aria-hidden": "true" }, ...ticks)),
    el("span", { class: "rk-controls" }, el("span", { class: "rk-shift-label", text: t("rangeShift") }), slider, shown, ...presets),
    el("span", { class: "rk-result" }, notes, verdicts),
    legend,
  ];
}

// Lowest-highest note, a mini bar and who it suits stay in view; the keyboard and key advice open from them.
function rangeBlock(row) {
  const r = row.range;
  if (!r) return null;
  const fit = r.fit === "both" || r[r.fit]?.v === "ok" ? r.fit : "none";
  const line = el("span", { class: "info-brief" },
    el("b", { text: t("rangeLabel") }), " ",
    el("span", { class: "range-notes", text: rangeText(r.low, r.high) }),
    rangeBar(r),
    el("span", { class: "sep", "aria-hidden": "true", text: "·" }),
    el("span", { class: `range-fit fit-${fit}`, text: fitText(r) }),
    el("span", { class: "range-open" }, pianoIcon(), t("rangeOpen")));
  // The keyboard is built on first open: a chart page has a hundred songs and most stay closed.
  const viz = el("dd", { class: "range-viz" });
  const more = [viz];
  const add = (label, value) => more.push(el("dt", { text: label }), el("dd", {}, value));
  add(t("rangeSpan"), t("rangeSemis", { n: r.high - r.low }));
  for (const g of ["m", "f"]) {
    const advice = keyAdvice(r[g]);
    add(t(`voice_${g}`), `${t(`v_${r[g].v}`)}${advice ? t("keyJoin") + advice : ""}`);
  }
  more.push(el("dd", { class: "range-note", text: t("rangeNote") }));
  return el("details", {
    class: "song-info song-range",
    ontoggle: (e) => { if (e.currentTarget.open && !viz.firstChild) viz.append(...rangeKeys(r)); },
  },
    el("summary", { title: t("rangeHint") }, line),
    el("dl", { class: "info-more" }, ...more));
}

// Year, label, lyricist and composer stay in view; everything else opens from them.
function infoBlock(row) {
  const info = row.info;
  if (!info) return null;
  const same = info.lyricist && info.composer && info.lyricist.join() === info.composer.join();
  const brief = [];
  if (info.year) brief.push(el("span", { class: "info-year", title: t("infoYear"), text: info.year }));
  if (info.label) brief.push(el("span", { class: "info-label", title: t("infoLabel"), text: info.label }));
  if (same) {
    brief.push(el("span", {}, el("b", { text: t("infoWriter") }), " ", names(info.lyricist, 3)));
  } else {
    if (info.lyricist) brief.push(el("span", {}, el("b", { text: t("infoLyricist") }), " ", names(info.lyricist, 3)));
    if (info.composer) brief.push(el("span", {}, el("b", { text: t("infoComposer") }), " ", names(info.composer, 3)));
  }

  const more = [];
  const add = (key, value) => { if (value) more.push(el("dt", { text: t(key) }), el("dd", {}, value)); };
  if (same) {
    if (info.lyricist.length > 3) add("infoWriter", names(info.lyricist));
  } else {
    if (info.lyricist?.length > 3) add("infoLyricist", names(info.lyricist));
    if (info.composer?.length > 3) add("infoComposer", names(info.composer));
  }
  if (info.arranger) add("infoArranger", names(info.arranger));
  if (info.producer) add("infoProducer", names(info.producer));
  if (info.mix) add("infoMix", names(info.mix));
  if (info.recording) add("infoRecording", names(info.recording));
  if (info.mastering) add("infoMastering", names(info.mastering));
  add("infoAlbum", info.album);
  add("infoReleased", info.released && info.released.length > 4 ? info.released : null);
  add("infoMaker", info.maker);
  add("infoType", info.type);
  add("infoIsrc", info.isrc);
  add("infoCopyright", info.copyright);
  add("infoLyrics", lyricsLinks(row));
  if (info.src?.length) {
    const dd = el("span", {});
    info.src.forEach((s, i) => {
      if (i) dd.append(" · ");
      const url = INFO_SRC_URL[s]?.(info);
      dd.append(url ? el("a", { href: url, target: "_blank", rel: "noopener", text: `${t(`infoSrc_${s}`)} ↗` })
                    : t(`infoSrc_${s}`));
    });
    add("infoSources", dd);
  }
  if (!brief.length && !more.length) return null;

  const line = el("span", { class: "info-brief" });
  brief.forEach((node, i) => { if (i) line.append(el("span", { class: "sep", "aria-hidden": "true", text: "·" })); line.append(node); });
  if (!more.length) return el("div", { class: "song-info" }, line);
  return el("details", { class: "song-info" },
    el("summary", { title: t("infoMore") }, line),
    el("dl", { class: "info-more" }, ...more));
}

function genreTag(row) {
  if (!row.genre) return null;
  const g = genreInfo(row.genre);
  const tag = el("span", { class: "tag", title: t("genreHint", { g: g.label }), text: g.label });
  tag.style.setProperty("--h", String(g.hue));
  return tag;
}

// VTuber covers: who covered the song, newest first; each name opens that cover.
const coverArtistsShown = () => (window.matchMedia("(max-width: 600px)").matches ? 4 : 6);
function coverArtists(row) {
  if (!row.performers?.length) return null;
  const chip = ([name, video]) => el("a", {
    class: "cover-artist",
    href: `https://www.youtube.com/watch?v=${encodeURIComponent(video)}`,
    target: "_blank",
    rel: "noopener",
    title: t("coverArtistHint", { name }),
    text: name,
  });
  const shown = row.performers.slice(0, coverArtistsShown()).map(chip);
  const rest = row.performers.slice(coverArtistsShown());
  const line = el("div", { class: "cover-artists" }, el("span", { class: "cover-artists-label", text: t("coverArtists") }), ...shown);
  if (rest.length) {
    const more = el("button", {
      type: "button",
      class: "cover-artist cover-more",
      "aria-label": t("coverMoreAria", { n: rest.length }),
      text: `+${rest.length}`,
      onclick: () => more.replaceWith(...rest.map(chip)),
    });
    line.append(more);
  }
  return line;
}

function songCell(row) {
  const titleNode = row.song_url
    ? el("a", { href: row.song_url, target: "_blank", rel: "noopener", text: row.title })
    : row.title;
  // "--": a VTuber cover whose original artist nothing confirms (see scraper/sources/vtuber.py)
  const sub = el("div", { class: "song-sub" }, row.artist || "--");
  if (row.song_no) sub.append(el("span", { class: "song-no", title: t("songNo"), text: `#${row.song_no}` }));
  if (row.covers) {
    // VTuber covers: how many times the song was covered; opens the newest cover.
    sub.append(el("a", {
      class: "covers",
      href: `https://www.youtube.com/watch?v=${encodeURIComponent(row.cover_video)}`,
      target: "_blank",
      rel: "noopener",
      title: t("coversHint", { n: row.covers }),
      text: t("coversCount", { n: row.covers }),
    }));
  }
  if (row.bpm) sub.append(el("span", { class: "bpm", title: t("bpmHint"), text: `${row.bpm} BPM` }));
  const head = el("div", { class: "song-title" }, titleNode);
  for (const tag of [genreTag(row), ...hashtagTags(row)]) if (tag) head.append(" ", tag);
  return [head, sub, coverArtists(row), rangeBlock(row), infoBlock(row)];
}

function linkRow(row, songRow) {
  const q = songQuery(row);
  const yt = el("a", {
    class: "btn yt",
    href: youtubeUrl(row),
    target: "_blank",
    rel: "noopener",
    "aria-label": t("ytAria", { q }),
  });
  yt.innerHTML = YT_ICON;
  yt.append(el("span", { text: t("ytSearch") }));

  const links = [yt];
  for (const [kind, info] of [["apple", appleLink(row)], ["kkbox", kkboxLink(row)], ["spotify", spotifyLink(row)]]) {
    if (info.direct) {
      // Opens the official player under this song; ctrl/cmd-click still opens the page.
      const link = el("a", {
        class: `btn ${kind}`,
        href: info.href,
        target: "_blank",
        rel: "noopener",
        role: "button",
        "aria-expanded": "false",
        title: t("closePlayer"),
      }, brandIcon(kind), el("span", { text: info.label }));
      link.addEventListener("click", (ev) => {
        if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button !== 0) return;
        ev.preventDefault();
        togglePlayer(songRow, link, kind, info.embed, q);
      });
      links.push(link);
    } else {
      links.push(el("a", {
        class: `btn ${kind} search`,
        href: info.href,
        target: "_blank",
        rel: "noopener",
        title: t("searchHint", { q }),
      }, brandIcon(kind), el("span", { text: info.label })));
    }
  }
  return el("div", { class: "song-links" }, ...links);
}

// SongEval aesthetic scores, 1 to 5 each: row.aes = [coherence, musicality, memorability,
// clarity, naturalness]. Shown as stars with the average of the five as the overall score.
const AES_KEYS = ["coh", "mus", "mem", "cla", "nat"];

function stars(score, size) {
  const pct = (Math.min(Math.max(score, 0), 5) / 5) * 100;
  return el("span", { class: `stars stars-${size}`, "aria-hidden": "true" },
    "★★★★★",
    el("span", { class: "stars-fill", style: `width:${pct.toFixed(1)}%`, text: "★★★★★" }));
}

function scoreBlock(row) {
  const s = row.aes;
  if (!Array.isArray(s) || s.length !== AES_KEYS.length || !s.every(Number.isFinite)) return null;
  const avg = s.reduce((a, b) => a + b, 0) / s.length;
  const fmt = (n) => n.toFixed(1);
  const dims = AES_KEYS.map((k, i) => el("div", { class: "aes-dim", title: t("aes_" + k) + t("colon") + t("aesDim_" + k) },
    el("span", { class: "aes-name", text: t("aes_" + k) }),
    stars(s[i], "sm"),
    el("span", { class: "aes-num", text: fmt(s[i]) })));
  const label = t("aesAria", { avg: fmt(avg), list: AES_KEYS.map((k, i) => `${t("aes_" + k)} ${fmt(s[i])}`).join(t("listJoin")) });
  return el("div", { class: "aes", role: "group", "aria-label": label },
    el("div", { class: "aes-total", title: t("aesHint") },
      el("span", { class: "aes-label", text: t("aesTotal") }),
      el("strong", { class: "aes-avg", text: fmt(avg) }),
      stars(avg, "lg")),
    el("div", { class: "aes-dims" }, ...dims));
}

// Long charts (the VTuber covers list every song) render 100 rows at a time; the next
// batch is added when its "show more" row scrolls near the screen, or when it is clicked.
const ROWS_PER_BATCH = 100;
let moreRowsObserver = null;

function renderRows(chart, tbody, start) {
  if (start === 0) moreRowsObserver?.disconnect();
  const frag = document.createDocumentFragment();
  const end = Math.min(start + ROWS_PER_BATCH, chart.rows.length);
  for (const row of chart.rows.slice(start, end)) {
    // The song's details, with its aesthetic scores (when known) in a column on the right.
    const main = el("div", { class: "song-main" }, ...songCell(row));
    if (chart.kind === RANGE_ID) main.insertBefore(seenLine(row), main.children[2] ?? null);
    const score = scoreBlock(row);
    const body = el("div", { class: "song-body" }, coverArt(row), main);
    const songCellNode = el("td", { class: score ? "col-song has-aes" : "col-song" }, body, score);
    const tr = el("tr", { class: row.rank <= 3 ? "podium" : null },
      el("td", { class: "col-rank" },
        el("div", { class: "rank-num", text: String(row.rank) }),
        el("div", { class: "rank-change" }, chart.kind === RANGE_ID ? keyCell(row) : changeCell(row, chart))),
      songCellNode);
    main.append(linkRow(row, tr));
    frag.append(tr);
  }
  if (end < chart.rows.length) {
    const button = el("button", { type: "button", class: "more-rows", text: t("moreRows", { n: chart.rows.length - end }) });
    const tr = el("tr", { class: "more-row" }, el("td", { colspan: "2" }, button));
    const next = () => {
      moreRowsObserver?.disconnect();
      tr.remove();
      renderRows(chart, tbody, end);
    };
    button.addEventListener("click", next);
    if ("IntersectionObserver" in window) {
      moreRowsObserver = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) next();
      }, { rootMargin: "800px 0px" });
      moreRowsObserver.observe(tr);
    }
    frag.append(tr);
  }
  tbody.append(frag);
}

function renderChart(data) {
  const chart = data.charts.find((c) => c.id === state.chart);
  const meta = $("#meta");
  const notice = $("#notice");
  const tbody = $("#rows");
  const empty = $("#empty");

  if (!chart) {
    meta.replaceChildren();
    tbody.replaceChildren();
    notice.hidden = true;
    empty.textContent = t("empty");
    empty.hidden = false;
    return;
  }

  const parts = [];
  if (chart.period) parts.push(el("span", {}, t("period") + t("colon"), el("strong", { text: chart.period })));
  if (chart.fetched_at) parts.push(el("span", { text: t("fetched") + t("colon") + formatTime(chart.fetched_at) }));
  if (chart.source_url) {
    parts.push(el("a", { href: chart.source_url, target: "_blank", rel: "noopener", text: `${t("official")} ↗` }));
  }
  meta.replaceChildren(...parts);

  const notes = [];
  if (chart.stale) notes.push(t("stale", { time: formatTime(chart.fetched_at) }));
  if (chart.rank_change === "history" && chart.rows.every((r) => r.last_rank == null && r.is_new == null)) {
    notes.push(t("changeFromHistory"));
  }
  notice.textContent = notes.join(" ");
  notice.hidden = notes.length === 0;

  openPlayer = null; // the old player row goes away with the old rows
  tbody.replaceChildren();
  renderRows(chart, tbody, 0);
  empty.hidden = chart.rows.length > 0;
  if (!chart.rows.length) empty.textContent = t("empty");
}

function showMessage(text) {
  $("#meta").replaceChildren();
  $("#notice").hidden = true;
  $("#rows").replaceChildren();
  $("#empty").textContent = text;
  $("#empty").hidden = false;
}

/* ---------- range finder ---------- */

// A tab of its own built from data/range.json (scraper/rangeindex.py): every charted song with a
// chorus range, filtered by the visitor's lowest and highest note. The filter lives in the query
// string (?low=C3&high=G4&shift=2&region=tw) so a search can be shared, bookmarked or linked to.
const RANGE_ID = "range";
const PICK_NOTES = [36, 84];  // C2 to C6 in the note menus
const NOTE_INDEX = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

// "C3", "F#4", "Bb3", "B♭3", "c#4" or a MIDI number such as "48" -> MIDI number, else null.
function parseNote(text) {
  const s = String(text ?? "").trim().replace(/♯/g, "#").replace(/♭/g, "b");
  if (/^\d{2,3}$/.test(s)) {
    const n = Number(s);
    return n >= 12 && n <= 120 ? n : null;
  }
  const m = /^([A-Ga-g])([#b]?)(-?\d)$/.exec(s);
  if (!m) return null;
  const n = (Number(m[3]) + 1) * 12 + NOTE_INDEX[m[1].toUpperCase()] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0);
  return n >= 12 && n <= 120 ? n : null;
}

// The filter from a query string, or null when it sets none of it.
function readRangeParams(search) {
  const q = new URLSearchParams(search);
  if (!["low", "high", "shift", "region"].some((k) => q.has(k))) return null;
  let low = parseNote(q.get("low")), high = parseNote(q.get("high"));
  if (low != null && high != null && low > high) [low, high] = [high, low];
  const shift = Math.min(Math.max(Number.parseInt(q.get("shift") ?? "0", 10) || 0, 0), MAX_SHIFT);
  const region = ["tw", "jp"].includes(q.get("region")) ? q.get("region") : "all";
  return { low, high, shift, region };
}

// The query string for a filter (other parameters such as ?lang= are kept).
function rangeSearch(f) {
  const q = new URLSearchParams(location.search);
  for (const k of ["low", "high", "shift", "region"]) q.delete(k);
  if (f) {
    if (f.low != null) q.set("low", noteName(f.low));
    if (f.high != null) q.set("high", noteName(f.high));
    if (f.shift) q.set("shift", String(f.shift));
    if (f.region !== "all") q.set("region", f.region);
  }
  const s = q.toString();
  return s ? `?${s}` : "";
}

// The smallest key change (0 first) that puts the chorus inside the filter, nearest the middle
// of the visitor's range when two work equally well; null when none within the allowed shift.
function fitShift(r, f) {
  const mid = f.low != null && f.high != null ? (f.low + f.high) / 2 : null;
  for (let n = 0; n <= f.shift; n++) {
    const ok = [...new Set([-n, n])].filter((k) =>
      (f.low == null || r.low + k >= f.low) && (f.high == null || r.high + k <= f.high));
    if (ok.length) {
      return mid == null ? ok[0] : ok.sort((a, b) => Math.abs((r.low + r.high) / 2 + a - mid) - Math.abs((r.low + r.high) / 2 + b - mid))[0];
    }
  }
  return null;
}

function rangeRows(data, f) {
  const regionOf = Object.fromEntries(state.index.sources.map((s) => [s.id, s.region]));
  const out = [];
  for (const row of data.rows) {
    if (f.region !== "all" && !row.seen.some(([src]) => regionOf[src] === f.region)) continue;
    const key = fitShift(row.range, f);
    if (key == null) continue;
    out.push({ ...row, key });
  }
  // Songs that fit as they are first; the list is already in popularity order (scraper/rangeindex.py).
  out.sort((a, b) => Math.abs(a.key) - Math.abs(b.key));
  return out.map((row, i) => ({ ...row, rank: i + 1 }));
}

function keyCell(row) {
  const r = rangeText(row.range.low + row.key, row.range.high + row.key);
  if (!row.key) return el("span", { class: "key-shift key-zero", title: t("keyOriginalHint", { r }), text: t("keyOriginal") });
  const s = row.key > 0 ? `+${row.key}` : `−${-row.key}`;
  return el("span", { class: "key-shift", title: t("keyShiftHint", { s, r }), text: s });
}

// "Charts: KKBOX 華語單曲日榜 #2 · JOYSOUND 動畫週榜 #3": links to where the song is charting.
function seenLine(row) {
  const names = Object.fromEntries(state.index.sources.map((s) => [s.id, s.name]));
  const titles = state.cache.get(RANGE_ID + ":titles") || {};
  const line = el("div", { class: "seen" }, el("span", { class: "seen-label", text: t("seenLabel") }));
  for (const [src, chart, rank] of row.seen.slice(0, 3)) {
    line.append(el("a", { class: "seen-chip", href: `#${src}/${chart}`,
                          text: `${pick(names[src]).replace(/\s*\(.*\)$/, "")} ${pick(titles[`${src}/${chart}`] ?? "")} #${rank}` }));
  }
  if (row.seen.length > 3) line.append(el("span", { class: "seen-more", text: `+${row.seen.length - 3}` }));
  return line;
}

function noteSelect(id, value) {
  const select = el("select", { id, onchange: () => updateRange() });
  select.append(el("option", { value: "", text: t("rfAny") }));
  // A note from the address outside the menu (?low=A1) still gets an entry, so the form shows it.
  const notes = [];
  for (let m = PICK_NOTES[0]; m <= PICK_NOTES[1]; m++) notes.push(m);
  if (value != null && !notes.includes(value)) notes.push(value);
  for (const m of notes.sort((a, b) => a - b)) {
    select.append(el("option", { value: String(m), text: noteName(m), selected: m === value }));
  }
  return select;
}

function renderRangeForm() {
  const f = state.range;
  const box = $("#range-filter");
  const field = (label, control) => el("label", { class: "rf-field" }, el("span", { text: label }), control);
  const shift = el("select", { id: "rf-shift", onchange: () => updateRange() });
  for (let n = 0; n <= MAX_SHIFT; n++) {
    shift.append(el("option", { value: String(n), text: n ? t("rfShiftN", { n }) : t("rfShift0"), selected: n === f.shift }));
  }
  const region = el("select", { id: "rf-region", onchange: () => updateRange() });
  for (const r of ["all", "tw", "jp"]) {
    region.append(el("option", { value: r, text: r === "all" ? t("rfRegionAll") : t("region_" + r), selected: r === f.region }));
  }
  const preset = (g) => el("button", { type: "button", class: "rf-preset", onclick: () => {
    state.range = { ...state.range, low: VOICE_ZONES[g][0], high: VOICE_ZONES[g][1] };
    render();
  }, text: `${t("rfPreset_" + g)} ${rangeText(VOICE_ZONES[g][0], VOICE_ZONES[g][1])}` });
  box.replaceChildren(
    el("div", { class: "rf-row" },
      field(t("rfLow"), noteSelect("rf-low", f.low)),
      el("span", { class: "rf-dash", text: "–" }),
      field(t("rfHigh"), noteSelect("rf-high", f.high)),
      field(t("rfShift"), shift),
      field(t("rfRegion"), region)),
    el("div", { class: "rf-row rf-presets" },
      el("span", { class: "rf-presets-label", text: t("rfPresets") }),
      preset("m"), preset("f"),
      el("button", { type: "button", class: "rf-preset rf-clear", onclick: () => {
        state.range = { low: null, high: null, shift: 0, region: "all" };
        render();
      }, text: t("rfClear") })));
  box.hidden = false;
}

function updateRange() {
  const num = (id) => ($(id).value === "" ? null : Number($(id).value));
  let low = num("#rf-low"), high = num("#rf-high");
  if (low != null && high != null && low > high) [low, high] = [high, low];
  state.range = { low, high, shift: Number($("#rf-shift").value), region: $("#rf-region").value };
  render();
}

async function renderRangeFinder(token) {
  $("#charts").hidden = true;
  renderRangeForm();
  let data;
  try {
    if (!state.cache.has(RANGE_ID)) showMessage(t("loading"));
    data = await loadSource(RANGE_ID);
  } catch (err) {
    console.error(err);
    if (token === renderToken) showMessage(t("loadError"));
    return;
  }
  if (token !== renderToken) return;
  state.cache.set(RANGE_ID + ":titles", data.titles);
  writeHash();
  const rows = rangeRows(data, state.range);
  const meta = [el("span", { text: t("rfCount", { n: rows.length, total: data.rows.length }) })];
  if (data.updated_at) meta.push(el("span", { text: t("rfUpdated") + t("colon") + formatTime(data.updated_at) }));
  $("#meta").replaceChildren(...meta);
  $("#notice").hidden = true;
  openPlayer = null;
  $("#rows").replaceChildren();
  renderRows({ kind: RANGE_ID, rows }, $("#rows"), 0);
  $("#empty").textContent = t("rfNone");
  $("#empty").hidden = rows.length > 0;
}

/* ---------- actions ---------- */

let renderToken = 0;

async function render() {
  const token = ++renderToken;
  applyStaticText();
  if (!state.index) return;
  renderSourceTabs();
  renderSourceIntro();
  // One column: the rank with its movement (or, in the range finder, the key change) under it.
  $("#ranking th.col-rank").textContent = t(state.source === RANGE_ID ? "colKey" : "colRank");
  if (state.source === RANGE_ID) {
    await renderRangeFinder(token);
    return;
  }
  $("#range-filter").hidden = true;
  $("#charts").hidden = false;
  let data;
  try {
    if (!state.cache.has(state.source)) showMessage(t("loading"));
    data = await loadSource(state.source);
  } catch (err) {
    console.error(err);
    if (token === renderToken) showMessage(t("loadError"));
    return;
  }
  if (token !== renderToken) return; // a newer selection won
  if (!data.charts.some((c) => c.id === state.chart)) state.chart = data.charts[0]?.id ?? null;
  writeHash();
  renderChartPills(data);
  renderChart(data);
}

function selectSource(id) {
  if (id === state.source) return;
  state.source = id;
  state.chart = null;
  render();
}

function selectChart(id) {
  state.chart = id;
  render();
}

function setLang(lang) {
  if (!LANGS.includes(lang) || lang === state.lang) return;
  state.lang = lang;
  storageSet("ktv-lang", lang);
  const url = new URL(location.href);
  if (url.searchParams.has("lang")) {
    url.searchParams.set("lang", lang);
    history.replaceState(null, "", url);
  }
  render();
}

// Live star count from the GitHub API (60 requests/hour per visitor IP; failures are ignored).
let starCount = null;

async function loadStars() {
  try {
    const res = await fetch("https://api.github.com/repos/Hikari-Tsai/ktv-charts", {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!res.ok) return;
    const n = (await res.json()).stargazers_count;
    if (Number.isInteger(n)) {
      starCount = n;
      renderStars();
    }
  } catch { /* offline or rate limited: keep the plain button */ }
}

function renderStars() {
  const badge = $("#star-count");
  const button = $("#star-btn");
  if (starCount == null || !badge || !button) return;
  badge.textContent = new Intl.NumberFormat(LOCALE[state.lang]).format(starCount);
  badge.hidden = starCount === 0;
  button.setAttribute("aria-label", t("starAria", { n: starCount }));
}

async function init() {
  state.lang = initialLang();
  for (const btn of document.querySelectorAll(".lang button")) {
    btn.addEventListener("click", () => setLang(btn.dataset.lang));
  }
  applyStaticText();
  loadStars();
  showMessage(t("loading"));
  try {
    state.index = await getJson("data/index.json");
  } catch (err) {
    console.error(err);
    showMessage(t("loadError"));
    return;
  }
  state.index.sources.push({ id: RANGE_ID, kind: RANGE_ID, region: "all", name: "", site_url: null });
  const ids = state.index.sources.map((s) => s.id);
  const fromHash = readHash();
  // "?high=F#4" typed without %23: the browser takes "#4" as the hash, so put it back.
  const octaveHash = /^#-?\d/.test(location.hash);
  const params = readRangeParams(location.search + (octaveHash ? "%23" + location.hash.slice(1) : ""));
  if (params) state.range = params;
  state.source = ids.includes(fromHash.source) ? fromHash.source
    : params && (!fromHash.source || octaveHash) ? RANGE_ID : ids[0];
  state.chart = fromHash.chart;
  window.addEventListener("hashchange", () => {
    const h = readHash();
    if (h.source === state.source && h.chart === state.chart) return;
    if (ids.includes(h.source)) state.source = h.source;
    state.chart = h.chart;
    render();
  });
  render();
}

init();
