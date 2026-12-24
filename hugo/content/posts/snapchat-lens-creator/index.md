---
post_kind: article
title: "My Snapchat lenses have been played 14 million times"
date: 2023-02-16T12:00:00-05:00
lastmod: 2026-12-24T12:00:00-05:00
description: "I made 42 Snapchat lenses between 2017 and 2020, for fun and for Fiverr clients. They kept being played long after I stopped."
translationKey: snapchat-lens-creator
topic: maker
tags:
  - Snapchat
  - Lens Studio
  - AR
  - Side Project
images:
  - images/lens-insights-february-2023.png
image_alt: "Snapchat Lens Insights in February 2023: 6.21 million plays, 12.11 million views and a row of top lenses including Face Ghosting and BIG SMILE"
show_hero: false
---

I made my last Snapchat lens in 2020. When I looked at the statistics in February 2023, my lenses had been played 6.21 million times. In October 2026 the same page said 14.07 million. It started in 2017 as something to do for fun, and turned into 42 lenses, a small business on Fiverr, a tool that other creators picked up and a phone call from Snapchat.

<!--more-->

![Snapchat Lens Insights in February 2023 with total plays, a daily chart and the most played lenses](./images/lens-insights-february-2023.png "The Lens Insights page in February 2023. The faces are mine.")

## Numbers that kept moving

A play means somebody opened the lens. A view means somebody saw the result, often in a friend's snap, which is why there are more views than plays.

| All-time total | February 2023 | October 2026 |
| --- | --- | --- |
| Plays | 6.21 million | 14.07 million |
| Views | 12.11 million | 20.48 million |
| Shares | 616,400 | 712,900 |
| Favourites | 6,893 | 10,250 |

A few lenses carry most of it. In 2023, [Go Crazy Facetime](https://lens.snap.com/experience/5f5c0865-026f-4453-af59-b7cd592ebece) alone had about 2.93 million plays, Face Ghosting 1.24 million and [BIG SMILE](https://lens.snap.com/experience/fa538826-5448-4420-9390-b775b823eb5c) 520,000. Those three make 4.69 million, about three quarters of the total, and the other 39 lenses share the rest.

I cannot fully explain the growth since. The chart in the screenshot shows a couple of hundred plays on an ordinary day, which does not add up to nearly eight million in under four years. Some lenses may have come back in bursts, or Snapchat may count differently now.

The arithmetic is short. From mid-February 2023 to October 2026 there are about 1,330 days. At 200 plays a day, that makes 266,000. The real increase is 7.86 million, or close to 5,900 a day on average, about thirty times more.

The table hides a second change. Up to 2023 there were almost two views for each play. Since then the lenses gained 7.86 million plays and 8.37 million views, so nearly one for one. People may be sending the result to fewer friends, or, again, the counting may have changed.

## One face, one idea

The lenses that did well are easy to describe. BIG SMILE stretches your smile too far. [Old School Paint](https://lens.snap.com/experience/880efb0b-515a-4fc6-b160-5d88fc7965d0) puts your face in the window of a 1990s drawing program. [Half Life Face](https://lens.snap.com/experience/37a9a4d6-9e42-4476-af95-1327e472cf3a) and [Scared Hamster](https://lens.snap.com/experience/b32900f3-428d-45cc-bada-0a7515ce2e68) are what they sound like, and [ETS HELMET](https://lens.snap.com/experience/2ef5605f-dd55-4b48-b279-b8e22ff61263) was one for my engineering school. The links open the lenses in a browser if you allow the camera.

I built them in Lens Studio, Snapchat's free editor, which handles the face tracking. That left me with the idea, the drawing and the timing. I also sold the same work on Fiverr and made lenses for clients.

Face tracking means that the program finds the eyes, the nose and the mouth in each camera image, many times a second. When you turn your head, the drawing turns with it, and the person making the lens doesn't have to write that part.

Not all of them made it. Some were turned down in Snapchat's review and some by the client. I treated a refusal as practice for the next one.

{{< diagram "article-path" "Most of the steps are about the idea and the drawing. The script only comes in when something has to move." >}}

## The script other creators used

Animated effects in Lens Studio are built from a sequence of PNG images with a transparent background. My source was usually a video or a GIF, sometimes shot on a green screen, and cutting that into frames by hand is slow work.

In February 2019 I wrote a Python script to do it: give it a video, and it removes the green and writes one transparent PNG per frame. I put it on GitHub as [GreenScreenVideotoAlphaPNGs]({{< ref "/projects/notes/greenscreenvideotoalphapngs/index.md" >}}), and other people making lenses started using it.

A three-second clip at 30 frames per second is 90 pictures, so 90 times cutting carefully around the subject. Each PNG that comes out also stores how transparent every pixel is. Where the green was, the camera view shows through, and a dancing dog filmed in front of a sheet ends up dancing on your head.

Here is the same calculation on a drawing. The shirt is white, and on this green the usual settings turn it into a ghost. Try to fix it with the second slider.

{{< try "greenscreen" >}}

## A call from Snapchat

At some point Snapchat phoned to ask what I thought of Lens Studio, as part of collecting feedback from people who used it. I had started making lenses for fun, and here was the company asking how its own tool could be better.

When I first wrote about this in 2023, I was looking at Meta Spark as the next place to try. Meta has since [closed that platform](https://spark.meta.com/blog/meta-spark-announcement/) to outside creators, along with the effects people had made on it. A later experiment used a [Kinect and p5.js]({{< ref "/posts/kinectron-p5-sketch-gif/index.md" >}}) to follow the whole body, for a class. The Snapchat lenses are still running, six years after the last one.
