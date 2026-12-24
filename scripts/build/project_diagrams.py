"""Draw the project pages' PlantUML diagrams with uml-mcp.

python scripts/build/project_diagrams.py [--only SLUG] [--check]

hugo/diagrams/<slug>/<name>.<lang>.puml  ->  hugo/assets/project-diagrams/<slug>/<name>.<lang>.svg
Each file holds the body only: @startuml, colours and font come from repository_uml.wrap. The SVG starts
with a hash of its source, so an unchanged diagram is never drawn again and --check needs no network.
"""
import argparse
import hashlib
import re
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from repository_uml import render, wrap  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
SOURCES = ROOT / "hugo/diagrams"
OUT = ROOT / "hugo/assets/project-diagrams"


def kind(body: str) -> str:
    if re.search(r"^\s*(start|:.+;)\s*$", body, re.M):
        return "activity"
    if re.search(r"^\s*(abstract |interface |class |enum )", body, re.M):
        return "class"
    if re.search(r"^\s*(state |\[\*\])", body, re.M):
        return "state"
    if re.search(r"^\s*usecase\b", body, re.M):
        return "usecase"
    return "component"


def clean(svg: str) -> str:
    """The SVG is placed inside the page: no ids that could repeat, no fixed size, one font."""
    svg = re.sub(r"<\?xml[^>]*\?>", "", svg).strip()
    svg = re.sub(r'\s(?:id|data-[\w-]+|font-family|contentStyleType|zoomAndPan|preserveAspectRatio)="[^"]*"', "", svg)
    svg = re.sub(r"<defs\s*/>|<title>.*?</title>", "", svg, flags=re.S)
    head = re.match(r"<svg[^>]*>", svg)[0]
    box = re.search(r'viewBox="[\d.\-]+ [\d.\-]+ ([\d.]+) ([\d.]+)"', head)
    new = re.sub(r'\s(?:style|width|height)="[^"]*"', "", head)
    new = new.replace("<svg", f'<svg width="{round(float(box[1]))}" height="{round(float(box[2]))}" aria-hidden="true" focusable="false"', 1)
    return svg.replace(head, new, 1)


def draw(source: Path, check: bool) -> str | None:
    body = source.read_text(encoding="utf-8").strip()
    code = wrap(body, kind(body))
    mark = f"<!--{hashlib.sha256(code.encode()).hexdigest()[:16]}-->"
    target = OUT / source.relative_to(SOURCES).with_suffix(".svg")
    if target.exists() and target.read_text(encoding="utf-8").startswith(mark):
        return None
    if check:
        return f"out of date: {source.relative_to(ROOT)}"
    try:
        svg = clean(render(code, kind(body)))
    except (OSError, ValueError, KeyError, TypeError) as error:
        return f"{source.relative_to(ROOT)}: {type(error).__name__} {error}"
    if "Syntax Error" in svg or "syntax error" in svg:
        return f"{source.relative_to(ROOT)}: PlantUML syntax error"
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(mark + svg + "\n", encoding="utf-8", newline="\n")
    print("drew", target.relative_to(ROOT).as_posix())
    return None


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--only", action="append", help="folder name (repeatable)")
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    files = [f for f in sorted(SOURCES.glob("*/*.puml")) if not args.only or f.parent.name in args.only]
    with ThreadPoolExecutor(3) as pool:
        problems = [p for p in pool.map(lambda f: draw(f, args.check), files) if p]
    print("\n".join(problems) or f"{len(files)} diagrams up to date")
    return bool(problems)


if __name__ == "__main__":
    raise SystemExit(main())
