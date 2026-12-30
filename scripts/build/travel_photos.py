"""Prepare photos for the travels page: turn upright, make smaller, and drop every bit of metadata.

    python scripts/build/travel_photos.py add <place id> <photo> [<photo> ...]
    python scripts/build/travel_photos.py --check

`add` writes hugo/assets/travels/<place id>/<nn>.webp and prints the lines to paste in hugo/data/travels.yaml.
`--check` is the privacy check: no location or camera data in a photo, city-level coordinates, years only.
Needs Pillow (and pillow-heif for iPhone .heic files).
"""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
PHOTOS = ROOT / "hugo/assets/travels"
DATA = ROOT / "hugo/data/travels.yaml"
LONGEST = 1600  # pixels: fills a laptop screen, about 200 kB


def add(place: str, sources: list[Path]) -> None:
    from PIL import Image, ImageOps

    try:
        import pillow_heif

        pillow_heif.register_heif_opener()
    except ImportError:
        pass
    if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", place):
        sys.exit(f"{place!r}: use lower-case letters, digits and hyphens")
    folder = PHOTOS / place
    folder.mkdir(parents=True, exist_ok=True)
    number = max((int(p.stem) for p in folder.glob("*.webp") if p.stem.isdigit()), default=0)
    for source in sources:
        number += 1
        target = folder / f"{number:02}.webp"
        with Image.open(source) as image:
            upright = ImageOps.exif_transpose(image).convert("RGB")
            upright.thumbnail((LONGEST, LONGEST), Image.Resampling.LANCZOS)
            clean = Image.new("RGB", upright.size)  # a new picture: nothing but the pixels is carried over
            clean.paste(upright)
            clean.save(target, "WEBP", quality=80, method=6)
        print(f'          - {{ file: {target.name}, alt: ["", ""] }}  # {source.name} {clean.width}x{clean.height}')


def chunks(data: bytes) -> set[bytes]:
    """Names of the parts of a WebP file."""
    names, at = set(), 12
    while at + 8 <= len(data):
        names.add(data[at : at + 4])
        size = int.from_bytes(data[at + 4 : at + 8], "little")
        at += 8 + size + size % 2
    return names


def check() -> list[str]:
    import yaml

    data = yaml.safe_load(DATA.read_text(encoding="utf-8"))
    problems, used, ids, last = [], set(), set(), 0
    for place in [data["home"], *(stop for trip in data["trips"] for stop in trip["stops"])]:
        for axis in ("lat", "lon"):
            if round(place[axis], 1) != place[axis]:
                problems.append(f"{place['name']}: {axis} {place[axis]} is more exact than a city (one decimal)")
    for trip in data["trips"]:
        if "year" not in trip and trip is data["trips"][-1]:
            pass  # the places at home come last and have no year
        elif not isinstance(trip.get("year"), int):
            problems.append(f"{trip['title'][0]}: write only the year, not {trip.get('year')!r}")
        elif trip["year"] < last:
            problems.append(f"{trip['title'][0]}: trips go from the first to the latest")
        else:
            last = trip["year"]
        for stop in trip["stops"]:
            if stop["id"] in ids:
                problems.append(f"{stop['id']}: used twice")
            ids.add(stop["id"])
            for key in ("name", "text"):
                if len(stop[key]) != 2 or not all(stop[key]):
                    problems.append(f"{stop['id']}: {key} needs English and French")
            for photo in stop.get("photos", []):
                used.add(PHOTOS / stop["id"] / photo["file"])
                if len(photo["alt"]) != 2 or not all(photo["alt"]):
                    problems.append(f"{stop['id']}/{photo['file']}: describe the photo in English and French")
    files = {p for p in PHOTOS.rglob("*") if p.is_file()}
    problems += [f"{p.relative_to(ROOT).as_posix()}: missing" for p in sorted(used - files)]
    problems += [f"{p.relative_to(ROOT).as_posix()}: not on the page" for p in sorted(files - used)]
    for path in sorted(files):
        name, raw = path.relative_to(ROOT).as_posix(), path.read_bytes()
        if raw[:4] != b"RIFF" or raw[8:12] != b"WEBP":
            problems.append(f"{name}: add photos with this script, which removes their metadata")
        elif found := chunks(raw) & {b"EXIF", b"XMP "}:
            problems.append(f"{name}: still holds {b', '.join(sorted(found)).decode()}")
    return problems


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--check", action="store_true")
    parser.add_argument("words", nargs="*", metavar="add <place id> <photo>")
    args = parser.parse_args()
    if args.check:
        problems = check()
        print("\n".join(problems) or "Travels: photos and places are clean")
        return bool(problems)
    if len(args.words) < 3 or args.words[0] != "add":
        parser.error("give: add <place id> <photo> [<photo> ...]")
    add(args.words[1], [Path(p) for p in args.words[2:]])
    return 0


if __name__ == "__main__":
    sys.exit(main())
