import type { Page } from '@playwright/test';
import { test, expect, LANGS, blog, checkPage, checkLanguages, checkAxe } from './site';

const ready = async (page: Page, lang: string, hash = '') => {
  await page.goto(blog(lang, `travels/${hash}`));
  await expect(page.locator('.trip-map')).toHaveAttribute('data-ready', '');
};
const view = (page: Page, name: string) => expect(page.locator('.travels')).toHaveAttribute('data-view', name);

for (const lang of LANGS) test.describe(`travels ${lang}`, () => {
  test('page', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await ready(page, lang);
    await expect(page.locator('html')).toHaveAttribute('lang', new RegExp(`^${lang}`));
    await checkPage(page);
    await checkLanguages(page);
    const trip = page.locator('.trip', { has: page.locator('.trip-stop:nth-of-type(3)') }).first();
    for (const [name, open] of [['trips', null], ['trip', trip.locator('h2 a')], ['place', trip.locator('.trip-photos').first().locator('xpath=..').locator('h3 a')]] as const) {
      if (open) await open.click();
      await view(page, name);
      for (const dark of [false, true]) {
        await page.evaluate(on => document.documentElement.classList.toggle('dark', on), dark);
        await checkAxe(page);
      }
      // Fingers need 44 pixels.
      const small = await page.locator('.travels :is(button, input, h2 a):visible').evaluateAll(all => all.filter(e => e.getBoundingClientRect().height < 44 && !e.closest('[data-view="place"] h2, [data-view="trip"] h2')).map(e => e.outerHTML.slice(0, 80)));
      expect(small, name).toEqual([]);
    }
  });

  test('no exact date or position', async ({ page }) => {
    await page.goto(blog(lang, 'travels/'));
    const places = await page.locator('[data-stop]').evaluateAll(all => all.map(e => [(e as HTMLElement).dataset.lat!, (e as HTMLElement).dataset.lon!]));
    expect(places.length).toBeGreaterThan(10);
    expect(places.flat().filter(v => /\.\d{2}/.test(v))).toEqual([]);
    const text = await page.locator('.travels').evaluate(e => e.textContent!);
    expect(text).not.toMatch(/\b\d{4}-\d{2}-\d{2}\b|\b(January|February|April|June|July|August|September|October|November|December|janvier|février|avril|juin|juillet|août|septembre|octobre|novembre|décembre) \d{4}\b/);
  });

  test('from the trips to a place, and back', async ({ page }) => {
    await ready(page, lang);
    const stage = page.locator('.trip-stage'), shown = page.locator('[data-stop]:visible'), before = await stage.screenshot();
    await expect(shown).toHaveCount(0);
    await expect(page.locator('.trip-cover').first()).toBeVisible();
    await expect.poll(() => page.locator('.trip-cover').first().evaluate(i => (i as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    const trip = page.locator('.trip', { has: page.locator('.trip-stop:nth-of-type(3)') }).first();
    await trip.locator('h2 a').click();
    await view(page, 'trip');
    await expect(shown).toHaveCount(await trip.locator('[data-stop]').count());
    await expect(page.locator('.trip-photos:visible')).toHaveCount(await trip.locator('.trip-photos').count());

    const place = trip.locator('[data-stop]', { has: page.locator('.trip-photos') }).first(), name = await place.locator('h3').innerText();
    await place.locator('h3 a').click();
    await view(page, 'place');
    await expect(shown).toHaveCount(1);
    await expect(shown.locator('h3')).toHaveText(name);
    await expect(shown.locator('.trip-where')).toContainText(/20\d\d/);
    await expect(shown.locator('.trip-photos img').first()).toBeInViewport();
    await expect(page.locator('.pin.now .pin-name')).toContainText(name);
    expect(new URL(page.url()).hash).toBe(await place.locator('h3 a').getAttribute('href'));
    expect((await stage.screenshot()).equals(before)).toBe(false);

    await page.locator('[data-step="1"]').click();
    await expect(shown.locator('h3')).not.toHaveText(name);
    await page.goBack();
    await expect(shown.locator('h3')).toHaveText(name);
    await page.goBack();
    await view(page, 'trip');
    await page.locator('.trip-back').click();
    await view(page, 'trips');
    expect(new URL(page.url()).hash).toBe('');
  });

  test('a photo on the map opens its place', async ({ page }) => {
    await ready(page, lang);
    const pin = page.locator('.pin.photo', { has: page.locator('img') }).first(), name = (await pin.locator('.pin-name').innerText()).replace(/\s*\d{4}$/, '');
    await pin.locator('img').click();
    await view(page, 'place');
    await expect(page.locator('[data-stop]:visible h3')).toHaveText(name);
    await expect(page.locator('.pin.now')).toHaveCount(1);
  });

  test('a link to a place opens it, with the map in view', async ({ page }) => {
    await ready(page, lang, '#reykjavik');
    await view(page, 'place');
    await expect(page.locator('[data-stop]:visible h3')).toHaveText('Reykjavík');
    await expect(page.locator('.pin.now .pin-name')).toBeInViewport();
    const top = await page.locator('.trip-map').evaluate(e => e.getBoundingClientRect().top);
    expect(top).toBeGreaterThanOrEqual(50);
  });

  test('the title of what opens is in view, below the map', async ({ page }) => {
    await ready(page, lang);
    const clear = async (what: string) => {
      const title = (await page.locator(what).boundingBox())!, map = (await page.locator('.trip-map').boundingBox())!;
      expect(title.y, what).toBeGreaterThanOrEqual(map.x > title.x ? 50 : map.y + map.height - 1);
      expect(title.y + title.height, what).toBeLessThanOrEqual(page.viewportSize()!.height);
    };
    const link = page.locator('.trip h2 a[href="#trip-southampton"]');
    await link.click();
    await clear('.trip.open h2');
    const last = page.locator('[data-stop]:visible h3 a').last();
    await last.click();
    await clear('.trip-stop.open h3');
    await page.locator('.trip-back').click();
    await expect(link).toBeFocused();
    await clear('.trip h2 a[href="#trip-southampton"]');
  });

  test('search', async ({ page }) => {
    await ready(page, lang);
    const seen = page.locator('[data-stop]:visible'), search = page.locator('.trip-find input');
    await search.fill('reykjavik'); // written without its accent
    await expect(seen).toHaveCount(1);
    await search.fill('zzzz');
    await expect(seen).toHaveCount(0);
    await expect(page.locator('.trip-status')).not.toBeEmpty();
    await search.fill(lang === 'fr' ? 'islande' : 'iceland');
    await expect(seen.first()).toBeVisible();
    expect((await seen.locator('.trip-where').allInnerTexts()).filter(t => !/^(Islande|Iceland)/.test(t))).toEqual([]);
    await search.fill('');
    await view(page, 'trips');
    await search.fill('lisb');
    await search.press('Enter');
    await view(page, 'place');
    await expect(page.locator('[data-stop]:visible h3')).toHaveText(/^Lisb/);
  });

  test('the wheel zooms the map, then lets the page scroll', async ({ page, isMobile }) => {
    test.skip(isMobile || page.viewportSize()!.width < 1000, 'needs a mouse and a wide window');
    await ready(page, lang);
    const box = (await page.locator('.trip-stage').boundingBox())!, spread = () => page.locator('.pin:not([hidden])').evaluateAll(all => { const x = all.map(e => e.getBoundingClientRect().left); return Math.max(...x) - Math.min(...x); });
    const far = await spread();
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    for (let i = 0; i < 3; i++) await page.mouse.wheel(0, -120);
    await expect.poll(spread).not.toBe(far);
    expect(await page.evaluate(() => scrollY)).toBe(0);
    await expect(async () => { await page.mouse.wheel(0, 240); await page.waitForTimeout(300); expect(await page.evaluate(() => scrollY)).toBeGreaterThan(50); }).toPass();
  });

  test('photos open larger', async ({ page }) => {
    await ready(page, lang, '#reykjavik');
    const photos = page.locator('.trip-photos a:visible'), box = page.locator('.trip-viewer'), total = await photos.count();
    expect(total).toBeGreaterThan(1);
    await photos.first().click();
    await expect(box).toBeVisible();
    const caption = page.locator('.trip-viewer [data-count]');
    await expect(caption).toHaveText(`1 / ${total}`);
    await page.keyboard.press('ArrowRight');
    await expect(caption).toHaveText(`2 / ${total}`);
    await expect.poll(() => box.locator('img').evaluate(i => (i as HTMLImageElement).naturalWidth)).toBeGreaterThan(600);
    await page.keyboard.press('Escape');
    await expect(box).toBeHidden();
    await expect(photos.nth(1)).toBeFocused();
  });

  test('an open trip shows the photos of all its places', async ({ page }) => {
    await ready(page, lang);
    const trip = page.locator('.trip', { has: page.locator('.trip-stop:nth-of-type(3)') }).first();
    await trip.locator('h2 a').click();
    await view(page, 'trip');
    const photos = trip.locator('.trip-photos a:visible'), total = await photos.count();
    expect(total).toBeGreaterThan(await trip.locator('.trip-photos').first().locator('a').count());
    const last = photos.nth(total - 1);
    await last.scrollIntoViewIfNeeded();
    await last.click(); // the row around it opens the place, a photo opens larger
    await expect(page.locator('.trip-viewer [data-count]')).toHaveText(`${total} / ${total}`);
    await page.keyboard.press('Escape');
    await view(page, 'trip');
    await expect(last).toBeFocused();
  });

  test('without JavaScript the list is complete', async ({ browser, baseURL }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto(new URL(blog(lang, 'travels/'), baseURL).href);
    await expect(page.locator('[data-stop] h3:visible')).toHaveCount(await page.locator('[data-stop]').count());
    await expect(page.locator('.trip-photos').first()).toBeVisible();
    for (const only of ['.trip-map', '.trip-find', '.trip-back', '.trip-steps']) await expect(page.locator(only)).toBeHidden();
    await context.close();
  });
});
