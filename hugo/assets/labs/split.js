mini('split', k => {
  const { L } = k, FIRST = [75, 74.7, 74.5, 74.1, 73.9, 73.6, 73.2, 73.4, 73.3, 73.5], kg = v => `${k.num(v)}\u00a0kg`;
  let data = FIRST, hidden = new Set([3, 6, 9]), seed = 1;
  const history = rnd => { let v = 72 + rnd() * 6, drift = (rnd() - .5) * .4; return Array.from({ length: 10 }, () => { drift = drift * .8 + (rnd() - .5) * .3; v += drift; return Math.round((v + (rnd() - .5) * .3) * 10) / 10; }); };
  const guess = (y, hide) => {
    const known = y.map((_, i) => i).filter(i => !hide.has(i + 1));
    return [...hide].sort((a, b) => a - b).map(d => {
      const i = d - 1, before = known.filter(j => j < i), after = known.filter(j => j > i);
      const pair = before.length && after.length ? [before.at(-1), after[0]] : before.length ? before.slice(-2) : after.slice(0, 2), a = pair[0], b = pair[1];
      return { i, v: y[a] + (y[b] - y[a]) * (i - a) / (b - a) };
    });
  };
  const miss = (y, hide) => { const g = guess(y, hide); return g.reduce((t, p) => t + Math.abs(p.v - y[p.i]), 0) / g.length; };
  const rnd = k.random(9), many = Array.from({ length: 500 }, () => history(rnd)), mean = days => many.reduce((t, y) => t + miss(y, new Set(days)), 0) / many.length;
  const inside = mean([3, 6, 9]), end = mean([8, 9, 10]);
  k.$('[data-many]').textContent = L(`Over 500 invented histories, the average miss is ${kg(inside)} with 3, 6 and 9 hidden, and ${kg(end)} with the last three.`, `Sur 500 historiques inventés, l’écart moyen est de ${kg(inside)} si 3, 6 et 9 sont cachées, et de ${kg(end)} pour les trois dernières.`);
  const days = data.map((_, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = i + 1; k.$('[data-days]').append(b); return b; });
  const go = k.live(() => {
    const g = guess(data, hidden), all = [...data, ...g.map(p => p.v)], lo = Math.min(...all) - .2, hi = Math.max(...all) + .2;
    const pic = k.svg(k.$('[data-plot]'), 230), s = pic.s, w = pic.w, X = i => w * (i + .5) / 10, Y = v => 208 - 186 * (v - lo) / (hi - lo);
    for (const v of [lo + .2, hi - .2]) s.append(k.el('line', { x1: 0, x2: w, y1: Y(v), y2: Y(v), class: 'grid' }), k.el('text', { x: 0, y: Y(v) - 6 }, kg(v)));
    for (const p of g) s.append(k.el('line', { x1: X(p.i), x2: X(p.i), y1: Y(p.v), y2: Y(data[p.i]), class: 'gap' }));
    data.forEach((v, i) => s.append(k.el('circle', { cx: X(i), cy: Y(v), r: 6, class: hidden.has(i + 1) ? 'secret' : 'fa' })));
    for (const p of g) s.append(k.el('path', { d: `M${X(p.i)} ${Y(p.v) - 7}l7 7-7 7-7-7z`, class: 'fb' }));
    days.forEach((b, i) => b.setAttribute('aria-pressed', hidden.has(i + 1)));
    if (!g.length) { k.say(L('Nothing is hidden, so there is nothing to grade. Hide a few weigh-ins.', 'Rien n’est caché, il n’y a donc rien à noter. Cachez quelques pesées.')); return; }
    const m = miss(data, hidden), last = Math.max(...data.map((_, i) => (hidden.has(i + 1) ? -1 : i))), future = g.filter(p => p.i > last).length;
    k.say(!future ? L(`The guesses miss by ${kg(m)} on average. Every hidden day has a known day on both sides, so the model only has to aim between them.`, `Les réponses manquent la cible de ${kg(m)} en moyenne. Chaque jour caché a un jour connu de chaque côté\u00a0: il suffit au modèle de viser entre les deux.`)
      : future === g.length ? L(`The guesses miss by ${kg(m)} on average. No known day comes after these, as in a real forecast. Same model, same weigh-ins: only the hidden days changed.`, `Les réponses manquent la cible de ${kg(m)} en moyenne. Aucun jour connu ne vient après, comme dans une vraie prévision. Même modèle, mêmes pesées\u00a0: seuls les jours cachés ont changé.`)
        : L(`The guesses miss by ${kg(m)} on average. Here ${future} of the ${g.length} hidden days ${future === 1 ? 'is' : 'are'} in the future, and the others make the grade look better.`, `Les réponses manquent la cible de ${kg(m)} en moyenne. Ici, ${future} des ${g.length} jours cachés ${future === 1 ? 'est' : 'sont'} dans le futur, et les autres embellissent la note.`));
  });
  k.$$('[data-hide]').forEach(b => b.addEventListener('click', () => { hidden = new Set(b.dataset.hide.split(',').map(Number)); go(); }));
  days.forEach((b, i) => b.addEventListener('click', () => { if (hidden.has(i + 1)) hidden.delete(i + 1); else if (hidden.size < 8) hidden.add(i + 1); go(); }));
  k.$('[data-again]').addEventListener('click', () => { data = history(k.random(++seed * 77)); go(); });
});
