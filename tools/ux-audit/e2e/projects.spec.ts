import { test, expect, LANGS, blog, checkPage, checkLanguages, checkAxe } from './site';

for (const lang of LANGS) test.describe(`projects ${lang}`, () => {
  test('list: search, groups and empty state', async ({ page }) => {
    await page.goto(blog(lang, 'projects/'));
    await checkPage(page);
    await checkLanguages(page);
    await checkAxe(page);
    const rows = page.locator('[data-find]:visible'), box = page.locator('#catalog-q'), status = page.locator('.catalog-status');
    const all = await rows.count();
    expect(all).toBeGreaterThan(55);
    await expect(status).toContainText(String(all));
    // Accents and case do not matter.
    await box.fill('RÚST');
    const rust = await rows.count();
    expect(rust).toBeGreaterThan(0);
    expect(rust).toBeLessThan(all);
    await expect(status).toContainText(String(rust));
    await box.fill('zzzz nothing');
    await expect(rows).toHaveCount(0);
    await expect(status).toHaveText((await status.getAttribute('data-none'))!);
    await box.fill('');
    const group = page.locator('.catalog-buttons button').nth(1);
    await group.click();
    await expect(group).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('.catalog-group[data-group]:visible')).toHaveCount(1);
    await page.locator('.catalog-buttons button').first().click();
    await expect(rows).toHaveCount(all);
    await page.goto(`${blog(lang, 'projects/')}?q=uml`);
    await expect(box).toHaveValue('uml');
    expect(await rows.count()).toBeLessThan(all);
  });

  test('list: no long list of demos, and the Demo link of each card lands on one', async ({ page, request }) => {
    await page.goto(blog(lang, 'projects/'));
    await expect(page.locator('.catalog-tries')).toHaveCount(0);
    const links = await page.locator('.card-links a[href*="#"]').evaluateAll(els => els.map(e => (e as HTMLAnchorElement).href));
    expect(links.length).toBe(await page.locator('[data-kinds~=demo]').count());
    expect(new Set(links).size).toBe(links.length);
    for (const link of links) expect.soft(await (await request.get(link)).text(), link).toMatch(new RegExp(`id="?${link.split('#')[1]}["\\s>]`));
    await page.locator('[data-kind]').selectOption('demo');
    expect(await page.locator('[data-find]:visible').count()).toBeGreaterThan(15);
  });

  test('list: sorting, showing one kind and the row layout', async ({ page }) => {
    await page.goto(blog(lang, 'projects/'));
    const rows = page.locator('[data-find]:visible'), all = await rows.count();
    await page.locator('[data-kind]').selectOption('fork');
    const forks = await rows.count();
    expect(forks).toBeGreaterThan(0);
    expect(forks).toBeLessThan(all);
    await page.locator('[data-kind]').selectOption('');
    await page.locator('[data-sort]').selectOption('stars');
    const stars = await page.locator('.cards').first().locator('li').evaluateAll(els => els.map(e => Number((e as HTMLElement).dataset.stars)));
    expect(stars).toEqual([...stars].sort((a, b) => b - a));
    await page.locator('[data-view=rows]').click();
    await expect(page.locator('.card-pic:visible')).toHaveCount(0);
    await expect(rows).toHaveCount(all);
  });

  test('globe: every project is on it, it turns, follows the search and its tiles lead to the pages', async ({ page }) => {
    await page.goto(blog(lang, 'projects/'));
    const tiles = page.locator('.globe-stage a'), stage = page.locator('.globe-stage');
    await expect(tiles).toHaveCount(await page.locator('[data-find]').count());
    const at = () => tiles.first().evaluate(a => a.parentElement!.style.transform);
    const name = page.locator('.globe-name');
    await expect(name).not.toBeEmpty();
    await stage.scrollIntoViewIfNeeded();
    const before = await at(), box = (await stage.boundingBox())!, y = Math.min(box.y + box.height / 2, page.viewportSize()!.height - 40);
    await page.mouse.move(box.x + box.width * .3, y);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width * .7, y, { steps: 8 });
    await page.mouse.up();
    expect(page.url(), 'dragging does not follow a link').toContain('/projects/');
    await expect.poll(at).not.toBe(before);
    await page.locator('#catalog-q').fill('marketwatch');
    await expect(name).toHaveText('marketwatch');
    await page.locator('.globe-stage .near a').focus();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/notes\/marketwatch\/$/);
  });

  // Four different kinds of project: a server, a contribution to someone else's library, a sensor, games.
  for (const slug of ['uml-mcp', 'ipc-toolkit', 'hass-renpho', 'flashgames']) test(`project page ${slug}`, async ({ page, request }) => {
    test.setTimeout(60_000);
    await page.goto(blog(lang, `projects/notes/${slug}/`));
    // Steps are uncovered while scrolling, never faded: half-faded text cannot be read.
    expect(await page.locator('.seq-steps li').evaluateAll(all => all.filter(s => getComputedStyle(s).opacity !== '1').length)).toBe(0);
    await checkPage(page);
    await checkLanguages(page);
    await checkAxe(page);
    await expect(page.locator('.proj-btn')).toHaveAttribute('href', /^https:\/\/github\.com\//);
    // Facts: state, age, commits, people, and languages that add up to about 100 %.
    await expect(page.locator('.proj-card')).toContainText(/\d/);
    // Diagrams are drawings in the page, visible without opening anything.
    expect(await page.locator('details .uml, details .seq').count()).toBe(0);
    for (const drawing of await page.locator('.uml svg').all()) expect((await drawing.boundingBox())!.width).toBeGreaterThan(200);
    expect(await page.locator('.seq .seq-steps li').count()).toBeGreaterThan(4);
    // The film, its poster and its captions exist, and nothing but the poster loads before play.
    const film = page.locator('.proj-video video');
    if (await film.count()) {
      await expect(film).toHaveAttribute('preload', 'none');
      for (const [selector, attribute] of [['.proj-video video', 'poster'], ['.proj-video source', 'src'], ['.proj-video track', 'src']]) {
        const url = await page.locator(selector).getAttribute(attribute);
        expect((await request.head(url!)).status(), url!).toBe(200);
      }
    }
    // The page stays available as Markdown.
    const notes = await page.locator('.proj-links a[type="text/markdown"]').getAttribute('href');
    expect(await (await request.get(notes!)).text()).toMatch(/^# /);
  });

  test('private projects: explained with diagrams, without a link to code', async ({ page }) => {
    await page.goto(blog(lang, 'projects/'));
    const links = page.locator('section[aria-labelledby="private"] a');
    const paths = await links.evaluateAll(all => all.map(a => (a as HTMLAnchorElement).pathname));
    expect(paths).toHaveLength(5);
    for (const path of paths) {
      await page.goto(path);
      await checkPage(page);
      const main = page.locator('article.proj');
      await expect(main.locator('h1')).toBeVisible();
      for (const drawing of await main.locator('.uml svg').all()) expect((await drawing.boundingBox())!.width).toBeGreaterThan(200);
      expect(await main.locator('.uml svg').count()).toBeGreaterThan(0);
      await expect(main.locator('a[href*="github.com"]')).toHaveCount(0);
    }
    await checkAxe(page);
  });

  test('code walkthrough: choosing a note lights its lines', async ({ page }) => {
    await page.goto(blog(lang, 'projects/notes/marketwatch/'));
    const walk = page.locator('[data-walk]').first(), notes = walk.locator('.walk-notes li');
    for (const i of [2, 0]) {
      const note = notes.nth(i), from = Number(await note.getAttribute('data-from')), to = Number(await note.getAttribute('data-to'));
      await note.locator('button').click();
      await expect(note).toHaveClass(/on/);
      expect(await walk.locator('code > span').evaluateAll(lines => lines.map((l, k) => l.classList.contains('on') ? k + 1 : 0).filter(Boolean)))
        .toEqual(Array.from({ length: to - from + 1 }, (_, k) => from + k));
    }
  });

  test('contents list follows the reader', async ({ page }) => {
    test.skip(page.viewportSize()!.width < 1100, 'the list is beside the text on wide screens only');
    await page.goto(blog(lang, 'projects/notes/marketwatch/'));
    const links = page.locator('.proj-toc a');
    await links.nth(3).click();
    await expect(links.nth(3)).toHaveAttribute('aria-current', 'true');
  });

  test('commands can be copied', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto(blog(lang, 'projects/notes/marketwatch/'));
    const copy = page.locator('.proj .repo-copy').first(), label = await copy.innerText();
    await copy.click();
    await expect(copy).not.toHaveText(label);
    expect((await page.evaluate(() => navigator.clipboard.readText())).length).toBeGreaterThan(5);
  });
});
