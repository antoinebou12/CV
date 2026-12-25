// Caddy's behaviour: redirects from modules/caddyhttp/autohttps.go (catch-all included), 502 from reverseproxy.go.
mini('proxy', k => {
  const { L } = k, input = k.$('[data-in="url"]'), list = k.$('[data-steps]');
  const RULES = { 'example.com': 'blog', 'notes.example.com': 'notes', 'hello.example.com': '' };
  const trip = ({ url, notes, caddy }) => {
    const steps = [], add = (state, name, text) => steps.push({ state, name, text }), end = say => ({ steps, say });
    let u;
    try { u = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(url.trim()) ? url.trim() : `https://${url.trim()}`); } catch { u = null; }
    if (!u || !/^https?:$/.test(u.protocol)) return end(L('That is not a web address. Try notes.example.com.', 'Ce n’est pas une adresse web. Essayez notes.example.com.'));
    const host = u.hostname, tls = u.protocol === 'https:', port = +u.port || (tls ? 443 : 80), name = L('Name', 'Nom');
    if (!host.includes('.')) {
      add('fail', name, L(`The internet’s phone book has no “${host}”.`, `L’annuaire d’Internet ne connaît pas «\u00a0${host}\u00a0».`));
      return end(host === 'notes' || host === 'blog'
        ? L(`Only Caddy knows the name ${host}: the containers share a private network. From the street, the front desk is the only way in.`, `Seul Caddy connaît le nom ${host}\u00a0: les conteneurs partagent un réseau privé. Depuis la rue, le comptoir est la seule entrée.`)
        : L('A public site needs a full name, such as notes.example.com.', 'Un site public a besoin d’un nom complet, comme notes.example.com.'));
    }
    if (host !== 'example.com' && !host.endsWith('.example.com')) {
      add('fail', name, L(`${host} leads somewhere else.`, `${host} mène ailleurs.`));
      return end(L('This visit never reaches my server. The phone book sends it to somebody else’s, or nowhere.', 'Cette visite n’arrive jamais à mon serveur. L’annuaire l’envoie à celui de quelqu’un d’autre, ou nulle part.'));
    }
    add('ok', name, L(`${host} leads to the server.`, `${host} mène au serveur.`));
    if (port !== 80 && port !== 443) {
      add('fail', 'Port', L(`Nothing listens on ${port}.`, `Rien n’écoute sur le ${port}.`));
      return end(L(`Right building, wrong door. An app may well use port ${port} inside, but it was never opened to the street.`, `Le bon immeuble, la mauvaise porte. Une application utilise peut-être le port ${port} à l’intérieur, mais il n’a jamais été ouvert sur la rue.`));
    }
    if (!caddy) {
      add('fail', 'Port', L(`Nobody is at the desk on ${port}.`, `Personne au comptoir sur le ${port}.`));
      return end(L('Caddy is stopped, so every site is unreachable at once, even the ones that work. That is the price of a single front desk.', 'Caddy est arrêté\u00a0: tous les sites sont injoignables d’un coup, même ceux qui fonctionnent. C’est le prix d’un comptoir unique.'));
    }
    add('ok', 'Port', L(`Caddy answers on ${port}.`, `Caddy répond sur le ${port}.`));
    const lock = L('Encryption', 'Chiffrement'), rule = L('Rule', 'Règle');
    if (tls !== (port === 443)) {
      add('fail', lock, tls ? L('Port 80 does not speak HTTPS.', 'Le port 80 ne parle pas HTTPS.') : L('Port 443 only speaks HTTPS. Status 400.', 'Le port 443 ne parle que HTTPS. Code 400.'));
      return end(L('The scheme and the port contradict each other. Remove the port and let the browser choose it.', 'Le protocole et le port se contredisent. Enlevez le port et laissez le navigateur le choisir.'));
    }
    if (!tls) add('turn', 'HTTP', L(`Status 308: come back over HTTPS.`, `Code 308\u00a0: revenez en HTTPS.`));
    if (!(host in RULES)) {
      add('fail', lock, L('No certificate for this name.', 'Aucun certificat pour ce nom.'));
      return end(tls ? L(`The name reaches the server, but no rule mentions it, so Caddy has no certificate to show. The browser reports a connection error, and there is no “page not found” to read.`, `Le nom arrive au serveur, mais aucune règle n’en parle\u00a0: Caddy n’a pas de certificat à montrer. Le navigateur affiche une erreur de connexion, sans même une page «\u00a0introuvable\u00a0».`)
        : L('Caddy sends every plain visit to HTTPS before asking whether it knows the name. The refusal comes on the second try.', 'Caddy renvoie toute visite non chiffrée vers HTTPS avant de se demander s’il connaît le nom. Le refus arrive au deuxième essai.'));
    }
    const app = RULES[host];
    add('ok', lock, L(`Certificate for ${host}.`, `Certificat de ${host}.`));
    add('ok', rule, app ? L(`The block named ${host}, so on to ${app}.`, `Le bloc nommé ${host}\u00a0: direction ${app}.`) : L(`The block named ${host}. Caddy answers by itself.`, `Le bloc nommé ${host}. Caddy répond lui-même.`));
    if (app === 'notes' && !notes) {
      add('fail', L('Answer', 'Réponse'), L('Status 502, from Caddy.', 'Code 502, de la part de Caddy.'));
      return { ...end(L('The desk answered, the app did not. A check that is happy with any response would call this healthy. The other sites have noticed nothing.', 'Le comptoir a répondu, pas l’application. Un contrôle satisfait de n’importe quelle réponse la dirait en santé. Les autres sites n’ont rien remarqué.')), host };
    }
    add('ok', L('Answer', 'Réponse'), L('Status 200, the page.', 'Code 200, la page.'));
    return { ...end(!tls ? L('Two trips instead of one: the first only says to come back over HTTPS. I wrote no rule for that, Caddy does it alone.', 'Deux trajets au lieu d’un\u00a0: le premier dit seulement de revenir par HTTPS. Je n’ai écrit aucune règle pour ça, Caddy le fait seul.')
      : !app ? L('Nobody stands behind this one. The desk itself hands over the page, whether the apps are running or not.', 'Il n’y a personne derrière celui-ci. Le comptoir remet lui-même la page, que les applications soient en marche ou non.')
        : L(`Same server, same port as the others. Only the name you asked for led to ${app}.`, `Même serveur, même port que les autres. Seul le nom demandé a mené à ${app}.`)), host };
  };
  const draw = k.live(v => {
    const went = trip(v);
    list.replaceChildren(...went.steps.map(s => {
      const li = document.createElement('li'), b = document.createElement('b'), t = document.createElement('span');
      li.className = s.state; b.textContent = s.name; t.textContent = s.text;
      li.append(b, t);
      return li;
    }));
    k.$$('[data-rule]').forEach(r => r.classList.toggle('on', r.dataset.rule === went.host));
    k.say(went.say);
  });
  k.$$('[data-try]').forEach(b => b.addEventListener('click', () => { input.value = b.dataset.try; draw(); }));
});
