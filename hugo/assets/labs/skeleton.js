// The gesture functions of gesture/sketch.js (antoinebou12/kinect-experiment), run in the same order on a skeleton you can move.
mini('skeleton', k => {
  const W = 640, H = 480, L = k.L, stage = k.$('[data-stage]'), pick = k.$('[data-in="joint"]'), gone = k.$('[data-in="gone"]'), lost = new Set();
  const NAMES = L('base of the spine|middle of the spine|neck|head|left shoulder|left elbow|left wrist|left hand|right shoulder|right elbow|right wrist|right hand|left hip|left knee|left ankle|left foot|right hip|right knee|right ankle|right foot|top of the spine|left fingertips|left thumb|right fingertips|right thumb',
    'base de la colonne|milieu de la colonne|cou|tête|épaule gauche|coude gauche|poignet gauche|main gauche|épaule droite|coude droit|poignet droit|main droite|hanche gauche|genou gauche|cheville gauche|pied gauche|hanche droite|genou droit|cheville droite|pied droit|haut de la colonne|bout des doigts gauches|pouce gauche|bout des doigts droits|pouce droit').split('|');
  const BASE = 0, HEAD = 3, LEFT = 7, RIGHT = 11, ARMS = [[4, 5, 6, 7, 21, 22, -1], [8, 9, 10, 11, 23, 24, 1]];
  const POSES = { rest: [[222, 276], [414, 298]], clap: [[309, 196], [329, 200]], crossed: [[372, 214], [268, 224]], raised: [[206, 70], [434, 78]] };
  const back = k.el('g'), grips = NAMES.map((n, i) => k.el('circle', { r: i === LEFT || i === RIGHT ? 34 : 15, class: 'grip', 'data-i': i }));
  let p, hold = -1;
  // The hands are what people reach for, so their targets are larger and lie on top.
  stage.append(back, ...grips, grips[LEFT], grips[RIGHT]);
  // Bend the arm so that its two halves keep their length and the hand gets as close to (x, y) as it can.
  const arm = ([s, e, w, h, tip, thumb, side], x, y) => {
    const [sx, sy] = p[s], A = 66, B = 74, far = Math.hypot(x - sx, y - sy) || 1, d = k.clamp(far, 12, A + B - 1), ux = (x - sx) / far, uy = (y - sy) / far;
    const along = (A * A - B * B + d * d) / (2 * d), out = Math.sqrt(Math.max(0, A * A - along * along)), bend = ux * 0.8 - uy * side >= 0 ? 1 : -1;
    p[e] = [sx + ux * along - uy * out * bend, sy + uy * along + ux * out * bend];
    p[h] = [sx + ux * d, sy + uy * d];
    const vx = (p[h][0] - p[e][0]) / B, vy = (p[h][1] - p[e][1]) / B;
    p[w] = [p[h][0] - vx * 16, p[h][1] - vy * 16]; p[tip] = [p[h][0] + vx * 15, p[h][1] + vy * 15]; p[thumb] = [p[h][0] + vx * 6 + vy * 12 * side, p[h][1] + vy * 6 - vx * 12 * side];
  };
  const pose = name => {
    p = [[320, 288], [320, 222], [320, 152], [320, 112], [268, 176], 0, 0, 0, [372, 176], 0, 0, 0, [296, 292], [290, 366], [288, 434], [276, 452], [344, 292], [350, 366], [352, 434], [364, 452], [320, 170], 0, 0, 0, 0];
    ARMS.forEach((a, i) => arm(a, ...POSES[name][i]));
  };
  const sketch = () => {
    const joints = p.map(([x, y], i) => (lost.has(i) ? undefined : { x: x / W, y: y / H })), seen = [], fx = [];
    const near = (a, b) => Math.hypot(a.x - b.x, a.y - b.y), l = joints[LEFT], r = joints[RIGHT], both = kind => fx.push([kind, l], [kind, r]);
    const ok = (h, t, index) => !!(h && t && index) && near(h, t) < 0.03 && near(h, index) < 0.03;
    const rules = {
      Clapping: () => near(l, r) < 0.05 && !!fx.push(['fire', r]),
      'OK Sign': () => ok(r, joints[24], joints[undefined]) || ok(l, joints[22], joints[undefined]), // INDEXRIGHT and INDEXLEFT do not exist
      'Hand Up': () => { const up = r.y < joints[BASE].y || l.y < joints[BASE].y; if (up) both('bubble'); return up; },
      'Hand Down': () => { const down = r.y > joints[BASE].y || l.y > joints[BASE].y; if (down) both('star'); return down; },
      'Hands Crossed': () => l.x > r.x,
      'Both Hands Raised': () => r.y < joints[HEAD].y && l.y < joints[HEAD].y,
    };
    for (const [name, rule] of Object.entries(rules)) { try { if (rule()) seen.push(name); } catch { return { seen: [], fx, broke: name, l, r }; } }
    return { seen, fx, l, r };
  };
  const effects = fx => {
    const next = k.random(3), dots = [];
    const add = (n, cls, at) => { for (let i = 0; i < n; i++) { const [x, y, r] = at(); dots.push(k.el('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: r.toFixed(1), class: cls })); } };
    for (const [kind, j] of fx) {
      const x = j.x * W, y = j.y * H;
      if (kind === 'fire') add(50, kind, () => { const a = next() * 6.283, d = 18 + next() * 70; return [x + d * Math.cos(a), y + d * Math.sin(a), 4]; });
      else if (kind === 'bubble') add(10, kind, () => [x + (next() - .5) * 26, y - 14 - next() * 50, 5 + next() * 5]);
      else add(15, kind, () => [x + (next() - .5) * 20, y + 14 + next() * 70, 2.5 + next() * 2.5]);
    }
    return dots;
  };
  const tell = ({ seen, broke, l, r }) => {
    const name = NAMES[+pick.value], cut = lost.has(+pick.value);
    if (broke) return L(`A dot that ${broke} needs is missing, so the function stops with an error before any label is written. One lost dot silences all six gestures.`, `Il manque un point dont ${broke} a besoin\u00a0: la fonction s’arrête sur une erreur avant d’écrire la moindre étiquette. Un seul point perdu fait taire les six gestes.`);
    if (cut) return L(`Without the ${name}, one dot disappears and the label stays the same. No gesture looks at it.`, `Point retiré\u00a0: ${name}. Il disparaît du dessin et l’étiquette ne change pas, car aucun geste ne le regarde.`);
    if (!seen.length) return L('No gesture! Both hands are exactly level with the base of the spine. A real body never holds that for more than an instant.', 'Aucun geste\u00a0! Les deux mains sont exactement à la hauteur de la base de la colonne. Un vrai corps ne tient pas ça plus d’un instant.');
    const gap = k.num(Math.hypot(l.x - r.x, l.y - r.y), 3);
    if (seen.includes('Clapping')) return L(`The hands are ${gap} apart, under 0.05, so it is a clap. ${seen.length} labels for one pose, and if you hold it, the fireworks start again every second frame.`, `Les mains sont à ${gap} l’une de l’autre, sous 0,05\u00a0: c’est un clap. ${seen.length} étiquettes pour une seule pose, et si vous la tenez, les feux d’artifice repartent une image sur deux.`);
    if (seen.includes('Hands Crossed')) return L('The left hand is to the right of the right hand. That is the whole rule, so the arms do not need to touch.', 'La main gauche est à droite de la main droite. C’est toute la règle\u00a0: les bras n’ont pas besoin de se toucher.');
    if (seen.includes('Both Hands Raised')) return L('Both hands are above the head, so the last gesture is true. Hand Up is true as well: two hands up include one.', 'Les deux mains dépassent la tête, donc le dernier geste est vrai. Hand Up l’est aussi\u00a0: deux mains levées en contiennent une.');
    if (seen.length > 1) return L('One hand is a little above the base of the spine and the other a little below. The sketch calls that up and down at once.', 'Une main est un peu au-dessus de la base de la colonne et l’autre un peu en dessous. Pour le sketch, c’est levé et baissé à la fois.');
    return seen[0] === 'Hand Up' ? L('Up only means above the base of the spine. A hand on the belly counts as raised.', 'Levée veut seulement dire plus haut que la base de la colonne. Une main sur le ventre compte comme levée.')
      : L('Both hands hang below the base of the spine, so this is Hand Down. Standing still is a gesture too.', 'Les deux mains pendent sous la base de la colonne\u00a0: c’est Hand Down. Rester debout sans bouger est aussi un geste.');
  };
  const line = (i, text) => (lost.has(i) ? [] : [k.el('line', { x1: 20, x2: W - 20, y1: p[i][1], y2: p[i][1], class: 'limit' }), k.el('text', { x: 20, y: p[i][1] - 9, class: 'limit-text' }, text)]);
  const draw = () => {
    const got = sketch(), label = got.seen.join(', '), on = +pick.value;
    back.replaceChildren(
      k.el('rect', { width: W, height: H, class: 'night' }), ...line(HEAD, L('head', 'tête')), ...line(BASE, L('base of the spine', 'base de la colonne')), ...effects(got.fx),
      ...p.flatMap(([x, y], i) => (lost.has(i) ? [] : [k.el('circle', { cx: x, cy: y, r: 5, class: 'joint' })])),
      k.el('circle', { cx: p[on][0], cy: p[on][1], r: 13, class: 'chosen' }),
      ...(label ? [k.el('text', { x: W / 2, y: 50, 'text-anchor': 'middle', class: 'label', 'font-size': Math.min(32, 1150 / label.length) }, label)] : []));
    grips.forEach((g, i) => { g.setAttribute('cx', p[i][0]); g.setAttribute('cy', p[i][1]); });
    gone.checked = lost.has(on);
    k.say(tell(got));
  };
  const move = (i, x, y) => {
    x = k.clamp(x, 12, W - 12); y = k.clamp(y, 66, H - 12);
    const limb = ARMS.find(a => a.slice(2, 6).includes(i));
    if (limb) arm(limb, p[limb[3]][0] + x - p[i][0], p[limb[3]][1] + y - p[i][1]); else p[i] = [x, y];
    draw();
  };
  const wake = () => k.$$('[data-pose]').forEach(b => b.setAttribute('aria-pressed', 'false'));
  pick.append(...NAMES.map((n, i) => new Option(n, i, i === RIGHT, i === RIGHT)));
  pose('rest');
  k.$('[data-pose="rest"]').setAttribute('aria-pressed', 'true');
  gone.addEventListener('input', () => { if (gone.checked) lost.add(+pick.value); else lost.delete(+pick.value); });
  pick.addEventListener('input', () => { gone.checked = lost.has(+pick.value); });
  k.live(draw);
  k.$$('[data-pose]').forEach(b => b.addEventListener('click', () => { lost.clear(); pose(b.dataset.pose); wake(); b.setAttribute('aria-pressed', 'true'); draw(); }));
  const spot = e => { const r = stage.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H]; };
  stage.addEventListener('pointerdown', e => {
    const i = e.target.dataset.i;
    if (i === undefined || e.button) return;
    hold = +i; pick.value = ARMS[0].slice(2, 6).includes(hold) ? LEFT : ARMS[1].slice(2, 6).includes(hold) ? RIGHT : hold;
    stage.setPointerCapture(e.pointerId); wake(); draw();
  });
  stage.addEventListener('pointermove', e => { if (hold >= 0) move(hold, ...spot(e)); });
  for (const end of ['pointerup', 'pointercancel']) stage.addEventListener(end, () => { hold = -1; });
  stage.addEventListener('touchstart', e => { if (e.target.dataset.i !== undefined) e.preventDefault(); }, { passive: false });
  stage.addEventListener('keydown', e => {
    const m = { ArrowLeft: [-4, 0], ArrowRight: [4, 0], ArrowUp: [0, -4], ArrowDown: [0, 4] }[e.key], i = +pick.value;
    if (!m) return;
    e.preventDefault(); wake(); move(i, p[i][0] + m[0], p[i][1] + m[1]);
  });
});
