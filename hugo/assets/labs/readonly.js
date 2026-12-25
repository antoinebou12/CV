// The method check of Save Garage, engine/xbox_cloud/windows/native_storage_broker.ps1, before and after the changed line. No request is made.
mini('readonly', k => {
  const { L } = k, list = k.$('[data-saves]');
  const RULE = { first: "if ($method -notin @('GET', 'POST', 'PUT', 'DELETE')) { throw … }", mine: "if ($method -cne 'GET') { throw … }" };
  const NAMES = [L('Slot 1', 'Emplacement 1'), L('Slot 2', 'Emplacement 2'), L('Autosave', 'Automatique')];
  let next, saves, sent, values, changed;
  const stamp = () => Math.floor(next() * 65536).toString(16).toUpperCase().padStart(4, '0');
  const reset = () => { next = k.random(7); saves = [.12, .48, .8].map((done, i) => ({ name: NAMES[i], done, stamp: stamp(), copy: null })); sent = 0; changed = -1; };
  const show = () => list.replaceChildren(...saves.map((s, i) => {
    const li = document.createElement('li');
    li.className = i === changed ? 'hit' : '';
    const old = s.copy && s.copy.stamp !== s.stamp;
    for (const [tag, text] of [['strong', s.name], ['span', L(`Cloud: ${k.pct(s.done)}, stamp `, `Nuage\u00a0: ${k.pct(s.done)}, marque `)], ['span', s.copy ? L(`PC: ${k.pct(s.copy.done)}, stamp ${s.copy.stamp}${old ? ', the older one' : ''}`, `PC\u00a0: ${k.pct(s.copy.done)}, marque ${s.copy.stamp}${old ? ', l’ancienne' : ''}`) : L('PC: no copy', 'PC\u00a0: pas de copie')]]) {
      const n = document.createElement(tag);
      n.textContent = text;
      if (li.childNodes.length === 1) { const b = document.createElement('b'); b.textContent = s.stamp; n.append(b); }
      li.append(n);
    }
    return li;
  }));
  const hello = () => k.say(L('Three saves, and nothing sent yet. Try to change one, then switch the line and try again.', 'Trois sauvegardes, et rien d’envoyé pour l’instant. Essayez d’en changer une, puis changez de ligne et réessayez.'));
  const send = method => {
    const s = saves[values.save];
    changed = -1;
    if (values.rule === 'mine' && method !== 'GET') k.say(L(`${method} is not GET, so the script stops with an error. The request never left the PC, and every stamp is the same.`, `${method} n’est pas GET\u00a0: le script s’arrête sur une erreur. La requête n’a jamais quitté le PC, et toutes les marques sont les mêmes.`));
    else if (method === 'DELETE') k.say(L('This line lets DELETE through. Another one, just after it in Save Garage, stops it: there, DELETE may only give back a lock.', 'Cette ligne laisse passer DELETE. Une autre, juste après dans Save Garage, l’arrête\u00a0: DELETE n’y sert qu’à rendre un verrou.'));
    else if (method === 'GET') {
      sent++; s.copy = { done: s.done, stamp: s.stamp };
      k.say(L(`${s.name} is on the PC. The cloud kept its save and its stamp: reading leaves no mark.`, `${s.name}\u00a0: la copie est sur le PC. Le nuage a gardé sa sauvegarde et sa marque\u00a0: lire ne laisse pas de trace.`));
    } else {
      sent++;
      const same = s.done === 1, safe = s.copy && s.copy.done !== 1;
      s.done = 1; s.stamp = stamp(); changed = +values.save;
      k.say(same ? L('You sent the same file again, and the stamp still changed. It marks the writing, not the difference.', 'Vous avez renvoyé le même fichier, et la marque a quand même changé. Elle signale l’écriture, pas la différence.')
        : safe ? L('An edited save took its place, with a new stamp. The older one survives only on your PC.', 'Une sauvegarde modifiée a pris sa place, avec une nouvelle marque. L’ancienne n’existe plus que sur votre PC.')
          : L('An edited save took its place, with a new stamp. You had no copy, so the older one is gone.', 'Une sauvegarde modifiée a pris sa place, avec une nouvelle marque. Vous n’aviez pas de copie\u00a0: l’ancienne est perdue.'));
    }
    show();
  };
  reset();
  k.live(v => {
    if (values && v.rule === values.rule && v.save === values.save) return;
    const turned = values && v.rule !== values.rule;
    values = v;
    k.$('[data-rule]').textContent = RULE[v.rule];
    show();
    if (turned) k.say(v.rule === 'mine' ? L('Now only GET passes. Press PUT and watch the stamps.', 'Maintenant, seul GET passe. Appuyez sur PUT et surveillez les marques.') : L('GET, POST, PUT and DELETE all pass this line again.', 'GET, POST, PUT et DELETE passent de nouveau cette ligne.'));
    else if (!sent) hello();
  });
  k.$$('[data-send]').forEach(b => b.addEventListener('click', () => send(b.dataset.send)));
  k.$('[data-reset]').addEventListener('click', () => { reset(); show(); hello(); });
});
