mini('layers', k => {
  const L = k.L, G = 0.25, GAP = 4, SECONDS = 4, plot = k.$('[data-plot]'), zoom = k.$('[data-zoom]');
  // The figurine in millimetres, feet at 0: a base, a body, a round head, one arm up and one arm down.
  const HEAD = [0, 29, 9.3], ARMS = [[4, 17, 14, 25], [-4, 18, -13.5, 8.5]], R = 2;
  const rod = ([ax, ay, bx, by], x, y) => { const vx = bx - ax, vy = by - ay, t = k.clamp(((x - ax) * vx + (y - ay) * vy) / (vx * vx + vy * vy), 0, 1); return Math.hypot(x - ax - t * vx, y - ay - t * vy) <= R; };
  const solid = (x, y) => (y >= 0 && y <= 3 && Math.abs(x) <= 9) || (y >= 0 && y <= 22 && Math.abs(x) <= 7 - y * .12) || Math.hypot(x - HEAD[0], y - HEAD[1]) <= HEAD[2] || ARMS.some(a => rod(a, x, y));
  const slice = tilt => {
    const c = Math.cos(tilt * Math.PI / 180), s = Math.sin(tilt * Math.PI / 180), N = 260, half = N / 2, rows = [];
    const inside = (i, j) => { const x = (i - half) * G, y = (j - 90) * G; return solid(x * c + y * s, y * c - x * s); };
    for (let j = 0; j < N + 40; j++) rows.push(Uint8Array.from({ length: N }, (_, i) => inside(i, j)));
    const lo = rows.findIndex(r => r.includes(1)), hi = rows.findLastIndex(r => r.includes(1)), at = (i, j) => rows[j]?.[i] || 0;
    const under = (i, j, d) => { for (let n = i - d; n <= i + d; n++) if (at(n, j - d)) return true; return false; };
    const starts = [], posts = [], flat = tilt === 0;
    for (let j = lo; j <= hi; j++) for (let i = 0; i < N; i++) {
      if (!at(i, j) || at(i - 1, j) || (flat && j === lo)) continue;
      let e = i; while (at(e + 1, j)) e++;
      let held = false; for (let n = i - 1; n <= e + 1; n++) held ||= !!at(n, j - 1);
      if (!held) { const n = Math.round((i + e) / 2); starts.push([n, j]); posts.push([n, j]); }
    }
    // Everything flatter than 45 degrees gets a support every 2.5 mm.
    for (let i = 0; i < N; i += 10) for (let j = lo + 1; j <= hi; j++) if (at(i, j) && !at(i, j - 1) && !under(i, j, 4) && !(flat && j < lo + 5) && !posts.some(([a, b]) => Math.abs(a - i) < 6 && Math.abs(b - j) < 8)) posts.push([i, j]);
    const foot = ([i, j]) => { for (let n = j - 1; n >= lo; n--) if (at(i, n)) return n; return null; };
    const mm = i => (i - half) * G;
    const wide = rows.slice(lo, hi + 1).map(r => r.reduce((a, b) => a + b, 0) * G);
    let jump = 0, jumpAt = 0; // most new material within one millimetre
    wide.forEach((v, j) => { const more = v - (wide[j - 4] || 0); if (more > jump + .01) { jump = more; jumpAt = j * G; } });
    return { wide, jump, jumpAt, lo: (lo - 90) * G, tall: (hi - lo + 1) * G, flat, starts: starts.map(([i, j]) => ({ x: mm(i), y: (j - lo) * G })), posts: posts.map(q => { const f = foot(q); return { x: mm(q[0]), y: (q[1] - lo) * G, from: f === null ? null : (f - lo) * G }; }) };
  };
  const cache = {};
  k.live(({ at, tilt, h }) => {
    const m = cache[tilt] ||= slice(tilt), done = m.tall * at / 100, gap = m.flat ? 0 : GAP, size = Math.min(plot.clientWidth * .68 / 50, 6.6);
    const pic = k.svg(plot, Math.round(34 + size * 44)), s = pic.s, w = pic.w, u = Math.min(w * .68 / 50, size), mid = 25 * u, X = x => mid + x * u, Y = y => 24 + (y + gap) * u;
    const shape = cls => {
      const g = k.el('g', { transform: `translate(${mid} ${24 + (gap - m.lo) * u}) scale(${u}) rotate(${tilt})`, class: cls });
      g.append(k.el('path', { d: 'M-9 0H9V3H6.64L4.36 22H-4.36L-6.64 3H-9Z' }), k.el('circle', { cx: HEAD[0], cy: HEAD[1], r: HEAD[2] }), ...ARMS.map(([x1, y1, x2, y2]) => k.el('line', { x1, y1, x2, y2, 'stroke-width': R * 2, 'stroke-linecap': 'round' })));
      return g;
    };
    const id = `ly-${Math.random().toString(36).slice(2)}`, printed = shape('done');
    const seen = k.el('g', { 'clip-path': `url(#${id})` }, printed), born = m.starts.filter(b => b.y <= done);
    s.append(k.el('clipPath', { id }, k.el('rect', { x: 0, y: 0, width: w, height: Y(done) })), shape('ghost'),
      ...m.posts.map(q => k.el('line', { x1: X(q.x), x2: X(q.x), y1: q.from === null ? 24 : Y(q.from), y2: Y(Math.min(q.y, Math.max(done, q.from ?? 0))) , class: 'post' })),
      seen, k.el('rect', { x: X(-24), y: 10, width: 48 * u, height: 14, class: 'plate' }), k.el('line', { x1: X(-24), x2: X(24), y1: Y(done), y2: Y(done), class: 'now' }),
      ...born.map(b => k.el('circle', { cx: X(b.x), cy: Y(b.y), r: 8, class: 'born' })));
    // Beside it, the width of every layer.
    const left = 50 * u + 12, p = (w - left) / 38, y1 = Y(m.jumpAt);
    s.append(k.el('path', { d: `M${left} ${Y(0)}${m.wide.map((v, j) => `H${(left + v * p).toFixed(1)}V${Y((j + 1) * G).toFixed(1)}`).join('')}H${left}Z`, class: 'wide' }),
      k.el('path', { d: `M${left - 5} ${Math.max(Y(0), y1 - 4 * G * u)}V${y1 + 4}`, class: 'jump' }), k.el('text', { x: left, y: 16 }, L('Layer width', 'Largeur')));
    // Real layers at the place where the head's surface lies at 25 degrees from the layers.
    const z = k.svg(zoom, 150), v = z.w / 1.6, a = 25 * Math.PI / 180, x0 = HEAD[2] * Math.sin(a), y0 = HEAD[2] * Math.cos(a), count = Math.ceil(150 / v / h) + 1;
    for (let i = -count; i < count; i++) {
      const y = y0 + i * h, edge = Math.sqrt(Math.max(0, HEAD[2] ** 2 - y * y));
      z.s.append(k.el('rect', { x: 0, y: 75 + (y - y0) * v, width: k.clamp(z.w / 2 + (edge - x0) * v, 0, z.w), height: h * v + .3, class: i % 2 ? 'odd' : 'even' }));
    }
    const layers = Math.round(m.tall / h), minutes = Math.round(layers * SECONDS / 60), n = m.starts.length;
    k.$('[data-atout]').textContent = L(`layer ${k.num(Math.round(done / h))} of ${k.num(layers)}`, `couche ${k.num(Math.round(done / h))} sur ${k.num(layers)}`);
    k.$('[data-tiltout]').textContent = `${tilt}°`; k.$('[data-hout]').textContent = L(`${k.num(h)} mm, about ${minutes} min`, `${k.num(h)} mm, environ ${minutes} min`);
    const more = k.num(m.jump, 0), price = `${m.posts.length} supports`;
    const gain = m.flat ? L(`Standing straight takes ${price}, but the whole base arrives at once: ${more}\u00a0mm of new resin in the first millimetre.`, `Debout, il faut ${price}, mais la base arrive d’un seul coup\u00a0: ${more}\u00a0mm de résine nouvelle dès le premier millimètre.`)
      : L(`Tilted by ${Math.abs(tilt)}°, the sharpest change is ${more}\u00a0mm of new resin in one millimetre, instead of 18. ${m.posts.length === 6 ? 'It takes 6 supports, as many as standing straight.' : `The price is ${price}, instead of 6.`}`, `Avec ${Math.abs(tilt)}° d’inclinaison, le changement le plus brusque est de ${more}\u00a0mm de résine nouvelle en un millimètre, au lieu de 18. ${m.posts.length === 6 ? 'Il faut 6 supports, autant que debout.' : `Le prix\u00a0: ${price}, au lieu de 6.`}`);
    const alone = born.length && m.flat && done < 16 ? L('The orange circle is the lowered hand, which has just started with nothing to hold it.', 'Le cercle orange, c’est la main baissée, qui vient de commencer sans rien pour la tenir.')
      : L(`${n} ${n > 1 ? 'spots start' : 'spot starts'} in mid-air.`, `${n} ${n > 1 ? 'points commencent' : 'point commence'} dans le vide.`);
    k.say(`${gain} ${alone}`);
  });
});
