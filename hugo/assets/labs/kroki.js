// The same steps as encode_for_kroki() and kroki_url() in uml-skill's scripts/kroki_url.py: zlib, then URL-safe base64.
mini('kroki', k => {
  const plot = k.$('[data-plot]'), area = k.$('textarea'), pick = k.$('[data-pick]'), url = k.$('[data-url]'), open = k.$('[data-open]');
  const T = {
    login: ['plantuml', k.L(
      'actor User\nUser -> Page: Email and password\nPage -> API: POST /login\nAPI -> Database: Find the user\nDatabase --> API: User and hash\nAPI -> API: Compare the hash\nAPI --> Page: Session token\nPage -> API: GET /profile\nPage --> User: Welcome page',
      'actor Personne\nPersonne -> Page: Courriel et mot de passe\nPage -> API: POST /login\nAPI -> Base: Cherche la personne\nBase --> API: Personne et empreinte\nAPI -> API: Compare l\'empreinte\nAPI --> Page: Jeton de session\nPage -> API: GET /profile\nPage --> Personne: Page d\'accueil')],
    hello: ['plantuml', k.L('Alice -> Bob: Hello', 'Alice -> Bob: Bonjour')],
    mermaid: ['mermaid', k.L('flowchart TD\n  A[Order received] --> B{In stock?}\n  B -->|yes| C[Ship today]\n  B -->|no| D[Order more]\n  D --> B', 'flowchart TD\n  A[Commande reçue] --> B{En stock ?}\n  B -->|oui| C[Expédier]\n  B -->|non| D[Commander]\n  D --> B')],
    graphviz: ['graphviz', k.L('digraph {\n  phone -> server\n  server -> database\n}', 'digraph {\n  telephone -> serveur\n  serveur -> base\n}')],
  };
  // 300 invented boxes: more than Kroki's own limit for one address.
  const names = k.L(['Order', 'Payment', 'Invoice', 'Stock', 'Parcel', 'Account', 'Message', 'Search', 'Report', 'Basket', 'Coupon', 'Review'], ['Commande', 'Paiement', 'Facture', 'Stock', 'Colis', 'Compte', 'Message', 'Recherche', 'Rapport', 'Panier', 'Rabais', 'Avis']);
  const verbs = k.L(['Check', 'Create', 'Send', 'Save', 'Close', 'Update', 'Print', 'Archive'], ['Vérifier', 'Créer', 'Envoyer', 'Garder', 'Fermer', 'Modifier', 'Imprimer', 'Archiver']);
  const next = k.random(4), any = n => Math.floor(next() * n);
  T.huge = ['mermaid', ['flowchart TB', ...Array.from({ length: 300 }, (_, i) => `  n${i}[${verbs[any(8)]} ${names[any(12)]} ${any(900) + 100}]`), ...Array.from({ length: 299 }, (_, i) => `  n${any(i + 1)} -->|${verbs[any(8)]}| n${i + 1}`)].join('\n')];
  const LIMIT = 4096;
  const load = () => { area.value = T[pick.value][1]; };
  const deflate = async bytes => new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer());
  const base64url = bytes => btoa(String.fromCharCode(...bytes)).replaceAll('+', '-').replaceAll('/', '_');
  if (!window.CompressionStream) return;
  let turn = 0;
  const bars = rows => {
    const { s, w } = k.svg(plot, rows.length * 54), max = Math.max(1, ...rows.map(r => r[1]));
    rows.forEach(([name, n, unit, c], i) => {
      const y = i * 54;
      s.append(k.el('text', { x: 0, y: y + 16 }, name), k.el('text', { x: w, y: y + 16, 'text-anchor': 'end', class: 'mean-text' }, `${k.num(n, 0)} ${unit}`));
      s.append(k.el('rect', { x: 0, y: y + 24, width: Math.max(2, w * n / max), height: 14, class: c }));
    });
  };
  const draw = async ({ code }) => {
    const mine = ++turn, raw = new TextEncoder().encode(code), small = raw.length ? await deflate(raw) : new Uint8Array();
    if (mine !== turn) return; // a newer text is already being compressed
    const text = base64url(small), type = T[pick.value][0], head = `https://kroki.io/${type}/svg/`;
    const oct = n => (n < 2 ? k.L('byte', 'octet') : k.L('bytes', 'octets'));
    bars([[k.L('Your text', 'Votre texte'), raw.length, oct(raw.length), 'fc'], [k.L('Compressed', 'Compressé'), small.length, oct(small.length), 'fa'], [k.L('In the link', 'Dans le lien'), text.length, k.L('characters', 'caractères'), 'fb']]);
    const b = document.createElement('b'); b.textContent = head; url.replaceChildren(b, text);
    const path = `/${type}/svg/${text}`.length, tooLong = path > LIMIT;
    url.hidden = !text; open.hidden = !text || tooLong; if (text && !tooLong) open.href = head + text; else open.removeAttribute('href');
    const change = text.length / raw.length - 1, by = k.pct(Math.abs(change));
    k.say(!text ? k.L('Nothing to draw, so no link. The script also returns an empty text here.', 'Rien à dessiner, donc pas de lien. Le script renvoie lui aussi un texte vide.')
      : tooLong ? k.L(`This link is ${k.num(path, 0)} characters long and kroki.io stops at ${k.num(LIMIT, 0)}. It would answer with an error instead of a picture.`, `Ce lien fait ${k.num(path, 0)} caractères, et kroki.io s’arrête à ${k.num(LIMIT, 0)}. Il répondrait par une erreur au lieu d’une image.`)
      : change < -.005 ? k.L(`The link carries your diagram in ${by} less space than the text itself. Repeated words are stored once.`, `Le lien porte votre diagramme en prenant ${by} moins de place que le texte. Les mots répétés ne sont gardés qu’une fois.`)
        : change > .005 ? k.L(`This text is too short to gain anything: in the link it takes ${by} more space. Add lines that look alike and watch it turn around.`, `Ce texte est trop court pour y gagner : dans le lien, il prend ${by} de plus. Ajoutez des lignes qui se ressemblent et regardez la tendance s’inverser.`)
          : k.L('Compression saves exactly what the safe letters cost: the link is as long as the text.', 'La compression gagne juste ce que les caractères permis coûtent : le lien est aussi long que le texte.'));
  };
  load();
  const go = k.live(draw);
  pick.addEventListener('change', () => { load(); go(); });
});
