// Page side of the RetroArch demo: loads it on demand, feeds it keys, paces its frames and plays its sound.
(() => {
  const root = document.querySelector('[data-lab="retroarch"]');
  if (!root) return;
  const fr = document.documentElement.lang.startsWith('fr'), L = (en, f) => (fr ? f : en), $ = s => root.querySelector(s);
  const canvas = $('canvas'), out = $('[data-out]'), go = $('[data-go]'), sound = $('[data-sound]'), menu = $('[data-menu]'), pad = $('.ra-pad');
  const keys = new EventTarget(), held = new Set(), say = t => { out.textContent = t; };
  let state = 'idle', visible = true, next = null, owed = 0, last = 0;
  root.hidden = false;
  const touchy = !matchMedia('(any-hover: hover)').matches;
  pad.hidden = !matchMedia('(any-pointer: coarse)').matches; $('.ra-keys').hidden = touchy;

  const CONFIG = `video_driver = "gl"
menu_driver = "rgui"
audio_driver = "rwebaudio"
audio_sync = "false"
audio_latency = "192"
rewind_enable = "${!touchy}"
rewind_granularity = "2"
menu_enable_widgets = "false"
config_save_on_exit = "false"
menu_show_quit_retroarch = "false"
menu_show_restart_retroarch = "false"
menu_show_online_updater = "false"
menu_show_load_core = "false"
menu_show_load_content = "false"
content_show_netplay = "false"
content_show_images = "false"
content_show_music = "false"
content_show_video = "false"
quick_menu_show_close_content = "false"
quick_menu_show_take_screenshot = "false"
quick_menu_show_add_to_favorites = "false"
quick_menu_show_undo_save_load_state = "false"
quick_menu_show_cheats = "false"
quick_menu_show_shaders = "false"
menu_show_latency = "false"
menu_show_overlays = "false"
quick_menu_show_save_core_overrides = "false"
quick_menu_show_save_game_overrides = "false"
quick_menu_show_save_content_dir_overrides = "false"
quick_menu_show_information = "false"
input_exit_emulator = "nul"
`;

  // Sound: RetroArch schedules against this clock, so no audio device is opened until sound is turned on.
  const t0 = performance.now(), clock = () => (performance.now() - t0) / 1000 + .001;
  let ctx = null, on = false, shift = 0;
  const audio = {
    sampleRate: 48000, destination: null, createGain() {}, get currentTime() { return clock(); },
    createBuffer: (channels, length, sampleRate) => new AudioBuffer({ numberOfChannels: channels, length, sampleRate }),
    createBufferSource() {
      if (!on || ctx.state !== 'running') return { connect() {}, start() {} };
      const s = ctx.createBufferSource(), now = ctx.currentTime - clock();
      if (Math.abs(now - shift) > .05) shift = now;
      return { set buffer(b) { s.buffer = b; }, connect() { s.connect(ctx.destination); }, start(t) { s.start(Math.max(ctx.currentTime, t + shift)); } };
    }
  };

  // Frames: 60 per second whatever the refresh rate of the screen, none while paused or out of view.
  const STEP = 1000 / 60, playing = () => state === 'on' && visible && !document.hidden;
  function tick(now) {
    if (!playing()) { last = 0; return; }
    owed = Math.min(3 * STEP, owed + Math.max(0, now - last)); last = now;
    while (owed >= STEP - 1.5 && next) { owed -= STEP; const f = next; next = null; f(now); }
    requestAnimationFrame(tick);
  }
  const wake = () => { if (playing() && !last) { last = performance.now(); requestAnimationFrame(tick); } };

  const send = (type, code) => keys.dispatchEvent(new KeyboardEvent(type, { code, key: code }));
  const press = code => { if (!held.has(code)) { held.add(code); send('keydown', code); } };
  const lift = code => { if (held.delete(code)) send('keyup', code); };
  const letGo = () => [...held].forEach(lift);
  const tap = code => { press(code); setTimeout(lift, 80, code); };
  const focus = () => canvas.focus({ preventScroll: true });

  function fail(text) { state = 'failed'; root.classList.remove('is-running'); say(text); go.disabled = sound.disabled = menu.disabled = true; }
  const load = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); });

  async function start() {
    if (!document.createElement('canvas').getContext('webgl')) return fail(L('This device cannot run the game: it needs WebGL.', 'Cet appareil ne peut pas lancer le jeu : il demande WebGL.'));
    state = 'loading'; go.disabled = true; say(L('Loading the game…', 'Chargement du jeu…'));
    const src = root.dataset.src; let rom;
    try {
      [rom] = await Promise.all([fetch(src + 'libbet.gb').then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }), load(src + 'retroarch.js')]);
    } catch (e) { state = 'idle'; go.disabled = false; say(L('The game did not load. Check the connection and try again.', 'Le jeu ne s’est pas chargé. Vérifiez la connexion et réessayez.')); return; }
    const stopped = () => fail(L('The game stopped. Reload the page to start it again.', 'Le jeu s’est arrêté. Rechargez la page pour le relancer.'));
    const ra = {
      canvas, keys, audio, noInitialRun: true, print() {}, printErr() {}, onAbort: stopped,
      nextFrame(f) { next = f; },
      onRuntimeInitialized() {
        const dir = '/home/web_user/retroarch/userdata';
        dir.split('/').reduce((p, d) => { const q = p + '/' + d; try { ra.FS.mkdir(q); } catch (e) { /* it exists */ } return q; });
        ra.FS.writeFile(dir + '/retroarch.cfg', CONFIG); ra.FS.writeFile('/libbet.gb', new Uint8Array(rom));
        try { ra.callMain(['/libbet.gb']); canvas.width = 640; canvas.height = 576; } catch (e) { console.warn(e); stopped(); return; }
        root.classList.add('is-running'); canvas.tabIndex = 0; go.disabled = sound.disabled = menu.disabled = false; play(); focus();
      }
    };
    window.startRetroArch(ra);
  }
  function play() { state = 'on'; go.textContent = 'Pause'; say(L('Start begins a game. Select plays a demonstration that explains the rules.', 'Start commence une partie. Select lance une démonstration qui explique les règles.')); if (on) ctx.resume(); wake(); }
  function pause() { state = 'paused'; letGo(); go.textContent = L('Continue', 'Continuer'); say(L('Paused.', 'En pause.')); if (on) ctx.suspend(); }

  go.addEventListener('click', () => { if (state === 'idle') start(); else if (state === 'on') pause(); else if (state === 'paused') { play(); focus(); } });
  sound.addEventListener('click', e => {
    on = !on; sound.setAttribute('aria-pressed', on);
    if (!on) ctx.suspend(); else { ctx ??= new AudioContext(); ctx.resume(); }
    if (e.detail) focus();
  });
  menu.addEventListener('click', () => {
    if (state === 'paused') play();
    focus(); tap('F1');
    say(touchy ? L('In the menu: A to choose, B to go back. The same button returns to the game.', 'Dans le menu : A pour choisir, B pour revenir. Le même bouton ramène au jeu.')
      : L('In the menu: arrow keys to move, X to choose, Z to go back. The same button returns to the game.', 'Dans le menu : flèches pour bouger, X pour choisir, Z pour revenir. Le même bouton ramène au jeu.'));
  });

  const KEYS = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyX', 'KeyZ', 'KeyR', 'Enter', 'ShiftRight'];
  const codeOf = e => (e.code === 'ShiftLeft' ? 'ShiftRight' : e.code);
  canvas.addEventListener('keydown', e => {
    if (e.key === 'Escape' && state === 'on') { e.preventDefault(); pause(); go.focus(); return; }
    if (state !== 'on' || e.ctrlKey || e.altKey || e.metaKey || !KEYS.includes(codeOf(e))) return;
    e.preventDefault(); press(codeOf(e));
  });
  canvas.addEventListener('keyup', e => lift(codeOf(e)));
  canvas.addEventListener('blur', letGo);
  canvas.addEventListener('pointerdown', () => { if (state === 'on') focus(); });

  // Touch: a finger may slide from one arrow to another without lifting.
  const fingers = new Map();
  const touch = (id, code) => {
    const old = fingers.get(id); if (old === code) return;
    if (old) lift(old); if (code) { fingers.set(id, code); press(code); } else fingers.delete(id);
    pad.querySelectorAll('button').forEach(b => b.classList.toggle('on', held.has(b.dataset.key)));
  };
  const under = e => { const b = document.elementFromPoint(e.clientX, e.clientY)?.closest('.ra-pad button'); return b && b.dataset.key; };
  pad.addEventListener('pointerdown', e => { const k = under(e); if (!k || state !== 'on') return; e.preventDefault(); pad.setPointerCapture(e.pointerId); touch(e.pointerId, k); });
  pad.addEventListener('pointermove', e => { const old = fingers.get(e.pointerId), k = old && under(e); if (k && k.startsWith('Arrow') && old.startsWith('Arrow')) touch(e.pointerId, k); });
  ['pointerup', 'pointercancel'].forEach(t => pad.addEventListener(t, e => touch(e.pointerId)));
  pad.addEventListener('contextmenu', e => e.preventDefault());
  pad.addEventListener('keydown', e => { const k = e.target.dataset.key; if (k && state === 'on' && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); if (!e.repeat) tap(k); } });

  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (!visible) letGo(); wake(); }).observe(canvas);
  document.addEventListener('visibilitychange', () => { if (document.hidden) letGo(); if (on && state === 'on') { if (document.hidden) ctx.suspend(); else ctx.resume(); } wake(); });
})();
