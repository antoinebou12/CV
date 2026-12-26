// One lane for each subject, one dot for each course. The list comes from data/ets_courses.yaml through data-courses.
mini('courses', k => {
  const { L, el } = k, all = JSON.parse(k.root.dataset.courses), buttons = k.$$('[data-subject]'), lanes = buttons.slice(0, -1), list = k.$('[data-list]');
  const season = [L('winter', 'hiver'), L('summer', 'été'), L('autumn', 'automne')], year = t => Math.floor(t), part = t => Math.round((t - year(t)) * 10);
  const term = t => `${season[part(t) - 1]} ${year(t)}`, slot = t => (year(t) - 2017) * 3 + part(t) - 3, LAST = slot(2024.3);
  let picked = 'media';
  const draw = () => {
    const stack = {}, seen = all.map(c => { const key = c.subject + c.term; stack[key] = (stack[key] || 0) + 1; return { ...c, level: stack[key] - 1 }; });
    const deep = lanes.map(b => 1 + Math.max(...seen.filter(c => c.subject === b.dataset.subject).map(c => c.level))), STEP = 12;
    const h = deep.reduce((s, d) => s + d * STEP + 32, 34), g = k.svg(k.$('[data-plot]'), h), X = i => 12 + (g.w - 24) * i / LAST;
    for (let y = 2018; y < 2025; y++) {
      const x = X(slot(y + .1)) - (g.w - 24) / LAST / 2;
      g.s.append(el('line', { x1: x, x2: x, y1: 4, y2: h - 24, class: 'grid' }), el('text', { x: x + 4, y: h - 6 }, g.w < 480 ? `’${y - 2000}` : y));
    }
    let top = 0;
    lanes.forEach((b, i) => {
      const id = b.dataset.subject, base = top + 32 + deep[i] * STEP - 8, on = id === picked;
      g.s.append(el('text', { x: 4, y: top + 16, class: on ? 'lane on' : 'lane' }, b.textContent));
      for (const c of seen.filter(c => c.subject === id)) {
        const lit = picked === 'taught' ? c.taught : on, at = { cx: X(slot(c.term)), cy: base - 4 - c.level * STEP };
        g.s.append(el('circle', { ...at, r: 4.5, class: lit ? 'fa' : 'dim' }));
        if (c.taught) g.s.append(el('circle', { ...at, r: 8, class: 'ring' }));
      }
      top += deep[i] * STEP + 32;
    });
    const mine = all.filter(c => (picked === 'taught' ? c.taught : c.subject === picked)), name = buttons.find(b => b.dataset.subject === picked).textContent;
    for (const b of buttons) b.setAttribute('aria-pressed', b.dataset.subject === picked);
    list.replaceChildren(...mine.map(c => {
      const li = document.createElement('li'), when = document.createElement('span');
      when.textContent = term(c.term);
      li.append(when, ` ${c.name} (${c.code})${c.taught ? L(`, taught in ${term(c.taught)}`, `, enseigné à l’${term(c.taught)}`) : ''}`);
      const learn = document.createElement('small');
      learn.textContent = c.learn; li.append(learn);
      return li;
    }));
    const from = term(mine[0].term), to = term(mine[mine.length - 1].term);
    k.say(picked === 'taught' ? L('Two courses, first as a student and later as a teaching assistant.', 'Deux cours, d’abord comme étudiant, plus tard comme chargé de travaux pratiques.')
      : from === to ? L(`${name}: ${mine.length} courses, all in ${from}.`, `${name}\u00a0: ${mine.length} cours, tous à l’${from}.`)
        : L(`${name}: ${mine.length} courses, from ${from} to ${to}.`, `${name}\u00a0: ${mine.length} cours, de l’${from} à l’${to}.`));
  };
  for (const b of buttons) b.addEventListener('click', () => { picked = b.dataset.subject; draw(); });
  k.live(draw);
});
