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
  test(`the course chart matches the article and follows prerequisites both ways ${lang}`, async ({ page }) => {
    await page.goto(blog(lang, 'posts/ets-courses-timeline/'));
    const demo = page.locator('[data-lab="courses"]'), node = (id: string) => demo.locator(`[data-id="${id}"]`), out = demo.locator('[data-out]');
    await demo.scrollIntoViewIfNeeded();
    const listed = new Set((await page.locator('.single-post-content > ul > li').allInnerTexts()).filter(t => /20\d\d\./.test(t)).map(t => t.match(/\(([A-Z]{3}\s\d{3})\)/)?.[1]));
    const drawn = await demo.locator('.flow-chip:not(.taught):not(.plain)').evaluateAll(all => all.map(n => (n as HTMLElement).dataset.id));
    expect(drawn).toHaveLength(49);
    expect([...listed].sort()).toEqual([...drawn].sort());
    // Every prerequisite exists and stands higher in the chart than the course that asks for it.
    const upside = await demo.evaluate(d => [...d.querySelectorAll<HTMLElement>('[data-needs]')].flatMap(n => n.dataset.needs!.split('|')
      .filter(id => !(d.querySelector(`[data-id="${id}"]`)!.getBoundingClientRect().bottom < n.getBoundingClientRect().top)).map(id => `${id} > ${n.dataset.id}`)));
    expect(upside).toEqual([]);
    await expect(demo.locator('.flow-lines path')).toHaveCount(27);
    await node('LOG 320').click();
    await expect(node('LOG 320')).toHaveAttribute('aria-pressed', 'true');
    await expect(out).toContainText('GTI 611');
    const near = await demo.locator('.near').evaluateAll(all => all.map(n => (n as HTMLElement).dataset.id).sort());
    expect(near).toEqual(['GTI 100', 'GTI 611', 'GTI 660', 'GTI 778', 'LOG 121', 'LOG 320', 'taught GTI 660 2024.2']);
    // The second co-op opens two courses.
    await demo.locator('[data-show="coop2"]').click();
    await expect(demo.locator('.near')).toHaveCount(3);
    await expect(demo.locator('.flow-chip.taught')).toHaveCount(8);
    const info = await demo.evaluate(d => JSON.parse((d as HTMLElement).dataset.info!));
    for (const entry of Object.values(info)) expect(Object.keys(entry as object).filter(key => key !== 'taught').sort()).toEqual(['code', 'made', 'name', 'text', 'when']);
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

  test(`a changed answer reopens the sections built on it ${lang}`, async ({ page }) => {
    await page.goto(blog(lang, 'projects/notes/spec-driven-helper/'));
    const demo = page.locator('[data-lab="ripple"]');
    await demo.scrollIntoViewIfNeeded();
    // What applySpecPatch() in the project gives for the example specification.
    const expected: Record<string, number> = { discovery: 13, scope: 12, workflows: 10, architecture: 8, data: 2, quality: 5, security: 1, design: 0, technology: 3, conventions: 0, testing: 0, delivery: 1, operations: 0, governance: 0 };
    for (const [id, count] of Object.entries(expected)) {
      await demo.locator(`[data-id="${id}"]`).click();
      await expect(demo.locator(`[data-id="${id}"]`)).toHaveAttribute('data-state', 'draft');
      await expect(demo.locator('[data-state="again"]'), id).toHaveCount(count);
    }
    await demo.locator('[data-reset]').click();
    await expect(demo.locator('[data-state="ok"]')).toHaveCount(14);
  });

  test(`a new link lands on the last page and keeps its address ${lang}`, async ({ page }) => {
    await page.goto(blog(lang, 'projects/notes/linkshare/'));
    const demo = page.locator('[data-lab="linkfeed"]'), mine = demo.locator('.mine'), out = demo.locator('[data-out]');
    await demo.scrollIntoViewIfNeeded();
    await demo.locator('[data-share]').click();
    await expect(mine).toHaveCount(0);
    await expect(out).toContainText('/links/example.com');
    await demo.locator('[data-next]').click();
    await demo.locator('[data-next]').click();
    await expect(demo.locator('.lf-list li')).toHaveCount(3);
    await expect(demo.locator('.lf-list li').last()).toHaveClass(/mine/);
    await demo.locator('[data-in="order"]').selectOption('new');
    await demo.locator('[data-back]').click();
    await demo.locator('[data-back]').click();
    await expect(demo.locator('.lf-list li').first()).toHaveClass(/mine/);
    await demo.locator('[data-in="address"]').fill('<img src=x onerror=alert(1)>');
    await expect(mine.locator('span')).toHaveText('<img src=x onerror=alert(1)>');
    await expect(demo.locator('img, a')).toHaveCount(0);
  });

  test(`the number of readers only mattered before the repair ${lang}`, async ({ page }) => {
    await page.goto(blog(lang, 'projects/notes/trailer-highlights/'));
    const demo = page.locator('[data-lab="trailer"]'), out = demo.locator('[data-out]'), pick = demo.locator('rect.win.a');
    await demo.scrollIntoViewIfNeeded();
    const readers = demo.locator('[data-in="readers"]'), places = async () => {
      const found: (string | null)[] = [];
      for (const n of ['1', '8', '24']) { await readers.selectOption(n); found.push(await pick.getAttribute('x')); }
      return found;
    };
    const now = await places();
    expect(new Set(now).size).toBe(1);
    await expect(out).toContainText('1:10');
    await demo.locator('[data-in="version"]').selectOption('old');
    const before = await places();
    expect(before[0]).toBe(now[0]);
    expect(before[1]).not.toBe(now[0]);
    await expect(out).toContainText('0:00');
  });

  test(`a diagram that is too big for a link is refused ${lang}`, async ({ page }) => {
    await page.goto(blog(lang, 'projects/notes/uml-skill/'));
    const demo = page.locator('[data-lab="kroki"]');
    await demo.scrollIntoViewIfNeeded();
    await expect(demo.locator('[data-open]')).toBeVisible();
    await demo.locator('[data-pick]').selectOption('huge');
    await expect(demo.locator('[data-out]')).toContainText(/4[,\s]096/);
    await expect(demo.locator('[data-open]')).toBeHidden();
  });

  test(`switching off the Internet line keeps the film playing at home ${lang}`, async ({ page }) => {
    await page.goto(blog(lang, 'posts/home-networking-evolution/'));
    const demo = page.locator('[data-lab="netmap"]'), goals = demo.locator('[data-goals] li'), off = demo.locator('[data-in="off"]');
    await demo.scrollIntoViewIfNeeded();
    await expect(demo.locator('[data-goals] li.ok')).toHaveCount(4);
    await off.selectOption('modem');
    await expect(goals.nth(0)).toHaveClass('no');
    await expect(goals.nth(1)).toHaveClass('ok');
    await off.selectOption('front');
    await expect(goals.nth(2)).toHaveClass('ok');
    await off.selectOption('docker');
    await expect(goals.nth(3)).toHaveClass('ok');
  });

  test(`a second zone saves the site when the first one fails ${lang}`, async ({ page }) => {
    await page.goto(blog(lang, 'posts/aws-certified-cloud-practitioner/'));
    const demo = page.locator('[data-lab="netmap"]'), works = demo.locator('[data-goals] li.ok');
    await demo.scrollIntoViewIfNeeded();
    await demo.locator('[data-in="off"]').selectOption('zoneA');
    await expect(works).toHaveCount(3);
    await demo.locator('[data-in="second"]').uncheck();
    await expect(works).toHaveCount(1);
  });

  test(`supports add 100 layers to the pawn ${lang}`, async ({ page }) => {
    await page.goto(blog(lang, 'projects/notes/chitui/'));
    const demo = page.locator('[data-lab="resinslice"]'), layer = demo.locator('[data-layerout]');
    await demo.scrollIntoViewIfNeeded();
    await expect(layer).toContainText('870');
    await demo.locator('[data-in="supports"]').uncheck();
    await expect(layer).toContainText('770');
  });

  test(`each repair of the deployment uncovers the next problem ${lang}`, async ({ page }) => {
    await page.goto(blog(lang, 'projects/notes/dashctrl/'));
    const demo = page.locator('[data-lab="deployfix"]'), steps = demo.locator('[data-steps] li');
    await demo.scrollIntoViewIfNeeded();
    await demo.locator('[data-in="key"]').check();
    await expect(steps.nth(3)).toHaveClass('df-bad');
    await demo.locator('[data-in="key"]').uncheck();
    for (const [repair, blocked] of [['folder', 2], ['key', 3], ['names', 3], ['reach', 4]] as const) {
      await demo.locator(`[data-in="${repair}"]`).check();
      await expect(steps.nth(blocked)).toHaveClass('df-bad');
      await expect(demo.locator('.df-bad')).toHaveCount(1);
    }
    await demo.locator('[data-in="address"]').check();
    await expect(demo.locator('.df-ok')).toHaveCount(5);
  });

  test(`a rule that trades every day beats holding on no stock ${lang}`, async ({ page }) => {
    await page.goto(blog(lang, 'projects/notes/batchbacktesting/'));
    const demo = page.locator('[data-lab="rulebook"]'), out = demo.locator('[data-out]');
    await demo.scrollIntoViewIfNeeded();
    await demo.locator('[data-in="rule"]').selectOption('MOM');
    await expect(out).toContainText(lang === 'fr' ? 'Aucun titre' : 'No stock');
  });

  test(`only one pair of settings treats every visitor correctly ${lang}`, async ({ page }) => {
    await page.goto(blog(lang, 'projects/notes/infrastructure/'));
    const demo = page.locator('[data-lab="guard"]'), good = demo.locator('.ok');
    await demo.scrollIntoViewIfNeeded();
    for (const [rule, who, right] of [['yes', 'last', 1], ['yes', 'any', 1], ['yes', 'relay', 0], ['no', 'last', 2], ['no', 'any', 2], ['no', 'relay', 3]] as const) {
      await demo.locator('[data-in="rule"]').selectOption(rule);
      await demo.locator('[data-in="who"]').selectOption(who);
      await expect(good).toHaveCount(right);
    }
  });

  test(`the log report flags a backup article and lets a plain page through ${lang}`, async ({ page }) => {
    await page.goto(blog(lang, 'projects/notes/infrastructure/'));
    const demo = page.locator('[data-lab="suspect"]'), out = demo.locator('[data-out]');
    await demo.scrollIntoViewIfNeeded();
    await demo.locator('[data-pick]').selectOption('/posts/backup-plan/');
    await expect(out).toContainText(lang === 'fr' ? 'fausse alerte' : 'false alarm');
    await demo.locator('[data-in="uri"]').fill('/projects/');
    await expect(out).toContainText(lang === 'fr' ? 'Rien n’est signalé' : 'Nothing flagged');
  });

  test(`losing Proxmox leaves five guests outside, and none at 30% ${lang}`, async ({ page }) => {
    await page.goto(blog(lang, 'projects/notes/architecture/'));
    const demo = page.locator('[data-lab="failover"]'), out = demo.locator('[data-out]');
    await demo.scrollIntoViewIfNeeded();
    await demo.locator('[data-in="off"]').selectOption('0');
    await expect(out).toContainText('5 ');
    await demo.locator('[data-in="use"]').fill('35');
    await expect(out).toContainText('1 ');
    await demo.locator('[data-in="use"]').fill('30');
    await expect(out).toContainText(lang === 'fr' ? 'Tout entre' : 'Everything fits');
  });

  test(`one fault is forty problems with tracing on, and one without ${lang}`, async ({ page }) => {
    await page.goto(blog(lang, 'projects/notes/serilog-sinks-sentrysdk/'));
    const demo = page.locator('[data-lab="issues"]'), cells = demo.locator('td');
    await demo.scrollIntoViewIfNeeded();
    await demo.locator('[data-in="only"]').check();
    await expect(cells).toHaveText(['40', '40', '40']);
    await demo.locator('[data-in="tracing"]').uncheck();
    await expect(cells).toHaveText(['40', '0', '1']);
  });

  test(`the lab accepts a weak password and refuses a short one ${lang}`, async ({ page }) => {
    await page.goto(blog(lang, 'projects/notes/authlaravel/'));
    const demo = page.locator('[data-lab="passrule"]'), out = demo.locator('[data-out]'), word = demo.locator('[data-in="word"]');
    await demo.scrollIntoViewIfNeeded();
    for (const [typed, fails, answer] of [['password', 3, ['Accepted', 'Accepté']], ['Password1', 1, ['Accepted', 'Accepté']], ['Aa1!aaaa', 0, ['Accepted', 'Accepté']], ['short', 4, ['Refused', 'Refusé']]] as const) {
      await word.fill(typed);
      await expect(demo.locator('.fail')).toHaveCount(fails);
      await expect(out).toContainText(answer[lang === 'fr' ? 1 : 0]);
    }
  });

  test(`two services cannot share port 8080 ${lang}`, async ({ page }) => {
    await page.goto(blog(lang, 'projects/notes/another-install-script/'));
    const demo = page.locator('[data-lab="portclash"]'), stopped = demo.locator('.stop');
    await demo.scrollIntoViewIfNeeded();
    await expect(stopped).toHaveCount(1);
    await expect(stopped).toContainText('8080');
    await demo.locator('[data-in="heimdall"]').uncheck();
    await expect(stopped).toHaveCount(0);
  });

  test(`the crossing gives 3.89, and 8.02 when it cheats ${lang}`, async ({ page }) => {
    await page.goto(blog(lang, 'projects/notes/workshop1/'));
    const demo = page.locator('[data-lab="peek"]'), out = demo.locator('[data-out]');
    await demo.scrollIntoViewIfNeeded();
    await expect(out).toContainText(lang === 'fr' ? '3,89' : '3.89');
    await expect(out).toContainText(lang === 'fr' ? '3,38' : '3.38');
    await demo.locator('[data-in="peek"]').check();
    await expect(out).toContainText(lang === 'fr' ? '8,02' : '8.02');
  });
}

// Dimension Studio reads ?scene= as base64url JSON and ?start= as the name of a ready-made scene. The hosted Studio is not opened here: only what the page hands over is checked.
const sceneOf = (href: string) => JSON.parse(Buffer.from(new URL(href).searchParams.get('scene')!, 'base64url').toString('utf8'));
for (const lang of LANGS) {
  test(`the ramp says when the block slides and carries its settings to the Studio ${lang}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(blog(lang, 'projects/notes/dimension/'));
    const demo = page.locator('[data-lab="ramp"]'), out = demo.locator('[data-out]'), open = demo.locator('[data-open]'), drop = demo.locator('[data-drop]');
    const set = (tilt: number, grip: number) => demo.evaluate((d, v) => { for (const [name, value] of Object.entries(v)) { const i = d.querySelector<HTMLInputElement>(`[data-in="${name}"]`)!; i.value = String(value); i.dispatchEvent(new Event('input', { bubbles: true })); } }, { tilt, grip });
    await demo.scrollIntoViewIfNeeded();
    await set(30, 0.3); // 9.81 (sin 30° - 0.3 cos 30°) / 2 = 1.18 m
    await expect(out).toHaveText(lang === 'fr' ? /0,58.*1,18/ : /0\.58.*1\.18/);
    const block = demo.locator('.block').locator('..'), before = await block.getAttribute('transform');
    await drop.click();
    expect(await block.getAttribute('transform'), 'the block has moved').not.toBe(before);
    const scene = sceneOf((await open.getAttribute('href'))!), [, ramp, box] = scene.nodes;
    expect([ramp.rotation_deg[2], box.rotation_deg[2], ramp.physics.friction, box.physics.friction, scene.sim.global_friction]).toEqual([-30, -30, 0.3, 0.3, 1]);
    await set(16, 0.3); // atan 0.3 = 16.7°
    await expect(out).toHaveText(lang === 'fr' ? /tient.*16,6/ : /holds.*16\.6/);
    await expect(drop).toBeDisabled();
  });

  test(`the six Studio scenes have their own link and a picture ${lang}`, async ({ page }) => {
    await page.goto(blog(lang, 'projects/notes/dimension/'));
    const links = page.locator('.studio-scenes a');
    await expect(links).toHaveCount(6);
    for (const link of await links.all()) {
      expect(await link.getAttribute('href')).toMatch(/\/Dimension\/editor\/\?start=[a-z-]+$/);
      await link.scrollIntoViewIfNeeded();
      await expect.poll(() => link.locator('img').evaluate((i: HTMLImageElement) => i.naturalWidth)).toBe(720);
    }
  });
}
