// Four ordinary salaries and one that moves: the average follows it, the median hardly does.
mini('medianmean', k => {
  const L = k.L, REST = [60, 70, 80, 90], $ = v => L(`$${k.num(v, 1)}k`, `${k.num(v, 1)}\u00a0k$`);
  k.live(v => {
    const all = [...REST, v.pay].sort((a, b) => a - b), median = all[2], mean = all.reduce((a, b) => a + b) / 5, below = all.filter(p => p < mean).length;
    k.$('[data-v]').textContent = k.num(v.pay);
    const g = k.svg(k.$('[data-plot]'), 130), X = p => 12 + (g.w - 24) * p / 740;
    g.s.append(k.el('line', { x1: X(0), x2: X(740), y1: 84, y2: 84, class: 'grid' }));
    for (const p of [0, 200, 400, 600]) g.s.append(k.el('text', { x: X(p), y: 112, 'text-anchor': p ? 'middle' : 'start' }, String(p)));
    g.s.append(k.el('line', { x1: X(median), x2: X(median), y1: 26, y2: 84, class: 'line a' }), k.el('line', { x1: X(mean), x2: X(mean), y1: 26, y2: 84, class: 'line b' }));
    all.forEach(p => g.s.append(k.el('circle', { cx: X(p), cy: 84, r: p === v.pay ? 7 : 5, class: p === v.pay ? 'fb' : 'fc' })));
    k.say(`${L(`Median ${$(median)}, average ${$(mean)}.`, `Médiane ${$(median)}, moyenne ${$(mean)}.`)} ${below === 4 && v.pay > 120 ? L('Four people out of five earn less than the average.', 'Quatre personnes sur cinq gagnent moins que la moyenne.')
      : L('The two are close, and either one describes the group.', 'Les deux sont proches, et l’un comme l’autre décrit le groupe.')}`);
  });
});
