mini('luck', k => {
  const L = k.L, H = 330, TOP = 10, ROW = [44, 214], TALL = 92, plot = k.$('[data-plot]'), second = k.$('[data-second]');
  let seed = 10, played = false;
  const signed = v => (Math.round(v * 100) > 0 ? '+' : '') + k.pct(Math.round(v * 100) / 100 || 0).replace('-', '\u2212');
  const nth = n => (k.fr ? `${n}${n === 1 ? 're' : 'e'}` : `${n}${n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th'}`);
  const round = (r, teams, days, edge) => Array.from({ length: teams + (edge ? 1 : 0) }, (_, i) => {
    const next = k.random(seed * 1e6 + r * 1e5 + i * 7919), right = i === teams ? .55 : .5;
    let money = 1;
    for (let d = 0; d < days; d++) money *= next() < right ? 1.01 : .99;
    return money - 1;
  });
  const order = gains => gains.map((g, i) => i).sort((a, b) => gains[b] - gains[a]);
  const mean = (ids, gains) => ids.reduce((s, i) => s + gains[i], 0) / ids.length;
  const draw = k.live(({ teams, days, edge }) => {
    const one = round(1, teams, days, edge), two = round(2, teams, days, edge), rank = order(one), best = rank.slice(0, TOP), who = edge ? teams : -1;
    const pic = k.svg(plot, H), s = pic.s, w = pic.w, all = [...one, ...two].map(Math.log1p), top = Math.max(...all.map(Math.abs)) * 1.05;
    const X = g => w / 2 + (w / 2 - 12) * Math.log1p(g) / top, jig = k.random(9), lift = one.map(() => jig());
    const Y = (r, i) => ROW[r] + 8 + lift[i] * (TALL - 16);
    s.append(k.el('line', { x1: w / 2, x2: w / 2, y1: ROW[0], y2: ROW[played ? 1 : 0] + TALL, class: 'zero' }));
    [0, 1].forEach(r => s.append(k.el('text', { x: 0, y: ROW[r] - 14, class: 'row' }, L(`Round ${r + 1}`, `Manche ${r + 1}`)), k.el('rect', { x: 1, y: ROW[r], width: w - 2, height: TALL, rx: 4, class: 'band' })));
    s.append(k.el('text', { x: 4, y: H - 4 }, L('loses', 'perd')), k.el('text', { x: w / 2, y: H - 4, 'text-anchor': 'middle' }, k.pct(0)), k.el('text', { x: w - 4, y: H - 4, 'text-anchor': 'end' }, L('gains', 'gagne')));
    if (played) for (const i of best) s.append(k.el('path', { d: `M${X(one[i]).toFixed(1)} ${Y(0, i).toFixed(1)}L${X(two[i]).toFixed(1)} ${Y(1, i).toFixed(1)}`, class: i === rank[0] ? 'thread first' : 'thread' }));
    else s.append(k.el('text', { x: w / 2, y: ROW[1] + TALL / 2 + 5, 'text-anchor': 'middle', class: 'wait' }, L('not played yet', 'pas encore jouée')));
    const strong = new Set([...best, who]);
    for (const r of played ? [0, 1] : [0]) for (const i of [...rank.filter(i => !strong.has(i)), ...best.toReversed(), ...(edge ? [who] : [])]) {
      const x = X((r ? two : one)[i]), y = Y(r, i);
      s.append(i === who ? k.el('path', { d: `M${x} ${y - 9}L${x + 9} ${y}L${x} ${y + 9}L${x - 9} ${y}Z`, class: 'knows' }) : k.el('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: i === rank[0] ? 8 : best.includes(i) ? 5 : 3, class: best.includes(i) ? 'best' : 'team' }));
    }
    const x = X(one[rank[0]]);
    s.append(k.el('text', { x: Math.min(w, x + 6), y: ROW[0] - 14, 'text-anchor': 'end', class: 'mean-text' }, L(`winner ${signed(one[rank[0]])}`, `gagnante ${signed(one[rank[0]])}`)));
    k.$('[data-teamsout]').textContent = k.num(teams);
    k.$('[data-daysout]').textContent = L(`${k.num(days)} days`, `${k.num(days)} jours`);
    k.$('[data-edgekey]').hidden = !edge;
    second.disabled = played;
    const ranks = order(two), place = id => ranks.indexOf(id) + 1, total = one.length;
    const real = edge ? played ? L(` The team that knows something comes ${nth(rank.indexOf(who) + 1)}, then ${nth(place(who))}.`, ` L’équipe qui sait quelque chose arrive ${nth(rank.indexOf(who) + 1)}, puis ${nth(place(who))}.`)
      : L(` The team that really knows something is ${nth(rank.indexOf(who) + 1)} of ${total}.`, ` L’équipe qui sait vraiment quelque chose est ${nth(rank.indexOf(who) + 1)} sur ${total}.`) : '';
    k.say((played ? L(`The ten best made ${signed(mean(best, one))} on average in round 1. Same teams, new coins: ${signed(mean(best, two))} in round 2. The winner is now ${nth(place(rank[0]))} of ${total}.`, `Les dix premières ont fait ${signed(mean(best, one))} en moyenne à la manche 1. Mêmes équipes, nouvelles pièces\u00a0: ${signed(mean(best, two))} à la manche 2. La gagnante est maintenant ${nth(place(rank[0]))} sur ${total}.`)
      : rank[0] === who ? L(`This time the winner really knows something, and finishes at ${signed(one[who])}.`, `Cette fois, la gagnante sait vraiment quelque chose, et finit à ${signed(one[who])}.`)
        : L(`The winner finishes at ${signed(one[rank[0]])}. It looks gifted, but it tossed a coin every morning, like the others.`, `La gagnante finit à ${signed(one[rank[0]])}. Elle a l’air douée, mais elle a lancé une pièce chaque matin, comme les autres.`)) + (rank[0] === who && !played ? '' : real));
  });
  second.addEventListener('click', () => { played = true; draw(); });
  k.$('[data-again]').addEventListener('click', () => { seed++; played = false; draw(); });
});
