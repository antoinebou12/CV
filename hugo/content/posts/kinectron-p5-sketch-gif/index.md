---
post_kind: article
title: "Detecting claps and raised hands with a Kinect in p5.js"
date: 2024-03-15T10:00:00-04:00
lastmod: 2026-12-24T12:00:00-05:00
description: "A creative-coding sketch that reads a Kinect v2 skeleton in the browser, reacts to six gestures, and got two of them wrong in useful ways."
translationKey: kinectron-p5-sketch-gif
topic: maker
tags:
  - Kinect
  - p5.js
  - JavaScript
  - Creative Coding
images:
  - images/kinectron-gestures.gif
image_alt: "A skeleton made of grey dots on black, with the detected gesture written in red at the top"
show_hero: false
---

For a creative-coding class I wanted a sketch you could control by standing in front of it: clap and fireworks go off, raise a hand and bubbles float up. A Kinect v2 sees the body, a small server called Kinectron sends the skeleton to the browser, and p5.js draws it. The drawing was quick. Deciding when two hands count as a clap took longer, and one of my six gestures never worked at all.

<!--more-->

![A skeleton of grey dots moving its arms while the detected gestures appear in red at the top](./images/kinectron-gestures.gif "A recorded skeleton replayed through the sketch, exported from the browser.")

## Twenty-five dots

[Kinectron](https://kinectron.github.io/) runs on the computer the sensor is plugged into and broadcasts its data over the local network. In the browser, my sketch connects to that machine and asks for tracked bodies. For each one it receives 25 joints, from the base of the spine to the thumbs, many times per second.

Every joint has a position between 0 and 1 across the image, so drawing the skeleton is one dot per joint, multiplied by the size of the canvas. It also means every distance in the gesture code is a fraction of the picture. A clap at 0.05 is 5% of the frame, whether you stand close or far, which already hints at a problem: from the back of the room, your hands look closer together than they are.

Hands 20 cm apart at four metres cover the same part of the picture as hands 10 cm apart at two metres. One way around it is to compare the gap with something that shrinks at the same rate, such as the width of your own shoulders.

Take someone with shoulders 40 cm apart who holds their hands 10 cm apart. Suppose the picture covers 2.8 m at two metres from the sensor, and twice that at four metres:

| Distance from the sensor | Hands, as a share of the picture | Shoulders | Hands ÷ shoulders |
| --- | --- | --- | --- |
| 2 m | 0.036, a clap under my rule | 0.143 | 0.25 |
| 4 m | 0.018, a clap | 0.071 | 0.25 |
| 1 m | 0.071, not a clap | 0.286 | 0.25 |

The same gesture passes or fails depending on where you stand. The last column does not move, so a rule such as "less than a third of the shoulders" would mean the same thing everywhere in the room.

## Six gestures, looked up by name

Each gesture is a function that takes the body and answers yes or no. Clapping means both hands are less than 0.05 apart. Both hands raised means they are above the head. Rather than a long chain of conditions, the sketch builds the function name from the label it will display:

```javascript
gestures.forEach(gesture => {
  let fn = `is${gesture.replace(/\s/g, '')}`;   // "Hand Up" -> isHandUp
  if (typeof window[fn] === 'function' && window[fn](body)) {
    detected.push(gesture);
  }
});
```

Adding a gesture meant writing one function and adding one word to a list, and I reused that trick in later assignments. It only works because these are plain functions in a classic script, where the browser attaches them to `window`. In a modern module I would write an ordinary lookup table.

## The clap that fired twice too often

A clap has to happen once. A sensor sees it for several frames in a row, so I kept a flag to remember that a clap was in progress:

```javascript
if (distance < 0.05 && !isClapped) {
  isClapped = true;
  triggerFireworks(x, y);
  // a timer clears the flag one second later
} else {
  isClapped = false;
}
```

The `else` undoes the whole idea. On the next frame the hands are still together, but the flag is set, so the condition is false and the code resets the flag. One frame later the clap counts again. Holding your hands together set off fireworks every second frame. The fix is to leave the flag alone and let the timer clear it.

Here are five frames in a row with the hands held together. "Up" means the flag remembers a clap:

| Frame | Flag before | My code | With the fix |
| --- | --- | --- | --- |
| 1 | Down | Fireworks, flag up | Fireworks, flag up |
| 2 | Up | Nothing, flag down | Nothing |
| 3 | Down | Fireworks, flag up | Nothing |
| 4 | Up | Nothing, flag down | Nothing |
| 5 | Down | Fireworks, flag up | Nothing |

The "flag before" column is for my code. With the fix, the flag stays up from frame 1 until the timer runs out. Hands held together for three seconds would still count about once a second. To count them once, the flag should also wait until the hands come apart.

That version needs no timer at all. It has not been tried with a sensor:

```javascript
if (distance < 0.05 && !isClapped) {
  isClapped = true;
  triggerFireworks(x, y);
} else if (distance > 0.08) {
  isClapped = false;
}
```

The two limits differ on purpose. A sensor trembles, and hands held at exactly 0.05 would read 0.049, 0.051, 0.049. With a single limit, each wobble would count as a new clap. Here the hands must really open before the next one counts. A thermostat works the same way, so that a furnace doesn't switch on and off every few seconds.

I had also wired the clap to something real. The sketch sent a request to a small Node server, which used the [tuyapi](https://github.com/codetheweb/tuyapi) library to switch a smart device on or off. That part behaved, because each new clap cancelled the previous timer and only the last one sent the request.

## Two rules that were wrong

The OK sign compared the thumb with the index finger. The Kinect v2 has no index finger. It reports the hand, the thumb and the tip of the hand, and my check asked for a joint that did not exist, got nothing, and politely returned false every time. The closest thing the sensor offers is the hand tip.

Hand Up and Hand Down were wrong in the other direction. Each one looks at either hand, so with one arm up and one down, both are true. You can see the same kind of overlap in the recording, where a single pose is labelled clapping, hand up and hands crossed at once. None of those is false. The sketch has no idea which one you meant, and it would need an order of priority to choose.

"Up" was also more generous than it sounds. My code compares the hand with the joint at the base of the spine, so a hand on your belly counts as raised. That leaves no resting position: a hand is either above that point or below it. The recording lasts 300 frames, and every one of them has a label.

Here are the same rules on a skeleton you can move. Drag the hands and look for a pose with no gesture, then remove a dot from the data to see what survives.

{{< try "skeleton" >}}

Losing one hand silences all six gestures, because my functions read its position without checking that it is there. Only the OK sign checked. The sensor has its own answer to this: when it cannot see a joint, it [works out a position from the joints around it](https://learn.microsoft.com/en-us/previous-versions/windows/kinect/dn758896%28v=ieb.10%29) and marks it as inferred. My sketch never reads that mark, so it trusts a guess as much as a hand it can see.

## A skeleton you can replay

Testing gestures alone is tiring: you change a number, walk to the sensor, clap, walk back. So the sketch has a second mode that reads a recorded skeleton from a JSON file and plays it in a loop, one frame at a time, through exactly the same functions. Two buttons stop and restart it, and a third calls p5.js's [`saveGif`](https://p5js.org/reference/p5/saveGif/), which records the canvas for a few seconds and downloads the file. The animation above came out of that button. The [whole sketch](https://github.com/antoinebou12/kinect-experiment/blob/main/gesture/sketch.js) is on GitHub.

{{< diagram "article-sources" "The gesture functions receive the same kind of body in both modes, so what I fix on the recording is fixed for the live sensor too." >}}

If I picked this up again I would begin with the recording and mark by hand where the real claps are. Then a threshold like 0.05 could be tested instead of felt. The sketch is from the same part of my life as my [CodePen demos]({{< ref "/posts/codepen-demos-antoinebou13/index.md" >}}): small, a bit fragile, and fun to stand in front of.
