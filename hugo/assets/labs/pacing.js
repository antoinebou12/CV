// The idea behind app/src/streaming/LowLatencyFrameSelection.hpp in Artemis-Switch, simplified: hold a frame until its due time, then show the newest one that is due.
mini('pacing', k => {
  const T = 1000 / 60, FRAMES = 600, FROM = 200, SEEN = 30, PHASE = 3, plot = k.$('[data-plot]');
  let seed = 3;
  const run = (jitter, wait) => {
    const next = k.random(seed), arrival = [], screen = [], dropped = new Set();
    for (let i = 0; i < FRAMES; i++) arrival.push(Math.max(arrival.at(-1) ?? 0, i * T + next() * jitter));
    let queue = [], came = 0;
    for (let v = 0; v < FRAMES; v++) {
      const now = v * T + PHASE;
      while (came < FRAMES && arrival[came] <= now) queue.push(came++);
      const due = queue.filter(i => i * T + wait <= now);
      due.slice(0, -1).forEach(i => dropped.add(i));
      queue = queue.slice(due.length);
      screen.push({ now, frame: due.at(-1) });
    }
    return { arrival, screen, dropped };
  };
  const draw = k.live(({ jitter, wait }) => {
    const { arrival, screen, dropped } = run(jitter, wait), h = 200, top = 46, low = 150, { s, w } = k.svg(plot, h);
    const X = t => 10 + (w - 20) * (t - FROM * T) / (SEEN * T), inside = t => X(t) >= 0 && X(t) <= w;
    s.append(
      k.el('text', { x: 0, y: 18, class: 'row' }, k.L('Pictures arrive', 'Les images arrivent')),
      k.el('text', { x: 0, y: low + 40, class: 'row' }, k.L('The screen wants one every 16.7 ms', 'L’écran en veut une toutes les 16,7 ms')),
      k.el('line', { x1: 0, x2: w, y1: top, y2: top, class: 'grid' }), k.el('line', { x1: 0, x2: w, y1: low, y2: low, class: 'grid' }));
    for (const { now, frame } of screen) {
      if (!inside(now)) continue;
      const x = X(now), fresh = frame !== undefined;
      if (fresh && inside(arrival[frame])) s.append(k.el('line', { x1: X(arrival[frame]), y1: top, x2: x, y2: low, class: 'wait' }));
      s.append(k.el('rect', { x: x - 4, y: low - 9, width: 8, height: 18, class: fresh ? 'fa' : 'again' }));
    }
    arrival.forEach((t, i) => {
      if (!inside(t)) return;
      const x = X(t);
      s.append(dropped.has(i) ? k.el('path', { d: `M${x - 5} ${top - 5}l10 10m0 -10l-10 10`, class: 'cross' }) : k.el('circle', { cx: x, cy: top, r: 4, class: 'fa' }));
    });
    // The first moments are left out: nothing has arrived yet.
    const steady = screen.slice(5), fresh = steady.filter(p => p.frame !== undefined), again = steady.length - fresh.length;
    const age = fresh.reduce((a, p) => a + p.now - p.frame * T, 0) / fresh.length;
    k.$('[data-jout]').textContent = k.L(`0 to ${jitter} ms`, `0 à ${jitter} ms`);
    k.$('[data-wout]').textContent = `${wait} ms`;
    k.say(k.L(
      `${again ? `In ten seconds the screen shows an old picture again ${again} times and ${dropped.size} are thrown away: you would see it stutter.` : 'Every picture is shown once, on the beat: the motion is steady.'} The price is delay: a picture is ${k.num(age, 0)} ms old when it appears.`,
      `${again ? `En dix secondes, l’écran remontre une vieille image ${again} fois et en jette ${dropped.size}\u00a0: vous verriez saccader.` : 'Chaque image passe une fois, en mesure\u00a0: le mouvement est régulier.'} Le prix est un délai\u00a0: une image a ${k.num(age, 0)} ms quand elle apparaît.`));
  });
  k.$('[data-again]').addEventListener('click', () => { seed++; draw(); });
});
