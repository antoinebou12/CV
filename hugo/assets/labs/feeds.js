// One product in three formats. Without the suppliers' habits, a comma and a price in cents both go wrong in silence.
mini('feeds', k => {
  const L = k.L, bad = { code: '', price: NaN };
  const csv = (t, know) => { const p = t.split(';'); return p.length < 3 ? bad : { code: p[0].trim(), price: parseFloat(know ? p[2].replace(',', '.') : p[2]) }; };
  const xml = t => { const c = t.match(/sku="([^"]*)"/), p = t.match(/<price>([^<]*)<\/price>/); return c && p ? { code: c[1], price: parseFloat(p[1]) } : bad; };
  const json = (t, know) => { try { const o = JSON.parse(t), p = parseFloat(o.priceCents); return { code: String(o.code ?? ''), price: know ? p / 100 : p }; } catch { return bad; } };
  const money = v => v.toLocaleString(k.fr ? 'fr-CA' : 'en-CA', { style: 'currency', currency: 'CAD' });
  k.live(v => {
    const got = [csv(v.a, v.know), xml(v.b), json(v.c, v.know)], ok = got.filter(g => Number.isFinite(g.price)), prices = new Set(ok.map(g => g.price)), codes = new Set(ok.map(g => g.code));
    k.$('[data-rows]').replaceChildren(...got.map((g, i) => { const tr = document.createElement('tr'); ['ABC'[i], g.code || '?', Number.isFinite(g.price) ? money(g.price) : L('unreadable', 'illisible')].forEach((t, j) => { const c = document.createElement(j ? 'td' : 'th'); if (!j) c.scope = 'row'; c.textContent = t; tr.append(c); }); return tr; }));
    k.say(ok.length < 3 ? L('At least one line cannot be read. That is the easy failure, because somebody notices.', 'Au moins une ligne est illisible. C’est la panne facile, parce que quelqu’un la remarque.')
      : codes.size > 1 ? L('The codes differ, so the program sees more than one product.', 'Les codes diffèrent\u00a0: le programme voit plus d’un produit.')
        : prices.size === 1 ? L(`Three formats, one product at ${money(ok[0].price)}. The rest of the program needs to know nothing about suppliers.`, `Trois formats, un seul produit à ${money(ok[0].price)}. Le reste du programme n’a rien à savoir des fournisseurs.`)
          : L(`The same pump costs from ${money(Math.min(...prices))} to ${money(Math.max(...prices))}. No error was raised, since each of these is a valid number.`, `La même pompe coûte de ${money(Math.min(...prices))} à ${money(Math.max(...prices))}. Aucune erreur n’est apparue, puisque chacun est un nombre valide.`));
  });
});
