// A run takes 160 readings, one a minute, and needs 80 of them before the long average exists.
mini('copies', k => {
  const { L } = k, RUN = 160, NEED = 80, END = 360;
  k.live(({ how, every, at }) => {
    k.$('[data-everyout]').textContent = `${how === 'free' ? every : RUN} min`;
    k.$('[data-in="every"]').disabled = how !== 'free';
    k.$('[data-atout]').textContent = k.num(at);
    const step = how === 'free' ? every : RUN, starts = [];
    for (let s = 0; s < END; s += step) starts.push(s);
    // The 80th price arrives 79 minutes after the first one.
    const from = s => (how === 'file' && s > 0 ? s : s + NEED - 1);
    const alive = starts.filter(s => s <= at && at < s + RUN), ready = alive.filter(s => at >= from(s));
    const row = Math.max(4, Math.min(22, 264 / starts.length)), H = 26 + row * starts.length + 26;
    const pic = k.svg(k.$('[data-plot]'), H), svg = pic.s, w = pic.w, X = m => 2 + (w - 4) * m / END;
    starts.forEach((s, i) => {
      const y = 26 + i * row, h = Math.max(2.5, row - 2), end = Math.min(END, s + RUN), split = Math.min(end, from(s));
      if (split > s) svg.append(k.el('rect', { x: X(s), y, width: X(split) - X(s), height: h, class: 'copy-wait' }));
      if (end > split) svg.append(k.el('rect', { x: X(split), y, width: X(end) - X(split), height: h, class: ready.includes(s) ? 'copy-buys' : 'copy-ready' }));
    });
    svg.append(k.el('line', { x1: X(at), x2: X(at), y1: 20, y2: H - 22, class: 'copy-now' }), k.el('text', { x: k.clamp(X(at), 42, w - 42), y: 13, 'text-anchor': 'middle', class: 'mean-text' }, L('Crossing', 'Croisement')),
      k.el('text', { x: 2, y: H - 4 }, '0'), k.el('text', { x: w - 2, y: H - 4, 'text-anchor': 'end' }, L('6 hours', '6 heures')));
    const n = ready.length, a = alive.length, shares = k.num(n * 100);
    if (!n && how === 'file') k.say(L('Nobody buys: the very first copy has not read 80 prices yet. That wait happens only once, since the next copies open the saved file.', 'Personne n’achète\u00a0: la toute première copie n’a pas encore lu 80 prix. Cette attente n’a lieu qu’une fois, puisque les suivantes ouvrent le fichier gardé.'));
    else if (!n && how === 'lock') k.say(L('Nobody buys. The only copy running is still collecting its first 80 prices, so the crossing is missed. This happens half of the time. Now keep the prices.', 'Personne n’achète. La seule copie en marche ramasse encore ses 80 premiers prix\u00a0: le croisement est manqué. C’est le cas la moitié du temps. Gardez maintenant les prix.'));
    else if (!n) k.say(L(`Nobody buys. ${a} ${a === 1 ? 'copy is' : 'copies are'} running, but none has read 80 prices yet. Move the crossing later.`, `Personne n’achète. ${a} ${a === 1 ? 'copie tourne' : 'copies tournent'}, mais aucune n’a encore lu 80 prix. Déplacez le croisement plus tard.`));
    else if (n > 1) k.say(L(`${a} copies are running and ${n} of them are ready. Each buys 100 shares without knowing about the others: ${shares} shares instead of 100.`, `${a} copies tournent et ${n} sont prêtes. Chacune achète 100 actions sans connaître les autres\u00a0: ${shares} actions au lieu de 100.`));
    else if (how === 'free') k.say(L('One copy buys 100 shares, as planned. It took luck with the timing: move the crossing a little.', 'Une seule copie achète 100 actions, comme prévu. C’est un hasard de calendrier\u00a0: déplacez un peu le croisement.'));
    else if (how === 'lock') k.say(L('One copy, one order, 100 shares. Now move the crossing to minute 170, just after a new copy starts.', 'Une copie, un ordre, 100 actions. Déplacez maintenant le croisement à la minute 170, juste après le départ d’une nouvelle copie.'));
    else k.say(L('One copy, one order, 100 shares, and it no longer matters when the copy started. The lock prevents doubles, the file prevents blanks.', 'Une copie, un ordre, 100 actions, et l’heure de départ de la copie ne compte plus. Le verrou évite les doublons, le fichier évite les trous.'));
  });
});
