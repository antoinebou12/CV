# retroarch-web-games: a browser game console you host yourself

> An archived Docker setup that serves the RetroArch web player from your own machine, so retro games you own can run in a browser tab.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/retroarch-web-games/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/retroarch-web-games/index.md
- Published: 2026-10-23
- Updated: 2026-12-24
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/retroarch-web-games
- Created: 2020-08-27. Last activity: 2026-03-05 (archived)
- Commits: 151. Stars: 59. License: MIT
- Languages: HTML 47%, JavaScript 24%, Python 14%, Shell 12%, Dockerfile 4%



## A console in a browser tab

RetroArch is a front end for many old-console emulators, which it calls cores. The libretro project can compile it to WebAssembly, so it runs inside a web page with nothing to install on the player's side.

This project wraps that web build in a Docker container with the nginx web server. The idea: start one container at home, open a page from any computer on your network, and play. I archived the repository, so treat it as a record of how it was put together.

## Play it here

The repository is archived, but the emulator it packaged still runs. Start the game to load RetroArch with a small free puzzle, Libbet and the Magic Floor. Roll onto a tile of the same shade or the next lighter one, and from white back to black. Each change of shade leaves a track. Leave 90 percent of the possible tracks, then roll to the exit.

Select plays a demonstration that explains the rules. On a keyboard, hold R to go back in time. The original project served RetroArch from a container. Here the official web build was converted from WebAssembly to plain JavaScript so it can run inside this page.

## Bring your own games

No emulator gives you the right to a game. Use only game files you legally own.

The repository also contains a script, run by default during the build, that downloads game collections from public archives. Much of that material is under copyright. I do not recommend running it, and the steps below leave it out.

## What is in the box

| File | Job |
| --- | --- |
| `Dockerfile` | Builds the image in two parts: the web player, then the web folder setup |
| `setup_retroarch.sh` | Downloads the web player from libretro and unpacks it |
| `entrypoint.sh` | Rebuilds the file listings, then starts nginx |
| `sort_mkdir.sh` | Files items into folders by first letter |
| `docker-compose.yml` | Builds and runs the service on port 8080 |
| `.github/workflows/` | Builds the image for several processor types |

The emulators themselves are the work of libretro and its contributors. The README also credits Inglebard's Dockerfiles as a base. My part is the packaging: the scripts, the container and the automation.

## From build to a running game

**Building the image, then playing**

```text
actors: You | Docker | libretro | Browser
== Build
You -> Docker: Builds the image
Docker -> libretro: Asks for yesterday's web build
libretro --> Docker: A compressed archive
Docker -> Docker: Unpacks it into the web folder
== Run
You -> Docker: Starts the container
Docker -> Docker: Rebuilds the file listings
Browser -> Docker: Opens the page on port 8080
Docker --> Browser: Player, cores and listings
You -> Browser: Adds a game file you own
```

The server does very little once it is running. It hands out static files. The emulation happens on the computer that shows the page.

*Diagram: The container only serves files. The emulator and your saves live in the browser.*

## Downloading yesterday

libretro publishes a fresh web build every night. The setup script asks for the one dated yesterday, so the image never ships a stale player. It also means two builds a week apart can give different images.

[setup_retroarch.sh](https://github.com/antoinebou12/retroarch-web-games/blob/71b41f91e252873023336b14d4582aa1ac5e2b44/setup_retroarch.sh#L14-L35)

```bash
# Download RetroArch archive for yesterday's date
ARCHIVE_NAME="$(date -d "yesterday" '+%Y-%m-%d')_RetroArch.7z"
wget "https://buildbot.libretro.com/nightly/emscripten/${ARCHIVE_NAME}" || { echo "Failed to download archive"; exit 1; }

# Extract the RetroArch archive
if 7z x -y "${ARCHIVE_NAME}"; then
    if [ -d "retroarch" ]; then
        cp -r retroarch/. .
        rm -rf retroarch
    else
        echo "Extraction did not create the expected 'retroarch' directory."
    fi
else
    echo "Failed to extract ${ARCHIVE_NAME}"
    exit 1
fi
# Remove a specific script tag from index.html if present
if [ -f "./index.html" ]; then
    sed -i '/<script src="analytics.js"><\/script>/d' ./index.html
else
    echo "index.html not found, skipping script tag removal."
fi
```

- Lines 2: Builds the file name from yesterday's date, such as `2026-01-31_RetroArch.7z`.
- Lines 3: Downloads it. If there is no build for that day, stop with a message.
- Lines 6-16: Unpacks the archive. The files arrive inside a `retroarch` folder, so their contents are moved up into the web root.
- Lines 18-22: Removes the analytics script tag from the page, if it is there.

## A website that pretends to be a disk

An emulator written for a desktop expects folders and files. A browser has no disk to offer, so the player builds a pretend one with the BrowserFS library. The excerpt is from the copy of the web player script kept in the repository, which comes from RetroArch's web player.

[libretro.js](https://github.com/antoinebou12/retroarch-web-games/blob/71b41f91e252873023336b14d4582aa1ac5e2b44/libretro.js#L101-L119)

```javascript
/* create an XmlHttpRequest filesystem for the bundled data */
var xfs1 = new BrowserFS.FileSystem.XmlHttpRequest(
   ".index-xhr",
   "assets/frontend/bundle/"
);
/* create an XmlHttpRequest filesystem for core assets */
var xfs2 = new BrowserFS.FileSystem.XmlHttpRequest(
   ".index-xhr",
   "assets/cores/"
);

console.log("WEBPLAYER: initializing filesystem: " + backend);
mfs.mount("/home/web_user/retroarch/userdata", afs);

mfs.mount("/home/web_user/retroarch/bundle", xfs1);
mfs.mount("/home/web_user/retroarch/userdata/content/downloads", xfs2);
BrowserFS.initialize(mfs);
var BFS = new BrowserFS.EmscriptenFS();
FS.mount(BFS, { root: "/home" }, "/home");
```

- Lines 1-5: A read-only folder backed by the server. `.index-xhr` is its table of contents; files are fetched when the emulator opens them.
- Lines 6-10: A second folder of the same kind, for the files under `assets/cores/` on the server.
- Lines 13: Your own data goes to `userdata`, kept in the browser's IndexedDB storage when available.
- Lines 15-16: Both server folders are mounted inside the emulator's home.
- Lines 17-19: The pretend disk is handed to the compiled emulator.

A browser cannot list a web folder. That is why `entrypoint.sh` runs a small indexer at each start: it writes the table of contents the player reads.

That table is one JSON file. A folder is a pair of braces, a file is the word `null`. For a made-up folder holding one game of your own, it would read:

```json
{ "cores": { "my-own-game.gb": null } }
```

This also explains the most puzzling way it can fail. A file you add to a running container is really there, and nginx would serve it, yet the player does not show it, because it is not in the table. Restarting the container runs the indexer again. A build that stops with "Failed to download archive" is another matter: libretro has no file for yesterday's date.

## Run it

You need Docker. First, edit the `Dockerfile`: remove the line that runs `InternetArchive.py` and the lines that run `sort_mkdir.sh` on the folders it would have created. Then:

```bash
git clone https://github.com/antoinebou12/retroarch-web-games.git
cd retroarch-web-games
docker compose up -d --build
```

Open `http://localhost:8080`. I did not run this for the page. The build depends on an outside server and on tools that may have changed since 2020, and the project is archived, so expect to fix something.

## Access and safety

- **Network:** the build downloads software from the internet without checking a checksum. A running container listens on port 8080.
- **No login:** anyone who reaches that port can use the page. Keep it on your home network.
- **Plain HTTP:** put a proxy with HTTPS and a password in front if you expose it.
- **Your browser:** saves and added files are stored there. Clearing site data removes them.

## What it taught

Packaging someone else's software is mostly about being exact. Asking for "yesterday's build" was convenient and fragile; a fixed version with a checksum would build the same way every time. Separating the player from the game files, so that the image contains no games at all, would have kept it small and clean.


