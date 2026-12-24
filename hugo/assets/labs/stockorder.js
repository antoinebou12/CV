// buy, sell, short, cover and _create_payload() in marketwatch/__init__.py, with the values of the enums in schemas.py.
mini('stockorder', k => {
  const { L } = k, NOW = 137, plot = k.$('[data-plot]'), priceIn = k.$('[data-price]');
  const cash = v => (k.fr ? `${k.num(v)}\u00a0$` : `$${k.num(v)}`);
  const DONE = { buy: L('bought', 'achetées'), sell: L('sold', 'vendues'), short: L('sold short', 'vendues à découvert'), cover: L('bought back', 'rachetées') };
  const draw = (to, own, below, filled) => {
    const { s, w } = k.svg(plot, 118), lo = Math.min(105, own ?? 105), hi = Math.max(170, own ?? 170), X = v => 16 + (w - 32) * (v - lo) / (hi - lo), at = v => k.clamp(X(v), 34, w - 34);
    const put = (v, y, text, cls = '') => s.append(k.el('text', { x: at(v), y, 'text-anchor': 'middle', class: cls }, text));
    if (own !== null) s.append(k.el('rect', { x: below ? 0 : X(own), y: 44, width: Math.max(0, below ? X(own) : w - X(own)), height: 26, class: 'zone' }), k.el('line', { x1: X(own), x2: X(own), y1: 38, y2: 80, class: 'own' }));
    s.append(k.el('line', { x1: 0, x2: w, y1: 57, y2: 57, class: 'grid' }), k.el('line', { x1: X(NOW), x2: X(to), y1: 57, y2: 57, class: 'move' }), k.el('circle', { cx: X(NOW), cy: 57, r: 5, class: 'fc' }), k.el('circle', { cx: X(to), cy: 57, r: 9, class: filled ? 'fa' : 'fb' }));
    if (Math.abs(X(to) - X(NOW)) > 62) put(NOW, 28, cash(NOW));
    put(to, 28, cash(to), 'mean-text');
    if (own !== null) put(own, 98, L(`Your price: ${cash(own)}`, `Votre prix\u00a0: ${cash(own)}`));
  };
  k.live(({ side, type, shares, to, day }) => {
    const priced = type !== 'MARKET', typed = priceIn.value !== '', price = +priceIn.value, buys = side === 'buy' || side === 'cover';
    k.$('[data-priced]').hidden = !priced;
    k.$('[data-toout]').textContent = cash(to);
    const args = ['game', '"AAPL"', shares, ...(day ? ['term=Term.DAY'] : []), ...(priced ? [`priceType=PriceType.${type}`] : []), ...(priced && typed ? [`price=${price}`] : [])];
    k.$('[data-line]').textContent = `market.${side}(${args.join(', ')})`;
    const form = L('(read from the page)', '(lu dans la page)'), title = s => s[0].toUpperCase() + s.slice(1).toLowerCase();
    const sent = [['djid', form], ['ledgerId', form], ['tradeType', title(side)], ['shares', shares], ['expiresEndOfDay', day], ['orderType', title(type)], ...(priced ? [['limitStopPrice', typed ? String(price) : 'None']] : [])];
    k.$('[data-json]').textContent = `{\n${sent.map(([key, v]) => `  "${key}": ${JSON.stringify(v)}`).join(',\n')}\n}`;
    // A limit waits for a better price, a stop for a worse one: with the same price they look in opposite directions.
    const below = type === 'LIMIT' ? buys : !buys, own = priced && typed ? price : null;
    const ready = !priced || (below ? NOW <= price : NOW >= price), filled = ready || (below ? to <= price : to >= price);
    draw(to, own, below, filled);
    const n = k.num(shares);
    if (!Number.isInteger(shares) || shares < 1) { k.say(L(`Nothing in the library checks the quantity. It would send ${n} as it is, and leave the site to answer.`, `Rien dans la bibliothèque ne vérifie la quantité. Elle enverrait ${n} tel quel et laisserait le site répondre.`)); return; }
    if (priced && !typed) { k.say(L('You gave no price, and the library does not notice. It turns the missing value into the word None and sends that as the price.', 'Vous n’avez pas donné de prix, et la bibliothèque ne le remarque pas. Elle change la valeur manquante en mot None et l’envoie comme prix.')); return; }
    const words = `${n} ${shares === 1 ? L('share', 'action') : L('shares', 'actions')} ${shares === 1 && k.fr ? DONE[side].replace('es', 'e') : DONE[side]}`;
    if (!priced) k.say(L(`${words} at once, near $137. You chose speed, not the price, so no price is sent.`, `${words} tout de suite, à environ 137\u00a0$. Vous avez choisi la vitesse, pas le prix\u00a0: aucun prix n’est envoyé.`));
    else if (ready) k.say(L(`${words} at once, near $137, because the share is already on the right side of ${cash(price)}. Nothing was left to wait for.`, `${words} tout de suite, à environ 137\u00a0$, parce que le cours est déjà du bon côté de ${cash(price)}. Il n’y avait rien à attendre.`));
    else if (filled) k.say(type === 'LIMIT' ? L(`${words} at ${cash(price)}. The share reached your price on its way to ${cash(to)}.`, `${words} à ${cash(price)}. Le cours a atteint votre prix en allant vers ${cash(to)}.`)
      : L(`${words} at about ${cash(price)}. Your price woke the order up, but it does not guarantee the amount: after a sudden jump you could get worse.`, `${words} à environ ${cash(price)}. Votre prix a réveillé l’ordre, mais ne garantit pas le montant\u00a0: après un saut brusque, ce pourrait être pire.`));
    else k.say(L(`Nothing happens at ${cash(to)}. The order waits for the share to ${below ? 'fall' : 'climb'} to ${cash(price)}${day ? ', and disappears tonight' : ', for as long as it takes'}. ${type === 'LIMIT' ? 'Switch it to a stop at the same price and watch.' : 'Switch it to a limit at the same price and watch.'}`, `Rien ne se passe à ${cash(to)}. L’ordre attend que le cours ${below ? 'descende' : 'monte'} à ${cash(price)}${day ? ', et disparaît ce soir' : ', le temps qu’il faudra'}. ${type === 'LIMIT' ? 'Passez à un stop au même prix, pour voir.' : 'Passez à une limite au même prix, pour voir.'}`));
  });
});
