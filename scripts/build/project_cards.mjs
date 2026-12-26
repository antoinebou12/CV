// Card pictures for projects without a screenshot: the drawing of the page's own demo, in English and French.
// Build the site and serve it first (see tools/ux-audit/scripts/serve-e2e.mjs), then:
//   node scripts/build/project_cards.mjs http://127.0.0.1:8908/blog/ [slug ...]
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const { chromium } = createRequire(resolve(root, 'tools/ux-audit/package.json'))('@playwright/test');
const [base, ...only] = process.argv.slice(2);
const out = resolve(root, 'hugo/static/images/projects/cards');

// Parts of the demo to keep, and the width they are drawn at: narrower means bigger text on the card.
const cards = {
  'ainewstracker': ['.senti-bars', 440],
  'architecture': ['.nextbox-pair', 640],
  'artemis-n3ds': ['.twoscreens-pair', 640],
  'audiotranscript': ['.demo-plot, .demo-key', 520],
  'authlaravel': ['.ratelimit-pair', 520, async d => { for (let i = 0; i < 4; i++) await d.locator('button').first().click(); }],
  'batchbacktesting': ['.demo-plot:not(.money), .demo-key:not(.money ~ *)', 560],
  'bloc': ['.prefix-pair > :last-child', 420],
  'chitui': ['.pq-lane', 520],
  'comfyui-uml': ['.fences-pair, [data-in=text]', 520],
  'cv': ['.oneline-out', 480],
  'd2copenaiplugin': ['pre, [data-in=code], [data-sent]', 480],
  'dashercontrol': ['.demo-plot', 520],
  'donneesqc-mcp': ['.guard-steps', 440],
  'dotfiles': ['[data-in=line], pre, .demo-code, [data-file], [data-shown]', 480],
  'esp32-7seg': ['.seg-top .demo-plot, .seg-bits', 480],
  'greenscreenvideotoalphapngs': ['.gs-views', 560],
  'hass-renpho': ['.demo-plot, .demo-key', 520],
  'hdr-10bpp-display-test': ['figure', 480],
  'jsonresume-theme-kendall': ['.template-pair > :last-child', 380],
  'kelly-rm': ['.demo-plot, .demo-key', 520],
  'mediaboxdockercompose': ['.demo-plot', 520],
  'novatorem': ['.demo-plot', 480],
  'pan-tilt-controller': ['.pt-grid .demo-plot', 480],
  'polyfemblenderplugin': ['.pf-file', 440],
  'salary': ['table', 440],
  'sm64coopdx-switch-n3ds': ['.demo-plot, .memory-steps', 480],
  'sport-arbitrage': ['.demo-plot, .demo-key', 520],
  'springbootfilesuploader': ['.roles-pair > :last-child', 480],
  'switch-wifi': ['.latency-box, .latency-key', 520],
  'tch099': ['table, [data-in=path]', 440],
  'tradingviewbuilder': ['.demo-plot:not(.sig-rsi), .demo-key', 520, d => d.locator('input[type=range]').first().evaluate(i => { i.value = i.max; i.dispatchEvent(new Event('input', { bubbles: true })); })],
  'uml-skill': ['[data-in=text], [data-in=code], .demo-plot', 520],
  'weartrailsexperiments': ['.demo-plot', 520],
  'wordsenigma': ['.wg-grid, .demo-key', 460],
};

const browser = await chromium.launch(), webp = await browser.newPage();
const queue = Object.keys(cards).filter(s => !only.length || only.includes(s)).flatMap(s => [[s, 'en'], [s, 'fr']]);
mkdirSync(out, { recursive: true });
const failed = [];
await Promise.all([1, 2, 3].map(async () => {
  for (let job; (job = queue.shift());) {
    const [slug, lang] = job, [keep, width, act] = cards[slug], height = width * 0.625;
    const context = await browser.newContext({ viewport: { width: 1000, height: 900 }, deviceScaleFactor: 640 / width, colorScheme: 'dark', reducedMotion: 'reduce' });
    const page = await context.newPage();
    try {
      await page.goto(`${base}${lang === 'fr' ? 'fr/' : ''}projects/notes/${slug}/`, { waitUntil: 'load', timeout: 30000 });
      const demo = page.locator('.demo[data-lab]').first();
      await demo.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);
      if (act) await act(demo);
      const found = await demo.evaluate((e, [keep, width, height]) => {
        const kept = [...e.querySelectorAll(keep)];
        for (const n of e.querySelectorAll('*')) if (!kept.some(k => k === n || k.contains(n) || n.contains(k))) n.style.setProperty('display', 'none', 'important');
        const set = o => { for (const [k, v] of Object.entries(o)) e.style.setProperty(k, v, 'important'); };
        for (const n of document.querySelectorAll('body *')) if (!n.contains(e) && !e.contains(n)) n.style.setProperty('visibility', 'hidden', 'important');
        for (let n = e.parentElement; n; n = n.parentElement) for (const p of ['transform', 'filter', 'contain', 'animation', 'opacity', 'container-type']) n.style.setProperty(p, p === 'opacity' ? '1' : p === 'container-type' ? 'normal' : 'none', 'important');
        set({ position: 'fixed', inset: '0 auto auto 0', width: `${width}px`, height: `${height}px`, margin: '0', padding: '20px 24px', border: '0', 'box-sizing': 'border-box', 'max-width': 'none', overflow: 'hidden', display: 'flex', 'flex-direction': 'column', gap: '14px', background: '#1a2d42', 'z-index': '2147483647' });
        // A part kept alone takes the whole width, and nothing is squeezed: too tall is made smaller instead
        for (const k of kept) for (let n = k; n !== e; n = n.parentElement) {
          n.style.setProperty('flex', 'none', 'important');
          if (n !== k && [...n.children].filter(c => c.style.display !== 'none').length === 1) n.style.setProperty('display', 'block', 'important');
        }
        dispatchEvent(new Event('resize'));
        return kept.length;
      }, [keep, width, height]);
      if (!found) throw new Error(`nothing matches ${keep}`);
      await page.waitForTimeout(400);
      await demo.evaluate((e, [width, height]) => {
        const back = document.createElement('div'); e.before(back);
        back.style.cssText = `position:fixed!important;margin:0!important;inset:0 auto auto 0;width:${width}px;height:${height}px;background:#1a2d42;z-index:2147483646`;
        const set = (k, v) => e.style.setProperty(k, v, 'important');
        set('background', 'none'); set('height', 'auto'); set('overflow', 'visible');
        // Below two thirds the text is no longer readable: let the bottom run out of the frame instead
        const tall = e.offsetHeight, fit = Math.max(0.66, Math.min(1, height / tall));
        set('transform-origin', '0 0');
        set('transform', `translate(${(width - width * fit) / 2}px, ${Math.max(0, (height - tall * fit) / 2)}px) scale(${fit})`);
      }, [width, height]);
      await page.waitForTimeout(200);
      const png = await page.screenshot({ clip: { x: 0, y: 0, width, height } });
      const data = await webp.evaluate(async src => {
        const i = new Image(); i.src = src; await i.decode();
        const c = document.createElement('canvas'); c.width = 640; c.height = 400; c.getContext('2d').drawImage(i, 0, 0, 640, 400);
        return c.toDataURL('image/webp', 0.86);
      }, `data:image/png;base64,${png.toString('base64')}`);
      writeFileSync(resolve(out, `${slug}.${lang}.webp`), Buffer.from(data.split(',')[1], 'base64'));
    } catch (e) { failed.push(`${slug}.${lang}: ${e.message.split('\n')[0]}`); }
    await context.close();
  }
}));
await browser.close();
if (failed.length) { console.error(failed.join('\n')); process.exitCode = 1; }
