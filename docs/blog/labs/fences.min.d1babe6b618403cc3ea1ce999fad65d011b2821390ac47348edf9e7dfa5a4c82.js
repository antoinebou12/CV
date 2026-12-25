mini("fences",e=>{const n=e.L,t="```",c="actdiag|blockdiag|bpmn|bytefield|c4plantuml|d2|dbml|ditaa|erd|excalidraw|graphviz|mermaid|nomnoml|nwdiag|packetdiag|pikchr|plantuml|rackdiag|seqdiag|structurizr|svgbob|symbolator|tikz|umlet|vega|vegalite|wavedrom|wireviz",r=n("Sure! Here is the diagram.","Bien sûr ! Voici le diagramme."),a=n("Signs in","Se connecte"),s={two:`${n("Sure! Here is the code, then the diagram.","Bien sûr ! Voici le code, puis le diagramme.")}
${t}python
login(user)
${t}
${t}mermaid
sequenceDiagram
  User->>App: ${a}
${t}`,cut:`${r}
${t}mermaid
sequenceDiagram
  User->>App: ${a}
  App-->>User:`,wrong:`${r}
${t}plantuml
@startuml
User -> App: ${a}
@enduml
${t}`,plain:n("You could draw the user on the left and the app on the right.","Vous pourriez dessiner la personne à gauche et l’application à droite.")},l=new RegExp(`${t}\\s*(${c})\\b([\\s\\S]*?)(?:${t}|$)`,"i"),d=new RegExp(`${t}(?:\\w*\\s*\\n)?([\\s\\S]*?)${t}`),o=e.$("textarea"),i=e.$("[data-pick]");o.value=s.two;const u=e.live(s=>{const o=s.raw,i=o.match(new RegExp(`${t}\\s*${s.type}\\b([\\s\\S]*?)(?:${t}|$)`,"i")),a=o.match(l),r=o.match(d),c=o.trim()?i?1:a?2:r?3:4:0,m=[null,i&&i[1],a&&a[2],r&&r[1],o][c]||"",f=r?r[1]:o,u=n("(nothing)","(rien)");e.$("[data-node]").textContent=m.trim()||u,e.$("[data-first]").textContent=f.trim()||u;const h=a?a[1].toLowerCase():"",p=i&&!i[0].endsWith(t);e.say([n("No text, so nothing is sent.","Aucun texte, donc rien n’est envoyé."),p?n(`Rule 1: a block labelled ${s.type}. Its closing marks are missing, and the node accepts that. The last line may still be cut in half.`,`Règle 1 : un bloc nommé ${s.type}. Sa fin manque, et le nœud l’accepte. La dernière ligne peut quand même être coupée.`):n(`Rule 1: a block labelled ${s.type}, the type of the node. The label is checked before the position.`,`Règle 1 : un bloc nommé ${s.type}, le type du nœud. Le nom est regardé avant la position.`),n(`Rule 2: nothing labelled ${s.type}, so the first diagram of any type is taken. It is ${h}, and the node will still ask for a ${s.type} drawing. Expect an error.`,`Règle 2 : rien ne porte le nom ${s.type}, alors le premier diagramme, peu importe son type, est pris. C’est du ${h}, et le nœud demandera quand même un dessin ${s.type}. Attendez-vous à une erreur.`),n("Rule 3: no block carries the name of a diagram, so the first block is taken, whatever it holds.","Règle 3 : aucun bloc ne porte le nom d’un diagramme, alors le premier est pris, quel que soit son contenu."),n("Rule 4: no block at all, so the whole text is sent. That is right for bare diagram code, and wrong for a sentence.","Règle 4 : aucun bloc, alors tout le texte est envoyé. C’est juste pour du code de diagramme seul, et faux pour une phrase.")][c])});i.addEventListener("input",()=>{i.value&&(o.value=s[i.value]),u()}),o.addEventListener("input",()=>{i.value=Object.keys(s).find(e=>s[e]===o.value)||""})})