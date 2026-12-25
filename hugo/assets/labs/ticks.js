// One timer subtracts a second per tick, the other subtracts the clock from the end time.
mini('ticks', k => {
  const L = k.L, show = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  k.live(v => {
    const passed = Math.min(300, 60 + v.away * 60), right = 300 - passed, counted = Math.max(0, 300 - 60 - v.away * v.rate), late = counted - right;
    k.$('[data-m]').textContent = v.away; k.$('[data-r]').textContent = v.rate;
    k.$('[data-rows]').replaceChildren(...[[L('Counts ticks', 'Compte les tics'), counted], [L('Reads the clock', 'Lit l’heure'), right]].map(r => { const tr = document.createElement('tr'), th = document.createElement('th'), td = document.createElement('td'); th.scope = 'row'; th.textContent = r[0]; td.textContent = show(r[1]); tr.append(th, td); return tr; }));
    k.say(late <= 0 ? L('Both agree. This is what you see while testing, with the tab in front of you.', 'Les deux s’accordent. C’est ce qu’on voit en testant, avec l’onglet sous les yeux.')
      : right === 0 ? L(`Time is up. The first timer still shows ${show(counted)}, and it would ring late.`, `Le temps est écoulé. La première affiche encore ${show(counted)}, et elle sonnerait en retard.`)
        : L(`The first timer is ${show(late)} late, and it will not catch up when you come back.`, `La première a ${show(late)} de retard, et elle ne le rattrapera pas à votre retour.`));
  });
});
