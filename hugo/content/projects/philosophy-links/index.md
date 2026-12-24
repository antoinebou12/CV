---
title: "Is peace closer to Philosophy than war?"
description: "Click the first link of a Wikipedia article, again and again, and you almost always land on Philosophy. In 2017 we asked whether violent topics take a different path than peaceful ones."
date: 2017-04-08
lastmod: 2026-12-24
translationKey: lab-philosophy
layout: lab
lab: philosophy
weight: 10
facts: ["Paper, April 2017", "With Dino Ronco", "Python crawler"]
links:
  - { label: "Read the paper (PDF)", url: "/papers/Algorithmic_Study_of_the_Relation_of_Peaceful_and_Violent_Subjects_to_Philosophy_Using_Wikipedia_and_a_Python_Crawler.pdf" }
---

## What we did

Dino Ronco and I wrote a Python crawler that opened an article, followed its first link, and kept going until it reached Philosophy or walked in a circle. We ran it on 40 articles, 20 violent and 20 peaceful, on the English and French Wikipedias.

{{< diagram "crawler" "The crawler stops for one of two reasons: it arrived, or it is going in circles." >}}

Each article gives one number. War took 8 clicks on English Wikipedia, Peace took 10 and Nihonga, a style of Japanese painting, took 24.

The paper's averages were 13.7 clicks for the violent articles and 15.3 for the peaceful ones. Adding up its own tables again gives 15.1 for the peaceful group, which is the number this page uses.

## What it shows, and what it does not

On English Wikipedia the peaceful articles sit a little farther away. French Wikipedia shows a similar gap, 10.3 clicks against 11.4, and three articles that never arrive. Then use the shuffle: random labels produce a gap this large about four times out of ten, so 40 articles are not enough to say that violence is closer to philosophy.

The four numbers behind each group already hint at it. These are the clicks on English Wikipedia:

| Group | Average | Middle value | Closest | Farthest |
| --- | --- | --- | --- | --- |
| 20 violent articles | 13.7 | 13 | 4 | 25 |
| 20 peaceful articles | 15.1 | 15.5 | 5 | 24 |

The averages are 1.4 clicks apart, while inside each group the articles are spread over about 20 clicks. The two groups mostly cover the same ground.

Here is what the shuffle does. Imagine the 40 numbers written on cards, with a "peaceful" or "violent" sticker on each. Peel off all the stickers, mix them, and put them back at random. The new groups mean nothing, yet their averages still differ a little by pure luck. Do it a thousand times and you know how big a gap luck alone can make. Here luck does as well as our labels about 40% of the time. Researchers usually ask for less than 5% before they take a gap seriously.

That is the part I would add if I wrote the paper today. A difference between two averages is where the question starts.

Two more limits. We chose the 40 articles by hand, and one of them, Genocide, appears twice in the tables with two different counts. Wikipedia also changes every day, so these paths belong to 2017.

## Try it by hand

Open any Wikipedia article and click the first link of the main text, skipping links in parentheses or italics. Count your clicks until you reach Philosophy.
