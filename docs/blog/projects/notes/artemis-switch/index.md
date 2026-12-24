# Artemis-Switch: play your PC games on a Nintendo Switch

> A game streaming client for Nintendo Switch: your PC runs the game, the console shows it and sends your inputs back, with upscaling and telemetry.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/artemis-switch/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/artemis-switch/index.md
- Published: 2026-10-23
- Updated: 2026-12-24
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/Artemis-Switch
- Created: 2026-08-08. Last activity: 2026-12-22. Fork of XITRIX/Moonlight-Switch
- Commits: 665. Stars: 46. License: GPL-3.0
- Languages: C++ 54%, C 31%, Java 5%, Python 3%, CMake 3%, Objective-C++ 2%



## A window onto a bigger computer

A gaming PC can draw things a Switch cannot. Game streaming uses that: the PC runs the game, compresses each picture into video and sends it over the network. The Switch plays the video and sends your button presses back. It works like a video call in which your controller talks and the game answers.

Artemis Switch is the program on the console side. It speaks the Moonlight and GameStream protocol, so it connects to hosts such as Sunshine, Apollo or Vibepollo. It is meant for someone who already has a streaming host at home and wants a better picture and clearer numbers on the handheld.

## What I started from, and what I added

The base is [Moonlight-Switch](https://github.com/XITRIX/Moonlight-Switch) by XITRIX. It already had the interface (built with the Borealis library), the streaming transport, hardware video decoding, the deko3d renderer and controller input. That is the hard core, and it is not mine.

My fork works on the last part of the trip, from decoded frame to screen, and on what you can see and control:

- Fit, Fill, Stretch, Zoom/Pan and rotation in a single display path.
- Upscaling filters (FSR, SGSR, NIS), sharpening and dithering.
- Named stream profiles that you can assign to each host.
- A performance page and a benchmark that exports JSON or CSV.
- Remote access through NetBird, and finding NetBird peers when you add a host.

Others have contributed since. Tailscale support, marked experimental, the OLED console gyroscope option and a fix for ending a session on disconnect came through pull requests from the community. I merge upstream changes back in as well.

## What works, and what still needs a real console

The repository separates what a test proves from what only hardware can prove.

| Area | State, according to the README |
| --- | --- |
| Streaming from Sunshine-style hosts | Available |
| Display modes and profiles | Integrated, with unit tests |
| Full-range video | Needs validation on a device |
| Low-latency pacing | Optional, off by default, latency gain not measured |
| Several controllers at once | Tested in code, needs confirmation with each host |
| Console gyroscope fallback | Off by default, needs a hardware playtest |
| Switch 2 build | Comes from upstream, not tested with Artemis features |

## One frame, from the PC to your eyes

**A button press and the picture that answers it**

```text
actors: You | Artemis | Host PC | Screen
== Before playing
Artemis -> Host PC: Pairs with a PIN
Artemis -> Host PC: Asks for a game at a size and frame rate
== While playing
You -> Artemis: Press a button
Artemis -> Host PC: Sends the input
Host PC -> Host PC: Runs the game and encodes a frame
Host PC --> Artemis: Compressed video and audio
Artemis -> Artemis: Decodes on the video chip and queues the frame
Artemis -> Artemis: Picks which frame is due
Artemis -> Screen: Scales, sharpens and shows it
```

## The pieces

*Diagram: Inputs go up to the host, frames come down. The queue is where smoothness is decided.*

The console has no spare power, so work is split across chips. The video decoder turns H.264, H.265 or AV1 (when the host and console allow it) into images. The graphics chip then reshapes and filters them. The processor mostly moves data and runs the interface.

## Why a frame has to wait at all

The PC sends pictures at an even beat. Wi-Fi delivers them unevenly, sometimes two at once, sometimes none for a while. The screen asks for one every 16.7 milliseconds, whatever happened on the way. If nothing is ready, you see the old picture again. If two are ready, one is wasted.

The cure is to hold each picture for a short, planned time, so a late one still arrives before its turn. The cost is that everything you see is older. Try it: raise the planned wait until the orange marks disappear, and watch the age of the picture.

By default, Artemis shows frames in order and tries to keep a small reserve, up to two frames. The low-latency option makes the other choice. Because a stream is live, it treats a late frame as worth less than a fresh one.

*Diagram: With low-latency pacing on, the screen keeps the previous picture until the oldest waiting frame is due, then jumps to the newest.*

## The bug that made new frames block the screen

Picture a bus that waits five more minutes each time a passenger arrives. With enough passengers it never leaves. An earlier version of the pacing did this: it threw away old frames first, then checked the newest one's due time, which each arrival pushed further away. The fix is to check the oldest frame's time before touching the queue.

[app/src/streaming/LowLatencyFrameSelection.hpp](https://github.com/antoinebou12/Artemis-Switch/blob/75e15aeabc1496a5ffd24e4e434370a412e8a015/app/src/streaming/LowLatencyFrameSelection.hpp#L10-L36)

```cpp
// Preserve the oldest deadline until a frame can actually be released. Moving
// to the newest frame before checking the gate can continually move that
// deadline forward as new frames arrive, starving presentation.
template <class Frame, class DropFrame>
    requires std::invocable<DropFrame&, Frame&>
bool prepareLatestFrame(std::deque<Frame>& queue,
                        std::chrono::steady_clock::time_point now,
                        std::chrono::nanoseconds lead,
                        std::size_t targetBufferedFrames,
                        DropFrame&& dropFrame) {
    if (queue.empty()) {
        return false;
    }

    const bool backlogged = queue.size() - 1 > targetBufferedFrames;
    if (!backlogged && now < queue.front().timeEstimate - lead) {
        return false;
    }

    // Once eligible, favor freshness over the newest frame's own deadline.
    // A backlog bypasses the gate so a stalled renderer can catch up.
    while (queue.size() > 1) {
        dropFrame(queue.front());
        queue.pop_front();
    }
    return true;
}
```

- Lines 1-3: The reason for the order of the checks, written beside the code.
- Lines 11-13: Nothing to show. The caller keeps displaying the last frame.
- Lines 15: A backlog means more frames are waiting than the buffer is meant to hold, for example after the renderer stalled.
- Lines 16-18: The gate. The oldest frame's time decides, minus a small lead for the time it takes to draw.
- Lines 22-26: Once something is due, older frames are dropped and the newest one stays. The caller gets back each dropped frame to recycle its memory.

## How early to start drawing

The lead in that gate is not a fixed number. It comes from what drawing has recently cost on this console, plus a margin that grows when frames arrive irregularly.

[app/src/streaming/PresentDeadline.hpp](https://github.com/antoinebou12/Artemis-Switch/blob/75e15aeabc1496a5ffd24e4e434370a412e8a015/app/src/streaming/PresentDeadline.hpp#L19-L41)

```cpp
inline double clampPresentLeadMs(double renderP95Ms, double gpuSubmitP95Ms,
                                 bool havePresentSamples,
                                 const PresentDeadlineParams& p = {}) {
    if (!havePresentSamples ||
        (!std::isfinite(renderP95Ms) && !std::isfinite(gpuSubmitP95Ms))) {
        return p.defaultLeadMs;
    }
    const double render = std::isfinite(renderP95Ms) ? std::max(0.0, renderP95Ms) : 0.0;
    const double gpu =
        std::isfinite(gpuSubmitP95Ms) ? std::max(0.0, gpuSubmitP95Ms) : 0.0;
    return std::clamp(render + gpu + p.safetyMs, p.minLeadMs, p.maxLeadMs);
}

inline double presentGateLeadMs(double renderP95Ms, double gpuSubmitP95Ms,
                                bool havePresentSamples, double jitterMs,
                                const PresentDeadlineParams& p = {}) {
    const double base =
        clampPresentLeadMs(renderP95Ms, gpuSubmitP95Ms, havePresentSamples, p);
    const double jitter =
        std::clamp(std::isfinite(jitterMs) ? std::max(0.0, jitterMs) : 0.0, 0.0,
                   p.maxJitterMs);
    return base + p.jitterMultiplier * jitter;
}
```

- Lines 4-7: Before any measurement exists, use a default lead of 3 ms.
- Lines 8-11: Recent rendering and graphics submission times (95th percentile) plus one millisecond, kept between 1.5 and 8 ms.
- Lines 19-21: Jitter is how uneven the arrivals are. Broken or negative values count as zero, and it is capped at 8 ms.
- Lines 22: One and a half times the jitter is added, so a shaky network gets more slack.

This queue-and-gate approach builds on upstream work and on a frame-rate sync path ported from nyanpasu64's Moonlight-Switch branch, as the source file says.

## Install it on a console

You need a Switch that already runs homebrew, and a PC with a streaming host. These steps come from the README.

1. Download the latest release and copy `Artemis-Switch.nro` to `sdmc:/switch/Artemis-Switch/`.
2. Open the Homebrew Menu with full memory access, not from the album applet.
3. Start Artemis Switch, add your PC, and type the PIN in the host's web page.

## Build it from source

The build needs Git, CMake 3.20 or newer and the devkitPro toolchain. I did not run these commands for this page.

```bash
git clone --recursive https://github.com/antoinebou12/Artemis-Switch.git
cd Artemis-Switch
cmake -B build/switch -DCMAKE_BUILD_TYPE=Release -DPLATFORM_SWITCH=ON -DUSE_DEKO3D=ON
cmake --build build/switch --target Moonlight.nro --parallel
```

Much of the logic (display geometry, pacing, profiles) has no console dependency, so it is tested on a normal computer, with memory and undefined-behaviour checkers in CI. There is no server of mine to host: the host software on your PC is the server.

## Access it needs

| It uses | For | Be careful about |
| --- | --- | --- |
| Local network | Finding hosts, pairing, video, audio, input | Pair only with a PC you own |
| Pairing keys on the SD card | Proving later that this is the same console | Anyone who copies them can try to act as your console |
| Wake-on-LAN | Waking a sleeping PC | Needs the PC's MAC address and a network that lets the packet through |
| NetBird setup key or WireGuard file (optional) | Reaching your PC from outside | The key opens your private network. Keep the file to yourself |

On the Switch, this kind of VPN can only serve the app itself, so the tunnel is built into Artemis and local proxies hand its traffic to the streaming code.

## If you read the code

Start with `app/src/streaming/` for the session, the profiles and the frame queue, then `app/src/streaming/switch/` for the console renderer. Settings live in `app/src/utils/`, and remote access in `app/src/remote_access/`.


