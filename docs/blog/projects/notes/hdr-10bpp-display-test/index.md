# HDR-10bpp-Display-Test: check that your screen shows ten bits

> Python scripts that draw a ten-bit gray gradient on a Linux X server, to see by eye whether an HDR monitor really receives more than 256 levels.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/hdr-10bpp-display-test/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/hdr-10bpp-display-test/index.md
- Published: 2026-10-23
- Updated: 2026-12-26
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/HDR-10bpp-Display-Test
- Created: 2018-06-07. Last activity: 2024-03-02
- Commits: 18. Stars: 13. License: -
- Languages: Python 98%, Shell 2%



## A staircase or a slope

A screen with 8 bits per channel has 256 levels of gray. Stretch a smooth gradient from black to white across a wide window and you may see bands, like the steps of a staircase. With 10 bits there are 1024 levels, four times as many, and the steps become hard to see.

Buying an HDR monitor does not mean your computer sends it those levels. The application, the graphics server, the driver, the cable and the screen all have to agree. This small test is for someone setting up Linux with such a monitor who wants to know whether they do.

The repository ships two gradients, 1280 pixels wide: one file with 8 bits per channel and one with 16 bits holding values from 0 to 1022. On the first, a level stays for about five pixels. On the second, it changes almost at every pixel.

The steps are easiest to catch in dark areas, where a film fades to black. Move the slider to look closer at the dark end, then bring it back to 1.

## Squeezing three colours into one number

At 10 bits, red, green and blue need 30 bits together. Cairo, the drawing library, has a pixel format for that called `RGB30`: one 32-bit number per pixel, with 2 bits unused.

| Bits | 31-30 | 29-20 | 19-10 | 9-0 |
| --- | --- | --- | --- | --- |
| Content | unused | red | green | blue |

Think of three three-digit numbers written side by side as one nine-digit number. To put red on the left you move it up 20 places, green moves 10, and blue stays put.

Take a middle gray, level 512 in all three colours:

| Colour | Shifted by | Adds |
| --- | --- | --- |
| Red, 512 | 20 places | 536,870,912 |
| Green, 512 | 10 places | 524,288 |
| Blue, 512 | 0 | 512 |
| The pixel | | 537,395,712 |

In 8 bits, that gray is level 128, and so are its three neighbours 513, 514 and 515 once their last two bits are dropped. Those lost neighbours are what this test looks for.

[Viewer.py](https://github.com/antoinebou12/HDR-10bpp-Display-Test/blob/9c72e072cdcae0c7d922f502049b6a155fa2daed/Viewer.py#L85-L102)

```python
def _draw_on(self, widget, ctx):
    """ Draw the image using cairo"""
    if self._image.ndim > 2: 
        h, w, d = self._image.shape
    else:
         h, w = self._image.shape

    img = np.zeros((h, w), dtype=np.uint32)

    img[:, :] = ((self._image[:, :, 0] & self._mask).astype(np.uint32) << (2 * self._depth)) + \
                ((self._image[:, :, 1] & self._mask).astype(np.uint32) << self._depth) + \
                (self._image[:, :, 2] & self._mask)

    surface = cairo.ImageSurface.create_for_data(img, CAIRO_FORMAT.get(self._depth), w, h)

    ctx.set_source_surface(surface, 0, 0)
    ctx.paint()
```

- Lines 3-6: Reads the image size, whether or not it has a colour channel dimension.
- Lines 8: An empty canvas of 32-bit integers, one per pixel.
- Lines 11: Red is masked to 10 bits, widened to 32 bits, then shifted 20 places. Widening first matters: a 16-bit number has no room up there.
- Lines 12-13: Green shifts 10 places, blue stays in place, and the three are added.
- Lines 15: Hands the same memory to Cairo as a surface, without converting it.
- Lines 17-18: Paints it into the window.

## The path of a pixel

*Diagram: The scripts control the top four boxes. The last step depends on your system, which is what the test is meant to probe.*

**Running the test**

```text
actors: You | X server | Viewer.py | Monitor
You -> X server: Restart it at depth 30
You -> Viewer.py: `python3 Viewer.py`
Viewer.py -> Viewer.py: Reads the gradient, packs the pixels
Viewer.py -> X server: Paints an RGB30 surface
X server -> Monitor: Sends the picture
Monitor --> You: Smooth ramp, or bands
```

## What works and what I would not trust

`Viewer.py` shows the 10-bit gradient. It hides the mouse pointer and opens a 1280 by 720 window.

`Viewer3.py` adds `--image-path` and `--video-path`, but two things are off. It drops the widening step shown above, which turns the gray picture blue, as the next section shows. And video frames are usually 8-bit, which the 10-bit drawing does not rescale.

The 8-bit file is there for comparison, but no option selects 8 bits, and current NumPy refuses the 10-bit mask on 8-bit data. To compare, open it in another viewer.

### The script that turns gray into blue {#blue}

A gray pixel has the same level in red, green and blue. I ran the packing line of both scripts on the project's own gradient, with NumPy 2.5 and no screen, then read each colour back out of the packed number:

| Level in the picture | `Viewer.py` sends (red, green, blue) | `Viewer3.py` sends |
| --- | --- | --- |
| 1 | 1, 1, 1 | 0, 1, 1 |
| 512 | 512, 512, 512 | 0, 0, 512 |
| 1000 | 1000, 1000, 1000 | 0, 40, 1000 |

![Two ribbons: on top, a smooth gradient from black to white; below, the same gradient going from black to bright blue, in sixteen bands](https://antoineboucher.info/CV/blog/projects/notes/hdr-10bpp-display-test/images/gray-turned-blue.webp "The same file, packed by Viewer.py on top and by Viewer3.py below. Drawn from the computed numbers, not photographed on a screen.")

Picture a drawer with 16 slots. Blue sits in the first ten. Green has to move up ten places, so only its six lowest bits still fit, and they start again from zero every 64 levels. That makes the sixteen bands. Red moves up twenty places and falls out of the drawer.

So if this test ever looks blue, do not return the monitor. Adding `.astype(np.uint32)` before the two shifts, as `Viewer.py` does, gives red and green their room back.

This is also a test of precision, not of HDR as a whole. Brightness curves, colour space metadata and calibration are outside what these scripts touch. And your eyes are the measuring instrument.

## Run it

The configuration file says it was tested on Ubuntu 18.04 with an HDR10 monitor. You need an X server (not Wayland), GTK 3, Python 3 with PyGObject, Cairo, NumPy and imageio.

```bash
git clone https://github.com/antoinebou12/HDR-10bpp-Display-Test
cd HDR-10bpp-Display-Test
sudo systemctl stop gdm    # or lightdm
startx -- -depth 30
# then, in a terminal inside the new session:
xwininfo -root | grep Depth
python3 Viewer.py
```

The steps follow the README; I did not run them for this page. `Xdepth.sh` tries depth 30 and falls back to 24. It also means to print the depth, but `startx` keeps the terminal until the session closes, so the question comes when there is nothing left to measure. Ask from inside the session, as above. `xorg.conf` shows the `Screen` section that makes depth 30 the default.

## Access it needs

| It needs | Why | Be careful |
| --- | --- | --- |
| `sudo` | Stopping the display manager, restarting X | It closes your desktop session. Save your work first |
| A change in `/etc/X11` (optional) | Making depth 30 permanent | A wrong `xorg.conf` can leave you without a graphical login. Keep the old one |
| Local image files | The gradients | No network, no account |

The scripts themselves run as your normal user.


