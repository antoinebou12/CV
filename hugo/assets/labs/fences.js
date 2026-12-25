// _extract_diagram_block from nodes/uml_diagram.py of ComfyUI-UML.
mini('fences', k => {
  const L = k.L, F = '```', TYPES = 'actdiag|blockdiag|bpmn|bytefield|c4plantuml|d2|dbml|ditaa|erd|excalidraw|graphviz|mermaid|nomnoml|nwdiag|packetdiag|pikchr|plantuml|rackdiag|seqdiag|structurizr|svgbob|symbolator|tikz|umlet|vega|vegalite|wavedrom|wireviz';
  const hi = L('Sure! Here is the diagram.', 'Bien sûr\u00a0! Voici le diagramme.'), signs = L('Signs in', 'Se connecte');
  const TEXTS = {
    two: `${L('Sure! Here is the code, then the diagram.', 'Bien sûr\u00a0! Voici le code, puis le diagramme.')}\n${F}python\nlogin(user)\n${F}\n${F}mermaid\nsequenceDiagram\n  User->>App: ${signs}\n${F}`,
    cut: `${hi}\n${F}mermaid\nsequenceDiagram\n  User->>App: ${signs}\n  App-->>User:`,
    wrong: `${hi}\n${F}plantuml\n@startuml\nUser -> App: ${signs}\n@enduml\n${F}`,
    plain: L('You could draw the user on the left and the app on the right.', 'Vous pourriez dessiner la personne à gauche et l’application à droite.'),
  };
  const any = new RegExp(`${F}\\s*(${TYPES})\\b([\\s\\S]*?)(?:${F}|$)`, 'i'), generic = new RegExp(`${F}(?:\\w*\\s*\\n)?([\\s\\S]*?)${F}`);
  const box = k.$('textarea'), pick = k.$('[data-pick]');
  box.value = TEXTS.two;
  const go = k.live(v => {
    const raw = v.raw, own = raw.match(new RegExp(`${F}\\s*${v.type}\\b([\\s\\S]*?)(?:${F}|$)`, 'i')), other = raw.match(any), block = raw.match(generic);
    const rule = !raw.trim() ? 0 : own ? 1 : other ? 2 : block ? 3 : 4, sent = [null, own && own[1], other && other[2], block && block[1], raw][rule] || '';
    const first = block ? block[1] : raw, none = L('(nothing)', '(rien)');
    k.$('[data-node]').textContent = sent.trim() || none; k.$('[data-first]').textContent = first.trim() || none;
    const label = other ? other[1].toLowerCase() : '', open = own && !own[0].endsWith(F);
    k.say([L('No text, so nothing is sent.', 'Aucun texte, donc rien n’est envoyé.'),
      open ? L(`Rule 1: a block labelled ${v.type}. Its closing marks are missing, and the node accepts that. The last line may still be cut in half.`, `Règle 1\u00a0: un bloc nommé ${v.type}. Sa fin manque, et le nœud l’accepte. La dernière ligne peut quand même être coupée.`)
        : L(`Rule 1: a block labelled ${v.type}, the type of the node. The label is checked before the position.`, `Règle 1\u00a0: un bloc nommé ${v.type}, le type du nœud. Le nom est regardé avant la position.`),
      L(`Rule 2: nothing labelled ${v.type}, so the first diagram of any type is taken. It is ${label}, and the node will still ask for a ${v.type} drawing. Expect an error.`, `Règle 2\u00a0: rien ne porte le nom ${v.type}, alors le premier diagramme, peu importe son type, est pris. C’est du ${label}, et le nœud demandera quand même un dessin ${v.type}. Attendez-vous à une erreur.`),
      L('Rule 3: no block carries the name of a diagram, so the first block is taken, whatever it holds.', 'Règle 3\u00a0: aucun bloc ne porte le nom d’un diagramme, alors le premier est pris, quel que soit son contenu.'),
      L('Rule 4: no block at all, so the whole text is sent. That is right for bare diagram code, and wrong for a sentence.', 'Règle 4\u00a0: aucun bloc, alors tout le texte est envoyé. C’est juste pour du code de diagramme seul, et faux pour une phrase.')][rule]);
  });
  pick.addEventListener('input', () => { if (pick.value) box.value = TEXTS[pick.value]; go(); });
  box.addEventListener('input', () => { pick.value = Object.keys(TEXTS).find(n => TEXTS[n] === box.value) || ''; });
});
