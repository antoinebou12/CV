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
    const title = await page.title();
    expect.soft(titles.get(title), `${path} has the same title: ${title}`).toBeUndefined();
    titles.set(title, path);
    // Interface words left in English on a French page.
    if (lang === 'fr') expect.soft(await page.locator('main button:visible, main summary:visible').evaluateAll(items => items
      .filter(e => !e.closest('[lang]:not([lang^="fr"])')).map(e => e.textContent!.trim())
      .filter(t => /^(Show|Hide|Read|Previous|Next|Search|Copy|Download|Back|Expand|Collapse|Play|Listen|More|Files)\b/.test(t))), path).toEqual([]);
  }
});
