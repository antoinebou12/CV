#!/usr/bin/env python3
"""Write hugo/static/agent/home.md, the Markdown entry page for AI assistants, from data/aeo.yaml.

    python scripts/build/build_agent_home.py          # write
    python scripts/build/build_agent_home.py --check  # exit 1 when out of date
"""
import argparse
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "hugo/static/agent/home.md"
SITE = "https://antoineboucher.info/CV"


def one_line(text: str) -> str:
    return " ".join(text.split())


def render() -> str:
    d = yaml.safe_load((ROOT / "data/aeo.yaml").read_text(encoding="utf-8"))
    parts = [f"# Antoine Boucher\n\n{one_line(d['lead']['en'])}\n\nUpdated {d['lastUpdated']}.\n", f"""## Pages

- [CV, English]({SITE}/index.html), [French]({SITE}/index-fr.html), [Markdown]({SITE}/resume.md), [JSON Resume]({SITE}/resume.json), [PDF]({SITE}/cv-en/resume.pdf)
- [Projects]({SITE}/blog/projects/) and [articles]({SITE}/blog/posts/). Add `index.md` to any blog address for its Markdown version.
- [Index of the whole site]({SITE}/llms.txt), [RSS]({SITE}/blog/index.xml)
"""]
    for lang, title in (("en", "Questions and answers"), ("fr", "Questions et réponses")):
        parts.append(f"## {title}\n\n" + "\n".join(f"### {q['question'][lang]}\n\n{one_line(q['answer'][lang])}\n" for q in d["faq"]))
    return "\n".join(parts)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--check", action="store_true")
    check, text = parser.parse_args().check, render()
    stale = not OUT.exists() or OUT.read_text(encoding="utf-8") != text
    if check:
        print("Out of date: hugo/static/agent/home.md" if stale else "Up to date")
        return int(stale)
    OUT.write_text(text, encoding="utf-8", newline="\n")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
