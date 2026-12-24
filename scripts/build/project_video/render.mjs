// node render.mjs jobs.json [stills]
// Draws each job's frames in headless Chromium and pipes them to ffmpeg with the finished audio track.
// A job: { video, picture, audio, out, poster }. With "stills", writes one PNG per scene instead.
import { createRequire } from 'module';
import { spawn } from 'child_process';
import http from 'http'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const { chromium } = createRequire(path.join(root, 'tools/ux-audit/package.json'))('@playwright/test');
const jobs = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')), stills = process.argv[3] === 'stills', FPS = 24;
const face = (name, file, weight) => `@font-face{font-family:'${name}';font-weight:${weight};src:url('/font/${file}') format('woff2')}`;
const page = `<!doctype html><meta charset="utf-8"><style>${face('Fraunces', 'fraunces-latin.woff2', '500 600')}${face('Open Sans', 'open-sans-latin.woff2', '400 800')}body{margin:0}</style><canvas width="1280" height="720"></canvas><script src="/scene.js"></script>`;
let sink = null;
const fonts = ['hugo/static/fonts', 'fonts', 'css/fonts'].map(d => path.join(root, d)).find(d => fs.existsSync(path.join(d, 'fraunces-latin.woff2')));
const srv = http.createServer((q, r) => {
  if (q.method === 'POST') { const parts = []; q.on('data', d => parts.push(d)); q.on('end', () => { const ok = sink.write(Buffer.concat(parts)); const done = () => r.end(); ok ? done() : sink.once('drain', done); }); return; }
  const send = (b, type) => { r.writeHead(200, { 'content-type': type }); r.end(b); };
  if (q.url === '/') return send(page, 'text/html'); if (q.url === '/scene.js') return send(fs.readFileSync(path.join(here, 'scene.js')), 'text/javascript');
  if (q.url.startsWith('/font/')) return send(fs.readFileSync(path.join(fonts, path.basename(q.url))), 'font/woff2'); if (q.url.startsWith('/pic/')) return send(fs.readFileSync(jobs[+q.url.slice(5)].picture), 'image/*'); r.writeHead(404); r.end();
}).listen(0);
const base = `http://127.0.0.1:${srv.address().port}`, b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', e => { console.error('PAGE', e.message); process.exitCode = 1; });
await p.goto(base + '/');
for (const [i, j] of jobs.entries()) {
  await p.evaluate(([v, pic]) => window.start(v, pic), [j.video, j.picture ? `/pic/${i}` : null]);
  const save = async (t, file) => fs.writeFileSync(file, Buffer.from((await p.evaluate(t => window.still(t), t)).split(',')[1], 'base64'));
  if (stills) { for (const [k, s] of j.video.scenes.entries()) await save(s.end - .35, `${j.out}.${k}.png`); continue; }
  await save(j.video.scenes[0].end - .3, j.poster);
  const n = Math.round(j.video.duration * FPS), ff = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', '-', '-i', j.audio, '-c:v', 'libx264', '-preset', 'medium', '-crf', '26', '-pix_fmt', 'yuv420p', '-threads', '2', '-c:a', 'aac', '-b:a', '72k', '-movflags', '+faststart', '-shortest', j.out], { stdio: ['pipe', 'inherit', 'inherit'] });
  sink = ff.stdin; const end = new Promise((ok, no) => ff.on('close', c => (c ? no(new Error('ffmpeg ' + c)) : ok())));
  await p.evaluate(([n, f, u]) => window.frames(0, n, f, u), [n, FPS, base + '/frame']); ff.stdin.end(); await end; console.log('video', path.relative(root, j.out), `${Math.round(fs.statSync(j.out).size / 1024)} KB`);
}
await b.close(); srv.close();
