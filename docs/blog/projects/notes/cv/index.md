# CV: one repository for a bilingual résumé and a project blog

> The source of this website: a bilingual résumé as web pages, PDFs and JSON, plus a Hugo blog that documents my public repositories.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/cv/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/cv/index.md
- Published: 2026-10-23
- Updated: 2026-12-25
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/CV
- Created: 2026-01-06. Last activity: 2026-12-22
- Commits: 372. Stars: 1. License: MIT
- Languages: JavaScript 36%, HTML 20%, Mermaid 14%, Python 11%, CSS 11%, TypeScript 3%



## Why it exists

A résumé lives in many shapes at once. A recruiter wants a PDF. A phone wants a web page. A program wants JSON. In two languages, that is a lot of copies of the same facts, and copies drift apart.

This repository keeps them together, next to a blog with articles and one page for each of my public projects. You are reading one of those pages. The goal written down for the project pages is that a reader can say what a piece of software does, who it is for and how to start it.

## What it publishes

| What you see | Where it comes from |
| --- | --- |
| Résumé web pages, English and French | `data/cv-page.yaml` and `data/cv-page-jobs.yaml`, turned into `index-en.html` and `index-fr.html` |
| Résumé PDFs | LaTeX files in `cv-en/` and `cv-fr/`, mostly written by scripts from the same data, then built with XeLaTeX |
| `resume.json` and `resume.md` | `data/cv-page.yaml`, through `data/resume.en.json` and `data/resume.fr.json` |
| Blog, recipes and project pages | `hugo/`, built with Hugo |
| Podcasts and short project films | Scripts I run by hand; the finished files sit beside each page |
| `llms.txt`, a Markdown copy of each blog page, sitemap | Generated during the build |

The last row is for programs that read websites, such as AI assistants: they get plain text without the layout.

One template draws both languages, so the English and French pages cannot end up with different sections. On GitHub, a check fails when a generated file no longer matches its source. Spelling and link checks only warn.

## Follow one line

Here is a real line from the job I had at IMC2, a cybersecurity research institute. It is stored once, with the two languages side by side:

```yaml
- { text: ["Split a monolith into one repository per service and ran 5 GitLab CI/CD
      pipelines on dedicated runners across two GKE clusters.",
    "Découpage d'un monolithe en un dépôt par service et exploitation de 5 pipelines
      GitLab CI/CD sur des runners dédiés, sur deux clusters GKE."] }
```

From there it travels by script:

1. `build_resume.py` copies the English half into `data/resume.en.json` and the French half into `data/resume.fr.json`.
2. The same script writes each half in a LaTeX file, as one `\item`. It puts a backslash before characters such as `%` and `&`, which LaTeX would otherwise read as commands.
3. `render_resume_md.py` turns the JSON into `resume.md`.

Write a line of your own and see what each format asks for.

The table on the LaTeX side has only eight entries, those my text has needed so far. A brace or a backslash would slip through, and I would find out when the PDF fails to build.

![The same job shown twice: a list of five long points on the web page, and four one-line points in the PDF](https://antoineboucher.info/CV/blog/projects/notes/cv/images/one-job.en.webp "The same job on the web page, at the top, and in the PDF, below.")

The web page says more than the PDF, because it has the room. Its longer text for each job lives in `data/cv-page-jobs.yaml`. So I still write each job twice, a short version and a long one, and no script can tell me if the two disagree. The list of skills has the same weakness: the PDF reads its own, in `data/cv.yaml`.

## How the pieces fit

Scripts turn a few source files into the formats above. Hugo builds the blog. One last step gathers everything into `docs/`, the folder GitHub Pages serves.

*Diagram: Sources on the left, generators in the middle, and a single published folder on the right.*

## Publishing a change

There is no deployment server. I publish from my own computer with one command, and the script stops at the first failure.

**From an edit to the live site**

```text
actors: Author | Publish script | Build script | GitHub
Author -> Publish script: `publish_site.py --publish`
Publish script -> GitHub: Fetches `main`, checks nothing is newer
Publish script -> Build script: Builds the whole site
Build script -> Build script: Copies files, runs Hugo in a temp folder
Build script -> Build script: Verifies the result and the sitemap
Build script --> Publish script: Updated `docs/`
Publish script -> GitHub: Is every linked repository public?
GitHub --> Publish script: Yes, checked without signing in
Publish script -> GitHub: Commits `docs/` and pushes
GitHub --> Author: Pages serves the new version
```

The repository check is a nice detail. A link to a private repository works on my machine because I am signed in. The script asks GitHub with sign-in disabled, so it sees what a visitor sees.

## Removing what no longer exists

A build that only copies new files leaves old ones online forever: a renamed page, a deleted picture. This function cleans them up without touching the folders written by hand.

[scripts/deploy/build_docs.py](https://github.com/antoinebou12/CV/blob/ea392c6cac5747ed445dc228f13d99e464297bd4/scripts/deploy/build_docs.py#L90-L106)

```python
def prune_generated(site):
    """Delete files under the generated directories (blog/, css/, .well-known/, ...) that this
    build no longer produces, so superseded bundles, renamed pages and deleted images stop
    being served. Directories the build does not create, such as docs/development/, are untouched."""
    removed = 0
    for directory in (path for path in site.iterdir() if path.is_dir()):
        published = DEST / directory.name
        if not published.is_dir():
            continue
        for old in sorted(published.rglob("*"), reverse=True):
            relative = old.relative_to(DEST)
            if old.is_file() and not (site / relative).exists():
                old.unlink()
                removed += 1
            elif old.is_dir() and not any(old.iterdir()):
                old.rmdir()
    return removed
```

- Lines 6: Only looks at folders the new build produced. `docs/development/` is not one of them, so it is never visited.
- Lines 7-9: A folder that has never been published has nothing to clean.
- Lines 10: Reverse order lists the content of a folder before the folder itself, so it can be emptied first.
- Lines 11-14: A published file with no twin in the fresh build is stale. It is deleted and counted.
- Lines 15-16: Empty folders go too.

## Run it yourself

You need Python, Node, Hugo extended and Git, plus Docker for the PDFs. These commands come from the README.

```bash
git clone --recurse-submodules https://github.com/antoinebou12/CV.git
cd CV
pip install -r requirements-ci.txt
cd hugo && hugo server -D          # preview the blog
cd .. && python build_cv.py build --all   # build both PDFs
```

The submodule is the Paper theme by nanxiaobei, which the blog builds on. To host your own copy, serve the `docs/` folder as static files; here GitHub Pages serves it from the `main` branch.

## Access it needs

| It uses | For | What to know |
| --- | --- | --- |
| Push access to the repository | Publishing | Only the `--publish` flag writes to GitHub |
| Docker | LaTeX builds | No local TeX installation needed |
| Network | Fonts, data refresh, link checks | The published site is plain static files |
| GitHub sign-in through `gh` | The stars page | Optional |
| An Anthropic API key | Writing new podcast scripts | Optional; voices come from edge-tts |

The GitHub Actions workflow that compiles the PDFs has write permission so it can commit them back. The quality checks can only read.


