import { test, expect, LANGS, cv, checkPage, checkLanguages, checkAxe, checkKeyboard, isDark, overflow } from './site';

for (const lang of LANGS) test.describe(`CV ${lang}`, () => {
  test.beforeEach(async ({ page }) => { await page.goto(cv(lang)); });

  test('page structure, languages and small screens', async ({ page }) => {
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await checkPage(page);
    await checkLanguages(page);
    await page.setViewportSize({ width: 320, height: 700 });
    expect(await overflow(page)).toEqual([]);
    const data = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(data.map(d => JSON.stringify(JSON.parse(d))).join()).toContain('"Person"');
  });

  test('keyboard: skip link and visible focus', async ({ page }) => { await checkKeyboard(page, '#main'); });

  for (const theme of ['light', 'dark'] as const) test(`accessibility rules, ${theme}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' });
    await page.reload();
    expect(await isDark(page)).toBe(theme === 'dark');
    await page.evaluate(() => document.querySelectorAll('details').forEach(d => { d.open = true; }));
    await checkAxe(page);
  });

  test('theme is switched and remembered', async ({ page }) => {
    const button = page.locator('.cv-theme-toggle');
    await button.click();
    expect(await isDark(page)).toBe(true);
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    await page.reload();
    expect(await isDark(page)).toBe(true);
    await button.click();
    expect(await isDark(page)).toBe(false);
  });

  test('background motion can be paused and follows the reduced-motion setting', async ({ page }) => {
    const html = page.locator('html');
    await expect(html).toHaveAttribute('data-motion', 'running');
    await page.locator('.cv-motion-toggle').click();
    await expect(html).toHaveAttribute('data-motion', 'paused');
    await page.evaluate(() => localStorage.clear());
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.reload();
    await expect(html).toHaveAttribute('data-motion', 'paused');
  });

  test('jobs open, close and answer to a direct link', async ({ page }) => {
    const jobs = page.locator('.job');
    expect(await jobs.count()).toBeGreaterThan(8);
    await expect(jobs.first().locator('.job-body')).toBeVisible();
    const second = jobs.nth(1);
    await second.locator('summary').click();
    await expect(second.locator('.job-list li').first()).toBeVisible();
    await second.locator('summary').press('Enter');
    await expect(second.locator('.job-body')).toBeHidden();
    const id = await jobs.nth(3).getAttribute('id');
    await page.goto(`${cv(lang)}#${id}`);
    await expect(page.locator(`#${id} .job-body`)).toBeVisible();
  });

  test('jobs, teaching and student clubs are separate, and the years follow the scroll', async ({ page }) => {
    const groups = page.locator('#work .group');
    await expect(groups).toHaveCount(3);
    await expect(groups.nth(1).locator('.job')).toHaveCount(2);
    await expect(groups.nth(1).locator('#job-ets')).toHaveCount(1);
    await expect(groups.nth(2).locator('#job-algoets')).toHaveCount(1);
    await expect(page.locator('main')).not.toContainText(/ZK Hack|Texture\s?Wear/i);
    test.skip(page.viewportSize()!.width <= 1000, 'a phone has no room for the list of years beside the jobs');
    await page.locator('.years a[href="#job-intact"]').click();
    await expect(page.locator('#job-intact .job-body')).toBeVisible();
    await expect(page.locator('.years a[aria-current]')).toHaveCount(1);
  });

  test('scrolling turns the wheel of projects, one at a time', async ({ page }) => {
    await page.waitForFunction(() => 'ScrollTrigger' in window);
    const cards = page.locator('.project'), names = page.locator('.reel-index button'), n = await cards.count();
    const to = (part: number) => page.evaluate(x => { const r = document.querySelector<HTMLElement>('.reel')!; scrollTo({ top: r.offsetTop + (r.offsetHeight - innerHeight) * x, behavior: 'instant' }); }, part);
    for (const [part, i] of [[0, 0], [.5, Math.floor(n / 2)], [1, n - 1], [0, 0]]) {
      await to(part);
      if (part !== .5) await expect(cards.nth(i)).toHaveClass(/\bon\b/);
      await expect(page.locator('.project.on')).toHaveCount(1);
      await expect(page.locator('.project.on h3 a')).toBeInViewport();
    }
    // The names under the wheel, and the keyboard, reach every project.
    await names.nth(3).click();
    await expect(cards.nth(3)).toHaveClass(/\bon\b/);
    await expect(names.nth(3)).toHaveAttribute('aria-pressed', 'true');
    await expect(cards.nth(3).locator('h3 a')).toBeInViewport();
    const value = await cards.nth(1).locator('.value').getAttribute('data-end');
    await names.nth(1).click();
    await expect(cards.nth(1)).toHaveClass(/\bon\b/);
    await expect(cards.nth(1).locator('.value')).toHaveText(value!);
  });

  test('projects are a plain grid when motion is reduced', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.reload();
    for (const about of await page.locator('.project .about').all()) await expect(about).toBeVisible();
    await expect(page.locator('.reel-index')).toBeHidden();
    expect(await page.evaluate(() => 'gsap' in window)).toBe(false);
  });

  test('each skill shows where it was used', async ({ page }) => {
    const where = async (name: string) => {
      await page.locator('.pill').filter({ hasText: new RegExp(`^${name}$`) }).click();
      await expect(page.locator('.used h3')).toHaveText(name);
      return page.locator('.used a[href^="#job-"]').evaluateAll(a => a.map(x => x.getAttribute('href')));
    };
    expect(await where('JUnit')).toEqual(['#job-imc2']);
    expect(await where('Playwright')).toEqual(['#job-imc2']);
    expect(await where('Sentry')).toEqual(['#job-ionodes']);
    expect(await where('SnapLogic')).toEqual(['#job-la-caisse']);
    expect((await where('Python')).length).toBeGreaterThan(2);
    // Following a job from there opens it.
    await page.locator('.used a[href="#job-algolux"]').click();
    await expect(page.locator('#job-algolux .job-body')).toBeVisible();
  });

  test('competences and education come before publications, projects and the recommendation', async ({ page }) => {
    const order = await page.locator('main section[id]').evaluateAll(all => all.map(s => s.id));
    expect(order).toEqual(['work', 'skills', 'education', 'certifications', 'events', 'publications', 'projects', 'recommendation', 'contact']);
  });

  test('the email address in Contact stays on one line', async ({ page }) => {
    const mail = page.locator('#mail');
    await expect(mail).toHaveText('antoine@antoineboucher.info');
    const widths = page.viewportSize()!.width < 640 ? [360, 390, 414] : [700, 861, 1000, 1001, 1024, 1280, 1600];
    for (const width of widths) {
      await page.setViewportSize({ width, height: 850 });
      const lines = await mail.evaluate(a => { const r = document.createRange(); r.selectNodeContents(a); return new Set([...r.getClientRects()].map(b => Math.round(b.top))).size; });
      expect(lines, `${width} px`).toBe(1);
    }
  });

  test('both degrees have their own timeline', async ({ page }) => {
    const degrees = page.locator('#education .group');
    await expect(degrees).toHaveCount(2);
    for (const i of [0, 1]) expect(await degrees.nth(i).locator('.path > li').count()).toBeGreaterThan(4);
    await expect(degrees.nth(1)).toContainText('AlgoÉTS');
  });

  test('rubbing the first panel wears it', async ({ page }) => {
    const ink = () => page.evaluate(() => { const c = document.querySelector<HTMLCanvasElement>('#wear')!; const d = c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) n++; return n; });
    await expect.poll(ink).toBeGreaterThan(0);
    const before = await ink(), box = (await page.locator('.hero').boundingBox())!;
    await page.mouse.move(box.x + 40, box.y + 60);
    await page.mouse.move(box.x + 420, box.y + 300, { steps: 12 });
    expect(await ink()).toBeGreaterThan(before);
  });

  test('one booking link, a résumé to download, and links that exist', async ({ page, request }) => {
    const booking = page.locator('a[href*="cal.com"]');
    await expect(booking).toHaveCount(1);
    await expect(booking).toHaveAttribute('href', 'https://cal.com/antoine-boucher-dev/30min');
    const own = await page.locator('a[href]').evaluateAll(links => [...new Set(links.map(a => (a as HTMLAnchorElement).href.split('#')[0]).filter(h => h.startsWith(location.origin)))]);
    expect(own.some(h => h.endsWith(`cv-${lang}/resume.pdf`))).toBe(true);
    for (const url of own) expect.soft((await request.head(url)).status(), url).toBe(200);
  });

  test('the talk plays in the page only after a click', async ({ page }) => {
    await expect(page.locator('iframe')).toHaveCount(0);
    await page.locator('.play-video').first().click();
    await expect(page.locator('.is-playing iframe')).toHaveAttribute('src', /youtube-nocookie\.com/);
  });
});

test('French page has everything the English page has', async ({ page, request }) => {
  const read = async (lang: 'en' | 'fr') => {
    await page.goto(cv(lang));
    const share = new URL((await page.locator('meta[property="og:image"]').getAttribute('content'))!).pathname.replace(/^\/CV\//, '/');
    expect((await request.head(share)).status(), 'share picture').toBe(200);
    return page.evaluate(() => ({
      blank: [...document.querySelectorAll('main :is(h1, h2, h3, h4, p, li, summary, a, button)')].filter(e => !e.textContent!.trim() && !e.querySelector('img, svg') && !e.getAttribute('aria-label')).map(e => e.outerHTML.slice(0, 120)),
      counts: Object.fromEntries(['.job', '.job-body li', '.project', '.domain', '.pill', '.path li', 'main img', 'main a'].map(s => [s, document.querySelectorAll(s).length])),
      credentials: [...document.querySelectorAll('a[href*="credly.com"]')].map(a => a.getAttribute('href')).sort(),
    }));
  };
  const en = await read('en');
  expect(en.blank).toEqual([]);
  expect(await read('fr')).toEqual(en);
});

test('everything can be read without JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  await page.goto(cv('en'));
  await expect(page.locator('h1')).toBeVisible();
  await page.locator('.job summary').nth(1).click();
  await expect(page.locator('.job-body').nth(1)).toBeVisible();
  for (const group of await page.locator('.domain').all()) await expect(group).toBeVisible();
  for (const about of await page.locator('.project .about').all()) await expect(about).toBeVisible();
  await expect(page.locator('.copy')).toBeHidden();
  await context.close();
});
