// fullTrips, restMm and movePass from wear_machine.ino. The driver may not match PULSES_PER_REV.
mini('strokes', k => {
  const L = k.L, FILE = 2000;
  k.live(v => {
    const trips = Math.floor(v.dist / (2 * v.stroke)), rest = (v.dist - trips * 2 * v.stroke) / 2, passes = [...Array(trips).fill(v.stroke), ...(rest > 0 ? [rest] : [])], ratio = FILE / v.driver, real = v.dist * ratio;
    k.$('[data-distout]').textContent = `${v.dist} mm`; k.$('[data-strokeout]').textContent = `${v.stroke} mm`;
    const g = k.svg(k.$('[data-plot]'), 220), X = d => 44 + (g.w - 56) * d / v.dist, Y = p => 196 - p / 200 * 176;
    for (const p of [0, 100, 200]) g.s.append(k.el('line', { x1: 44, x2: g.w - 12, y1: Y(p), y2: Y(p), class: 'grid' }), k.el('text', { x: 0, y: Y(p) + 5 }, String(p)));
    const path = scale => { let d = 0, s = `M${X(0)} ${Y(0)}`; for (const p of passes) { s += `L${X(d + p)} ${Y(p * scale)}L${X(d + 2 * p)} ${Y(0)}`; d += 2 * p; } return s; };
    g.s.append(k.el('path', { d: path(1), class: 'line c' }), k.el('path', { d: path(ratio), class: 'line a' }));
    const plan = trips ? L(`${trips} full ${trips === 1 ? 'round trip' : 'round trips'}${rest ? `, then ${k.num(rest)} mm out and back` : ''}.`, `${trips} ${trips === 1 ? 'aller-retour complet' : 'allers-retours complets'}${rest ? `, puis ${k.num(rest)} mm dans chaque sens` : ''}.`) : L(`One short round trip of ${k.num(rest)} mm each way.`, `Un seul aller-retour court, de ${k.num(rest)} mm dans chaque sens.`);
    k.say(`${plan} ${ratio === 1 ? L(`The settings agree, so ${v.dist} mm asked is ${v.dist} mm slid.`, `Les réglages concordent\u00a0: ${v.dist} mm demandés, ${v.dist} mm parcourus.`)
      : L(`The program prints "done: ${v.dist}.00 mm", but the carriage slid ${k.num(real)} mm, and each full pass was ${k.num(v.stroke * ratio)} mm long.`, `Le programme affiche «\u00a0done: ${v.dist}.00 mm\u00a0», mais le chariot a glissé de ${k.num(real)} mm, et un passage complet mesurait ${k.num(v.stroke * ratio)} mm.`)}`);
  });
});
