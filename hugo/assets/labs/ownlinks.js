// The checks of links_controller.rb and comments_controller.rb in linkshare.
mini('ownlinks', k => {
  const L = k.L, YES = L('Yes', 'Oui'), NO = L('No', 'Non');
  k.live(v => {
    const owner = v.id % 2 ? 'alice' : 'bob', name = v.who === 'bob' ? 'Bob' : 'Alice', other = owner === 'bob' ? 'Bob' : 'Alice', mine = v.who === owner, known = v.who !== 'none';
    k.$('[data-idout]').textContent = v.id;
    k.$('[data-request]').textContent = v.act === 'read' ? `GET /links/${v.id}` : v.act === 'edit' ? `GET /links/${v.id}/edit` : `DELETE /comments/${v.id}`;
    const signed = [L('Are you signed in?', 'Êtes-vous connecté\u00a0?'), known ? YES : NO];
    const rows = v.act === 'read' ? [[L('Does the link exist?', 'Le lien existe-t-il\u00a0?'), YES]]
      : v.act === 'edit' ? (known ? [[L(`Is number ${v.id} among ${name}’s links?`, `Le numéro ${v.id} est-il parmi les liens de ${name}\u00a0?`), mine ? YES : NO], ...(mine ? [signed] : [])] : [[L(`Is number ${v.id} among the links of… whom?`, `Le numéro ${v.id} est-il parmi les liens de… qui\u00a0?`), L('Error', 'Erreur')]])
        : [[L('Does the comment exist?', 'Le commentaire existe-t-il\u00a0?'), YES], signed];
    k.$('[data-rows]').replaceChildren(...rows.map(r => { const tr = document.createElement('tr'); r.forEach((t, i) => { const c = document.createElement(i ? 'td' : 'th'); if (!i) c.scope = 'row'; c.textContent = t; tr.append(c); }); return tr; }));
    k.say(v.act === 'read' ? L(`Link ${v.id} opens. Anyone may read, signed in or not.`, `Le lien ${v.id} s’ouvre. Tout le monde peut lire, connecté ou non.`)
      : v.act === 'edit' ? (!known ? L(`Link ${v.id}: an error page. The ownership check runs before the sign-in check, and nobody is there to own anything.`, `Lien ${v.id}\u00a0: une page d’erreur. La vérification du propriétaire passe avant celle de la connexion, et sans connexion, personne ne possède rien.`)
        : mine ? L(`Link ${v.id} is yours, so the edit form opens.`, `Le lien ${v.id} est à vous, alors le formulaire s’ouvre.`) : L(`Link ${v.id} is ${other}’s. The server looks only among your links, finds nothing, and sends you back to the list.`, `Le lien ${v.id} est à ${other}. Le serveur ne cherche que parmi vos liens, ne trouve rien et vous renvoie à la liste.`))
        : !known ? L(`Comment ${v.id} stays: the server asks you to sign in first.`, `Le commentaire ${v.id} reste\u00a0: le serveur demande d’abord de se connecter.`)
          : mine ? L(`Comment ${v.id} is deleted. It was yours, but the server never checked.`, `Le commentaire ${v.id} est effacé. Il était à vous, mais le serveur n’a pas vérifié.`) : L(`Comment ${v.id} is deleted, and it was ${other}’s. Nobody asked whose it was: that is the hole.`, `Le commentaire ${v.id} est effacé, et il était à ${other}. Personne n’a demandé à qui il était\u00a0: voilà la faille.`));
  });
});
