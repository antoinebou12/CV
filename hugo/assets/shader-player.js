// Runs Shadertoy-style code (mainImage, iTime, iResolution, iMouse) in a plain WebGL 2 canvas.
(() => {
  const fr = document.documentElement.lang.startsWith('fr'), L = (en, f) => (fr ? f : en);
  const HEAD = '#version 300 es\nprecision highp float; precision highp int;\nuniform vec3 iResolution; uniform float iTime; uniform vec4 iMouse; out vec4 pixel_;\n', TAIL = '\nvoid main() { mainImage(pixel_, gl_FragCoord.xy); pixel_.a = 1.0; }', START = 10;
  const players = [];
  document.querySelectorAll('[data-shader]').forEach(root => {
    const $ = s => root.querySelector(s), canvas = $('canvas'), say = $('[data-say]'), code = $('[data-code]'), play = $('[data-play]'), versions = [code.value, $('[data-fixed]')?.value];
    let gl, prog, u, running = false, visible = false, t = START, last = 0, mouse = [0, 0];
    const label = () => { play.textContent = running ? L('Pause', 'Pause') : L('Play', 'Lancer'); };
    function compile() {
      gl ??= canvas.getContext('webgl2', { antialias: false, preserveDrawingBuffer: true });
      if (!gl) { say.textContent = L('This browser cannot run WebGL 2, so the shader stays off.', 'Ce navigateur ne prend pas en charge WebGL 2, le shader reste éteint.'); return false; }
      const make = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
      const vs = make(gl.VERTEX_SHADER, '#version 300 es\nvoid main(){ vec2 p=vec2((gl_VertexID<<1)&2, gl_VertexID&2); gl_Position=vec4(p*2.-1.,0.,1.); }'), fs = make(gl.FRAGMENT_SHADER, HEAD + code.value + TAIL);
      if (!gl.getShaderParameter(fs, gl.COMPILE_STATUS)) {
        const log = (gl.getShaderInfoLog(fs) || '').replace(/ERROR: \d+:(\d+)/g, (_, n) => L('Line ', 'Ligne ') + (n - HEAD.split('\n').length + 1)).split('\n')[0];
        say.textContent = L('The code does not compile. ', 'Le code ne compile pas. ') + log; return false;
      }
      const p = gl.createProgram(); gl.attachShader(p, vs); gl.attachShader(p, fs); gl.linkProgram(p); if (prog) gl.deleteProgram(prog); prog = p; gl.useProgram(p); gl.bindVertexArray(gl.createVertexArray());
      u = ['iResolution', 'iTime', 'iMouse'].map(n => gl.getUniformLocation(p, n)); say.textContent = ''; return true;
    }
    function draw() {
      if (!prog && !compile()) return false;
      const w = Math.min(900, Math.round(canvas.clientWidth * Math.min(devicePixelRatio || 1, 1.5))), h = Math.round(w * 9 / 16); if (!w) return true; if (canvas.width !== w) { canvas.width = w; canvas.height = h; }
      gl.viewport(0, 0, w, h); gl.uniform3f(u[0], w, h, 1); gl.uniform1f(u[1], t); gl.uniform4f(u[2], mouse[0] * w, mouse[1] * h, 0, 0); gl.drawArrays(gl.TRIANGLES, 0, 3); return true;
    }
    function tick(now) { if (!running) return; if (visible && !document.hidden) { if (last) t += Math.min(100, now - last) / 1000; last = now; if (!draw()) { me.stop(); return; } } else last = 0; requestAnimationFrame(tick); }
    const me = { stop() { running = false; label(); }, start() { players.forEach(p => p !== me && p.stop()); running = true; last = 0; label(); requestAnimationFrame(tick); } };
    players.push(me);
    play.addEventListener('click', () => (running ? me.stop() : me.start()));
    $('[data-restart]').addEventListener('click', () => { t = START; draw(); });
    root.querySelectorAll('[data-version]').forEach(b => b.addEventListener('click', () => { root.querySelectorAll('[data-version]').forEach(o => o.setAttribute('aria-pressed', String(o === b))); code.value = versions[+b.dataset.version]; prog = null; draw(); }));
    $('[data-run]').addEventListener('click', () => { if (compile()) { draw(); if (!running) me.start(); } });
    canvas.addEventListener('pointermove', e => { const r = canvas.getBoundingClientRect(); mouse = [(e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height]; if (!running && prog) draw(); });
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !prog && !say.textContent) draw(); }, { rootMargin: '200px' }).observe(canvas);
  });
})();
