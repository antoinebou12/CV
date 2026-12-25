// exec_root from src/utils.sh: local command="$*", then an unquoted $command.
mini('execroot', k => {
  const L = k.L, CMDS = [
    ['exec_root "apt-get -qq update"', ['apt-get -qq update'], L('Three words, three pieces: exactly right.', 'Trois mots, trois morceaux\u00a0: c’est juste.')],
    ['exec_root cp "my notes.txt" /home/udocker', ['cp', 'my notes.txt', '/home/udocker'], L('The quotes are gone, so one file became two: "my" and "notes.txt". Neither exists.', 'Les guillemets ont disparu, et un fichier en devient deux\u00a0: «\u00a0my\u00a0» et «\u00a0notes.txt\u00a0». Aucun n’existe.')],
    ['exec_root "adduser --disabled-password --gecos \'\' udocker"', ["adduser --disabled-password --gecos '' udocker"], L('The empty quotes should mean "no comment". They arrive as two real quote marks, and become the comment.', 'Les guillemets vides devaient dire «\u00a0aucun commentaire\u00a0». Ils arrivent comme deux vrais caractères, et deviennent le commentaire.')],
    ['exec_root add-apt-repository "deb [arch=amd64] https://download.docker.com/linux/debian bionic stable"', ['add-apt-repository', 'deb [arch=amd64] https://download.docker.com/linux/debian bionic stable'], L('The repository was one quoted piece. It arrives in five.', 'Le dépôt était un seul morceau entre guillemets. Il arrive en cinq.')],
  ];
  k.live(v => {
    const c = CMDS[+v.cmd], parts = [...(v.root ? [] : ['sudo']), ...c[1].join(' ').split(' ')];
    k.$('[data-typed]').textContent = c[0];
    k.$('[data-parts]').replaceChildren(...parts.map(p => { const li = document.createElement('li'), code = document.createElement('code'); code.textContent = p; li.append(code); return li; }));
    k.say(`${c[2]} ${v.fail ? L('The command fails, and exec_root still answers 0, which means success. The script goes on.', 'La commande échoue, et exec_root répond quand même 0, c’est-à-dire «\u00a0réussi\u00a0». Le script continue.') : v.root ? L('You are root, so nothing is added in front.', 'Vous êtes root, donc rien n’est ajouté devant.') : L('A normal user gets sudo in front.', 'Une personne sans ces droits reçoit sudo devant.')}`);
  });
});
