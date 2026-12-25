# Spec-Driven-Helper: write the design before the code

> SDD Studio is a self-hosted workspace for writing software design documents, where AI and coding agents propose and people approve.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/spec-driven-helper/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/spec-driven-helper/index.md
- Published: 2026-12-23
- Updated: 2026-12-25
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/Spec-Driven-Helper
- Created: 2026-11-10. Last activity: 2026-11-10
- Commits: 2. Stars: 0. License: MIT
- Languages: TypeScript 95%, CSS 4%



## Why it exists

A coding agent builds what it is told. If the telling is a two-line idea, it fills the gaps with guesses. A software design document (SDD) writes those answers down first: who uses the system, what it must do, which decisions were taken and how to test them.

Writing one from a blank page is hard. The application in this repository, SDD Studio, turns it into a guided interview of 14 modules, in English or French, like a building inspector's checklist that changes with the kind of building. The result can be handed to a team and to their agents.

![SDD Studio sign-in page, with a short summary of the workflow on the left](https://antoineboucher.info/CV/blog/projects/notes/spec-driven-helper/images/sign-in.webp "The way in.")

## Who does what

*Diagram: Three roles. There are five account roles in all: Owner, Admin, Editor, Reviewer and Viewer.*

## What it does

| Area | In practice |
| --- | --- |
| Interview | Questions adapt to the project type and technology stack |
| Traceability | Requirements, use cases, decisions and tests link together (`REQ-001`, `UC-001`, ...) |
| AI help | OpenAI, Anthropic, NVIDIA NIM, Claude Agent or local Ollama suggest changes as proposals |
| Baselines | Frozen snapshots of a reviewed specification |
| Delivery | Exports, an implementation board, Git publishing through pull requests |
| Agents | An MCP server with tools to read, propose changes and move cards |

## An agent suggests, a person decides

**A change proposed by a coding agent**

```text
actors: Agent | SDD Studio | Database | Reviewer
Agent -> SDD Studio: Connects with a project token
Agent -> SDD Studio: `get_section`
SDD Studio --> Agent: Current text and revision
Agent -> SDD Studio: `propose_change`
SDD Studio -> Database: Stores a pending proposal
SDD Studio --> Agent: Proposal recorded
Reviewer -> SDD Studio: Opens the proposal
SDD Studio --> Reviewer: Changes and conflicts
Reviewer -> SDD Studio: Accepts
SDD Studio -> Database: Merges into a new revision
```

This is the project's main rule. Specifications change only through revision-checked writes, and imports, AI runs and agents produce proposals.

## How it is put together

*Diagram: The API is the part that changes specifications; the worker runs the slow AI jobs.*

The domain rules live in `packages/shared` and do no input or output, so the browser and the server run the same code. Two more optional services run apart: an agent runner for Claude Agent sessions in a throw-away workspace, and a PDF publisher with no network access while it renders.

## Merging two people's changes

Suppose a file in Git was edited while someone else edited the same specification in the browser. A three-way merge compares both with the version they started from, field by field.

Here are four fields of an invented specification, and what the code does with each:

| Field | At the start | In the browser | In Git | After the merge |
| --- | --- | --- | --- | --- |
| `items.REQ-001` | Sign in by email | same | Sign in by email or Google | Git's version |
| `sections.scope.markdown` | Web only | Web and mobile | same | The browser's version |
| `sections.discovery.markdown` | For clinics | For small clinics | For hospitals | A conflict. The browser's text stays and both are shown |
| An answer in a section | Yes | same | removed | The answer stays |

Only the third row needs a person. A tool that compared the two files without the starting point would have to ask about all four.

Try it on one field. Untick the starting version to see what the tool would know without it.

The starting text never appears in the result when something changed. It still decides everything, because it is the only witness of who moved.

[packages/shared/src/domain.ts](https://github.com/antoinebou12/Spec-Driven-Helper/blob/abff462a7926e0ead1ddaa83ba40bdd62ade030d/packages/shared/src/domain.ts#L574-L600)

```typescript
const all = new Set([...b.keys(), ...l.keys(), ...r.keys()]);
for (const path of all) {
  const [bv, lv, rv] = [b.get(path), l.get(path), r.get(path)].map((v) => comparable(path, v));
  if (rv === bv || rv === lv) continue; // remote unchanged, or both made the same change
  if (lv !== bv) {
    conflicts.push({ path, base: b.get(path), current: l.get(path), yours: r.get(path) });
    continue;
  }
  const value = structuredClone(r.get(path));
  const parts = path.split('.');
  if (parts[0] === 'sections') {
    const s = sectionPatch(parts[1]);
    if (parts[2] === 'answers') {
      // Removing an answer is not representable as a merge patch; keep local (conservative).
      if (value !== undefined) (s.answers ??= {})[parts.slice(3).join('.')] = value as any;
    } else (s as any)[parts[2]] = value;
  } else if (parts[0] === 'items') {
    if (value === undefined) (patch.removeItems ??= []).push(parts.slice(1).join('.'));
    else (patch.items ??= []).push(value as Item);
  } else if (parts[0] === 'links') {
    if (value === undefined) (patch.removeLinks ??= []).push(parts.slice(1).join('.'));
    else (patch.links ??= []).push(value as Link);
  } else if (parts[0] === 'customQuestions') {
    if (value === undefined) (patch.removeCustomQuestions ??= []).push(parts.slice(1).join('.'));
    else (patch.customQuestions ??= []).push(value as any);
  } else (patch as any)[path] = value;
}
```

- Lines 1: Every field that exists in any of the three versions.
- Lines 3-4: If the incoming side did not change it, or both made the same change, there is nothing to do.
- Lines 5-8: Both changed it differently: keep the local value and report a conflict.
- Lines 9-11: Otherwise take the incoming value.
- Lines 12-16: Answers are merged one by one; a removed answer stays, to be safe.
- Lines 17-26: Lists of items, links and custom questions record additions and removals separately.

## Guarding the AI budget

Before an AI run is queued, the server checks the rules.

[apps/api/src/ai.ts](https://github.com/antoinebou12/Spec-Driven-Helper/blob/abff462a7926e0ead1ddaa83ba40bdd62ade030d/apps/api/src/ai.ts#L58-L71)

```typescript
await requireFeature('ai');
if (b.provider === 'claude-agent') await requireFeature('agentRunner');
if (p.spec.localOnly && b.provider !== 'ollama') throw new HttpError(403, 'This project permits local Ollama only');
const since = new Date(Date.now() - 86400000).toISOString();
// Conversation turns (kind "chat") count toward the token budget only.
const used = await db.collection('jobs').countDocuments({ projectId: p.id, createdAt: { $gte: since }, kind: { $ne: 'chat' } });
if (used >= p.aiRunLimit) throw new HttpError(429, 'Daily project AI run limit reached');
const usage = await projectUsage(p.id);
if (usage.tokens >= p.aiTokenBudget) throw new HttpError(429, 'Monthly project AI token budget reached');
try {
  await checkCapabilities(b.provider, b.model, p.spec);
} catch (error) {
  throw new HttpError(error instanceof ProviderError ? 503 : 500, (error as Error).message);
}
```

- Lines 1-2: The AI features must be switched on.
- Lines 3: A project marked local-only accepts Ollama and nothing else.
- Lines 4-7: A daily limit on runs.
- Lines 8-9: A monthly budget of tokens.
- Lines 10-14: The model must be able to do the job; if not, the reason is returned.

## Run it

These commands come from the README; I did not run them.

```bash
git clone https://github.com/antoinebou12/Spec-Driven-Helper.git
cd Spec-Driven-Helper
cp .env.example .env
docker compose up -d --build
```

Before the last command, set `ENCRYPTION_KEY` (64 hexadecimal characters), `BOOTSTRAP_EMAIL` and `BOOTSTRAP_PASSWORD` (12 characters or more) in `.env`. The application answers on `http://localhost:3001`. Add `--profile ollama` to run models in a container. For development you need Node.js 24 and pnpm: `corepack enable && pnpm install`, then `pnpm dev`.

## What it needs, and what to watch

| Access | Detail |
| --- | --- |
| Database | PostgreSQL 17 with pgvector, started by Compose |
| Ports | 3001 for the app, 5433 for the database, both bound to localhost |
| Sign-in | A first Owner account, or OpenID Connect and Google |
| Optional keys | AI providers, Git hosts and tools such as Jira or Notion |
| Secrets | Stored encrypted with your `ENCRYPTION_KEY`: back it up with the database |

The example database password in Compose is for local use; change it anywhere else. Cloud AI providers receive the parts of the specification you send them. A local-only project blocks them and external diagram rendering.

## Limits

- The project is at version 0.1.0; I have not run it.
- A merge never deletes an answer, so removals need a manual look.
- Small local models get a shortened context and can be slow on a CPU.


