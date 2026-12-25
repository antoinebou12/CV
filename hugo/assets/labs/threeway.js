// One field of the three-way merge in packages/shared/src/domain.ts of Spec-Driven Helper.
mini('threeway', k => {
  const L = k.L, one = L('For clinics', 'Pour les cliniques'), small = L('For small clinics', 'Pour les petites cliniques'), hospital = L('For hospitals', 'Pour les hôpitaux');
  const SETS = { git: [one, one, hospital], web: [one, small, one], both: [one, small, hospital], same: [one, small, small] };
  const boxes = k.$$('input[type="text"]'), pick = k.$('[data-pick]'), fill = set => boxes.forEach((b, i) => { b.value = set[i]; });
  fill(SETS.git);
  const go = k.live(v => {
    const same = v.web === v.git, ask = !same && (!v.known || (v.git !== v.base && v.web !== v.base)), takeGit = !same && !ask && v.git !== v.base;
    k.$('[data-startbox]').hidden = !v.known;
    k.$('[data-tag]').textContent = ask ? L('Conflict, for now:', 'Conflit, pour l’instant\u00a0:') : L('After the merge:', 'Après la fusion\u00a0:');
    k.$('[data-result]').textContent = (takeGit ? v.git : v.web) || L('(empty)', '(vide)');
    k.$('.threeway-result').classList.toggle('ask', ask);
    k.say(same ? L('Both sides say the same thing, so there is nothing to merge.', 'Les deux côtés disent la même chose\u00a0: il n’y a rien à fusionner.')
      : !v.known ? L('The two texts differ, and nothing says who changed what. A person has to look, even if only one side moved.', 'Les deux textes diffèrent, et rien ne dit qui a changé quoi. Quelqu’un doit regarder, même si un seul côté a bougé.')
        : ask ? L('Both moved away from the start, each in its own way. The browser’s text stays, and the tool shows both to a person.', 'Les deux se sont éloignés du départ, chacun à sa façon. Le texte du navigateur reste, et l’outil montre les deux à une personne.')
          : takeGit ? L('The browser still holds the starting text, so the change in Git is the only one. It is taken without asking.', 'Le navigateur contient encore le texte de départ\u00a0: le changement dans Git est donc le seul. Il est pris sans rien demander.')
            : L('Git still holds the starting text, so the change in the browser is the only one. It stays without asking.', 'Git contient encore le texte de départ\u00a0: le changement dans le navigateur est donc le seul. Il reste sans rien demander.'));
  });
  pick.addEventListener('input', () => { if (pick.value) fill(SETS[pick.value]); go(); });
  boxes.forEach(b => b.addEventListener('input', () => { pick.value = Object.keys(SETS).find(n => SETS[n].every((t, i) => t === boxes[i].value)) || ''; }));
});
