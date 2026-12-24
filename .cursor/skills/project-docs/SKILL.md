---
name: project-docs
description: Use when editing Hugo project pages, the projects list, project films or audio, the repository-note template, or the repository data files. Covers page order, where each fact comes from, and what must not be invented.
---

# Project pages

One page per public project: `hugo/content/projects/notes/<slug>/index.md` and `index.fr.md`. Every folder must appear once in `hugo/data/project_catalog.yaml`, or the build stops.

- Layout: `hugo/layouts/projects/single.html`, styles in `hugo/assets/project.css`.
- A page whose Markdown is `{{< repository-note >}}` is written from data. Any other page is written by hand and keeps the same header and end.
- The page is short. The long technical notes are in its Markdown version (`single.context.md`, `partials/context/project-brief.md`).

## Order

1. Name, one-line summary, facts (language, stars, licence, fork, archived), link to the code and the demo
2. Film, then audio episode
3. What you can do with it, with one example
4. Run it
5. How it is built: diagram, parts, one path through the code, limits
6. Read more: articles, technical notes, source files

## Data

| File in `hugo/data/` | Holds |
| --- | --- |
| `project_catalog.yaml` | Featured projects, groups, merged pull requests |
| `project_use_cases.json` | Summary, uses, example (`docs/development/project-use-cases.md`) |
| `repository_notes.json` | Introduction, parts, diagram, path through the code, limits, sources |
| `repository_analysis.json` | Languages, installation commands, types |
| `repository_handbooks.json`, `repository_api_guides.json`, `repository_profiles.json` | README chapters, endpoints, Docker |
| `project_demos.json` | Live demo address |

Film scripts are in `data/project-videos/<slug>.yaml`.

## Content rules

- Facts come from the README or the source, and the page names the file.
- A permission claim names the check in the handler. A role in a README is not enough.
- Local passwords are labelled as samples. `depends_on` is a start order, not readiness.
- Do not invent language percentages, ports, benchmarks or live demos.
- Every text exists in English and French.

## Verify

```bash
cd tools/ux-audit && npm test -- e2e/projects.spec.ts
CV_NOTES_SITE=tmp/e2e-site/blog node --test scripts/verify/repository-notes.test.mjs   # from the repository root
```
