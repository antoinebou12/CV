// Projects page: search, groups, and a globe where every project is a tile that links to its page.
(() => {
  const root = document.querySelector('[data-catalog]');
  if (!root) return;
  const box = root.querySelector('.catalog-find'), q = box.querySelector('input'), status = root.querySelector('.catalog-status');
  const buttons = [...box.querySelectorAll('[data-group]')], groups = [...root.querySelectorAll('.catalog-group[data-group]')];
  const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const rows = [...root.querySelectorAll('[data-find]')].map(el => ({ el, text: plain(el.dataset.find), group: el.closest('.catalog-group').dataset.group, kinds: el.dataset.kinds.split(' '), name: plain(el.querySelector('.card-name').textContent) }));
  const tools = root.querySelector('.catalog-tools'), kind = tools.querySelector('[data-kind]'), sort = tools.querySelector('[data-sort]'), views = [...tools.querySelectorAll('[data-view]')];
  let group = '', globe;
  const apply = () => {
    const words = plain(q.value).split(/\s+/).filter(Boolean);
    let n = 0;
    for (const r of rows) {
      r.ok = (!group || r.group === group) && (!kind.value || r.kinds.includes(kind.value)) && words.every(w => r.text.includes(w));
      r.el.hidden = !r.ok;
      n += r.ok;
    }
    groups.forEach(g => {
      const left = g.querySelectorAll('[data-find]:not([hidden])').length;
      g.hidden = !left; g.querySelector('[data-count]').textContent = left;
      if (n < rows.length) g.open = true;
    });
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.group === group)));
    status.textContent = n === 0 ? status.dataset.none : n === 1 ? status.dataset.one : status.dataset.many.replace('%', n);
    globe?.filter(n < rows.length);
  };
  box.hidden = false;
  q.addEventListener('input', apply);
  buttons.forEach(b => b.addEventListener('click', () => { group = b.dataset.group; apply(); }));

  tools.hidden = false;
  kind.addEventListener('change', apply);
  const order = { '': () => 0, name: (a, b) => a.name.localeCompare(b.name), stars: (a, b) => b.el.dataset.stars - a.el.dataset.stars, pushed: (a, b) => b.el.dataset.pushed.localeCompare(a.el.dataset.pushed) };
  sort.addEventListener('change', () => {
    for (const g of groups) g.querySelector('ul').append(...rows.filter(r => r.group === g.dataset.group).sort(order[sort.value]).map(r => r.el));
  });
  const show = view => {
    root.classList.toggle('as-rows', view === 'rows');
    views.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === view)));
  };
  views.forEach(b => b.addEventListener('click', () => { show(b.dataset.view); try { localStorage.setItem('projects-view', b.dataset.view); } catch { } }));
  try { if (localStorage.getItem('projects-view') === 'rows') show('rows'); } catch { }

  function makeGlobe() {
    const section = root.querySelector('.globe'), stage = section.querySelector('.globe-stage'), list = section.querySelector('ul'), canvas = section.querySelector('canvas'), ctx = canvas.getContext('2d');
    const name = section.querySelector('.globe-name'), text = section.querySelector('.globe-text');
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    // Even points on a sphere, handed out by longitude so that each group owns one slice.
    const N = rows.length, points = rows.map((_, k) => {
      const y = 1 - 2 * (k + .5) / N, r = Math.sqrt(1 - y * y), a = k * 2.399963;
      return { x: Math.cos(a) * r, y: y * .94, z: Math.sin(a) * r };
    }).sort((a, b) => Math.atan2(a.x, a.z) - Math.atan2(b.x, b.z));
    const tiles = rows.map((row, k) => {
      const li = document.createElement('li'), a = document.createElement('a'), link = row.el.querySelector('.card-name');
      a.href = link.href;
      a.append(row.el.querySelector('.catalog-icon').cloneNode(true), Object.assign(document.createElement('span'), { className: 'globe-label', textContent: link.textContent }));
      li.append(a); list.append(li);
      return { ...points[k], row, a, li, size: 1 + Math.min(.55, Math.log10(1 + +row.el.dataset.stars) * .27), title: link.textContent, about: row.el.querySelector('p').textContent };
    });
    let yaw = -.5, pitch = -.18, toYaw = yaw, toPitch = pitch, R = 0, W = 0, H = 0, near = null, held = null, frame = 0, shown = true, filtered = false, spin = 0;
    const resize = () => {
      const d = Math.min(devicePixelRatio, 2);
      W = stage.clientWidth; H = stage.clientHeight; R = Math.min(W * .4, H * .42);
      canvas.width = W * d; canvas.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
      wake();
    };
    const turn = (x, y, z) => {
      const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), u = x * cy + z * sy, w = z * cy - x * sy;
      return [u, y * cp - w * sp, w * cp + y * sp];
    };
    const wire = () => {
      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = getComputedStyle(section).getPropertyValue('--surface-border');
      const line = f => {
        ctx.beginPath();
        for (let t = 0, open = false; t <= 72; t++) {
          const [x, y, z] = turn(...f(t / 72 * 2 * Math.PI));
          if (z < 0) { open = false; continue; }
          const s = R * (3 / (3 - z));
          ctx[open ? 'lineTo' : 'moveTo'](W / 2 + x * s * .92, H / 2 + y * s * .92); open = true;
        }
        ctx.stroke();
      };
      for (let k = 0; k < 6; k++) { const a = k * Math.PI / 6; line(t => [Math.sin(t) * Math.cos(a), Math.cos(t), Math.sin(t) * Math.sin(a)]); }
      for (const y of [-.6, 0, .6]) { const r = Math.sqrt(1 - y * y); line(t => [Math.cos(t) * r, y, Math.sin(t) * r]); }
    };
    const draw = () => {
      frame = 0;
      if (Math.abs(spin) > .0004) { toYaw += spin; spin *= .94; }
      yaw += (toYaw - yaw) * .14; pitch += (toPitch - pitch) * .14;
      wire();
      let best = null, top = -9;
      for (const t of tiles) {
        const [x, y, z] = turn(t.x, t.y, t.z), s = 3 / (3 - z), off = filtered && !t.row.ok;
        t.li.style.transform = `translate(${(W / 2 + x * R * s).toFixed(1)}px, ${(H / 2 + y * R * s).toFixed(1)}px) translate(-50%, -50%) scale(${(s * t.size * (off ? .55 : .78)).toFixed(3)})`;
        t.li.style.zIndex = Math.round((z + 1) * 100);
        t.li.style.opacity = off ? .14 : Math.max(.12, .5 + z * .75).toFixed(2);
        t.li.classList.toggle('back', z < -.15 || off);
        const score = off ? -5 : z - (x * x + y * y) * .4;
        if (score > top) { top = score; best = t; }
      }
      const now = held || best;
      if (now !== near) {
        near?.li.classList.remove('near'); near = now; near.li.classList.add('near');
        name.textContent = near.title; text.textContent = near.about;
      }
      if (shown && (Math.abs(toYaw - yaw) > .001 || Math.abs(toPitch - pitch) > .001 || Math.abs(spin) > .0004)) wake();
    };
    function wake() { if (shown) frame ||= requestAnimationFrame(draw); }
    const face = t => {
      const goal = -Math.atan2(t.x, t.z), step = 2 * Math.PI;
      toYaw = goal + Math.round((yaw - goal) / step) * step; toPitch = Math.max(-.9, Math.min(.9, Math.asin(t.y) * .8)); spin = 0;
      if (still.matches) { yaw = toYaw; pitch = toPitch; }
      wake();
    };

    let from = null, moved = 0;
    stage.addEventListener('pointerdown', e => { if (e.button) return; from = [e.clientX, e.clientY]; moved = 0; spin = 0; });
    addEventListener('pointermove', e => {
      if (!from) return;
      const dx = e.clientX - from[0], dy = e.clientY - from[1];
      moved += Math.abs(dx) + Math.abs(dy); from = [e.clientX, e.clientY];
      if (moved < 6) return;
      stage.classList.add('dragging');
      toYaw += dx / R; if (e.pointerType === 'mouse') toPitch = Math.max(-1.2, Math.min(1.2, toPitch - dy / R));
      spin = still.matches ? 0 : dx / R * .5; wake();
    });
    ['pointerup', 'pointercancel'].forEach(k => addEventListener(k, () => { from = null; setTimeout(() => stage.classList.remove('dragging')); }));
    stage.addEventListener('dragstart', e => e.preventDefault());
    stage.addEventListener('click', e => { if (moved > 6 && e.detail) e.preventDefault(); moved = 0; }, true);
    for (const t of tiles) {
      t.a.addEventListener('focus', () => { if (t.a.matches(':focus-visible')) { held = t; face(t); } });
      t.a.addEventListener('blur', () => { held = null; wake(); });
      t.a.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && !from) { held = t; wake(); } });
      t.a.addEventListener('pointerleave', () => { if (document.activeElement !== t.a) { held = null; wake(); } });
    }
    let last = scrollY;
    addEventListener('scroll', () => { if (!still.matches && shown) { toYaw += (scrollY - last) * .0016; wake(); } last = scrollY; }, { passive: true });
    new IntersectionObserver(([e]) => { shown = e.isIntersecting; wake(); }).observe(stage);
    new ResizeObserver(resize).observe(stage);
    new MutationObserver(wake).observe(document.documentElement, { attributeFilter: ['class'] });
    return {
      filter(on) {
        filtered = on;
        const ok = tiles.filter(t => t.row.ok);
        if (on && ok.length) { const s = ok.reduce((a, t) => ({ x: a.x + t.x, y: a.y + t.y, z: a.z + t.z }), { x: 0, y: 0, z: 0 }), l = Math.hypot(s.x, s.y, s.z) || 1; face({ x: s.x / l, y: s.y / l, z: s.z / l }); }
        wake();
      },
    };
  }
  globe = makeGlobe();

  // Cards lean toward the pointer.
  if (matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) root.querySelectorAll('[data-tilt]').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      card.style.transform = `perspective(900px) rotateY(${((e.clientX - r.left) / r.width - .5) * 9}deg) rotateX(${(.5 - (e.clientY - r.top) / r.height) * 9}deg)`;
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });

  const wanted = new URLSearchParams(location.search).get('q');
  if (wanted) { q.value = wanted; apply(); }
})();
