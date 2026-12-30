---
project_docs: dimension
post_kind: article
title: "Dimension, a graphics stack in Rust built from the matrix up"
date: 2026-10-23T10:00:00-04:00
lastmod: 2026-12-30T12:00:00-05:00
description: "My Rust workspace for learning graphics from the ground up: a math library, a wgpu renderer, physics and kinematics that run in the browser."
translationKey: dimension-rust-math-rendering
topic: graphics
tags: ["Rust", "Graphics", "Linear algebra", "wgpu"]
images: ["images/kinematics-demo.webp"]
image_alt: "Two chains of spheres on a dark background, blue on the left reaching for an orange cube, green on the right"
show_hero: false
---

Graphics code leans on linear algebra libraries that most of us trust without looking inside. Dimension is where I look inside. It is a Rust workspace that starts with how a matrix is stored in memory and ends with a robot arm you can drag around in a browser tab, using the same code all the way.

<!--more-->

## It started as a math library

The first commit is from 2 February 2026, and for a few days there was only `mathlib`: vectors, matrices and ways to store them. A dense matrix keeps every number. A sparse one keeps the few that are not zero, by row or by column, and that choice decides which operations will be fast long before anything appears on screen.

Some arithmetic shows why. Take a table of 1,000 rows and 1,000 columns where only 3,000 cells are not zero. Dense storage writes down a million numbers, almost all of them zeros. Storing it by row keeps the 3,000 values, the column of each one, and where each row begins, for about 7,000 numbers in all. Reading a whole row is then quick. Reading a whole column means searching through every row, and storage by column exists for that case.

Then came the classic decompositions (LU, Cholesky, SVD), root finding, numerical integration, noise, and the 4×4 transforms that graphics depends on. Established libraries do all of this. Writing them here means every step can be opened and followed.

## Giving the numbers something to draw

Within two weeks the workspace had other crates. `render` draws with [wgpu](https://wgpu.rs/), which speaks to the graphics card through Vulkan, Metal, DirectX or WebGPU depending on where it runs. It uses `mathlib` for everything on the CPU side: camera, projection, and the position of each object relative to its parent.

That parent relationship is a tree. Move a shoulder and the elbow, the wrist and the hand follow, because each one stores its position relative to the joint above it. The same tree type from `mathlib` serves two crates: `render` uses it for scenes, and `kinematics` uses it for arms.

![Blue spheres linked by a line, the last ones near an orange cube, and a second chain of green spheres](images/kinematics-demo.webp "The kinematics demo in a browser. The blue chain bends to reach the orange target; a menu switches between solvers.")

Kinematics is where the math pays off visibly. Going from joint angles to the position of a hand is multiplication. Going from the position you want back to the joint angles is a problem with many answers, or none. I implemented several solvers to compare how they behave. FABRIK drags the chain back and forth until it fits, and others follow derivatives.

Two rods of length 1, joined at an elbow and with the shoulder at `(0, 0)`, are enough to see it. Point the first one up and the second one right, and the hand is at `(1, 1)`. There is one answer, found by adding. Now start from the hand. Which pose reaches `(1, 1)`? Up then right works, and so does right then up. For a target at `(3, 0)` there is no pose at all, because two rods of length 1 never reach that far.

{{< diagram "article-fabrik" "FABRIK repeats two pulls, one from each end, until the hand is close enough to the target." >}}

The loop also stops after a set number of rounds. If the target is out of reach, the solver stretches the chain straight toward it, which is as close as it can get.

These arms run the real Rust code, converted to JavaScript. Drag the ball away from them, then change the way of reaching.

{{< demo "dimension" >}}

The `physics` crate follows the same idea with particles, rigid bodies and soft bodies. It began with a single position-based solver called XPBD. Others have joined it since, so that they can be compared on the same scene.

*Position-based* means that the solver lets things move first and repairs the result after. Say two particles are tied by a rod of length 1, and after gravity had its way they are 1.2 apart. The error is 0.2, so the solver pulls them together by 0.2 in total. The lighter one moves more: if it weighs 1 and the other weighs 3, it travels 0.15 and its partner 0.05.

Do this for every rod, every contact and every joint, several times per frame, and a pile of loose points starts to behave like an object.

## The browser as a test bench

Because Rust compiles to WebAssembly, each demo is also a static web page, rebuilt from the repository. Anyone with a link can try the current state of the code. You can start them here.

*WebAssembly* is a compact format for programs that every recent browser can run, whatever language they were written in. The page downloads the compiled code and runs it on your own computer, so there is nothing to install.

{{< demos note="The 3D demos need a browser with WebGPU." >}}
Render | https://antoinebou12.github.io/Dimension/render/ | A cube, a tetrahedron and a cylinder, with a transform gizmo and object picking.
Kinematics | https://antoinebou12.github.io/Dimension/kinematics/ | Two arms solved with inverse kinematics. Right-drag to move the target.
Geometry | https://antoinebou12.github.io/Dimension/geometry/ | Mesh demos from the geometry crate.
Mathlib | https://antoinebou12.github.io/Dimension/mathlib/ | Linear algebra, graphs, optimisation, noise, transforms and camera maths.
Embeddings | https://antoinebou12.github.io/Dimension/mathlib/recommendation/ | Text embeddings reduced to 3D with PCA. Click a point to see similar documents.
{{< /demos >}}

The [physics demo](https://antoinebou12.github.io/Dimension/physics/), where you can drop spheres, boxes and a block of jelly, opens better in its own tab.

Keeping the platform code apart from the scene and the math is what makes this possible. The same scene opens in a native window or a web canvas, and only a thin layer knows which.

## From separate demos to one studio

Each of those pages shows one idea. In December 2026 they got a common place: [Dimension Studio](https://antoinebou12.github.io/Dimension/editor/), an editor where boxes, water, soft shapes and a robot arm share one scene. You add objects, change their friction or the solver, press Play, and send the result to someone as a link.

The [project page]({{< ref "/projects/notes/dimension/index.md" >}}#dimension-studio) explains how it works, with a small ramp to tilt and six scenes that open in the Studio.

## What I would do next

The code has benchmarks and an optional path that runs matrix work on the GPU, but I have not published numbers, so I make no promise about speed. That is the next step: fixed input sizes, named hardware, and a comparison with an established crate such as nalgebra.

Dimension is exploratory code, a workshop for building small versions of big things. Its physics crate shares a subject with [my research on contact and wear]({{< ref "/posts/thesis-wear-texture-space/index.md" >}}), at a size that fits in a browser tab. The [project page]({{< ref "/projects/notes/dimension/index.md" >}}) walks through the code, and the [source is on GitHub](https://github.com/antoinebou12/Dimension).
