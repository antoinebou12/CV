// The checks of SVGConstraints.validate_svg() in LLM2SVG's utils/svg_constraints.py, in the same order.
mini('svgtext', k => {
  const area = k.$('textarea'), pick = k.$('[data-pick]'), img = k.$('[data-img]'), none = k.$('[data-none]'), MAX = 10000, SVG = 'http://www.w3.org/2000/svg';
  const set = s => new Set(s.split(' '));
  const COMMON = set('clip-path clip-rule color color-interpolation color-interpolation-filters color-rendering display fill fill-opacity fill-rule filter flood-color flood-opacity id lighting-color marker-end marker-mid marker-start mask opacity paint-order stop-color stop-opacity stroke stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width transform');
  const ALLOWED = Object.fromEntries(`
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
    polygon: points`.trim().split('\n').map(l => l.trim().split(':')).map(([tag, attrs]) => [tag, set(attrs.trim())]));
  const night = stops => `<svg xmlns="${SVG}" viewBox="0 0 200 200">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
${stops}
    </linearGradient>
  </defs>
  <rect width="200" height="200" fill="url(#sky)"/>
  <circle cx="150" cy="42" r="14" fill="#fff6d8"/>
  <circle cx="40" cy="30" r="1.6" fill="#fff"/>
  <circle cx="84" cy="52" r="1.2" fill="#fff"/>
  <circle cx="108" cy="22" r="1.8" fill="#fff"/>
  <path d="M0 150 L50 88 L88 132 L128 74 L200 146 V200 H0 Z" fill="#8fa6b8"/>
  <path d="M0 178 L62 126 L104 164 L150 116 L200 164 V200 H0 Z" fill="#f4f8fb"/>
</svg>`;
  const good = night('      <stop offset="0" stop-color="#0b1730"/>\n      <stop offset="1" stop-color="#3c5c7c"/>');
  const T = { good, style: night('      <stop offset="0" style="stop-color:#0b1730"/>\n      <stop offset="1" style="stop-color:#3c5c7c"/>'), broken: good.replace('</defs>', '') };
  // Returns [reason or null, the reader's hint, whether a browser can draw it].
  const check = code => {
    const size = new TextEncoder().encode(code).length;
    const doc = new DOMParser().parseFromString(code, 'image/svg+xml'), bad = doc.querySelector('parsererror'), draws = !bad && doc.documentElement.namespaceURI === SVG && doc.documentElement.localName === 'svg';
    if (!code.trim()) return [k.L('there is no text', 'il n’y a pas de texte'), k.L('Pick an example to start again.', 'Choisissez un exemple pour recommencer.'), false];
    if (size > MAX) return [k.L(`the text is ${k.num(size, 0)} bytes and the limit is ${k.num(MAX, 0)}`, `le texte fait ${k.num(size, 0)} octets et la limite est de ${k.num(MAX, 0)}`), '', draws];
    if (bad) {
      const line = /line(?: number)? (\d+)/i.exec(bad.textContent)?.[1];
      return [k.L('it is not valid XML', 'ce n’est pas du XML valide') + (line ? k.L(`, the reader gives up on line ${line}`, `, la lecture s’arrête à la ligne ${line}`) : ''), k.L('Every tag must close.', 'Chaque balise doit se fermer.'), false];
    }
    if (/<!(DOCTYPE|ENTITY)/i.test(code)) return [k.L('it declares a document type', 'il déclare un type de document'), '', draws];
    for (const e of [doc.documentElement, ...doc.documentElement.querySelectorAll('*')]) {
      const tag = e.localName;
      if (!Object.hasOwn(ALLOWED, tag)) return [k.L(`the element <${tag}> is not on the list`, `l’élément <${tag}> n’est pas sur la liste`), '', draws];
      for (const a of e.attributes) {
        const name = a.localName, value = a.value;
        if (a.prefix === 'xmlns' || a.name === 'xmlns') continue; // Python's parser does not report these
        if (!ALLOWED[tag].has(name) && !COMMON.has(name)) return [k.L(`the attribute ${name} is not allowed on <${tag}>`, `l’attribut ${name} n’est pas permis sur <${tag}>`), name === 'style' ? k.L('The picture is the same. Write stop-color="…" instead and it passes.', 'L’image est pourtant la même. Écrivez plutôt stop-color="…" et il passe.') : '', draws];
        if (value.toLowerCase().includes('data:') || value.includes(';base64')) return [k.L('a value hides embedded data', 'une valeur cache des données intégrées'), '', draws];
        if (name === 'href' && !value.startsWith('#')) return [k.L('a link points outside the file', 'un lien sort du fichier'), '', draws];
      }
    }
    return [null, '', draws, size];
  };
  let old = '';
  const draw = ({ code }) => {
    const [why, hint, draws, size] = check(code);
    // Shown as an image from a blob address: nothing typed here becomes part of the page, and scripts in it cannot run.
    if (old) URL.revokeObjectURL(old);
    old = draws ? URL.createObjectURL(new Blob([code], { type: 'image/svg+xml' })) : '';
    if (old) img.src = old; else img.removeAttribute('src');
    img.hidden = !draws; none.hidden = draws;
    k.say(why ? `${k.L('Refused:', 'Refusé :')} ${why}. ${hint}`.trim()
      : k.L(`Let in: ${k.num(size, 0)} bytes out of ${k.num(MAX, 0)}, and every tag and attribute is on the list.`, `Accepté : ${k.num(size, 0)} octets sur ${k.num(MAX, 0)}, et chaque balise et chaque attribut sont sur la liste.`)
        + (draws ? '' : k.L(` But a browser draws nothing without xmlns="${SVG}" on the first tag.`, ` Mais un navigateur ne dessine rien sans xmlns="${SVG}" sur la première balise.`)));
  };
  const load = () => { area.value = T[pick.value]; };
  load();
  const go = k.live(draw);
  pick.addEventListener('change', () => { load(); go(); });
});
