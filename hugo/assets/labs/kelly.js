// The coin game of Kelly_game/betting_strategies.py: a fixed share against the Kelly share, on the same flips.
mini('kelly', k => {
  const N = 100, START = 500, plot = k.$('[data-plot]');
  let seed = 8;
  const play = (share, wins, b) => {
    const y = [START];
    for (const w of wins) { const m = y.at(-1), bet = m * share; y.push(w ? m + bet * b : m - bet); }
    return y;
  };
  const draw = k.live(({ share, p, b }) => {
    share /= 100; p /= 100;
    const f = Math.max(0, p - (1 - p) / b), next = k.random(seed), wins = Array.from({ length: N }, () => next() < p), won = wins.filter(Boolean).length;
    const you = play(share, wins, b), kelly = play(f, wins, b), money = v => (v < 1 ? k.L('less than 1', 'moins de 1') : k.num(v, 0));
    const growth = share >= 1 ? -1 : (1 + share * b) ** p * (1 - share) ** (1 - p) - 1;
    k.$('[data-shareout]').textContent = k.pct(share); k.$('[data-pout]').textContent = k.pct(p); k.$('[data-bout]').textContent = k.num(b, 1);
    k.lines(plot, { series: [{ y: kelly, c: 'a' }, { y: you, c: 'b' }], log: true, min: 1, max: Math.max(5000, ...you, ...kelly), x: ['', k.L('100 flips', '100 lancers')] });
    k.say(k.L(
      `${won} wins out of ${N}. You end with ${money(you.at(-1))}, the Kelly share of ${k.pct(f, 1)} with ${money(kelly.at(-1))}. In the long run your share ${growth < 0 ? 'loses' : 'earns'} about ${k.pct(Math.abs(growth), 1)} per flip.`,
      `${won} lancers gagnés sur ${N}. Vous finissez avec ${money(you.at(-1))}, la part de Kelly de ${k.pct(f, 1)} avec ${money(kelly.at(-1))}. À long terme, votre part ${growth < 0 ? 'perd' : 'rapporte'} environ ${k.pct(Math.abs(growth), 1)} par lancer.`));
  });
  k.$('[data-again]').addEventListener('click', () => { seed++; draw(); });
});
