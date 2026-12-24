// The cut made by AudioTranscript, main.py: pydub's split_on_silence with a threshold of average + offset, on an invented recording.
mini('silence', k => {
  const STEP = 50, N = 480, KEEP = 500 / STEP, plot = k.$('[data-plot]'), next = k.random(5);
  const speech = [[.6, 4.2], [4.5, 7], [8.2, 11.4], [12.2, 15.9], [17.6, 21], [21.35, 23.2]];
  // Loudness of each 50 ms step in dBFS: words around -14, room noise near -45, a breath near -31.
  const base = Array.from({ length: N }, (_, i) => {
    const t = i * STEP / 1000;
    if (speech.some(([a, b]) => t >= a && t < b)) return -14 - 7 * Math.abs(Math.sin(t * 5.3)) + 3 * next();
    return t > 11.4 && t < 12.2 ? -32 + 2 * next() : -46 + 3 * next();
  });
  const power = db => 10 ** (db / 10), level = p => 10 * Math.log10(p);
  const split = (db, limit, min) => {
    const quiet = Array(N).fill(false);
    for (let i = 0; i + min <= N; i++) {
      let sum = 0;
      for (let j = i; j < i + min; j++) sum += power(db[j]);
      if (level(sum / min) <= limit) quiet.fill(true, i, i + min);
    }
    const loud = [];
    quiet.forEach((q, i) => { if (!q) { if (i && !quiet[i - 1]) loud.at(-1)[1] = i + 1; else loud.push([i, i + 1]); } });
    const wide = loud.map(([a, b]) => [a - KEEP, b + KEEP]);
    for (let i = 1; i < wide.length; i++) if (wide[i][0] < wide[i - 1][1]) wide[i][0] = wide[i - 1][1] = Math.floor((wide[i][0] + wide[i - 1][1]) / 2);
    return wide.map(([a, b]) => [Math.max(0, a), Math.min(N, b)]);
  };
  k.live(({ off, min, soft }) => {
    const db = base.map(v => v - soft), mean = level(db.reduce((s, v) => s + power(v), 0) / N), limit = mean + off, cuts = split(db, limit, min / STEP);
    const c = k.lines(plot, { series: [{ y: db, c: 'c' }], min: -75, max: -8, h: 240, fmt: v => `${k.num(v, 0)} dBFS`, x: ['', '24 s'] });
    c.s.append(k.el('line', { x1: c.L, x2: c.R, y1: c.Y(limit), y2: c.Y(limit), class: 'limit' }));
    for (const [a, b] of cuts) c.s.prepend(k.el('rect', { x: c.X(a, N) + 1, y: c.T, width: Math.max(1, c.X(b, N) - c.X(a, N) - 2), height: c.B - c.T, rx: 3, class: 'piece' }));
    k.$('[data-offout]').textContent = `${k.num(off)} dB`; k.$('[data-minout]').textContent = `${k.num(min)} ms`; k.$('[data-softout]').textContent = `${soft} dB`;
    const longest = Math.max(0, ...cuts.map(([a, b]) => b - a)) * STEP / 1000;
    const result = cuts.length === 0 ? k.L('Everything counts as silence, so nothing is sent.', 'Tout compte comme du silence : rien n’est envoyé.')
      : cuts.length === 1 ? k.L(`The recording stays in one piece of ${k.num(longest, 1)} s.`, `L’enregistrement reste en un seul morceau de ${k.num(longest, 1)} s.`)
        : k.L(`The recording is cut into ${cuts.length} pieces, the longest of ${k.num(longest, 1)} s.`, `L’enregistrement est coupé en ${cuts.length} morceaux, dont le plus long dure ${k.num(longest, 1)} s.`);
    k.say(`${k.L(`The average is ${k.num(mean, 0)} dBFS, so anything under ${k.num(limit, 0)} counts as silence.`, `La moyenne est de ${k.num(mean, 0)} dBFS : tout ce qui passe sous ${k.num(limit, 0)} compte comme du silence.`)} ${result}`);
  });
});
