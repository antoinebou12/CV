"""Make a one-minute video for each project page, in English and French.

1. The script is data/project-videos/<slug>.yaml (goal, parts, how, uses, close).
2. Each sentence is read by a synthetic voice (edge-tts). Its length sets the timing of the scene.
3. project_video/render.mjs draws the scenes and ffmpeg adds the voice and a quiet generated tune.

Writes video.<lang>.mp4, .vtt (captions) and .webp (poster) next to the project's index.md.
A video is made again only when its script, picture or drawing code changes.

    python scripts/build/generate_project_videos.py                  # what is missing or outdated
    python scripts/build/generate_project_videos.py --only uml-mcp
    python scripts/build/generate_project_videos.py --check          # list without rendering

Needs: pip install edge-tts numpy pillow pyyaml, ffmpeg, node, and `npm ci` in tools/ux-audit.
"""
from __future__ import annotations

import argparse
import asyncio
import hashlib
import json
import re
import subprocess
import sys
import tempfile
import wave
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parents[2]
SCRIPTS = ROOT / "data" / "project-videos"
NOTES = ROOT / "hugo" / "content" / "projects" / "notes"
HERE = Path(__file__).resolve().parent / "project_video"
VOICE = {"en": "en-US-AndrewMultilingualNeural", "fr": "fr-CA-ThierryNeural"}
RATE = "+3%"
SR = 24000
BANNED = re.compile(r"https?://|\b\d{3}[ .-]\d{3}[ .-]\d{4}\b|\b(?:\d{1,3}\.){3}\d{1,3}\b")


def groups() -> dict[str, str]:
    cat = yaml.safe_load((ROOT / "hugo/data/project_catalog.yaml").read_text("utf-8"))
    return {slug: g["id"] for g in cat["groups"] for slug in g["repos"]} | {p["page"]: "home" for p in cat["organizations"]} | {p["page"]: "private" for p in cat["private"]}


def repo_name(slug: str, lang: str = "en") -> str:
    """The repository name, or the page's own name for a private project."""
    page = NOTES / slug / ("index.md" if lang == "en" else "index.fr.md")
    m = re.search(r'^(?:repository_note|linkTitle):\s*"?([^"\n]+)', page.read_text("utf-8"), re.M)
    return m.group(1).strip() if m else slug


def scenes_of(s: dict) -> list[tuple[str, list[str]]]:
    return [("title", [s["tagline"]]), ("goal", s["goal"]), ("how", s["how"]),
            ("uses", [u["say"] for u in s["uses"]]), ("close", [s["close"]])]


def validate(slug: str, lang: str, s: dict) -> None:
    text = " ".join(t for _, ls in scenes_of(s) for t in ls)
    problems = []
    if not 2 <= len(s["parts"]) <= 4: problems.append("2 to 4 parts")
    if len(s["uses"]) != 3: problems.append("3 uses")
    if BANNED.search(text): problems.append("link, phone number or IP address")
    if not 60 <= len(text.split()) <= 190: problems.append(f"{len(text.split())} words")
    if problems: raise ValueError(f"{slug} {lang}: " + ", ".join(problems))


def picture(slug: str, spec: dict, s: dict) -> Path | None:
    name = s.get("image") or spec.get("image")
    if not name: return None
    found = next((p for p in (NOTES / slug / name, ROOT / "hugo/static" / name) if p.exists()), None)
    if not found: raise FileNotFoundError(f"{slug}: {name}")
    return found


def digest(slug: str, lang: str, s: dict, pic: Path | None, group: str) -> str:
    h = hashlib.sha256(json.dumps([s, lang, VOICE[lang], RATE, group, repo_name(slug, lang)], ensure_ascii=False, sort_keys=True).encode())
    for p in (HERE / "scene.js", HERE / "render.mjs", pic):
        if p: h.update(p.read_bytes())
    return h.hexdigest()[:16]


def tune(seconds: float, seed: int):
    """A few soft plucked notes from a pentatonic scale, far behind the voice."""
    import numpy as np
    rnd = np.random.default_rng(seed); n = int(seconds * SR); out = np.zeros(n + SR * 3)
    root = 196 * 2 ** (rnd.integers(-3, 4) / 12); scale = [0, 2, 4, 7, 9, 12, 14, 16]; t = 0.0
    while t < seconds:
        f = root * 2 ** (rnd.choice(scale) / 12); L = int(2.4 * SR); x = np.arange(L) / SR
        note = (np.sin(2 * np.pi * f * x) + .35 * np.sin(4 * np.pi * f * x) * np.exp(-3 * x)) * np.exp(-2.2 * x) * np.minimum(1, x / .012)
        i = int(t * SR); out[i:i + L] += note * rnd.uniform(.5, 1); t += rnd.choice([.42, .42, .84, 1.26])
    out = out[:n]; fade = int(1.2 * SR); out[-fade:] *= np.linspace(1, 0, fade)
    return out / max(1e-6, abs(out).max()) * .035


async def speak(texts: list[str], lang: str, tmp: Path) -> list[Path]:
    import edge_tts
    gate = asyncio.Semaphore(2)

    async def one(i: int, text: str) -> Path:
        path = tmp / f"{i:02d}.mp3"
        async with gate:
            for attempt in range(6):
                try:
                    await edge_tts.Communicate(text, VOICE[lang], rate=RATE).save(str(path)); return path
                except Exception:  # noqa: BLE001 - the voice service drops connections now and then
                    if attempt == 5: raise
                    await asyncio.sleep(3 * (attempt + 1))
        return path
    return await asyncio.gather(*(one(i, t) for i, t in enumerate(texts)))


def pcm(path: Path):
    import numpy as np
    raw = subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-i", str(path), "-af", "silenceremove=1:0:-50dB,areverse,silenceremove=1:0:-50dB,areverse", "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768


def stamp(t: float) -> str:
    return f"{int(t // 3600):02d}:{int(t // 60) % 60:02d}:{t % 60:06.3f}"


def prepare(slug: str, lang: str, s: dict, pic: Path | None, group: str, h: str, tmp: Path, silent: bool = False) -> dict:
    import numpy as np
    sc = scenes_of(s); flat = [t for _, ls in sc for t in ls]
    # Preview stills guess the timing, so they do not call the voice service.
    voice = [np.ones(int(SR * (.4 + len(x.split()) * .36)), np.float32) * 1e-3 for x in flat] if silent else [pcm(p) for p in asyncio.run(speak(flat, lang, tmp))]
    t, k, scenes, clips = 0.5, 0, [], []
    for kind, ls in sc:
        start, lines = (0 if kind == "title" else t), []
        t += 0 if kind == "title" else .45
        for text in ls:
            d = len(voice[k]) / SR; lines.append({"text": text, "start": round(t, 3), "end": round(t + d, 3)}); clips.append((t, voice[k])); t += d + .32; k += 1
        t += .5 if kind != "close" else 1.6
        scenes.append({"kind": kind, "start": round(start, 3), "end": round(t, 3), "lines": lines})
    seed = int(hashlib.sha256(slug.encode()).hexdigest()[:8], 16)
    mix = tune(t, seed); peak = max(abs(v).max() for v in voice)
    for at, v in clips:
        i = int(at * SR); mix[i:i + len(v)] += v[:len(mix) - i] / peak * .82
    audio = tmp / "mix.wav"
    with wave.open(str(audio), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(mix, -1, 1) * 32767).astype(np.int16).tobytes())
    d = NOTES / slug
    vtt = "WEBVTT\n\nNOTE script " + h + "\n\n" + "\n\n".join(f"{stamp(l['start'])} --> {stamp(l['end'])}\n{l['text']}" for x in scenes for l in x["lines"]) + "\n"
    video = {"name": repo_name(slug, lang), "group": group, "seed": seed % 2**31, "scenes": scenes, "duration": round(t, 3), "parts": s["parts"], "uses": [u["label"] for u in s["uses"]], "close": s["close"], "number": s.get("number")}
    return {"video": video, "picture": str(pic) if pic else None, "audio": str(audio), "out": str(d / f"video.{lang}.mp4"), "poster": str(tmp / "poster.png"), "vtt": vtt, "slug": slug, "lang": lang}


def make(job: tuple, stills: Path | None) -> str:
    slug, lang, s, pic, group, h = job
    with tempfile.TemporaryDirectory() as t:
        tmp = Path(t); j = prepare(slug, lang, s, pic, group, h, tmp, bool(stills))
        if stills: j["out"] = str(stills / f"{slug}.{lang}")
        (tmp / "jobs.json").write_text(json.dumps([j], ensure_ascii=False), "utf-8")
        subprocess.run(["node", str(HERE / "render.mjs"), str(tmp / "jobs.json"), *(["stills"] if stills else [])], check=True)
        if not stills:
            from PIL import Image
            d = NOTES / slug
            Image.open(j["poster"]).convert("RGB").save(d / f"video.{lang}.webp", quality=84)
            (d / f"video.{lang}.vtt").write_text(j["vtt"], "utf-8", newline="\n")
    return f"{slug} {lang} {j['video']['duration']:.0f} s"


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--only", action="append", default=[]); ap.add_argument("--lang", choices=["en", "fr"])
    ap.add_argument("--force", action="store_true"); ap.add_argument("--check", action="store_true")
    ap.add_argument("--stills", type=Path, help="write one PNG per scene to this folder instead of videos"); ap.add_argument("--jobs", type=int, default=3)
    a = ap.parse_args(); by_group = groups(); todo, bad = [], 0
    for f in sorted(SCRIPTS.glob("*.yaml")):
        slug = f.stem
        if a.only and slug not in a.only: continue
        spec = yaml.safe_load(f.read_text("utf-8"))
        for lang in ("en", "fr"):
            if a.lang and lang != a.lang: continue
            try:
                s = spec[lang]; validate(slug, lang, s); pic = picture(slug, spec, s); h = digest(slug, lang, s, pic, by_group[slug])
            except Exception as e:  # noqa: BLE001
                print("  !", slug, lang, e, file=sys.stderr); bad += 1; continue
            vtt = NOTES / slug / f"video.{lang}.vtt"
            if not a.force and not a.stills and vtt.exists() and f"NOTE script {h}" in vtt.read_text("utf-8") and (NOTES / slug / f"video.{lang}.mp4").exists(): continue
            todo.append((slug, lang, s, pic, by_group[slug], h))
    missing = [s for s in by_group if not (SCRIPTS / f"{s}.yaml").exists()]
    if a.check:
        for j in todo: print("outdated or missing:", j[0], j[1])
        for m in missing: print("no script:", m)
        return 1 if todo or missing or bad else 0
    if a.stills: a.stills.mkdir(parents=True, exist_ok=True)
    with ThreadPoolExecutor(a.jobs) as pool:
        for fut in [pool.submit(make, j, a.stills) for j in todo]:
            try: print("  done", fut.result(), flush=True)
            except Exception as e: print("  !", e, file=sys.stderr); bad += 1  # noqa: BLE001, E701
    return 1 if bad else 0


if __name__ == "__main__":
    raise SystemExit(main())
