# From a photo to a resin figurine with AI tools

> How I turn a photo into a small printed toy: a toy-style image first, then an AI mesh, then a resin print that costs about a dollar.

- HTML page: https://antoineboucher.info/CV/blog/posts/ai-figurines-3d-printing/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/posts/ai-figurines-3d-printing/index.md
- Published: 2026-05-22
- Updated: 2026-12-24
- Tags: 3D Printing, AI, Hunyuan3D, ComfyUI
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



I wanted to turn a photo into a figurine without learning to sculpt. A photo, a toy-style image and a resin printer are enough, as long as you do one step that sounds like a detour: turn the photo into a toy before asking for anything in 3D.

I put the process into a slide deck in June 2025, and the slides are at the end. The tools change every few months. The order of the steps has held up.

*Diagram: The whole route. The loop is at the top on purpose: starting over there takes seconds.*

## Make it a toy first

Tools that build a 3D model from a single image have to guess everything the camera did not see. Loose hair, wrinkled fabric and a busy background give them a lot of ways to guess wrong. A vinyl toy has a big head, smooth surfaces and a clear outline, so there is much less to invent.

I start with a sharp, well-lit photo, taken from the front, and ask ChatGPT's image generator for this:

> Convert this image into a toy-style plastic figure. Keep features but simplify and smoothen as if molded in plastic.

![Cartoon of two men in dark suits shaking hands, with rounded toy-like shapes on a plain yellow background](https://antoineboucher.info/CV/blog/posts/ai-figurines-3d-printing/images/toy-pair-handshake.webp "The toy version of a handshake. This is the picture the 3D tool receives.")

Asking for a "chibi" style, a plain background and a pose that can stand on its own feet helps even more. It works just as well for things that are not people.

![A brown cartoon spider with large friendly eyes and eight thick legs](https://antoineboucher.info/CV/blog/posts/ai-figurines-3d-printing/images/toy-spider.webp "Thick legs are easier to rebuild in 3D, and much easier to print.")

## Let a model guess the back

Next comes the mesh. I mostly used [Hunyuan3D 2](https://github.com/Tencent-Hunyuan/Hunyuan3D-2), which Tencent publishes with open weights. You drop the picture in, press a button, and a grey sculpture appears.

A mesh is the skin of a 3D object, made of many small flat triangles joined edge to edge. The printing software fills that skin and cuts it into layers, so a hole or a crumpled spot in it can end up in the print.

![The Hunyuan3D-2 interface: a cartoon man in a swimming ring on the left, the same figure as a grey 3D model on the right](https://antoineboucher.info/CV/blog/posts/ai-figurines-3d-printing/images/hunyuan3d-shape-settings.webp "Hunyuan3D 2, with the source image on the left and the generated shape on the right.")

I also looked at hosted services such as [Hyper3D Rodin](https://hyper3d.ai/), [Tripo](https://studio.tripo3d.ai/) and [Meshy](https://www.meshy.ai/), and at two research projects, [Sparc3D](https://lizhihao6.github.io/Sparc3D/) and [Hi3DGen](https://arxiv.org/abs/2503.22236). The second one has an idea I like: it first estimates which way every point of the surface faces, then builds the shape from that. With all of them, a clean toy image mattered more than the choice of tool.

![The two toy characters shaking hands, rotating as a 3D model](https://antoineboucher.info/CV/blog/posts/ai-figurines-3d-printing/images/slide10-settings.gif "The same handshake as a 3D model. Turn it around before printing: the back is where the guesses are.")

## The same steps on my own GPU

For several figurines, clicking through websites gets old. I built one ComfyUI graph that does both steps locally: OmniGen2 redraws the photo as a vinyl toy, then Hunyuan3D 2 turns the result into a mesh. It saves two GLB files, made with slightly different thresholds, and you keep the better one.

The threshold needs a word of explanation. Before drawing any triangle, the tool lays a fine 3D grid over the space and gives each point a score for being part of the object. The threshold is the score a point must pass to count as solid. My two files use 0.7 and 0.6. The lower one accepts more points, so the shape comes out a little fuller, and which one looks right depends on the figurine.

You can [download the workflow](https://antoineboucher.info/CV/blog/posts/ai-figurines-3d-printing/workflows/image_omnigen2_image_edit.json) and load it in ComfyUI. Put your picture in the `input` folder as `reference-photo.jpg`. With 8 to 12 GB of video memory, lower `octree_resolution` or `num_chunks`.

The first setting is how fine that grid is, 512 in my file. A lower number needs much less memory and loses small details. The second is how many points are computed at a time, so a lower number is gentler on the graphics card and slower.

The numbers explain why the first one matters so much. A grid of 512 points on each side holds about 134 million points. At 256 it holds about 17 million, an eighth, because all three directions shrink at once.

If you open the file, these are the settings worth knowing:

| Setting | In my file | What it changes |
| --- | --- | --- |
| Prompt | Full-body chibi figurine, smooth plastic, white background | The look of the toy. Start here |
| `megapixels` | 1 | The photo is scaled to about one million pixels first |
| `steps` | 45 for the picture, 40 for the shape | More steps take longer |
| `octree_resolution` | 512 | Fineness of the grid, and memory |
| `num_chunks` | 8000 | Points computed at a time |
| `threshold` | 0.7 and 0.6 | How sure the model must be before a point counts as solid |

The two files also differ in how they draw the skin. The 0.7 one uses a method called *surface net*, which smooths the steps of the grid. The 0.6 one uses the basic method, which follows the little cubes exactly, so its surface looks blocky up close.

## Islands, and other ways to waste resin

A resin printer builds the figurine upside down, one thin layer at a time. The model is tilted so that no layer changes size too suddenly, and thin supports hold everything that would otherwise hang in the air.

![A blue 3D model of a toy character lying tilted on a build plate, held by many thin supports](https://antoineboucher.info/CV/blog/posts/ai-figurines-3d-printing/images/slicer-supports.webp "Tilted and supported in the slicer. The estimate for this one: 36 ml of resin, 1 h 46 min and $1.20 on an Elegoo Saturn 4 Ultra 16K.")

The trap is called an island: a spot that starts in the middle of a layer with nothing underneath. On screen it is a small white dot. In the printer it is a bit of cured resin floating in the tank. Chins, fingers and locks of hair are the usual places.

![Left: the model cut at one layer. Right: that layer in black and white, with several small white dots away from the main shape](https://antoineboucher.info/CV/blog/posts/ai-figurines-3d-printing/images/slicer-islands.webp "One layer of the print. The isolated white dots at right are islands and need a support.")

The tilt has a price, though. The flat figurine below starts standing straight. Move the tilt to 15 degrees, then to −15, and compare.

Straight up, the whole base has to appear in the first millimetre. At 15 degrees it arrives little by little, and three more supports pay for it. The same angle on the other side costs ten extra, because the lowered arm ends up hanging flatter. Thinner layers smooth the round parts and take longer, but they never remove an island.

I scan the layers before printing, and [UVtools](https://github.com/sn4k3/UVtools) can find islands and repair them in the sliced file.

![Two grey resin figurines in suits shaking hands, held between a thumb and fingers](https://antoineboucher.info/CV/blog/posts/ai-figurines-3d-printing/images/printed-pair-in-hand.jpg "The handshake, printed.")

## What I would keep

If I had to cut the process down to one rule, it would be to spend the time on the first image. Every tool after that copies its mistakes, and a new image takes seconds while a failed print takes hours. For parts that need exact dimensions, I would go back to CAD, as I did for my [skate rack](https://antoineboucher.info/CV/blog/posts/skate-rack-cad-to-object/).

The slides show each tool's screen as it looked in June 2025.

