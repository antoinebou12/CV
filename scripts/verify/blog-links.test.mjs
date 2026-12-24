// Reads the built blog and checks its links. CV_NOTES_SITE=<folder> chooses the build (default: _site/blog).
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const root = fileURLToPath(new URL('../../', import.meta.url));
const site = resolve(root, process.env.CV_NOTES_SITE || '_site/blog');
const files = readdirSync(site, { recursive: true }).map(f => f.replaceAll('\\', '/')).filter(f => /\.(html|md)$/.test(f));
const cache = new Map();
const read = file => { if (!cache.has(file)) cache.set(file, readFileSync(join(site, file), 'utf8')); return cache.get(file); };
const decode = text => text.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(n)).replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replaceAll('&quot;', '"').replaceAll('&amp;', '&');
const canonical = read('index.html').match(/<link[^>]+rel=["']?canonical["']?[^>]*>/i)?.[0].match(/href=["']?([^"'\s>]+)/)?.[1];
assert.ok(canonical, 'the home page declares its address');
const home = new URL(canonical);
const ids = file => new Set([...read(file).matchAll(/\bid=(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)].map(m => decode(m[1] ?? m[2] ?? m[3])));

/** File behind an address of the blog, null for an address elsewhere, undefined when nothing is there. */
function find(url) {
  if (url.origin !== home.origin || !url.pathname.startsWith(home.pathname)) return null;
  let file = decodeURIComponent(url.pathname.slice(home.pathname.length));
  if (existsSync(join(site, file)) && statSync(join(site, file)).isDirectory()) file = join(file, 'index.html').replaceAll('\\', '/');
  return existsSync(join(site, file)) ? file : undefined;
}

test('every link, image and anchor leads somewhere', () => {
  const broken = [];
  let checked = 0;
  for (const file of files) {
    const base = new URL(file.replace(/index\.html$/, ''), home);
    // Agents read the Markdown versions on their own: links in them must work too.
    const links = file.endsWith('.md') ? [...read(file).matchAll(/\]\(((?:https?:\/\/|\/|\.\/)[^)\s]+)\)/g)].map(m => m[1])
      : [...read(file).replace(/<script\b(?![^>]*\bsrc=)[\s\S]*?<\/script>/g, '').replace(/<(pre|code)\b[\s\S]*?<\/\1>/g, '').matchAll(/\s(?:href|src)=(?:"([^"]*)"|'([^']*)'|([^"'\s>]+))/g)].map(m => m[1] ?? m[2] ?? m[3]);
    for (const link of new Set(links.map(decode))) {
      let url;
      try { url = new URL(link, base); } catch { broken.push(`${file}: ${link} (not an address)`); continue; }
      const target = find(url);
      if (target === null) continue;
      checked++;
      if (!target) broken.push(`${file}: ${link}`);
      else if (url.hash.length > 1 && target.endsWith('.html') && file.endsWith('.html') && !ids(target).has(decodeURIComponent(url.hash.slice(1)))) broken.push(`${file}: ${link} (no such anchor)`);
    }
  }
  assert.ok(checked > 1000, `only ${checked} links found`);
  assert.deepEqual(broken, []);
});

test('projects and articles end with three other pages', () => {
  const wrong = [];
  let checked = 0;
  for (const file of files.filter(f => /^(fr\/)?(posts|projects\/notes|projects)\/[^/]+\/index\.html$/.test(f) && !/projects\/notes\/index\.html$/.test(f))) {
    const html = read(file);
    if (/http-equiv=["']?refresh/i.test(html)) continue;
    const end = html.match(/<section class="?onward[\s\S]*?<\/section>/)?.[0] || '';
    const links = [...end.matchAll(/<h3><a href=(?:"([^"]*)"|([^\s>]+))/g)].map(m => find(new URL(m[1] ?? m[2], new URL(file.replace(/index\.html$/, ''), home))));
    checked++;
    if (new Set(links).size !== 3 || links.includes(file) || links.includes(undefined)) wrong.push(`${file}: ${links.join(', ') || 'nothing'}`);
  }
  assert.ok(checked > 200, `${checked} pages checked`);
  assert.deepEqual(wrong, []);
});

test('old addresses redirect to the page that replaced them', () => {
  const content = resolve(root, 'hugo/content');
  const problems = [];
  for (const file of readdirSync(content, { recursive: true }).map(f => f.replaceAll('\\', '/')).filter(f => f.endsWith('.md'))) {
    const head = readFileSync(join(content, file), 'utf8').split(/^---\s*$/m)[1] || '';
    const block = head.match(/^aliases:\s*(\[.*\]|(?:\n\s*-\s*.*)+)/m)?.[1] || '';
    for (const [, alias] of block.matchAll(/(\/[^"',\]\s]+)/g)) {
      const wanted = file.endsWith('.fr.md') && !alias.startsWith('/fr/') ? `/fr${alias}` : alias;
      const page = join(site, wanted, wanted.endsWith('.html') ? '' : 'index.html');
      if (!existsSync(page) || (!/http-equiv=["']?refresh/i.test(readFileSync(page, 'utf8')))) problems.push(`${file}: ${wanted}`);
    }
  }
  assert.deepEqual(problems, []);
});
