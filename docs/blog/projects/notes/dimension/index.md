# Dimension: a graphics and physics workspace in Rust

> Build a physics scene in Dimension Studio, or open one of 200 live demos. Everything runs on math, collision and physics code I wrote in Rust.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/dimension/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/dimension/index.md
- Published: 2026-10-23
- Updated: 2026-12-30
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/Dimension
- Created: 2026-02-02. Last activity: 2026-12-30
- Commits: 192. Stars: 0. License: MIT
- Languages: Rust 75%, JavaScript 17%, TypeScript 4%, HTML 2%



## Why it exists

A graphics program leans on code that most people never open: matrix libraries, renderers, physics solvers. Dimension is a place to write those pieces and see how they fit. It starts with how a matrix sits in memory and ends with a studio where boxes, water and robot arms move in one scene.

It suits a student or a Rust developer who wants to read a whole path from numbers to pixels, and change any step of it. It is a learning workspace. Established libraries do each of these jobs with more users behind them.

## Dimension Studio

Dimension now has its own editor, with a 3D space and a 2D space. You put things in a scene, press Play, and the physics code of this project moves them. You can also cut them, break them or send them along a path. It opens in a browser tab, with no account and nothing to install.

![Dimension Studio: a marble column and a pane of glass breaking on a tiled floor, with the list of objects and the physics settings on the right and a timeline below](https://antoineboucher.info/CV/blog/projects/notes/dimension/images/dimension-studio.webp "A steel ball has just gone through a pane of glass and a marble column. The red marks on the timeline show when each one broke.")

**[Open Dimension Studio](https://antoinebou12.github.io/Dimension/editor/)**

Making a scene goes like this:

1. **Add things.** Boxes, balls, water, cloth, ropes, joints or lights. You can also drop in a 3D file (glTF, OBJ, STL, USD) or a robot (URDF).
2. **Set how they behave.** Each object has a weight, a friction and a bounce, and can break when something hits it hard. The World tab changes gravity and the method that computes the motion.
3. **Press Play.** Step moves one instant forward, and Reset puts everything back at the start. The timeline records the run, so you can return to any moment and go on from there.
4. **Keep it.** Save the scene as a file, copy a link that contains all of it, or export it with its motion as glTF or USD.

*Diagram: A scene is one description. The physics reads it, and the same text becomes the file or the link.*

## Try a ramp, then open it in the Studio

Here is the smallest useful experiment: one block on one slope. Tilt it, change the grip, and see if you can guess when it lets go.

The slope pulls harder as it gets steeper, and friction can only hold back so much. The block lets go when the tangent of the tilt passes the grip. Its weight plays no part: a heavier block is pulled harder and also held harder, by the same factor.

The demo above uses the school formula. The Studio works the same ramp out step by step, with collisions. Over 121 combinations of tilt and grip, the two agreed every time on whether the block slides, and after one second their answers were never more than 12 cm apart.

## Six scenes to open

Each picture opens the real Studio with that scene ready. Press Play and watch. Change anything you like: you work on a copy, so nothing breaks.

The Studio comes with 33 scenes like these, 22 in 3D and 11 in 2D. To send one of your own to somebody, use Copy link. The whole scene is inside the link, so nothing is stored on a server.

An AI assistant can use the Studio too. The repository has a small local program, `dimension-studio-mcp`, with 16 tools to build a scene, run it, measure what happened and return a picture.

## Four toys in this page {#try-it-here}

This is my Rust code running in the page, converted to JavaScript so there is nothing to install. Pick one of the small demos: robot arms, jellies, blocks to break or a route across mountains.

The motion, the collisions and the route come from my library. The drawing, and a little damping that keeps the jellies calm, were added for this page.

## One page per algorithm

The Studio puts everything together. The [demo site](https://antoinebou12.github.io/Dimension/) takes it apart: more than 200 pages, each about one idea, with something to drag or go through step by step. These are good places to start.

Physics playground | https://antoinebou12.github.io/Dimension/demos/playground/ | Water, jelly and crates in one world
Rigid solvers | https://antoinebou12.github.io/Dimension/demos/solvers/ | Three methods hold up the same tower with a heavy box on top
Robot arms | https://antoinebou12.github.io/Dimension/demos/ik/ | Several ways to reach a target, compared on one arm
Boxes in a tree | https://antoinebou12.github.io/Dimension/demos/bvh/ | How to skip most of the collision tests
Cut and join | https://antoinebou12.github.io/Dimension/demos/csg/ | Add two shapes, or take one out of the other

## What is in the box

The repository is one Cargo workspace. Each folder is a crate, which is Rust's word for a package.

| Crate | Job |
| --- | --- |
| `editor` | Dimension Studio, in the browser |
| `exchange` | Whole scenes written and read as glTF, USD, OBJ or STL |
| `mathlib` | Dense and sparse matrices, decompositions, solvers, graphs, noise, 3D transforms |
| `algorithms` | Short classics that need no library: cloth, fluids, compression, JPEG, a small language model |
| `collision` | Boxes, spheres, capsules, rays, and trees that speed up the search |
| `physics` | Rigid bodies, soft bodies and water, with three solvers for the rigid ones and three for the soft ones |
| `geometry` | Meshes: voxels, tetrahedra, boolean operations, remeshing, smoothing |
| `kinematics` | Jointed arms and six ways to make their tip reach a target |
| `render` | 3D scenes drawn with wgpu, in a window or a web canvas |
| `parse` | Readers for OBJ, glTF, PLY, BVH, JSON and other formats |
| `network`, `neural` | Server messages (gRPC, HTTP, WebSocket) and embeddings of text or images |
| `python` | The same algorithms, called from Python |

The workspace holds about 3,100 tests. I did not run them for this page, so I make no claim about how many pass or how fast anything is.

*Diagram: The main crates. Arrows point to what a crate is built on, and mathlib is under almost everything.*

## A matrix is a list with a rule

Memory is one long line, so a table of numbers has to be unrolled. Take the matrix with rows `1 2 3` and `4 5 6`. Row by row it is stored as `1 2 3 4 5 6`. Column by column, the default in `mathlib`, it is `1 4 2 5 3 6`. Walking through neighbours in memory is fast and jumping around is slow, so this choice decides which loops run well.

## An arm that reaches

Turning joint angles into the position of a hand is easy: multiply one transform after another. The reverse question, which angles put the hand *there*, has many answers or none.

FABRIK is one way to search. Picture a chain of rods. Grab the tip and drag it to the target; each rod follows and keeps its length. The base has now moved, so drag it back home and let the rods follow again. Repeat until the tip is close enough.

The whole method rests on one small function. With the anchor at `(3, 0)`, a neighbour at `(0, 0)` and a rod of length 1, it moves the neighbour to `(2, 0)`: same direction, correct distance.

Follow one full round with two rods of length 1. The shoulder is at `(0, 0)`, the arm lies flat, and the target is `(0, 1.5)`.

| Step | Shoulder | Elbow | Hand |
| --- | --- | --- | --- |
| Start | (0, 0) | (1, 0) | (2, 0) |
| Pull from the hand | (-0.08, -0.10) | (0.55, 0.67) | (0, 1.5) |
| Pull from the shoulder | (0, 0) | (0.64, 0.77) | (-0.02, 1.52) |

After the first pull the hand is perfect and the shoulder has drifted off. After the second the shoulder is home and the hand misses by 0.03. One more round brings that down to 0.001. No angle was ever computed.

[kinematics/src/ik/fabrik.rs](https://github.com/antoinebou12/Dimension/blob/5281d0932aa99ea0d2c43e64c388b9256c75b126/kinematics/src/ik/fabrik.rs#L540-L563)

```rust
/// Place `toward` at distance `length` from `anchor` along the segment anchor→toward.
/// When the segment is degenerate (d ≈ 0), uses `fallback_dir` if provided and non-zero
/// to avoid collapsing segments; otherwise returns `anchor`.
fn place_at_length(
    anchor: &Vector3f,
    toward: &Vector3f,
    length: f32,
    fallback_dir: Option<&Vector3f>,
) -> Vector3f {
    let diff = toward - anchor;
    let d = diff.norm();
    if d > EPS {
        let scale = length / d;
        return anchor + &(scale * &diff);
    }
    if let Some(fb) = fallback_dir {
        let dn = fb.norm();
        if dn > EPS {
            let scale = length / dn;
            return anchor + &(scale * fb);
        }
    }
    anchor.clone()
}
```

- Lines 1-3: The promise: keep the direction, fix the distance, and never let a rod collapse.
- Lines 10-11: The arrow from the anchor to the point, and how long it is.
- Lines 12-15: The normal case: stretch or shrink the arrow to the rod's length.
- Lines 16-22: If both points sit on top of each other there is no direction, so reuse the one from the last round.
- Lines 23: With nothing to go on, stay on the anchor.

## A shoulder moves, the hand follows

The renderer keeps objects in a tree. Each one stores where it is relative to its parent, so moving the shoulder moves everything below without touching those numbers.

[render/src/scene/world.rs](https://github.com/antoinebou12/Dimension/blob/5281d0932aa99ea0d2c43e64c388b9256c75b126/render/src/scene/world.rs#L165-L189)

```rust
/// Returns `None` if the entity does not exist or is inactive.
#[must_use]
pub fn entity_world_matrix(&self, id: EntityId) -> Option<Matrix4f> {
    let node = self.tree.nodes.get(id.0)?;
    if !node.data.active {
        return None;
    }
    let mut path = Vec::new();
    let mut cur = id;
    loop {
        path.push(cur);
        match self.parent(cur) {
            Some(p) => cur = p,
            None => break,
        }
    }
    path.reverse();
    let mut parent = matrix4f_identity();
    for &node_id in &path {
        let node = &self.tree.nodes[node_id.0];
        let local = node.data.transform.to_model_matrix();
        parent = &parent * &local;
    }
    Some(parent)
}
```

- Lines 4-7: An object that does not exist, or is switched off, has no position.
- Lines 8-16: Climb from the object to the root, noting each step.
- Lines 17: Turn the list around so the root comes first.
- Lines 18-23: Multiply the local transforms in that order. The result places the object in the world.

## From Rust to a button you can press

**One frame of the robot arm demo**

```text
actors: You | Page script | Rust code | Graphics card
You -> Page script: Move the ball
Page script -> Rust code: New target position
Rust code -> Rust code: Solves each arm (FABRIK or other)
Rust code --> Page script: Joint positions
Page script -> Graphics card: Draws rods and ball with WebGL 2
Graphics card --> You: The new picture
== Next frame
```

The Studio and the [demo site](https://antoinebou12.github.io/Dimension/) are built from the same crates as WebAssembly, and published with GitHub Pages on each push to `main`.

*Diagram: Two ways out of the same Rust source: the repository's demo site and the demo on this page.*

## Run it yourself

You need a recent Rust (the crates ask for 1.93). The web build also needs `just`, `wasm-pack` and `wasm-bindgen-cli`. These commands come from the repository's documents.

```bash
git clone https://github.com/antoinebou12/Dimension
cd Dimension
cargo test -p mathlib
just website-build
just website-serve
```

The demo site is then a folder of static files, usually served on port 3000. Any static host works. There is also a Docker route (`just website-docker-build`, then `just website-docker-run` on port 8080) and a dev container.

## What it needs

- A browser with WebAssembly for the Studio and the demos. The Studio draws with WebGPU, or with WebGL 2 where that is missing. A few demos need WebGPU.
- A graphics card for the native `render` window.
- The network to download crates, and models if you use the downloader in the `neural` crate.
- No account or token. The `network` crate opens ports only when you start its server.


