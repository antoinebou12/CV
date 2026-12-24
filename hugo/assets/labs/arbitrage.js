// hasArbitrageOpportunity() and calculateOptimalStakes() of Sport-Arbitrage/script.js, on the same pairs of sites.
mini('arbitrage', k => {
  const plot = k.$('[data-plot]'), MARGIN = 1.05, ERROR = .04, next = k.random(4);
  const bell = () => Math.sqrt(-2 * Math.log(1 - next())) * Math.cos(2 * Math.PI * next());
  const sum = odds => odds.reduce((s, o) => s + 1 / o, 0);
  // Each mix lists the odds of the win, the loss and, if there is one, the draw.
  const mixes = v => {
    const t = v.three, cut = odds => (t ? odds : odds.slice(0, 2));
    const list = [
      [k.L('All at site 1', 'Tout au site 1'), cut([v.w1, v.l1, v.d1])],
      [k.L('All at site 2', 'Tout au site 2'), cut([v.w2, v.l2, v.d2])],
      [t ? k.L('Win and draw at 1, loss at 2', 'Victoire et nul au 1, défaite au 2') : k.L('Win at 1, loss at 2', 'Victoire au 1, défaite au 2'), cut([v.w1, v.l2, v.d1]), true],
      [t ? k.L('Loss at 1, win and draw at 2', 'Défaite au 1, victoire et nul au 2') : k.L('Loss at 1, win at 2', 'Défaite au 1, victoire au 2'), cut([v.w2, v.l1, v.d2]), true],
    ];
    if (t) list.push([k.L('Best odds (not in the project)', 'Meilleures cotes (hors projet)'), [Math.max(v.w1, v.w2), Math.max(v.l1, v.l2), Math.max(v.d1, v.d2)], true]);
    return list.map(([name, odds, cross]) => ({ name, odds, cross, s: sum(odds) }));
  };
  const draw = k.live(v => {
    k.$$('[data-draw]').forEach(e => { e.hidden = !v.three; });
    const used = [v.w1, v.w2, v.l1, v.l2, ...(v.three ? [v.d1, v.d2] : [])];
    if (!used.every(o => o > 1 && o <= 50)) return k.say(k.L('Every odds must be a number above 1, up to 50. At 1, a winning bet only returns the stake.', 'Chaque cote doit être un nombre plus grand que 1, jusqu’à 50. À 1, un pari gagnant ne rend que la mise.'));
    const ROW = 48, list = mixes(v), pic = k.svg(plot, list.length * ROW + 34), s = pic.s, w = pic.w;
    const most = Math.max(1.25, ...list.map(m => m.s)), X = q => 4 + (w - 8) * q / most;
    list.forEach((m, i) => {
      const y = i * ROW + 44;
      s.append(k.el('text', { x: 4, y: y - 7, class: m.s < 1 ? 'name under' : 'name' }, m.name + k.L(': ', ' : ') + k.num(m.s, 3)));
      let at = 0;
      m.odds.forEach((o, j) => { s.append(k.el('rect', { x: X(at), y, width: X(at + 1 / o) - X(at) - 1, height: 14, class: ['fa', 'fc', 'fb'][j] })); at += 1 / o; });
      s.append(k.el('line', { x1: X(1), x2: X(1), y1: y - 4, y2: y + 18, class: 'one' }));
    });
    s.append(k.el('text', { x: X(1), y: list.length * ROW + 29, 'text-anchor': 'middle' }, '1'));
    const best = list.filter(m => m.cross).reduce((a, b) => (b.s < a.s ? b : a)), back = k.num(1000 / best.s, 2);
    const and = new Intl.ListFormat(k.fr ? 'fr-CA' : 'en-CA').format(best.odds.map(o => k.num(1000 / o / best.s, 2)));
    k.say(best.s < 1
      ? k.L(`${best.name}: ${k.num(best.s, 3)}, under 1. On paper, 1,000 split into ${and} pays back ${back} whatever the result.`, `${best.name} : ${k.num(best.s, 3)}, sous 1. Sur papier, 1 000 répartis en ${and} rendent ${back} quel que soit le résultat.`)
      : k.L(`No gap. The lowest mix of sites adds up to ${k.num(best.s, 3)}, so 1,000 split by the formula pays back only ${back}.`, `Aucun écart. Le plus bas des mélanges de sites donne ${k.num(best.s, 3)} : 1 000 répartis par la formule ne rendent que ${back}.`));
  });
  // A made-up match: true chances, then two sites that misjudge them a little and add their margin.
  const price = three => {
    const tie = three ? .2 + .1 * next() : 0, win = (1 - tie) * (.25 + .5 * next()), v = { three };
    for (const n of [1, 2]) {
      const guess = [win, 1 - win - tie, tie].map(p => p * Math.exp(ERROR * bell())), all = guess.reduce((a, b) => a + b);
      const odds = guess.map(p => Math.round(100 * all / (p * MARGIN)) / 100);
      v['w' + n] = odds[0]; v['l' + n] = odds[1]; if (three) v['d' + n] = odds[2];
    }
    return v;
  };
  let made = 0, gaps = 0;
  const tally = k.$('[data-tally]'), field = name => k.$('[data-in="' + name + '"]');
  // Each kind of match starts from its example in the text.
  field('three').addEventListener('change', e => {
    made = gaps = 0; tally.textContent = '';
    const [w1, w2, l1, l2] = e.target.checked ? [2.6, 2.45, 3, 3.2] : [2.1, 1.75, 1.8, 2.05];
    for (const [name, odds] of Object.entries({ w1, w2, l1, l2, d1: 3.2, d2: 3.55 })) field(name).value = odds.toFixed(2);
    draw();
  });
  k.$('[data-many]').addEventListener('click', () => {
    let last;
    for (let i = 0; i < 100; i++) { last = price(field('three').checked); made++; if (mixes(last).some(m => m.cross && m.s < 1)) gaps++; }
    for (const [name, odds] of Object.entries(last)) if (name !== 'three') field(name).value = odds.toFixed(2);
    draw();
    tally.textContent = k.L(`${gaps} of ${k.num(made)} made-up matches left a gap. The last one is shown above.`, `Écart trouvé dans ${gaps} des ${k.num(made)} matchs inventés. Le dernier est affiché plus haut.`);
  });
});
