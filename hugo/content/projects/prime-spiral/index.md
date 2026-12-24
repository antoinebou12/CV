---
title: "Prime numbers on a 3D spiral"
description: "Place every integer on a spiral in space and the primes line up along some arms and avoid others. Turn it, light up an arm and find out why."
date: 2017-04-08
lastmod: 2026-12-24
translationKey: lab-spiral
layout: lab
lab: spiral
weight: 20
facts: ["Paper, 2017", "WebGL demo, 2026"]
links:
  - { label: "Read the paper (PDF)", url: "/papers/A_3D_variant_of_Vogel_s_model_to_observe_prime_patterns_in_a_spherical_coordinate_system.pdf" }
  - { label: "Watch the original animation", url: "https://www.youtube.com/watch?v=mHnxP8Gl0_A" }
---

## How the points are placed

Vogel's model describes the seeds of a sunflower: the seed number *n* sits at a distance √n from the centre, turned by a constant angle. My paper moved that idea into spherical coordinates. The integer *n* sits at radius √n, and both of its angles equal *n*.

With one radian per step, the points form 44 curved arms. The primes fill some of them and leave others empty, and the paper noted three neighbouring lines with no primes at all.

## Why some arms are empty

Forty-four radians is almost exactly seven full turns (44 ÷ 2π = 7.003). So *n* and *n* + 44 land in nearly the same direction, and each arm holds the numbers that share one remainder when divided by 44.

"Almost" is why the arms bend. Forty-four radians goes past seven full turns by about one degree. Each step outward adds that degree, so an arm drifts slowly and needs about 355 steps to come all the way around.

The 44 comes from an old shortcut for π, the fraction 22/7. A full turn is 2π, so seven turns are close to 2 × 22 = 44. The better fraction 355/113 works the same way: 710 radians is 113 turns with almost nothing left over.

That settles the pattern. Every number on an even arm is even, so at most one of them can be prime, the number 2 itself. Every number on arms 11 and 33 is a multiple of 11, so only 11 itself is prime. Arms 10, 11 and 12 sit side by side: even, multiple of 11, even. There are the three empty lines from the paper, and arms 32, 33 and 34 do the same on the other side.

{{< diagram "arms" "Two questions about the remainder are enough to know if an arm can hold many primes." >}}

Follow arm 3 and arm 11 outward to see the difference. Each step adds 44:

| Arm | First numbers | Primes among them |
| --- | --- | --- |
| 3 | 3, 47, 91, 135, 179 | 3, 47 and 179 |
| 11 | 11, 55, 99, 143, 187 | 11 only |

An arm where primes are allowed is not full of them. On arm 3, 91 is 7 × 13 and 135 is divisible by 5.

Twenty arms remain, and the primes share them almost evenly. Move the slider and compare the counts.

## Change the angle

The golden angle, the one sunflowers use, breaks up the 44 arms. The primes themselves did not change. The first view was showing divisibility by 2 and 11, which is still a nice thing to see with your own eyes.
