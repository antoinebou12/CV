// AddProperty in C4-PlantUML waits for the next element, as in architecture.plantuml.
mini('nextbox', k => {
  const L = k.L, MOVE = 'AddProperty("Storage Capacity", "10GB")';
  const CODE = [['node', 'Deployment_Node(azure, "Azure") {', 'Azure'], ['node', '  Container(blob, "Blob Storage")', 'Blob Storage'], ['text', '}'],
    ['prop', 'AddProperty("Disk", "20GB")', 'Disk', '20GB'], ['node', 'Deployment_Node(vps, "OVH VPS") {', 'OVH VPS'], ['node', '  Container(teleport, "Teleport")', 'Teleport'], ['text', '}']];
  const AT = [0, 1, 2, 5, 7];
  k.live(v => {
    const lines = [...CODE], boxes = [];
    lines.splice(AT[v.pos], 0, ['prop', MOVE, 'Storage Capacity', '10GB']);
    let wait = [];
    for (const l of lines) { if (l[0] === 'prop') wait.push([l[2], l[3]]); if (l[0] === 'node') { boxes.push([l[2], wait]); wait = []; } }
    k.$('[data-posout]').textContent = L(`${v.pos + 1} of 5`, `${v.pos + 1} sur 5`);
    k.$('[data-code]').replaceChildren(...lines.map(l => { const s = document.createElement(l[1] === MOVE ? 'mark' : 'span'); s.textContent = l[1]; return s; }));
    k.$('[data-boxes]').replaceChildren(...boxes.map(b => {
      const li = document.createElement('li'), name = document.createElement('strong');
      name.textContent = b[0]; li.append(name);
      if (b[1].some(p => p[0] === 'Storage Capacity')) li.className = 'has';
      for (const p of b[1]) { const s = document.createElement('span'); s.textContent = `${p[0]}: ${p[1]}`; li.append(s); }
      return li;
    }));
    k.say([L('Azure gets the figure. That is the box the author meant to describe, and the repair on this page.', 'Azure reçoit le chiffre. C’est la boîte que l’auteur voulait décrire, et la réparation proposée sur cette page.'),
      L('Blob Storage gets it. That is also fair: the line sits just before the storage box.', 'Blob Storage le reçoit. C’est juste aussi\u00a0: la ligne est juste avant la boîte de stockage.'),
      L('The line looks as if it belongs to Azure, but the next element is the rented server. OVH VPS now claims ten gigabytes that are not its own. This is the file as it was written.', 'La ligne semble appartenir à Azure, mais le prochain élément est le serveur loué. OVH VPS annonce dix gigaoctets qui ne sont pas à lui. C’est le fichier tel qu’il a été écrit.'),
      L('Inside the server’s braces, the figure still skips the server. Teleport gets it.', 'Même entre les accolades du serveur, le chiffre saute le serveur. Teleport le reçoit.'),
      L('Nothing follows in this excerpt, so no box shows it and no error appears.', 'Rien ne suit dans cet extrait\u00a0: aucune boîte ne le montre, et aucune erreur n’apparaît.')][v.pos]);
  });
});
