# Profile discovery

Use this skill when you need a compact machine-readable overview of Antoine Boucher's public work and contact entry points.

## Inputs

- Site root: `https://antoineboucher.info/`
- CV root: `https://antoineboucher.info/CV/`
- Blog root: `https://antoineboucher.info/CV/blog/`

## Recommended retrieval order

1. `/CV/.well-known/api-catalog`
2. `/CV/llms.txt`
3. `/CV/resume.md` (English default) or `/CV/resume.json`
4. `/CV/index.html` or `/CV/index-fr.html`
5. `/CV/blog/index.json`
6. `/CV/blog/index.xml`

## Notes

- Public static content only.
- English Markdown/JSON resume is the default for international agents; French parallels use `resume-fr.md` and `resume-fr.json`.
- No authenticated API is currently exposed.
