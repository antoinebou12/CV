// pdf_salary_scraper_2023_1.py of AlgoETS/Salary, lines 54 to 81, for one line of text.
mini('payline', k => {
  const L = k.L, LINES = {
    ok: 'cloud architect 99.1 - 125.0 112.2 - 143.1 127.6 - 160.0', digit: 'level 2 technician 41.0 - 52.0 47.5 - 58.0 54.0 - 66.0',
    two: 'data analyst 60.0 - 75.0 70.0 - 88.0', four: 'project lead 70.0 - 85.0 80.0 - 95.0 90.0 - 110.0 105.0 - 130.0',
  };
  const box = k.$('input[type="text"]'), pick = k.$('[data-pick]'), before = [[43.6, 56.4], [49.9, 61.3], [55.2, 66.7]];
  box.value = LINES.ok;
  const go = k.live(v => {
    const m = v.line.match(/^(\D+)(.*)$/), title = m ? m[1].trim() : '', found = m ? [...m[2].matchAll(/(\d+\.\d+)\s*-\s*(\d+\.\d+)/g)].map(r => [+r[1], +r[2]]) : [];
    const n = found.length, three = n === 3, bug = v.bug, rows = !m || n === 4 ? [] : three ? found.map((r, i) => (bug && !i ? [r[0], found[1][1]] : r)) : before.map((r, i) => (bug && !i ? [r[0], before[1][1]] : r));
    k.$('[data-rows]').replaceChildren(...[L('Entry', 'Débutant'), L('Mid', 'Intermédiaire'), 'Senior'].map((name, i) => {
      const tr = document.createElement('tr'), r = rows[i];
      [name, r ? L(`${r[0].toFixed(1)} to ${r[1].toFixed(1)}`, `${r[0].toFixed(1)} à ${r[1].toFixed(1)}`.replace(/\./g, ',')) : L('none', 'aucune'), r ? k.num((r[0] + r[1]) / 2) : L('none', 'aucun')].forEach((text, j) => { const c = document.createElement(j ? 'td' : 'th'); if (!j) c.scope = 'row'; c.textContent = text; tr.append(c); });
      if (bug && !i && r) tr.className = 'wrong';
      return tr;
    }));
    const right = three && (found[0][0] + found[0][1]) / 2, got = three && (rows[0][0] + rows[0][1]) / 2, name = title ? L(`Job: "${title}".`, `Emploi\u00a0: «\u00a0${title}\u00a0».`) : '';
    const cut = m && /^\d+\s+[a-z]/i.test(m[2]) ? L(' The title stops at the first digit, so its end is lost.', ' Le titre s’arrête au premier chiffre, donc sa fin est perdue.') : '';
    k.say(!m ? L('The line must start with a letter. Here the pattern finds no title, and the script would stop with an error.', 'La ligne doit commencer par une lettre. Ici, le motif ne trouve aucun titre, et le script s’arrêterait sur une erreur.')
      : `${name}${cut} ${n === 4 ? L('Four ranges: the line is skipped, without a message.', 'Quatre fourchettes\u00a0: la ligne est sautée, sans message.')
        : n > 4 || n < 3 ? L(`${n} found where three are expected. The code adds the row anyway, with the numbers of the previous line.`, `Le code en trouve ${n} au lieu de trois. Il ajoute quand même la ligne, avec les nombres de la précédente.`)
          : bug && Math.abs(got - right) > 0.001 ? L(`The entry range ends with the number of the next level. Its midpoint is ${k.num(got)} and not ${k.num(right)}: ${k.pct(Math.abs(got / right - 1), 1)} too ${got > right ? 'high' : 'low'}.`, `La fourchette du débutant finit par le nombre du niveau suivant. Son milieu est de ${k.num(got)} et non de ${k.num(right)}\u00a0: ${k.pct(Math.abs(got / right - 1), 1)} trop ${got > right ? 'haut' : 'bas'}.`)
            : L('Three ranges, read as printed.', 'Trois fourchettes, lues comme elles sont imprimées.')}`);
  });
  pick.addEventListener('input', () => { if (pick.value) box.value = LINES[pick.value]; go(); });
  box.addEventListener('input', () => { pick.value = Object.keys(LINES).find(x => LINES[x] === box.value) || ''; });
});
