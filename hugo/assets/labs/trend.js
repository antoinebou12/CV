// The regression of LegosTracker's analyse.ipynb on data/001-1_history.csv (value against date), with the rows sorted into five groups.
mini('trend', k => {
  const { L } = k, day = (y, m, d) => Date.UTC(y, m - 1, d) / 864e5, plot = k.$('[data-plot]');
  const yearly = [8.31, 11.37, 25.93, 19.31, 34.97, 59.61, 50.48, 72.06, 48.24, 56.33, 66.98, 115.1, 100.26, 99.48, 115.54, 109.3, 107.12, 170.17, 137.21, 103.92, 134.64, 121.26, 220.16, 150.4, 163.11, 173.56, 138.43, 177.55, 200.23, 142.38, 260.27, 151.19, 210.41];
  const twice = [222.25, 194.43, 267.77, 256.55, 182.49, 198.66, 228.27, 242.44, 263.59, 274.66, 365.07, 232.23, 236.76, 214.29, 277.9, 350.64, 268.5, 234.98, 266.51, 209.79, 241.62, 226.89, 370.14, 353.41, 334.7, 403.92, 245.29, 270.35, 361.97, 227.42, 279.9, 242.85, 357.48, 275.62];
  const GROUPS = {
    cal: [...yearly.map((v, i) => [day(1974 + i, 12, 1), v]), ...twice.map((v, i) => [day(2007 + Math.floor(i / 2), i % 2 ? 12 : 6, 1), v])],
    odd: [[2016, 6, 28, 67.5], [2018, 3, 22, 108], [2020, 1, 22, 202.5], [2021, 1, 21, 243], [2022, 1, 9, 229.49], [2022, 1, 15, 168.68], [2022, 1, 21, 268.65]].map(([y, m, d, v]) => [day(y, m, d), v]),
    same: [[day(2023, 9, 9), 597.24], [day(2023, 12, 12), 597.24], [day(2024, 2, 28), 597.24]],
    guess: [[day(2024, 8, 28), 622.66]],
    shop: [[day(1965, 3, 1), 6.68]],
  };
  const START = day(1965, 3, 1), END = day(2030, 12, 31), LOW = -120, HIGH = 1000;
  const fit = p => {
    if (p.length < 2) return null;
    const mean = i => p.reduce((s, q) => s + q[i], 0) / p.length, sum = f => p.reduce((s, q) => s + f(q), 0);
    const mx = mean(0), my = mean(1);
    const slope = sum(([x, y]) => (x - mx) * (y - my)) / sum(([x]) => (x - mx) ** 2), all = sum(([, y]) => (y - my) ** 2);
    const at = x => my + slope * (x - mx);
    return { slope: slope * 365.25, at, r2: all > 1e-6 ? 1 - sum(([x, y]) => (y - at(x)) ** 2) / all : null };
  };
  const cad = (v, d = 0) => { const n = k.num(Math.abs(v), d); return L(`${v < 0 ? 'minus ' : ''}C$${n}`, `${v < 0 ? 'moins ' : ''}${n}\u00a0$\u00a0CA`); };
  const whole = fit(Object.values(GROUPS).flat());
  let low = whole.at(END), high = low;
  k.live(v => {
    const points = Object.keys(GROUPS).filter(g => v[g]).flatMap(g => GROUPS[g]), r = fit(points);
    const pic = k.svg(plot, 320), s = pic.s, w = pic.w, h = pic.h;
    const X = d => 8 + (w - 16) * (d - START) / (END - START), Y = y => h - 28 - (h - 44) * (y - LOW) / (HIGH - LOW);
    s.append(k.el('clipPath', { id: 'trend-clip' }, k.el('rect', { x: 0, y: Y(HIGH), width: w, height: Y(LOW) - Y(HIGH) })));
    for (const y of [0, 500, 1000]) s.append(k.el('line', { x1: 8, x2: w - 8, y1: Y(y), y2: Y(y), class: 'grid' }), k.el('text', { x: 22, y: Y(y) - 5 }, cad(y)));
    for (const y of [1970, 1990, 2010, 2030]) s.append(k.el('text', { x: X(day(y, 7, 1)), y: h - 6, 'text-anchor': y === 2030 ? 'end' : 'middle' }, y));
    for (const g in GROUPS) for (const [x, y] of GROUPS[g]) s.append(k.el('circle', { cx: X(x), cy: Y(y), r: g === 'cal' ? 3.5 : 5, class: v[g] ? (g === 'cal' ? 'pt' : 'pt own') : 'pt off' }));
    const line = (f, c) => s.append(k.el('path', { d: `M${X(START)} ${Y(f.at(START))}L${X(END)} ${Y(f.at(END))}`, class: `line ${c}`, 'clip-path': 'url(#trend-clip)' }));
    line(whole, 'c');
    if (r) { line(r, 'b'); low = Math.min(low, r.at(END)); high = Math.max(high, r.at(END)); }
    const old = r && r.at(START) < -500 ? L(` It also says the set was worth ${cad(r.at(START))} in 1965.`, ` Elle dit aussi que la boîte valait ${cad(r.at(START))} en 1965.`) : '';
    k.say(!r ? L('A line needs at least two points. Give the model one more group.', 'Une droite demande au moins deux points. Donnez un autre groupe au modèle.')
      : r.r2 === null ? L('Three identical prices make a flat line. It fits them perfectly and knows nothing about LEGO.', 'Trois prix identiques donnent une droite plate. Elle passe exactement par eux et ne sait rien des LEGO.')
        : points.length === 2 ? L(`The line explains 100%, because two points always sit on a line. It reaches ${cad(r.at(END))} at the end of 2030.`, `La droite explique 100\u00a0%, parce que deux points sont toujours sur une droite. Elle atteint ${cad(r.at(END))} à la fin de 2030.`)
          : L(`${points.length} points. The line explains ${k.pct(r.r2)} of the variation, gains ${cad(r.slope, 2)} a year and reaches ${cad(r.at(END))} at the end of 2030.${old}`, `${points.length} points. La droite explique ${k.pct(r.r2)} de la variation, gagne ${cad(r.slope, 2)} par an et atteint ${cad(r.at(END))} à la fin de 2030.${old}`));
    k.$('[data-range]').textContent = high - low < 1 ? L('Only one forecast so far. Untick a group.', 'Une seule prévision jusqu’ici. Décochez un groupe.')
      : L(`So far, the same file has promised between ${cad(low)} and ${cad(high)} for 2030.`, `Jusqu’ici, le même fichier a promis entre ${cad(low)} et ${cad(high)} pour 2030.`);
  });
});
