// Checked in Blender 5.0.1: its sys.path has scripts\modules and leaves out the user site-packages (site.ENABLE_USER_SITE is False).
mini('whichpython', k => {
  const { L } = k, folders = k.$('[data-folders]'), screen = k.$('[data-screen]');
  const FOLDERS = [
    ['sys', L('The computer’s Python', 'Le Python de l’ordinateur'), '…\\Python313\\Lib\\site-packages', 'term'],
    ['user', L('Your own folder, for Python 3.11', 'Votre dossier personnel, pour Python 3.11'), '…\\Roaming\\Python\\Python311\\site-packages', ''],
    ['mod', L('Blender’s scripts folder', 'Le dossier de scripts de Blender'), '…\\Blender\\5.0\\scripts\\modules', 'blender'],
  ];
  const LANDS = { term: 'sys', aim: 'mod', own: 'user', script: 'mod' };
  const node = (tag, cls, text) => { const n = document.createElement(tag); n.className = cls; n.textContent = text; return n; };
  k.live(({ pack, how, where }) => {
    const compiled = pack === 'pillow', at = LANDS[how], found = FOLDERS.find(f => f[0] === at)[3] === where, wrong = found && compiled && how === 'aim';
    folders.replaceChildren(...FOLDERS.map(([id, name, path, reader]) => {
      const li = node('li', [id === at ? 'has' : '', reader === where ? 'read' : ''].join(' '), ''), looks = reader === where;
      li.append(node('strong', '', name), node('div', '', path),
        node('span', '', `${id === at ? L(`${pack} is here`, `${pack} est ici`) : L('empty', 'vide')}, ${looks ? L('and your import looks here', 'et votre importation regarde ici') : L('your import does not look here', 'votre importation ne regarde pas ici')}`));
      return li;
    }));
    const py = '…\\python\\bin\\python.exe', target = '--target …\\scripts\\modules';
    const lines = [['in', { term: `pip install ${pack}`, aim: `pip install ${target} ${pack}`, own: `${py} -m pip install ${pack}`, script: L('Run Script', 'Run Script') }[how]]];
    if (how === 'own') lines.push(['', 'Defaulting to user installation because normal site-packages is not writeable']);
    lines.push(['', how === 'script' ? 'Packages installed. Restart Blender if an import still fails.' : `Successfully installed ${pack}`]);
    lines.push(['in', compiled ? 'from PIL import Image' : 'import fileseq']);
    lines.push(!found ? ['bad', `ModuleNotFoundError: No module named '${compiled ? 'PIL' : 'fileseq'}'`]
      : wrong ? ['bad', "ImportError: cannot import name '_imaging' from 'PIL' (…\\scripts\\modules\\PIL\\__init__.py)"] : ['good', L('No error', 'Aucune erreur')]);
    screen.replaceChildren(...lines.map(([cls, text]) => node('div', cls, text)));
    k.say(wrong ? L('Right folder, wrong Python. The compiled part was built for Python 3.13, and Blender runs 3.11. Try fileseq the same way: it has no compiled part.', 'Le bon dossier, le mauvais Python. La partie compilée est faite pour Python 3.13, et Blender utilise le 3.11. Essayez fileseq de la même façon\u00a0: il n’a aucune partie compilée.')
      : found && where === 'term' ? L('The terminal finds it, which is why this mistake is so convincing. Now import it in Blender.', 'Le terminal le trouve, et c’est ce qui rend l’erreur si convaincante. Importez-le maintenant dans Blender.')
      : found && how === 'aim' ? L('It works, by luck: a package written only in Python fits both versions. Try Pillow with the same command.', 'Ça marche, par chance\u00a0: un paquet écrit seulement en Python convient aux deux versions. Essayez Pillow avec la même commande.')
      : found ? L('Blender’s own Python chose the package, and it landed where Blender looks. Both conditions have to hold.', 'Le Python de Blender a choisi le paquet, et il est arrivé là où Blender regarde. Il faut les deux.')
      : how === 'own' && where === 'term' ? L('Neither side finds it now. That folder serves Python 3.11, the terminal runs 3.13, and Blender ignores personal folders.', 'Personne ne le trouve. Ce dossier sert à Python 3.11, le terminal utilise le 3.13, et Blender ignore les dossiers personnels.')
      : where === 'term' ? L('Now it is the terminal that finds nothing. The package belongs to Blender’s side, and your computer’s Python is left as it was.', 'Cette fois, c’est le terminal qui ne trouve rien. Le paquet est du côté de Blender, et le Python de l’ordinateur n’a pas bougé.')
      : how === 'own' ? L('The right Python, and still nothing. It could not write in the program’s folder, so pip chose your personal one, and Blender ignores that one on purpose.', 'Le bon Python, et toujours rien. Il ne pouvait pas écrire dans le dossier du programme\u00a0: pip a choisi votre dossier personnel, que Blender ignore volontairement.')
      : L('Pip told the truth: the package is installed. It is in a folder that Blender never opens.', 'Pip a dit vrai\u00a0: le paquet est installé. Il se trouve dans un dossier que Blender n’ouvre jamais.'));
  });
});
