// A country filter behind a relay: which address it sees, and what its "yes" means.
mini('guard', k => {
  const L = k.L, RELAY = '198.51.100.7', HOME = '203.0.113.20', FAR = '192.0.2.44';
  const PEOPLE = [
    { name: L('A reader from an allowed country', 'Quelqu’un d’un pays permis'), way: L('comes through the relay', 'passe par le relais'), real: HOME, relay: true, good: true },
    { name: L('A visitor from a refused country', 'Quelqu’un d’un pays refusé'), way: L('comes through the relay', 'passe par le relais'), real: FAR, relay: true, good: false },
    { name: L('The same visitor, who lies', 'La même personne, qui ment'), way: L(`goes around the relay and writes “I am ${HOME}”`, `contourne le relais et écrit «\u00a0je suis ${HOME}\u00a0»`), real: FAR, relay: false, good: false },
  ];
  const line = (tag, cls, text) => { const e = document.createElement(tag); e.className = cls; e.textContent = text; return e; };
  k.live(v => {
    let right = 0;
    k.$('[data-list]').replaceChildren(...PEOPLE.map(p => {
      const last = p.relay ? RELAY : p.real, written = p.relay ? p.real : HOME;
      const seen = v.who === 'last' ? last : v.who === 'any' ? written : p.relay ? written : last;
      const yes = seen !== FAR, enters = v.rule === 'yes' ? !yes : yes, ok = enters === p.good, li = document.createElement('li');
      right += ok;
      li.className = ok ? 'ok' : 'bad';
      li.append(line('strong', '', p.name), line('span', 'guard-way', p.way),
        line('span', '', L(`Address seen: ${seen}${seen === RELAY ? ', the relay' : ''}. The filter says ${yes ? 'yes' : 'no'}.`, `Adresse vue\u00a0: ${seen}${seen === RELAY ? ', le relais' : ''}. Le filtre dit ${yes ? 'oui' : 'non'}.`)),
        line('span', 'guard-end', `${enters ? L('Let in', 'Entre') : L('Refused', 'Reste dehors')}${ok ? L(', as it should be', ', comme il se doit') : L(', by mistake', ', par erreur')}`));
      return li;
    }));
    k.say(`${L(`${right} of 3 treated correctly.`, `Visites bien traitées\u00a0: ${right} sur 3.`)} ${v.rule === 'yes'
      ? L('The filter’s yes means “this person may enter”, and the guard refuses on a yes. It is holding its list upside down.', 'Le oui du filtre veut dire «\u00a0cette personne peut entrer\u00a0», et le gardien refuse sur un oui. Il tient sa liste à l’envers.')
      : { last: L('Everyone who comes through the relay looks like the relay, so the filter never sees where they are from.', 'Quiconque passe par le relais ressemble au relais\u00a0: le filtre ne voit jamais d’où vient la personne.'),
        any: L('A written address is believed, whoever wrote it. Lying is enough.', 'Une adresse écrite est crue, peu importe qui l’a écrite. Il suffit de mentir.'),
        relay: L('Refuse on a no, and believe only the relay. Both settings are needed.', 'Refuser sur un non, et ne croire que le relais. Il faut les deux réglages.') }[v.who]}`);
  });
});
