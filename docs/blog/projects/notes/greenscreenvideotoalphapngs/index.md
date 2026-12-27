# GreenScreenVideotoAlphaPNGs: cut a green screen out of a video

> A Python command line that turns green screen footage into transparent PNG frames, then into a GIF or a video, for AR lenses and editing.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/greenscreenvideotoalphapngs/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/greenscreenvideotoalphapngs/index.md
- Published: 2026-10-23
- Updated: 2026-12-26
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/GreenScreenVideotoAlphaPNGs
- Created: 2019-02-14. Last activity: 2026-04-16
- Commits: 7. Stars: 1. License: MIT
- Languages: C++ 58%, Python 32%, JavaScript 8%



## Why it exists

Someone films a dancing dog in front of a green sheet and wants the dog alone, floating over a live camera view. Tools for augmented reality, such as Snapchat's Lens Studio, can play an animation made of images, as long as the background of each image is transparent.

This project does that conversion. A *PNG* image can carry a fourth value for every pixel, called alpha, that says how opaque it is. Red, green, blue and alpha give *RGBA*.

## Three commands

**From a video to a transparent animation**

```text
actors: You | greenscreen | yt-dlp | ffmpeg
You -> greenscreen: `convert` a link or a video file
greenscreen -> yt-dlp: Download it, if it is a link
greenscreen -> ffmpeg: Cut it into numbered PNG frames
greenscreen -> greenscreen: Makes the green transparent
greenscreen --> You: A folder ending in `_alpha`
You -> greenscreen: `gif` or `video` on that folder
greenscreen -> ffmpeg: Encode
greenscreen --> You: A GIF or a `.mov`
```

The frames stay on disk between steps. You can open and retouch them, then encode again without repeating the rest. Deleting one takes one more step, because [the numbers matter](#numbers).

*Diagram: Every output starts from the same folder of transparent frames.*

## How a pixel is judged green

The program converts each frame to YCbCr. This splits a colour into brightness (Y) and two colour values (Cb and Cr). Ignoring Y means a shadow on the green sheet, darker but still green, is judged almost like the rest.

It takes the pixel near the top left corner as the reference green, then measures how far each pixel's colour is from it. Below 50 the pixel is fully removed, from 130 up it is fully kept, and in between it is partly transparent. A pixel at distance 90 is halfway, so half opaque. That band is what keeps edges such as hair from looking cut with scissors.

[src/greenscreen/chroma.py](https://github.com/antoinebou12/GreenScreenVideotoAlphaPNGs/blob/b487e51f3c702aee2b21f0149727c3cb2708f09a/src/greenscreen/chroma.py#L12-L26)

```python
def _alpha_from_cb_cr(
    cb: np.ndarray,
    cr: np.ndarray,
    cb_key: float,
    cr_key: float,
    tola: float,
    tolb: float,
) -> np.ndarray:
    """Return uint8 alpha 0–255: 0 = keyed (transparent), 255 = opaque."""
    temp = np.sqrt(((cb_key - cb) ** 2 + (cr_key - cr) ** 2).astype(np.float64))
    z = np.zeros_like(temp, dtype=np.float64)
    z[temp >= tolb] = 1.0
    mid = (temp >= tola) & (temp < tolb)
    z[mid] = (temp[mid] - tola) / (tolb - tola)
    return (255.0 * z).astype(np.uint8)
```

- Lines 1-7: The colour values of every pixel, those of the key colour, and two limits: start and end of the soft band.
- Lines 10: The distance between two colours, computed for the whole picture at once with NumPy.
- Lines 11-12: Start fully transparent, then make far colours fully opaque.
- Lines 13-14: In the band, the opacity grows in a straight line.
- Lines 15: Scale to the 0 to 255 range of an image.

Transparency alone would leave a green fringe around the subject. The second step also subtracts some of the key colour, more where the pixel is more transparent.

[src/greenscreen/chroma.py](https://github.com/antoinebou12/GreenScreenVideotoAlphaPNGs/blob/b487e51f3c702aee2b21f0149727c3cb2708f09a/src/greenscreen/chroma.py#L52-L62)

```python
alpha_mask = _alpha_from_cb_cr(cb, cr, float(cb_key), float(cr_key), tola, tolb)
invert_mask = Image.fromarray(np.uint8(255 - alpha_mask), mode="L")

color_mask = Image.new("RGBA", (w, h), (0, 0, 0, 0))
all_green = Image.new("YCbCr", (w, h), tuple(key_color))
color_mask.paste(all_green, invert_mask)

rgba = in_data.convert("RGBA")
cleaned = ImageChops.subtract(rgba, color_mask)
out_path.parent.mkdir(parents=True, exist_ok=True)
cleaned.save(out_path, "PNG")
```

- Lines 1-2: Build the mask, then flip it: high where the background shows.
- Lines 4-6: A layer of pure key colour, present only through that mask.
- Lines 8-9: Subtracting it removes the green tint, and lowers alpha by the same mask.
- Lines 10-11: Save the frame as a PNG with transparency.

## Why a white shirt can turn into a ghost

The rule only knows how far a colour is from the green. White, grey and black have no hue of their own, so they all sit at the same distance from it. If the sheet is not a very vivid green, that distance falls inside the soft band.

Here are five pixels filmed on a common studio green, (0, 177, 64), with the program's limits of 50 and 130:

| Pixel | Distance from the green | Opacity |
| --- | --- | --- |
| The sheet | 0 | 0%, removed |
| The sheet in shadow, half as bright | 42 | 0%, removed |
| White shirt, or a grey or black one | 84 | 43%, a ghost |
| Skin, (224, 172, 140) | 108 | 72% |
| Red tie | 139 | 100%, kept |

On a pure green, (0, 255, 0), white is at 137 and stays solid. The shadow becomes the problem there: at half brightness it is at 68, so it keeps 22% of its opacity. Lower the second slider below to bring the shirt back, then raise it again and change the sheet.

## The numbers are the timeline {#numbers}

Nothing records the order of the frames, except their names: `1.png`, `2.png` and so on. The project has two ways of reading them, and each has a trap.

- `video` and `gif --fast-ffmpeg` let ffmpeg count 1, 2, 3. It stops at the first missing number.
- `gif` with no option sorts the names as text, letter by letter. That puts 10 before 2.

I ran the project's code on a test clip of 24 frames:

| What I did | What came out |
| --- | --- |
| `video`, or `gif --fast-ffmpeg`, on all the frames | 24 frames, in order |
| Deleted `10.png`, then the same two commands | 9 frames, and the program still announces success |
| Deleted `1.png` to `7.png`, then `video` | An error and no video |
| Asked for the order that the default `gif` uses | 1, 10, 11, up to 19, then 2, 20, 21 |

Delete frame 10 and watch the dog. Then put it back and change the command.

To remove a frame safely, number the others again before encoding. This short script closes every gap. It starts at 0 so that no file ever takes the name of another one:

```python
from pathlib import Path

folder = Path("clip_alpha")
frames = sorted(folder.glob("*.png"), key=lambda p: int(p.stem))
for number, frame in enumerate(frames):
    frame.rename(folder / f"{number}.png")
```

For the order, use `--fast-ffmpeg`. The other way is to give `sorted` the same `key` in `gif_pipeline.py`.

## Install and run

You need Python 3.12 or newer, and `ffmpeg` is strongly advised. From the README, with [uv](https://docs.astral.sh/uv/):

```bash
bash install.sh                 # Windows: .\install.ps1
uv run greenscreen convert clip.mp4
uv run greenscreen gif --fast-ffmpeg <folder>_alpha
uv run greenscreen video <folder>_alpha --fps 30
```

For this page I called the project's functions directly, on Windows, and did not run the install script or a download. The default GIF method uses APNGLib, a small C++ extension that needs libpng and zlib to compile. The install script skips it, so use `--fast-ffmpeg` unless you built it. The old script names, such as `GreenVideotoAlphaPNGs.py`, still work and call the same commands.

The video uses the QuickTime Animation codec, which keeps transparency, at the price of large files.

## What it needs

It reads your video and writes folders in the current directory; `convert` also moves files whose names start with the video's name into a `project_` folder, so run it in an empty directory. It needs the network only for links. There is no account and nothing to host. Download only videos you have the right to use.

## Limits

- The top left corner must show the green background.
- The command line has no option for the two distances. From Python, `green_screen_rgba` accepts a `tolerance` pair, such as `(50, 80)` for the shirt above.
- Green clothing disappears with the sheet, and uneven lighting can leave patches.
- With a link, the sound is saved beside the frames as an MP3; the video output has no audio track.
- A GIF knows only fully transparent or fully opaque pixels, so soft edges are lost there.

## Into Lens Studio

In Lens Studio, the frames come in through **Add New**, then **2D Animation From Files**. The repository also keeps a project template for placing the result in a lens.

![Add New menu of Lens Studio, with 2D Animation From Files as the last entry](https://antoineboucher.info/CV/blog/projects/notes/greenscreenvideotoalphapngs/images/lens-studio-animation.webp "The entry to choose is the last one of the list.")


