# Two years of GraphQuon, from the website to the podium

> I helped host GraphQuon 2024 at ÉTS and rebuilt its website, then presented Where to Wear? in Toronto in 2025. Slides included.

- HTML page: https://antoineboucher.info/CV/blog/posts/graphquon-2025-university-of-toronto/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/posts/graphquon-2025-university-of-toronto/index.md
- Published: 2025-11-15
- Updated: 2026-12-25
- Tags: Conference, GraphQuon, Computer Graphics, ÉTS
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



GraphQuon is a workshop where computer graphics labs from Quebec and Ontario show each other work in progress before the SIGGRAPH deadline. In November 2024 I was on the hosting side in Montréal, looking after the website. A year later I was in Toronto, presenting.

## Montréal, 2024: hosting, one schedule at a time

The 2024 edition ran on 9 and 10 November at ÉTS. My part was the event website, on GitHub Pages. I rewrote it in web components, moved the whole programme into one JSON file so that a late change meant editing data instead of markup, and gave it a 3D background, fitting for a graphics crowd.

JSON is a plain text format for lists of facts. One line of the programme looks like this in [the file](https://github.com/GRAPHQUON/graphquon.github.io/blob/main/2024/schedule.json):

```json
{ "time": "09:00 - 09:20", "name": "Opening" }
```

The page reads the file and draws the schedule from it. If the opening moves by ten minutes, somebody edits the time between the quotes. Nobody has to find the right spot in the layout, or risk breaking it the night before.

Try it on a small programme. Move the whole day, then see what one missing comma does.

The file trades one risk for another. Nobody can break the layout any more, but a typo can empty the page, so the habit to keep is opening the page once after every edit.

Five of my pull requests were merged into [the site's repository](https://github.com/GRAPHQUON/graphquon.github.io/pulls?q=is%3Apr+author%3Aantoinebou12+is%3Amerged). Their dates tell the story of any event site: the rewrite in October, the new schedule on 2 November, sponsors on the 5th, and a small fix for phones the evening before the doors opened. The last one, on the 19th, added the awards to the schedule. The [2024 site](https://graphquon.github.io/2024/) is still online.

![The ÉTS auditorium between sessions: orange floor, rows of white chairs, a stage and a lit lectern](https://antoineboucher.info/CV/blog/posts/graphquon-2025-university-of-toronto/images/ets-auditorium-2024.webp "The ÉTS auditorium during GraphQuon 2024.")

Between sessions I talked with Masha Shugrina from NVIDIA, one of the two keynote speakers, about [Diffusion Texture Painting](https://research.nvidia.com/labs/toronto-ai/DiffusionTexturePainting/): a brush that paints on a 3D object with a diffusion model and blends one material into the next. My own research was about how a texture should change over time, so it was the right conversation to walk into.

## Toronto, 2025: Where to Wear?

The next edition was at the [University of Toronto](https://www.dgp.toronto.edu/graphquon/) on 15 and 16 November 2025. I presented *Where to Wear?*, prepared with my supervisor, Sheldon Andrews.

![Title slide: Where to Wear?, Antoine Boucher, Sheldon Andrews, ÉTS, beside a close-up of a scratched surface](https://antoineboucher.info/CV/blog/posts/graphquon-2025-university-of-toronto/images/where-to-wear-title.webp "The opening slide.")

I opened with things people have at home. The scratches in a mixing bowl go around in circles. Those in a lasagna pan run in lines. The second slide says it in one sentence: every surface has a biography written by frictional contact.

![The inside of a pale mixing bowl covered in fine circular scratches](https://antoineboucher.info/CV/blog/posts/graphquon-2025-university-of-toronto/images/mixing-bowl-scratches.jpg "The mixing bowl from the slides. Its scratches follow the stirring.")

Then came the question for a room of graphics people: can a simulation write that biography by itself, while it runs? The talk walks through the steps. When two bodies touch, compare their hardness, and only the softer one wears. Find the exact zone of contact. Work out how fast it slides and how hard friction pulls. Add the result to the texture.

A texture here is the image wrapped around a 3D object, like paper around a gift. Writing in it changes how the object looks and leaves its shape alone.

*Diagram: The same questions are asked for each of the two bodies, while the simulation runs.*

The bowl and the pan fit this list. A spoon slides around, so the marks curve. A knife slides straight, so they run in lines. The marks record where the contact was and which way it moved.

![A grey cube with dark, directional scratch marks concentrated in the middle of each face](https://antoineboucher.info/CV/blog/posts/graphquon-2025-university-of-toronto/images/worn-cube-render.webp "A worn cube, from the closing slide.")

## The question that came back

GraphQuon exists for feedback, and what I heard was about proof. How would we validate this kind of wear on real things, garments for example, instead of only in simulation?

The slides had the start of an answer: a GelSight sensor, a bench that rubs samples against an abrasive, and an atlas of wear states to interpolate between.

A GelSight sensor is a soft, coated pad with lights and a camera behind it. Press it on a surface and the pad takes the shape of every scratch, so the camera photographs the relief and the colour of the material no longer gets in the way. That makes a fair comparison possible: rub a real sample a known number of times, press the sensor on it, then ask the simulation for the same rubbing and put the two pictures side by side.

The question deserved more room, and it got it. Measured samples are a full part of [the thesis I defended the following summer](https://antoineboucher.info/CV/blog/posts/thesis-wear-texture-space/).

![Two people in winter coats in a downtown Toronto lot at night, with the CN Tower lit in red behind them](https://antoineboucher.info/CV/blog/posts/graphquon-2025-university-of-toronto/images/toronto-cn-tower-night.webp "Downtown Toronto, November 2025.")

## The slides

The deck has 28 slides and keeps its original videos, which explains the weight.

