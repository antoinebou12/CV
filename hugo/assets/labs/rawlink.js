// getRawLink from src/inject/inject_github.js of GithubSimpleFileDownloader.
mini('rawlink', k => {
  const L = k.L, box = k.$('input[type="text"]'), pick = k.$('[data-pick]');
  box.value = pick.value;
  const go = k.live(v => {
    const link = v.link.trim().replace(/^https?:\/\/(www\.)?github\.com/, ''), ext = /(?:\.([^.]+))?$/.exec(link)[1], dir = ext == null, tree = /^\/[^/]+\/[^/]+\/tree\//.test(link), odd = !dir && ext.includes('/');
    k.$('[data-tag]').textContent = dir ? L('Treated as a folder:', 'Traité comme un dossier\u00a0:') : L('Treated as a file:', 'Traité comme un fichier\u00a0:');
    k.$('[data-result]').textContent = dir ? link || L('(nothing)', '(rien)') : `https://raw.githubusercontent.com${link.replace('blob/', '')}`;
    k.say(!link ? L('Paste the link of a file on GitHub.', 'Collez le lien d’un fichier sur GitHub.')
      : odd ? L(`The last dot is not in the file name, so the "ending" is ".${ext}". ${tree ? 'A folder is taken for a file, and this address leads nowhere.' : 'It works by luck: this really is a file.'}`, `Le dernier point n’est pas dans le nom du fichier, alors l’extension trouvée est «\u00a0.${ext}\u00a0». ${tree ? 'Un dossier est pris pour un fichier, et cette adresse ne mène nulle part.' : 'Ça marche par chance\u00a0: c’est vraiment un fichier.'}`)
        : dir ? (tree ? L('No dot, so it is a folder. Right: the icon opens it like the ordinary link.', 'Aucun point, donc un dossier. C’est juste\u00a0: l’icône l’ouvre comme le lien ordinaire.') : L('No dot, so the script sees a folder. But this is a file, and it will not be downloaded.', 'Aucun point, donc le script voit un dossier. C’est pourtant un fichier, et il ne sera pas téléchargé.'))
          : L(`The name ends in ".${ext}", so it is a file. Without "blob/" and on the raw host, the address gives the file itself.`, `Le nom finit par «\u00a0.${ext}\u00a0», donc c’est un fichier. Sans «\u00a0blob/\u00a0» et sur l’hôte brut, l’adresse donne le fichier lui-même.`));
  });
  pick.addEventListener('input', () => { if (pick.value) box.value = pick.value; go(); });
  box.addEventListener('input', () => { pick.value = [...pick.options].some(o => o.value === box.value) ? box.value : ''; });
});
