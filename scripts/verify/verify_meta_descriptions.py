"""Check the description of every public page: 50 to 160 characters, same text for search and social cards.

    python scripts/verify/verify_meta_descriptions.py                 # builds the blog first
    python scripts/verify/verify_meta_descriptions.py --blog hugo/public
"""

from __future__ import annotations

import argparse
import html
import re
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
STATIC = ("index.html", "index-en.html", "index-fr.html", "404.html", "linktree/index.html")
NAMES = ("description", "og:description", "twitter:description")


def descriptions(page: str) -> dict[str, str]:
    found = {}
    for tag in re.findall(r"<meta\b[^>]*>", page):
        name = re.search(r"\b(?:name|property)=[\"']?([\w:]+)", tag)
        content = re.search(r"\bcontent=(?:\"([^\"]*)\"|'([^']*)'|([^\s>]+))", tag)
        if name and content and name[1] in NAMES:
            found[name[1]] = html.unescape(next(g for g in content.groups() if g is not None))
    return found


def check(path: Path, label: str) -> list[str]:
    page = path.read_text(encoding="utf-8")
    if re.search(r"http-equiv=[\"']?refresh", page[:2000]):
        return []  # redirect of an old address
    found = descriptions(page)
    wanted = NAMES[:1] if path.name == "404.html" else NAMES
    problems = [f"{label}: no {name}" for name in wanted if not found.get(name)]
    problems += [f"{label}: {len(text)} characters: {text[:70]}" for text in sorted(set(found.values())) if text and not 50 <= len(text) <= 160]
    if len(set(found.values())) > 1:
        problems.append(f"{label}: the search and social descriptions differ")
    return problems


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--blog", type=Path, help="built blog folder (default: build one now)")
    args = parser.parse_args()
    problems = [p for name in STATIC for p in check(ROOT / name, name)]
    with tempfile.TemporaryDirectory() as folder:
        blog = args.blog or Path(folder)
        if not args.blog:
            subprocess.run(["hugo", "--quiet", "--minify", "-s", str(ROOT / "hugo"), "-d", str(blog)], check=True)
        pages = sorted(blog.rglob("*.html"))
        problems += [p for page in pages for p in check(page, page.relative_to(blog).as_posix())]
    print("\n".join(problems) or f"Descriptions are fine on {len(pages) + len(STATIC)} pages.")
    return bool(problems)


if __name__ == "__main__":
    sys.exit(main())
