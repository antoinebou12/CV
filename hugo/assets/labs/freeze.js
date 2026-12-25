// prepareLatestFrame() in Artemis-Switch, app/src/streaming/LowLatencyFrameSelection.hpp, and the order it replaced.
mini('freeze', k => {
  const { L } = k, END = 500, TARGET = 2, LONG = 60;
  const dropFirst = (q, now) => { q.splice(0, q.length - 1); return q.length > 0 && now >= q[0]; };
  const checkFirst = (q, now) => {
    if (!q.length || (q.length - 1 <= TARGET && now < q[0])) return false;
    q.splice(0, q.length - 1);
    return true;
  };
  const play = (arrivals, wait, ready) => {
    const queue = [], shown = [];
    for (let now = 0, i = 0; now <= END; now++) {
      while (arrivals[i] <= now) queue.push(arrivals[i++] + wait);
      if (ready(queue, now)) { queue.shift(); shown.push(now); }
    }
    return shown;
  };
  k.live(({ wait, jitter, gap }) => {
    const rnd = k.random(11), arrivals = [];
    for (let t = 0; t <= END; t += +gap) arrivals.push(Math.round(t + rnd() * jitter));
    arrivals.sort((a, b) => a - b);
    k.$('[data-waitout]').textContent = `${wait} ms`; k.$('[data-jitterout]').textContent = `${jitter} ms`;
    const pic = k.svg(k.$('[data-plot]'), 214), svg = pic.s, w = pic.w, X = t => 2 + (w - 4) * t / END;
    const label = (y, text) => svg.append(k.el('text', { x: 2, y, class: 'mean-text' }, text));
    const ticks = (list, y, cls) => list.forEach(t => svg.append(k.el('rect', { x: X(t) - 1.5, y, width: 3, height: 26, class: cls })));
    label(14, L('From the network', 'Depuis le réseau')); ticks(arrivals, 22, 'fc');
    const row = (y, text, shown) => {
      label(y, text);
      const marks = [0, ...shown, END];
      let longest = 0;
      for (let i = 1; i < marks.length; i++) {
        const hole = marks[i] - marks[i - 1];
        longest = Math.max(longest, hole);
        if (hole > LONG) svg.append(k.el('rect', { x: X(marks[i - 1]), y: y + 16, width: X(marks[i]) - X(marks[i - 1]), height: 10, class: 'fb' }));
      }
      ticks(shown, y + 8, 'fa');
      return { n: shown.length, longest };
    };
    const old = row(82, L('Drop first, then check', 'Jeter, puis vérifier'), play(arrivals, wait, dropFirst)), now = row(150, L('Check first, then drop', 'Vérifier, puis jeter'), play(arrivals, wait, checkFirst));
    svg.append(k.el('text', { x: 2, y: 210 }, '0'), k.el('text', { x: w - 2, y: 210, 'text-anchor': 'end' }, L('half a second', 'une demi-seconde')));
    if (!old.n) k.say(L(`${arrivals.length} frames arrive. The first order shows none of them: each one is thrown away before its turn. The second shows ${now.n}.`, `${arrivals.length} images arrivent. Le premier ordre n’en montre aucune\u00a0: chacune est jetée avant son tour. Le second en montre ${now.n}.`));
    else if (old.longest > LONG) k.say(L(`The first order shows ${old.n} of ${arrivals.length} frames, with a freeze of ${old.longest} ms. The second shows ${now.n}, and never waits more than ${now.longest} ms.`, `Le premier ordre montre ${old.n} image${old.n > 1 ? 's' : ''} sur ${arrivals.length}, avec un gel de ${old.longest} ms. Le second en montre ${now.n}, sans jamais attendre plus de ${now.longest} ms.`));
    else k.say(L(`${old.n} frames shown on one side, ${now.n} on the other. The first order works as long as the wait is shorter than the time between two frames. Lengthen the wait.`, `${old.n} images d’un côté, ${now.n} de l’autre. Le premier ordre fonctionne tant que l’attente est plus courte que le temps entre deux images. Allongez l’attente.`));
  });
});
