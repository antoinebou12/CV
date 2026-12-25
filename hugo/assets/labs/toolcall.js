// DiagramRequest from app.py, then the arguments built in uml_backend.py, both from D2COpenAIPlugin.
mini('toolcall', k => {
  const L = k.L, SAME = { mermaidjs: 'mermaid', d2lang: 'd2', terrastruct: 'd2' };
  const KNOWN = 'actdiag blockdiag bpmn bytefield c4plantuml d2 dbml ditaa erd excalidraw graphviz mermaid nomnoml nwdiag packetdiag pikchr plantuml rackdiag seqdiag structurizr svgbob symbolator tikz umlet vega vegalite wavedrom wireviz'.split(' ');
  const lang = k.$('[data-in="lang"]'), type = k.$('[data-in="type"]');
  const go = k.live(v => {
    const name = v.lang.trim().toLowerCase(), real = Object.hasOwn(SAME, name) ? SAME[name] : name, known = KNOWN.includes(real), blank = [['lang', v.lang], ['type', v.type], ['code', v.code]].filter(f => !f[1].trim()).map(f => f[0]);
    const ok = known && !blank.length, odd = !known && name, kind = real === 'plantuml' ? v.type : real;
    k.$('[data-sent]').textContent = ok ? JSON.stringify({ diagram_type: kind, code: v.code, output_format: 'svg' }, null, 2) : L('(nothing)', '(rien)');
    k.say(!ok ? L(`422. ${[...(odd ? [`"${real}" is not a language it knows`] : []), ...blank.map(b => `"${b}" is empty`)].join(', and ')}. ChatGPT reads the answer and can correct itself.`, `422. ${[...(odd ? [`«\u00a0${real}\u00a0» n’est pas un langage connu`] : []), ...blank.map(b => `«\u00a0${b}\u00a0» est vide`)].join(', et ')}. ChatGPT lit la réponse et peut se corriger.`)
      : `${real !== v.lang ? L(`"${v.lang}" becomes "${real}". `, `«\u00a0${v.lang}\u00a0» devient «\u00a0${real}\u00a0». `) : ''}${real === 'plantuml' ? L(`For PlantUML, the type travels: uml-mcp must know a diagram called "${kind}", or the answer is a 502.`, `Pour PlantUML, le type voyage\u00a0: uml-mcp doit connaître un diagramme nommé «\u00a0${kind}\u00a0», sinon la réponse est une erreur 502.`)
        : L(`The type "${v.type}" was required, but it stops here. Only PlantUML uses it.`, `Le type «\u00a0${v.type}\u00a0» était obligatoire, mais il s’arrête ici. Seul PlantUML s’en sert.`)}`);
  });
  k.$$('[data-set]').forEach(b => b.addEventListener('click', () => { const s = b.dataset.set.split('|'); lang.value = s[0]; type.value = s[1]; go(); }));
});
