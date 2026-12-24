// The scanned apartment in 3D: replay the scan, cut the walls, move the furniture and see what fits.
(() => {
  const root = document.querySelector('[data-lab="apartment"]');
  if (!root) return;
  const fr = document.documentElement.lang.startsWith('fr'), L = (en, f) => (fr ? f : en), $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
  const canvas = $('canvas'), out = $('[data-out]'), layer = $('[data-labels]'), tip = $('[data-tip]'), walker = $('[data-walker]'), list = $('[data-piece]');
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), rad = d => d * Math.PI / 180, mix = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t);
  const num = (v, d = 2) => v.toLocaleString(fr ? 'fr-CA' : 'en-CA', { minimumFractionDigits: d, maximumFractionDigits: d });
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.dataset.motion === 'paused';
  root.hidden = false;

  const NAMES = { bed: ['Bed', 'Lit'], sofa: ['Sofa', 'Divan'], table: ['Table', 'Table'], chair: ['Chair', 'Chaise'], television: ['Television', 'Télévision'], storage: ['Storage', 'Rangement'], dishwasher: ['Dishwasher', 'Lave-vaisselle'], oven: ['Oven', 'Four'], refrigerator: ['Refrigerator', 'Réfrigérateur'], stove: ['Stove', 'Cuisinière'], toilet: ['Toilet', 'Toilette'] };
  const GROUP = { sofa: 'seat', chair: 'seat', table: 'table', bed: 'bed', storage: 'store' };
  const LIGHT = { wall: 'eceeec', cap: '5d7280', floor: 'fbfaf6', grid: 'dfe3e2', line: '24343f', dim: '4a5b66', seat: '4d9c92', table: 'd6925a', bed: '6c8cbc', store: 'c9b98a', other: 'b3c0c8', bad: 'd4402e', pick: '0b2b3a' };
  const DARK = { wall: '4d6173', cap: 'a9bccb', floor: '1f2c39', grid: '2c3c4b', line: '0c141c', dim: '9fb3c2', seat: '4fa397', table: 'c98550', bed: '6588ba', store: 'a89a70', other: '8797a3', bad: 'e8583f', pick: 'ffffff' };
  const rgb = h => [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  let ink = {};
  const theme = () => { const p = document.documentElement.classList.contains('dark') ? DARK : LIGHT; ink = Object.fromEntries(Object.entries(p).map(([k, v]) => [k, rgb(v)])); $$('[data-swatch]').forEach(s => { s.style.background = `#${p[s.dataset.swatch]}`; }); };
  theme();

  // Every solid is a flat outline raised between two heights, so cutting the walls is only lowering their tops.
  const MOVE = `uniform mat4 vp; uniform vec4 at; uniform vec3 box; uniform float lift, cut, now;
vec3 place(vec3 p, vec2 w, out bool gone){ float rise=clamp((now-w.y)/.05,0.,1.); vec3 q=p*box; gone=w.x>cut-.01||rise<=0.; q.z=min(q.z+lift,cut)*rise; return vec3(at.x+q.x*at.z-q.y*at.w,at.y+q.x*at.w+q.y*at.z,q.z); }`;
  const SOLID = [`#version 300 es
precision highp float; layout(location=0) in vec3 p; layout(location=1) in vec3 n; layout(location=2) in vec2 w; ${MOVE} out vec3 pos, nrm;
void main(){ bool gone; pos=place(p,w,gone); nrm=vec3(n.x*at.z-n.y*at.w,n.x*at.w+n.y*at.z,n.z); gl_Position=gone?vec4(2,2,2,1):vp*vec4(pos,1.); }`, `#version 300 es
precision highp float; precision highp sampler2DShadow; uniform sampler2DShadow shade; uniform mat4 sunvp; uniform vec3 tone, cap, sun; uniform float ground; in vec3 pos, nrm; out vec4 o;
void main(){ vec3 N=normalize(nrm), q=(sunvp*vec4(pos+N*.03,1.)).xyz*.5+.5; float s=0.; for(int i=0;i<9;i++) s+=texture(shade,vec3(q.xy+vec2(i%3-1,i/3-1)/1400.,q.z-.0012)); s/=9.;
  vec3 c=N.z>.5?cap:tone; if(ground>0.){ vec2 g=abs(fract(pos.xy-.5)-.5)/fwidth(pos.xy); c=mix(cap,tone,smoothstep(.4,1.3,min(g.x,g.y))); }
  o=vec4(c*(.66+.08*N.z+.05*N.x+.36*s*max(dot(N,sun),0.)),1.); }`];
  const LINE = [`#version 300 es
precision highp float; layout(location=0) in vec3 a; layout(location=1) in vec3 b; layout(location=2) in vec2 w; ${MOVE} uniform vec2 half_; uniform float wide, near;
void main(){ bool gone; vec4 A=vp*vec4(place(a,w,gone),1.), B=vp*vec4(place(b,w,gone),1.); vec2 d=(B.xy/B.w-A.xy/A.w)*half_; float len=length(d); if(gone||len<.01){ gl_Position=vec4(2,2,2,1); return; } d/=len;
  float e=float(gl_VertexID&1), k=float(gl_VertexID>>1)*2.-1.; vec4 P=mix(A,B,e); P.xy+=(vec2(-d.y,d.x)*k+d*(e*2.-1.)*.6)*wide/half_*P.w; P.z=near>.5?-.99*P.w:P.z-near*P.w; gl_Position=P; }`, `#version 300 es
precision mediump float; uniform vec4 tint; out vec4 o; void main(){ o=vec4(tint.rgb*tint.a,tint.a); }`];

  let gl, solid, line, meshes = {}, shadow, plan, items, queued = false, seen = true, playing = false, cam, tween = 0, last = 0, labels = [], gaps = [], ruler;
  const HOME = { yaw: rad(56), pitch: rad(50), flat: 0, zoom: 1, pan: [0, 0] }, SUN = [-.42, -.5, .757];
  const st = { ...HOME, cut: 1.3, now: 2, sel: -1, hover: -1, dims: false, measure: false, points: [] };

  function program([v, f]) {
    const p = gl.createProgram(), at = {};
    [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]].forEach(([t, s]) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); gl.attachShader(p, o); });
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    return { use: () => gl.useProgram(p), u: k => (at[k] ??= gl.getUniformLocation(p, k)) };
  }
  // tris: x y z, normal, base height, moment. lines: two ends, base height, moment.
  function mesh(data, lines) {
    const vao = gl.createVertexArray(), buf = gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
    [[3, 0], [3, 12], [2, 24]].forEach(([n, o], i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 32, o); if (lines) gl.vertexAttribDivisor(i, 1); });
    return { vao, n: data.length / 8, free: () => { gl.deleteVertexArray(vao); gl.deleteBuffer(buf); } };
  }
  function prism(tris, lines, p, z0, z1, t) {
    const v = (q, z, n) => tris.push(q[0], q[1], z, ...n, z0, t), l = (a, za, b, zb) => lines.push(a[0], a[1], za, b[0], b[1], zb, z0, t);
    p.forEach((a, i) => {
      const b = p[(i + 1) % p.length], len = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [(b[1] - a[1]) / len, (a[0] - b[0]) / len, 0];
      v(a, z0, n); v(b, z0, n); v(b, z1, n); v(a, z0, n); v(b, z1, n); v(a, z1, n); l(a, z0, a, z1); l(a, z1, b, z1); l(a, z0, b, z0);
      if (i > 1) [p[0], p[i - 1], a].forEach(q => { v(q, z1, [0, 0, 1]); });
    });
  }

  function setup() {
    gl = canvas.getContext('webgl2', { antialias: true, alpha: true });
    if (!gl) { stopWith(L('This browser has no WebGL 2, so the apartment cannot be turned here. The picture shows what it looks like.', 'Ce navigateur n’a pas WebGL 2, l’appartement ne peut donc pas tourner ici. L’image montre à quoi il ressemble.')); return false; }
    solid = program(SOLID); line = program(LINE); gl.enable(gl.DEPTH_TEST); gl.clearColor(0, 0, 0, 0);
    shadow = { tex: gl.createTexture(), box: gl.createFramebuffer(), size: 2048 };
    gl.bindTexture(gl.TEXTURE_2D, shadow.tex); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, shadow.size, shadow.size);
    [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE]].forEach(([k, v]) => gl.texParameteri(gl.TEXTURE_2D, k, v));
    gl.bindFramebuffer(gl.FRAMEBUFFER, shadow.box); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, shadow.tex, 0); gl.drawBuffers([gl.NONE]); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); stopWith(L('The browser stopped the 3D view. Reload the page to start it again.', 'Le navigateur a arrêté la vue 3D. Rechargez la page pour la relancer.')); });
    return true;
  }
  function stopWith(text) { gl = null; playing = false; root.classList.remove('is-running'); layer.hidden = true; $$('[data-live]').forEach(e => { e.hidden = true; }); out.textContent = text; $('[data-go]').disabled = true; }

  function build() {
    const t = [], l = [], cube = [[], []], floor = [], dims = [];
    plan.walls.forEach(w => w.z.forEach(([a, b]) => prism(t, l, w.p, a, b, w.t * .95)));
    prism(...cube, [[-.5, -.5], [.5, -.5], [.5, .5], [-.5, .5]], 0, 1, -1);
    ears(plan.floor).forEach(p => floor.push(p[0], p[1], 0, 0, 0, 1, -1, -1));
    plan.dims.forEach(({ p }) => [[0, 2], [1, 3], [2, 3]].forEach(([i, j]) => dims.push(...p[i], ...p[j], -1, -1)));
    meshes = { wall: mesh(t), wallLine: mesh(l, true), cube: mesh(cube[0]), cubeLine: mesh(cube[1], true), floor: mesh(floor), dims: mesh(dims, true) };
    items = plan.items.map(o => ({ ...o, home: { c: o.c, a: o.a } }));
    const many = {}; items.forEach(o => { many[o.t] = (many[o.t] || 0) + 1; }); const n = {};
    items.forEach((o, i) => {
      n[o.t] = (n[o.t] || 0) + 1; o.name = NAMES[o.t][fr ? 1 : 0] + (many[o.t] > 1 ? ` ${n[o.t]}` : '');
      // The television and the stove top travel with what they stand on.
      if (o.t === 'television' || o.t === 'stove') { o.on = items.findIndex((q, j) => j !== i && Math.abs(q.z[1] - o.z[0]) < .1 && within(q, o.c)); }
    });
    list.append(...items.flatMap((o, i) => (o.on >= 0 ? [] : [new Option(`${o.name}, ${size(o)}${o.z[0] > 1 ? L(', on the wall', ', au mur') : ''}`, i)])));
  }
  function ears(p) {
    const left = p.map((_, i) => i), res = [], turn = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    while (left.length > 2) {
      const m = left.length, k = left.findIndex((_, i) => { const [a, b, c] = [i + m - 1, i, i + 1].map(j => p[left[j % m]]); return turn(a, b, c) > 0 && !left.some(j => ![a, b, c].includes(p[j]) && turn(a, b, p[j]) >= 0 && turn(b, c, p[j]) >= 0 && turn(c, a, p[j]) >= 0); });
      if (k < 0) break; res.push(...[k + m - 1, k, k + 1].map(j => p[left[j % m]])); left.splice(k, 1);
    }
    return res;
  }

  // ---- geometry on the plan
  const size = o => `${num(o.s[0])} × ${num(o.s[1])} m`;
  const corners = o => { const c = Math.cos(rad(o.a)), s = Math.sin(rad(o.a)), [w, h] = o.s; return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [o.c[0] + i * w / 2 * c - j * h / 2 * s, o.c[1] + i * w / 2 * s + j * h / 2 * c]); };
  const inside = (poly, p) => { let odd = false; poly.forEach((a, i) => { const b = poly[(i + 1) % poly.length]; if (a[1] > p[1] !== b[1] > p[1] && p[0] < a[0] + (p[1] - a[1]) / (b[1] - a[1]) * (b[0] - a[0])) odd = !odd; }); return odd; };
  const within = (o, p) => inside(corners(o), p);
  const partner = (a, b) => (a.t === 'chair' && b.t === 'table') || (a.t === 'table' && b.t === 'chair');
  // Smallest push that separates two convex outlines, or null when they are apart.
  function push(a, b) {
    let best = null;
    for (const poly of [a, b]) for (let i = 0; i < poly.length; i++) {
      const p = poly[i], q = poly[(i + 1) % poly.length], len = Math.hypot(q[0] - p[0], q[1] - p[1]), n = [(q[1] - p[1]) / len, (p[0] - q[0]) / len], d = v => v[0] * n[0] + v[1] * n[1];
      const A = a.map(d), B = b.map(d), up = Math.max(...B) - Math.min(...A), down = Math.max(...A) - Math.min(...B); if (up <= 0 || down <= 0) return null;
      const k = up < down ? up : -down; if (!best || Math.abs(k) < best.deep) best = { deep: Math.abs(k), by: [n[0] * k, n[1] * k] };
    }
    return best;
  }
  function around(i) { // everything the piece could bump into, at its own height
    const o = items[i], same = z => Math.min(z[1], o.z[1]) - Math.max(z[0], o.z[0]) > .03;
    return [...plan.walls.filter(w => w.z.some(same)).map(w => ({ p: w.p, wall: true })), ...items.flatMap((q, j) => (j === i || q.on === i || o.on === j || partner(o, q) || !same(q.z) ? [] : [{ p: corners(q), j }]))];
  }
  const TOUCH = .03;
  function clash(i) {
    const me = corners(items[i]), hits = around(i).filter(q => (push(me, q.p)?.deep || 0) > TOUCH), res = hits.filter(h => !h.wall).map(h => items[h.j].name);
    if (hits.some(h => h.wall)) res.unshift(L('a wall', 'un mur'));
    return res.length ? res : inside(plan.floor, items[i].c) ? res : [L('the outside', 'l’extérieur')];
  }
  const moved = o => Math.hypot(o.c[0] - o.home.c[0], o.c[1] - o.home.c[1]) > .005 || Math.abs((o.a - o.home.a) % 360) > .1;
  function set(i, c, a) {
    const o = items[i], turn = rad(a - o.a), k = [Math.cos(turn), Math.sin(turn)];
    c = [clamp(c[0], -4, 4), clamp(c[1], -8, 8)];
    items.forEach(q => { if (q.on !== i) return; const d = [q.c[0] - o.c[0], q.c[1] - o.c[1]]; q.c = [c[0] + d[0] * k[0] - d[1] * k[1], c[1] + d[0] * k[1] + d[1] * k[0]]; q.a += a - o.a; });
    o.c = c; o.a = a;
  }
  function settle(i) { // while dragging, a small overlap means "against it"
    for (let n = 0; n < 3; n++) { const me = corners(items[i]), h = around(i).map(q => push(me, q.p)).filter(Boolean).sort((a, b) => b.deep - a.deep)[0]; if (!h || h.deep < .002 || h.deep > .14) return; set(i, items[i].c.map((v, k) => v + h.by[k]), items[i].a); }
  }
  function room(i) { // free distance on each of the four sides
    const o = items[i], q = corners(o), walls = around(i);
    return q.map((a, k) => {
      const b = q[(k + 1) % 4], len = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [(b[1] - a[1]) / len, (a[0] - b[0]) / len]; let best = null;
      for (const t of [.04, .27, .5, .73, .96]) {
        const s = [mix(a[0], b[0], t), mix(a[1], b[1], t)];
        walls.forEach(({ p }) => p.forEach((c, j) => { const d = p[(j + 1) % p.length], e = [d[0] - c[0], d[1] - c[1]], den = n[0] * e[1] - n[1] * e[0]; if (Math.abs(den) < 1e-9) return; const w = [c[0] - s[0], c[1] - s[1]], far = (w[0] * e[1] - w[1] * e[0]) / den, u = (w[0] * n[1] - w[1] * n[0]) / den; if (far > 0 && u >= 0 && u <= 1 && (!best || far < best.d - .005)) best = { d: far, a: s, b: [s[0] + n[0] * far, s[1] + n[1] * far] }; }));
      }
      return best && best.d > .04 && best.d < 9 ? best : null;
    }).filter(Boolean);
  }

  // ---- camera
  function camera() {
    const cp = Math.cos(st.pitch), sp = Math.sin(st.pitch), cy = Math.cos(st.yaw), sn = Math.sin(st.yaw), f = [-cp * sn, cp * cy, -sp], r = [cy, sn, 0], u = [-sp * sn, sp * cy, cp], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const asp = canvas.width / canvas.height, tan = Math.tan(rad(mix(13, 1.2, st.flat))), mid = [.06 + st.pan[0], -.06 + st.pan[1], .5], edge = st.dims ? 1.2 : .25; let dist = 0;
    for (const x of [-2.7 - edge, 2.7 + edge]) for (const y of [-6.55 - edge, 6.5 + edge]) for (const z of [0, 1.3]) { const v = [x, y, z - .5]; dist = Math.max(dist, Math.abs(dot(v, r)) / (tan * asp) - dot(v, f), Math.abs(dot(v, u)) / tan - dot(v, f)); }
    dist = dist * 1.03 / st.zoom; const eye = mid.map((v, i) => v - f[i] * dist), n = Math.max(.05, dist - 16), F = dist + 16, A = (F + n) / (F - n), B = -2 * F * n / (F - n), row = [r.map(v => v / (tan * asp)), u.map(v => v / tan), f], t = row.map(q => -dot(q, eye));
    return { eye, f, r, u, tan, asp, dist, vp: [0, 1, 2].flatMap(i => [row[0][i], row[1][i], A * f[i], f[i]]).concat([t[0], t[1], A * t[2] + B, t[2]]) };
  }
  const project = (p, m = cam.vp) => { const c = [0, 1, 3].map(i => p[0] * m[i] + p[1] * m[4 + i] + p[2] * m[8 + i] + m[12 + i]); return [(c[0] / c[2] + 1) / 2 * canvas.clientWidth, (1 - c[1] / c[2]) / 2 * canvas.clientHeight, c[2]]; };
  const sunView = (() => { // straight-on view of the whole flat from the sun
    const z = SUN.map(v => -v), l = Math.hypot(z[0], z[1]), r = [-z[1] / l, z[0] / l, 0], u = [r[1] * z[2], -r[0] * z[2], r[0] * z[1] - r[1] * z[0]], k = 1 / 7.4;
    return [0, 1, 2].flatMap(i => [r[i] * k, u[i] * k, z[i] / 11, 0]).concat([0, 0, 0, 1]);
  })();

  function frame(time) {
    queued = false; if (!gl || !plan || !seen || document.hidden) { last = 0; return; }
    const dt = last ? Math.min(.05, (time - last) / 1000) : .016; last = time;
    if (playing) { st.now += dt / 17; if (st.now >= 1.06) { st.now = 2; play(false); } scanText(); }
    if (tween) tween(time);
    const dpr = Math.min(devicePixelRatio || 1, 2), W = Math.round(canvas.clientWidth * dpr), H = Math.round(canvas.clientHeight * dpr); if (!W) return;
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    cam = camera();
    const wall = [0, 0, 1, 0], one = [1, 1, 1], big = 9, shape = (p, at, box, lift, cut, now) => { gl.uniform4fv(p.u('at'), at); gl.uniform3fv(p.u('box'), box); gl.uniform1f(p.u('lift'), lift); gl.uniform1f(p.u('cut'), cut); gl.uniform1f(p.u('now'), now); };
    const live = items.map(o => ({ o, k: clamp((st.now - o.at * .95 - .04) / .03, 0, 1) })), body = (p, { o, k }) => shape(p, [...o.c, Math.cos(rad(o.a)), Math.sin(rad(o.a))], [o.s[0], o.s[1], (o.z[1] - o.z[0]) * ease(k)], o.z[0], big, big);
    const tri = m => { gl.bindVertexArray(m.vao); gl.drawArrays(gl.TRIANGLES, 0, m.n); }, stroke = (m, n = m.n) => { gl.bindVertexArray(m.vao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n); };
    const above = o => o.z[0] >= st.cut, colour = (c, u = 'tone') => gl.uniform3fv(solid.u(u), c);

    solid.use(); gl.uniform1i(solid.u('shade'), 0); gl.uniform3fv(solid.u('sun'), SUN); gl.uniformMatrix4fv(solid.u('sunvp'), false, sunView); gl.uniform1f(solid.u('ground'), 0);
    for (const pass of [0, 1]) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, pass ? null : shadow.box); gl.viewport(0, 0, pass ? W : shadow.size, pass ? H : shadow.size); gl.clear(gl.DEPTH_BUFFER_BIT | (pass ? gl.COLOR_BUFFER_BIT : 0));
      gl.bindTexture(gl.TEXTURE_2D, pass ? shadow.tex : null); gl.uniformMatrix4fv(solid.u('vp'), false, pass ? cam.vp : sunView);
      if (pass) { shape(solid, wall, one, 0, big, big); gl.uniform1f(solid.u('ground'), 1); colour(ink.floor); colour(ink.grid, 'cap'); tri(meshes.floor); gl.uniform1f(solid.u('ground'), 0); }
      colour(ink.wall); colour(ink.cap, 'cap'); shape(solid, wall, one, 0, st.cut, st.now); tri(meshes.wall);
      live.forEach(q => { if (!q.k || above(q.o)) return; const c = q.o.bad ? ink.bad : ink[GROUP[q.o.t] || 'other']; colour(c); colour(c.map(v => mix(v, 1, .16)), 'cap'); body(solid, q); tri(meshes.cube); });
    }
    line.use(); gl.uniformMatrix4fv(line.u('vp'), false, cam.vp); gl.uniform2f(line.u('half_'), W / 2, H / 2); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const pen = (c, a, w, front) => { gl.uniform4f(line.u('tint'), ...c, a); gl.uniform1f(line.u('wide'), w * dpr / 2); gl.uniform1f(line.u('near'), front ? 1 : .0008); };
    shape(line, wall, one, 0, st.cut, st.now); pen(ink.line, .75, 1.1); stroke(meshes.wallLine);
    live.forEach((q, i) => { if (!q.k) return; body(line, q); const on = i === st.sel || q.o.on === st.sel && st.sel >= 0; pen(on ? ink.pick : ink.line, on ? 1 : above(q.o) ? .4 : i === st.hover ? 1 : .7, on ? 3 : i === st.hover ? 2 : 1.1, on); stroke(meshes.cubeLine); });
    shape(line, wall, one, 0, big, big);
    if (st.dims && st.now >= 1) { pen(ink.dim, 1, 1.1); stroke(meshes.dims); }
    const free = []; gaps = st.sel >= 0 && st.now >= 1 ? room(st.sel) : [];
    if (gaps.length) { const z = Math.min(items[st.sel].z[0] + .04, 9); gaps.forEach(g => { free.push(...g.a, z, ...g.b, z, -1, -1); }); }
    if (st.points.length) { const [a, b] = st.points, c = .09; [a, b].forEach(p => { if (p) [[c, 0, 0], [0, c, 0], [0, 0, c]].forEach(d => free.push(...p.map((v, i) => v - d[i]), ...p.map((v, i) => v + d[i]), -1, -1)); }); if (b) free.push(...a, ...b, -1, -1); }
    if (free.length) { ruler?.free(); ruler = mesh(free, true); pen(ink.pick, 1, 2.2, true); stroke(ruler); }
    gl.disable(gl.BLEND); gl.bindVertexArray(null);
    write(); if (playing || tween) ask(); else last = 0;
  }
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(frame); } };

  // ---- words over the picture
  function write() {
    const want = [];
    if (st.points[1]) { const [a, b] = st.points; want.push({ p: a.map((v, i) => (v + b[i]) / 2), text: `≈ ${num(Math.hypot(...a.map((v, i) => v - b[i])))} m`, strong: true }); }
    gaps.forEach(g => want.push({ p: [(g.a[0] + g.b[0]) / 2, (g.a[1] + g.b[1]) / 2, items[st.sel].z[0]], text: `${num(g.d)} m`, strong: true }));
    if (st.dims && st.now >= 1) plan.dims.forEach(d => want.push({ p: d.p[2].map((v, i) => (v + d.p[3][i]) / 2), text: `≈${num(d.v, 1)}` }));
    while (labels.length < want.length) { const s = document.createElement('span'); layer.append(s); labels.push(s); }
    const taken = [], W = canvas.clientWidth, H = canvas.clientHeight;
    labels.forEach((s, i) => {
      const q = want[i]; let ok = Boolean(q);
      if (ok) { const [x, y] = project(q.p), w = q.text.length * 4.6 + 9; ok = x > w && x < W - w && y > 12 && y < H - 12 && !taken.some(t => Math.abs(t[0] - x) < t[2] + w && Math.abs(t[1] - y) < 23); if (ok) { taken.push([x, y, w]); if (s.textContent !== q.text) s.textContent = q.text; s.className = q.strong ? 'strong' : ''; s.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%)`; } }
      s.hidden = !ok;
    });
    const t = st.now; walker.hidden = !(t < 1); if (t < 1) { const [x, y] = project([...along(t), .05]); walker.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%)`; }
  }
  function along(t) { const w = plan.walk, d = w.slice(1).map((p, i) => Math.hypot(p[0] - w[i][0], p[1] - w[i][1])); let k = 0, s = clamp(t / .95, 0, 1) * d.reduce((a, b) => a + b, 0); while (k < d.length - 1 && s > d[k]) s -= d[k++]; return [0, 1].map(i => mix(w[k][i], w[k + 1][i], Math.min(1, s / d[k]))); }
  const scan = $('[data-scan]'), playBtn = $('[data-play]');
  function scanText() { const v = Math.round(clamp(st.now, 0, 1) * 100); scan.value = v; $('[data-scanout]').textContent = `${v} %`; }
  function play(on) {
    playing = on; if (on && st.now >= 1) { st.now = 0; choose(-1, true); }
    playBtn.textContent = on ? L('Pause', 'Pause') : st.now < 1 ? L('Continue the scan', 'Continuer le balayage') : L('Replay the scan', 'Rejouer le balayage');
    if (on) say(L('This is a replay: walls first, then the furniture. The app did not keep my real path, so the walk is one I drew through the doorways.', 'C’est une reprise : les murs d’abord, puis les meubles. L’application n’a pas gardé mon vrai trajet, alors j’en ai dessiné un qui passe par les portes.'));
    else tell(); scanText(); ask();
  }
  const say = t => { if (out.textContent !== t) out.textContent = t; };
  const join = a => (a.length > 1 ? `${a.slice(0, -1).join(', ')} ${L('and', 'et')} ${a.at(-1)}` : a[0]);
  function tell() {
    const n = items.filter(o => moved(o) && !(o.on >= 0)).length, bad = items.filter(o => o.bad).length; $('[data-back]').disabled = !n;
    $('[data-one]').hidden = st.sel < 0; if (playing) return;
    if (st.now < 1) { say(L(`The scan is ${Math.round(st.now * 100)} % done.`, `Le balayage est fait à ${Math.round(st.now * 100)} %.`)); return; }
    if (st.sel >= 0) { const o = items[st.sel], hit = o.bad; say(`${o.name}, ${size(o)}, ${L('height', 'hauteur')} ${num(o.z[1] - o.z[0])} m. ` + (hit ? L(`It does not fit here: it runs into ${join(hit)}.`, `Ça ne rentre pas ici : chevauchement avec ${join(hit)}.`) : moved(o) ? L('It fits here.', 'Ça rentre ici.') : L('This is where the scan found it. Drag it to move it.', 'C’est là que le balayage l’a trouvé. Glissez pour déplacer.'))); return; }
    if (st.measure) { say(st.points.length === 2 ? L('Tap again to start another measurement.', 'Touchez encore pour recommencer une mesure.') : st.points.length ? L('Now tap the second point.', 'Touchez maintenant le deuxième point.') : L('Tap two points to measure between them.', 'Touchez deux points pour mesurer entre les deux.')); return; }
    const pieces = L(`${n} ${n > 1 ? 'pieces' : 'piece'} moved`, `${n} ${n > 1 ? 'meubles déplacés' : 'meuble déplacé'}`);
    say(!n ? L('Drag a piece of furniture to move it. Drag anywhere else to turn the view.', 'Glissez un meuble pour le déplacer. Glissez ailleurs pour tourner la vue.') : bad ? L(`${pieces}, ${bad} in red ${bad > 1 ? 'do' : 'does'} not fit.`, `${pieces}, dont ${bad} en rouge qui ne ${bad > 1 ? 'rentrent' : 'rentre'} pas.`) : L(`${pieces}, and everything fits.`, `${pieces}, et tout rentre.`));
  }
  const judge = () => { items.forEach((o, i) => { const hit = !(o.on >= 0) && moved(o) ? clash(i) : []; o.bad = hit.length ? hit : null; }); items.forEach(o => { if (o.on >= 0) o.bad = items[o.on].bad; }); };
  const change = () => { judge(); tell(); ask(); };
  function choose(i, quiet) { if (i >= 0 && items[i].on >= 0) i = items[i].on; st.sel = i; list.value = i < 0 ? '' : i; if (!quiet) tell(); else $('[data-one]').hidden = i < 0; ask(); }

  // ---- pointing
  function ray(e) { const b = canvas.getBoundingClientRect(), x = (2 * (e.clientX - b.left) / b.width - 1) * cam.tan * cam.asp, y = (1 - 2 * (e.clientY - b.top) / b.height) * cam.tan; return cam.f.map((v, i) => v + x * cam.r[i] + y * cam.u[i]); }
  const onPlane = (d, z) => { const t = (z - cam.eye[2]) / d[2]; return d[2] < 0 ? cam.eye.map((v, i) => v + d[i] * t) : null; };
  function through(p, z0, z1, d) {
    const o = cam.eye; let a = (z1 - o[2]) / d[2], b = (z0 - o[2]) / d[2]; if (a > b) [a, b] = [b, a];
    for (let i = 0; i < p.length; i++) { const q = p[(i + 1) % p.length], n = [q[1] - p[i][1], p[i][0] - q[0]], den = d[0] * n[0] + d[1] * n[1], t = ((p[i][0] - o[0]) * n[0] + (p[i][1] - o[1]) * n[1]) / den; if (den < 0) a = Math.max(a, t); else if (den > 0) b = Math.min(b, t); else if ((o[0] - p[i][0]) * n[0] + (o[1] - p[i][1]) * n[1] > 0) return null; }
    return a < b && a > 0 ? a : null;
  }
  function hit(e) {
    const d = ray(e); let best = { t: Infinity, i: -1 }; const floor = onPlane(d, 0); if (floor) best = { t: (0 - cam.eye[2]) / d[2], i: -1, z: [0] };
    const test = (p, z, i) => { const t = through(p, z[0], z[1], d); if (t !== null && t < best.t) best = { t, i, p, z }; };
    plan.walls.forEach(w => w.z.forEach(z => { if (z[0] < st.cut && st.now > w.t) test(w.p, [z[0], Math.min(z[1], st.cut)], -1); }));
    items.forEach((o, i) => { if (o.z[0] < st.cut && st.now > o.at) test(corners(o), o.z, i); });
    best.at = best.t < Infinity ? cam.eye.map((v, k) => v + d[k] * best.t) : null; return best;
  }
  function mark(e) {
    const h = hit(e); if (!h.at) return; let p = h.at; const b = canvas.getBoundingClientRect(), m = [e.clientX - b.left, e.clientY - b.top];
    if (h.p) { let near = 16; h.p.forEach(c => [h.z[0], h.z[1]].forEach(z => { const q = project([...c, z]), d = Math.hypot(q[0] - m[0], q[1] - m[1]); if (d < near) { near = d; p = [...c, z]; } })); }
    st.points = st.points.length === 1 ? [st.points[0], p] : [p]; tell(); ask();
  }

  const fingers = new Map(); let drag = null, tap = null;
  const zoom = k => { st.zoom = clamp(st.zoom * k, .7, 6); ask(); };
  const turn = (x, y) => { st.yaw += x; st.pitch = clamp(st.pitch + y, rad(12), rad(90)); st.flat = 0; topText(); ask(); };
  const slide = (x, y) => { const k = 2 * cam.dist * cam.tan / canvas.clientHeight, up = Math.max(.35, Math.sin(st.pitch)), c = Math.cos(st.yaw), s = Math.sin(st.yaw); y /= up; st.pan = [clamp(st.pan[0] - (x * c + y * s) * k, -3, 3), clamp(st.pan[1] - (x * s - y * c) * k, -7, 7)]; ask(); };
  canvas.addEventListener('pointerdown', e => {
    if (!plan || !gl) return; tween = 0; fingers.set(e.pointerId, [e.clientX, e.clientY]); canvas.setPointerCapture(e.pointerId); tip.hidden = true;
    tap = fingers.size === 1 && !e.button ? [e.clientX, e.clientY] : null; drag = null; if (!tap || st.measure || e.shiftKey) return;
    let { i } = hit(e); if (i < 0) return; if (items[i].on >= 0) i = items[i].on; if (st.now < 1) return;
    choose(i); const z = items[i].z[0], p = onPlane(ray(e), z); if (p) drag = { i, z, off: [items[i].c[0] - p[0], items[i].c[1] - p[1]] };
  });
  canvas.addEventListener('touchstart', e => { if (plan && gl && e.touches.length === 1 && !st.measure && st.now >= 1 && hit(e.touches[0]).i >= 0) e.preventDefault(); }, { passive: false });
  canvas.addEventListener('pointermove', e => {
    if (!plan || !gl || !cam) return; const was = fingers.get(e.pointerId), now = [e.clientX, e.clientY];
    if (!was) { if (e.pointerType !== 'touch') hover(e); return; }
    if (tap && Math.hypot(now[0] - tap[0], now[1] - tap[1]) > 5) tap = null;
    const dx = now[0] - was[0], dy = now[1] - was[1], other = [...fingers].find(([k]) => k !== e.pointerId); if (tap) return; fingers.set(e.pointerId, now);
    if (other) { const d = p => Math.hypot(p[0] - other[1][0], p[1] - other[1][1]); zoom(d(now) / (d(was) || 1)); slide(dx / 2, dy / 2); }
    else if (drag) { const p = onPlane(ray(e), drag.z); if (p) { set(drag.i, [p[0] + drag.off[0], p[1] + drag.off[1]], items[drag.i].a); settle(drag.i); change(); } }
    else if (e.shiftKey || e.buttons & 2 || st.flat > .5) slide(dx, dy); else turn(-dx * .008, e.pointerType === 'touch' ? 0 : dy * .008);
  });
  canvas.addEventListener('pointerup', e => { if (tap && plan) { if (st.measure) mark(e); else if (!drag) choose(-1); else if (e.pointerType === 'touch') hover(e); } });
  ['pointerup', 'pointercancel'].forEach(t => canvas.addEventListener(t, e => { fingers.delete(e.pointerId); drag = tap = null; }));
  canvas.addEventListener('pointerleave', () => { tip.hidden = true; if (st.hover >= 0) { st.hover = -1; ask(); } });
  function hover(e) {
    const { i } = hit(e), b = canvas.getBoundingClientRect(); if (i !== st.hover) { st.hover = i; ask(); } canvas.style.cursor = st.measure ? 'crosshair' : i >= 0 ? 'move' : '';
    tip.hidden = i < 0; if (i < 0) return; const o = items[i]; tip.textContent = `${o.name}, ${size(o)}`; const w = tip.offsetWidth;
    tip.style.transform = `translate(${clamp(e.clientX - b.left - w / 2, 4, b.width - w - 4)}px, ${Math.max(4, e.clientY - b.top - 46)}px)`;
  }
  canvas.addEventListener('contextmenu', e => { if (plan) e.preventDefault(); });
  canvas.addEventListener('wheel', e => { if (plan && (e.ctrlKey || e.metaKey)) { e.preventDefault(); zoom(Math.exp(-e.deltaY * .003)); } }, { passive: false });

  // ---- moving without dragging: directions follow the picture, snapped to the nearest wall direction
  function step(x, y, far = .05) { const i = st.sel; if (i < 0) return; const q = Math.round(st.yaw / (Math.PI / 2)) * Math.PI / 2, c = Math.round(Math.cos(q)), s = Math.round(Math.sin(q)), o = items[i]; set(i, [o.c[0] + (x * c - y * s) * far, o.c[1] + (x * s + y * c) * far], o.a); change(); }
  const quarter = () => { if (st.sel >= 0) { set(st.sel, items[st.sel].c, items[st.sel].a + 90); change(); } };
  const restore = i => { set(i, items[i].home.c, items[i].home.a); change(); };
  canvas.addEventListener('keydown', e => {
    if (!plan || e.ctrlKey || e.metaKey || e.altKey) return; const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key], low = e.key.toLowerCase();
    if (k) { if (st.sel >= 0) step(...k, e.shiftKey ? .25 : .05); else turn(k[0] * .09, k[1] * .06); }
    else if (low === 'n' && st.now >= 1) { const free = items.map((_, i) => i).filter(i => !(items[i].on >= 0)), at = free.indexOf(st.sel); choose(free[(at + (e.shiftKey ? free.length - (at < 0 ? 0 : 1) : 1)) % free.length]); }
    else if (low === 'r' && st.sel >= 0) quarter(); else if (e.key === 'Escape' && st.sel >= 0) choose(-1); else if (e.key === '+' || e.key === '=') zoom(1.2); else if (e.key === '-') zoom(1 / 1.2); else return;
    e.preventDefault();
  });

  // ---- controls
  const top = $('[data-top]'), topText = () => { top.textContent = st.flat > .5 ? L('Back to 3D', 'Revenir en 3D') : L('From above', 'Vue de dessus'); };
  function fly(to) {
    const from = { yaw: st.yaw, pitch: st.pitch, flat: st.flat, zoom: st.zoom, pan: st.pan }, spin = Math.round((from.yaw - to.yaw) / (2 * Math.PI)) * 2 * Math.PI, end = { ...to, yaw: to.yaw + spin }; let t0 = 0;
    const at = k => { ['yaw', 'pitch', 'flat', 'zoom'].forEach(n => { st[n] = mix(from[n], end[n], k); }); st.pan = from.pan.map((v, i) => mix(v, end.pan[i], k)); };
    if (calm()) { at(1); topText(); ask(); return; }
    tween = t => { t0 ||= t; const k = Math.min(1, (t - t0) / 800); at(ease(k)); if (k === 1) { tween = 0; topText(); } }; st.flat = to.flat > .5 ? Math.max(st.flat, .001) : st.flat; ask();
    top.textContent = to.flat > .5 ? L('Back to 3D', 'Revenir en 3D') : L('From above', 'Vue de dessus');
  }
  const home = () => (canvas.clientWidth < canvas.clientHeight * 1.1 ? { ...HOME, yaw: rad(24), pitch: rad(54) } : HOME);
  const above = () => ({ yaw: canvas.clientWidth > canvas.clientHeight ? rad(90) : 0, pitch: rad(90), flat: 1, zoom: 1, pan: [0, 0] });
  const on = (s, t, fn) => $(s).addEventListener(t, e => fn(e.target));
  top.addEventListener('click', () => fly(st.flat > .5 ? home() : above()));
  playBtn.addEventListener('click', () => play(!playing));
  on('[data-scan]', 'input', i => { if (playing) play(false); st.now = i.value >= 100 ? 2 : i.value / 100; if (st.now < 1) choose(-1, true); play(false); });
  on('[data-cutwall]', 'input', i => { st.cut = Number(i.value); cutText(); ask(); });
  const cutText = () => { const t = st.cut >= 3.19 ? L('full height', 'pleine hauteur') : `${num(st.cut, 1)} m`; $('[data-cutout]').textContent = t; $('[data-cutwall]').setAttribute('aria-valuetext', t); };
  on('[data-dims]', 'change', i => { st.dims = i.checked; ask(); });
  on('[data-measure]', 'change', i => { st.measure = i.checked; st.points = []; if (i.checked) choose(-1, true); tell(); ask(); });
  list.addEventListener('change', () => { if (st.now < 1) { st.now = 2; play(false); } choose(list.value === '' ? -1 : Number(list.value)); });
  $$('[data-step]').forEach(b => b.addEventListener('click', () => step(...b.dataset.step.split(',').map(Number), .1)));
  $('[data-turn]').addEventListener('click', quarter);
  $('[data-restore]').addEventListener('click', () => { if (st.sel >= 0) restore(st.sel); });
  $('[data-back]').addEventListener('click', () => { items.forEach(o => { o.c = o.home.c; o.a = o.home.a; }); change(); });
  $$('[data-zoom]').forEach(b => b.addEventListener('click', () => zoom(Number(b.dataset.zoom))));
  $('[data-reset]').addEventListener('click', () => fly(home()));

  $('[data-go]').addEventListener('click', async e => {
    const go = e.currentTarget; if (go.disabled) return; go.disabled = true; say(L('Loading the plan…', 'Chargement du plan…'));
    try { if (!plan) { const r = await fetch(root.dataset.src); if (!r.ok) throw new Error(r.status); const p = await r.json(); if (!gl && !setup()) return; plan = p; build(); } }
    catch (err) { console.warn(err); plan = null; go.disabled = false; say(L('The plan did not load. Check the connection and try again.', 'Le plan n’a pas pu être chargé. Vérifiez la connexion et réessayez.')); return; }
    root.classList.add('is-running'); $$('[data-live]').forEach(el => { el.hidden = false; }); Object.assign(st, home()); cutText(); topText(); canvas.focus({ preventScroll: true });
    if (calm()) { play(false); } else { st.now = 0; play(true); }
  });
  new MutationObserver(() => { theme(); ask(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) ask(); }).observe(canvas);
  document.addEventListener('visibilitychange', ask);
  new ResizeObserver(ask).observe(canvas);
})();
