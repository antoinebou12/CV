// anisotropic_mu_eff_f in ipc-toolkit, src/ipc/friction/smooth_mu.cpp: mu_eff = |(mu0 t0, mu1 t1)|, and the force points against the sliding.
mini('friction', k => {
  const N = 10, plot = k.$('[data-plot]'), turn = k.$('[data-in="angle"]');
  let cx = 0, cy = 0;
  const arrow = (s, x, y, cls) => {
    const len = Math.hypot(x, y), ux = x / len, uy = y / len, h = Math.min(13, len), bx = x - ux * h, by = y - uy * h;
    s.append(
      k.el('line', { x1: cx, y1: cy, x2: cx + bx, y2: cy + by, class: `arrow ${cls}` }),
      k.el('path', { d: `M${cx + x} ${cy + y}L${cx + bx - uy * 7} ${cy + by + ux * 7}L${cx + bx + uy * 7} ${cy + by - ux * 7}Z`, class: `head ${cls}` }));
  };
  k.live(({ angle, m0, m1 }) => {
    const { s, w, h } = k.svg(plot, 300), R = Math.min(126, w / 2 - 74), a = angle * Math.PI / 180, mu = t => Math.hypot(m0 * Math.cos(t), m1 * Math.sin(t)), m = mu(a), f = m * N;
    cx = w / 2; cy = h / 2;
    const curve = p => Array.from({ length: 181 }, (_, i) => { const [x, y] = p(i * Math.PI / 90); return `${i ? 'L' : 'M'}${(cx + x * R).toFixed(1)} ${(cy - y * R).toFixed(1)}`; }).join('');
    s.append(
      k.el('line', { x1: cx - R - 16, x2: cx + R + 16, y1: cy, y2: cy, class: 'grid' }), k.el('line', { x1: cx, x2: cx, y1: 4, y2: h - 4, class: 'grid' }),
      k.el('text', { x: cx + R + 20, y: cy + 5 }, k.L('1st axis', '1er axe')), k.el('text', { x: cx + 8, y: 14 }, k.L('2nd axis', '2e axe')),
      k.el('path', { d: curve(t => [m0 * Math.cos(t), m1 * Math.sin(t)]), class: 'line c' }),
      k.el('path', { d: curve(t => [mu(t) * Math.cos(t), mu(t) * Math.sin(t)]), class: 'line a' }),
      k.el('circle', { cx, cy, r: m * R, class: 'same' }));
    arrow(s, Math.cos(a) * R, -Math.sin(a) * R, 'go');
    arrow(s, -Math.cos(a) * m * R, Math.sin(a) * m * R, 'b');
    s.append(k.el('circle', { cx: cx + m0 * Math.cos(a) * R, cy: cy - m1 * Math.sin(a) * R, r: 6, class: 'fc point' }));
    k.$('[data-aout]').textContent = `${angle}°`; k.$('[data-m0out]').textContent = k.num(m0); k.$('[data-m1out]').textContent = k.num(m1);
    const c = k.num(Math.abs(Math.cos(a))), n = k.num(Math.abs(Math.sin(a))), sum = `√((${k.num(m0)} × ${c})² + (${k.num(m1)} × ${n})²) = ${k.num(m)}`;
    const same = m0 === m1 ? k.L(' With two equal coefficients the curve is a circle, and the direction no longer matters.', ' Avec deux coefficients égaux, la courbe est un cercle et la direction ne compte plus.') : '';
    k.say(k.L(`At ${angle}°, friction resists with up to ${k.num(f, 1)} N, straight against the motion. Coefficient: ${sum}.`, `À ${angle}°, le frottement résiste avec au plus ${k.num(f, 1)} N, droit contre le mouvement. Coefficient : ${sum}.`) + same);
  });
  const aim = e => {
    const r = plot.firstElementChild.getBoundingClientRect(), x = e.clientX - r.left - cx, y = r.top + cy - e.clientY;
    if (Math.hypot(x, y) < 12) return;
    turn.value = Math.round((Math.atan2(y, x) * 180 / Math.PI + 360) % 360);
    turn.dispatchEvent(new Event('input', { bubbles: true }));
  };
  plot.addEventListener('pointerdown', e => { if (e.button) return; plot.setPointerCapture(e.pointerId); aim(e); });
  plot.addEventListener('pointermove', e => { if (plot.hasPointerCapture(e.pointerId)) aim(e); });
});
