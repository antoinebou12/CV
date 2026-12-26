// The six palettes of the 2025 viewer, at its default settings. Finds where a smooth slope gets an edge that is not there.
mini('palette', k => {
  const L = k.L, N = 100;
  const hsl = (h, s, l) => { const a = s * Math.min(l, 1 - l), f = n => { const t = (n + h * 12) % 12; return l - a * Math.max(-1, Math.min(t - 3, 9 - t, 1)); }; return [f(0), f(8), f(4)]; };
  const lin = v => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4), gam = v => (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055);
  const hex = n => [n >> 16, n >> 8 & 255, n & 255].map(v => v / 255);
  // Three.js mixes two colours in linear light.
  const mix = (a, b, t) => hex(a).map((v, i) => gam(k.clamp(lin(v) + (lin(hex(b)[i]) - lin(v)) * t, 0, 1)));
  const P = {
    terrain: h => (h < 0.2 ? hsl(0.6, 0.8, 0.3 + h * 0.4) : h < 0.5 ? hsl(0.4, 0.8, 0.4 + (h - 0.2) * 0.4) : hsl(0.15, 0.8, 0.5 + (h - 0.5) * 0.4)),
    heatmap: h => hsl(0.7 - h * 0.7, 0.9, 0.4 + h * 0.3),
    contour: h => hsl(0.6 - Math.floor(h * 10) / 10 * 0.6, 0.7, 0.3 + (0.8 - Math.abs(h * 10 % 1 - 0.5) * 0.5) * 0.4),
    grayscale: h => [h, h, h],
    viridis: h => (h < 0.33 ? mix(0x440154, 0x30678D, h * 3) : h < 0.66 ? mix(0x30678D, 0x35B778, (h - 0.33) * 3) : mix(0x35B778, 0xFDE724, (h - 0.66) * 3)),
    rainbow: h => hsl(1 - h, 0.8, 0.5),
  };
  // CIELAB: a distance of about 2 is the smallest difference most people see between two colours side by side.
  const lab = c => {
    const [r, g, b] = c.map(lin), f = v => (v > 0.008856 ? Math.cbrt(v) : 7.787 * v + 16 / 116);
    const x = f((0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.95047), y = f(0.2126 * r + 0.7152 * g + 0.0722 * b), z = f((0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.08883);
    return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
  };
  const css = c => `rgb(${c.map(v => Math.round(k.clamp(v, 0, 1) * 255)).join(' ')})`;
  const strip = k.$('[data-strip]'), box = k.$('[data-plot]'), at = i => Math.min(i / N + 1e-9, 0.9999);
  k.live(v => {
    const p = P[v.palette], step = Array.from({ length: N }, (_, i) => Math.hypot(...lab(p(at(i))).map((a, j) => a - lab(p(at(i + 1)))[j])));
    const usual = [...step].sort((a, b) => a - b)[N / 2], edges = step.flatMap((d, i) => (d > 8 && d > 4 * usual ? [i + 1] : []));
    const g = strip.getContext('2d');
    for (let x = 0; x < strip.width; x++) { g.fillStyle = css(p(k.clamp((x + 0.5) / strip.width, 0, 0.9999))); g.fillRect(x, 0, 1, strip.height); }
    const i = v.at, w = k.lines(box, { series: [{ y: step, c: 'a' }], h: 170, min: 0, max: Math.max(12, ...step), fmt: n => k.num(n, 0), x: [L('Lowest', 'Plus bas'), L('Highest', 'Plus haut')] });
    w.s.append(k.el('circle', { cx: w.X(i, N), cy: w.Y(step[i]), r: 5, class: 'fa' }));
    k.$('[data-low]').style.background = css(p(at(i))); k.$('[data-high]').style.background = css(p(at(i + 1)));
    k.$('[data-atout]').textContent = L(`${i}% and ${i + 1}%`, `${i} % et ${i + 1} %`);
    const see = edges.includes(i + 1) ? L('It looks like a cliff, yet the ground rose by only 1%.', 'On dirait une falaise, alors que le sol n’a monté que de 1 %.') : step[i] < 2.3 ? L('Nobody would see this step.', 'Personne ne verrait ce pas.') : L('A small, gradual change.', 'Un petit changement graduel.');
    const list = v.palette === 'rainbow' ? L('No edge here, but another trap: the lowest and the highest points are the same red.', 'Aucun bord ici, mais un autre piège : le point le plus bas et le plus haut ont le même rouge.')
      : edges.length === 0 ? L('This palette has no false edge.', 'Cette palette n’a aucun faux bord.')
      : edges.length > 3 ? L(`This palette has ${edges.length} edges, one per tenth of the height. Here they are drawn on purpose, like the lines of a hiking map.`, `Cette palette a ${edges.length} bords, un par dixième de la hauteur. Ils sont voulus, comme les lignes d’une carte de randonnée.`)
        : L(`This palette draws a false edge at ${edges.map(e => e + '%').join(' and ')}.`, `Cette palette dessine un faux bord à ${edges.map(e => e + ' %').join(' et à ')}.`);
    k.say(`${see} ${list}`);
  });
});
