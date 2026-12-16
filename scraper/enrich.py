"""Add genre tags and listen links to the chart JSON.

    python -m scraper.enrich                       # look up new songs, then annotate
    python -m scraper.enrich --max 300 --budget 1200
    python -m scraper.enrich --no-network          # only re-annotate from the caches

Genre and the Apple Music link come from the iTunes Search API (no key needed, about
20 requests per minute). Each song is looked up once; results, including "not found",
are cached in data/itunes.json and not-found songs are retried after RETRY_DAYS.

KKBOX song ids come from the KKBOX charts and from Holiday's KKBOX preview links. They
are remembered in data/kkbox-ids.json and shared with every source by song key.
"""

from __future__ import annotations

import argparse
import datetime as dt
import json
import re
import sys
import time
import urllib.parse
from pathlib import Path

from . import hashtags, info, match, rangeindex
from .singrange import advise as vocal_advice
from .net import get_text

ROOT = Path(__file__).resolve().parent.parent
SITE_DATA = ROOT / "site" / "data"
ITUNES_CACHE = ROOT / "data" / "itunes.json"
OVERRIDES = ROOT / "data" / "itunes-overrides.json"  # hand-checked: this chart song is this iTunes track (or none)
KKBOX_IDS = ROOT / "data" / "kkbox-ids.json"
BPM_CACHE = ROOT / "data" / "bpm.json"  # written by scraper.bpm
TAGS_CACHE = ROOT / "data" / "essentia.json"  # written by scraper.tags
RANGE_CACHE = ROOT / "data" / "vocal-range.json"  # written by scraper.vocal
AES_CACHE = ROOT / "data" / "songeval.json"  # written by scraper.songeval
SPOTIFY_CACHE = ROOT / "data" / "spotify.json"  # written by scraper.spotify
APPLE_ALBUM_CACHE = ROOT / "data" / "apple-albums.json"  # written by scraper.credits
NCL_CACHE = ROOT / "data" / "ncl-isrc.json"  # written by scraper.credits
MB_CACHE = ROOT / "data" / "musicbrainz.json"  # written by scraper.credits

SOURCES = ["holiday", "cashbox", "joysound", "dam", "kkbox", "vtuber"]
REGION = {"holiday": "tw", "cashbox": "tw", "kkbox": "tw", "joysound": "jp", "dam": "jp", "vtuber": "tw"}
OTHER = {"tw": "jp", "jp": "tw"}
ITUNES = "https://itunes.apple.com/search?"
LOOKUP = "https://itunes.apple.com/lookup?"
ITUNES_DELAY = 3.2  # seconds between requests: Apple allows roughly 20 per minute
RETRY_DAYS = 30
MATCH_VERSION = 3  # 2: kanji variants, other artist names and the US store; 3: US store for "Title [タイトル]" too
_LATIN = re.compile(r"^[\x00-\x7f\u00c0-\u024f\u2018-\u201d\s]*$")  # titles and names in the Latin script only
TZ = dt.timezone(dt.timedelta(hours=8))


class RateLimited(RuntimeError):
    pass


# ---------- files ----------

def _load(path: Path, default):
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except (FileNotFoundError, json.JSONDecodeError):
        return default


def _save(path: Path, data, compact: bool = False) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    text = json.dumps(data, ensure_ascii=False, sort_keys=True,
                      **({"separators": (",", ":")} if compact else {"indent": 1}))
    path.write_text(text + "\n", encoding="utf-8")


def load_cache(path: Path) -> dict:
    """Caches are permanent. A missing file is empty; an unreadable one stops the run
    instead of being treated as empty and overwritten."""
    if not path.exists():
        return {}
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        raise RuntimeError(f"{path} is not valid JSON; refusing to touch it: {exc}") from exc
    if not isinstance(data, dict):
        raise RuntimeError(f"{path} is not a JSON object; refusing to touch it")
    return data


def save_cache(path: Path, data: dict) -> None:
    """Append-only save: entries already on disk are kept even if `data` lacks them.
    An existing key is only replaced by a newer lookup of the same song."""
    merged = {**load_cache(path), **data}
    data.update(merged)
    _save(path, merged)


def load_sites(site_dir: Path = SITE_DATA) -> dict[str, dict]:
    out = {}
    for src in SOURCES:
        data = _load(site_dir / f"{src}.json", None)
        if data:
            out[src] = data
    return out


def iter_rows(sites: dict[str, dict]):
    for src, data in sites.items():
        for chart in data.get("charts", []):
            for row in chart.get("rows", []):
                yield src, chart, row


# ---------- KKBOX ids ----------

def collect_kkbox_ids(sites: dict[str, dict], known: dict[str, str]) -> int:
    added = 0
    for _, _, row in iter_rows(sites):
        kid = row.get("kkbox")
        if kid and not match.song_key(row.get("title"), row.get("artist")).startswith("|"):
            key = match.song_key(row.get("title"), row.get("artist"))
            if known.get(key) != kid:
                known[key] = kid
                added += 1
    return added


# ---------- iTunes ----------

def _artist_keys(artist: str | None) -> set[str]:
    """Every way to compare an artist: the full name, the first artist and names in brackets."""
    keys = {match.fold(match.clean_artist(artist))} | {match.fold(n) for n in match.artist_names(artist)}
    return {k for k in keys if k}


def pick_best(results: list[dict], title: str, artist: str) -> dict | None:
    """Choose the result that is the same recording, or None. Titles and artists are compared
    with kanji variants folded together (淚/涙) and with any other name in brackets (太妍 (TAEYEON))."""
    q_title_raw = match.nfkc(title).casefold()
    q_title = match.fold(match.clean_title(title))
    q_artists = _artist_keys(artist)
    best, best_score = None, None
    for r in results:
        if r.get("kind") not in (None, "song"):
            continue
        name, singer = r.get("trackName", ""), r.get("artistName", "")
        t_sim = match.similarity(q_title, match.fold(match.clean_title(name)))
        a_sim = max((match.similarity(q, a) for q in q_artists for a in _artist_keys(singer)), default=0.0)
        if t_sim < 0.85 or a_sim < 0.6:
            continue
        bad = match.is_bad_version(name, r.get("collectionName"))
        if bad and not match.is_bad_version(title):
            continue
        exact = match.nfkc(name).casefold() == q_title_raw
        score = (exact, round(t_sim, 3), round(a_sim, 3))
        if best_score is None or score > best_score:
            best, best_score = r, score
    return best


def search_itunes(title: str, artist: str, country: str, term: str | None = None) -> dict | None:
    term = term or f"{match.clean_title(title)} {match.first_artist(artist)}".strip()
    query = urllib.parse.urlencode({
        "term": term, "country": country, "media": "music", "entity": "song", "limit": 10, "lang": "en_us",
    })
    try:
        body = get_text(ITUNES + query, {"Accept": "application/json"})
    except RuntimeError as exc:
        if "403" in str(exc) or "429" in str(exc):
            raise RateLimited(str(exc)) from exc
        raise
    finally:
        time.sleep(ITUNES_DELAY)
    results = json.loads(body).get("results", [])
    return pick_best(results, title, artist)


def search_plan(title: str, artist: str, region: str) -> list[tuple[str, str]]:
    """(term, store) to try in order until one finds the song.

    1. "title artist" in the chart's own store, then the other one (tw / jp).
    2. The same with kanji in their Japanese forms (淚そうそう -> 涙そうそう), and with each
       other name of the artist (太妍 (TAEYEON) -> TAEYEON).
    3. Titles and artists in the Latin script also in the US store: the tw and jp stores name
       Western artists in Chinese or Japanese (Britney Spears -> 布蘭妮·斯皮爾斯), which never match."""
    name = match.clean_title(title)
    names = match.artist_names(artist) or [""]
    base = f"{name} {names[0]}".strip()
    terms = [base, match.nfkc(base).translate(match._KANJI_FOLD)] + [f"{name} {n}".strip() for n in names[1:]]
    plan = []
    for term in dict.fromkeys(terms):
        plan += [(term, region), (term, OTHER[region])]
    if _LATIN.match(f"{name} {names[0]}"):  # DAM adds the Japanese title: "White Christmas [ホワイト・クリスマス]"
        plan.append((base, "us"))
    return plan


# ---------- overrides ----------

def load_overrides(path: Path = OVERRIDES) -> dict[str, dict]:
    """song key -> {"title", "artist", "cc", "id"} from data/itunes-overrides.json; "id" is None
    for a song marked as not on iTunes ("apple": null). Entries without a title and artist,
    or with an "apple" value that is not "cc/digits" or null, are skipped with a warning."""
    if not path.exists():
        return {}
    out = {}
    for item in json.loads(path.read_text(encoding="utf-8")).get("songs", []):
        key = match.song_key(item.get("title"), item.get("artist"))
        apple = item.get("apple")
        cc, _, tid = str(apple or "").partition("/")
        if key.startswith("|") or key.endswith("|") or (apple is not None and not (cc and tid.isdigit())):
            print(f"::warning title=Bad iTunes override::{item}", file=sys.stderr)
            continue
        out[key] = {**item, "cc": cc or None, "id": int(tid) if apple else None}
    return out


def resolve_overrides(cache: dict, overrides: dict[str, dict], today: dt.date) -> int:
    """Put each override in the iTunes cache, marked "override": a track is looked up once by
    id (100 per request) for its name, artist and genre; "apple": null becomes a permanent
    "not found". A song taken out of the file is searched again like any other."""
    stamp = today.isoformat()
    for key in [k for k, e in cache.items() if e.get("override") and k not in overrides]:
        del cache[key]
    todo: dict[str, list[tuple[str, dict]]] = {}
    for key, item in overrides.items():
        have = cache.get(key) or {}
        if item["id"] is None:
            if not (have.get("override") and have.get("status") == "none"):
                cache[key] = {"status": "none", "checked": stamp, "override": True}
        elif not (have.get("override") and have.get("id") == item["id"] and have.get("cc") == item["cc"]):
            todo.setdefault(item["cc"], []).append((key, item))
    looked = 0
    for cc, items in todo.items():
        for i in range(0, len(items), 100):
            batch = items[i:i + 100]
            query = urllib.parse.urlencode({"id": ",".join(str(it["id"]) for _, it in batch), "country": cc,
                                            "entity": "song", "lang": "en_us"})
            try:
                body = get_text(LOOKUP + query, {"Accept": "application/json"})
            except RuntimeError as exc:
                print(f"::warning title=iTunes override lookup failed::{exc}", file=sys.stderr)
                continue
            finally:
                time.sleep(ITUNES_DELAY)
            found = {r.get("trackId"): r for r in json.loads(body).get("results", []) if r.get("trackId")}
            for key, item in batch:
                looked += 1
                hit = found.get(item["id"])
                if not hit:
                    print(f"::warning title=iTunes override not found::{cc}/{item['id']} ({item.get('title')})",
                          file=sys.stderr)
                    continue
                cache[key] = {"status": "ok", "genre": hit.get("primaryGenreName"), "id": item["id"], "cc": cc,
                              "name": hit.get("trackName"), "artist": hit.get("artistName"), "checked": stamp,
                              "override": True}
    return looked


def candidates(sites: dict[str, dict], cache: dict, today: dt.date) -> list[dict]:
    """Songs never looked up (or not found long enough ago), best-ranked first. Songs set by
    hand in data/itunes-overrides.json are never searched."""
    best: dict[str, dict] = {}
    for src, _, row in iter_rows(sites):
        key = match.song_key(row.get("title"), row.get("artist"))
        if key.startswith("|") or key.endswith("|"):  # no title or no artist: too ambiguous to match
            continue
        if (cache.get(key) or {}).get("override"):
            continue
        entry = cache.get(key)
        if entry:
            if entry.get("status") == "ok":
                # Re-check only matches that look like another version (live, acoustic...)
                # of a song whose own title doesn't, at most once per RETRY_DAYS.
                suspect = match.is_bad_version(entry.get("name")) and not match.is_bad_version(row.get("title"))
                rechecked = dt.date.fromisoformat(entry.get("rechecked", "1970-01-01"))
                if not suspect or (today - rechecked).days < RETRY_DAYS:
                    continue
            else:
                checked = dt.date.fromisoformat(entry.get("checked", "1970-01-01"))
                if (today - checked).days < RETRY_DAYS and entry.get("v", 1) >= MATCH_VERSION:
                    continue
        cur = best.get(key)
        if cur is None or row["rank"] < cur["rank"]:
            best[key] = {"key": key, "title": row.get("title"), "artist": row.get("artist"),
                         "region": REGION.get(src, "tw"), "rank": row["rank"]}
    return sorted(best.values(), key=lambda c: (c["rank"], c["key"]))


def lookup(todo: list[dict], cache: dict, max_songs: int, budget: float, save_every: int = 10) -> dict:
    stats = {"looked_up": 0, "found": 0, "rate_limited": False}
    start = time.monotonic()
    today = dt.datetime.now(TZ).date().isoformat()
    for item in todo[:max_songs]:
        if time.monotonic() - start > budget:
            break
        try:
            hit, used = None, None
            for term, country in search_plan(item["title"], item["artist"], item["region"]):
                hit = search_itunes(item["title"], item["artist"], country, term)
                if hit:
                    used = country
                    break
        except RateLimited as exc:
            print(f"::warning title=iTunes rate limited::{exc}", file=sys.stderr)
            stats["rate_limited"] = True
            break
        except Exception as exc:  # noqa: BLE001 - one bad song must not stop the batch
            print(f"iTunes lookup failed for {item['title']} / {item['artist']}: {exc}", file=sys.stderr)
            continue
        stats["looked_up"] += 1
        if hit:
            stats["found"] += 1
            cache[item["key"]] = {
                "status": "ok",
                "genre": hit.get("primaryGenreName"),
                "id": hit.get("trackId"),
                "cc": used,
                "name": hit.get("trackName"),
                "artist": hit.get("artistName"),
                "checked": today,
            }
        elif cache.get(item["key"], {}).get("status") == "ok":
            cache[item["key"]]["rechecked"] = today  # keep the old match; don't downgrade
        else:
            cache[item["key"]] = {"status": "none", "checked": today, "v": MATCH_VERSION}
        if stats["looked_up"] % save_every == 0:
            save_cache(ITUNES_CACHE, cache)
            print(f"  ... {stats['looked_up']} looked up, {stats['found']} found", flush=True)
    return stats


# ---------- annotate ----------

def _prefix_index(kkbox_ids: dict) -> dict[str, list[tuple[str, str]]]:
    index: dict[str, list[tuple[str, str]]] = {}
    for key, kid in kkbox_ids.items():
        title, _, artist = key.partition("|")
        if title and artist:
            index.setdefault(artist, []).append((title, kid))
    return index


def fuzzy_kkbox(key: str, index: dict[str, list[tuple[str, str]]]) -> str | None:
    """Same artist, and one title starts with the other ("甲乙丙丁" vs "甲乙丙丁Strangers")."""
    title, _, artist = key.partition("|")
    if len(title) < 3:
        return None
    hits = {kid for t, kid in index.get(artist, ())
            if len(t) >= 3 and (t.startswith(title) or title.startswith(t))}
    return hits.pop() if len(hits) == 1 else None


# Apple's cover art URLs differ only in this prefix and the size suffix; the page puts them back.
_ART = re.compile(r"^https://is\d-ssl\.mzstatic\.com/image/thumb/(.+)/\d+x\d+bb\.(?:jpg|png|webp)$")


def art_path(url: str | None) -> str | None:
    """"https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/…/x.jpg/100x100bb.jpg" -> "Music114/v4/…/x.jpg"."""
    if not url:
        return None
    m = _ART.match(url)
    return m.group(1) if m else url


def annotate(sites: dict[str, dict], cache: dict, kkbox_ids: dict, bpm: dict | None = None,
             tags: dict | None = None, spotify: dict | None = None, credits: tuple | None = None,
             ranges: dict | None = None, aes: dict | None = None) -> dict:
    counts = {"rows": 0, "genre": 0, "apple": 0, "art": 0, "kkbox": 0, "spotify": 0, "spotify_art": 0, "bpm": 0,
              "tags": 0, "info": 0, "range": 0, "aes": 0}
    bpm, tags, spotify, ranges, aes = bpm or {}, tags or {}, spotify or {}, ranges or {}, aes or {}
    ncl, mb, albums = credits or ({}, {}, {})
    prefix_index = _prefix_index(kkbox_ids)
    for _, _, row in iter_rows(sites):
        counts["rows"] += 1
        key = match.song_key(row.get("title"), row.get("artist"))
        for field in ("genre", "apple", "art", "spotify", "sp_art", "bpm", "tags", "info", "range", "aes"):
            row.pop(field, None)
        entry = cache.get(key) if not key.startswith("|") else None
        if entry and entry.get("status") == "ok":
            if entry.get("genre"):
                row["genre"] = entry["genre"]
                counts["genre"] += 1
            if entry.get("id") and entry.get("cc"):
                row["apple"] = f"{entry['cc']}/{entry['id']}"
                counts["apple"] += 1
                # Cover art from Apple, shown only with its Apple Music link (same track).
                album = albums.get(key) or {}
                art = art_path(album.get("art")) if album.get("track") == row["apple"] else None
                if art:
                    row["art"] = art
                    counts["art"] += 1
        sp = spotify.get(key) if not key.startswith("|") else None
        if sp and sp.get("status") == "ok" and sp.get("id"):
            row["spotify"] = sp["id"]
            counts["spotify"] += 1
            # No Apple track: Spotify's cover instead, shown only with its Spotify link (same track).
            if sp.get("art") and "apple" not in row:
                row["sp_art"] = sp["art"]
                counts["spotify_art"] += 1
        tempo = bpm.get(key) if not key.startswith("|") else None
        if tempo and tempo.get("status") == "ok" and tempo.get("bpm"):
            row["bpm"] = round(tempo["bpm"])
            counts["bpm"] += 1
        sung = ranges.get(key) if not key.startswith("|") else None
        if sung and sung.get("status") == "ok" and sung.get("low") and sung.get("high"):
            row["range"] = {"low": sung["low"], "high": sung["high"], **vocal_advice(sung["low"], sung["high"])}
            counts["range"] += 1
        rated = aes.get(key) if not key.startswith("|") else None
        if rated and rated.get("status") == "ok" and len(rated.get("scores") or []) == 5:
            row["aes"] = [round(v, 2) for v in rated["scores"]]  # coherence, musicality, memorability, clarity, naturalness
            counts["aes"] += 1
        found = hashtags.select_tags(tags.get(key)) if not key.startswith("|") else {}
        if found:
            row["tags"] = found
            counts["tags"] += 1
        details = info.build_info(ncl.get(key), mb.get(key), albums.get(key)) if not key.startswith("|") else {}
        if details:
            row["info"] = details
            counts["info"] += 1
        if not row.get("kkbox") and not key.startswith("|"):
            kid = kkbox_ids.get(key) or fuzzy_kkbox(key, prefix_index)
            if kid:
                row["kkbox"] = kid
        if row.get("kkbox"):
            counts["kkbox"] += 1
        else:
            row.pop("kkbox", None)
    return counts


def write_sites(sites: dict[str, dict], site_dir: Path = SITE_DATA) -> None:
    for src, data in sites.items():
        (site_dir / f"{src}.json").write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


def apply_files(site_dir: Path = SITE_DATA) -> dict:
    """No network: refresh KKBOX ids and annotate every row from the caches."""
    sites = load_sites(site_dir)
    kkbox_ids = load_cache(KKBOX_IDS)
    if collect_kkbox_ids(sites, kkbox_ids):
        save_cache(KKBOX_IDS, kkbox_ids)
    counts = annotate(sites, load_cache(ITUNES_CACHE), kkbox_ids, load_cache(BPM_CACHE), load_cache(TAGS_CACHE),
                      load_cache(SPOTIFY_CACHE),
                      (load_cache(NCL_CACHE), load_cache(MB_CACHE), load_cache(APPLE_ALBUM_CACHE)),
                      load_cache(RANGE_CACHE), load_cache(AES_CACHE))
    write_sites(sites, site_dir)
    index = rangeindex.build(sites, dt.datetime.now(TZ).isoformat(timespec="seconds"))
    _save(site_dir / "range.json", index, compact=True)
    counts["range_finder"] = len(index["rows"])
    return counts


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog="python -m scraper.enrich")
    parser.add_argument("--max", type=int, default=300, help="max songs to look up this run")
    parser.add_argument("--budget", type=float, default=1200, help="max seconds to spend on lookups")
    parser.add_argument("--no-network", action="store_true", help="only annotate from caches")
    args = parser.parse_args(argv)

    if not args.no_network:
        sites = load_sites()
        cache = load_cache(ITUNES_CACHE)
        today = dt.datetime.now(TZ).date()
        overrides = load_overrides()
        print(f"{len(overrides)} overrides, {resolve_overrides(cache, overrides, today)} looked up", flush=True)
        todo = candidates(sites, cache, today)
        print(f"{len(todo)} songs need a lookup; doing up to {args.max}", flush=True)
        stats = lookup(todo, cache, args.max, args.budget)
        save_cache(ITUNES_CACHE, cache)
        print(f"looked up {stats['looked_up']}, found {stats['found']}"
              + (" (stopped: rate limited)" if stats["rate_limited"] else ""))
    counts = apply_files()
    print("annotated rows: " + ", ".join(f"{k}={v}" for k, v in counts.items()))
    return 0


if __name__ == "__main__":
    sys.exit(main())
