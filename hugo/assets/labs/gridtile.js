// The grid of GridLayoutMain.vue in DasherControl: rows of 24 px, gaps of 1 px, and the library's own column counts.
mini('gridtile', k => {
  const L = k.L, STEPS = [[1200, 12], [996, 10], [768, 6], [480, 4], [0, 2]];
  k.live(v => {
    const cols = STEPS.find(s => v.page > s[0])[1];
    let x = v.x, w = v.w;
    if (x + w > cols) x = cols - w;
    if (x < 0) { x = 0; w = cols; }
    const col = (v.page - cols - 1) / cols, px = Math.round(col * w + w - 1), high = v.h * 24 + v.h - 1, moved = x !== v.x || w !== v.w;
    k.$('[data-pageout]').textContent = `${v.page} px`; k.$('[data-xout]').textContent = v.x; k.$('[data-wout]').textContent = v.w; k.$('[data-hout]').textContent = v.h;
    const box = k.$('[data-plot]'), full = Math.max(260, box.clientWidth), scale = Math.min(1, (full - 4) / 1600), g = k.svg(box, 20 * 25 * scale + 34), W = v.page * scale, H = 20 * 25 * scale;
    for (let i = 0; i < cols; i++) g.s.append(k.el('rect', { x: 2 + W * i / cols, y: 2, width: W / cols, height: H, class: 'cell' }));
    g.s.append(k.el('rect', { x: 2 + W * x / cols, y: 2, width: W * w / cols, height: high * scale, class: 'fa' }), k.el('text', { x: 2, y: H + 24 }, L(`${cols} columns on this page`, `${cols} colonnes sur cette page`)));
    k.say(`${L(`The tile is ${k.num(px)} by ${k.num(high)} pixels.`, `La tuile mesure ${k.num(px)} pixels sur ${k.num(high)}.`)} ${w !== v.w ? L(`The page has only ${cols} columns, so the tile takes them all.`, `La page n’a que ${cols} colonnes, alors la tuile les prend toutes.`)
      : moved ? L(`It would stick out on the right, so the grid moves it back to column ${x}.`, `Elle dépasserait à droite, alors la grille la ramène à la colonne ${x}.`)
        : px < 320 ? L('That is narrower than a phone screen, so a web app inside it will feel cramped.', 'C’est plus étroit qu’un écran de téléphone\u00a0: une application web y sera à l’étroit.') : L('It sits exactly where it was saved.', 'Elle est exactement là où elle a été enregistrée.')}`);
  });
});
