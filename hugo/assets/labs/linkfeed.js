// linkshare's feed: five links a page in the order the database keeps them, and an address used exactly as it was typed.
// The typed address is only ever shown as text. It never becomes a link here.
mini('linkfeed', k => {
  const { L } = k, list = k.$('[data-list]'), field = k.$('[data-in="address"]'), PAGE = 5;
  const old = Array.from({ length: 12 }, (_, i) => ({ title: L(`Link ${i + 1}`, `Lien ${i + 1}`), address: `https://example.com/${i + 1}` }));
  let page = 0, mine = null;
  const lead = address => { try { return new URL(address, 'http://localhost:8080/links/13').href; } catch { return null; } };
  const click = typed => {
    if (!typed) return L('Its address is empty, so a click reloads the same page.', 'Son adresse est vide : un clic recharge la même page.');
    if (/^https?:\/\//i.test(typed)) return L('A click opens the page you meant.', 'Un clic ouvre la page voulue.');
    if (/^[a-z][a-z\d+.-]*:/i.test(typed)) return L('The site keeps this address too, although it does not start with http:// or https://. Some of that kind run code instead of opening a page.', 'Le site garde aussi cette adresse, même si elle ne commence ni par http:// ni par https://. Certaines de ce genre exécutent du code au lieu d’ouvrir une page.');
    const to = lead(typed);
    return to ? L(`Without https:// in front, a click leads to ${to}, inside linkshare.`, `Sans https:// devant, un clic mène à ${to}, à l’intérieur de linkshare.`) : L('A click leads nowhere: the browser cannot read this address.', 'Un clic ne mène nulle part : le navigateur ne comprend pas cette adresse.');
  };
  const draw = k.live(({ order, address }) => {
    if (mine) mine.address = address.trim();
    const kept = mine ? [...old, mine] : old, all = order === 'new' ? [...kept].reverse() : kept, pages = Math.ceil(all.length / PAGE);
    page = k.clamp(page, 0, pages - 1);
    list.replaceChildren(...all.slice(page * PAGE, page * PAGE + PAGE).map(l => {
      const li = document.createElement('li'), b = document.createElement('b'), a = document.createElement('span');
      b.textContent = l.title; a.textContent = l.address || L('(empty)', '(vide)'); li.append(b, a); li.classList.toggle('mine', l === mine);
      return li;
    }));
    k.$('[data-page]').textContent = L(`Page ${page + 1} of ${pages}`, `Page ${page + 1} sur ${pages}`);
    k.$('[data-back]').disabled = !page; k.$('[data-next]').disabled = page === pages - 1;
    k.$('[data-share]').disabled = !!mine; k.$('[data-reset]').disabled = !mine;
    if (!mine) return k.say(L('Twelve links are already there. Share yours, then look for it.', 'Douze liens sont déjà là. Partagez le vôtre, puis cherchez-le.'));
    const at = Math.floor(all.indexOf(mine) / PAGE) + 1;
    const where = at === 1 ? L('Your link is at the top of page 1, where people look.', 'Votre lien est en haut de la page 1, là où les gens regardent.')
      : at === page + 1 ? L(`Here it is, at the bottom of page ${at}.`, `Le voilà, au bas de la page ${at}.`)
        : L(`Your link is on page ${at}, the last one. Someone who opens the site does not see it.`, `Votre lien est à la page ${at}, la dernière. Une personne qui ouvre le site ne le voit pas.`);
    k.say(`${where} ${click(mine.address)}`);
  });
  const on = (name, run) => k.$(`[data-${name}]`).addEventListener('click', () => { run(); draw(); });
  on('share', () => { mine = { title: L('Your link', 'Votre lien'), address: field.value.trim() }; page = 0; });
  on('back', () => { page--; });
  on('next', () => { page++; });
  on('reset', () => { mine = null; page = 0; });
});
