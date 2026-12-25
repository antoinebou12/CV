// The upload checks of Maestro: size, then first bytes, then a random name with the ending of the original one.
mini('filesign', k => {
  const L = k.L, KIND = { png: ['89 50 4E 47', 'image/png', 1], pdf: ['25 50 44 46', 'application/pdf', 1], jpg: ['FF D8 FF', 'image/jpeg', 1], zip: ['50 4B 03 04', 'application/zip', 0], gif: ['47 49 46 38', 'image/gif', 0] };
  k.live(v => {
    const f = KIND[v.kind], big = v.size > 10, base = v.name.split(/[\\/]/).pop(), dot = base.lastIndexOf('.'), ext = dot < 0 ? null : base.slice(dot + 1), saved = `k7Rm2QxA.${ext}`;
    const fits = ext !== null && (ext.toLowerCase() === v.kind || (v.kind === 'jpg' && ext.toLowerCase() === 'jpeg'));
    k.$('[data-sizeout]').textContent = L(`${v.size} MB`, `${v.size}\u00a0Mo`);
    const rows = [[L('Size', 'Taille'), big ? L('Over 10 MB: refused', 'Plus de 10\u00a0Mo\u00a0: refusé') : L('Fine', 'Correcte')]];
    if (!big) rows.push([L('First bytes', 'Premiers octets'), `${f[0]}, ${f[1]}${f[2] ? '' : L(': refused', '\u00a0: refusé')}`]);
    if (!big && f[2]) rows.push([L('Saved as', 'Enregistré sous'), saved]);
    k.$('[data-rows]').replaceChildren(...rows.map(r => { const tr = document.createElement('tr'); r.forEach((t, i) => { const c = document.createElement(i ? 'td' : 'th'); if (!i) c.scope = 'row'; c.textContent = t; tr.append(c); }); return tr; }));
    k.say(big ? L('Refused at the first check. Nobody even looks at the content.', 'Refusé à la première vérification. Personne ne regarde même le contenu.')
      : !f[2] ? L(`Refused. The name "${v.name}" was never read: the first bytes gave the file away.`, `Refusé. Le nom «\u00a0${v.name}\u00a0» n’a jamais été lu\u00a0: les premiers octets ont trahi le fichier.`)
        : ext === null ? L('Accepted, but the name has no ending. The code glues "." to nothing, and the file is saved as ".null".', 'Accepté, mais le nom n’a pas d’extension. Le code colle «\u00a0.\u00a0» à rien, et le fichier est enregistré avec «\u00a0.null\u00a0».')
          : fits ? L('Accepted. The content and the name agree.', 'Accepté. Le contenu et le nom sont d’accord.')
            : L(`Accepted, because the content is allowed. But the wrong ending is kept, so the next program receives ${v.kind.toUpperCase()} data called ".${ext}".`, `Accepté, car le contenu est permis. Mais la mauvaise extension est gardée\u00a0: le programme suivant reçoit des données ${v.kind.toUpperCase()} nommées «\u00a0.${ext}\u00a0».`));
  });
});
