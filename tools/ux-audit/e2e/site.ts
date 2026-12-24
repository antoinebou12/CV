// Shared by every spec: the test fixture and the checks each page must pass.
import { test as base, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

export { expect };
export const prefix = (process.env.E2E_PREFIX || '').replace(/\/$/, '');
export const LANGS = ['en', 'fr'] as const;
export type Lang = (typeof LANGS)[number];
export const cv = (lang: Lang) => `${prefix}/index-${lang}.html`;
export const blog = (lang: Lang, path = '') => `${prefix}/blog/${lang === 'fr' ? 'fr/' : ''}${path}`;

/** `page` fails its test on any script error or console error. Other sites are never contacted, apart from the Mermaid CDN. */
export const test = base.extend<{ page: Page }>({
  page: async ({ page, baseURL }, use) => {
    const errors: string[] = [];
    page.on('pageerror', e => errors.push(`${page.url()}: ${e.message}`));
    page.on('console', m => { if (m.type() === 'error') errors.push(`${page.url()}: ${m.text()} ${m.location().url}`); });
    const own = new URL(baseURL!).host;
    await page.route(url => /^https?:$/.test(url.protocol) && url.host !== own && url.host !== 'cdn.jsdelivr.net',
      route => route.fulfill({ contentType: route.request().resourceType() === 'script' ? 'text/javascript' : 'text/html', body: '' }));
    await use(page);
    expect(errors, 'console and script errors').toEqual([]);
  },
});

export const overflow = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1
  ? ['page scrolls sideways', ...[...document.querySelectorAll('body *')].filter(e => !e.closest('.nav-drawer') && e.getClientRects().length && e.getBoundingClientRect().right > innerWidth + 1).slice(0, 5).map(e => `${e.tagName}.${e.className}`)]
  : []);

/** Structure: one h1, no sideways scroll, described and loading images, unique ids, no template leftovers. */
export async function checkPage(page: Page) {
  const { description, ...found } = await page.evaluate(async () => {
    const images = [...document.images];
    const own = images.filter(i => i.getAttribute('src') && new URL(i.src).origin === location.origin);
    own.forEach(i => { i.loading = 'eager'; });
    await Promise.all(own.map(i => i.decode().catch(() => undefined)));
    const ids = [...document.querySelectorAll('[id]')].map(e => e.id);
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement?.closest('pre, code, script, style, textarea, template') ? 2 : 1 });
    let text = '';
    while (walker.nextNode()) text += `${walker.currentNode.nodeValue}\n`;
    return {
      h1: document.querySelectorAll('h1').length,
      description: document.querySelector('meta[name="description"]')?.getAttribute('content') || '',
      noAlt: images.filter(i => i.getAttribute('src') && !i.hasAttribute('alt')).map(i => i.src),
      broken: own.filter(i => !i.naturalWidth).map(i => i.src),
      duplicateIds: [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))],
      leftovers: (text.match(/\{\{[<%]?.{0,30}|ZgotmplZ|\[object Object\]|\*\*[^*\s][^*\n]{0,40}\*\*/g) || []).slice(0, 5),
    };
  });
  const url = page.url();
  expect.soft(description, `${url} description`).not.toBe('');
  expect.soft(found, url).toEqual({ h1: 1, noAlt: [], broken: [], duplicateIds: [], leftovers: [] });
  expect.soft(await overflow(page), `${url} fits the screen`).toEqual([]);
}

/** English, French and default addresses are all declared, and the default is English.
 *  Translated tags and the French-only report have no counterpart, so they declare none. */
export async function checkLanguages(page: Page) {
  const links = await page.locator('link[rel="alternate"][hreflang]').evaluateAll(items => items.map(l => [l.getAttribute('hreflang')!, (l as HTMLLinkElement).href]));
  if (!links.length && /\/(tags|reports)\//.test(page.url())) return;
  const map = Object.fromEntries(links);
  expect.soft(links.map(l => l[0]).sort(), `${page.url()} hreflang`).toEqual(['en', 'fr', 'x-default']);
  expect.soft(map['x-default'], page.url()).toBe(map.en);
  expect.soft(map.fr, page.url()).not.toBe(map.en);
}

export async function checkAxe(page: Page) {
  const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect.soft(violations.map(v => `${v.id}: ${v.nodes.slice(0, 3).map(n => `${n.target.join(' ')} ${n.any[0]?.message || ''}`).join(' | ')}`), page.url()).toEqual([]);
}

/** Tab from the top: the skip link comes first and works, and every stop shows where the focus is. */
export async function checkKeyboard(page: Page, main: string) {
  await page.keyboard.press('Tab');
  const skip = page.locator(`a[href="${main}"]`).first();
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  for (let i = 0; i < 8; i++) {
    await page.keyboard.press('Tab');
    const focus = await page.evaluate(() => {
      const e = document.activeElement as HTMLElement, s = getComputedStyle(e);
      return { body: e === document.body, name: `${e.tagName} ${e.textContent!.trim().slice(0, 30)}`, seen: (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) || s.boxShadow !== 'none' };
    });
    if (focus.body) break;
    expect.soft(focus.seen, `focus is visible on ${focus.name}`).toBe(true);
  }
  await skip.focus();
  await page.keyboard.press('Enter');
  expect(new URL(page.url()).hash).toBe(main);
}

export const isDark = (page: Page) => page.evaluate(() => document.documentElement.classList.contains('dark'));

/** Move a range slider the way a visitor does: change the value, then fire the input event. */
export const slide = (page: Page, selector: string, value: number) => page.locator(selector).evaluate((e, v) => {
  (e as HTMLInputElement).value = String(v);
  e.dispatchEvent(new Event('input', { bubbles: true }));
}, value);
