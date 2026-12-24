// The candles of Simulateur/simulateur/simulation/logic/noise_patterns/*.py: the open is the last close, and the step is in dollars.
mini('simulateur', k => {
  const N = 80, plot = k.$('[data-plot]');
  let seed = 3;
  const models = {
    brownian: (p, s, r) => wicks(p, p + s * Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r()), s, r),
    perlin: (p, s, r, t, curve) => wicks(p, p + curve(t * 0.1) * s * 10, s, r),
    random_walk: (p, s, r) => { const c = p + (r() < .5 ? -1 : 1) * r() * s * 5; return [p, Math.max(p, c), Math.min(p, c), c]; },
    fbm: (p, s, r) => { const high = p + r() * s * 5, low = p - r() * s * 5; return [p, high, low, low + r() * (high - low)]; },
    monte_carlo: p => [p, p, p, p], // one step of horizon: its loop never runs
  };
  const wicks = (open, close, s, r) => [open, Math.max(open, close) + r() * s * 2, Math.min(open, close) - r() * s * 2, close];
  // One slope per whole number, blended in between: a smooth wave that is zero at each whole number.
  const wave = r => {
    const slopes = Array.from({ length: N / 10 + 2 }, () => (r() < .5 ? -1 : 1) * (1 + Math.floor(r() * 8)));
    return x => { const i = Math.floor(x), f = x - i, e = f ** 3 * (f * (f * 6 - 15) + 10), a = slopes[i] * f, b = slopes[i + 1] * (f - 1); return (a + e * (b - a)) * .4; };
  };

  const draw = k.live(({ start, rate, model }) => {
    const r = k.random(seed), curve = wave(r), candles = [];
    for (let t = 0, p = start; t < N; t++) { const c = models[model](p, rate, r, t, curve); candles.push(c); p = c[3]; }
    const low = Math.min(...candles.map(c => c[2])), high = Math.max(...candles.map(c => c[1])), end = candles.at(-1)[3], under = candles.findIndex(c => c[3] < 0);

    const { s, w, h } = k.svg(plot, 280), top = 24, bottom = h - 24, lo = Math.min(0, low), hi = Math.max(high, lo + 1), Y = v => bottom - (bottom - top) * (v - lo) / (hi - lo), step = (w - 44) / N;
    s.append(k.el('line', { x1: 40, x2: w, y1: Y(0), y2: Y(0), class: 'mean' }), k.el('text', { x: 0, y: Y(0) + 5, class: 'mean-text' }, '0'));
    for (const v of [hi, lo]) if (Math.abs(Y(v) - Y(0)) > 24) s.append(k.el('line', { x1: 40, x2: w, y1: Y(v), y2: Y(v), class: 'grid' }), k.el('text', { x: 0, y: Y(v) + 5 }, k.num(v, 0)));
    candles.forEach(([o, up, down, c], i) => {
      const x = 44 + i * step, col = c >= o ? 'fa' : 'fb', thin = Math.max(1, step * .16);
      s.append(k.el('rect', { x: x + step / 2 - thin / 2, y: Y(up), width: thin, height: Math.max(1, Y(down) - Y(up)), class: col }),
        k.el('rect', { x: x + step * .15, y: Y(Math.max(o, c)), width: step * .7, height: Math.max(1.5, Math.abs(Y(o) - Y(c))), class: col }));
    });

    k.$('[data-startout]').textContent = k.num(start); k.$('[data-rateout]').textContent = k.num(rate, 1);
    if (model === 'monte_carlo') return k.say(k.L(`Every candle is flat at ${k.num(start)}. With the default setting, this model never takes a step.`, `Toutes les chandelles sont plates, à ${k.num(start)}. Avec le réglage par défaut, ce modèle ne fait jamais un pas.`));
    k.say(k.L(
      `From ${k.num(start)} to ${k.num(end)} in ${N} ticks. ${under < 0 ? 'Every close stayed above zero this time.' : `The price closed below zero for the first time at tick ${under + 1}.`}`,
      `De ${k.num(start)} à ${k.num(end)} en ${N} pas. ${under < 0 ? 'Toutes les clôtures sont restées au-dessus de zéro cette fois.' : `Le cours a clôturé sous zéro pour la première fois au pas ${under + 1}.`}`));
  });
  k.$('[data-again]').addEventListener('click', () => { seed++; draw(); });
});
