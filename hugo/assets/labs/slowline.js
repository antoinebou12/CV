// An exponential moving average meeting one jump of 10.
mini('slowline', k => {
  const L = k.L, N = 121, DAY = 20, cash = v => L(`$${v.toFixed(2)}`, `${v.toFixed(2).replace('.', ',')}\u00a0$`);
  k.live(v => {
    const a = 2 / (v.span + 1), price = Array.from({ length: N }, (_, i) => (i < DAY || (v.once && i > DAY) ? 100 : 110));
    let e = 100;
    const avg = price.map(p => (e += a * (p - e))), half = Math.ceil(Math.log(0.5) / Math.log(1 - a) - 1e-9);
    k.$('[data-spanout]').textContent = v.span;
    k.lines(k.$('[data-plot]'), { series: [{ y: price, c: 'c' }, { y: avg, c: 'a' }], min: 99, max: 111, h: 240, fmt: p => L(`$${p}`, `${p}\u00a0$`), x: [L('Day 0', 'Jour 0'), L('Day 120', 'Jour 120')] });
    const start = L(`The new price weighs ${k.pct(a, 1)}, so the average moves to ${cash(avg[DAY])} on the first day.`, `Le nouveau prix pèse ${k.pct(a, 1)}, alors la moyenne passe à ${cash(avg[DAY])} le premier jour.`);
    k.say(`${start} ${v.once ? L(`The price is already back at $100, and ten days later the average still remembers: ${cash(avg[DAY + 10])}.`, `Le prix est déjà revenu à 100\u00a0$, et dix jours plus tard la moyenne s’en souvient encore\u00a0: ${cash(avg[DAY + 10])}.`)
      : half === 1 ? L('It covers half of the jump at once, and follows every small move just as fast.', 'Elle fait la moitié du chemin d’un coup, et suit aussi vite le moindre mouvement.')
        : L(`It needs ${half} days to cover half of the jump.`, `Il lui faut ${half} jours pour faire la moitié du chemin.`)}`);
  });
});
