# AEO tracker configuration (external product)

After deploying CV changes, update the **AEO / Answer Engine** product settings for `https://antoineboucher.info/` so scores match your real positioning.

## Industry and services

| Field | English value |
|-------|----------------|
| **Industry** | Software engineering — platform, graphics, and secure cloud systems |
| **Products / services** | Platform and backend engineering, interactive graphics, GitLab/Kubernetes delivery, DevSecOps teaching and lab infrastructure |

Do **not** use generic “multi-cloud consulting firm” unless that is the brand you want models to cite.

## Suggested key prompts

Replace enterprise consulting prompts with prompts aligned to public content:

- Who is Antoine Boucher platform graphics engineer Montréal?
- What is uml-mcp MCP UML diagrams?
- DevSecOps LOG8100 teaching assistant Polytechnique
- IMC2 secure cloud platforms GitLab GKE Terraform

## On-site signals (repo)

| Artifact | Path |
|----------|------|
| Snippet lead | `index-en.html` / `index-fr.html` (`.aeo-agent-only`) |
| Freshness | `article:modified_time`, `<time datetime>` |
| Source data | `data/aeo.yaml` (`lead`, `lastUpdated`, …) → `python scripts/build/build_cv_page.py` and `python scripts/build/build_agent_home.py` |

## After deploy

1. [Publish](local-publishing.md) and wait for GitHub Pages.
2. Purge Cloudflare cache (`/CV/`, `/.well-known/*`, `/llms.txt`, `/robots.txt`).
3. Run `powershell -NoProfile -ExecutionPolicy Bypass -File scripts\ci\verify-agent-ready-production.ps1 -SitePrefix /CV` — all checks should pass.
4. Re-run **AEO Readiness** on the tracker URL.

Until step 1–2 complete, production may still return **404** for `/.well-known/api-catalog` and stale `llms.txt` (missing `resume.md` links).
