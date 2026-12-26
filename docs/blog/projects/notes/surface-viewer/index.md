# Surface viewer: terrains and 3D models in the browser

> A browser workspace from 2025 to shape terrains, colour them by height and inspect 3D models. An early step toward the TrueMapData demo.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/surface-viewer/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/surface-viewer/index.md
- Published: 2026-12-24
- Updated: 2026-12-26
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



## Why I built it

A height map is only a grid of numbers, one height per point. Turn it into a landscape you can rotate and your eye finds the scratches, bumps and slopes at once. In March 2025 I spent about ten days testing how far a browser could go: could it feel like a real desktop tool, with nothing to install?

It was a prototype, and its best ideas now live in the demo on the [TrueMapData page](https://antoineboucher.info/CV/blog/projects/notes/truemapdata/), where you can turn real measured surfaces.

## What it does

- **Generates terrains** from formulas: soft noise like hills, waves, steps, circles and a fractal named after Mandelbrot.
- **Colours by height** with six palettes, from a map look to contour lines or plain grey.
- **Opens 3D models** in STL and PLY, two common formats for printing and scanning, and lists their size and number of triangles.
- **Exports** models for other 3D programs.
- **Arranges itself**: panels can be moved, resized and saved as layouts.
- **Has accounts**, with a profile and a limited storage space for models.

## From numbers to a landscape

*Diagram: Each slider changes one step, so only the steps after it are done again.*

The page starts with a flat sheet made of small triangles. Each corner of the sheet reads one number of the grid and moves up by that much. Then each corner receives a colour chosen from its height.

Heights are first brought between 0 and 1. A surface that goes from 200 to 700 then gives 0 for its lowest point, 1 for its highest, and 0.5 for 450. The same palette now works for a mountain or a coin. A separate slider exaggerates the relief, because a real scratch is far too shallow to see at its true scale.

Shape one here. Bring the relief down to zero, then remove the layers of detail one by one. Drag the picture to turn it.

Even flat, the sheet keeps its colours, because they are chosen from the numbers before the relief is stretched.

Try it with numbers. Take a scratch 5 micrometres deep on a sample 10 mm wide, and draw the sample 20 cm wide on a screen. Everything grows 20 times, so the scratch is now 0.1 mm deep, less than one pixel on an ordinary computer monitor. To give it a depth of 1 cm you have to stretch the heights 100 times more than the width. The picture becomes readable, and its slopes stop being true. That is a fair trade for looking, not for measuring.

## Edges that are not in the surface

Colour helps you read a height, and it can also lie. Take a perfectly even slope, with no step anywhere. Paint it with the "terrain" palette and you see three separate zones, as if the ground had two cliffs. The palette is made of three pieces that do not meet: blue below 20% of the height, green up to 50%, yellow above.

Move along the slope and compare each palette. A flat curve is honest. A spike is an edge that only exists in the colours.

This is why measuring software often offers viridis or plain grey: equal steps in height look like roughly equal steps in colour. The map look is fine for a landscape made up for fun. On a real sample, someone could take the border for a scratch.

## What happens when you move a slider

**Changing the terrain**

```text
actors: You | Panel | Terrain | Graphics card
You -> Panel: Choose waves, move a slider
Panel -> Terrain: The new settings
Terrain -> Terrain: Compute the heights, then the colours
Terrain -> Graphics card: The new shape
Terrain --> Panel: Lowest, highest and average height
Graphics card --> You: The new landscape
== Then you only turn the view
You -> Graphics card: Drag with the mouse
Graphics card --> You: Same shape, new angle
```

The last part is why turning the view feels light. The shape is already on the graphics card, so only the camera moves.

## Three formulas that did not draw what they said

The menu lists ten formulas. Rereading the code for this page, I ran them all and compared the results:

| In the menu | What it should draw | What it drew |
| --- | --- | --- |
| Directional sine wave | Waves you can turn | The same hills as the "fractal Brownian motion" entry |
| Directional square wave | Steps you can turn | The same hills again |
| Mandelbrot fractal | A rough surface with detail at every size | Static, like an old television |

The first two are one mistake. The program puts the chosen name in small letters before looking it up in its list, but these two names have a capital in the middle. Nothing matches, and the code quietly falls back on the hills. No message, no error, and a picture that looks fine.

The third is more subtle. The formula adds up many waves, each shifted by a random amount. That amount must be drawn once per wave. The code draws a new one for every point, so two neighbours share nothing. On a scale where 1 means that neighbours move together, soft hills score 0.99 and this "fractal" scores 0.01.

The lesson I keep: a default value should never hide a failure. A line saying "unknown formula" would have shown the first mistake on day one.

## Accounts and storage

*Diagram: The 3D work stays in the browser. The server only looks after accounts and files.*

Pages that belong to a person ask for a sign-in. Projects were planned as private files. Pictures, models and height maps were in public storage, which is fine for a prototype but something I would change before opening it to anyone.

## What was not finished

I prefer to say it plainly. The viewer never learned to read TrueMap's own measurement files, the roughness panel only showed example values, and the heights always read from −100 to 1,000 metres whatever the terrain. Real reading and real measures came later, in the TrueMapData library and its demo. The code also had two versions of several screens, a sign that I was trying ideas faster than I was choosing between them.

What I kept from it: start from the data people really have, and show one good view before building ten panels.

## In short

| | |
| --- | --- |
| Period | March 2025 |
| Language | TypeScript |
| Main tools | React, Three.js for 3D, Supabase for accounts and files |
| Status | Finished prototype, replaced by the TrueMapData demo |

