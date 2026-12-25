---
image_alt: "Grid of green cubes shaped into a wave, next to code editor panes"
post_kind: article
title: "Rebuilding my 2017 CodePens without jQuery"
date: 2017-01-10T10:00:00-04:00
lastmod: 2026-12-25T12:00:00-05:00
description: "Around 2017 I learned front-end by making small pens: a blackboard, a wave of cubes, a countdown. I rebuilt six of them for this page, and most of the libraries turned out to be unnecessary."
translationKey: codepen-demos-antoinebou13
aliases:
  - /posts/codepen-blackboard-canvas-tutorial/
  - /posts/codepen-threejs-wave-tutorial/
  - /posts/tutorial-jquery-step-progress-bar/
  - /posts/tutorial-webrtc-screen-capture/
  - /posts/tutorial-custom-countdown-timer/
  - /posts/tutorial-date-range-picker-component/
  - /posts/tutorial-jquery-messenger-image-bubbles/
tags: ["CodePen", "Frontend", "JavaScript", "Canvas", "HTML"]
images: ["images/featured.jpeg"]
---

Before I had a website, I had [CodePen](https://codepen.io/antoinebou13). You type on the left, something moves on the right, and nobody asks you about deployment. Around 2016 and 2017 that is how I learned front-end, one small idea at a time.

I wanted those pens to live here too. Instead of embedding them, I wrote six of them again to see how much of the old code is still needed.

<!--more-->

## A wave of cubes

{{< pen name="wave" id="rNoqVOj" >}}

This was the ambitious one. The original used Three.js, with mouse, keyboard and even gamepad controls. A grid of cubes goes up and down with the sine of its distance from the centre.

The new one draws on a plain 2D canvas. It turns each corner with two rotations, sorts the cubes from back to front, and paints them in that order. For 484 cubes, that is enough. For a real scene I would go back to Three.js without hesitating.

A 2D canvas knows nothing about depth. It is a sheet of paper, and whatever is painted last covers the rest. So the order matters: paint a far cube after a near one and it shows through. This is known as the painter's algorithm, because a painter does the same thing, sky first and the tree on top.

{{< diagram "article-wave" "All of this happens again for each picture. The sort is what makes a flat canvas look deep." >}}

## A blackboard

{{< pen name="board" id="MLEdxr" >}}

Pick a chalk, draw, drop a picture on it, save the result. Mouse, finger and stylus used to need three sets of events. Pointer events now cover all three, and a stylus also sends its pressure.

One line of the code does something you only notice when it is missing. The board is always 1600 points wide inside, whatever its size on your screen, so the position of the pointer has to be converted:

```javascript
const at = e => {
  const r = c.getBoundingClientRect();
  return [(e.clientX - r.left) / r.width * 1600, (e.clientY - r.top) / r.height * 900];
};
```

On a phone where the board is 400 pixels wide, a finger 100 pixels from its left edge is a quarter of the way across, so the chalk goes to point 400. Without the conversion it would appear at point 100, far to the left of the finger. The saved picture also stays 1600 by 900, even when it was drawn on a small screen.

## A countdown

{{< pen name="countdown" id="xMXNyy" >}}

The first version removed one second at every tick. Browsers slow down timers in background tabs, so it drifted. This one stores the end time and computes what is left, which stays right even if the tab sleeps.

Take a five-minute countdown, and suppose the browser lets only 20 ticks through in a minute once the tab is hidden:

| Moment | Counting ticks | Reading the clock |
| --- | --- | --- |
| Start | 5:00 | 5:00 |
| After one minute in front of you | 4:00 | 4:00 |
| After one more minute, tab hidden | 3:40 | 3:00 |

The first timer is now 40 seconds late and will never catch up. The second one can miss any number of ticks. At the next one it looks at the clock and shows the right time.

Hide the tab for longer, or let fewer ticks through.

{{< try "ticks" >}}

At 60 ticks a minute the two timers never differ. That is why the first version looked right on the day it was written.

## A tiny terminal

{{< pen name="terminal" id="JxrqQx" >}}

The old pen only copied your typing into a fake prompt. Now it answers a little. Type `help`.

The answers live in an ordinary object, and the word you type is the key. That is enough for a terminal this small, with one trap:

```javascript
const r = Object.hasOwn(cmds, k) ? cmds[k] : null;
```

Every JavaScript object inherits a few names it never asked for, such as `constructor`. A plain `cmds[k]` would find that one and run it as if it were a command. `Object.hasOwn` only accepts the words I put there. Type `constructor` and the terminal says it does not know it, which is the right answer.

## Steps in a form

{{< pen name="steps" id="byVQKJ" >}}

jQuery moved the coloured line from one step to the next. CSS counters draw the numbers now, and one attribute, `aria-current`, tells both the style and a screen reader where you are.

`aria-current="step"` is a small note in the page that means *you are here*. A screen reader, the software that reads a page aloud for people who cannot see it, says it when it reaches that step.

## Showing your screen

{{< pen name="capture" id="qzQpYg" >}}

Sharing a screen used to need an extension. `getDisplayMedia` made it one call, and the browser asks you which window to show. The preview stays on your device.

## The ones I left on CodePen

- [A date range picker](https://codepen.io/antoinebou13/pen/jjzxER) with departure, return and number of nights
- [A sign-up form](https://codepen.io/antoinebou13/pen/BMdzwx), from my Bootstrap days
- [A sticky header](https://codepen.io/antoinebou13/pen/ZEENwWB) with links that jump to each section

## What changed since

All six demos fit in one script with no library. That says more about browsers than about me: they absorbed what jQuery and its plugins used to do.

What I miss is the speed of it. An idea after supper, something on screen ten minutes later. I still try to work that way, and the [longer story of how I got from there to here]({{< ref "/posts/software-engineering-journey" >}}) starts with the same habit.
