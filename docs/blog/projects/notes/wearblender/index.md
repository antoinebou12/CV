# WearBlender: Blender scenes that fake wear

> Small Blender files that show artists and students how worn edges, scratches and rotated normal maps are built with shader and geometry nodes.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/wearblender/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/wearblender/index.md
- Published: 2026-11-05
- Updated: 2026-12-25
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/ETSim/WearBlender
- Created: 2025-07-25. Last activity: 2025-09-18
- Commits: 19. Stars: 0. License: MIT
- Languages: 



## Wear without physics

Look closely at a prop in a game. The corners are chipped and the metal is scratched, yet the object never touched anything. An artist told the material where to look old.

These scenes show how, one idea per file, for learning and teaching. They are the artist's side of a question I also study with simulation: how to show a surface that has been worn. In the other three repositories of that theme, [WearMachine](https://antoineboucher.info/CV/blog/projects/notes/wearmachine/) wears real samples, [WearSurfacesDatasets](https://antoineboucher.info/CV/blog/projects/notes/wearsurfacesdatasets/) stores their scans and [WearTrailsExperiments](https://antoineboucher.info/CV/blog/projects/notes/weartrailsexperiments/) computes contact in a browser. Here nothing is computed from contact: the look is designed.

A shader is the small program that decides the colour of each point of a surface. In Blender you build it by wiring boxes called nodes. A **mask** is a black and white picture that says where an effect goes, like painter's tape.

## Which file does what

I read the node graphs stored in the files to write this table.

| File | What is inside |
| --- | --- |
| `Edge wear.blend` | A worn-edge mask from Bevel and Geometry nodes, shaped by a colour ramp; an image varies the bevel radius |
| `Scratched.blend` | Procedural scratches from Voronoi and Noise textures, sent to a Bump node, on a subdivided mesh |
| `NormalRotation.blend` | A normal map whose vectors are turned with Vector Rotate |
| `WeightPainting.blend` | Geometry nodes pass a named attribute to the material, which mixes several shaders with it |
| `flowmap.blend` | A flow image shifts the coordinates used to read a texture |
| `flowmap_vector field.blend` | Geometry nodes scatter small objects and turn each one along the flow image |
| `SurfaceCameraProjection.blend` | A second camera projects an image onto a surface, with a UV Project modifier and rigid bodies |
| `Sliding_cube.blend` | Image-based materials with normal maps |
| `Wrapping project.blend` | A Shrinkwrap modifier and a displacement map |

## How the worn edge is found

An edge is where the surface turns quickly. The Bevel node computes the direction the surface would face if the edge were rounded. The Geometry node gives the true direction. On a flat face they agree. Near an edge they differ, and that difference is the mask.

*Diagram: The mask comes from comparing two surface directions. No one paints the edges.*

The comparison is a dot product, a single number that is 1 when two directions agree and smaller as they separate. A colour ramp then turns that number into a colour.

Take the edge of a box. Right on it, the rounded direction sits halfway between two faces, 45 degrees from each. The dot product is 0.71, so the difference from 1 is 0.29. The ramp in the file starts at 0.05 and is fully white at 0.318, which makes the edge about 90% white.

![Three black blocks with white edges: uneven edges, then thin even edges, then wide even edges](https://antoineboucher.info/CV/blog/projects/notes/wearblender/images/edge-mask.webp "Left, the material as the file wires it. Centre, the plain difference from 1. Right, the same with the white stop moved from 0.318 to 0.1.")

These blocks were rendered for this page in Blender 5.0.1, with a fixed bevel radius of 0.18. Look at the left one: its edges are not equally bright. In the file, the number does not go straight to the ramp. It passes through a Mix node together with the bevelled direction, so an edge also gets lighter or darker depending on which way it faces. If you want every edge to wear the same, compute 1 minus the dot product with a Math node and plug that into the ramp.

Turn the edge yourself and watch the mask. This is the plain version of the calculation, the one in the centre block.

Below about 36 degrees the edge stays black, because the difference never reaches 0.05. A wider rounding spreads the mark but does not make it brighter. Only the angle and the white stop do that.

## From opening a file to seeing the effect

**Studying one scene**

```text
actors: You | Blender | Node graph | Object
You -> Blender: Opens `Edge wear.blend`
Blender -> Node graph: Loads the material
Node graph -> Object: Computes a colour for each point
Object --> You: Shows the worn edges
You -> Node graph: Moves a stop of the colour ramp
Node graph -> Object: Computes the colours again
Object --> You: The worn band grows or shrinks
You -> Node graph: Copies nodes into your own material
```

## What the README promises

[README.md](https://github.com/ETSim/WearBlender/blob/422ce0f0c2cf80045564859171ee26773ea4469f/README.md#L9-L22)

```markdown
- **Edge Wear in Shaders**:
Based on popular tutorials, shows how to simulate worn edges using curvature and masks.

- **Scratches on Surfaces**:
Realistic micro-scratches using procedural textures and shader tricks.

- **Rotating Normal Maps**:
Demonstrates how to animate or rotate normal maps in shaders for dynamic surface details.

- **Dynamic Paint**:
Interactive wear and marks using Blender’s dynamic paint system.

- **Geometry Nodes – Proximity Wear**:
Use object proximity to drive shader or geometry-based wear effects.
```

- Lines 1-2: Matches `Edge wear.blend`.
- Lines 4-5: Matches `Scratched.blend`.
- Lines 7-8: Matches `NormalRotation.blend`, where a number feeds the angle of a Vector Rotate node.
- Lines 10-11: I found no Dynamic Paint modifier in any of the files.
- Lines 13-14: I found no proximity node either. The geometry node files use named attributes and instances.

So two of the five themes are announced but do not seem to be in the files yet. The table above lists what each file really contains.

## Open the scenes

Nothing needs to be built. The README says the scenes were tested in Blender 4.5 LTS. These commands are not ones I ran for this page.

```bash
git clone https://github.com/ETSim/WearBlender
blender "WearBlender/Edge wear.blend"
```

Then switch to the Shader Editor or the Geometry Nodes editor and follow the wires from right to left, starting at the output. Changing one value and watching the object is the fastest way to learn what a node does.

## What it needs

| Need | Note |
| --- | --- |
| Blender 4.4 or newer | The files were saved by Blender 4.4 and 4.5 |
| A graphics card that handles the viewport | The scenes are small; the largest file is under 2 MB |
| Nothing else | No add-on, account or network |

A `.blend` file can contain Python scripts. Keep Blender's automatic script execution off for files you did not make, including these.

## Limits {#limits}

- These are looks, not physical wear models. Nothing wears because something touched it.
- The repository has no rendered previews and no written guide for each node graph.
- The roughness image that varies the bevel in `Edge wear.blend` is not in the repository. Pick any grey image of your own, or unplug it and type a radius.
- The README does not say which file covers which theme.
- The files are binary, so a change between versions cannot be read line by line on GitHub.

## Sources {#sources}

- [README](https://github.com/ETSim/WearBlender/blob/main/README.md)
- [`Edge wear.blend`](https://github.com/ETSim/WearBlender/blob/main/Edge%20wear.blend)
- [`Scratched.blend`](https://github.com/ETSim/WearBlender/blob/main/Scratched.blend)
- [`WeightPainting.blend`](https://github.com/ETSim/WearBlender/blob/main/WeightPainting.blend)


