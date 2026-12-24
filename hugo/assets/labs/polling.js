// custom_components/renpho/coordinator.py: three requests every `refresh` seconds, and get_measurements() keeps only the newest weigh-in.
mini('polling', k => {
  const STOPS = [5, 15, 60, 120, 300, 600, 900, 1800, 3600], HOUR = 3600, FIRST = 497, KG = [72.6, 73.2, 72.3], plot = k.$('[data-plot]');
  const span = s => (s < 60 ? `${k.num(s)} s` : [`${Math.floor(s / 60)} min`, s % 60 ? `${s % 60} s` : ''].join(' ').trim());
  const kg = v => `${v.toLocaleString(k.fr ? 'fr-CA' : 'en-CA', { minimumFractionDigits: 1 })} kg`;
  k.live(({ every, gap }) => {
    const step = STOPS[every], second = FIRST + gap * 60, seen = t => Math.ceil(t / step) * step, a = seen(FIRST), b = seen(second), lost = a === b;
    const { s, w } = k.svg(plot, 228), X = t => 10 + (w - 20) * t / HOUR, Y = v => 40 + (73.2 - v) * 110, FLOOR = 196;
    const word = (x, y, text, cls = '') => {
      const end = x > w * .6;
      s.append(k.el('text', { x: x + (end ? -10 : 10), y, 'text-anchor': end ? 'end' : 'start', class: cls }, text));
    };
    s.append(k.el('line', { x1: X(0), x2: X(HOUR), y1: FLOOR, y2: FLOOR, class: 'grid' }));
    if ((w - 20) * step / HOUR < 3) s.append(k.el('rect', { x: X(0), y: FLOOR - 14, width: w - 20, height: 14, class: 'fc' }));
    else for (let t = 0; t <= HOUR; t += step) s.append(k.el('line', { x1: X(t), x2: X(t), y1: FLOOR - 14, y2: FLOOR, class: 'ask' }));
    s.append(k.el('text', { x: 10, y: 218 }, k.L('7:00', '7 h')), k.el('text', { x: w - 10, y: 218, 'text-anchor': 'end' }, k.L('8:00', '8 h')));
    for (const [t, at, v] of [[FIRST, a, KG[1]], [second, b, KG[2]]]) if (v !== KG[1] || !lost) s.append(k.el('line', { x1: X(t), x2: X(at), y1: Y(v), y2: Y(v), class: 'late' }));
    s.append(k.el('path', { d: `M${X(0)} ${Y(KG[0])}H${X(a)}${lost ? '' : `V${Y(KG[1])}H${X(b)}`}V${Y(KG[2])}H${X(HOUR)}`, class: 'line b' }));
    s.append(k.el('circle', { cx: X(FIRST), cy: Y(KG[1]), r: 7, class: lost ? 'missed' : 'fa' }), k.el('circle', { cx: X(second), cy: Y(KG[2]), r: 7, class: 'fa' }));
    word(X(FIRST), Y(KG[1]) - 14, lost ? `${kg(KG[1])}, ${k.L('never seen', 'jamais vu')}` : kg(KG[1]), 'mean-text');
    word(X(second), Y(KG[2]) + 24, kg(KG[2]), 'mean-text');
    const put = (name, text) => { k.$(`[data-${name}out]`).textContent = text; k.$(`[data-in="${name}"]`).setAttribute('aria-valuetext', text); };
    put('every', span(step)); put('gap', span(gap * 60));
    const fate = lost
      ? k.L(`The first weigh-in never reaches the sensor: a newer one replaced it before the next round. The second arrives ${span(b - second)} late.`, `La première pesée n’atteint jamais le capteur\u00a0: une plus récente l’a remplacée avant la demande suivante. La deuxième arrive avec ${span(b - second)} de retard.`)
      : k.L(`Both weigh-ins reach the sensor, ${span(a - FIRST)} and ${span(b - second)} late.`, `Les deux pesées atteignent le capteur, avec ${span(a - FIRST)} et ${span(b - second)} de retard.`);
    const cost = k.L(` Price: ${k.num(3 * 86400 / step)} requests a day.`, ` Prix\u00a0: ${k.num(3 * 86400 / step)} requêtes par jour.`);
    k.say(fate + cost + (step < 60 ? k.L(` And each round has only ${step} s to get its three answers, because the delay is also the time limit.`, ` Et chaque tour n’a que ${step} s pour obtenir ses trois réponses, car le délai sert aussi de limite de temps.`) : ''));
  });
});
