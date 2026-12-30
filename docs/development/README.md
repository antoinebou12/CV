# Development guide

## What is edited, what is generated

| To change | Edit | Then run |
| --- | --- | --- |
| HTML CV (`index.html`, `index-en.html`, `index-fr.html`) | `data/cv-page.yaml`, `data/cv-page-jobs.yaml`, `templates/cv-page.html.j2`, `css/cv-page.css`, `js/cv-page.js` | `python scripts/build/build_cv_page.py` |
| Résumé summary, experience, projects, education; `data/resume.*.json` | `data/cv-page.yaml` | `python scripts/build/build_resume.py`, then [compile](./cv-compilation.md) |
| Résumé skills | `data/cv.yaml` | `python scripts/build/generate_cv.py` |
| `resume.md`, `resume-fr.md` | `data/cv-page.yaml` (through `data/resume.*.json`) | `python scripts/build/render_resume_md.py --all` |
| Text for answer engines, agent home page | `data/aeo.yaml` | `build_cv_page.py` and `python scripts/build/build_agent_home.py` |
| Colours, type, spacing | `design/tokens.json` | `python scripts/build/sync_design_tokens.py` |
| Blog | `hugo/` ([navigation](./hugo-navigation.md), [travels](./travels.md), [project pages](./repository-articles.md), [demos and shaders](./blog-embeds.md), [audio](./podcasts.md)) | `cd hugo && hugo server` |
| Project diagrams | `hugo/diagrams/<slug>/<name>.<lang>.puml` | `python scripts/build/project_diagrams.py` |
| Project stars, dates, contributors | GitHub | `python scripts/build/project_facts.py` |
| Project films | `data/project-videos/<slug>.yaml` | `python scripts/build/generate_project_videos.py` |

Every generator except `render_resume_md.py` has `--check`, which writes nothing and fails when the committed output is out of date.
In the YAML files, a pair is always `[English, French]`.

`docs/` holds the published site next to these notes. Do not edit the built files there: see [local publishing](./local-publishing.md).

## Blog posts

One folder per post: `hugo/content/posts/<slug>/index.md`, `index.fr.md` and `images/`, with the same `translationKey` in both files. Add the slug to one topic in `hugo/data/post_topics.yaml`; the build stops when a post has none. A page that replaces another lists the old address under `aliases` without the `/fr` prefix, which Hugo adds itself.

After editing `hugo/themes/paper/assets/app.css`, run `npm ci && npm run build:css` in `hugo/`.

## Checks

- [Playwright tests](../../tools/ux-audit/E2E-PLAN.md): the CV and the blog in a browser.
- [GitHub Actions](./github-actions.md): what runs on a push, and the same commands locally.
- `pwsh -File scripts/ci/run-tests.ps1`: generated files and Python tests, no Hugo or Docker.
