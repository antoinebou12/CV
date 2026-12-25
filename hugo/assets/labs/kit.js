// Shared by the small demos: mini('name', k => { ... }) runs once per <div data-lab="name">.
window.mini = (name, run) => document.querySelectorAll(`[data-lab="${name}"]`).forEach(root => {
  const fr = document.documentElement.lang.startsWith('fr'), loc = fr ? 'fr-CA' : 'en-CA', NS = 'http://www.w3.org/2000/svg';
  const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)], out = $('[data-out]');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const el = (tag, attrs = {}, ...kids) => {
    const n = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    n.append(...kids);
    return n;
  };
  const k = {
    root, $, $$, fr, el, still,
    L: (en, f) => (fr ? f : en),
    num: (v, d = 2) => v.toLocaleString(loc, { maximumFractionDigits: d }),
    pct: (v, d = 0) => v.toLocaleString(loc, { style: 'percent', maximumFractionDigits: d }),
    clamp: (v, a, b) => Math.max(a, Math.min(b, v)),
    say: text => { if (out.textContent !== text) out.textContent = text; },
    // Same seed, same numbers: a demo can be replayed.
    random: seed => () => {
      seed = (seed + 0x6D2B79F5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    },
    // Controls carry data-in="name". draw(values) runs now, after each change and when the width changes.
    live(draw) {
      const value = i => (i.type === 'checkbox' ? i.checked : i.type === 'range' || i.type === 'number' ? +i.value : i.value);
      const read = () => Object.fromEntries($$('[data-in]').filter(i => i.type !== 'radio' || i.checked).map(i => [i.dataset.in, value(i)]));
      const go = () => draw(read());
      root.addEventListener('input', go);
      root.hidden = false;
      let w = root.clientWidth;
      new ResizeObserver(() => { if (root.clientWidth !== w) { w = root.clientWidth; go(); } }).observe(root);
      go();
      return go;
    },
    // An empty SVG that fills `box`, drawn in real pixels so text keeps its size on a phone.
    svg(box, h) {
      const w = Math.max(260, box.clientWidth), s = el('svg', { viewBox: `0 0 ${w} ${h}`, width: w, height: h, 'aria-hidden': 'true' });
      box.replaceChildren(s);
      return { s, w, h };
    },
    // Lines over a shared x. series: [{ y: [numbers], c: 'a' | 'b' | 'c' }]; log for growth; x: [left label, right label].
    lines(box, { series, h = 260, log = false, fmt = v => k.num(v, 0), x = ['', ''], min, max }) {
      const { s, w } = k.svg(box, h), all = series.flatMap(l => l.y).filter(Number.isFinite), f = log ? v => Math.log(Math.max(v, 1e-9)) : v => v;
      let lo = min ?? Math.min(...all), hi = max ?? Math.max(...all);
      if (lo === hi) { lo -= 1; hi += 1; }
      const L = 8, R = w - 8, T = 22, B = h - 26;
      const X = (i, n) => L + (R - L) * i / Math.max(1, n - 1), Y = v => k.clamp(B - (B - T) * (f(v) - f(lo)) / (f(hi) - f(lo)), T - 4, B + 4);
      for (const v of [lo, hi]) s.append(el('line', { x1: L, x2: R, y1: Y(v), y2: Y(v), class: 'grid' }), el('text', { x: L, y: Y(v) + (v === hi ? -6 : 18) }, fmt(v)));
      s.append(el('text', { x: L + 90, y: B + 18 }, x[0]), el('text', { x: R, y: B + 18, 'text-anchor': 'end' }, x[1]));
      for (const l of series) s.append(el('path', { d: l.y.map((v, i) => `${i ? 'L' : 'M'}${X(i, l.y.length).toFixed(1)} ${Y(v).toFixed(1)}`).join(''), class: `line ${l.c}` }));
      return { s, X, Y, w, L, R, T, B };
    },
    // Runs frame(ms since last) only while the demo is on screen. A [data-pause] button stops it; it starts paused if motion is reduced.
    loop(frame) {
      let on = !still.matches, seen = false, last = 0, id = 0;
      const b = $('[data-pause]');
      const wake = () => { if (!id && on && seen && !document.hidden) id = requestAnimationFrame(tick); };
      const tick = t => { id = 0; frame(Math.min(50, last ? t - last : 16)); last = t; wake(); };
      const label = () => { if (b) b.textContent = on ? 'Pause' : k.L('Play', 'Lecture'); };
      b?.addEventListener('click', () => { on = !on; last = 0; label(); wake(); });
      new IntersectionObserver(e => { seen = e[0].isIntersecting; last = 0; wake(); }).observe(root);
      document.addEventListener('visibilitychange', () => { last = 0; wake(); });
      label();
    },
  };
  // French questions such as "A-t-elle" must not break at a hyphen: a word joiner follows each one.
  const ask = $('.demo-ask');
  if (fr && ask && !ask.children.length) ask.textContent = ask.textContent.replace(/-/g, '-\u2060');
  run(k);
});
