// A block on a slope: it slides when tan(tilt) > grip, and then covers g (sin - grip cos) / 2 metres in the first second.
// The same ramp opens in Dimension Studio: it reads ?scene= as base64url JSON (scene files of version 2, which it still opens).
// No `const { a } = f(b)` below: the minifier moves such a line ahead of the `b` it needs.
mini('ramp', k => {
  const G = 9.81, LONG = 2.6, THICK = 0.16, START = -2, W = 0.36, H = 0.24; // metres; half sizes, as in the scene
  const plot = k.$('[data-plot]'), open = k.$('[data-open]'), drop = k.$('[data-drop]'), base = JSON.parse(k.root.dataset.scene);
  let frame = 0, block, now;

  const link = (tilt, grip) => {
    const scene = structuredClone(base), ramp = scene.nodes[1], box = scene.nodes[2], a = tilt * Math.PI / 180, up = THICK + H + 0.002;
    const r = v => Math.round(v * 1e4) / 1e4, y = r(0.4 + LONG * Math.sin(a));
    ramp.position = [0, y, 0];
    box.position = [r(START * Math.cos(a) + up * Math.sin(a)), r(y - START * Math.sin(a) + up * Math.cos(a)), 0];
    // The Studio takes the square root of the two materials multiplied: the same value on both gives that value.
    for (const n of [ramp, box]) { n.rotation_deg = [0, 0, -tilt]; n.physics.friction = grip; }
    const text = btoa(JSON.stringify(scene)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return `${k.root.dataset.url}?scene=${text}`;
  };
  const place = seconds => block.setAttribute('transform', `translate(${(now.x + now.acc * seconds * seconds / 2 * now.u).toFixed(1)} 0)`);

  k.live(({ tilt, grip }) => {
    cancelAnimationFrame(frame);
    const a = tilt * Math.PI / 180, pull = G * Math.sin(a), most = grip * G * Math.cos(a), need = Math.tan(a), slides = need > grip, acc = slides ? pull - most : 0;
    const wide = Math.max(260, plot.clientWidth), u = Math.min((wide - 24) / (2 * LONG + 0.3), 84);
    const view = k.svg(plot, Math.round(u * 4.05 + 34)), s = view.s, w = view.w, h = view.h;
    const floor = h - 26, run = 2 * LONG * Math.cos(a) * u, rise = 2 * LONG * Math.sin(a) * u, x0 = (w - run) / 2, y0 = floor - rise;
    const g = k.el('g', { transform: `translate(${x0} ${y0}) rotate(${tilt})` }), box = cls => k.el('rect', { x: -W * u, y: -2 * H * u, width: 2 * W * u, height: 2 * H * u, rx: 2, class: cls });
    s.append(
      k.el('path', { d: `M${x0} ${y0}L${x0 + run} ${floor}V${floor + 8}H${x0}Z`, class: 'slope' }),
      k.el('line', { x1: 0, x2: w, y1: floor + 8, y2: floor + 8, class: 'grid' }), g);
    now = { x: (START + LONG) * u, acc, u };
    if (acc) { const ghost = box('after'); ghost.setAttribute('transform', `translate(${now.x + acc / 2 * u} 0)`); g.append(ghost); }
    block = k.el('g', {}, box('block'));
    const arrow = (dir, size, cls) => {
      const from = dir * W * u, len = size / G * 1.5 * u, tip = from + dir * len, y = -H * u, head = Math.min(10, len);
      if (len > 1) block.append(k.el('line', { x1: from, x2: tip - dir * head, y1: y, y2: y, class: `arrow ${cls}` }), k.el('path', { d: `M${tip} ${y}l${-dir * head} -7v14Z`, class: `head ${cls}` }));
    };
    arrow(1, pull, 'b'); arrow(-1, Math.min(pull, most), 'a');
    g.append(block);
    place(0);
    k.$('[data-tiltout]').textContent = `${tilt}°`; k.$('[data-gripout]').textContent = k.num(grip);
    drop.disabled = !slides;
    open.href = link(tilt, grip);
    const ask = k.L(`At ${tilt}°, the block needs a grip of ${k.num(need)} to stay. It has ${k.num(grip)}`, `À ${tilt}°, le bloc a besoin d’une adhérence de ${k.num(need)} pour rester en place. Il a ${k.num(grip)}`);
    const limit = Math.floor(Math.atan(grip) * 1800 / Math.PI) / 10;
    k.say(ask + (slides
      ? k.L(`, so it slides ${k.num(acc / 2)} m in the first second.`, ` : il glisse de ${k.num(acc / 2)} m dans la première seconde.`)
      : k.L(`, so it holds. It would let go just past ${k.num(limit, 1)}°.`, ` : il tient. Il lâcherait juste après ${k.num(limit, 1)}°.`)));
  });

  // Real time: one second on the page is one second in the scene.
  drop.addEventListener('click', () => {
    cancelAnimationFrame(frame);
    if (k.still.matches) { place(1); return; }
    let start = 0;
    const step = t => { start ||= t; const seconds = Math.min(1, (t - start) / 1000); place(seconds); if (seconds < 1) frame = requestAnimationFrame(step); };
    frame = requestAnimationFrame(step);
  });
});
