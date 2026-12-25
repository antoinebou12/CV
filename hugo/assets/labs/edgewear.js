// 1 minus the dot product of the true and the rounded surface direction, then the colour ramp of WearBlender.
mini('edgewear', k => {
  const L = k.L, FROM = 0.05;
  k.live(v => {
    const half = v.turn / 2 * Math.PI / 180, bend = d => half * Math.max(0, 1 - d / v.width), diff = d => 1 - Math.cos(bend(d)), white = d => k.clamp((diff(d) - FROM) / (v.white - FROM), 0, 1);
    k.$('[data-turnout]').textContent = `${v.turn}°`; k.$('[data-widthout]').textContent = v.width; k.$('[data-whiteout]').textContent = k.num(v.white, 3);
    const g = k.svg(k.$('[data-plot]'), 250), cx = g.w / 2, top = 74, reach = Math.min(cx - 10, 210), slope = Math.tan(Math.min(half, 1.2)), n = 80;
    // The two faces seen from the side: the drawing stops at the box, the strip below shows the same distances.
    const fall = Math.min(100, reach * slope), run = slope ? Math.min(reach, fall / slope) : reach;
    g.s.append(k.el('path', { d: `M${cx - run} ${top + fall}L${cx} ${top}L${cx + run} ${top + fall}`, class: 'faces' }), k.el('text', { x: cx, y: 18, 'text-anchor': 'middle' }, L('the two faces, from the side', 'les deux faces, de côté')));
    for (let i = 0; i < n; i++) {
      const at = (i + 0.5) / n * 2 - 1, d = Math.abs(at) * 50, c = Math.round(255 * white(d));
      g.s.append(k.el('rect', { x: cx + at * reach - reach / n, y: 196, width: 2 * reach / n + 0.6, height: 34, fill: `rgb(${c},${c},${c})` }));
    }
    g.s.append(k.el('rect', { x: cx - reach, y: 196, width: 2 * reach, height: 34, class: 'frame' }), k.el('text', { x: cx, y: 248, 'text-anchor': 'middle' }, L('the mask: white is worn', 'le masque\u00a0: blanc veut dire usé')));
    const best = diff(0), w = white(0), size = k.num(best, 2);
    k.say(best <= FROM ? L(`The difference at the edge is ${size}, under the 0.05 where the ramp starts. The edge stays clean, however wide the rounding.`, `La différence à l’arête est de ${size}, sous le 0,05 où commence le dégradé. L’arête reste propre, peu importe l’arrondi.`)
      : w >= 1 ? L(`The difference at the edge is ${size}, past the white stop. The edge is fully worn, and so is a band around it.`, `La différence à l’arête est de ${size}, au-delà du seuil du blanc. L’arête est complètement usée, et une bande autour d’elle aussi.`)
        : L(`The difference at the edge is ${size}, so the mask is ${k.pct(w)} white there and fades within the rounding.`, `La différence à l’arête est de ${size}\u00a0: le masque y est blanc à ${k.pct(w)}, puis s’efface dans l’arrondi.`));
  });
});
