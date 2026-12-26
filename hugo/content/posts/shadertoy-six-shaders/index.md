---
post_kind: article
title: "Six shaders, and the bugs that made two of them"
date: 2026-11-06T00:00:00-05:00
lastmod: 2026-12-24T12:00:00-05:00
description: "In 2024 I published six shaders on Shadertoy. Reading them again two years later, I found a spiral with no spiral in it and sun rays born from a unit mistake. Play them and edit them here."
translationKey: shadertoy-six-shaders
image_alt: "Night sea with three glowing spheres floating under a starry sky, drawn by a shader"
tags: ["GLSL", "Shadertoy", "Shaders", "Graphics", "Procedural"]
images: ["images/featured.webp"]
---

Early in 2024 I published six shaders on [Shadertoy](https://www.shadertoy.com/). I was learning, so I copied ideas, changed numbers and kept whatever looked good. Two years later I read the code again, line by line, the way I would review someone else's pull request.

Some of it did not do what I thought.

<!--more-->

Every shader below runs in this page. Press play, move the pointer over the picture, or open the code and change it.

## One small function, millions of times

A shader like these is a single function, `mainImage`. The graphics card calls it once per pixel, on every frame. It gets the pixel's position, the time and the pointer, and it returns a colour. It remembers nothing and cannot see its neighbours. Everything you see has to come out of those three inputs.

The pictures on this page are 800 by 450 pixels, so one image is 360,000 calls. At 60 images a second, that makes more than 21 million calls every second. A graphics card manages because the calls don't depend on each other and can run side by side.

## Noise that bends itself

{{< shader src="warp" title="Domain warping" id="43f3z2" >}}

The first one is my favourite, and the simplest to explain. Start with smooth random noise. Add five layers of it, each twice as fine and half as strong. That is *fractal Brownian motion*, or `fbm`, and on its own it looks like clouds.

Then, instead of drawing the noise, use it to move the point where you read the noise. Do it twice:

```glsl
vec2 q = vec2(fbm(st), fbm(st + vec2(1.0)));
vec2 r = vec2(fbm(st + q + ...), fbm(st + q + ...));
float f = fbm(st + r);
```

The clouds fold into marble. The idea and the colours come from [The Book of Shaders](https://thebookofshaders.com/13/) and from Inigo Quilez's [article on warping](https://iquilezles.org/articles/warp/).

{{< diagram "article-warp" "Only the last reading becomes a colour. The first two just decide where to look." >}}

Think of reading a map through a wavy window. The map is the same noise everywhere, but the glass sends your eye slightly to the side, by a different amount at each spot. A second pane bends the view again.

## The golden spiral with no spiral

{{< shader src="spiral" fixed="spiral-fixed" title="Golden number spiral" id="lcjSR1" >}}

I named this one "Golden number spiral". The code declares the golden angle, 137.508°, and then never uses it. The "prime" points come from a random number, and nothing tests whether a number is prime. What you see is rings, plus noise.

Press *Fixed* to see what the title promised. Point number *n* sits at angle *n* × 137.508° and at distance √*n* from the centre, like the seeds of a sunflower. The orange points are real primes. I had already written [a small paper about that spiral]({{< ref "/projects/prime-spiral" >}}) in 2017, which makes the mistake a bit more embarrassing.

The first points show the pattern. Point 1 is at 137.5°, point 2 at 275°. Point 3 would be at 412.5°, which is a full turn plus 52.5°. Because the angle never divides the circle evenly, a new point doesn't land straight behind an old one, and the square root keeps the spacing even as the disc grows.

## A grid that breaks one rule

{{< shader src="grid" fixed="grid-fixed" title="Grid line" id="43X3z2" >}}

This one has the most useful trick of the six. `fwidth(x)` tells you how much `x` changes from one pixel to the next. Divide a distance by it and you get that distance in pixels, so the lines stay one pixel wide at any zoom.

It also has a bug. `mix(a, b, t)` does not stop at `a` when `t` is negative. It keeps going past it. In the middle of each cell my `t` fell to about −10, which pushed the colours out of range and left flat, harsh squares. One `min` fixes it and the soft background comes back.

`mix` slides from one value to another. Take a background of 0.5 and a line colour of 1.0, where 0 is black and 1 is full brightness:

| `t` | Calculation | Result |
| --- | --- | --- |
| 1, on a line | 0.5 + 1 × 0.5 | 1.0, the line colour |
| 0.5, at its edge | 0.5 + 0.5 × 0.5 | 0.75, a soft blend |
| 0, just outside | 0.5 + 0 × 0.5 | 0.5, the background |
| −10, mid cell | 0.5 − 10 × 0.5 | −4.5, shown as 0 |

The last row asks for a light darker than black. The screen can't, so it shows nothing in that colour, and the slow changes of the background are lost.

## Sun rays from a unit mistake

{{< shader src="rays" fixed="rays-fixed" title="Sun ray clockwise" id="X3f3z2" >}}

Here I converted the angle to degrees, then passed it to `cos`, which expects radians. Around a circle, the cosine goes through about 57 cycles instead of one, and the threshold after it turns them into more than a hundred thin rays.

A full circle is 360 degrees, or about 6.28 radians. `cos` starts over every 6.28. Give it 360 and it starts over 360 ÷ 6.28 times, which is 57. Each cycle has two peaks that pass the threshold, and that makes about 115 rays.

The *Fixed* version uses radians everywhere and gives twelve neat rays. I prefer the mistake.

## A sea made of other people's work

{{< shader src="sea" title="Night sea with floating lights" >}}

[Sea and Stars](https://www.shadertoy.com/view/lcjXzh) was a collage of three well-known shaders: [Seascape](https://www.shadertoy.com/view/Ms2SD1) by Alexander Alekseev, [Star Nest](https://www.shadertoy.com/view/XlfGRj) by Pablo Román Andrioli and [Protean clouds](https://www.shadertoy.com/view/3l23Rh) by nimitz. My part was three spheres floating in the water. Reading it again, I found that one extra `pow` had switched off almost all the reflections, and that the highlight could never appear.

Their code has its own licences, so the version above is a new, smaller one that I can share. The sea is a sum of sine waves, each octave turned and shrunk. Each ray steps toward the water until it touches it. This time the reflections work.

## A warp you can push

{{< shader src="mouse" title="Warp that follows the pointer" >}}

[Warping Mouse](https://www.shadertoy.com/view/McjSz1) started from a Quilez shader. I had dropped a single word, `out`, from a parameter. Without it the function could not send its warp values back, so half of the palette never showed.

The version here is also new. The pointer pulls the pattern toward it, and the light comes from treating the noise as a height map: compare each point with its two neighbours and you know which way the surface leans.

## Change one number

The fastest way to understand a shader is to break it a little. Open the code under a picture, change the line below, press Run, and guess the result before you look.

| Shader | Find | Put | What happens |
| --- | --- | --- | --- |
| Domain warping | `fbm(st + r)` | `fbm(st)` | The last reading is no longer displaced. The shape is plain clouds again, and only the colours still swirl |
| Domain warping | `* 3.0;` on the first line of `mainImage` | `* 10.0;` | You step back and see more of the same noise |
| Golden spiral, fixed | `radians(137.508)` | `radians(120.0)` | 120° is a third of a turn, so every point lands behind another and the sunflower becomes three straight arms |
| Sun rays, fixed | `theta * 12.0` | `theta * 5.0` | Five rays, one per cycle of the cosine |

The third one shows why the golden angle matters. A single number separates a full disc from three lines.

## What I kept

Borrowed code fails quietly. An extra `pow` or a missing `out` does not crash anything. The picture is just a little worse, and you have no way to know unless you read it.

And read the code, not its name. One of these shaders had a title for something it never drew. Another only works because of an error. I kept both, and I did the same when I [rewrote my old CodePen demos]({{< ref "/posts/codepen-demos-antoinebou13/index.md" >}}): the first version stays online beside the new one.
