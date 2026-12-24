// The wear rule of accumulate() in WearTrailsExperiments, docs/js/main-clean-complete.js: K × friction × pressure × distance, times a bonus for keeping the same direction.
mini('wear', k => {
  const W = 120, H = 56, CELL = 0.05, CUT = 28, K = 0.15, G = 9.81; // cells, metres, the repository's K
  const floor = k.$('[data-floor]'), ctx = floor.getContext('2d'), plot = k.$('[data-plot]'), small = document.createElement('canvas');
  small.width = W; small.height = H;
  // Left trail: eight strokes, always downwards. Right trail: eight strokes, down and up in turn.
  const both = () => Array.from({ length: 8 }, (_, i) => [[34, 10], [34, 46]]).concat(Array.from({ length: 8 }, (_, i) => (i % 2 ? [[86, 46], [86, 10]] : [[86, 10], [86, 46]])));
  let path = both(), at = [86, 10], own = false, set;
  const simulate = ({ mass, mu, side }) => {
    const wear = new Float32Array(W * H), dx = new Float32Array(W * H), dy = new Float32Array(W * H), habit = new Float32Array(W * H).fill(0.01);
    const base = K * mu * (mass * G / (side * CELL) ** 2);
    let far = 0;
    for (const s of path) for (let i = 1; i < s.length; i++) {
      const vx = s[i][0] - s[i - 1][0], vy = s[i][1] - s[i - 1][1], len = Math.hypot(vx, vy), n = Math.ceil(len), nx = vx / len, ny = vy / len;
      far += len * CELL;
      if (mu > 0) for (let j = 1; j <= n; j++) {
        const x0 = Math.round(s[i - 1][0] + vx * j / n - side / 2), y0 = Math.round(s[i - 1][1] + vy * j / n - side / 2);
        for (let y = Math.max(0, y0); y < Math.min(H, y0 + side); y++) for (let x = Math.max(0, x0); x < Math.min(W, x0 + side); x++) {
          const c = y * W + x, m = Math.hypot(dx[c], dy[c]);
          let bonus = 1;
          if (m > 0.01) {
            if ((nx * dx[c] + ny * dy[c]) / m >= 0.7) { bonus = 1 + habit[c] * 2; habit[c] = Math.min(1, habit[c] + 0.05); } else habit[c] = 0.01;
          }
          const add = base * (len / n) * CELL * bonus;
          wear[c] += add;
          const mix = add / (wear[c] + add);
          dx[c] += (nx - dx[c]) * mix; dy[c] += (ny - dy[c]) * mix;
        }
      }
    }
    return { wear, far };
  };
  const draw = k.live(v => {
    set = v;
    const { wear, far } = simulate(v), css = getComputedStyle(k.root), paint = css.getPropertyValue('--lab-b').trim(), ink = css.getPropertyValue('--text-strong').trim();
    const top = Math.max(0.01, ...wear), img = small.getContext('2d'), row = wear.slice(CUT * W, CUT * W + W), max = (a, b) => Math.max(...row.slice(a, b));
    img.clearRect(0, 0, W, H); img.fillStyle = paint;
    wear.forEach((w, c) => { if (w > 0) { img.globalAlpha = 0.12 + 0.88 * w / top; img.fillRect(c % W, c / W | 0, 1, 1); } });
    const w = plot.clientWidth, h = Math.round(w * H / W), d = devicePixelRatio || 1, u = w / W;
    floor.width = w * d; floor.height = h * d; floor.style.height = `${h}px`;
    ctx.setTransform(d, 0, 0, d, 0, 0); ctx.imageSmoothingEnabled = false; ctx.drawImage(small, 0, 0, w, h);
    ctx.strokeStyle = ink; ctx.lineWidth = 1.5; ctx.setLineDash([3, 5]); ctx.beginPath(); ctx.moveTo(0, (CUT + 0.5) * u); ctx.lineTo(w, (CUT + 0.5) * u); ctx.stroke();
    ctx.setLineDash([]); ctx.lineWidth = 2.5; ctx.strokeRect((at[0] - v.side / 2) * u, (at[1] - v.side / 2) * u, v.side * u, v.side * u);
    const { s } = k.svg(plot, 130), deep = Math.max(...row), full = Math.max(120, deep), Y = z => 14 + 96 * z / full, line = [...row].map((z, x) => `L${(x * u).toFixed(1)} ${Y(z).toFixed(1)}L${((x + 1) * u).toFixed(1)} ${Y(z).toFixed(1)}`).join('');
    s.append(k.el('path', { d: `M0 14${line}L${w} 14L${w} 128L0 128Z`, class: 'ground' }), k.el('line', { x1: 0, x2: w, y1: 14, y2: 14, class: 'grid' }), k.el('path', { d: `M0 14${line}`, class: 'line b' }));
    k.$('[data-massout]').textContent = `${k.num(v.mass, 1)} kg`; k.$('[data-muout]').textContent = k.num(v.mu); k.$('[data-sideout]').textContent = `${k.num(v.side * CELL * 100, 0)} cm`;
    if (!v.mu) return k.say(k.L('Friction is zero, so nothing wears, whatever the mass. The original page also starts this way.', 'Le frottement est nul, donc rien ne s’use, peu importe la masse. La page d’origine démarre aussi comme ça.'));
    const pa = k.num(v.mass * G / (v.side * CELL) ** 2, 0), l = max(0, 60), r = max(60, W);
    if (own) k.say(k.L(`The block slid ${k.num(far, 1)} m and presses with ${pa} Pa. Deepest wear on the cut: ${k.num(deep, 0)}.`, `Le bloc a glissé sur ${k.num(far, 1)} m et appuie avec ${pa} Pa. Usure maximale sur la coupe : ${k.num(deep, 0)}.`));
    else k.say(k.L(`Same block, same distance. The left trail always goes the same way and reaches ${k.num(l, 0)}. The right one goes back and forth and stops at ${k.num(r, 0)}. The block presses with ${pa} Pa.`, `Même bloc, même distance. La trace de gauche va toujours dans le même sens et atteint ${k.num(l, 0)}. Celle de droite fait l’aller-retour et s’arrête à ${k.num(r, 0)}. Le bloc appuie avec ${pa} Pa.`));
  });
  const place = p => [k.clamp(p[0], set.side / 2, W - set.side / 2), k.clamp(p[1], set.side / 2, H - set.side / 2)];
  const mine = () => { if (!own) { own = true; path = []; } };
  const slide = p => { p = place(p); if (Math.hypot(p[0] - at[0], p[1] - at[1]) < 1) return; path.at(-1).push(p); at = p; draw(); };
  const cell = e => { const b = floor.getBoundingClientRect(); return [(e.clientX - b.left) / b.width * W, (e.clientY - b.top) / b.height * H]; };
  floor.addEventListener('pointerdown', e => { if (e.button) return; floor.setPointerCapture(e.pointerId); });
  floor.addEventListener('pointermove', e => {
    if (!floor.hasPointerCapture(e.pointerId)) return;
    if (!floor.dataset.down) { floor.dataset.down = '1'; mine(); at = place(cell(e)); path.push([at]); draw(); } else slide(cell(e));
  });
  for (const end of ['pointerup', 'pointercancel']) floor.addEventListener(end, () => { delete floor.dataset.down; });
  floor.addEventListener('keydown', e => {
    const m = { ArrowLeft: [-2, 0], ArrowRight: [2, 0], ArrowUp: [0, -2], ArrowDown: [0, 2] }[e.key];
    if (!m) return;
    e.preventDefault(); mine();
    if (!path.length) path.push([at]);
    slide([at[0] + m[0], at[1] + m[1]]);
  });
  k.$('[data-clear]').addEventListener('click', () => { own = true; path = []; at = [60, 28]; draw(); });
  k.$('[data-both]').addEventListener('click', () => { own = false; path = both(); at = [86, 10]; draw(); });
  new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
});
