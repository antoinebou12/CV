// A grid of numbers, brought between 0 and 1, coloured by height, then drawn from back to front.
mini('terrain', k => {
  const N = 64, SIDE = 32, { L } = k, canvas = k.$('[data-canvas]'), ctx = canvas.getContext('2d'), turnIn = k.$('[data-in="turn"]');
  let seed = 7, last, grid, raw, mean, drag;
  const mix = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t);
  const build = ({ shape, layers }) => {
    const next = k.random(seed), dots = Array.from({ length: SIDE * SIDE }, () => next() * 2 - 1), shift = next() * 6;
    const dot = (x, y) => dots[(y % SIDE) * SIDE + (x % SIDE)];
    const one = (x, y) => {
      if (shape === 'waves') return Math.sin(x * 2.2 + shift) * Math.cos(y * 1.7 + shift);
      if (shape === 'rings') return Math.cos(Math.hypot(x - 1.5, y - 1.5) * 5 + shift);
      const i = Math.floor(x), j = Math.floor(y), u = ease(x - i), v = ease(y - j);
      return mix(mix(dot(i, j), dot(i + 1, j), u), mix(dot(i, j + 1), dot(i + 1, j + 1), u), v);
    };
    grid = Array.from({ length: N * N }, (_, n) => {
      let sum = 0;
      for (let l = 0; l < layers; l++) sum += one((n % N) / N * 3 * 2 ** l, Math.floor(n / N) / N * 3 * 2 ** l) / 2 ** l;
      return shape === 'steps' ? Math.round(sum * 2.5) / 2.5 : sum;
    });
    raw = [Math.min(...grid), Math.max(...grid)];
    grid = grid.map(h => (h - raw[0]) / (raw[1] - raw[0] || 1));
    mean = grid.reduce((a, b) => a + b, 0) / grid.length;
  };
  const colours = () => { const css = getComputedStyle(k.root); return ['c', 'a', 'b'].map(n => css.getPropertyValue(`--lab-${n}`).trim().match(/[\da-f]{2}/gi).map(h => parseInt(h, 16))); };
  const draw = ({ relief, turn }) => {
    const w = canvas.clientWidth, h = Math.round(Math.min(420, w * .72)), dpr = Math.min(2, devicePixelRatio || 1), S = Math.min(w * .69, h * 1.12), a = turn * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), ramp = colours();
    canvas.style.height = `${h}px`; canvas.width = w * dpr; canvas.height = h * dpr; ctx.scale(dpr, dpr);
    const lift = relief / 100 * S * .34;
    const at = n => { const x = (n % N) / (N - 1) - .5, y = Math.floor(n / N) / (N - 1) - .5; return [w / 2 + (x * c - y * s) * S, h * .6 + (x * s + y * c) * S * .52 - (grid[n] - .35) * lift]; };
    const P = grid.map((_, n) => at(n)), order = [];
    for (let j = 0; j < N - 1; j++) for (let i = 0; i < N - 1; i++) order.push([i * s + j * c, j * N + i]);
    order.sort((p, q) => p[0] - q[0]);
    for (const [, n] of order) {
      const corners = [n, n + 1, n + N + 1, n + N], t = corners.reduce((m, q) => m + grid[q], 0) / 4 * 2, i = Math.min(1, Math.floor(t));
      const slope = (grid[n + N + 1] - grid[n]) * (relief / 100) * 5, light = k.clamp(1 - slope, .6, 1.3);
      ctx.fillStyle = ctx.strokeStyle = `rgb(${ramp[i].map((v, ch) => Math.min(255, mix(v, ramp[i + 1][ch], t - i) * light) | 0).join()})`;
      ctx.beginPath(); corners.forEach((q, m) => ctx[m ? 'lineTo' : 'moveTo'](...P[q])); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
  };
  const tell = (v, what) => {
    const small = k.L(`from ${k.num(raw[0])} to ${k.num(raw[1])}`, `de ${k.num(raw[0])} à ${k.num(raw[1])}`);
    if (!last) return L('Hills and colours come from the same grid of numbers. Bring the relief down to zero.', 'Les collines et les couleurs viennent de la même grille de nombres. Ramenez le relief à zéro.');
    if (v.relief === 0) return L('The sheet is flat, and the colours still show every hill. They come from the numbers, not from the relief.', 'La feuille est plate, et les couleurs montrent encore chaque colline. Elles viennent des nombres, pas du relief.');
    if (what === 'turn') return L('No height is computed again. Only the point of view changes.', 'Aucune hauteur n’est recalculée. Seul le point de vue change.');
    if (what === 'relief') return L('Same numbers, same colours: only the relief is stretched.', 'Mêmes nombres, mêmes couleurs\u00a0: seul le relief est étiré.');
    if (what === 'layers') return v.layers === 1 ? L('One layer: only the large shapes are left.', 'Une seule couche\u00a0: il ne reste que les grandes formes.') : L(`${v.layers} layers: each one is twice as fine as the one before and half as high. The large shapes stay in place.`, `${v.layers} couches\u00a0: chacune est deux fois plus fine que la précédente et deux fois moins haute. Les grandes formes restent en place.`);
    return L(`The formula gives heights ${small}. Brought between 0 and 1, their average is ${k.num(mean)}, and the same colours fit any landscape.`, `La formule donne des hauteurs ${small}. Ramenées entre 0 et 1, elles ont une moyenne de ${k.num(mean)}, et les mêmes couleurs conviennent à tous les paysages.`);
  };
  const go = k.live(v => {
    const what = last && Object.keys(v).find(key => v[key] !== last[key]);
    if (!grid || what === 'shape' || what === 'layers') build(v);
    draw(v);
    k.$('[data-layersout]').textContent = v.layers; k.$('[data-reliefout]').textContent = k.pct(v.relief / 100); k.$('[data-turnout]').textContent = `${v.turn}°`;
    if (!last || what) k.say(tell(v, what));
    last = v;
  });
  k.$('[data-seed]').addEventListener('click', () => { seed++; build(last); draw(last); k.say(tell(last)); });
  canvas.addEventListener('pointerdown', e => { canvas.setPointerCapture(e.pointerId); drag = [e.clientX, +turnIn.value]; });
  canvas.addEventListener('pointermove', e => { if (canvas.hasPointerCapture(e.pointerId)) { turnIn.value = Math.round(((drag[1] - (e.clientX - drag[0]) * .5) % 360 + 360) % 360); turnIn.dispatchEvent(new Event('input', { bubbles: true })); } });
  new MutationObserver(go).observe(document.documentElement, { attributeFilter: ['class'] });
});
