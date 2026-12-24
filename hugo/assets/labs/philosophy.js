// Peaceful and violent articles: the 40 results of the 2017 paper, a label shuffle, and a guessing game.
(() => {
  const root = document.querySelector('[data-lab="philosophy"]');
  if (!root) return;
  const fr = document.documentElement.lang.startsWith('fr'), L = (en, f) => (fr ? f : en);
  // [group, peaceful?, English name, French name, clicks on English Wikipedia, clicks on French Wikipedia]; null = never got there.
  const D = [
    ['c', 0, 'War', 'Guerre', 8, 9], ['c', 0, 'Genocide', 'Génocide', 15, 6], ['c', 0, 'Violence', 'Violence', 13, 10], ['c', 0, 'Racism', 'Racisme', 11, 7], ['c', 0, 'Anger', 'Colère', 4, 12],
    ['c', 1, 'Peace', 'Paix', 10, 3], ['c', 1, 'Diplomacy', 'Diplomatie', 17, 19], ['c', 1, 'Pacifism', 'Pacifisme', 9, 4], ['c', 1, 'Equality', 'Égalité', 15, 2], ['c', 1, 'Happiness', 'Bonheur', 12, 10],
    ['p', 0, 'Adolf Hitler', 'Adolf Hitler', 20, 9], ['p', 0, 'Joseph Stalin', 'Joseph Staline', 20, null], ['p', 0, 'Attila', 'Attila', 17, 15], ['p', 0, 'Mao Zedong', 'Mao Zedong', 8, null], ['p', 0, 'Caligula', 'Caligula', 18, 6],
    ['p', 1, 'Mahatma Gandhi', 'Mahatma Gandhi', 13, 10], ['p', 1, 'Mother Teresa', 'Mère Teresa', 17, 11], ['p', 1, 'Buddha', 'Bouddha', 19, 9], ['p', 1, 'Jesus', 'Jésus', 16, 11], ['p', 1, 'Nelson Mandela', 'Nelson Mandela', 17, 11],
    ['e', 0, 'World War I', 'Première Guerre mondiale', 10, 10], ['e', 0, 'Spanish–American War', 'Guerre hispano-américaine', 13, 12], ['e', 0, 'Napoleonic Wars', 'Guerres napoléoniennes', 14, 12], ['e', 0, "Thirty Years' War", 'Guerre de Trente Ans', 22, 13], ['e', 0, "Seven Years' War", 'Guerre de Sept Ans', 9, 15],
    ['e', 1, 'Treaty of Versailles', 'Traité de Versailles', 13, 15], ['e', 1, 'Treaty of Paris (1898)', 'Traité de Paris (1898)', 14, 15], ['e', 1, 'Congress of Vienna', 'Congrès de Vienne', 21, 15], ['e', 1, 'Peace of Westphalia', 'Traités de Westphalie', 19, 14], ['e', 1, 'Treaty of Paris (1763)', 'Traité de Paris (1763)', 9, 16],
    ['o', 0, 'Gun', 'Arme à feu', 25, 7], ['o', 0, 'The Holocaust', 'Shoah', 10, 14], ['o', 0, 'Suicide', 'Suicide', 11, 9], ['o', 0, 'Genocide (second run)', 'Génocide (deuxième essai)', 12, 6], ['o', 0, 'Apartheid', 'Apartheid', 14, 13],
    ['o', 1, 'Greenpeace', 'Greenpeace', 10, 18], ['o', 1, 'Nihonga', 'Nihonga', 24, 13], ['o', 1, 'John Lennon', 'John Lennon', 22, 9], ['o', 1, 'Hippie', 'Hippie', 5, null], ['o', 1, 'Human rights', 'Droits de l’homme', 20, 12],
  ].map(([g, peace, en, f, a, b]) => ({ g, peace, name: L(en, f), clicks: [a, b] }));
  const groups = [['', L('All 40', 'Les 40')], ['c', L('Ideas', 'Idées')], ['p', L('People', 'Personnes')], ['e', L('Wars and treaties', 'Guerres et traités')], ['o', L('Other', 'Autres')]];
  const num = (x, d = 1) => x.toLocaleString(fr ? 'fr-CA' : 'en-CA', { minimumFractionDigits: d, maximumFractionDigits: d });
  const mean = a => a.reduce((s, x) => s + x, 0) / a.length;
  const el = (tag, attrs = {}, ...kids) => { const n = document.createElement(tag); for (const k in attrs) k === 'text' ? n.textContent = attrs[k] : n.setAttribute(k, attrs[k]); n.append(...kids); return n; };
  const svg = (tag, attrs = {}, text) => { const n = document.createElementNS('http://www.w3.org/2000/svg', tag); for (const k in attrs) n.setAttribute(k, attrs[k]); if (text != null) n.textContent = text; return n; };
  let wiki = 0, group = '';
  const rows = () => D.filter(d => (!group || d.g === group) && d.clicks[wiki] != null);

  /* 1. The plot */
  const plot = root.querySelector('[data-plot]'), say = root.querySelector('[data-say]'), table = root.querySelector('[data-table]');
  function draw() {
    const W = plot.clientWidth || 700, small = W < 560, left = small ? 14 : 120, right = 18, R = small ? 6.5 : 8, rowH = small ? 128 : 132, H = rowH * 2 + 44;
    const x = v => left + v / 26 * (W - left - right), data = rows();
    const s = svg('svg', { viewBox: `0 0 ${W} ${H}`, width: W, height: H, role: 'group', 'aria-label': L('Clicks to reach Philosophy, one dot per article', 'Clics pour atteindre Philosophie, un point par article') });
    for (let v = 0; v <= 25; v += 5) { s.append(svg('line', { x1: x(v), x2: x(v), y1: 8, y2: H - 34, class: 'grid' }), svg('text', { x: x(v), y: H - 16, 'text-anchor': 'middle' }, v)); }
    [0, 1].forEach(peace => {
      const items = data.filter(d => d.peace === peace), base = rowH * (peace + 1) - 12, stack = {};
      s.append(svg('text', { x: small ? left : 0, y: small ? rowH * peace + 20 : base - 34, class: 'row' }, peace ? L('Peaceful', 'Pacifique') : L('Violent', 'Violent')));
      if (!items.length) return;
      const m = mean(items.map(d => d.clicks[wiki]));
      s.append(svg('line', { x1: x(m), x2: x(m), y1: base - rowH + 34, y2: base + 4, class: 'mean k' + peace }));
      s.append(svg('text', { x: x(m) + 6, y: base - rowH + 44, class: 'mean-text' }, `${L('average', 'moyenne')} ${num(m)}`));
      items.forEach(d => {
        const c = d.clicks[wiki], k = stack[c] = (stack[c] || 0) + 1, dot = svg('circle', { cx: x(c), cy: base - (k - 1) * (R * 2 + 2) - R, r: R, class: 'dot k' + peace, tabindex: 0, role: 'img', 'aria-label': `${d.name}, ${c} ${L('clicks', 'clics')}` });
        const show = () => { s.querySelectorAll('.on').forEach(n => n.classList.remove('on')); dot.classList.add('on'); say.textContent = L(`${d.name}: ${c} clicks`, `${d.name} : ${c} clics`); };
        ['pointerenter', 'focus', 'click'].forEach(ev => dot.addEventListener(ev, show)); s.append(dot);
      });
    });
    plot.replaceChildren(s);
    const v = data.filter(d => !d.peace), p = data.filter(d => d.peace), lost = D.filter(d => (!group || d.g === group) && d.clicks[wiki] == null);
    const a = mean(v.map(d => d.clicks[wiki])), b = mean(p.map(d => d.clicks[wiki]));
    say.textContent = L(`Violent articles: ${num(a)} clicks on average. Peaceful articles: ${num(b)}.`, `Articles violents : ${num(a)} clics en moyenne. Articles pacifiques : ${num(b)}.`) + (lost.length ? L(` Never arrived: ${lost.map(d => d.name).join(', ')}.`, ` Jamais arrivés : ${lost.map(d => d.name).join(', ')}.`) : '');
    table.replaceChildren(...[...data].sort((m, n) => m.clicks[wiki] - n.clicks[wiki]).map(d => el('tr', {}, el('td', { text: d.name }), el('td', { text: d.peace ? L('Peaceful', 'Pacifique') : L('Violent', 'Violent') }), el('td', { text: d.clicks[wiki] }))));
  }
  const choice = (host, items, pick) => { const bs = items.map(([v, t], i) => { const b = el('button', { type: 'button', 'aria-pressed': String(!i), text: t }); b.addEventListener('click', () => { bs.forEach(o => o.setAttribute('aria-pressed', String(o === b))); pick(v); }); return b; }); host.replaceChildren(...bs); };
  choice(root.querySelector('[data-wiki]'), [[0, L('English Wikipedia', 'Wikipédia en anglais')], [1, L('French Wikipedia', 'Wikipédia en français')]], v => { wiki = v; draw(); reset(); });
  choice(root.querySelector('[data-groups]'), groups, v => { group = v; draw(); reset(); });
  let w0 = 0; new ResizeObserver(() => { if (plot.clientWidth !== w0) { w0 = plot.clientWidth; draw(); hist(); } }).observe(plot);

  /* 2. Shuffle the labels */
  const box = root.querySelector('[data-hist]'), verdict = root.querySelector('[data-verdict]');
  let gaps = [];
  const observed = () => { const r = rows(); return mean(r.filter(d => d.peace).map(d => d.clicks[wiki])) - mean(r.filter(d => !d.peace).map(d => d.clicks[wiki])); };
  function shuffle(times) {
    const v = rows().map(d => d.clicks[wiki]), k = rows().filter(d => d.peace).length;
    for (let t = 0; t < times; t++) { for (let i = v.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [v[i], v[j]] = [v[j], v[i]]; } gaps.push(mean(v.slice(0, k)) - mean(v.slice(k))); }
    hist();
  }
  function hist() {
    const W = box.clientWidth || 700, H = 190, obs = observed(), lim = Math.max(6, Math.ceil(Math.abs(obs)) + 2, ...gaps.map(g => Math.ceil(Math.abs(g)))), bins = 48, count = Array(bins).fill(0), far = Array(bins).fill(false);
    gaps.forEach(g => { count[Math.min(bins - 1, Math.floor((g + lim) / (2 * lim) * bins))]++; });
    for (let i = 0; i < bins; i++) far[i] = Math.abs(((i + .5) / bins) * 2 * lim - lim) >= Math.abs(obs);
    const top = Math.max(1, ...count), x = v => (v + lim) / (2 * lim) * W, s = svg('svg', { viewBox: `0 0 ${W} ${H}`, width: W, height: H, role: 'img', 'aria-label': L('Gaps obtained with shuffled labels', 'Écarts obtenus avec des étiquettes mélangées') });
    count.forEach((c, i) => { const h = c / top * (H - 60); s.append(svg('rect', { x: i * W / bins + .75, y: H - 30 - h, width: W / bins - 1.5, height: h, class: far[i] ? 'bar far' : 'bar' })); });
    s.append(svg('line', { x1: 0, x2: W, y1: H - 30, y2: H - 30, class: 'grid' }), svg('line', { x1: x(obs), x2: x(obs), y1: 22, y2: H - 30, class: 'mean' }));
    s.append(svg('text', { x: x(obs), y: 14, 'text-anchor': x(obs) > W * .7 ? 'end' : x(obs) < W * .3 ? 'start' : 'middle', class: 'mean-text' }, L(`paper: ${num(obs)}`, `article : ${num(obs)}`)));
    [-1, 0, 1].forEach(k => s.append(svg('text', { x: k ? (k < 0 ? 2 : W - 2) : W / 2, y: H - 10, 'text-anchor': k ? (k < 0 ? 'start' : 'end') : 'middle' }, k ? (k < 0 ? L('violent farther', 'violents plus loin') : L('peaceful farther', 'pacifiques plus loin')) : '0')));
    box.replaceChildren(s);
    if (!gaps.length) { verdict.textContent = L(`Real gap: ${num(Math.abs(obs))} clicks. Shuffle to see what chance alone gives.`, `Écart réel : ${num(Math.abs(obs))} clic. Mélangez pour voir ce que donne le hasard seul.`); return; }
    const share = gaps.filter(g => Math.abs(g) >= Math.abs(obs) - 1e-9).length / gaps.length * 100, n = gaps.length.toLocaleString(fr ? 'fr-CA' : 'en-CA');
    verdict.textContent = L(`${n} shuffle${gaps.length > 1 ? 's' : ''}: chance alone gives a gap this big ${num(share, 0)}% of the time. `, `${n} mélange${gaps.length > 1 ? 's' : ''} : le hasard seul donne un écart aussi grand ${num(share, 0)} % du temps. `) + (gaps.length < 200 ? L('Try more shuffles.', 'Essayez plus de mélanges.') : share > 5 ? L('This sample does not show a real difference.', 'Cet échantillon ne montre pas de vraie différence.') : L('Chance rarely does that, so the difference may be real.', 'Le hasard fait rarement ça, la différence est peut-être réelle.'));
  }
  const reset = () => { gaps = []; hist(); };
  root.querySelector('[data-once]').addEventListener('click', () => shuffle(1));
  root.querySelector('[data-many]').addEventListener('click', () => shuffle(1000));

  /* 3. Which one is closer? */
  const game = root.querySelector('[data-game]'), score = root.querySelector('[data-score]'); let good = 0, played = 0;
  function round() {
    const r = D.filter(d => d.clicks[0] != null); let a, b;
    do { a = r[Math.floor(Math.random() * r.length)]; b = r[Math.floor(Math.random() * r.length)]; } while (a.clicks[0] === b.clicks[0]);
    const near = a.clicks[0] < b.clicks[0] ? a : b;
    const buttons = [a, b].map(d => { const n = el('button', { type: 'button', text: d.name }); n.addEventListener('click', () => {
      played++; good += d === near; buttons.forEach((o, i) => { const e = [a, b][i]; o.disabled = true; o.textContent = L(`${e.name}: ${e.clicks[0]}`, `${e.name} : ${e.clicks[0]}`); o.classList.toggle('right', e === near); });
      score.textContent = (d === near ? L('Yes. ', 'Oui. ') : L('No. ', 'Non. ')) + L(`${good} of ${played} right.`, `${good} sur ${played}.`);
      const next = el('button', { type: 'button', class: 'next', text: L('Next pair', 'Autre paire') }); next.addEventListener('click', round); game.append(next); next.focus({ preventScroll: true });
    }); return n; });
    game.replaceChildren(...buttons);
  }
  root.hidden = false; draw(); hist(); round();
})();
