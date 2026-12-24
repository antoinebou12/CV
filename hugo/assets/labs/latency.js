// percentile() and summarizeLatencySamples() from include/switch_wifi/core/metrics.hpp.
mini('latency', k => {
  const { L, el } = k, LOW = 5, HIGH = 120, H = 240, THUMB = 16, bars = k.$$('.latency-bars input');
  const ms = v => `${k.num(v, 1)}\u00a0ms`, set = (name, v) => { k.$(`[data-${name}]`).textContent = ms(v); };
  const percentile = (values, p) => {
    const v = [...values].sort((a, b) => a - b), i = p * (v.length - 1), lo = Math.floor(i), hi = Math.ceil(i);
    return v[lo] + (v[hi] - v[lo]) * (i - lo);
  };
  const stats = v => ({
    mean: v.reduce((a, b) => a + b) / v.length, median: percentile(v, .5), p95: percentile(v, .95),
    jitter: v.slice(1).reduce((sum, x, i) => sum + Math.abs(x - v[i]), 0) / (v.length - 1),
  });
  let before = null;
  const read = values => bars.map((_, i) => values[`p${i}`]);
  const story = (v, { mean, median, p95, jitter }) => {
    const worst = Math.max(...v), gap = Math.max(3, median * .1), faster = v.filter(x => x < mean).length;
    if (before) return L(`The same eight answers, sorted. Average, median and P95 did not move. Only the jitter went from ${ms(before.jitter)} to ${ms(jitter)}, because it alone looks at the order.`, `Les mêmes huit réponses, triées. Moyenne, médiane et P95 n’ont pas bougé. Seule la gigue est passée de ${ms(before.jitter)} à ${ms(jitter)}, parce qu’elle seule regarde l’ordre.`);
    if (worst - Math.min(...v) <= 5) return L('All eight agree, and so do the three numbers. Pull one answer up and watch which number follows it.', 'Les huit s’accordent, et les trois chiffres aussi. Tirez une réponse vers le haut et voyez quel chiffre la suit.');
    if (mean - median > gap) return L(`${faster} of the 8 answers were faster than the average. The median, ${ms(median)}, is what you usually get, but it hides the answer that took ${ms(worst)}. P95 is the one that warns you.`, `${faster} des 8 réponses ont été plus rapides que la moyenne. La médiane, ${ms(median)}, est ce que vous obtenez d’habitude, mais elle cache la réponse de ${ms(worst)}. C’est le P95 qui vous avertit.`);
    if (median - mean > gap) return L(`Now at least half of the answers are slow, so the median climbs to ${ms(median)}. It is the average, ${ms(mean)}, that looks too good, pulled down by a few fast ones.`, `Au moins la moitié des réponses sont lentes\u00a0: la médiane grimpe à ${ms(median)}. C’est la moyenne, ${ms(mean)}, qui paraît trop belle, tirée vers le bas par quelques réponses rapides.`);
    return L(`The average and the median nearly agree here. P95, ${ms(p95)}, still tells how bad the slow end is.`, `Ici, la moyenne et la médiane s’accordent presque. Le P95, ${ms(p95)}, dit encore à quel point les plus lentes traînent.`);
  };
  const go = k.live(values => {
    const v = read(values), now = stats(v), { s, w } = k.svg(k.$('[data-plot]'), H), step = w / v.length;
    // The centre of a range thumb travels over the height of the control minus one thumb.
    const Y = x => H - THUMB / 2 - (H - THUMB) * (x - LOW) / (HIGH - LOW);
    s.append(el('line', { x1: 0, x2: w, y1: H, y2: H, class: 'grid' }));
    v.forEach((x, i) => s.append(el('rect', { x: step * i + step / 2 - 9, y: Y(x), width: 18, height: H - Y(x), class: 'time' })));
    for (const [name, c] of [['p95', 'c'], ['mean', 'b'], ['median', 'a']]) s.append(el('line', { x1: 0, x2: w, y1: Y(now[name]), y2: Y(now[name]), class: `line ${c}` }));
    for (const name in now) set(name, now[name]);
    bars.forEach((b, i) => b.setAttribute('aria-valuetext', ms(v[i])));
    k.say(story(v, now));
    before = null;
  });
  const put = v => { bars.forEach((b, i) => { b.value = v[i]; }); go(); };
  k.$$('[data-set]').forEach(b => b.addEventListener('click', () => put(b.dataset.set.split(' '))));
  k.$('[data-sort]').addEventListener('click', () => {
    const v = bars.map(b => +b.value), sorted = [...v].sort((a, b) => a - b);
    if (v.some((x, i) => x !== sorted[i])) before = stats(v);
    put(sorted);
  });
});
