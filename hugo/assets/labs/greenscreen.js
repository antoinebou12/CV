// The chroma key of GreenScreenVideotoAlphaPNGs, src/greenscreen/chroma.py: distance in Cb and Cr, two limits, then the key colour subtracted.
mini('greenscreen', k => {
  const W = 320, H = 240, ctx = s => k.$(s).getContext('2d');
  const src = ctx('[data-src]'), mask = ctx('[data-alpha]'), res = ctx('[data-result]');
  // The figure alone, on a transparent canvas: its edges and loose hair are partly transparent, like a lens would record them.
  const figure = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  figure.canvas.width = W; figure.canvas.height = H;
  const g = figure, shape = (colour, path) => { g.fillStyle = colour; g.beginPath(); path(); g.fill(); };
  g.shadowBlur = 5; g.shadowColor = '#46281a';
  shape('#46281a', () => g.ellipse(160, 72, 35, 40, 0, 0, 7));
  g.strokeStyle = '#46281a'; g.lineWidth = 1.2;
  for (let i = 0; i < 26; i++) {
    const a = Math.PI * (.95 + 1.1 * i / 25), r = 48 + (i * 7) % 11;
    g.beginPath(); g.moveTo(160 + 32 * Math.cos(a), 72 + 36 * Math.sin(a)); g.lineTo(160 + r * Math.cos(a + .12), 72 + r * Math.sin(a + .12)); g.stroke();
  }
  g.shadowBlur = 0;
  shape('#e0ac8c', () => { g.ellipse(160, 80, 25, 31, 0, 0, 7); g.rect(150, 104, 20, 22); });
  shape('#ffffff', () => { g.moveTo(148, 118); g.quadraticCurveTo(98, 122, 92, 152); g.lineTo(84, 240); g.lineTo(236, 240); g.lineTo(228, 152); g.quadraticCurveTo(222, 122, 172, 118); g.closePath(); });
  shape('#dc2828', () => { g.moveTo(160, 122); g.lineTo(169, 134); g.lineTo(165, 200); g.lineTo(160, 210); g.lineTo(155, 200); g.lineTo(151, 134); g.closePath(); });
  shape('#26262c', () => { g.ellipse(151, 78, 2.6, 3.4, 0, 0, 7); g.ellipse(169, 78, 2.6, 3.4, 0, 0, 7); });
  const body = figure.getImageData(0, 0, W, H).data;
  const cbcr = (r, gr, b) => [128 - .168736 * r - .331264 * gr + .5 * b, 128 + .5 * r - .418688 * gr - .081312 * b].map(v => Math.floor(v + .001));
  const at = (x, y) => (y * W + x) * 4;

  k.live(v => {
    const a = v.a, b = Math.max(v.b, a + 1), green = v.green.split(',').map(Number), n = W * H * 4;
    const frame = src.createImageData(W, H), alpha = src.createImageData(W, H), out = src.createImageData(W, H);
    const key = cbcr(...green);
    for (let i = 0; i < n; i += 4) {
      const x = i / 4 % W, fold = x > 250 && x < 292 ? .5 : 1, o = body[i + 3] / 255, px = green.map((c, j) => body[i + j] * o + c * fold * (1 - o));
      const c = cbcr(...px), z = k.clamp((Math.hypot(key[0] - c[0], key[1] - c[1]) - a) / (b - a), 0, 1);
      for (let j = 0; j < 3; j++) { frame.data[i + j] = px[j]; alpha.data[i + j] = 255 * z; out.data[i + j] = px[j] - green[j] * (1 - z); }
      frame.data[i + 3] = alpha.data[i + 3] = 255; out.data[i + 3] = Math.floor(255 * z);
    }
    src.putImageData(frame, 0, 0); mask.putImageData(alpha, 0, 0); res.putImageData(out, 0, 0);
    k.$('[data-aout]').textContent = a; k.$('[data-bout]').textContent = b;
    const shirt = out.data[at(120, 200) + 3] / 255, fold = out.data[at(270, 60) + 3] / 255, face = out.data[at(160, 98) + 3] / 255;
    const sheet = fold > .005
      ? k.L(`The dark fold in the sheet stays as a ${k.pct(fold)} opaque patch.`, `Le pli sombre du drap reste, comme une tache opaque à ${k.pct(fold)}.`)
      : k.L('The sheet is completely gone.', 'Le drap a complètement disparu.');
    const kept = shirt > .995 && face > .995 ? k.L('The shirt and the face are solid.', 'La chemise et le visage sont pleins.')
      : k.L(`The white shirt is ${k.pct(shirt)} opaque and the face ${k.pct(face)}, so the checkerboard shows through.`, `La chemise blanche est opaque à ${k.pct(shirt)} et le visage à ${k.pct(face)} : on voit le damier à travers.`);
    k.say(`${kept} ${sheet}`);
  });
});
