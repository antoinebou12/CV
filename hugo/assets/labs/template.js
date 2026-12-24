// render() in index.js prepares the values and the flags, then resume.template (Mustache) only places them.
mini('template', k => {
  const { L } = k, MONTHS = 'January February March April May June July August September October November December'.split(' ');
  const month = date => { const i = MONTHS.findIndex((_, n) => String(n + 1).padStart(2, '0') === date.substr(5, 2)); return i < 0 ? '' : `${MONTHS[i]} `; };
  const LINES = [
    ['workBool', '{{#workBool}}'], ['workBool', 'Work Experience', 'title'], ['workBool', '{{name}}', 'where'], ['workBool', '{{startDateMonth}}{{startDateYear}} – {{endDateMonth}}{{endDateYear}}'], ['workBool', '{{position}}'], ['workBool', '{{/workBool}}'],
    ['awardsBool', '{{#awardsBool}}'], ['awardsBool', 'Awards', 'title'], ['awardsBool', '{{#awards}} {{title}} {{/awards}}', 'each'], ['awardsBool', '{{/awardsBool}}'],
  ];
  const code = k.$('[data-code]'), page = k.$('[data-page]');
  const node = (tag, text, cls = '') => { const n = document.createElement(tag); n.textContent = text; n.className = cls; return n; };
  let old = null, topic = '';
  k.live(v => {
    const data = { name: v.name, position: v.position, workBool: true, startDateYear: v.start.substr(0, 4), startDateMonth: month(v.start), endDateYear: v.end ? v.end.substr(0, 4) : 'Present', endDateMonth: month(v.end), awardsBool: !!v.first };
    const fill = text => text.replace(/\{\{(\w+)\}\}/g, (_, name) => data[name]);
    code.replaceChildren(...LINES.map(([flag, text]) => {
      const li = node('li', '', data[flag] ? '' : 'skipped');
      li.append(node('code', text), ...(!data[flag] && text.startsWith('{{#awardsBool') ? [node('span', L('no flag: skipped', 'pas de drapeau\u00a0: sauté'))] : []));
      return li;
    }));
    page.replaceChildren(...LINES.filter(([flag, text]) => data[flag] && !/^\{\{[#/]\w+Bool/.test(text)).map(([, text, kind]) => {
      if (kind !== 'each') return node('p', fill(text), kind);
      const ul = node('ul', '');
      ul.append(...[v.first, v.second].map(title => node('li', title)));
      return ul;
    }));
    topic = old ? Object.keys(v).find(key => v[key] !== old[key]) ?? topic : '';
    old = v;
    const award = topic === 'first' || topic === 'second', job = topic === 'name' || topic === 'position', date = topic === 'start' ? v.start : topic === 'end' ? v.end : '';
    const shown = (topic === 'end' ? `${data.endDateMonth}${data.endDateYear}` : `${data.startDateMonth}${data.startDateYear}`).trim(), odd = !/^\d{4}(-(0[1-9]|1[0-2])(-\d\d)?)?$/.test(date);
    k.say(award && !v.first ? (v.second ? L(`The whole Awards section is gone, and “${v.second}” with it. The code looks at the first title only: no title, no flag, and the template skips everything.`, `Toute la section Awards a disparu, et «\u00a0${v.second}\u00a0» avec elle. Le code ne regarde que le premier titre\u00a0: sans titre, pas de drapeau, et le gabarit saute tout.`)
      : L('No title, no flag: the section and its heading are gone, with no empty box left behind.', 'Pas de titre, pas de drapeau\u00a0: la section et son titre ont disparu, sans laisser de case vide.'))
      : job && !v.name && !v.position ? L('The heading stays over an empty job. Here the code only counts the jobs, and there is still one. Now empty the first award to compare.', 'Le titre reste au-dessus d’un emploi vide. Ici, le code compte seulement les emplois, et il y en a encore un. Videz maintenant le premier prix pour comparer.')
        : date && odd ? L(`“${date}” is printed as “${shown}”. The code does not read a date: it takes characters 1 to 4 for the year, and 6 and 7 for the month.`, `«\u00a0${date}\u00a0» s’affiche «\u00a0${shown}\u00a0». Le code ne lit pas une date\u00a0: il prend les caractères 1 à 4 pour l’année, et 6 et 7 pour le mois.`)
          : date === shown ? L(`Characters 6 and 7 are missing, so there is no month, and the page prints ${shown} alone. Now type a date in words, such as May 2021.`, `Les caractères 6 et 7 manquent\u00a0: il n’y a pas de mois, et la page affiche ${shown} seulement. Écrivez maintenant une date en mots, comme mai 2021.`)
          : date ? L(`The code turned “${date}” into “${shown}” before the template ran. Now type a date in words, such as May 2021.`, `Le code a changé «\u00a0${date}\u00a0» en «\u00a0${shown}\u00a0» avant de passer au gabarit. Écrivez maintenant une date en mots, comme mai 2021.`)
            : v.end ? L('The template puts your words where the braces are, and decides nothing. Now empty the first award.', 'Le gabarit met vos mots à la place des accolades, et ne décide rien. Videz maintenant le premier prix.')
              : L('The end date is empty, so the code wrote Present in its place. Now empty the first award, and keep the second.', 'La date de fin est vide\u00a0: le code a écrit Present à sa place. Videz maintenant le premier prix, et gardez le deuxième.'));
  });
});
