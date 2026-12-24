# A path tracer you can run here

> In 2023 I helped extend a C++ path tracer for a rendering course at ÉTS. This page explains what we built and lets you play with the same ideas on your own graphics card.

- HTML page: https://antoineboucher.info/CV/blog/projects/ray-tracer/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/ray-tracer/index.md
- Published: 2023-12-12
- Updated: 2026-12-24
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



## What to try

- **Data centre.** Set the ceiling lights to 0 to see what the core and the window light on their own. Then click the handrail: the lens opens and focuses there.
- **Test box.** Switch the lamp to a spotlight, choose the brick wall and move the relief slider. The wall is flat. Only the way it catches the light changes.
- **Glass and metal.** Turn the middle sphere into gold, copper or aluminium, then raise the roughness. In glass, it focuses the lamps into bright spots on the floor.
- **Four plates.** Choose "Compare random and weighted". On the left, paths find the lamps by luck. On the right, they also aim at them.
- **Bounces.** At 0 you only see what glows. At 1 you get direct light. After that, colour spreads from wall to wall.

Drag to move the camera. Pinch, scroll while holding Ctrl, or use the buttons to move closer.

## How a path tracer works

For each pixel, the program sends a ray from the camera into the scene. The ray bounces: a mirror sends it one way, glass bends it, a matte wall scatters it at random. When the path reaches a light, its colour is added to the pixel. One path is mostly noise. The average of hundreds starts to look like a photo.

*Diagram: The life of one path. The picture is the average of hundreds of these for every pixel.*

Patience has a price. To halve the noise, you need four times as many paths. Going from 100 to 400 is quick, but from 10,000 you would need 40,000 for the same improvement. Our final image of 2023, further down, took 4,096 paths per pixel and 9 h 20. That is about 15 billion paths, or 450,000 a second. The same picture with half the noise would have taken about 37 hours. That is why so much of the work goes into choosing better paths instead of more of them.

There are two ways to find a lamp. A path can bounce at random and hope to hit it, which works for large lamps and shiny metal. Or it can aim at the lamp from every point it touches, which works for small lamps and matte walls. Multiple importance sampling does both and weights each one by how likely it was to find that light. The weights change the noise, not the picture: in the test box, the average brightness of the three settings agrees within 0.1% after 500 paths per pixel.

## What the demo shares with the 2023 renderer

The demo is new code written for this page. Its scenes are lists of spheres, boxes, tubes and panels, not the original models. It uses these ideas from the course project:

- **Rough metal** with the GGX microfacet model and measured values for each metal. The stands in the data centre reflect more widely in one direction, like brushed aluminium.
- **Glowing spheres** sampled by the angle they cover, and **thin glass** that lets aimed paths through.
- **Voronoi cells** for colour and relief, **bump mapping**, **spotlights** with a soft edge, and a **lens** that can blur.
- **Finishing**: exposure, vignette, and black and white.

To keep the noise low, the demo treats metal as rougher once a path has scattered, and it limits very bright reflections from the glass in the data centre.

## What we built in 2023

The course gave us a starting ray tracer in C++. Vincent Ducros and I formed the team Genesis and extended it for the final rendering competition, whose theme was great technological advances. Our scene is a data centre with an artificial mind glowing in the middle.

![The final render: a bright room with a glowing sphere, purple cables on the walls and server racks](https://antoineboucher.info/CV/blog/projects/ray-tracer/images/final.webp)

*Final render: 2560 × 1440, 4,096 paths per pixel, up to 16 bounces, 9 h 20 on a Ryzen 7 7840HS.*

**My part:** depth of field, spot lights, procedural Voronoi textures, bump maps, loading textures on the GPU with CUDA, and post-processing.

**Vincent's part:** environment maps with importance sampling, microfacet materials, rough conductors, thin glass, and sampling spheres by solid angle.

![Test scene with mirror and glass spheres that focus light on the floor](https://antoineboucher.info/CV/blog/projects/ray-tracer/images/spheres.webp)

*Test scene for mirrors, glass and caustics.*

![Voronoi cells used as a texture](https://antoineboucher.info/CV/blog/projects/ray-tracer/images/voronoi.webp)

*Voronoi cells. The cables, floor and walls of the final scene get their pattern from them.*

![Three renders of the same surface: plain, with a normal map and with a bump map](https://antoineboucher.info/CV/blog/projects/ray-tracer/images/bump.webp)

*The same surface plain, with a normal map and with a bump map.*

## What we learned

Reading images on the GPU was about twice as fast as on the CPU in our tests, so we could use more large textures. OptiX, which would have moved the whole renderer to the GPU, did not make it: we got it installed but ran out of time and experience to connect it to the course code.

The course repositories are private because they contain assignment material. The report documents every feature, with comparison images against Mitsuba.

