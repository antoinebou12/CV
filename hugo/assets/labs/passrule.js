// The patterns of Illuminate\Validation\Rules\Password (Laravel 10). Only the length is enforced in AuthLaravel.
mini('passrule', k => {
  const body = k.$('[data-rows]');
  const RULES = [
    [k.L('8 characters or more', '8 caractères ou plus'), w => [...w].length >= 8, true],
    [k.L('A letter', 'Une lettre'), w => /\p{L}/u.test(w)],
    [k.L('A capital and a small letter', 'Une majuscule et une minuscule'), w => /(\p{Ll}+.*\p{Lu})|(\p{Lu}+.*\p{Ll})/u.test(w)],
    [k.L('A digit', 'Un chiffre'), w => /\p{N}/u.test(w)],
    [k.L('A symbol or a space', 'Un symbole ou une espace'), w => /\p{Z}|\p{S}|\p{P}/u.test(w)],
  ];
  const cell = (tag, text, name = '') => { const c = document.createElement(tag); c.textContent = text; if (tag === 'th') c.scope = 'row'; if (name) c.className = name; return c; };
  k.live(({ word }) => {
    const marks = RULES.map(([, test]) => test(word)), missed = marks.filter(m => !m).length;
    body.replaceChildren(...RULES.map(([name, , real], i) => {
      const tr = document.createElement('tr');
      tr.append(cell('th', name), cell('td', marks[i] ? k.L('passes', 'respecte') : k.L('fails', 'enfreint'), marks[i] ? 'pass' : 'fail'), cell('td', real ? k.L('Yes', 'Oui') : k.L('No', 'Non')));
      return tr;
    }));
    k.say(!marks[0] ? k.L('Refused. The length is the only thing the lab looks at.', 'Refusé. La longueur est la seule chose que le labo regarde.')
      : missed ? k.L(`Accepted, although it breaks ${missed} of the rules the code asks for.`, `Accepté, même s’il enfreint ${missed} des règles que le code demande.`)
        : k.L('Accepted, and this one follows every rule in the table.', 'Accepté, et celui-ci respecte toutes les règles du tableau.'));
  });
});
