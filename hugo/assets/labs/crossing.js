// The EMA rule of BatchBacktesting/src/strategies.py (cross to enter, 10% stop, 25% target), on random prices.
mini('crossing', k => {
  const DAYS = 1000, WAIT = 150, SHORTS = [5, 10, 15, 20, 25, 30, 35, 40], LONGS = [50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150], prices = k.$('[data-prices]'), money = k.$('[data-money]');
  let seed = 8;
  // Like pandas-ta: the first value is a plain mean, then each new price weighs 2 / (n + 1).
  const ema = (y, n) => {
    const out = Array(n - 1).fill(NaN);
    let m = y.slice(0, n).reduce((a, b) => a + b) / n;
    out.push(m);
    for (let i = n; i < y.length; i++) out.push(m += (y[i] - m) * 2 / (n + 1));
    return out;
  };
  const run = (y, s, l) => {
    let cash = 100, side = 0, entry, stop, target, order = null;
    const value = [], trades = [];
    const worth = p => (side ? cash * (1 + side * (p / entry - 1)) : cash);
    for (let i = 0; i < y.length; i++) {
      const p = y[i];
      if (order) { cash = worth(p); side = order.side; entry = p * (1 + side * .002); stop = order.stop; target = order.target; trades.push({ i, side }); order = null; }
      else if (side && ((p - stop) * side <= 0 || (p - target) * side >= 0)) { cash = worth(p); side = 0; }
      value.push(worth(p));
      if (i < WAIT) continue; // the class also computes a 150-day average, and nothing starts before it exists
      if (s[i - 1] <= l[i - 1] && s[i] > l[i]) order = { side: 1, stop: .9 * p, target: 1.25 * p };
      else if (s[i - 1] >= l[i - 1] && s[i] < l[i]) order = { side: -1, stop: 1.1 * p, target: .75 * p };
    }
    return { value, trades, end: value.at(-1) };
  };
  const market = n => {
    const next = k.random(n), y = [100];
    while (y.length < DAYS) y.push(y.at(-1) * Math.exp(.0002 + .015 * Math.sqrt(-2 * Math.log(1 - next())) * Math.cos(2 * Math.PI * next())));
    const avg = Object.fromEntries([...SHORTS, ...LONGS].map(d => [d, ema(y, d)]));
    let best = { end: 0 };
    for (const s of SHORTS) for (const l of LONGS) { const { end } = run(y, avg[s], avg[l]); if (end > best.end) best = { s, l, end }; }
    return { y, avg, best };
  };
  let before = market(seed - 1), now = market(seed);
  const change = v => k.pct(v / 100 - 1), days = b => k.L(`${b.s} and ${b.l} days`, `${b.s} et ${b.l} jours`);
  const draw = k.live(({ short, long }) => {
    k.$('[data-shortout]').textContent = k.L(`${short} days`, `${short} jours`); k.$('[data-longout]').textContent = k.L(`${long} days`, `${long} jours`);
    const { y, avg, best } = now, r = run(y, avg[short], avg[long]);
    const x = ['', k.L('day 1,000', 'jour 1 000')], top = Math.max(...y), low = Math.min(...y);
    const { s, X, Y } = k.lines(prices, { series: [{ y, c: 'c' }], min: low, max: top, x, h: 280 });
    // The averages have no value in their first days, so their lines start later.
    for (const [n, c] of [[long, 'a'], [short, 'b']]) s.append(k.el('path', { d: avg[n].slice(n - 1).map((v, i) => `${i ? 'L' : 'M'}${X(i + n - 1, DAYS).toFixed(1)} ${Y(v).toFixed(1)}`).join(''), class: `line ${c}` }));
    for (const t of r.trades) { const a = X(t.i, DAYS), b = Y(y[t.i]) + 14 * t.side; s.append(k.el('path', { d: `M${a} ${b - 6 * t.side}l7 ${12 * t.side}h-14z`, class: 'mark' })); }
    k.lines(money, { series: [{ y, c: 'c' }, { y: r.value, c: 'b' }], x, h: 190 });
    k.say(k.L(
      `${r.trades.length} trades. The rule turns 100 into ${k.num(r.end, 0)}, holding turns it into ${k.num(y.at(-1), 0)}.`,
      `${r.trades.length} transactions. La règle transforme 100 en ${k.num(r.end, 0)}, garder le titre en ${k.num(y.at(-1), 0)}.`));
    const old = run(y, avg[before.best.s], avg[before.best.l]).end;
    k.$('[data-best]').textContent = k.L(
      `Out of ${SHORTS.length * LONGS.length} pairs, the best on these prices is ${days(best)} (${change(best.end)}). On the previous prices it was ${days(before.best)} (${change(before.best.end)}), and that pair gives ${change(old)} here.`,
      `Sur ${SHORTS.length * LONGS.length} paires, la meilleure pour ces prix est ${days(best)} (${change(best.end)}). Pour les prix précédents, c’était ${days(before.best)} (${change(before.best.end)}), et cette paire donne ici ${change(old)}.`);
  });
  k.$('[data-again]').addEventListener('click', () => { before = now; now = market(++seed); draw(); });
  k.$('[data-take]').addEventListener('click', () => { k.$('[data-in="short"]').value = now.best.s; k.$('[data-in="long"]').value = now.best.l; draw(); });
});
