"""Schema.org description of the CV page, built from data/resume.<lang>.json and data/aeo.yaml.

build_cv_page.py writes it into the page. The Person @id is the same in both languages and on the
blog (hugo/layouts/partials/seo-jsonld.html), so search engines see one person.
"""
from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SITE = "https://antoineboucher.info/CV"
PERSON = f"{SITE}/#person"


def project(p: dict) -> dict:
    code = "github.com/" in p["url"]
    return {"@type": "SoftwareSourceCode" if code else "CreativeWork", "name": p["name"], "url": p["url"], "description": p["description"],
            **({"codeRepository": p["url"]} if code else {}), "contributor": {"@id": PERSON}}


def graph(lang: str, aeo: dict) -> dict:
    data = json.loads((ROOT / f"data/resume.{lang}.json").read_text(encoding="utf-8"))
    url = f"{SITE}/{'index-fr.html' if lang == 'fr' else 'index.html'}"
    basics, lead = data["basics"], " ".join(aeo["lead"][lang].split())
    schools = {e["institution"]: e.get("url") for e in data["education"]}
    skills = list(dict.fromkeys([*aeo["personKnowsAbout"][lang], *(k for s in data["skills"] for k in s["keywords"])]))
    person = {
        "@type": "Person", "@id": PERSON, "name": basics["name"], "url": f"{SITE}/", "image": f"{SITE}/antoine-portrait-416.webp",
        "jobTitle": basics["label"], "description": lead, "email": f"mailto:{basics['email']}",
        "sameAs": [p["url"] for p in basics["profiles"] if "cal.com" not in p["url"]],
        "knowsLanguage": ["fr", "en"], "knowsAbout": skills,
        "worksFor": [{"@type": "Organization", "name": j["name"], "url": j["url"]} for j in data["work"] if not j.get("endDate")],
        "alumniOf": [{"@type": "CollegeOrUniversity", "name": n, **({"url": u} if u else {})} for n, u in schools.items()],
        "hasCredential": [{"@type": "EducationalOccupationalCredential", "name": c["name"], **({"url": c["url"]} if c.get("url") else {})}
                          for c in data["certificates"]],
    }
    page = {
        "@type": "ProfilePage", "@id": f"{url}#webpage", "url": url, "name": "Antoine Boucher, CV", "description": lead, "inLanguage": lang,
        "datePublished": f"{aeo['datePublished']}T12:00:00-05:00", "dateModified": f"{aeo['lastUpdated']}T12:00:00-05:00",
        "isPartOf": {"@id": f"{SITE}/#website"}, "mainEntity": {"@id": PERSON},
    }
    site = {"@type": "WebSite", "@id": f"{SITE}/#website", "url": f"{SITE}/", "name": "Antoine Boucher", "inLanguage": ["en", "fr"], "publisher": {"@id": PERSON}}
    return {"@context": "https://schema.org", "@graph": [site, page, person, *map(project, data["projects"])]}


def script(lang: str, aeo: dict) -> str:
    body = json.dumps(graph(lang, aeo), ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    return f'<script type="application/ld+json">{body}</script>'
