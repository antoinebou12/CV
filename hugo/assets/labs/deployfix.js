// .github/workflows/terraform.yml and terraform/proxmox/clone/clone.tf in DashCTRL/proxmox-infra: each step, and what stops it.
mini('deployfix', k => {
  const { L } = k, root = L('top of the repository', 'racine du dépôt'), clone = 'terraform/proxmox/clone';
  const run = v => {
    const here = v.folder ? clone : root;
    const init = v.folder ? ['ok', L('the Proxmox plugin is downloaded', 'l’extension Proxmox est téléchargée')] : ['odd', L('passes, in a folder with no Terraform file', 'réussit, dans un dossier sans fichier Terraform')];
    const validate = !v.folder ? ['odd', L('passes, because there is nothing to check', 'réussit, car il n’y a rien à vérifier')]
      : v.key ? ['ok', L('the files are correct', 'les fichiers sont corrects')] : ['bad', L('stops: the file with the SSH key does not exist here', 's’arrête : le fichier de la clé SSH n’existe pas ici')];
    const plan = !v.folder ? ['bad', L('stops: no configuration files', 's’arrête : aucun fichier de configuration')]
      : !v.names ? ['bad', L('stops: no value for pm_api_url', 's’arrête : aucune valeur pour pm_api_url')]
        : !v.reach ? ['bad', L('stops: the server at home does not answer', 's’arrête : le serveur de la maison ne répond pas')] : ['ok', L('one machine to add', 'une machine à ajouter')];
    const apply = v.address ? ['ok', L('the machine is created and answers', 'la machine est créée et répond')] : ['bad', L('creates the machine, then looks for a computer called “ip=dhcp”', 'crée la machine, puis cherche un ordinateur nommé « ip=dhcp »')];
    const steps = [['cd terraform/proxmox/clone', clone, ['ok', v.folder ? L('no longer needed', 'devenue inutile') : L('changes folder, then this step’s window closes', 'change de dossier, puis la fenêtre de cette étape se ferme')]],
      ['terraform init', here, init], ['terraform validate', here, validate], ['terraform plan', here, plan], ['terraform apply', here, apply]];
    const stop = steps.findIndex(s => s[2][0] === 'bad');
    return { steps, stop };
  };
  const SAY = [null, null,
    L('The files were found, and now a missing file stops the job. The key is on my computer, not on the one GitHub lends for a few minutes.', 'Les fichiers sont trouvés, et c’est maintenant un fichier absent qui bloque. La clé est sur mon ordinateur, pas sur celui que GitHub prête quelques minutes.'),
    null,
    L('This is the most annoying one: the machine exists, and the job is red. The code passes the setting “ip=dhcp”, which means “ask the network for an address”, where an address is expected.', 'C’est la plus agaçante : la machine existe, et le travail est rouge. Le code donne le réglage « ip=dhcp », qui veut dire « demande une adresse au réseau », là où il faut une adresse.')];
  const MARK = { ok: '✓', odd: '?', bad: '✕', off: '–' };
  k.live(v => {
    const { steps, stop } = run(v);
    k.$('[data-steps]').replaceChildren(...steps.map(([name, dir, [state, text]], n) => {
      const off = stop >= 0 && n > stop, s = off ? 'off' : state, li = document.createElement('li');
      li.className = `df-${s}`;
      const mark = document.createElement('span'), code = document.createElement('code'), where = document.createElement('span'), what = document.createElement('span');
      mark.className = 'df-mark'; mark.setAttribute('aria-hidden', 'true'); mark.textContent = MARK[s];
      code.textContent = name; where.className = 'df-where'; where.textContent = off ? '' : L('in: ', 'dans : ') + dir;
      what.className = 'df-what'; what.textContent = off ? L('never runs', 'ne s’exécute jamais') : text;
      li.append(mark, code, what, where);
      return li;
    }));
    k.say(stop < 0 ? L('All five are repaired, and a change saved on GitHub now becomes a machine at home. The first fix alone would never have shown the other four.', 'Les cinq sont réparées : une modification enregistrée sur GitHub devient une machine à la maison. La première réparation seule n’aurait jamais montré les quatre autres.')
      : !v.folder ? L('Two green steps say nothing here: they looked at an empty folder. The other fixes change nothing until the job stays in the right folder.', 'Deux étapes vertes ne prouvent rien ici : elles ont regardé un dossier vide. Les autres réparations ne changent rien tant que le travail ne reste pas dans le bon dossier.')
        : stop === 3 ? (!v.names ? L('Terraform fills a variable called pm_api_url from TF_VAR_pm_api_url. The workflow sets PM_API_URL, which nobody reads. The domain has no value at all.', 'Terraform remplit la variable pm_api_url à partir de TF_VAR_pm_api_url. Le travail définit PM_API_URL, que personne ne lit. Le domaine, lui, n’a aucune valeur.')
          : L('GitHub’s computer is on the Internet, and the control page of a home server should not be. A small program that runs the job from inside the house solves this without opening a door.', 'L’ordinateur de GitHub est sur Internet, et la page de contrôle d’un serveur maison ne devrait pas y être. Un petit programme qui lance le travail à partir de la maison règle cela sans ouvrir de porte.'))
          : SAY[stop]);
  });
});
