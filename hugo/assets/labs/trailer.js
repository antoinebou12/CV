// The score and the sliding window of the trailer tool, on invented numbers: speed + 0.5 x change of speed + 0.3 x changed pixels.
mini('trailer', k => {
  const RATE = 2, SECONDS = 120, N = RATE * SECONDS, WIN = 10 * RATE, plot = k.$('[data-plot]'), slider = k.$('[data-in="start"]');
  const next = k.random(11), bump = (t, a, b, h) => (t >= a && t < b ? h : 0);
  const speed = Array.from({ length: N }, (_, i) => { const t = i / RATE; return .4 + .5 * next() + bump(t, 34, 41, 1.5) + bump(t, 70, 80, 3.4) + bump(t, 91, 103, 2.3) * (.7 + .6 * next()); });
  const changed = Array.from({ length: N }, (_, i) => { const t = i / RATE; return 1.5 * next() + bump(t, 22, 22.5, 26) + (t > 90 && t < 104 && i % 5 === 0 ? 5 : 0); });
  const score = speed.map((v, i) => (i ? v + .5 * Math.abs(v - speed[i - 1]) + .3 * changed[i] : 0));
  const total = from => score.slice(from, from + WIN).reduce((a, b) => a + b, 0);
  // Best window inside one part. Before the repair each reader searched its own; now one search covers the whole video.
  const search = (from, to) => {
    let sum = 0, best = 0, at = from;
    for (let i = from + 1; i < to; i++) {
      sum += score[i];
      if (i - WIN > from) sum -= score[i - WIN];
      if (i - from >= WIN && sum > best) { best = sum; at = i - WIN + 1; }
    }
    return { best, at };
  };
  const clock = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  let chart;
  const draw = k.live(({ start, readers, version }) => {
    readers = +readers;
    const old = version === 'old';
    const cut = i => Math.floor(i * N / readers), parts = Array.from({ length: readers }, (_, i) => search(cut(i), cut(i + 1)));
    const true1 = search(0, N), pick = old ? parts.reduce((a, b) => (b.best > a.best ? b : a)) : true1, mine = total(start * RATE), tool = total(pick.at);
    chart = k.lines(plot, { series: [{ y: score, c: 'c' }], min: 0, max: Math.max(...score), h: 230, fmt: v => (v ? k.L('Lively', 'Animé') : '0:00'), x: ['', clock(SECONDS)] });
    const { s, X, T, B } = chart, x = i => X(i, N);
    for (let i = 1; i < readers; i++) s.prepend(k.el('line', { x1: x(cut(i)), x2: x(cut(i)), y1: T, y2: B, class: 'cut' }));
    for (const [c, at] of [['a', pick.at], ['b', start * RATE]]) s.prepend(k.el('rect', { x: x(at), y: T - (c === 'b' ? 4 : 0), width: x(at + WIN) - x(at), height: B - T + (c === 'b' ? 8 : 0), rx: 3, class: `win ${c}` }));
    k.$('[data-startout]').textContent = clock(start);
    const why = !old ? k.L('No other ten seconds do better, whatever the number of readers.', 'Aucune autre fenêtre ne fait mieux, quel que soit le nombre de lecteurs.')
      : pick.best === 0
      ? k.L('Each reader holds only five seconds and never fills a window, so the tool falls back on the first ten seconds of the video.', 'Chaque lecteur n’a que cinq secondes et ne remplit jamais une fenêtre : l’outil se rabat sur les dix premières secondes de la vidéo.')
      : pick.at === true1.at ? k.L('No other ten seconds do better.', 'Aucune autre fenêtre ne fait mieux.')
        : k.L(`Better seconds start at ${clock(true1.at / RATE)}, but they cross the line between two readers, so nobody sees them whole.`, `Il y a mieux à partir de ${clock(true1.at / RATE)}, mais ce passage chevauche deux lecteurs : aucun ne le voit en entier.`);
    k.say(k.L(`Your window starts at ${clock(start)} and adds up to ${k.num(mine, 0)}. The tool takes ${clock(pick.at / RATE)}, with ${k.num(tool, 0)}. ${why}`,
      `Votre fenêtre commence à ${clock(start)} et totalise ${k.num(mine, 0)}. L’outil prend ${clock(pick.at / RATE)}, avec ${k.num(tool, 0)}. ${why}`));
  });
  const drag = e => {
    const box = plot.getBoundingClientRect(), t = (e.clientX - box.left - chart.L) / (chart.R - chart.L) * SECONDS - 5;
    slider.value = k.clamp(t, 0, 110); draw();
  };
  plot.addEventListener('pointerdown', e => { plot.setPointerCapture(e.pointerId); drag(e); });
  plot.addEventListener('pointermove', e => { if (plot.hasPointerCapture(e.pointerId)) drag(e); });
});
