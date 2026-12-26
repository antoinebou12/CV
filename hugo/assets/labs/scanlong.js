// Two scans made at home: seconds since the start, networks heard at that moment, and different networks heard so far.
mini('scanlong', k => {
  const { L } = k, SCANS = {
    one: {
      sec: [0, 4, 7, 10, 13, 19, 23, 26, 29, 32, 35, 38, 41, 45, 48, 51, 54, 57, 60, 63, 67, 70, 73, 76, 79, 82, 85, 89, 92, 95, 98, 101, 104, 107, 114, 117, 120, 123, 126, 129, 133, 136, 139, 145, 148],
      each: [28, 34, 32, 33, 32, 27, 35, 35, 29, 32, 35, 36, 35, 36, 35, 33, 36, 36, 40, 40, 36, 36, 29, 31, 39, 32, 32, 29, 29, 26, 26, 32, 31, 31, 25, 37, 25, 22, 27, 30, 23, 30, 32, 27, 31],
      all: [28, 40, 43, 48, 50, 51, 56, 59, 61, 62, 62, 62, 64, 65, 68, 69, 72, 75, 75, 75, 75, 76, 76, 76, 77, 78, 78, 78, 81, 84, 86, 91, 95, 101, 102, 107, 107, 107, 107, 108, 108, 108, 110, 112, 112],
    },
    two: {
      sec: [0, 3, 6, 9, 12, 16, 19, 21, 25, 28, 31, 34, 37, 40, 43, 47, 50, 53, 56, 59, 62, 65, 68, 72, 75, 78, 81, 84, 87, 97],
      each: [33, 30, 35, 29, 31, 37, 37, 38, 32, 32, 31, 28, 24, 24, 26, 27, 27, 25, 24, 22, 22, 28, 29, 31, 26, 32, 30, 28, 34, 40],
      all: [33, 38, 43, 44, 45, 50, 52, 55, 56, 57, 59, 59, 59, 60, 63, 66, 71, 74, 77, 78, 78, 79, 79, 79, 79, 80, 80, 81, 81, 81],
    },
  };
  const inp = k.$('[data-in="look"]');
  k.live(v => {
    const d = SCANS[v.scan], n = d.all.length;
    inp.max = n;
    const i = Math.min(v.look, n) - 1, found = d.all[i], total = d.all[n - 1], most = Math.max(...d.each.slice(0, i + 1));
    const { s, X, Y, T, B } = k.lines(k.$('[data-chart]'), { series: [{ y: d.all, c: 'a' }, { y: d.each, c: 'b' }], h: 250, min: 0, max: 120, x: [L('Start', 'Début'), `${d.sec[n - 1]} s`] });
    s.append(k.el('line', { x1: X(i, n), x2: X(i, n), y1: T, y2: B, class: 'grid' }), k.el('circle', { cx: X(i, n), cy: Y(found), r: 6, class: 'fa' }), k.el('circle', { cx: X(i, n), cy: Y(d.each[i]), r: 6, class: 'fb' }));
    k.$('[data-lookout]').textContent = `${d.sec[i]} s`;
    k.say(i === 0 ? L(`The first reading hears ${found} networks. The full scan ends with ${total}. Keep listening.`, `La première mesure entend ${found} réseaux. Le balayage complet finit avec ${total}. Continuez d’écouter.`)
      : i === n - 1 ? L(`${total} different networks in ${d.sec[i]} seconds, but never more than ${most} at the same moment. A quick look misses most of them.`, `${total} réseaux différents en ${d.sec[i]} secondes, mais jamais plus de ${most} au même moment. Un coup d’œil en manque la plupart.`)
        : L(`After ${d.sec[i]} seconds: ${found} different networks, ${k.pct(found / total)} of the final list. This reading alone heard ${d.each[i]}.`, `Après ${d.sec[i]} secondes\u00a0: ${found} réseaux différents, soit ${k.pct(found / total)} de la liste finale. Cette mesure seule en a entendu ${d.each[i]}.`));
  });
});
