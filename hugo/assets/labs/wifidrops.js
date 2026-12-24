// Drops per hour of the day in the Windows logs of one PC, September 2 to December 23, 2026 (259 in all).
mini('wifidrops', k => {
  const drops = [4, 6, 1, 96, 2, 1, 0, 1, 5, 7, 9, 7, 8, 9, 7, 10, 7, 12, 12, 11, 13, 14, 14, 3], guess = [4, 11, 16, 23], plot = k.$('[data-plot]');
  const hour = h => (k.fr ? `${h} h` : `${h % 12 || 12} ${h < 12 ? 'AM' : 'PM'}`);
  k.live(({ hide }) => {
    const shown = drops.map((v, h) => (hide && h === 3 ? 0 : v)), top = Math.max(...shown);
    const { s, w } = k.svg(plot, 240), step = w / 24, B = 208, T = 26;
    s.append(k.el('line', { x1: 0, x2: w, y1: B, y2: B, class: 'grid' }));
    shown.forEach((v, h) => {
      const tall = (B - T) * v / top, kind = h === 3 ? 'night' : guess.includes(h) ? 'guess' : '';
      s.append(k.el('rect', { x: h * step + 1.5, y: B - tall, width: step - 3, height: tall, class: `col ${kind}` }));
      if (v && kind) s.append(k.el('text', { x: (h + .5) * step, y: B - tall - 7, 'text-anchor': 'middle', class: 'row' }, String(v)));
      if (h % 6 === 0) s.append(k.el('text', { x: h * step + 1.5, y: B + 20 }, hour(h)));
    });
    k.say(hide
      ? k.L('Without them, 163 drops are left, spread through the day and evening. My four hours add up to 19.', 'Sans elles, il reste 163 coupures, réparties dans la journée et la soirée. Mes quatre heures en totalisent 19.')
      : k.L('96 of the 259 drops came at 3 AM. My four hours add up to 19.', '96 des 259 coupures sont arrivées à 3 h. Mes quatre heures en totalisent 19.'));
  });
});
