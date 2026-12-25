// webOS deletes /media/developer when the 1,000-hour Developer Mode session ends.
mini('devtimer', k => {
  const L = k.L, HOURS = 1000, EVERY = 30;
  k.live(v => {
    const since = v.renew ? v.days % EVERY : v.days, left = HOURS - since * 24, erased = !v.gone && left <= 0;
    k.$('[data-d]').textContent = v.days;
    const state = erased ? L('Deleted', 'Supprimé') : L('Still there', 'Toujours là');
    k.$('[data-rows]').replaceChildren(...[L('The launcher and its app rows', 'Le lanceur et ses rangées'), L('Homebrew Channel, which restores root', 'Homebrew Channel, qui rétablit l’accès root')].map(n => { const tr = document.createElement('tr'), th = document.createElement('th'), td = document.createElement('td'); th.scope = 'row'; th.textContent = n; td.textContent = state; if (erased) td.className = 'out'; tr.append(th, td); return tr; }));
    const d = Math.floor(left / 24), h = left % 24;
    k.say(v.gone ? L('No app, no session, no countdown. The number of days no longer matters.', 'Pas d’application, pas de session, pas de compte à rebours. Le nombre de jours n’a plus d’importance.')
      : erased ? L('The session is over, so the folder is gone. The repair tool was inside, and a restart brings back LG’s home page.', 'La session est finie, donc le dossier a disparu. L’outil de réparation était dedans, et un redémarrage ramène la page d’accueil de LG.')
        : v.renew ? L(`${d} ${d === 1 ? 'day' : 'days'} and ${h} hours left. It holds for as long as you never forget.`, `Il reste ${d} ${d > 1 ? 'jours' : 'jour'} et ${h} heures. Ça tient tant que vous n’oubliez jamais.`)
          : L(`${d} ${d === 1 ? 'day' : 'days'} and ${h} hours left. Nothing on the screen warns you.`, `Il reste ${d} ${d > 1 ? 'jours' : 'jour'} et ${h} heures. Rien à l’écran ne vous prévient.`));
  });
});
