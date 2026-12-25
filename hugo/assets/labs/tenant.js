// Six questions, three may be asked. Questions about the past bring back a fact, the others only politeness.
mini('tenant', k => {
  const L = k.L, MAX = 3, Q = [
    [L('Would you use an app that shows free machines?', 'Utiliseriez-vous une application qui montre les machines libres\u00a0?'), L('"Sure, that sounds handy!"', '«\u00a0Bien sûr, ça a l’air pratique\u00a0!\u00a0»'), ''],
    [L('How did your last laundry day go?', 'Comment s’est passé votre dernier jour de lavage\u00a0?'), L('"Fine. I go on Tuesday mornings, there is nobody."', '«\u00a0Bien. J’y vais le mardi matin, il n’y a personne.\u00a0»'), L('avoids the busy hours', 'évite les heures occupées')],
    [L('Do you hate waiting for a machine?', 'Détestez-vous attendre une machine\u00a0?'), L('"Oh yes. Who doesn’t?"', '«\u00a0Oh oui. Comme tout le monde\u00a0!\u00a0»'), ''],
    [L('The last time they were all taken, what did you do?', 'La dernière fois qu’elles étaient toutes prises, qu’avez-vous fait\u00a0?'), L('"I left my basket on top of one, to keep my turn."', '«\u00a0J’ai laissé mon panier sur l’une d’elles, pour garder mon tour.\u00a0»'), L('has a trick to keep a turn', 'a un truc pour garder son tour')],
    [L('Would you pay for it?', 'Paieriez-vous pour l’avoir\u00a0?'), L('"Maybe, if it isn’t expensive."', '«\u00a0Peut-être, si ce n’est pas cher.\u00a0»'), ''],
    [L('What have you already tried so you don’t wait?', 'Qu’avez-vous déjà essayé pour ne pas attendre\u00a0?'), L('"Our floor has a group chat. People say when they are done."', '«\u00a0Notre étage a un groupe de clavardage. Les gens disent quand ils ont fini.\u00a0»'), L('already has a free solution', 'a déjà une solution gratuite')],
  ];
  let asked = [];
  const buttons = Q.map((q, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = q[0]; b.addEventListener('click', () => { if (asked.length < MAX && !asked.includes(i)) { asked.push(i); go(); } }); return b; });
  k.$('[data-asks]').append(...buttons);
  k.$('[data-again]').addEventListener('click', () => { asked = []; go(); });
  const go = k.live(() => {
    const facts = asked.map(i => Q[i][2]).filter(Boolean), left = MAX - asked.length;
    buttons.forEach((b, i) => { b.setAttribute('aria-pressed', asked.includes(i)); b.setAttribute('aria-disabled', !left && !asked.includes(i)); });
    k.$('[data-notes]').replaceChildren(...asked.map(i => { const li = document.createElement('li'), s = document.createElement('strong'); s.textContent = Q[i][2] ? L(`You learned: ${Q[i][2]}.`, `Vous avez appris\u00a0: ${Q[i][2]}.`) : L('You learned nothing you can check.', 'Vous n’avez rien appris de vérifiable.'); li.append(`${Q[i][1]} `, s); return li; }));
    k.say(left ? L(`${left} ${left === 1 ? 'question' : 'questions'} left.`, left === 1 ? 'Il reste 1 question.' : `Il reste ${left} questions.`)
      : !facts.length ? L('Three friendly answers, and you still don’t know if this person ever waits. It feels like good news, which is the trap.', 'Trois réponses aimables, et vous ne savez toujours pas si cette personne attend parfois. On dirait une bonne nouvelle, et c’est le piège.')
        : facts.length < MAX ? L(`${facts.length} ${facts.length === 1 ? 'fact' : 'facts'} for three questions. The others asked for an opinion, and an opinion costs nothing.`, `${facts.length} ${facts.length === 1 ? 'fait' : 'faits'} pour trois questions. Les autres demandaient un avis, et un avis ne coûte rien.`)
          : L('Three facts. This tenant already gets around the problem for free, so the customer box of your page needs another name.', 'Trois faits. Ce locataire contourne déjà le problème gratuitement\u00a0: la case des clients de votre page a besoin d’un autre nom.'));
  });
});
