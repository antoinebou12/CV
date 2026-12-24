# Scripts

| Folder | Purpose |
|--------|---------|
| `build/` | Generate the CV pages, résumé LaTeX, JSON Resume and Markdown from `data/`; project data, audio and films for the blog |
| `deploy/` | Sitemap merge, image optimization |
| `verify/` | Data schema, project pages, links, descriptions, PDFs and the deploy folder |
| `hugo/` | Hugo tag merge helper |
| `ci/` | Local smoke test (`test-pipeline-local.ps1`), `act`, aggregated tests |
| `tests/` | Python unit tests |

Repo root is resolved via `scripts/_repo.py` (`REPO_ROOT`).

## Common commands

```powershell
# Quality + unit tests (no Docker)
pwsh -File scripts/ci/run-tests.ps1

# Full local smoke (mirrors deploy + optional compile)
pwsh -File scripts/ci/test-pipeline-local.ps1 -SkipCompile

# GitHub Actions locally (quality workflow)
pwsh -File scripts/ci/run-act.ps1
```

```bash
python scripts/build/build_cv_page.py      # index.html, index-en.html, index-fr.html
python scripts/build/build_resume.py       # résumé sections and data/resume.*.json
python scripts/build/generate_cv.py        # résumé skills
python scripts/build/build_agent_home.py   # hugo/static/agent/home.md
```
