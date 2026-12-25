// The cancelled flag of DiagramGenerator.tsx in kroki-playground, with two requests.
mini('late', k => {
  const L = k.L, GAP = 300, q = t => L(`"${t}"`, `«\u00a0${t}\u00a0»`);
  k.live(v => {
    const a = v.one, b = GAP + v.two, before = a < GAP, wrong = a > b && !v.flag, tie = a === b;
    k.$('[data-t1]').textContent = `${k.num(v.one)} ms`; k.$('[data-t2]').textContent = `${k.num(v.two)} ms`;
    const g = k.svg(k.$('[data-plot]'), 170), x0 = 44, X = t => x0 + (g.w - x0 - 12) * t / 1800;
    [[0, a, 'a', 40], [GAP, b, 'ab', 104]].forEach((r, i) => {
      const thrown = !i && v.flag && !before, shown = i ? !wrong : before || wrong;
      g.s.append(k.el('text', { x: 0, y: r[3] + 18, class: 'row' }, r[2]), k.el('rect', { x: X(r[0]), y: r[3], width: X(r[1]) - X(r[0]), height: 26, class: i ? 'fa' : 'fb', opacity: thrown ? 0.35 : 1 }),
        k.el('text', { x: X(GAP) + 8, y: r[3] + 44 }, thrown ? L('arrives, thrown away', 'arrive, jetée') : shown ? L('arrives, shown', 'arrive, montrée') : L('arrives, then replaced', 'arrive, puis remplacée')));
    });
    g.s.append(k.el('line', { x1: X(GAP), x2: X(GAP), y1: 24, y2: 152, class: 'typed' }), k.el('text', { x: X(GAP), y: 16 }, L('you type b', 'vous tapez b')));
    k.say(before ? L(`The answer for ${q('a')} comes back before you type again, so you see it for a moment. Then ${q('ab')} replaces it.`, `La réponse pour ${q('a')} revient avant la touche suivante\u00a0: vous la voyez un instant, puis ${q('ab')} la remplace.`)
      : v.flag ? L(`You see ${q('ab')}, whatever the order. The answer for ${q('a')} still travels, but the page ignores it.`, `Vous voyez ${q('ab')}, peu importe l’ordre. La réponse pour ${q('a')} voyage quand même, mais la page l’ignore.`)
        : wrong ? L(`The text says ${q('ab')} and the picture shows ${q('a')}. It stays wrong until you type again.`, `Le texte dit ${q('ab')} et l’image montre ${q('a')}. Elle reste fausse jusqu’à la prochaine touche.`)
          : tie ? L('Both arrive together. Without the flag, the result is a matter of luck.', 'Les deux arrivent ensemble. Sans la variable, le résultat dépend du hasard.')
            : L(`This time the order is right and you end on ${q('ab')}. Nothing in the code made sure of it.`, `Cette fois, l’ordre est bon et vous finissez sur ${q('ab')}. Rien dans le code ne le garantissait.`));
  });
});
