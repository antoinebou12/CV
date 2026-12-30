# TrueMapData, a Python reader for measured surfaces

> How a small reader for .tmd scans became a Python package that inspects surfaces, compares wear and exports textures at true scale.

- HTML page: https://antoineboucher.info/CV/blog/posts/truemapdata-height-maps/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/posts/truemapdata-height-maps/index.md
- Published: 2026-10-24
- Updated: 2026-12-29
- Tags: Python, Metrology, Graphics, Open Source
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



My thesis on wear needed real surfaces, and real surfaces arrive as `.tmd` files: a binary format written by TrueMap, also used for our GelSight scans. I wanted them as NumPy arrays. That reader, first published in March 2025, grew into a library that takes a scan from the instrument to a graph, a wear measurement or a 3D material.

## A file with a ruler inside

A `.tmd` file is simple once you know where to look. It has a text header, a few numbers about the capture, then a grid of heights stored row by row. The trouble is in the variants. There are two versions of the format, and some version 2 files place their dimensions at a slightly different offset, so the reader has to probe a few positions before it trusts what it found.

In Python, all of that disappears:

```python
from tmd import TMD

capture = TMD.load("examples/v2/Dime.tmd")
heights = capture.height_map
metadata = capture.metadata
```

The metadata deserves as much attention as the heights. A texture can be stretched over any object and nobody complains. A measured surface has a real size, and the distance between two samples is what turns a grid of numbers into millimetres. Lose it and every slope, volume and roughness value that follows is wrong.

A small calculation shows what is at stake. The example surface in the README has 200 points across 10 mm, so neighbours are 0.05 mm apart. If one sits 0.01 mm higher than the next, the slope between them is 0.01 / 0.05, or 20%. Read the same grid as if the points were 1 mm apart, and the slope becomes 1%. The heights are identical, and the surface now looks twenty times flatter.

That same month I also contributed a `.tmd` reader to [Surfalize](https://github.com/fredericjs/surfalize/pull/20), an existing Python package for surface roughness, so people who already use it can open these files directly.

## Look before you export

The most useful habit I took from this project is to look at the raw heights first. A profile, which is a single slice through the surface, shows a tilt, a spike or a wrong unit in a second.

One of the sample files makes the case better than I can. `Euro coin.tmd` holds 416,016 points. Ask NumPy for their average and it answers about minus 2.9 billion millimetres. The coin is fine. In 120,436 places, 29% of the grid, the file stores -10,000,000,000, far below anything the instrument could reach, which reads as its way of saying *I could not see anything here*.

Set those points aside and the remaining heights run from -0.10 to 0.16 mm, as you would expect from a coin. The loader gives you the numbers as they are, so this check is yours to make.

![Six grey reliefs: a 50 euro cent coin on a blue background, a large scratched 5, a US dime with its torch, a square pyramid pressed into metal, a round crater with a splashed rim, and a flat surface cut by one straight line](https://antoineboucher.info/CV/blog/posts/truemapdata-height-maps/images/real-scans.webp "Six sample files from the repository, drawn from their heights alone. The blue around the first coin marks the points with no measurement.")

The pictures also give you something to check. The square pit was pressed into metal by a diamond whose shape is fixed by a standard: it should be 7 times wider than it is deep. The file says 6.6, which is a good sign for the scan and for the reader. The [project page](https://antoineboucher.info/CV/blog/projects/notes/truemapdata/#real-scans) goes through all six.

![Line chart of height along 10 millimetres: a shallow valley near 3 mm and a peak near 6 mm](https://antoineboucher.info/CV/blog/posts/truemapdata-height-maps/images/height-profile.webp "One row of the example surface. The horizontal axis is in millimetres because the file knows its own scale.")

From there, one scan can become several things. A normal map tells a renderer which way each point of the surface faces. A displacement map keeps the height itself. A mesh, in STL, OBJ, PLY, glTF or USD, can be printed or opened in Blender. When a texture is applied to a model, the library uses the physical size of the scan to decide how often it repeats, so a two-centimetre sample is not smeared across a table.

## Measuring what disappeared

For the thesis, the interesting quantity was the difference between two scans of the same spot, before and after rubbing. On paper it is a subtraction: reference height minus current height, and a positive number means material is gone.

In practice, the sample has been taken out, worn and put back, and it never lands in exactly the same place. Subtract two shifted grids and you measure the shift. So the frames are aligned first, either by a simple translation or by matching visual features between them, and only then compared. The [guide to wear sequences](https://etsim.github.io/TrueMapData/user-guide/sequential-wear-analysis/) covers both.

Here is one row of five heights that crosses a small bump, with invented values. Nothing was worn. The second scan only landed one step to the right:

| Point | 1 | 2 | 3 | 4 | 5 |
| --- | ---: | ---: | ---: | ---: | ---: |
| First scan | 0 | 0 | 5 | 0 | 0 |
| Second scan | 0 | 0 | 0 | 5 | 0 |
| First minus second | 0 | 0 | 5 | −5 | 0 |

Point 3 seems to have lost 5 and point 4 to have gained 5, while the bump is intact. Move the second row back by one step and every difference is 0.

A real scan has thousands of rows, and this time something did wear. Slide the second scan until the pattern goes quiet, or let the button find the place.

The scratch was there from the start, hidden by stripes and bumps that belong to both scans. Off by a single step, the subtraction still finds several times the material that is really gone. The colour gives the mistake away: when half the picture says that material was added, the scans are not lined up.

*Diagram: Alignment comes before the subtraction. Skip it and the result measures the shift.*

The repository includes GelSight captures taken after 0, 150 and 300 mm of sliding under 100 g, plus a pair already on the same grid. From a clone, this compares that pair without needing an instrument:

```shell
tmd-wear volume-series examples/gelsight/circle_0mm_100g_heightmap_linear_detrend.tmd \
  tests/fixtures/gelsight_wear_volume_second_frame.tmd --json
```

These tools read the kind of scans that make up the [public wear dataset](https://antoineboucher.info/CV/blog/projects/notes/wearsurfacesdatasets/) behind [my thesis](https://antoineboucher.info/CV/blog/posts/thesis-wear-texture-space/).

## Starting over at version 1.0

The first versions grew one feature at a time and it showed. Conversions lived in one large file, meshes in another, and the command line followed no clear pattern. In April 2026 I merged [a rewrite](https://github.com/ETSim/TrueMapData/pull/13) that regrouped everything by what it works on: surfaces, sequences, maps, meshes. Version 1.0.5 went to [PyPI](https://pypi.org/project/truemapdata/) the same day, but one module is missing from it, so install the library from [GitHub](https://github.com/ETSim/TrueMapData) for now.

One decision from that period is about licences. Standard roughness parameters come from Surfalize, which is under GPL-3.0, while TrueMapData is under MIT. Roughness is therefore a separate install, `truemapdata[roughness]`, and nobody pulls in a GPL dependency by accident.

I also changed how releases go out. Pushing a tag no longer publishes anything; a release is a button I press on purpose. For a package that turns lab measurements into numbers, that small pause is worth having. The [project page](https://antoineboucher.info/CV/blog/projects/notes/truemapdata/) lists the commands and optional packages.

