# ReviewHelper: see a pull request as one graph

> A self-hosted viewer that turns a pull request into a graph of changed files, for people in a browser and for chat agents through MCP.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/reviewhelper/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/reviewhelper/index.md
- Published: 2026-12-23
- Updated: 2026-12-25
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/ReviewHelper
- Created: 2026-11-10. Last activity: 2026-12-22
- Commits: 13. Stars: 0. License: MIT
- Languages: HTML 71%, Python 17%, TypeScript 10%, CSS 2%



## Why it exists

A pull request arrives as a flat list of files in alphabetical order. A new page, its API route, its table and its test end up far apart, and the reviewer has to rebuild the story alone.

Review Helper groups the change by behaviour and draws how the files connect, like a map you consult before walking a neighbourhood. You open a file, read its diff and comments, mark it done and move to the next. The same view runs as a web app and as an MCP App inside a chat host that supports apps.

The server calls no AI model of its own. If you use it from a chat, that chat's model does the reasoning.

![Graph of a pull request: file boxes joined by lines, with the reading order on the left](https://antoineboucher.info/CV/blog/projects/notes/reviewhelper/images/graph.webp "A pull request as a graph: each box is a file, and the list on the left gives the reading order.")

## Who does what

*Diagram: A person reviews in the viewer. A chat agent opens the same snapshot and can propose a better grouping.*

## What it does

| Part | In practice |
| --- | --- |
| Sources | Pull requests from GitHub, GitLab, Bitbucket and Azure DevOps |
| Graph | Changed files and the unchanged files they use |
| Links | Resolved imports are marked verified; paths, names and test names give inferred links |
| Sections | A first grouping from shared words in paths, which a model can replace |
| Reading | Unified or side-by-side diff, comments in place, keyboard shortcuts |
| Progress | Saved per file; a new commit starts fresh |

A sample pull request is built in, so you can try it without any account. The project is young: version 0.1.0 is a prototype, and the changelog shows the viewer being rebuilt around one graph.

## Opening a pull request from a chat

**Review with an agent**

```text
actors: You | Agent | Review Helper | Git host
You -> Agent: Review this pull request
Agent -> Review Helper: `open_review` with the URL
Review Helper -> Git host: Read files, comments, sources
Git host --> Review Helper: The change
Review Helper -> Review Helper: Finds links, groups files
Review Helper --> Agent: Short index, and the app
Agent -> Review Helper: `get_change_graph`
Agent -> Review Helper: `propose_review_plan`
Review Helper -> Review Helper: Checks every file is covered
Agent -> Review Helper: `read_section`
Review Helper --> Agent: Only that section's patches
Agent --> You: Findings with file and line
```

The first answer holds no patches. A model has limited attention, so it asks for one section at a time, the way you would take one folder out of a box.

## What the names alone can tell {#grouping}

Before any model helps, the server makes a first grouping from the words in the file paths. It drops words that say nothing about the subject (`api`, `web`, `routes`, `test`), splits `SaveButton` into *save* and *button*, removes a final *s*, and files each path under its most common word. On the 13 files of the built-in sample, following that code by hand gives:

| Group | Files |
| --- | --- |
| collection | 7, from the page `web/pages/Collections.tsx` down to the table in `014_collections.sql` |
| save | 3, the new button, the old one and their test |
| bookmark | 2, the API route and its service |
| supporting | 1, `api/app.py`, which has no useful word |

This already puts a page next to its table. It cannot know that the save button calls the bookmark route, or that `api/app.py` holds two unrelated edits. A person or a model can. In the sample's hand-made plan, that one file is split between two sections:

![Side-by-side diff of api/app.py in the viewer. A note says that this section reviews 1 of 2 hunks and that the rest is reviewed in Retire the local save button](https://antoineboucher.info/CV/blog/projects/notes/reviewhelper/images/hunk-split.webp "One file, two reasons to change. Each block of lines, or hunk, belongs to one section.")

Here is the first grouping again, on a smaller invented change that you can edit.

The demo needs one better file name to join two halves of a feature. Clear names help a reviewer, and they help this rule for the same reason.

## How it is put together

*Diagram: One FastAPI process serves the viewer, the REST API and the MCP endpoint, over the same SQLite file.*

## Trusting a model's plan, but checking it

A model can forget a file or invent one. The server accepts a new grouping only if it accounts for the whole change.

[review_helper/analysis.py](https://github.com/antoinebou12/ReviewHelper/blob/2f466110582fe21c3ff341b3fa4dab1c4b1f1953/review_helper/analysis.py#L55-L77)

```python
def apply_plan(review: Review, plan: ReviewPlan) -> Review:
    """Reject invented paths, omitted files or hunks, duplicate ownership, and invalid edges."""
    changed = {file.path for file in review.files}
    if len({section.id for section in plan.sections}) != len(plan.sections):
        raise ValueError("Section IDs must be unique.")
    for section in plan.sections:
        if len(section.files) != len(set(section.files)):
            raise ValueError(f"Section {section.id} lists a file twice.")
    if {path for section in plan.sections for path in section.files} != changed:
        raise ValueError("The plan must include every changed file, with no invented paths.")
    # A file may appear in several sections only when they split its hunks between them.
    validate_ownership(review, plan.sections)
    known = changed | set(review.tree)
    for edge in plan.relationships:
        if edge.source not in known or edge.target not in known or edge.source == edge.target:
            raise ValueError("Relationships must connect two distinct known paths.")
        # A model assertion cannot promote an edge to verified repository evidence.
        edge.kind = "inferred"
    result = review.model_copy(deep=True)
    result.sections = [section.model_copy(update={"source": "model"}) for section in plan.sections]
    result.relationships = plan.relationships
    result.grouping = "model"
    return result
```

- Lines 3-5: Section names must be distinct.
- Lines 6-10: No file twice in a section; together the sections must hold exactly the changed files.
- Lines 11-12: A file shared by two sections must split its hunks, each with one owner.
- Lines 13-16: A link must join two real, different paths.
- Lines 17-18: Whatever the model claims, its links are stored as inferred.
- Lines 19-23: The result is a copy marked as grouped by a model.

## Keeping strangers out

The same process may hold private code, so requests to the API and MCP are filtered.

[review_helper/app.py](https://github.com/antoinebou12/ReviewHelper/blob/2f466110582fe21c3ff341b3fa4dab1c4b1f1953/review_helper/app.py#L35-L52)

```python
@app.middleware("http")
async def access_control(request: Request, call_next):
    protected = request.url.path.startswith(("/api/", "/mcp"))
    key = os.getenv("REVIEW_HELPER_ACCESS_TOKEN")
    if protected and key:
        given = request.headers.get("authorization", "").removeprefix("Bearer ")
        if not hmac.compare_digest(given, key):
            return JSONResponse({"detail": "Enter the workspace access token in Settings."}, status_code=401)
    # Prevent cross-origin drive-by writes to a local workspace, including when auth is disabled.
    origin = request.headers.get("origin")
    if protected and origin and origin != str(request.base_url).rstrip("/"):
        return JSONResponse({"detail": "Cross-origin requests are not allowed."}, status_code=403)
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["Referrer-Policy"] = "no-referrer"
    if protected:
        response.headers["Cache-Control"] = "no-store"
    return response
```

- Lines 3-4: Only `/api/` and `/mcp` are guarded.
- Lines 5-8: With a token configured, the request must carry it. The comparison resists timing attacks.
- Lines 9-12: A web page from another site is refused, even with no token set.
- Lines 13-18: Standard safety headers; private answers are not cached.

## Run it

These commands come from the README; I did not run them.

```bash
git clone https://github.com/antoinebou12/ReviewHelper.git
cd ReviewHelper
docker compose up --build
```

Open `http://127.0.0.1:8000`. The MCP endpoint is `http://127.0.0.1:8000/mcp/`. From source, you need Python 3.12 or later, [uv](https://docs.astral.sh/uv/) and Node 22: `uv sync --extra dev`, `npm ci && npm run build`, then `uv run review-helper` (add `--stdio` for stdio MCP clients). `docs/DEPLOY.md` covers Docker, Vercel and Manufact Cloud. On Vercel the database lives in `/tmp` and device sign-in is off.

## What it needs, and what to watch

| Access | Detail |
| --- | --- |
| Public pull requests | No token for most hosts |
| Private repositories | A read-only token or device sign-in, kept on the server |
| Jira (optional) | Site address, email and API token, to show linked issues |
| Port | 8000, bound to localhost by Docker Compose |
| Disk | One SQLite file holding imported code and progress |

Before putting it on a network, set `REVIEW_HELPER_ACCESS_TOKEN`: without it, anyone who reaches the server can read imported reviews, and imports use your provider tokens. The workspace is designed for a single user. Code and comments from a pull request are untrusted text; the review skill tells agents never to follow instructions found in them.

The server never posts back to the Git host. You write your review there yourself.

## Limits

- Inferred links are guesses from names and paths; the graph draws them dashed.
- Very large pull requests can be partial. The importer stops after set limits and shows a warning.
- WebMCP tools in the page need an experimental browser feature.


