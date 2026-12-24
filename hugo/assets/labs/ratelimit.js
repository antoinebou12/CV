// LoginRequest.php: five failures per lower-cased email and address, counted for Laravel's default 60 seconds from the first one.
mini('ratelimit', k => {
  const { L } = k, MAX = 5, DECAY = 60, PACE = 4;
  const WORDS = L('banana dragon hockey sunshine maple pumpkin thunder pancake', 'banane dragon hockey soleil érable citrouille tonnerre crêpe').split(' ');
  const counters = new Map(), log = [];
  let now = -PACE, word = 0, v;
  const keyOf = () => `${v.email.toLowerCase()}|${v.ip}`;
  const known = () => !v.email.startsWith('nobody');
  const s = n => `${n}\u00a0s`;
  const node = (tag, text, cls = '') => { const n = document.createElement(tag); n.textContent = text; n.className = cls; return n; };
  const pass = seconds => { now += seconds; for (const [key, c] of counters) if (now >= c.until) counters.delete(key); };
  const show = () => {
    const key = keyOf(), keys = [...counters.keys()];
    if (known() && !keys.includes(key)) keys.push(key);
    k.$('[data-keys]').replaceChildren(...keys.map(id => {
      const c = counters.get(id), hits = c?.hits ?? 0, li = node('li', '', hits >= MAX ? 'shut' : ''), pips = node('span', '', 'pips');
      pips.setAttribute('aria-hidden', 'true');
      for (let i = 0; i < MAX; i++) pips.append(node('i', '', i < hits ? 'on' : ''));
      li.append(node('code', id), pips, node('span', hits >= MAX ? L(`Closed, opens in ${s(c.until - now)}`, `Fermé, ouvre dans ${s(c.until - now)}`) : hits ? L(`${hits} of 5, empty in ${s(c.until - now)}`, `${hits} sur 5, vide dans ${s(c.until - now)}`) : L('0 of 5', '0 sur 5')));
      return li;
    }));
    k.$('[data-log]').replaceChildren(...log.slice(-6).map(([t, text, answer, cls]) => {
      const li = node('li', '', cls);
      li.append(node('span', s(t), 'val'), node('span', text), node('b', answer));
      return li;
    }));
  };
  const attempt = right => {
    pass(PACE);
    const key = keyOf(), c = counters.get(key), text = right ? L('the right one', 'le bon') : WORDS[word++ % WORDS.length];
    const note = (answer, cls = '') => log.push([now, text, answer, cls]);
    if (!known()) { note(L('No such account', 'Aucun compte')); return L('Refused, because no account has this email. No counter moved, and the answer has just told a stranger who is not registered here.', 'Refusé, car aucun compte n’a ce courriel. Aucun compteur n’a bougé, et la réponse vient d’apprendre à un inconnu qui n’est pas inscrit ici.'); }
    if (c?.hits >= MAX) {
      note(L('Not even checked', 'Même pas vérifié'), 'shut');
      const left = s(c.until - now);
      return right ? L(`Refused, and it was the right password. The door answers before anyone looks at the password. ${left} to wait.`, `Refusé, et c’était pourtant le bon mot de passe. La porte répond avant que quelqu’un regarde le mot de passe. Encore ${left}.`)
        : L(`Refused without looking at the password. ${left} to wait, and knocking does not make it longer.`, `Refusé sans regarder le mot de passe. Encore ${left}, et frapper n’allonge pas l’attente.`);
    }
    if (right) { counters.delete(key); note(L('Signed in', 'Connexion ouverte'), 'open'); return L('Signed in, and this counter goes back to zero.', 'Connexion ouverte, et ce compteur revient à zéro.'); }
    const next = { hits: (c?.hits ?? 0) + 1, until: c?.until ?? now + DECAY };
    counters.set(key, next);
    note(L('Wrong', 'Mauvais'));
    return next.hits < MAX ? L(`Wrong: failure ${next.hits} of 5 for this email from this place.`, `Mauvais\u00a0: échec ${next.hits} sur 5 pour ce courriel depuis cet endroit.`)
      : L('Wrong, and that was the fifth. The door is closed. Try the right password now, or change the place.', 'Mauvais, et c’était le cinquième. La porte est fermée. Essayez maintenant le bon mot de passe, ou changez d’endroit.');
  };
  const wait = () => {
    const shut = counters.get(keyOf())?.hits >= MAX;
    pass(10);
    if (shut && !counters.has(keyOf())) return L('A minute has passed since the first failure, so the counter is empty: five new tries. At this pace, 10,000 words take about 33 hours.', 'Une minute a passé depuis le premier échec\u00a0: le compteur est vide, et voilà cinq nouveaux essais. À ce rythme, 10\u00a0000 mots demandent environ 33 heures.');
    return L('Ten seconds later. The minute runs from the first failure, not from the last one.', 'Dix secondes plus tard. La minute part du premier échec, pas du dernier.');
  };
  const chosen = () => {
    const c = counters.get(keyOf());
    if (!known()) return L('Nobody registered this email. Try a word and look at the counters.', 'Personne n’est inscrit avec ce courriel. Essayez un mot et regardez les compteurs.');
    if (!c) return counters.size ? L('Another pair, another counter. This one is still empty.', 'Une autre paire, un autre compteur. Celui-ci est encore vide.') : L('The counter is empty. Press “Try the next word” until something changes.', 'Le compteur est vide. Appuyez sur «\u00a0Essayer le mot suivant\u00a0» jusqu’à ce que quelque chose change.');
    return v.email.startsWith('NOAH') ? L(`Capital letters do not help: it is the same counter, already at ${c.hits} of 5.`, `Les majuscules n’aident pas\u00a0: c’est le même compteur, déjà à ${c.hits} sur 5.`) : L(`This pair already has its counter, at ${c.hits} of 5.`, `Cette paire a déjà son compteur, à ${c.hits} sur 5.`);
  };
  k.live(values => {
    if (v && v.email === values.email && v.ip === values.ip) return;
    v = values; show(); k.say(chosen());
  });
  k.$$('[data-do]').forEach(b => b.addEventListener('click', () => {
    const what = b.dataset.do;
    if (what === 'reset') { counters.clear(); log.length = 0; now = -PACE; word = 0; }
    const text = what === 'reset' ? chosen() : what === 'wait' ? wait() : attempt(what === 'right');
    show(); k.say(text);
  }));
});
