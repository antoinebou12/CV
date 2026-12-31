// Travels page: a panel (all trips, one trip, one place) and a 3D map that follows it. Each works without the other.
import earcut from './vendor/earcut.js';

(() => {
  const root = document.querySelector('[data-travels]');
  if (!root) return;
  const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.dataset.motion === 'paused';
  const wide = matchMedia('(min-width: 1000px)');
  const rad = d => d * Math.PI / 180, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  const mapBox = $('.trip-map'), stage = $('.trip-stage'), canvas = $('.trip-stage canvas'), layer = $('.trip-pins'), side = $('.trip-side');
  const trips = $$('.trip').map((el, i) => ({ el, i, id: el.id, link: el.querySelector('h2 a'), year: el.querySelector('.trip-year')?.textContent ?? '', find: plain(el.querySelector('.trip-title').textContent), stops: [] }));
  const stops = trips.flatMap(t => (t.stops = [...t.el.querySelectorAll('[data-stop]')].map(el => ({
    el, trip: t, id: el.id, link: el.querySelector('h3 a'), name: el.querySelector('h3').textContent.trim(), lat: +el.dataset.lat, lon: +el.dataset.lon, land: el.dataset.land,
    find: plain(el.dataset.find), shots: el.querySelectorAll('.trip-photos img').length, thumb: el.querySelector('.trip-thumb')?.getAttribute('src'), ok: true,
  }))));
  stops.forEach((s, i) => { s.i = i; });
  // The panel opens the place named in the address. Without the ids the browser does not scroll to it as well, away from the map.
  for (const o of [...trips, ...stops]) o.el.removeAttribute('id');
  if (location.hash) scrollTo({ top: 0, behavior: 'instant' });

  // What the panel and the map show: every trip, the places found, one trip, or one place.
  const now = { view: 'trips', trip: null, stop: null };
  let onMap = () => {}, hintMap = () => {};
  photos();
  panel();
  globe();

  // ---- panel
  function panel() {
    const box = $('.trip-find'), q = box.querySelector('input'), status = $('.trip-status'), steps = $$('[data-step]');
    const words = () => plain(q.value).split(/\s+/).filter(Boolean);
    // On a phone the page scrolls, not the panel. The map is pinned above it, so scrolling to the map itself would do nothing.
    const toPanel = () => { if (!wide.matches || !mapBox.offsetHeight) scrollTo({ top: side.getBoundingClientRect().top + scrollY - mapBox.offsetHeight - parseFloat(getComputedStyle(mapBox).top), behavior: 'instant' }); };
    const show = ({ trip = null, stop = null }, { push = true, move = true } = {}) => {
      if (trip?.stops.length === 1) stop = trip.stops[0];
      const from = now.trip;
      if (trip || stop) q.value = '';
      now.stop = stop; now.trip = stop ? stop.trip : trip; now.view = stop ? 'place' : trip ? 'trip' : words().length ? 'find' : 'trips';
      find();
      root.dataset.view = now.view;
      for (const t of trips) t.el.classList.toggle('open', t === now.trip);
      for (const s of stops) s.el.classList.toggle('open', s === stop);
      const row = now.view === 'place' ? stops : trips, at = row.indexOf(stop ?? trip);
      steps.forEach(b => { b.disabled = !row[at + +b.dataset.step]; });
      if (push) history.pushState(null, '', stop || trip ? `#${(stop ?? trip).id}` : location.pathname + location.search);
      if (now.view !== 'find') side.scrollTop = 0;
      if (move) {
        const link = (stop ?? trip ?? from)?.link;
        link?.focus({ preventScroll: true });
        toPanel();
        if (!stop && !trip) link?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
      }
      onMap();
    };
    const find = () => {
      const w = words(), has = (s, text) => w.every(v => text.includes(v));
      let found = stops.filter(s => has(s, s.find));
      if (!found.length) found = stops.filter(s => has(s, `${s.find} ${s.trip.find}`)); // the title of a trip, when no place matches
      for (const s of stops) { s.ok = found.includes(s); s.el.hidden = !s.ok; }
      const n = found.length; status.textContent = !w.length ? '' : n === 0 ? status.dataset.none : n === 1 ? status.dataset.one : status.dataset.many.replace('%', n);
      return found;
    };
    const route = () => {
      const id = decodeURIComponent(location.hash.slice(1)), stop = stops.find(s => s.id === id), trip = trips.find(t => t.id === id);
      show({ stop, trip }, { push: false, move: false });
    };
    now.open = show;

    q.addEventListener('input', () => show({}, { push: Boolean(location.hash), move: false }));
    box.addEventListener('submit', e => { e.preventDefault(); const [first] = find(); if (words().length && first) show({ stop: first }); });
    for (const o of [...trips, ...stops]) o.link.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault(); show(trips.includes(o) ? { trip: o } : { stop: o });
    });
    for (const t of trips) for (const [kind, on] of [['pointerenter', t], ['pointerleave', null], ['focusin', t], ['focusout', null]]) t.el.addEventListener(kind, () => hintMap(on));
    $('.trip-back').addEventListener('click', () => show({}));
    steps.forEach(b => b.addEventListener('click', () => {
      const by = +b.dataset.step;
      if (now.stop) show({ stop: stops[now.stop.i + by] }); else show({ trip: trips[now.trip.i + by] });
      (b.disabled ? steps.find(o => !o.disabled) : b)?.focus({ preventScroll: true });
    }));
    addEventListener('popstate', route);
    route();
    if (now.trip) toPanel();
  }

  // ---- photos open larger, with the previous and next one of the same place, or of the open trip, a key away
  function photos() {
    const box = $('.trip-viewer'), links = $$('.trip-photos a');
    if (!box?.showModal || !links.length) return;
    const img = box.querySelector('img'), text = box.querySelector('figcaption'), count = box.querySelector('[data-count]');
    let at = 0, all = [];
    const show = i => {
      at = (i + all.length) % all.length;
      const a = all[at], small = a.querySelector('img');
      img.src = a.href; img.alt = small.alt; img.width = +a.dataset.w; img.height = +a.dataset.h;
      img.style.backgroundImage = `url("${small.currentSrc || small.src}")`; // the small picture holds the place while the large one loads
      text.textContent = a.dataset.caption; count.textContent = `${at + 1} / ${all.length}`;
    };
    for (const a of links) a.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault(); all = now.view === 'trip' ? [...now.trip.el.querySelectorAll('.trip-photos a')] : [...a.parentElement.children]; show(all.indexOf(a)); box.showModal();
      box.querySelectorAll('[data-go]').forEach(b => { b.hidden = all.length < 2; });
    });
    box.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => show(at + +b.dataset.go)));
    box.addEventListener('keydown', e => { const go = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (go) { e.preventDefault(); show(at + go); } });
    box.addEventListener('click', e => { if (e.target === box) box.close(); });
    box.addEventListener('close', () => { img.removeAttribute('src'); all[at]?.focus({ preventScroll: true }); all[at]?.scrollIntoView({ block: 'nearest' }); });
    let x = null;
    img.addEventListener('pointerdown', e => { x = e.pointerType === 'mouse' ? null : e.clientX; });
    img.addEventListener('pointerup', e => { if (x !== null && Math.abs(e.clientX - x) > 40) show(at + (e.clientX < x ? 1 : -1)); x = null; });
  }

  // ---- map
  function globe() {
    const gl = canvas.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true });
    if (!gl) { root.classList.add('no-map'); return; }
    const TAN = Math.tan(rad(15)), NEAREST = .1, STEP = 4, HIGH = .012, LOW = .0035; // heights of the countries, for a globe of radius 1
    const xyz = (lat, lon) => [Math.cos(rad(lat)) * Math.sin(rad(lon)), Math.sin(rad(lat)), Math.cos(rad(lat)) * Math.cos(rad(lon))];
    const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const mix = (...parts) => [0, 1, 2].map(k => parts.reduce((t, [v, by]) => t + v[k] * by, 0));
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
    // Sea: one large triangle. Each pixel asks where its ray meets the sphere, so the edge is smooth at any zoom,
    // and writes the depth of that point, so the sphere hides what is behind it.
    const sea = program(
      `out vec2 v; void main() { v = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1.; gl_Position = vec4(v, 0, 1); }`,
      `in vec2 v; out vec4 o; uniform vec3 eye, right, up, ahead, light, sea, glow; uniform vec2 span, deep; uniform float px;
       void main() {
         vec3 d = normalize(ahead + right * v.x * span.x + up * v.y * span.y);
         float b = dot(eye, d), near = sqrt(max(dot(eye, eye) - b * b, 0.)), t = -b - sqrt(max(1. - near * near, 0.));
         float cover = b < 0. ? clamp((1. - near) / (px * -b) + .5, 0., 1.) : 0.;
         vec3 n = normalize(eye + d * t);
         float rim = pow(1. - clamp(dot(n, -d), 0., 1.), 3.), shine = pow(max(dot(reflect(d, n), light), 0.), 24.);
         vec3 c = mix(sea * mix(.74, 1.08, smoothstep(-.4, 1., dot(n, light))), glow, rim * .6 + shine * .12);
         float air = b < 0. ? exp(-max(near - 1., 0.) * 26.) * .4 * (1. - cover) : 0.; // a thin layer of air around the globe
         o = vec4(c * cover + glow * air, cover + air);
         float z = t * dot(d, ahead);
         gl_FragDepth = near < 1. && b < 0. ? (deep.x + deep.y / z) * .5 + .5 : 1.;
       }`);
    // Land: tops and cliffs. `info` is the height of the point and what it is: +1 for a country visited, +2 for a cliff.
    const land = program(
      `in vec3 pos; in vec2 info; uniform mat4 vp; uniform vec3 light; uniform float lift, shadow; out vec3 p; flat out float kind;
       void main() { kind = info.y; p = shadow > 0. ? normalize(pos - light * shadow) * 1.0003 : pos * (1. + info.x * lift); gl_Position = vp * vec4(p, 1); }`,
      `in vec3 p; flat in float kind; out vec4 o; uniform vec3 eye, light, a, b, glow; uniform float shadow, alpha;
       void main() {
         if (shadow > 0.) { o = vec4(0, 0, 0, .16); return; }
         vec3 look = normalize(eye - p), n = normalize(p); bool cliff = kind > 1.5;
         float rim = pow(1. - clamp(dot(n, look), 0., 1.), 3.);
         if (cliff) { n = normalize(cross(dFdx(p), dFdy(p))); if (dot(n, look) < 0.) n = -n; }
         vec3 c = mix(a, b, mod(kind, 2.)) * mix(.74, 1.06, smoothstep(-.4, 1., dot(n, light))) * (cliff ? .74 : 1.);
         o = vec4(mix(c, glow, rim * .5), 1) * alpha;
       }`);
    // Routes: a ribbon with a constant width in pixels.
    const route = program(
      `in vec3 pos, next; in vec2 side; uniform mat4 vp; uniform vec2 size; uniform float width, ground; out vec2 k;
       void main() {
         vec4 a = vp * vec4(pos * ground, 1), b = vp * vec4(next * ground, 1); vec2 d = (b.xy / b.w - a.xy / a.w) * size; d = length(d) > 1e-6 ? normalize(d) : vec2(1, 0);
         k = side; a.xy += vec2(-d.y, d.x) * side.x * (width + 1.) / size * a.w; gl_Position = a;
       }`,
      `in vec2 k; out vec4 o; uniform vec3 ink; uniform float done, alpha, width;
       void main() { if (k.y > done) discard; o = vec4(ink, 1) * alpha * clamp((1. - abs(k.x)) * (width + 1.), 0., 1.); }`);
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
      const w = await (await fetch(mapBox.dataset.world)).json();
      // A country can own land far away: French Guiana is part of France, but a trip to France did not go there. NEAR is about 5000 km.
      const NEAR = .765, been = new Map(); for (const s of stops) been.set(s.land, [...(been.get(s.land) ?? []), xyz(s.lat, s.lon)]);
      const visited = (id, pts) => (been.get(id) ?? []).some(s => pts.some(([x, y]) => Math.hypot(...xyz(y, x).map((v, i) => v - s[i])) < NEAR));
      const arcs = w.arcs.map(a => { let x = 0, y = 0; return a.map(([dx, dy]) => [(x += dx) * w.scale[0] + w.move[0], (y += dy) * w.scale[1] + w.move[1]]); });
      const ring = r => {
        const out = []; for (const a of r) { const pts = a < 0 ? [...arcs[~a]].reverse() : arcs[a]; out.push(...(out.length ? pts.slice(1) : pts)); } out.pop();
        // East of 180° the longitude starts again at -180: keep counting up, or the shape would wrap around the whole globe.
        for (let i = 1; i < out.length; i++) while (Math.abs(out[i][0] - out[i - 1][0]) > 180) out[i] = [out[i][0] + (out[i][0] < out[i - 1][0] ? 360 : -360), out[i][1]];
        if (Math.abs(out.at(-1)[0] - out[0][0]) > 180) out.push([out.at(-1)[0], -90], [out[0][0], -90]); // Antarctica goes around the pole: fill it
        return out;
      };
      // Long edges would cut through the globe. All shapes split them in halves, at the same points.
      const parts = (p, q) => 2 ** Math.max(0, Math.ceil(Math.log2(Math.hypot(p[0] - q[0], p[1] - q[1]) / STEP)));
      const along = (p, q, t) => xyz(p[1] + (q[1] - p[1]) * t, p[0] + (q[0] - p[0]) * t);
      const seam = (p, q) => (Math.abs(Math.abs(p[0]) - 180) < .1 && Math.abs(Math.abs(q[0]) - 180) < .1) || p[1] < -89 || q[1] < -89;
      const verts = [], tops = [], cliffs = [], lines = [], uses = new Map();
      let slice = performance.now();
      for (const c of w.countries) {
        for (const poly of c.p) {
          const pts = [], holes = [], rings = poly.map(ring), seen = visited(c.id, rings[0]) ? 1 : 0, height = seen ? HIGH : LOW;
          poly.flat().forEach(a => { const k = a < 0 ? ~a : a, u = uses.get(k) ?? { n: 0, height: 0 }; u.n++; u.height = Math.max(u.height, height); uses.set(k, u); });
          rings.forEach((r, i) => { if (i) holes.push(pts.length); pts.push(...r); });
          let tris = earcut(pts.flat(), holes); const base = verts.length / 5;
          for (let pass = 0; pass < 8; pass++) {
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
          for (const [x, y] of pts) verts.push(...xyz(y, x), height, seen);
          for (const t of tris) tops.push(t + base);
          for (const r of rings) r.forEach((p, i) => {
            const q = r[(i + 1) % r.length]; if (seam(p, q)) return;
            for (let k = 0, n = parts(p, q); k < n; k++) {
              const at = verts.length / 5, one = along(p, q, k / n), two = along(p, q, (k + 1) / n);
              verts.push(...one, 0, seen + 2, ...two, 0, seen + 2, ...one, height, seen + 2, ...two, height, seen + 2);
              cliffs.push(at, at + 1, at + 2, at + 2, at + 1, at + 3);
            }
          });
        }
        if (performance.now() - slice > 10) { await new Promise(r => setTimeout(r)); slice = performance.now(); }
      }
      // A line only where two countries meet: the coast already shows as a cliff.
      for (const [k, use] of uses) if (use.n > 1) for (let i = 1; i < arcs[k].length; i++) {
        const p = arcs[k][i - 1], q = arcs[k][i]; if (seam(p, q)) continue;
        for (let j = 0, n = parts(p, q); j < n; j++) for (const t of [j / n, (j + 1) / n]) lines.push(...along(p, q, t), use.height + .0002, 0);
      }
      gl.bindVertexArray(null);
      const v = buffer(new Float32Array(verts)), l = buffer(new Float32Array(lines)), e = buffer(new Uint32Array([...tops, ...cliffs]), gl.ELEMENT_ARRAY_BUFFER);
      ground = { vao: layout(land, 20, [['pos', v, 3, 0], ['info', v, 2, 12]], e), tops: tops.length, all: tops.length + cliffs.length };
      borders = { vao: layout(land, 20, [['pos', l, 3, 0], ['info', l, 2, 12]]), n: lines.length / 5 };
      mapBox.dataset.ready = ''; wake();
    }

    // -- places and the lines between them; every trip leaves from home and comes back
    for (const s of stops) s.p = xyz(s.lat, s.lon);
    const start = xyz(+root.dataset.homeLat, +root.dataset.homeLon), legs = [], data = [];
    const leg = (a, b, stop, back) => {
      const angle = between(a, b); if (angle < .003) return;
      const n = Math.round(clamp(angle * 60, 14, 90)), rise = Math.min(.28, angle * .22), first = data.length / 8, pts = [];
      for (let i = 0; i <= n; i++) {
        const t = i / n; pts.push(mix([a, Math.sin((1 - t) * angle) / Math.sin(angle)], [b, Math.sin(t * angle) / Math.sin(angle)]).map(c => c * (1.0003 + rise * 4 * t * (1 - t))));
      }
      pts.forEach((p, i) => { const q = pts[i + 1] ?? p.map((c, k) => 2 * c - pts[i - 1][k]); for (const s of [-1, 1]) data.push(...p, ...q, s, i / n); });
      legs.push({ first, n: (n + 1) * 2, stop, back, trip: stop.trip, done: 0 });
    };
    for (const { stops: way } of trips) way.forEach((s, i) => { leg(way[i - 1]?.p ?? start, s.p, s, false); if (i === way.length - 1) leg(s.p, start, s, true); });
    const ribbon = buffer(new Float32Array(data)), ribbonVao = layout(route, 32, [['pos', ribbon, 3, 0], ['next', ribbon, 3, 12], ['side', ribbon, 2, 24]]);

    const pins = stops.map(s => {
      const el = document.createElement('div'), card = document.createElement('div'), name = document.createElement('span');
      if (s.thumb) { const im = new Image(144, 144); im.src = s.thumb; im.alt = ''; im.draggable = false; im.decoding = 'async'; card.append(im); }
      name.className = 'pin-name'; name.textContent = s.name;
      if (s.trip.year) { const y = document.createElement('small'); y.textContent = s.trip.year; name.append(' ', y); }
      card.className = 'pin-card'; card.append(name); el.append(card); layer.append(el);
      el.addEventListener('click', () => { if (moved <= 6) now.open({ stop: s }); });
      return { s, el, card, name: s.name.length * 7.3 + 16, year: s.trip.year ? 36 : 0 };
    });

    // -- colours follow the page theme
    const ink = {}, probe = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true });
    const theme = () => {
      const css = getComputedStyle(mapBox);
      for (const k of ['sea', 'land', 'seen', 'line', 'glow', 'route']) {
        probe.fillStyle = css.getPropertyValue(`--globe-${k}`).trim(); probe.fillRect(0, 0, 1, 1);
        ink[k] = [...probe.getImageData(0, 0, 1, 1).data].slice(0, 3).map(c => c / 255);
      }
      wake();
    };

    // -- camera: looks at a point on the ground from `far` away, leaning back when close
    const middle = unit(mix(...stops.map(s => [s.p, 1]), [start, stops.length / 3]));
    const lonlat = p => [Math.atan2(p[0], p[2]), Math.asin(clamp(p[1], -1, 1))];
    let W = 0, H = 0, shown = true, frame = 0, last = 0, hint = null, moved = 0, cam = null, lift = 1;
    const whole = () => 2.95 * (W ? Math.max(1, H / W * .98) : 1);
    const at = { p: middle, far: whole() }, want = { p: middle, far: whole() }, spin = [0, 0];
    const northOf = p => { const [lon] = lonlat(p); return cross(p, [Math.cos(lon), 0, -Math.sin(lon)]); };
    const look = () => {
      const [lon] = lonlat(at.p), n = at.p, east = [Math.cos(lon), 0, -Math.sin(lon)], north = cross(n, east);
      const lean = rad(52) * Math.pow(clamp(1 - Math.log(at.far / NEAREST) / Math.log(2.2 / NEAREST), 0, 1), .8), c = Math.cos(lean), s = Math.sin(lean);
      const back = mix([n, c], [north, -s]), up = mix([north, c], [n, s]), eye = mix([n, 1], [back, at.far]), ahead = back.map(v => -v);
      const asp = W / H, zn = at.far * .05, zf = at.far + 3, A = (zf + zn) / (zf - zn), B = -2 * zf * zn / (zf - zn);
      const rows = [east.map(v => v / (TAN * asp)), up.map(v => v / TAN), ahead], t = rows.map(r => -dot(r, eye));
      lift = clamp(at.far, .3, 1.7);
      cam = { eye, right: east, up, ahead, light: unit(mix([back, .7], [up, .6], [east, -.55])), span: [TAN * asp, TAN], deep: [A, B], vp: [0, 1, 2].flatMap(k => [rows[0][k], rows[1][k], A * rows[2][k], rows[2][k]]).concat([t[0], t[1], A * t[2] + B, t[2]]) };
    };
    const screen = p => {
      const m = cam.vp, w = p[0] * m[3] + p[1] * m[7] + p[2] * m[11] + m[15];
      return [(1 + (p[0] * m[0] + p[1] * m[4] + p[2] * m[8] + m[12]) / w) / 2 * W, (1 - (p[0] * m[1] + p[1] * m[5] + p[2] * m[9] + m[13]) / w) / 2 * H];
    };
    const under = (x, y) => { // the point of the globe under the pointer
      const d = unit(mix([cam.ahead, 1], [cam.right, (x / W * 2 - 1) * cam.span[0]], [cam.up, (1 - y / H * 2) * cam.span[1]])), b = dot(cam.eye, d), q = b * b - dot(cam.eye, cam.eye) + 1;
      return q < 0 ? null : unit(mix([cam.eye, 1], [d, -b - Math.sqrt(q)]));
    };
    const turnTo = (a, b, t) => {
      const angle = between(a, b); if (angle < 1e-6 || t >= 1) return b; if (angle > 3.1) b = unit([b[0] + .02, b[1] + .02, b[2]]);
      return unit(mix([a, Math.sin((1 - t) * angle)], [b, Math.sin(t * angle)]));
    };

    // The way travelled so far is bright, the rest of the trip is faint.
    const travelled = l => l.trip === now.trip && (!now.stop || (l.stop.i <= now.stop.i && !l.back));
    function move(dt) { // returns true while something still moves
      if (Math.hypot(...spin) > .05) { drag(spin[0] * dt * 60, spin[1] * dt * 60); const k = Math.pow(.92, dt * 60); spin[0] *= k; spin[1] *= k; } else spin[0] = spin[1] = 0;
      const angle = between(at.p, want.p), still = calm();
      // The farther the target, the higher the camera climbs on the way there.
      const goal = still ? want.far : Math.max(want.far, Math.min(whole(), want.far + angle * 1.1));
      at.p = turnTo(at.p, want.p, still ? 1 : 1 - Math.exp(-dt * 3.6));
      at.far = still ? goal : at.far * Math.pow(goal / at.far, 1 - Math.exp(-dt * 4.6));
      let busy = angle > 1e-4 || Math.abs(at.far / want.far - 1) > .002 || spin[0] !== 0 || spin[1] !== 0;
      for (const l of legs) {
        const to = travelled(l) ? 1 : 0; if (l.done === to) continue;
        l.done = still || to < l.done ? to : Math.min(1, l.done + dt * 1.1); busy = true;
      }
      return busy;
    }

    function draw(time) {
      frame = 0;
      const dt = Math.min(.05, (time - last) / 1000 || .016); last = time;
      const busy = move(dt); look();
      const use = (prog, vao, values) => { gl.useProgram(prog.p); gl.bindVertexArray(vao); for (const [k, v] of Object.entries(values)) set(prog.u[k], v); };
      const set = (u, v) => { if (!u) return; if (typeof v === 'number') gl.uniform1f(u, v); else if (v.length === 2) gl.uniform2fv(u, v); else if (v.length === 3) gl.uniform3fv(u, v); else gl.uniformMatrix4fv(u, false, v); };
      gl.viewport(0, 0, canvas.width, canvas.height); gl.depthMask(true); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
      use(sea, empty, { eye: cam.eye, right: cam.right, up: cam.up, ahead: cam.ahead, light: cam.light, span: cam.span, deep: cam.deep, px: 2 * TAN / canvas.height, sea: ink.sea, glow: ink.glow });
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (ground) {
        use(land, ground.vao, { vp: cam.vp, eye: cam.eye, light: cam.light, lift, alpha: 1, a: ink.land, b: ink.seen, glow: ink.glow, shadow: .008 * lift });
        gl.depthMask(false); gl.drawElements(gl.TRIANGLES, ground.tops, gl.UNSIGNED_INT, 0);
        gl.depthMask(true); set(land.u.shadow, 0); gl.drawElements(gl.TRIANGLES, ground.all, gl.UNSIGNED_INT, 0);
        gl.depthMask(false); gl.bindVertexArray(borders.vao); set(land.u.a, ink.line); set(land.u.alpha, .8); gl.drawArrays(gl.LINES, 0, borders.n);
      }
      gl.depthMask(false); use(route, ribbonVao, { vp: cam.vp, size: [W, H], ink: ink.route, ground: 1 + HIGH * lift });
      const line = (l, done, width, alpha) => { set(route.u.done, done); set(route.u.width, width); set(route.u.alpha, alpha); gl.drawArrays(gl.TRIANGLE_STRIP, l.first, l.n); };
      for (const l of legs) {
        if (now.trip) { line(l, 1, 1.5, l.trip === now.trip ? .45 : .12); if (l.done) line(l, l.done, 3, 1); }
        else if (now.view === 'find') { if (l.stop.ok) line(l, 1, 1.5, .5); }
        else line(l, 1, l.trip === hint ? 3.5 : 2, hint && l.trip !== hint ? .2 : .9);
      }
      place();
      if (busy) wake();
    }

    // A photo where there is room, or else the name once the map is close, or else a dot.
    const mine = s => !now.trip || s.trip === now.trip;
    const rank = ({ s }) => (s === now.stop ? 1e6 : 0) + (now.trip && mine(s) ? 1e4 : 0) + (hint && s.trip === hint ? 1e3 : 0) + s.shots - s.i / 1e3;
    function place() {
      const taken = [[W - 64, H - 104, W, H]], spots = [], size = wide.matches ? 64 : 52, big = wide.matches ? 104 : 76;
      for (const pin of pins.map(p => [rank(p), p]).sort((a, b) => b[0] - a[0]).map(q => q[1])) {
        const { s, el, card } = pin, on = s === now.stop, text = pin.name + (now.trip && mine(s) ? 0 : pin.year), high = s.p.map(c => c * (1 + HIGH * lift));
        const front = dot(s.p, cam.eye) - 1, [x, y] = front > 0 ? screen(high) : [-1e3, 0];
        // Two visits to one city share a pin.
        const off = !s.ok || front <= 0 || x < -20 || y < -10 || x > W + 20 || y > H + 90 || spots.some(p => between(p, s.p) < .002);
        el.hidden = off; if (off) continue; spots.push(s.p);
        let kind = 'dot', slide = 0;
        if (on || (mine(s) && front > .03)) for (const [name, photo] of [['photo', s.thumb ? (on ? big : size) : 0], ['name', 0]]) {
          if (name === 'name' && at.far > 1.6) break;
          const w = Math.max(photo, text) + 6; slide = clamp(x, w / 2 + 4, W - w / 2 - 4) - x;
          const box = [x + slide - w / 2, y - photo - 46, x + slide + w / 2, y + 8];
          if (!on && taken.some(q => box[0] < q[2] && box[2] > q[0] && box[1] < q[3] && box[3] > q[1])) continue;
          taken.push(box); kind = name; break;
        }
        el.className = `pin ${kind}${on ? ' now' : ''}${mine(s) ? '' : ' other'}`;
        el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`; el.style.zIndex = on ? 3 : kind === 'dot' ? 1 : 2;
        card.style.setProperty('--slide', `${kind === 'dot' ? 0 : slide.toFixed(1)}px`);
      }
    }
    function wake() { if (shown && ink.route && W && !frame) frame = requestAnimationFrame(t => { if (!last || t - last > 200) last = t - 16; draw(t); }); }

    // -- what to look at
    const aim = (p, far) => { want.far = clamp(far, NEAREST, whole()); want.p = far >= whole() ? p : unit(mix([p, 1], [northOf(p), want.far * .045])); spin[0] = spin[1] = 0; };
    const fit = list => { const c = unit(mix(...list.map(s => [s.p, 1]))); aim(c, Math.max(.2, Math.max(...list.map(s => between(c, s.p))) * 5.4 / Math.min(1, W / H || 1))); };
    onMap = () => {
      const found = stops.filter(s => s.ok); hint = null;
      if (now.stop) { // close enough to tell the place from its neighbours on the same trip
        const gaps = now.trip.stops.map(o => between(o.p, now.stop.p)).filter(a => a > .002); aim(now.stop.p, clamp(Math.min(.14, ...gaps) * 3.2, .24, .45));
      } else if (now.trip) fit(now.trip.stops);
      else if (now.view === 'find' && found.length) fit(found);
      else aim(middle, whole());
      wake();
    };
    hintMap = t => { const next = now.view === 'trips' ? t : null; if (next !== hint) { hint = next; wake(); } };

    // -- hands on the map
    function drag(dx, dy) {
      const [lon, lat] = lonlat(at.p), step = Math.min(2 * TAN * at.far / H, .02);
      at.p = xyz(clamp((lat + dy * step) * 180 / Math.PI, -84, 84), (lon - dx * step / Math.max(.25, Math.cos(lat))) * 180 / Math.PI); want.p = at.p;
    }
    const zoom = (k, x, y) => { // towards the pointer
      const before = want.far, spot = k < 1 && x !== undefined && under(x, y); want.far = clamp(before * k, NEAREST, whole());
      if (spot) want.p = turnTo(want.p, spot, 1 - want.far / before);
      wake();
    };
    const fingers = new Map(); let pinch = 0;
    stage.addEventListener('pointerdown', e => { if (e.button) return; fingers.set(e.pointerId, [e.clientX, e.clientY]); moved = 0; pinch = 0; spin[0] = spin[1] = 0; });
    addEventListener('pointermove', e => {
      const was = fingers.get(e.pointerId); if (!was) return;
      const dx = e.clientX - was[0], dy = e.clientY - was[1]; fingers.set(e.pointerId, [e.clientX, e.clientY]); moved += Math.abs(dx) + Math.abs(dy);
      if (moved < 6) return;
      stage.classList.add('dragging'); want.far = at.far;
      if (fingers.size === 2) { const [a, b] = [...fingers.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) want.far = at.far = clamp(at.far * pinch / d, NEAREST, whole()); pinch = d; }
      drag(dx / fingers.size, dy / fingers.size);
      if (!calm()) { spin[0] = dx * .5; spin[1] = dy * .5; }
      wake();
    });
    for (const k of ['pointerup', 'pointercancel']) addEventListener(k, e => { if (!fingers.delete(e.pointerId)) return; pinch = 0; if (fingers.size) spin[0] = spin[1] = 0; stage.classList.remove('dragging'); wake(); });
    // The wheel zooms. Once the whole globe shows, a new turn of the wheel scrolls the page, so nobody gets stuck on the map.
    let wheeled = 0, scrolled = 0;
    addEventListener('scroll', () => { scrolled = performance.now(); }, { passive: true });
    stage.addEventListener('wheel', e => {
      const t = performance.now(), out = e.deltaY > 0 && want.far >= whole() * .999;
      if (!e.ctrlKey && (t - scrolled < 250 || (out && t - wheeled > 250))) return;
      e.preventDefault(); wheeled = t; const r = stage.getBoundingClientRect(), by = e.deltaY * (e.deltaMode ? 30 : 1);
      zoom(Math.exp(clamp(by, -120, 120) * (e.ctrlKey ? .01 : .0025)), e.clientX - r.left, e.clientY - r.top);
    }, { passive: false });
    stage.addEventListener('dblclick', e => { const r = stage.getBoundingClientRect(); if (!e.target.closest('.pin')) zoom(.45, e.clientX - r.left, e.clientY - r.top); });
    stage.addEventListener('keydown', e => {
      const step = { ArrowLeft: [40, 0], ArrowRight: [-40, 0], ArrowUp: [0, 40], ArrowDown: [0, -40] }[e.key];
      if (step) { e.preventDefault(); drag(...step); wake(); } else if (e.key === '+' || e.key === '=') zoom(.7); else if (e.key === '-') zoom(1.4);
    });
    $$('[data-zoom]').forEach(b => b.addEventListener('click', () => zoom(+b.dataset.zoom)));

    new ResizeObserver(() => {
      const all = want.far >= whole() * .98, d = Math.min(devicePixelRatio, 2); W = stage.clientWidth; H = stage.clientHeight; if (!W || !H) return;
      canvas.width = W * d; canvas.height = H * d; if (all) { want.far = whole(); if (now.view === 'trips') at.far = want.far; } wake();
    }).observe(stage);
    new IntersectionObserver(([e]) => { shown = e.isIntersecting; if (shown) wake(); }).observe(stage);
    new MutationObserver(() => requestAnimationFrame(theme)).observe(document.documentElement, { attributeFilter: ['class'] });
    canvas.addEventListener('webglcontextlost', () => root.classList.add('no-map'));
    theme(); onMap();
    world().catch(() => { mapBox.dataset.failed = ''; });
  }
})();
