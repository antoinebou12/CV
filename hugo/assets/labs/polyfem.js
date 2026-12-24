// create_json_data() in polyfem/operators/create_polyfem_json.py, with the defaults and presets of polyfem/properties/polyfem.py.
mini('polyfem', k => {
  const { L } = k, STEEL = 200e9; // name: [E, nu, rho]; '' is the panel before anyone touches the list
  const DATA = { '': [210000, .3, 1000], Steel: [STEEL, .3, 8000], Copper: [133e9, .34, 8940], Aluminum: [69e9, .33, 2700], Glass: [60e9, .25, 2400], Rubber: [1e7, .47, 1200], Silicone_Gel: [2e5, .48, 1000] };
  const py = v => (Number.isInteger(v) ? `${v}.0` : `${v}`), file = k.$('[data-file]'), stiff = k.$('[data-in="E"]'), cube = k.$('[data-in="cube"]');
  let last, old = new Map();
  cube.addEventListener('input', () => { stiff.value = DATA[cube.value][0]; });
  const versus = E => {
    const r = STEEL / E, about = v => k.num(+v.toPrecision(2), v < 10 ? 1 : 0);
    return r > 1.05 ? L(`${about(r)} times softer than steel`, `${about(r)} fois plus mou que l’acier`) : r < .95 ? L(`${about(1 / r)} times stiffer than steel`, `${about(1 / r)} fois plus rigide que l’acier`) : L('as stiff as steel', 'aussi rigide que l’acier');
  };
  k.live(v => {
    const E = k.clamp(v.E, 1, 1e12), mats = [[E, ...DATA[v.cube].slice(1)], DATA[v.floor]], twins = String(mats[0]) === String(mats[1]);
    const lines = [['open', '{'], ['bc', '  "boundary_conditions": {'], ['rhs', `    "rhs": [${[0, 1, 2].map(i => (i === +v.axis ? '9.81' : '0.0')).join(', ')}] },`], ['m', '  "materials": [']];
    // Objects with identical numbers share one entry, but each shape keeps its own number.
    mats.slice(0, twins ? 1 : 2).forEach(([e, nu, rho], i) => lines.push([`id${i}`, `    { "id": ${i + 1}, "type": "NeoHookean",`], [`E${i}`, `      "E": ${py(e)},`], [`nu${i}`, `      "nu": ${nu}, "rho": ${py(rho)} }${i || twins ? '' : ','}`]));
    lines.push(['me', '  ],'], ['g', '  "geometry": [']);
    ['Cube', 'Floor'].forEach((name, i) => lines.push([`mesh${i}`, `    { "mesh": "${name}.msh",`], [`vol${i}`, `      "volume_selection": ${i + 1},`], [`obs${i}`, `      "is_obstacle": ${Boolean(i && v.fixed)} }${i ? '' : ','}`]));
    lines.push(['ge', '  ]'], ['close', '}']);
    const changed = last && Object.keys(v).find(key => v[key] !== last[key]);
    const hot = ([key, text]) => (last ? old.get(key) !== text : key === 'E0') || (twins && key === 'vol1');
    if (!last || changed) file.replaceChildren(...lines.map(line => { const n = document.createElement(hot(line) ? 'mark' : 'span'); n.textContent = line[1]; return n; }));
    if (last && !changed) return;
    const why = {
      cube: () => (v.cube ? L(`Choosing in the list fills three numbers: stiffness, sideways bulge and density. This cube is ${versus(E)}.`, `Choisir dans la liste remplit trois nombres\u00a0: la rigidité, le gonflement latéral et la masse volumique. Ce cube est ${versus(E)}.`) : L(`The list says Steel, but nobody touched it, so the file gets the opening numbers: a cube ${versus(E)}.`, `La liste affiche l’acier, mais personne n’y a touché\u00a0: le fichier reçoit les nombres de départ, soit un cube ${versus(E)}.`)),
      E: () => L(`E is the stiffness. With this number the cube is ${versus(E)}, whatever name the list shows.`, `E est la rigidité. Avec ce nombre, le cube est ${versus(E)}, peu importe le nom affiché dans la liste.`),
      floor: () => L('The new numbers go into entry 2, and the floor finds them through “volume_selection”: 2.', 'Les nouveaux nombres vont dans l’entrée 2, et le plancher les retrouve par «\u00a0volume_selection\u00a0»\u00a0: 2.'),
      axis: () => [L('No gravity: the cube floats above the floor and nothing happens.', 'Aucune gravité\u00a0: le cube flotte au-dessus du plancher et rien ne se passe.'), '', L('Gravity acts along Y. In Blender up is Z, so the cube is pulled sideways and misses the floor.', 'La gravité agit selon Y. Dans Blender, le haut est Z\u00a0: le cube est tiré de côté et manque le plancher.'), L('Gravity now acts along Z, the up and down of Blender, so the cube and the floor can meet.', 'La gravité agit maintenant selon Z, la verticale de Blender\u00a0: le cube et le plancher peuvent se rencontrer.')][+v.axis + 1],
      fixed: () => (v.fixed ? L('An obstacle stays where it is, and the others bump into it.', 'Un obstacle reste où il est, et les autres s’y heurtent.') : L('The floor is now an object like the cube. Nothing holds it, so gravity pulls it too.', 'Le plancher devient un objet comme le cube. Rien ne le retient, donc la gravité le tire aussi.')),
    };
    const twin = L('Both objects now have the same numbers, so the add-on writes only one material, number 1. The floor still asks for number 2, which is not in the file.', 'Les deux objets ont maintenant les mêmes nombres\u00a0: l’extension n’écrit qu’un matériau, le numéro 1. Le plancher demande encore le numéro 2, absent du fichier.');
    k.say(twins && ['cube', 'E', 'floor'].includes(changed) ? twin : why[changed || 'cube']());
    last = v; old = new Map(lines);
  });
});
