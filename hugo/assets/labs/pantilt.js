// DialogControl and FormWidget in pantiltcontroller.py. One step is 185.1428 arc seconds, about 0.051 degrees.
// The key filter covers the whole application, so with the arrow dialog open one key press sends two commands.
mini('pantilt', k => {
  const { L } = k, DEG = 185.1428 / 3600, STEP = 5, LIMIT = { pan: [-1000, 1500], tilt: [-850, 585] }, CODE = { pan: 'pp', tilt: 'tp' };
  const KEYS = { ArrowUp: ['tilt', 5], ArrowDown: ['tilt', -5], ArrowLeft: ['pan', -5], ArrowRight: ['pan', 5] };
  const BUTTONS = { up: ['tilt', -5], down: ['tilt', 5], left: ['pan', -5], right: ['pan', 5] }; // tilt is reversed in the original too
  const plot = k.$('[data-plot]'), pad = k.$('[data-pad]'), wire = k.$('[data-wire]');
  let asked = { pan: 0, tilt: 0 }, at = { pan: 0, tilt: 0 }, log = ['pp0', 'tp0'];
  const angle = v => `${k.num(v * DEG)}°`;
  const send = (axis, v) => {
    log = [...log, CODE[axis] + v].slice(-5);
    const ok = v !== '' && v >= LIMIT[axis][0] && v <= LIMIT[axis][1];
    if (ok) at[axis] = +v;
    return ok || v === '';
  };
  const dial = (s, cx, cy, R, axis, zero, dir, title) => {
    const spot = (v, r) => { const a = zero + dir * v * DEG * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)].map(n => n.toFixed(1)).join(' '); };
    const [lo, hi] = LIMIT[axis], ray = v => `M${cx} ${cy}L${spot(v, R)}`, a = (zero + dir * at[axis] * DEG * Math.PI / 180) * 180 / Math.PI;
    s.append(
      k.el('path', { d: `${ray(lo)}A${R} ${R} 0 ${(hi - lo) * DEG > 180 ? 1 : 0} ${dir > 0 ? 1 : 0} ${spot(hi, R)}Z`, class: 'reach' }),
      k.el('path', { d: ray(0), class: 'centre' }), k.el('path', { d: ray(at[axis]), class: 'line b' }),
      k.el('g', { transform: `translate(${cx} ${cy}) rotate(${a.toFixed(3)})` }, k.el('rect', { x: -20, y: -11, width: 34, height: 22, rx: 3, class: 'body' }), k.el('rect', { x: 14, y: -7, width: 9, height: 14, class: 'fb' })),
      k.el('text', { x: cx, y: 16, 'text-anchor': 'middle' }, title), k.el('text', { x: cx, y: 214, 'text-anchor': 'middle', class: 'mean-text' }, angle(at[axis])));
  };
  const draw = () => {
    const { s, w } = k.svg(plot, 224), R = Math.min(88, w / 4 - 6);
    dial(s, w / 4, 118, R, 'pan', -Math.PI / 2, 1, L('From above', 'Vu d’en haut'));
    dial(s, w * 3 / 4 - R * .35, 112, R, 'tilt', 0, -1, L('From the side', 'Vu de côté'));
    wire.textContent = log.join('  ');
  };
  const refused = axis => L(`${CODE[axis]}${asked[axis]} is past the limit, so the unit refuses it and stays at ${angle(at[axis])}. The program notes ${asked[axis]} anyway: it never asks where the unit really is.`, `${CODE[axis]}${asked[axis]} dépasse la limite\u00a0: la tourelle refuse et reste à ${angle(at[axis])}. Le programme note quand même ${asked[axis]}, car il ne demande jamais où elle se trouve.`);
  const move = ([axis, d], key) => {
    if (typeof asked[axis] === 'string') { k.say(L(`Nothing is sent. The program remembers “${asked[axis]}” as text, and in Python text plus 5 is an error. Reset gives it a number again.`, `Rien ne part. Le programme a retenu «\u00a0${asked[axis]}\u00a0» comme du texte et, en Python, du texte plus 5 est une erreur. Reset lui redonne un nombre.`)); return; }
    const sent = [];
    let ok = true;
    for (let i = 0; i < (key ? 2 : 1); i++) { asked[axis] += d; ok = send(axis, asked[axis]); sent.push(CODE[axis] + asked[axis]); }
    const cmd = sent.join(L(' and ', ' et ')), left = Math.round((45 / DEG - Math.abs(at.pan)) / STEP);
    draw();
    if (!ok) k.say(refused(axis));
    else if (axis === 'pan' && key) k.say(L(`One key press sent ${cmd}. The program sees each key twice, so the head turned twice as far as with a button. It is now at ${angle(at.pan)}.`, `Une seule touche a envoyé ${cmd}. Le programme voit chaque touche deux fois\u00a0: la tête a tourné deux fois plus qu’avec un bouton. Elle est à ${angle(at.pan)}.`));
    else if (axis === 'pan') k.say(L(`${cmd} means ${angle(at.pan)}. One click is a quarter of a degree, so you can hardly see it. ${left > 0 ? `${left} more clicks to reach 45°, or type 875 below.` : 'You made it past 45°.'}`, `${cmd} veut dire ${angle(at.pan)}. Un clic vaut un quart de degré, on le voit à peine. ${left > 0 ? `Encore ${left} clics pour atteindre 45°, ou tapez 875 plus bas.` : 'Vous avez dépassé 45°.'}`));
    else {
      const up = d > 0 === key;
      k.say(key ? L(`One press of the ${up ? 'up' : 'down'} key sent ${cmd}. The ${up ? '▲' : '▼'} button sends one command, the other way: it ${up ? 'takes 5 away' : 'adds 5'}.`, `Une pression sur la touche ${up ? 'haut' : 'bas'} a envoyé ${cmd}. Le bouton ${up ? '▲' : '▼'} n’envoie qu’une commande, dans l’autre sens\u00a0: il ${up ? 'retire' : 'ajoute'} 5.`)
        : L(`The ${up ? '▲' : '▼'} button sends ${cmd}, so the head goes ${up ? 'down' : 'up'}. On the keyboard, the ${up ? 'up' : 'down'} key does the opposite. That mix-up is in the original program.`, `Le bouton ${up ? '▲' : '▼'} envoie ${cmd}\u00a0: la tête ${up ? 'descend' : 'monte'}. Au clavier, la touche ${up ? 'haut' : 'bas'} fait l’inverse. Cette confusion est dans le programme d’origine.`));
    }
  };
  k.live(draw);
  k.$$('[data-press]').forEach(b => b.addEventListener('click', () => move(BUTTONS[b.dataset.press], false)));
  pad.addEventListener('keydown', e => { if (KEYS[e.key] && !e.ctrlKey && !e.altKey && !e.metaKey) { e.preventDefault(); move(KEYS[e.key], true); } });
  k.$('[data-ok]').addEventListener('click', () => {
    asked = { pan: k.$('[data-in="pan"]').value, tilt: k.$('[data-in="tilt"]').value };
    const pan = send('pan', asked.pan), tilt = send('tilt', asked.tilt);
    draw();
    k.say(!pan ? refused('pan') : !tilt ? refused('tilt') : L(`One command and the head is at ${angle(at.pan)}, ${angle(at.tilt)}. Now press an arrow.`, `Une commande, et la tête est à ${angle(at.pan)}, ${angle(at.tilt)}. Pressez maintenant une flèche.`));
  });
  k.$('[data-reset]').addEventListener('click', () => {
    asked = { pan: 0, tilt: 0 }; send('pan', 0); send('tilt', 0); draw();
    k.say(L('Back to the centre on both axes, and the arrows work again.', 'Retour au centre sur les deux axes, et les flèches fonctionnent de nouveau.'));
  });
  k.say(L('The head looks straight ahead. Press ▶ and watch closely.', 'La tête regarde droit devant. Pressez ▶ et regardez bien.'));
});
