// Memory of the machines and guests in architecture.plantuml, once each property is given to the next box.
mini('failover', k => {
  const L = k.L;
  const HOSTS = [
    { name: 'Proxmox', gb: 24, guests: [['Ubuntu Server', 4], ['Talos OS', 4], ['Minecraft', 8], [L('Home Assistant (second copy)', 'Home Assistant (deuxième copie)'), 4], ['Caddy', 2]] },
    { name: 'QNAP', gb: 8, guests: [['MediaManager', 4]] },
    { name: 'XCP-ng', gb: 4, guests: [['OpenVPN', 4], ['Home Assistant', 4]] },
  ];
  const fits = (h, gb) => !h.off && h.free + 1e-9 >= gb;
  const put = (h, name, gb, moved) => { h.free -= gb; h.has.push([name, moved]); };
  const node = (tag, cls, text = '') => { const e = document.createElement(tag); e.className = cls; e.textContent = text; return e; };
  k.live(v => {
    const use = v.use / 100, lost = [], on = HOSTS.map((h, i) => ({ ...h, off: String(i) === v.off, free: h.gb, has: [] }));
    for (const h of on) for (const [name, gb] of h.guests) { if (fits(h, gb * use)) put(h, name, gb * use, false); else lost.push([name, gb * use]); }
    const out = lost.sort((a, b) => b[1] - a[1]).filter(([name, gb]) => {
      const h = on.filter(x => fits(x, gb)).sort((a, b) => b.free - a.free)[0];
      if (h) put(h, name, gb, true);
      return !h;
    });
    k.$('[data-useout]').textContent = k.pct(use);
    k.$('[data-hosts]').replaceChildren(...on.map(h => {
      const li = node('li', h.off ? 'off' : ''), used = h.gb - h.free, bar = node('span', 'fo-bar'), fill = node('i', ''), list = node('span', 'fo-list');
      bar.style.width = `${h.gb / 24 * 100}%`;
      fill.style.width = `${used / h.gb * 100}%`;
      bar.append(fill);
      h.has.forEach(([name, moved], i) => list.append(i ? ', ' : '', node(moved ? 'b' : 'span', '', moved ? L(`${name}, moved here`, `${name}, déménagé ici`) : name)));
      li.append(node('strong', '', h.name), node('span', '', h.off ? L('out of order', 'en panne') : L(`${k.num(used, 1)} of ${h.gb} GB`, `${k.num(used, 1)} sur ${h.gb} Go`)), bar, list);
      return li;
    }));
    const names = out.map(o => o[0]).join(', '), n = out.length, moved = on.flatMap(h => h.has).filter(g => g[1]).length;
    k.say(n ? L(`${n} ${n > 1 ? 'guests have' : 'guest has'} nowhere to go: ${names}.`, `${n} ${n > 1 ? 'invités n’ont' : 'invité n’a'} nulle part où aller\u00a0: ${names}.`)
      : moved ? L(`Everything fits, after moving ${moved} ${moved > 1 ? 'guests' : 'guest'}.`, `Tout entre, après ${moved} ${moved > 1 ? 'déménagements' : 'déménagement'}.`)
        : L('Everything fits, and nobody has to move.', 'Tout entre, et personne ne déménage.'));
  });
});
