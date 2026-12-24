// How an S3 listing answers a prefix and a delimiter. addon.py asks for every name and splits them on "/".
mini('prefix', k => {
  const { L } = k, area = k.$('[data-in="keys"]'), start = k.$('[data-in="prefix"]'), list = k.$('[data-list]'), up = k.$('[data-up]');
  const node = (tag, text, cls = '') => { const n = document.createElement(tag); n.textContent = text; n.className = cls; return n; };
  const many = (n, one, more) => `${n} ${n === 1 || (k.fr && n === 0) ? one : more}`;
  const foldersOf = (keys, cut) => new Set(cut ? keys.flatMap(key => key.split(cut).slice(0, -1).map((_, i, parts) => parts.slice(0, i + 1).join(cut) + cut)) : []);
  const press = (text, label, act) => { const b = node('button', text); b.type = 'button'; b.setAttribute('aria-label', label); b.addEventListener('click', () => { act(); draw(); list.focus({ preventScroll: true }); }); return b; };
  let before = null, last = {};
  const draw = k.live(({ keys: text, prefix, cut }) => {
    const keys = [...new Set(text.split('\n').map(x => x.trim()).filter(Boolean))].sort(), rows = new Map();
    for (const key of keys.filter(name => name.startsWith(prefix))) {
      const at = cut ? key.indexOf(cut, prefix.length) : -1;
      rows.set(at < 0 ? key : key.slice(0, at + 1), at >= 0);
    }
    k.$('[data-where]').textContent = prefix || L('the whole bucket', 'tout le compartiment');
    up.disabled = !prefix;
    list.replaceChildren(...[...rows].map(([name, folder]) => {
      const li = node('li', '', folder ? 'folder' : ''), short = name.slice(prefix.length) || name;
      if (folder) li.append(press(short, L(`Open ${name}`, `Ouvrir ${name}`), () => { start.value = name; }), node('span', L('folder', 'dossier')));
      else li.append(node('code', short), press(L('Delete', 'Supprimer'), L(`Delete ${name}`, `Supprimer ${name}`), () => { area.value = keys.filter(key => key !== name).join('\n'); }));
      return li;
    }));
    if (!rows.size) list.append(node('li', L('Nothing here', 'Rien ici')));
    const now = foldersOf(keys, cut), changed = before && last.cut === cut && last.text !== text;
    const gone = changed && [...before].find(f => !now.has(f)), born = changed && [...now].find(f => !before.has(f)), n = [...rows.values()].filter(Boolean).length;
    const answer = [n && many(n, L('folder', 'dossier'), L('folders', 'dossiers')), rows.size > n && many(rows.size - n, L('file', 'fichier'), L('files', 'fichiers'))].filter(Boolean).join(L(' and ', ' et '));
    k.say(!keys.length ? L('The bucket is empty, and every folder went with the names. Type one with slashes, such as lamps/desk/red.obj.', 'Le compartiment est vide, et tous les dossiers sont partis avec les noms. Tapez-en un avec des barres obliques, comme lampes/bureau/rouge.obj.')
      : gone ? L(`${gone} has vanished. Nobody deleted it: no name contains it any more.`, `${gone} a disparu. Personne ne l’a supprimé\u00a0: plus aucun nom ne le contient.`)
      : born ? L(`${born} has appeared. Nobody created it: a name now contains it.`, `${born} est apparu. Personne ne l’a créé\u00a0: un nom le contient maintenant.`)
          : !rows.size ? L(`No name starts with ${prefix}, so the list is empty. That is no error: storage cannot tell a missing folder from an empty one.`, `Aucun nom ne commence par ${prefix}\u00a0: la liste est vide. Ce n’est pas une erreur, car le stockage ne distingue pas un dossier absent d’un dossier vide.`)
            : !cut ? L(`Without a place to cut, the folders are gone. Only ${many(rows.size, 'long name', 'long names')} left.`, `Sans endroit où couper, il n’y a plus de dossiers. Il ne reste que ${many(rows.size, 'long nom', 'longs noms')}.`)
              : cut === '-' ? L('Now the hyphen makes the folders. The names have not changed, only the place where they are cut. Try the prefix scenes/.', 'C’est maintenant le trait d’union qui fait les dossiers. Les noms n’ont pas changé, seulement l’endroit où on les coupe. Essayez le préfixe scenes/.')
                : L(`The server stores ${many(keys.length, 'name', 'names')} and no folder. Asked ${prefix ? `for what starts with ${prefix}` : 'for everything'}, cut at the next slash, it answers with ${answer}.`, `Le serveur garde ${many(keys.length, 'nom', 'noms')} et aucun dossier. Si on lui demande ${prefix ? `ce qui commence par ${prefix}` : 'tout'}, coupé à la barre oblique suivante, il répond par ${answer}.`));
    before = now; last = { cut, text };
  });
  up.addEventListener('click', () => {
    const cut = k.$('[data-in="cut"]').value || '/', path = start.value.endsWith(cut) ? start.value.slice(0, -1) : start.value;
    start.value = path.slice(0, path.lastIndexOf(cut) + 1);
    draw();
    if (up.disabled) list.focus({ preventScroll: true });
  });
});
