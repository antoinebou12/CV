# WearTrailsExperiments: wear trails from contact, in the browser

> Browser experiments with three.js and Ammo.js that drop objects on a floor and turn their contact, friction and sliding into wear and direction maps.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/weartrailsexperiments/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/weartrailsexperiments/index.md
- Published: 2026-11-05
- Updated: 2026-12-24
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/ETSim/WearTrailsExperiments
- Created: 2025-08-22. Last activity: 2025-10-27
- Commits: 17. Stars: 0. License: MIT
- Languages: HTML 100%



## A mark only where something touched

Push a box across a wooden floor. It leaves a mark where it touched, darker where it pushed hard and slid far. Games often paint that mark by hand. These prototypes try to compute it from the contact.

They explore, in JavaScript, an idea from my master's research: write contact information into a texture, the image wrapped on a surface, only where contact happens. The repository is for graphics researchers and curious developers who want to try this without building a native simulator. You open a page, drop a shape, and watch the floor remember it.

It belongs to a set of four repositories about surfaces wearing under sliding objects. [WearMachine](https://antoineboucher.info/CV/blog/projects/notes/wearmachine/) wears real samples, [WearSurfacesDatasets](https://antoineboucher.info/CV/blog/projects/notes/wearsurfacesdatasets/) stores their scans, and [WearBlender](https://antoineboucher.info/CV/blog/projects/notes/wearblender/) imitates the look by hand. Nothing here is calibrated against those scans.

## What you can play with

- Drop a cube, a soft cube, a sphere, a ring puck, a cylinder puck, a cone or your own GLB model.
- Change gravity, friction, restitution (bounciness), speed and force.
- Pick how the contact patch is boxed: an axis-aligned box, a box turned to the patch with principal component analysis, a tightest rectangle found with rotating calipers, an eight-sided KDOP-8, or a hybrid.
- Watch eight small views: the top, bottom and overlap masks, tangential velocity, traction, accumulated and local sliding distance, and local wear.
- Load a ground model with material variants and let wear blend between them.
- Export stamps and wear maps as PNG.

## One frame of the simulation

**From a falling object to a mark on the floor**

```text
actors: Physics | Contacts | Small views | Wear map
Physics -> Contacts: Object touches the floor
Contacts -> Contacts: Collects the contact points
Contacts -> Contacts: Fits a box around them
Contacts -> Small views: Renders the patch from above and below
Small views -> Wear map: Pixels present in both views
Wear map -> Wear map: Adds wear from friction and sliding
Wear map -> Wear map: Updates the sliding direction
Wear map -> Wear map: Repaints the floor texture
```

A "picture in picture" view is a second camera drawn in a small corner. Here those views do real work: a pixel counts as contact when it appears both seen from above and from below.

*Diagram: The wear map is computed in JavaScript arrays and painted on a 2048 by 2048 canvas over the floor.*

## The wear rule

The idea is old and simple: wear grows with how hard something presses, how much friction there is, and how far it slides.

[docs/js/main-clean-complete.js](https://github.com/ETSim/WearTrailsExperiments/blob/065ad38507733d951f35359059dd7d33c809c5b6/docs/js/main-clean-complete.js#L674-L693)

```javascript
// Get friction coefficient from physics simulation
const mu = window.bodyManager ? window.bodyManager.friction : 0.5;

// No wear if no friction
if (mu <= 0) {
  continue;
}

// Calculate tangential traction (shear stress): τ = μ × σ_n
const tangential_traction = mu * pressure;

// Calculate energy dissipation (power per unit area)
const energyDissipation = tangential_traction * velMag;

// Sliding distance = velocity × time
const slidingDistance = velMag * dt;

// Base wear rate = K × traction × sliding distance
// Wear ∝ Force × Distance = (μ × σ_n) × (v × δt)
const wearRate = this.K * tangential_traction * slidingDistance;
```

- Lines 1-2: Reads the friction you set with the slider.
- Lines 4-7: With no friction, this pixel records nothing. The slider starts at zero.
- Lines 9-10: Traction is friction times pressure: the sideways drag on each bit of floor.
- Lines 12-13: Power lost to friction. The next lines do not use this value.
- Lines 15-16: Speed times the time since the last stamp gives the distance slid.
- Lines 18-20: The new wear: a constant `K`, the drag and the distance.

Pressure here is an estimate. The code takes mass times gravity, adds a bonus when the object is falling, and divides by the contact area. It does not ask the physics engine for the real contact forces.

## Scratches that keep going the same way

A second rule makes repeated sliding in one direction wear faster than random rubbing.

[docs/js/main-clean-complete.js](https://github.com/ETSim/WearTrailsExperiments/blob/065ad38507733d951f35359059dd7d33c809c5b6/docs/js/main-clean-complete.js#L715-L746)

```javascript
// Get stored direction
const storedDirX = this.flowDirX[canvasIdx];
const storedDirZ = this.flowDirZ[canvasIdx];
const storedMag = Math.sqrt(storedDirX * storedDirX + storedDirZ * storedDirZ);

let directionMultiplier = 1.0;

// Calculate cosine similarity if we have an existing direction
if (storedMag > 0.01) {
  const storedDirX_norm = storedDirX / storedMag;
  const storedDirZ_norm = storedDirZ / storedMag;

  // Cosine similarity: dot product of normalized vectors
  const cosineSimilarity = normDirX * storedDirX_norm + normDirZ * storedDirZ_norm;

  if (cosineSimilarity >= this.cosineSimilarityThreshold) {
    // Consistent direction → reinforce wear (1.0 to 3.0x multiplier)
    directionMultiplier = 1.0 + this.directionSaturation[canvasIdx] * 2.0;

    // Increase saturation for next time
    this.directionSaturation[canvasIdx] = Math.min(1.0,
      this.directionSaturation[canvasIdx] + this.saturationGrowthRate
    );
  } else {
    // Direction changed → reset saturation
    this.directionSaturation[canvasIdx] = this.minSaturation;
  }
}

// Apply direction multiplier and bilinear weight to wear
const finalWearRate = wearRate * directionMultiplier * weight;
this.wearAccumulation[canvasIdx] += finalWearRate;
```

- Lines 1-4: Each pixel of floor remembers the direction things last slid across it.
- Lines 9-11: Shrinks that memory to length one.
- Lines 14: Compares old and new directions. A result of 1 means the same way, 0 means a right angle.
- Lines 16-23: Close enough (0.7 or more): wear is multiplied, up to 3 times, and the "habit" grows by a small step.
- Lines 24-26: A new direction wipes the habit.
- Lines 30-32: Adds the result, shared between neighbouring pixels by `weight`.

This multiplier is a visual choice in the code, not a measured law of tribology, the study of friction and wear.

It has a consequence that is easy to miss: a return trip counts as a new direction. Rub back and forth and the habit is wiped at each turn. The two trails below cover the same distance with the same block. Drag the block to make your own, or change its mass and size first.

Halve the side of the block and the cut gets deeper, because the same mass presses on a quarter of the area. What you will not find is a slider for the material. The rule has no hardness: the constant `K` is 0.15 for every floor, wood or steel.

## Run it

The pages use ES modules, so a browser will not load them straight from disk. These commands come from the README in `docs/`; I did not run them for this page.

```bash
cd docs
python -m http.server 8000
# open http://localhost:8000
```

Click **Start**, then raise the **friction** slider above zero, or no wear appears. **Pause**, **Step Frame** and **Apply Angular Impulse** help you follow one contact. **Export Wear Map** and **Save Stamps** save PNG files.

## What it needs and where it lives

| Need | Why |
| --- | --- |
| A browser with WebGL | Draws the scene and the small views |
| A local web server | ES modules |
| Internet access | three.js and Ammo.js come from the jsDelivr CDN |
| Some memory | Several 2048 by 2048 arrays and canvases |

There is no account, no server code and no build step. To try a new ground, load your own GLB file from the page.

## Finding your way in the code

- `docs/index.html` is the application and its control panel.
- `docs/js/main-clean-complete.js` is the entry file. It also contains the wear classes the page really uses.
- `docs/js/bodies/`, `bounding-box/` and `pip/` hold the shapes, the box fitting and the small views.
- Some files in `docs/js/managers/`, such as `flow-accumulation-manager.js`, hold an earlier version of the same ideas. The page does not load them.
- `experiments/` has nine single-file prototypes: contact masks, paint trails, slip vector fields, layered paint and wear simulations.

## Limits {#limits}

- These are research prototypes. The wear values are a visual heuristic, not a calibrated model.
- Frame timing matters: the stamp runs on the browser's clock, and very fast spins make the page skip contact updates.
- `docs/README.md` describes an older layout with six small views, and the root README is one sentence.
- Ammo.js is loaded from a moving branch (`@HEAD` or `@main`) in several pages, so behaviour can change without a commit.
- The application uses three.js 0.158 while most experiments use 0.160.
- There are no tests.

## Sources {#sources}

- [README](https://github.com/ETSim/WearTrailsExperiments/blob/main/README.md)
- [`docs/README.md`](https://github.com/ETSim/WearTrailsExperiments/blob/main/docs/README.md)
- [`docs/js/main-clean-complete.js`](https://github.com/ETSim/WearTrailsExperiments/blob/main/docs/js/main-clean-complete.js)
- [`docs/js/managers/ground-variant-manager.js`](https://github.com/ETSim/WearTrailsExperiments/blob/main/docs/js/managers/ground-variant-manager.js)


