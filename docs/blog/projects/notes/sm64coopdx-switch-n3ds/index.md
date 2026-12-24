# sm64coopdx on Switch: online co-op brought to a console

> An unofficial homebrew port of the sm64coopdx multiplayer project to Nintendo Switch, with an early New 3DS target, for players with their own ROM.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/sm64coopdx-switch-n3ds/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/sm64coopdx-switch-n3ds/index.md
- Published: 2026-10-23
- Updated: 2026-12-24
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/sm64coopdx-switch-N3DS
- Created: 2026-08-19. Last activity: 2026-10-18. Fork of coop-deluxe/sm64coopdx
- Commits: 5374. Stars: 4. License: -
- Languages: C 83%, C++ 11%, Lua 4%, Python 1%



## Moving a house to a new street

[sm64coopdx](https://github.com/coop-deluxe/sm64coopdx) is a project by the Coop Deluxe Team that lets several people play the PC version of Super Mario 64 together, with Lua mods. It continues sm64ex-coop, created by djoslin0. A PC program assumes a PC: a windowing library, a keyboard, a large memory, a desktop operating system. A console offers none of these in the same shape.

A port is like moving a house. The rooms stay the same, but the plumbing and wiring have to meet new pipes. This fork connects them to the Switch, and started doing the same for the New Nintendo 3DS.

It is unofficial, and it contains no game data. You must supply your own legally obtained North American Super Mario 64 ROM. It is checked against a known fingerprint, and it is never part of the repository or the release packages.

## Who did what

The game, the multiplayer synchronisation, the Lua API and the modding system are the upstream team's work, built on the Super Mario 64 decompilation and PC port communities.

My changes are the console layers: Switch input, audio, window and lifecycle code; crash and startup logs; CoopNet fixes; a local wireless transport; a text panel that replaces the unstable system keyboard; build scripts and CI; and the first New 3DS layers. The port notes name what they learned from: an earlier Switch pull request upstream, KakarottoCake's sm64coopNX (for local wireless) and Isaac0-dev's split-screen branch.

## Where each target stands

| Target | State |
| --- | --- |
| Switch | Releases published, with online lobbies, direct connection and local wireless |
| New 3DS | Native renderer, audio and controls are written. The port notes say not to call it playable yet |

The same notes list what only real hardware can show: suspend and resume, memory over a long session, repeated multiplayer matches. CI cannot test any of that.

## Joining friends from the couch

**Joining a public lobby from a Switch**

```text
actors: You | Switch game | CoopNet | Host
You -> Switch game: Open the lobby list
Switch game -> CoopNet: Sends the fingerprint of the program
CoopNet --> Switch game: Lobbies in the Android list
You -> Switch game: Pick a lobby
Switch game -> CoopNet: Asks to join
CoopNet --> Switch game: Ways to reach the host
Switch game -> Host: Connects and asks for the mod list
Host --> Switch game: Mods and world state
```

The official desktop lobby list only accepts programs that the operator has approved by fingerprint. An unofficial build would be refused. The port therefore sends its own real fingerprint and uses the Android lobby list, which the install notes describe as the choice recommended for unofficial ports. Sending another program's fingerprint would be cheating, and the notes say not to.

## Shared game, separate plumbing

*Diagram: Everything above the line of platform layers is the shared game. Each console gets its own set below it.*

Three ways to play together sit behind one network interface: CoopNet lobbies over the internet, a direct connection by address, and local wireless. For local wireless, the console only forms the group; game packets then travel as ordinary UDP inside it. The session passphrase is fixed in the source code, so treat it as open to anyone nearby.

## Changing a file without owning it

Upstream changes often. Editing its large source files directly would make every update a long merge. Instead, the Switch build copies a few of them and applies small, exact edits, leaving the originals untouched.

[tools/switch/source_overlay.py](https://github.com/antoinebou12/sm64coopdx-switch-N3DS/blob/567fd71a962d44e006461f3085a3a7ca3a063eb4/tools/switch/source_overlay.py#L1-L26)

```python
#!/usr/bin/env python3
'''Generate narrow Switch-only source overlays from current upstream files.

Each transformation is intentionally exact. If upstream changes the expected
code, the Switch build fails here instead of silently compiling an outdated
fork of a large source file.
'''

from __future__ import annotations

import argparse
from pathlib import Path

def replace_once(text: str, old: str, new: str, label: str) -> str:
    count = text.count(old)
    if count != 1:
        raise RuntimeError(f"{label}: expected exactly one match, found {count}")
    return text.replace(old, new, 1)

def replace_exact_count(text: str, old: str, new: str, expected: int, label: str) -> str:
    count = text.count(old)
    if count != expected:
        raise RuntimeError(f"{label}: expected {expected} matches, found {count}")
    return text.replace(old, new)
```

- Lines 2-7: The rule of the tool, stated at the top: fail loudly when upstream changes.
- Lines 15-19: One edit. The text to replace must appear exactly once; zero or two matches stop the build.
- Lines 22-26: The same check for text that is expected several times.

It is like a tailor's pin that refuses to go in if the cloth has moved.

Here is one of the real edits. The game's controller code is written for version 3 of SDL, the library that reads keyboards and gamepads, while this build uses version 2. Between the two, one constant changed its name:

| In the original file | In the Switch copy | Must be found |
| --- | --- | --- |
| `#include <SDL3/SDL.h>` | `#include <SDL2/SDL.h>` | once |
| `SDL_SCANCODE_COUNT` | `SDL_NUM_SCANCODES` | 6 times |

If the upstream team adds a seventh use of that constant tomorrow, the build stops and names the edit that no longer fits. Without the count, the seventh would slip through and fail somewhere less obvious.

## Giving the game more room to stand

Programs keep their temporary working data on a stack, which has a fixed size. The game needs more than the Switch's main thread offers, so the port starts it on a new thread with an 8 MiB stack.

[src/pc/platform/switch/switch_platform.c](https://github.com/antoinebou12/sm64coopdx-switch-N3DS/blob/567fd71a962d44e006461f3085a3a7ca3a063eb4/src/pc/platform/switch/switch_platform.c#L72-L107)

```c
int switch_platform_run_main_on_game_thread(SwitchPlatformMainFn entry, int argc, char **argv) {
    if (entry == NULL) {
        return -1;
    }

    SwitchMainThreadContext context = {
        .entry = entry,
        .argc = argc,
        .argv = argv,
        .result = -1,
    };

    Thread thread;
    Result rc = threadCreate(
        &thread,
        switch_platform_main_thread_entry,
        &context,
        NULL,
        SWITCH_PLATFORM_GAME_STACK_SIZE,
        0x2C,
        -2
    );
    if (R_FAILED(rc)) {
        return -1;
    }

    rc = threadStart(&thread);
    if (R_FAILED(rc)) {
        threadClose(&thread);
        return -1;
    }

    threadWaitForExit(&thread);
    threadClose(&thread);
    return context.result;
}
```

- Lines 1-4: Nothing to run means an error.
- Lines 6-11: A small package carries the arguments in and the result out.
- Lines 14-22: A thread with the large stack defined in the header, at a priority of 0x2C on the default core.
- Lines 27-35: Start it, wait until the game ends, clean up and return its result.

## The 3DS lesson: memory is a setting

The New 3DS package failed to start graphics on real hardware while emulators ran it fine. The cause was a description file that asked for the old console's 64 MB. The game's own code and data filled almost all of it. Asking for the New 3DS 124 MB mode fixed it, and a test now guards that setting. Emulators ignore it, which is why only a real console showed the problem.

The package below fails as it did then. Find out who would have told you it was fine, then make it start on the real console.

Two settings had to be right, and neither is in the game's code: how much memory the package asks for, and how much of it the stack may use.

## Install and build

On a Switch that already runs homebrew, the install guide says: extract the release ZIP to the root of the SD card, add your ROM as `switch/sm64coopdx/baserom.us.z64`, and start the Homebrew Menu in full application mode.

To build, you need Docker and your own ROM in the repository root. I did not run this command for this page.

```bash
git clone https://github.com/antoinebou12/sm64coopdx-switch-N3DS.git
cd sm64coopdx-switch-N3DS
docker run --rm -v "$PWD:/src" -w /src devkitpro/devkita64:latest bash -lc \
  'source /opt/devkitpro/switchvars.sh && make -f Makefile.switch-sdmc SWITCH_COOPNET=1 switch-nro -j1'
```

CI also compiles the console layers without any ROM, so a broken change shows up early.

## If it does not start

| What you see | What the install guide says to check |
| --- | --- |
| A message about a missing or invalid ROM | The file name, the region (North America) and the fingerprint |
| A freeze, or not enough memory | Start the Homebrew Menu in full application mode, not from the album |
| A friend's lobby is not in the list | It may be on the desktop list. The Switch shows the Android one |
| A crash | The `switch/sm64coopdx/logs/` folder, starting with `startup.log` |

## Access it needs

| It uses | For | Be careful about |
| --- | --- | --- |
| Internet | Lobbies and remote play | Play with people you trust; mods are downloaded from the host |
| Local network and local wireless | Nearby play | A hosted game is reachable by others around you |
| SD card | Your ROM, saves, mods and logs | Remove lobby passwords and private data before sharing logs |


