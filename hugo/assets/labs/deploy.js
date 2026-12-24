// The decisions of the deployment script, simplified: ask whether the server answers, then do only what is missing.
mini('deploy', k => {
  const { L } = k, list = k.$('[data-steps]'), button = k.$('[data-run]');
  const WORD = { do: L('Changed', 'Changé'), ok: L('Checked', 'Vérifié'), skip: L('Skipped', 'Sauté'), fail: L('Stopped', 'Arrêté'), wait: L('Not reached', 'Pas atteint') };
  const plan = ({ now, typo, check }) => {
    const fresh = now === 'first' || now === 'lost', steps = [];
    const add = (name, state, text) => steps.push({ name, state: steps.some(s => s.state === 'fail') ? 'wait' : state, text });
    add(L('Ask: does the server answer?', 'Demander\u00a0: le serveur répond-il\u00a0?'), 'ok', fresh ? L('No, so one has to be created.', 'Non, il faut donc en créer un.') : L('Yes, so it stays.', 'Oui, il reste donc en place.'));
    add(L('Terraform: the server', 'Terraform\u00a0: le serveur'), fresh ? 'do' : 'skip', now === 'lost' ? L('Creates one from the same description.', 'En crée un à partir de la même description.') : fresh ? L('Creates one small machine.', 'Crée une petite machine.') : L('It already exists.', 'Il existe déjà.'));
    add(L('Terraform: the names', 'Terraform\u00a0: les noms'), fresh ? 'do' : 'skip', now === 'lost' ? L('Moves the site’s name to the new address.', 'Dirige le nom du site vers la nouvelle adresse.') : fresh ? L('Points the site’s name at its address.', 'Dirige le nom du site vers son adresse.') : L('They already point at it.', 'Ils y mènent déjà.'));
    add(L('Ansible: the programs', 'Ansible\u00a0: les programmes'), fresh ? 'do' : 'ok', fresh ? L('Installs Docker, the firewall and the rest.', 'Installe Docker, le pare-feu et le reste.') : L('Compares, and finds nothing missing.', 'Compare, et ne trouve rien à ajouter.'));
    add(L('Check the file of sites', 'Vérifier le fichier des sites'), !check ? 'skip' : typo ? 'fail' : 'ok', !check ? L('Nobody looked at it.', 'Personne ne l’a regardé.') : typo ? L('A brace is missing on line 4.', 'Il manque une accolade à la ligne 4.') : L('The file is valid.', 'Le fichier est valide.'));
    add(L('Caddy: use the file', 'Caddy\u00a0: utiliser le fichier'), typo ? 'fail' : now === 'same' ? 'skip' : 'do', typo ? L('It cannot start with this file.', 'Il ne peut pas démarrer avec ce fichier.') : now === 'same' ? L('Same file as last time.', 'Même fichier que la dernière fois.') : now === 'route' ? L('Opens the new door.', 'Ouvre la nouvelle porte.') : L('Starts, with every site.', 'Démarre, avec tous les sites.'));
    add(L('Visit one page', 'Visiter une page'), 'ok', L('It answers.', 'Elle répond.'));
    return steps;
  };
  const verdict = (steps, { now, typo, check }) => {
    const n = steps.filter(s => s.state === 'do').length, fresh = now === 'first' || now === 'lost';
    if (typo && check) return fresh
      ? L('Stopped in time. The server exists but shows nothing yet. Fix the line and deploy again: the first steps will be skipped.', 'Arrêté à temps. Le serveur existe, mais ne montre encore rien. Corrigez la ligne et redéployez\u00a0: les premières étapes seront sautées.')
      : L('Stopped in time. Visitors still see the old version, and nothing broke.', 'Arrêté à temps. Les visiteurs voient encore l’ancienne version, et rien n’est cassé.');
    if (typo) return L('Every site is down. The mistake was found by using it.', 'Tous les sites sont en panne. La faute a été trouvée en s’en servant.');
    if (!n) return L('Online, and nothing was touched. You can run it again as often as you like.', 'En ligne, et rien n’a bougé. Vous pouvez relancer autant de fois que vous voulez.');
    return L(`Online. ${n === 1 ? 'One step' : `${n} steps`} changed something, the others were already right.`, `En ligne. ${n === 1 ? 'Une étape a' : `${n} étapes ont`} changé quelque chose, les autres étaient déjà en ordre.`);
  };
  let timer = 0, values;
  const show = (steps, upTo) => list.replaceChildren(...steps.map((s, i) => {
    const li = document.createElement('li'), done = i < upTo;
    li.className = done ? s.state : i === upTo ? 'now' : '';
    for (const [tag, text] of [['strong', s.name], ['b', done ? WORD[s.state] : ''], ['span', done && s.state !== 'wait' ? s.text : '']]) {
      const n = document.createElement(tag);
      n.textContent = text;
      li.append(n);
    }
    return li;
  }));
  k.live(v => {
    if (values && Object.keys(v).every(key => v[key] === values[key])) return;
    clearTimeout(timer);
    values = v;
    show(plan(v), -1);
    k.say(L('Seven steps are waiting. Guess which ones will change something, then deploy.', 'Sept étapes attendent. Devinez lesquelles changeront quelque chose, puis déployez.'));
  });
  button.addEventListener('click', () => {
    clearTimeout(timer);
    const steps = plan(values), last = steps.findIndex(s => s.state === 'fail'), end = last < 0 ? steps.length : last + 1;
    let i = k.still.matches ? end : 0;
    const next = () => {
      if (i < end) { show(steps, i++); timer = setTimeout(next, 420); return; }
      show(steps, steps.length);
      k.say(verdict(steps, values));
    };
    k.say(L('Deploying…', 'Déploiement en cours…'));
    next();
  });
});
