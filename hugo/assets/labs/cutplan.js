mini('cutplan', k => {
  const L = k.L, B = 122, EPS = 1e-6, board = k.$('[data-board]'), kerfIn = k.$('[data-in="kerf"]');
  const PANEL = L('panel', 'panneau'), CROSS = L('cross piece', 'traverse'), FOOT = L('foot', 'pied');
  // Name, x, y, width, height in centimetres. On paper the widths and the heights add up to exactly 122.
  const PAPER = [[PANEL, 0, 0, 40, 110], [PANEL, 40, 0, 40, 110], [CROSS, 80, 0, 14, 60], [CROSS, 94, 0, 14, 60], [CROSS, 108, 0, 14, 60], [FOOT, 0, 110, 40, 12], [FOOT, 40, 110, 40, 12]];
  const ANSWER = [[0, 0], [40, 0], [80, 0], [80, 60], [94, 0], [94, 60, 1], [108, 0, 1]];
  let parts, own = false, on = 6, saw = .3, grab = null;
  const load = turned => { parts = PAPER.map(([name, x, y, w, h], i) => { const [ax, ay, t] = turned ? ANSWER[i] : [x, y, 0]; return { name, x: ax, y: ay, w: t ? h : w, h: t ? w : h, turn: t ? 1 : 0 }; }); };
  const gaps = (a, b) => [Math.max(a.x - b.x - b.w, b.x - a.x - a.w), Math.max(a.y - b.y - b.h, b.y - a.y - a.h)];
  const near = (a, b) => gaps(a, b).every(g => g < saw - EPS);
  const outside = a => a.x < -EPS || a.y < -EPS || a.x + a.w > B + EPS || a.y + a.h > B + EPS;
  // Push neighbours apart, always to the right or down, until the blade fits between them.
  const settle = () => {
    for (let n = 0; n < 30; n++) for (const a of parts) for (const b of parts) {
      if (a === b || !near(a, b)) continue;
      const gap = gaps(a, b);
      if (gap[0] >= gap[1]) { if (b.x > a.x) b.x = a.x + a.w + saw; } else if (b.y > a.y) b.y = a.y + a.h + saw;
    }
  };
  const stops = (a, axis) => {
    const size = axis === 'x' ? 'w' : 'h';
    return [0, B - a[size], ...parts.filter(b => b !== a).flatMap(b => [b[axis], b[axis] + b[size] + saw, b[axis] - a[size] - saw])];
  };
  const inside = a => { a.x = k.clamp(a.x, -3, B + 3 - a.w); a.y = k.clamp(a.y, -3, B + 3 - a.h); };
  const nodes = PAPER.map((q, i) => {
    const body = k.el('g', { class: 'body' }), g = k.el('g', { class: 'part', tabindex: 0, role: 'button', 'data-i': i }, body), [name, , , w, h] = q, tall = h > w;
    body.append(k.el('rect', { width: w, height: h, class: 'face' }));
    if (i < 2) for (let n = 0; n < 5; n++) body.append(k.el('path', { d: `M1.4 ${12.8 + n * 20}L21 ${24 + n * 20}`, class: 'slot' }));
    const t = k.el('text', { x: 0, y: 0, class: 'row name', 'text-anchor': 'middle', transform: `translate(${i < 2 ? 32 : w / 2} ${h / 2}) rotate(${tall ? -90 : 0}) translate(0 1.6)` }, `${name} ${k.num(Math.max(w, h))} × ${k.num(Math.min(w, h))}`);
    body.append(t);
    return g;
  });
  board.append(k.el('rect', { width: B, height: B, class: 'sheet' }), ...nodes);
  const tell = (bad, out, close) => {
    const mm = `${k.num(saw * 10, 1)}\u00a0mm`;
    if (!bad.size) return !own && saw === 0 ? L('Without a saw, everything fits: 40 + 40 + 14 + 14 + 14 is 122 cm, the exact width of the board. Real blades are not that polite.', 'Sans scie, tout entre\u00a0: 40 + 40 + 14 + 14 + 14 font 122 cm, la largeur exacte du panneau. Une vraie lame est moins polie.')
      : L(`All seven parts fit, with ${mm} for the blade between them. Same board, same parts, another order.`, `Les sept pièces entrent, avec ${mm} pour la lame entre elles. Même panneau, mêmes pièces, un autre ordre.`);
    if (!own) return L(`On paper, 40 + 40 + 14 + 14 + 14 is exactly 122 cm. With a blade of ${mm}, four cuts push the last cross piece ${k.num(saw * 4, 1)} cm off the board, and both feet hang over the bottom edge.`, `Sur papier, 40 + 40 + 14 + 14 + 14 font exactement 122 cm. Avec une lame de ${mm}, quatre coupes poussent la dernière traverse ${k.num(saw * 4, 1)} cm hors du panneau, et les deux pieds dépassent en bas.`);
    const left = 7 - bad.size, a = out ? L(`${out} ${out > 1 ? 'parts stick' : 'part sticks'} out of the board.`, `${out} ${out > 1 ? 'pièces dépassent' : 'pièce dépasse'} du panneau.`) : '', b = close ? L(`${close} ${close > 1 ? 'pairs leave' : 'pair leaves'} less than ${mm} for the blade.`, `${close} ${close > 1 ? 'paires laissent' : 'paire laisse'} moins de ${mm} à la lame.`) : '';
    return L(`${left} of 7 parts are well placed. ${a} ${b}`, `${left} ${left > 1 ? 'pièces sont bien placées' : 'pièce est bien placée'} sur 7. ${a} ${b}`).trim();
  };
  const draw = () => {
    const bad = new Set(), out = parts.filter(outside);
    let close = 0;
    out.forEach(a => bad.add(a));
    parts.forEach((a, i) => parts.slice(i + 1).forEach(b => { if (near(a, b)) { close++; bad.add(a); bad.add(b); } }));
    parts.forEach((a, i) => {
      const g = nodes[i], state = bad.has(a) ? L('does not fit', 'n’entre pas') : L('fits', 'bien placée');
      g.setAttribute('transform', `translate(${a.x} ${a.y})`);
      g.firstChild.setAttribute('transform', a.turn ? `translate(${a.w} 0) rotate(90)` : '');
      g.classList.toggle('bad', bad.has(a)); g.classList.toggle('on', i === on);
      g.setAttribute('aria-pressed', i === on);
      g.setAttribute('aria-label', `${a.name} ${k.num(a.w)} × ${k.num(a.h)} cm, ${k.num(a.x, 1)}, ${k.num(a.y, 1)}, ${state}`);
    });
    k.$('[data-kerfout]').textContent = `${k.num(saw * 10, 1)}\u00a0mm`;
    k.say(tell(bad, out.length, close));
  };
  const choose = i => { on = i; board.append(nodes[i]); };
  const mine = () => { own = true; };
  const turn = () => {
    const a = parts[on], w = a.w;
    a.x += (a.w - a.h) / 2; a.y += (a.h - a.w) / 2; a.w = a.h; a.h = w; a.turn = a.turn ? 0 : 1;
    inside(a); mine(); draw();
  };
  load();
  k.live(v => { saw = v.kerf / 10; if (!own) load(); settle(); draw(); });
  k.$('[data-turn]').addEventListener('click', turn);
  k.$('[data-reset]').addEventListener('click', () => { own = false; load(); settle(); draw(); });
  k.$('[data-answer]').addEventListener('click', () => { mine(); load(true); settle(); draw(); });
  const spot = e => { const r = board.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 130 - 4, (e.clientY - r.top) / r.height * 130 - 4]; };
  nodes.forEach((g, i) => {
    g.addEventListener('focus', () => { if (on !== i) { on = i; draw(); } });
    g.addEventListener('pointerdown', e => {
      if (e.button) return;
      // On a touch screen the first tap chooses, so a finger can still scroll the page over the board.
      const ready = e.pointerType === 'mouse' || on === i;
      choose(i); draw();
      if (ready) { const [x, y] = spot(e); grab = [x - parts[i].x, y - parts[i].y]; g.setPointerCapture(e.pointerId); }
    });
    g.addEventListener('pointermove', e => { if (grab && on === i) { const [x, y] = spot(e), a = parts[i]; a.x = x - grab[0]; a.y = y - grab[1]; inside(a); mine(); draw(); } });
    for (const end of ['pointerup', 'pointercancel']) g.addEventListener(end, () => {
      if (!grab) return;
      grab = null;
      const a = parts[i];
      for (const axis of ['x', 'y']) { const s = stops(a, axis).filter(v => Math.abs(v - a[axis]) <= 3).sort((p, q) => Math.abs(p - a[axis]) - Math.abs(q - a[axis])); if (s.length) a[axis] = s[0]; }
      inside(a); draw();
    });
    g.addEventListener('keydown', e => {
      const m = { ArrowLeft: ['x', -1], ArrowRight: ['x', 1], ArrowUp: ['y', -1], ArrowDown: ['y', 1] }[e.key], a = parts[i];
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key.toLowerCase() === 'r') { on = i; turn(); return; }
      if (!m) return;
      e.preventDefault(); on = i;
      // One centimetre at a time, stopping early where an edge or a neighbour lines up.
      const axis = m[0], d = m[1], step = e.shiftKey ? 10 : 1, met = stops(a, axis).map(v => (v - a[axis]) * d).filter(v => v > EPS && v < step);
      a[axis] += d * (met.length ? Math.min(...met) : step);
      inside(a); mine(); draw();
    });
  });
});
