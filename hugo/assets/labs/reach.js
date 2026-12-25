mini('reach', k => {
  const { L } = k, H = 252, plot = k.$('[data-plot]'), seen = k.$('[data-seen]');
  let trip = 0, send = () => {};
  // Returns the stops on the way, whether the request got there, and what to say about it.
  const route = ({ who, what, tunnel, hidden }) => {
    const admin = what === 'admin';
    if (who === 'home') return { stops: ['home', what], ok: true, text: L('Open. The request never leaves the house. With a local address, it works even with the tunnel down and no Internet.', 'C’est ouvert. La requête ne quitte pas la maison. Avec une adresse locale, elle fonctionne même sans tunnel et sans Internet.') };
    if (who === 'vpn') return { stops: ['you', 'gate', what], ok: true, text: admin && !hidden ? L('Open, and the VPN was not even needed. The same page also answers strangers.', 'C’est ouvert, et le VPN n’était même pas nécessaire. La même page répond aussi aux inconnus.')
      : L('Open. With the VPN on, a phone in a café is treated as if it were at home.', 'C’est ouvert. Avec le VPN, un téléphone au café est traité comme s’il était à la maison.') };
    if (admin && hidden) return { stops: ['you', 'front'], ok: false, text: who === 'away' ? L('Refused, even though it is me. The rented server has no road to this page, and it does not know who I am. Turn the VPN on.', 'Refusé, même si c’est moi. Le serveur loué n’a aucun chemin vers cette page, et il ne sait pas qui je suis. Activez le VPN.')
      : L('Refused. The rented server has no road to this page, so there is no password to guess.', 'Refusé. Le serveur loué n’a aucun chemin vers cette page, il n’y a donc aucun mot de passe à deviner.') };
    if (!tunnel) return { stops: ['you', 'front'], ok: false, text: L('The rented server answers with a 502 error. It is running, but it can no longer reach the house. The services at home are fine.', 'Le serveur loué répond par une erreur 502. Il fonctionne, mais il ne joint plus la maison. À la maison, les services vont bien.') };
    if (admin) return { stops: ['you', 'front', what], ok: true, bad: true, text: who === 'away' ? L('Open without the VPN. Convenient for me, and for anyone else who finds the address.', 'C’est ouvert sans VPN. Pratique pour moi, et pour quiconque trouve l’adresse.')
      : L('A stranger is looking at the login page. This was my mistake: only a password stands between them and the server.', 'Un inconnu regarde la page de connexion. C’était mon erreur\u00a0: il ne reste qu’un mot de passe entre lui et le serveur.') };
    return { stops: ['you', 'front', what], ok: true, text: L('Open. The visitor only ever met the rented server, and never learned the address of the house.', 'C’est ouvert. La personne n’a rencontré que le serveur loué, et n’a jamais appris l’adresse de la maison.') };
  };
  const watcher = who => (who === 'home' ? L('Nothing travels outside, so there is nothing to watch on the way.', 'Rien ne circule à l’extérieur, il n’y a donc rien à surveiller en chemin.')
    : who === 'vpn' ? L('Someone watching the café’s network sees an encrypted link to one address, and not which page I open.', 'Quelqu’un qui surveille le réseau du café voit un lien chiffré vers une adresse, mais pas quelle page j’ouvre.')
      : L('Someone watching the network on the way sees a visit to the rented server, and not what is on the page.', 'Quelqu’un qui surveille le réseau en chemin voit une visite au serveur loué, mais pas le contenu de la page.'));
  k.live(v => {
    const pic = k.svg(plot, H), svg = pic.s, w = pic.w, small = w < 520, edge = small ? w * .555 : w * .6, right = small ? w - 59 : w * .82;
    const at = { you: [small ? 36 : w * .1, 88], front: [small ? w * .375 : w * .36, 88], gate: [edge, 144], home: [edge + (small ? 26 : 60), 144], shared: [right, 88], admin: [right, 200] };
    const line = (stops, cls) => k.el('path', { d: stops.map((s, i) => `${i ? 'L' : 'M'}${at[s][0]} ${at[s][1]}`).join(''), class: cls });
    const r = route(v), here = v.who === 'home' ? 'home' : 'you';
    svg.append(k.el('rect', { x: edge, y: 12, width: w - edge - 2, height: H - 24, rx: 8, class: 'house' }), k.el('text', { x: edge + 10, y: 34 }, L('At home', 'À la maison')));
    if (here === 'you') svg.append(line(['you', 'front'], 'road'));
    svg.append(line(['front', 'shared'], v.tunnel ? 'road' : 'road cut'));
    if (!v.hidden) svg.append(line(['front', 'admin'], v.tunnel ? 'road' : 'road cut'));
    if (v.who === 'vpn') svg.append(k.el('text', { x: (at.you[0] + edge) / 2, y: 146, 'text-anchor': 'middle' }, 'VPN'));
    svg.append(line(r.stops, `road used${r.ok && !r.bad ? '' : ' bad'}`));
    const node = (id, text, y, cls = '') => svg.append(k.el('circle', { cx: at[id][0], cy: at[id][1], r: 12, class: `stop ${cls}` }), k.el('text', { x: at[id][0], y: at[id][1] + y, 'text-anchor': 'middle', class: 'mean-text' }, text));
    const goal = id => (r.ok && v.what === id ? (r.bad ? 'hit bad' : 'hit') : '');
    node('front', L('Rented server', 'Serveur loué'), -24, r.ok ? '' : 'hit bad');
    node('shared', L('Shared', 'Partagé'), -24, goal('shared')); node('admin', L('Administration', 'Administration'), 32, goal('admin'));
    node(here, v.who === 'stranger' ? L('Stranger', 'Inconnu') : L('Me', 'Moi'), here === 'home' ? 32 : -24, 'who');
    const dot = k.el('circle', { r: 7, class: `parcel${r.ok && !r.bad ? '' : ' bad'}` });
    svg.append(dot);
    const pts = r.stops.map(s => at[s]), legs = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])), total = legs.reduce((a, b) => a + b, 0);
    const place = f => {
      let d = f * total, i = 0;
      while (i < legs.length - 1 && d > legs[i]) d -= legs[i++];
      const u = Math.min(1, d / legs[i]);
      dot.setAttribute('cx', pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u); dot.setAttribute('cy', pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u);
    };
    send = () => {
      cancelAnimationFrame(trip);
      if (k.still.matches) { place(1); return; }
      let start = 0;
      const step = t => { start ||= t; const f = Math.min(1, (t - start) / 1100); place(f); if (f < 1) trip = requestAnimationFrame(step); };
      place(0); trip = requestAnimationFrame(step);
    };
    send();
    k.say(r.text); seen.textContent = watcher(v.who);
  });
  k.$('[data-again]').addEventListener('click', () => send());
});
