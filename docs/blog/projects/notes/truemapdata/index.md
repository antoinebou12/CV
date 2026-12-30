# TrueMapData: read, measure and export surface height maps

> A Python library and command line that reads TrueMap and GelSight height maps, measures wear and exports them for 3D graphics.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/truemapdata/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/truemapdata/index.md
- Published: 2026-10-24
- Updated: 2026-12-29
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/ETSim/TrueMapData
- Created: 2025-03-08. Last activity: 2026-12-18
- Commits: 117. Stars: 1. License: MIT
- Languages: Jupyter Notebook 94%, Python 6%



## Why it exists

A profilometer or a GelSight sensor does not give you a photo. It gives you a height at every point of a small patch of surface: a coin, a sheet of paper, the scar left after rubbing two parts together. TrueMap saves these as `.tmd` files, a binary format that general tools do not open.

TrueMapData turns such a file into a NumPy array, the everyday grid of numbers in Python. From there it serves two readers of the same surface. Someone studying tribology, the science of friction and wear, wants roughness and lost material. Someone doing graphics wants normal maps and meshes built from a real surface.

## Turn a real surface in your browser

These are measured surfaces from the repository. Turn one, drag a cross-section across it and read its roughness values; the panel also writes the matching Python for the library.

## Six real scans, and what each one says {#real-scans}

The repository comes with files from real instruments. Here are six of them, drawn for this page straight from the heights and lit from a low angle. No photo was used.

![Six grey reliefs: a 50 euro cent coin on a blue background, a large scratched 5, a US dime with its torch, a square pyramid pressed into metal, a round crater with a splashed rim, and a flat surface cut by one straight line](https://antoineboucher.info/CV/blog/projects/notes/truemapdata/images/real-scans.webp "Above: a 50 euro cent coin, the middle of a 5 pfennig coin and a US dime. Below: a hardness test, a laser mark on silicon and a very small step. Blue marks points with no measurement.")

| Scan | Width | What I measured in the file |
| --- | ---: | --- |
| 50 euro cent coin | 24.6 mm | The coin is 23.5 mm across |
| 5 pfennig coin, middle | 12 mm | The 5 stands about 0.04 mm above the field |
| US dime | 19 mm | Almost all heights fit within 0.27 mm |
| Hardness test (Vickers) | 0.027 mm | A pit 1.9 µm deep and 12.4 µm from corner to corner |
| Laser mark on silicon | 0.114 mm | A crater 2.4 µm deep, with a rim up to 3 µm high |
| Step | 0.49 mm | One side is 0.28 µm higher than the other |

A hair is about 70 µm thick. The whole hardness test would fit across it more than twice.

### Check a scan against something you know

A height map always looks convincing, so I like to compare it with a fact from elsewhere.

- **The pit.** A Vickers test presses a diamond pyramid into metal. The shape of the diamond is fixed by the standard: the pit should be 7 times wider, corner to corner, than it is deep. The file gives 12.4 / 1.87 = 6.6. Close, and a little low, because the edge of the pit is raised and hard to place.
- **The coin.** A 50 euro cent coin is 24.25 mm wide. The file gives 23.5 mm. Either the rounded rim sent nothing back to the instrument, or the scale is 3% off. The file alone cannot say which.
- **The step.** Subtract the average of the left side from the average of the right side and you get 0.25 µm. But the whole sample leans a little. Give both sides the same slope first, and the answer becomes 0.28 µm. The lean had hidden a tenth of the step.

### The trap of the missing points {#missing}

Instruments do not see everything. In the coin's file, 120,436 points out of 416,016 have no measurement: the blue part of the picture. The file does not leave them empty. It writes −10,000,000,000.

Ask for the average height of the grid, and the answer is minus 2.9 billion millimetres. The library returns the values as they are in the file, so remove them before anything else:

```python
import numpy as np
from tmd import TMD

coin = TMD.load("examples/v2/Euro coin.tmd")
z = coin.height_map.astype(float)
z[z < -1e9] = np.nan
print(np.isnan(z).mean(), np.nanmin(z), np.nanmax(z))   # 0.289 -0.097 0.156
```

The dime was scanned lying on a table, so its file has no gap. Same kind of object, two habits: look at the smallest value of a new file before you trust its average.

## What a .tmd file holds

The layout is short. A text header and a comment come first, then the width and height of the grid, then the physical length of the patch in millimetres and two offsets, and finally one 32-bit number per point, row after row. A 400 by 400 capture is therefore 160,000 heights, or 640,000 bytes.

The older version 1 layout has no offsets. Version 2 files do not all put the dimensions at the same byte, so the reader tries the likely positions.

Here is `examples/v2/Dime.tmd`, a measured ten-cent coin, opened byte by byte.

| Bytes | Content | Value in this file |
| --- | --- | --- |
| 0 to 31 | Header text | `Binary TrueMap Data File v2.0` |
| 32 to 55 | Comment | `Created by TrueMap v6` |
| 56 to 63 | Width and height, two integers | 300 and 300 |
| 64 to 71 | Physical lengths, two floats | 18.957 and 18.957 mm |
| 72 to 79 | Offsets, two floats | 0 and 0 |
| 80 to the end | Heights | 0.2235, 0.2231 and 89,998 more |

You can check it with a calculator: 80 + 300 × 300 × 4 = 360,080, exactly the size of the file. The GelSight samples in the same repository leave the comment empty, a single zero byte instead of 24, so their dimensions start at byte 33. Read that file with the table above and you would get a nonsense size. That is why the reader probes.

[tmd/utils/utils.py](https://github.com/ETSim/TrueMapData/blob/9ccfd7015c5b260d03df2795314c56ed629ac741/tmd/utils/utils.py#L570-L601)

```python
# With offsets, read row by row
if px_off_x != 0 or px_off_y != 0:
    full_width = width + px_off_x
    full_height = height + px_off_y
    height_map = np.zeros((full_height, full_width), dtype=np.float32)

    # Read each row and position with offset
    for y in range(height):
        row_data = f.read(width * 4)
        if len(row_data) != width * 4:
            if debug:
                print(f"Warning: Row {y} - Expected {width * 4} bytes, got {len(row_data)}")
            row_data = row_data.ljust(width * 4, b"\0")

        row_floats = np.frombuffer(row_data, dtype=np.float32)
        height_map[y + px_off_y, px_off_x:px_off_x + width] = row_floats

    return height_map
else:
    # No offset, read as a block
    height_data = f.read(width * height * 4)

    if len(height_data) < width * height * 4:
        if debug:
            print(f"Warning: Expected {width * height * 4} bytes, got {len(height_data)}")
        height_data = height_data.ljust(width * height * 4, b"\0")
    elif len(height_data) > width * height * 4:
        if debug:
            print("Warning: Extra data detected. Trimming.")
        height_data = height_data[:width * height * 4]

    return np.frombuffer(height_data, dtype=np.float32).reshape((height, width))
```

- Lines 2-5: An offset means the measured patch does not start at the corner, so make a larger grid of zeros.
- Lines 8-13: Read one row of 4-byte numbers. A truncated file is padded instead of crashing.
- Lines 15-16: Read the raw bytes as floats and drop them into place.
- Lines 19-30: The usual case: read the whole block at once, pad or trim it to the expected size.
- Lines 32: Give the flat list its shape: rows by columns.

## Roughness, in four points

Take four heights in micrometres: 2, 2, 2 and 6. Their mean is 3, so they sit at -1, -1, -1 and +3 from it.

| Number | Meaning | Here |
| --- | --- | --- |
| Sa | Average distance from the mean | 1.5 µm |
| Sq | Root mean square of those distances | 1.73 µm |
| Sz | Lowest point to highest point | 4 µm |

Sq is larger than Sa because one tall point weighs more.

Now the same formulas on real data: the three GelSight samples of the repository, computed for this page with a few lines of NumPy.

| Sliding distance | Sa | Sq |
| --- | --- | --- |
| 0 mm | 5.1 µm | 8.1 µm |
| 150 mm | 5.2 µm | 7.6 µm |
| 300 mm | 5.1 µm | 7.3 µm |

Sa hardly moves after 300 mm of sliding on an abrasive. It is one average over 24 million points, so it cannot say where something changed. For wear, you need the map of differences described [further down](#wear). The standard areal values (ISO 25178) come from the optional Surfalize package.

## From file to picture

**Loading a capture and using it**

```text
actors: You | TMD | File reader | NumPy array
You -> TMD: `TMD.load("capture.tmd")`
TMD -> File reader: Which version is this?
File reader -> File reader: Reads header, size and lengths
File reader -> NumPy array: Fills the float32 grid
NumPy array --> TMD: Heights and metadata
TMD --> You: One surface object
You -> TMD: Plot, crop, filter or export
TMD -> NumPy array: Reads or copies the heights
```

## How it is put together

*Diagram: Every feature starts from the same height grid, so the file format is handled in one place.*

Besides reading, the package can:

- draw heat maps, profiles and 3D surfaces
- derive normal, displacement and ambient occlusion maps
- write STL, OBJ, PLY, glTF and USD meshes
- apply a surface to a template model at its real scale
- look for pits, peaks and scratches

![Matplotlib 3D surface of a 200 by 200 height map with normalised heights](https://antoineboucher.info/CV/blog/projects/notes/truemapdata/images/readme-3d-surface.png "README example: a 3D surface of a 200 × 200 height map with normalised heights.")

![Height profile along row 100, from 0 to 10 mm](https://antoineboucher.info/CV/blog/projects/notes/truemapdata/images/readme-x-profile.png "README example: the cross-section at row 100, with the horizontal axis in millimetres.")

## Measuring wear {#wear}

Scan a sample, rub it, scan it again. Where the second surface is lower, material is gone. Say three points lost 2, 1 and 0 µm and each point stands for a 10 by 10 µm square. The volume removed is (2 + 1 + 0) × 10 × 10 = 300 µm³.

[tmd/sequence/wear_analysis.py](https://github.com/ETSim/TrueMapData/blob/9ccfd7015c5b260d03df2795314c56ed629ac741/tmd/sequence/wear_analysis.py#L251-L271)

```python
def positive_loss_volume(
    z_ref: np.ndarray,
    z_i: np.ndarray,
    dx: float,
    dy: float,
    *,
    valid_mask: Optional[np.ndarray] = None,
) -> Tuple[float, np.ndarray]:
    ref = np.asarray(z_ref, dtype=np.float64)
    cur = np.asarray(z_i, dtype=np.float64)
    if ref.shape != cur.shape:
        raise ValueError("z_ref and z_i must have the same shape")
    loss = ref - cur
    finite = np.isfinite(loss) & np.isfinite(ref) & np.isfinite(cur)
    if valid_mask is not None:
        finite &= np.asarray(valid_mask, dtype=bool)
    pos = np.clip(loss, 0.0, None)
    pos = np.where(finite, pos, 0.0)
    volume = float(np.sum(pos) * float(dx) * float(dy))
    out_loss = np.where(finite, loss, np.nan)
    return volume, out_loss
```

- Lines 1-4: The first scan, a later one, and the spacing between points in each direction.
- Lines 11-12: Two scans of different sizes cannot be subtracted.
- Lines 13: Positive means the later surface is lower.
- Lines 14-16: Ignore missing values, and points you masked out.
- Lines 17-19: Keep only lost material, then add it up times the area of one point.
- Lines 20-21: Return the volume and the full loss map, to see where it happened.

The subtraction is only fair if the two scans line up. The package can shift or register them first, by phase correlation or by matching features, and a poor alignment shows up as false wear.

## Install and use

You need Python 3.8 or later. The package is called `truemapdata` and you import it as `tmd`. Install it from GitHub for now: version 1.0.5 on PyPI fails on import, because a module is missing from it.

```bash
git clone https://github.com/ETSim/TrueMapData
cd TrueMapData
pip install . PyWavelets          # PyWavelets is needed too
pip install ".[mesh,viz]"         # meshes and 3D views
pip install ".[roughness]"        # ISO 25178, Python 3.10+
```

```python
import numpy as np
from tmd import TMD

y, x = np.mgrid[0:200, 0:200]
heights = (np.sin(x / 25) * np.cos(y / 30)).astype(np.float32)

surface = TMD(heights, {"x_length": 10.0, "y_length": 10.0})
path = surface.save("synthetic.tmd")

loaded = TMD.load(path)
print(loaded.shape, loaded.metadata["x_length"])
patch = loaded.crop(50, 50, 64, 64)
```

I adapted this from the repository's tests and did not run it. The install also adds two commands, `tmd-process` for everything and `tmd-wear` for the wear tools:

```bash
tmd-process visualize basic examples/v2/Dime.tmd
tmd-wear bearing curve examples/gelsight/circle_0mm_100g_heightmap_linear_detrend.tmd --json
```

The repository holds sample captures, including three GelSight ones taken after 0, 150 and 300 mm of sliding.

## Access and licences

It works on local files and needs no account or network once installed. It writes images, meshes and converted files where you ask. The demo above opens your own file in the browser only; it is not uploaded.

The library is MIT. The roughness extra installs Surfalize, which is GPL-3.0, so it is kept out of the `full` extra: check that before shipping it inside your own product.

## Limits to know

- If a file cannot be parsed, the low-level reader logs an error and returns a grid of zeros. Check the values before trusting a measurement.
- `TMD.dimensions` multiplies the grid size by `resolution_x` and `resolution_y`, which a loaded file does not set. For the physical size of a capture, read `x_length` and `y_length` in its metadata.
- A point the instrument could not measure can be stored as -10,000,000,000. It is the case for 29% of `Euro coin.tmd`, and loading does not remove them. Mask them before you compute anything.
- Volumes need the point spacing in both directions, and heights in consistent units.
- The pictures on this page are repository examples, not research results.

The [documentation site](https://etsim.github.io/TrueMapData/) covers the [binary format](https://github.com/ETSim/TrueMapData/blob/main/docs/user-guide/working-with-tmd-files.md) and the command line, the package is on [PyPI](https://pypi.org/project/truemapdata/), and a [companion article](https://antoineboucher.info/CV/blog/posts/truemapdata-height-maps/) tells how it grew.


