// 3D prime spiral: the paper's formula (radius √n, both angles n) drawn as points you can turn.
(() => {
  const root = document.querySelector('[data-lab="spiral"]');
  if (!root) return;
  const fr = document.documentElement.lang.startsWith('fr'), L = (en, f) => (fr ? f : en), $ = s => root.querySelector(s);
  const canvas = $('canvas'), out = $('[data-out]'), nIn = $('[data-n]'), armIn = $('[data-arm]'), armBox = $('[data-arms]');
  const MAX = 30000, sieve = new Uint8Array(MAX + 1).fill(1); sieve[0] = sieve[1] = 0;
  for (let i = 2; i * i <= MAX; i++) if (sieve[i]) for (let j = i * i; j <= MAX; j += i) sieve[j] = 0;
  const angles = { rad: 1, gold: 137.508 * Math.PI / 180, phi: 1.61803 };
  let angle = 'rad', primesOnly = false, arm = -1, yaw = .6, pitch = .5, zoom = 1, spin = !matchMedia('(prefers-reduced-motion: reduce)').matches, visible = false, queued = false;
  const gl = canvas.getContext('webgl', { antialias: true, alpha: true });
  root.hidden = false;
  if (!gl) { out.textContent = L('This browser cannot draw WebGL, so the spiral stays off.', 'Ce navigateur ne prend pas en charge WebGL, la spirale reste éteinte.'); canvas.hidden = true; return; }
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, `attribute vec3 p; attribute float k; uniform vec2 rot; uniform vec2 scale; uniform float size, arm, primes; varying vec4 c; uniform vec3 on, off, hi; attribute float a;
    void main(){ float cy=cos(rot.x), sy=sin(rot.x), cx=cos(rot.y), sx=sin(rot.y);
      vec3 q=vec3(cy*p.x+sy*p.y, -sy*p.x+cy*p.y, p.z); q=vec3(q.x, cx*q.y-sx*q.z, sx*q.y+cx*q.z);
      float d=2.6/(2.6-q.y*.9); bool mine=arm>-.5 && abs(a-arm)<.5; bool hide=(primes>.5 && k<.5);
      gl_Position=hide?vec4(2.,2.,0.,1.):vec4(q.x*scale.x*d, q.z*scale.y*d, -q.y*.4, 1.);
      gl_PointSize=size*d*(mine?1.9:(k>.5?1.25:.8));
      c=mine?vec4(hi,1.):vec4(k>.5?on:off, (arm>-.5?.35:1.)*(k>.5?.95:.4)*clamp(d-.15,.25,1.)); }`));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, 'precision mediump float; varying vec4 c; void main(){ float r=length(gl_PointCoord-.5); if(r>.5) discard; gl_FragColor=vec4(c.rgb*c.a,c.a)*smoothstep(.5,.38,r); }'));
  gl.linkProgram(pr); gl.useProgram(pr);
  const U = n => gl.getUniformLocation(pr, n), buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  [['p', 3, 0], ['k', 1, 12], ['a', 1, 16]].forEach(([n, s, o]) => { const i = gl.getAttribLocation(pr, n); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, s, gl.FLOAT, false, 20, o); });
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const count = () => Math.round(Number(nIn.value));
  function build() {
    const N = count(), t = angles[angle], v = new Float32Array(N * 5), R = Math.sqrt(N);
    for (let n = 1; n <= N; n++) { const r = Math.sqrt(n) / R, h = n * t, c = Math.cos(h), s = Math.sin(h); v.set([r * c * c - .5, r * c * s, r * s, sieve[n], n % 44], (n - 1) * 5); }
    gl.bufferData(gl.ARRAY_BUFFER, v, gl.STATIC_DRAW); say(); ask();
  }
  function say() {
    const N = count(), f = x => x.toLocaleString(fr ? 'fr-CA' : 'en-CA'); let p = 0; for (let n = 1; n <= N; n++) p += sieve[n];
    let text = L(`${f(N)} integers, ${f(p)} of them prime.`, `${f(N)} entiers, dont ${f(p)} premiers.`);
    if (arm >= 0) { const list = []; let q = 0; for (let n = arm || 44; n <= N; n += 44) { if (list.length < 4) list.push(n); q += sieve[n]; }
      const why = arm % 2 === 0 ? L('Every number here is even', 'Tous ces nombres sont pairs') : arm % 11 === 0 ? L('Every number here is a multiple of 11', 'Tous ces nombres sont des multiples de 11') : '';
      text += L(` Arm ${arm} holds ${list.join(', ')}… and ${f(q)} prime${q === 1 ? '' : 's'}.`, ` Le bras ${arm} contient ${list.join(', ')}… et ${f(q)} ${q > 1 ? 'nombres premiers' : 'nombre premier'}.`) + (why ? ` ${why}${q ? L(`, so only ${arm} itself can be prime`, `, donc seul ${arm} peut être premier`) : L(', so none can be prime', ', donc aucun ne peut être premier')}.` : ''); }
    out.textContent = text;
  }
  const css = n => { const p = document.createElement('i'); p.style.color = `var(${n})`; root.append(p); const c = getComputedStyle(p).color; p.remove(); const x = document.createElement('canvas').getContext('2d', { willReadFrequently: true }); x.fillStyle = c; x.fillRect(0, 0, 1, 1); return [...x.getImageData(0, 0, 1, 1).data].slice(0, 3).map(v => v / 255); };
  let col = {}; const paint = () => { col = { on: css('--lab-a'), off: css('--lab-c'), hi: css('--lab-b') }; ask(); };
  function frame() {
    queued = false; const dpr = Math.min(devicePixelRatio || 1, 2), w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr); if (!w) return;
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    const m = Math.min(w, h), z = .8 * zoom; gl.uniform2f(U('scale'), z * m / w, z * m / h); gl.uniform2f(U('rot'), yaw, pitch);
    gl.uniform1f(U('size'), Math.max(2, 5.2 * dpr * zoom * Math.min(1.4, Math.sqrt(6000 / count())))); gl.uniform1f(U('arm'), angle === 'rad' ? arm : -1); gl.uniform1f(U('primes'), primesOnly ? 1 : 0);
    for (const k in col) gl.uniform3fv(U(k), col[k]);
    gl.drawArrays(gl.POINTS, 0, count()); if (spin && visible) { yaw += .0025; ask(); }
  }
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(frame); } };
  let drag = null;
  canvas.addEventListener('pointerdown', e => { drag = [e.clientX, e.clientY]; canvas.setPointerCapture(e.pointerId); stop(); });
  canvas.addEventListener('pointermove', e => { if (!drag) return; yaw += (e.clientX - drag[0]) * .008; pitch = Math.max(-1.57, Math.min(1.57, pitch + (e.clientY - drag[1]) * .008)); drag = [e.clientX, e.clientY]; ask(); });
  ['pointerup', 'pointercancel'].forEach(t => canvas.addEventListener(t, () => { drag = null; }));
  canvas.addEventListener('keydown', e => { const k = { ArrowLeft: [-.1, 0], ArrowRight: [.1, 0], ArrowUp: [0, -.1], ArrowDown: [0, .1] }[e.key]; if (k) { e.preventDefault(); stop(); yaw += k[0]; pitch += k[1]; ask(); } else if (e.key === '+' || e.key === '=') { zoom = Math.min(6, zoom * 1.2); ask(); } else if (e.key === '-') { zoom = Math.max(.6, zoom / 1.2); ask(); } });
  root.querySelectorAll('[data-zoom]').forEach(b => b.addEventListener('click', () => { zoom = Math.max(.6, Math.min(6, zoom * Number(b.dataset.zoom))); ask(); }));
  const turn = $('[data-spin]'), stop = () => { spin = false; label(); }, label = () => { turn.textContent = spin ? L('Stop turning', 'Arrêter la rotation') : L('Turn slowly', 'Tourner lentement'); };
  turn.addEventListener('click', () => { spin = !spin; label(); ask(); }); label();
  $('[data-primes]').addEventListener('change', e => { primesOnly = e.target.checked; ask(); });
  nIn.addEventListener('input', build);
  armIn.addEventListener('input', () => { arm = Number(armIn.value); $('[data-armno]').textContent = arm < 0 ? L('none', 'aucun') : arm; say(); ask(); });
  root.querySelectorAll('input[name="angle"]').forEach(i => i.addEventListener('change', () => { angle = i.value; armBox.hidden = angle !== 'rad'; if (angle !== 'rad') { arm = -1; armIn.value = -1; $('[data-armno]').textContent = L('none', 'aucun'); } build(); }));
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) ask(); }).observe(canvas);
  new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  new ResizeObserver(ask).observe(canvas);
  paint(); build();
})();
