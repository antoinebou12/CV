# MistubaVideo: turn simulation results into rendered video

> A Python tool that renders recorded shapes, motion and surface values with Mitsuba 3, frame by frame, and encodes them as a video.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/mistubavideo/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/mistubavideo/index.md
- Published: 2026-10-24
- Updated: 2026-12-29
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/ETSim/MistubaVideo
- Created: 2025-03-03. Last activity: 2026-11-14
- Commits: 28. Stars: 1. License: MIT
- Languages: Python 98%, Jupyter Notebook 2%



## Why it exists

A simulation can run for hours and leave a folder of numbered files. They say where each object was and how its surface changed, but nobody can watch them.

MistubaVideo turns a recorded simulation into images and video with [Mitsuba 3](https://www.mitsuba-renderer.org/), a renderer that follows light through a scene. Because rendering is separate from simulating, you can change the camera, the lights or the materials and render again without rerunning the physics. It serves people who need a clear video for a report or a talk.

The repository also keeps an older batch program, `main.py`, for folders of OBJ files. New work goes through the `mitsuba-video` command. (Yes, two letters of Mitsuba traded places in the name.)

## An example, from start to finish {#example}

<video controls muted loop playsinline preload="metadata" width="960" height="540" poster="images/dominoes-fixed.webp" style="width:100%;height:auto" aria-label="Four-second video: a metal ball rolls into a curved row of 24 dominoes, blue to orange, and they fall one after the other">
  <source src="videos/dominoes-fixed.mp4" type="video/mp4">
</video>

I made this video for this page. A small physics program, [MuJoCo](https://mujoco.org/), worked out how a ball and 24 dominoes move. That took 0.8 seconds. MistubaVideo then drew the 120 images in 3 minutes 23 seconds on an NVIDIA RTX 2080 Ti, with other programs running.

Now the part I like. The camera should turn around the row instead? The physics does not run again. One option changes, and the same recording becomes another film:

<video controls muted loop playsinline preload="metadata" width="960" height="540" poster="images/dominoes-orbit.webp" style="width:100%;height:auto" aria-label="The same fall of dominoes, filmed by a camera that turns around them">
  <source src="videos/dominoes-orbit.mp4" type="video/mp4">
</video>

```bash
mitsuba-video render dominoes --res 960x540 --spp 128 --look plain --zoom 1.9
mitsuba-video render dominoes --res 960x540 --spp 128 --look plain --zoom 1.7 --camera orbit --orbit-degrees 150
```

## How one image is made {#one-image}

*Diagram: Image 50 of the dominoes. Only the first box comes from the physics.*

1. **Place the objects.** For each of the 25 objects the recording gives three numbers for where it is and four for how it is turned. That is 175 numbers per image, and 171 KB for the whole film.
2. **Add what a film set needs.** The tool brings a lamp, a floor and a camera. None of them exists in the recording.
3. **Follow the light.** From each pixel, a path leaves the camera, hits something, bounces and goes on, eight bounces at most. If it finds light on the way, it brings some back, coloured by what it touched. This is why the metal ball shows the floor around it: nobody painted a reflection.
4. **Average.** One path is a lucky or unlucky guess. The pixel gets the average of 128 of them.
5. **Make the film.** FFmpeg joins the images at 30 a second.

Step 4 decides both the quality and the wait. Here is the same corner of the same image:

![The same dominoes drawn four times: very grainy with 1 path per pixel, grainy with 4, softer with 16, nearly smooth with 64](https://antoineboucher.info/CV/blog/projects/notes/mistubavideo/images/light-paths.webp "1 and 4 light paths per pixel above, 16 and 64 below.")

| Light paths per pixel | Average distance from the image with 256 |
| ---: | ---: |
| 1 | 22.4 |
| 4 | 10.6 |
| 16 | 5.4 |
| 64 | 2.9 |

The distance is in steps of brightness, out of 255. Four times more paths, and four times more work, only halve the grain. That rule is the reason for a rough setting while you search and a clean one at the end.

## What it can read and show

| Input | What it carries |
| --- | --- |
| Manifest (a JSON file) | OBJ meshes, textures, positions over time and a value per point of the surface |
| OpenUSD stage | Meshes and rigid motion |
| Source plugin | A reader you write for your own simulator |

A *scalar field* is one number stored for each point of a surface, such as a temperature or an amount of damage. Think of a weather map painted on the object. The tool can show it as a colour overlay (`--look heatmap`) or use it to fade from one material to another (`--look material`), for instance from clean metal to scratched metal. A plain render needs no field at all.

## A recording, in three rows

The test scene shows how little a recording has to say. A program writes the cube's shape and blue material once, then one row per frame: the time, where the cube is and how it is turned. These are three of the values, worked out from the formula in `cube_throw.py`.

| Time | Sideways | Height | Turned by |
| --- | --- | --- | --- |
| 0 s | -1.2 m | 0.55 m | 0° |
| 0.3 s | 0 m | 0.99 m | 69° |
| 0.6 s | 1.2 m | 0.55 m | 138° |

![Four rendered frames of a blue cube tumbling onto a grey floor](https://antoineboucher.info/CV/blog/projects/notes/mistubavideo/images/cube-throw.webp "Four frames of the test scene, from the README.")

That is a ball thrown to a friend: steady sideways, up and down in height. The command further down writes 24 such rows. No light, camera or image quality appears in them, and that is the point. Those choices belong to the render, so you can change them as often as you like.

The number of light paths per pixel is one of those choices. Add some to this small scene and watch the grain fade.

The first few paths help a lot, and later ones help less and less. That is why the tool has quality presets: a rough video to check the motion, a clean one for the end.

## From a folder to a video

**Rendering a recording**

```text
actors: You | mitsuba-video | Source | Mitsuba 3 | FFmpeg
You -> mitsuba-video: `render manifest.json -q preview`
mitsuba-video -> Source: Which kind of input is this?
Source --> mitsuba-video: Bodies, frames and fields
mitsuba-video -> Mitsuba 3: Builds the scene once
mitsuba-video -> Source: Pose and field for one frame
mitsuba-video -> Mitsuba 3: Updates what changed and renders
Mitsuba 3 --> mitsuba-video: One image
mitsuba-video -> FFmpeg: All frames
FFmpeg --> You: An MP4 or GIF
```

The frames are saved as numbered PNG files before encoding. If a long render stops, `--resume` keeps the finished frames. It compares the settings with those stored in `render_config.json` and refuses to mix two looks in one video.

## The parts

*Diagram: Readers on the left can be swapped. Everything after the common source interface stays the same.*

## One interface for any simulator

The core knows nothing about a particular simulator. It asks for any object that offers these members, so a plugin can add a format without changing the renderer.

[packages/mitsuba_video/src/mitsuba_video/source.py](https://github.com/ETSim/MistubaVideo/blob/bffb103b43426f680c2ba71170939723a233fe87/packages/mitsuba_video/src/mitsuba_video/source.py#L44-L73)

```python
@runtime_checkable
class Source(Protocol):
    kind: ClassVar[str]  # registry name
    path: Path  # the file that was opened
    root: Path  # directory used for default outputs (<root>/render_<look>)
    title: str  # human description (scenario, run name...)
    up_axis: str  # "x" | "y" | "z"
    fields: dict[str, FieldSpec]
    primary_field: str
    bodies: list[Body]
    frames: list[Frame]
    capabilities: frozenset[str]  # e.g. {"reset_detection"}

    @classmethod
    def probe(cls, path: Path) -> bool:
        """True when ``path`` looks like this source's input."""
        ...

    @classmethod
    def open(cls, path: Path, **options: object) -> Source: ...

    def pose(self, frame: Frame) -> tuple[np.ndarray, np.ndarray]:
        """(positions [N, 3], orientations [N, 4] as (w, x, y, z)), indexed by ``Body.index``."""
        ...

    def describe(self) -> list[tuple[str, str]]:
        """Header rows for ``inspect``."""
        ...

    def close(self) -> None: ...
```

- Lines 1-2: A `Protocol` describes a shape. A class that has these members counts, with no inheritance needed.
- Lines 3-12: What any recording must tell: its title, which way is up, its objects, frames and fields.
- Lines 14-17: "Is this file mine?" lets the tool pick the reader on its own.
- Lines 22-24: For one frame, where each object is and how it is turned.

## Redo only what changed

A surface texture can hold millions of pixels, and between two frames only a few scratches may appear. The code cuts the field into tiles of 128 pixels and rebuilds the ones that changed.

Take a texture of 4096 by 4096 pixels. It has almost 17 million pixels, in 1,024 tiles. If a new scratch crosses five of them, the program rebuilds those five and a margin around each, and leaves the other 1,019 as they were.

[packages/mitsuba_video/src/mitsuba_video/pipeline.py](https://github.com/ETSim/MistubaVideo/blob/bffb103b43426f680c2ba71170939723a233fe87/packages/mitsuba_video/src/mitsuba_video/pipeline.py#L284-L298)

```python
def _update_tiles(self, value: np.ndarray, changed: np.ndarray) -> None:
    look, stack, blend, display, threshold, texel_scale = self.args
    h, w = value.shape
    t, r = self.TILE, self.reach
    ys, xs = np.arange(0, h, t), np.arange(0, w, t)
    tiles = np.logical_or.reduceat(np.logical_or.reduceat(changed, ys, axis=0), xs, axis=1)
    for iy, ix in zip(*np.nonzero(tiles), strict=True):
        y0, x0 = int(ys[iy]), int(xs[ix])
        uy0, ux0, uy1, ux1 = max(y0 - r, 0), max(x0 - r, 0), min(y0 + t + r, h), min(x0 + t + r, w)
        cy0, cx0, cy1, cx1 = max(uy0 - r, 0), max(ux0 - r, 0), min(uy1 + r, h), min(ux1 + r, w)
        rows, cols = slice(cy0, cy1), slice(cx0, cx1)
        sub = _blended_textures(look, value[rows, cols], _crop_stack(stack, rows, cols), blend, display,
                                threshold, texel_scale)  # fmt: skip
        for key, arr in self.textures.items():
            arr[uy0:uy1, ux0:ux1] = sub[key][uy0 - cy0:uy1 - cy0, ux0 - cx0:ux1 - cx0]
```

- Lines 2-4: The settings, and the size of a tile and of the margin a blur can reach.
- Lines 5-6: Reduce "which pixels changed" to "which tiles changed".
- Lines 7-11: For each such tile, add a margin, so a blur at the edge sees its neighbours.
- Lines 12-13: Blend the materials for that small crop only.
- Lines 14-15: Copy the result, without the extra margin, back into the full textures.

## Install and try it

The package asks for Python 3.10 or newer; the old `main.py` asks for 3.11. FFmpeg is needed to make videos. I ran the last three for this page, on Windows with Python 3.13 and Mitsuba 3.6.4; the first four come from the README.

```bash
git clone https://github.com/ETSim/MistubaVideo.git
cd MistubaVideo
python -m venv .venv          # then activate it
python -m pip install ".[usd,notebook]"
mitsuba-video doctor
mitsuba-video fixture output/demo --kind cube-throw --frames 24
mitsuba-video render output/demo -q preview --look plain
```

The fixture is a generated cube toss, so you can test the whole chain without any simulation of your own. The README shows the [resulting animation](https://github.com/ETSim/MistubaVideo/blob/main/docs/images/cube-throw.gif). There is also a tutorial notebook, a guided terminal mode (`mitsuba-video tui`), a portable Windows build, a Dockerfile and a Compose file.

| Quality preset | Size | Samples per pixel |
| --- | --- | --- |
| `preview` | 960 × 540 | 16 |
| `draft` (default) | 1280 × 720 | 64 |
| `paper` | 1920 × 1080 | 256 |

More samples mean less grain and longer renders.

## Film something of your own {#your-own}

You do not need a simulator. Any program that can write positions can make a film. This one makes an orange cube bounce for two seconds, and it only needs NumPy:

```python
import json
from pathlib import Path
import numpy as np

out = Path("bounce")
(out / "meshes").mkdir(parents=True, exist_ok=True)

# A cube with 40 cm sides. Each face has its own four corners, so the edges stay sharp.
corners = [(x, y, z) for x in (-.2, .2) for y in (-.2, .2) for z in (-.2, .2)]
faces = [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]
lines = ["v {} {} {}".format(*corners[i]) for face in faces for i in face]
lines += [f"f {n} {n + 1} {n + 2}\nf {n} {n + 2} {n + 3}" for n in range(1, 24, 4)]
(out / "meshes/cube.obj").write_text("\n".join(lines))

t = np.arange(60) / 30                                    # two seconds, 30 frames each
position = np.zeros((60, 1, 3))
position[:, 0, 0] = t - 1                                 # sideways
position[:, 0, 1] = .3 + abs(np.cos(np.pi * t))           # up and down
orientation = np.zeros((60, 1, 4))
orientation[:, 0] = np.c_[np.cos(t), 0 * t, 0 * t, -np.sin(t)]   # turned around z

np.savez(out / "poses.npz", index=np.arange(60), time=t, position=position, orientation=orientation)
(out / "manifest.json").write_text(json.dumps({
    "format": "mitsuba-video.manifest", "version": 1, "name": "Bounce", "up_axis": "y",
    "units": {"length": "m", "time": "s"}, "fields": {}, "frames_file": "poses.npz",
    "bodies": [{"id": 0, "name": "cube", "mesh": "meshes/cube.obj", "scale": 1.0, "fixed": False,
                "material": {"base": {"albedo": [.8, .3, .05], "roughness": .3}}}]}))
```

```bash
python bounce.py
mitsuba-video render bounce -q preview --look plain
```

I ran it as it is written here. The file `poses.npz` holds three tables: the time of each image, a position (three numbers) and a rotation (four numbers, a quaternion) for each object. Change the two formulas in the middle, and you have your own film.

Each face of the cube has its own corners for a reason. When faces share them, the renderer smooths the light across the edges, and my first cube looked like a cushion.

## Where it runs and what it needs

It runs on your own computer or a render machine; there is no server or account. It reads the input folder and writes frames, settings and video to an output folder. Mitsuba picks an NVIDIA GPU (CUDA), Apple Metal or the processor. Blender is optional, as a second renderer.

Treat source plugins as code you install and run: use only ones you trust.

## Limits

- USD input covers meshes and rigid motion; it brings no surface fields.
- A field measures what it covers on the surface, not what the camera sees.
- Changing the colour range of a heatmap changes how the same data looks, so keep the render settings with the video.
- Speed depends on the scene, the samples and the hardware. With 128 paths, an image of the dominoes took 1.5 seconds here. Starting the tool took about 30 seconds more, once per film.

A [companion article](https://antoineboucher.info/CV/blog/posts/mistubavideo-rendered-video/) introduces the project, and [TrueMapData](https://antoineboucher.info/CV/blog/projects/notes/truemapdata/) reads measured surfaces.


