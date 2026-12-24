// Cosine similarity as in SimilityVectorEmbedding, postgres/0.simple.ipynb: order by angle, keep the scores above 0.5.
mini('cosine', k => {
  const names = [k.L('Your film', 'Votre film'), 'Film A', 'Film B'], colour = ['b', 'a', 'c'], RAD = Math.PI / 180, MAX = 5;
  const arrows = [{ angle: 22, len: 3.2 }, { angle: 10, len: 1.4 }, { angle: 46, len: 3.3 }];
  const plot = k.$('[data-plot]'), who = k.$('[data-in="who"]'), angle = k.$('[data-in="angle"]'), len = k.$('[data-in="len"]');
  const xy = a => [a.len * Math.cos(a.angle * RAD), a.len * Math.sin(a.angle * RAD)];
  let shown = who.value, view, held = false;
  const draw = k.live(v => {
    if (v.who !== shown) { shown = v.who; angle.value = arrows[shown].angle; len.value = arrows[shown].len; }
    arrows[shown] = { angle: +angle.value, len: +len.value };
    k.$('[data-angleout]').textContent = `${angle.value}°`; k.$('[data-lenout]').textContent = k.num(+len.value, 1);

    const { s, w, h } = k.svg(plot, 300), u = Math.min((w - 90) / MAX, (h - 40) / MAX), X = x => 12 + x * u, Y = y => h - 14 - y * u;
    view = { u, h };
    s.append(k.el('line', { x1: X(0), x2: X(MAX), y1: Y(0), y2: Y(0), class: 'grid' }), k.el('line', { x1: X(0), x2: X(0), y1: Y(0), y2: Y(MAX), class: 'grid' }),
      k.el('path', { d: `M${X(1)} ${Y(0)}A${u} ${u} 0 0 0 ${X(0)} ${Y(1)}`, class: 'arc' }));
    for (const i of [2, 1, 0]) {
      const a = arrows[i], tip = xy(a), x = X(tip[0]), y = Y(tip[1]), turn = `translate(${x} ${y}) rotate(${-a.angle})`;
      s.append(k.el('line', { x1: X(0), y1: Y(0), x2: x, y2: y, class: `line ${colour[i]}` }),
        k.el('g', { class: 'tip', 'data-tip': i }, k.el('circle', { cx: x, cy: y, r: 22, class: 'hit' }), k.el('path', { d: 'M2 0L-13 -7L-13 7Z', transform: turn, class: `f${colour[i]}` })),
        k.el('text', { x: x + 10, y: y + (i === 1 ? 18 : -6), class: 'name' }, names[i]));
    }

    const me = arrows[0], mine = xy(me);
    const films = [1, 2].map(i => { const tip = xy(arrows[i]), gap = Math.abs(arrows[i].angle - me.angle); return { name: names[i], gap, score: Math.cos(gap * RAD), far: Math.hypot(tip[0] - mine[0], tip[1] - mine[1]) }; }).sort((a, b) => b.score - a.score);
    k.$('[data-rows]').replaceChildren(...films.map((f, i) => {
      const tr = document.createElement('tr');
      for (const text of [i + 1, f.name, `${f.gap}°`, k.num(f.score, 3)]) { const td = document.createElement('td'); td.textContent = text; tr.append(td); }
      return tr;
    }));
    const one = films[0], two = films[1], tie = one.gap === two.gap;
    const first = tie ? k.L(`Both films are ${one.gap}° away from yours, so they tie at ${k.num(one.score, 2)}, whatever their lengths.`, `Les deux films sont à ${one.gap}° du vôtre : ils sont à égalité à ${k.num(one.score, 2)}, quelle que soit leur longueur.`)
      : k.L(`${one.name} ranks first, ${one.gap}° away from your film.`, `Le f${one.name.slice(1)} arrive en premier, à ${one.gap}° de votre film.`);
    const near = !tie && two.far < one.far ? k.L(` The tip of ${two.name} is nearer to yours, but only the angle counts.`, ` La pointe du f${two.name.slice(1)} est plus près de la vôtre, mais seul l’angle compte.`) : '';
    const out = films.filter(f => f.gap > 60).map(f => f.name);
    const drop = out.length ? k.L(` Beyond 60° the score falls under 0.5 and the notebook drops ${out.join(' and ')}.`, ` Au-delà de 60°, le score passe sous 0,5 et le carnet écarte ${out.map(n => `le f${n.slice(1)}`).join(' et ')}.`) : '';
    k.say(first + near + drop);
  });
  const move = e => {
    const box = plot.getBoundingClientRect(), x = (e.clientX - box.left - 12) / view.u, y = (view.h - 14 - (e.clientY - box.top)) / view.u;
    angle.value = k.clamp(Math.atan2(y, x) / RAD, 0, 90); len.value = Math.hypot(x, y); draw();
  };
  plot.addEventListener('pointerdown', e => {
    const tip = e.target.closest('[data-tip]');
    if (!tip) return;
    who.value = tip.dataset.tip; draw(); held = true; plot.setPointerCapture(e.pointerId);
  });
  plot.addEventListener('pointermove', e => { if (held) move(e); });
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) plot.addEventListener(t, () => { held = false; });
});
