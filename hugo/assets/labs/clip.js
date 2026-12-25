// The white-level check of RawAnalyser.py, which reads the red channel three times.
mini('clip', k => {
  const L = k.L, TOP = 1023, LAMPS = { day: [640, 860, 700], warm: [380, 720, 900], blue: [930, 560, 260] };
  const names = [L('Blue', 'Bleu'), L('Green', 'Vert'), L('Red', 'Rouge')];
  k.live(v => {
    const raw = LAMPS[v.lamp].map(x => x * v.expo / 100), seen = raw.map(x => Math.min(TOP, Math.round(x))), stuck = raw.map(x => Math.max(0, 1 - TOP / x));
    k.$('[data-expo]').textContent = k.pct(v.expo / 100);
    const g = k.svg(k.$('[data-plot]'), 196), x0 = 62, x1 = g.w - 8, X = n => x0 + (x1 - x0) * n / 1200;
    raw.forEach((r, i) => {
      const y = 34 + i * 54, over = stuck[i] > 0;
      g.s.append(k.el('text', { x: 0, y: y + 20, class: 'row' }, names[i]), k.el('rect', { x: x0, y, width: X(seen[i]) - x0, height: 28, class: over ? 'fb' : 'fa' }),
        k.el('text', { x: x0, y: y + 44 }, over ? L(`${seen[i]}, ${k.pct(stuck[i], 1)} of pixels stuck`, `${seen[i]}, ${k.pct(stuck[i], 1)} bloqués`) : String(seen[i])));
    });
    g.s.append(k.el('line', { x1: X(TOP), x2: X(TOP), y1: 20, y2: 172, class: 'ceiling' }), k.el('text', { x: X(TOP), y: 13, 'text-anchor': 'end' }, L('ceiling, 1023', 'plafond, 1023')));
    const lost = names.filter((n, i) => stuck[i] > 0), warns = v.fix ? lost.length > 0 : stuck[2] > 0, which = lost.join(L(' and ', ' et le ')).toLowerCase();
    k.say(!lost.length ? L('The program says "not clipping white", and it is right: no colour has reached the ceiling.', 'Le programme annonce que rien n’est saturé, et il a raison\u00a0: aucune couleur n’a atteint le plafond.')
      : !warns ? L(`The program says "not clipping white", but ${which} ${lost.length > 1 ? 'have' : 'has'} hit the ceiling. Those details are gone. It only looked at red.`, `Le programme annonce que rien n’est saturé, mais le plafond est atteint dans le ${which}. Ces détails sont perdus. Il n’a regardé que le rouge.`)
        : v.fix && !stuck[2] ? L(`Warning, and rightly so: ${which} ${lost.length > 1 ? 'are' : 'is'} saturated. The original test would have said nothing.`, `Avertissement, avec raison\u00a0: saturation dans le ${which}. Le test d’origine n’aurait rien dit.`)
          : L('Warning: red has reached the ceiling, the only case the original test can see.', 'Avertissement\u00a0: le rouge a atteint le plafond, le seul cas que le test d’origine peut voir.'));
  });
});
