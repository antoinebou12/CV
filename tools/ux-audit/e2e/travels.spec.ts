import { test, expect, LANGS, blog, checkPage, checkLanguages, checkAxe } from './site';

for (const lang of LANGS) test.describe(`travels ${lang}`, () => {
  test('page', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(blog(lang, 'travels/'));
    await expect(page.locator('html')).toHaveAttribute('lang', new RegExp(`^${lang}`));
    await expect(page.locator('.trip-map')).toHaveAttribute('data-ready', '');
    await checkPage(page);
    await checkLanguages(page);
    for (const dark of [false, true]) {
      await page.evaluate(on => document.documentElement.classList.toggle('dark', on), dark);
      await checkAxe(page);
    }
    // Fingers need 44 pixels.
    const small = await page.locator('.travels :is(button, input, select):visible').evaluateAll(all => all.filter(e => e.getBoundingClientRect().height < 44).map(e => e.outerHTML.slice(0, 80)));
    expect(small).toEqual([]);
  });

  test('no exact date or position', async ({ page }) => {
    await page.goto(blog(lang, 'travels/'));
    const places = await page.locator('[data-stop]').evaluateAll(all => all.map(e => [(e as HTMLElement).dataset.lat!, (e as HTMLElement).dataset.lon!]));
    expect(places.flat().filter(v => /\.\d{2}/.test(v))).toEqual([]);
    const text = await page.locator('.travels').innerText();
    expect(text).not.toMatch(/\b\d{4}-\d{2}-\d{2}\b|\b(January|February|April|June|July|August|September|October|November|December|janvier|février|avril|juin|juillet|août|septembre|octobre|novembre|décembre) \d{4}\b/);
  });

  test('the globe draws, and follows the places', async ({ page }) => {
    await page.goto(blog(lang, 'travels/'));
    const stage = page.locator('.trip-stage'), now = page.locator('.trip-stop.now');
    await expect(page.locator('.trip-map')).toHaveAttribute('data-ready', '');
    await stage.scrollIntoViewIfNeeded();
    const before = await stage.screenshot();
    const next = page.locator('[data-step="1"]');
    await next.click();
    await expect(now).toHaveCount(1);
    const first = await now.getAttribute('id');
    await next.click();
    await expect(now).not.toHaveAttribute('id', first!);
    await expect(now.locator('h3')).toBeInViewport();
    expect(new URL(page.url()).hash).toBe(`#${await now.getAttribute('id')}`);
    expect((await stage.screenshot()).equals(before)).toBe(false);
    // Reading on moves the globe too.
    const last = page.locator('[data-stop]').last();
    await last.scrollIntoViewIfNeeded();
    await last.evaluate(e => e.scrollIntoView({ behavior: 'instant', block: 'start' }));
    await expect(now).toHaveAttribute('id', (await last.getAttribute('id'))!);
    await expect(page.locator('.trip-pins [aria-current="location"]')).toHaveCount(1);
  });

  test('search and country', async ({ page }) => {
    await page.goto(blog(lang, 'travels/'));
    const seen = page.locator('[data-stop]:visible'), all = await seen.count(), search = page.locator('.trip-find input');
    await search.fill('reykjavik'); // written without its accent
    await expect(seen).toHaveCount(1);
    await search.fill('zzzz');
    await expect(seen).toHaveCount(0);
    await expect(page.locator('.trip-status')).not.toBeEmpty();
    await search.fill('');
    await page.locator('.trip-find select').selectOption('352');
    await expect(seen.locator('.trip-where').first()).toHaveText(lang === 'fr' ? 'Islande' : 'Iceland');
    await page.locator('.trip-find select').selectOption('');
    await expect(seen).toHaveCount(all);
  });

  test('photos open larger', async ({ page }) => {
    await page.goto(blog(lang, 'travels/'));
    const photos = page.locator('.trip-photos a'), box = page.locator('.trip-viewer');
    test.skip(await photos.count() < 2, 'no photos yet');
    await photos.first().click();
    await expect(box).toBeVisible();
    const caption = page.locator('.trip-viewer [data-count]');
    await expect(caption).toHaveText(/^1 \//);
    await page.keyboard.press('ArrowRight');
    await expect(caption).toHaveText(/^2 \//);
    await expect.poll(() => box.locator('img').evaluate(i => (i as HTMLImageElement).naturalWidth)).toBeGreaterThan(600);
    await page.keyboard.press('Escape');
    await expect(box).toBeHidden();
    await expect(photos.nth(1)).toBeFocused();
  });

  test('without JavaScript the list is complete', async ({ browser, baseURL }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto(new URL(blog(lang, 'travels/'), baseURL).href);
    await expect(page.locator('[data-stop] h3').last()).toBeVisible();
    await expect(page.locator('.trip-map')).toBeHidden();
    await expect(page.locator('.trip-find')).toBeHidden();
    await context.close();
  });
});
