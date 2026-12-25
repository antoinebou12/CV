// words() and group_review() from review_helper/analysis.py.
mini('pathwords', k => {
  const L = k.L, STOP = new Set('src app apps web api backend frontend server client services components pages routes test tests spec specs py ts tsx js jsx index init utils common lib core v1 v2'.split(' '));
  const START = ['web/pages/Recipes.tsx', 'web/components/RateButton.tsx', 'tests/RateButton.test.tsx', 'api/routes/recipes.py', 'api/services/ratings.py', 'api/app.py', 'migrations/014_recipes.sql'].join('\n');
  const words = path => new Set((path.replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase().match(/[a-z]{3,}/g) || []).filter(w => !STOP.has(w)).map(w => w.replace(/s$/, '')));
  const box = k.$('textarea'), rename = k.$('[data-rename]');
  box.value = START;
  const go = k.live(v => {
    const files = [...new Set(v.files.split('\n').map(f => f.trim()).filter(Boolean))], count = {}, groups = new Map();
    const tokens = files.map(f => [...words(f)]);
    tokens.flat().forEach(w => { count[w] = (count[w] || 0) + 1; });
    files.forEach((f, i) => { const key = tokens[i].sort((a, b) => count[b] - count[a] || (a < b ? -1 : 1))[0] || 'supporting'; groups.set(key, [...(groups.get(key) || []), f]); });
    const list = [...groups].sort((a, b) => b[1].length - a[1].length), alone = list.filter(g => g[1].length === 1 && g[0] !== 'supporting').length;
    k.$('[data-groups]').replaceChildren(...list.map(g => {
      const li = document.createElement('li'), b = document.createElement('strong');
      b.textContent = g[0]; li.append(b, ...g[1].map(f => { const s = document.createElement('code'); s.textContent = f; return s; }));
      return li;
    }));
    rename.disabled = !/ratings\.py/.test(v.files);
    k.say(!files.length ? L('No file, so no group.', 'Aucun fichier, donc aucun groupe.')
      : `${L(`${files.length} ${files.length > 1 ? 'files' : 'file'}, ${list.length} ${list.length > 1 ? 'groups' : 'group'}.`, `${files.length} fichier${files.length > 1 ? 's' : ''}, ${list.length} groupe${list.length > 1 ? 's' : ''}.`)} ${v.files === START
        ? L('The recipe page meets its table, but the rating service stays apart from the button that calls it: "rating" and "rate" are two words.', 'La page des recettes rejoint sa table, mais le service des notes reste loin du bouton qui l’appelle\u00a0: «\u00a0rating\u00a0» et «\u00a0rate\u00a0» sont deux mots.')
        : v.files === START.replace('ratings.py', 'rate.py') ? L('One new name, and the service joins its button. Nothing in the code changed: only the words did.', 'Un nouveau nom, et le service rejoint son bouton. Rien n’a changé dans le code, seulement les mots.')
          : files.length === 1 ? L('Add another file to see them meet, or not.', 'Ajoutez un autre fichier pour voir s’ils se rejoignent.') : alone ? L(`${alone} of the groups hold${alone > 1 ? '' : 's'} a single file. A person would know where it belongs.`, `${alone} groupe${alone > 1 ? 's ne contiennent' : ' ne contient'} qu’un fichier. Une personne saurait où le placer.`) : L('No file stands alone.', 'Aucun fichier n’est seul.')}`);
  });
  rename.addEventListener('click', () => { box.value = box.value.replace('ratings.py', 'rate.py'); go(); });
  k.$('[data-reset]').addEventListener('click', () => { box.value = START; go(); });
});
