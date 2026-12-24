---
name: hugo-site
description: >-
  Edits the Hugo blog: posts, conference recaps, Paper theme overrides,
  bilingual pages, search and list templates, interactive demos and project
  pages. Use when changing hugo/ layouts, assets, i18n, post_kind, post topics,
  the Paper template, blog copy, or the projects list.
---

# Hugo site

The blog lives in `hugo/` (Paper theme). The CV pages (`index-en.html`, `index-fr.html`) are generated from `data/cv-page.yaml`: see the [cv-hero](../cv-hero/SKILL.md) skill.

## Where to edit

| Change | Edit |
| --- | --- |
| Home page | `hugo/layouts/index.html` |
| Article list and its topics | `hugo/layouts/posts/list.html`, `hugo/layouts/partials/post-row.html`, `hugo/data/post_topics.yaml` |
| Article page | `hugo/layouts/_default/single.html` |
| Projects list | `hugo/layouts/projects/list.html`, `hugo/data/project_catalog.yaml`, `hugo/assets/catalog.css` and `catalog.js` |
| Project page | `hugo/layouts/projects/single.html`, `hugo/assets/project.css`. Follow [project-docs](../project-docs/SKILL.md) |
| Interactive pages | `hugo/layouts/projects/lab.html`, `hugo/layouts/partials/labs/`, `hugo/assets/labs/` |
| Shaders, small demos, demo links, 3D models | Shortcodes described in `docs/development/blog-embeds.md` |
| Header, menu, dark mode | `hugo/layouts/partials/header.html`, `hugo/hugo.toml` menus, `hugo/i18n/en.toml` and `fr.toml`, `hugo/assets/site-chrome.css` |
| Look of articles | `hugo/assets/editorial.css`, then `hugo/assets/custom.css` |
| Search | `hugo/layouts/_default/search.html`, `hugo/layouts/index.json` |
| Page not found | `hugo/layouts/404.html`. Never edit built files under `docs/` |

Do not rename `btn-menu`, `nav-wrapper`, or the `open` class on `<html>`. The phone menu and the desktop menu switch at Tailwind `lg` (**1024px**).

Do not add Tailwind utilities that are not already in the precompiled theme CSS.

## Posts

Every public post is a pair with the same `translationKey`, `post_kind` and `date`:

- `hugo/content/posts/<slug>/index.md`
- `hugo/content/posts/<slug>/index.fr.md`

Add the slug to one topic in `hugo/data/post_topics.yaml`; the build stops otherwise. The header switches language, so do not link the translation in the text. When a post replaces another, add the old address to `aliases` in both files, without `/fr` in the French one.

`post_kind` is `article` (default), `conference` or `tutorial`. `conference-recap` still reads as `conference`. A conference post shows its photo from `images/featured.png`.

```yaml
post_kind: conference
title: "Event, place"
date: 2025-11-09T09:00:00-05:00
description: "One sentence of 50 to 160 characters, for cards and social previews."
translationKey: event-slug
tags: [Conference]
images: ["images/featured.png"]
```

`description` is not printed on the page: the lead is the first paragraph.

Write from the source the user gave or from the repo. Do not invent metrics, employers, attendance or outcomes. Short quotes only. Link the original event or post.

Do not add a project page for an article. When the post is about a project that has one, set `project_docs: <slug>`.

A Mermaid fence works in any post.

## Verify

```bash
cd tools/ux-audit && npm test -- e2e/blog.spec.ts e2e/projects.spec.ts
CV_NOTES_SITE=tmp/e2e-site/blog node --test scripts/verify/repository-notes.test.mjs scripts/verify/blog-links.test.mjs
```

The first command builds the blog into `tmp/e2e-site/blog` and checks both languages on a desktop and a phone. Run the second from the repository root.
