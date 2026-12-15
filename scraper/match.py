"""Title/artist normalization shared by cross-source matching and the iTunes lookup."""

from __future__ import annotations

import re
import unicodedata
from difflib import SequenceMatcher

_BRACKETS = re.compile(r"\s*[\(\[（【〔｛{＜<].*?[\)\]）】〕｝}＞>]")
_SUBTITLE = re.compile(r"\s+[-‐–—~〜]\s*.*$")   # "曲名 - 影集主題曲", "怪獣の花唄 - replica -"
_FEAT = re.compile(r"\s+(feat\.?|ft\.?|featuring|with)\s+.*$", re.I)
_ARTIST_SPLIT = re.compile(r"\s*(?:、|,|，|&|＆|/|／|×|\+|;|\s(?:feat|ft)\.\s*|\s(?:feat|ft)\s)\s*", re.I)  # "supercell feat.初音ミク"
_BRACKET_TEXT = re.compile(r"[\(\[（【〔｛{＜<]([^\)\]）】〕｝}＞>]*)[\)\]）】〕｝}＞>]")
_NON_WORD = re.compile(r"[\W_]+")
_BAD_VERSION = re.compile(
    r"\b(live|instrumental|inst\.?|karaoke|off\s*vocal|backing\s*track|remix|mix|acoustic(\s*ver(sion)?)?|tv\s*size|cover)\b"
    r"|カラオケ|オフボーカル|伴奏|純音樂|演奏|ライブ|現場",
    re.I,
)


def nfkc(text: str | None) -> str:
    return unicodedata.normalize("NFKC", text or "").strip()


def clean_title(title: str | None) -> str:
    t = nfkc(title)
    t = _BRACKETS.sub("", t)
    t = _FEAT.sub("", t)
    t = _SUBTITLE.sub("", t)
    return t.strip() or nfkc(title)


def clean_artist(artist: str | None) -> str:
    a = _BRACKETS.sub("", nfkc(artist))
    return a.strip() or nfkc(artist)


def first_artist(artist: str | None) -> str:
    parts = [p for p in _ARTIST_SPLIT.split(clean_artist(artist)) if p and p.strip()]
    return parts[0].strip() if parts else clean_artist(artist)


def norm(text: str | None) -> str:
    return _NON_WORD.sub("", nfkc(text).casefold())


# Traditional Chinese -> Japanese shinjitai where the two use different code points, so a cover
# titled 晚餐歌 or 戀愛裁判 still matches 晩餐歌 / 恋愛裁判 on iTunes. Only for comparing; keys
# made with norm() stay as they are.
_KANJI_FOLD = str.maketrans({
    "妳": "你", "晚": "晩", "顏": "顔", "戀": "恋", "說": "説", "歲": "歳", "黑": "黒", "圖": "図", "樂": "楽", "戰": "戦", "單": "単",
    "劍": "剣", "國": "国", "會": "会", "體": "体", "氣": "気", "學": "学", "變": "変", "號": "号", "鐵": "鉄", "舊": "旧",
    "與": "与", "實": "実", "發": "発", "澤": "沢", "櫻": "桜", "聲": "声", "繪": "絵", "讀": "読", "廣": "広", "轉": "転",
    "傳": "伝", "亞": "亜", "惡": "悪", "惠": "恵", "壞": "壊", "戲": "戯", "歡": "歓", "權": "権", "擊": "撃", "殘": "残",
    "淚": "涙", "經": "経", "縣": "県", "續": "続", "艷": "艶", "處": "処", "豐": "豊", "醫": "医", "齒": "歯", "邊": "辺",
    "靈": "霊", "驗": "験", "髮": "髪", "雞": "鶏", "麥": "麦", "齡": "齢", "營": "営", "榮": "栄", "稱": "称", "絲": "糸",
    "參": "参", "嚴": "厳", "圓": "円", "團": "団", "壓": "圧", "拂": "払", "擇": "択", "歸": "帰", "溫": "温", "滿": "満",
    "燈": "灯", "爭": "争", "獸": "獣", "畫": "画", "盡": "尽", "禮": "礼", "縱": "縦", "聽": "聴", "臟": "臓", "舍": "舎",
    "莊": "荘", "萬": "万", "藏": "蔵", "蟲": "虫", "覺": "覚", "觀": "観", "譯": "訳", "賣": "売", "讚": "賛", "贊": "賛",
    "輕": "軽", "辭": "辞", "遲": "遅", "醉": "酔", "釋": "釈", "錢": "銭", "關": "関", "隱": "隠", "雙": "双", "雜": "雑",
    "霸": "覇", "顯": "顕", "驛": "駅", "默": "黙", "鹽": "塩", "黨": "党", "歐": "欧", "區": "区", "濱": "浜", "瀨": "瀬",
    "綠": "緑", "錄": "録", "黃": "黄", "內": "内", "戶": "戸", "稅": "税", "銳": "鋭", "悅": "悦", "閱": "閲", "吳": "呉",
    "姬": "姫", "涉": "渉", "步": "歩", "卷": "巻", "兔": "兎", "每": "毎", "德": "徳", "衞": "衛", "臺": "台", "裡": "裏",
    "麵": "麺", "狀": "状", "將": "将", "獎": "奨", "壯": "壮", "裝": "装", "爐": "炉", "蠶": "蚕", "碎": "砕", "晝": "昼",
    "寫": "写", "專": "専", "恆": "恒", "收": "収", "效": "効", "敘": "叙", "數": "数", "斷": "断", "曉": "暁", "曆": "暦",
    "歷": "歴", "淺": "浅", "濕": "湿", "瀧": "滝", "燒": "焼", "犧": "犠", "瑤": "瑶", "產": "産", "疊": "畳", "總": "総",
    "繩": "縄", "肅": "粛", "膽": "胆", "藝": "芸", "虛": "虚", "螢": "蛍", "觸": "触", "證": "証", "謠": "謡", "豫": "予",
    "貓": "猫", "賴": "頼", "踐": "践", "辯": "弁", "辨": "弁", "瓣": "弁", "遙": "遥", "鄉": "郷", "醬": "醤", "釀": "醸",
    "鑄": "鋳", "鑛": "鉱", "閒": "閑", "陷": "陥", "險": "険", "隨": "随", "靜": "静", "顛": "顚", "飮": "飲", "餘": "余",
    "驅": "駆", "騷": "騒", "鬥": "闘", "鬪": "闘", "齊": "斉", "齋": "斎", "龜": "亀", "兒": "児",
})


def fold(text: str | None) -> str:
    """norm() plus kanji variants folded together: fold("晚餐歌") == fold("晩餐歌")."""
    return norm(text).translate(_KANJI_FOLD)


def song_key(title: str | None, artist: str | None) -> str:
    """Identity of a song across sources: normalized clean title + full clean artist."""
    return norm(clean_title(title)) + "|" + norm(clean_artist(artist))


def artist_names(artist: str | None) -> list[str]:
    """The first artist plus any other name given in brackets: "太妍 (TAEYEON)" -> ["太妍", "TAEYEON"],
    "ryo (supercell)" -> ["ryo", "supercell"]. Stores and KTV charts often write only one of them."""
    out = [first_artist(artist)]
    for inner in _BRACKET_TEXT.findall(nfkc(artist)):
        name = first_artist(inner)
        if norm(name) and name not in out:
            out.append(name)
    return [n for n in out if n]


def similarity(a: str, b: str) -> float:
    if not a or not b:
        return 0.0
    if a == b:
        return 1.0
    if len(min(a, b, key=len)) >= 2 and (a in b or b in a):
        return 0.9
    return SequenceMatcher(None, a, b).ratio()


def is_bad_version(*texts: str | None) -> bool:
    return any(_BAD_VERSION.search(nfkc(t)) for t in texts if t)
