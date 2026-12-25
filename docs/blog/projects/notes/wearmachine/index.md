# WearMachine: a bench that wears samples in a measured way

> CAD files, Arduino code and a wiring guide for a small rig that rubs samples on sandpaper so their wear can be scanned and measured.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/wearmachine/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/wearmachine/index.md
- Published: 2026-11-05
- Updated: 2026-12-25
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/ETSim/WearMachine
- Created: 2025-02-24. Last activity: 2026-12-10
- Commits: 26. Stars: 0. License: MIT
- Languages: C++ 100%



## Why build a machine to scratch things

Rub ten samples on sandpaper by hand and you get ten different results. Your arm never presses or moves the same way twice. To measure wear, the pressure, the speed and the distance have to be the same each time.

This bench does that. A stepper motor drags a weighted carriage back and forth over sandpaper. At set distances you take the sample out and scan its surface with a GelSight sensor, which records the relief. The result is a sequence of height and normal maps of the same patch as it wears down. These measurements support my master's research on wear.

![The rig: a shiny cylindrical mass on a green holder, in a narrow carriage that spans two wooden rails over a sheet of brown sandpaper](https://antoineboucher.info/CV/blog/projects/notes/wearmachine/images/rig-photo.webp "The assembled rig. The mass presses the carriage on the sandpaper, the rails keep it straight.")

It is for anyone who wants to rebuild or adapt the rig: to study wear or friction, or to check a simulation against something real.

## Four repositories, one question

How does a surface change when something slides on it? I look at it from four sides.

*Diagram: The solid arrow is data that exists. The dotted arrows are comparisons of approach, not a software link.*

- WearMachine, this page, makes the wear happen on real samples.
- [WearSurfacesDatasets](https://antoineboucher.info/CV/blog/projects/notes/wearsurfacesdatasets/) stores the scans and shows them in a browser.
- [WearTrailsExperiments](https://antoineboucher.info/CV/blog/projects/notes/weartrailsexperiments/) computes where contact and wear go, on a virtual floor.
- [WearBlender](https://antoineboucher.info/CV/blog/projects/notes/wearblender/) shows how artists imitate wear without computing it.

## What is in the repository

| Folder | Contents |
| --- | --- |
| `Print/` | STL files for 3D printing |
| `Raw/` | STEP solids you can edit |
| `Drawing/` | DXF outlines for CNC or laser cutting, and an SVG mold template |
| `Picture/` | PNG drawing sheets and `Assembly.png` |
| `firmware/` | the Arduino program, and the first test sketch |
| `docs/` | a setup guide in French (LaTeX and PDF), a wiring diagram and photos |

The GelSight station itself is a commercial product and is not something you build from these files.

## A test from start to finish

**One distance step**

```text
actors: You | Arduino | Motor | GelSight
You -> GelSight: Scans the clean sample (the reference)
== sample and weight go on the carriage
You -> Arduino: `run 150`
Arduino -> Arduino: Turns distance into round trips
Arduino -> Motor: Sends one pulse per step, out and back
Motor --> Arduino: (no feedback, pulses are counted)
Arduino --> You: Prints `done` with distance and time
You -> GelSight: Scans the sample again
You -> You: Notes the total distance, repeats
```

At the end, all the scans of one sample are aligned to the first one, so a given pixel is the same spot on the surface from start to finish. The dataset goes up to 8000 mm of sliding.

## What the wear looks like

![A grey square sample with long pale horizontal scratches, dense along the top and bottom edges, and a chipped corner](https://antoineboucher.info/CV/blog/projects/notes/wearmachine/images/worn-sample.webp "A sample after sliding. The scratches all run the way the carriage moved, and the edges took more of them than the middle.")

![Four coloured relief maps of the same patch: the first shows fine random texture, the next three show horizontal ridges appearing across the middle](https://antoineboucher.info/CV/blog/projects/notes/wearmachine/images/normals-scans.webp "The same patch at the 1st, 3rd, 5th and 8th scan, left to right and top to bottom.")

These four pictures are normal maps. Each colour says which way that tiny bit of surface faces, so a flat area is even and a scratch shows as a bright and a dark line side by side. In the first scan you see only the original texture. By the third, lines cross the middle in the sliding direction. By the eighth they form a wide band, while the relief outside it is still the one from the first scan. That is why the scans must line up: without it, you could not tell a new scratch from a shifted old one.

The push is gentler than the marks suggest. A 100 g mass weighs about 1 N, and the dataset samples are 50 by 40 mm. Spread over that area, it is roughly 490 Pa, the pressure at the bottom of a glass with 5 cm of water in it. The distance does the work: 8000 mm is 40 round trips of a 100 mm stroke.

## How the motion is wired

*Diagram: The Arduino only sends two signals. The motor power comes from a separate supply through the driver.*

The motor turns a T8 lead screw, the kind of threaded rod found in 3D printers. One turn moves the carriage by the screw's lead. With 2000 driver pulses per turn and an 8 mm lead, that is 250 pulses per millimetre. At 10 mm/s the Arduino sends one pulse every 400 microseconds, and 150 mm takes 15 seconds.

## Sliding exactly the distance you asked for

The motor goes out and comes back, so distance is counted on every pass. A request is rarely a whole number of round trips. The program does the full ones, then one shorter trip for the rest, and ends where it started.

[firmware/wear_machine/wear_machine.ino](https://github.com/ETSim/WearMachine/blob/48a70c97abe50d7ba0ca7b3af2b32a137de8df81/firmware/wear_machine/wear_machine.ino#L85-L106)

```cpp
void runTest(float distanceMm) {
  printStatus(distanceMm);
  Serial.println(F("running, type any key to stop"));
  unsigned long start = millis();
  unsigned long trips = fullTrips(distanceMm);
  float rest = restMm(distanceMm) / 2.0;
  float slid = 0;
  for (unsigned long t = 0; t <= trips; t++) {
    float len = (t < trips) ? strokeMm : rest;
    if (len <= 0) break;
    for (int dir = 0; dir < 2; dir++) {
      if (!movePass(dir == 0, len)) {
        while (Serial.available()) Serial.read();
        Serial.print(F("stopped after about ")); Serial.print(slid); Serial.println(F(" mm"));
        return;
      }
      slid += len;
    }
  }
  Serial.print(F("done: ")); Serial.print(slid);
  Serial.print(F(" mm in ")); Serial.print((millis() - start) / 1000.0); Serial.println(F(" s"));
}
```

- Lines 2-3: Prints what the run will do before anything moves, so a typing mistake is visible.
- Lines 5: The number of complete out-and-back trips.
- Lines 6: What is left is split in two, half out and half back.
- Lines 8: One extra turn of the loop handles that shorter trip.
- Lines 10: If nothing is left over, the loop stops here.
- Lines 11-17: One pass each way. Typing any character stops the motor and reports the distance of the finished passes.
- Lines 20-21: Reports the distance and the real elapsed time.

With a 100 mm stroke, `run 450` gives two full trips (400 mm) and a last one of 25 mm each way.

The distance is only as good as the two numbers at the top of the file. Ask for a distance, then change the setting on the motor driver without telling the program.

The Arduino counts pulses and never sees the carriage, so it cannot notice. That is why the first run should be checked with a ruler: ask for one pass, measure it, and correct `PULSES_PER_REV` or `LEAD_MM`.

## 3D view of the parts {#model}

The viewer loads the repository's STL files, converted to one GLB file for the browser. Drag to orbit, scroll or pinch to zoom. Rail parts are blue, weight holders orange, GelSight sample holders green. The parts lie flat side by side, not assembled. The T8 nut is left out: it is a part you buy, and its STL alone weighs 6.7 MB.

Sizes are the STL bounding boxes in millimetres.

| Part | Size | Count | What it does |
| --- | --- | --- | --- |
| `Rail` | 400 × 20 × 6 | 2 | Long sides of the frame |
| `Rail_Holder` | 298.5 × 60 × 6 | 2 | C-shaped ends that hold the rails |
| `Pusher` | 268.5 × 15 × 6 | 2 | The crossbars of the carriage |
| `Rail_Ski` | 58 × 9.8 × 6 | 4 | Sliders where the carriage meets the rails |
| `Seperator` | 43 × 6 × 3.8 | 4 | Split the carriage into five weight slots |
| `Holder Berring` | 30 × 25.5 × 25 | 1 | Bearing holder |
| `nema17bracket_v2` | 80 × 68 × 48 | 1 | Motor mount |
| `Weight Holder 10g` to `200g` | 40.5 × 40.5 × 4 | 1 each | Plates that centre a calibration mass |
| `Weight Holder 500g`, `1000g` | 50 × 50 × 4, 60 × 60 × 9 | optional | Plates for heavier masses |
| `30mm` and `40mm Sample Holder` | 40 × 40 × 10, 50 × 50 × 10 | 1 each | Hold a sample under the sensor |
| `Benchtop Holder Square` | 128 × 60 × 20 | 1 | Square pocket with a curved lip |

## Drawings {#drawings}

These views are cropped from the drawing sheets in `Picture/`.

![Isometric drawing of the assembled frame: two rails, a crossbar with five sample holes of increasing size, and rounded corner tabs](https://antoineboucher.info/CV/blog/projects/notes/wearmachine/images/assembly-iso.png "`Picture/Assembly.png`: the two rails, the carriage with five openings and the corner tabs. Dated March 2025, scale 1:8.")

![Top view of the assembled frame with the crossbar and its five holes](https://antoineboucher.info/CV/blog/projects/notes/wearmachine/images/assembly-top.png "Top view of the same assembly.")

![Isometric drawing of the square benchtop holder with its pocket and curved lip](https://antoineboucher.info/CV/blog/projects/notes/wearmachine/images/benchtop-holder-iso.png "`Benchtop Holder Square`: the pocket and the curved lip at the open end.")

![Isometric drawing of the 1000 g weight holder, a square plate with a round recess](https://antoineboucher.info/CV/blog/projects/notes/wearmachine/images/weight-holder-1000g-iso.png "`Weight Holder 1000g`: a 60 mm square plate with a round recess for the mass.")

![Isometric drawing of the bearing holder block](https://antoineboucher.info/CV/blog/projects/notes/wearmachine/images/holder-berring-iso.png "`Holder Berring`: the bearing holder.")

## Build and run it {#installation}

These steps come from the README; I did not run them for this page.

1. Cut the flat frame and carriage parts from a 6 mm sheet (MDF or plywood) with the DXF files. The rails are longer than most printer beds.
2. Print the small parts in PLA from `Print/`.
3. Assemble the frame, wire the Arduino and driver as above, and upload `wear_machine.ino` with the Arduino IDE.
4. Set `PULSES_PER_REV` and `LEAD_MM` at the top of the file to match your driver and screw.
5. Open the Serial Monitor at 115200 baud with "Newline" line ending:

```text
stroke 100     length of one pass, mm
speed 10       speed, mm/s
status 150     show steps, round trips and time for 150 mm
run 150        slide 150 mm
```

## What you need, and what to watch

| Need | For |
| --- | --- |
| Arduino board, USB cable | Running the program |
| STEP/DIR driver, NEMA 17 motor, separate power supply | Motion |
| T8 screw and nut, linear bearing | Moving the carriage |
| Sandpaper P40 to P240, calibration masses | The wear itself |
| GelSight Benchtop station and its GSCapture software | Scanning |

Set the driver current to suit your motor, and take the supply voltage from the datasheets. Keep fingers away from the carriage. The program reads no limit switch: it trusts the pulse count, so check by hand that the whole stroke is free before a run.

## Limits {#limits}

- The motor runs open loop. A stalled or skipped step is not detected.
- Stopping a run leaves the carriage where it is.
- Force and motion logging used a Motive tracking system, a strain gauge and a National Instruments DAQ. That code and its mounting details are not in the repository.
- The setup guide is in French.
- `Base` exists only as a DXF, and the drawing sheets leave the material and tolerance fields empty.

## Sources {#sources}

- [README](https://github.com/ETSim/WearMachine/blob/main/README.md)
- [`firmware/wear_machine/wear_machine.ino`](https://github.com/ETSim/WearMachine/blob/main/firmware/wear_machine/wear_machine.ino)
- [`docs/setup-guide.pdf`](https://github.com/ETSim/WearMachine/blob/main/docs/setup-guide.pdf)
- [`Picture/Assembly.png`](https://github.com/ETSim/WearMachine/blob/main/Picture/Assembly.png)


