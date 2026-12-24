// queue_print(), _start_next() and _on_status() in app/printer_manager.py, changes branch. `known` is machine_status, the last report received.
mini('printqueue', k => {
  const { L } = k, WORD = { PRINTING: L('printing', 'imprime'), PAUSED: L('paused', 'en pause'), IDLE: L('idle', 'au repos'), STOPPED: L('stopped', 'arrêtée') };
  const said = s => L(`“${WORD[s]}”`, `«\u00a0${WORD[s]}\u00a0»`);
  let queue, known, real, online, done, count, via = false;
  const reset = () => {
    queue = [L('gear.goo', 'engrenage.goo'), L('dice.goo', 'dés.goo')]; known = 'PRINTING'; real = { file: 'vase.goo', state: 'PRINTING' }; online = true; done = []; count = 3;
    return L('The vase is printing and two files wait. Before you press Stop, guess what the gear will do.', 'Le vase s’imprime et deux fichiers attendent. Avant d’arrêter, devinez ce que fera l’engrenage.');
  };
  const start = file => { real = { file, state: 'PRINTING' }; known = 'PRINTING'; };
  // Returns the file that this report made ChitUI start, if any.
  const report = state => {
    if (!online) return '';
    const finished = state === 'IDLE' && known === 'PRINTING';
    known = state;
    const next = finished ? queue.shift() : '';
    if (next) start(next);
    return next || '';
  };
  const leave = how => { const { file } = real; done.push(`${file}, ${how}`); real = { file: '', state: 'IDLE' }; return file; };
  const list = names => names.join(L(' and ', ' et ')), deaf = () => L('The order cannot leave: there is no connection. The printer carries on.', 'L’ordre ne peut pas partir\u00a0: il n’y a pas de connexion. L’imprimante continue.');
  const act = {
    reset,
    finish() {
      if (!real.file) return L('Nothing is printing.', 'Rien ne s’imprime.');
      if (real.state === 'PAUSED') return L('The print is paused, so it cannot finish. Resume it first.', 'L’impression est en pause, elle ne peut donc pas finir. Reprenez-la d’abord.');
      const file = leave(L('finished', 'fini')), next = report('IDLE');
      if (!online) return L(`${file} is finished, but the news does not get through. ChitUI still thinks the printer is busy.`, `${file} est fini, mais la nouvelle ne passe pas. ChitUI croit encore l’imprimante occupée.`);
      return next ? L(`${file} is finished, the printer says ${said('IDLE')}, and ${next} starts at once. Nobody has taken it off the plate.`, `${file} est fini, l’imprimante annonce ${said('IDLE')} et ${next} part aussitôt. Personne n’a retiré la pièce finie du plateau.`)
        : L(`${file} is finished and nothing was waiting. The printer rests.`, `${file} est fini et rien n’attendait. L’imprimante se repose.`);
    },
    stop() {
      if (!real.file) return L('Nothing is printing.', 'Rien ne s’imprime.');
      if (!online) return deaf();
      const before = real.state, file = leave(L('stopped', 'arrêté'));
      if (via) report('STOPPED');
      const next = report('IDLE');
      if (next) return L(`You stopped ${file}, and ${next} started. The printer went from ${said('PRINTING')} to ${said('IDLE')}, exactly as if the print had finished.`, `Vous avez arrêté ${file}, et ${next} est parti. L’imprimante est passée de ${said('PRINTING')} à ${said('IDLE')}, exactement comme si l’impression était finie.`);
      if (!queue.length) return L(`You stopped ${file}. Nothing was waiting, so nothing starts.`, `Vous avez arrêté ${file}. Rien n’attendait, donc rien ne part.`);
      const last = via ? 'STOPPED' : before;
      return L(`You stopped ${file}, and the queue stays still. ChitUI moves on only when ${said('IDLE')} comes right after ${said('PRINTING')}. Here it came after ${said(last)}.`, `Vous avez arrêté ${file}, et la file ne bouge plus. ChitUI n’avance que si ${said('IDLE')} suit directement ${said('PRINTING')}. Ici, l’annonce suivait ${said(last)}.`);
    },
    pause() {
      if (!real.file) return L('Nothing is printing.', 'Rien ne s’imprime.');
      if (!online) return deaf();
      real.state = real.state === 'PAUSED' ? 'PRINTING' : 'PAUSED';
      report(real.state);
      return real.state === 'PAUSED' ? L('Paused. New files still wait their turn. Try stopping the print from here.', 'En pause. Les nouveaux fichiers attendent toujours leur tour. Essayez d’arrêter l’impression à partir d’ici.') : L('The print goes on, and the queue will move when it finishes.', 'L’impression reprend, et la file avancera quand elle sera finie.');
    },
    add() {
      const file = L(`part-${++count}.goo`, `pièce-${count}.goo`);
      if (known === 'PRINTING' || known === 'PAUSED') { queue.push(file); return L(`For ChitUI the printer is busy, so ${file} waits in place ${queue.length}.`, `Pour ChitUI, l’imprimante est occupée\u00a0: ${file} attend au rang ${queue.length}.`); }
      if (!online) return L(`${file} is lost. ChitUI thought the printer was free, sent the start order into the void and did not keep the file in the queue.`, `${file} est perdu. ChitUI croyait l’imprimante libre, a envoyé l’ordre de départ dans le vide et n’a pas gardé le fichier en file.`);
      start(file);
      return queue.length ? L(`The printer is free, so ${file} starts at once. It jumps ahead of ${list(queue)}, which came first.`, `L’imprimante est libre\u00a0: ${file} part aussitôt, avant ${list(queue)}, déjà en attente.`) : L(`The printer is free, so ${file} starts at once.`, `L’imprimante est libre\u00a0: ${file} part aussitôt.`);
    },
    net() {
      online = !online;
      if (!online) return L('The network is cut. The printer needs nobody to go on. Let the print finish and see what ChitUI knows.', 'Le réseau est coupé. L’imprimante n’a besoin de personne pour continuer. Laissez finir et voyez ce que ChitUI en sait.');
      const next = report(real.state);
      return next ? L(`The connection is back and ChitUI asks for the state: ${said('IDLE')}. Its last news was ${said('PRINTING')}, so ${next} starts, late but not lost.`, `La connexion revient et ChitUI demande l’état\u00a0: ${said('IDLE')}. Sa dernière nouvelle était ${said('PRINTING')}, donc ${next} part, en retard mais pas perdu.`)
        : L(`The connection is back. ChitUI asks for the state and hears ${said(real.state)}.`, `La connexion revient. ChitUI demande l’état et reçoit ${said(real.state)}.`);
    },
    restart() {
      const gone = queue; queue = []; known = online ? real.state : '';
      return gone.length ? L(`The queue lived only in memory: ${list(gone)} ${gone.length > 1 ? 'are' : 'is'} forgotten. The printer noticed nothing.`, `La file n’était qu’en mémoire\u00a0: ${list(gone)} ${gone.length > 1 ? 'sont oubliés' : 'est oublié'}. L’imprimante n’a rien remarqué.`) : L('ChitUI restarts with an empty queue. Nothing was waiting, so nothing is lost.', 'ChitUI redémarre avec une file vide. Rien n’attendait, donc rien n’est perdu.');
    },
  };
  const fill = (name, items) => k.$(`[data-${name}]`).replaceChildren(...(items.length ? items : [L('nothing', 'rien')]).map(text => { const li = document.createElement('li'); li.textContent = text; if (!items.length) li.className = 'none'; return li; }));
  const show = text => {
    fill('wait', queue); fill('now', real.file ? [`${real.file}, ${WORD[real.state]}`] : []); fill('done', done.slice(-3));
    k.$('[data-news]').textContent = (known ? WORD[known] : L('none', 'aucune')) + (online ? '' : L(', then silence', ', puis plus rien'));
    k.$('[data-do="pause"]').textContent = real.state === 'PAUSED' ? L('Resume', 'Reprendre') : 'Pause';
    k.$('[data-do="net"]').textContent = online ? L('Cut the network', 'Couper le réseau') : L('Restore the network', 'Rétablir le réseau');
    k.say(text);
  };
  k.live(v => { via = v.via; });
  k.$$('[data-do]').forEach(b => b.addEventListener('click', () => show(act[b.dataset.do]())));
  show(reset());
});
