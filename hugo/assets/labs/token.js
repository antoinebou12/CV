// transfer(), _transfer() and _update() of OpenZeppelin's ERC20.sol (v5), on a table of three addresses.
mini('token', k => {
  const { L } = k, ONE = 10n ** 18n, FEE = 1, rows = k.$('[data-rows]');
  const NAME = { me: L('You', 'Vous'), pal: L('Your neighbour', 'Votre voisine'), self: L('The contract itself', 'Le contrat lui-même') };
  let tokens, ether, tapped, values, hit, draw;
  const reset = () => { tokens = { me: 1000000n * ONE, pal: 0n, self: 0n }; ether = { me: 5000, pal: 0 }; tapped = false; hit = []; };
  const group = s => s.replace(/\B(?=(\d{3})+$)/g, L(',', '\u00a0'));
  const show = v => { const rest = (v % ONE).toString().padStart(18, '0').replace(/0+$/, ''); return group((v / ONE).toString()) + (rest && L('.', ',') + rest); };
  const paint = () => rows.replaceChildren(...Object.keys(tokens).map(id => {
    const li = document.createElement('li');
    li.className = hit.includes(id) ? 'hit' : '';
    for (const [tag, text] of [['strong', NAME[id]], ['b', L(`${show(tokens[id])} tokens`, `${show(tokens[id])} jetons`)], ['small', group(tokens[id].toString())], ['span', id in ether ? L(`${k.num(ether[id] / 1e4, 4)} test ether`, `${k.num(ether[id] / 1e4, 4)} ether de test`) : '']]) {
      const n = document.createElement(tag);
      n.textContent = text;
      li.append(n);
    }
    return li;
  }));
  const tell = (say, wallet = '…', contract = '…') => { k.say(say); k.$('[data-wallet]').textContent = wallet; k.$('[data-contract]').textContent = contract; };
  const hello = () => tell(L('You deployed the contract, so all the tokens are yours. Send 5, then try something the contract should refuse.', 'Vous avez déployé le contrat, donc tous les jetons sont à vous. Envoyez-en 5, puis essayez quelque chose que le contrat devrait refuser.'));
  const send = () => {
    const { from, to, raw } = values, text = values.amount.trim().replace(',', '.'), m = /^(\d{1,12})(?:\.(\d+))?$/.exec(text);
    hit = [];
    if (!m) return tell(L('Type an amount such as 5 or 0.25, without spaces.', 'Écrivez un montant comme 5 ou 0,25, sans espaces.'));
    if (raw ? m[2] : (m[2] || '').length > 18) return tell(raw ? L('The contract only knows whole numbers, so there is no way to write this amount.', 'Le contrat ne connaît que les nombres entiers\u00a0: ce montant ne peut pas s’écrire.') : L('Below the 18th decimal there is nothing: no smaller piece of a token exists.', 'Sous la 18e décimale, il n’y a rien\u00a0: aucun morceau de jeton plus petit n’existe.'), L('Cannot write this amount.', 'Ne peut pas écrire ce montant.'), L('Was never asked.', 'N’a jamais été appelé.'));
    const value = raw ? BigInt(m[1]) : BigInt(m[1] + (m[2] || '').padEnd(18, '0'));
    if (ether[from] < FEE) return tell(L('Nothing leaves. Holding tokens is not enough: the network’s fee is paid in ether, and this account has none.', 'Rien ne part. Avoir des jetons ne suffit pas\u00a0: les frais du réseau se paient en ether, et ce compte n’en a pas.'), L('Not enough ether for the fee.', 'Pas assez d’ether pour les frais.'), L('Was never asked.', 'N’a jamais été appelé.'));
    ether[from] -= FEE;
    const warned = L('Warns that this will probably fail. You insist, so it signs.', 'Prévient que ça va sans doute échouer. Vous insistez, alors il signe.'), signed = L('Signs, and pays 0.0001 ether to the network.', 'Signe, et paie 0,0001 ether au réseau.');
    if (to === 'zero') return tell(L('Refused, and the fee is still spent. The contract protects you from address zero.', 'Refusé, et les frais sont quand même dépensés. Le contrat vous protège de l’adresse zéro.'), warned, L('Stops: ERC20InvalidReceiver.', 'S’arrête\u00a0: ERC20InvalidReceiver.'));
    if (tokens[from] < value) return tell(L('Refused, and the fee is still spent. No token moved: the contract read one line of its table and stopped.', 'Refusé, et les frais sont quand même dépensés. Aucun jeton n’a bougé\u00a0: le contrat a lu une ligne de son tableau et s’est arrêté.'), warned, L('Stops: ERC20InsufficientBalance.', 'S’arrête\u00a0: ERC20InsufficientBalance.'));
    tokens[from] -= value;
    tokens[to] += value;
    hit = [from, to];
    const done = L('The balance is large enough: writes its table and announces a Transfer.', 'Le solde suffit\u00a0: écrit dans son tableau et annonce un Transfer.');
    tell(value === 0n ? L('Accepted. Sending zero is allowed, so you paid a fee to move nothing.', 'Accepté. Envoyer zéro est permis\u00a0: vous avez payé des frais pour ne rien déplacer.')
      : from === to ? L('Accepted. The contract takes the tokens off a line, adds them back to the same one, and you pay a fee for the trip.', 'Accepté. Le contrat retire les jetons d’une ligne, les remet sur la même, et vous payez des frais pour ce trajet.')
        : to === 'self' ? L('Accepted, and lost for good. Nobody checks this one, and nothing in these ten lines lets the contract send tokens back.', 'Accepté, et perdu pour de bon. Personne ne vérifie ce cas, et rien dans ces dix lignes ne permet au contrat de renvoyer des jetons.')
          : raw ? L(`Accepted, but ${m[1]} is a count of the tiny units. Look at the last digits: almost nothing moved.`, `Accepté, mais ${m[1]} compte ici les toutes petites unités. Regardez les derniers chiffres\u00a0: presque rien n’a bougé.`)
            : L('Accepted. Two lines of the table changed, and the total is still 1,000,000.', 'Accepté. Deux lignes du tableau ont changé, et le total est toujours de 1\u00a0000\u00a0000.'), signed, done);
  };
  reset();
  draw = k.live(v => { values = v; if (v.tap && !tapped) { tapped = true; ether.pal += 500; } paint(); });
  hello();
  k.$('[data-go]').addEventListener('click', () => { send(); paint(); });
  k.$('[data-reset]').addEventListener('click', () => { reset(); k.$('[data-in="tap"]').checked = false; draw(); hello(); });
});
