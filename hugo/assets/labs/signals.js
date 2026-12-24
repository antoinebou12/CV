// ema.strategy and rsi.strategy with their default inputs, on the invented share described in the page.
mini('signals', k => {
  const { L } = k, FROM = 30, FIRST = 40, N = 100, PATHS = { table: [[15, -2], [45, 1]], fake: [[15, -2], [8, 1], [37, -1]], dip: [[3, -2], [57, 1]] };
  const cash = v => (k.fr ? `${v.toFixed(2).replace('.', ',')}\u00a0$` : `$${v.toFixed(2)}`), gain = v => `${v > 0 ? '+' : v < 0 ? '−' : ''}${cash(Math.abs(v))}`;
  const ema = (c, n) => { let e = c[0]; return c.map(v => (e += 2 / (n + 1) * (v - e))); };
  const rsi = (c, n) => {
    let up = 0, down = 0;
    return c.map((v, i) => {
      if (!i) return 50;
      const d = v - c[i - 1], keep = i <= n ? 1 : 1 - 1 / n;
      up = up * keep + Math.max(d, 0) / n; down = down * keep + Math.max(-d, 0) / n;
      return down ? 100 - 100 / (1 + up / down) : 100;
    });
  };
  const signals = (c, buy, sell) => c.flatMap((p, i) => (i < FIRST ? [] : buy(i) ? [{ i, p, long: true }] : sell(i) ? [{ i, p, long: false }] : []));
  const build = steps => {
    const c = [];
    let mid = 100;
    for (const [n, d] of [[FIRST, 0], ...steps]) for (let i = 0; i < n; i++) { mid += d; c.push(mid + (i % 2 ? 0.5 : -0.5)); }
    const f = ema(c, 9), s = ema(c, 21), r = rsi(c, 14);
    return { c, f, s, r, a: signals(c, i => f[i - 1] <= s[i - 1] && f[i] > s[i], i => f[i - 1] >= s[i - 1] && f[i] < s[i]), b: signals(c, i => r[i - 1] <= 30 && r[i] > 30, i => r[i - 1] >= 70 && r[i] < 70) };
  };
  const all = Object.fromEntries(Object.entries(PATHS).map(([name, steps]) => [name, build(steps)]));
  k.live(({ path, day }) => {
    const m = all[path], known = y => y.slice(FROM, day + 1).concat(Array(N - 1 - day).fill(NaN)), p = m.c[day];
    const cut = (box, series, o) => {
      const g = k.lines(box, { ...o, series: series.map(l => ({ ...l, y: l.y.slice(FROM) })), x: [L(`Bar ${FROM}`, `Barre ${FROM}`), L(`Bar ${N - 1}`, `Barre ${N - 1}`)] });
      g.s.querySelectorAll('path').forEach((line, j) => { const y = known(series[j].y); line.setAttribute('d', y.map((v, i) => (Number.isFinite(v) ? `${i ? 'L' : 'M'}${g.X(i, y.length).toFixed(1)} ${g.Y(v).toFixed(1)}` : '')).join('')); });
      g.x = i => g.X(i - FROM, N - FROM);
      g.s.append(k.el('line', { x1: g.x(day), x2: g.x(day), y1: g.T, y2: g.B, class: 'today' }));
      return g;
    };
    const g = cut(k.$('[data-price]'), [{ y: m.f, c: 'a' }, { y: m.s, c: 'a slow' }, { y: m.c, c: 'c' }], { h: 260, min: 25, max: 130, fmt: v => (k.fr ? `${v}\u00a0$` : `$${v}`) });
    for (const [rule, c, side] of [['a', 'fa', -1], ['b', 'fb', 1]]) for (const s of m[rule]) if (s.i <= day) {
      const x = g.x(s.i), y = g.Y(s.p) + side * 22, d = s.long ? 8 : -8;
      g.s.append(k.el('path', { d: `M${x} ${y - d}l8 ${2 * d}h-16z`, class: c }));
    }
    const r = cut(k.$('[data-rsi]'), [{ y: m.r, c: 'b' }], { h: 150, min: 0, max: 100, fmt: v => `RSI ${v}` });
    for (const v of [30, 70]) r.s.append(k.el('line', { x1: r.L, x2: r.R, y1: r.Y(v), y2: r.Y(v), class: 'level' }), k.el('text', { x: r.R, y: r.Y(v) - 5, 'text-anchor': 'end' }, v));
    k.$('[data-dayout]').textContent = day;
    const [a, b] = ['a', 'b'].map(rule => m[rule].filter(s => s.i <= day).at(-1)), won = t => (t.long ? p - t.p : t.p - p);
    k.$('[data-rows]').replaceChildren(...[[L('Averages', 'Moyennes'), a], ['RSI', b]].map(([name, t]) => {
      const tr = document.createElement('tr');
      [name, !t ? L('Waiting', 'Attend') : t.long ? L(`Bought at ${cash(t.p)}`, `Achat à ${cash(t.p)}`) : L(`Sold at ${cash(t.p)}`, `Vente à ${cash(t.p)}`), t ? gain(won(t)) : L('none', 'aucun')].forEach((text, i) => { const cell = document.createElement(i ? 'td' : 'th'); if (!i) cell.scope = 'row'; cell.textContent = text; tr.append(cell); });
      return tr;
    }));
    const here = L(`The price is ${cash(p)}.`, `Le prix est de ${cash(p)}.`), end = day === N - 1;
    k.say(`${here} ${a && b && a.long !== b.long ? (end
      ? L(`The averages never bought, and the RSI kept its buy all the way down. The early buyer paid for being early.`, `Les moyennes n’ont jamais acheté, et le RSI a gardé son achat pendant toute la descente. Le premier arrivé a payé pour sa hâte.`)
      : L('The two rules contradict each other: the RSI has bought the rebound, and the averages still bet on a fall. Move to the next bars to see who was right.', 'Les deux règles se contredisent\u00a0: le RSI a acheté le rebond, et les moyennes misent encore sur une baisse. Avancez pour voir laquelle avait raison.'))
      : a && b ? L(`Both have now bought. The averages waited for proof and paid ${cash(a.p - b.p)} more.`, `Les deux ont maintenant acheté. Les moyennes ont attendu une preuve et ont payé ${cash(a.p - b.p)} de plus.`)
        : a.long ? L(`The averages sold at ${cash(m.a[0].p)} and bought back at ${cash(a.p)}, higher, for a dip that did not last. The RSI never moved.`, `Les moyennes ont vendu à ${cash(m.a[0].p)} et racheté à ${cash(a.p)}, plus cher, pour un creux qui n’a pas duré. Le RSI n’a pas bougé.`)
          : L('The averages have sold because the price started to fall. The RSI waits: it buys only when it climbs back above 30.', 'Les moyennes ont vendu parce que le prix a commencé à baisser. Le RSI attend\u00a0: il n’achète qu’en repassant au-dessus de 30.')}`);
  });
});
