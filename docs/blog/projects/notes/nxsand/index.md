# nxsand: a falling-sand toy that runs on the graphics chip

> A falling-sand sandbox for Nintendo Switch homebrew and desktop: paint sand, water, fire and lava, and watch thousands of grains react.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/nxsand/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/nxsand/index.md
- Published: 2026-10-23
- Updated: 2026-12-24
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/nxsand
- Created: 2026-05-27. Last activity: 2026-06-21
- Commits: 30. Stars: 0. License: -
- Languages: C++ 80%, GLSL 10%, Python 4%, PowerShell 3%, Makefile 2%



## A sandbox made of numbers

Paint some sand and it piles up. Pour water on it and the water finds its level. Drop lava in the water and you get stone and smoke. Each pixel of the screen is one small grain that follows a few rules, and the interesting behaviour comes from thousands of grains following them at once.

nxsand is that toy for a Switch that runs homebrew, with a desktop build for faster development. You paint with the touchscreen or a Joy-Con, choose a material from a ring, and save up to three worlds.

![NXSAND banner: the title in falling sand, water and lava](https://antoineboucher.info/CV/blog/projects/notes/nxsand/images/banner.webp "The project's banner.")

![The desktop version: strips of ice, wood, glass and plant above a dune of sand covered in lava](https://antoineboucher.info/CV/blog/projects/notes/nxsand/images/world.webp "A frame from the project's showcase video. The thin pale line between the lava and the sand is glass, made where the two touched.")

## Why the graphics chip does the work

A grid of even a few hundred cells on each side holds tens of thousands of grains, updated many times a second. A processor would visit them one after another. A graphics chip is built to run the same small program for many pixels at once. So the world lives in a texture, one integer per cell, and the rules are a shader written in GLSL for OpenGL ES 3.0.

There is a catch. Pixels computed in parallel cannot talk to each other. If two grains decide on their own to move into the same empty cell, one of them vanishes or gets copied.

## Little squares that agree

The answer is an old idea called a Margolus cellular automaton. The grid is cut into blocks of 2 by 2 cells, and grains only move inside their block. All four pixels of a block run the same calculation with the same random numbers, so they reach the same result, and each one keeps its own quarter of it.

[shaders/sim_rules_body.glsl](https://github.com/antoinebou12/nxsand/blob/af70da331e9e74ce0d5bd0365e1447f42cfc97d0/shaders/sim_rules_body.glsl#L620-L652)

```glsl
uint simulateBlockCell(ivec2 c) {
    ivec2 rel = c - uPhase;
    ivec2 block = ivec2(
        rel.x >= 0 ? (rel.x / 2) : ((rel.x - 1) / 2),
        rel.y >= 0 ? (rel.y / 2) : ((rel.y - 1) / 2)
    );
    ivec2 origin = block * 2 + uPhase;
    ivec2 local = c - origin;

    if (local.x < 0 || local.x > 1 || local.y < 0 || local.y > 1 ||
        origin.x < 0 || origin.y < 0 ||
        origin.x + 1 >= uGridSize.x || origin.y + 1 >= uGridSize.y) {
        return react(cell(c), c);
    }

    uint v00 = react(cell(origin + ivec2(0, 0)), origin + ivec2(0, 0));
    uint v10 = react(cell(origin + ivec2(1, 0)), origin + ivec2(1, 0));
    uint v01 = react(cell(origin + ivec2(0, 1)), origin + ivec2(0, 1));
    uint v11 = react(cell(origin + ivec2(1, 1)), origin + ivec2(1, 1));

    verticalSwap(v00, v01, origin, 60u);
    verticalSwap(v10, v11, origin + ivec2(1, 0), 62u);
    diagonalSwap(v00, v01, v10, v11, origin, 32u);
    horizontalSwap(v00, v10, origin, 30u);
    horizontalSwap(v01, v11, origin + ivec2(0, 1), 31u);
    verticalSwap(v00, v01, origin + ivec2(0, 1), 64u);
    verticalSwap(v10, v11, origin + ivec2(1, 1), 66u);

    if (local.x == 0 && local.y == 0) return v00;
    if (local.x == 1 && local.y == 0) return v10;
    if (local.x == 0 && local.y == 1) return v01;
    return v11;
}
```

- Lines 2-7: Which block am I in? The offset `uPhase` shifts where blocks begin.
- Lines 10-14: At the edge of the world there is no full block, so the cell only reacts.
- Lines 16-19: Read all four cells and apply chemistry first, such as fire spreading.
- Lines 21-27: Move grains: fall, slide diagonally, spread sideways, then fall again.
- Lines 29-32: Each pixel returns only its own cell. The other three pixels computed the same four values and keep theirs.

Blocks alone would trap a grain in its square forever. So each step runs four passes, and the block borders shift every time: (0,0), (1,0), (0,1), then (1,1). A grain that hits the edge of one block is in the middle of another on the next pass.

Here is a small version to play with. Pour lava into the water first. Then untick the box about the edges of the squares, and see what the shifting was for.

## One rule of thumb for falling

The movement rules are short. This one makes a heavy material sink below a lighter one, and hot gas rise into empty space.

[shaders/sim_rules_body.glsl](https://github.com/antoinebou12/nxsand/blob/af70da331e9e74ce0d5bd0365e1447f42cfc97d0/shaders/sim_rules_body.glsl#L541-L558)

```glsl
void verticalSwap(inout uint bottom, inout uint top, ivec2 bottomPos, uint salt) {
    ivec2 topPos = bottomPos + ivec2(0, 1);
    if (isMovable(top) && density(top) > density(bottom) &&
        rand01(bottomPos, salt) < fallChanceAt(top, topPos)) {
        uint t = bottom;
        bottom = top;
        top = t;
        return;
    }
    if (isMovable(bottom) && (bottom == M_FIRE || bottom == M_SMOKE || bottom == M_STEAM ||
        bottom == M_EMBER) &&
        top == M_EMPTY &&
        rand01(bottomPos, salt + 1u) < fallChanceAt(bottom, bottomPos)) {
        uint t = bottom;
        bottom = top;
        top = t;
    }
}
```

- Lines 2-9: If the upper cell can move and is denser, swap the two, with a chance that depends on the material. That chance is why some things fall slower.
- Lines 10-17: Fire, smoke, steam and embers go the other way, into empty cells only.

Because rules are written as swaps, grains are never created or lost by moving. Only reactions change what a grain is. Here are a few of them, from the project's `docs/PHYSICS.md`, which lists them all:

| This grain | Touches | And becomes |
| --- | --- | --- |
| Water | Lava | Stone, or smoke 12% of the time |
| Lava | Water or ice | Smoke |
| Lava | Sand | Glass |
| Salt | Water | Nothing: it dissolves, a little at a time |
| Wood | Smoke, without fire | Coal, slowly |
| Smoke | Ice | Water |

Nobody wrote a rule that says "a crust forms on hot sand". It appears because the glass stays put and keeps the rest of the lava away from the rest of the sand.

## A stroke of the thumb, on screen

**Painting sand and seeing it fall**

```text
actors: Player | Game loop | Simulation | Screen
Player -> Game loop: Drags a finger
Game loop -> Game loop: Turns it into a brush stroke
Game loop -> Simulation: Stamps sand into the grid
Game loop -> Simulation: Runs a step of four passes
Simulation -> Simulation: Reads one texture, writes the other
Game loop -> Screen: Colours each cell with a palette
Screen --> Player: Sand falls
```

The grid exists twice. Each pass reads one copy and writes the other, then they swap. This is called ping-pong, and it keeps a pixel from reading a half-updated world.

![A round menu open over the game, with one coloured dot per material and the name of the selected one in the middle](https://antoineboucher.info/CV/blog/projects/notes/nxsand/images/ring.webp "The material menu, from the same video. It opens with X on the console, or H on a computer. The video shows 16 materials, and the current version has 19.")

*Diagram: The player changes the grid on one side, the renderer only reads it on the other.*

## Not working when nothing moves

A still world costs power for nothing. The simulation tracks which tiles of the grid changed. With the Stable or Fast setting, after 30 quiet frames it stops running the rules until you paint or load something.

*Diagram: Painting or loading wakes the world. Stillness lets it sleep.*

There are also settings for bloom, upscaling and dynamic resolution, so a handheld can trade looks for smoothness. A separate copy of the rules runs on the processor, used only by tests to check behaviour without a graphics chip.

## Run it

On a Switch that already runs homebrew, copy `NXSand.nro` from a release to `sdmc:/switch/` and start it from the Homebrew Menu. On Linux, macOS or WSL with SDL2, OpenGL ES and FreeType installed, the README gives:

```bash
git clone https://github.com/antoinebou12/nxsand.git
cd nxsand
make desktop
./build/NXSand
make test
```

I did not run these for this page. The Switch build uses `make` with devkitPro.

## Access and limits

It needs no account and no network. It reads its shaders and sounds from its own bundle and writes saves and settings to `sdmc:/switch/nxsand/`, or `./nxsand_save/` on a computer. You can also import a small stamp exported from The Powder Toy, as JSON; only the material types are mapped, not pressure or temperature.

The same rules drive both a fragment shader and a compute shader from one shared file. That is worth copying: two versions of the same physics would slowly disagree.


