mini("kroki",e=>{const c=e.$("[data-plot]"),r=e.$("textarea"),t=e.$("[data-pick]"),o=e.$("[data-url]"),n=e.$("[data-open]"),i={login:["plantuml",e.L(`actor User
User -> Page: Email and password
Page -> API: POST /login
API -> Database: Find the user
Database --> API: User and hash
API -> API: Compare the hash
API --> Page: Session token
Page -> API: GET /profile
Page --> User: Welcome page`,`actor Personne
Personne -> Page: Courriel et mot de passe
Page -> API: POST /login
API -> Base: Cherche la personne
Base --> API: Personne et empreinte
API -> API: Compare l'empreinte
API --> Page: Jeton de session
Page -> API: GET /profile
Page --> Personne: Page d'accueil`)],hello:["plantuml",e.L("Alice -> Bob: Hello","Alice -> Bob: Bonjour")],mermaid:["mermaid",e.L(`flowchart TD
  A[Order received] --> B{In stock?}
  B -->|yes| C[Ship today]
  B -->|no| D[Order more]
  D --> B`,`flowchart TD
  A[Commande reçue] --> B{En stock ?}
  B -->|oui| C[Expédier]
  B -->|non| D[Commander]
  D --> B`)],graphviz:["graphviz",e.L(`digraph {
  phone -> server
  server -> database
}`,`digraph {
  telephone -> serveur
  serveur -> base
}`)]},s=()=>{r.value=i[t.value][1]},l=async e=>new Uint8Array(await new Response(new Blob([e]).stream().pipeThrough(new CompressionStream("deflate"))).arrayBuffer()),d=e=>btoa(String.fromCharCode(...e)).replaceAll("+","-").replaceAll("/","_");if(!window.CompressionStream)return;let a=0;const u=t=>{const{s:n,w:s}=e.svg(c,t.length*54),o=Math.max(1,...t.map(e=>e[1]));t.forEach(([t,i,a,r],c)=>{const l=c*54;n.append(e.el("text",{x:0,y:l+16},t),e.el("text",{x:s,y:l+16,"text-anchor":"end",class:"mean-text"},`${e.num(i,0)} ${a}`)),n.append(e.el("rect",{x:0,y:l+24,width:Math.max(2,s*i/o),height:14,class:r}))})},h=async({code:s})=>{const b=++a,c=(new TextEncoder).encode(s),m=c.length?await l(c):new Uint8Array;if(b!==a)return;const r=d(m),j=i[t.value][0],p=`https://kroki.io/${j}/svg/`,g=t=>t<2?e.L("byte","octet"):e.L("bytes","octets");u([[e.L("Your text","Votre texte"),c.length,g(c.length),"fc"],[e.L("Compressed","Compressé"),m.length,g(m.length),"fa"],[e.L("In the link","Dans le lien"),r.length,e.L("characters","caractères"),"fb"]]);const v=document.createElement("b");v.textContent=p,o.replaceChildren(v,r),n.hidden=o.hidden=!r,r?n.href=p+r:n.removeAttribute("href");const f=r.length/c.length-1,h=e.pct(f<0?-f:f);e.say(r?f<-.005?e.L(`The link carries your diagram in ${h} less space than the text itself. Repeated words are stored once.`,`Le lien porte votre diagramme en prenant ${h} moins de place que le texte. Les mots répétés ne sont gardés qu’une fois.`):f>.005?e.L(`This text is too short to gain anything: in the link it takes ${h} more space. Add lines that look alike and watch it turn around.`,`Ce texte est trop court pour y gagner : dans le lien, il prend ${h} de plus. Ajoutez des lignes qui se ressemblent et regardez la tendance s’inverser.`):e.L("Compression saves exactly what the safe letters cost: the link is as long as the text.","La compression gagne juste ce que les caractères permis coûtent : le lien est aussi long que le texte."):e.L("Nothing to draw, so no link. The script also returns an empty text here.","Rien à dessiner, donc pas de lien. Le script renvoie lui aussi un texte vide."))};s();const m=e.live(h);t.addEventListener("change",()=>{s(),m()})})