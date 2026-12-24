// Draws one frame of a project video on a 1280x720 canvas. Everything depends only on the time t,
// so the same script always gives the same video. Loaded by render.mjs.
/* global document */
const W = 1280, H = 720;
const C = { night: '#1b2a38', deep: '#142029', paper: '#f5fbfa', soft: '#e3efec', ink: '#1c2f3d', mute: '#5b7180', teal: '#17655a', mint: '#79d8cb', rust: '#c2571a', amber: '#ffb06b' };
const DISPLAY = 'Fraunces, serif', BODY = '"Open Sans", sans-serif';
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), ease = x => 1 - (1 - clamp(x)) ** 3, mix = (a, b, x) => a + (b - a) * x;
const rng = seed => () => ((seed = Math.imul(seed ^ (seed >>> 15), 1 | seed) + 0x6d2b79f5 | 0, ((seed ^ (seed >>> 14)) >>> 0) / 4294967296));
const font = (g, size, weight = 400, family = BODY) => { g.font = `${weight} ${size}px ${family}`; };

function wrap(g, text, width) {
  const lines = []; let line = [];
  for (const word of text.split(' ')) { if (line.length && g.measureText([...line, word].join(' ')).width > width) { lines.push(line); line = []; } line.push(word); }
  lines.push(line); return lines;
}
// Largest size at which the text fits the box, then words appear one after the other.
function words(g, text, x, y, width, height, { size, weight = 600, family = DISPLAY, color, shown = 1, lead = 1.22, middle = false }) {
  let lines; for (; ; size -= 2) { font(g, size, weight, family); lines = wrap(g, text, width); if (size <= 20 || (lines.length * size * lead <= height && lines.every(l => g.measureText(l.join(' ')).width <= width))) break; }
  const total = lines.flat().length; let k = 0, yy = y + size + (middle ? (height - lines.length * size * lead) / 2 : 0);
  g.fillStyle = color; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  for (const line of lines) { let xx = x; for (const w of line) { const a = ease(shown * (total + 3) - k); if (a > 0) { g.globalAlpha = a; g.fillText(w, xx, yy + (1 - a) * 14); } xx += g.measureText(w + ' ').width; k++; } yy += size * lead; }
  g.globalAlpha = 1; return yy;
}
const round = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };

/* A drawing per family of projects. Each fills the box (x, y, w, h). */
const motifs = {
  tools(g, t, x, y, w, h, r) {
    const n = Array.from({ length: 13 }, () => [r(), r(), r() * 6.28, .5 + r()]), P = n.map(([a, b, p, s]) => [x + w * (.08 + .84 * a) + Math.sin(t * s + p) * 12, y + h * (.08 + .84 * b) + Math.cos(t * s * .8 + p) * 12]);
    P.forEach((a, i) => P.slice(i + 1).forEach((b, j) => { const d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (d > 190) return; g.globalAlpha = (1 - d / 190) * .7; g.strokeStyle = C.mint; g.lineWidth = 1.5; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); const q = (t * .35 + (i * 7 + j) * .137) % 1; g.globalAlpha = .9; g.fillStyle = C.amber; g.beginPath(); g.arc(mix(a[0], b[0], q), mix(a[1], b[1], q), 2.6, 0, 7); g.fill(); }));
    g.globalAlpha = 1; P.forEach(([a, b], i) => { g.fillStyle = i % 4 ? C.mint : C.amber; round(g, a - 11, b - 8, 22, 16, 4); g.fill(); });
  },
  graphics(g, t, x, y, w, h, r) { // one of four shapes, chosen by the project's seed
    const form = [...V.name].reduce((s, c) => s + c.charCodeAt(0), 0) % 4, cx = x + w / 2, cy = y + h / 2, R = Math.min(w, h) * .43, pts = [];
    for (let i = 0; i < 560; i++) {
      const k = (i + .5) / 560, a = i * 2.39996 + t * .35, z = 1 - 2 * k, q = Math.sqrt(1 - z * z), b = 1 + .09 * Math.sin(5 * z + t * 1.6) + .05 * Math.sin(3 * a), s = t * .35;
      if (form === 0) pts.push([q * Math.cos(a) * b, z * b, q * Math.sin(a) * b, i]);
      else if (form === 1) { const u = i * 2.39996, v = k * 6.283 * 34, o = .72 + .3 * Math.cos(v); pts.push([o * Math.cos(u + s), .3 * Math.sin(v), o * Math.sin(u + s), i]); }
      else if (form === 2) { const m = i % 24 / 11.5 - 1, n = Math.floor(i / 24) / 11.5 - 1, f = .22 * Math.sin(3.2 * m + t * 1.4) * Math.cos(2.6 * n + t); pts.push([.85 * (m * Math.cos(s) - n * Math.sin(s)), f, .85 * (m * Math.sin(s) + n * Math.cos(s)), i]); }
      else { const u = k * 6.283 * 3 + s, o = .62, e = (i % 2) * Math.PI; pts.push([o * Math.cos(u + e), 2 * k - 1, o * Math.sin(u + e), i]); }
    }
    pts.sort((a, b) => a[2] - b[2]).forEach(([a, b, c, i]) => { const f = 1.7 / (1.7 + .5 - c * .5); g.globalAlpha = clamp(.25 + (c + 1) * .4); g.fillStyle = i % 9 ? C.mint : C.amber; g.beginPath(); g.arc(cx + a * R * f * 1.25, cy + (b * .94 - c * .3) * R * f * 1.25, 1.6 + 2.6 * f * (c + 1.2) * .55, 0, 7); g.fill(); }); g.globalAlpha = 1;
  },
  wear(g, t, x, y, w, h, r) {
    round(g, x, y, w, h, 14); g.save(); g.clip(); g.fillStyle = '#8d4a3b'; g.fillRect(x, y, w, h);
    for (let i = 0; i < 900; i++) { g.globalAlpha = .25; g.fillStyle = r() > .5 ? '#b56a55' : '#6f3529'; g.fillRect(x + r() * w, y + r() * h, 3, 3); }
    const n = 46, on = t * 5; for (let i = 0; i < n; i++) { const a = x + r() * w, b = y + r() * h * .4, len = 120 + r() * 260, s = (r() - .5) * 1.1, wd = .8 + r() * 2.6; const p = clamp((on - i) / 1.4); if (!p) continue; g.globalAlpha = .55; g.strokeStyle = '#f3ded3'; g.lineWidth = wd; g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo(a + s * len * .4, b + len * p * .5, a + s * len * p, b + len * p); g.stroke(); }
    const u = (t * .45) % 2, q = u < 1 ? u : 2 - u; g.globalAlpha = 1; g.fillStyle = C.soft; round(g, x + w * .18 + Math.sin(t) * 30, y + h * (.08 + .6 * ease(q)), 150, 62, 8); g.fill(); g.fillStyle = C.ink; g.fillRect(x + w * .18 + Math.sin(t) * 30 + 14, y + h * (.08 + .6 * ease(q)) + 46, 122, 6); g.restore();
  },
  games(g, t, x, y, w, h, r) {
    const s = 26, cols = Math.floor(w / s), rows = Math.floor(h / s), hues = [C.mint, C.amber, C.teal, '#e9efe9', C.rust];
    for (let i = 0; i < cols * 7; i++) { const c = Math.floor(r() * cols), stop = rows - 1 - Math.floor(i / cols) + (r() > .7 ? 1 : 0), at = i * .07, y1 = Math.min(stop, (t + 1.5 - at) * 13), k = hues[Math.floor(r() * hues.length)]; if (y1 < 0) continue; g.fillStyle = k; g.globalAlpha = .92; round(g, x + ((i % cols) || c * 0) * s + 1, y + Math.min(rows - 1, Math.floor(y1)) * s + 1, s - 3, s - 3, 3); g.fill(); }
    const px = x + w * (.5 + .36 * Math.sin(t * 1.1)), py = y + h * .3 - Math.abs(Math.sin(t * 3.2)) * 60; g.globalAlpha = 1; ['0110110', '1111111', '1111111', '0111110', '0011100', '0001000'].forEach((l, j) => [...l].forEach((b, i) => { if (+b) { g.fillStyle = C.amber; g.fillRect(px + i * 9 - 31, py + j * 9, 9, 9); } }));
  },
  home(g, t, x, y, w, h, r) {
    const cx = x + w / 2, cy = y + h / 2, N = 5 + Math.floor(r() * 4); for (let k = 0; k < 4; k++) { const q = ((t * .22 + k / 4) % 1); g.globalAlpha = (1 - q) * .5; g.strokeStyle = C.mint; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, 40 + q * Math.min(w, h) * .5, 0, 7); g.stroke(); }
    for (let i = 0; i < N; i++) { const a = i / N * 6.283 + t * .08, R = Math.min(w, h) * (.3 + .12 * r()), px = cx + Math.cos(a) * R * 1.15, py = cy + Math.sin(a) * R; g.globalAlpha = .55; g.strokeStyle = C.mint; g.setLineDash([5, 7]); g.lineDashOffset = -t * 30; g.beginPath(); g.moveTo(cx, cy); g.lineTo(px, py); g.stroke(); g.setLineDash([]); g.globalAlpha = 1; g.fillStyle = C.soft; round(g, px - 30, py - 21, 60, 42, 7); g.fill(); g.fillStyle = Math.sin(t * 3 + i * 1.7) > 0 ? C.amber : C.teal; g.beginPath(); g.arc(px + 18, py - 9, 4.5, 0, 7); g.fill(); g.fillStyle = C.mute; g.fillRect(px - 20, py - 4, 26, 3); g.fillRect(px - 20, py + 5, 36, 3); }
    g.globalAlpha = 1; g.fillStyle = C.mint; g.beginPath(); g.moveTo(cx - 48, cy); g.lineTo(cx, cy - 44); g.lineTo(cx + 48, cy); g.lineTo(cx + 34, cy); g.lineTo(cx + 34, cy + 38); g.lineTo(cx - 34, cy + 38); g.lineTo(cx - 34, cy); g.fill();
  },
  data(g, t, x, y, w, h, r) {
    const n = 60, v = [0]; for (let i = 1; i < n; i++) v.push(v[i - 1] + (r() - .5) * 1.6 + Math.sin(i / 6 + 2) * .5); const lo = Math.min(...v), hi = Math.max(...v), P = v.map((a, i) => [x + i / (n - 1) * w, y + h * (.86 - .7 * (a - lo) / (hi - lo))]), upto = clamp(t / 3.2) * (n - 1);
    g.strokeStyle = C.mute; g.globalAlpha = .45; g.lineWidth = 1; for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(x, y + h * (.1 + k * .19)); g.lineTo(x + w, y + h * (.1 + k * .19)); g.stroke(); }
    P.forEach(([a], i) => { if (i > upto) return; const q = 14 + r() * 60; g.globalAlpha = .35; g.fillStyle = C.mint; g.fillRect(a - 3, y + h - q, 6, q); }); g.globalAlpha = 1; g.strokeStyle = C.mint; g.lineWidth = 4; g.lineJoin = 'round'; g.beginPath(); P.forEach((p, i) => { if (i <= upto) i ? g.lineTo(...p) : g.moveTo(...p); }); g.stroke();
    const e = P[Math.floor(upto)]; g.fillStyle = C.amber; g.beginPath(); g.arc(e[0], e[1], 9 + 2 * Math.sin(t * 5), 0, 7); g.fill();
  },
  teaching(g, t, x, y, w, h) {
    const s = '{ } = + if for ( ) 0 1 [ ] < > ; :'.split(' '); font(g, 50, 700); g.textAlign = 'center'; for (let i = 0; i < 20; i++) { const c = i % 5, l = Math.floor(i / 5), hop = Math.max(0, Math.sin(t * 2.4 - c * .5 - l * .35)) * 24; round(g, x + w * (c + .5) / 5 - 40, y + h * (l + .5) / 4 - 40 - hop, 80, 80, 12); g.fillStyle = (c + l) % 4 ? '#2b4152' : C.teal; g.fill(); g.fillStyle = (c * 3 + l) % 5 ? C.mint : C.amber; g.fillText(s[(i * 5) % s.length], x + w * (c + .5) / 5, y + h * (l + .5) / 4 + 17 - hop); } g.textAlign = 'left';
  },
};

function box(g, label, x, y, w, h, on, seen) {
  if (seen <= 0) return; const a = ease(seen); g.globalAlpha = a; y += (1 - a) * 24; round(g, x, y, w, h, 10); g.fillStyle = on ? C.teal : '#ffffff'; g.fill(); g.lineWidth = 2; g.strokeStyle = C.teal; g.stroke();
  let s = 27, lines; for (; ; s--) { font(g, s, 700); lines = wrap(g, label, w - 28).map(l => l.join(' ')); if (s < 17 || (lines.length < 4 && lines.every(l => g.measureText(l).width <= w - 28))) break; }
  g.fillStyle = on ? C.paper : C.ink; g.textAlign = 'center'; lines.forEach((l, i) => g.fillText(l, x + w / 2, y + h / 2 + s * .35 + (i - (lines.length - 1) / 2) * s * 1.2)); g.textAlign = 'left'; g.globalAlpha = 1;
}

let V, img, g;
function draw(t) {
  const i = Math.max(0, V.scenes.findLastIndex(s => t >= s.start)), s = V.scenes[i], u = t - s.start, line = Math.max(0, s.lines.findLastIndex(l => t >= l.start - .12)), L = s.lines[line], said = clamp((t - L.start) / Math.max(.4, (L.end - L.start) * .82)), dark = s.kind === 'title' || s.kind === 'close', motif = (x, y, w, h, tt) => { g.save(); (motifs[V.group] || motifs.tools)(g, tt, x, y, w, h, rng(V.seed)); g.restore(); };
  g.fillStyle = dark ? C.night : C.paper; g.fillRect(0, 0, W, H);
  if (s.kind === 'title') {
    motif(748, 130, 440, 460, u + .8); let n = 92; for (; ; n -= 2) { font(g, n, 600, DISPLAY); if (g.measureText(V.name).width <= 610 || n < 34) break; }
    const a = ease(u / .6); g.globalAlpha = a; g.fillStyle = C.paper; g.fillText(V.name, 80, 335 + (1 - a) * 20); g.globalAlpha = 1; words(g, L.text, 82, 362, 590, 190, { size: 40, weight: 400, family: BODY, color: '#cfe3e2', shown: clamp((u - .25) / 1), lead: 1.35 });
  } else if (s.kind === 'goal') {
    const pic = img && line > 0, k = pic ? ease((t - L.start) / .7) : 0;
    words(g, L.text, 90, 90, pic ? 500 : 1100, 540, { size: pic ? 46 : 66, color: C.ink, shown: said, middle: true });
    if (pic) { const bw = 580, bh = 460, r = Math.min(bw / img.width, bh / img.height), w = img.width * r, h = img.height * r, x = 1220 - bw + (bw - w) / 2 + (1 - k) * 60, y = 130 + (bh - h) / 2; g.globalAlpha = k; g.save(); round(g, x, y, w, h, 10); g.clip(); g.fillStyle = '#fff'; g.fillRect(x, y, w, h); g.drawImage(img, x, y, w, h); g.restore(); g.strokeStyle = '#c5d6d6'; g.lineWidth = 2; round(g, x, y, w, h, 10); g.stroke(); g.globalAlpha = 1; }
  } else if (s.kind === 'how') {
    const n = V.parts.length, gap = 66, bw = (1100 - gap * (n - 1)) / n, y = 130, h = 170, whole = clamp(u / (s.end - s.start - .6)), at = Math.min(n - 1, Math.floor(whole * n));
    for (let k = 0; k < n; k++) { const x = 90 + k * (bw + gap), seen = (u - k * .35) / .5; if (k < n - 1) { const p = ease((u - k * .35 - .35) / .5), x0 = x + bw + 8, x1 = x + bw + gap - 8; if (p > 0) { g.strokeStyle = C.teal; g.lineWidth = 3; g.beginPath(); g.moveTo(x0, y + h / 2); g.lineTo(mix(x0, x1, p), y + h / 2); g.stroke(); if (p > .95) { g.fillStyle = C.teal; g.beginPath(); g.moveTo(x1 + 2, y + h / 2); g.lineTo(x1 - 11, y + h / 2 - 8); g.lineTo(x1 - 11, y + h / 2 + 8); g.fill(); const q = (t * .9 + k * .33) % 1; g.fillStyle = C.rust; g.beginPath(); g.arc(mix(x0, x1, q), y + h / 2, 6, 0, 7); g.fill(); } } } box(g, V.parts[k], x, y, bw, h, k === at && u > n * .35, seen); }
    words(g, L.text, 90, 350, 1100, 290, { size: 42, color: C.ink, shown: said, middle: true });
  } else if (s.kind === 'uses') {
    V.uses.forEach((label, k) => { const on = k === line, a = ease((u - k * .18) / .5), y = 92 + k * 92; g.globalAlpha = a * (on ? 1 : .42); g.fillStyle = on ? C.rust : C.teal; g.fillRect(90, y + 4, on ? 10 : 4, 58); font(g, 46, 600, DISPLAY); let z = 46; while (g.measureText(label).width > 1040 && z > 24) font(g, z -= 2, 600, DISPLAY); g.fillStyle = C.ink; g.fillText(label, 124, y + 48); }); g.globalAlpha = 1;
    words(g, L.text, 124, 410, 1030, 220, { size: 38, weight: 400, family: BODY, color: C.ink, shown: said, lead: 1.38 });
  } else {
    g.globalAlpha = .34; motif(790, 130, 410, 410, t * .6); g.globalAlpha = 1; let y = 120; if (V.number) { g.fillStyle = C.amber; font(g, 108, 600, DISPLAY); g.globalAlpha = ease(u / .6); g.fillText(V.number.value, 88, 200); font(g, 32); g.fillStyle = '#cfe3e2'; g.fillText(V.number.unit, 92, 250); g.globalAlpha = 1; y = 280; }
    words(g, V.close, 90, y, 660, 560 - y, { size: 54, color: C.paper, shown: clamp((t - s.lines[0].start) / Math.max(.4, (s.lines.at(-1).end - s.lines[0].start) * .85)), middle: true });
    g.globalAlpha = ease((u - .6) / .8); font(g, 28, 600); g.fillStyle = C.mint; g.fillText('antoineboucher.info/CV', 92, 640); g.globalAlpha = 1;
  }
  const inn = i ? clamp(u / .35) : 1, out = i === V.scenes.length - 1 ? clamp((V.duration - t) / .5) : 1, cover = 1 - inn; // a panel slides away between scenes
  if (cover > 0) { g.fillStyle = dark ? C.paper : C.teal; g.fillRect(W * (1 - ease(1 - cover)) - W, 0, W, H); } if (out < 1) { g.globalAlpha = 1 - out; g.fillStyle = C.deep; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }
  g.fillStyle = dark ? '#3b5365' : '#cfe0dd'; g.fillRect(0, H - 6, W, 6); g.fillStyle = dark ? C.mint : C.teal; g.fillRect(0, H - 6, W * t / V.duration, 6);
}
window.start = async (video, picture) => { V = video; g = document.querySelector('canvas').getContext('2d'); await Promise.all([document.fonts.load('600 60px Fraunces', 'Aé'), document.fonts.load('400 30px "Open Sans"', 'Aé'), document.fonts.load('700 30px "Open Sans"', 'Aé')]); if (picture) { const r = await fetch(picture); img = await createImageBitmap(await r.blob()); } else img = null; };
window.frames = async (from, to, fps, url) => { const c = document.querySelector('canvas'); for (let f = from; f < to; f++) { draw(f / fps); const b = await new Promise(r => c.toBlob(r, 'image/jpeg', .93)); await fetch(url, { method: 'POST', body: b }); } };
window.still = t => { draw(t); return document.querySelector('canvas').toDataURL('image/png'); };
