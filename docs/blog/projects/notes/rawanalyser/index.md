# RawAnalyser: health checks for raw camera frames

> Python 2 scripts that check raw camera sensor captures for clipped blacks and whites, tone response and darkened corners.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/rawanalyser/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/rawanalyser/index.md
- Published: 2026-10-23
- Updated: 2026-12-23
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/RawAnalyser
- Created: 2017-04-27. Last activity: 2023-12-15
- Commits: 29. Stars: 0. License: -
- Languages: Python 100%



## Looking at a photo before it becomes a photo

A camera sensor does not produce a picture. It produces a grid of numbers, one per pixel, saying how much light landed there. Phones and cameras then process those numbers into colour, contrast and sharpness. If the numbers are wrong to begin with, no processing fully repairs them.

RawAnalyser, started in 2017, reads that raw grid and asks the questions someone tuning a camera would ask. Did shadows get crushed to zero? Did highlights hit the ceiling? Do the gray squares of a test chart step the way they should? Are the corners darker than the middle (vignetting)?

## How the sensor sees colour

Each pixel sits under a tiny red, green or blue filter, arranged in repeating squares of four called a Bayer pattern. There are two greens for one red and one blue, because our eyes are most sensitive to green. So the first job is to sort the numbers by colour.

[RawAnalyser.py](https://github.com/antoinebou12/RawAnalyser/blob/ff745802fe293ebba44bf54389509dbb95d0fe5f/RawAnalyser.py#L127-L145)

```python
for i in range(0, 1928, 2):
    for j in range(0, 1028, 2):
        ChannelB[j][i] = cropMatrix[j][i]
        GrayB[j][i] = grayMatrix[j][i]

for i in range(1, 1928, 2):
    for j in range(0, 1028, 2):
        ChannelG[j][i] = cropMatrix[j][i]
        GrayG[j][i] = grayMatrix[j][i]

for i in range(0, 1928, 2):
    for j in range(1, 1028, 2):
        ChannelG[j][i] = cropMatrix[j][i]
        GrayG[j][i] = grayMatrix[j][i]

for i in range(1, 1928, 2):
    for j in range(1, 1028, 2):
        ChannelR[j][i] = cropMatrix[j][i]
        GrayR[j][i] = grayMatrix[j][i]
```

- Lines 1-4: Every other column of every other row: blue pixels, and the same spots from the gray-chart area.
- Lines 6-9: The neighbours to the right are green.
- Lines 11-14: The row below starts with the other green.
- Lines 16-19: The remaining pixels are red.

The frame size is written into the code: 1928 by 1088. Note that these loops stop at row 1028, not 1088, so the bottom 60 rows are left out of the colour analysis. It looks like a typo.

## Drop a file in, get a report

The main script watches a folder. Each new `.raw` file triggers the analysis, a bit like a mail tray that someone empties as soon as a letter lands.

**A new capture arrives**

```text
actors: You | Folder | RawAnalyser | Screen and files
You -> RawAnalyser: Start it with a folder and a points file
You -> Folder: Save a new capture
Folder -> RawAnalyser: File created
RawAnalyser -> RawAnalyser: Reads the 16-bit numbers, sorts colours
RawAnalyser -> Screen and files: Clipping warnings
RawAnalyser -> Screen and files: Gamma estimate
RawAnalyser -> Screen and files: Corrected image and histogram
```

*Diagram: The points file tells the analysis where to look. Without the right coordinates, the numbers mean nothing.*

## Has the image hit a wall?

The sensor here measures 10 bits, so 0 to 1023, stored in the upper part of 16-bit numbers. Dividing by 64 gives the 10-bit value back.

[RawAnalyser.py](https://github.com/antoinebou12/RawAnalyser/blob/ff745802fe293ebba44bf54389509dbb95d0fe5f/RawAnalyser.py#L188-L206)

```python
if ((min(np.array(ChannelB)[np.nonzero(np.array(ChannelB))])<=64) or (min(np.array(ChannelG)[np.nonzero(np.array(ChannelG))])<=64) or (min(np.array(ChannelR)[np.nonzero(np.array(ChannelR))])<=64)):
    # winsound.PlaySound('sound/black.wav', winsound.SND_FILENAME)
    print  colorama.Fore.RED + 'WARNING:' + 'CLIPPING BLACK!!!!'+ colorama.Fore.RESET
else:
    print 'NOT CLIPPING BLACK'

print 'Clipping at 1023 (10bit) for white(max) level'
print 'B White level ' + str(np.array(ChannelB).max()/64) + ' count ' + str(Blue[1][(Blue[1].size-1)]) + ' closest value ' + str((Blue[0][(Blue[1].size-2)])/64)
print 'G White level ' + str(np.array(ChannelG).max()/64) + ' count ' + str(Green[1][(Green[1].size-1)]) + ' closest value ' + str((Green[0][(Green[1].size-2)])/64)
print 'R White level ' + str(np.array(ChannelR).max() / 64) + ' count ' + str(Red[1][(Red[1].size-1)]) + ' closest value ' + str((Red[0][(Red[1].size-2)])/64)

if ((np.array(ChannelR).max()>= 65472) or (np.array(ChannelR).max()>=65472) or (np.array(ChannelR).max()>=65472)):
#  winsound.PlaySound('sound/white.wav', winsound.SND_FILENAME)
    print colorama.Fore.RED + 'WARNING:' + 'CLIPPING WHITE(saturation)!!!'+ colorama.Fore.RESET
else:
    print 'NOT CLIPPING WHITE'
```

- Lines 1-3: 64 is level 1 once scaled. A colour that goes that low has crushed shadows.
- Lines 9-12: Prints the brightest value of each colour.
- Lines 15: 65472 is 1023 times 64, the ceiling. The test names the red channel three times, so blue and green saturation never raise the warning.
- Lines 17: The red warning on screen.

That line is worth fixing before trusting a "not clipping white" answer. The printed maxima for blue and green still show the truth.

## The other tools

| Script | Job |
| --- | --- |
| `GUI.py` | A window to click the chart corners on an image and save them. As written, the click handler uses two names that are never defined, so I expect saving to fail |
| `RawPixel.py` | Prints the value and colour of one pixel |
| `Raw2Tiff.py` | Turns a raw file into a TIFF you can open |
| `20MPto5MP.py` | Combines same-colour neighbours to shrink a 20 megapixel frame to 5 |

Gamma is estimated by comparing how dark six gray squares measure with how dark they are known to be. The vignetting step subtracts the sensor's black level (1024 by default), divides by a stored brightness map, and saves the corrected image.

## Running it

This needs Python 2.7 with NumPy, SciPy, PyQt5, watchdog, colorama, argcomplete, plotly and matplotlib. The code also imports tifffile and Pillow, which `requirements.txt` leaves out. It uses old functions that current libraries have removed, so expect to pin old versions.

```bash
python RawAnalyser.py raw json/points.json --func basic
```

This follows the README's usage line; I did not run it. `basic` does the clipping and gamma steps. The `points.json` in the repository is sized for 20 megapixel frames, so edit it for 1928 by 1088 first. The README shows matching values.

## Access and cautions

- It reads and writes local files: images in `tiff/` and `histogram/`, point settings in `json/`.
- The histogram step uses Plotly's online service to save the picture. It needs your own account and sends the plot to their servers.
- The script sets Plotly credentials when it starts, which may overwrite ones already saved on your computer.
- Raw captures can show whatever was in front of the camera. Think before committing them to a public repository.

Treat the results as quick checks on a test bench, not as a certified measurement.


