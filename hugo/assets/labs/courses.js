// The rows are already in the page. This draws a line for each prerequisite and follows them both ways from a chosen course.
mini('courses', k => {
  const { L, el } = k, info = JSON.parse(k.root.dataset.info), flow = k.$('.flow'), out = k.$('[data-out]');
  const nodes = k.$$('[data-id]'), at = Object.fromEntries(nodes.map(n => [n.dataset.id, n])), picks = k.$$('[data-show]');
  const split = s => (s ? s.split('|') : []);
  const links = nodes.flatMap(n => [
    ...split(n.dataset.needs).map(from => ({ from, to: n.dataset.id })),
    ...split(n.dataset.again).map(from => ({ from, to: n.dataset.id, again: true })),
  ]);
  const lines = el('svg', { class: 'flow-lines', 'aria-hidden': 'true' });
  flow.prepend(lines);
  let shown = [], say = '';

  // Everything reached from `ids`, going back ('to' to 'from') or forward.
  const reach = (ids, a, b) => {
    const seen = new Set(), todo = [...ids];
    while (todo.length) {
      const id = todo.shift();
      for (const l of links) if (l[a] === id && !seen.has(l[b])) { seen.add(l[b]); todo.push(l[b]); }
    }
    return seen;
  };

  // Lines run down the gaps between columns and cross over between two rows, so no course hides them.
  const lane = Object.fromEntries([...new Set(links.map(l => l.from))].map((id, i) => [id, i % 3 - 1]));
  const path = ({ from, to }) => {
    const box = flow.getBoundingClientRect(), a = at[from].getBoundingClientRect(), b = at[to].getBoundingClientRect();
    const gap = parseFloat(getComputedStyle(at[to].closest('.flow-row')).columnGap), shift = lane[from] * gap / 5;
    const wide = r => r.width > box.width / 2, left = r => r.left - box.left, right = r => r.right - box.left;
    const y = r => r.top - box.top + r.height / 2, top = at[to].closest('.flow-row').getBoundingClientRect().top - box.top;
    const corner = 5, turn = (x, y, dx, dy) => `Q${x} ${y} ${x + dx} ${y + dy}`;
    if (wide(b)) return `M${left(a) + a.width / 2} ${a.bottom - box.top}V${b.top - box.top}`;
    const ahead = !wide(a) && left(b) > left(a), side = left(b), x2 = side - gap / 2 + shift, y2 = y(b);
    const enter = `V${y2 - corner}${turn(x2, y2, corner - 2, 0)}H${side}`;
    if (wide(a)) return `M${x2} ${a.bottom - box.top}${enter}`;
    const out = ahead ? right(a) : left(a), x1 = out + (ahead ? 1 : -1) * gap / 2 + shift, y1 = y(a), way = Math.sign(x1 - out);
    const start = `M${out} ${y1}H${x1 - way * (corner - 2)}${turn(x1, y1, 0, corner)}`;
    if (Math.abs(x1 - x2) < gap) return start + enter;
    const cross = top + shift, dir = Math.sign(x2 - x1);
    return `${start}V${cross - corner}${turn(x1, cross, dir * corner, 0)}H${x2 - dir * corner}${turn(x2, cross, 0, corner)}${enter}`;
  };

  const names = set => nodes.map(n => n.dataset.id).filter(id => set.has(id)).map(id => info[id].code || info[id].name);
  const list = a => new Intl.ListFormat(k.fr ? 'fr-CA' : 'en-CA').format(a);
  const low = s => (/^\p{Lu}\p{Ll}+\p{Lu}/u.test(s) ? s : s[0].toLowerCase() + s.slice(1));
  const p = (text, cls) => { const n = document.createElement('p'); n.textContent = text; if (cls) n.className = cls; return n; };
  const direct = (id, a, b) => new Set(links.filter(l => l[a] === id && !l.again).map(l => l[b]));

  const describe = id => {
    const c = info[id], needs = names(direct(id, 'to', 'from')), opens = names(direct(id, 'from', 'to'));
    const taken = links.find(l => l.to === id && l.again), later = links.find(l => l.from === id && l.again), facts = [];
    if (needs.length) facts.push(L(`Needs ${list(needs)}.`, `Demande ${list(needs)}.`));
    if (opens.length) facts.push(L(`Opens ${list(opens)}.`, `Ouvre ${list(opens)}.`));
    if (taken) facts.push(L(`Taken as a student in ${info[taken.from].when.toLowerCase()}.`, `Suivi comme étudiant\u00a0: ${info[taken.from].when.toLowerCase()}.`));
    if (later) facts.push(L(`Taught in ${info[later.to].when.toLowerCase()}.`, `Enseigné\u00a0: ${info[later.to].when.toLowerCase()}.`));
    return [
      p(`${c.name}${c.code ? ` (${c.code})` : ''}, ${c.taught ? L('taught in ', 'enseigné, ') : ''}${c.when.toLowerCase()}`, 'flow-name'),
      p(c.text + (c.made ? L(` What came out of it: ${low(c.made)}`, ` Ce qui en est sorti\u00a0: ${low(c.made)}`) : '')),
      ...(facts.length ? [p(facts.join(' '), 'flow-facts')] : []),
    ];
  };

  const draw = () => {
    const back = reach(shown, 'to', 'from'), ahead = reach(shown, 'from', 'to'), on = new Set([...shown, ...back, ...ahead]);
    for (const n of nodes) {
      const id = n.dataset.id;
      n.classList.toggle('near', on.has(id));
      n.setAttribute('aria-pressed', shown.includes(id));
    }
    for (const b of picks) b.setAttribute('aria-pressed', b.dataset.show === shown.join('|'));
    const lit = l => (shown.includes(l.to) || back.has(l.to)) && on.has(l.from) && (back.has(l.from) || shown.includes(l.from))
      || (shown.includes(l.from) || ahead.has(l.from)) && ahead.has(l.to);
    lines.replaceChildren(...[...links].sort((a, b) => lit(a) - lit(b)).map(l => el('path', { d: path(l), class: `${lit(l) ? 'lit' : ''}${l.again ? ' again' : ''}` })));
    out.replaceChildren(...(say ? [p(say, 'flow-name')] : []), ...(shown.length === 1 ? describe(shown[0]).slice(say ? 1 : 0) : []));
  };
  const show = (ids, text = '') => { shown = ids; say = text; draw(); };
  for (const n of nodes) n.addEventListener('click', () => show([n.dataset.id]));
  for (const b of picks) b.addEventListener('click', () => show(split(b.dataset.show), b.dataset.say));
  shown = split(picks[0].dataset.show); say = picks[0].dataset.say;
  k.live(draw);
  // The column names stay under the site's own bar, whatever its height.
  const bar = document.querySelector('.site-header, header');
  if (bar) k.root.style.setProperty('--flow-top', `${/sticky|fixed/.test(getComputedStyle(bar).position) ? bar.offsetHeight : 0}px`);
  document.fonts?.ready.then(draw);
});
