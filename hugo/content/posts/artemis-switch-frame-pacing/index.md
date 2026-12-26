---
post_kind: article
title: "Where a streamed frame waits on a Nintendo Switch"
date: 2026-10-20T10:00:00-04:00
lastmod: 2026-12-24T12:00:00-05:00
description: "Following a video frame from my PC to a Nintendo Switch, the pacing bug I wrote myself, and what a 400x240 New 3DS screen makes you give up."
translationKey: artemis-switch-frame-pacing
topic: maker
project_docs: artemis-switch
aliases:
  - /posts/handheld-streaming-homebrew/
  - /posts/sm64coopdx-switch-new3ds-port/
tags:
  - Nintendo Switch
  - Nintendo 3DS
  - C++
  - Graphics
  - Homebrew
images:
  - images/artemis-performance.png
image_alt: "Artemis-Switch performance panel showing 12.0 Mbps, receive 1.07 ms, decode 1.02 ms and render 15.54 ms"
show_hero: false
---

On August 10, 2026, two days after I forked Moonlight-Switch, I was streaming my PC to a Nintendo Switch and opened the performance panel. Receiving a frame took 1.07 ms and decoding it 1.02 ms. Rendering took 15.54 ms, nearly all of the 16.7 ms a frame lasts at 60 frames per second. The panel could not say where a frame had been waiting, so I followed one from the network to the screen, and later tried the same trip on a much smaller console.

<!--more-->

![Artemis-Switch performance panel: bitrate 12.0 Mbps, full Wi-Fi signal, receive 1.07 ms, decode 1.02 ms, render 15.54 ms](./images/artemis-performance.png "The panel on August 10, 2026, in the middle of a stream.")

## What was already there

Most of the machine is not mine. [Moonlight-Switch](https://github.com/XITRIX/Moonlight-Switch), by XITRIX, already had the interface, the Moonlight streaming protocol, hardware video decoding and a renderer. The PC end is Sunshine or Apollo, which capture the desktop and send it as compressed video.

My first contribution was a small one to that project. In March 2026 it no longer compiled with the current Switch toolchain. [Pull request #286](https://github.com/XITRIX/Moonlight-Switch/pull/286) fixed it in four files: arithmetic on untyped pointers, a deprecated FFmpeg call, and an `#elif` with no condition that should have been an `#else`. It was merged two days later.

[Artemis-Switch]({{< ref "/projects/notes/artemis-switch/index.md" >}}), my fork, started in August. It adds scaling and sharpening for the Switch screen, saved stream profiles and a menu that opens over the stream to send keyboard shortcuts to the PC. It had 46 stars on GitHub as of December 2026.

![Artemis-Switch quick menu listing keyboard, window shortcuts, host shortcuts, server commands and mouse](./images/artemis-quick-menu.png "The menu over the stream: moving a window on the PC without leaving the couch.")

## Four timestamps per frame

A decoded frame does not go straight to the screen. It enters a short queue, and the renderer picks one when it is ready to draw. The panel measured both sides of that queue and nothing inside it.

Why have a queue at all? Wi-Fi delivers frames unevenly, while the screen wants one at a steady beat. A short wait hides the difference, and it is also a delay between your thumb and the picture. Deciding how long to hold each frame is called frame pacing. If the Wi-Fi itself is the weak part, [measuring it room by room]({{< ref "/posts/home-wifi-audit-with-claude/index.md" >}}) comes first.

You can feel the trade below. Raise the planned wait until the orange marks are gone, then look at how old the picture has become. Raise it slowly: for a while nothing changes, because a wait only counts once it reaches the next beat of the screen.

{{< try "pacing" >}}

Two days after that screenshot I merged a telemetry change that marks each frame four times: when its data has arrived, when it is decoded, when it is picked, and when it is drawn. The time between decoded and picked is the wait I could not see before. The panel now shows it next to the others, with the total from arrival to drawing. That total covers the Switch only. The PC's encoding, the trip over Wi-Fi and the screen itself come on top.

{{< diagram "article-stamps" "The four marks and the time between them. The wait in the queue is the part nobody could see before." >}}

The same change rebuilt the low-latency mode around two rules. Show only the newest frame, and hold it until a deadline computed from how long drawing has recently taken.

## The newest frame that never arrived

Each rule was sensible. Together, in the order I had written them, they could freeze the picture.

The code first threw away everything but the newest frame, then checked whether that frame's deadline had come. Suppose a frame is waiting and is almost due. Another one arrives. The waiting frame is dropped, and the new one has a later deadline, so nothing is shown yet. Then another arrives. Frames keep coming in, and the screen keeps showing an old one.

The [fix](https://github.com/antoinebou12/Artemis-Switch/blob/main/app/src/streaming/LowLatencyFrameSelection.hpp), on September 16, swaps the two steps. The oldest frame's deadline decides when something may be shown, and only then does the queue skip ahead to the newest:

```cpp
// Comments shortened
const bool backlogged = queue.size() - 1 > targetBufferedFrames;
if (!backlogged && now < queue.front().timeEstimate - lead) {
    return false;            // not yet: keep every frame
}
while (queue.size() > 1) {   // due: skip to the newest
    dropFrame(queue.front());
    queue.pop_front();
}
return true;
```

Here are both orders side by side, with made-up round numbers: a frame arrives every 17 ms and is due 20 ms after it arrives.

| Time | What happens | Drop first, then check | Check first, then drop |
| --- | --- | --- | --- |
| 0 ms | Frame A arrives, due at 20 | Waits for 20 | Waits for 20 |
| 17 ms | Frame B arrives, due at 37 | Drops A, waits for 37 | Keeps A and B |
| 20 ms | A is due | Nothing to show, A is gone | Shows B, the newest |
| 34 ms | Frame C arrives, due at 54 | Drops B, waits for 54 | Keeps C |
| 51 ms | Frame D arrives, due at 71 | Drops C, waits for 71 | Keeps C and D |
| 54 ms | C is due | Nothing to show, C is gone | Shows D, the newest |

With the first order, the screen is always 20 ms away from showing something.

Shorten the wait below 17 ms and the two orders behave the same, which is how the mistake could pass unnoticed.

{{< try "freeze" >}}

If too many frames pile up, the deadline is ignored so that a stalled renderer can catch up. A test now plays that exact sequence at 60 and at 30 frames per second, with a simulated clock. I should have written it before the feature, since it needs neither a console nor a network. What I still do not have is a before-and-after latency measurement taken on a real Switch.

## The same stream on a 400x240 screen

The New Nintendo 3DS is where this stops being comfortable. [Artemis-N3DS]({{< ref "/projects/notes/artemis-n3ds/index.md" >}}) is my fork of [zoeyjodon's moonlight-N3DS](https://github.com/zoeyjodon/moonlight-N3DS), which is the version most people should look at first. The New 3DS has a hardware H.264 decoder. The original 3DS has to decode in software and drops frames for it.

The top screen is 400 by 240 pixels, so the low-latency profile asks the PC for exactly that, at 60 frames per second and 1 Mbps. The Switch capture above was running at 12. A menu drawn over the picture would hide most of it, so the video keeps the top screen and everything else moves to the bottom one: gamepad, mouse, keyboard, zoom and statistics.

That screen has a cost too. Redrawing text takes time away from video, so it is refreshed far less often than the picture. When the console falls behind, stale frames are skipped, the same choice as on the Switch.

## When the game runs on the handheld

The next step was to leave the PC out. [sm64coopdx](https://github.com/coop-deluxe/sm64coopdx), by the Coop Deluxe Team, is an online co-op version of the Super Mario 64 PC port. The multiplayer engine and its Lua mods are their work. [My fork]({{< ref "/projects/notes/sm64coopdx-switch-n3ds/index.md" >}}) adds the layer that talks to the console, for the Switch and then the New 3DS: drawing, controls, sound and threads. It contains no game data, so you need your own legal copy of the North American ROM.

The best bug of the project was on the 3DS. The installed version died at startup with "Citro3D could not start", Citro3D being the graphics library. The emulators ran it. So did the same program started from the Homebrew Launcher.

The cause was one setting in the package, which asked for the memory layout of the original 3DS: 64 MB, of which the game already filled about 63. There was nothing left for graphics. Emulators ignore that setting and the launcher supplies its own, so only a real console could show the problem. Version 0.0.3 asks for the New 3DS layout, 124 MB, and a test now checks the package.

On most graphics chips, a game can run a small program of its own to colour every pixel. That program is called a pixel shader, and many effects depend on it.

The graphics chip has no programmable pixel shaders, so the renderer translates the game's common effects into the fixed stages the chip offers, and counts the draws it cannot reproduce instead of hiding them. The target is a steady 30 frames per second. My own port notes still say not to call it playable until it gets through a list of checks on a real console, from sound that never cuts out to a 30-minute session without memory growth.

## If your stream feels late

A panel that says 12 Mbps and full signal can still hide the delay you feel in your thumb. Look at the time between *decoded* and *picked* before you change the bitrate. A lower bitrate makes the frames smaller, and it does nothing for a frame that is already on the console, waiting its turn.
