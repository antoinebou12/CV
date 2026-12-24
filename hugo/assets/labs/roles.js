// AuthController.registerUser gives the roles, the @PreAuthorize line of each controller decides what they open.
mini('roles', k => {
  const { L } = k;
  const DOORS = [
    ['GET /caddy/ping', L('Ask whether the web server answers', 'Demander si le serveur Web répond'), null],
    ['GET /files/{id}', L('Fetch a file by its number', 'Reprendre un fichier par son numéro'), ['USER', 'MODERATOR', 'ADMIN']],
    ['POST /files/documents', L('Put a file on the server', 'Déposer un fichier sur le serveur'), ['MODERATOR', 'ADMIN']],
    ['GET /user/mod', L('Read the moderators’ page', 'Lire la page des modérateurs'), ['MODERATOR']],
    ['GET /containers/list', L('List the Docker containers', 'Lister les conteneurs Docker'), ['MOD', 'ADMIN']], // MOD is the repository's own mistake: no such role exists
    ['GET /user/admin', L('Read the administrators’ page', 'Lire la page des administrateurs'), ['ADMIN']],
    ['POST /ssh/cli', L('Run a command on another machine', 'Lancer une commande sur une autre machine'), ['ADMIN']],
  ];
  const opens = (needed, roles) => !needed || needed.some(r => roles.has(r));
  const node = (tag, text, cls = '') => { const n = document.createElement(tag); n.textContent = text; n.className = cls; return n; };
  k.live(({ user, mod, admin, fix }) => {
    const asked = [user && 'user', mod && 'mod', admin && 'admin'].filter(Boolean);
    const roles = new Set(fix ? ['USER'] : asked.map(word => (word === 'mod' ? 'MODERATOR' : 'USER'))), plain = new Set(['USER']);
    k.$('[data-body]').textContent = `POST /auth/signup\n{\n  "username": "${L('visitor', 'visiteur')}",\n  "email": "visitor@example.com",\n  "password": "••••••••",\n  "roles": [${asked.map(r => `"${r}"`).join(', ')}]\n}`;
    k.$('[data-given]').textContent = roles.size ? [...roles].map(r => `ROLE_${r}`).join(', ') : L('no role', 'aucun rôle');
    k.$('[data-doors]').replaceChildren(...DOORS.map(([path, what, needed]) => {
      const yes = opens(needed, roles), extra = yes && !opens(needed, plain), li = node('li', '', extra ? 'extra' : yes ? 'open' : 'shut');
      li.append(node('strong', what), node('b', extra ? L('Open: you asked', 'Ouvert\u00a0: demandé') : yes ? L('Open', 'Ouvert') : L('Refused', 'Refusé')), node('code', path));
      return li;
    }));
    k.say(fix ? (mod || admin ? L('The request still asks, and the server no longer reads that part. Every new account is an ordinary one, until an administrator raises it.', 'La demande réclame toujours, mais le serveur ne lit plus cette partie. Tout nouveau compte est ordinaire, jusqu’à ce qu’un administrateur le change.')
      : L('An ordinary account. With the fix on, tick any word you like: the result stays the same.', 'Un compte ordinaire. Avec la correction, cochez le mot que vous voulez\u00a0: le résultat reste le même.'))
      : mod ? L('One word, and you are a moderator who can put files on the server. Nobody checked who you are. Now switch on the fix.', 'Un seul mot, et vous voilà modérateur, avec le droit de déposer des fichiers sur le serveur. Personne n’a vérifié qui vous êtes. Activez maintenant la correction.')
        : admin ? L('You asked for admin and got an ordinary account: the code has no case for that word. Now try mod.', 'Vous avez demandé admin et reçu un compte ordinaire\u00a0: le code ne prévoit rien pour ce mot. Essayez maintenant mod.')
          : user ? L('An ordinary account, as it should be. But who chose that word? You did.', 'Un compte ordinaire, comme il se doit. Mais qui a choisi ce mot\u00a0? Vous.')
            : L('An empty list is accepted too. The account exists and signs in, but it has no role, so it cannot even fetch a file.', 'Une liste vide est acceptée aussi. Le compte existe et se connecte, mais sans aucun rôle, il ne peut même pas reprendre un fichier.'));
  });
});
