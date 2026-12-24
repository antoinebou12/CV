// The rules described in nxsand docs/PHYSICS.md, written again for a small grid: squares of 2 by 2, four passes, swaps by density.
mini('sand', k => {
  const [EMPTY, SAND, WATER, LAVA, STONE, SMOKE, GLASS] = [0, 1, 2, 3, 4, 5, 6];
  const DENSITY = [1, 4, 3, 3, 5, 0, 9], FALL = [0, 1, 1, .61, 1, 0, 0], SLIDE = [0, .62, .92, .3, .62, 0, 0], FLOW = [0, 0, .8, .09, 0, .12, 0];
  const COLOURS = [[16, 24, 31], [224, 176, 90], [74, 147, 201], [232, 92, 34], [139, 146, 153], [78, 90, 102], [176, 219, 211]];
  const PASSES = [[0, 0], [1, 0], [0, 1], [1, 1]], MATERIAL = { sand: SAND, water: WATER, lava: LAVA };
  const canvas = k.$('[data-world]'), ctx = canvas.getContext('2d'), W = canvas.width, H = canvas.height, image = ctx.createImageData(W, H), next = k.random(7);
  let grid = new Uint8Array(W * H), material = 'lava', at = 60, shift = true, rest = 0, sinceSay = 0;
  const cell = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? EMPTY : grid[y * W + x]);
  const near = (x, y, m) => cell(x + 1, y) === m || cell(x - 1, y) === m || cell(x, y + 1) === m || cell(x, y - 1) === m;
  const react = (x, y) => {
    const m = cell(x, y);
    if (m === WATER && near(x, y, LAVA)) return next() < .12 ? SMOKE : STONE;
    if (m === LAVA && near(x, y, WATER)) return SMOKE;
    if (m === LAVA && near(x, y, SAND)) return GLASS;
    if (m === SAND && near(x, y, LAVA) && next() < .55) return GLASS;
    if (m === SMOKE && next() < .01) return EMPTY;
    return m;
  };
  const swap = (a, b) => { const m = grid[a]; grid[a] = grid[b]; grid[b] = m; };
  const sinks = (top, low, chance) => grid[top] !== GLASS && grid[low] !== GLASS && DENSITY[grid[top]] > DENSITY[grid[low]] && next() < chance[grid[top]];
  const vertical = (top, low) => {
    if (sinks(top, low, FALL)) swap(top, low);
    else if (grid[low] === SMOKE && grid[top] === EMPTY) swap(top, low);
  };
  const sideways = (left, right) => {
    const [from, to] = next() < .5 ? [left, right] : [right, left];
    if (grid[to] === EMPTY && next() < FLOW[grid[from]]) swap(from, to);
  };
  const step = () => {
    grid = grid.map((_, i) => react(i % W, Math.floor(i / W)));
    for (const [px, py] of shift ? PASSES : [[0, 0]]) {
      for (let y = py; y + 1 < H; y += 2) for (let x = px; x + 1 < W; x += 2) {
        const a = y * W + x, b = a + 1, c = a + W, d = c + 1;
        vertical(a, c); vertical(b, d);
        if (next() < .5) { if (sinks(a, d, SLIDE)) swap(a, d); } else if (sinks(b, c, SLIDE)) swap(b, c);
        sideways(a, b); sideways(c, d);
      }
    }
  };
  const blob = (cx, cy, m, r = 3) => {
    for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) {
      if (x >= 0 && y >= 0 && x < W && y < H && (x - cx) ** 2 + (y - cy) ** 2 <= r * r + 1 && cell(x, y) === EMPTY) grid[y * W + x] = m;
    }
  };
  const paint = () => {
    // A little variation from cell to cell lets the eye follow single grains.
    grid.forEach((m, i) => { const t = m ? 1 - (Math.imul(i ^ (i >>> 5), 0x9E3779B1) >>> 28) / 100 : 1; for (let j = 0; j < 3; j++) image.data[i * 4 + j] = COLOURS[m][j] * t; image.data[i * 4 + 3] = 255; });
    ctx.putImageData(image, 0, 0);
    ctx.fillStyle = '#e8eef2';
    ctx.fillRect(at - 1, 0, 3, 1);
  };
  const tell = () => {
    const n = [0, 0, 0, 0, 0, 0, 0];
    for (const m of grid) n[m]++;
    if (n[EMPTY] === grid.length) return k.say(k.L('The world is empty. Pour something.', 'Le monde est vide. Versez quelque chose.'));
    if (!shift) return k.say(k.L('The edges no longer move, so every grain stays locked in its square of four cells.', 'Les bords ne bougent plus\u00a0: chaque grain reste enfermé dans son carré de quatre cases.'));
    const made = n[STONE] || n[GLASS] ? k.L(`Lava has made ${n[STONE]} grains of stone in the water and ${n[GLASS]} of glass in the sand.`, `La lave a fait ${n[STONE]} grains de pierre dans l’eau et ${n[GLASS]} de verre dans le sable.`) : k.L('No lava has touched anything yet.', 'Aucune lave n’a encore rien touché.');
    k.say(k.L(`${n[SAND]} grains of sand, ${n[WATER]} of water, ${n[LAVA]} of lava. ${made}`, `${n[SAND]} grains de sable, ${n[WATER]} d’eau, ${n[LAVA]} de lave. ${made}`));
  };
  // First scene: a beach, a pool, and lava on its way down.
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (y > 30 + x * .45) grid[y * W + x] = SAND; else if (y > 40) grid[y * W + x] = WATER;
  blob(66, 24, LAVA, 6); blob(20, 14, SAND, 5);
  for (let i = 0; i < 9; i++) step();
  k.live(v => { at = v.at; shift = v.shift; paint(); tell(); });
  const choose = name => { material = name; k.$$('[data-mat]').forEach(b => b.setAttribute('aria-pressed', b.dataset.mat === name)); };
  k.$$('[data-mat]').forEach(b => b.addEventListener('click', () => choose(b.dataset.mat)));
  choose(material);
  k.$('[data-pour]').addEventListener('click', () => { blob(at, 5, MATERIAL[material], 4); paint(); tell(); });
  k.$('[data-clear]').addEventListener('click', () => { grid.fill(EMPTY); paint(); tell(); });
  let hand = null;
  const move = e => { const r = canvas.getBoundingClientRect(); hand = [Math.floor((e.clientX - r.left) / r.width * W), Math.floor((e.clientY - r.top) / r.height * H)]; blob(...hand, MATERIAL[material], 2); paint(); };
  canvas.addEventListener('pointerdown', e => { canvas.setPointerCapture(e.pointerId); move(e); });
  canvas.addEventListener('pointermove', e => { if (hand) move(e); });
  for (const end of ['pointerup', 'pointercancel']) canvas.addEventListener(end, () => { hand = null; tell(); });
  k.loop(ms => {
    rest += ms; sinceSay += ms;
    if (rest < 28) return;
    rest = 0;
    if (hand) blob(...hand, MATERIAL[material], 2);
    step(); paint();
    if (sinceSay > 2500) { sinceSay = 0; tell(); }
  });
});
