# GitHub Actions

Actions check the sources and compile the PDFs. They do not publish the site: that is a [local step](local-publishing.md).

## `quality.yml` (every push and pull request)

| Job | What it runs |
| --- | --- |
| `spellcheck` | `scripts/ci/spellcheck.py`: codespell for English, aspell for French. Advisory: it reports in the step summary and never fails |
| `html-validate` | The CV pages, `404.html` and `linktree/index.html` |
| `generated-files` | `validate_cv_data.py`, then `--check` on `build_cv_page.py`, `build_resume.py`, `generate_cv.py`, `build_agent_home.py`, `sync_design_tokens.py`, `generate_podcasts.py` and `generate_project_videos.py`; then `pytest scripts/tests` |
| `project-docs-structure` | Builds the blog, then `repository-notes.test.mjs` (project data and pages), `blog-links.test.mjs` (links, anchors, old addresses) and `verify_meta_descriptions.py` |
| `frontend-e2e` | The [Playwright tests](../../tools/ux-audit/E2E-PLAN.md), PDFs included |

The podcast and film checks compare hashes stored next to each file. They need no network and no ffmpeg.

## Other workflows

- `compile-cv.yml`: on a change to the résumé sources, checks the generated LaTeX, builds the CV and cover letters with Docker, reads the PDFs back with `verify_cv_pdf_text.py` and commits them (`[skip ci]`).
- `lighthouse.yml`: Lighthouse on the CV and blog pages listed in `lighthouserc.json`. Thresholds are warnings.
- `link-check.yml`: Lychee, advisory, also weekly.
- `repository-documentation.yml`: tests the extraction scripts; started by hand, it refreshes `hugo/data/repository_*.json` and uploads them as an artifact.

## The same checks on your machine

```powershell
pwsh -File scripts/ci/run-tests.ps1                          # generated files and Python tests
pwsh -File scripts/ci/test-pipeline-local.ps1 -SkipCompile   # also builds and checks the whole site
pwsh -File scripts/ci/run-act.ps1                            # the workflow itself, with act
cd tools/ux-audit; npm test                                  # browser tests
```

`pip install pre-commit; pre-commit install` runs the spellcheck, the data check and the generator checks on the files of each commit.
