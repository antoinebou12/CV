# Filming a simulation after it has finished

> MistubaVideo replays recorded simulations through the Mitsuba 3 path tracer, and profiling it cut the time per frame from 1.3 s to 0.5 s.

- HTML page: https://antoineboucher.info/CV/blog/posts/mistubavideo-rendered-video/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/posts/mistubavideo-rendered-video/index.md
- Published: 2026-10-24
- Updated: 2026-12-29
- Tags: Mitsuba, Video, Python, Computer Graphics
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



A simulation that runs in real time looks like it runs in real time. A paper or a talk calls for the same motion with realistic light, and nobody wants to rerun the physics every time the camera moves. MistubaVideo is the tool I built for that: record once, then film as often as needed.

## From a folder of OBJ files to a recording

The first version, in March 2025, did one job. It took a folder of numbered OBJ files, one per time step, rendered each of them with [Mitsuba 3](https://www.mitsuba-renderer.org/) and joined the images into a video with FFmpeg. (The repository name has had a typo in it since that first day. It is Mitsuba.)

That works for shapes that move. It could not show the subject of [my thesis](https://antoineboucher.info/CV/blog/posts/thesis-wear-texture-space/), where the shape stays the same and the surface changes. In October 2026 I added a second renderer that reads a different kind of input. It needs one mesh per object and the position of each object at each frame. With them comes a small image that says how worn each point of the surface is. For every frame, it places the objects, mixes a clean and a worn material according to that image, and lets Mitsuba trace the light.

*Diagram: The physics runs once, at the top. Everything below the recording can be done again without it.*

The small wear image works like a dimmer switch. Where its value is low, the renderer shows the clean material. Where it is high, it shows the worn one, and in between it mixes the two. As the values rise from frame to frame, the wear appears.

![A dark object with a rough metallic finish, with soft highlights along its edges](https://antoineboucher.info/CV/blog/posts/mistubavideo-rendered-video/images/roughconductor.png "A rough metal rendered in Mitsuba. Wear is shown by blending from one material of this kind to another.")

It can also place a heat map and a chart of the covered area next to the picture. The chart counts the surface itself, including the parts the camera does not see.

## Three quality levels, one habit

Path tracing sends many random light paths through each pixel, and the image gets cleaner as you send more. That makes it easy to burn an afternoon on a video with a bad camera angle. The presets exist to avoid it.

A *sample* is one of those paths. With too few, neighbouring pixels disagree and the picture looks grainy, like a photo taken in the dark. The last preset uses 16 times as many samples per pixel as the first, on 4 times as many pixels.

Four paths are enough to see that the lamp is in the wrong place. That is what the first preset is for.

| Preset | Resolution | Samples per pixel | What I check |
| --- | --- | ---: | --- |
| `preview` | 960 × 540 | 16 | Framing and motion |
| `draft` | 1280 × 720 | 64 | The whole sequence |
| `paper` | 1920 × 1080 | 256 | The final render |

A `paper` frame traces 64 times as many samples as a `preview` frame. Rendering and encoding are also separate commands, so changing the frame rate does not mean rendering again:

```bash
mitsuba-video fixture output/demo --kind cube-throw --frames 24
mitsuba-video render output/demo -q preview --look plain --no-encode
mitsuba-video encode output/demo/render_plain --fps 40 --hold 0
```

The first line generates a small example, a cube thrown through the air, so the tool can be tried without any simulator. If a long render is interrupted, `--resume` picks up the finished frames and refuses to mix them with different settings.

![Four rendered frames of a blue cube tumbling through the air onto a grey floor](https://antoineboucher.info/CV/blog/posts/mistubavideo-rendered-video/images/cube-throw.webp "Four frames of that example, from the repository's README. The recording behind them is only a list of positions and rotations.")

![A white box and a smaller grey box in a dim room with a green wall and a red wall](https://antoineboucher.info/CV/blog/posts/mistubavideo-rendered-video/images/spotlight.png "A lighting test. Lights and cameras belong to the renderer, so they can change without touching the recording.")

## The same fall, filmed twice {#two-films}

Here is the whole idea in eight seconds. I simulated a ball and 24 dominoes once, which took 0.8 seconds. Then I filmed the recording with a camera that stays still:

<video controls muted loop playsinline preload="metadata" width="960" height="540" poster="../../projects/notes/mistubavideo/images/dominoes-fixed.webp" style="width:100%;height:auto" aria-label="A metal ball rolls into a curved row of 24 dominoes, blue to orange, and they fall one after the other">
  <source src="../../projects/notes/mistubavideo/videos/dominoes-fixed.mp4" type="video/mp4">
</video>

And I filmed it again with a camera that turns around the row:

<video controls muted loop playsinline preload="metadata" width="960" height="540" poster="../../projects/notes/mistubavideo/images/dominoes-orbit.webp" style="width:100%;height:auto" aria-label="The same fall of dominoes, filmed by a camera that turns around them">
  <source src="../../projects/notes/mistubavideo/videos/dominoes-orbit.mp4" type="video/mp4">
</video>

Every domino falls at the same instant in both, because nothing was simulated the second time. Each film took about three minutes to render, with 128 paths per pixel. The [project page](https://antoineboucher.info/CV/blog/projects/notes/mistubavideo/#one-image) follows one of these images step by step, and has a short script to film something of your own.

## The path tracer was innocent

When a path tracer is slow, the light simulation is the obvious suspect. Profiling a recording of twenty cubes on a plate said otherwise. A frame took 1.3 seconds, and only 0.19 of it was spent tracing light. The rest went into preparing textures: every frame rebuilt the full surface of the plate, even when one scratch had changed. Startup took about 25 seconds, mostly because the same images were decoded several times.

The fix was to do less. The surface is now divided into tiles and only those that changed are blended again, with a test that checks the result is identical to a full rebuild. A tile is 128 pixels wide, so a texture of 4096 by 4096 pixels has 1,024 of them. A scratch that crosses five tiles costs those five and a thin margin around each, instead of the whole 17 million pixels. Images are decoded once and shared. The same scene went to 0.50 seconds per frame, and startup to about 6 seconds.

What that means for a video of 240 frames, ten seconds at 24 frames per second:

| | Before | After |
| --- | ---: | ---: |
| Startup | about 25 s | about 6 s |
| One frame | 1.3 s | 0.50 s |
| 240 frames, startup included | about 5 min 40 s | about 2 min |

The last row is arithmetic from the two others. I did not time it separately.

## Letting go of my own format

The last big change, in November 2026, was to remove my simulator from the renderer. The code that reads my recordings moved into a plugin. The core now accepts a documented manifest, which any program can write from Python, and OpenUSD scenes, and it treats wear as one possible quantity among others. Temperature or damage work the same way.

It made the tool easier to test and gives it a chance of being useful to someone who has never heard of my thesis. The [project page](https://antoineboucher.info/CV/blog/projects/notes/mistubavideo/) has the overview, and the [repository](https://github.com/ETSim/MistubaVideo) has a notebook that starts from the cube.

