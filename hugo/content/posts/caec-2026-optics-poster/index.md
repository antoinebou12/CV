---
title: "Second place in Optics, with a poster about scratches"
date: 2026-03-30T14:30:00-04:00
lastmod: 2026-12-26T12:00:00-05:00
description: "My poster on real-time surface wear placed second in Optics at CAÉC 2026, the ÉTS student research congress. Move a lamp to see why scratches fit there."
translationKey: caec-2026-optics-poster
topic: graphics
post_kind: conference
tags:
  - Conference
  - CAÉC
  - ÉTS
  - Computer Graphics
  - Optics
images:
  - images/scratches-two-lamps.webp
image_alt: "The same grey surface twice: almost plain under a lamp overhead, covered in clear scratches under a low lamp"
image_caption: "The same scratches twice. On the left the lamp is overhead, on the right it is low and to the side. Drawn with the demo below."
---

On 30 March 2026 I stood beside a poster about scratches at CAÉC, the annual congress of student researchers at ÉTS. It placed second in the Optics category. My research is in computer graphics, so the category deserves an explanation, and it turns out to be a good one.

<!--more-->

## One hour beside a board

ÉTS graduate students have had [this congress](https://caec.etsmtl.ca/) since 2017. You can present in French or in English, in one of three ways, and [the day](https://caec.etsmtl.ca/programme-2024/) gives each its own slot.

| Format | When | What it asks for |
|---|---|---|
| 10-minute talk | 9:15 to 10:30 | Engineering detail, then questions |
| 3-minute talk | 10:30 to 11:30 | One idea that anybody can follow |
| Poster | 14:30 to 15:30 | Pictures, and an hour of conversation |

Mine was a poster. In a talk, the speaker decides the order. At a poster, people start with whichever picture caught their eye, and the first question can be about the last result.

![Two people talking in front of a research poster on a stand, beside tall windows](images/poster-session.webp "At my poster, on the right with the can in my hand.")

## What the poster was about

Slide a box across the floor of a simulation all day and the floor stays perfect. The poster showed a way to change that while the simulation runs: contact leaves marks in the texture, the image wrapped around a 3D object. Measurements of surfaces that were really rubbed feed the result.

{{< diagram "article-two-sides" "Two surfaces wear in parallel, one on a bench and one in the simulation. The comparison is what makes the marks more than decoration." >}}

The method itself, with its own demo, is in [the article about my thesis]({{< ref "/posts/thesis-wear-texture-space/index.md" >}}).

## Why a scratch belongs to optics

A scratch in a grey floor is still grey. Nothing was painted there. What you notice is a small groove with two walls that send light in different directions.

Put a lamp straight above and both walls receive nearly the same light, so the groove hides. Lower the lamp to one side and one wall brightens while the other darkens. It is the reason people tilt a phone to look for scratches on its screen.

Try it. Lower the lamp, walk it around, then replace the grooves with paint.

{{< try "raking" >}}

Paint is the easy way to fake wear in a game, and the demo shows what gives it away: painted marks look the same from everywhere. Real ones come and go as the light moves. A simulation that wants believable wear has to change how the surface answers light, and not only its colour.

The sensor behind the measurements uses the same effect. A GelSight presses a soft coated gel onto the surface, lights it from several sides, and [works out the relief from the shading](https://doi.org/10.3390/s17122762). The bench in the diagram reads scratches with light too.

## A prize of its own

Posters had several prizes that day: best poster, the public's choice, one for health technologies, and one for optics. The optics prize was sponsored by a chapter of Optica, the society formerly called OSA. The [congress gallery](https://caec.etsmtl.ca/galerie/) shows the ceremony, which Leyla Agosti Cagalli Burri hosted.

I placed second in that category, with a computer graphics project. The two fields share more than it seems: one studies how light behaves, and the other spends its time imitating it.

## What we talked about

The conversations went well past scratches. We talked about sorting code commits automatically, about training one model with the help of another, and about optics, of course.

With Samuel Lefebvre, the subject was virtual reality, and what makes a virtual world easier to believe in. Wear is one small answer. In a place that people are supposed to have lived in, something should look used.

The same research had been [a talk in Toronto]({{< ref "/posts/graphquon-2025-university-of-toronto/index.md" >}}) four months earlier, and it became a finished thesis in August.
