// Travels page: a globe that follows the list of places. The list works alone; this only adds to it.
import earcut from './vendor/earcut.js';

(() => {
  const root = document.querySelector('[data-travels]');
  if (!root) return;
  const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.dataset.motion === 'paused';
  const rad = d => d * Math.PI / 180, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  const map = $('.trip-map'), stage = $('.trip-stage'), canvas = $('.trip-stage canvas'), layer = $('.trip-pins');
  const stops = $$('[data-stop]').map((el, i) => ({
    el, i, id: el.id, name: el.querySelector('h3').textContent.trim(), lat: +el.dataset.lat, lon: +el.dataset.lon,
    trip: +el.dataset.trip, find: plain(el.dataset.find), country: el.dataset.country, shots: el.querySelectorAll('.trip-photos img').length, ok: true,
  }));
  const home = { lat: +root.dataset.homeLat, lon: +root.dataset.homeLon };
  let filtered = () => {};

  photos();
  find();
  globe();

  // ---- photos open larger, with the previous and next one a key away
  function photos() {
    const box = $('.trip-viewer'), links = $$('.trip-photos a');
    if (!box?.showModal || !links.length) return;
    const img = box.querySelector('img'), text = box.querySelector('figcaption'), count = box.querySelector('[data-count]');
    const list = () => links.filter(a => !a.closest('[hidden]'));
    let at = 0;
    const show = i => {
      const all = list(); at = (i + all.length) % all.length;
      const a = all[at], small = a.querySelector('img');
      img.src = a.href; img.alt = small.alt; img.width = +a.dataset.w; img.height = +a.dataset.h;
      img.style.backgroundImage = `url("${small.currentSrc || small.src}")`; // the small picture holds the place while the large one loads
      text.textContent = a.dataset.caption; count.textContent = `${at + 1} / ${all.length}`;
    };
    for (const a of links) a.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault(); show(list().indexOf(a)); box.showModal();
    });
    box.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => show(at + +b.dataset.go)));
    box.addEventListener('keydown', e => { const go = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (go) { e.preventDefault(); show(at + go); } });
    box.addEventListener('click', e => { if (e.target === box) box.close(); });
    box.addEventListener('close', () => { const a = list()[at]; img.removeAttribute('src'); a?.focus({ preventScroll: true }); a?.scrollIntoView({ block: 'nearest' }); });
    let x = null;
    img.addEventListener('pointerdown', e => { x = e.pointerType === 'mouse' ? null : e.clientX; });
    img.addEventListener('pointerup', e => { if (x !== null && Math.abs(e.clientX - x) > 40) show(at + (e.clientX < x ? 1 : -1)); x = null; });
  }

  // ---- search and country
  function find() {
    const box = $('.trip-find'), q = box.querySelector('input'), pick = box.querySelector('select'), status = $('.trip-status');
    const apply = () => {
      const words = plain(q.value).split(/\s+/).filter(Boolean); let n = 0;
      for (const s of stops) { s.ok = (!pick.value || s.country === pick.value) && words.every(w => s.find.includes(w)); s.el.hidden = !s.ok; n += s.ok; }
      $$('.trip').forEach(t => { t.hidden = !t.querySelector('[data-stop]:not([hidden])'); });
      status.textContent = n === stops.length ? '' : n === 0 ? status.dataset.none : n === 1 ? status.dataset.one : status.dataset.many.replace('%', n);
      filtered(n < stops.length);
    };
    box.hidden = false;
    q.addEventListener('input', apply); pick.addEventListener('change', apply);
    box.addEventListener('submit', e => e.preventDefault());
  }

  // ---- globe
  function globe() {
    const gl = canvas.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true });
    if (!gl) { map.remove(); root.classList.add('no-map'); return; }
    map.hidden = false;
    const FOV = rad(30), TAN = Math.tan(FOV / 2), NEAREST = .13;
    const xyz = (lat, lon, r = 1) => [Math.cos(rad(lat)) * Math.sin(rad(lon)) * r, Math.sin(rad(lat)) * r, Math.cos(rad(lat)) * Math.cos(rad(lon)) * r];
    const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const unit = v => { const l = Math.hypot(...v) || 1; return v.map(c => c / l); };
    const between = (a, b) => Math.acos(clamp(dot(a, b), -1, 1));

    // -- programs
    const program = (vs, fs) => {
      const p = gl.createProgram();
      for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
        const s = gl.createShader(type); gl.shaderSource(s, `#version 300 es\nprecision highp float;\n${src}`); gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
        gl.attachShader(p, s);
      }
      gl.linkProgram(p);
      const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const { name } = gl.getActiveUniform(p, i); u[name] = gl.getUniformLocation(p, name); }
      return { p, u, at: n => gl.getAttribLocation(p, n) };
    };
    // Sea: one rectangle; each pixel asks where its ray meets the sphere, so the edge is smooth at any zoom.
    const sea = program(
      `out vec2 v; void main() { v = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1.; gl_Position = vec4(v, 0, 1); }`,
      `in vec2 v; out vec4 o; uniform vec3 eye, right, up, ahead, sea, line; uniform vec2 span; uniform float px;
       void main() {
         vec3 d = normalize(ahead + right * v.x * span.x + up * v.y * span.y);
         float b = dot(eye, d), near = sqrt(max(dot(eye, eye) - b * b, 0.)), t = -b - sqrt(max(1. - near * near, 0.)), w = px * -b;
         float cover = b < 0. ? clamp((1. - near) / w + .5, 0., 1.) : 0.;
         vec3 p = eye + d * t;
         vec2 g = degrees(vec2(atan(p.x, p.z), asin(clamp(p.y, -1., 1.)))) / 15.;
         vec2 f = abs(fract(g + .5) - .5) / max(fwidth(g), 1e-5);
         float grid = (1. - clamp(min(f.y, abs(g.y) > 5.4 ? 9. : f.x), 0., 1.)) * .35;
         float rim = 1. - smoothstep(0., 2.5 * w, 1. - near);
         o = vec4(mix(sea, line, max(grid * step(near, 1.), rim)), 1) * cover;
       }`);
    // Land and borders share one vertex layout: a point on the sphere and whether the country was visited.
    const land = program(
      `in vec3 pos; in float seen; uniform mat4 vp; out vec3 p; out float s; void main() { p = pos; s = seen; gl_Position = vp * vec4(pos, 1); }`,
      `in vec3 p; in float s; out vec4 o; uniform vec3 eye, a, b; uniform float alpha;
       void main() { float h = dot(normalize(p), eye) - 1.; if (h < 0.) discard; o = vec4(mix(a, b, step(.5, s)), 1) * alpha * smoothstep(0., .04, h); }`);
    // Routes: a ribbon with a constant width in pixels, hidden where the globe is in the way.
    const route = program(
      `in vec3 pos, next; in vec2 side; uniform mat4 vp; uniform vec2 size; uniform float width; out vec3 p; out vec2 k;
       void main() {
         vec4 a = vp * vec4(pos, 1), b = vp * vec4(next, 1); vec2 d = (b.xy / b.w - a.xy / a.w) * size; d = length(d) > 1e-6 ? normalize(d) : vec2(1, 0);
         p = pos; k = side; a.xy += vec2(-d.y, d.x) * side.x * (width + 1.) / size * a.w; gl_Position = a;
       }`,
      `in vec3 p; in vec2 k; out vec4 o; uniform vec3 eye, ink; uniform float done, alpha, width;
       void main() {
         if (k.y > done) discard;
         vec3 d = p - eye; float t = -dot(eye, d) / dot(d, d);
         if (t < 1. && length(eye + t * d) < .9995) discard;
         o = vec4(ink, 1) * alpha * clamp((1. - abs(k.x)) * (width + 1.), 0., 1.);
       }`);
    const buffer = (data, target = gl.ARRAY_BUFFER) => { const b = gl.createBuffer(); gl.bindBuffer(target, b); gl.bufferData(target, data, gl.STATIC_DRAW); return b; };
    const layout = (prog, stride, parts, index) => {
      const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
      for (const [name, b, size, offset] of parts) { const l = prog.at(name); if (l < 0) continue; gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, gl.FLOAT, false, stride, offset); }
      if (index) gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, index);
      gl.bindVertexArray(null); return vao;
    };
    const empty = gl.createVertexArray();

    // -- countries
    let ground = null, borders = null;
    async function world() {
      const w = await (await fetch(map.dataset.world)).json();
      const visited = new Set(map.dataset.countries.split(' '));
      const arcs = w.arcs.map(a => { let x = 0, y = 0; return a.map(([dx, dy]) => [(x += dx) * w.scale[0] + w.move[0], (y += dy) * w.scale[1] + w.move[1]]); });
      const ring = r => { const out = []; for (const a of r) { const pts = a < 0 ? [...arcs[~a]].reverse() : arcs[a]; out.push(...(out.length ? pts.slice(1) : pts)); } out.pop(); return out; };
      const STEP = 4, verts = [], index = [], lines = [];
      let slice = performance.now();
      for (const c of w.countries) {
        const seen = visited.has(c.id) ? 1 : 0;
        for (const poly of c.p) {
          const pts = [], holes = [];
          poly.forEach((r, i) => { if (i) holes.push(pts.length); pts.push(...ring(r)); });
          let tris = earcut(pts.flat(), holes); const base = verts.length / 4;
          // Large triangles would cut through the globe: split long edges, the same way on both sides of each edge.
          for (let pass = 0; pass < 7; pass++) {
            const mids = new Map(), next = [];
            const mid = (a, b) => {
              const p = pts[a], q = pts[b]; if (Math.hypot(p[0] - q[0], p[1] - q[1]) <= STEP) return -1;
              const key = Math.min(a, b) * 1e6 + Math.max(a, b); if (!mids.has(key)) { mids.set(key, pts.length); pts.push([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]); } return mids.get(key);
            };
            for (let i = 0; i < tris.length; i += 3) {
              let [a, b, d] = [tris[i], tris[i + 1], tris[i + 2]], m = [mid(a, b), mid(b, d), mid(d, a)];
              const n = m.filter(v => v >= 0).length;
              if (n === 0) { next.push(a, b, d); continue; }
              if (n === 3) { next.push(a, m[0], m[2], m[0], b, m[1], m[2], m[1], d, m[0], m[1], m[2]); continue; }
              // Turn the triangle so that one split edge is the first, or two split edges are the first two.
              while (n === 1 ? m[0] < 0 : m[2] >= 0) { [a, b, d] = [b, d, a]; m = [m[1], m[2], m[0]]; }
              if (n === 1) next.push(a, m[0], d, m[0], b, d); else next.push(m[0], b, m[1], a, m[0], m[1], a, m[1], d);
            }
            tris = next; if (!mids.size) break;
          }
          for (const [x, y] of pts) verts.push(...xyz(y, x), seen);
          for (const t of tris) index.push(t + base);
        }
        if (performance.now() - slice > 10) { await new Promise(r => setTimeout(r)); slice = performance.now(); }
      }
      for (const a of arcs) for (let i = 1; i < a.length; i++) {
        const p = a[i - 1], q = a[i], n = Math.ceil(Math.hypot(p[0] - q[0], p[1] - q[1]) / STEP);
        if ((Math.abs(p[0]) > 179.9 && Math.abs(q[0]) > 179.9) || p[1] < -89 || q[1] < -89) continue; // the cut at the 180th meridian is not a border
        for (let k = 0; k < n; k++) for (const t of [k / n, (k + 1) / n]) lines.push(...xyz(p[1] + (q[1] - p[1]) * t, p[0] + (q[0] - p[0]) * t), 0);
      }
      gl.bindVertexArray(null);
      const v = buffer(new Float32Array(verts)), l = buffer(new Float32Array(lines)), e = buffer(new Uint32Array(index), gl.ELEMENT_ARRAY_BUFFER);
      ground = { vao: layout(land, 16, [['pos', v, 3, 0], ['seen', v, 1, 12]], e), n: index.length };
      borders = { vao: layout(land, 16, [['pos', l, 3, 0], ['seen', l, 1, 12]]), n: lines.length / 4 };
      map.dataset.ready = ''; wake();
    }

    // -- places and the lines between them; every trip leaves from home and comes back
    for (const s of stops) s.p = xyz(s.lat, s.lon);
    const start = xyz(home.lat, home.lon), legs = [], data = [];
    const leg = (a, b, stop, back) => {
      const angle = between(a, b); if (angle < .003) return;
      const n = Math.round(clamp(angle * 60, 14, 90)), lift = Math.min(.28, angle * .22), first = data.length / 8, pts = [];
      for (let i = 0; i <= n; i++) {
        const t = i / n, u = Math.sin((1 - t) * angle) / Math.sin(angle), v = Math.sin(t * angle) / Math.sin(angle), r = 1.0004 + lift * 4 * t * (1 - t);
        pts.push([0, 1, 2].map(k => (a[k] * u + b[k] * v) * r));
      }
      pts.forEach((p, i) => { const q = pts[i + 1] ?? p.map((c, k) => 2 * c - pts[i - 1][k]); for (const s of [-1, 1]) data.push(...p, ...q, s, i / n); });
      legs.push({ first, n: (n + 1) * 2, stop, back, trip: stop.trip, done: 0 });
    };
    stops.forEach((s, i) => {
      const prev = stops[i - 1];
      leg(prev?.trip === s.trip ? prev.p : start, s.p, s, false);
      if (stops[i + 1]?.trip !== s.trip) leg(s.p, start, s, true);
    });
    const ribbon = buffer(new Float32Array(data)), ribbonVao = layout(route, 32, [['pos', ribbon, 3, 0], ['next', ribbon, 3, 12], ['side', ribbon, 2, 24]]);

    const pins = stops.map(s => {
      const li = document.createElement('li'), a = document.createElement('a'), label = document.createElement('span');
      a.href = `#${s.id}`; a.draggable = false;
      if (s.el.dataset.thumb) { const im = new Image(56, 56); im.src = s.el.dataset.thumb; im.alt = ''; im.draggable = false; im.decoding = 'async'; a.append(im); }
      label.textContent = s.name; a.append(label); li.append(a); layer.append(li);
      a.addEventListener('click', e => { e.preventDefault(); if (moved <= 6) go(s); });
      a.addEventListener('focus', () => { if (a.matches(':focus-visible')) { aim(s); wake(); } });
      return { s, li, a, wide: Math.max(60, s.name.length * 7.4 + 10) };
    });
    // Two visits to one city share a pin: the one with more photos.
    for (const p of pins) p.twin = pins.some(q => q !== p && between(q.s.p, p.s.p) < .002 && (q.s.shots > p.s.shots || (q.s.shots === p.s.shots && q.s.i < p.s.i)));

    // -- colours follow the page theme
    const ink = {}, probe = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true });
    const theme = () => {
      const css = getComputedStyle(map);
      for (const k of ['sea', 'land', 'seen', 'line', 'route']) {
        probe.fillStyle = css.getPropertyValue(`--globe-${k}`).trim(); probe.fillRect(0, 0, 1, 1);
        ink[k] = [...probe.getImageData(0, 0, 1, 1).data].slice(0, 3).map(c => c / 255);
      }
      wake();
    };

    // -- camera: looks at a point on the ground from `far` away, leaning back when close
    const FAR = 3.05, middle = stops.length ? unit([0, 1, 2].map(k => stops.reduce((t, s) => t + s.p[k], start[k] * stops.length / 3))) : start;
    const lonlat = p => [Math.atan2(p[0], p[2]), Math.asin(clamp(p[1], -1, 1))];
    let W = 0, H = 0, shown = true, frame = 0, last = 0, active = null, only = false, moved = 0, held = 0, cam = null;
    const whole = () => (W ? FAR * Math.max(1, H / W * .98) : FAR);
    const now = { at: middle, far: FAR }, want = { at: middle, far: FAR }, spin = [0, 0];
    const look = () => {
      const [lon] = lonlat(now.at), n = now.at, east = [Math.cos(lon), 0, -Math.sin(lon)], north = cross(n, east);
      const lean = rad(42) * Math.pow(clamp(1 - Math.log(now.far / NEAREST) / Math.log(1.9 / NEAREST), 0, 1), 1.2), c = Math.cos(lean), s = Math.sin(lean);
      const back = [0, 1, 2].map(k => n[k] * c - north[k] * s), up = [0, 1, 2].map(k => north[k] * c + n[k] * s), eye = [0, 1, 2].map(k => n[k] + back[k] * now.far), ahead = back.map(v => -v);
      const asp = W / H, zn = now.far * .05, zf = now.far + 3, A = (zf + zn) / (zf - zn), B = -2 * zf * zn / (zf - zn);
      const rows = [east.map(v => v / (TAN * asp)), up.map(v => v / TAN), ahead], t = rows.map(r => -dot(r, eye));
      cam = { eye, right: east, up, ahead, span: [TAN * asp, TAN], vp: [0, 1, 2].flatMap(k => [rows[0][k], rows[1][k], A * rows[2][k], rows[2][k]]).concat([t[0], t[1], A * t[2] + B, t[2]]) };
    };
    const screen = p => {
      const m = cam.vp, w = p[0] * m[3] + p[1] * m[7] + p[2] * m[11] + m[15];
      return [(1 + (p[0] * m[0] + p[1] * m[4] + p[2] * m[8] + m[12]) / w) / 2 * W, (1 - (p[0] * m[1] + p[1] * m[5] + p[2] * m[9] + m[13]) / w) / 2 * H];
    };
    const turnTo = (a, b, t) => {
      const angle = between(a, b); if (angle < 1e-6 || t >= 1) return b; if (angle > 3.1) b = unit([b[0] + .02, b[1] + .02, b[2]]);
      const s = Math.sin(angle), u = Math.sin((1 - t) * angle) / s, v = Math.sin(t * angle) / s; return unit([0, 1, 2].map(k => a[k] * u + b[k] * v));
    };

    function move(dt) { // returns true while something still moves
      if (Math.hypot(...spin) > .05) { drag(spin[0] * dt * 60, spin[1] * dt * 60); const k = Math.pow(.92, dt * 60); spin[0] *= k; spin[1] *= k; } else spin[0] = spin[1] = 0;
      const angle = between(now.at, want.at), still = calm();
      // The farther the target, the higher the camera climbs on the way there.
      const goal = still ? want.far : Math.max(want.far, Math.min(whole(), want.far + angle * 1.15));
      now.at = turnTo(now.at, want.at, still ? 1 : 1 - Math.exp(-dt * 4.2));
      now.far = still ? goal : now.far * Math.pow(goal / now.far, 1 - Math.exp(-dt * 5.5));
      let busy = angle > 1e-4 || Math.abs(now.far / want.far - 1) > .002 || spin[0] !== 0 || spin[1] !== 0;
      for (const l of legs) {
        const to = reached(l) ? 1 : 0; if (l.done === to) continue;
        l.done = still || to < l.done ? to : Math.min(1, l.done + dt * 1.15); busy = true;
      }
      return busy;
    }
    // With no place chosen every line is drawn; otherwise only the way so far.
    const reached = l => l.stop.ok && (!active || only || l.stop.i < active.i || (l.stop === active && !l.back));

    function draw(time) {
      frame = 0;
      const dt = Math.min(.05, (time - last) / 1000 || .016); last = time;
      const busy = move(dt); look();
      gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(sea.p); gl.bindVertexArray(empty);
      for (const k of ['eye', 'right', 'up', 'ahead']) gl.uniform3fv(sea.u[k], cam[k]);
      gl.uniform2fv(sea.u.span, cam.span); gl.uniform1f(sea.u.px, 2 * TAN / canvas.height); gl.uniform3fv(sea.u.sea, ink.sea); gl.uniform3fv(sea.u.line, ink.line);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (ground) {
        gl.useProgram(land.p); gl.uniformMatrix4fv(land.u.vp, false, cam.vp); gl.uniform3fv(land.u.eye, cam.eye);
        gl.uniform3fv(land.u.a, ink.land); gl.uniform3fv(land.u.b, ink.seen); gl.uniform1f(land.u.alpha, 1); gl.bindVertexArray(ground.vao); gl.drawElements(gl.TRIANGLES, ground.n, gl.UNSIGNED_INT, 0);
        gl.uniform3fv(land.u.a, ink.line); gl.uniform1f(land.u.alpha, .75); gl.bindVertexArray(borders.vao); gl.drawArrays(gl.LINES, 0, borders.n);
      }
      gl.useProgram(route.p); gl.bindVertexArray(ribbonVao); gl.uniformMatrix4fv(route.u.vp, false, cam.vp); gl.uniform3fv(route.u.eye, cam.eye); gl.uniform2f(route.u.size, W, H); gl.uniform3fv(route.u.ink, ink.route);
      for (const l of legs) {
        if (!l.done) continue;
        const mine = !active || only || l.trip === active.trip;
        gl.uniform1f(route.u.done, l.done); gl.uniform1f(route.u.width, mine && active ? 3 : 2); gl.uniform1f(route.u.alpha, mine ? .95 : .35); gl.drawArrays(gl.TRIANGLE_STRIP, l.first, l.n);
      }
      place();
      if (busy) wake();
    }

    // Photos where there is room, dots where there is not.
    const rank = p => (p.s === active ? 1e6 : 0) + (p.a === document.activeElement || p.a.matches(':hover') ? 1e5 : 0) + (active && p.s.trip === active.trip ? 1e3 : 0) + p.s.shots - p.s.i / 1e3;
    function place() {
      const taken = [];
      for (const p of pins.map(p => [rank(p), p]).sort((a, b) => b[0] - a[0]).map(q => q[1])) {
        const h = dot(p.s.p, cam.eye) - 1, off = h < 0 || !p.s.ok || (p.twin && p.s !== active), [px, y] = off ? [0, 0] : screen(p.s.p);
        const out = off || px < -10 || y < -10 || px > W + 10 || y > H + 60;
        if (p.s === active) p.a.setAttribute('aria-current', 'location'); else p.a.removeAttribute('aria-current');
        p.li.hidden = out; if (out) continue;
        let x = clamp(px, p.wide / 2, W - p.wide / 2); // a photo and its name stay whole at the edge
        const box = [x - p.wide / 2, y - 66, x + p.wide / 2, y + 22], hit = taken.some(q => box[0] < q[2] && box[2] > q[0] && box[1] < q[3] && box[3] > q[1]);
        const photo = !hit && h > .02; if (photo) taken.push(box); else x = px;
        p.li.className = `${photo ? 'photo' : 'dot'}${p.s === active ? ' now' : ''}`;
        p.li.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`; p.li.style.zIndex = p.s === active ? 3 : photo ? 2 : 1;
      }
    }
    function wake() { if (shown && ink.route && W && !frame) frame = requestAnimationFrame(t => { if (!last || t - last > 200) last = t - 16; draw(t); }); }

    // -- what to look at
    const nearby = s => { // close enough to tell the place from its neighbours on the same trip, never closer than a region
      const gap = Math.min(...stops.filter(o => o.trip === s.trip && o !== s).map(o => between(o.p, s.p)).filter(a => a > .002), .5);
      return clamp(gap * 3.2, .34, 1.15);
    };
    function aim(s) { want.at = s.p; want.far = nearby(s); spin[0] = spin[1] = 0; }
    function overview() { want.at = middle; want.far = whole(); spin[0] = spin[1] = 0; }
    function set(s) {
      if (s === active) return;
      active = s; only = false;
      stops.forEach(o => o.el.classList.toggle('now', o === s));
      if (s) aim(s); else overview();
      wake();
    }
    function go(s) {
      if (!s) return;
      held = performance.now() + 1200; set(s); aim(s); only = false; wake();
      s.el.scrollIntoView({ behavior: calm() ? 'instant' : 'smooth', block: 'start' }); history.replaceState(null, '', `#${s.id}`);
    }
    filtered = on => {
      const left = stops.filter(s => s.ok); only = on;
      if (on && left.length) {
        const c = unit([0, 1, 2].map(k => left.reduce((t, s) => t + s.p[k], 0) || 1e-6)), reach = Math.max(...left.map(s => between(c, s.p)));
        want.at = c; want.far = clamp(reach * 4.4, .5, whole());
      } else if (!on) { active = null; stops.forEach(o => o.el.classList.remove('now')); overview(); }
      wake();
    };

    // The place under the reading line drives the globe.
    let queued = false;
    const read = () => {
      queued = false; if (performance.now() < held) return;
      const line = innerHeight * (matchMedia('(min-width: 1000px)').matches ? .42 : .68), rows = stops.filter(s => s.ok);
      if (!rows.length) return;
      if (rows[0].el.getBoundingClientRect().top > line || rows.at(-1).el.getBoundingClientRect().bottom < line * .5) { if (rows.length === stops.length) set(null); return; }
      set(rows.findLast(s => s.el.getBoundingClientRect().top <= line));
    };
    addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(read); } }, { passive: true });
    addEventListener('scrollend', () => { held = 0; });

    // -- hands on the globe
    function drag(dx, dy) {
      const [lon, lat] = lonlat(now.at), step = Math.min(2 * TAN * now.far / H, .02);
      now.at = xyz(clamp((lat + dy * step) * 180 / Math.PI, -84, 84), (lon - dx * step / Math.max(.25, Math.cos(lat))) * 180 / Math.PI); want.at = now.at;
    }
    const zoom = k => { want.far = clamp(want.far * k, NEAREST, whole()); wake(); };
    const fingers = new Map(); let pinch = 0;
    stage.addEventListener('pointerdown', e => { if (e.button) return; fingers.set(e.pointerId, [e.clientX, e.clientY]); moved = 0; pinch = 0; spin[0] = spin[1] = 0; });
    addEventListener('pointermove', e => {
      const was = fingers.get(e.pointerId); if (!was) return;
      const dx = e.clientX - was[0], dy = e.clientY - was[1]; fingers.set(e.pointerId, [e.clientX, e.clientY]); moved += Math.abs(dx) + Math.abs(dy);
      if (moved < 6) return;
      stage.classList.add('dragging'); want.far = now.far;
      if (fingers.size === 2) { const [a, b] = [...fingers.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) want.far = now.far = clamp(now.far * pinch / d, NEAREST, whole()); pinch = d; }
      drag(dx / fingers.size, dy / fingers.size);
      if (!calm()) { spin[0] = dx * .5; spin[1] = dy * .5; }
      wake();
    });
    for (const k of ['pointerup', 'pointercancel']) addEventListener(k, e => { if (!fingers.delete(e.pointerId)) return; pinch = 0; if (fingers.size) spin[0] = spin[1] = 0; stage.classList.remove('dragging'); wake(); });
    // A plain wheel keeps scrolling the page; a trackpad pinch, or Ctrl and the wheel, zooms.
    stage.addEventListener('wheel', e => { if (!e.ctrlKey) return; e.preventDefault(); zoom(Math.exp(clamp(e.deltaY, -60, 60) * .01)); }, { passive: false });
    stage.addEventListener('dblclick', e => { if (!e.target.closest('a')) zoom(.5); });
    stage.addEventListener('keydown', e => {
      const step = { ArrowLeft: [40, 0], ArrowRight: [-40, 0], ArrowUp: [0, 40], ArrowDown: [0, -40] }[e.key];
      if (step && e.target === stage) { e.preventDefault(); drag(...step); wake(); } else if (e.key === '+' || e.key === '=') zoom(.7); else if (e.key === '-') zoom(1.4);
    });
    $$('[data-zoom]').forEach(b => b.addEventListener('click', () => zoom(+b.dataset.zoom)));
    $('[data-whole]').addEventListener('click', () => { only = true; overview(); wake(); });
    $$('[data-step]').forEach(b => b.addEventListener('click', () => {
      const rows = stops.filter(s => s.ok), i = active ? rows.indexOf(active) : b.dataset.step > 0 ? -1 : rows.length;
      go(rows[clamp(i + +b.dataset.step, 0, rows.length - 1)]);
    }));

    new ResizeObserver(() => {
      const all = want.far >= whole() * .98, d = Math.min(devicePixelRatio, 2); W = stage.clientWidth; H = stage.clientHeight; if (!W || !H) return;
      canvas.width = W * d; canvas.height = H * d; if (all) { if (now.far >= want.far * .98) now.far = whole(); want.far = whole(); } wake();
    }).observe(stage);
    new IntersectionObserver(([e]) => { shown = e.isIntersecting; if (shown) wake(); }).observe(stage);
    new MutationObserver(() => requestAnimationFrame(theme)).observe(document.documentElement, { attributeFilter: ['class'] });
    layer.addEventListener('pointerover', wake); layer.addEventListener('pointerout', wake);
    canvas.addEventListener('webglcontextlost', () => { map.remove(); root.classList.add('no-map'); });
    theme(); read();
    world().catch(() => { map.dataset.failed = ''; });
  }
})();
