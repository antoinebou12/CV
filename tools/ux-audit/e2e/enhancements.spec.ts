import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// Covers the 2026-11 improvements: SEO tags, the hero-aligned header and options popover,
// dynamic tables, reduced-motion-safe reveals, the article side rail, open project diagrams,
// and the Markdown context twins. Run against the local staging server (see E2E-PLAN.md).
const prefix = (process.env.E2E_PREFIX || '').replace(/\/$/, '');
const route = (p: string) => prefix + p;
const jsonLd = async (page: import('@playwright/test').Page) =>
  page.$$eval('script[type="application/ld+json"]', nodes => nodes.map(n => JSON.parse(n.textContent || '{}')));

test.describe('SEO metadata', () => {
  for (const path of ['/blog/posts/uml-mcp/', '/blog/projects/notes/uml-mcp/', '/blog/fr/projects/notes/uml-mcp/']) {
    test(`hreflang, canonical and structured data on ${path}`, async ({ page }) => {
      await page.goto(route(path));
      const alternates = await page.$$eval('link[rel="alternate"][hreflang]', links => links.map(l => l.getAttribute('hreflang')));
      expect(alternates.sort()).toEqual(['en', 'fr', 'x-default']);
      expect(await page.getAttribute('link[rel="canonical"]', 'href')).toContain(path.replace('/blog/', '/blog/'));
      const data = await jsonLd(page);
      const types = data.map(d => d['@type']);
      expect(types).toContain('BreadcrumbList');
      expect(types.some(t => ['BlogPosting', 'TechArticle', 'Article'].includes(t))).toBeTruthy();
      const article = data.find(d => ['BlogPosting', 'TechArticle'].includes(d['@type']));
      expect(article.author['@id']).toContain('#person');
      if (path.includes('/projects/notes/')) expect(article.about['@type']).toBe('SoftwareSourceCode');
      expect(await page.$$eval('meta[name="description"]', m => m.length)).toBe(1);
    });
  }
  test('Markdown context twins exist for pages and sections', async ({ request }) => {
    for (const path of ['/blog/projects/notes/uml-mcp/index.md', '/blog/posts/uml-mcp/index.md', '/blog/projects/index.md']) {
      const response = await request.get(route(path));
      expect(response.ok(), path).toBeTruthy();
      const body = await response.text();
      expect(body.startsWith('# ')).toBeTruthy();
      expect(body).toContain('HTML page:');
    }
    const brief = await (await request.get(route('/blog/projects/notes/uml-mcp/index.md'))).text();
    expect(brief).toContain('## Architecture');
    expect(brief).toContain('```mermaid');
  });
});

test.describe('Header chrome', () => {
  test('options popover holds theme and background controls; CV pill is short', async ({ page }) => {
    await page.goto(route('/blog/'));
    await expect(page.locator('.site-pill-cv')).toHaveText('CV');
    const toggle = page.locator('.site-options-toggle');
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    const theme = page.locator('#site-settings .btn-dark');
    await expect(theme).toBeVisible();
    const label = await theme.innerText();
    await theme.click();
    await expect(page.locator('html')).toHaveClass(/dark/);
    expect(await theme.innerText()).not.toBe(label);
    await expect(page.locator('#site-settings .site-profiles a').first()).toBeVisible();
  });
  test('mobile drawer opens with pills and language group', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(route('/blog/'));
    await page.locator('.btn-menu').click();
    await expect(page.locator('.btn-menu')).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('.nav-drawer .site-nav-main .site-pill').first()).toBeVisible();
    await expect(page.locator('.nav-drawer .site-lang-switch .site-pill')).toHaveCount(2);
    await page.keyboard.press('Escape');
    await expect(page.locator('.btn-menu')).toHaveAttribute('aria-expanded', 'false');
  });
});

test.describe('Dynamic tables', () => {
  test('article tables sort by column and announce the order', async ({ page }) => {
    await page.goto(route('/blog/posts/uml-mcp/'));
    const table = page.locator('table.is-dynamic').first();
    await expect(table).toBeVisible();
    const header = table.locator('th').first();
    const firstCell = () => table.locator('tbody tr td').first().innerText();
    const original = await firstCell();
    await header.locator('button').click();
    await expect(header).toHaveAttribute('aria-sort', 'ascending');
    await header.locator('button').click();
    await expect(header).toHaveAttribute('aria-sort', 'descending');
    await header.locator('button').click();
    await expect(header).toHaveAttribute('aria-sort', 'none');
    expect(await firstCell()).toBe(original);
  });
  test('large project tables get a filter with a live count', async ({ page }) => {
    await page.goto(route('/blog/projects/notes/uml-mcp/'));
    await page.locator('details').evaluateAll(items => items.forEach(e => e.setAttribute('open', '')));
    const tools = page.locator('.table-tools').first();
    await expect(tools).toBeVisible();
    const input = tools.locator('input[type="search"]');
    await input.fill('zzzz-no-such-row');
    await expect(tools.locator('output')).toHaveText(/No rows match|Aucune ligne/);
    await input.fill('');
    await expect(tools.locator('output')).toHaveText(/rows shown|lignes affichées/);
  });
});

test.describe('Motion and reading tools', () => {
  for (const reducedMotion of ['reduce', 'no-preference'] as const) test(`cards and headings are readable at first paint: ${reducedMotion}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    // Entrance animations start with the first styles, so record them from the beginning.
    await page.addInitScript(() => {
      (window as any).entrances = [];
      addEventListener('animationstart', event => {
        if ((event.target as Element).closest('main') && !/load|spin|shimmer/.test(event.animationName)) (window as any).entrances.push(event.animationName);
      }, true);
    });
    for (const path of ['/blog/', '/blog/projects/', '/blog/projects/notes/chitui/']) {
      await page.goto(route(path));
      const faded = await page.$$eval('main h1, .post-list-card-inner, .repo-directory-card, .repo-note section.doc', nodes => nodes.filter(n => getComputedStyle(n).opacity !== '1').length);
      expect(faded, path).toBe(0);
      expect(await page.evaluate(() => (window as any).entrances), path).toEqual([]);
    }
  });
  test('article table of contents becomes a sticky rail that tracks the section', async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 860 });
    await page.goto(route('/blog/posts/marketwatch-python-trading/'));
    const rail = page.locator('.article-toc-rail');
    await expect(rail).toBeVisible();
    expect(await rail.evaluate(e => getComputedStyle(e).position)).toBe('sticky');
    const last = rail.locator('a').last();
    const id = (await last.getAttribute('href'))!.slice(1);
    await page.locator(`[id="${decodeURIComponent(id)}"]`).evaluate(node => node.scrollIntoView({ block: 'start' }));
    await expect(last).toHaveAttribute('aria-current', 'true');
  });
  test('phones keep the table of contents as a collapsed disclosure', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(route('/blog/posts/marketwatch-python-trading/'));
    await expect(page.locator('.article-toc-rail')).toHaveCount(0);
    await expect(page.locator('[data-article-toc]')).not.toHaveAttribute('open', '');
  });
  test('project diagrams are open by default with a text alternative', async ({ page }) => {
    await page.goto(route('/blog/projects/notes/uml-mcp/'));
    const lazy = page.locator('details[data-mermaid-lazy]');
    expect(await lazy.count()).toBeGreaterThan(0);
    expect(await lazy.evaluateAll(items => items.every(e => e.hasAttribute('open')))).toBeTruthy();
    // uml-mcp has its own hand-made page; generated diagrams carry the text version.
    await page.goto(route('/blog/projects/notes/chitui/'));
    await expect(page.locator('.repo-diagram-text').first()).toBeAttached();
  });
});

test('home, catalog and a project note pass WCAG 2.1 AA checks', async ({ page }, info) => {
  const violations: Record<string, unknown[]> = {};
  // Reveal transitions are skipped so axe measures final colours, not mid-animation opacity.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const path of ['/blog/', '/blog/projects/', '/blog/projects/notes/uml-mcp/', '/blog/posts/uml-mcp/']) {
    await page.goto(route(path));
    const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).disableRules(['region']).analyze();
    violations[path] = result.violations.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.slice(0, 3).map(n => n.target) }));
  }
  await info.attach('axe.json', { body: JSON.stringify(violations, null, 2), contentType: 'application/json' });
  const serious = Object.entries(violations).flatMap(([path, list]) => (list as { impact?: string; id: string }[]).filter(v => ['serious', 'critical'].includes(v.impact || '')).map(v => `${path} ${v.id}`));
  expect(serious).toEqual([]);
});

test.describe('Catalog, home strip and project extras', () => {
  test('filter state is restored from the URL hash and written back', async ({ page }) => {
    await page.goto(route('/blog/projects/#type=games&q=game'));
    await expect(page.locator('[data-repo-style="games"]')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('[data-repo-search]')).toHaveValue('game');
    // The chosen type leads the visible groups (its cards match the query "game").
    const first = page.locator('[data-repo-groups] .repo-directory-group:not([hidden])').first();
    await expect(first).toHaveAttribute('data-project-type', 'games');
    await expect(first).toHaveAttribute('open', '');
    // Domains without a match are hidden, so pick the first one on offer after "All".
    await page.locator('[data-repo-domain]:not([hidden])').nth(1).click();
    expect(await page.evaluate(() => location.hash)).toMatch(/type=games/);
    await page.locator('[data-repo-reset]').click();
    expect(await page.evaluate(() => location.hash)).toBe('');
  });
  test('recipe steps are numbered and labels keep sentence case', async ({ page }) => {
    for (const lang of ['', 'fr/']) {
      await page.goto(route(`/blog/${lang}recipes/champignon/`));
      await expect(page.locator('.single-post-content ol').first()).toHaveCSS('list-style-type', 'decimal');
      for (const path of ['recipes/champignon/', 'search/', 'projects/', 'tags/conference/']) {
        await page.goto(route(`/blog/${lang}${path}`));
        const shouting = await page.locator('main *').evaluateAll(items => items
          .filter(e => e.getClientRects().length && getComputedStyle(e).textTransform === 'uppercase' && e.textContent!.trim())
          .map(e => e.textContent!.trim().slice(0, 40)));
        expect(shouting, lang + path).toEqual([]);
      }
    }
  });
  test('home shows three featured repositories with styled cards', async ({ page }) => {
    await page.goto(route('/blog/'));
    const cards = page.locator('.home-featured-card');
    await expect(cards).toHaveCount(3);
    const border = await cards.first().evaluate(e => getComputedStyle(e).borderTopWidth);
    expect(border).not.toBe('0px');
    await expect(cards.first().locator('a').first()).toHaveAttribute('href', /\/projects\/notes\//);
  });
  test('project note offers a live demo panel and tabbed references where available', async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 860 });
    await page.goto(route('/blog/projects/notes/flashgames/'));
    const panel = page.locator('[data-demo]');
    await expect(panel).toHaveCount(1);
    await expect(panel.locator('[data-demo-frame]')).toBeHidden();
    await expect(panel.locator('a[target="_blank"]')).toHaveAttribute('href', /^https:\/\//);
    await page.goto(route('/blog/projects/notes/artemis-switch/'));
    const tabs = page.locator('.repo-guide-tabs [role="tab"]');
    expect(await tabs.count()).toBeGreaterThan(2);
    await tabs.nth(1).click();
    await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('.repo-guide-chapter.is-active-tab')).toHaveCount(1);
  });
  test('footer directory and list pages keep a small number of navigation landmarks', async ({ page }) => {
    await page.goto(route('/blog/posts/'));
    expect(await page.locator('nav').count()).toBeLessThan(12);
    await expect(page.locator('.site-footer-col')).toHaveCount(3);
    await expect(page.locator('.site-footer a[href$="llms.txt"]')).toHaveCount(1);
  });
});
