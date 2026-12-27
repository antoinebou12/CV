import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { test, expect, LANGS, blog, checkAxe, overflow } from './site';

// Every page that places a small demo with {{< try "name" >}}, found in the Hugo content.
const content = join(process.cwd(), '../../hugo/content'), found: [string, string][] = [];
for (const base of ['projects/notes', 'projects', 'posts'])
  for (const slug of readdirSync(join(content, base))) {
    const file = join(content, base, slug, 'index.md');
    if (existsSync(file)) for (const m of readFileSync(file, 'utf8').matchAll(/^\{\{< try "([\w-]+)" >\}\}/gm)) found.push([m[1], `${base}/${slug.toLowerCase()}/`]);
  }

test('there are small demos to check', () => expect(found.length).toBeGreaterThan(0));

for (const lang of LANGS) for (const [name, path] of found)
  test(`small demo ${name} on ${path} ${lang}`, async ({ page }) => {
    await page.goto(blog(lang, path));
    const demo = page.locator(`[data-lab="${name}"]`), out = demo.locator('[data-out]');
    await demo.scrollIntoViewIfNeeded();
    await expect(demo).toBeVisible();
    await expect(out).toHaveText(/\S/);

    const unlabelled = await demo.evaluate(d => [...d.querySelectorAll<HTMLInputElement>('input, select, textarea')].filter(i => !i.labels?.length && !i.getAttribute('aria-label')).map(i => i.outerHTML.slice(0, 80)));
    expect(unlabelled, 'controls without a label').toEqual([]);
    const small = await demo.evaluate(d => [...d.querySelectorAll('button')].filter(b => b.getClientRects().length && b.getBoundingClientRect().height < 43.5).map(b => b.outerHTML.slice(0, 80)));
    expect(small, 'buttons under 44 px').toEqual([]);

    // Both ends of every slider must draw without an error, and the text must follow at least one of them.
    const texts = new Set([await out.textContent()]);
    const sliders = demo.locator('input[type="range"]:visible');
    for (let i = 0; i < await sliders.count(); i++) {
      await sliders.nth(i).focus();
      for (const key of ['Home', 'End']) { await page.keyboard.press(key); texts.add(await out.textContent()); }
    }
    if (await sliders.count()) expect(texts.size, 'the text follows the sliders').toBeGreaterThan(1);
    expect(await demo.evaluate(d => /NaN|undefined|Infinity|\[object/.test(d.textContent || ''))).toBe(false);
    expect(await overflow(page)).toEqual([]);
    await checkAxe(page);
  });

for (const lang of LANGS)
  test(`the course map shows every listed course, and no result ${lang}`, async ({ page }) => {
    await page.goto(blog(lang, 'posts/ets-courses-timeline/'));
    const demo = page.locator('[data-lab="courses"]'), dots = demo.locator('circle.fa, circle.dim');
    await demo.scrollIntoViewIfNeeded();
    const listed = (await page.locator('h3 + ul').allInnerTexts()).join('\n').match(/\([A-Z]{3}\s\d{3}\)/g) || [];
    await expect(dots).toHaveCount(new Set(listed).size);
    let rows = 0;
    for (const button of await demo.locator('[data-subject]:not([data-subject="taught"])').all()) { await button.click(); rows += await demo.locator('li').count(); }
    expect(rows).toBe(await dots.count());
    const courses = await demo.evaluate(d => JSON.parse((d as HTMLElement).dataset.courses!));
    for (const course of courses) expect(Object.keys(course).sort()).toEqual(['code', 'learn', 'name', 'subject', 'taught', 'term']);
  });

// The numbers below were measured by running each project's own code.
for (const lang of LANGS) {
  test(`a missing picture stops the film ${lang}`, async ({ page }) => {
    await page.goto(blog(lang, 'projects/notes/greenscreenvideotoalphapngs/'));
    const demo = page.locator('[data-lab="framelist"]'), files = demo.locator('[data-files] button:visible'), dots = demo.locator('circle.dot'), out = demo.locator('[data-out]');
    await demo.scrollIntoViewIfNeeded();
    await expect(dots).toHaveCount(24);
    await files.nth(9).click();
    await expect(files.nth(9)).toHaveAttribute('aria-pressed', 'true');
    await expect(dots).toHaveCount(9);
    await expect(out).toContainText('10.png');
    await demo.locator('[data-again]').click();
    await expect(files).toHaveCount(23);
    await expect(dots).toHaveCount(23);
    await demo.locator('[data-reset]').click();
    for (let i = 0; i < 7; i++) await files.nth(i).click();
    await expect(dots).toHaveCount(0);
    await demo.locator('[data-reset]').click();
    await demo.locator('[data-in="how"]').selectOption('text');
    await expect(dots).toHaveCount(24);
    await expect(out).toContainText(/1\.png .*10\.png/);
  });

  test(`one arrow key sends two commands, one button sends one ${lang}`, async ({ page }) => {
    await page.goto(blog(lang, 'projects/notes/pan-tilt-controller/'));
    const demo = page.locator('[data-lab="pantilt"]'), wire = demo.locator('[data-wire]');
    await demo.scrollIntoViewIfNeeded();
    await demo.locator('[data-press="right"]').click();
    await expect(wire).toHaveText(/pp0\s+tp0\s+pp5$/);
    await demo.locator('[data-reset]').click();
    await demo.locator('[data-pad]').focus();
    await page.keyboard.press('ArrowRight');
    await expect(wire).toHaveText(/pp5\s+pp10$/);
  });
}
