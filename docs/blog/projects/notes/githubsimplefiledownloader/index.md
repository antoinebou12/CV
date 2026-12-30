# GithubSimpleFileDownloader: one file from a repository

> A browser extension from 2019 that added a download button to GitHub, GitLab and Bitbucket file lists, and the file size on the first two.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/githubsimplefiledownloader/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/githubsimplefiledownloader/index.md
- Published: 2026-10-23
- Updated: 2026-12-30
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/GithubSimpleFileDownloader
- Created: 2019-04-21. Last activity: 2022-09-29 (archived)
- Commits: 7. Stars: 3. License: -
- Languages: JavaScript 98%, CSS 2%



## The problem it solved

You want one file from a project, and the site offers the whole repository as a ZIP, or several clicks through to the raw view. This Chrome extension put a small icon next to each name in the file list. Click it on a file and it downloads; click it on a folder and it opens the folder.

It no longer works. The README says so, and the repository is archived. It is kept here as a short lesson in what a browser extension can do, and why it can stop doing it. The page ends with [a small version that works today](#rebuilt).

![Two file lists with a small icon beside each name and a size beside each file: GitLab behind, GitHub in front](https://antoineboucher.info/CV/blog/projects/notes/githubsimplefiledownloader/images/both-sites.webp "The extension in 2019, on GitLab and on GitHub. Folders get the icon but no size.")

## What happens on a page

A **content script** is JavaScript the browser runs inside a web page you visit. It can read and change what you see, a bit like writing notes in the margin of someone else's book.

**Adding the download icons**

```text
actors: You | Extension | GitHub page | Raw file host
You -> GitHub page: Open a repository
Extension -> GitHub page: Waits until the page is ready
Extension -> GitHub page: Adds an icon and a size slot to each row
Extension -> Raw file host: Fetches every listed file
Raw file host --> Extension: The file's text
Extension -> GitHub page: Turns the icon into a download link
Extension -> GitHub page: Reads the size from the file's page
You -> GitHub page: Click the icon
```

*Diagram: One script per site, because each site draws its file list differently.*

## Three sites, three sets of rules

The idea is the same everywhere, but each site draws its list in its own way. Here is what each script had to know:

| | GitHub | GitLab | Bitbucket |
| --- | --- | --- | --- |
| A row is | `td.content` | `td.tree-item-file-name` | `tr.iterable-item` |
| It is a folder when | The link has no ending | The link has no ending | The site says so, with `dirname` |
| Raw address | Another host, without `blob/` | `blob/` becomes `raw/` | The first `src` becomes `raw` |
| Shows the size | Yes | Yes | No |

Bitbucket was the only one to give a real answer about folders, so a file called `LICENSE` worked there and nowhere else. It also had its own trap. The script replaces the first `src` it meets in the link, and that can be the wrong one:

```text
/team/src-tools/src/master/run.txt    the link in the page
/team/raw-tools/src/master/run.txt    what the script asks for
```

The project's name was changed, so the page does not exist. The code to read a size is in the Bitbucket script too, but nothing ever calls it.

## Turning a link into a download

[src/inject/inject_github.js](https://github.com/antoinebou12/GithubSimpleFileDownloader/blob/dfdd7966db41841e272eddfeefe80332feab161d/src/inject/inject_github.js#L65-L92)

```javascript
  async function fetchDownloadLink(id){
	return await fetch(getRawLink(id)[0])
		.then(function(response) {
			response.text().then(function(text) {
				// get link element
				tdContainer_linkId = document.querySelectorAll('td.content')[id]
				newLinkElement = tdContainer_linkId.childNodes[3]

				if(getRawLink(id)[1] == false){
					let dataFile = new Blob([text], {type: 'text/plain'});
					newDownloadUrl = window.URL.createObjectURL(dataFile);

					newLinkElement.setAttribute("href", newDownloadUrl)
					newLinkElement.setAttribute("download", /[^/]*$/.exec(getRawLink(id)[0])[0])
					getFileURLDocument(id).then(function(result) {
						changeFileSize(id, result);
					});
				}else{

					newLinkElement.setAttribute("href", getRawLink(id)[0])
				}

			})
		.catch(function(error){
			console.error(id, error)
		})
	}) 
  }
```

- Lines 1-2: Ask for the raw version of the file in row `id`: the same address on the raw host, without `blob/`.
- Lines 3-6: Read the answer as text and find the icon's link in that row.
- Lines 9-12: A **Blob** is a file held in the browser's memory. `createObjectURL` gives it a temporary address, and the `download` attribute makes a click save it under its own name.
- Lines 13-15: Then fetch the file's normal page to read its size.
- Lines 16-19: A folder keeps an ordinary link.

Take the row `manifest.json`, 1.03 KB in the picture. Its link in the page is `/antoinebou12/GithubSimpleFileDownloader/blob/master/manifest.json`. The script removes `blob/` and puts the raw host in front:

```text
https://raw.githubusercontent.com/antoinebou12/GithubSimpleFileDownloader/master/manifest.json
```

That address returns the file itself, without GitHub's page around it. You can still do this by hand, and it works for any public file.

Two choices are worth noticing. Every file in the list is fetched as soon as the page loads, even if you never click, which is wasteful on a big folder. And the file is read as text, which breaks everything that is not text.

I tried it on the extension's own icon, a picture of 8,190 bytes. Read as text and saved again, it weighs 14,539 bytes, and 3,226 characters became the same "I could not read this" mark. See what survives:

The repair is one word. `response.blob()` copies the bytes without reading them, and the next lines of the script would not even need to change much, since they build a Blob anyway.

## Why it stopped

The scripts find rows by the page's internal class names, such as `td.content`. Sites redesign, those names change, and the script finds nothing. The likely lesson: the further you depend on someone else's page layout, the sooner you break. Chrome has also since retired version 2 of the extension format, which this one declares.

A folder is recognised by having no file extension, so files such as `LICENSE` were treated as folders.

Give the script a few links and see where the guess goes wrong. Try the repository with a dot in its name.

The page already held a better clue. GitHub writes `blob` in the link of a file and `tree` in the link of a folder, so one look at that word would have been enough.

## Rebuilt for today, in two files {#rebuilt}

In December 2026 I wrote the idea again, for GitHub only, with the lessons above. It fits in two small files.

![Today's GitHub file list, with a small arrow button after .gitignore, README.md and manifest.json, and none after the two folders](https://antoineboucher.info/CV/blog/projects/notes/githubsimplefiledownloader/images/rebuilt.webp "The new version on the old project's own page. Folders get no button.")

`manifest.json` says where the script may run:

```json
{
  "manifest_version": 3,
  "name": "One file from GitHub",
  "version": "2.0",
  "content_scripts": [
    { "matches": ["https://github.com/*"], "js": ["add.js"] }
  ]
}
```

`add.js` does the work:

```javascript
const LIST = 'table[aria-labelledby="folders-and-files"]';
const IS_FILE = /^\/[^/]+\/[^/]+\/blob\//;

async function save(path) {
  const answer = await fetch("https://raw.githubusercontent.com" + path.replace("/blob/", "/"));
  if (!answer.ok) return alert("GitHub answered " + answer.status);
  const link = document.createElement("a");
  const bytes = await answer.arrayBuffer();
  link.href = URL.createObjectURL(new Blob([bytes], { type: "application/octet-stream" }));
  link.download = decodeURIComponent(path.split("/").pop());
  link.click();
  URL.revokeObjectURL(link.href);
}

function addButtons() {
  for (const link of document.querySelectorAll(LIST + " a[href]:not([data-seen])")) {
    link.dataset.seen = "yes";
    const path = link.getAttribute("href").split(/[?#]/)[0];
    if (!IS_FILE.test(path)) continue;
    const button = document.createElement("button");
    button.textContent = "↓";
    button.title = "Download " + link.textContent;
    button.onclick = () => save(path);
    link.after(button);
  }
}

addButtons();
new MutationObserver(addButtons).observe(document.body, { childList: true, subtree: true });
```

Three decisions separate it from the version of 2019:

| In 2019 | Now | Why |
| --- | --- | --- |
| Looks for `td.content`, a class name | Looks for `/blob/` in the link | Addresses are shared and bookmarked, so GitHub changes them far less often than its style names |
| Downloads every file when the page opens | Downloads one file, on a click | A folder of 200 files no longer means 200 requests |
| Reads the file as text | Copies the bytes | A picture stays a picture |

**One click, one file**

```text
actors: You | Extension | GitHub page | Raw file host
Extension -> GitHub page: Finds the links that contain blob
Extension -> GitHub page: Adds an arrow after each one
You -> GitHub page: Click an arrow
Extension -> Raw file host: Asks for that one file
Raw file host --> Extension: Its bytes
Extension --> You: Saves them under the same name
```

The last line of the script watches the page. GitHub changes the list without reloading when you open a folder, so the arrows must be added again each time.

### What I checked

I loaded it in a clean Chromium and let a script do the clicking:

- The old script would find nothing: today's page has no `td.content` at all.
- `manifest.json` and a picture of 8,190 bytes arrived identical to the originals. Git names each file by a fingerprint of its content, and the fingerprints matched.
- The arrows come back after opening a folder.
- My first try saved `LICENSE` as `LICENSE.txt`. The browser saw text and added an ending. Calling the bytes `octet-stream`, which means "just bytes", stopped it.

It has limits. It shows no sizes, it leaves GitLab and Bitbucket out, and it is made for public projects. It will also break one day, if GitHub renames its list. There is only one line to repair.

### Try it

1. Put the two files above in an empty folder.
2. Open `chrome://extensions` and turn on Developer mode.
3. Choose "Load unpacked" and pick the folder.
4. Open any public project on GitHub.

The old code is still there to read. A current Chrome refuses to load it, because its `manifest.json` declares version 2 of the format.

```bash
git clone https://github.com/antoinebou12/GithubSimpleFileDownloader.git
```

## Access the old one asked for

| It asks for | For | What to know |
| --- | --- | --- |
| Pages on github.com, gitlab.com and bitbucket.org | Adding the icons | It runs on every page of those sites |
| `contentSettings` permission | Declared in the manifest | I found no code that uses it |
| Network | Fetching files and their pages | With your signed-in session on the same site |

The rebuilt one asks for a single thing, the pages of github.com.


