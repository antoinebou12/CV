// A length shown with one decimal can be 5 cm shorter or longer. A tape is good to half a centimetre.
mini('doorfit', k => {
  const L = k.L, cm = v => `${k.num(v, 1)} cm`;
  k.live(v => {
    const mid = Math.round(v.read * 100), half = v.tape ? 0.5 : 5, lo = mid - half, hi = mid + half, sure = v.piece < lo ? 1 : v.piece > hi ? -1 : 0;
    k.$('[data-w]').textContent = cm(v.piece); k.$('[data-r]').textContent = `≈${v.read.toLocaleString(k.fr ? 'fr-CA' : 'en-CA', { minimumFractionDigits: 1 })} m`;
    const g = k.svg(k.$('[data-plot]'), 128), X = c => 4 + (g.w - 8) * c / 130;
    g.s.append(k.el('rect', { x: X(0), y: 24, width: X(lo) - X(0), height: 26, class: 'sure' }), k.el('rect', { x: X(lo), y: 24, width: Math.max(2, X(hi) - X(lo)), height: 26, class: 'maybe' }),
      k.el('text', { x: X(0), y: 16 }, L('the door: certain, then possible', 'la porte\u00a0: certain, puis possible')),
      k.el('rect', { x: X(0), y: 72, width: X(v.piece) - X(0), height: 26, class: sure > 0 ? 'fa' : 'fb' }), k.el('text', { x: X(0), y: 118 }, L('the piece of furniture', 'le meuble')));
    k.say(sure > 0 ? L(`It passes. Even the narrowest possible door is ${cm(lo)} wide.`, `Ça passe. Même la porte la plus étroite possible mesure ${cm(lo)}.`)
      : sure < 0 ? L(`It does not pass, even if the door is ${cm(hi)} wide. No need to measure.`, `Ça ne passe pas, même si la porte mesure ${cm(hi)}. Inutile de mesurer.`)
        : v.tape ? L('Too close even for the tape. Take the door off its hinges, or look for another piece.', 'Trop juste, même avec le ruban. Démontez la porte, ou cherchez un autre meuble.')
          : L(`The door is between ${cm(lo)} and ${cm(hi)} wide, so the scan cannot say. This is the one to measure.`, `La porte mesure entre ${cm(lo)} et ${cm(hi)}\u00a0: le scan ne peut pas répondre. C’est celle qu’il faut mesurer.`));
  });
});
