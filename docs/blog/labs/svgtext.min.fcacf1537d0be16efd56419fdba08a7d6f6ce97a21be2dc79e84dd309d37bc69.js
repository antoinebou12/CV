mini("svgtext",e=>{const m=e.$("textarea"),l=e.$("[data-pick]"),o=e.$("[data-img]"),u=e.$("[data-none]"),t=1e4,s="http://www.w3.org/2000/svg",a=e=>new Set(e.split(" ")),h=a("clip-path clip-rule color color-interpolation color-interpolation-filters color-rendering display fill fill-opacity fill-rule filter flood-color flood-opacity id lighting-color marker-end marker-mid marker-start mask opacity paint-order stop-color stop-opacity stroke stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width transform"),i=Object.fromEntries(`
    svg: height preserveAspectRatio viewBox width
    g: viewBox
    defs:
    symbol: height viewBox width x y
    use: height href width x y
    marker: markerHeight markerUnits markerWidth orient preserveAspectRatio refX refY viewBox
    pattern: height href patternContentUnits patternTransform patternUnits preserveAspectRatio viewBox width x y
    linearGradient: gradientTransform gradientUnits href spreadMethod x1 x2 y1 y2
    radialGradient: cx cy fr fx fy gradientTransform gradientUnits href r spreadMethod
    stop: offset
    filter: filterUnits height primitiveUnits width x y
    feBlend: in in2 mode result
    feColorMatrix: in result type values
    feComposite: in in2 k1 k2 k3 k4 operator result style
    feFlood: result
    feGaussianBlur: edgeMode in result stdDeviation
    feMerge: height result width x y
    feMergeNode: in result
    feOffset: dx dy in result
    feTurbulence: baseFrequency numOctaves result seed stitchTiles type
    path: d
    rect: height rx ry width x y
    circle: cx cy r
    ellipse: cx cy rx ry
    line: x1 x2 y1 y2
    polyline: points
    polygon: points`.trim().split(`
`).map(e=>e.trim().split(":")).map(([e,t])=>[e,a(t.trim())])),r=e=>`<svg xmlns="${s}" viewBox="0 0 200 200">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
${e}
    </linearGradient>
  </defs>
  <rect width="200" height="200" fill="url(#sky)"/>
  <circle cx="150" cy="42" r="14" fill="#fff6d8"/>
  <circle cx="40" cy="30" r="1.6" fill="#fff"/>
  <circle cx="84" cy="52" r="1.2" fill="#fff"/>
  <circle cx="108" cy="22" r="1.8" fill="#fff"/>
  <path d="M0 150 L50 88 L88 132 L128 74 L200 146 V200 H0 Z" fill="#8fa6b8"/>
  <path d="M0 178 L62 126 L104 164 L150 116 L200 164 V200 H0 Z" fill="#f4f8fb"/>
</svg>`,c=r(`      <stop offset="0" stop-color="#0b1730"/>
      <stop offset="1" stop-color="#3c5c7c"/>`),f={good:c,style:r(`      <stop offset="0" style="stop-color:#0b1730"/>
      <stop offset="1" style="stop-color:#3c5c7c"/>`),broken:c.replace("</defs>","")},p=n=>{const r=(new TextEncoder).encode(n).length,a=(new DOMParser).parseFromString(n,"image/svg+xml"),c=a.querySelector("parsererror"),o=!c&&a.documentElement.namespaceURI===s&&a.documentElement.localName==="svg";if(!n.trim())return[e.L("there is no text","il n’y a pas de texte"),e.L("Pick an example to start again.","Choisissez un exemple pour recommencer."),!1];if(r>t)return[e.L(`the text is ${e.num(r,0)} bytes and the limit is ${e.num(t,0)}`,`le texte fait ${e.num(r,0)} octets et la limite est de ${e.num(t,0)}`),"",o];if(c){const t=/line(?: number)? (\d+)/i.exec(c.textContent)?.[1];return[e.L("it is not valid XML","ce n’est pas du XML valide")+(t?e.L(`, the reader gives up on line ${t}`,`, la lecture s’arrête à la ligne ${t}`):""),e.L("Every tag must close.","Chaque balise doit se fermer."),!1]}if(/<!(DOCTYPE|ENTITY)/i.test(n))return[e.L("it declares a document type","il déclare un type de document"),"",o];for(const n of[a.documentElement,...a.documentElement.querySelectorAll("*")]){const t=n.localName;if(!Object.hasOwn(i,t))return[e.L(`the element <${t}> is not on the list`,`l’élément <${t}> n’est pas sur la liste`),"",o];for(const a of n.attributes){const s=a.localName,r=a.value;if(a.prefix==="xmlns"||a.name==="xmlns")continue;if(!i[t].has(s)&&!h.has(s))return[e.L(`the attribute ${s} is not allowed on <${t}>`,`l’attribut ${s} n’est pas permis sur <${t}>`),s==="style"?e.L('The picture is the same. Write stop-color="…" instead and it passes.','L’image est pourtant la même. Écrivez plutôt stop-color="…" et il passe.'):"",o];if(r.toLowerCase().includes("data:")||r.includes(";base64"))return[e.L("a value hides embedded data","une valeur cache des données intégrées"),"",o];if(s==="href"&&!r.startsWith("#"))return[e.L("a link points outside the file","un lien sort du fichier"),"",o]}}return[null,"",o,r]};let n="";const g=({code:i})=>{const[r,l,a,c]=p(i);n&&URL.revokeObjectURL(n),n=a?URL.createObjectURL(new Blob([i],{type:"image/svg+xml"})):"",n?o.src=n:o.removeAttribute("src"),o.hidden=!a,u.hidden=a,e.say(r?`${e.L("Refused:","Refusé :")} ${r}. ${l}`.trim():e.L(`Let in: ${e.num(c,0)} bytes out of ${e.num(t,0)}, and every tag and attribute is on the list.`,`Accepté : ${e.num(c,0)} octets sur ${e.num(t,0)}, et chaque balise et chaque attribut sont sur la liste.`)+(a?"":e.L(` But a browser draws nothing without xmlns="${s}" on the first tag.`,` Mais un navigateur ne dessine rien sans xmlns="${s}" sur la première balise.`)))},d=()=>{m.value=f[l.value]};d();const v=e.live(g);l.addEventListener("change",()=>{d(),v()})})