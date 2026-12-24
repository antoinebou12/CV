// The byte that matrix.print() in src/display.cpp ends up sending for one digit: sevensegfonttable in Adafruit_LEDBackpack.cpp.
mini('sevenseg', k => {
  const DIGITS = [0x3F, 0x06, 0x5B, 0x4F, 0x66, 0x6D, 0x7D, 0x07, 0x7F, 0x6F];
  const LETTERS = { A: 0x77, b: 0x7C, C: 0x39, d: 0x5E, E: 0x79, F: 0x71, H: 0x76, L: 0x38, P: 0x73, U: 0x3E, '-': 0x40 };
  // Bit 0 is the top bar, then clockwise, then the middle bar (6) and the dot (7).
  const NAMES = [['A', 'top', 'haut'], ['B', 'upper right', 'haut droite'], ['C', 'lower right', 'bas droite'], ['D', 'bottom', 'bas'], ['E', 'lower left', 'bas gauche'], ['F', 'upper left', 'haut gauche'], ['G', 'middle', 'milieu'], ['•', 'dot', 'point']];
  const across = (x, y) => `${x},${y} ${x + 10},${y - 10} ${x + 70},${y - 10} ${x + 80},${y} ${x + 70},${y + 10} ${x + 10},${y + 10}`;
  const upright = (x, y) => `${x},${y} ${x + 10},${y + 10} ${x + 10},${y + 70} ${x},${y + 80} ${x - 10},${y + 70} ${x - 10},${y + 10}`;
  const SHAPES = [across(22, 14), upright(104, 16), upright(104, 100), across(22, 182), upright(20, 100), upright(20, 16), across(22, 98)];
  const MIDS = [[62, 14], [104, 56], [104, 140], [62, 182], [20, 140], [20, 56], [62, 98]];
  let byte = DIGITS[5];
  const svg = k.el('svg', { viewBox: '0 0 150 200', width: 180, height: 240, 'aria-hidden': 'true' });
  k.$('[data-plot]').append(svg);
  const segs = NAMES.map(([name], i) => {
    const g = k.el('g', { class: 'seg' }, i < 7 ? k.el('polygon', { points: SHAPES[i] }) : k.el('circle', { cx: 134, cy: 182, r: 10 }));
    if (i < 7) g.append(k.el('text', { x: MIDS[i][0], y: MIDS[i][1] + 5, 'text-anchor': 'middle' }, name));
    g.addEventListener('click', () => flip(i));
    svg.append(g);
    return g;
  });
  const bits = NAMES.map(([name, en, fr], i) => {
    const b = document.createElement('button'), v = document.createElement('b'), s = document.createElement('span');
    b.type = 'button';
    s.textContent = name;
    b.append(v, s);
    b.setAttribute('aria-label', k.L(`Bit ${i}, ${en} segment`, `Bit ${i}, segment ${fr}`));
    b.addEventListener('click', () => flip(i));
    return b;
  });
  k.$('[data-bits]').append(...[...bits].reverse());
  const lit = i => (byte >> i & 1) === 1;
  const draw = k.live(() => {
    const on = NAMES.filter((_, i) => lit(i)).map(n => n[0]), hex = `0x${byte.toString(16).toUpperCase().padStart(2, '0')}`;
    const digit = DIGITS.indexOf(byte & 0x7F), letter = Object.keys(LETTERS).find(c => LETTERS[c] === (byte & 0x7F));
    segs.forEach((g, i) => g.classList.toggle('on', lit(i)));
    bits.forEach((b, i) => { b.setAttribute('aria-pressed', lit(i)); b.firstChild.textContent = lit(i) ? 1 : 0; });
    k.$$('[data-digit]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.digit === digit));
    let reads = k.L('Everything is off.', 'Tout est éteint.');
    if (digit >= 0) reads = k.L(`It reads as ${digit}.`, `On lit ${digit}.`);
    else if (letter) reads = k.L(`It reads as “${letter}”.`, `On lit « ${letter} ».`);
    else if (byte) reads = k.L('It is no digit, but the display would show it anyway.', 'Ce n’est pas un chiffre, mais l’afficheur le montrerait quand même.');
    const s = on.length > 1 ? 's' : '', list = on.length ? ` (${on.join(', ')})` : '';
    k.say(k.L(`Byte ${hex}: ${on.length} of 8 lights on${list}. ${reads}`, `Octet ${hex}\u00a0: ${on.length} voyant${s} sur 8 allumé${s}${list}. ${reads}`));
  });
  const flip = i => { byte ^= 1 << i; draw(); };
  k.$$('[data-digit]').forEach(b => b.addEventListener('click', () => { byte = DIGITS[+b.dataset.digit]; draw(); }));
});
