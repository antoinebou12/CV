/* CV page behaviour: theme, WebGL background, wearing hero panel, scroll scenes (GSAP), video, competences, agent tools. */
(function () {
  var root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  var theme = $('.cv-theme-toggle');
  function paintTheme() { theme.setAttribute('aria-pressed', root.classList.contains('dark')); }
  theme.addEventListener('click', function () {
    var dark = !root.classList.contains('dark');
    root.classList.toggle('dark', dark);
    root.dataset.theme = dark ? 'dark' : 'light';
    store.set('cv-theme', dark ? 'dark' : 'light');
    paintTheme(); wearReset();
  });
  paintTheme();

  // Links to a role open it.
  function openTarget() {
    var el = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    var d = el && $('details', el);
    if (d) d.open = true;
  }
  addEventListener('hashchange', openTarget);
  openTarget();

  /* ---- Background: linked points drawn on the graphics card. They drift, follow the scroll and light up near the pointer. ---- */
  var reduce = matchMedia('(prefers-reduced-motion: reduce)');
  var motion = $('.cv-motion-toggle'), canvas = $('#surface');
  var paused = store.get('cv-motion') === 'paused' || (reduce.matches && store.get('cv-motion') !== 'running');
  var draw = function () {}, loop = function () {};
  // Preparing the graphics card takes time, so the page is shown and usable first.
  function background() {
    var gl = canvas.getContext('webgl', { antialias: false, alpha: true, powerPreference: 'low-power' });
    if (!gl) return;
    var FRAG = 'precision highp float;uniform vec2 R,M;uniform float T,S;' +
      'vec2 h(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}' +
      'vec2 P(vec2 c,vec2 o){vec2 n=h(c+o);return o+.5+.38*sin(T*(.25+n*.35)+n*6.283);}' +
      'float L(vec2 p,vec2 a,vec2 b,float w){vec2 q=p-a,d=b-a;float t=clamp(dot(q,d)/dot(d,d),0.,1.);return smoothstep(w,0.,length(q-d*t))*smoothstep(1.35,.45,length(d));}' +
      'float layer(vec2 f,float z,float k){vec2 u=(f+vec2(0.,-S*k))/z,c=floor(u),g=u-c;float w=1.3/z,v=0.;vec2 m=P(c,vec2(0.));' +
      'vec2 n=P(c,vec2(0.,1.)),s=P(c,vec2(0.,-1.)),e=P(c,vec2(1.,0.)),o=P(c,vec2(-1.,0.));' +
      'for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 a=P(c,vec2(float(x),float(y)));v+=.55*L(g,m,a,w)*step(.01,length(a-m));v+=smoothstep(3.2/z,1./z,length(g-a));}' +
      'v+=.55*(L(g,n,e,w)+L(g,e,s,w)+L(g,s,o,w)+L(g,o,n,w));return v;}' +
      'void main(){vec2 f=gl_FragCoord.xy;float near=exp(-dot(f-M,f-M)/52000.);' +
      'float v=layer(f,150.,.18)*(.2+.6*near)+layer(f+400.,95.,.08)*(.07+.25*near);' +
      'v+=.05*near;gl_FragColor=vec4(vec3(.72,.89,.9)*v,v);}';
    var sh = function (type, src) { var o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); return o; };
    var prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    // Asking for the result too early freezes the page while the driver compiles, so ask only when it is ready.
    var parallel = gl.getExtension('KHR_parallel_shader_compile');
    (function ready() {
      if (parallel && !gl.getProgramParameter(prog, parallel.COMPLETION_STATUS_KHR)) return setTimeout(ready, 50);
      if (gl.getProgramParameter(prog, gl.LINK_STATUS)) start();
    })();
    function start() {
      gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0); gl.bindAttribLocation(prog, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(prog, 'a'), 2, gl.FLOAT, false, 0, 0);
      var U = {}; ['R', 'M', 'T', 'S'].forEach(function (n) { U[n] = gl.getUniformLocation(prog, n); });
      var aim = [-999, -999], at = [-999, -999], clock = 20, last = 0, frame = 0, y = scrollY;
      var size = function () { canvas.width = innerWidth; canvas.height = innerHeight; gl.viewport(0, 0, innerWidth, innerHeight); draw(); };
      draw = function () {
        gl.uniform2f(U.R, canvas.width, canvas.height); gl.uniform2f(U.M, at[0], at[1]);
        gl.uniform1f(U.T, clock); gl.uniform1f(U.S, y); gl.drawArrays(gl.TRIANGLES, 0, 3);
      };
      loop = function () {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(function tick(now) {
          if (paused || document.hidden) return;
          frame = requestAnimationFrame(tick);
          if (now - last < 30) return; // about 30 frames a second is enough for a slow drift
          clock += Math.min(now - last, 100) / 1000; last = now;
          at[0] += (aim[0] - at[0]) * .14; at[1] += (aim[1] - at[1]) * .14; y += (scrollY - y) * .2;
          draw();
        });
      };
      addEventListener('pointermove', function (e) {
        aim = [e.clientX, innerHeight - e.clientY]; if (at[0] < -900) at = aim.slice();
      }, { passive: true });
      document.addEventListener('visibilitychange', loop);
      addEventListener('resize', size);
      size(); loop();
    }
  }
  function whenIdle() { (window.requestIdleCallback || setTimeout)(background, { timeout: 2000 }); }
  if (document.readyState === 'complete') whenIdle(); else addEventListener('load', whenIdle);
  function paintMotion() { motion.setAttribute('aria-pressed', paused); root.dataset.motion = paused ? 'paused' : 'running'; }
  motion.addEventListener('click', function () { paused = !paused; store.set('cv-motion', paused ? 'paused' : 'running'); paintMotion(); loop(); });
  paintMotion();

  /* ---- Hero: rubbing the panel leaves fine parallel scratches, which are slowly polished away. ---- */
  var hero = $('.hero'), wear = $('#wear'), pen = wear.getContext('2d'), hair = [], wearReset = function () {};
  if (pen) {
    for (var k = 0; k < 34; k++) hair.push({ off: (Math.random() + Math.random() - 1) * 34, on: k % 3 > 0, left: Math.random() * 200, w: .3 + Math.random() * Math.random() * 1.3 });
    var rub = function (x0, y0, x1, y1, force) {
      var dx = x1 - x0, dy = y1 - y0, d = Math.hypot(dx, dy); if (d < 1) return;
      var dark = root.classList.contains('dark'), nx = -dy / d, ny = dx / d;
      hair.forEach(function (h) {
        h.left -= d; if (h.left < 0) { h.on = !h.on; h.left = (h.on ? 60 : 20) + Math.random() * (h.on ? 420 : 160); } // each grain bites, then skips
        if (!h.on) return;
        [[0, dark ? 'rgba(170,225,230,' : 'rgba(35,72,88,', .17], [1, dark ? 'rgba(0,0,0,' : 'rgba(255,255,255,', .5]].forEach(function (c) {
          pen.strokeStyle = c[1] + c[2] * force * h.w + ')'; pen.lineWidth = h.w; pen.beginPath();
          pen.moveTo(x0 + nx * h.off + c[0], y0 + ny * h.off + c[0]); pen.lineTo(x1 + nx * h.off + c[0], y1 + ny * h.off + c[0]); pen.stroke();
        });
      });
    };
    wearReset = function () {
      var w = hero.clientWidth, h = hero.clientHeight, px = Math.min(devicePixelRatio || 1, 2);
      wear.width = w * px; wear.height = h * px; pen.setTransform(px, 0, 0, px, 0, 0);
      // Marks that are already there: two long slides and a turn.
      [[.42, 1.02, .75, .55, 1.04, .3], [.3, -.02, .62, .1, 1.02, .02], [.55, 1.02, .8, .93, 1.02, .7]].forEach(function (q) {
        for (var t = 0; t < 1; t += .02) {
          var at = function (u, a, b, c) { return (1 - u) * (1 - u) * a + 2 * u * (1 - u) * b + u * u * c; };
          rub(at(t, q[0], q[2], q[4]) * w, at(t, q[1], q[3], q[5]) * h, at(t + .02, q[0], q[2], q[4]) * w, at(t + .02, q[1], q[3], q[5]) * h, .9);
        }
      });
    };
    var from = null, polish = 0;
    hero.addEventListener('pointermove', function (e) {
      var b = hero.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top;
      if (from) rub(from[0], from[1], x, y, e.buttons ? 1.6 : 1);
      from = [x, y];
      if (++polish % 14 === 0) { pen.globalCompositeOperation = 'destination-out'; pen.fillStyle = 'rgba(0,0,0,.035)'; pen.fillRect(0, 0, b.width, b.height); pen.globalCompositeOperation = 'source-over'; }
      if (!reduce.matches && e.pointerType === 'mouse') {
        portrait.style.setProperty('--ry', ((x / b.width - .7) * 16).toFixed(1) + 'deg'); portrait.style.setProperty('--rx', ((.5 - y / b.height) * 10).toFixed(1) + 'deg');
      }
    }, { passive: true });
    var portrait = $('.portrait');
    hero.addEventListener('pointerleave', function () { from = null; portrait.style.removeProperty('--rx'); portrait.style.removeProperty('--ry'); });
    var heroWidth = 0;
    new ResizeObserver(function () { if (hero.clientWidth !== heroWidth) { heroWidth = hero.clientWidth; wearReset(); } }).observe(hero);
    $('.wear-note').hidden = false;
  }

  /* ---- Scroll scenes. GSAP turns the wheel of projects and fills the timelines; CSS works out every position from --p and --fill. ---- */
  var reel = $('.reel'), wheel = $('.wheel'), cards = $$('.project'), picks = $$('.reel-index button'), shown = 0, line = null;
  function show(i) {
    if (i === shown) return;
    shown = i;
    cards.forEach(function (c, n) { c.classList.toggle('on', n === i); });
    picks.forEach(function (b, n) { b.setAttribute('aria-pressed', String(n === i)); });
    count($('.value', cards[i]));
  }
  // The figure runs up to its value when its project arrives.
  function count(el) {
    var end = el.dataset.end || (el.dataset.end = el.textContent), m = /^([\d\s\u00a0\u202f,.]*\d)(\D*)$/.exec(end), digits = m && m[1].replace(/\D/g, '');
    if (!m || digits.length < 2) return;
    var o = { v: 0 };
    gsap.killTweensOf(el.o); el.o = o;
    gsap.to(o, { v: +digits, duration: .9, ease: 'power3.out', onUpdate: function () {
      var raw = String(Math.round(o.v)).padStart(digits.length, '0'), i = 0;
      el.textContent = m[1].replace(/\d/g, function () { return raw[i++]; }).replace(/^[0\s\u00a0\u202f,]+(?=\d)/, '') + m[2];
    }, onComplete: function () { el.textContent = end; } });
  }
  function goTo(i) {
    if (!line) { cards[i].scrollIntoView({ block: 'center' }); return; }
    scrollTo({ top: line.scrollTrigger.labelToScroll('p' + i) + 2, behavior: 'smooth' });
  }
  picks.forEach(function (b, i) { b.addEventListener('click', function () { goTo(i); }); });
  // Reaching a project with the keyboard brings it to the front.
  cards.forEach(function (c, i) { c.addEventListener('focusin', function () { if (line && i !== shown) goTo(i); }); });

  function scenes() {
    gsap.registerPlugin(ScrollTrigger);
    line = gsap.timeline({ defaults: { ease: 'power1.inOut' }, scrollTrigger: { trigger: reel, start: 'top top', end: 'bottom bottom', scrub: .5,
      onUpdate: function () { show(Math.round(+gsap.getProperty(wheel, '--p') || 0)); } }, onUpdate: function () { show(Math.round(+gsap.getProperty(wheel, '--p') || 0)); } });
    cards.forEach(function (c, i) {
      if (i) line.to(wheel, { '--p': i, duration: 1 });
      line.to({}, { duration: .3 }).addLabel('p' + i).to({}, { duration: .3 });
    });
    var tilt = ['--tx', '--ty'].map(function (n) { return gsap.quickTo(wheel, n, { duration: .6, ease: 'power3.out' }); });
    gsap.set(wheel, { '--tx': '0deg', '--ty': '0deg' });
    reel.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      tilt[0]((.5 - e.clientY / innerHeight) * 9); tilt[1]((e.clientX / innerWidth - .5) * 22);
    }, { passive: true });

    $$('.track').forEach(function (list) {
      gsap.fromTo(list, { '--fill': 0 }, { '--fill': 1, ease: 'none', scrollTrigger: { trigger: list, start: 'top 60%', end: 'bottom 60%', scrub: .4 } });
      $$(':scope > li', list).forEach(function (li) {
        ScrollTrigger.create({ trigger: li, start: 'top 60%', end: 'bottom 60%', onToggle: function (t) {
          li.classList.toggle('on', t.isActive); if (t.isActive && li.id) markYear(li);
        } });
      });
    });
    var quote = $('.quote blockquote'), words = quote.textContent.split(/(\s+)/);
    quote.replaceChildren.apply(quote, words.map(function (w) { if (!w.trim()) return w; var x = document.createElement('span'); x.className = 'w off'; x.textContent = w; return x; }));
    var spans = $$('.w', quote);
    ScrollTrigger.create({ trigger: quote, start: 'top 80%', end: 'bottom 50%', onUpdate: function (t) {
      spans.forEach(function (w, i) { w.classList.toggle('off', i / spans.length > t.progress * 1.05); });
    } });
    // Opening a job makes the page longer, so everything below has to be measured again.
    var again; new ResizeObserver(function () { clearTimeout(again); again = setTimeout(function () { ScrollTrigger.refresh(); }, 150); }).observe($('#main'));
  }
  var years = $$('.years a');
  function markYear(li) {
    var rows = $$('.job', li.parentNode), at = rows.indexOf(li), best = null;
    years.forEach(function (a) { var n = rows.indexOf($(a.getAttribute('href'))); if (n > -1 && n <= at) best = a; });
    if (best) years.forEach(function (a) { if (a === best) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  }
  if (root.classList.contains('reel-on')) {
    var still = function () { root.classList.remove('reel-on'); }; // without the library the projects stay a plain grid
    (function load(files) {
      if (!files.length) { try { scenes(); } catch (e) { still(); } return; }
      var f = document.createElement('script'); f.src = 'js/vendor/' + files[0] + '.min.js'; f.onerror = still; f.onload = function () { load(files.slice(1)); }; document.head.append(f);
    })(['gsap', 'ScrollTrigger']);
  }

  /* ---- Contact: copy the address. ---- */
  var copy = $('.copy');
  if (navigator.clipboard) {
    copy.hidden = false;
    copy.addEventListener('click', function () {
      navigator.clipboard.writeText($('.ways a').textContent).then(function () {
        var was = copy.textContent; copy.textContent = copy.dataset.done; setTimeout(function () { copy.textContent = was; }, 1800);
      });
    });
  }

  /* ---- Video plays in the page; without this script the link opens YouTube. ---- */
  $$('[data-video]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var f = document.createElement('iframe'), box = a.parentNode;
      f.src = 'https://www.youtube-nocookie.com/embed/' + a.dataset.video + '?autoplay=1';
      f.title = $('h3', box.parentNode).textContent;
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      box.parentNode.classList.add('is-playing');
      box.replaceChildren(f); f.focus();
    });
  });

  /* ---- Competences: picking a tool shows the jobs and projects where it was used. ---- */
  var pills = $$('.pill'), used = $('.used'), groups = $$('.domain');
  function pick(p) {
    pills.forEach(function (o) { o.setAttribute('aria-pressed', String(o === p)); });
    used.innerHTML = $('template', p.parentNode).innerHTML;
  }
  pills.forEach(function (p) { p.addEventListener('click', function () { pick(p); }); });
  pick(pills[0]);

  /* ---- Tools a browser agent can call on this page (WebMCP). They do what a visitor can do by hand. ---- */
  var agent = document.modelContext || navigator.modelContext;
  if (isSecureContext && agent && agent.registerTool) {
    var fold = function (x) { return String(x || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim(); };
    var text = function (el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; };
    var ok = function (v) { return { content: [{ type: 'text', text: JSON.stringify(v) }] }; };
    var no = function (m) { return { isError: true, content: [{ type: 'text', text: m }] }; };
    var one = function (name, description) { var p = {}; p[name] = { type: 'string', minLength: 1, maxLength: 100, description: description }; return { type: 'object', properties: p, required: [name], additionalProperties: false }; };
    var find = function (list, q, label) { q = fold(q); return q && (list.filter(function (x) { return fold(label(x)) === q; })[0] || list.filter(function (x) { return fold(label(x)).indexOf(q) > -1; })[0]); };
    var jobs = $$('.job');
    [
      { name: 'cv_list', description: 'List the roles, projects and skills on this CV by name.', readOnly: true,
        inputSchema: { type: 'object', properties: {}, additionalProperties: false },
        execute: function () {
          return ok({
            roles: jobs.map(function (j) { return { name: text($('h4', j)), role: text($('.job-role', j)), dates: text($('.job-dates', j)) }; }),
            projects: cards.map(function (c) { return { name: text($('h3', c)), result: text($('.value', c)) + ' ' + text($('.unit', c)) }; }),
            skills: groups.map(function (g) { return { group: text($('h3', g)), items: $$('.pill', g).map(text) }; })
          });
        } },
      { name: 'cv_open_role', description: 'Open one role on the page, scroll to it and return its full text.', inputSchema: one('name', 'Employer name, for example IMC2.'),
        execute: function (a) {
          var j = find(jobs, a && a.name, function (x) { return text($('h4', x)); }); if (!j) return no('No such role. Use cv_list.');
          $('details', j).open = true; j.scrollIntoView({ block: 'start' }); return ok({ role: text($('summary', j)), details: text($('.job-body', j)) });
        } },
      { name: 'cv_show_skill', description: 'Select a skill on the page and return the roles and projects where it was used.', inputSchema: one('skill', 'Skill name, for example Kubernetes.'),
        execute: function (a) {
          var p = find(pills, a && a.skill, text); if (!p) return no('That skill is not listed. Use cv_list.');
          p.click(); used.scrollIntoView({ block: 'center' }); return ok({ skill: text(p), used: text(used) });
        } },
      { name: 'cv_show_project', description: 'Bring a selected project into view and return its description and link.', inputSchema: one('name', 'Project name, for example uml-mcp.'),
        execute: function (a) {
          var c = find(cards, a && a.name, function (x) { return text($('h3', x)); }); if (!c) return no('No such project. Use cv_list.');
          goTo(cards.indexOf(c)); return ok({ project: text(c), link: $('a', c).href });
        } },
      { name: 'cv_set_theme', description: 'Switch this page between light and dark.', inputSchema: { type: 'object', properties: { theme: { type: 'string', enum: ['light', 'dark'] } }, required: ['theme'], additionalProperties: false },
        execute: function (a) {
          if (!a || (a.theme !== 'light' && a.theme !== 'dark')) return no('theme must be light or dark.');
          if (root.classList.contains('dark') !== (a.theme === 'dark')) theme.click(); return ok({ theme: a.theme });
        } }
    ].forEach(function (tool) {
      try {
        var r = agent.registerTool({ name: tool.name, description: tool.description, inputSchema: tool.inputSchema, execute: tool.execute, annotations: { readOnlyHint: !!tool.readOnly } });
        if (r && r.catch) r.catch(function () {});
      } catch (e) { /* the page works the same without it */ }
    });
  }
})();
