# Browser tests

Playwright opens the CV and the blog the way a visitor does: English and French, on a desktop (1280 px) and a phone (390 px).

```powershell
npm ci; npx playwright install chromium   # once
npm test                                  # builds the blog, serves the site, runs everything
npm test -- e2e/cv.spec.ts                # one file
npm test -- --project phone -g "ray"      # one screen size, by name
npm run test:unit                         # the image viewer alone, no site needed
npm run serve                             # the test site, to look at it yourself
```

| File | Covers |
| --- | --- |
| `e2e/cv.spec.ts` | Jobs, project row, skills, theme, motion, talk, booking link, links, same content in both languages, reading without JavaScript |
| `e2e/blog.spec.ts` | Lists, search, menus, theme, language switch, article tools (audio, contents, image viewer, tables), demo links, Markdown versions |
| `e2e/projects.spec.ts` | Projects list with its search and groups; project pages with film, audio, commands |
| `e2e/labs.spec.ts` | The three interactive pages, the shaders and the small pens |
| `e2e/pages.spec.ts` | Every page of the sitemap: loads, one title, images, languages, fits the screen |
| `e2e/webmcp.spec.ts` | Page tools for browser agents, in installed Chrome and Edge |
| `e2e/cv-pdf.spec.ts` | The résumé PDFs: pages, headings, links, margins |

`e2e/site.ts` holds the shared checks. Every test fails on a console error. Requests to other sites are answered with an empty page, except the Mermaid CDN.

| Variable | Effect |
| --- | --- |
| `E2E_SKIP_BUILD=1` | Reuse the last blog build |
| `E2E_LIMIT=20` | `pages.spec.ts` opens only the first 20 pages of each section |
| `E2E_PORT` | Port of the test site (8891) |
| `E2E_PDF_LINKS=1` | Also requests every link of the PDFs |
| `E2E_URL`, `E2E_PREFIX` | Test a site that is already online: `$env:E2E_URL='https://antoineboucher.info'; $env:E2E_PREFIX='/CV'; npx playwright test --config playwright.e2e.config.ts`. Use PowerShell: Git Bash rewrites `/CV` |

Reports, screenshots and traces of failures land in `e2e-report` and `e2e-results`, replaced by each run.
