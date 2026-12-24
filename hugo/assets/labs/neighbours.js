// The search described in the page: ratings of 1 to 5 stored from -1 to 1, nearest people first, then the sum of what they thought of the rest.
mini('neighbours', k => {
  const { L } = k, FILMS = ['Titanic', 'Alien', 'Shrek', 'Rocky', 'Casablanca', 'Fargo', 'Amélie', 'E.T.', 'Parasite'], NEAR = 3;
  // 0 means not seen.
  const PEOPLE = {
    Zoé: [5, 1, 4, 0, 5, 2, 5, 4, 0], Malik: [1, 5, 2, 0, 3, 5, 2, 0, 5], Théo: [5, 5, 5, 4, 0, 4, 3, 5, 3], Rosa: [5, 2, 0, 3, 4, 0, 5, 4, 2],
    Noor: [1, 5, 0, 3, 3, 5, 0, 3, 4], Inès: [5, 4, 3, 5, 4, 2, 3, 5, 0], Liam: [2, 4, 5, 5, 1, 4, 1, 4, 4], Hugo: [4, 1, 5, 0, 3, 1, 4, 5, 2],
  };
  const scale = v => (v ? (v - 3) / 2 : 0);
  k.live(({ fixed, ...f }) => {
    const mine = FILMS.map((_, i) => +(f[`f${i}`] ?? 0)), sent = mine.map(v => (fixed ? scale(v) : v)), rated = mine.flatMap((v, i) => (v ? [i] : []));
    const people = Object.entries(PEOPLE).map(([name, r]) => ({ name, r, match: r.reduce((sum, v, i) => sum + scale(v) * sent[i], 0) })).sort((a, b) => b.match - a.match);
    const near = people.slice(0, NEAR), twin = near[0], tips = FILMS.map((film, i) => ({ film, i, total: near.reduce((sum, p) => sum + scale(p.r[i]), 0) })).filter(t => !mine[t.i]).sort((a, b) => b.total - a.total).slice(0, 3);
    const flat = !rated.length || people[0].match === people.at(-1).match;
    k.$('[data-rows]').replaceChildren(...people.map((p, n) => {
      const tr = document.createElement('tr');
      if (n < NEAR && !flat) tr.className = 'near';
      [p.name, rated.map(i => `${FILMS[i]}\u00a0${p.r[i] || L('not seen', 'pas vu')}`).join(', ') || '–', k.num(p.match, 1)].forEach((text, i) => { const cell = document.createElement(i ? 'td' : 'th'); if (!i) cell.scope = 'row'; cell.textContent = text; tr.append(cell); });
      return tr;
    }));
    k.$('[data-tips]').textContent = flat ? L('nothing yet', 'rien pour l’instant') : tips.map(t => `${t.film} (${t.total > 0 ? '+' : ''}${k.num(t.total, 1)})`).join(', ');
    if (!rated.length) { k.say(L('Rate at least one film. Without a rating you are nowhere on the map, so nobody is near you.', 'Notez au moins un film. Sans note, vous n’êtes nulle part sur la carte\u00a0: personne n’est près de vous.')); return; }
    if (flat) { k.say(L('A 3 becomes zero, so it says nothing about you. Everyone is equally far. Love or hate something.', 'Un 3 devient zéro et ne dit rien de vous. Tout le monde est à la même distance. Adorez ou détestez quelque chose.')); return; }
    const hated = rated.find(i => mine[i] < 3 && twin.r[i] > 3);
    k.say(twin.match <= 0 ? L('Nobody here shares your taste. The app would still pick three people, the least different ones, and suggest their films.', 'Personne ici ne partage vos goûts. L’application choisirait quand même trois personnes, les moins différentes, et proposerait leurs films.')
      : !fixed && hated !== undefined ? L(`Your twin is ${twin.name}, who gave ${twin.r[hated]} to ${FILMS[hated]}, a film you disliked. Your low rating is still a positive number, so it counts in favour. The suggestions look fine all the same.`, `Votre jumeau est ${twin.name}, avec un ${twin.r[hated]} pour ${FILMS[hated]}, un film que vous n’avez pas aimé. Votre mauvaise note reste un nombre positif\u00a0: elle compte en faveur du film. Les suggestions ont pourtant l’air bonnes.`)
        : fixed ? L(`Your twin is ${twin.name}. Together, the top three would show you ${tips[0].film}, and nobody had to say what the film is about. Now untick the box and see who takes the first place.`, `Votre jumeau est ${twin.name}. Ensemble, les trois premiers vous proposent ${tips[0].film}, et personne n’a eu à dire de quoi parle le film. Décochez maintenant la case et voyez qui prend la première place.`)
          : L(`Your twin is ${twin.name}. Nothing looks wrong here, because you disliked nothing that ${twin.name} loved. Give a 1 to a popular film and look again.`, `Votre jumeau est ${twin.name}. Rien ne semble clocher, parce que vous n’avez détesté aucun de ses films préférés. Donnez un 1 à un film populaire et regardez encore.`));
  });
});
