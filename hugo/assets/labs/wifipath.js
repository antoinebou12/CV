// Which step of a home network went silent: the first one on the way to the internet is the suspect.
mini('wifipath', k => {
  const plot = k.$('[data-plot]');
  const reason = ({ main, second, modem, net }) => {
    if (!main && !modem && !net && !second) return k.L('Suspect the main box, or this computer’s own Wi-Fi. Everything passes through the main box, so the rest looks dead too. Check whether a phone lost it at the same moment.', 'Soupçonnez le boîtier principal, ou le Wi-Fi de cet ordinateur. Tout passe par le boîtier principal, alors le reste semble mort aussi. Vérifiez si un téléphone l’a perdu au même moment.');
    if (!main) return k.L('Something behind the main box still answers, so it is passing traffic. It may just be ignoring the ping.', 'Quelque chose répond encore derrière le boîtier principal, donc il laisse passer le trafic. Il ignore peut-être seulement le ping.');
    if (!modem && !net) return k.L('Suspect the modem, or the cable between it and the main box.', 'Soupçonnez le modem, ou le câble qui le relie au boîtier principal.');
    if (!net) return k.L('The modem answers, so suspect the line or your provider.', 'Le modem répond, alors soupçonnez la ligne ou votre fournisseur.');
    if (!modem) return k.L('The internet still answers, so the modem works. Some modems never answer a ping.', 'Internet répond encore, donc le modem fonctionne. Certains modems ne répondent jamais au ping.');
    return '';
  };
  k.live(v => {
    const { s, w } = k.svg(plot, 180), x = i => 34 + (w - 68) * i / 3, y = 46;
    const nodes = [['PC', x(0), y, true], [k.L('Main box', 'Principal'), x(1), y, v.main], ['Modem', x(2), y, v.modem], ['Internet', x(3), y, v.net], [k.L('Second box', 'Deuxième'), x(1), 126, v.second]];
    for (const [a, b] of [[0, 1], [1, 2], [2, 3], [1, 4]]) s.append(k.el('line', { x1: nodes[a][1], y1: nodes[a][2], x2: nodes[b][1], y2: nodes[b][2], class: nodes[b][3] ? 'wire' : 'wire cut' }));
    for (const [name, cx, cy, ok] of nodes) {
      s.append(k.el('circle', { cx, cy, r: 14, class: ok ? '' : 'silent' }));
      s.append(k.el('path', { d: ok ? `M${cx - 6} ${cy}l4 5 8-9` : `M${cx - 5} ${cy - 5}l10 10m0-10l-10 10`, class: ok ? 'mark' : 'mark silent' }));
      s.append(k.el('text', { x: cx, y: cy === y ? cy - 26 : cy + 34, 'text-anchor': 'middle' }, name));
    }
    let text = reason(v);
    if (v.main && !v.second) text += ` ${k.L('Suspect the second box, or its link to the main one.', 'Soupçonnez le deuxième boîtier, ou son lien avec le principal.')}`;
    k.say(text.trim() || k.L('Everything answers. If it still feels slow, measure the speed, then the delay during a big download.', 'Tout répond. Si ça reste lent, mesurez la vitesse, puis le délai pendant un gros téléchargement.'));
  });
});
