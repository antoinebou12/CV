# Antoine Boucher — CV, blog and project documentation

Source for [antoineboucher.info/CV](https://antoineboucher.info/CV/): a bilingual (EN/FR) résumé as static HTML, LaTeX PDFs and machine-readable JSON, plus a Hugo blog with articles and a page, a short film and an audio episode for each project.

[![Quality](https://github.com/antoinebou12/CV/actions/workflows/quality.yml/badge.svg)](https://github.com/antoinebou12/CV/actions/workflows/quality.yml)
[![Lighthouse](https://github.com/antoinebou12/CV/actions/workflows/lighthouse.yml/badge.svg)](https://github.com/antoinebou12/CV/actions/workflows/lighthouse.yml)
[![CV PDFs](https://github.com/antoinebou12/CV/actions/workflows/compile-cv.yml/badge.svg)](https://github.com/antoinebou12/CV/actions/workflows/compile-cv.yml)

## What is published

| Surface | URL | Source |
| --- | --- | --- |
| CV (HTML, EN default) | `/CV/index-en.html`, `/CV/index-fr.html` | Generated from `data/cv-page.yaml`; `index.html` is the English page |
| CV (PDF) | `/CV/cv-en/resume.pdf`, `/CV/cv-fr/resume.pdf` | `cv-en/`, `cv-fr/` (LaTeX, Russell class) |
| Machine-readable résumé | `/CV/resume.json`, `/CV/resume.md` (+ `-fr`) | Generated from `data/cv-page.yaml` |
| Blog and project pages | `/CV/blog/`, `/CV/blog/fr/` | `hugo/` (Paper theme + custom layouts) |
| Markdown twin of every blog page | append `index.md` to any blog URL | `hugo/layouts/_default/*.context.md` |
| Agent discovery | `/CV/llms.txt`, `/CV/llms-full.txt`, `/CV/robots.txt`, `/CV/sitemap.xml` | `hugo/layouts/index.llms*.txt`, `hugo/layouts/_default/sitemap.xml`, `scripts/deploy/merge_root_sitemap.py` |

## How the pieces fit

```mermaid
flowchart LR
  subgraph Sources
    yaml["data/cv-page.yaml<br/>data/cv.yaml<br/>data/aeo.yaml"]
    tex["cv-en/, cv-fr/<br/>LaTeX sections"]
    html["index-en.html<br/>index-fr.html"]
    content["hugo/content/<br/>posts, projects, recipes"]
    repodata["hugo/data/repository_*.json<br/>(generated from GitHub)"]
  end
  subgraph Generators["scripts/build"]
    gencv["build_resume.py · generate_cv.py<br/>→ LaTeX sections, resume.*.json"]
    aeo["build_cv_page.py"]
    md["render_resume_md.py → resume.md"]
    repodocs["repository_docs.py · repository_handbooks.py<br/>repository_dossier.py · repository_uml.py"]
  end
  subgraph Build
    latex["build_cv.py (Docker XeLaTeX)"]
    hugo["hugo --gc --minify<br/>(HUGO_ENV=production)"]
  end
  site["docs/ on main<br/>GitHub Pages: /CV/"]
  yaml --> gencv --> tex --> latex --> site
  yaml --> aeo --> html --> site
  gencv --> md --> site
  repodata --> hugo
  content --> hugo --> site
  repodocs --> repodata
```

The CV hero and the blog share one visual spine: tokens in `design/tokens.json` are synced into `css/design-tokens.css` and `hugo/assets/design-tokens.css` by `scripts/build/sync_design_tokens.py`. Fonts are self-hosted in `css/fonts/` (`scripts/build/fetch_fonts.py`).

## Quick start

Prerequisites: Python 3.13+, Node 22+, Hugo extended 0.160.1, Docker (LaTeX only), Git with submodules (`git submodule update --init --recursive` for the Paper theme).

```bash
pip install -r requirements-ci.txt
```

Build the blog and preview it with the CV:

```bash
cd hugo && hugo server -D
```

Build the CV PDFs (Docker image with XeLaTeX):

```bash
python build_cv.py build --all
```

Build the whole production site into a staging copy and validate it (writes `docs/`):

```bash
python scripts/deploy/publish_site.py
```

Publishing is a local step: `python scripts/deploy/publish_site.py --publish` commits `docs/` and pushes `main`. GitHub Pages serves `main` from `/docs`. See [docs/development/local-publishing.md](docs/development/local-publishing.md).

## Repository map

```text
CV/
├── index.html, index-en.html, index-fr.html   # CV pages, generated: do not edit
├── templates/, css/, js/, images/ # CV template, styles, script, logos, self-hosted fonts (css/fonts)
├── cv-en/, cv-fr/                 # LaTeX CV (resume.tex + latex/*.tex, fonts/, russell.cls)
├── letters/                       # Cover letters (LaTeX, EN/FR)
├── data/                          # cv-page.yaml, cv.yaml, resume.*.json, aeo.yaml, project-videos/, schemas
├── design/tokens.json             # Shared design tokens (CV + blog)
├── hugo/                          # Blog: content/, layouts/, assets/, data/, i18n/, static/
│   ├── content/posts/             # Articles (bilingual page bundles, translationKey)
│   ├── content/projects/notes/    # One documentation page per public repository
│   ├── data/repository_*.json     # Source-backed facts extracted from each repository
│   └── layouts/                   # Templates, partials, shortcodes, Markdown output formats
├── scripts/                       # build/, verify/, deploy/, ci/, tests/ (see scripts/README.md)
├── tools/ux-audit/                # Playwright tests (E2E-PLAN.md)
├── docs/                          # Published site (GitHub Pages) + development documentation
├── .github/workflows/             # quality, lighthouse, compile-cv, link-check, repository-documentation
├── build_cv.py                    # LaTeX build driver (Docker)
└── lighthouserc.json              # Lighthouse CI thresholds and audited URLs
```

## Project documentation pages

Each public repository gets a bilingual page under `hugo/content/projects/notes/<slug>/` rendered by `hugo/layouts/projects/single.html` from data in `hugo/data/`:

| File | Content |
| --- | --- |
| `repository_notes.json` | Introduction, components, architecture nodes and edges, limits, source files |
| `repository_analysis.json` | GitHub Linguist bytes, installation commands, types, manifests |
| `repository_handbooks.json` | README chapters and documents |
| `repository_profiles.json` | Technology badges, Compose services, Docker commands, workflow steps |
| `repository_api_guides.json` | Endpoints and access rules found in handlers |
| `repository_dossiers.json`, `repository_uml.json` | Dependency manifests, tests, coverage, C4-style diagrams |

The page shows a summary, a film, an audio episode, uses, commands and a diagram; the long technical notes are in its Markdown version. Rules for editing these pages live in `.cursor/skills/project-docs/SKILL.md` and `PRODUCT.md`; facts not present in the data files are not added by hand. Refresh the data with the *Repository documentation* workflow or `python scripts/build/repository_docs.py` and friends (see `docs/development/repository-articles.md`).

## Checks

| Check | Command | Where it runs |
| --- | --- | --- |
| CV data, generated pages, résumé, audio and films | `python scripts/verify/validate_cv_data.py`, then `--check` on each generator (`scripts/ci/run-tests.ps1` runs them all) | `quality.yml` |
| Spelling (advisory), html-validate | `python scripts/ci/spellcheck.py`, `npx html-validate …` | `quality.yml` |
| Project data and pages | `CV_NOTES_SITE=hugo/public node --test scripts/verify/repository-notes.test.mjs` | `quality.yml` |
| Blog links, anchors and old addresses | `CV_NOTES_SITE=hugo/public node --test scripts/verify/blog-links.test.mjs` | `quality.yml` |
| CV and blog in a browser (Playwright) | `cd tools/ux-audit && npm test` | `quality.yml` |
| Lighthouse (CV + blog pages) | `lighthouserc.json` | `lighthouse.yml` |
| Links | Lychee, advisory | `link-check.yml`, `compile-cv.yml` |
| Deploy artifact | `python scripts/verify/verify_deploy_build.py` | `publish_site.py` |

Windows helpers: `scripts/ci/run-tests.ps1`, `scripts/ci/test-pipeline-local.ps1`, `scripts/ci/run-act.ps1`.

## Documentation

- [docs/development/](docs/development/README.md) — CV compilation, GitHub Actions, Hugo navigation, local publishing, AEO tracker, project pages, demos, audio
- [docs/setup/](docs/setup/README.md), [docs/deployment/](docs/deployment/README.md), [docs/infrastructure/](docs/infrastructure/README.md)
- [DESIGN.md](DESIGN.md) — documentation shell tokens; [PRODUCT.md](PRODUCT.md) — purpose and rules of the project pages; [AGENTS.md](AGENTS.md) — conventions for automated edits
- [scripts/README.md](scripts/README.md) — script folders and common commands

## License

MIT — see [LICENSE](LICENSE). Fonts (Fraunces, Open Sans) are distributed under the SIL Open Font License.
