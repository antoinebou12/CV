---
name: Antoine Boucher CV and blog
description: One look for the CV, the blog and the project pages. Values come from design/tokens.json.
colors:
  canvas: "oklch(0.398 0.047 248)"
  paper: "oklch(0.985 0.006 190)"
  ink: "oklch(0.31 0.035 240)"
  muted: "oklch(0.40 0.028 240)"
  accent: "oklch(0.445 0.073 181)"
  soft: "oklch(0.956 0.012 190)"
  rule: "oklch(0.85 0.017 210)"
  canvas-dark: "#0a1019"
  paper-dark: "#111c2a"
  ink-dark: "#edf4fb"
  muted-dark: "#c2d0de"
  accent-dark: "#6fdbd0"
typography:
  display:
    fontFamily: "Fraunces, Georgia, serif"
    fontWeight: 600
  body:
    fontFamily: "Open Sans, system-ui, sans-serif"
    fontSize: "16px"
    lineHeight: 1.65
  code:
    fontFamily: "ui-monospace, SFMono-Regular, Consolas, monospace"
    fontSize: "13px"
rounded:
  sm: "4px"
  md: "7px"
  lg: "10px"
---

# Design

A paper sheet on a slate-blue canvas, one teal accent, Fraunces for titles and Open Sans for everything else. The CV, the blog, the project pages and the demos share it.

Values live in [`design/tokens.json`](design/tokens.json). `python scripts/build/sync_design_tokens.py` writes them to `css/design-tokens.css` and `hugo/assets/design-tokens.css`. The dark colours above are the CV's (`css/cv-page.css`); the blog sets its own in `hugo/assets/editorial.css`.

## Rules

- Space, type size and thin rules separate content. No cards inside cards, no shadows, no gradients.
- One accent. A filled button marks the main action of a page; other actions are links.
- Large numbers in the display face are for real, sourced figures, with their unit below.
- Titles say what the page or section is about. No small labels above them.
- Buttons, links in rows and form fields are at least 44px high. Focus is always visible.
- Text wraps on phones. Code blocks, wide tables and diagrams scroll inside their own box.
- Light and dark are both checked for WCAG AA contrast.
- Motion answers an action, or shows work in progress. It stops with the reduced-motion setting and with the pause button. The page reads completely without JavaScript.
- English and French have the same structure.

## Pages

| Page | Styles | Notes |
| --- | --- | --- |
| CV | `css/cv-page.css` | Generated, with its CSS and script inside the page. Jobs open and close, projects sit in one row, a skill shows where it was used |
| Projects list | `hugo/assets/catalog.css` | Pages to play with, featured projects with one figure each, then groups of plain rows with a search field |
| Project page | `hugo/assets/project.css` | 860px column: summary, film, audio, uses, commands, diagram, links |
| Interactive page | `hugo/assets/project.css`, `hugo/assets/labs/` | 1040px column. The demo comes first, its explanation after |
| Article list | `hugo/assets/editorial-index.css` | Grouped by topic |
| Article | `hugo/assets/editorial.css`, `custom.css` | One reading column. Contents on the side from 1100px, folded above the text below that |
| Header and menu | `hugo/assets/site-chrome.css` | Phone menu below 1024px |

## Articles

- The header shows the title, date, reading time and topics once. The first paragraph is the introduction.
- Use real project images only. Set `cover_none: true` when there is none, and `show_hero: false` when the figures in the text are enough. Show a cover once.
- A figure shows its whole content, with a caption when scale or origin matters.
- An image opens larger in a dialog with Close and Escape; the focus goes back to the image.
- Slides are images exported from the deck, with the PDF and PowerPoint to download.

## Diagrams

A project page shows a picture of its diagram first. The interactive version replaces it, with zoom, fit, full screen and SVG export, and a text version for screen readers. If the script fails, the picture stays.
