import { test, expect, LANGS, blog, checkPage, checkLanguages, checkAxe, slide, overflow } from './site';

for (const lang of LANGS) test.describe(`labs ${lang}`, () => {
  test('philosophy links: plot, filters, shuffle test and game', async ({ page }) => {
    await page.goto(blog(lang, 'projects/philosophy-links/'));
    const dots = page.locator('.dot');
    await expect(dots).toHaveCount(40);
    await dots.first().hover();
    await expect(page.locator('[data-say]')).toHaveText(/\d/);
    await page.locator('[data-wiki] button').nth(1).click();
    await expect(dots).toHaveCount(37);
    await page.locator('[data-groups] button').nth(2).click();
    await expect(dots).toHaveCount(8);
    await page.locator('[data-once]').click();
    await page.locator('[data-many]').click();
    await expect(page.locator('[data-verdict]')).toHaveText(/\d+\s?%/);
    await page.locator('[data-game] button').first().click();
    await expect(page.locator('[data-game] .right')).toHaveCount(1);
    await page.keyboard.press('Enter');
    await expect(page.locator('[data-game] button:disabled')).toHaveCount(0);
    await checkPage(page);
    await checkLanguages(page);
    await checkAxe(page);
  });

  test('prime spiral: turn, zoom and light up an arm', async ({ page }) => {
    await page.goto(blog(lang, 'projects/prime-spiral/'));
    const canvas = page.locator('canvas'), out = page.locator('[data-out]');
    const picture = async () => (await canvas.screenshot()).toString('base64');
    await expect(out).toHaveText(/783/);
    await page.locator('[data-spin]').click();
    let still = '';
    await expect.poll(async () => { const last = still; still = await picture(); return still === last; }, { message: 'stops turning' }).toBe(true);
    await canvas.focus();
    await page.keyboard.press('ArrowLeft');
    await expect.poll(async () => await picture() === still, { message: 'the arrow key turns it' }).toBe(false);
    const before = await out.innerText();
    await slide(page, '[data-arm]', 11);
    await expect(out).not.toHaveText(before);
    await page.locator('input[value=gold]').check();
    await expect(page.locator('[data-arms]')).toBeHidden();
    await slide(page, '[data-n]', 9000);
    await page.locator('[data-zoom="1.25"]').click();
    await checkPage(page);
    await checkLanguages(page);
    await checkAxe(page);
  });

  test('ray tracer: starts, refines, reacts to controls and pauses', async ({ page }) => {
    test.setTimeout(120_000);
    await page.goto(blog(lang, 'projects/ray-tracer/'));
    const out = page.locator('[data-out]'), go = page.locator('[data-go]');
    const passes = async () => Number((await out.innerText()).match(/^[\d,\s\u202f\u00a0]+/)?.[0].replace(/\D/g, '') || 0);
    await go.click();
    await expect.poll(passes, { timeout: 40_000 }).toBeGreaterThan(1);
    await page.locator('[data-scene=spheres]').click();
    await page.locator('[data-set=mat]').selectOption('gold');
    await expect(page.locator('[data-rough]')).toBeVisible();
    await slide(page, '[data-set=lens]', 0.2);
    await page.locator('[data-set=find]').selectOption('3');
    await page.locator('canvas').scrollIntoViewIfNeeded(); // it rests while out of view
    await expect.poll(passes, { timeout: 40_000 }).toBeGreaterThan(1);
    await go.click();
    const at = await out.innerText();
    await page.waitForTimeout(500);
    expect(await out.innerText(), 'pauses').toBe(at);
    await checkPage(page);
    await checkLanguages(page);
    await checkAxe(page);
  });

  test('TrueMapData: a measured surface turns, is cut and prints its code', async ({ page }) => {
    test.setTimeout(120_000);
    await page.goto(blog(lang, 'projects/notes/truemapdata/'));
    const lab = page.locator('[data-lab=heightmap]'), view = lab.locator('canvas').first();
    const picture = async () => (await view.screenshot()).toString('base64');
    await lab.locator('[data-go]').click();
    await expect(lab.locator('[data-sq]')).toHaveText(/\d/, { timeout: 40_000 });
    const sq = await lab.locator('[data-sq]').innerText(), before = await picture();
    await view.focus();
    await page.keyboard.press('ArrowLeft');
    await expect.poll(async () => await picture() === before, { message: 'the arrow key turns it' }).toBe(false);
    await lab.locator('[data-sample=vickers]').click();
    await expect(lab.locator('[data-sq]'), 'another surface, another roughness').not.toHaveText(sq, { timeout: 40_000 });
    await expect(lab.locator('[data-code]')).toContainText('TMD.load');
    expect(await overflow(page)).toEqual([]);
  });

  test('Dimension: the four Rust demos start and answer', async ({ page }) => {
    test.setTimeout(150_000);
    await page.goto(blog(lang, 'projects/notes/dimension/'));
    const lab = page.locator('[data-lab=dimension]'), out = lab.locator('[data-out]');
    await lab.locator('[data-go]').click();
    await expect(out).toHaveText(/\d/, { timeout: 40_000 });
    for (const demo of ['jelly', 'blocks', 'path', 'arm']) {
      await lab.locator(`[data-pick=${demo}]`).click();
      await expect(lab.locator(`[data-for=${demo}]`)).toBeVisible();
      await expect(lab.locator('[data-for]:visible'), 'only its own controls').toHaveCount(1);
      await expect(out).toHaveText(/\S/, { timeout: 20_000 });
    }
    expect(await overflow(page)).toEqual([]);
  });

  test('apartment: opens, a sofa can be moved, turned and put back, distances can be shown', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(blog(lang, 'posts/rhino-lidar-apartment-scan/'));
    const lab = page.locator('[data-lab=apartment]'), out = lab.locator('[data-out]'), canvas = lab.locator('canvas'), back = lab.locator('[data-back]');
    const picture = async () => (await canvas.screenshot()).toString('base64');
    await lab.locator('[data-go]').click();
    await expect(lab.locator('[data-live]')).toBeVisible();
    await expect(back).toBeDisabled();
    const first = await picture();
    await lab.locator('[data-piece]').selectOption({ index: 1 });
    await lab.locator('[data-turn]').click();
    await expect(back).toBeEnabled();
    await expect(out).toHaveText(/\d/);
    expect(await picture(), 'the furniture moved').not.toBe(first);
    await back.click();
    await expect(back).toBeDisabled();
    await lab.locator('[data-dims]').check();
    await expect(lab.locator('.solid-labels span:visible').first()).toHaveText(/\d/);
    await slide(page, '[data-lab=apartment] [data-cutwall]', 3.2);
    await lab.locator('[data-top]').click();
    await canvas.focus();
    await page.keyboard.press('n');
    await expect(lab.locator('[data-one]')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(lab.locator('[data-one]')).toBeHidden();
    expect(await overflow(page)).toEqual([]);
  });

  test('RetroArch: the emulator loads under the site policy and draws the game', async ({ page }) => {
    test.setTimeout(150_000);
    await page.goto(blog(lang, 'projects/notes/retroarch-web-games/'));
    const lab = page.locator('[data-lab=retroarch]'), screen = lab.locator('canvas');
    const picture = async () => (await screen.screenshot()).toString('base64');
    await lab.locator('[data-go]').click();
    await expect.poll(async () => { const one = await picture(); await page.waitForTimeout(400); return one === await picture(); }, { message: 'the screen moves', timeout: 90_000 }).toBe(false);
    expect(await overflow(page)).toEqual([]);
  });

  test('the six shaders compile, play one at a time and can be edited', async ({ page }) => {
    test.setTimeout(120_000);
    await page.goto(blog(lang, 'posts/shadertoy-six-shaders/'));
    const figures = page.locator('[data-shader]');
    await expect(figures).toHaveCount(6);
    for (const figure of await figures.all()) {
      const canvas = figure.locator('canvas'), say = figure.locator('[data-say]');
      const picture = async () => (await canvas.screenshot()).toString('base64');
      await canvas.scrollIntoViewIfNeeded();
      await page.waitForTimeout(250);
      const first = await picture();
      await expect(say, 'compiles').toBeEmpty();
      await figure.locator('[data-play]').click();
      const box = (await canvas.boundingBox())!;
      await page.mouse.move(box.x + box.width / 3, box.y + box.height / 3);
      await expect.poll(async () => await picture() === first, { message: 'moves', timeout: 15_000 }).toBe(false);
      const fixed = figure.locator('[data-version="1"]');
      if (await fixed.count()) { await fixed.click(); await expect(say).toBeEmpty(); }
    }
    await expect(page.locator('[data-play]', { hasText: 'Pause' })).toHaveCount(1);
    const editor = figures.first(), code = editor.locator('[data-code]'), source = await code.inputValue();
    await editor.locator('summary').click();
    await code.fill(source.replace('* 3.0;', '* oops;'));
    await editor.locator('[data-run]').click();
    await expect(editor.locator('[data-say]'), 'names the line').toHaveText(/\d+/);
    await code.fill(source.replace('* 3.0;', '* 9.0;'));
    await editor.locator('[data-run]').click();
    await expect(editor.locator('[data-say]')).toBeEmpty();
    expect(await overflow(page)).toEqual([]);
  });

  test('the small pens answer', async ({ page }) => {
    await page.goto(blog(lang, 'posts/codepen-demos-antoinebou13/'));
    const pen = (name: string) => page.locator(`[data-pen=${name}]`);
    const wave = pen('wave').locator('canvas'), picture = async () => (await wave.screenshot()).toString('base64');
    await wave.scrollIntoViewIfNeeded();
    const first = await picture();
    await expect.poll(async () => await picture() === first, { message: 'the wave moves' }).toBe(false);
    await pen('wave').locator('.pen-main').click();
    const [file] = await Promise.all([page.waitForEvent('download'), pen('board').locator('button').nth(1).click()]);
    expect(file.suggestedFilename()).toMatch(/\.png$/);
    await pen('countdown').locator('input').fill('1');
    await pen('countdown').locator('.pen-main').click();
    await expect(pen('countdown').locator('.pen-time')).toHaveText(/0:5\d/);
    await pen('terminal').locator('input').fill('<b>constructor');
    await page.keyboard.press('Enter');
    await expect(pen('terminal').locator('b'), 'typed text stays text').toHaveCount(0);
    const step = pen('steps').locator('.pen-main');
    for (let i = 0; i < 3; i++) await step.click();
    await expect(step).toBeDisabled();
    expect(await overflow(page)).toEqual([]);
  });
});
