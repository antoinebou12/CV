# FlashGames: the games I made at 12, playable again

> Three small Flash games I made around age 12, brought back to life in today's browsers with the Ruffle emulator. No plugin needed.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/flashgames/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/flashgames/index.md
- Published: 2026-10-23
- Updated: 2026-12-24
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/FlashGames
- Created: 2023-10-14. Last activity: 2025-04-10
- Commits: 21. Stars: 2. License: MIT
- Languages: HTML 100%



## A shoebox of old drawings, except they move

Some people find their childhood drawings in a box. I found games. I made them around age 12, in 2010, for an after-school program, back when the web was full of little Flash games.

Then Flash Player was retired at the end of 2020, and browsers stopped running these files. This page puts them back on screen. The README dedicates it to my 12-year-old self.

## Go play

![Three title screens side by side: La Tags with round monsters on blue, Ricochet Kill with a grid of fifteen levels, and Detruit Les Ballons with red balloons and a table of best scores](https://antoineboucher.info/CV/blog/projects/notes/flashgames/images/titles.webp "The title screens of Tag, Ricochet Kill and Ballon, opened with Ruffle in December 2026. The missing accent in the third is part of the original.")

The [collection](https://antoinebou12.github.io/FlashGames/) has three games:

| Game | What you do | Controls |
| --- | --- | --- |
| [Tag](https://antoinebou12.github.io/FlashGames/#tag) | Chase, and do not get caught | Arrow keys and space |
| [Ricochet Kill](https://antoinebou12.github.io/FlashGames/#ricochet_kill) | Bounce shots off walls to reach targets | Mouse |
| [Ballon](https://antoinebou12.github.io/FlashGames/#ballon) | React in time with the balloons | Arrow keys |

Two of the files still carry their birth certificate: they say they were made with Adobe Flash Professional CS5 in November 2010. The packages say a little more when you open them:

| | Tag | Ricochet Kill | Ballon |
| --- | --- | --- | --- |
| Created | November 16, 2010 | Not written | November 9, 2010 |
| Last saved | February 12, 2011 | Not written | December 13, 2010 |
| File size | 238 KB | 4.6 MB | 44 KB |
| Sounds | 2 | 6 | None |
| Flash version it asks for | 10 | 21 | 10 |
| Stage | 550 by 400 pixels, 24 images a second | Same | Same |

The sizes tell a small story. Ricochet Kill weighs a hundred times more than Ballon, and it is not because of the drawings: about 96 percent of it, once unpacked, is sound. Shapes in Flash are stored as lines and curves, which take almost no room. Recorded sound does. The version numbers say something too: Flash 21 dates from 2016, so this copy of Ricochet Kill was exported years after the other two.

## How an old file runs today

A `.swf` file is a sealed package: drawings, sounds and ActionScript code. [Ruffle](https://ruffle.rs/) is a Flash Player emulator written by other people in Rust and compiled for the browser. It opens the package and plays it, so I did not have to rewrite any game.

**Opening a game from a link**

```text
actors: You | Page | Ruffle | Game file
You -> Page: Open a link ending in `#tag`
Page -> Ruffle: Creates a player
Page -> Ruffle: Give it the game's address
Ruffle -> Game file: Downloads the `.swf`
Game file --> Ruffle: Drawings, sounds, code
Ruffle --> You: The original game
```

*Diagram: One web page, a borrowed player and three old files.*

## The few lines that do it

The whole site is one HTML file. This is the part that starts a game.

[index.html](https://github.com/antoinebou12/FlashGames/blob/7ee14ee2c3029c3b797d22f7594d04c4c900441c/index.html#L154-L183)

```javascript
const container = document.getElementById("swfContainer");
container.innerHTML = ''; // Clear the container

// Create a new Ruffle player
const ruffle = window.RufflePlayer.newest();
const player = ruffle.createPlayer();

// Set player attributes - larger game size
player.style.width = "100%";
player.style.height = "800px";

container.appendChild(player);

// Add event listeners for player
player.addEventListener("loadeddata", () => {
    hideLoading();
});

player.addEventListener("error", (e) => {
    hideLoading();
    alert("Error loading game: " + e.detail.error);
});

// Load the SWF file
player.load({
    url: gameData.url,
    allowScriptAccess: true,
    quality: "high",
    wmode: "direct"
});
```

- Lines 1-2: Empty the frame, so the previous game stops.
- Lines 4-6: Ask Ruffle for its newest player.
- Lines 8-12: Make it fill the width and put it on the page.
- Lines 14-22: Hide the loading circle when ready, or show the error.
- Lines 24-30: Hand over the file address and let it play.

The `#tag` at the end of the address is how the page remembers which game you want, so you can send a friend straight to it.

## Run it yourself

```bash
git clone https://github.com/antoinebou12/FlashGames.git
cd FlashGames
```

Open `index.html`. You still need the internet: the page loads Ruffle from a public package server and the games from the published site.

It asks for no account and no data. One thing to know if you reuse the code: it lets the game files talk to the page (`allowScriptAccess`) and takes whatever Ruffle version is newest. That is fine for my own three games, not for files from strangers.


