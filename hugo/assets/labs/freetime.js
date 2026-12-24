// The comparison behind the web page and the command: a box is shared when both weeks are free, then neighbouring boxes of a day are joined.
mini('freetime', k => {
  const FIRST = 8, HOURS = 10, days = k.L(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi']);
  // One line per day, one mark per hour from 8:00: # is busy.
  const week = text => text.split(' ').map(day => [...day].map(c => c === '#'));
  const you = week('.###...... ....###... .###..##.. ......###. ###.......');
  const pals = ['###...##.. .....###.. ##....#... .###..##.. ....##....', '.####.#### .####.#### .####.##.. .####.#### .####.##..', '######.... ######.... .......... ######.... ######....'].map(week);
  const time = h => k.L(`${h}:00`, `${h} h`), grid = k.$('[data-grid]'), cells = [];
  const make = (tag, parent, text = '') => { const n = document.createElement(tag); n.textContent = text; parent.append(n); return n; };

  const head = make('tr', make('thead', grid)), body = make('tbody', grid);
  make('td', head);
  for (const d of days) { const th = make('th', head, k.fr ? d.slice(0, 3) + '.' : d.slice(0, 3)); th.scope = 'col'; }
  for (let h = 0; h < HOURS; h++) {
    const row = make('tr', body), th = make('th', row, time(FIRST + h));
    th.scope = 'row';
    cells.push(days.map((_, d) => {
      const b = make('button', make('td', row));
      b.type = 'button'; b.tabIndex = h || d ? -1 : 0;
      b.addEventListener('click', () => { you[d][h] = !you[d][h]; draw(); });
      b.addEventListener('keydown', e => {
        const [dh, dd] = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key] || [];
        if (dh === undefined) return;
        e.preventDefault();
        cells[k.clamp(h + dh, 0, HOURS - 1)][k.clamp(d + dd, 0, days.length - 1)].focus();
      });
      b.addEventListener('focus', () => { for (const c of cells.flat()) c.tabIndex = c === b ? 0 : -1; });
      return b;
    }));
  }

  const draw = k.live(({ who }) => {
    const pal = pals[who], free = days.map((_, d) => you[d].map((busy, h) => !busy && !pal[d][h])), runs = [];
    free.forEach((day, d) => {
      for (let h = 0; h < HOURS; h++) if (day[h]) { const from = h; while (h < HOURS && day[h]) h++; runs.push({ d, from, to: h }); }
    });
    const length = r => r.to - r.from, best = runs.reduce((a, r) => (!a || length(r) > length(a) ? r : a), null), total = runs.reduce((n, r) => n + length(r), 0);
    cells.forEach((row, h) => row.forEach((b, d) => {
      const kids = [];
      for (const [name, busy] of [['you', you[d][h]], ['pal', pal[d][h]]]) if (busy) { const s = document.createElement('span'); s.className = name; kids.push(s); }
      b.replaceChildren(...kids);
      b.className = !free[d][h] ? '' : best.d === d && h >= best.from && h < best.to ? 'both best' : 'both';
      b.setAttribute('aria-pressed', you[d][h]);
      const state = free[d][h] ? k.L('both free', 'libres ensemble') : [you[d][h] && k.L('you are busy', 'vous êtes occupé'), pal[d][h] && k.L('your friend is busy', 'votre ami est occupé')].filter(Boolean).join(', ');
      b.setAttribute('aria-label', `${days[d]}, ${time(FIRST + h)}, ${state}`);
    }));
    if (!best) return k.say(k.L('No hour is free for both. Free one of your boxes.', 'Aucune heure n’est libre pour vous deux. Libérez une de vos cases.'));
    const s = n => (n > 1 ? 's' : '');
    k.say(k.L(
      `${runs.length} shared moment${s(runs.length)}, ${total} hour${s(total)} in all. The longest: ${days[best.d]}, ${time(FIRST + best.from)} to ${time(FIRST + best.to)}.`,
      `${runs.length} moment${s(runs.length)} en commun, ${total} heure${s(total)} en tout. Le plus long : ${days[best.d]}, de ${time(FIRST + best.from)} à ${time(FIRST + best.to)}.`));
  });
  k.$('[data-clear]').addEventListener('click', () => { you.forEach(day => day.fill(false)); draw(); });
});
