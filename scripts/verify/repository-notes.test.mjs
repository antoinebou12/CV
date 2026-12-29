// Checks the data behind the project pages, then the built pages.
// CV_NOTES_SITE=<folder> chooses the build (default: _site/blog).
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const root = fileURLToPath(new URL('../../', import.meta.url));
const site = resolve(root, process.env.CV_NOTES_SITE || '_site/blog');
const read = path => readFileSync(resolve(root, path), 'utf8');
const data = name => JSON.parse(read(`hugo/data/${name}.json`));
const built = path => readFileSync(resolve(site, path), 'utf8');

const notesFolder = 'hugo/content/projects/notes';
const slugs = readdirSync(resolve(root, notesFolder), { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name);
const isPrivate = slug => /^private: true$/m.test(read(`${notesFolder}/${slug}/index.md`));
const repositories = new Map([...data('github_inventory').repositories, ...data('project_org_repositories').repositories].map(repo => [repo.name, repo]));
// Projects newer than the inventory; project_facts.py reads public repositories only.
for (const [name, facts] of Object.entries(data('project_facts').repositories)) if (!repositories.has(name)) repositories.set(name, { name, url: facts.url });
const { notes } = data('repository_notes');
const analysis = data('repository_analysis').repositories;
const useCases = data('project_use_cases').repositories;
const LANGS = [['en', '', ''], ['fr', '.fr', 'fr/']];

for (const slug of slugs.filter(s => !isPrivate(s))) test(slug, () => {
  const sources = LANGS.map(([, suffix]) => read(`${notesFolder}/${slug}/index${suffix}.md`));
  const [name, nameFr] = sources.map(text => text.match(/^repository_note:\s*["']?([^"'\n]+?)["']?\s*$/m)?.[1]);
  // A page about a whole organization gives its address instead of one repository name.
  const [org, orgFr] = sources.map(text => text.match(/^code_url:\s*"(https:\/\/github\.com\/[\w-]+)"$/m)?.[1]);
  assert.ok(org || (name && repositories.has(name)), 'names a public repository of the inventory, or an organization');
  assert.ok(nameFr === name && orgFr === org, 'both languages describe the same code');
  const keys = sources.map(text => text.match(/^translationKey:\s*(.+)$/m)?.[1]);
  assert.ok(keys[0] && keys[0] === keys[1], 'both languages share a translationKey');
  assert.equal(sources[0].includes('{{< repository-note'), sources[1].includes('{{< repository-note'), 'both languages use the same layout');

  // The use case drawing takes its text from the data file.
  const cases = useCases[name], drawn = sources.map(text => text.includes('{{< usecases'));
  assert.equal(drawn[0], drawn[1], 'both languages draw the use cases');
  if (drawn[0]) assert.ok(cases?.use_cases.length, 'has uses to draw');
  for (const use of cases?.use_cases || []) assert.equal(use.label.length, 2, 'every use is translated');

  if (sources[0].includes('{{< repository-note')) {
    const note = notes.find(n => n.repo === name);
    for (const field of ['topic', 'intro', 'trace', 'limits']) {
      assert.equal(note[field].length, 2, `${field} is translated`);
      for (const text of note[field]) { assert.ok(text.trim().length > 15, `${field} is written`); assert.doesNotMatch(text, /TODO|PLACEHOLDER/); }
    }
    for (const edge of note.edges) for (const end of edge) assert.ok(note.nodes[end], 'every arrow of the diagram joins two boxes');
    for (const source of note.sources) assert.ok(source.url.startsWith(`${repositories.get(name).url}/blob/`), source.url);
  }

  LANGS.forEach(([lang, , folder]) => {
    const html = built(`${folder}projects/notes/${slug}/index.html`);
    const has = id => new RegExp(`\\bid=["']?${id}["'\\s>]`).test(html);
    assert.ok((html.match(/<h2\b/g) || []).length >= 4 && has('read-more'), `${lang}: sections`);
    assert.match(html, /class=["']?(?:uml|seq)\b/, `${lang}: a diagram`);
    if (sources[0].includes('{{< repository-note')) assert.ok(has('architecture'), `${lang}: architecture`);
    assert.ok(html.includes(org || repositories.get(name).url), `${lang}: link to the code`);
    assert.doesNotMatch(html, /%25!|%!\w?\(|ZgotmplZ/, `${lang}: template errors`);
    assert.match(built(`${folder}projects/notes/${slug}/index.md`), /^# /, `${lang}: Markdown version`);
    assert.ok(built(`${folder}index.json`).includes(`/projects/notes/${slug}/`), `${lang}: in the search index`);
    assert.ok(built(`${folder}projects/index.html`).includes(`/projects/notes/${slug}/`), `${lang}: in the projects list`);
  });
});

for (const slug of slugs.filter(isPrivate)) test(`${slug} (private)`, () => LANGS.forEach(([lang, suffix, folder]) => {
  assert.doesNotMatch(read(`${notesFolder}/${slug}/index${suffix}.md`), /github\.com|repository_note/, `${lang}: no repository named`);
  const main = built(`${folder}projects/notes/${slug}/index.html`).match(/<article class="?proj[\s\S]*?<\/article>/)[0];
  assert.doesNotMatch(main, /github\.com|%!\w?\(|ZgotmplZ/, `${lang}: no code link`);
  assert.match(built(`${folder}projects/notes/${slug}/index.md`), /^# /, `${lang}: Markdown version`);
  assert.ok(built(`${folder}projects/index.html`).includes(`/projects/notes/${slug}/`), `${lang}: in the projects list`);
}));

test('the code analysis is complete, pinned to a commit and leaves secrets out', () => {
  for (const [name, repo] of Object.entries(analysis)) {
    assert.match(repo.commit, /^[0-9a-f]{40}$/, name);
    assert.equal(repo.coverage.failures.length, 0, name);
    assert.equal(repo.source_manifest.length, repo.coverage.read_files, name);
    for (const file of repo.source_manifest) {
      assert.ok(file.source_url.includes(`/blob/${repo.commit}/`), `${name}/${file.path}`);
      assert.doesNotMatch(file.path, /(?:^|\/)\.env$|\.pypirc|dump\.rdb|\.pem$|id_rsa/, name);
    }
  }
});

test('the Mermaid loader parses and keeps strict rendering', () => {
  const script = read('hugo/layouts/partials/mermaid.html').match(/<script type="module">([\s\S]*?)<\/script>/)[1];
  assert.doesNotThrow(() => new (async () => {}).constructor(script));
  assert.match(script, /securityLevel: 'strict'/);
});

test('search entries stay small and readable', () => {
  for (const folder of ['', 'fr/']) for (const entry of JSON.parse(built(`${folder}index.json`))) {
    assert.ok([...entry.content].length <= 12000, entry.title);
    assert.doesNotMatch(entry.content, /\uFFFD/, entry.title);
  }
});
