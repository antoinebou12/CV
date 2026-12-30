// Draws the covers of articles that have no picture of their own, without words so both languages share them.
//   node scripts/build/article_covers.mjs [slug]
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const { chromium } = createRequire(resolve(root, 'tools/ux-audit/package.json'))('@playwright/test');

const C = { bg: '#1a2d42', panel: '#263f59', edge: '#4a6580', soft: '#7f97ad', ink: '#e6eef5', teal: '#6fe0cf', deep: '#1f6f68', warm: '#f0a35e' };
// Lists crop the cover to its middle 840 pixels, so every drawing stays between x = 180 and x = 1020.
const W = 1200, H = 630;
const el = (tag, a, inner = '') => `<${tag} ${Object.entries(a).map(([k, v]) => `${k}="${v}"`).join(' ')}>${inner}</${tag}>`;
const box = (x, y, w, h, o = {}) => el('rect', { x, y, width: w, height: h, rx: 10, fill: C.panel, stroke: C.edge, 'stroke-width': 3, ...o });
const bar = (x, y, w, fill = C.edge, h = 12) => el('rect', { x, y, width: w, height: h, rx: h / 2, fill });
const path = (d, o = {}) => el('path', { d, fill: 'none', stroke: C.teal, 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...o });
const dot = (x, y, r, fill, o = {}) => el('circle', { cx: x, cy: y, r, fill, ...o });
const code = (x, y, t, fill = C.ink) => el('text', { x, y, fill, 'font-family': 'Consolas, monospace', 'font-size': 34 }, t);

/* Signal in a flat seen from above: it fades with distance and loses more at each wall it crosses. */
function wifi() {
  const X = 200, Y = 65, w = 800, h = 500, s = 20;
  const walls = [
    [X + 300, Y, X + 300, Y + 190], [X, Y + 270, X + 210, Y + 270], [X + 300, Y + 270, X + 300, Y + h],
    [X + 300, Y + 270, X + 470, Y + 270], [X + 560, Y, X + 560, Y + 170], [X + 560, Y + 270, X + w, Y + 270], [X + 560, Y + 270, X + 560, Y + 390],
  ];
  const side = (a, b, c, d, e, f) => Math.sign((c - a) * (f - b) - (d - b) * (e - a));
  const cross = (p, q, [a, b, c, d]) => side(...p, ...q, a, b) !== side(...p, ...q, c, d) && side(a, b, c, d, ...p) !== side(a, b, c, d, ...q);
  const level = (p, q) => -30 - 28 * Math.log10(Math.max(1, Math.hypot(p[0] - q[0], p[1] - q[1]) / 40)) - 7 * walls.filter(v => cross(p, q, v)).length;
  const main = [X + 110, Y + 100], second = [X + 430, Y + 215];
  const mix = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
  const colour = t => (t < 0.3 ? mix('#5a3038', '#8a5a3c', t / 0.3) : t < 0.55 ? mix('#8a5a3c', '#1f6f68', (t - 0.3) / 0.25) : mix('#1f6f68', '#4fc3b3', (t - 0.55) / 0.45));
  let out = '';
  for (let y = Y; y < Y + h; y += s) for (let x = X; x < X + w; x += s) {
    const p = [x + s / 2 + 0.3, y + s / 2 + 0.7];
    // The second box repeats what it receives, so it is never better than its own link to the first.
    const best = Math.max(level(main, p), Math.min(level(second, p), level(main, second) + 14));
    out += el('rect', { x, y, width: s + 0.5, height: s + 0.5, fill: colour(Math.min(1, Math.max(0, (best + 72) / 36))) });
  }
  out += path(walls.map(([a, b, c, d]) => `M${a} ${b}L${c} ${d}`).join(''), { stroke: C.ink, 'stroke-width': 8 });
  out += el('rect', { x: X, y: Y, width: w, height: h, fill: 'none', stroke: C.ink, 'stroke-width': 10 });
  out += path(`M${main}L${second}`, { stroke: C.bg, 'stroke-width': 5, 'stroke-dasharray': '3 14' });
  for (const [x, y] of [main, second]) out += dot(x, y, 34, C.bg) + dot(x, y + 13, 5, C.ink) + path(`M${x - 9} ${y + 2}a13 13 0 0 1 18 0M${x - 18} ${y - 8}a26 26 0 0 1 36 0`, { stroke: C.ink });
  return out;
}

/* Four saves, two files each, come down from the cloud and are checked one by one. */
function saves() {
  let out = el('g', { transform: 'translate(72 36) scale(.88)' }, path('M500 205h205a62 62 0 0 0 8-123 92 92 0 0 0-176-22 74 74 0 0 0-37 145Z', { fill: C.panel, stroke: C.ink }));
  for (let i = 0; i < 4; i++) {
    const x = 270 + i * 180;
    out += path(`M${x + 60} 245v85m-13-13 13 13 13-13`, { stroke: C.soft }) + box(x + 14, 356, 106, 134, { fill: C.bg }) + box(x, 370, 106, 134);
    out += bar(x + 18, 394, 50, C.teal) + bar(x + 18, 420, 70) + bar(x + 18, 444, 60);
    out += dot(x + 100, 500, 17, C.teal) + path(`M${x + 93} 500l5 6 9-11`, { stroke: C.bg, 'stroke-width': 4 });
  }
  return out + path('M210 560H990', { stroke: C.edge, 'stroke-width': 8 });
}

/* Text files describe the server, and the server answers for several sites. */
function infra() {
  let out = '';
  [[215, 95], [235, 235], [215, 375]].forEach(([x, y], n) => {
    out += path(`M${x} ${y}h120l35 35v95h-155Z`, { fill: C.panel, stroke: C.edge, 'stroke-width': 3 });
    out += bar(x + 20, y + 26, 60, C.teal) + bar(x + 34, y + 52, 90) + bar(x + 34, y + 76, [70, 96, 58][n]) + bar(x + 20, y + 100, 40, C.warm);
  });
  out += path('M425 302H490m-14-14 14 14-14 14');
  for (let i = 0; i < 3; i++) {
    const y = 165 + i * 95;
    out += box(515, y, 180, 80) + dot(545, y + 40, 9, i ? C.teal : C.warm) + bar(575, y + 26, 90) + bar(575, y + 46, 60);
  }
  out += path('M605 445v45M545 490h120', { stroke: C.edge }) + path('M715 302h30M745 170v264M745 170h30M745 434h30M745 302h30', { stroke: C.soft, 'stroke-width': 4 });
  [110, 242, 374].forEach((y, i) => {
    out += box(790, y, 200, 118) + path(`M790 ${y + 34}h200`, { stroke: C.edge, 'stroke-width': 3 });
    out += el('rect', { x: 806, y: y + 14, width: 15, height: 12, rx: 2, fill: C.teal }) + path(`M809 ${y + 14}v-3a4.5 4.5 0 0 1 9 0v3`, { 'stroke-width': 2.5 }) + bar(832, y + 14, 90, C.edge, 10);
    out += bar(808, y + 54, [120, 80, 140][i], C.soft) + bar(808, y + 78, [150, 150, 100][i]);
  });
  return out;
}

/* One free machine among four, and a question before any answer. */
function laundry() {
  let out = path('M470 55h260a22 22 0 0 1 22 22v92a22 22 0 0 1-22 22H640l-40 42-8-42H470a22 22 0 0 1-22-22V77a22 22 0 0 1 22-22Z', { fill: C.panel, stroke: C.ink });
  out += path('M577 104a23 23 0 1 1 33 21c-8 4-10 8-10 15', { 'stroke-width': 9 }) + dot(600, 162, 6.5, C.teal);
  for (let i = 0; i < 4; i++) {
    const x = 208 + i * 200, free = i === 2, cx = x + 92;
    out += box(x, 280, 184, 270) + path(`M${x} 334h184`, { stroke: C.edge, 'stroke-width': 3 }) + bar(x + 20, 301, 58) + dot(x + 158, 307, 10, free ? C.teal : C.warm);
    out += dot(cx, 442, 72, C.bg, { stroke: free ? C.teal : C.soft, 'stroke-width': 7 });
    if (free) continue;
    out += el('g', { transform: `rotate(${i * 25 - 20} ${cx} 442)` },
      path(`M${cx - 57} 442c20-26 38 22 57 0s38 22 57 0a57 57 0 0 1-114 0Z`, { fill: C.deep, stroke: 'none' }) + bar(cx - 30, 462, 34, C.warm, 14) + bar(cx + 4, 474, 26, C.ink, 14));
  }
  return out;
}

/* The same failed order, as a sentence and as an entry that keeps its number apart. */
function logs() {
  let out = box(230, 80, 740, 110) + bar(268, 128, 120, C.edge, 16) + code(410, 147, '512', C.warm) + bar(486, 128, 210, C.edge, 16) + bar(716, 128, 150, C.edge, 16);
  out += path('M600 215v62m-14-14 14 14 14-14', { stroke: C.soft });
  out += box(230, 300, 740, 250) + path('M230 384h740', { stroke: C.edge, 'stroke-width': 3 }) + dot(275, 342, 12, C.warm);
  out += code(305, 354, `Order <tspan fill="${C.teal}">{OrderId}</tspan> failed`);
  out += el('rect', { x: 262, y: 410, width: 676, height: 56, rx: 8, fill: '#17403f' }) + code(284, 449, 'OrderId', C.teal) + code(600, 449, '512', C.warm);
  return out + bar(284, 500, 110, C.edge, 16) + bar(600, 500, 230, C.edge, 16);
}

/* One article, three scores in a row, and the two labels that ended up on the wrong ones. */
function news() {
  let out = box(200, 105, 270, 420) + bar(230, 140, 190, C.ink, 18) + bar(230, 170, 130, C.ink, 18);
  for (let i = 0; i < 9; i++) out += bar(230, 226 + i * 30, [210, 196, 210, 150, 210, 204, 188, 210, 120][i]);
  out += path('M490 315h50m-14-14 14 14-14 14', { stroke: C.soft });
  const rows = [['#6fe0cf', 250], ['#f0a35e', 70], ['#7f97ad', 110]];
  rows.forEach(([fill, w], i) => { out += el('rect', { x: 570, y: 150 + i * 135, width: w, height: 60, rx: 8, fill }); });
  const up = (x, y, s) => dot(x, y, 34, C.panel, { stroke: s, 'stroke-width': 4 }) + path(`M${x} ${y + 14}v-28m-12 12 12-12 12 12`, { stroke: s });
  const down = (x, y, s) => dot(x, y, 34, C.panel, { stroke: s, 'stroke-width': 4 }) + path(`M${x} ${y - 14}v28m-12-12 12 12 12-12`, { stroke: s });
  out += path('M835 180C890 180 880 315 935 315M655 315H835C890 315 880 180 935 180', { stroke: C.soft, 'stroke-width': 4, 'stroke-dasharray': '2 12' });
  out += up(975, 315, C.teal) + down(975, 180, C.warm) + path('M695 450H935', { stroke: C.soft, 'stroke-width': 4, 'stroke-dasharray': '2 12' });
  return out + dot(975, 450, 34, C.panel, { stroke: C.soft, 'stroke-width': 4 }) + path('M961 450h28', { stroke: C.soft });
}

/* What LOG 121 opens, from data/ets_courses.yaml. Orange: courses he later taught. */
function courses() {
  const w = 132, h = 58, X = [186, 360, 536, 712, 886];
  const at = { 'GTI 100': [0, 286], 'LOG 121': [1, 286], 'GTI 311': [2, 52], 'LOG 320': [2, 130], 'GTI 350': [2, 208], 'GTI 525': [2, 286], 'GTI 619': [2, 364], 'GTI 411': [2, 442], 'GTI 320': [2, 520], 'GTI 660': [3, 91], 'GTI 611': [3, 169], 'GTI 778': [4, 169] };
  const links = [['GTI 100', 'LOG 121'], ...['GTI 311', 'LOG 320', 'GTI 350', 'GTI 525', 'GTI 619', 'GTI 411', 'GTI 320'].map(c => ['LOG 121', c]), ['GTI 311', 'GTI 660'], ['LOG 320', 'GTI 660'], ['LOG 320', 'GTI 611'], ['GTI 611', 'GTI 778']];
  const out = links.map(([a, b]) => {
    const [x1, y1, x2, y2] = [X[at[a][0]] + w, at[a][1] + h / 2, X[at[b][0]], at[b][1] + h / 2], m = (x1 + x2) / 2;
    return path(`M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}`, { stroke: C.soft, 'stroke-width': 4 });
  }).join('');
  return out + Object.entries(at).map(([c, [i, y]]) => {
    const hub = c === 'LOG 121', warm = c === 'GTI 660' || c === 'GTI 320';
    return box(X[i], y, w, h, { fill: hub ? C.teal : C.panel, stroke: hub ? C.teal : warm ? C.warm : C.edge, 'stroke-width': 4 })
      + el('text', { x: X[i] + w / 2, y: y + 38, fill: hub ? C.bg : C.ink, 'text-anchor': 'middle', 'font-family': 'Segoe UI, sans-serif', 'font-weight': 600, 'font-size': 27 }, c);
  }).join('');
}

const covers = {
  'ets-courses-timeline': courses,
  'ainewstracker-financial-news': news,
  'home-wifi-audit-with-claude': wifi,
  'xbox-gta-6-saves-to-pc': saves,
  'infrastructure-as-code-guide': infra,
  'qces-lean-discovery-pitch': laundry,
  'serilog-sentrysdk-structured-errors': logs,
};
const browser = await chromium.launch(), page = await browser.newPage({ viewport: { width: W, height: H } });
for (const [slug, draw] of Object.entries(covers)) {
  if (process.argv[2] && process.argv[2] !== slug) continue;
  const dir = resolve(root, `hugo/content/posts/${slug}/images`);
  mkdirSync(dir, { recursive: true });
  await page.setContent(`<body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" style="display:block"><rect width="100%" height="100%" fill="${C.bg}"/>${draw()}</svg>`);
  await page.screenshot({ path: resolve(dir, 'cover.png') });
  console.log(slug);
}
await browser.close();
