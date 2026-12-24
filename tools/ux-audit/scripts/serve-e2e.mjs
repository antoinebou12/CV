// Build the blog into tmp/e2e-site/blog, then serve it with the CV pages from the repository,
// using the Content-Security-Policy the live site sends.
//   E2E_PORT=8765        port
//   E2E_SKIP_BUILD=1     reuse the last blog build
import { spawnSync } from 'node:child_process';
import { createServer } from 'node:http';
import { createReadStream, readFileSync } from 'node:fs';
import { stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const stage = path.join(root, 'tmp', 'e2e-site');
const port = Number(process.env.E2E_PORT || 8765);
if (!process.env.E2E_SKIP_BUILD) {
  const build = spawnSync('hugo', ['--quiet', '--minify', '--cleanDestinationDir', '-s', path.join(root, 'hugo'), '-d', path.join(stage, 'blog'), '-b', `http://127.0.0.1:${port}/blog/`], { stdio: 'inherit' });
  if (build.status !== 0) process.exit(build.status || 1);
}
const csp = readFileSync(path.join(root, 'hugo/static/_headers'), 'utf8').match(/Content-Security-Policy: (.*)/)[1].replace('upgrade-insecure-requests;', '')
  // Cloudflare, not _headers, sets the live rules, and it does not allow frames from these hosts (checked 2026-12-23).
  .replace(/ https:\/\/(www\.shadertoy\.com|shadertoy\.com|antoinebou12\.github\.io|kroki-playground\.vercel\.app|novatorem\.vercel\.app)/g, '').trim();
const types = { html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', json: 'application/json', md: 'text/markdown; charset=utf-8', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', xml: 'application/xml', woff2: 'font/woff2', mp3: 'audio/mpeg', mp4: 'video/mp4', vtt: 'text/vtt; charset=utf-8', pdf: 'application/pdf', ico: 'image/x-icon' };

createServer(async (req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost');
  const parts = decodeURIComponent(pathname).split('/').filter(Boolean);
  if (parts.includes('..') || (parts[0] !== 'blog' && parts.some(part => part.startsWith('.') && part !== '.well-known'))) { res.writeHead(403).end(); return; }
  let file = path.join(parts[0] === 'blog' ? stage : root, ...parts);
  try {
    let info = await stat(file);
    if (info.isDirectory()) {
      if (!pathname.endsWith('/')) { res.writeHead(301, { Location: `${pathname}/` }).end(); return; }
      file = path.join(file, 'index.html');
      info = await stat(file);
    }
    const headers = { 'Content-Type': types[path.extname(file).slice(1).toLowerCase()] || 'application/octet-stream', 'Content-Security-Policy': csp, 'Accept-Ranges': 'bytes' };
    // Audio and video elements ask for byte ranges.
    const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || '');
    const start = range ? Number(range[1]) : 0;
    const end = range?.[2] ? Math.min(Number(range[2]), info.size - 1) : info.size - 1;
    if (range) headers['Content-Range'] = `bytes ${start}-${end}/${info.size}`;
    res.writeHead(range ? 206 : 200, { ...headers, 'Content-Length': Math.max(0, end - start + 1) });
    if (req.method === 'HEAD' || !info.size) res.end();
    else createReadStream(file, { start, end }).pipe(res);
  } catch { res.writeHead(404, { 'Content-Type': 'text/plain' }).end('Not found'); }
}).listen(port, '127.0.0.1', () => console.log(`E2E site: http://127.0.0.1:${port}`));
