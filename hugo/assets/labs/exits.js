// The first touch wins, as in utils/backtest.py of nova-backtest: a target counts only if the stop was not touched in the same candle.
mini('exits', k => {
  const L = k.L, PATHS = {
    dip: [[98.6, 101.2], [97.4, 100.1], [96.3, 98.9], [95.6, 98], [96.8, 99.7], [98.4, 101.6], [100.3, 103.4], [102, 105.4], [103.6, 107.2], [105, 109.1], [106.4, 110.6]],
    wild: [[99, 101.3], [98.5, 101.8], [99.4, 102.2], [92.5, 107.5], [97, 101.5], [98.8, 102.4], [100, 103.1], [100.6, 104.2], [101.5, 104.8], [100.9, 103.7], [100.2, 103]],
    flat: [[99.5, 100.6], [99.3, 100.4], [99.4, 100.8], [99.6, 100.9], [99.2, 100.5], [99.1, 100.2], [99.4, 100.7], [99.6, 100.9], [99.5, 100.6], [99.3, 100.7], [99.4, 100.5]],
  };
  k.live(v => {
    const c = PATHS[v.path], target = 100 + v.up, stop = 100 - v.down, sl = c.findIndex(b => b[0] <= stop), tp = c.findIndex(b => b[1] >= target && b[0] >= stop);
    const lost = sl >= 0 && (tp < 0 || sl <= tp), won = !lost && tp >= 0, at = lost ? sl : won ? tp : -1, both = lost && c[sl][1] >= target;
    k.$('[data-up]').textContent = k.pct(v.up / 100); k.$('[data-down]').textContent = k.pct(v.down / 100);
    const g = k.svg(k.$('[data-plot]'), 280), Y = p => 262 - (p - 89) / 22 * 246, X = i => 96 + (g.w - 112) * i / (c.length - 1);
    for (const l of [[target, 'a', L('Target', 'Objectif')], [100, 'c', L('Buy', 'Achat')], [stop, 'b', 'Stop']]) g.s.append(k.el('line', { x1: 0, x2: g.w, y1: Y(l[0]), y2: Y(l[0]), class: `level ${l[1]}` }), k.el('text', { x: 0, y: Y(l[0]) - 5 }, `${l[2]} ${l[0]}`));
    c.forEach((b, i) => g.s.append(k.el('line', { x1: X(i), x2: X(i), y1: Y(b[0]), y2: Y(b[1]), class: `candle ${i === at ? (won ? 'a' : 'b') : at >= 0 && i > at ? 'after' : ''}` })));
    const n = at + 1;
    k.say(both ? L(`Candle ${n} touches both levels. Which came first inside it? The file cannot say, so the trade counts as a loss of ${v.down}%.`, `La bougie ${n} touche les deux niveaux. Lequel d’abord\u00a0? Le fichier ne le dit pas, alors l’opération compte comme une perte de ${v.down}\u00a0%.`)
      : lost ? L(`Candle ${n} touches the stop first: ${v.down}% lost. ${c.some((b, i) => i > sl && b[1] >= target) ? 'The price reaches the target later, too late for this trade.' : 'The target is never reached.'}`, `La bougie ${n} touche d’abord le stop\u00a0: ${v.down}\u00a0% de perte. ${c.some((b, i) => i > sl && b[1] >= target) ? 'Le prix atteint l’objectif plus tard, trop tard pour cette opération.' : 'L’objectif n’est jamais atteint.'}`)
        : won ? L(`Candle ${n} reaches the target: ${v.up}% gained. The lowest price on the way was ${k.num(Math.min(...c.slice(0, n).map(b => b[0])), 1)}, above the stop.`, `La bougie ${n} atteint l’objectif\u00a0: ${v.up}\u00a0% de gain. Le prix le plus bas en chemin a été ${k.num(Math.min(...c.slice(0, n).map(b => b[0])), 1)}, au-dessus du stop.`)
          : L('Neither level is touched in these candles. The time limit will close the trade, at the price of that moment.', 'Aucun niveau n’est touché dans ces bougies. La limite de durée fermera l’opération, au prix de ce moment-là.'));
  });
});
