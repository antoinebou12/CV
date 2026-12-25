// The LATEX table of scripts/build/build_resume.py in the CV repository.
mini('oneline', k => {
  const L = k.L, TEX = { '&': '\\&', '%': '\\%', '#': '\\#', _: '\\_', $: '\\$', '\u2013': '--', '\u2605': 'stars', '\u202f': '~' };
  k.live(v => {
    const chars = [...v.line], marked = chars.filter(c => Object.hasOwn(TEX, c)).length, quotes = chars.filter(c => c === '"' || c === '\\').length, risky = [...new Set(chars.filter(c => '\\{}^~'.includes(c)))];
    k.$('[data-json]').textContent = JSON.stringify(v.line);
    k.$('[data-tex]').textContent = `\\item {${chars.map(c => (Object.hasOwn(TEX, c) ? TEX[c] : c)).join('')}}`;
    k.$('[data-md]').textContent = `- ${v.line}`;
    k.say(!v.line.trim() ? L('An empty line gives three empty copies.', 'Une ligne vide donne trois copies vides.')
      : risky.length ? L(`LaTeX gives ${risky.join(' ')} a meaning of its own, and the script’s table does not cover it. This line would come out wrong or stop the PDF.`, `LaTeX donne un sens particulier à ${risky.join(' ')}, et la table du script ne le couvre pas. Cette ligne sortirait mal ou arrêterait le PDF.`)
        : marked + quotes ? L(`${marked} ${marked === 1 ? 'character' : 'characters'} replaced for LaTeX, ${quotes} for JSON, none for Markdown. Nobody has to remember which.`, `${marked} ${marked === 1 ? 'caractère remplacé' : 'caractères remplacés'} pour LaTeX, ${quotes} pour JSON, aucun pour Markdown. Personne n’a à s’en souvenir.`)
          : L('Nothing special in this line, so the words are the same in all three.', 'Rien de particulier dans cette ligne\u00a0: les mots sont les mêmes partout.'));
  });
});
