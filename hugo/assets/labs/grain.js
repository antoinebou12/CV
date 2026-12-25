mini('grain', k => {
  const { L } = k, cv = k.$('canvas'), g = cv.getContext('2d'), W = cv.width, H = cv.height, img = g.createImageData(W, H);
  // A ball of radius 1 on the floor y = 0, seen from (0, 1.6, -5). The lamp is a flat square at y = 4.
  const hits = (ox, oy, oz, dx, dy, dz) => { const y = oy - 1, b = ox * dx + y * dy + oz * dz, c = ox * ox + y * y + oz * oz - 1, d = b * b - c; return d > 0 ? -b - Math.sqrt(d) : -1; };
  const scene = Array.from({ length: W * H }, (_, i) => {
    let dx = (i % W - W / 2) / H * 1.5, dy = (H * .56 - Math.floor(i / W)) / H * 1.5, dz = 1.9;
    const l = Math.hypot(dx, dy, dz); dx /= l; dy /= l; dz /= l;
    const t = hits(0, 1.6, -5, dx, dy, dz);
    if (t > 0) { const x = dx * t, y = 1.6 + dy * t, z = -5 + dz * t; return [x, y, z, x, y - 1, z, 1]; }
    if (dy < -.02) { const u = -1.6 / dy; return u < 60 ? [dx * u, 0, -5 + dz * u, 0, 1, 0, 0] : null; }
    return null;
  });
  // Light reaching point p from a random spot of the lamp.
  const path = (p, lx, size, u, v) => {
    let dx = lx + (u - .5) * size - p[0], dy = 4 - p[1], dz = -1 + (v - .5) * size - p[2];
    const l = Math.hypot(dx, dy, dz); dx /= l; dy /= l; dz /= l;
    const facing = dx * p[3] + dy * p[4] + dz * p[5];
    if (facing <= 0 || (!p[6] && hits(p[0], 1e-3, p[2], dx, dy, dz) > 0)) return 0;
    return facing * dy * 18 / (l * l);
  };
  let clean = null, key = '';
  const grid = (p, lx, size, n) => { let t = 0; for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) t += path(p, lx, size, (a + .5) / n, (b + .5) / n); return t / (n * n); };
  k.live(({ n, lamp, x }) => {
    const paths = 2 ** n, size = lamp * .3, lx = x * .3, rnd = k.random(5), id = `${lamp},${x}`;
    if (key !== id) { key = id; clean = scene.map(p => (p ? grid(p, lx, size, 8) : 0)); }
    let miss = 0, count = 0;
    scene.forEach((p, i) => {
      let v = 0;
      if (p) { for (let s = 0; s < paths; s++) v += path(p, lx, size, rnd(), rnd()); v /= paths; miss += Math.abs(v - clean[i]); count++; }
      const c = p ? 255 * Math.min(1, .05 + v * .75) ** .55 : 18, warm = p?.[6];
      img.data.set([c * (warm ? .35 : 1) + (warm ? 6 : 0), c * (warm ? .78 : .98), c * (warm ? .72 : .93), 255], i * 4);
    });
    g.putImageData(img, 0, 0);
    const grain = miss / count * 100, total = paths * count;
    k.$('[data-nout]').textContent = k.num(paths); k.$('[data-lampout]').textContent = lamp ? `${k.num(size, 1)} m` : L('a point', 'un point'); k.$('[data-xout]').textContent = `${k.num(lx, 1)} m`;
    if (!lamp) { k.say(L('No grain at all, with any number of paths. A lamp reduced to a point sends every path to the same place, and the shadow has a hard edge that no real lamp makes.', 'Aucun grain, quel que soit le nombre de rayons. Une lampe réduite à un point envoie chaque rayon au même endroit, et l’ombre a un bord dur qu’aucune vraie lampe ne donne.')); return; }
    const lead = L(`${k.num(total, 0)} paths, and a grain of ${k.num(grain, 1)}.`, `${k.num(total, 0)} rayons, et un grain de ${k.num(grain, 1)}.`);
    k.say(`${lead} ${n < 3 ? L('That is enough to see that the ball is well placed. Now move the slider two steps to the right.', 'C’est assez pour voir que la boule est bien placée. Avancez maintenant de deux crans.')
      : n < 7 ? L('Two steps mean four times the work for about half the grain. Look at the edge of the shadow: it cleans up last.', 'Deux crans, c’est quatre fois plus de travail pour environ deux fois moins de grain. Regardez le bord de l’ombre\u00a0: il se nettoie en dernier.')
        : L('Clean. If the lamp is in the wrong place, though, all of that work has to be done again.', 'C’est propre. Mais si la lampe est au mauvais endroit, tout ce travail est à refaire.')}`);
  });
});
