# GithubSimpleFileDownloader: one file from a repository

> A browser extension from 2019 that added a download button and the file size to GitHub, GitLab and Bitbucket file lists.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/githubsimplefiledownloader/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/githubsimplefiledownloader/index.md
- Published: 2026-10-23
- Updated: 2026-12-25
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/GithubSimpleFileDownloader
- Created: 2019-04-21. Last activity: 2022-09-29 (archived)
- Commits: 7. Stars: 3. License: -
- Languages: JavaScript 98%, CSS 2%



## The problem it solved

You want one file from a project, and the site offers the whole repository as a ZIP, or several clicks through to the raw view. This Chrome extension put a small icon next to each name in the file list. Click it on a file and it downloads; click it on a folder and it opens the folder.

It no longer works. The README says so, and the repository is archived. It is kept here as a short lesson in what a browser extension can do, and why it can stop doing it.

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

Two choices are worth noticing. Every file in the list is fetched as soon as the page loads, even if you never click, which is wasteful on a big folder. And the file is read as text, so an image or a program would likely come out damaged.

## Why it stopped

The scripts find rows by the page's internal class names, such as `td.content`. Sites redesign, those names change, and the script finds nothing. The likely lesson: the further you depend on someone else's page layout, the sooner you break. Chrome has also since retired version 2 of the extension format, which this one declares.

A folder is recognised by having no file extension, so files such as `LICENSE` were treated as folders.

Give the script a few links and see where the guess goes wrong. Try the repository with a dot in its name.

The page already held a better clue. GitHub writes `blob` in the link of a file and `tree` in the link of a folder, so one look at that word would have been enough.

## Looking at it today

To read the code or repair it, load the folder as an unpacked extension. The README does not give these steps; they are Chrome's usual ones for developers, and a current Chrome will refuse the old format until `manifest.json` is updated to version 3.

```bash
git clone https://github.com/antoinebou12/GithubSimpleFileDownloader.git
# then: chrome://extensions, Developer mode, "Load unpacked"
```

## Access it needs

| It asks for | For | What to know |
| --- | --- | --- |
| Pages on github.com, gitlab.com and bitbucket.org | Adding the icons | It runs on every page of those sites |
| `contentSettings` permission | Declared in the manifest | I found no code that uses it |
| Network | Fetching files and their pages | With your signed-in session on the same site |


