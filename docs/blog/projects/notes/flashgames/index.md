# FlashGames: the games I made at 12, playable again

> Three small Flash games I made around age 12, brought back to life in today's browsers with the Ruffle emulator. No plugin needed.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/flashgames/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/flashgames/index.md
- Published: 2026-10-23
- Updated: 2026-12-26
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
| [Tag](https://antoinebou12.github.io/FlashGames/#tag) | Two players on one keyboard: catch the other | Arrow keys for green, W A S D for grey |
| [Ricochet Kill](https://antoinebou12.github.io/FlashGames/#ricochet_kill) | Bounce shots off walls to reach every zombie | Mouse |
| [Ballon](https://antoinebou12.github.io/FlashGames/#ballon) | Pop the balloons before they get away | Mouse |

![Four screens: a needle facing red balloons, two round monsters on a red background with a score each, a smiling figure shooting at zombies on beams, and an almost empty level with a beam and a zombie to place](https://antoineboucher.info/CV/blog/projects/notes/flashgames/images/playing.webp "Ballon, Tag, Ricochet Kill and its level editor, played with Ruffle in December 2026.")

- **In Tag**, a yellow ring marks the one who chases. Touch the other and you score a point, then the ring changes sides. The clock runs for about 45 seconds.
- **In Ballon**, your mouse holds a needle on the left edge. A balloon is worth 100 points and each one that escapes costs a life. You have five.
- **In Ricochet Kill**, the shots bounce off the walls and the beams, and the counter in the corner shows how many you fired.

The table of best scores in Ballon came already filled: "moi" (me) with 6,000 points, "toi" (you) with 4,000, and "t'est poche" (you're bad at this) with 2,000. To beat the 12-year-old, you need more than 60 balloons.

The README lists arrow keys for Ballon. The game's code only listens to the mouse, so trust the table above.

## The level editor hidden in the menu

Ricochet Kill has fifteen levels and a button called "Create new Level!!". It opens an empty room with a beam and a zombie in the top left corner. You drag copies of them wherever you want.

| Key | What the screen says it does |
| --- | --- |
| P | Play your level |
| S | Save it |
| L | Load one |
| Q | Quit to the menu |

Inside the file, the code gives a saved level the ending `.txt`: a level is a small text that you can send to a friend. Saving goes through Flash's own file window, and it has not been tested under Ruffle.

For a first big project, that is a good idea to have had. Once the walls and zombies are data and not code, anyone can make a level, including the person who wrote the game.

## What is inside the packages

Two of the files still carry their birth certificate: they say they were made with Adobe Flash Professional CS5 in November 2010. The packages say a little more when you open them:

| | Tag | Ricochet Kill | Ballon |
| --- | --- | --- | --- |
| Created | November 16, 2010 | Not written | November 9, 2010 |
| Last saved | February 12, 2011 | Not written | December 13, 2010 |
| File size | 238 KB | 4.6 MB | 44 KB |
| Sounds | 2 | 6 | None |
| What takes the most room | Sound, 86% | Sound, 96% | Letters, 76% |
| Code | 7 KB | 13 KB | 5 KB |
| Flash version it asks for | 10 | 21 | 10 |
| Stage | 550 by 400 pixels, 24 images a second | Same | Same |

The sizes tell a small story. Ricochet Kill weighs a hundred times more than Ballon, and it is not because of the drawings: about 96 percent of it, once unpacked, is sound. Shapes in Flash are stored as lines and curves, which take almost no room. Recorded sound does. Ballon has no sound at all, and most of its weight is the shape of the letters in its three fonts. In all three games, the code is a tiny part: 13 KB run all of Ricochet Kill, editor included. The version numbers say something too: Flash 21 dates from 2016, so this copy of Ricochet Kill was exported years after the other two.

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


