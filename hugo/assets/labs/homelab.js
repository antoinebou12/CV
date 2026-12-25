// Invented sizes: memory in GB, disk at the start, disk per month in GB, upkeep in minutes per month.
mini('homelab', k => {
  const { L } = k, APPS = {
    media: ['Jellyfin', 4, 40, 58, 30], netdata: ['Netdata', .5, 1, 1, 10], rss: ['FreshRSS', .3, 1, .3, 10], wiki: ['BookStack', 1, 1, .5, 15],
    git: ['Gitea', .5, 1, 1, 15], budget: ['Firefly III', .8, 1, .2, 15], vm1: [L('the virtual machine', 'la machine virtuelle'), 8, 40, 4, 60], vm2: [L('the second machine', 'la deuxième machine'), 8, 40, 4, 60],
  };
  const LIMIT = { memory: 24, disk: 1000, time: 8 }, bars = k.$('[data-bars]'), clean = k.$('[data-clean]');
  const NAME = { memory: L('Memory', 'Mémoire'), disk: L('Disk', 'Disque'), time: L('Overdue upkeep', 'Entretien en retard') };
  const FIRST = { memory: L('the memory', 'la mémoire'), disk: L('the disk', 'le disque'), time: L('your time', 'votre temps') };
  const left = new Map();
  let before = null;
  const state = (v, months) => {
    const on = Object.keys(APPS).filter(id => v[id]), sum = i => on.reduce((s, id) => s + APPS[id][i], 0);
    return { memory: 2 + sum(1), disk: 20 + sum(2) + months * sum(3) + [...left.values()].reduce((a, b) => a + b, 0), time: Math.max(0, months * (sum(4) / 60 - v.time)), on: on.length, need: sum(4) / 60 };
  };
  const unit = (id, v) => (id === 'time' ? L(`${k.num(v, 1)} of 8 h`, `${k.num(v, 1)} h sur 8`) : `${k.num(v, id === 'memory' ? 1 : 0)} ${L('of', 'Go sur')} ${k.num(LIMIT[id], 0)}${L(' GB', '')}`);
  const verdict = (v, now, stopped) => {
    const over = Object.keys(LIMIT).filter(id => now[id] > LIMIT[id]);
    const start = Object.keys(LIMIT).map(id => { let m = 0; while (m <= 24 && state(v, m)[id] <= LIMIT[id]) m++; return [id, m]; }).sort((a, b) => a[1] - b[1])[0];
    if (stopped) return L(`You stopped ${APPS[stopped][0]}. Its memory came back at once, but its ${k.num(left.get(stopped), 0)} GB stay on the disk: ${stopped.startsWith('vm') ? 'a stopped machine keeps its files' : 'the folder lives outside the container'}.`, `Vous avez arrêté ${APPS[stopped][0]}. Sa mémoire est revenue tout de suite, mais ses ${k.num(left.get(stopped), 0)} Go restent sur le disque\u00a0: ${stopped.startsWith('vm') ? 'une machine arrêtée garde ses fichiers' : 'le dossier vit hors du conteneur'}.`);
    if (!now.on) return L('Nothing is running. It is the easiest server to look after, and the least useful.', 'Rien ne tourne. C’est le serveur le plus facile à entretenir, et le moins utile.');
    if (over.includes('memory')) return L('More memory promised than the machine has. When it really runs out, Linux stops a process of its own choice to free some, and it may pick the one you needed.', 'Plus de mémoire promise que la machine n’en a. Quand elle manque pour vrai, Linux arrête un processus de son choix pour en libérer, et ce peut être celui dont vous aviez besoin.');
    if (over.includes('disk') && left.size) return L('What you stopped still fills the disk. Containers come and go, and their folders stay until somebody deletes them.', 'Ce que vous avez arrêté remplit encore le disque. Les conteneurs vont et viennent, et leurs dossiers restent jusqu’à ce que quelqu’un les supprime.');
    if (over.length) {
      const id = start[0], m = start[1], why = id === 'disk' ? L('Films piled up until nothing could be saved, not even by the small tools beside them.', 'Les films se sont accumulés jusqu’à ce que plus rien ne puisse être enregistré, même par les petits outils à côté.')
        : L(`This list asks for ${k.num(now.need, 1)} h a month and gets ${k.num(v.time, 1)}. Skipped updates wait, and they come due together.`, `Cette liste demande ${k.num(now.need, 1)} h par mois et en reçoit ${k.num(v.time, 1)}. Les mises à jour sautées attendent, et elles arrivent toutes ensemble.`);
      return `${L(`In month ${m}, ${FIRST[id]} gave first, with ${k.num(24 - now.memory, 0)} GB of memory still free.`, `Au mois ${m}, ${FIRST[id]} a cédé en premier, avec encore ${k.num(24 - now.memory, 0)} Go de mémoire libre.`)} ${why}`;
    }
    if (!v.months && now.memory > 12) return L('Most of the memory is taken on the first day, and it will stay that way. Now let the months go by.', 'La plus grande partie de la mémoire est prise dès le premier jour, et ça ne changera plus. Laissez maintenant passer les mois.');
    if (!v.months) return L(`${now.on} services started, and the machine barely notices. That is the easy day. Now let the months go by.`, `${now.on} services démarrés, et la machine s’en rend à peine compte. C’est la journée facile. Laissez maintenant passer les mois.`);
    return L(`Month ${v.months}: everything still holds. ${start[1] > 24 ? 'On these numbers, it holds for two years.' : 'Memory has not moved since the first day. Watch the other two.'}`, `Mois ${v.months}\u00a0: tout tient encore. ${start[1] > 24 ? 'Avec ces chiffres, ça tient deux ans.' : 'La mémoire n’a pas bougé depuis le premier jour. Regardez les deux autres.'}`);
  };
  const draw = k.live(v => {
    let stopped = '';
    if (!v.months) left.clear();
    for (const id of Object.keys(APPS)) {
      if (v[id]) left.delete(id);
      else if (before?.[id] && v.months) { left.set(id, APPS[id][2] + v.months * APPS[id][3]); stopped = id; }
    }
    before = v;
    const now = state(v, v.months);
    k.$('[data-monthsout]').textContent = v.months; k.$('[data-timeout]').textContent = `${k.num(v.time, 1)} h`;
    bars.replaceChildren(...Object.keys(LIMIT).map(id => {
      const li = document.createElement('li'), n = document.createElement('strong'), t = document.createElement('span'), bar = document.createElement('i');
      li.className = now[id] > LIMIT[id] ? 'over' : ''; n.textContent = NAME[id];
      t.textContent = unit(id, now[id]) + (now[id] > LIMIT[id] ? L(', too much', ', trop') : '');
      bar.style.setProperty('--full', `${Math.min(100, 100 * now[id] / LIMIT[id])}%`);
      li.append(n, t, bar);
      return li;
    }));
    clean.hidden = !left.size;
    k.say(verdict(v, now, stopped));
  });
  clean.addEventListener('click', () => { left.clear(); draw(); k.$('[data-in="months"]').focus({ preventScroll: true }); });
});
