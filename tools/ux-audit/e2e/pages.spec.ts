// Opens every page of the sitemap. E2E_LIMIT=20 opens only the first pages of each section.
import { test, expect, LANGS, blog, checkPage, checkLanguages } from './site';

const limit = Number(process.env.E2E_LIMIT) || Infinity;

for (const lang of LANGS) for (const section of ['posts', 'projects', 'recipes', 'other']) test(`every page: ${section} ${lang}`, async ({ page, request, baseURL }) => {
  test.setTimeout(600_000);
  const xml = await (await request.get(`${blog('en')}${lang}/sitemap.xml`)).text();
  const paths = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1].replaceAll('&amp;', '&')).pathname)
    .filter(p => (p.match(/\/blog\/(?:fr\/)?(posts|projects|recipes)\//)?.[1] ?? 'other') === section).slice(0, limit);
  expect(paths.length).toBeGreaterThan(0);
  const titles = new Map<string, string>();
  for (const path of paths) {
    const response = await page.goto(new URL(path, baseURL).href, { waitUntil: 'domcontentloaded' });
    expect.soft(response?.status(), path).toBe(200);
    await checkPage(page);
    await checkLanguages(page);
    // A table that scrolls sideways cannot be read with the keyboard.
    expect.soft(await page.locator('main table').evaluateAll(tables => tables.filter(t => t.scrollWidth > t.clientWidth + 1 && !t.closest('[tabindex="0"]')).map(t => t.textContent!.trim().replace(/\s+/g, ' ').slice(0, 60))), `${path} tables that scroll`).toEqual([]);
    // In the dark theme no diagram box may stay light: its text is light too.
    expect.soft(await page.evaluate(() => {
      document.documentElement.classList.add('dark');
      const ctx = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true })!, seen = new Map<string, number>();
      const light = (c: string) => {
        if (!seen.has(c)) { ctx.clearRect(0, 0, 1, 1); ctx.fillStyle = c; ctx.fillRect(0, 0, 1, 1); const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data; seen.set(c, a < 128 ? 0 : (r + g + b) / 765); }
        return seen.get(c)!;
      };
      const boxes = [...document.querySelectorAll<SVGGraphicsElement>('.uml-view svg :is(rect, path, polygon, ellipse)')].filter(e => { const b = e.getBBox(); return b.width > 30 && b.height > 15; });
      const found = boxes.filter(e => { const f = getComputedStyle(e).fill; return f !== 'none' && light(f) > .5; }).map(e => `${e.tagName} ${e.getAttribute('fill')}`);
      document.documentElement.classList.remove('dark');
      return [...new Set(found)];
    }), `${path} light boxes in the dark theme`).toEqual([]);
    const title = await page.title();
    expect.soft(titles.get(title), `${path} has the same title: ${title}`).toBeUndefined();
    titles.set(title, path);
    // Interface words left in English on a French page.
    if (lang === 'fr') expect.soft(await page.locator('main button:visible, main summary:visible').evaluateAll(items => items
      .filter(e => !e.closest('[lang]:not([lang^="fr"])')).map(e => e.textContent!.trim())
      .filter(t => /^(Show|Hide|Read|Previous|Next|Search|Copy|Download|Back|Expand|Collapse|Play|Listen|More|Files)\b/.test(t))), path).toEqual([]);
  }
});
