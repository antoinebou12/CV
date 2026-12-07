/* Run with CODEX_NODE_MODULES pointing to the Playwright runtime, if needed. */
const assert = require('node:assert/strict');
const { createRequire } = require('node:module');
const { resolve } = require('node:path');
const { mkdirSync } = require('node:fs');
const { chromium } = process.env.CODEX_NODE_MODULES
  ? createRequire(resolve(process.env.CODEX_NODE_MODULES, 'package.json'))('playwright')
  : require('playwright');
// The catalogue lists the account inventory plus organisation repositories with hand-written notes.
const inventory = [...require('../../hugo/data/github_inventory.json').repositories, ...(require('../../hugo/data/project_org_repositories.json').repositories || [])];
const types = require('../../hugo/data/repository_styles.json');
const base = process.env.HUGO_PREVIEW || 'http://localhost:1313/blog';
const out = resolve('tmp/project-catalog-check');

(async () => {
  mkdirSync(out, { recursive: true });
  const browser = await chromium.launch({ headless: true, channel: 'chrome' });
  let states = 0;
  try {
    for (const lang of ['en', 'fr']) for (const theme of ['light', 'dark']) for (const width of [390, 768, 1440]) {
      const context = await browser.newContext({ viewport: { width, height: 960 }, colorScheme: theme, reducedMotion: 'reduce' });
      await context.addInitScript(t => { localStorage.setItem('dark', String(t === 'dark')); localStorage.setItem('cv-theme', t); }, theme);
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      const response = await page.goto(`${base}/${lang === 'fr' ? 'fr/' : ''}projects/`, { waitUntil: 'domcontentloaded' });
      assert.equal(response.status(), 200);
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await page.locator('.repo-reading').count(), 0);
      assert.equal(await page.locator('h1').count(), 1);
      assert.equal(await page.locator('#project-particles').count(), 1);
      assert.equal(await page.locator('#project-particles canvas').count(), 0, 'Reduced motion must skip the particle canvas');
      assert.equal(await page.locator('.repo-kind--fork').count(), inventory.filter(r => r.fork).length);
      const visible = () => page.locator('.repo-directory-card:visible').count();
      assert.equal(await visible(), inventory.length);
      assert.equal(await page.locator('.repo-directory-card').count(), inventory.length, 'Repositories must not be duplicated across types');
      assert.deepEqual((await page.locator('[data-project-type] > summary h2').allTextContents()).map(t => t.replace(/\s*\d+\s*$/, '').trim()), types.styles.map(t => t.label[lang === 'fr' ? 1 : 0]));
      assert.equal(await page.evaluate(mapping => [...document.querySelectorAll('.repo-directory-card')].every(card => card.closest('[data-project-type]').dataset.projectType === mapping[card.dataset.name][0]), types.repositories), true);
      assert.equal(await page.locator('[data-name="FlashGames"] .repo-technology-badge').textContent(), 'Flash');
      assert.equal(await page.locator('[data-project-type="teaching"] [data-name="TCH099"]').count(), 1);
      assert.equal(await page.locator('.repo-source svg').count(), inventory.length);
      await page.locator('[data-repo-style="teaching"]').click();
      // Filters include secondary types, so every repository tagged "teaching" shows; the teaching group leads.
      assert.equal(await visible(), inventory.filter(r => (types.repositories[r.name] || []).includes('teaching')).length);
      assert.equal(await page.locator('[data-repo-groups] > .repo-directory-group:not([hidden])').first().getAttribute('data-project-type'), 'teaching');
      assert.equal(await page.locator('[data-project-type="teaching"] [data-name="TCH099"]').isVisible(), true);
      await page.locator('[data-repo-reset]').click();
      const actionSizes = await page.locator('[data-name="Artemis-Switch"] .repo-card-actions a').evaluateAll(links => links.map(a => ({height:a.getBoundingClientRect().height,top:a.getBoundingClientRect().top})));
      assert.equal(actionSizes.length, 2);
      assert.ok(actionSizes.every(s => s.height >= 44));
      assert.ok(Math.abs(actionSizes[0].height - actionSizes[1].height) <= 1, 'Card actions must have equal heights');
      assert.ok(Math.abs(actionSizes[0].top - actionSizes[1].top) <= 1, 'Card actions must align');
      assert.ok(await page.locator('[data-name="Artemis-Switch"] .repo-card-actions').evaluate(el => parseFloat(getComputedStyle(el).marginBottom) >= 24));
      assert.ok(await page.locator('[data-name="Artemis-Switch"] .repo-card-posts').evaluate(el => {
        const style = getComputedStyle(el);
        return parseFloat(style.paddingTop) >= 20 && parseFloat(style.marginBottom) >= 24;
      }));
      assert.ok(await page.locator('[data-repo-search]').evaluate(el => el.getBoundingClientRect().height >= 44));
      assert.ok(await page.locator('[data-repo-origin]').first().evaluate((el, compact) => el.getBoundingClientRect().height >= (compact ? 36 : 44), width >= 760));
      assert.equal(await page.locator('.repo-directory-card').first().evaluate((el, mobile) => {
        const style = getComputedStyle(el);
        return style.borderRadius === '5px' && parseFloat(style.paddingLeft) === (mobile ? 20 : 28);
      }, width <= 600), true);
      if (width === 1440) assert.ok(await page.locator('.repo-finder').evaluate(el => el.getBoundingClientRect().height <= 360), 'Desktop finder should stay compact');
      if (width === 1440 && lang === 'en') {
        await page.locator('[data-name="Artemis-Switch"]').screenshot({path:resolve(out, `github-card-${theme}.png`)});
      }
      for (const origin of ['fork', 'original']) {
        await page.locator(`[data-repo-origin="${origin}"]`).click();
        assert.equal(await visible(), inventory.filter(r => origin === 'fork' ? r.fork : !r.fork).length);
        assert.equal(await page.locator(`[data-repo-origin="${origin}"]`).getAttribute('aria-pressed'), 'true');
      }
      await page.locator('[data-repo-origin="fork"]').click();
      await page.locator('[data-repo-search]').fill('nova-backtest');
      assert.equal(await visible(), 1);
      // Cascade: an option with no match under the current search leaves the row.
      assert.equal(await page.locator('[data-repo-origin="original"]').isHidden(), true, 'Options without matches are hidden');
      await page.locator('[data-repo-search]').fill('zz-no-such-project');
      assert.equal(await visible(), 0);
      assert.equal(await page.locator('[data-repo-empty]').isVisible(), true);
      await page.locator('[data-repo-reset]').click();
      assert.equal(await visible(), inventory.length);
      assert.equal(await page.locator('[data-repo-origin=""]').getAttribute('aria-pressed'), 'true');
      // Teaching has no forks: choosing Forks afterwards resets the type instead of emptying the page.
      await page.locator('[data-repo-style="teaching"]').click();
      await page.locator('[data-repo-origin="fork"]').click();
      assert.equal(await page.locator('[data-repo-style=""]').getAttribute('aria-pressed'), 'true', 'A type the origin no longer allows falls back to All');
      assert.equal(await visible(), inventory.filter(r => r.fork).length);
      await page.locator('[data-repo-style]:not([data-repo-style=""]):visible').first().click();
      await page.locator('[data-repo-domain]:not([data-repo-domain=""]):visible').first().click();
      assert.equal(await page.evaluate(() => {
        const pick = k => document.querySelector(`[data-repo-${k}][aria-pressed="true"]`).dataset[`repo${k[0].toUpperCase()}${k.slice(1)}`];
        const [origin, style, domain] = ['origin', 'style', 'domain'].map(pick);
        const has = (list, v) => !v || list.split(' ').includes(v);
        return [...document.querySelectorAll('.repo-directory-card')].every(c => c.hidden === !((!origin || c.dataset.origin === origin) && has(c.dataset.styles, style) && has(c.dataset.domains, domain)));
      }), true, 'Cards match every active facet');
      assert.equal(await page.evaluate(() => [...document.querySelectorAll('[data-facet] button:not([hidden])')].every(b => b.dataset.repoOrigin === '' || b.dataset.repoStyle === '' || b.dataset.repoDomain === '' || Number(b.querySelector('[data-facet-count]').textContent) > 0)), true, 'Every option on show has at least one match');
      assert.equal(await page.evaluate(() => [...document.querySelectorAll('.repo-directory-group:not([hidden])')].every(g => Number(g.querySelector('.repo-group-count').textContent) === g.querySelectorAll('.repo-directory-card:not([hidden])').length)), true, 'Group counts follow the filters');
      assert.equal(Number(await page.locator('[data-repo-count]').textContent()), await visible(), 'The global result count reports matching cards');
      await page.locator('[data-repo-reset]').click();
      await page.locator('[data-repo-sort]').selectOption('name');
      assert.equal(await page.evaluate(() => [...document.querySelectorAll('.repo-directory-grid')].every(g => [...g.children].every((c,i,all) => !i || all[i-1].dataset.name.localeCompare(c.dataset.name) <= 0))), true);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true, `${lang}/${theme}/${width}: overflow`);
      assert.equal(await page.locator('html').evaluate(e => e.classList.contains('dark')), theme === 'dark');
      await page.evaluate(() => scrollTo(0, 0));
      await page.screenshot({ path: resolve(out, `${lang}-${theme}-${width}.png`) });
      assert.deepEqual(errors, []);
      await context.close();
      states++;
    }
    console.log(`Passed ${states} catalog states: EN/FR, light/dark, 390/768/1440px; cascading filters, search, reset, sorting, group counts and overflow.`);
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
