# Why I kept rebuilding this website, and what finally helped

> This site went from four toolchains to one repository and one design. Then I had to face the other problem, which was too many pages.

- HTML page: https://antoineboucher.info/CV/blog/posts/portfolio-hugo-website-refonte/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/posts/portfolio-hugo-website-refonte/index.md
- Published: 2026-10-24
- Updated: 2026-12-24
- Tags: Hugo, Portfolio, JSON Resume, Static Site
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



I have rebuilt this website several times, and most of those rebuilds were about tools. They helped. But in December 2026, with everything finally running from one place, the site was still hard to keep up to date, because it had 59 articles and several of them told the same story. This is how it got there and what I removed.

| When | What changed | What it left open |
| --- | --- | --- |
| 2022 | The web CV becomes one JSON Resume file | The PDF is still written separately |
| End of 2023 | Four ways of building things in one repository | Only the web CV is published automatically |
| January 2024 | A fresh start with Hugo and a ready-made theme | The theme decides what a page can be |
| January 2026 | One repository and one design for everything | Pages are so easy to add that there are too many |
| December 2026 | 59 articles become 37 | Keeping it that way |

## One CV file, and then a second one

The first good decision was to stop writing my CV as a page. In 2022 I moved it to [JSON Resume](https://jsonresume.org/), an open format where the whole CV is one structured file. Jobs, dates and skills are data, and a theme turns them into a web page or a PDF. Changing the look no longer meant touching the text.

![Grid of eight JSON Resume themes, all showing the same sample CV with different layouts](https://antoineboucher.info/CV/blog/posts/portfolio-hugo-website-refonte/images/json-resume-themes.png "One file, many layouts: themes from the JSON Resume project.")

It worked for the web version. The PDF, however, was a separate LaTeX document that knew nothing about that file. So there were two CVs, and every new job had to be written twice.

## Four toolchains and one of them automated

By the end of 2023 the old repository contained four ways of building things. The web CV used npm, the PDF used LaTeX, a small page of links used Hugo, and Docker files were there to serve some of it. Only the web CV was published automatically. For everything else, I had to remember how it worked.

Hugo is a program that reads plain text files and writes a finished website from them. A theme is the set of templates that decides how that website looks.

The page of links was my first Hugo site, and I had made it by copying a theme into my project and editing it. That meant the theme's demo files were now mine, along with settings that pointed to folders I did not have, and every fix from the author had to be merged by hand. The blog was a link to someone else's theme, and its articles were no longer in the repository at all.

At the very end of the year I deleted the old site folder, and in January 2024 I started again with Hugo and a ready-made theme.

![First Hugo version of the site: a dark theme with a course module about Python environments, a side menu and a table of contents](https://antoineboucher.info/CV/blog/posts/portfolio-hugo-website-refonte/images/first-hugo-site.png "The January 2024 version. The theme decided most of it.")

It gave me search, menus and comments on the first day. Later I wanted conference notes, recipes and project pages, and I spent my time arguing with the theme's idea of what a page should be.

## One repository, one design

The version you are reading grew out of a new repository in January 2026. The CV, the articles and the project pages live side by side as plain files, in English and in French, and are published together.

I chose a much simpler theme for the blog and wrote the pages I needed on top of it. The colours, the spacing and the rules for motion are written down in [one design document](https://github.com/antoinebou12/CV/blob/main/DESIGN.md), so the CV and the blog look related without being identical. When I fix the header of an article, it is fixed on every article.

![Project page of the current site in light colours: the list of sections on the left, then the title, a short description, a button to the code and a few figures about the repository](https://antoineboucher.info/CV/blog/posts/portfolio-hugo-website-refonte/images/site-december-2026.en.webp "A project page in December 2026: what it is, where the code is, then the story.")

It took until December 2026 for the two CVs to share their facts. Jobs, projects and education now live in data files that hold the English and the French side by side. Scripts turn them into the web pages, the plain-text versions and the matching parts of the PDF.

Two loose ends remain. The list of skills in the PDF still has a file of its own, and each job has a short text for the PDF and a longer one for the web. I can live with that, because an automatic check tells me when a generated page no longer matches its source. The page about [this site's code](https://antoineboucher.info/CV/blog/projects/notes/cv/) follows one real line of my CV from the data file to the PDF.

*Diagram: Two places to write, one website at the end. Everything between them is done by scripts.*

## 59 articles, 37 stories

With publishing solved, adding a page became easy, and I added a lot of them. My homelab was told in three posts. So was this website. The reverse proxy had two, and the second one spent a paragraph explaining how it related to the first. When a fact changed, it had to be corrected in every place that mentioned it.

In December 2026 I went the other way. The blog went from 59 articles to 37. Posts about the same subject became one story, told in order, and the old addresses redirect to the new one so that existing links still work. This article is itself three older ones.

The project pages had a different version of the same problem. Each one had grown sections because a section was possible: language statistics, dependency tables, diagrams of the build. A visitor wants to know what the project does, see it, and find the code. The pages now start there and mostly stop there.

## Showing the thing itself

The part I like most replaced a lot of text. When a project can run in a browser, its page now runs it, once you press start. [FlashGames](https://antoineboucher.info/CV/blog/projects/notes/flashgames/), for example, is a collection of three Flash games I made around age 12, and a paragraph about them would be a poor substitute:

FlashGames | https://antoinebou12.github.io/FlashGames/ | Old Flash games that still run in a browser

The article on [Dimension](https://antoineboucher.info/CV/blog/posts/dimension-rust-math-rendering/), my graphics code in Rust, has demos of the same kind. Nothing loads until you ask for it, which keeps the page light for readers who came for the text.

When the real program cannot run in a page, I sometimes build a small model of its main idea. On the [uml-skill page](https://antoineboucher.info/CV/blog/projects/notes/uml-skill/#link), you type a diagram and watch it shrink into a web address. Trying it takes less time than reading a paragraph about compression. Two older collections got the same treatment: [six CodePen demos](https://antoineboucher.info/CV/blog/posts/codepen-demos-antoinebou13/) and [six shaders](https://antoineboucher.info/CV/blog/posts/shadertoy-six-shaders/).

Each rebuild fixed something real. What made the site easier to look after was having fewer places where the same fact is written. Before adding a page, I would now look for the one that already tells that story.

