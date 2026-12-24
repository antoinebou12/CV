// The gradients of HDR-10bpp-Display-Test (images/gray_gradient_8.tiff and _10.tiff, shown by Viewer.py): a ramp cut into 2^bits levels.
mini('banding', k => {
  k.live(({ boost }) => {
    const wide = k.$('canvas').clientWidth, count = {};
    for (const c of k.$$('canvas')) {
      const bits = +c.dataset.bits, top = 2 ** bits - 1, w = c.width = Math.round(wide * devicePixelRatio), ctx = c.getContext('2d'), row = ctx.createImageData(w, 1);
      for (let x = 0; x < w; x++) {
        const level = Math.round(x / (w - 1) / boost * top), shown = 255 * Math.min(1, level / top * boost);
        row.data.set([shown, shown, shown, 255], x * 4);
      }
      ctx.putImageData(row, 0, 0);
      const n = count[bits] = Math.round(top / boost) + 1, px = k.num(wide / n, wide / n < 10 ? 1 : 0);
      k.$(`[data-cap="${bits}"]`).textContent = k.L(`${bits} bits: ${n} levels, bands ${px} pixels wide`, `${bits} bits : ${n} niveaux, bandes de ${px} pixels`);
    }
    k.$('[data-boostout]').textContent = boost;
    const part = boost === 1 ? k.L('You see the whole gradient, from black to white.', 'Vous voyez tout le dégradé, du noir au blanc.')
      : k.L(`You see the darkest ${k.pct(1 / boost, 1)} of the gradient.`, `Vous voyez le bout sombre du dégradé, soit ${k.pct(1 / boost, 1)} du total.`);
    const rest = boost < 4
      ? k.L('At this contrast the 10-bit strip is no finer than the 8-bit one: the canvas rounds it to 8 bits, as a real screen would if the cable or the driver dropped two bits.', 'À ce contraste, la bande à 10 bits n’est pas plus fine que celle à 8 bits : le canevas l’arrondit à 8 bits, comme un vrai écran si le câble ou le pilote perdait deux bits.')
      : k.L(`8 bits crosses it in ${count[8]} levels and 10 bits in ${count[10]}, about four times as many, so each step is about a quarter of the height.`, `En 8 bits, ${count[8]} niveaux le traversent. En 10 bits, il y en a ${count[10]}, environ quatre fois plus, donc des marches environ quatre fois plus basses.`);
    k.say(`${part} ${rest}`);
  });
});
