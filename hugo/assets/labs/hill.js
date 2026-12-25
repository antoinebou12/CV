// The force points straight back with length mu(angle), so only the two straight steps change the height.
mini('hill', k => {
  const { L } = k, H = 230;
  k.live(({ m0, m1, arc, laps }) => {
    const a = arc * Math.PI / 180, back = Math.hypot(m0 * Math.cos(a), m1 * Math.sin(a)), gain = m0 - back, off = Math.round(gain * 100) / 100;
    k.$('[data-m0out]').textContent = k.num(m0); k.$('[data-m1out]').textContent = k.num(m1); k.$('[data-arcout]').textContent = `${arc}°`; k.$('[data-lapsout]').textContent = laps;
    const pic = k.svg(k.$('[data-plot]'), H), svg = pic.s, w = pic.w, R = Math.min(120, w * .28), ox = 10, oy = H - 34;
    // Left: the walk seen from above.
    const ex = ox + R * Math.cos(a), ey = oy - R * Math.sin(a);
    svg.append(k.el('path', { d: `M${ox} ${oy}H${ox + R}`, class: 'line a wide' }), k.el('path', { d: `M${ox + R} ${oy}A${R} ${R} 0 0 0 ${ex} ${ey}`, class: 'line c wide' }), k.el('path', { d: `M${ex} ${ey}L${ox} ${oy}`, class: 'line b wide' }),
      k.el('circle', { cx: ox, cy: oy, r: 6, class: 'here' }), k.el('text', { x: ox - 8, y: oy + 24 }, L('Start', 'Départ')));
    // Right: the height along the same walk.
    const x0 = ox + R + 34, seg = (w - x0 - 4) / (laps * 3), tops = [m0, ...Array.from({ length: laps }, (_, i) => (i + 1) * gain), (laps - 1) * gain + m0], hi = Math.max(...tops, .2), lo = Math.min(0, ...tops), Y = v => oy - (oy - 26) * (v - lo) / (hi - lo);
    svg.append(k.el('line', { x1: x0, x2: w, y1: Y(0), y2: Y(0), class: 'grid level' }), k.el('text', { x: x0, y: 14 }, L('Height', 'Hauteur')));
    let x = x0, v = 0;
    for (let i = 0; i < laps; i++) for (const step of [[m0, 'a'], [0, 'c'], [-back, 'b']]) {
      svg.append(k.el('path', { d: `M${x} ${Y(v)}L${x + seg} ${Y(v + step[0])}`, class: `line wide ${step[1]}` }));
      x += seg; v += step[0];
    }
    svg.append(k.el('circle', { cx: x0, cy: Y(0), r: 6, class: 'here' }), k.el('circle', { cx: x - 5, cy: Y(v), r: 6, class: 'here' }));
    const total = k.num(Math.abs(gain * laps)), sum = `${k.num(m0)} + 0 − ${k.num(back)} = ${k.num(gain)}`;
    if (!arc) k.say(L('You come back the way you went, so the height matches. That proves nothing yet: open the arc.', 'Vous revenez par le même chemin, donc la hauteur est la même. Cela ne prouve encore rien\u00a0: ouvrez l’arc.'));
    else if (!off) k.say(L(`Back at the start, at the same height: ${sum}. With equal friction in both directions, the landscape can exist.`, `Retour au départ, à la même hauteur\u00a0: ${sum}. Avec un frottement égal dans les deux directions, le paysage peut exister.`));
    else k.say(L(`Back at the start, and ${total} too ${gain > 0 ? 'high' : 'low'}${laps > 1 ? ` after ${laps} laps` : ''}. One lap: ${sum}. No landscape can do that.`, `Retour au départ, et ${total} trop ${gain > 0 ? 'haut' : 'bas'}${laps > 1 ? ` après ${laps} tours` : ''}. Un tour\u00a0: ${sum}. Aucun paysage ne peut faire cela.`));
  });
});
