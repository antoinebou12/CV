# WearSurfacesDatasets: measured surfaces as they wear

> Scanned surface maps of materials worn under known grit, load and distance, with alignment tools and a browser viewer, for graphics and wear researchers.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/wearsurfacesdatasets/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/wearsurfacesdatasets/index.md
- Published: 2026-11-05
- Updated: 2026-12-25
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/ETSim/WearSurfacesDatasets
- Created: 2025-04-02. Last activity: 2026-08-31
- Commits: 61. Stars: 0. License: MIT
- Languages: Python 100%



## Why measure real wear

A simulation can draw a convincing scratch that no real material would ever make. To know whether simulated wear is right, you need the same surface measured again and again while it wears.

This repository holds such measurements. A sample rubs on sandpaper on the [WearMachine](https://antoineboucher.info/CV/blog/projects/notes/wearmachine/) rig, comes off at set distances and is scanned with a GelSight sensor. Each step is a set of maps: a flip book of one patch of surface losing its relief. The data supports my master's research on wear.

It is meant for people in computer graphics and tribology, the study of friction and wear, who need real progressions to compare against.

## What is measured

Every state is one Parquet file, and its folder path says what happened to the sample:

```text
data/parquet/<material>/<shape>/<direction>/S<grit>/<load>g/<distance>mm/data.parquet
```

So `Cartboard/Raw/Normal/S60/200g/800mm` is cardboard, grit 60, a 200 g mass, after 800 mm of sliding. (`Cartboard` is a historical spelling kept in the paths.) Inside, each row is one map stored as JPEG bytes, labelled with its type: normal, height, displacement, bump, ambient occlusion or hillshade. A normal map stores which way each tiny piece of surface faces, written as a colour.

`data/parquet/sequences.json` lists 20 timelines:

| Material | Sequences |
| --- | --- |
| Cardboard | five loads, 10 to 200 g, grit 60 |
| Foam, soft wood | one each |
| MDF | a circular path and a straight one |
| PLA (3D printed) | several grits, linear and non-linear motion |
| Unworn sandpaper | references from grit 40 to 240 |

This is one of them: cardboard rubbed on grit 60 under a 200 g mass.

![Four coloured relief maps of the same cardboard: random fibres at first, then one horizontal groove, then a band of ridges](https://antoineboucher.info/CV/blog/projects/notes/wearsurfacesdatasets/images/cardboard-scans.webp "Normal maps after 0, 400, 1200 and 2400 mm of sliding, left to right and top to bottom. From the example slides in the repository.")

At 0 mm there are only paper fibres. By 400 mm a few grains have dug one thin groove. By 1200 mm it is a band, and at 2400 mm fainter lines have appeared below it. Look also at the short diagonal mark at the lower right: it appears at 400 mm and stays in place afterwards. Marks like that one are what makes it possible to line the scans up.

A good comparison changes one thing at a time. These sets of sequences allow it:

| Question | Sequences to compare | Distances they share |
| --- | --- | --- |
| What does the load change? | Cardboard, 10, 20, 50, 100 and 200 g | 0, 200, 400, 800, 1200, 2000 and 2400 mm |
| What does the grit change? | PLA, linear, grits 60, 120 and 240 | 0, 200, 400, 600 and 800 mm |
| What happens over a long distance? | Foam alone, grit 40, 200 g | 0, then steps up to 8000 mm |

The same records are also packed as WebDataset archives, `shard-0000.tar` to `shard-0839.tar`, which suit training code that reads files in a stream.

## Why scans need aligning

You cannot put a sample back under the sensor in exactly the same place. It comes back shifted and a little rotated. Comparing two scans pixel by pixel would then compare two different bumps.

The fix is the one your eyes use when lining up two photos: find recognisable details in both, then shift and turn one until the details sit on top of each other.

*Diagram: Only the normal maps decide the alignment. The other maps receive the same movement.*

Here is the problem in small. A scratch hides between two scans of the same bumpy surface. Slide one over the other until it shows.

Before you line them up, the subtraction shows every bump twice and the scratch is lost among them. This demo only slides. A real sample also comes back turned, which is why the project matches details instead of trying every position.

## Finding the same bump twice

This is the matching step in `alignment/align.py`. It uses SIFT, a classic way to find distinctive points in an image, then keeps the movement that most points agree on.

[alignment/align.py](https://github.com/ETSim/WearSurfacesDatasets/blob/6841dff6be997b20c0ec288fd1f2f36a9d8bd8fe/alignment/align.py#L83-L113)

```python
if best_transform is None:
    for ref_idx in range(max(0, i - 3), i):
        kp1, des1 = sift.detectAndCompute(work_grays[i], None)
        kp2, des2 = sift.detectAndCompute(work_grays[ref_idx], None)
        if des1 is None or des2 is None or len(des1) < 4 or len(des2) < 4:
            continue
        try:
            matches = matcher.knnMatch(des1, des2, k=2)
        except cv.error:
            continue
        good = []
        for pair in matches:
            if len(pair) == 2:
                m, n_other = pair
                if m.distance < cfg.lowe_ratio * n_other.distance:
                    good.append(m)
        if len(good) < 10:
            continue
        pts1 = np.float32([kp1[m.queryIdx].pt for m in good])
        pts2 = np.float32([kp2[m.trainIdx].pt for m in good])
        M, inliers = cv.estimateAffinePartial2D(
            pts1,
            pts2,
            method=cv.RANSAC,
            ransacReprojThreshold=cfg.ransac_thresh,
            maxIters=cfg.ransac_iters,
        )
        if M is not None and inliers is not None and np.sum(inliers) > best_score:
            best_transform = M
            best_score = float(np.sum(inliers))
            best_ref_idx = ref_idx
```

- Lines 2: A frame is compared with up to three earlier ones, not only with the first scan, which may look very different by now.
- Lines 3-4: SIFT picks out points and describes the neighbourhood of each one.
- Lines 11-16: Lowe's ratio test: a match counts only if it is clearly better than the second best. Repeating textures fail it.
- Lines 17-18: Fewer than ten good matches is not enough to trust.
- Lines 21-27: RANSAC tries movements built from a few points and keeps the one most points agree with. Only shift, rotation and uniform scale are allowed.
- Lines 28-31: The reference with the most agreeing points wins.

The movements are then chained back to the first scan, a second pass refines them, and the largest rectangle that every frame covers is cut out. If a sequence is too large for memory, the code falls back to no movement at all and the frames stay unaligned. It only says so in verbose mode.

## Looking at a sequence

The viewer in `docs/index.html` reads Parquet in the browser with parquet-wasm and draws the material with WebGPU. A small FastAPI server serves the files and does the alignment.

**Scrubbing through a wear sequence**

```text
actors: You | Viewer | Server | Parquet files
You -> Viewer: Picks a sequence, clicks Load
Viewer -> Server: Asks for the files
Server -> Parquet files: Reads one leaf per distance
Server --> Viewer: Sends the Parquet bytes
Viewer -> Viewer: Decodes the maps
You -> Viewer: Clicks Align
Viewer -> Server: `POST /api/align/sequence`
Server -> Server: Aligns, crops, caches the result
Server --> Viewer: Links to the aligned images
You -> Viewer: Drags the distance slider
```

## Frames that were never measured

`alignment/bake.py` can fill gaps and go past the end. Midpoints between two scans come from a Catmull-Rom curve, which passes smoothly through the measured values. Future frames come from `extrapolate.py`: it measures how the frames changed in frequency space (an FFT) and repeats that change forward.

Treat those as pictures of a guess. The code keeps only how much each pixel tilts, not which way, and rebuilds the normal map from that. Baked frames are written into folders named by distance, the same way as scans, so keep track of which distances were measured before you cite a number.

*Diagram: Git LFS holds the large files. Everything else is code that reads or rebuilds them.*

## Run it

These commands come from the README; I did not run them for this page. Git LFS is needed, because the data files are stored outside normal Git.

```bash
git clone https://github.com/ETSim/WearSurfacesDatasets
cd WearSurfacesDatasets
git lfs pull
pip install -r requirements.txt
python docs/serve_local.py --host 127.0.0.1
# open http://127.0.0.1:8080/docs/index.html
```

To bake one sequence and repack it:

```bash
python -m alignment.bake --sequence-id cartboard-raw-normal-s60-200g --pack
```

To rebuild the dataset from your own PNG maps, or to extract images:

```bash
python generate_datasets.py parquet --input-dir wear --output-dir data/parquet
python read_datasets.py decompress --shards-dir data/shards --output-dir data/images
```

## Access and care

| It uses | For | What to know |
| --- | --- | --- |
| Git LFS bandwidth and disk | Downloading the data | A clone without `git lfs pull` contains only small pointer files |
| Port 8080 | The local viewer | The server listens on every network interface unless you pass `--host 127.0.0.1`, and it has no login |
| Memory and CPU | Alignment and baking | Full-resolution sequences can be heavy |
| A browser with WebGPU | The viewer | On a static host, frames load but alignment is off |

Python, pandas and pyarrow handle the tables, OpenCV the image work. Parquet keeps a map and its labels together in one file.

## Limits {#limits}

- The README and `metadata.json` name Alu and Resin, but no data or sequence for them is in the repository.
- The source PNG tree used to build the dataset is not included.
- Sequences have very different lengths. Some have only two steps, and two steps have doubtful names: `4000000mm` for foam and `200000mm` for PLA. The rest of the set stops at 8000 mm, so leave those two out until they are checked.
- `docs/README.md` and `metadata.json` give different capture settings, so read them as descriptions, not calibration.
- There are no automated tests.

## Sources {#sources}

- [README](https://github.com/ETSim/WearSurfacesDatasets/blob/main/README.md)
- [`data/parquet/sequences.json`](https://github.com/ETSim/WearSurfacesDatasets/blob/main/data/parquet/sequences.json)
- [`alignment/align.py`](https://github.com/ETSim/WearSurfacesDatasets/blob/main/alignment/align.py)
- [`docs/serve_local.py`](https://github.com/ETSim/WearSurfacesDatasets/blob/main/docs/serve_local.py)


