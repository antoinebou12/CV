# Trailer highlights: the liveliest ten seconds

> A Python tool that measures how fast the picture moves in a film trailer, then cuts out its busiest ten seconds.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/trailer-highlights/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/trailer-highlights/index.md
- Published: 2026-12-24
- Updated: 2026-12-24
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



## Why I built it

A trailer packs two minutes of film into quick cuts, chases and quiet shots. I wanted to find the moment when the most happens, without watching every trailer myself. The tool never tries to understand the story. It asks a simpler question: when does the picture move the most?

You give it a video file, a link to a trailer, or nothing at all. With nothing, it takes the list of popular films from The Movie Database, finds their trailers and puts all the best moments end to end in one video.

## How it measures movement

A video is a pile of still pictures, usually 24 or more per second. The tool compares each picture with the one before and gives the pair a score made of three parts:

| Part | What it notices | Weight |
| --- | --- | --- |
| Speed | How far things moved between the two pictures | 1.0 |
| Bursts | A sudden change of speed, such as a car that takes off | 0.5 |
| Changed pixels | How different the two pictures are, which catches cuts and flashes | 0.3 |

The speed comes from **optical flow**, a technique that follows small patches of the picture from one frame to the next. To keep it quick, the measuring happens on small black and white copies, at most 480 pixels wide. The final clip is still cut from the original video.

*Diagram: The small copies are only used for measuring. The clip is always cut from the original.*

## Finding the best ten seconds

One lively picture is not enough, since a single flash would win. The tool slides a ten second window along the video and adds up the scores inside it. The window with the highest total wins.

Here is the idea on six seconds with a window of three. The scores are made up for the example:

| Window | Scores inside | Total |
| --- | --- | --- |
| Seconds 1 to 3 | 1 + 2 + 8 | 11 |
| Seconds 2 to 4 | 2 + 8 + 9 | 19 |
| **Seconds 3 to 5** | 8 + 9 + 3 | **20** |
| Seconds 4 to 6 | 9 + 3 + 1 | 13 |

There is no need to add everything again at each step. When the window moves, the tool adds the score that enters and subtracts the one that leaves. That keeps the work the same for a window of one second or of thirty.

Try it on an invented trailer. It has a white flash at 0:22, taller than anything else, and a chase later on. Slide your window over both, then change the number of readers, the parts of the program that share the video.

**From a trailer to a clip**

```text
actors: You | The tool | Several readers | Video file
You -> The tool: One trailer
The tool -> Several readers: One part of the video each
Several readers -> Video file: Read the pictures, two by two
Several readers -> Several readers: Score, then slide the window
Several readers --> The tool: Best moment of each part
The tool -> The tool: Keep the highest total
The tool -> Video file: Cut ten seconds, with the sound
The tool --> You: The clip
```

## What you can change

- The length of the clip, ten seconds at first.
- The weight of speed, bursts and changed pixels.
- The size of the small copies: smaller is faster and less precise.
- The number of readers working at the same time.
- A quick mode that skips optical flow and only compares pixels.

## What it needs

It runs on your own computer from a command line. A video file needs no account and no connection. A link needs a connection, and the list of popular films needs a free key from The Movie Database. Trailers belong to their studios, so the clips are for personal experiments, not for publishing.

## Its limits

Movement is not meaning. A shaky camera or a fast fade can beat a great line said in silence.

The reading by parts, which makes the tool fast, sets two traps:

- **Parts that are too short.** Each part has to be longer than the window, or it never fills one. With the 24 readers of the default setting and ten seconds, that takes a video of a little more than four minutes. On a shorter one no window is ever scored, and the tool quietly returns the first ten seconds. With eight readers, a two minute trailer works.
- **A moment on the border.** If the best ten seconds begin in one part and end in the next, no reader sees them whole and a weaker moment wins. One reader avoids this, but takes longer.

## In short

| | |
| --- | --- |
| Period | August 2023, updated until April 2026 |
| Language | Python |
| Main tools | OpenCV to measure, MoviePy to cut, yt-dlp to fetch a trailer |
| Where it runs | On a computer, from the command line |

