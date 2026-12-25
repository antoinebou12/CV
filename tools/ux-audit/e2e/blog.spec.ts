import { test, expect, LANGS, blog, checkPage, checkLanguages, checkAxe, checkKeyboard, isDark } from './site';

for (const lang of LANGS) test.describe(`blog ${lang}`, () => {
  for (const path of ['', 'posts/', 'recipes/', 'search/', 'tags/', 'tags/conference/', 'posts/uml-mcp/', 'recipes/champignon/']) test(`page /${path}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(blog(lang, path));
    await expect(page.locator('html')).toHaveAttribute('lang', new RegExp(`^${lang}`));
    await checkPage(page);
    await checkLanguages(page);
    await checkAxe(page);
    // One booking link per page, in the footer.
    await expect(page.locator('a[href*="cal.com"]')).toHaveCount(1);
  });

  test('keyboard: skip link and visible focus', async ({ page }) => {
    await page.goto(blog(lang));
    await checkKeyboard(page, '#main-content');
  });

  test('dark theme is switched on, remembered and readable', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(blog(lang));
    await page.locator('.btn-dark').click();
    expect(await isDark(page)).toBe(true);
    for (const path of ['', 'projects/', 'posts/uml-mcp/', 'projects/notes/chitui/']) {
      await page.goto(blog(lang, path));
      expect(await isDark(page)).toBe(true);
      await checkAxe(page);
    }
  });

  test('phone menu opens, blocks the page behind it and closes with Escape', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(blog(lang));
    const menu = page.locator('.btn-menu');
    await menu.click();
    await expect(menu).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('main')).toHaveAttribute('inert', '');
    await page.keyboard.press('Escape');
    await expect(menu).toHaveAttribute('aria-expanded', 'false');
    await expect(menu).toBeFocused();
    await menu.click();
    await page.locator('.site-nav-main a').first().click();
    await expect(page).toHaveURL(new RegExp(`${blog(lang, 'posts/')}$`));
  });

  test('language switch keeps the same page', async ({ page }) => {
    await page.goto(blog(lang, 'posts/uml-mcp/'));
    if (page.viewportSize()!.width < 1024) await page.locator('.btn-menu').click();
    await page.locator('.site-lang-switch a').click();
    await expect(page).toHaveURL(new RegExp(`${blog(lang === 'en' ? 'fr' : 'en', 'posts/uml-mcp/')}$`));
  });

  test('article list: topics lead to their section, no article twice', async ({ page }) => {
    await page.goto(blog(lang, 'posts/'));
    const rows = await page.locator('.post-rows h3 a').evaluateAll(links => links.map(a => a.getAttribute('href')));
    expect(rows.length).toBeGreaterThan(30);
    expect(new Set(rows).size).toBe(rows.length);
    for (const topic of await page.locator('.post-topics a').all()) await expect(page.locator((await topic.getAttribute('href'))!)).toBeVisible();
  });

  test('search finds pages and says when nothing matches', async ({ page }) => {
    await page.goto(blog(lang, 'search/'));
    const input = page.locator('#site-search-input'), results = page.locator('#site-search-results a');
    await input.fill('Rust');
    await expect(results.first()).toBeVisible();
    await input.fill('zzzznonexistent987654321');
    await expect(results).toHaveCount(0);
    await expect(page.locator('#site-search-status')).not.toBeEmpty();
    await input.fill('Rust');
    await results.first().click();
    await expect(page.locator('h1')).toBeVisible();
  });

  test('article: audio, transcript, contents, image preview and structured data', async ({ page, request }) => {
    await page.goto(blog(lang, 'posts/marketwatch-python-trading/'));
    const player = page.locator('.podcast-player'), audio = player.locator('audio');
    await player.locator(':scope > summary').click();
    await expect(audio).toBeVisible();
    expect((await request.head((await audio.getAttribute('src'))!)).status()).toBe(200);
    // The browser can read the file: its length becomes known.
    await audio.evaluate((a: HTMLAudioElement) => { a.preload = 'metadata'; a.load(); });
    await expect.poll(() => audio.evaluate((a: HTMLAudioElement) => a.duration || 0)).toBeGreaterThan(30);
    await player.locator('[data-podcast-speed]').click();
    expect(await audio.evaluate((a: HTMLAudioElement) => a.playbackRate)).toBe(1.25);
    await player.locator('.podcast-player__transcript summary').click();
    await expect(player.locator('.podcast-player__transcript p').first()).toBeVisible();

    if (page.viewportSize()!.width >= 1100) {
      await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
      await expect(page.locator('.article-toc-rail a').last()).toHaveAttribute('aria-current', 'true');
    } else {
      const contents = page.locator('[data-article-toc]');
      await expect(contents).not.toHaveAttribute('open', '');
      await contents.locator('summary').click();
      await expect(contents.locator('a').first()).toBeVisible();
    }
    const picture = page.locator('.article-media-open').first();
    await picture.click();
    await expect(page.locator('dialog[open] img')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(picture).toBeFocused();

    const data = (await page.locator('script[type="application/ld+json"]').allTextContents()).map(d => JSON.parse(d)['@type']);
    expect(data).toContain('BreadcrumbList');
    expect(data.join()).toMatch(/BlogPosting|TechArticle/);
  });

  test('article diagrams are drawn, named and fit the page', async ({ page }) => {
    for (const slug of ['serilog-sentrysdk-structured-errors', 'livechat-platform-notes']) {
      await page.goto(blog(lang, `posts/${slug}/`));
      await checkPage(page);
      const figures = page.locator('.single-post-content :is(.uml, .seq)');
      expect(await figures.count()).toBeGreaterThan(0);
      for (const figure of await figures.all()) {
        await figure.scrollIntoViewIfNeeded();
        const box = (await figure.boundingBox())!;
        expect(box.width).toBeLessThanOrEqual(page.viewportSize()!.width);
        expect(box.height).toBeGreaterThan(80);
        await expect(figure.locator('figcaption, .seq-title').first()).not.toBeEmpty();
      }
    }
  });

  test('tables sort by column', async ({ page }) => {
    test.skip(page.viewportSize()!.width < 700, 'on phones each row becomes a card and the header row is hidden');
    await page.goto(blog(lang, 'posts/mistubavideo-rendered-video/'));
    const header = page.locator('table.is-dynamic th').first();
    for (const order of ['ascending', 'descending', 'none']) { await header.locator('button').click(); await expect(header).toHaveAttribute('aria-sort', order); }
  });

  test('live demos open in a new tab', async ({ page }) => {
    await page.goto(blog(lang, 'posts/dimension-rust-math-rendering/'));
    const links = page.locator('.demo-links a');
    expect(await links.count()).toBeGreaterThan(0);
    for (const link of await links.all()) {
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', /noopener/);
      await expect(link).toHaveAttribute('href', /^https:/);
    }
  });
});

test('unknown address: the error page leads home', async ({ page, request }) => {
  expect((await request.get(blog('en', 'no-such-page/'))).status()).toBe(404);
  await page.goto(blog('en', '404.html'));
  await expect(page.locator('h1')).toBeVisible();
  expect(await page.locator('main a[href]').count()).toBeGreaterThan(0);
});

test('Markdown versions, feed and agent files', async ({ request }) => {
  for (const path of ['posts/uml-mcp/index.md', 'projects/notes/uml-mcp/index.md', 'projects/index.md', 'fr/posts/uml-mcp/index.md', 'agent/home.md'])
    expect.soft(await (await request.get(blog('en', path))).text(), path).toMatch(/^# /);
  expect(await (await request.get(blog('en', 'index.xml'))).text()).toContain('<rss');
  expect(await (await request.get(blog('en', 'llms.txt'))).text()).toContain('resume.md');
});

test('the top bar lines up on every kind of page', async ({ page }) => {
  for (const width of [390, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    const starts = [];
    for (const path of ['posts/', 'posts/uml-mcp/', 'projects/notes/uml-mcp/']) {
      await page.goto(blog('en', path));
      starts.push(Math.round((await page.locator('.site-brand').boundingBox())!.x));
    }
    expect(new Set(starts).size, `site name starts at ${starts} on a ${width} px screen`).toBe(1);
    expect(starts[0]).toBeGreaterThan(10);
  }
});

test('table headings keep their words whole, and small tables stay tables on a phone', async ({ page }) => {
  await page.goto(blog('en', 'posts/uml-mcp/'));
  const broken = await page.locator('.single-post-content th').evaluateAll(cells => cells.filter(cell => {
    const text = document.createTreeWalker(cell, NodeFilter.SHOW_TEXT).nextNode() as Text | null;
    if (!text) return false;
    return [...text.data.matchAll(/\S+/g)].some(word => {
      const range = document.createRange();
      range.setStart(text, word.index!); range.setEnd(text, word.index! + word[0].length);
      return range.getClientRects().length > 1;
    });
  }).map(cell => cell.textContent));
  expect(broken).toEqual([]);

  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto(blog('fr', 'projects/notes/film-suggestions/'));
  const tables = page.locator('.post-table-scroll.is-short');
  await expect(tables).toHaveCount(2);
  await expect(tables.first().locator('thead')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('each arrow of a sequence figure starts under its own actor, in an article and on a project page', async ({ page }) => {
  for (const path of ['posts/marketwatch-python-trading/', 'projects/notes/marketwatch/']) {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(blog('en', path));
    const off = await page.locator('.seq').first().evaluate(figure => {
      const box = figure.querySelector('.seq-steps')!.getBoundingClientRect(), n = figure.querySelectorAll('.seq-actors span').length;
      return [...figure.querySelectorAll<HTMLElement>('.seq-steps > :is(.right, .left)')].map(step => {
        const at = Number(getComputedStyle(step).getPropertyValue('--at'));
        return Math.abs(step.getBoundingClientRect().left - box.left - (at - .5) * box.width / n);
      });
    });
    expect(off.length, path).toBeGreaterThan(3);
    expect(Math.max(...off), path).toBeLessThan(3);
  }
});
