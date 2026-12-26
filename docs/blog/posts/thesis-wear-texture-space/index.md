# Teaching a simulated surface to remember contact

> My ÉTS master's thesis: a real-time simulation where objects show wear where they rubbed, compared with real samples worn on a bench.

- HTML page: https://antoineboucher.info/CV/blog/posts/thesis-wear-texture-space/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/posts/thesis-wear-texture-space/index.md
- Published: 2026-08-14
- Updated: 2026-12-24
- Tags: Thesis, ÉTS, Computer Graphics, Friction, GelSight
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



Drag a crate across the floor of a video game a hundred times and the floor stays perfect. A real floor would have a trail. My master's thesis at ÉTS closes part of that gap: it gives a simulated surface a memory of contact, so scratches appear where objects actually rubbed.

## The solver knows, then forgets

A physics engine works hard on every contact. It finds where two bodies touch, how fast they slide against each other, how much friction resists, and how much energy that friction burns. Then it moves the bodies and throws those numbers away before the next step.

Meanwhile the images that give the surface its look (colour, roughness and the tiny bumps stored in a normal map) never change. If the floor should look worn, an artist paints the wear by hand.

So the information exists and the picture exists. They just never meet. The thesis connects them, under the direction of Sheldon Andrews, whose earlier work with colleagues went in the opposite direction and [used a surface's appearance to drive its friction](https://doi.org/10.1145/3480138).

## Writing contact into a texture

The obvious shortcut is to follow the object and darken its path. That fails quickly. A box resting on one edge and a box lying flat can travel the same path and touch very different parts of the floor. Distance travelled says little about where the marks belong.

My method works at the scale of the contact itself. Nearby contact points are grouped into a patch, and the patch is projected onto the texture of each object. Where the two silhouettes overlap, the surfaces really touch.

![A torus above a dark plane with a ring-shaped mark behind it; three small views show the torus from above, from below, and the white ring where both overlap](https://antoineboucher.info/CV/blog/posts/thesis-wear-texture-space/images/torus-contact-mask.webp "A torus sliding on a plane. The small views at right see the contact from above and below; their intersection is the area that can wear.")

Inside that patch, the GPU rebuilds the sliding speed and the friction force for each small cell. Together they give the energy lost to friction, which is a good physical reason for a surface to wear. The result is added to maps that persist from frame to frame: distance slid, main direction, accumulated wear. The rendered material then changes with them, and the 3D mesh is never touched.

*Diagram: The numbers of a contact are gone at the next step. What friction burned stays in the maps, and the next step adds to it.*

![A ring leaving a pale trail of overlapping circles on a dark ground, with coloured lines around it](https://antoineboucher.info/CV/blog/posts/thesis-wear-texture-space/images/ring-contact-path.webp "The trail left by a ring in the simulator, with its debug lines switched on.")

The simulator is a desktop application built with Qt 6 and OpenGL.

You can try a much simpler relative of the idea here. It comes from [a public web experiment](https://antoineboucher.info/CV/blog/projects/notes/weartrailsexperiments/) of mine, not from the thesis: one square block, a flat floor, and full contact everywhere. Wear grows with pressure, friction and distance. It also grows faster when the block keeps going the same way, which is a visual choice in that experiment and not a law.

Both trails cover the same distance, and one is much deeper. Now halve the side of the block. The path has not changed, but the mark has.

## Making real scratches to compare with

A wear map can look convincing and still be wrong, so I needed real worn surfaces. The lab setup is a small abrasion bench: a sample slides back and forth against sandpaper under a known weight, then goes under a GelSight sensor, which presses a soft gel on the surface to capture its relief. Slide a bit more, scan again.

![An orange disc held in a green printed holder under a camera, above a glass plate](https://antoineboucher.info/CV/blog/posts/thesis-wear-texture-space/images/gelsight-sample-capture.jpg "The capture setup, with a printed holder under the camera.")

The result is a series of surfaces at increasing wear, for materials such as cardboard, foam, MDF, PLA and soft wood, with loads from 10 to 200 grams. They serve to calibrate the simulated patterns against measured relief. The [dataset is public](https://antoineboucher.info/CV/blog/projects/notes/wearsurfacesdatasets/), and so are the [CAD files of the bench](https://antoineboucher.info/CV/blog/projects/notes/wearmachine/). Reading and aligning the scans became a project of its own, [TrueMapData](https://antoineboucher.info/CV/blog/posts/truemapdata-height-maps/).

## What the tests showed

In the scenes I tested, the number of texture cells written by contact followed accumulated wear more closely than the distance the object travelled. The shape of the contact also changed the marks, which is exactly what a painted trail misses.

A cube or a torus on a plane runs at interactive speed. The cost climbs sharply when several groups of contacts have to be processed together, and that is the first thing I would work on next. The method is a model of appearance: it uses physical quantities to place and orient the marks, and it does not predict how much material a part will lose. It also depends on a clean UV layout, since the memory lives in the texture.

## A poster, a defence, a lot of help

The work was shown in pieces before it was a thesis. I presented it as [*Where to Wear?* at GraphQuon in Toronto](https://antoineboucher.info/CV/blog/posts/graphquon-2025-university-of-toronto/) in November 2025, then as [a poster at CAÉC 2026](https://antoineboucher.info/CV/blog/posts/caec-2026-optics-poster/), the annual congress of student researchers, where I placed second in the Optics category.

I defended the thesis on 14 August 2026, and the degree was awarded on 7 October 2026. Its title is *Couplage contact-apparence pour l'usure de surfaces microstructurées en simulation interactive*. The manuscript is not public.

![Four people standing in front of two screens showing the thesis title slide, beside an ÉTS lectern](https://antoineboucher.info/CV/blog/posts/thesis-wear-texture-space/images/thesis-title-slide-group.webp "At ÉTS, in front of the title slide.")

Thank you to Sheldon Andrews, who supervised it, and to Paul Kry, Yinchu Liu, Loïc Nassif, Nicolas Rosset, Quoc-Minh Ton-That, Alexandre Mercier-Aubin and Mélissa Katz, who gave advice and help all the way through.

