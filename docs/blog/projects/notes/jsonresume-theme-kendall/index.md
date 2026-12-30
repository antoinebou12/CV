# jsonresume-theme-kendall: one data file, one résumé page

> A fork of the Kendall theme for JSON Resume, which turns a résumé written as data into a web page you can print.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/jsonresume-theme-kendall/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/jsonresume-theme-kendall/index.md
- Published: 2026-10-23
- Updated: 2026-12-30
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/jsonresume-theme-kendall
- Created: 2023-03-30. Last activity: 2024-04-05. Fork of LinuxBozo/jsonresume-theme-kendall
- Commits: 59. Stars: 0. License: MIT
- Languages: JavaScript 56%, CSS 44%



## Content here, looks there

[JSON Resume](https://jsonresume.org/) is a shared format: your jobs, studies and skills go in a file named `resume.json`. A **theme** is the program that turns that file into a page. It is like pouring the same text into a different printed form: change the theme, keep the content.

## Whose work is what

The theme is the work of M. Adam Kendall ([LinuxBozo](https://github.com/LinuxBozo/jsonresume-theme-kendall)), with help from contributors such as JaredCubilla, dbkaplun, atomfrede, anthu and mchelen. It uses Bootstrap for the layout and Font Awesome for the icons.

My copy changes one line, in April 2023: in the education section, the end year is written before the start year. Everything else described here is theirs.

## What happens when you render

**From resume.json to a page**

```text
actors: You | resume-cli | Theme | Template
You -> resume-cli: `resume serve --theme .`
resume-cli -> Theme: Hands over the data from `resume.json`
Theme -> Theme: Splits dates, picks icons and a photo
Theme -> Theme: Sets a flag for each section that has content
Theme -> Template: Data plus the two style sheets
Template --> Theme: Finished HTML
Theme --> resume-cli: One HTML page
resume-cli --> You: Preview on port 4000
```

*Diagram: The code prepares the data; the template only places it.*

## A template that cannot think

The page is written with Mustache, a deliberately simple template language. It can repeat a block and show or hide it, but it cannot test a condition or cut a date. So the JavaScript does that work first and leaves plain values behind.

[index.js](https://github.com/antoinebou12/jsonresume-theme-kendall/blob/d1401cef84466c09cb84f8752c185fc96e3f5c6e/index.js#L106-L128)

```javascript
if (resumeObject.work && resumeObject.work.length) {
    resumeObject.workBool = true;
    _.each(resumeObject.work, function(w){
        if (w.startDate) {
            w.startDateYear = (w.startDate || "").substr(0,4);
            w.startDateMonth = getMonth(w.startDate || "");

        }
        if(w.endDate) {
            w.endDateYear = (w.endDate || "").substr(0,4);
            w.endDateMonth = getMonth(w.endDate || "");
        } else {
            w.endDateYear = 'Present'
        }
        if (w.highlights) {
            if (w.highlights[0]) {
                if (w.highlights[0] != "") {
                    w.boolHighlights = true;
                }
            }
        }
    });
}
```

- Lines 1-2: A flag says "there is at least one job", so the template can print the section title once or not at all.
- Lines 3: Every job is prepared the same way.
- Lines 4-8: `2021-05-01` becomes `May` and `2021`. The month comes from a lookup by the sixth and seventh characters.
- Lines 9-14: No end date means the job is current, so the page says Present.
- Lines 15-21: Bullet points are shown only if the first one is not empty.

## A tiny résumé, followed through {#example}

Take this invented file, with one job and one school:

```json
{
  "work": [
    { "name": "Corner Bakery", "position": "Baker", "startDate": "2021-05-01" }
  ],
  "education": [
    { "institution": "Example College", "startDate": "2018-09", "endDate": "2021-04" }
  ]
}
```

I added a name, which the theme requires, and ran it:

| In the file | What the code leaves for the template | What the page prints |
| --- | --- | --- |
| One job in `work` | `workBool` is true | The title "Work Experience" |
| `startDate` is `2021-05-01` | `May` and `2021` | May 2021 |
| No `endDate` | `Present` | May 2021 – Present |
| Nothing in `awards` | No flag at all | No "Awards" title |
| A school from 2018 to 2021 | `2021` and `2018` | 2021 2018, in my copy's order |

A date with only a year, such as `2021`, still works: no month is found, so the page prints the year alone.

Now fill it in yourself. Empty the first award and keep the second, or write a date in words.

The checks are not the same everywhere. For jobs and volunteering, the code counts the entries. For awards, education, skills and most other lists, it looks at the first entry only, so one blank line at the top hides the whole section. If a section is missing from your page, look there first.

The same idea repeats for volunteering, education, awards and publications. It costs some repeated code, and it keeps the template easy to read for someone who only wants to change the look.

## My own résumé, put through it {#own}

This site keeps my résumé in the same format, so in December 2026 I gave that file to the theme and opened the result.

![A résumé page with a round photo at the top, the About and Work Experience boxes on the left, and Contact and Education on the right](https://antoineboucher.info/CV/blog/projects/notes/jsonresume-theme-kendall/images/my-resume.webp "My résumé in the Kendall theme. In the education box, the end year comes first: that is the one line my copy changes.")

| In my file | On the page |
| --- | --- |
| 10 jobs, 2 degrees, 5 groups of skills | All there, each under its title |
| GitHub and LinkedIn | Each finds its icon from its name |
| 12 certificates | **Nothing.** The theme has no section for them, and does not say so |
| 5 projects, each with a link | The name and the description, without the link |
| Volunteer work with no dates | “– Present”, even when it is long over |

Nothing here is a crash. A theme prints what it knows and stays silent about the rest, so the page looks complete. Before you send a résumé made this way, count: does the page have as many sections as your file has lists?

## Give the certificates back {#certificates}

The missing section takes eleven lines in `resume.template`, placed just before the skills. Mustache can ask a list for its length, so the JavaScript needs no change:

```html
{{#certificates.length}}
<!-- CERTIFICATES -->
<div class="box">
  <h2><i class="fas fa-certificate ico"></i> Certificates</h2>
  <ul class="list-group">
    {{#certificates}}
    <li class="list-group-item"><b>{{name}}</b>, {{issuer}} {{date}}</li>
    {{/certificates}}
  </ul>
</div>
{{/certificates.length}}
```

I ran my file through the theme again: the 12 certificates are there, between Education and Skills. With an empty list, or with no list at all, no title appears.

I have not proposed it to the original project, and my copy does not contain it. It shows where to add a section of your own.

## Use it

The shortest way needs only Node.js. Copy the project, put your `resume.json` in its folder, and let the theme write one page. That is how I made the picture above:

```bash
git clone https://github.com/antoinebou12/jsonresume-theme-kendall.git
cd jsonresume-theme-kendall
npm install
```

```bash
node -e '
const fs = require("fs"), theme = require("./index.js");
const resume = JSON.parse(fs.readFileSync("resume.json", "utf8"));
fs.writeFileSync("resume.html", theme.render(resume));
'
```

Those last quotes are for a Unix style terminal. In PowerShell, put the three lines in a file named `make.js` and run `node make.js`.

The README uses the JSON Resume command line tool instead, which also shows a preview while you write. I did not run these:

```bash
npm install -g resume-cli
resume serve --theme .
```

You can create a first file with `resume init`. Note that `--theme kendall` would load the published theme, not this copy. To keep a PDF, print the page from your browser: a second style sheet hides the photo and the link addresses. My ten jobs take four Letter pages, so shorten the file before you print it for an employer.

## Access it needs

| It uses | For | What to know |
| --- | --- | --- |
| Your `resume.json` | The content | The page shows whatever you put in it, so leave out what should stay private |
| Gravatar | A photo when none is given | The page asks Gravatar with a fingerprint of your email |
| Two public CDNs | Bootstrap and Font Awesome | Needs internet to look right |

## Limits

- **A name is required.** Without `basics.name`, the code stops with an error, because it writes the name in capitals first.
- **Summaries and bullet points are placed as they are**, HTML included. That is handy for a word in bold, and a reason not to render a stranger's file.
- **Your address and phone number are printed** if they are in the file.
- **An end year in the future** gets “(expected)” in the education section, and nowhere else.

Month names and words such as "Present" are in English only. The theme targets version 1.0.0 of the résumé format, and there are no tests.


