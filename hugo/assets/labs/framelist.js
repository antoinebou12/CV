// Which numbered pictures end up in the film. "number" follows ffmpeg's %d.png, "text" follows sorted() in gif_pipeline.py.
mini('framelist', k => {
  const { L } = k, TOTAL = 24, grid = k.$('[data-files]'), plot = k.$('[data-plot]');
  const fresh = () => Array.from({ length: TOTAL }, (_, i) => ({ name: i + 1, shot: i, gone: false }));
  let files = fresh(), order = [], head = 0, time = 0, dog = null, at = () => [0, 0], numbered = false;
  const film = how => {
    const here = files.filter(f => !f.gone);
    if (how === 'text') return [...here].sort((a, b) => (`${a.name}` < `${b.name}` ? -1 : 1));
    const byName = new Map(here.map(f => [f.name, f])), out = [];
    // ffmpeg looks for a first picture numbered 0 to 4, then counts up until one is missing.
    let n = [0, 1, 2, 3, 4].find(i => byName.has(i));
    for (; byName.has(n); n++) out.push(byName.get(n));
    return out;
  };
  const place = () => {
    if (!dog) return;
    dog.setAttribute('visibility', order.length ? 'visible' : 'hidden');
    if (order.length) { const [x, y] = at(head % order.length); dog.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`); }
  };
  const chart = () => {
    const { s, w } = k.svg(plot, 210), X = i => 26 + (w - 52) * i / (TOTAL - 1), Y = shot => 172 - 132 * shot / (TOTAL - 1);
    at = i => [X(i), Y(order[i].shot)];
    s.append(k.el('line', { x1: 8, x2: w - 8, y1: 186, y2: 186, class: 'grid' }),
      k.el('text', { x: 8, y: 204 }, L('Start of the film', 'Début du film')), k.el('text', { x: w - 8, y: 204, 'text-anchor': 'end' }, L('End', 'Fin')),
      k.el('text', { x: 8, y: 16 }, L('Where the dog is in the room', 'Où est le chien dans la pièce')));
    if (order.length) s.append(k.el('path', { d: order.map((f, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(f.shot).toFixed(1)}`).join(''), class: 'line a' }));
    order.forEach((f, i) => s.append(k.el('circle', { cx: X(i), cy: Y(f.shot), r: 3, class: 'dot' })));
    dog = k.el('g', { class: 'dog' }, k.el('rect', { x: -12, y: -7, width: 20, height: 9, rx: 4 }), k.el('rect', { x: 5, y: -14, width: 11, height: 9, rx: 3 }), k.el('rect', { x: 5, y: -17, width: 4, height: 8, rx: 2 }),
      k.el('path', { d: 'M-11 -5L-17 -12M-9 1V9M-4 1V9M2 1V9M6 1V9' }));
    s.append(dog); place();
  };
  const report = how => {
    const left = files.filter(f => !f.gone), n = order.length, lost = left.length - n;
    if (!left.length) return L('Every picture is deleted, so there is nothing to film.', 'Toutes les images sont supprimées : il n’y a rien à filmer.');
    if (how === 'text') {
      const jump = order.find((f, i) => i && f.name !== order[i - 1].name + 1), before = jump && order[order.indexOf(jump) - 1];
      return !jump ? L(`${n} pictures, in the right order. With fewer than ten files, both orders are the same.`, `${n} images, dans le bon ordre. Sous dix fichiers, les deux ordres sont pareils.`)
        : L(`All ${n} pictures are used, but ${before.name}.png is followed by ${jump.name}.png. Read letter by letter, the names do not count, and the dog jumps back and forth.`, `Les ${n} images servent toutes, mais ${before.name}.png est suivie de ${jump.name}.png. Lus lettre par lettre, les noms ne comptent plus, et le chien saute d’avant en arrière.`);
    }
    if (!n) return L('No film at all. ffmpeg looks for a first picture numbered 0 to 4, finds none, and gives up with an error.', 'Aucun film. ffmpeg cherche une première image numérotée de 0 à 4, n’en trouve pas et abandonne avec une erreur.');
    if (lost) return L(`The film stops after ${n} ${n === 1 ? 'picture' : 'pictures'}. ${order[n - 1].name + 1}.png is missing, so ${lost === 1 ? 'the picture' : `the ${lost} pictures`} after it ${lost === 1 ? 'is' : 'are'} never read. The program still says it worked.`, `Le film s’arrête après ${n} ${n === 1 ? 'image' : 'images'}. Il manque ${order[n - 1].name + 1}.png, donc ${lost === 1 ? 'la suivante n’est jamais lue' : `les ${lost} suivantes ne sont jamais lues`}. Le programme annonce quand même une réussite.`);
    return numbered ? L(`${n} files and ${n} pictures in the film. Numbering the files again closed the gap.`, `${n} fichiers et ${n} images dans le film. Renuméroter les fichiers a refermé le trou.`)
      : L(`${n} files, ${n} pictures, in the right order. Delete one in the middle, such as 10.`, `${n} fichiers, ${n} images, dans le bon ordre. Supprimez-en une au milieu, comme la 10.`);
  };
  const draw = k.live(({ how }) => {
    order = film(how); head = 0;
    const used = new Set(order);
    grid.querySelectorAll('button').forEach((b, i) => {
      const f = files[i];
      b.hidden = !f;
      if (!f) return;
      b.textContent = f.name; b.setAttribute('aria-pressed', f.gone);
      b.setAttribute('aria-label', L(`Delete ${f.name}.png`, `Supprimer ${f.name}.png`));
      b.classList.toggle('unread', !f.gone && !used.has(f));
    });
    k.$('[data-again]').disabled = !files.some(f => f.gone);
    chart(); k.say(report(how));
  });
  grid.replaceChildren(...files.map((_, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.addEventListener('click', () => { files[i].gone = !files[i].gone; numbered = false; draw(); });
    return b;
  }));
  draw();
  // From 0, so a new number is never larger than the old one and no file is overwritten.
  k.$('[data-again]').addEventListener('click', () => { files = files.filter(f => !f.gone).map((f, i) => ({ ...f, name: i })); numbered = true; draw(); });
  k.$('[data-reset]').addEventListener('click', () => { files = fresh(); numbered = false; draw(); });
  k.loop(ms => { time += ms; if (time > 110) { time = 0; head++; place(); } });
});
