// A real colour chart photo from RawAnalyser, small enough to follow one pixel from its number to its colour. Blue first, as in RawAnalyser.py.
mini('bayer', k => {
  const { w: W, h: H, v: V } = {"w":48,"h":34,"v":[38,73,52,106,69,149,92,212,71,142,29,47,30,48,30,49,30,49,28,47,30,47,30,47,28,45,29,48,28,47,29,48,28,47,28,46,27,46,27,42,27,43,27,40,26,40,26,40,73,55,111,80,150,105,212,152,154,101,49,38,47,39,46,38,50,39,47,39,48,39,49,39,47,36,46,38,46,37,45,38,45,38,46,34,43,36,42,34,44,33,43,33,41,32,40,31,30,59,37,82,37,87,39,88,50,126,88,224,85,229,90,230,60,108,83,144,83,145,82,141,38,94,41,101,40,101,39,94,93,163,97,157,90,153,72,117,111,253,112,242,109,234,71,140,54,49,86,77,87,80,87,83,115,125,226,233,233,236,230,238,104,71,143,90,142,91,143,89,93,65,104,71,102,68,97,63,162,119,163,116,153,115,126,89,250,120,246,115,238,111,151,74,30,56,37,85,39,92,39,91,52,128,89,233,93,235,93,244,60,111,86,150,89,150,86,148,38,99,42,106,41,105,39,102,96,167,96,167,95,163,77,124,117,255,113,251,113,247,75,150,55,51,83,84,89,82,91,85,116,122,234,239,236,245,238,253,108,73,152,91,148,94,148,92,95,67,106,72,106,72,103,65,161,123,165,123,164,119,130,93,261,124,259,118,247,114,162,78,29,58,39,87,40,88,39,92,51,129,91,233,96,242,94,242,62,112,91,151,87,148,89,151,40,100,42,106,42,107,39,99,96,171,100,166,97,170,77,126,117,262,116,263,113,251,80,161,56,53,89,85,92,88,91,88,119,124,236,245,243,252,245,257,106,72,152,93,153,96,149,95,97,70,107,74,105,72,105,68,173,124,167,125,163,123,136,96,264,128,259,124,251,118,170,82,29,51,33,63,34,67,34,68,38,81,60,132,57,132,56,132,43,78,56,92,55,95,54,92,35,69,33,71,36,69,34,70,55,96,53,93,53,92,47,77,58,113,58,114,55,112,42,80,49,43,64,58,67,57,71,58,74,73,124,119,122,124,121,119,70,53,87,61,86,61,84,60,64,50,71,52,67,49,64,48,85,67,86,64,80,61,76,54,105,61,105,58,97,57,74,46,34,102,52,197,55,201,54,205,47,71,83,103,88,108,87,108,47,114,61,152,63,155,59,156,38,61,42,62,41,59,41,58,84,304,82,310,81,296,70,228,65,265,64,252,62,248,50,173,95,114,196,251,202,264,211,269,70,51,109,67,108,65,109,68,104,162,156,246,156,250,147,243,60,58,63,62,60,63,60,57,297,195,303,193,297,186,243,153,271,268,254,256,247,247,188,166,35,103,52,197,55,204,55,205,49,73,87,104,86,107,88,104,49,111,61,155,60,156,63,155,40,59,41,62,39,62,40,59,83,306,84,302,80,296,74,236,64,268,65,257,62,252,51,180,96,117,200,255,208,264,205,274,69,51,104,64,106,66,107,67,108,160,152,244,160,254,152,243,59,60,63,61,61,63,61,59,298,196,301,195,299,192,252,154,271,272,258,263,252,252,195,174,35,104,50,197,53,202,54,207,49,73,84,103,87,106,86,105,46,110,59,154,61,153,60,151,38,59,42,62,41,62,40,61,82,301,80,304,80,292,74,240,64,266,62,254,62,249,51,188,98,117,195,256,201,267,206,267,67,49,102,63,103,66,107,67,103,159,152,245,152,245,152,246,61,59,64,61,62,65,63,58,302,194,307,191,297,193,257,162,271,271,262,261,251,251,205,189,30,56,35,75,36,74,33,75,32,51,37,57,37,57,36,56,33,55,33,59,32,57,33,59,32,62,35,68,34,74,33,70,36,64,35,63,35,61,34,60,36,59,34,59,34,57,32,51,51,48,69,65,65,67,65,62,49,39,55,40,57,41,53,43,53,49,58,60,59,62,57,60,77,64,91,78,92,83,91,74,65,64,69,61,65,62,60,53,61,43,59,42,59,41,53,38,36,46,57,58,59,60,62,61,40,95,60,175,60,170,62,172,37,77,40,98,42,97,39,98,78,335,93,409,93,415,89,391,73,139,76,139,74,133,66,117,88,139,93,136,88,135,77,109,46,34,59,36,61,37,61,36,88,55,173,81,175,84,175,87,74,120,98,184,98,178,97,178,319,303,418,377,411,376,397,353,139,192,144,199,136,189,124,165,141,60,139,56,136,56,115,46,34,46,60,59,58,58,64,59,40,93,59,173,59,175,60,171,34,75,41,96,38,100,40,95,75,324,89,407,90,410,91,391,73,136,74,139,74,131,68,123,97,141,94,138,87,135,77,114,44,32,58,35,63,38,62,36,87,53,169,81,170,83,171,83,70,116,98,177,98,175,96,177,313,301,411,377,412,364,404,353,132,192,140,198,132,189,128,167,139,59,138,55,135,52,121,50,35,45,59,56,59,59,61,60,40,94,59,165,60,169,60,170,33,74,39,94,39,92,40,96,77,318,93,405,90,403,90,393,72,133,70,136,73,131,71,119,92,137,92,136,88,134,80,114,45,31,59,37,59,36,61,35,87,55,168,79,170,80,171,86,73,112,96,171,94,172,99,172,299,285,412,366,405,364,394,357,130,185,137,190,134,186,125,166,136,54,136,53,135,52,116,50,31,51,47,77,53,94,59,106,37,66,55,108,57,120,60,124,41,75,51,104,56,106,55,109,36,71,43,80,44,83,42,79,33,58,32,55,33,54,32,50,27,39,27,40,26,37,25,37,56,43,101,71,121,83,134,97,73,58,132,93,135,100,144,106,78,67,115,89,122,94,121,91,70,57,85,67,87,67,84,67,56,46,56,43,54,43,53,41,40,31,38,30,36,31,38,29,86,218,214,521,225,537,230,554,77,187,163,387,166,398,162,395,68,160,111,255,114,259,112,257,55,119,66,144,66,142,64,140,39,71,39,76,38,73,37,72,24,36,24,35,24,34,24,33,195,161,527,365,546,382,556,392,169,142,382,280,399,289,395,290,148,122,256,188,261,185,257,188,112,90,142,107,142,109,142,105,70,54,73,60,73,57,72,56,36,29,34,28,33,29,33,26,84,225,211,518,216,532,220,543,78,182,159,376,164,391,162,391,66,159,110,252,108,256,113,252,53,114,68,142,67,144,65,137,36,70,40,73,39,74,37,72,25,33,23,34,25,33,23,32,195,163,517,355,529,374,549,387,168,137,378,275,393,283,390,290,143,119,257,187,252,188,260,187,108,87,139,105,140,108,139,102,66,52,73,55,72,54,72,52,33,30,34,29,34,27,32,26,86,217,209,500,218,517,219,530,76,183,161,371,161,379,160,380,68,151,109,247,106,249,107,243,50,109,66,136,66,137,64,137,35,69,39,71,38,73,38,67,24,35,23,32,23,35,25,33,193,159,504,354,519,359,540,367,167,136,373,263,381,268,389,280,141,115,248,184,247,179,249,176,102,82,138,102,141,103,135,98,65,51,69,52,72,58,70,52,35,28,35,29,32,26,34,27,41,76,42,71,28,49,29,49,29,42,27,45,28,44,28,45,27,42,27,43,27,46,28,42,26,40,26,42,27,42,28,43,26,42,27,39,34,59,35,61,35,58,35,58,34,56,25,36,74,57,74,50,47,34,46,35,43,35,44,36,44,34,41,34,43,32,44,35,44,36,43,34,43,31,42,33,43,32,43,32,42,32,41,32,64,45,64,46,64,46,62,45,59,39,37,27]};
  const { L } = k, BLACK = 16, GAIN = [1.43, 1, 2.52], TOP = 540, cv = k.$('canvas'), c = cv.getContext('2d'), plot = k.$('[data-plot]');
  const at = (x, y) => V[y * W + x], kind = (x, y) => (x % 2 && y % 2 ? 0 : x % 2 || y % 2 ? 1 : 2);
  const NAMES = [L('red', 'rouge'), L('green', 'vert'), L('blue', 'bleu')], DARK = ['#b3261e', '#1f7a3d', '#1d5fae'];
  // The neighbours of one colour nearest to (x, y), or the pixel itself.
  const near = (x, y, want) => {
    if (kind(x, y) === want) return [at(x, y)];
    const all = [];
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) if (x + i >= 0 && x + i < W && y + j >= 0 && y + j < H && kind(x + i, y + j) === want) all.push([i * i + j * j, at(x + i, y + j)]);
    const d = Math.min(...all.map(a => a[0]));
    return all.filter(a => a[0] === d).map(a => a[1]);
  };
  const mean = a => a.reduce((s, v) => s + v, 0) / a.length;
  const tone = v => Math.round(255 * k.clamp((v - BLACK) / TOP, 0, 1) ** (1 / 2.2));
  const FULL = V.map((_, i) => [0, 1, 2].map(q => mean(near(i % W, Math.floor(i / W), q))));
  const colour = (step, x, y, layer) => {
    const v = at(x, y), q = kind(x, y);
    if (step === 'raw') return [0, 1, 2].map(() => tone(v));
    if (step === 'filter') return [0, 1, 2].map(i => (i === q ? tone(v) : 0));
    if (step === 'layers') return [0, 1, 2].map(i => (i === q && q === layer ? tone(v) : 0));
    return FULL[y * W + x].map((a, i) => tone(step === 'white' ? BLACK + (a - BLACK) * GAIN[i] : a));
  };
  const paint = (step, px, py) => {
    const three = step === 'layers', S = cv.width / W, s = three ? (cv.width - 16) / 3 / W : S;
    cv.height = Math.round(H * s);
    c.fillStyle = '#fff'; c.fillRect(0, 0, cv.width, cv.height);
    for (let n = 0; n < (three ? 3 : 1); n++) {
      const ox = n * (W * s + 8);
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { c.fillStyle = `rgb(${colour(step, x, y, n)})`; c.fillRect(ox + x * s, y * s, s + .5, s + .5); }
      for (const [width, ink] of [[5, '#000'], [2, '#fff']]) { c.lineWidth = width; c.strokeStyle = ink; c.strokeRect(ox + px * s - 2, py * s - 2, s + 4, s + 4); }
    }
  };
  const go = k.live(v => {
    const x = v.col - 1, y = v.row - 1, q = kind(x, y), n = i => k.num(i, 0), f = FULL[y * W + x];
    k.$('[data-colout]').textContent = v.col; k.$('[data-rowout]').textContent = v.row;
    paint(v.step, x, y);
    const { s, w } = k.svg(plot, 228), z = Math.min(w, 228) / 3;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
      const a = x + i, b = y + j;
      if (a < 0 || b < 0 || a >= W || b >= H) continue;
      const g = kind(a, b), X = (i + 1) * z, Y = (j + 1) * z;
      s.append(k.el('rect', { x: X + 2, y: Y + 2, width: z - 4, height: z - 4, class: 'cell', style: `fill:${DARK[g]}` }), k.el('text', { x: X + z / 2, y: Y + z / 2 + 2, class: 'on' }, n(at(a, b))), k.el('text', { x: X + z / 2, y: Y + z / 2 + 22, class: 'which' }, NAMES[g]));
    }
    s.append(k.el('rect', { x: z + 1, y: z + 1, width: z - 2, height: z - 2, class: 'here' }));
    const place = L(`Column ${v.col}, row ${v.row}`, `Colonne ${v.col}, rangée ${v.row}`);
    const guess = [0, 1, 2].filter(i => i !== q).map(i => {
      const many = near(x, y, i).length;
      return many === 1 ? L(`one ${NAMES[i]} neighbour gives ${n(f[i])}`, `un voisin ${NAMES[i]} donne ${n(f[i])}`) : L(`the ${many} nearest ${NAMES[i]} pixels average ${n(f[i])}`, `la moyenne des ${many} pixels ${NAMES[i]}s les plus proches donne ${n(f[i])}`);
    }).join(L(' and ', ' et '));
    const w3 = f.map((a, i) => BLACK + (a - BLACK) * GAIN[i]);
    k.say({
      raw: L(`${place}: the sensor stored ${n(at(x, y))}, and nothing else. It is an amount of light, with no colour. The nine squares show this pixel and its neighbours.`, `${place} : le capteur a gardé ${n(at(x, y))}, et rien d’autre. C’est une quantité de lumière, sans couleur. Les neuf cases montrent ce pixel et ses voisins.`),
      filter: L(`${place}: this pixel sits under a ${NAMES[q]} filter, so its ${n(at(x, y))} counts ${NAMES[q]} light only. The program knows it from the position, because the pattern repeats every two pixels.`, `${place} : ce pixel est sous un filtre ${NAMES[q]}, donc son ${n(at(x, y))} ne compte que la lumière ${['rouge', 'verte', 'bleue'][q]}. Le programme le sait par la position, car le motif se répète tous les deux pixels.`),
      layers: L(`Red, green and blue, sorted apart. Green keeps half of the places, red and blue a quarter each. The black squares are gaps. The chosen pixel has a value in the ${NAMES[q]} layer only: ${n(at(x, y))}.`, `Rouge, vert et bleu, triés à part. Le vert garde la moitié des places, le rouge et le bleu un quart chacun. Les carrés noirs sont des trous. Le pixel choisi n’a de valeur que dans la couche ${['rouge', 'verte', 'bleue'][q]} : ${n(at(x, y))}.`),
      fill: L(`${place} measured ${NAMES[q]}: ${n(at(x, y))}. For the two colours it lacks, ${guess}. Two thirds of the colour in such a photo is filled in this way. The picture still looks green.`, `${place} a mesuré le ${NAMES[q]} : ${n(at(x, y))}. Pour les deux couleurs qui manquent, ${guess}. Les deux tiers de la couleur d’une telle photo sont remplis ainsi. L’image reste verdâtre.`),
      white: L(`The white square of the chart read 392 in red, 555 in green and 230 in blue. Above the black level of 16, red times 1.43 and blue times 2.52 make them equal. ${place} becomes red ${n(w3[0])}, green ${n(w3[1])}, blue ${n(w3[2])}.`, `Le carré blanc de la mire donnait 392 en rouge, 555 en vert et 230 en bleu. Au-dessus du niveau de noir de 16, le rouge fois 1,43 et le bleu fois 2,52 les rendent égaux. ${place} devient rouge ${n(w3[0])}, vert ${n(w3[1])}, bleu ${n(w3[2])}.`),
    }[v.step]);
  });
  cv.addEventListener('click', e => {
    const b = cv.getBoundingClientRect(), three = k.$('[value="layers"]').checked, u = (e.clientX - b.left) / b.width;
    k.$('[data-in="col"]').value = k.clamp(Math.floor((three ? u * 3 % 1 : u) * W) + 1, 1, W);
    k.$('[data-in="row"]').value = k.clamp(Math.floor((e.clientY - b.top) / b.height * H) + 1, 1, H);
    go();
  });
});
