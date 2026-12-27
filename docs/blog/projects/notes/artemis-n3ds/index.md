# Artemis-N3DS: stream PC games to a Nintendo 3DS

> A game streaming client for the Nintendo 3DS family: video on the top screen, touch controls, settings and performance figures on the bottom one.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/artemis-n3ds/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/artemis-n3ds/index.md
- Published: 2026-10-23
- Updated: 2026-12-26
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/Artemis-N3DS
- Created: 2026-08-27. Last activity: 2026-10-18. Fork of zoeyjodon/moonlight-N3DS
- Commits: 942. Stars: 0. License: GPL-3.0
- Languages: C++ 76%, C 16%, CMake 4%, Makefile 3%



## A handheld with two screens and little power

Your PC runs the game and encodes each picture as H.264 video. The 3DS decodes it, shows it and sends your inputs back. That lets a small handheld play, at its own size, things it could never run.

The 3DS adds two twists. It has a second screen, a touch one, under the picture. And the whole machine is modest: a New 3DS can decode video in hardware, while the original models must do it on the processor, with far fewer frames per second.

## Three layers of work, and mine on top

- [Moonlight Embedded](https://github.com/moonlight-stream/moonlight-embedded) and moonlight-common-c provide the streaming protocol and client.
- [moonlight-N3DS](https://github.com/zoeyjodon/moonlight-N3DS) by zoeyjodon brought it to the 3DS: decoding, rendering, touch input, and the stretch, magnify and mirror views.
- My fork reworks the experience around that: a graphical host and settings menu, finding hosts on your network, stream profiles saved per host, Fit and Fill modes, a shortcut menu for Windows and macOS in place of the mirror view, a performance page with CSV export, and fixes and speed work in decoding and drawing.

## From a touch to a picture

**Connecting and playing**

```text
actors: You | 3DS app | Sunshine PC
You -> 3DS app: Pick a found host or type its address
3DS app -> Sunshine PC: Asks to pair and shows a PIN
You -> Sunshine PC: Types the PIN on its web page
You -> 3DS app: Choose a game or the desktop
3DS app -> Sunshine PC: Asks for a stream
Sunshine PC --> 3DS app: Video and audio
3DS app -> 3DS app: Decodes and draws the top screen
You -> 3DS app: Touches the bottom screen
3DS app -> Sunshine PC: Sends mouse, keys or gamepad
```

## Finding your PC among 254 addresses {#scan}

To save you from typing, the app can look for the PC by itself. On most home networks, only the last number of an address changes, from 1 to 254. The app knocks on every one, at the port where Sunshine listens, and notes who opens.

An address with nobody behind it never answers, so waiting for each in turn would be slow. The app knocks on eight doors at once and gives the group 0.3 seconds. It also tries 13 common endings first, such as .1, .2 and .100.

| Your PC's address ends in | Its group | Found within |
| --- | --- | --- |
| .100 | 1 of 32 | 0.3 s |
| .37 | 6 | 1.8 s |
| .128 | 17 | 5.1 s |
| .253 | 32 | 9.6 s |

I worked these out from the waits written in the code. A real console adds its own time.

**One group of eight doors**

```text
actors: 3DS app | Eight addresses | Your PC
3DS app -> Eight addresses: Knocks on all eight at once
3DS app -> Your PC: One of them is your PC
Your PC --> 3DS app: Opens the door
3DS app -> 3DS app: Adds it to the list
3DS app -> Eight addresses: Hangs up on the others
3DS app -> 3DS app: Goes on to the next eight
```

The groups have a weak spot. The wait ends at the first answer, and the app then hangs up on the other seven. If a faster machine shares the group, your PC may be missed. I read that in the code and have not seen it on a console.

The way round it is to type the address yourself. The app remembers the last PC you chose, and the next scan asks it first, alone, for up to half a second.

Scan only a network that is yours.

## How it is put together

*Diagram: The host is on the right. On the console, the video goes to the top screen and your touches go back from the bottom one.*

## Five ready-made profiles {#profiles}

A profile sets the size of the picture, how many are sent each second and how much data they may use. This is what the app's own list gives:

| Profile | Picture | Per second | Data rate | One picture, on average |
| --- | --- | --- | --- | --- |
| Low Latency | 400 by 240 | 60 | 1,000 kbps | 2.1 KB |
| Balanced | 800 by 480 | 30 | 1,500 kbps | 6.3 KB |
| Quality | 800 by 480 | 60 | 3,000 kbps | 6.3 KB |
| Desktop | 800 by 480 | 60 | 4,000 kbps | 8.3 KB |
| Stereo SBS | 800 by 240 | 60 | 2,500 kbps | 5.2 KB |

The last column shows how hard the video is squeezed. Drawn on the screen, a 400 by 240 picture takes 192 KB, about 90 times more than the 2.1 KB that travelled.

It also shows that Balanced is not a poorer Quality. Each picture gets the same share of data, and there are half as many.

On an original 3DS, the app recommends 400 by 240 at 30 pictures per second, and no profile is set that way. Pick Low Latency, then lower the frame rate to 30. The name changes to Custom, which is expected.

## Fitting a wide picture on a small screen

The stream and the screen do not always have the same shape. Imagine hanging a wide photo in a narrower frame. Fit shows the whole photo with blank bands. Fill covers the frame and trims the sides. Stretch squeezes it. Magnify looks through a window that you can move.

The renderer does this with numbers between 0 and 1 that say which part of the video to show.

[src/presentation_state.cpp](https://github.com/antoinebou12/Artemis-N3DS/blob/c5eb0205ba4eb00f4fff96097d987b3267a7be08/src/presentation_state.cpp#L86-L110)

```cpp
case PresentationMode::Fill:
    if (source_aspect > destination_aspect) {
        const float visible = destination_aspect / source_aspect;
        geometry.source_u_min = (1.0f - visible) * 0.5f;
        geometry.source_u_max = 1.0f - geometry.source_u_min;
    } else if (source_aspect < destination_aspect) {
        const float visible = source_aspect / destination_aspect;
        geometry.source_v_min = (1.0f - visible) * 0.5f;
        geometry.source_v_max = 1.0f - geometry.source_v_min;
    }
    break;

case PresentationMode::Magnify: {
    const float visible_x = 1.0f / state.zoom;
    const float visible_y = 1.0f / state.zoom;
    const float max_offset_x = (1.0f - visible_x) * 0.5f;
    const float max_offset_y = (1.0f - visible_y) * 0.5f;
    const float center_x = 0.5f + state.pan_x * max_offset_x;
    const float center_y = 0.5f + state.pan_y * max_offset_y;
    geometry.source_u_min = center_x - visible_x * 0.5f;
    geometry.source_u_max = center_x + visible_x * 0.5f;
    geometry.source_v_min = center_y - visible_y * 0.5f;
    geometry.source_v_max = center_y + visible_y * 0.5f;
    break;
}
```

- Lines 1-11: Fill. If the picture is wider than the screen, keep only the middle share of its width, or of its height if it is taller. The same amount is cut on both sides.
- Lines 13-15: Magnify. At zoom 2, half of the width and half of the height are visible.
- Lines 16-19: Pan runs from -1 to 1. It can only move the window as far as the hidden part allows.
- Lines 20-23: The four edges of the window, ready for the graphics chip.

Put numbers in and the choice becomes concrete. The top screen is 400 by 240 pixels, a 5:3 shape. The ready-made 2D profiles ask the PC for that same shape, and then Fit, Fill and Stretch look alike. The choice matters when you type your own size, such as 640 by 360. That is 16:9, like most monitors, and a little wider than the screen:

| View | What you get on the top screen |
| --- | --- |
| Fit | The whole picture, 400 by 225, with two bands of 7 or 8 pixels |
| Fill | No bands, but about 3 percent of the picture is cut on each side |
| Stretch | Everything, with no bands, and people look about 7 percent taller |
| Magnify at zoom 2 | A quarter of the picture, large enough to read small text, and you drag to move around |

Try each view, then change the size asked from the PC. Watch the corners and the sun.

No view is right for every game. Fill suits a film. Fit is safer for a game that writes in the corners.

## One frame can be several messages

H.264 video arrives in small units. A single decode request may hold settings first and the picture after them. The hardware decoder reports how many bytes it has not read yet, and the app must keep going until a picture is ready. Stopping after the first unit means showing nothing, or something old.

[src/video/n3ds_video_mvd.cpp](https://github.com/antoinebou12/Artemis-N3DS/blob/c5eb0205ba4eb00f4fff96097d987b3267a7be08/src/video/n3ds_video_mvd.cpp#L137-L169)

```cpp
for (int iteration = 0; remaining > 0 && iteration < 64; ++iteration) {
    MVDSTD_ProcessNALUnitOut output{};

    // Flag 0 is the normal browser-style H.264 path. Flag 1 tells MVD to
    // short-circuit coded non-IDR slices with MVD_STATUS_NALUPROCFLAG,
    // which is inappropriate for normal game-stream frames.
    const int ret =
        mvdstdProcessVideoFrame(cursor, remaining, 0, &output);
    if (!MVD_CHECKNALUPROC_SUCCESS(ret)) {
        return DecodeReturnStatus::ERROR;
    }

    if (ret == MVD_STATUS_FRAMEREADY) {
        const int render_ret =
            mvdstdRenderVideoFrame(&mvdstd_config, true);
        return render_ret == MVD_STATUS_OK ? DecodeReturnStatus::SUCCESS
                                           : DecodeReturnStatus::ERROR;
    }

    // When MVD leaves bytes unconsumed, advance to exactly that remainder.
    // This handles SPS/PPS followed by the coded slice in the same decode
    // unit without presenting stale RGB data for the parameter NALs.
    if (output.remaining_size > 0 && output.remaining_size < remaining) {
        const size_t consumed = remaining - output.remaining_size;
        cursor += consumed;
        remaining = output.remaining_size;
        continue;
    }

    // PARAMSET/OK/NALUPROCFLAG without a remainder consumed this input but
    // did not produce a complete display frame.
    return DecodeReturnStatus::NO_FRAME_PRODUCED;
}
```

- Lines 1: At most 64 rounds, so bad data cannot trap the app in a loop.
- Lines 6-10: Give the decoder what is left and stop on a real error.
- Lines 12-16: A complete picture is ready: draw it and report success.
- Lines 21-27: Bytes remain: move forward to exactly that point and go again.
- Lines 29-32: Everything was read without making a picture, which is normal for settings data.

## Install and build

On a 3DS that already runs homebrew, the repository ships two packages in `dist/`: a `.cia` for the home menu, installed with a title installer, and a `.3dsx` for the Homebrew Launcher. You also need a PC with Sunshine on the same network.

The README builds with Docker. I did not run these commands.

```bash
docker build --network=host -t moonlight-n3ds .
docker run --rm -it -v .:/moonlight-N3DS -w /moonlight-N3DS moonlight-n3ds:latest
make
```

The geometry and profile code does not depend on the console, so a small test program checks it on a computer. I compiled and ran it on Windows, with a stand-in for one header file, and it passes.

## Access it needs

| It uses | For | Be careful about |
| --- | --- | --- |
| Wi-Fi on your local network | Discovery, pairing, streaming | Use it at home, with your own PC |
| SD card, `sd:/3ds/moonlight/` | Hosts, profiles, settings, diagnostics | The `keys` folder identifies your console to the PC. Do not share it |

The folder keeps its old Moonlight name so that existing pairings still work after an update.


