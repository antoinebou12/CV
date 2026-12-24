#!/usr/bin/env python3
"""Build index-en.html, index-fr.html and index.html from data/cv-page.yaml.

One data file and one template keep the two languages identical in structure.
CSS and JS are inlined: the page needs no other request before it can paint.

    python scripts/build/build_cv_page.py          # write the pages
    python scripts/build/build_cv_page.py --check  # exit 1 when a page is out of date
"""
from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

import jinja2
import yaml
from markupsafe import Markup

import person_jsonld

ROOT = Path(__file__).resolve().parents[2]
SITE = "https://antoineboucher.info/CV"
ICONS = {".NET": "dotnet", "C#": "csharp", "C++": "cplusplus", "CUDA": "nvidia", "ELK": "elasticstack", "Google Cloud": "googlecloud",
         "GitHub Actions": "githubactions", "GitLab CI/CD": "gitlab", "GLSL": "opengl", "Java": "openjdk", "JUnit": "junit5",
         "Kafka": "apachekafka", "MCP": "modelcontextprotocol", "SQL": "postgresql", "Vue.js": "vuedotjs", "AWS": "amazonwebservices"}
SAME_AS = {"AWS CDK": "AWS", "AWS (ECR, ECS)": "AWS", "ECS": "AWS", "ECR": "AWS", "GCP": "Google Cloud", "Kibana": "ELK", "GitLab": "GitLab CI/CD", "Android Studio": "Android"}  # a job's wording -> the skill it proves
PAGES = {"en": "index-en.html", "fr": "index-fr.html"}


def squeeze(css: str) -> str:
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    css = re.sub(r"\s+", " ", css)
    return re.sub(r"\s*([{};,>])\s*", r"\1", css).replace(";}", "}").strip()


def styles() -> str:
    fonts = (ROOT / "css/fonts/fonts.css").read_text(encoding="utf-8").replace("url('", "url('css/fonts/")
    parts = [fonts] + [(ROOT / f"css/{n}.css").read_text(encoding="utf-8") for n in ("design-tokens", "cv-page")]
    return squeeze("\n".join(parts))


def long_date(iso: str, lang: str) -> str:
    year, month, day = map(int, iso.split("-"))
    if lang == "fr":
        return f"{'1er' if day == 1 else day} {'janvier février mars avril mai juin juillet août septembre octobre novembre décembre'.split()[month - 1]} {year}"
    return f"{'January February March April May June July August September October November December'.split()[month - 1]} {day}, {year}"


def render(lang: str, data: dict) -> str:
    i = 1 if lang == "fr" else 0
    full = yaml.safe_load((ROOT / "data/cv-page-jobs.yaml").read_text(encoding="utf-8"))
    aeo = yaml.safe_load((ROOT / "data/aeo.yaml").read_text(encoding="utf-8"))

    def t(value):
        return value[i] if isinstance(value, list) else value

    def link(item: dict) -> str:
        blog = "blog/fr/" if lang == "fr" else "blog/"
        if item.get("note"):
            return f"{blog}projects/notes/{item['note']}/"
        if item.get("post"):
            return f"{blog}posts/{item['post']}/"
        return item["href"]

    def lab(name: str) -> str:
        return f"{'blog/fr' if lang == 'fr' else 'blog'}/projects/{name}/"

    def icon(name: str) -> str:
        file = f"{ICONS.get(name, name.lower().replace(' ', ''))}.svg"
        return file if (ROOT / "images/tech-icons" / file).exists() else ""

    def usage(name: str) -> dict:
        def has(item: dict) -> bool:
            every = item.get("tech", []) + full.get(item.get("id"), {}).get("tech", [[]])[0]
            return name in {SAME_AS.get(x, x) for x in every}
        return {"jobs": [j for j in data["work"] + data["community"] if not j["hidden"] and has(j)], "projects": [p for p in data["projects"] if has(p)]}

    env = jinja2.Environment(loader=jinja2.FileSystemLoader(ROOT / "templates"), autoescape=True,
                             undefined=jinja2.ChainableUndefined, trim_blocks=True, lstrip_blocks=True)
    return env.get_template("cv-page.html.j2").render(
        aeo=aeo, updated=long_date(aeo["lastUpdated"], lang), lead=" ".join(aeo["lead"][lang].split()), jsonld=Markup(person_jsonld.script(lang, aeo)),
        d=data, u=data["ui"], t=t, link=link, lab=lab, full=full, icon=icon, usage=usage, lang=lang, fr=lang == "fr", site=SITE,
        self_url=f"{SITE}/{'index-fr.html' if lang == 'fr' else 'index.html'}",
        css=Markup(styles()),
        js=Markup((ROOT / "js/cv-page.js").read_text(encoding="utf-8")),
    )


def check_images(data: dict) -> list[str]:
    paths = [p["img"] for p in data["projects"]] + [f"images/org-logos/{j['logo']}" for j in data["work"] + data["community"]] + [s["img"] for s in data["path"] if s.get("img")]
    return [p for p in paths if not (ROOT / p).exists()]


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    data = yaml.safe_load((ROOT / "data/cv-page.yaml").read_text(encoding="utf-8"))
    for j in data["work"] + data["community"]:
        j["year"] = j.get("start", "")[:4]
        j["hidden"] = j.get("page") is False
    missing = check_images(data)
    if missing:
        print("Missing images:", ", ".join(missing), file=sys.stderr)
        return 1
    out = {name: render(lang, data) for lang, name in PAGES.items()}
    out["index.html"] = out["index-en.html"]
    changed = [n for n, html in out.items() if not (ROOT / n).exists() or (ROOT / n).read_text(encoding="utf-8") != html]
    if args.check:
        if changed:
            print("Out of date:", ", ".join(changed), "- run python scripts/build/build_cv_page.py")
        return 1 if changed else 0
    for name in changed:
        (ROOT / name).write_text(out[name], encoding="utf-8", newline="\n")
    print("Built", ", ".join(changed) or "nothing new")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
