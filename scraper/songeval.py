"""Score song aesthetics with SongEval (aaatmy/songeval-muq6-onnx) on iTunes 30-second previews.

    python -m scraper.songeval                        # score new songs, then annotate
    python -m scraper.songeval --max 400 --budget 1200

The model is the official SongEval scorer (ASLP-lab) on top of MuQ-large-msd-iter (Tencent
AI Lab), truncated to the six Conformer layers the score depends on and exported to ONNX.
It returns five scores from 1 to 5: coherence, musicality, memorability, clarity and
naturalness; the site shows them as stars plus their mean.

Front end, matching torchaudio MelSpectrogram + AmplitudeToDB inside MuQ (and the
aaatmy/songeval-scorer Space's mel.js): 24 kHz mono, n_fft 2048, hop 240, periodic Hann,
reflect padding, power spectrum, 128 HTK mel bands, 10*log10(max(x, 1e-10)), last frame
dropped, then (x - 6.768445) / 18.417923.

A preview is 30 seconds, so the whole clip is scored in one pass; that is not the same as
scoring the whole song (the model card measured shifts of about +0.05 to +0.4). The weights
are CC BY-NC-SA 4.0; the site is non-commercial and credits MuQ and SongEval.

Each song is scored once. Results, including misses, go into the permanent append-only
cache data/songeval.json; misses are retried after RETRY_DAYS.
"""

from __future__ import annotations

import argparse
import datetime as dt
import hashlib
import os
import sys
import time
import urllib.request
from pathlib import Path

from . import bpm, enrich
from .net import USER_AGENT, get_bytes

ROOT = Path(__file__).resolve().parent.parent
AES_CACHE = enrich.AES_CACHE
MODEL_DIR = Path(os.environ.get("SONGEVAL_DIR", ROOT / ".cache" / "songeval"))
TZ = dt.timezone(dt.timedelta(hours=8))
RETRY_DAYS = 30
VERSION = 1  # bump to re-score every song after a pipeline change

MODEL_REPO = "aaatmy/songeval-muq6-onnx"
MODEL_REV = "0439554c5b1eb2c1a97344182d78f3508b1029ec"
MODEL_FILE = "songeval_muq6_fp32.onnx"
MODEL_SHA256 = "198a3b40f8526257123350d7ad1db97ad9d380cbb8d345aa0ec5da91495f1958"
MODEL_ID = "songeval-muq6-fp32"

SAMPLE_RATE = 24000
N_FFT = 2048
HOP = 240
N_MELS = 128
MEAN = 6.768444971712967
STD = 18.417922652295623
MIN_SECONDS = 5  # shorter (or silent) audio is not scored
ASPECTS = ("coherence", "musicality", "memorability", "clarity", "naturalness")


# ---------- model ----------

def _sha256(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for block in iter(lambda: f.read(1 << 20), b""):
            h.update(block)
    return h.hexdigest()


def ensure_model() -> Path:
    """Download the ~750 MB model once (streamed to disk) and check it against the pinned SHA-256."""
    MODEL_DIR.mkdir(parents=True, exist_ok=True)
    model = MODEL_DIR / MODEL_FILE
    if model.exists() and _sha256(model) == MODEL_SHA256:
        return model
    tmp = model.with_suffix(".part")
    url = f"https://huggingface.co/{MODEL_REPO}/resolve/{MODEL_REV}/{MODEL_FILE}"
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=60) as resp, tmp.open("wb") as out:
        for block in iter(lambda: resp.read(1 << 20), b""):
            out.write(block)
    if _sha256(tmp) != MODEL_SHA256:
        tmp.unlink()
        raise RuntimeError("downloaded SongEval model does not match the pinned SHA-256")
    tmp.replace(model)
    return model


# ---------- front end ----------

def mel_filters():
    """torchaudio.functional.melscale_fbanks(1025, 0, 12000, 128, 24000, norm=None, mel_scale="htk")."""
    import numpy as np

    def hz_to_mel(f):
        return 2595.0 * np.log10(1.0 + f / 700.0)

    all_freqs = np.linspace(0, SAMPLE_RATE // 2, N_FFT // 2 + 1)
    m_pts = np.linspace(hz_to_mel(0.0), hz_to_mel(SAMPLE_RATE / 2), N_MELS + 2)
    f_pts = 700.0 * (10 ** (m_pts / 2595.0) - 1.0)
    f_diff = f_pts[1:] - f_pts[:-1]
    slopes = f_pts[None, :] - all_freqs[:, None]
    down = -slopes[:, :-2] / f_diff[:-1]
    up = slopes[:, 2:] / f_diff[1:]
    return np.maximum(0.0, np.minimum(down, up))  # [1025, 128]


def log_mel(audio, filters):
    """float32 mono at 24 kHz -> normalized log-mel [1, 128, T] for the model's `mel` input."""
    import numpy as np

    pad = N_FFT // 2
    padded = np.pad(audio.astype(np.float64), (pad, pad), mode="reflect")
    frames = 1 + len(audio) // HOP
    window = 0.5 - 0.5 * np.cos(2 * np.pi * np.arange(N_FFT) / N_FFT)  # periodic Hann
    windows = np.lib.stride_tricks.sliding_window_view(padded, N_FFT)[::HOP][:frames - 1]  # drop last frame
    power = np.abs(np.fft.rfft(windows * window, axis=1)) ** 2
    db = 10.0 * np.log10(np.maximum(power @ filters, 1e-10))
    return ((db - MEAN) / STD).T[None].astype(np.float32)


def decode(data: bytes):
    return bpm.decode(data, rate=SAMPLE_RATE)


def score(session, filters, audio) -> list[float] | None:
    import numpy as np

    if len(audio) < MIN_SECONDS * SAMPLE_RATE or not np.any(np.abs(audio) >= 1e-4):
        return None
    out = session.run(["score"], {"mel": log_mel(audio, filters)})[0][0]
    return [round(min(5.0, max(1.0, float(v))), 3) for v in out]


# ---------- main ----------

def run(max_songs: int, budget: float) -> dict:
    import onnxruntime as ort

    sites = enrich.load_sites()
    itunes = enrich.load_cache(enrich.ITUNES_CACHE)
    cache = enrich.load_cache(AES_CACHE)
    today = dt.datetime.now(TZ).date()
    current = {k: v for k, v in cache.items() if v.get("v", 0) >= VERSION}
    todo = bpm.candidates(sites, itunes, current, today)[:max_songs]
    print(f"{len(todo)} songs to score this run", flush=True)
    stats = {"analyzed": 0, "ok": 0, "no_preview": 0, "too_short": 0, "errors": 0}
    if not todo:
        return stats

    opts = ort.SessionOptions()
    opts.log_severity_level = 3
    session = ort.InferenceSession(str(ensure_model()), opts, providers=["CPUExecutionProvider"])
    filters = mel_filters()
    urls = bpm.preview_urls(todo)

    start = time.monotonic()
    stamp = today.isoformat()
    for item in todo:
        if time.monotonic() - start > budget:
            break
        url = urls.get(item["id"])
        record = {"checked": stamp, "track": f"{item['cc']}/{item['id']}", "model": MODEL_ID, "v": VERSION}
        if not url:
            cache[item["key"]] = {**record, "status": "none", "reason": "no_preview"}
            stats["no_preview"] += 1
        else:
            try:
                scores = score(session, filters, decode(get_bytes(url)))
            except Exception as exc:  # noqa: BLE001 - one bad file must not stop the batch
                print(f"SongEval failed for {item['key']}: {exc}", file=sys.stderr)
                stats["errors"] += 1
                continue
            if scores:
                cache[item["key"]] = {**record, "status": "ok", "scores": scores}
                stats["ok"] += 1
            else:
                cache[item["key"]] = {**record, "status": "none", "reason": "too_short"}
                stats["too_short"] += 1
        stats["analyzed"] += 1
        if stats["analyzed"] % 10 == 0:
            enrich.save_cache(AES_CACHE, cache)
            print(f"  ... {stats['analyzed']} analyzed, {stats['ok']} scored", flush=True)
    enrich.save_cache(AES_CACHE, cache)
    return stats


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog="python -m scraper.songeval")
    parser.add_argument("--max", type=int, default=400, help="max songs to score this run")
    parser.add_argument("--budget", type=float, default=1200, help="max seconds to spend scoring")
    args = parser.parse_args(argv)
    t0 = time.monotonic()
    stats = run(args.max, args.budget)
    print("songeval: " + ", ".join(f"{k}={v}" for k, v in stats.items()) + f" in {time.monotonic() - t0:.0f}s",
          flush=True)
    counts = enrich.apply_files()
    print("annotated rows: " + ", ".join(f"{k}={v}" for k, v in counts.items()))
    return 0


if __name__ == "__main__":
    sys.exit(main())
