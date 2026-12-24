// compute_presentation_geometry() in src/presentation_state.cpp: which part of the stream is shown, and on how much of the 400 by 240 screen.
mini('twoscreens', k => {
  const { L, el } = k, W = 400, H = 240;
  const geometry = (w, h, { mode, zoom, x, y }) => {
    const g = { sx: 1, sy: 1, u: 0, v: 0, du: 1, dv: 1 }, from = w / h, to = W / H;
    if (mode === 'fit') { if (from > to) g.sy = to / from; else g.sx = from / to; }
    if (mode === 'fill') { if (from > to) g.du = to / from; else g.dv = from / to; g.u = (1 - g.du) / 2; g.v = (1 - g.dv) / 2; }
    if (mode === 'magnify') { g.du = g.dv = 1 / zoom; g.u = (1 - g.du) / 2 * (1 + x); g.v = (1 - g.dv) / 2 * (1 + y); }
    return g;
  };
  const scene = (w, h) => {
    const u = h / 100, text = (x, y, t, end) => el('text', { x, y, 'font-size': 9 * u, 'text-anchor': end ? 'end' : 'start', class: 'hud' }, t);
    const parts = [el('rect', { width: w, height: h, class: 'sky' }), el('circle', { cx: w / 2, cy: 34 * u, r: 16 * u, class: 'sun' }),
      el('path', { d: `M0 ${72 * u}L${w * .22} ${48 * u}L${w * .4} ${72 * u}L${w * .68} ${42 * u}L${w} ${72 * u}V${h}H0Z`, class: 'hill' }), el('rect', { y: 78 * u, width: w, height: 22 * u, class: 'ground' }),
      text(2 * u, 11 * u, L('LIVES 3', 'VIES 3')), text(w - 2 * u, 11 * u, '02:41', true), text(2 * u, 96 * u, L('MAP', 'PLAN')), text(w - 2 * u, 96 * u, L('12 COINS', '12 PIÈCES'), true)];
    return parts;
  };
  const canvas = (name, h) => { const c = k.svg(k.$(`[data-${name}]`), h); c.s.setAttribute('class', name); return c; };
  k.live(values => {
    const [w, h] = values.size.split('x').map(Number), { mode } = values, g = geometry(w, h, values), same = Math.abs(w / h - W / H) < .001, lens = mode === 'magnify';
    k.$('[data-lens]').hidden = !lens;
    k.$('[data-size]').textContent = L(`${w} by ${h}`, `${w} sur ${h}`);
    k.$('[data-zoomout]').textContent = k.num(values.zoom);
    const width = k.$('[data-source]').clientWidth, a = canvas('source', width * h / w), inside = [g.u * a.w, g.v * a.h, g.du * a.w, g.dv * a.h];
    a.s.append(el('svg', { width: a.w, height: a.h, viewBox: `0 0 ${w} ${h}` }, ...scene(w, h)));
    if (g.du < 1 || g.dv < 1) {
      const [x, y, dx, dy] = inside;
      a.s.append(el('path', { d: `M0 0H${a.w}V${a.h}H0ZM${x} ${y}V${y + dy}H${x + dx}V${y}Z`, class: 'cut' }), el('rect', { x, y, width: dx, height: dy, class: 'window' }));
    }
    const b = canvas('top', width * H / W), dw = g.sx * b.w, dh = g.sy * b.h;
    b.s.append(el('rect', { width: b.w, height: b.h, class: 'black' }), el('svg', { x: (b.w - dw) / 2, y: (b.h - dh) / 2, width: dw, height: dh, viewBox: `${g.u * w} ${g.v * h} ${g.du * w} ${g.dv * h}`, preserveAspectRatio: 'none' }, ...scene(w, h)));
    const empty = Math.round(W * H * (1 - g.sx * g.sy)), lost = Math.round(w * h * (1 - g.du * g.dv)), shape = (w / h) / (W / H);
    const bent = shape > 1.001 ? L(`${k.pct(shape - 1)} taller`, `${k.pct(shape - 1)} plus haut`) : L(`${k.pct(1 / shape - 1)} wider`, `${k.pct(1 / shape - 1)} plus large`);
    k.say(lens ? (values.zoom === 1 ? L('Zoom 1 shows everything, exactly like Stretch.', 'Le zoom 1 montre tout, exactement comme Stretch.')
      : L(`The screen shows ${k.num(g.du * w, 0)} by ${k.num(g.dv * h, 0)} pixels of the stream. ${k.pct(1 - g.du * g.dv)} of the picture is hidden, but you can go and get it.`, `L’écran montre ${k.num(g.du * w, 0)} sur ${k.num(g.dv * h, 0)} pixels de la diffusion. ${k.pct(1 - g.du * g.dv)} de l’image est caché, mais vous pouvez aller le chercher.`))
      : same ? L('Nothing to give up. The app’s ready-made 2D profiles ask for a picture that already has the shape of the screen, so Fit, Fill and Stretch show the same thing.', 'Rien à sacrifier. Les profils 2D fournis demandent une image qui a déjà la forme de l’écran\u00a0: Fit, Fill et Stretch montrent la même chose.')
        : mode === 'fit' ? L(`The whole picture is there, but ${k.num(empty)} pixels of the screen stay black, ${k.pct(empty / W / H)} of a screen that is already small.`, `Toute l’image est là, mais ${k.num(empty)} pixels de l’écran restent noirs, soit ${k.pct(empty / W / H)} d’un écran déjà petit.`)
          : mode === 'fill' ? L(`No black, but ${k.num(lost)} pixels of the picture never reach the screen. Games like to put lives and clocks right there, at the edge.`, `Pas de noir, mais ${k.num(lost)} pixels de l’image n’arrivent jamais à l’écran. Les jeux aiment justement mettre les vies et l’horloge là, au bord.`)
            : L(`Nothing lost, nothing empty. The price is the shape: everything is ${bent}. Look at the sun.`, `Rien de perdu, rien de vide. Le prix, c’est la forme\u00a0: tout paraît ${bent}. Regardez le soleil.`));
  });
});
