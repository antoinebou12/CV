// A height map of grooves, shaded by one distant lamp: brightness is the angle between the slope and the light.
mini('raking', k => {
  const { L } = k, cv = k.$('canvas'), g = cv.getContext('2d'), W = cv.width, H = cv.height, img = g.createImageData(W, H), next = k.random(8), S = W / 600;
  const height = new Float32Array(W * H), group = new Uint8Array(W * H), rad = Math.PI / 180;
  // Thirty grooves run nearly the same way, at 30 degrees. One long groove crosses them.
  const groove = (cx, cy, half, angle, wide, deep, id) => {
    const c = Math.cos(angle * rad), s = -Math.sin(angle * rad);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const along = (x - cx) * c + (y - cy) * s, off = Math.abs((y - cy) * c - (x - cx) * s);
      if (Math.abs(along) > half || off > wide) continue;
      const cut = deep * (1 - (off / wide) ** 2) * Math.min(1, (half - Math.abs(along)) / (25 * S)), i = y * W + x;
      if (cut > -height[i]) { height[i] = -cut; group[i] = id; }
    }
  };
  for (let i = 0; i < 30; i++) groove(next() * W, next() * H, (50 + next() * 130) * S, 30 + (next() - .5) * 10, (1.8 + next() * 1.4) * S, (.16 + next() * .16) * S, 1);
  groove(W * .56, H * .5, 170 * S, 120, 3 * S, .32 * S, 2);
  const nx = new Float32Array(W * H), ny = new Float32Array(W * H), nz = new Float32Array(W * H), at = (x, y) => height[k.clamp(y, 0, H - 1) * W + k.clamp(x, 0, W - 1)];
  const tooth = Float32Array.from({ length: W * H }, () => (next() - .5) * .012);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x, sx = (at(x + 1, y) - at(x - 1, y)) / 2 + tooth[i], sy = (at(x, y + 1) - at(x, y - 1)) / 2 + tooth[(i + 7) % (W * H)], l = Math.hypot(sx, sy, 1);
    nx[i] = -sx / l; ny[i] = -sy / l; nz[i] = 1 / l;
  }
  k.live(({ high, turn, paint }) => {
    const up = Math.sin(high * rad), flat = Math.cos(high * rad), lx = flat * Math.cos(turn * rad), ly = -flat * Math.sin(turn * rad), gap = [0, 0, 0], count = [0, 0, 0];
    for (let i = 0; i < W * H; i++) {
      const id = group[i];
      let v = 1 + (tooth[i] * lx + tooth[(i + 7) % (W * H)] * ly) / up;
      if (paint) { if (id) v *= .72; } else v = Math.max(0, nx[i] * lx + ny[i] * ly + nz[i] * up) / up;
      gap[id] += Math.abs(v - 1); count[id]++;
      const c = 255 * Math.min(1, .36 * v) ** .6;
      img.data.set([c * .97, c * .99, c, 255], i * 4);
    }
    g.putImageData(img, 0, 0);
    // The dial: the middle is straight above, the edge is level with the surface.
    const r = 34 * S, dx = W - r - 14 * S, dy = r + 14 * S;
    g.fillStyle = 'rgba(16,24,31,.82)'; g.beginPath(); g.arc(dx, dy, r + 6 * S, 0, 7); g.fill();
    g.strokeStyle = '#ecf0f3'; g.lineWidth = 1.5 * S; g.beginPath(); g.arc(dx, dy, r - 3 * S, 0, 7); g.stroke();
    g.fillStyle = '#ffd27a'; g.beginPath(); g.arc(dx + lx * (r - 3 * S), dy + ly * (r - 3 * S), 7 * S, 0, 7); g.fill();
    const many = gap[1] / count[1], one = gap[2] / count[2], size = k.pct(many), other = k.pct(one);
    k.$('[data-highout]').textContent = high === 90 ? L('straight above', 'juste au-dessus') : `${high}°`; k.$('[data-turnout]').textContent = `${turn}°`;
    k.say(paint ? L(`A difference of ${size}, wherever you put the lamp. That is what gives paint away.`, `Un écart de ${size}, peu importe où est la lampe. C’est ce qui trahit la peinture.`)
      : many < .04 && one < .04 ? L(`A difference of ${size}. Thirty-one scratches are there, and almost nothing shows. Lower the lamp.`, `Un écart de ${size}. Il y a trente et une rayures, et on ne voit presque rien. Baissez la lampe.`)
        : one > many * 2 ? L(`The light runs along most scratches, and they fade to ${size}. The one that crosses them stands out at ${other}.`, `La lumière suit la plupart des rayures, qui tombent à ${size}. Celle qui les croise ressort à ${other}.`)
          : many > one * 2 ? L(`A difference of ${size}. The light hits these scratches from the side. One more crosses them, and it is hiding at ${other}.`, `Un écart de ${size}. La lumière prend ces rayures de côté. Une autre les croise, et elle se cache à ${other}.`)
            : L(`A difference of ${size}. The light reaches every scratch at a slant, so all of them show.`, `Un écart de ${size}. La lumière arrive de biais sur toutes les rayures, et on les voit toutes.`));
  });
});
