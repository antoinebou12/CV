// One message, a store open from 9 to 17, and how long the customer waits.
mini('nightchat', k => {
  const L = k.L, OPEN = 9, CLOSE = 17, clock = h => L(`${h % 24}:00`, `${h % 24}\u00a0h`);
  k.live(v => {
    const open = v.hour >= OPEN && v.hour < CLOSE, bot = v.bot && v.kind === 'easy', at = bot || open ? v.hour : v.hour < OPEN ? OPEN : OPEN + 24, wait = at - v.hour;
    k.$('[data-h]').textContent = clock(v.hour);
    const g = k.svg(k.$('[data-plot]'), 118), X = h => 6 + (g.w - 12) * h / 36;
    for (const d of [0, 24]) g.s.append(k.el('rect', { x: X(OPEN + d), y: 44, width: X(CLOSE + d > 36 ? 36 : CLOSE + d) - X(OPEN + d), height: 24, class: 'shop' }));
    g.s.append(k.el('line', { x1: X(0), x2: X(36), y1: 68, y2: 68, class: 'grid' }));
    for (const h of [0, 12, 24, 36]) g.s.append(k.el('text', { x: X(h), y: 88, 'text-anchor': h === 0 ? 'start' : h === 36 ? 'end' : 'middle' }, clock(h)));
    if (wait) g.s.append(k.el('rect', { x: X(v.hour), y: 52, width: X(at) - X(v.hour), height: 8, class: 'fb' }));
    g.s.append(k.el('circle', { cx: X(v.hour), cy: 56, r: 7, class: wait ? 'fb' : 'fa' }));
    if (wait) g.s.append(k.el('circle', { cx: X(at), cy: 56, r: 7, class: 'fa' }));
    g.s.append(k.el('text', { x: k.clamp(X(v.hour), 40, g.w - 40), y: 30, 'text-anchor': 'middle' }, L('message', 'message')), k.el('text', { x: X(OPEN), y: 110 }, L('shaded: the store is open', 'en gris\u00a0: le magasin est ouvert')));
    k.say(bot ? L('The bot answers at once, at any hour. Nobody had to be awake.', 'Le bot répond tout de suite, à toute heure. Personne n’avait à être réveillé.')
      : open ? L('The store is open, so a person can answer right away.', 'Le magasin est ouvert\u00a0: une personne peut répondre tout de suite.')
        : `${L(`Nobody reads it before ${clock(at)}: ${wait} ${wait === 1 ? 'hour' : 'hours'} of waiting.`, `Personne ne le lit avant ${clock(at)}\u00a0: ${wait} ${wait === 1 ? 'heure' : 'heures'} d’attente.`)} ${v.sign ? L('The customer was told, and can go to bed.', 'Le client le sait, et peut aller dormir.') : L('The customer sees only silence, and may think the chat is broken.', 'Le client ne voit que du silence, et peut croire que le clavardage est en panne.')}`);
  });
});
