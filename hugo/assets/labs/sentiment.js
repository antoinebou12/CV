// analyze_sentiment() in app/core/services/metrics.py, then the label picked by process_fmp_article() in news.py.
mini('sentiment', k => {
  const { L } = k, NAMES = [L('positive', 'positif'), L('negative', 'négatif'), L('neutral', 'neutre')], OLD = [1, 0, 2];
  const pick = k.$('[data-pick]'), sliders = [0, 1, 2].map(i => k.$(`[data-in="s${i}"]`));
  const rows = NAMES.map(() => {
    const add = tag => li.appendChild(document.createElement(tag)), li = document.createElement('li'), name = add('span'), track = add('span'), share = add('b');
    track.className = 'track'; track.append(document.createElement('i'));
    k.$('[data-bars]').append(li);
    return { li, name, share, fill: track.firstChild };
  });
  pick.addEventListener('input', () => { if (pick.value) pick.value.split(',').forEach((v, i) => { sliders[i].value = v; }); });
  sliders.forEach(s => s.addEventListener('input', () => { pick.value = ''; }));
  k.live(({ s0, s1, s2, old }) => {
    const raw = [s0, s1, s2], e = raw.map(Math.exp), total = e[0] + e[1] + e[2], p = e.map(v => v / total);
    const names = old ? OLD.map(i => NAMES[i]) : NAMES, order = [0, 1, 2].sort((a, b) => p[b] - p[a]), top = order[0], next = order[1]; // Hugo's minifier moves destructuring to the front of a const, so none here.
    rows.forEach((r, i) => {
      r.name.textContent = names[i]; r.share.textContent = k.pct(p[i], 1); r.fill.style.width = `${p[i] * 100}%`;
      r.li.className = i === top ? 'top' : '';
      k.$(`[data-v${i}]`).textContent = k.num(raw[i], 1);
    });
    const gap = raw[top] - raw[next], odds = Math.exp(gap), share = k.pct(p[top], p[top] > 0.995 ? 1 : 0), l = names[top];
    if (gap < 0.05) { k.say(L(`An exact tie at ${share}. The code keeps the first name in its list, and the label looks as firm as any other.`, `Une égalité parfaite, à ${share}. Le code garde le premier nom de sa liste, et l’étiquette a l’air aussi sûre qu’une autre.`)); return; }
    if (old && top < 2) { k.say(L(`The model leans ${NAMES[top]}, but the old code stores “${l}”. The number, ${share}, is right. Only the name is wrong, so nothing looks broken.`, `Le modèle penche vers «\u00a0${NAMES[top]}\u00a0», mais l’ancien code enregistre «\u00a0${l}\u00a0». Le nombre, ${share}, est juste. Seul le nom est faux\u00a0: rien n’a l’air brisé.`)); return; }
    const verdict = p[top] < 0.5 ? L(`Labelled ${l} with only ${share}. The two other answers weigh ${k.pct(1 - p[top])} together, and the label does not say so.`, `Étiquette\u00a0: ${l}, avec seulement ${share}. Les deux autres réponses pèsent ensemble ${k.pct(1 - p[top])}, et l’étiquette ne le dit pas.`)
      : p[top] < 0.65 ? L(`Labelled ${l} with ${share}, hardly better than a coin toss.`, `Étiquette\u00a0: ${l}, avec ${share}. C’est à peine mieux que pile ou face.`)
        : L(`Labelled ${l} with ${share}, a much clearer answer.`, `Étiquette\u00a0: ${l}, avec ${share}. La réponse est bien plus nette.`);
    k.say(`${verdict} ${L(`A lead of ${k.num(gap, 1)} in raw score makes it ${k.num(odds, odds < 10 ? 1 : 0)} times as likely as ${names[next]}.`, `Avec ${k.num(gap, 1)} de plus en note brute, elle est ${k.num(odds, odds < 10 ? 1 : 0)} fois plus probable que «\u00a0${names[next]}\u00a0».`)}`);
  });
});
