// Sizes are tenths of a card, so the sums stay exact.
mini('gpushare', k => {
  const { L } = k, START = [4, 4, 2, 4, 5], cards = k.$('[data-cards]'), wait = k.$('[data-wait]');
  let jobs, set = {}, next, news;
  const size = v => (v === 10 ? '1' : k.num(v / 10, 1)), many = (n, one, more) => `${n} ${n === 1 || (k.fr && n === 0) ? one : more}`;
  const need = j => (set.mode === 'whole' ? 10 : j.size), free = c => 10 - jobs.filter(j => j.at === c).reduce((s, j) => s + need(j), 0);
  const fill = () => {
    const seats = [...Array(+set.cards).keys()];
    for (const j of jobs.filter(x => x.at === null)) {
      const fits = seats.filter(c => free(c) >= need(j)).sort((a, b) => (set.mode === 'spread' ? free(b) - free(a) : free(a) - free(b)));
      if (fits.length) j.at = fits[0];
    }
  };
  const again = () => { jobs.forEach(j => { j.at = null; }); fill(); };
  const reset = () => { next = 1; jobs = START.map(s => ({ id: next++, size: s, at: null })); };
  const server = j => {
    const b = document.createElement('button'), n = document.createElement('b'), s = document.createElement('span');
    b.type = 'button'; b.dataset.id = j.id; n.textContent = size(j.size); s.textContent = `${L('server', 'serveur')} ${j.id}`;
    b.setAttribute('aria-label', L(`Stop server ${j.id}, which asks for ${size(j.size)}`, `Arrêter le serveur ${j.id}, qui demande ${size(j.size)}`));
    b.append(n, s);
    b.addEventListener('click', () => {
      const before = jobs.filter(x => x.at === null).map(x => x.id);
      jobs = jobs.filter(x => x !== j); fill();
      const came = jobs.filter(x => x.at !== null && before.includes(x.id)).map(x => x.id);
      news = came.length ? L(`Server ${j.id} stopped, and server ${came.join(', ')} took its place. `, `Le serveur ${j.id} s’est arrêté, et le serveur ${came.join(', ')} a pris sa place. `) : '';
      draw(); (k.$('.gpu-cards button') || k.$('[data-add]')).focus({ preventScroll: true });
    });
    return b;
  };
  const verdict = () => {
    const n = +set.cards, run = jobs.filter(j => j.at !== null), line = jobs.filter(j => j.at === null), room = [...Array(n).keys()].reduce((s, c) => s + free(c), 0);
    const held = run.reduce((s, j) => s + need(j), 0), asked = run.reduce((s, j) => s + j.size, 0);
    if (!jobs.length) return L('Empty cards cost the same as full ones. Add a server.', 'Des cartes vides coûtent autant que des cartes pleines. Ajoutez un serveur.');
    const blocked = line.find(j => j.size <= room);
    if (set.mode === 'whole') return L(`${many(run.length, 'server runs', 'servers run')}, ${line.length} ${line.length === 1 ? 'waits' : 'wait'}. Every card in use counts as full, yet its models asked for ${size(asked)} of ${held / 10}. Now share by fractions.`, `${many(run.length, 'serveur tourne', 'serveurs tournent')}, ${line.length} en attente. Chaque carte utilisée compte comme pleine, alors que les modèles demandaient ${size(asked)} sur ${held / 10}. Partagez maintenant par fractions.`);
    if (blocked) return L(`${size(room)} of a card is free in total, and server ${blocked.id} still waits with its ${size(blocked.size)}. The free space is in two pieces, and a slice has to come from a single card.`, `Il reste ${size(room)} carte libre au total, et le serveur ${blocked.id} attend toujours avec son ${size(blocked.size)}. L’espace libre est en deux morceaux, et une tranche doit venir d’une seule carte.`);
    if (line.length) return L(`${many(run.length, 'server runs', 'servers run')}, ${line.length} ${line.length === 1 ? 'waits' : 'wait'}. ${room ? `Only ${size(room)} is free, too little for any of them.` : 'Every card is promised to the last tenth.'} Stop one, or add a card.`, `${many(run.length, 'serveur tourne', 'serveurs tournent')}, ${line.length} en attente. ${room ? `Il ne reste que ${size(room)}, trop peu pour eux.` : 'Tout est promis, jusqu’au dernier dixième.'} Arrêtez-en un, ou ajoutez une carte.`);
    return L(`Nobody waits: ${many(run.length, 'server', 'servers')} on ${many(new Set(run.map(j => j.at)).size, 'card', 'cards')}, with ${k.pct(held / n / 10)} of what you pay for reserved. Whether they are busy is another question.`, `Personne n’attend\u00a0: ${many(run.length, 'serveur', 'serveurs')} sur ${many(new Set(run.map(j => j.at)).size, 'carte', 'cartes')}, et ${k.pct(held / n / 10)} de ce que vous payez est réservé. Savoir s’ils travaillent est une autre question.`);
  };
  const paint = () => {
    cards.replaceChildren(...[...Array(+set.cards).keys()].map(c => {
      const box = document.createElement('div'), head = document.createElement('p'), bar = document.createElement('div'), left = free(c);
      head.className = 'gpu-head'; bar.className = 'gpu-bar';
      head.textContent = `${L('Card', 'Carte')} ${c + 1}`;
      for (const j of jobs.filter(x => x.at === c)) { const b = server(j); b.style.flexGrow = need(j); b.classList.toggle('whole', set.mode === 'whole' && j.size < 10); b.style.setProperty('--used', `${j.size * 10}%`); bar.append(b); }
      if (left) { const s = document.createElement('span'); s.style.flexGrow = left; s.textContent = `${size(left)} ${L('free', 'libre')}`; bar.append(s); }
      box.append(head, bar);
      return box;
    }));
    const line = jobs.filter(j => j.at === null);
    wait.replaceChildren(...line.map(j => { const li = document.createElement('li'); li.append(server(j)); return li; }));
    if (!line.length) { const li = document.createElement('li'); li.textContent = L('Nobody', 'Personne'); wait.append(li); }
    k.$$('[data-add]').forEach(b => { b.disabled = jobs.length >= 10; });
    k.say(news + verdict()); news = '';
  };
  reset(); news = '';
  const draw = k.live(v => { if (v.mode !== set.mode || v.cards !== set.cards) { set = v; again(); } paint(); });
  k.$$('[data-add]').forEach(b => b.addEventListener('click', () => { jobs.push({ id: next++, size: +b.dataset.add, at: null }); fill(); draw(); }));
  k.$('[data-reset]').addEventListener('click', () => { reset(); again(); draw(); });
});
