// Four toys computed by the Dimension crates (Rust, converted to JavaScript modules) and drawn with WebGL 2.
(() => {
  const root = document.querySelector('[data-lab="dimension"]');
  if (!root) return;
  const fr = document.documentElement.lang.startsWith('fr'), L = (en, f) => (fr ? f : en), $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
  const canvas = $('canvas'), out = $('[data-out]'), hint = $('[data-hint]'), go = $('[data-go]'), poster = $('.demo-poster');
  const num = (x, d = 0) => x.toLocaleString(fr ? 'fr-CA' : 'en-CA', { minimumFractionDigits: d, maximumFractionDigits: d });
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], sub = (a, b) => add(a, b, -1), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], len = a => Math.hypot(...a), unit = a => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  root.hidden = false;

  /* ---------- drawing ---------- */
  const VS = `#version 300 es
layout(location=0) in vec3 p; layout(location=1) in vec3 n; layout(location=2) in vec3 c; layout(location=3) in vec4 r0; layout(location=4) in vec4 r1; layout(location=5) in vec4 r2; layout(location=6) in vec3 tint;
uniform mat4 vp, lvp; out vec3 N, W, C; out vec4 S;
void main(){ vec4 q=vec4(p,1.); W=vec3(dot(r0,q),dot(r1,q),dot(r2,q)); vec3 k=r0.xyz*r0.xyz+r1.xyz*r1.xyz+r2.xyz*r2.xyz, m=n/k; N=vec3(dot(r0.xyz,m),dot(r1.xyz,m),dot(r2.xyz,m)); C=c*tint; S=lvp*vec4(W,1.); gl_Position=vp*vec4(W,1.); }`;
  const FS = `#version 300 es
precision highp float; precision highp sampler2DShadow;
in vec3 N, W, C; in vec4 S; uniform sampler2DShadow map; uniform vec3 eye; uniform float soft, lines, catcher, alpha; out vec4 o;
float lit(){ vec3 q=S.xyz/S.w*.5+.5; if(any(greaterThan(abs(q-.5),vec3(.5)))) return 1.; float s=0.; for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++) s+=texture(map,vec3(q.xy+vec2(x,y)*1.6/1536.,q.z-.0012)); return s/9.; }
void main(){ float sh=lit(); if(catcher>0.){ o=vec4(0,0,0,(1.-sh)*catcher*smoothstep(7.,3.,length(W.xz))); return; }
  vec3 n=normalize(N), v=normalize(eye-W), l=normalize(vec3(.45,1.,.75)); if(dot(n,v)<0.) n=-n;
  float d=dot(n,l), k=mix(max(d,0.)*sh, max((d+.7)/1.7,0.)*(.45+.55*sh), soft); vec3 c=pow(C,vec3(2.2));
  if(lines>0.){ float h=W.y*lines, f=abs(fract(h-.5)-.5)/max(fwidth(h),1e-4); c*=mix(1.,mix(.55,1.,smoothstep(.2,1.3,f)),step(.25,n.y)); }
  c*=mix(vec3(.24,.24,.23),vec3(.50,.54,.58),n.y*.5+.5)+vec3(1.12,1.05,.95)*k;
  c+=pow(max(dot(n,normalize(l+v)),0.),mix(40.,90.,soft))*mix(.10,.55,soft)*sh+soft*c*pow(1.-max(dot(n,v),0.),3.)*.9;
  o=vec4(pow(clamp(c,0.,1.),vec3(1./2.2)),1.)*alpha; }`;
  const DARK = '#version 300 es\nprecision mediump float; void main(){}';
  const SIZE = 1536;
  let gl, main, depth, shadow, shadowFbo;
  const view = { yaw: .5, pitch: .3, dist: 8, at: [0, 1, 0], reach: 4 };
  function program(fs) {
    const p = gl.createProgram();
    [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, fs]].forEach(([t, s]) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); gl.attachShader(p, x); });
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const u = {}; for (const k of ['vp', 'lvp', 'map', 'eye', 'soft', 'lines', 'catcher', 'alpha']) u[k] = gl.getUniformLocation(p, k);
    return { p, u };
  }
  function setup() {
    gl = canvas.getContext('webgl2', { antialias: true, alpha: true, preserveDrawingBuffer: true });
    if (!gl) return false;
    main = program(FS); depth = program(DARK);
    shadow = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, shadow); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, SIZE, SIZE);
    [[gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(([k, v]) => gl.texParameteri(gl.TEXTURE_2D, k, v));
    shadowFbo = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, shadowFbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, shadow, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE);
    gl.enable(gl.DEPTH_TEST); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    return true;
  }
  // A mesh with a list of copies. `v` holds position, normal, colour for each vertex.
  function batch(v, idx, opt = {}) {
    const b = { vao: gl.createVertexArray(), vb: gl.createBuffer(), ib: gl.createBuffer(), xb: gl.createBuffer(), count: idx.length, copies: 0, data: [], stale: false, ...opt };
    gl.bindVertexArray(b.vao); gl.bindBuffer(gl.ARRAY_BUFFER, b.vb); gl.bufferData(gl.ARRAY_BUFFER, v, gl.DYNAMIC_DRAW);
    for (let i = 0; i < 3; i++) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 36, i * 12); }
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, b.ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW); gl.bindBuffer(gl.ARRAY_BUFFER, b.xb);
    for (let i = 3; i < 7; i++) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, i < 6 ? 4 : 3, gl.FLOAT, false, 60, (i - 3) * 16); gl.vertexAttribDivisor(i, 1); }
    gl.bindVertexArray(null);
    b.clear = () => { b.data.length = 0; b.stale = true; return b; };
    b.put = (at, s, col, m) => { const [x, y, z] = typeof s === 'number' ? [s, s, s] : s; m ? b.data.push(m[0] * x, m[3] * y, m[6] * z, at[0], m[1] * x, m[4] * y, m[7] * z, at[1], m[2] * x, m[5] * y, m[8] * z, at[2], ...col) : b.data.push(x, 0, 0, at[0], 0, y, 0, at[1], 0, 0, z, at[2], ...col); b.stale = true; return b; };
    b.shape = w => { gl.bindBuffer(gl.ARRAY_BUFFER, b.vb); gl.bufferData(gl.ARRAY_BUFFER, w, gl.DYNAMIC_DRAW); };
    b.free = () => { gl.deleteVertexArray(b.vao); [b.vb, b.ib, b.xb].forEach(x => gl.deleteBuffer(x)); };
    return b;
  }
  const grid = (cols, rows, fn) => { const v = [], idx = []; for (let j = 0; j <= rows; j++) for (let i = 0; i <= cols; i++) v.push(...fn(i / cols, j / rows), 1, 1, 1); for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const a = j * (cols + 1) + i, b = a + cols + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); } return [new Float32Array(v), new Uint32Array(idx)]; };
  const ball = opt => batch(...grid(32, 20, (u, w) => { const a = u * Math.PI * 2, b = w * Math.PI, p = [Math.sin(b) * Math.cos(a), Math.cos(b), Math.sin(b) * Math.sin(a)]; return [...p, ...p]; }), opt);
  const tube = (k, opt) => batch(...grid(24, 1, (u, w) => { const a = u * Math.PI * 2, r = 1 + (k - 1) * w; return [r * Math.cos(a), w, r * Math.sin(a), Math.cos(a), 0, Math.sin(a)]; }), opt);
  const box = opt => { const v = [], idx = []; [[0, 1, 2], [1, 2, 0], [2, 0, 1]].forEach(([a, b, c]) => [-1, 1].forEach(s => { const at = v.length / 9; [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([x, y]) => { const p = [0, 0, 0], n = [0, 0, 0]; p[a] = s; p[b] = x; p[c] = y; n[a] = s; v.push(...p, ...n, 1, 1, 1); }); idx.push(at, at + 1, at + 2, at, at + 2, at + 3); })); return batch(new Float32Array(v), new Uint32Array(idx), opt); };
  const upright = d => { const y = unit(d), x = unit(cross(Math.abs(y[1]) > .95 ? [1, 0, 0] : [0, 1, 0], y)); return [...x, ...y, ...cross(x, y)]; };
  const turned = (w, x, y, z) => [1 - 2 * (y * y + z * z), 2 * (x * y + w * z), 2 * (x * z - w * y), 2 * (x * y - w * z), 1 - 2 * (x * x + z * z), 2 * (y * z + w * x), 2 * (x * z + w * y), 2 * (y * z - w * x), 1 - 2 * (x * x + y * y)];
  const mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k]; return o; };
  function camera() {
    const back = [Math.sin(view.yaw) * Math.cos(view.pitch), Math.sin(view.pitch), Math.cos(view.yaw) * Math.cos(view.pitch)], a = canvas.width / canvas.height || 1.6;
    const d = view.dist * Math.max(1, 1.18 / a), eye = add(view.at, back, d), f = [-back[0], -back[1], -back[2]], r = unit(cross(f, [0, 1, 0])), u = cross(r, f), t = 1 / Math.tan(.3), n = .5, z = 60;
    const v = new Float32Array([r[0], u[0], back[0], 0, r[1], u[1], back[1], 0, r[2], u[2], back[2], 0, -dot(r, eye), -dot(u, eye), -dot(back, eye), 1]);
    return { eye, f, r, u, a, t, vp: mul(new Float32Array([t / a, 0, 0, 0, 0, t, 0, 0, 0, 0, (z + n) / (n - z), -1, 0, 0, 2 * z * n / (n - z), 0]), v) };
  }
  function sunlight() {
    const b = unit([.45, 1, .75]), r = unit(cross([0, 1, 0], b)), u = cross(b, r), R = view.reach, c = view.at;
    return new Float32Array([r[0] / R, u[0] / R, -b[0] / (R * 2), 0, r[1] / R, u[1] / R, -b[1] / (R * 2), 0, r[2] / R, u[2] / R, -b[2] / (R * 2), 0, -dot(r, c) / R, -dot(u, c) / R, dot(b, c) / (R * 2), 1]);
  }
  let floor;
  function paint(list) {
    const dpr = Math.min(devicePixelRatio || 1, 2), w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr); if (!w) return;
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    const cam = camera(), lvp = sunlight(); floor ??= batch(...grid(1, 1, (u, v) => [u * 20 - 10, 0, v * 20 - 10, 0, 1, 0])).put([0, 0, 0], 1, [1, 1, 1]);
    for (const b of [...list, floor]) if (b.stale) { gl.bindBuffer(gl.ARRAY_BUFFER, b.xb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(b.data), gl.DYNAMIC_DRAW); b.copies = b.data.length / 15; b.stale = false; }
    const draw = b => { gl.bindVertexArray(b.vao); gl.drawElementsInstanced(gl.TRIANGLES, b.count, gl.UNSIGNED_INT, 0, b.copies); };
    gl.bindFramebuffer(gl.FRAMEBUFFER, shadowFbo); gl.viewport(0, 0, SIZE, SIZE); gl.clear(gl.DEPTH_BUFFER_BIT); gl.useProgram(depth.p); gl.uniformMatrix4fv(depth.u.vp, false, lvp); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.5, 3);
    list.forEach(b => { if (!b.flat) draw(b); });
    gl.disable(gl.POLYGON_OFFSET_FILL); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const u = main.u; gl.useProgram(main.p); gl.uniformMatrix4fv(u.vp, false, cam.vp); gl.uniformMatrix4fv(u.lvp, false, lvp); gl.uniform3fv(u.eye, cam.eye); gl.uniform1i(u.map, 0); gl.bindTexture(gl.TEXTURE_2D, shadow); gl.uniform1f(u.catcher, 0);
    for (const b of list) { gl.uniform1f(u.soft, b.soft || 0); gl.uniform1f(u.lines, b.lines || 0); gl.uniform1f(u.alpha, b.alpha || 1); if (b.alpha) gl.enable(gl.BLEND); draw(b); gl.disable(gl.BLEND); }
    gl.uniform1f(u.catcher, document.documentElement.classList.contains('dark') ? .5 : .24); gl.enable(gl.BLEND); gl.depthMask(false); draw(floor); gl.depthMask(true); gl.disable(gl.BLEND);
  }
  const TEAL = [.16, .55, .50], RUST = [.86, .42, .17], CREAM = [.93, .90, .84], SLATE = [.45, .54, .61], SAND = [.85, .72, .45];

  /* ---------- the four toys: each takes its Rust module and returns what the page needs ---------- */
  const floats = (m, p, n) => new Float32Array(m.memory.buffer, p, n);
  // Where a ray meets the upright plane through `p` that faces the visitor.
  const onPlane = (ray, p) => { const k = dot(ray.f, ray.d); return add(ray.o, ray.d, dot(sub(p, ray.o), ray.f) / k); };

  function arms(m, set) {
    const joints = ball(), dark = ball({ soft: .5 }), base = tube(.86); let links, target = [1.2, 1.9, .9], soft = [...target], n, k, state = 1, last = 0, near = true, t = 0;
    Object.assign(view, { yaw: .45, pitch: .24, dist: 7, at: [0, 1.3, 0], reach: 3.8 });
    const R = .24, foot = i => { const a = i / set.arms * Math.PI * 2, r = set.arms > 1 ? .55 : 0; return [r * Math.sin(a), 0, r * Math.cos(a)]; };
    const build = () => { n = set.links; k = Math.pow(.4, 1 / n); links?.free(); links = tube(k); m.reset(set.arms, n, 3, .55); state = 1; };
    const clampBall = p => [clamp(p[0], -2.6, 2.6), clamp(p[1], R, 3), clamp(p[2], -2.6, 2.6)];
    build();
    return {
      change: key => { if (key !== 'solver') build(); },
      step(dt) {
        t += dt; if (set.auto) target = [1.9 * Math.sin(t * .9), 1.7 + .9 * Math.sin(t * 1.7), 1.5 * Math.cos(t * .6)];
        soft = add(soft, sub(target, soft), Math.min(1, dt * 9)); last = 0;
        for (let i = 0; i < set.arms; i++) { const g = add(soft, unit(sub(foot(i), soft)), R * .9); last = Math.max(last, m.reach(i, set.solver, g[0], g[1], g[2], set.solver === 1 ? 3 : 6)); }
        const moved = len(sub(target, soft)) > .002; state = moved || set.auto ? 1 : state - (last > .02 ? .01 : .05); if (!moved && state < .7 || last < .04) near = last < .04;
        return state > 0;
      },
      draw() {
        const p = floats(m, m.nodes(), m.count() * 3), at = i => [p[i * 3], p[i * 3 + 1], p[i * 3 + 2]]; joints.clear(); links.clear(); dark.clear(); base.clear();
        for (let a = 0; a < set.arms; a++) {
          base.put(foot(a), [.27, .07, .27], SLATE); joints.put(add(foot(a), [0, .07, 0]), [.232, .03, .232], SLATE);
          for (let i = 0; i <= n; i++) { const r = .15 * Math.pow(k, i), c = at(a * (n + 1) + i); if (i) joints.put(c, r * 1.22, i === n ? SLATE : CREAM); if (i < n) { const d = sub(at(a * (n + 1) + i + 1), c); links.put(c, [r, len(d), r], TEAL, upright(d)); } }
        }
        dark.put(soft, R, RUST); return [joints, links, dark, base];
      },
      say: () => (near ? (set.arms > 1 ? L(`All ${set.arms} arms touch the ball.`, `Les ${set.arms} bras touchent la balle.`) : L('The arm touches the ball.', 'Le bras touche la balle.')) : L('The ball is too far: the arms stretch as close as they can.', 'La balle est trop loin : les bras s’étirent autant qu’ils le peuvent.')),
      grab: ray => { const o = sub(target, ray.o), s = dot(o, ray.d); return len(sub(o, [ray.d[0] * s, ray.d[1] * s, ray.d[2] * s])) < R * (ray.touch ? 2.4 : 1.7); },
      drag: ray => { set.auto = false; $('[data-set="auto"]').checked = false; target = clampBall(onPlane(ray, target)); },
      key: (x, y, cam) => { set.auto = false; $('[data-set="auto"]').checked = false; target = clampBall(add(add(target, cam.r, x * .18), [0, 1, 0], y * .18)); },
      free: () => [joints, dark, base, links].forEach(b => b.free())
    };
  }

  // Catmull–Clark rounding of the outside of a jelly: the connections are fixed, only the points move.
  function rounding(quads, n) {
    const edges = new Map(), q2 = [], val = new Float32Array(n), F = quads.length / 4;
    const edge = (a, b, f) => { const key = Math.min(a, b) * 65536 + Math.max(a, b); let e = edges.get(key); if (!e) { e = { i: edges.size, a, b, f: [] }; edges.set(key, e); } e.f.push(f); return e.i; };
    for (let f = 0; f < F; f++) { const v = quads.slice(f * 4, f * 4 + 4), e = v.map((x, i) => edge(x, v[(i + 1) % 4], f)); v.forEach((x, i) => { val[x]++; q2.push([x, e[i], f, e[(i + 3) % 4]]); }); }
    const E = [...edges.values()], out = q2.flatMap(([x, a, f, b]) => [x, n + a, n + E.length + f, n + b]);
    return { quads: out, n: n + E.length + F, run(P, O) {
      O.fill(0);
      for (let c = 0; c < 3; c++) {
        for (let f = 0; f < F; f++) { let s = 0; for (let i = 0; i < 4; i++) s += P[quads[f * 4 + i] * 3 + c]; s /= 4; O[(n + E.length + f) * 3 + c] = s; for (let i = 0; i < 4; i++) { const v = quads[f * 4 + i]; O[v * 3 + c] += s / val[v]; } }
        for (const e of E) { const a = P[e.a * 3 + c], b = P[e.b * 3 + c]; O[(n + e.i) * 3 + c] = (a + b + O[(n + E.length + e.f[0]) * 3 + c] + O[(n + E.length + e.f[1]) * 3 + c]) / 4; O[e.a * 3 + c] += (a + b) / val[e.a]; O[e.b * 3 + c] += (a + b) / val[e.b]; }
        for (let v = 0; v < n; v++) O[v * 3 + c] = (O[v * 3 + c] + (val[v] - 3) * P[v * 3 + c]) / val[v];
      }
    } };
  }
  function jelly(m, set) {
    const N = 2, S = N + 1, CELL = .27, HALF = 1.75, MAX = 8, RB = .24, colours = [TEAL, RUST, SAND, [.35, .50, .72]];
    Object.assign(view, { yaw: .6, pitch: .34, dist: 7.6, at: [0, .75, 0], reach: 3.6 });
    // Skin of the block of points: its vertices, and its squares.
    const id = (x, y, z) => (z * S + y) * S + x, skin = [], back = new Map(), quads = [];
    const v = i => { if (!back.has(i)) { back.set(i, skin.length); skin.push(i); } return back.get(i); };
    for (const s of [0, N]) for (let a = 0; a < N; a++) for (let b = 0; b < N; b++) for (const f of [(p, q) => id(s, p, q), (p, q) => id(q, s, p), (p, q) => id(p, q, s)]) { const c = [f(a, b), f(a + 1, b), f(a + 1, b + 1), f(a, b + 1)].map(v); quads.push(...(s ? c : c.reverse())); }
    const one = rounding(quads, skin.length), two = rounding(one.quads, one.n), P0 = new Float32Array(skin.length * 3), P1 = new Float32Array(one.n * 3), P2 = new Float32Array(two.n * 3), tris = [];
    for (let i = 0; i < two.quads.length; i += 4) { const [a, b, c, d] = two.quads.slice(i, i + 4); tris.push(a, b, c, a, c, d); }
    const balls = ball({ soft: .25 }), rim = box().clear(); let list = [], held = null, quiet = 0;
    [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([x, z]) => rim.put([x * (HALF + .03), .05, z * (HALF + .03)], [x ? .03 : HALF + .06, .05, z ? .03 : HALF + .06], SLATE));
    const say = () => { const j = list.filter(b => b.mesh).length, r = list.length - j; return L(`${j} ${j === 1 ? 'jelly' : 'jellies'} and ${r} ${r === 1 ? 'ball' : 'balls'} in the tray.`, `${j} ${j > 1 ? 'gelées' : 'gelée'} et ${r} ${r > 1 ? 'billes' : 'bille'} dans le bac.`) + (list.length >= MAX ? L(' It is full.', ' Il est plein.') : ''); };
    const full = () => $$('[data-do="jelly"], [data-do="ball"]').forEach(b => { b.disabled = list.length >= MAX; });
    const drop = (kind, x = Math.random() * 1.6 - .8, y = 2.6, z = Math.random() * 1.6 - .8) => {
      if (list.length >= MAX) return; const first = m.count ? list.reduce((s, b) => s + b.count, 0) : 0;
      if (kind === 'ball') { m.add_ball(RB, 8, x, y, z); list.push({ first, count: 1 }); }
      else { m.add_jelly(N, CELL, x, y, z, Math.random() * 1.5); const w = new Float32Array(two.n * 9), c = colours[list.filter(b => b.mesh).length % colours.length]; list.push({ first, count: S ** 3, w, mesh: batch(w, new Uint32Array(tris), { soft: 1 }).put([0, 0, 0], 1, c) }); }
      full(); quiet = 0;
    };
    const start = () => { list.forEach(b => b.mesh?.free()); list = []; m.reset(HALF, 3, 4, .03); m.set_material(set.firm, set.gravity); drop('jelly', -.55, .15, .1); drop('jelly', .5, .2, -.45); drop('jelly', -.1, 1.2, -.1); drop('ball', .75, 1.6, .75); };
    start();
    return {
      change: () => { m.set_material(set.firm, set.gravity); quiet = 0; }, do: a => (a === 'again' ? start() : drop(a)), say,
      step(dt) { if (held) m.grab(held.point, ...held.to); m.step(dt); const p = floats(m, m.points(), m.count() * 4); let fast = 0; if (!held) { this.old ??= []; for (let i = 0; i < p.length; i += 4) { fast = Math.max(fast, Math.abs(p[i] - this.old[i]) || 0, Math.abs(p[i + 1] - this.old[i + 1]) || 0); if (this.old.length <= i) fast = 1; } this.old = [...p]; } quiet = held || fast > .0008 ? 0 : quiet + 1; return quiet < 40; },
      draw() {
        const p = floats(m, m.points(), m.count() * 4); balls.clear();
        for (const b of list) {
          if (!b.mesh) { balls.put([p[b.first * 4], p[b.first * 4 + 1], p[b.first * 4 + 2]], RB, CREAM); continue; }
          skin.forEach((s, i) => { for (let c = 0; c < 3; c++) P0[i * 3 + c] = p[(b.first + s) * 4 + c]; }); one.run(P0, P1); two.run(P1, P2);
          const w = b.w.fill(0), q = two.quads;
          for (let i = 0; i < q.length; i += 4) { const [a, e, c, d] = [q[i] * 3, q[i + 1] * 3, q[i + 2] * 3, q[i + 3] * 3], x1 = P2[c] - P2[a], y1 = P2[c + 1] - P2[a + 1], z1 = P2[c + 2] - P2[a + 2], x2 = P2[d] - P2[e], y2 = P2[d + 1] - P2[e + 1], z2 = P2[d + 2] - P2[e + 2]; for (const k of [a, e, c, d]) { w[k * 3 + 3] += y1 * z2 - z1 * y2; w[k * 3 + 4] += z1 * x2 - x1 * z2; w[k * 3 + 5] += x1 * y2 - y1 * x2; } }
          for (let i = 0; i < two.n; i++) { const k = i * 9, l = Math.hypot(w[k + 3], w[k + 4], w[k + 5]) || 1; for (let c = 0; c < 3; c++) { w[k + 3 + c] /= l; w[k + c] = P2[i * 3 + c] + w[k + 3 + c] * CELL * .52; w[k + 6 + c] = 1; } }
          b.mesh.shape(w);
        }
        return [...list.filter(b => b.mesh).map(b => b.mesh), balls, rim];
      },
      grab(ray) {
        const p = floats(m, m.points(), m.count() * 4); let best = 1e9; held = null;
        for (let i = 0; i < p.length; i += 4) { const o = sub([p[i], p[i + 1], p[i + 2]], ray.o), s = dot(o, ray.d), d = Math.hypot(o[0] - ray.d[0] * s, o[1] - ray.d[1] * s, o[2] - ray.d[2] * s); if (d < p[i + 3] * (ray.touch ? 2 : 1.5) && s < best) { best = s; held = { point: i / 4, to: [p[i], p[i + 1], p[i + 2]] }; } }
        return !!held;
      },
      drag(ray) { const q = onPlane(ray, held.to); held.to = [clamp(q[0], -HALF + .2, HALF - .2), clamp(q[1], .15, 3), clamp(q[2], -HALF + .2, HALF - .2)]; quiet = 0; },
      drop: () => { held = null; m.release(); quiet = 0; },
      key(x, y, cam) { quiet = 0; const f = unit([cam.f[0], 0, cam.f[2]]); list.forEach((b, i) => m.push(i, cam.r[0] * x * 1.3 + f[0] * y * 1.3, 0, cam.r[2] * x * 1.3 + f[2] * y * 1.3)); },
      enter() { quiet = 0; list.forEach((b, i) => m.push(i, 0, 3.6, 0)); },
      free() { [...list.map(b => b.mesh).filter(Boolean), balls, rim].forEach(b => b.free()); $$('[data-do]').forEach(b => { b.disabled = false; }); }
    };
  }

  function blocks(m, set) {
    const cubes = box(), loose = box(); let total = 0, left = 0, size, outside, flying = [], first = true;
    Object.assign(view, { yaw: .35, pitch: .2, dist: 7.4, at: [0, 1.6, 0], reach: 3.4 });
    const surface = (U, V, f) => { const v = [], t = []; for (let i = 0; i < U; i++) for (let j = 0; j <= V; j++) v.push(...f(i / U * Math.PI * 2, j / V)); for (let i = 0; i < U; i++) for (let j = 0; j < V; j++) { const a = i * (V + 1) + j, b = ((i + 1) % U) * (V + 1) + j; t.push(a, a + 1, b, b, a + 1, b + 1); } return { v, t }; };
    const pipe = (U, V, r, curve) => surface(U, V, (a, w) => { const p = curve(a), d = unit(sub(curve(a + .01), p)), x = unit(cross(d, [.01, 1, .02])), y = cross(d, x), b = w * Math.PI * 2; return add(add(p, x, r * Math.cos(b)), y, r * Math.sin(b)); });
    const join = (a, b) => ({ v: [...a.v, ...b.v], t: [...a.t, ...b.t.map(i => i + a.v.length / 3)] });
    const shapes = {
      knot: () => pipe(120, 12, .2, a => [.5 * (Math.sin(a) + 2 * Math.sin(2 * a)), 1.75 + .5 * (Math.cos(a) - 2 * Math.cos(2 * a)), -.6 * Math.sin(3 * a)]),
      heart: () => surface(80, 26, (a, w) => { const r = Math.sin(w * Math.PI) ** .8; return [.085 * 16 * Math.sin(a) ** 3 * r, 1.72 + .085 * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * r, .55 * Math.cos(w * Math.PI)]; }),
      planet: () => { const s = .42, tilt = (x, y, z) => [x * Math.cos(s) - y * Math.sin(s), 1.6 + x * Math.sin(s) + y * Math.cos(s), z]; return join(surface(48, 24, (a, w) => [.88 * Math.sin(w * Math.PI) * Math.cos(a), 1.6 + .88 * Math.cos(w * Math.PI), .88 * Math.sin(w * Math.PI) * Math.sin(a)]), surface(90, 12, (a, w) => { const b = w * Math.PI * 2, r = 1.42 + .2 * Math.cos(b); return tilt(r * Math.cos(a), .05 * Math.sin(b), r * Math.sin(a)); })); }
    };
    const key = (x, y, z) => Math.round(x / size * 2) * 1e6 + Math.round(y / size * 2) * 1e3 + Math.round(z / size * 2);
    const settle = () => { const n = m.cell_count(), c = floats(m, m.cells(), n * 3); if (first) outside = new Set(); cubes.clear(); for (let i = 0; i < n * 3; i += 3) { const k = key(c[i], c[i + 1], c[i + 2]); if (first) outside.add(k); cubes.put([c[i], c[i + 1], c[i + 2]], size * .47, outside.has(k) ? TEAL : RUST); } first = false; };
    const build = () => { const { v, t } = shapes[set.shape](), p = m.input(v.length / 3, t.length / 3); floats(m, p, v.length + t.length).set([...v, ...t]); total = left = m.build(v.length / 3, set.fine, set.hollow ? 0 : 1); size = m.cell_size(); flying = []; first = true; settle(); };
    const strike = ray => { const d = m.pick(...ray.o, ...ray.d); if (d < 0) return false; const before = flying.length, at = add(ray.o, ray.d, d); left -= m.hit(...at, set.power, ray.d[0] * 1.6, ray.d[1] * 1.2 + .8, ray.d[2] * 1.6); const n = m.flying_count(), f = floats(m, m.flying(), n * 7); for (let i = before; i < n; i++) flying.push({ age: 0, c: outside.has(key(f[i * 7], f[i * 7 + 1], f[i * 7 + 2])) ? TEAL : RUST }); settle(); return true; };
    build();
    return {
      change: k => { if (k !== 'power') build(); }, do: build, tap: strike,
      // From the keyboard: the middle of the picture can be a hole, so look further and further from it.
      enter(ray, cam) { for (let i = 0; i < 160; i++) { const a = i * 2.4, r = Math.sqrt(i) * .02; if (strike({ ...ray, d: unit(add(add(ray.d, cam.r, r * Math.cos(a)), cam.u, r * Math.sin(a))) })) return; } },
      step(dt) { if (!flying.length) return false; m.step(dt, 0); flying.forEach(b => { b.age += dt; }); let n = 0; while (n < flying.length && flying[n].age > 4) n++; if (n) { m.forget(n); flying.splice(0, n); } return true; },
      draw() { const f = floats(m, m.flying(), flying.length * 7); loose.clear(); flying.forEach((b, i) => loose.put([f[i * 7], f[i * 7 + 1], f[i * 7 + 2]], size * .47 * clamp((4 - b.age) * 2, .01, 1), b.c, turned(f[i * 7 + 3], f[i * 7 + 4], f[i * 7 + 5], f[i * 7 + 6]))); return [cubes, loose]; },
      say: () => (left === total ? L(`${num(total)} blocks, none missing yet.`, `${num(total)} blocs, tous en place.`) : L(`${num(left)} of ${num(total)} blocks left.`, `Il reste ${num(left)} blocs sur ${num(total)}.`)),
      free: () => [cubes, loose].forEach(b => b.free())
    };
  }

  function path(m, set) {
    const N = 96, W = 5, TALL = 1.35, cell = W / (N - 1); let seed = 3, H, A = 0, B = 0, steps = 0, looked = 0, held = null, dirty = false;
    Object.assign(view, { yaw: .5, pitch: .62, dist: 9.8, at: [0, .15, 0], reach: 4 });
    const V = N * N + N * 8, w = new Float32Array(V * 9), idx = [];
    for (let j = 0; j < N - 1; j++) for (let i = 0; i < N - 1; i++) { const a = j * N + i; idx.push(a, a + N, a + 1, a + 1, a + N, a + N + 1); }
    const sides = [i => i, i => (N - 1) * N + i, i => i * N, i => i * N + N - 1]; sides.forEach((f, s) => { for (let i = 0; i < N - 1; i++) { const a = N * N + s * N * 2 + i, b = a + N; idx.push(a, a + 1, b, a + 1, b + 1, b); } });
    const land = batch(w, new Uint32Array(idx), { lines: 9 }).put([0, 0, 0], 1, [1, 1, 1]), water = box({ alpha: .72, flat: true }), road = tube(1), dots = ball(), pins = tube(.25);
    const at = i => [(i % N) * cell - W / 2, .12 + Math.max(H[i], 0) * TALL, Math.floor(i / N) * cell - W / 2], dry = i => H[i] >= set.water;
    const nearest = i => { if (dry(i)) return i; let best = i, d = 1e9; for (let k = 0; k < N * N; k++) if (dry(k)) { const e = Math.hypot(k % N - i % N, Math.floor(k / N) - Math.floor(i / N)); if (e < d) { d = e; best = k; } } return best; };
    const ground = ray => { // walk along the ray until it goes under the land
      for (let t = 2; t < 20; t += .03) { const p = add(ray.o, ray.d, t), i = Math.round((p[0] + W / 2) / cell), j = Math.round((p[2] + W / 2) / cell); if (i >= 0 && j >= 0 && i < N && j < N && p[1] < Math.max(at(j * N + i)[1], .12 + set.water * TALL)) return j * N + i; } return -1; };
    const heights = () => { H = floats(m, m.heights(), N * N).slice(); };
    const search = () => { steps = m.route(A, B); }, relink = () => { m.link(set.climb, set.water, 22); A = nearest(A); B = nearest(B); search(); };
    const mix = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);
    const dress = () => {
      const seen = new Uint8Array(m.memory.buffer, m.seen(), N * N); looked = 0;
      for (let i = 0; i < N * N; i++) {
        const p = at(i), x = i % N, z = Math.floor(i / N), k = i * 9, h = H[i], sx = (H[z * N + Math.min(x + 1, N - 1)] - H[z * N + Math.max(x - 1, 0)]) * TALL / (2 * cell), sz = (H[Math.min(z + 1, N - 1) * N + x] - H[Math.max(z - 1, 0) * N + x]) * TALL / (2 * cell), n = unit([-sx, 1, -sz]);
        let c = h < set.water ? [.36, .47, .52] : mix([.42, .62, .54], [.95, .93, .88], clamp((h - set.water) / (1 - set.water), 0, 1) ** .8); if (seen[i]) { looked++; if (set.seen) c = mix(c, SAND, .55); }
        w.set([...p, ...n, ...c], k);
      }
      sides.forEach((f, s) => { for (let i = 0; i < N; i++) { const p = at(f(i)); [p[1], 0].forEach((y, k) => w.set([p[0], y, p[2], ...[[0, 0, -1], [0, 0, 1], [-1, 0, 0], [1, 0, 0]][s], .60, .66, .66], (N * N + (s * 2 + k) * N + i) * 9)); } });
      land.shape(w); water.clear().put([0, (.12 + set.water * TALL) / 2, 0], [W / 2 - .004, (.12 + set.water * TALL) / 2, W / 2 - .004], [.30, .52, .62]);
      const r = new Uint32Array(m.memory.buffer, m.steps(), steps); let pts = [...r].map(at); for (let k = 0; k < 2; k++) pts = pts.map((p, i) => (i && i < pts.length - 1 ? [0, 1, 2].map(c => (pts[i - 1][c] + p[c] * 2 + pts[i + 1][c]) / 4) : p));
      road.clear(); dots.clear(); pins.clear(); pts.forEach((p, i) => { p[1] += .035; dots.put(p, .036, RUST); if (i) { const d = sub(p, pts[i - 1]); road.put(pts[i - 1], [.036, len(d), .036], RUST, upright(d)); } });
      [[A, TEAL], [B, RUST]].forEach(([i, c]) => { const p = at(i); pins.put(add(p, [0, .46, 0]), [.13, -.46, .13], c); dots.put(add(p, [0, .5, 0]), .15, c); });
    };
    const fresh = () => { m.land(N, seed, 2.7); heights(); A = nearest(N * 12 + 10); B = nearest(N * 82 + 84); relink(); dirty = true; };
    fresh();
    return {
      change: k => { if (k !== 'seen' && k !== 'raise') relink(); dirty = true; }, do: () => { seed = 1 + Math.floor(Math.random() * 400); fresh(); },
      step: () => false, draw() { if (dirty) { dress(); dirty = false; } return [land, road, dots, pins, water]; },
      grab(ray) { held = null; let best = 1e9; [A, B].forEach((i, k) => { const o = sub(add(at(i), [0, .4, 0]), ray.o), s = dot(o, ray.d), d = Math.hypot(o[0] - ray.d[0] * s, o[1] - ray.d[1] * s, o[2] - ray.d[2] * s); if (d < (ray.touch ? .55 : .34) && d < best) { best = d; held = k ? 'B' : 'A'; } }); if (!held && set.raise && ground(ray) >= 0) held = 'hill'; if (held === 'hill') this.drag(ray); return !!held; },
      drag(ray) { const i = ground(held === 'hill' ? ray : { ...ray, o: add(ray.o, [0, -.4, 0]) }); if (i < 0) return; if (held === 'hill') { m.raise(i % N, Math.floor(i / N), 9, .07); heights(); relink(); } else { if (!dry(i)) return; if (held === 'A') A = i; else B = i; search(); } dirty = true; },
      key(x, y, cam) { const f = unit([cam.f[0], 0, cam.f[2]]), i = clamp(Math.round(B % N + (cam.r[0] * x + f[0] * y) * 2.4), 0, N - 1), j = clamp(Math.round(Math.floor(B / N) + (cam.r[2] * x + f[2] * y) * 2.4), 0, N - 1); if (dry(j * N + i)) { B = j * N + i; search(); dirty = true; } },
      enter() { [A, B] = [B, A]; search(); dirty = true; },
      say: () => (steps ? L(`The route crosses ${num(steps)} squares. The search looked at ${num(looked)} of ${num(N * N)}.`, `Le trajet traverse ${num(steps)} cases. La recherche en a regardé ${num(looked)} sur ${num(N * N)}.`) : L('No way across: water separates the two pins.', 'Aucun passage : l’eau sépare les deux repères.')),
      free: () => [land, water, road, dots, pins].forEach(b => b.free())
    };
  }

  const toys = {
    arm: { make: arms, hint: L('Drag the orange ball: the arms work out how to reach it. Drag beside it to look around.', 'Glissez la balle orange : les bras trouvent comment l’atteindre. Glissez à côté pour tourner autour.'), label: L('Robot arms reaching for a ball. Arrow keys move the ball.', 'Bras robotisés qui cherchent à toucher une balle. Les flèches déplacent la balle.') },
    jelly: { make: jelly, hint: L('Pick up a jelly, swing it and let go. Drag beside them to look around.', 'Attrapez une gelée, balancez-la et lâchez. Glissez à côté pour tourner autour.'), label: L('Jelly cubes and balls in a tray. Arrow keys push them, Enter makes them jump.', 'Cubes de gelée et billes dans un bac. Les flèches les poussent, Entrée les fait sauter.') },
    blocks: { make: blocks, hint: L('Tap the shape to knock blocks out of it. Drag to turn it.', 'Touchez la forme pour en arracher des blocs. Glissez pour la tourner.'), label: L('A shape made of blocks. Arrow keys turn it, Enter knocks out the blocks in the middle of the picture.', 'Une forme en blocs. Les flèches la tournent, Entrée arrache les blocs au centre de l’image.') },
    path: { make: path, hint: L('Drag the two pins: the route finds the easiest way between them. Drag the land to turn it.', 'Déplacez les deux repères : le trajet cherche le passage le plus facile. Glissez le terrain pour le tourner.'), label: L('A hilly land with a route between two pins. Arrow keys move the orange pin, Enter swaps the two.', 'Un terrain vallonné et un trajet entre deux repères. Les flèches déplacent le repère orange, Entrée les échange.') }
  };

  /* ---------- page ---------- */
  let name = 'arm', toy = null, running = false, visible = true, queued = false, alive = true, t0 = 0, debt = 0, said = '', ticket = 0, tries = 0; // a browser remembers a failed import, so a new try needs a new address
  const loaded = {}, sets = {};
  const read = i => (i.type === 'checkbox' ? i.checked : i.tagName === 'SELECT' && isNaN(i.value) ? i.value : Number(i.value));
  $$('[data-for]').forEach(box => { const s = sets[box.dataset.for] = {}; box.querySelectorAll('[data-set]').forEach(i => { s[i.dataset.set] = read(i); i.addEventListener('input', () => { s[i.dataset.set] = read(i); const o = i.parentElement.querySelector('output'); if (o) o.textContent = num(Number(i.value), (i.step.split('.')[1] || '').length); if (toy) { toy.change(i.dataset.set); wake(); } }); }); });
  const say = t => { if (t !== said) { said = t; out.textContent = t; } };
  function wake() { alive = true; if (!queued && toy) { queued = true; requestAnimationFrame(frame); } }
  function frame(now) {
    queued = false; if (!toy) return; if (!running) { paint(toy.draw()); return; } if (!visible || document.hidden) { t0 = 0; return; }
    debt = Math.min(debt + (t0 ? now - t0 : 17), 40); t0 = now;
    // Steps are fixed at 1/60 s: a slow device sees slower motion instead of a jump.
    for (let i = 0; i < 2 && debt >= 15; i++) { alive = toy.step(1 / 60); debt -= 1000 / 60; }
    debt = Math.max(debt, 0); paint(toy.draw()); say(toy.say());
    if (alive || pointer) { queued = true; requestAnimationFrame(frame); } else t0 = 0;
  }
  async function open(next) {
    const mine = ++ticket; toy?.free(); toy = null; root.classList.remove('is-running'); say(L('Loading…', 'Chargement…')); poster.src = root.dataset.src + next + '.webp';
    try { loaded[next] ??= await import(root.dataset.src + next + '.js' + (tries ? '?' + tries : '')); } catch (e) { console.warn(e); tries++; if (mine !== ticket) return; running = started = false; label(); say(L('This demo could not be loaded. Check the connection and try again.', 'Cette démo n’a pas pu se charger. Vérifiez la connexion et réessayez.')); return; }
    if (mine !== ticket) return; // another demo was picked meanwhile
    toy = toys[next].make(loaded[next], sets[next]); canvas.setAttribute('aria-label', toys[next].label); root.classList.add('is-running'); wake();
  }
  function choose(next) { name = next; $$('[data-pick]').forEach(b => b.setAttribute('aria-pressed', b.dataset.pick === name)); $$('[data-for]').forEach(b => { b.hidden = b.dataset.for !== name; }); hint.textContent = toys[name].hint; if (gl && toy !== undefined && started) { running = true; label(); open(name); } else poster.src = root.dataset.src + name + '.webp'; }
  let started = false; const label = () => { go.textContent = running ? L('Pause', 'Pause') : started ? L('Continue', 'Continuer') : L('Start', 'Démarrer'); };
  $$('[data-pick]').forEach(b => b.addEventListener('click', () => { if (b.dataset.pick !== name || !toy) choose(b.dataset.pick); }));
  go.addEventListener('click', () => {
    if (!gl) { try { if (!setup()) { gl = null; go.disabled = true; say(L('This device cannot run the demo: it needs WebGL 2. The picture shows what it looks like.', 'Cet appareil ne peut pas lancer la démo : elle demande WebGL 2. L’image montre à quoi elle ressemble.')); return; } } catch (e) { console.warn(e); gl = null; go.disabled = true; say(L('The graphics driver refused the demo, so it stays off.', 'Le pilote graphique a refusé la démo, elle reste éteinte.')); return; } }
    running = !running; started = true; label(); t0 = 0; $$('[data-live]').forEach(b => { b.disabled = false; }); if (toy) wake(); else if (running) open(name);
  });
  $$('[data-do]').forEach(b => b.addEventListener('click', () => { if (toy) { toy.do(b.dataset.do); wake(); } }));
  const turn = (x, y) => { view.yaw += x; view.pitch = clamp(view.pitch + y, .05, 1.35); wake(); };
  $$('[data-turn]').forEach(b => b.addEventListener('click', () => turn(Number(b.dataset.turn), 0)));

  const rayAt = e => { const b = canvas.getBoundingClientRect(), c = camera(), x = ((e.clientX - b.left) / b.width * 2 - 1) * c.a / c.t, y = (1 - (e.clientY - b.top) / b.height * 2) / c.t; return { o: c.eye, d: unit(add(add(c.f, c.r, x), c.u, y)), f: c.f, touch: e.pointerType === 'touch' }; };
  let pointer = null;
  // A finger on something that moves holds the page still; anywhere else the page scrolls as usual.
  canvas.addEventListener('touchstart', e => { if (pointer?.held) e.preventDefault(); }, { passive: false });
  canvas.addEventListener('pointerdown', e => { if (!running || !toy || pointer) return; const ray = rayAt(e); pointer = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: 0, held: !!toy.grab?.(ray) }; canvas.setPointerCapture(e.pointerId); wake(); });
  canvas.addEventListener('pointermove', e => {
    if (e.pointerId !== pointer?.id) return; const dx = e.clientX - pointer.x, dy = e.clientY - pointer.y; pointer.moved += Math.abs(dx) + Math.abs(dy); pointer.x = e.clientX; pointer.y = e.clientY;
    if (pointer.held) { toy.drag(rayAt(e)); wake(); } else if (pointer.moved > 5) turn(-dx * .007, e.pointerType === 'touch' ? 0 : dy * .005);
  });
  const lift = e => { if (!pointer || e.pointerId !== pointer.id) return; const p = pointer; pointer = null; if (!toy) return; if (p.held) toy.drop?.(); else if (e.type === 'pointerup' && p.moved < 6) toy.tap?.(rayAt(e)); wake(); };
  canvas.addEventListener('pointerup', lift); canvas.addEventListener('pointercancel', lift);
  canvas.addEventListener('keydown', e => {
    if (!running || !toy) return; const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key], b = canvas.getBoundingClientRect();
    if (k) toy.key ? toy.key(...k, camera()) : turn(k[0] * .12, k[1] * .08); else if (e.key === 'Enter' || e.key === ' ') toy.enter?.(rayAt({ clientX: b.left + b.width / 2, clientY: b.top + b.height / 2 }), camera()); else return;
    e.preventDefault(); wake();
  });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) wake(); }).observe(canvas);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) wake(); });
  new ResizeObserver(() => wake()).observe(canvas);
  new MutationObserver(() => wake()).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  $$('[data-live]').forEach(b => { b.disabled = true; });
  choose('arm'); label();
})();
