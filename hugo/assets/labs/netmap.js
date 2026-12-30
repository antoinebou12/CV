// A map as data. A node is [name, row, x as a share of the width, what it lives inside]: when that stops, it stops too.
mini('netmap', k => {
  const { L } = k, aws = k.root.dataset.map === 'aws';
  const HOME = {
    rows: 8,
    zones: [[0, 0, 0, 1, L('Outside', 'Dehors')], [1, 4, 0, 1, L('At home: real machines', 'À la maison\u00a0: de vraies machines')], [5, 7, 0, 1, L('Inside the rack server: virtual', 'Dans le serveur\u00a0: du virtuel')]],
    nodes: {
      visitor: [L('A friend', 'Un ami'), 0, .17], front: [L('Rented server\nCaddy', 'Serveur loué\nCaddy'), 0, .5], away: [L('Me, in a café', 'Moi, au café'), 0, .83],
      modem: ['Modem', 1, .5, 'power'], router: [L('Router\nand Wi-Fi', 'Routeur\net Wi-Fi'), 2, .5, 'power'], pc: [L('Me, at home', 'Moi, chez moi'), 3, .17], sw: [L('Switch', 'Commutateur'), 3, .5, 'power'], server: [L('Rack server', 'Serveur'), 4, .5, 'power'],
      prox: ['Proxmox', 5, .5, 'server'], docker: [L('Docker\nmachine', 'Machine\nDocker'), 6, .31, 'prox'], club: [L('Club\nmachine', 'Machine\ndu club'), 6, .84, 'prox'],
      jelly: ['Jellyfin', 7, .17, 'docker'], wiki: ['BookStack', 7, .47, 'docker'], alone: [L('Isolated\ncontainer', 'Conteneur\nisolé'), 7, .84, 'prox'],
    },
    links: ['visitor front', 'front modem', 'away modem vpn', 'modem router', 'router pc', 'router sw', 'sw server', 'server prox', 'prox docker', 'prox club', 'prox alone', 'docker jelly', 'docker wiki'],
    goals: {
      friend: [L('A friend, opening the shared service', 'Un ami, qui ouvre le service partagé'), ['visitor front modem router sw server prox docker jelly']],
      film: [L('Me, watching a film at home', 'Moi, qui regarde un film chez moi'), ['pc router sw server prox docker jelly']],
      admin: [L('Me, managing the server from a café', 'Moi, qui gère le serveur depuis un café'), ['away modem router sw server prox']],
      club: [L('A visitor, opening the club’s site', 'Une visite, qui ouvre le site du club'), ['visitor front modem router sw server prox club']],
    },
    off: {
      none: [L('Nothing', 'Rien'), L('Everything answers. Notice how many things a friend’s request goes through, and how few mine does when I am at home.', 'Tout répond. Remarquez combien de choses traverse la requête d’un ami, et combien peu la mienne quand je suis chez moi.')],
      front: [L('The rented server', 'Le serveur loué'), L('Outside, the shared pages vanish. Nothing is broken at home, and I still get in from the café, because my VPN does not pass through it here.', 'Dehors, les pages partagées disparaissent. Rien n’est cassé à la maison, et j’entre encore depuis le café, parce que mon VPN n’y passe pas ici.')],
      modem: [L('The Internet line', 'La ligne Internet'), L('The house is cut off, and the film keeps playing. It never needed the Internet, only the router, the switch and the server.', 'La maison est coupée du monde, et le film continue. Il n’a jamais eu besoin d’Internet, seulement du routeur, du commutateur et du serveur.')],
      router: [L('The router', 'Le routeur'), L('One small box stops everybody. The server is running perfectly, and nobody can reach it.', 'Une petite boîte arrête tout le monde. Le serveur tourne parfaitement, et personne ne peut le joindre.')],
      server: [L('The rack server', 'Le serveur'), L('One machine goes, and everything virtual goes with it. Seven separate things on the map were one piece of metal.', 'Une machine tombe, et tout le virtuel tombe avec elle. Sept choses séparées sur le plan étaient un seul morceau de métal.')],
      docker: [L('The Docker machine', 'La machine Docker'), L('Its containers stop, and the club notices nothing. That wall between virtual machines is the reason to have several.', 'Ses conteneurs s’arrêtent, et le club ne remarque rien. Ce mur entre les machines virtuelles est la raison d’en avoir plusieurs.')],
      jelly: [L('Only the Jellyfin container', 'Seulement le conteneur Jellyfin'), L('One program stops. BookStack, in the next container, keeps going. Start a new copy and the films are back, since they live in a folder outside it.', 'Un programme s’arrête. BookStack, dans le conteneur voisin, continue. Démarrez une nouvelle copie et les films reviennent, car ils vivent dans un dossier à l’extérieur.')],
      power: [L('The power, once the battery is empty', 'Le courant, une fois la batterie vide'), L('Every real machine stops at once. The battery on the shelf buys the minutes needed to shut down properly, not a whole evening.', 'Toutes les vraies machines s’arrêtent d’un coup. La batterie sur l’étagère donne les minutes qu’il faut pour tout éteindre proprement, pas une soirée entière.')],
    },
  };
  // off: the sentence with two zones, then the one with a single zone.
  const AWS = {
    rows: 6,
    zones: [[0, 0, 0, 1, L('Outside', 'Dehors')], [1, 5, 0, 1, L('One AWS region', 'Une région AWS')], [2, 4, .02, .98, L('Private network', 'Réseau privé')], [3, 4, .04, .48, 'Zone A'], [3, 4, .52, .96, 'Zone B']],
    nodes: {
      visitor: [L('A visitor', 'Une visite'), 0, .26], dns: [L('Name\nservice', 'Service\nde noms'), 0, .74],
      gate: [L('Internet\ngateway', 'Passerelle\nInternet'), 1, .74, 'region'], lb: [L('Load\nbalancer', 'Répartiteur'), 2, .74, 'region'],
      srvA: [L('Server A', 'Serveur A'), 3, .26, 'zoneA'], srvB: [L('Server B', 'Serveur B'), 3, .74, 'zoneB'],
      dbA: [L('Database', 'Base de\ndonnées'), 4, .26, 'zoneA'], dbB: [L('Its copy', 'Sa copie'), 4, .74, 'zoneB'], s3: [L('File\nstorage', 'Stockage\nde fichiers'), 5, .26, 'region'],
    },
    links: ['visitor dns', 'dns gate', 'gate lb', 'lb srvA', 'lb srvB', 'srvA dbA', 'srvB dbA', 'dbA dbB', 'srvB dbB rare', 'srvA dbB rare', 'visitor s3 rare'],
    goals: {
      page: [L('A visitor, opening a page', 'Une visite, qui ouvre une page'), ['visitor dns gate lb srvA', 'visitor dns gate lb srvB']],
      order: [L('A visitor, saving an order', 'Une visite, qui enregistre une commande'), ['visitor dns gate lb srvA dbA', 'visitor dns gate lb srvB dbA', 'visitor dns gate lb srvB dbB', 'visitor dns gate lb srvA dbB']],
      photo: [L('A visitor, loading a photo', 'Une visite, qui charge une photo'), ['visitor s3']],
    },
    off: {
      none: [L('Nothing', 'Rien'), L('Everything answers. The load balancer shares the visits between the two servers, and the copy of the database only listens.', 'Tout répond. Le répartiteur partage les visites entre les deux serveurs, et la copie de la base de données ne fait qu’écouter.'), L('Everything answers, for about half the price of these servers and databases. It works until the first bad day.', 'Tout répond, pour environ la moitié du prix de ces serveurs et bases de données. Ça fonctionne jusqu’au premier mauvais jour.')],
      srvA: [L('Server A', 'Le serveur A'), L('The load balancer stops sending visits to A, and B takes them all. Outside, almost nobody can tell.', 'Le répartiteur cesse d’envoyer des visites à A, et B les prend toutes. Dehors, presque personne ne le voit.'), L('The only server is gone, so the pages are too. The database is fine, and nobody can ask it anything.', 'Le seul serveur est tombé, et les pages avec lui. La base de données va bien, et personne ne peut rien lui demander.')],
      dbA: [L('The main database', 'La base de données principale'), L('The copy becomes the main one. That usually takes one to two minutes, and orders fail in the meantime.', 'La copie devient la principale. Cela prend en général une à deux minutes, et les commandes échouent en attendant.'), L('Pages still open, but no order can be saved. A new server would not help: what is missing is the data.', 'Les pages s’ouvrent encore, mais aucune commande ne s’enregistre. Un nouveau serveur n’y ferait rien\u00a0: ce sont les données qui manquent.')],
      zoneA: [L('All of zone A', 'Toute la zone A'), L('Power or network trouble in one group of buildings. The other zone holds the whole site by itself.', 'Une panne de courant ou de réseau dans un groupe de bâtiments. L’autre zone porte tout le site à elle seule.'), L('Everything was in one place, like a server in a closet. Only the photos are left, because file storage already keeps copies in several zones.', 'Tout était au même endroit, comme un serveur dans un placard. Il ne reste que les photos, parce que le stockage de fichiers garde déjà des copies dans plusieurs zones.')],
      lb: [L('The load balancer', 'Le répartiteur'), L('Both servers are healthy and nobody reaches them. It is the router at home all over again, and the reason AWS runs this part in several zones.', 'Les deux serveurs vont bien et personne ne les atteint. C’est le routeur de la maison qui recommence, et la raison pour laquelle AWS fait tourner cette pièce dans plusieurs zones.'), L('The server is healthy and nobody reaches it. It is the router at home all over again.', 'Le serveur va bien et personne ne l’atteint. C’est le routeur de la maison qui recommence.')],
      region: [L('The whole region', 'Toute la région'), L('Two zones do not help here, since both are in the same region. Surviving this takes a second region, and few small sites need one.', 'Deux zones n’aident pas ici, car elles sont dans la même région. Survivre à cela demande une deuxième région, et peu de petits sites en ont besoin.'), L('Everything is gone until the region comes back. Surviving this takes a second region, and few small sites need one.', 'Tout est perdu jusqu’au retour de la région. Survivre à cela demande une deuxième région, et peu de petits sites en ont besoin.')],
    },
  };
  const M = aws ? AWS : HOME, INSIDE = { zoneA: 'region', zoneB: 'region' }, plot = k.$('[data-plot]'), list = k.$('[data-goals]');
  const ROW = 72, BOX = 44, GAPS = aws ? [1, 2, 3, 5] : [1, 5];            // rows that open a new zone get more air
  const top = r => 32 + r * ROW + 30 * GAPS.filter(g => g <= r).length;
  for (const [name, from] of [['off', M.off], ['goal', M.goals]]) k.$(`[data-in="${name}"]`).append(...Object.entries(from).map(([id, [text]]) => new Option(text, id)));

  k.live(v => {
    const one = aws && !v.second, skip = id => one && id.endsWith('B');
    const dead = id => !!id && (id === v.off || skip(id) || dead(M.nodes[id] ? M.nodes[id][3] : INSIDE[id]));
    const road = id => M.goals[id][1].map(p => p.split(' ')).find(p => !p.some(dead));
    const { s, w } = k.svg(plot, top(M.rows - 1) + BOX + 14), bw = Math.min(150, w * .3), mid = id => [w * M.nodes[id][2], top(M.nodes[id][1]) + BOX / 2];
    const names = [];                                                     // drawn last, so no wire crosses them
    M.zones.forEach(([a, b, x0, x1, name], i) => {
      if (one && name === 'Zone B') return;
      s.append(k.el('rect', { x: w * x0 + 1, y: top(a) - 30, width: w * (x1 - x0) - 2, height: top(b) - top(a) + BOX + 40, rx: 8, class: `zone z${aws ? Math.min(i, 3) : i}` }));
      names.push(k.el('text', { x: w * x0 + 10, y: top(a) - 11, class: 'zone-name' }, name));
    });
    const used = road(v.goal), want = used || M.goals[v.goal][1][0].split(' '), steps = new Set(want.slice(1).flatMap((id, i) => [`${want[i]} ${id}`, `${id} ${want[i]}`]));
    for (const [a, b, note] of M.links.map(l => l.split(' '))) {
      if (skip(a) || skip(b)) continue;
      const [x1, y1] = mid(a), [x2, y2] = mid(b), on = steps.has(`${a} ${b}`);
      if (note === 'rare' && !on) continue;                               // drawn only when it is the subject
      s.append(k.el('path', { d: b === 's3' ? `M${x1 - bw / 2} ${y1}H${w * .012}V${y2}H${x2}` : `M${x1} ${y1}L${x2} ${y2}`, class: `wire${dead(a) || dead(b) ? ' cut' : ''}${on ? (used ? ' used' : ' used bad') : ''}` }));
      if (note === 'vpn') s.append(k.el('text', { x: (x1 + x2) / 2 + 14, y: (y1 + y2) / 2 + 14 }, 'VPN'));
    }
    for (const [id, [name, r, x]] of Object.entries(M.nodes)) {
      if (skip(id)) continue;
      const parts = name.split('\n'), y = top(r), state = v.off === id ? 'off' : dead(id) ? 'dead' : used && want.includes(id) ? 'on' : '';
      s.append(k.el('rect', { x: w * x - bw / 2, y, width: bw, height: BOX, rx: 6, class: `box ${state}` }),
        ...parts.map((t, i) => k.el('text', { x: w * x, y: y + BOX / 2 + 5 + (i - (parts.length - 1) / 2) * 17, 'text-anchor': 'middle', class: `label ${state}` }, t)));
    }
    s.append(...names);
    k.say(M.off[v.off][one ? 2 : 1]);
    list.replaceChildren(...Object.entries(M.goals).map(([id, [text]]) => {
      const li = document.createElement('li'), mark = document.createElement('strong'), ok = !!road(id);
      li.className = ok ? 'ok' : 'no'; mark.textContent = ok ? L('Works', 'Marche') : L('Does not work', 'Ne marche pas');
      li.append(mark, ` ${text}`);
      return li;
    }));
  });
});
