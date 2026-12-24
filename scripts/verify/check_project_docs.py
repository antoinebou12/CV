"""Check the hand-written project pages (front matter `docs: true`).

python scripts/verify/check_project_docs.py [SLUG ...] [--online]

Both languages must have the same parts in the same order, code walkthroughs must point at lines that exist,
diagrams must be drawn, and banned words must stay out. --online also compares every quoted piece of code with
the file on GitHub at the commit and lines it links to.
"""
import argparse
import re
import sys
from pathlib import Path
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parents[2]
NOTES = ROOT / "hugo/content/projects/notes"
WALK = re.compile(r'\{\{< walk ([^>]*)>\}\}\n(.*?)\n===\n(.*?)\n\{\{< /walk >\}\}', re.S)
BANNED = re.compile(r"\b(seamless\w*|leverag\w+|unleash\w*|supercharg\w*|empower\w*|elevate\w*|robust|cutting-edge|game-chang\w+|delve\w*|propulse\w*|débloque\w*|révolutionn\w+|sans effort)\b", re.I)
PRIVATE = re.compile(r"\b\d{3}[-. ]\d{3}[-. ]\d{4}\b|\b192\.168\.\d+\.\d+|[\w.+-]+@(?!example)[\w-]+\.\w+")


def outline(text: str) -> list[str]:
    body = re.sub(r"```.*?```", "```", text, flags=re.S)
    return [re.sub(r'\s.*', "", m) if not m.startswith("#") else m.split()[0] for m in re.findall(r"^(?:#{2,3} .+|```|\{\{< \w+|!\[)", body, re.M)] + re.findall(r"\{\{< (\w+)", body)


def check(folder: Path, online: bool) -> list[str]:
    bad, pages = [], {}
    for lang, name in (("en", "index.md"), ("fr", "index.fr.md")):
        text = (folder / name).read_text(encoding="utf-8")
        if not re.search(r"^docs: true$", text, re.M):
            return []
        pages[lang] = text
        head, body = text.split("---", 2)[1:]
        where = f"{folder.name} {lang}: "
        description = re.search(r'^description: "(.*)"$', head, re.M)
        if not description or not 50 <= len(description[1]) <= 160:
            bad.append(where + f"description must be 50 to 160 characters ({len(description[1]) if description else 'none'})")
        prose = re.sub(r"```.*?```|`[^`]*`|" + WALK.pattern, "", body, flags=re.S)
        bad += [where + f"word to avoid: {w}" for w in sorted(set(m[0] for m in BANNED.finditer(prose)))]
        bad += [where + f"looks private: {m[0]}" for m in PRIVATE.finditer(body)]
        if "—" in prose:
            bad.append(where + "use commas or full stops instead of long dashes")
        private = bool(re.search(r"^private: true$", head, re.M))
        if private and re.search(r"github\.com|\{\{< walk|^repository_note:", text, re.M):
            bad.append(where + "a private project shows no code, link or repository name")
        for need in ("sequence",) if private else ("sequence", "walk"):
            if f"{{{{< {need}" not in body:
                bad.append(where + f"no {need}")
        for diagram in re.findall(r'\{\{< diagram "([\w-]+)"', body):
            if not (ROOT / f"hugo/assets/project-diagrams/{folder.name}/{diagram}.{lang}.svg").exists():
                bad.append(where + f"diagram {diagram} is not drawn")
        for image in re.findall(r"!\[[^\]]*\]\((?!http)([^) ]+)", body):
            if not (folder / image).exists():
                bad.append(where + f"missing picture {image}")
        for args, code, notes in WALK.findall(body):
            count = len(code.strip("\n").split("\n"))
            for note in notes.strip().split("\n"):
                lines = re.match(r"\s*(\d+)(?:-(\d+))?\s*\|", note)
                if not lines or int(lines[2] or lines[1]) > count:
                    bad.append(where + f"walk note does not fit {count} lines: {note[:50]}")
            url = re.search(r'url="(https://github\.com/([^/]+/[^/]+)/blob/([0-9a-f]{40})/([^"#]+)#L(\d+)-L(\d+))"', args)
            if not url and "url=" not in args and '.ipynb"' in args:
                continue  # a notebook may be quoted without a link
            if not url:
                bad.append(where + "walk url must be https://github.com/OWNER/REPO/blob/FULL_SHA/PATH#L1-L9")
            elif online and lang == "en":
                source = urlopen(f"https://raw.githubusercontent.com/{url[2]}/{url[3]}/{url[4]}", timeout=30).read().decode("utf-8").replace("\r", "").split("\n")
                flat = lambda block: [line.strip() for line in block if line.strip()]
                if flat(source[int(url[5]) - 1:int(url[6])]) != flat(code.split("\n")):
                    bad.append(where + f"code differs from {url[4]} lines {url[5]} to {url[6]}")
    if outline(pages["en"]) != outline(pages["fr"]):
        bad.append(f"{folder.name}: English and French do not have the same parts in the same order")
    quoted = [[code for _, code, _ in WALK.findall(pages[lang])] for lang in ("en", "fr")]
    if quoted[0] != quoted[1]:
        bad.append(f"{folder.name}: the two languages quote different code")
    icon = ROOT / f"hugo/assets/project-icons/{folder.name}.svg"
    if not icon.exists():
        bad.append(f"{folder.name}: no icon")
    return bad


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("slug", nargs="*")
    parser.add_argument("--online", action="store_true")
    args = parser.parse_args()
    folders = [f for f in sorted(NOTES.iterdir()) if f.is_dir() and (not args.slug or f.name in args.slug)]
    problems = [p for f in folders for p in check(f, args.online)]
    sys.stdout.reconfigure(encoding="utf-8")
    print("\n".join(problems) or f"{sum('docs: true' in (f / 'index.md').read_text(encoding='utf-8') for f in folders)} pages are fine")
    return bool(problems)


if __name__ == "__main__":
    raise SystemExit(main())
