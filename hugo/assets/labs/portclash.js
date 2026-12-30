// [name, ports published in docker-compose.yml, ports the firewall step reads in config.yml], another-install-script 6e1e193.
mini('portclash', k => {
  const SERVICES = {
    heimdall: ['Heimdall', [8080, 8443], [8080, 8443]],
    openldap: ['OpenLDAP', [389, 636, 8080], [6889]],
    dashmachine: ['DashMachine', [5000], [5000]],
    dailynotes: ['DailyNotes', [5000], [5000]],
    gitea: ['Gitea', [222, 3000], [222, 8008]],
    nextcloud: ['Nextcloud', [9321], [6889]],
    portainer: ['Portainer', [9001], []],
    deluge: ['Deluge', [8112], []],
    jellyfin: ['Jellyfin', [8096, 8920], [8096, 8920]],
    sonarr: ['Sonarr', [8989], [8989]],
  };
  const list = k.$('[data-list]'), join = a => a.join(', ');
  k.live(v => {
    const taken = new Map(); let stopped = 0, wrong = 0;
    const picked = Object.keys(SERVICES).filter(id => v[id]);
    list.replaceChildren(...picked.map(id => {
      const [name, opens, rule] = SERVICES[id], busy = opens.find(p => taken.has(p)), li = document.createElement('li'), b = document.createElement('b'), end = document.createElement('span'), wall = document.createElement('small');
      b.textContent = name;
      if (busy) { stopped++; li.className = 'stop'; end.textContent = k.L(`does not start: ${taken.get(busy)} already uses port ${busy}`, `ne démarre pas : ${taken.get(busy)} occupe déjà le port ${busy}`); }
      else { opens.forEach(p => taken.set(p, name)); end.textContent = k.L(`starts, on ${join(opens)}`, `démarre, sur ${join(opens)}`); }
      const extra = rule.filter(p => !opens.includes(p)), missing = opens.filter(p => !rule.includes(p));
      if (extra.length || missing.length) { wrong++; wall.textContent = [missing.length && k.L(`forgets ${join(missing)}`, `oublie ${join(missing)}`), extra.length && k.L(`opens ${join(extra)} for nobody`, `ouvre ${join(extra)} pour personne`)].filter(Boolean).join(k.L(' and ', ' et ')); wall.textContent = k.L('The firewall rule ', 'La règle du pare-feu ') + wall.textContent; }
      li.append(b, ' ', end, ...(wall.textContent ? [wall] : []));
      return li;
    }));
    const up = picked.length - stopped;
    k.say(!picked.length ? k.L('Tick a few services.', 'Cochez quelques services.')
      : `${k.L(`${up} of ${picked.length} start.`, `${up} sur ${picked.length} ${up > 1 ? 'démarrent' : 'démarre'}.`)} ${wrong ? k.L(`The settings file is out of step with ${wrong} of them.`, `Le fichier de réglages ne correspond pas pour ${wrong} d’entre eux.`) : k.L('The settings file agrees with all of them.', 'Le fichier de réglages correspond pour tous.')}`);
  });
});
