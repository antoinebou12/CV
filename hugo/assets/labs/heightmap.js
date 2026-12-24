// Measured surfaces in 3D: orbit, light, cut and measure a TrueMap height map, with the Python that does the same.
(() => {
  const root = document.querySelector('[data-lab="heightmap"]');
  if (!root) return;
  const fr = document.documentElement.lang.startsWith('fr'), L = (en, f) => (fr ? f : en), $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
  const canvas = $('canvas'), out = $('[data-out]'), go = $('[data-go]'), plot = $('[data-profile]'), src = root.dataset.src;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;
  const num = (v, d = 3) => v.toLocaleString(fr ? 'fr-CA' : 'en-CA', { maximumSignificantDigits: d });
  const len = (mm, d) => (Math.abs(mm) >= 1 ? `${num(mm, d)} mm` : Math.abs(mm) >= 1e-4 || !mm ? `${num(mm * 1e3, d)} µm` : `${num(mm * 1e6, d)} nm`);
  root.hidden = false;

  // 21 evenly spaced stops of the Matplotlib colour maps with the same names.
  const MAPS = {
    viridis: '4401544713654824754634804144873b528b355f8d2f6c8e2a788e25848e21918c1e9c8922a8842fb47c44bf705ec9627ad1519bd93cbddf26dfe318fde725',
    terrain: '3333992353b91276dc0098fe00b2b201cc6631d67065e07a99eb85cdf58ffefe98e6df8bccbe7db29c6f987b61815e56997c76b39e99cdbfbce7e0dfffffff',
    coolwarm: '3b4cc04961d25977e36a8bef7b9ff98db0fe9ebeffafcafcc0d4f5cfdaeadddcdce9d5cbf2cbb7f6bda2f7ac8ef4987aee8468e36c55d65244c53334b40426',
  };
  // Per sample: height factor, colours, light, and a section line in fractions of (width, height).
  const VIEWS = {
    dime: { ex: 8, map: 'metal', az: 315, alt: 25, a: [.06, .5], b: [.94, .5] },
    money: { ex: 12, map: 'metal', az: 300, alt: 24, a: [.1, .6], b: [.9, .5] },
    vickers: { ex: 2, map: 'viridis', az: 315, alt: 40, a: [.2, .5475], b: [.8, .5475] },
    laser: { ex: 2.5, map: 'viridis', az: 315, alt: 35, a: [.1, .5], b: [.9, .5] },
    step: { ex: 150, map: 'coolwarm', az: 300, alt: 35, a: [.1, .5], b: [.9, .5] },
    paper: { ex: 1.2, map: 'viridis', az: 315, alt: 50, a: [.1, .7], b: [.9, .3] },
  };

  const VS = `#version 300 es
precision highp float; precision highp sampler2D;
uniform sampler2D hm; uniform ivec2 n; uniform vec3 size; uniform float base, mid; uniform mat4 vp; uniform int part; uniform vec4 cutAt;
out vec3 pos; out vec2 px; out vec3 nrm; out float ht;
float H(ivec2 p){ return texelFetch(hm,clamp(p,ivec2(0),n-1),0).r; }
void main(){ int i=gl_VertexID, N=n.x*n.y; nrm=vec3(0,0,1);
  if(part==2){ px=mix(cutAt.xy,cutAt.zw,float(i/2)/511.); ivec2 a=ivec2(floor(px)); vec2 f=fract(px);
    ht=(i&1)==0?base:mix(mix(H(a),H(a+ivec2(1,0)),f.x),mix(H(a+ivec2(0,1)),H(a+1),f.x),f.y); }
  else { bool low=i>=N; if(low) i-=N; ivec2 p=ivec2(i%n.x,i/n.x); px=vec2(p); ht=low?base:H(p);
    vec2 d=.5*vec2(H(p+ivec2(1,0))-H(p-ivec2(1,0)),H(p+ivec2(0,1))-H(p-ivec2(0,1)))*size.z*vec2(n-1)/size.xy; nrm=vec3(-d.x,d.y,1.); }
  pos=vec3((px/vec2(n-1)-.5)*vec2(size.x,-size.y),(ht-mid)*size.z); gl_Position=vp*vec4(pos,1.); }`;
  const FS = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D soft, lut; uniform ivec2 n; uniform vec3 size, eye, sun; uniform vec2 range; uniform int part; uniform bool metal; uniform float bands, side, pixel; uniform vec4 line; uniform vec3 spot;
in vec3 pos; in vec2 px; in vec3 nrm; in float ht; out vec4 o;
vec2 flat2(vec2 p){ return (p/vec2(n-1)-.5)*vec2(size.x,-size.y); }
float shadow(){ float top=(range.y-range.x)*size.z, z=(ht-range.x)*size.z, up=sun.z/max(length(sun.xy),1e-4), far=min((top-z)/max(up,.02),1.5), s=1.; if(far<=0.) return 1.;
  vec2 dir=normalize(sun.xy+1e-6)*vec2(1,-1)/size.xy*vec2(n-1); float jitter=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5);
  for(int i=0;i<56;i++){ float k=(float(i)+.4+.6*jitter)/56., d=max(k*k*far,float(i+1)*size.x/float(n.x)); if(d>far) break; vec2 q=px+dir*d; if(q.x<0.||q.y<0.||q.x>float(n.x-1)||q.y>float(n.y-1)) break;
    float h=texture(soft,(q+.5)/vec2(n)).r*top; s=min(s,1.-(h-z-d*up-.0015)/(d*.09+.002)); } return clamp(s,0.,1.); }
void main(){ vec2 a=flat2(line.xy), b=flat2(line.zw), ab=b-a, w=pos.xy-a; float across=(ab.x*w.y-ab.y*w.x)/length(ab), along=dot(w,ab)/dot(ab,ab), near=length(eye-pos)*pixel, edge=clamp(fwidth(across),near,near*3.);
  if(part!=2&&side!=0.&&across*side>0.) discard;
  vec3 c, V=normalize(eye-pos);
  if(part==0){ vec3 N=normalize(nrm); if(dot(N,V)<0.) N=normalize(N-1.02*dot(N,V)*V); float lit=max(dot(N,sun),0.); if(lit>0.) lit*=shadow();
    if(metal){ vec3 R=reflect(-V,N), M=normalize(V+sun); float env=mix(.04,.60,smoothstep(.0,1.,R.z)), nh=max(dot(N,M),0.), D=.09/pow(nh*nh*(.09-1.)+1.,2.); c=vec3(.93,.92,.89)*(env*.40+lit*(.42+.42*D)); c=c/(1.+c*.32); }
    else { float t=(ht-range.x)/(range.y-range.x); if(bands>0.) t=min(floor(t*bands),bands-1.)/(bands-1.); c=pow(texture(lut,vec2((t*20.+.5)/21.,.5)).rgb,vec3(2.2))*(.34+.92*lit); }
    float d=abs(across)/edge, on=step(0.,along)*step(along,1.); c=mix(c,vec3(.01),on*smoothstep(3.2,2.,d)); c=mix(c,vec3(1.,.38,.12),on*smoothstep(1.9,.9,d));
    if(spot.z>0.){ float r=length(pos.xy-flat2(spot.xy))/edge; c=mix(c,vec3(.01),smoothstep(9.,8.,r)); c=mix(c,vec3(1),smoothstep(7.,6.,r)); } }
  else { vec3 N=normalize(cross(dFdx(pos),dFdy(pos))); if(dot(N,V)<0.) N=-N; c=(part==2?vec3(.42,.17,.08):vec3(.16,.18,.20))*(.55+.6*max(dot(N,normalize(vec3(V.xy,.6))),0.)); }
  o=vec4(pow(clamp(c,0.,1.),vec3(1./2.2)),1.); }`;

  let gl, prog, uni, g, samples, queued = false, seen = true, spot = null, turn = 0;
  const HOME = { yaw: rad(-18), pitch: rad(48), zoom: 1, pan: [0, -.1] };
  const st = { ex: 1, map: 'metal', bands: false, level: false, az: 315, alt: 30, cut: false, follow: false, ...HOME, a: [0, 0], b: [1, 1] };

  function setup() {
    gl = canvas.getContext('webgl2', { antialias: true });
    if (!gl) { stopWith(L('This browser has no WebGL 2, so the surface cannot be turned here. The picture shows what it looks like.', 'Ce navigateur n’a pas WebGL 2, la surface ne peut donc pas tourner ici. L’image montre à quoi elle ressemble.')); return false; }
    prog = gl.createProgram();
    [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]].forEach(([t, s]) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); gl.attachShader(prog, o); });
    gl.linkProgram(prog); if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
    gl.useProgram(prog); gl.bindVertexArray(gl.createVertexArray()); gl.enable(gl.DEPTH_TEST); gl.clearColor(.063, .094, .122, 1); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    const at = {}; uni = k => (at[k] ??= gl.getUniformLocation(prog, k));
    ['hm', 'soft', 'lut'].forEach((k, unit) => {
      gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.uniform1i(uni(k), unit); const f = unit ? gl.LINEAR : gl.NEAREST;
      [[gl.TEXTURE_MIN_FILTER, f], [gl.TEXTURE_MAG_FILTER, f], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(([p, v]) => gl.texParameteri(gl.TEXTURE_2D, p, v));
    });
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); stopWith(L('The browser stopped the 3D view. Reload the page to start it again.', 'Le navigateur a arrêté la vue 3D. Rechargez la page pour la relancer.')); });
    return true;
  }
  function stopWith(text) { gl = null; root.classList.remove('is-running'); out.textContent = text; go.disabled = true; $$('[data-sample], [data-file]').forEach(b => { b.disabled = true; }); }
  const ready = () => { try { return Boolean(gl) || setup(); } catch (e) { console.warn(e); stopWith(L('The graphics driver refused the 3D view, so only the picture is shown.', 'Le pilote graphique a refusé la vue 3D, seule l’image est affichée.')); return false; } };

  // Mean plane by least squares, on centred coordinates so the three unknowns separate.
  function flatten(z, w, h) {
    let m = 0, sx = 0, sy = 0; const cx = (w - 1) / 2, cy = (h - 1) / 2, n = w * h;
    for (let r = 0, i = 0; r < h; r++) for (let c = 0; c < w; c++, i++) { m += z[i]; sx += (c - cx) * z[i]; sy += (r - cy) * z[i]; }
    const a = sx / (n * (w * w - 1) / 12), b = sy / (n * (h * h - 1) / 12); m /= n;
    return z.map((v, i) => v - m - a * (i % w - cx) - b * (Math.floor(i / w) - cy));
  }
  function measure(z) {
    let m = 0, a = 0, q = 0, lo = Infinity, hi = -Infinity;
    for (const v of z) { m += v; if (v < lo) lo = v; if (v > hi) hi = v; } m /= z.length;
    for (const v of z) { const d = v - m; a += Math.abs(d); q += d * d; }
    return { lo, hi, sa: a / z.length, sq: Math.sqrt(q / z.length), sz: hi - lo };
  }
  function build() {
    const { w, h } = g; g.z = st.level ? flatten(g.raw, w, h) : g.raw; Object.assign(g, measure(g.z));
    const span = g.sz || 1, put = (unit, format, data) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.texImage2D(gl.TEXTURE_2D, 0, format, w, h, 0, gl.RED, gl.FLOAT, data); };
    put(0, gl.R32F, Float32Array.from(g.z)); put(1, gl.R16F, Float32Array.from(g.z, v => (v - g.lo) / span));
    for (const k of ['sa', 'sq', 'sz']) $(`[data-${k}]`).textContent = len(g[k], 4);
  }
  function mesh(old) {
    const { w, h } = g, N = w * h, a = new Uint32Array((w - 1) * (h - 1) * 6 + (w + h - 2) * 12); let k = 0;
    const quad = (p, q, r, s) => { a[k++] = p; a[k++] = q; a[k++] = r; a[k++] = q; a[k++] = s; a[k++] = r; }, wall = (i, j) => quad(i, j, i + N, j + N);
    for (let r = 0; r < h - 1; r++) for (let c = 0; c < w - 1; c++) { const i = r * w + c; quad(i, i + 1, i + w, i + w + 1); }
    g.top = k;
    for (let c = 0; c < w - 1; c++) { wall(c, c + 1); wall(N - w + c, N - w + c + 1); }
    for (let r = 0; r < h - 1; r++) { wall(r * w, r * w + w); wall(r * w + w - 1, r * w + 2 * w - 1); }
    g.count = k; if (old) gl.deleteBuffer(old); g.buf = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, g.buf); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, a, gl.STATIC_DRAW);
  }
  function colours() {
    const hex = MAPS[st.map]; $('[data-bandbox]').hidden = $('[data-scale]').hidden = !hex; if (!hex) return;
    const stops = Array.from({ length: 21 }, (_, i) => hex.slice(i * 6, i * 6 + 6));
    gl.activeTexture(gl.TEXTURE2); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB8, 21, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array(stops.flatMap(s => [0, 2, 4].map(i => parseInt(s.slice(i, i + 2), 16)))));
    $('[data-ramp]').style.background = `linear-gradient(90deg, ${stops.map(s => `#${s}`).join()})`;
    $('[data-hi]').textContent = len(g.sz);
  }

  const maxEx = () => clamp(.6 * Math.max(g.x, g.y) / (g.sz || 1), 4, 5000), nice = v => Number(v.toPrecision(2)), slider = $('[data-ex]');
  const exText = () => { const t = st.ex === 1 ? L('true scale', 'échelle réelle') : `× ${num(st.ex, 2)}`; $('[data-exout]').textContent = t; slider.setAttribute('aria-valuetext', t); };
  const setEx = v => { st.ex = clamp(nice(v), 1, nice(maxEx())); slider.value = 100 * Math.log(st.ex) / Math.log(maxEx()); exText(); };
  const lightText = () => ['az', 'alt'].forEach(k => { $(`[data-${k}]`).value = st[k]; $(`[data-${k}out]`).textContent = `${st[k]}°`; });

  function camera() {
    const s = 1 / Math.max(g.x, g.y), sx = g.x * s, sy = g.y * s, sz = s * st.ex, asp = canvas.width / canvas.height, tan = Math.tan(rad(16)), dist = Math.max(2.1, 2.5 / asp) / st.zoom, n = .05, F = 20;
    const cp = Math.cos(st.pitch), sp = Math.sin(st.pitch), cy = Math.cos(st.yaw), sn = Math.sin(st.yaw), f = [-cp * sn, cp * cy, -sp], r = [cy, sn, 0], u = [-sp * sn, sp * cy, cp];
    const eye = [...st.pan, 0].map((v, i) => v - f[i] * dist), row = [r.map(v => v / (tan * asp)), u.map(v => v / tan), f], t = row.map(q => -(q[0] * eye[0] + q[1] * eye[1] + q[2] * eye[2])), A = (F + n) / (F - n), B = -2 * F * n / (F - n);
    return { sx, sy, sz, tan, asp, eye, f, r, u, vp: [0, 1, 2].flatMap(i => [row[0][i], row[1][i], A * f[i], f[i]]).concat([t[0], t[1], A * t[2] + B, t[2]]) };
  }
  const mid = () => (g.lo + g.hi) / 2, place = q => [(q[0] / (g.w - 1) - .5) * g.cam.sx, (.5 - q[1] / (g.h - 1)) * g.cam.sy];
  function zAt(c, r) { const i = Math.min(Math.floor(c), g.w - 2), j = Math.min(Math.floor(r), g.h - 2), x = c - i, y = r - j, k = j * g.w + i; return (g.z[k] * (1 - x) + g.z[k + 1] * x) * (1 - y) + (g.z[k + g.w] * (1 - x) + g.z[k + g.w + 1] * x) * y; }
  function toEdges() {
    const { a, b } = st, d = [b[0] - a[0], b[1] - a[1]]; let lo = -Infinity, hi = Infinity;
    [g.w - 1, g.h - 1].forEach((m, i) => { if (!d[i]) return; const p = -a[i] / d[i], q = (m - a[i]) / d[i]; lo = Math.max(lo, Math.min(p, q)); hi = Math.min(hi, Math.max(p, q)); });
    return [lo, hi].flatMap(t => [clamp(a[0] + d[0] * t, 0, g.w - 1), clamp(a[1] + d[1] * t, 0, g.h - 1)]);
  }
  function frame() {
    queued = false; if (!gl || !g || !seen || document.hidden) return;
    const dpr = Math.min(devicePixelRatio || 1, 2), W = Math.round(canvas.clientWidth * dpr), H = Math.round(canvas.clientHeight * dpr); if (!W) return;
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    const c = g.cam = camera(), az = rad(st.az), al = rad(st.alt), A = place(st.a), B = place(st.b), part = i => gl.uniform1i(uni('part'), i);
    gl.viewport(0, 0, W, H); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniformMatrix4fv(uni('vp'), false, c.vp); gl.uniform2i(uni('n'), g.w, g.h); gl.uniform3f(uni('size'), c.sx, c.sy, c.sz); gl.uniform3fv(uni('eye'), c.eye);
    gl.uniform1f(uni('pixel'), 2 * c.tan / H); gl.uniform1f(uni('mid'), mid()); gl.uniform1f(uni('base'), g.lo - .05 / c.sz); gl.uniform2f(uni('range'), g.lo, g.hi);
    gl.uniform3f(uni('sun'), Math.sin(az) * Math.cos(al), Math.cos(az) * Math.cos(al), Math.sin(al));
    gl.uniform1i(uni('metal'), st.map === 'metal' ? 1 : 0); gl.uniform1f(uni('bands'), st.bands ? 12 : 0); gl.uniform4fv(uni('line'), [...st.a, ...st.b]); gl.uniform4fv(uni('cutAt'), toEdges());
    gl.uniform3f(uni('spot'), spot ? spot[0] : 0, spot ? spot[1] : 0, spot ? 1 : 0);
    gl.uniform1f(uni('side'), st.cut ? Math.sign((B[0] - A[0]) * (c.eye[1] - A[1]) - (B[1] - A[1]) * (c.eye[0] - A[0])) || 1 : 0);
    part(0); gl.drawElements(gl.TRIANGLES, g.top, gl.UNSIGNED_INT, 0); part(1); gl.drawElements(gl.TRIANGLES, g.count - g.top, gl.UNSIGNED_INT, g.top * 4);
    if (st.cut) { part(2); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 1024); }
    grips();
  }
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(frame); } };

  // The three handles are real buttons placed over the picture, so touch and keyboard work on them.
  const handles = $$('[data-grip]'), pick = k => (k === 'm' ? [(st.a[0] + st.b[0]) / 2, (st.a[1] + st.b[1]) / 2] : st[k]);
  function grips() {
    const m = g.cam.vp; handles.forEach(b => {
      const q = pick(b.dataset.grip), v = [...place(q), (zAt(...q) - mid()) * g.cam.sz, 1], clip = [0, 1, 3].map(i => v.reduce((s, x, j) => s + x * m[j * 4 + i], 0)), x = clip[0] / clip[2], y = clip[1] / clip[2];
      b.hidden = clip[2] <= 0 || Math.abs(x) > .99 || Math.abs(y) > .99;
      b.style.transform = `translate(${((x + 1) / 2 * canvas.clientWidth - 22).toFixed(1)}px, ${((1 - y) / 2 * canvas.clientHeight - 22).toFixed(1)}px)`;
    });
  }
  function move(k, q) {
    const m = [g.w - 1, g.h - 1];
    if (k === 'm') { const c = pick('m'), d = [0, 1].map(i => Math.round(clamp(q[i] - c[i], -Math.min(st.a[i], st.b[i]), m[i] - Math.max(st.a[i], st.b[i])))); st.a = st.a.map((v, i) => v + d[i]); st.b = st.b.map((v, i) => v + d[i]); }
    else { const p = q.map((v, i) => clamp(Math.round(v), 0, m[i])), o = st[k === 'a' ? 'b' : 'a']; if (Math.hypot(p[0] - o[0], p[1] - o[1]) < 4) return; st[k] = p; }
    profile(); code(); ask();
  }
  function under(X, Y) { // the grid point seen at a place on the page: walk down the ray until it meets the surface
    const c = g.cam, b = canvas.getBoundingClientRect(), x = (2 * (X - b.left) / b.width - 1) * c.tan * c.asp, y = (1 - 2 * (Y - b.top) / b.height) * c.tan, d = c.f.map((v, i) => v + x * c.r[i] + y * c.u[i]); if (d[2] >= 0) return null;
    const top = g.sz / 2 * c.sz, at = z => { const t = (z - c.eye[2]) / d[2]; return [((c.eye[0] + d[0] * t) / c.sx + .5) * (g.w - 1), (.5 - (c.eye[1] + d[1] * t) / c.sy) * (g.h - 1)]; };
    for (let i = 0; i <= 300; i++) { const z = top * (1 - i / 150), q = at(z); if (q[0] >= 0 && q[1] >= 0 && q[0] <= g.w - 1 && q[1] <= g.h - 1 && (zAt(...q) - mid()) * c.sz >= z - 1e-9) return q; }
    return at(0);
  }
  handles.forEach(b => {
    const k = b.dataset.grip; let from = null;
    b.addEventListener('pointerdown', e => { b.setPointerCapture(e.pointerId); const o = b.getBoundingClientRect(); from = [o.left + 22 - e.clientX, o.top + 22 - e.clientY]; });
    b.addEventListener('pointermove', e => { const p = from && under(e.clientX + from[0], e.clientY + from[1]); if (p) move(k, p); });
    ['pointerup', 'pointercancel'].forEach(t => b.addEventListener(t, () => { from = null; }));
    b.addEventListener('keydown', e => { const s = Math.max(1, Math.round(g.w * (e.shiftKey ? .05 : .01))), d = { ArrowLeft: [-s, 0], ArrowRight: [s, 0], ArrowUp: [0, -s], ArrowDown: [0, s] }[e.key]; if (d) { e.preventDefault(); const q = pick(k); move(k, [q[0] + d[0], q[1] + d[1]]); } });
  });

  // Same sampling as extract_cross_section(axis="custom") in the library: twice the longer side, bilinear.
  let line;
  function section() {
    const { a, b } = st, n = 2 * Math.max(Math.abs(b[1] - a[1]) + 1, Math.abs(b[0] - a[0]) + 1), pts = new Float64Array(n); let lo = Infinity, hi = -Infinity;
    for (let i = 0; i < n; i++) { const t = i / (n - 1), v = pts[i] = zAt(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t); if (v < lo) lo = v; if (v > hi) hi = v; }
    return { pts, lo, hi, long: Math.hypot((b[0] - a[0]) * g.x / (g.w - 1), (b[1] - a[1]) * g.y / (g.h - 1)) };
  }
  function ticks(max, n) { const p = 10 ** Math.floor(Math.log10(max / n)), s = [1, 2, 5, 10].map(k => k * p).find(v => v >= max / n * .999), a = []; for (let i = 0; i * s <= max * 1.0001; i++) a.push(i * s); return a; }
  function profile() {
    const c = line = section(), W = Math.max(260, plot.clientWidth), H = 220, l = 58, r = 14, t = 34, b = 48, span = c.hi - c.lo || 1e-9, X = v => l + v / c.long * (W - l - r), Y = v => H - b - v / span * (H - t - b), N = c.pts.length;
    const xu = c.long >= 1 ? 1 : 1e3, yu = span < 1e-4 ? 1e6 : 1e3, xs = ticks(c.long * xu, W < 480 ? 4 : 7), ys = ticks(span * yu, 4), unit = { 1: 'mm', 1000: 'µm', 1e6: 'nm' };
    let d = ''; for (let i = 0; i < N; i++) d += `${i ? 'L' : 'M'}${X(i / (N - 1) * c.long).toFixed(1)} ${Y(c.pts[i] - c.lo).toFixed(1)}`;
    plot.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true"><text x="0" y="16">${L('Height', 'Hauteur')} (${unit[yu]})</text>`
      + ys.map(v => `<line class="grid" x1="${l}" x2="${W - r}" y1="${Y(v / yu)}" y2="${Y(v / yu)}"/><text x="${l - 8}" y="${Y(v / yu) + 5}" text-anchor="end">${num(v, 4)}</text>`).join('')
      + xs.map(v => `<text x="${X(v / xu)}" y="${H - b + 20}" text-anchor="middle">${num(v, 4)}</text>`).join('')
      + `<path class="hm-path" d="${d}"/><g class="hm-cross" hidden><line y1="${t}" y2="${H - b}"/><circle r="5"/></g><text x="${W - r}" y="${H - 6}" text-anchor="end">${L('Distance along the line', 'Distance le long de la ligne')} (${unit[xu]})</text></svg>`;
    Object.assign(c, { X, Y, l, r, W }); summary();
  }
  const read = $('[data-read]'), summary = () => { read.textContent = L(`The line is ${len(line.long)} long. Its highest point is ${len(line.hi - line.lo)} above its lowest. Drag the orange dots to move it.`, `La ligne mesure ${len(line.long)}. Son point le plus haut est à ${len(line.hi - line.lo)} du plus bas. Glissez les points orange pour la déplacer.`); };
  function probe(t) {
    const x = plot.querySelector('.hm-cross'), c = line; if (!c) return;
    if (t === null) { spot = null; x.setAttribute('hidden', ''); summary(); ask(); return; }
    const v = c.pts[Math.round(t * (c.pts.length - 1))] - c.lo, px = c.X(t * c.long), bar = x.firstChild, dot = x.lastChild; spot = [0, 1].map(i => st.a[i] + (st.b[i] - st.a[i]) * t);
    x.removeAttribute('hidden'); bar.setAttribute('x1', px); bar.setAttribute('x2', px); dot.setAttribute('cx', px); dot.setAttribute('cy', c.Y(v));
    read.textContent = L(`${len(t * c.long)} along the line, the surface is ${len(v)} above the lowest point of the line.`, `À ${len(t * c.long)} du début, la surface est à ${len(v)} du point le plus bas de la ligne.`); ask();
  }
  let at = .5;
  const over = e => { const c = line, b = plot.getBoundingClientRect(); if (c) probe(at = clamp((e.clientX - b.left - c.l) / (c.W - c.l - c.r), 0, 1)); };
  plot.addEventListener('pointermove', over); plot.addEventListener('pointerdown', over);
  plot.addEventListener('pointerleave', () => probe(null)); plot.addEventListener('blur', () => probe(null)); plot.addEventListener('focus', () => { if (plot.matches(':focus-visible')) probe(at); });
  plot.addEventListener('keydown', e => { const d = { ArrowLeft: -.01, ArrowRight: .01 }[e.key]; if (d) { e.preventDefault(); probe(at = clamp(at + d, 0, 1)); } });

  function code() {
    const s = g.meta, metal = st.map === 'metal', q = JSON.stringify, png = q(`${s.file.replace(/\.tmd$/i, '').replace(/[^\w-]+/g, '-').toLowerCase() || 'surface'}.png`), rc = p => `(${p[1]}, ${p[0]})`;
    const text = [
      'import numpy as np',
      metal ? 'from PIL import Image' : st.bands && 'from matplotlib import colormaps',
      'from tmd import TMD',
      metal && 'from tmd.image.maps.hillshade import HillshadeMapGenerator',
      st.level && 'from tmd.surface.metrics.tribology import remove_least_squares_plane',
      'from tmd.surface.processing import extract_cross_section', '',
      `surface = TMD.load(${q(s.own ? s.file : `examples/v2/${s.file}`)})${s.resized ? `.resize(${g.w}, ${g.h})` : ''}`,
      'info = surface.metadata  # lengths and heights in mm',
      'z = surface.height_map.astype(float)',
      s.step > 1 && `z = z[::${s.step}, ::${s.step}]\ninfo.update(x_length=${g.x.toPrecision(7)}, y_length=${g.y.toPrecision(7)})`,
      s.gaps && 'z[~(z > -1e9)] = z[z > -1e9].min()  # points the instrument missed',
      st.level && 'z, _ = remove_least_squares_plane(z)', '',
      'd = z - z.mean()',
      'print(f"Sa {abs(d).mean() * 1000:.4g} µm")',
      'print(f"Sq {np.sqrt((d ** 2).mean()) * 1000:.4g} µm")',
      'print(f"Sz {np.ptp(z) * 1000:.4g} µm")', '',
      '# the section line, from (row, column) to (row, column)',
      'x, profile = extract_cross_section(',
      '    z, info, axis="custom",',
      `    start_point=${rc(st.a)}, end_point=${rc(st.b)})`,
      'print(f"{x[-1]:.4g} mm long, {np.ptp(profile) * 1000:.4g} µm high")', '',
      ...(metal ? [
        'light = HillshadeMapGenerator(', `    azimuth=${st.az}, altitude=${st.alt}, z_factor=${st.ex} * np.ptp(z))`,
        'shade = light.generate(z, metadata=info)', `Image.fromarray((shade * 255).astype("uint8")).save(${png})`,
      ] : [
        'fig = TMD(z, info).plot(', `    mode="3d", colormap=${st.bands ? `colormaps["${st.map}"].resampled(12)` : q(st.map)},`,
        '    colorbar_label="Height (mm)", rcount=200, ccount=200)', 'ax = fig.axes[0]', 'ax.invert_yaxis()  # row 0 at the back',
        'ax.set_box_aspect((', `    info["x_length"], info["y_length"], ${st.ex} * np.ptp(z)))`,
        `ax.view_init(elev=${Math.round(deg(st.pitch))}, azim=${Math.round(((deg(st.yaw) - 90) % 360 + 540) % 360 - 180)})`, `fig.savefig(${png})`,
      ]),
    ].filter(l => typeof l === 'string').join('\n');
    const box = $('[data-code]'), old = box.textContent.split('\n'); if (box.textContent === text) return;
    const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'), kind = ['c', 's', 'k', 'n'];
    box.innerHTML = text.split('\n').map(t => { const h = esc(t).replace(/(#.*$)|(f?"[^"]*")|\b(import|from)\b|(?<![\w.])(\d[\d.]*)/g, (m, ...p) => `<span class="${kind[p.slice(0, 4).findIndex(Boolean)]}">${m}</span>`); return old.length > 1 && t && !old.includes(t) ? `<mark>${h}</mark>` : h; }).join('\n');
    $$('[data-api]').forEach(li => { li.hidden = !text.includes(li.dataset.api); }); $('[data-flatnote]').hidden = !metal;
  }

  function say() {
    const s = g.meta, from = s.resized || s.step > 1 ? L(`, resampled from ${s.from.join(' × ')}`, `, réduite depuis ${s.from.join(' × ')}`) : '';
    out.textContent = L(`${g.name}: ${len(g.x)} × ${len(g.y)}, a grid of ${g.w} × ${g.h} heights${from}.`, `${g.name} : ${len(g.x)} × ${len(g.y)}, une grille de ${g.w} × ${g.h} hauteurs${from}.`)
      + (s.gaps ? L(` ${num(s.gaps, 9)} missing points are shown at the lowest height.`, ` ${num(s.gaps, 9)} points manquants sont placés à la hauteur la plus basse.`) : '') + (s.note ? ` ${s.note}` : '');
  }
  function show(meta, z, key, name) {
    const v = VIEWS[key] || { map: st.map, az: st.az, alt: st.alt, a: [.1, .5], b: [.9, .5] }, old = g && g.buf, spotAt = p => [Math.round(p[0] * (meta.w - 1)), Math.round(p[1] * (meta.h - 1))];
    g = { ...meta, meta, raw: z, name }; spot = null; Object.assign(st, HOME, { map: v.map, az: v.az, alt: v.alt, bands: false, level: false, a: spotAt(v.a), b: spotAt(v.b) });
    $('[data-level]').checked = $('[data-bands]').checked = false; $('[data-map]').value = st.map;
    build(); mesh(old); setEx(v.ex || .15 * Math.max(g.x, g.y) / (g.sz || 1)); lightText(); colours();
    root.classList.add('is-running'); $$('[data-live]').forEach(e => { e.hidden = false; }); go.hidden = true;
    $$('[data-sample]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.sample === key)));
    say(); profile(); code(); ask();
  }
  async function load(key) {
    if (!ready()) return; const mine = ++turn;
    try {
      out.textContent = L('Loading the surface…', 'Chargement de la surface…');
      const get = async (name, type) => { const r = await fetch(src + name); if (!r.ok) throw new Error(`${name}: ${r.status}`); return r[type](); };
      samples ??= await get('samples.json', 'json'); const m = samples[key], q = new Uint16Array(await get(`${key}.bin`, 'arrayBuffer')); if (mine !== turn) return;
      const b = $(`[data-sample="${key}"]`); show({ ...m, note: b.dataset.note }, Float64Array.from(q, v => m.min + v / 65535 * (m.max - m.min)), key, b.textContent.trim());
    } catch (e) { if (mine !== turn) return; console.warn(e); out.textContent = L('The surface did not load. Check the connection and try again.', 'La surface n’a pas pu être chargée. Vérifiez la connexion et réessayez.'); }
  }

  // The .tmd layouts the library reads: v1 (sizes at byte 28) and v2 (at byte 56, or after a zero-padded first line).
  function parse(buf) {
    const d = new DataView(buf), u8 = new Uint8Array(buf), head = String.fromCharCode(...u8.subarray(0, 64)); let p = null;
    const fit = (o, n) => { if (o + n > buf.byteLength) return null; const w = d.getUint32(o, true), h = d.getUint32(o + 4, true); return o + n + w * h * 4 === buf.byteLength ? { w, h, x: d.getFloat32(o + 8, true), y: d.getFloat32(o + 12, true), at: o + n } : null; };
    if (head.includes('v2.0')) { let e = u8.indexOf(10) + 1; while (e < 320 && u8[e] === 0) e++; p = fit(56, 24) || fit(e, 24); } else if (head.includes('Binary TrueMap Data File')) p = fit(28, 16);
    if (!p || p.w < 8 || p.h < 8) return null;
    const k = Math.ceil(Math.max(p.w, p.h) / 420), w = Math.ceil(p.w / k), h = Math.ceil(p.h / k), z = new Float64Array(w * h); let lo = Infinity, gaps = 0;
    for (let r = 0, i = 0; r < h; r++) for (let c = 0; c < w; c++) { const v = z[i++] = d.getFloat32(p.at + (r * k * p.w + c * k) * 4, true); if (v > -1e9 && v < lo) lo = v; }
    if (w < 8 || h < 8 || lo === Infinity) return null; for (let i = 0; i < z.length; i++) if (!(z[i] > -1e9)) { z[i] = lo; gaps++; }
    return { z, meta: { w, h, x: (p.x > 0 ? p.x : p.w) * k * (w - 1) / (p.w - 1), y: (p.y > 0 ? p.y : p.h) * k * (h - 1) / (p.h - 1), step: k, gaps, from: [p.w, p.h], own: true } };
  }
  $('[data-file]').addEventListener('change', async e => {
    const f = e.target.files[0]; if (!f || !ready()) return; const mine = ++turn, p = f.size < 5e8 ? parse(await f.arrayBuffer()) : null; e.target.value = ''; if (mine !== turn) return;
    if (p) { p.meta.file = f.name; show(p.meta, p.z, 'own', f.name); } else out.textContent = L(`${f.name} is not a .tmd height map this page can read.`, `${f.name} n’est pas une carte de hauteurs .tmd que cette page peut lire.`);
  });

  const start = () => load('dime').then(() => { if (g) canvas.focus({ preventScroll: true }); });
  go.addEventListener('click', start); canvas.addEventListener('click', () => { if (!g && !go.disabled) start(); });
  $$('[data-sample]').forEach(b => b.addEventListener('click', () => load(b.dataset.sample)));
  const redo = () => { code(); ask(); }, on = (s, t, fn) => $(s).addEventListener(t, e => fn(e.target)), zoom = k => { st.zoom = clamp(st.zoom * k, .6, 8); ask(); };
  on('[data-ex]', 'input', i => { st.ex = nice(maxEx() ** (i.value / 100)); exText(); redo(); });
  on('[data-map]', 'change', i => { st.map = i.value; colours(); redo(); });
  on('[data-bands]', 'change', i => { st.bands = i.checked; redo(); });
  on('[data-level]', 'change', i => { st.level = i.checked; build(); setEx(st.ex); colours(); profile(); redo(); });
  on('[data-cut]', 'change', i => { st.cut = i.checked; ask(); });
  on('[data-follow]', 'change', i => { st.follow = i.checked; });
  ['az', 'alt'].forEach(k => on(`[data-${k}]`, 'input', i => { st[k] = Number(i.value); lightText(); redo(); }));
  $$('[data-zoom]').forEach(b => b.addEventListener('click', () => zoom(Number(b.dataset.zoom))));
  on('[data-top]', 'click', () => { Object.assign(st, { pitch: rad(89.5), yaw: 0, pan: [0, 0] }); redo(); });
  on('[data-reset]', 'click', () => { Object.assign(st, HOME); redo(); });
  const copy = $('[data-copycode]'), copyText = copy.textContent;
  copy.addEventListener('click', async () => { try { await navigator.clipboard.writeText($('[data-code]').textContent); copy.textContent = L('Copied', 'Copié'); } catch { getSelection().selectAllChildren($('[data-code]')); copy.textContent = L('Selected', 'Sélectionné'); } setTimeout(() => { copy.textContent = copyText; }, 1800); });

  const turnBy = (x, y) => { st.yaw += x; st.pitch = clamp(st.pitch + y, rad(4), rad(89.5)); ask(); };
  const slide = (x, y) => { const k = 1.1 / (canvas.clientHeight * st.zoom), c = Math.cos(st.yaw), s = Math.sin(st.yaw); st.pan = [clamp(st.pan[0] - (x * c + y * s) * k, -.5, .5), clamp(st.pan[1] - (x * s - y * c) * k, -.5, .5)]; ask(); };
  const fingers = new Map();
  canvas.addEventListener('pointerdown', e => { if (!g) return; fingers.set(e.pointerId, [e.clientX, e.clientY]); canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => {
    if (!g) return; const was = fingers.get(e.pointerId), now = [e.clientX, e.clientY];
    if (!was) {
      if (!st.follow || e.pointerType === 'touch') return;
      const b = canvas.getBoundingClientRect(), x = (now[0] - b.left) / b.width * 2 - 1, y = 1 - (now[1] - b.top) / b.height * 2;
      st.az = Math.round(deg(Math.atan2(x, y) - st.yaw) + 1080) % 360; st.alt = Math.round(clamp(90 - 85 * Math.hypot(x, y), 5, 90)); lightText(); redo(); return;
    }
    const dx = now[0] - was[0], dy = now[1] - was[1], other = [...fingers].find(([k]) => k !== e.pointerId); fingers.set(e.pointerId, now);
    if (other) { const d = p => Math.hypot(p[0] - other[1][0], p[1] - other[1][1]); zoom(d(now) / (d(was) || 1)); slide(dx / 2, dy / 2); }
    else if (e.shiftKey || e.buttons & 2) slide(dx, dy); else turnBy(-dx * .008, dy * .008);
  });
  ['pointerup', 'pointercancel'].forEach(t => canvas.addEventListener(t, e => { if (fingers.delete(e.pointerId) && g) code(); }));
  canvas.addEventListener('contextmenu', e => { if (g) e.preventDefault(); });
  canvas.addEventListener('wheel', e => { if (g && (e.ctrlKey || e.metaKey)) { e.preventDefault(); zoom(Math.exp(-e.deltaY * .003)); } }, { passive: false });
  canvas.addEventListener('keydown', e => { if (!g) return; const k = { ArrowLeft: [-.08, 0], ArrowRight: [.08, 0], ArrowUp: [0, .06], ArrowDown: [0, -.06] }[e.key]; if (k) { e.preventDefault(); turnBy(...k); code(); } else if (e.key === '+' || e.key === '=') zoom(1.2); else if (e.key === '-') zoom(1 / 1.2); });
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) ask(); }).observe(canvas);
  document.addEventListener('visibilitychange', ask);
  let wide = 0; new ResizeObserver(() => { ask(); if (g && plot.clientWidth !== wide) { wide = plot.clientWidth; profile(); } }).observe(root);
})();
