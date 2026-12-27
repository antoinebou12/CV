mini("kroki",e=>{const u=e.$("[data-plot]"),p=e.$("textarea"),n=e.$("[data-pick]"),r=e.$("[data-url]"),s=e.$("[data-open]"),o={login:["plantuml",e.L(`actor User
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
}`)]},h=e.L(["Order","Payment","Invoice","Stock","Parcel","Account","Message","Search","Report","Basket","Coupon","Review"],["Commande","Paiement","Facture","Stock","Colis","Compte","Message","Recherche","Rapport","Panier","Rabais","Avis"]),l=e.L(["Check","Create","Send","Save","Close","Update","Print","Archive"],["Vérifier","Créer","Envoyer","Garder","Fermer","Modifier","Imprimer","Archiver"]),d=e.random(4),t=e=>Math.floor(d()*e);o.huge=["mermaid",["flowchart TB",...Array.from({length:300},(e,n)=>`  n${n}[${l[t(8)]} ${h[t(12)]} ${t(900)+100}]`),...Array.from({length:299},(e,n)=>`  n${t(n+1)} -->|${l[t(8)]}| n${n+1}`)].join(`
`)];const i=4096,c=()=>{p.value=o[n.value][1]},m=async e=>new Uint8Array(await new Response(new Blob([e]).stream().pipeThrough(new CompressionStream("deflate"))).arrayBuffer()),f=e=>btoa(String.fromCharCode(...e)).replaceAll("+","-").replaceAll("/","_");if(!window.CompressionStream)return;let a=0;const g=t=>{const{s:n,w:s}=e.svg(u,t.length*54),o=Math.max(1,...t.map(e=>e[1]));t.forEach(([t,i,a,r],c)=>{const l=c*54;n.append(e.el("text",{x:0,y:l+16},t),e.el("text",{x:s,y:l+16,"text-anchor":"end",class:"mean-text"},`${e.num(i,0)} ${a}`)),n.append(e.el("rect",{x:0,y:l+24,width:Math.max(2,s*i/o),height:14,class:r}))})},v=async({code:t})=>{const w=++a,l=(new TextEncoder).encode(t),u=l.length?await m(l):new Uint8Array;if(w!==a)return;const c=f(u),b=o[n.value][0],j=`https://kroki.io/${b}/svg/`,y=t=>t<2?e.L("byte","octet"):e.L("bytes","octets");g([[e.L("Your text","Votre texte"),l.length,y(l.length),"fc"],[e.L("Compressed","Compressé"),u.length,y(u.length),"fa"],[e.L("In the link","Dans le lien"),c.length,e.L("characters","caractères"),"fb"]]);const _=document.createElement("b");_.textContent=j,r.replaceChildren(_,c);const h=`/${b}/svg/${c}`.length,p=h>i;r.hidden=!c,s.hidden=!c||p,c&&!p?s.href=j+c:s.removeAttribute("href");const v=c.length/l.length-1,d=e.pct(v<0?-v:v);e.say(c?p?e.L(`This link is ${e.num(h,0)} characters long and kroki.io stops at ${e.num(i,0)}. It would answer with an error instead of a picture.`,`Ce lien fait ${e.num(h,0)} caractères, et kroki.io s’arrête à ${e.num(i,0)}. Il répondrait par une erreur au lieu d’une image.`):v<-.005?e.L(`The link carries your diagram in ${d} less space than the text itself. Repeated words are stored once.`,`Le lien porte votre diagramme en prenant ${d} moins de place que le texte. Les mots répétés ne sont gardés qu’une fois.`):v>.005?e.L(`This text is too short to gain anything: in the link it takes ${d} more space. Add lines that look alike and watch it turn around.`,`Ce texte est trop court pour y gagner : dans le lien, il prend ${d} de plus. Ajoutez des lignes qui se ressemblent et regardez la tendance s’inverser.`):e.L("Compression saves exactly what the safe letters cost: the link is as long as the text.","La compression gagne juste ce que les caractères permis coûtent : le lien est aussi long que le texte."):e.L("Nothing to draw, so no link. The script also returns an empty text here.","Rien à dessiner, donc pas de lien. Le script renvoie lui aussi un texte vide."))};c();const b=e.live(v);n.addEventListener("change",()=>{c(),b()})})