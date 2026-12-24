// The mounts of the radarr service in docker-compose.yml. Linux refuses a hard link between two mounts, even when both are on one disk.
mini('hardlink', k => {
  const { L, el } = k, SIZE = 20, gb = v => L(`${v} GB`, `${v}\u00a0Go`), drops = k.$$('[data-drop]');
  const MOUNTS = { two: [['/downloads', ['film.mkv']], ['/movies', ['film.mkv']]], one: [['/data', ['downloads/film.mkv', 'complete/movies/film.mkv']]] };
  let mount, names = [true, true];
  const draw = () => {
    const { s, w } = k.svg(k.$('[data-plot]'), 216), linked = mount === 'one', boxW = Math.min(w * .64, 340), dataX = Math.min(w * .75, 460), dataW = Math.min(w - dataX, 150);
    const Y = linked ? [68, 160] : [68, 176], blocks = linked ? [{ y: 114, used: names[0] || names[1] }] : Y.map((y, i) => ({ y, used: names[i] }));
    MOUNTS[mount].forEach(([path], i) => s.append(
      el('rect', { x: 1, y: 8 + i * 108, width: boxW, height: linked ? 200 : 92, rx: 6, class: 'mount' }),
      el('text', { x: 14, y: 34 + i * 108, class: 'row' }, path)));
    MOUNTS[mount].flatMap(m => m[1]).forEach((name, i) => {
      if (names[i]) s.append(el('path', { d: `M${boxW - 10} ${Y[i]}L${dataX} ${linked ? 114 : Y[i]}`, class: 'link' }));
      s.append(el('text', { x: 14, y: Y[i] + 5, class: names[i] ? 'name' : 'name gone' }, name));
    });
    for (const { y, used } of blocks) s.append(
      el('rect', { x: dataX, y: y - 32, width: dataW, height: 64, rx: 6, class: used ? 'data' : 'data free' }),
      el('text', { x: dataX + dataW / 2, y: y + 5, 'text-anchor': 'middle', class: used ? 'row' : '' }, used ? gb(SIZE) : L('free', 'libre')));
    drops.forEach((b, i) => b.setAttribute('aria-disabled', !names[i]));
    const left = names.filter(Boolean).length, used = blocks.filter(b => b.used).length * SIZE;
    k.$('[data-total]').textContent = gb(used);
    k.say(linked
      ? [L(`The last name is gone, so the film is erased. Only now do the ${gb(SIZE)} come back.`, `Le dernier nom a disparu\u00a0: le film est effacé. C’est seulement maintenant que les ${gb(SIZE)} reviennent.`),
        L('You deleted a file, and the disk gained nothing. The film still has its other name, and it still plays.', 'Vous avez supprimé un fichier, et le disque n’a rien gagné. Le film a encore son autre nom, et il joue toujours.'),
        L('Two names, one film. Filing it took no extra space. Now delete one of the two.', 'Deux noms, un seul film. Le ranger n’a rien coûté. Supprimez maintenant l’un des deux.')][left]
      : [L('Both copies are gone, and the disk is free again.', 'Les deux copies ont disparu, et le disque est libre.'),
        L(`One copy is gone and ${gb(SIZE)} came back. The other copy never knew about it.`, `Une copie a disparu et ${gb(SIZE)} sont revenus. L’autre copie n’en a rien su.`),
        L('Both folders are on the same disk, but Radarr enters them by two doors. Linux refuses a link from one door to the other, so the film is copied and takes its size twice.', 'Les deux dossiers sont sur le même disque, mais Radarr y entre par deux portes. Linux refuse un lien d’une porte à l’autre\u00a0: le film est donc copié et prend deux fois sa taille.')][left]);
  };
  k.live(v => { if (v.mount !== mount) names = [true, true]; mount = v.mount; draw(); });
  drops.forEach((b, i) => b.addEventListener('click', () => { names[i] = false; draw(); }));
  k.$('[data-reset]').addEventListener('click', () => { names = [true, true]; draw(); });
});
