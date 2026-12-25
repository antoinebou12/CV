// route() from router.php with the list of routes.php, both from TCH099.
mini('routes', k => {
  const L = k.L, G = 'GET', P = 'POST';
  const ROUTES = [[G, '/', 'index.html'], [G, '/home', 'index.html'], [P, '/home', 'index.html'], [G, '/login', 'login.html'], [G, '/signup', 'signup.html'], [P, '/signup', 'signup.html'], [G, '/hello-world', 'hello-world.html'], [G, '/random-image', 'random-image.html'],
    [G, '/admin', '403.html'], [P, '/api/login', 'login.php'], [P, '/api/signup', 'signup.php'], [P, '/api/logout', 'logout.php'], [G, '/api/user_details', 'user_details.php'], [G, '/api/clients', 'clients.php'],
    [P, '/api/hello-world/$langue', 'hello-world.php'], [G, '/api/hello-world/$langue', 'hello-world.php'], [G, '/api/random-image', 'random-image.php'], [P, '/api/random-image', 'random-image.php']];
  const HELLO = { es: 'Hola Mundo', fr: 'Bonjour le monde', de: 'Hallo Welt', en: 'Hello World' }, box = k.$('input[type="text"]');
  const cut = s => s.split('/').slice(1), pieces = n => L(`${n} ${n === 1 ? 'piece' : 'pieces'}`, `${n} ${n === 1 ? 'morceau' : 'morceaux'}`);
  const go = k.live(v => {
    const raw = v.url.trim().replace(/^\/?/, '/').replace(/\/+$/, ''), path = raw.split('?')[0], want = path ? cut(path) : [], query = new URLSearchParams(raw.split('?')[1] || '');
    const near = [];
    let hit = null, taken = '', tried = 0;
    for (const r of ROUTES) {
      if (r[0] !== v.verb) continue;
      tried++;
      const have = cut(r[1]);
      if (have[0] === '' && !want.length) { hit = r; near.push([r[1], L('Match', 'Trouvée')]); break; }
      if (have.length !== want.length) continue;
      const bad = have.findIndex((h, i) => h[0] !== '$' && h !== want[i]);
      if (bad >= 0) { near.push([r[1], L(`"${have[bad]}" is not "${want[bad]}"`, `«\u00a0${have[bad]}\u00a0» n’est pas «\u00a0${want[bad]}\u00a0»`)]); continue; }
      const slot = have.findIndex(h => h[0] === '$');
      if (slot >= 0) taken = want[slot];
      hit = r; near.push([r[1], slot >= 0 ? L(`Match, ${have[slot]} takes "${taken}"`, `Trouvée, ${have[slot]} prend «\u00a0${taken}\u00a0»`) : L('Match', 'Trouvée')]); break;
    }
    if (!hit) near.push(['/404', L('Answers everything left', 'Répond à tout le reste')]);
    k.$('[data-rows]').replaceChildren(...near.map(n => { const tr = document.createElement('tr'); n.forEach((t, i) => { const c = document.createElement(i ? 'td' : 'th'); if (i) c.textContent = t; else { const code = document.createElement('code'); code.textContent = t; c.scope = 'row'; c.append(code); } tr.append(c); }); return tr; }));
    const lang = v.verb === G ? query.get('langue') ?? 'fr' : taken, hello = HELLO[lang] || HELLO.fr, other = !hit && ROUTES.some(r => r[0] !== v.verb && r[1] === path);
    k.say(`${L(`The address has ${pieces(want.length)}.`, `L’adresse a ${pieces(want.length)}.`)} ${!hit ? (other ? L(`No ${v.verb} route fits, but the other kind of request would have worked. The visitor just sees "404".`, `Aucune route ${v.verb} ne convient, mais l’autre type de demande aurait marché. La personne voit seulement «\u00a0404\u00a0».`) : L('No route fits, so the page 404.html answers.', 'Aucune route ne convient, alors la page 404.html répond.'))
      : hit[2] === 'hello-world.php' ? L(`hello-world.php answers "${hello} Doe John!".${v.verb === G && taken !== lang ? ` The router had found "${taken}", but on a GET the script reads ?langue= again and falls back to "fr".` : ''}`, `hello-world.php répond «\u00a0${hello} Doe John!\u00a0».${v.verb === G && taken !== lang ? ` Le routeur avait trouvé «\u00a0${taken}\u00a0», mais en GET le script relit ?langue= et retombe sur «\u00a0fr\u00a0».` : ''}`)
        : hit[1] === '/admin' ? L('The route exists, and its check sends you to 403.html because you are not an administrator.', 'La route existe, et sa vérification vous envoie à 403.html, car vous n’êtes pas administrateur.')
          : L(`${hit[2]} answers, after ${tried} ${v.verb} ${tried === 1 ? 'route' : 'routes'} tried.`, `${hit[2]} répond, après ${tried} ${tried === 1 ? 'route essayée' : 'routes essayées'} en ${v.verb}.`)}`);
  });
  k.$$('[data-try]').forEach(b => b.addEventListener('click', () => { box.value = b.dataset.try; go(); }));
});
