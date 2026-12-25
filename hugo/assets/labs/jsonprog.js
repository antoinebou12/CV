// The programme of GraphQuon 2024 was one JSON file: read it, draw a table from it.
mini('jsonprog', k => {
  const L = k.L, area = k.$('textarea');
  const START = `[\n  { "time": "09:00 - 09:20", "name": "${L('Opening', 'Ouverture')}" },\n  { "time": "09:20 - 10:20", "name": "${L('First keynote', 'Première conférence')}" },\n  { "time": "10:20 - 10:40", "name": "${L('Coffee', 'Café')}" },\n  { "time": "10:40 - 12:00", "name": "${L('Student talks', 'Présentations étudiantes')}" }\n]`;
  area.value = START;
  const later = t => { const m = (+t.slice(0, 2) * 60 + +t.slice(3) + 10) % 1440; return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };
  const row = cells => { const tr = document.createElement('tr'); cells.forEach(t => { const td = document.createElement('td'); td.textContent = t; tr.append(td); }); return tr; };
  let moved = false;
  const go = k.live(v => {
    let list = null;
    try { list = JSON.parse(v.file); } catch { list = null; }
    const good = Array.isArray(list) && list.every(e => e && typeof e.time === 'string' && typeof e.name === 'string');
    k.$('[data-rows]').replaceChildren(...(good ? list.map(e => row([e.time, e.name])) : [row(['', L('nothing', 'rien')])]));
    k.say(!good ? L('One character out of place, and the whole programme is gone. That is the risk of a single file: check it before it goes online.', 'Un caractère de travers, et tout le programme disparaît. C’est le risque d’un fichier unique\u00a0: il faut le vérifier avant de le mettre en ligne.')
      : moved ? L(`${list.length} times changed in the file, and the page followed. The layout was never opened.`, `${list.length} heures changées dans le fichier, et la page a suivi. Personne n’a ouvert la mise en page.`)
        : L(`${list.length} lines in the file, ${list.length} rows on the page. Change a time or a name.`, `${list.length} lignes dans le fichier, ${list.length} rangées dans la page. Changez une heure ou un nom.`));
  });
  k.$('[data-late]').addEventListener('click', () => { area.value = area.value.replace(/\b\d\d:\d\d\b/g, later); moved = true; go(); });
  k.$('[data-comma]').addEventListener('click', () => { area.value = area.value.replace(/\},(?=\s*\{)/, '}'); go(); });
  k.$('[data-again]').addEventListener('click', () => { area.value = START; moved = false; go(); });
});
