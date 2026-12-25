// The loss convention of TrueMapData's wear_series_vs_reference: first scan minus second scan, positive parts added up.
mini('scanalign', k => {
  const { L } = k, W = 120, H = 60, M = 20, ROW = 30, TRUE = [7, -4], noise = .03, map = k.$('[data-map]'), ctx = map.getContext('2d'), next = k.random(11);
  const full = W + 2 * M, at = (x, y) => (y + M) * full + x + M;
  // Machined stripes, a coarse grain and a few bumps, in micrometres.
  const size = full * (H + 2 * M), grain = Float32Array.from({ length: size }, () => next() * 2 - 1), ground = new Float32Array(size), cut = new Float32Array(size);
  const bumps = Array.from({ length: 26 }, () => [next() * full - M, next() * (H + 2 * M) - M, 3 + 4 * next(), (next() - .4) * 5]);
  for (let y = -M; y < H + M; y++) for (let x = -M; x < W + M; x++) {
    let z = 1.5 * Math.sin(x * .75 + y * .12), n = 0;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) n += grain[at(k.clamp(x + i, -M, W + M - 1), k.clamp(y + j, -M, H + M - 1))];
    for (const [bx, by, r, h] of bumps) z += h * Math.exp(-((x - bx) ** 2 + (y - by) ** 2) / (r * r));
    ground[at(x, y)] = z + n * .45;
    const t = k.clamp(((x - 25) * 72 - (y - 47) * 34) / (72 * 72 + 34 * 34), 0, 1), d = Math.hypot(x - 25 - 72 * t, y - 47 + 34 * t);
    cut[at(x, y)] = 2.4 * Math.max(0, 1 - (d / 2.2) ** 2);
  }
  const jitter = () => noise * (next() + next() - 1) * 2;
  const first = ground.map(v => v + jitter()), after = ground.map((v, i) => v - cut[i] + jitter());
  // The second scan landed TRUE steps away; sliding it by the same amount brings it back.
  const second = (x, y) => after[at(x - TRUE[0], y - TRUE[1])];
  const each = f => { for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) f(x, y); };
  let real = 0;
  each((x, y) => { real += cut[at(x, y)]; });
  const rgb = [[16, 24, 31], [255, 165, 107], [111, 219, 208]];
  const draw = k.live(({ view, dx, dy }) => {
    const img = ctx.createImageData(W, H);
    let gone = 0, added = 0;
    each((x, y) => {
      const d = first[at(x, y)] - second(x + dx, y + dy), i = (y * W + x) * 4;
      if (d > 0) gone += d; else added -= d;
      const v = view === 'diff' ? Math.min(1, Math.abs(d) / 2.6) : k.clamp(((view === 'one' ? first[at(x, y)] : second(x + dx, y + dy)) + 4) / 9, 0, 1);
      const to = view === 'diff' ? rgb[d > 0 ? 1 : 2] : [236, 240, 243];
      for (let c = 0; c < 3; c++) img.data[i + c] = y === ROW && x % 4 < 2 ? 255 : rgb[0][c] + (to[c] - rgb[0][c]) * v;
      img.data[i + 3] = 255;
    });
    ctx.putImageData(img, 0, 0);
    k.$('[data-key]').hidden = view !== 'diff';
    k.$('[data-dxout]').textContent = dx; k.$('[data-dyout]').textContent = dy;
    const line = f => Array.from({ length: W }, (_, x) => f(x));
    k.lines(k.$('[data-plot]'), { series: [{ y: line(x => first[at(x, ROW)]), c: 'a' }, { y: line(x => second(x + dx, ROW + dy)), c: 'b' }], h: 180, min: -5, max: 6, fmt: v => `${k.num(v, 0)} µm` });
    const times = k.num(gone / real, 1), far = Math.max(Math.abs(dx - TRUE[0]), Math.abs(dy - TRUE[1]));
    k.say(far === 0 ? L(`Lined up. The stripes and bumps cancel out, and one scratch remains. The sum is ${times} times the real loss: the rest is measurement noise.`, `Aligné. Les stries et les bosses s’annulent, et il reste une rayure. La somme vaut ${times} fois la vraie perte\u00a0: le reste est du bruit de mesure.`)
      : far <= 2 ? L(`Close. The outline of the scratch shows, but the sum is still ${times} times the real loss. One step matters.`, `Presque. On devine la rayure, mais la somme vaut encore ${times} fois la vraie perte. Un seul pas compte.`)
        : L(`Not lined up. The subtraction finds ${times} times the real loss, and about as much material added, which rubbing cannot do.`, `Pas aligné. La soustraction trouve ${times} fois la vraie perte, et à peu près autant de matière ajoutée, ce que le frottement ne peut pas faire.`));
  });
  const slide = (dx, dy) => { k.$('[data-in="dx"]').value = dx; k.$('[data-in="dy"]').value = dy; draw(); };
  k.$('[data-fit]').addEventListener('click', () => {
    let best = [Infinity, 0, 0];
    for (let dy = -10; dy <= 10; dy++) for (let dx = -10; dx <= 10; dx++) {
      let sum = 0;
      each((x, y) => { sum += Math.abs(first[at(x, y)] - second(x + dx, y + dy)); });
      if (sum < best[0]) best = [sum, dx, dy];
    }
    k.$('[data-in="view"]').value = 'diff';
    slide(best[1], best[2]);
  });
  k.$('[data-reset]').addEventListener('click', () => slide(0, 0));
});
