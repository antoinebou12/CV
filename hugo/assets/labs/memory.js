// Sizes from docs/new3ds-port.md, settings from tools/new3ds/sm64coopdx.rsf and Makefile.new3ds-game, vertex buffer from gfx_citro3d_new3ds.c.
mini('memory', k => {
  const { L, el } = k, GAME = 4.8 + 36.6 + 8.1 + 12.9, FULL = 124, VERTICES = 2;
  const mb = v => (v < .1 ? L('32 KB', '32\u00a0Ko') : `${k.num(v, 1)}\u00a0${L('MB', 'Mo')}`);
  const WORD = { ok: L('Works', 'Réussi'), fail: L('Fails', 'Échoue'), wait: L('Not reached', 'Pas atteint') };
  k.live(({ mode, stack, place }) => {
    stack = +stack;
    const room = place === 'cia' ? +mode : FULL, free = room - GAME - stack, graphics = free > VERTICES, loop = stack >= 1;
    const { s, w } = k.svg(k.$('[data-plot]'), 96), X = v => 1 + (w - 2) * v / FULL, bar = (from, to, c) => el('rect', { x: X(from), y: 34, width: Math.max(2, X(to) - X(from)), height: 52, class: c });
    if (room < FULL) s.append(bar(room, FULL, 'never'), el('text', { x: (X(room) + X(FULL)) / 2, y: 65, 'text-anchor': 'middle' }, L('never asked for', 'jamais demandé')));
    s.append(bar(0, GAME, 'game'), bar(GAME + stack, room, 'free'), bar(GAME, GAME + stack, 'stack'), bar(0, room, 'room'),
      el('text', { x: X(room), y: 24, 'text-anchor': 'end', class: 'row' }, L(`${room} MB for the game`, `${room}\u00a0Mo pour le jeu`)));
    k.$('[data-game]').textContent = mb(GAME); k.$('[data-stackout]').textContent = mb(stack); k.$('[data-free]').textContent = mb(free);
    const steps = [[L('Load the game', 'Charger le jeu'), 'ok'], [L('Start the graphics', 'Démarrer les graphismes'), graphics ? 'ok' : 'fail'], [L('Enter the game loop', 'Entrer dans la boucle du jeu'), !graphics ? 'wait' : loop ? 'ok' : 'fail']];
    k.$('[data-steps]').replaceChildren(...steps.map(([name, state]) => {
      const li = document.createElement('li'), b = document.createElement('b');
      li.className = state; b.textContent = WORD[state]; li.append(name, b);
      return li;
    }));
    k.say(!graphics && loop ? L('The game fills almost all of its 64 MB before it draws anything, so the graphics cannot start. Try the same package in an emulator.', 'Le jeu remplit presque tous ses 64\u00a0Mo avant de dessiner quoi que ce soit\u00a0: les graphismes ne peuvent pas démarrer. Essayez le même paquet dans un émulateur.')
      : !graphics ? L(`Taking from the stack does not save it. That leaves ${mb(free)}, and one graphics buffer alone asks for ${mb(VERTICES)}.`, `Prendre sur la pile ne suffit pas. Il reste ${mb(free)}, et un seul tampon graphique demande ${mb(VERTICES)}.`)
        : !loop ? L('Plenty of free memory, and it still crashes. The stack has a fixed size, and the game overflows it as soon as its main loop starts. Free memory elsewhere does not help.', 'Il reste beaucoup de mémoire, et ça plante quand même. La pile a une taille fixe, et le jeu la déborde dès que sa boucle principale démarre. La mémoire libre ailleurs n’y change rien.')
          : mode === '64' ? L('It starts, and that is the trap. The package still asks for 64 MB, but nothing here obeys it. Only the installed version on a real console will fail.', 'Ça démarre, et c’est le piège. Le paquet demande encore 64\u00a0Mo, mais rien ici n’en tient compte. Seule la version installée sur une vraie console échouera.')
            : L(`Not one line of the game changed. Asking for 124 MB leaves about ${k.num(free, 0)} MB for pictures and sound, and it starts in all three places.`, `Pas une ligne du jeu n’a changé. Demander 124\u00a0Mo laisse environ ${k.num(free, 0)}\u00a0Mo pour les images et le son, et ça démarre aux trois endroits.`));
  });
});
