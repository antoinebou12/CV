---
name: cv-hero
description: >-
  Edits the HTML CV: hero, jobs, project row, skills, talks, theme and motion
  buttons. Use when changing index.html, index-en.html, index-fr.html,
  data/cv-page.yaml, cv-page.html.j2, cv-page.css or cv-page.js.
---

# HTML CV

`index.html`, `index-en.html` and `index-fr.html` are generated. Never edit them.

| Change | Edit |
| --- | --- |
| Text, dates, links, projects, skills | `data/cv-page.yaml` (pairs are `[English, French]`) |
| Full list of tasks under a job | `data/cv-page-jobs.yaml` |
| Structure | `templates/cv-page.html.j2` |
| Look | `css/cv-page.css`; colours and type come from `design/tokens.json` |
| Behaviour | `js/cv-page.js` |
| Hidden lead and dates for answer engines | `data/aeo.yaml` |

Then run:

```bash
python scripts/build/build_cv_page.py
python scripts/build/build_resume.py   # the PDF résumé and JSON Resume use the same data
```

## Rules

- One booking link on the page. No cover-letter link, no About page.
- A new job needs its logo in `images/org-logos/`; a new skill, its icon in `images/tech-icons/`.
- Every figure has a source and a date in the YAML comments.
- Motion stops with the pause button (`html[data-motion="paused"]`) and with the reduced-motion setting. The page reads completely without JavaScript.
- Buttons and links are at least 44px high.

## Verify

```bash
cd tools/ux-audit && npm test -- e2e/cv.spec.ts
```
