// The pawn and the 70 support pillars come from ChitUI's own tests and code. Each layer is cut here the way app/studio/slicing.py does it: row by row, counting outlines.
mini('resinslice', k => {
  const PILLARS = [[0.0,0.0,28.5,27.5],[0.09,-0.57,9.9,5.0],[-7.62,-7.51,5.0,0.0],[2.65,1.58,5.0,0.0],[7.73,3.13,5.0,0.0],[-6.35,-3.2,27.5,16.08],[-5.18,-0.07,30.6,27.5],[-5.62,-6.67,9.9,5.0],[-6.32,4.66,9.9,5.0],[-2.73,-1.39,29.19,27.5],[1.89,-5.17,27.5,21.5],[3.94,6.64,27.5,14.07],[-4.52,4.06,5.0,0.0],[-4.41,-9.7,5.0,0.0],[10.67,-2.46,5.0,0.0],[-0.3,11.72,5.0,0.0],[5.08,-4.77,9.9,5.0],[2.28,-6.77,9.9,5.0],[5.08,-6.53,5.0,0.0],[2.99,0.85,29.19,27.5],[5.29,-1.65,9.9,5.0],[-1.62,6.98,5.0,0.0],[-3.23,7.78,9.9,5.0],[2.08,4.5,9.9,5.0],[6.71,-2.1,27.5,16.34],[1.43,-6.31,5.0,0.0],[-8.7,1.46,9.9,5.0],[-4.0,-1.74,9.9,5.0],[-10.77,-0.23,5.0,0.0],[-1.14,-4.62,9.9,5.0],[-3.02,-5.6,27.5,18.58],[-3.8,1.19,27.5,26.57],[-4.55,-0.91,5.0,0.0],[7.59,8.37,5.0,0.0],[0.23,-11.39,5.0,0.0],[-1.31,2.53,5.0,0.0],[-7.03,0.44,27.5,16.33],[-8.05,2.24,5.0,0.0],[3.08,7.58,5.0,0.0],[-1.03,-1.6,5.0,0.0],[2.74,3.94,30.26,27.5],[1.23,-5.16,30.71,27.5],[8.27,2.05,9.9,5.0],[-1.27,4.46,27.5,24.37],[3.06,7.75,9.9,5.0],[-1.91,3.29,9.9,5.0],[5.47,-3.46,5.0,0.0],[4.29,-1.87,30.16,27.5],[-4.48,9.97,5.0,0.0],[5.15,-0.26,5.0,0.0],[9.98,5.77,5.0,0.0],[-11.16,-3.58,5.0,0.0],[-4.13,-4.58,5.0,0.0],[-2.52,-7.67,9.9,5.0],[11.31,1.65,5.0,0.0],[4.51,-9.8,5.0,0.0],[5.81,0.96,27.5,20.23],[-7.38,8.11,5.0,0.0],[8.69,-7.58,5.0,0.0],[4.25,10.79,5.0,0.0],[5.02,5.09,5.0,0.0],[-4.78,4.96,27.5,16.9],[5.47,5.96,9.9,5.0],[6.61,4.07,27.5,13.96],[-7.49,-2.38,9.9,5.0],[-0.19,-2.91,27.5,10.0],[5.3,-5.08,27.5,15.39],[8.17,-0.71,5.0,0.0],[-9.33,4.95,5.0,0.0],[-8.04,-2.89,5.0,0.0]];
  const { L } = k, view = k.$('[data-plot]'), strip = k.$('[data-row-plot]'), W = 218.88, D = 122.88, PX = 11520, PY = 5120, STEP = .05;
  const slope = (z, [z0, r0], [z1, r1]) => r0 + (r1 - r0) * (z - z0) / (z1 - z0);
  // Pillar outline, from the plate (or the model below) to its thin tip: [height, radius].
  const rings = ([, , z, floor]) => {
    const h = z - floor, r = h < 25 ? .5 : .8, cone = Math.min(2, h * .4), pad = Math.min(.6, h * .3), foot = Math.min(1, h * .25);
    const a = floor === 0 ? [[0, r * 4], [pad, r * 3], [pad + .05, r]] : [[floor - .15, .25], [floor + foot, r]];
    if (z - cone > a.at(-1)[0] + .05) a.push([z - cone, r]);
    return [...a, [z + .15, .2]];
  };
  const POSTS = PILLARS.map(p => ({ x: p[0], y: p[1], rings: rings(p) }));
  const pawn = (z, up) => {
    const h = z - up, out = [];
    if (h > 0 && h < 5) out.push(12);
    if (h > 4.9 && h < 34.9) out.push(9 * (1 - (h - 4.9) / 30));
    if (h > 22.5 && h < 25.5) out.push(8);
    if (h > 23.5 && h < 38.5) out.push(Math.sqrt(7.5 ** 2 - (h - 31) ** 2));
    return out.map(r => ({ x: 0, y: 0, r, part: true }));
  };
  const posts = z => POSTS.flatMap(p => {
    const i = p.rings.findIndex((q, n) => n && z >= p.rings[n - 1][0] && z < q[0]);
    return i < 0 ? [] : [{ x: p.x, y: p.y, r: slope(z, p.rings[i - 1], p.rings[i]) }];
  });
  // Where one row enters (+1) and leaves (-1) each outline, from left to right.
  const crossings = (circles, y) => circles.flatMap(c => {
    const d = c.r ** 2 - (y - c.y) ** 2;
    return d <= 0 ? [] : [[c.x - Math.sqrt(d), 1], [c.x + Math.sqrt(d), -1]];
  }).sort((a, b) => a[0] - b[0]);
  const measure = circles => {
    let runs = 0, lit = 0;
    for (let row = 0; row < PY; row++) {
      const y = (.5 - (row + .5) / PY) * D;
      if (Math.abs(y) > 16) continue;
      let n = 0, from = 0;
      for (const [x, s] of crossings(circles, y)) { if (!n) from = x; n += s; if (!n) { const px = Math.round((x - from) / W * PX); if (px > 0) { runs++; lit += px; } } }
    }
    return { runs, lit };
  };
  k.live(v => {
    const up = v.supports ? 5 : 0, layers = v.supports ? 870 : 770, slider = k.$('[data-in="layer"]');
    slider.max = layers;
    const layer = Math.min(v.layer, layers), z = (layer - .5) * STEP, circles = [...pawn(z, up), ...(v.supports ? posts(z) : [])], cross = crossings(circles, v.row);
    k.$('[data-layerout]').textContent = L(`${layer} of ${layers}`, `${layer} sur ${layers}`);
    k.$('[data-rowout]').textContent = `${k.num(v.row, 1)} mm`;
    const { s, w } = k.svg(view, 300), half = w / 2, S = Math.min(half / 34, 6.2), cx = half / 2, X = x => cx + x * S, Z = h => 288 - h * S;
    if (v.supports) for (const p of POSTS) s.append(k.el('path', { class: 'post', d: 'M' + [...p.rings.map(([h, r]) => [X(p.x - r), Z(h)]), ...p.rings.toReversed().map(([h, r]) => [X(p.x + r), Z(h)])].map(q => q.map(n => n.toFixed(1)).join(' ')).join('L') + 'Z' }));
    s.append(k.el('rect', { x: X(-12), y: Z(up + 5), width: 24 * S, height: 5 * S, class: 'pawn' }), k.el('path', { d: `M${X(-9)} ${Z(up + 4.9)}L${X(0)} ${Z(up + 34.9)}L${X(9)} ${Z(up + 4.9)}Z`, class: 'pawn' }), k.el('rect', { x: X(-8), y: Z(up + 25.5), width: 16 * S, height: 3 * S, class: 'pawn' }), k.el('circle', { cx: X(0), cy: Z(up + 31), r: 7.5 * S, class: 'pawn' }));
    s.append(k.el('line', { x1: 4, x2: half - 8, y1: Z(0), y2: Z(0), class: 'grid' }), k.el('line', { x1: 4, x2: half - 8, y1: Z(z), y2: Z(z), class: 'cut' }));
    const size = Math.min(half - 8, 276), T = size / 31, ox = half + (half - size) / 2 + size / 2, oy = 8 + size / 2;
    s.append(k.el('rect', { x: ox - size / 2, y: oy - size / 2, width: size, height: size, class: 'screen' }));
    for (const c of circles) s.append(k.el('circle', { cx: ox + c.x * T, cy: oy - c.y * T, r: c.r * T, class: 'light' }));
    s.append(k.el('line', { x1: ox - size / 2, x2: ox + size / 2, y1: oy - v.row * T, y2: oy - v.row * T, class: 'cut' }));
    // The count along the row, as steps.
    const p = k.svg(strip, 112), R = x => 8 + (x + 15.5) / 31 * (p.w - 16);
    let n = 0, top = 0, at = -15.5, d = `M${R(-15.5)} 84`, runs = 0;
    const counts = [];
    for (const [x, sign] of [...cross, [15.5, 0]]) { if (x - at > .02) counts.push([at, x, n]); if (n > 0 && n + sign === 0) runs++; n += sign; at = x; top = Math.max(top, n); }
    const y = m => 84 - m * Math.min(20, 60 / Math.max(top, 1));
    for (const [a, b, m] of counts) {
      if (m) p.s.append(k.el('rect', { x: R(a), y: y(m), width: R(b) - R(a), height: 84 - y(m), class: 'solid' }));
      d += `L${R(a).toFixed(1)} ${y(m).toFixed(1)}L${R(b).toFixed(1)} ${y(m).toFixed(1)}`;
      if (R(b) - R(a) > 14) p.s.append(k.el('text', { x: (R(a) + R(b)) / 2, y: y(m) - 5, class: 'mid' }, String(m)));
    }
    p.s.append(k.el('path', { d, class: 'line a' }), k.el('text', { x: 8, y: 106 }, L('Outlines open at each point of the row', 'Contours ouverts en chaque point de la rangée')));
    const m = measure(circles), num = x => k.num(x, 0), most = L(['nothing', 'one outline', 'two outlines', 'three outlines', 'four outlines'], ['rien', 'un contour', 'deux contours', 'trois contours', 'quatre contours'])[top] ?? num(top);
    k.say(L(
      `Layer ${layer}, ${k.num(z, 1)} mm above the plate. The printer’s screen has 59 million pixels, and ${num(m.lit)} of them light up. ChitUI stores them as ${num(m.runs)} lit ${m.runs === 1 ? 'run' : 'runs'}. ${top ? `On the chosen row, the light is on wherever the count is above zero: ${runs} ${runs === 1 ? 'run' : 'runs'} here.` : 'The chosen row crosses nothing, so it stays dark.'}${top > 1 ? ` At its deepest point, ${most} overlap, and the part stays solid.` : ''}`,
      `Couche ${layer}, à ${k.num(z, 1)} mm du plateau. L’écran de l’imprimante a 59 millions de pixels, et ${num(m.lit)} s’allument. ChitUI les garde sous forme de ${num(m.runs)} ${m.runs === 1 ? 'suite allumée' : 'suites allumées'}. ${top ? `Sur la rangée choisie, la lumière est allumée partout où le compte dépasse zéro : ${runs} ${runs === 1 ? 'suite' : 'suites'} ici.` : 'La rangée choisie ne croise rien : elle reste éteinte.'}${top > 1 ? ` Au plus profond, ${most} se superposent, et la pièce reste pleine.` : ''}`));
  });
});
