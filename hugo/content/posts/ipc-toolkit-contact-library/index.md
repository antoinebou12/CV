---
project_docs: ipc-toolkit
title: "From a broken GPU build to anisotropic friction in IPC Toolkit"
date: 2026-10-24T12:00:00-04:00
lastmod: 2026-12-24T12:00:00-05:00
description: "Five merged pull requests to a C++ contact library, from a two-line build fix in 2024 to direction-dependent friction in 2026."
translationKey: ipc-toolkit-contact-library
topic: graphics
post_kind: article
tags: [C++, Simulation, Friction, Open source]
images: ["images/direction-dependent-friction.png"]
image_alt: "Polar plot of static and kinetic friction coefficients, twice as high along the first tangent axis as along the second"
show_hero: false
---

In September 2024 I tried to build IPC Toolkit with GPU support on Windows, and it did not compile. The fix was two lines. Nineteen months later the same library merged my model for friction that depends on direction, after a review that changed how I understood the problem.

<!--more-->

[IPC Toolkit](https://github.com/ipc-sim/ipc-toolkit) is a C++ library, with Python bindings, that answers the hard questions of contact in a simulation: will these two triangles collide during this step, how strongly should they push apart, how much should friction resist? The application keeps its own solver and time loop. I came to it from my [thesis on surface wear]({{< ref "/posts/thesis-wear-texture-space/index.md" >}}), which needs a good answer to the friction question.

## Two missing lines

The GPU version of the collision check used two values, a tolerance and an iteration limit, that were never declared. [My first pull request](https://github.com/ipc-sim/ipc-toolkit/pull/123) hard-coded them. The maintainer, Zachary Ferguson, asked me to use the library's own default constants instead, and merged it the next day.

The same day I sent a fix to [Scalable CCD](https://github.com/Continuous-Collision-Detection/Scalable-CCD/pull/5), the GPU library underneath, because its Windows CUDA build was given a compiler flag it does not accept.

Hard-coded defaults are a debt, though. Someone who asked for a finer tolerance got it on the CPU and silently lost it on the GPU. In January 2026 I came back to those lines and [made the GPU path read the caller's settings](https://github.com/ipc-sim/ipc-toolkit/pull/208), with a test to prove it. That one was merged in forty minutes.

## The changes that did not land

November 2024 was more ambitious. I opened a pull request for friction coefficients that depend on the pair of materials, with build changes mixed in. It grew too wide, the library moved to version 1.4 under it, and I restarted with a narrower one on static and kinetic coefficients. That one went stale too. The maintainer had worked out the mathematics for a smooth transition between the two coefficients and shipped it in a separate pull request.

What did land that month was smaller and more useful to the next person. My research office kept moving desks, and I wanted a development environment that did not depend on one machine. So I added [a dev container](https://github.com/ipc-sim/ipc-toolkit/pull/136), with a compiler, CMake presets and formatting hooks, tested in GitHub Codespaces. I also wrote [the first draft of the documentation on adhesion](https://github.com/ipc-sim/ipc-toolkit/pull/144).

## Friction with a grain

Wood does not resist the same way along the grain and across it. Neither does brushed metal or woven cloth. The usual model gives one coefficient per contact, whatever the direction.

The technical word for friction that changes with direction is *anisotropic*. The usual kind, the same whichever way you turn, is *isotropic*.

![Two peanut-shaped curves: static friction reaches 0.8 along the horizontal axis and 0.4 along the vertical one, kinetic friction 0.6 and 0.3](images/direction-dependent-friction.png "Effective friction for every sliding direction, computed from the formula and the example values in the library's documentation. Further from the centre means more friction.")

[Pull request #210](https://github.com/ipc-sim/ipc-toolkit/pull/210) gives each contact one coefficient per tangent direction and combines them following the [matchstick model](https://doi.org/10.1111/cgf.13885) published in 2019. In C++ it looks like this:

```cpp
for (size_t i = 0; i < tangential_collisions.size(); ++i) {
    tangential_collisions[i].mu_s_aniso = Eigen::Vector2d(0.8, 0.4);
    tangential_collisions[i].mu_k_aniso = Eigen::Vector2d(0.6, 0.3);
}
```

The first pair of numbers is static friction, which holds things still. The second is kinetic friction, which slows them once they move. Press two surfaces together with 10 N and, before anything slides, they resist with up to 8 N along the first direction, 4 N along the second and about 6.3 N at 45 degrees.

Drag the arrow to see the other angles. The loss is not even: from 0 to 30 degrees friction barely moves, and from 45 to 75 it falls from 6.3 N to 4.4 N.

{{< try "friction" >}}

The recipe has two steps. The ellipse gives a length: how strong friction is in this direction. The library then lays that length straight against the motion. Friction can hold the object back more or less, but it never steers it sideways. The next section leans on that detail.

## A PDF in the review

I opened it in February 2026 and the welcome was warm. Then the review got to the mathematics. My extra terms made the gradient stop matching the friction force.

The maintainer wrote a PDF to explain why. The library derives friction from a potential, a single function whose slope gives the force. When the coefficient itself depends on the sliding direction, the force field has curl, and no potential can produce it exactly. I had not considered that case at all, and said so.

A picture helps. Think of the potential as a hilly landscape and of the force as the slope under your feet. In a landscape, any walk that returns to its starting point ends at the height where it began.

Now build one from the numbers above. Walk one step out in the direction where friction is 0.8, and you climb 0.8. Follow a quarter circle around your starting point: friction pulls straight back to the centre, never sideways, so you climb nothing. Walk one step back in along the direction where friction is 0.4, and you come down 0.4. You are where you started, and 0.4 too high. No landscape can do that.

{{< try "hill" >}}

The suggestion was to do what the library already does with normal forces: compute the direction-dependent coefficient once from the previous state, hold it fixed while the solver evaluates forces and derivatives, then refresh it. It is an approximation, and it keeps every quantity consistent. I rewrote the change that way in April.

Some of the commits on my branch are the maintainer's: simplified code, documentation, a check that the gradient really is the opposite of the force. The pull request was merged on 16 April 2026, with 53 commits, a notebook with the derivation, and more lines of tests than of library code.

{{< diagram "article-lag" "The coefficient changes between two solves and never during one, so the force and its derivatives describe the same landscape." >}}

## What I would tell someone starting

Begin with the build. A two-line fix gets you a working copy, a first review and a sense of what the maintainers care about. Keep one idea per pull request; my wide one is the one that died. And show the difficult change while it can still be rewritten. My first version of anisotropic friction ran, had tests and was wrong in a way I could not see alone.

The current version of the model works in 3D simulations only, with 2D contacts still isotropic. The [project page]({{< ref "/projects/notes/ipc-toolkit/index.md" >}}) has a map of the code.
