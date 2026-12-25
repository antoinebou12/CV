// A two-hour lab over 30 days, with invented prices. A stopped server costs nothing, its disk still does.
mini('cloudbill', k => {
  const { L } = k, SERVER = .1, DISK = .01, LAB = 2, LIMIT = 5, HOURS = 720, STEP = 6, plot = k.$('[data-plot]');
  const usd = v => v.toLocaleString(L('en-CA', 'fr-CA'), { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/^(.*)$/, L('$$$1', '$1\u00a0$$'));
  k.live(({ end, day, alert }) => {
    const cost = t => SERVER * (end === 'on' ? t : Math.min(t, LAB)) + DISK * (end === 'gone' ? Math.min(t, LAB) : t);
    let over = 0;
    while (over <= HOURS && cost(over) < LIMIT - 1e-9) over++;
    const mail = (Math.floor(over / 12) + 1) * 12, warned = alert && over <= HOURS && mail < day * 24, last = warned ? mail : day * 24, total = cost(last);
    const y = Array.from({ length: HOURS / STEP + 1 }, (_, i) => i * STEP), top = Math.max(6, cost(HOURS));
    const c = k.lines(plot, { series: [{ y: y.map(cost), c: 'c' }, { y: y.map(t => cost(Math.min(t, last))), c: 'b' }], min: 0, max: top, h: 250, fmt: usd, x: ['', L('day 30', 'jour 30')] });
    if (alert) c.s.append(k.el('line', { x1: c.L, x2: c.R, y1: c.Y(LIMIT), y2: c.Y(LIMIT), class: 'limit' }), k.el('text', { x: c.R, y: c.Y(LIMIT) - 6, 'text-anchor': 'end' }, L('alert', 'alerte')));
    c.s.append(k.el('circle', { cx: c.X(last / STEP, y.length), cy: c.Y(total), r: 6, class: 'fb' }));
    k.$('[data-dayout]').textContent = day;
    const lab = usd(cost(LAB)), at = Math.ceil(over / 24);
    k.say(end === 'gone' ? L(`The two hours cost ${lab}, and that is the end of it. You can come back on day ${day} without a surprise.`, `Les deux heures ont coûté ${lab}, et c’est tout. Vous pouvez revenir le jour ${day} sans surprise.`)
      : warned ? L(`The bill passed ${usd(LIMIT)} on day ${at}. The email arrived up to 12 hours later and stopped nothing: you did, at ${usd(total)}.`, `La facture a passé ${usd(LIMIT)} le jour ${at}. Le courriel est arrivé jusqu’à 12 heures plus tard et n’a rien arrêté\u00a0: c’est vous qui l’avez fait, à ${usd(total)}.`)
        : end === 'on' ? L(`Two hours of lab cost ${lab}. You come back on day ${day} to a bill of ${usd(total)}, and the server worked for nobody for ${k.num(day * 24 - LAB)} hours.`, `Deux heures de lab coûtent ${lab}. Vous revenez le jour ${day} devant une facture de ${usd(total)}, et le serveur a travaillé ${k.num(day * 24 - LAB)} heures pour personne.`)
          : L(`A stopped server costs nothing, but its disk is still rented: ${usd(total)} by day ${day}, for a lab that cost ${lab}.`, `Un serveur arrêté ne coûte rien, mais son disque est toujours loué\u00a0: ${usd(total)} au jour ${day}, pour un lab à ${lab}.`));
  });
});
