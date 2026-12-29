# Trailer highlights: the liveliest ten seconds

> A Python tool that measures how fast the picture moves in a film trailer, then cuts out its busiest ten seconds.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/trailer-highlights/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/trailer-highlights/index.md
- Published: 2026-12-24
- Updated: 2026-12-29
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

### What the score rewards {#rewards}

The weights suggest that speed matters most. In practice the three parts are not counted in the same unit: speed is in pixels, changed pixels in shades of gray, from 0 to 255. A small weight on a big number still counts. I ran the tool's own scoring on six invented scenes of 72 pictures:

| Scene | Speed | Bursts | Changed pixels | Score per picture |
| --- | --- | --- | --- | --- |
| Camera moves 1 pixel per picture | 0.97 | 0 | 0.74 | 1.7 |
| Still picture that fades to black and back | 0.03 | 0 | 2.00 | **2.0** |
| Still pictures, a cut every half second | 0.96 | 0.96 | 1.08 | 3.0 |
| Camera moves 6 pixels per picture | 5.80 | 0 | 3.35 | 9.2 |
| Shaky camera, up to 4 pixels each way | 4.93 | 1.13 | 3.16 | 9.2 |
| Nothing moves | 0 | 0 | 0 | 0 |

A fade where nothing moves beats a slow camera move, and a shaky hand is worth as much as a chase. If fades win too often in your trailers, lower the weight of changed pixels first.

## Finding the best ten seconds

One lively picture is not enough, since a single flash would win. The tool slides a ten second window along the video and adds up the scores inside it. The window with the highest total wins.

Here is the idea on six seconds with a window of three. The scores are made up for the example:

| Window | Scores inside | Total |
| --- | --- | --- |
| Seconds 1 to 3 | 1 + 2 + 8 | 11 |
| Seconds 2 to 4 | 2 + 8 + 9 | 19 |
| **Seconds 3 to 5** | 8 + 9 + 3 | **20** |
| Seconds 4 to 6 | 9 + 3 + 1 | 13 |

There is no need to add everything again at each step. When the window moves, one score enters and one leaves, and the rest stays. That keeps the work the same for a window of one second or of thirty.

Try it on an invented trailer. It has a white flash at 0:22, taller than anything else, and a chase later on. Slide your window over both. Then go back to the tool as it was before December 2026, and change the number of readers, the parts of the program that share the video.

**From a trailer to a clip**

```text
actors: You | The tool | Several readers | Video file
You -> The tool: One trailer
The tool -> Several readers: One part of the video each
Several readers -> Video file: Read the pictures, two by two
Several readers -> Several readers: Score each pair
Several readers --> The tool: The scores of each part
The tool -> The tool: Slide one window over all the scores
The tool -> Video file: Cut ten seconds, with the sound
The tool --> You: The clip
```

## What you can change

- The length of the window that gets scored, ten seconds at first. The saved clip stays at ten.
- The weight of speed, bursts and changed pixels.
- The size of the small copies: smaller is faster and less precise.
- The number of readers working at the same time. It changes the speed, not the result.
- A quick mode that skips optical flow and only compares pixels. On my computer, following the movement takes about 20 milliseconds per pair of small pictures. That is nearly a minute of work for a two minute trailer. Comparing pixels takes almost nothing.

## What it needs

It runs on your own computer from a command line. A video file needs no account and no connection. A link needs a connection, and the list of popular films needs a free key from The Movie Database. Trailers belong to their studios, so the clips are for personal experiments, not for publishing.

## Your video stays as it was {#original}

The clip is saved beside your video under a new name: `film.mov` gives `film_action.mp4`. The original is only read.

That was not always true. Until December 2026, the tool found the clip's name by replacing `.mp4` with `_action.mp4`. When the name did not contain `.mp4` in small letters, nothing was replaced. The clip got the same name as the video, and was written over it.

| What you give | Before | Now |
| --- | --- | --- |
| `clip.mp4` | Kept | Kept |
| `clip.mov`, `clip.mkv`, `clip.avi` | **Lost**, the clip took its place | Kept |
| `CLIP.MP4`, in capitals | **Lost**, the same way | Kept |
| A video, with its own name for the result | **Lost**, the clip was copied over it | Kept, and the tool stops with a message |

The worst part was the ending: the program finished normally and said the highlight was saved.

**Before the repair, with a .mov file**

```text
actors: You | The tool | clip.mov
You -> The tool: Find the best moment in `clip.mov`
The tool -> clip.mov: Reads it and scores it
The tool -> The tool: Looks for `.mp4` in the name, finds none
The tool -> clip.mov: Writes the clip under the same name
The tool --> You: Saved
```

The repair is one line. It takes the extension off, whatever it is, and then adds the ending:

```python
path.replace(".mp4", "_action.mp4")         # before
os.path.splitext(path)[0] + "_action.mp4"   # now
```

The lesson is that replacing text says nothing when there is nothing to replace. Three tests now run the whole tool on small videos and compare the original, byte for byte, before and after. All three fail on the old code.

One thing to know: if you run the tool again on the same video, the new clip replaces the earlier clip.

## Short trailers work too {#short}

To go faster, the tool shares the video between 24 readers that work at the same time. Until December 2026, each reader also looked for the best ten seconds, but only inside its own part. That set two traps:

- **Parts that were too short.** In a two minute trailer, each reader holds five seconds, so none of them ever sees ten. The tool then gave back the first ten seconds, without a warning.
- **A moment on the border.** When the best seconds began in one part and ended in the next, no reader saw them whole.

Now the readers only give scores. The tool puts all the scores back in order, then slides one window over the whole video. Here are both versions, with the default settings, on three invented videos whose liveliest moment is known in advance:

| Video | Liveliest moment | Before | Now |
| --- | --- | --- | --- |
| 30 seconds | 17 s | **0 s** | 17 s |
| 2 minutes | 71 s | **0 s** | 71 s |
| 5 minutes | 233.5 s | **237.5 s** | 233.5 s |

The search over all the scores is short, because it adds nothing twice:

```python
totals = np.concatenate(([0.0], np.cumsum(scores)))
start = np.argmax(totals[window:] - totals[:-window])
```

The first line keeps a running total along the video. The total of any window is then one subtraction: the running total at its end, minus the one at its start.

The best test is a simple rule: one reader and sixty readers must give the same answer. It catches a mistake in the sharing without knowing the right answer first.

Two smaller faults went away with it. A video of four seconds now gives a clip of four seconds, where it used to end on a frozen picture to reach ten. And at 23.976 pictures per second, common for films, the window covers ten full seconds instead of 9.6.

## Its limits

Movement is not meaning. A shaky camera or a fast fade can beat a great line said in silence.

The saved clip lasts ten seconds, unless the video is shorter. If you ask the tool to score windows of five seconds, it finds the best five, then keeps the five that follow too.

When two moments have nearly the same total, the tool still names only one. It doesn't tell you how close the other one was.

## In short

| | |
| --- | --- |
| Period | August 2023, updated until December 2026 |
| Language | Python |
| Main tools | OpenCV to measure, MoviePy to cut, yt-dlp to fetch a trailer |
| Where it runs | On a computer, from the command line |

