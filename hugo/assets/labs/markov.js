// monte_carlo_simulation() of MarkokChainMonteCarlo/mcmc.ipynb: price × e^(drift + volatility × bell-curve draw), day after day.
mini('markov', k => {
  const PATHS = 400, SHOWN = 60, MAX = 364, START = 100, LO = 20, HI = 500, H = 320, plot = k.$('[data-plot]');
  let seed = 3, z;
  // Bell-curve draws are kept, so moving a slider bends the same 400 futures instead of drawing new ones.
  const roll = () => {
    const next = k.random(seed);
    z = Array.from({ length: PATHS }, () => Float64Array.from({ length: MAX }, () => Math.sqrt(-2 * Math.log(1 - next())) * Math.cos(2 * Math.PI * next())));
  };
  roll();
  const draw = k.live(({ vol, mean, days, twice }) => {
    k.$('[data-vout]').textContent = k.pct(vol / 100, 1); k.$('[data-mout]').textContent = k.pct(mean / 100, 2); k.$('[data-dout]').textContent = days;
    const sd = vol / 100, drift = mean / 100 - (twice ? sd * sd / 2 : 0);
    const paths = z.map(draws => {
      const y = [START];
      for (let t = 0; t < days; t++) y.push(y[t] * Math.exp(drift + sd * draws[t]));
      return y;
    });
    const low = [], mid = [], high = [];
    for (let t = 0; t <= days; t++) {
      const at = Float64Array.from(paths, p => p[t]).sort();
      low.push(at[20]); mid.push((at[199] + at[200]) / 2); high.push(at[379]);
    }
    const { s, w } = k.svg(plot, H), side = Math.min(110, w * .2), L = 8, R = w - side - 12, T = 22, B = H - 26;
    const X = t => L + (R - L) * t / days, Y = v => k.clamp(B - (B - T) * Math.log(v / LO) / Math.log(HI / LO), T, B);
    const line = (y, cls) => s.append(k.el('path', { d: y.map((v, t) => `${t ? 'L' : 'M'}${X(t).toFixed(1)} ${Y(v).toFixed(1)}`).join(''), class: cls }));
    for (const v of [20, 50, 100, 200, 500]) s.append(k.el('line', { x1: L, x2: w - 8, y1: Y(v), y2: Y(v), class: 'grid' }), k.el('text', { x: L, y: Y(v) - 6 }, String(v)));
    paths.slice(0, SHOWN).forEach(p => line(p, 'path'));
    line(low, 'line b'); line(high, 'line b'); line(mid, 'line a');
    // Where the 400 paths end, in 25 slices of the same scale.
    const ends = paths.map(p => p[days]), bins = Array(25).fill(0);
    for (const v of ends) bins[k.clamp(Math.floor(25 * Math.log(v / LO) / Math.log(HI / LO)), 0, 24)]++;
    const top = Math.max(...bins), step = (B - T) / 25;
    bins.forEach((n, i) => n && s.append(k.el('rect', { x: R + 8, y: B - step * (i + 1) + 1, width: Math.max(2, side * n / top), height: step - 1.5, class: 'bin' })));
    s.append(k.el('text', { x: R, y: B + 18, 'text-anchor': 'end' }, k.L(`day ${days}`, `jour ${days}`)));
    const under = ends.filter(v => v < START).length;
    k.say(k.L(
      `After ${days} simulated days the middle path is at ${k.num(mid.at(-1), 0)}. Nine paths in ten end between ${k.num(low.at(-1), 0)} and ${k.num(high.at(-1), 0)}, and ${under} of the ${PATHS} end below where they started.`,
      `Après ${days} jours simulés, la trajectoire du milieu est à ${k.num(mid.at(-1), 0)}. Neuf trajectoires sur dix finissent entre ${k.num(low.at(-1), 0)} et ${k.num(high.at(-1), 0)}, et ${under} des ${PATHS} finissent plus bas que leur départ.`));
  });
  k.$('[data-again]').addEventListener('click', () => { seed++; roll(); draw(); });
});
