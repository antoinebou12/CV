// Six old CodePen experiments, rebuilt without jQuery or Three.js.
(() => {
  const fr = document.documentElement.lang.startsWith('fr'), L = (en, f) => (fr ? f : en);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const el = (tag, attrs = {}, ...kids) => { const n = document.createElement(tag); for (const k in attrs) k === 'text' ? n.textContent = attrs[k] : k.startsWith('on') ? n.addEventListener(k.slice(2), attrs[k]) : n.setAttribute(k, attrs[k]); n.append(...kids); return n; };
  const bar = (...k) => el('div', { class: 'pen-bar' }, ...k), btn = (text, onclick, cls = '') => el('button', { type: 'button', text, onclick, class: cls });
  const seen = (node, fn) => new IntersectionObserver(([e]) => fn(e.isIntersecting)).observe(node);
  const pens = {
    wave(host) {
      const c = el('canvas', { tabindex: 0, role: 'img', 'aria-label': L('Grid of green cubes moving like a wave. Arrow keys turn it.', 'Grille de cubes verts qui bougent comme une vague. Les flèches la tournent.'), style: 'aspect-ratio:16/9;background:#10181f;cursor:grab;touch-action:pan-y' }), g = c.getContext('2d'), N = 22;
      let yaw = .7, tilt = .62, t = 0, on = !still, visible = false, drag = null, last = 0;
      const toggle = btn('', () => { on = !on; name(); if (on) requestAnimationFrame(tick); }, 'pen-main'), name = () => { toggle.textContent = on ? L('Pause', 'Pause') : L('Play', 'Lancer'); }; name();
      host.prepend(c, bar(toggle));
      function draw() {
        const W = c.width = Math.round(c.clientWidth * Math.min(devicePixelRatio || 1, 2)), H = c.height = Math.round(W * 9 / 16), s = W / 34, cy = Math.cos(yaw), sy = Math.sin(yaw), ct = Math.cos(tilt), st = Math.sin(tilt);
        const P = (x, y, z) => { const X = cy * x + sy * z, Z = -sy * x + cy * z, q = 40 / (40 + Z * ct - y * st); return [W / 2 + X * s * q, H * .52 + (Z * st * -1 - y * ct) * s * q, Z]; };
        const cells = []; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const x = i - N / 2 + .5, z = j - N / 2 + .5; cells.push([x, z, Math.sin(Math.hypot(x, z) * .55 - t * 2) * 1.5 + Math.sin(x * .4 + t) * .7, -sy * x + cy * z]); }
        cells.sort((a, b) => b[3] - a[3]);
        for (const [x, z, h] of cells) {
          const r = .42, a = [[-r, -r], [r, -r], [r, r], [-r, r]], top = a.map(([u, v]) => P(x + u, h + r, z + v)), low = a.map(([u, v]) => P(x + u, h - r, z + v)), light = 34 + (h + 2.2) / 4.4 * 34;
          const face = (pts, l) => { g.fillStyle = `hsl(${150 - h * 9} 62% ${l}%)`; g.beginPath(); pts.forEach(([X, Y], k) => (k ? g.lineTo(X, Y) : g.moveTo(X, Y))); g.fill(); };
          for (let k = 0; k < 4; k++) { const m = (k + 1) % 4; if ((top[k][2] + top[m][2]) / 2 < (top[0][2] + top[2][2]) / 2) face([top[k], top[m], low[m], low[k]], light * (k % 2 ? .62 : .45)); }
          face(top, light);
        }
      }
      function tick(now) { if (!on || !visible) return; t += Math.min(60, now - last) / 1000; last = now; draw(); requestAnimationFrame(tick); }
      c.addEventListener('pointerdown', e => { drag = e.clientX; c.setPointerCapture(e.pointerId); }); c.addEventListener('pointermove', e => { if (drag != null) { yaw += (e.clientX - drag) * .008; drag = e.clientX; if (!on) draw(); } }); ['pointerup', 'pointercancel'].forEach(n => c.addEventListener(n, () => { drag = null; }));
      c.addEventListener('keydown', e => { const d = { ArrowLeft: [-.1, 0], ArrowRight: [.1, 0], ArrowUp: [0, .06], ArrowDown: [0, -.06] }[e.key]; if (d) { e.preventDefault(); yaw += d[0]; tilt = Math.max(.25, Math.min(1.3, tilt + d[1])); if (!on) draw(); } });
      seen(c, v => { visible = v; if (v) { draw(); last = performance.now(); requestAnimationFrame(tick); } }); new ResizeObserver(() => { if (visible && !on) draw(); }).observe(c);
    },
    board(host) {
      const c = el('canvas', { width: 1600, height: 900, role: 'img', 'aria-label': L('Blackboard to draw on with the pointer', 'Tableau noir où dessiner avec le pointeur'), style: 'aspect-ratio:16/9;background:#1d3a34;cursor:crosshair' }), g = c.getContext('2d');
      const colour = el('input', { type: 'color', value: '#f4f1e4' }), size = el('input', { type: 'range', min: 2, max: 40, value: 8 }), clear = () => { g.fillStyle = '#1d3a34'; g.fillRect(0, 0, 1600, 900); }; clear();
      const file = el('input', { type: 'file', accept: 'image/*', hidden: '', onchange: () => { const f = file.files[0]; if (f) picture(f); } });
      const picture = f => createImageBitmap(f).then(i => { const s = Math.min(800 / i.width, 600 / i.height, 1); g.drawImage(i, 400, 150, i.width * s, i.height * s); }).catch(() => {});
      host.prepend(c, bar(el('label', {}, L('Chalk', 'Craie'), colour), el('label', {}, L('Size', 'Taille'), size), btn(L('Add a picture', 'Ajouter une image'), () => file.click()), btn(L('Save as PNG', 'Enregistrer en PNG'), () => el('a', { download: L('blackboard.png', 'tableau.png'), href: c.toDataURL() }).click()), btn(L('Erase', 'Effacer'), clear), file));
      let p = null; const at = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 1600, (e.clientY - r.top) / r.height * 900]; };
      const line = (a, b) => { g.strokeStyle = colour.value; g.lineWidth = size.value * (e2 || 1); g.lineCap = 'round'; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); }; let e2 = 1;
      c.addEventListener('pointerdown', e => { p = at(e); c.setPointerCapture(e.pointerId); line(p, p); }); c.addEventListener('pointermove', e => { if (!p) return; e2 = e.pointerType === 'pen' ? .4 + e.pressure * 1.6 : 1; const q = at(e); line(p, q); p = q; }); ['pointerup', 'pointercancel'].forEach(n => c.addEventListener(n, () => { p = null; }));
      c.addEventListener('dragover', e => e.preventDefault()); c.addEventListener('drop', e => { e.preventDefault(); if (e.dataTransfer.files[0]) picture(e.dataTransfer.files[0]); });
    },
    countdown(host) {
      const time = el('p', { class: 'pen-time', role: 'timer', text: '5:00' }), min = el('input', { type: 'number', min: 1, max: 180, value: 5 }), done = el('p', { role: 'status' }); let left = 300, end = 0, id = 0;
      const show = () => { time.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`; }, stop = () => { clearInterval(id); id = 0; go.textContent = L('Start', 'Démarrer'); };
      const reset = () => { stop(); left = Math.max(1, Math.min(180, Math.round(+min.value) || 5)) * 60; done.textContent = ''; show(); };
      const go = btn(L('Start', 'Démarrer'), () => { if (id) return stop(); if (left <= 0) reset(); done.textContent = ''; end = Date.now() + left * 1000; go.textContent = L('Pause', 'Pause'); id = setInterval(() => { left = Math.max(0, Math.round((end - Date.now()) / 1000)); show(); if (!left) { stop(); done.textContent = L('Time is up.', 'Le temps est écoulé.'); } }, 200); }, 'pen-main');
      min.addEventListener('input', reset); min.addEventListener('keydown', e => { if (e.key === 'Enter') go.click(); }); host.prepend(time, bar(el('label', {}, L('Minutes', 'Minutes'), min), go, btn(L('Reset', 'Remettre à zéro'), reset)), done);
    },
    terminal(host) {
      const out = el('div', { class: 'pen-term', role: 'log' }), cmds = { help: L('try: hello, date, colour, clear', 'essayez : bonjour, date, couleur, clear'), hello: L('Hello! Thanks for typing something.', 'Bonjour ! Merci d’écrire quelque chose.'), date: () => new Date().toLocaleString(fr ? 'fr-CA' : 'en-CA'), colour: () => { out.style.color = `hsl(${Math.random() * 360} 70% 75%)`; return 'ok'; } }; cmds.bonjour = cmds.hello; cmds.couleur = cmds.color = cmds.colour; cmds.aide = cmds.help;
      const line = t => out.append(el('div', { text: t })), field = el('input', { type: 'text', autocomplete: 'off', autocapitalize: 'none', placeholder: 'help', 'aria-label': L('Command', 'Commande') }); line(cmds.help);
      host.prepend(out, el('form', { class: 'pen-bar', onsubmit: e => { e.preventDefault(); const c = field.value.trim(), k = c.toLowerCase(); field.value = ''; if (!c) return; if (k === 'clear') return out.replaceChildren(); line('> ' + c); const r = Object.hasOwn(cmds, k) ? cmds[k] : null; line(typeof r === 'function' ? r() : r || L(`I do not know “${c}”.`, `Je ne connais pas « ${c} ».`)); while (out.childElementCount > 10) out.firstChild.remove(); } }, field, btn(L('Send', 'Envoyer'), () => {}, 'pen-main'))); host.querySelector('form button').type = 'submit';
    },
    steps(host) {
      const names = fr ? ['Trajet', 'Passagers', 'Paiement', 'Billet'] : ['Trip', 'Passengers', 'Payment', 'Ticket'], items = names.map(text => el('li', { text })); let at = 0;
      const show = () => { items.forEach((n, i) => { n.classList.toggle('done', i < at); i === at ? n.setAttribute('aria-current', 'step') : n.removeAttribute('aria-current'); }); back.disabled = !at; next.disabled = at === 3; };
      const back = btn(L('Back', 'Retour'), () => { at--; show(); }), next = btn(L('Next step', 'Étape suivante'), () => { at++; show(); }, 'pen-main'); host.prepend(el('ol', { class: 'pen-steps' }, ...items), bar(back, next)); show();
    },
    capture(host) {
      const v = el('video', { muted: '', playsinline: '', 'aria-label': L('Preview of your screen', 'Aperçu de votre écran') }), say = el('p', { role: 'status', text: L('The preview stays on your device. Nothing is recorded or sent.', 'L’aperçu reste sur votre appareil. Rien n’est enregistré ni envoyé.') }); let s = null; v.muted = true;
      const stop = () => { s?.getTracks().forEach(t => t.stop()); s = null; v.srcObject = null; go.textContent = L('Choose a window', 'Choisir une fenêtre'); say.textContent = L('Stopped.', 'Arrêté.'); };
      const go = btn(L('Choose a window', 'Choisir une fenêtre'), async () => { if (s) return stop(); if (!navigator.mediaDevices?.getDisplayMedia) { say.textContent = L('This browser cannot capture the screen. Phones usually do not allow it.', 'Ce navigateur ne peut pas capturer l’écran. Les téléphones ne le permettent généralement pas.'); return; } try { s = await navigator.mediaDevices.getDisplayMedia({ video: true }); v.srcObject = s; await v.play(); const i = s.getVideoTracks()[0]; i.addEventListener('ended', stop); const q = i.getSettings(); go.textContent = L('Stop', 'Arrêter'); say.textContent = `${q.width} × ${q.height}, ${Math.round(q.frameRate || 0)} ${L('frames per second', 'images par seconde')}`; } catch { s = null; say.textContent = L('No window was chosen.', 'Aucune fenêtre n’a été choisie.'); } }, 'pen-main'); host.prepend(v, bar(go), say);
    },
  };
  document.querySelectorAll('[data-pen]').forEach(h => pens[h.dataset.pen]?.(h));
})();
