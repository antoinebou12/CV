# donneesqc-mcp: ask Québec's open data questions

> An MCP server that lets an AI agent search, query and map Québec and Montréal open data, with a Montréal neighbourhood dashboard.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/donneesqc-mcp/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/donneesqc-mcp/index.md
- Published: 2026-10-23
- Updated: 2026-12-24
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/donneesqc-mcp
- Created: 2026-07-16. Last activity: 2026-11-10. Fork of Stefen-Taime/donneesqc-mcp
- Commits: 14. Stars: 0. License: MIT
- Languages: Python 97%, HTML 3%



## Why it exists

Québec and Montréal publish many public datasets. Using them means finding the right one, opening its files and learning its column names. This server gives that work to an AI agent. It offers tools through the Model Context Protocol (MCP), a common way for an assistant to call outside functions. Think of a reference librarian who knows the catalogue and fetches the pages.

The project is a fork of [Stefen-Taime/donneesqc-mcp](https://github.com/Stefen-Taime/donneesqc-mcp). The original server came from there. The fork's commits add the Montréal dashboard and many Montréal sources, sort the tools into Québec, Montréal and common families, swap a private-looking demo address for City Hall's, and add secret and security scans.

It is a community project, not a government service.

## What it offers

| Family | Examples of what an agent can do |
| --- | --- |
| Catalogues (CKAN) | Search datasets, preview a file, filter rows, run read-only SQL |
| Maps | Read IGO map layers, turn an address into coordinates and back |
| Montréal | Weather, BIXI, STM and REM stops, parking signs, roadworks, parks, events |
| Other public sources | Hydro-Québec outages, OQLF terminology, NosOrigines genealogy |

CKAN is the software behind many open data portals. The code registers about 80 tools; the README's smaller counts are older. Answers that succeed carry a `_meta` block with the source, the time and a reminder to check the licence.

## From a question to a number

**How many records per borough?**

```text
actors: You | Agent | MCP server | Data portal
You -> Agent: Ask in plain words
Agent -> MCP server: `mtl_search_datasets`
MCP server -> Data portal: Search the catalogue
Data portal --> MCP server: Datasets and resources
MCP server --> Agent: Resource identifiers
Agent -> MCP server: `mtl_query_sql` with a `SELECT`
MCP server -> MCP server: Checks the SQL is read-only
MCP server -> Data portal: `datastore_search_sql`
Data portal --> Agent: Rows, with their source
Agent --> You: A table and the link
```

The agent writes the SQL. The server checks it, and the portal runs it.

### One question with its real answer {#example}

"Which trees are the most common in Montréal?" Searching the catalogue for *arbres* finds the inventory of public trees. Its table has a long identifier for a name, and a column `Essence_fr` for the species. The query is short:

```sql
SELECT "Essence_fr", COUNT(*) AS n
FROM "64e28fe6-ef37-437a-972d-d1d3f1f7d891"
GROUP BY "Essence_fr" ORDER BY n DESC LIMIT 5
```

I sent it to the city's portal on December 24, 2026. The file held 340,056 trees that day:

| Species | Trees |
| --- | --- |
| Silver maple | 29,548 |
| Norway maple | 22,408 |
| Green ash | 13,794 |
| Littleleaf linden | 13,259 |
| Kentucky coffeetree | 10,441 |

The hard part was never the counting. It was knowing that the file exists, that `Essence_fr` is the right column, and that a table can be called `64e28fe6-...`. That is the work the tools take over. Data: Ville de Montréal, CC BY 4.0.

## How it is put together

*Diagram: One Python process. Agents come through /mcp, and a browser can open the Montréal page served by the same process.*

`main.py` runs it locally; `asgi.py` exposes the same application to Vercel. Each tool is a small file under `tools/`. The shared work sits in `helpers/`: retries, a per-host rate limit, a short memory cache and size caps on downloads.

## Letting an agent write SQL safely

A language model can produce any string, including a destructive one. The server parses the query before sending it, the way a clerk reads a form before filing it.

[helpers/common/ckan_api.py](https://github.com/antoinebou12/donneesqc-mcp/blob/bb408b44cc1e7962665e37ad223819e3dffd4857/helpers/common/ckan_api.py#L128-L157)

```python
try:
    statements = sqlglot.parse(cleaned, read="postgres")
except sqlglot.errors.ParseError as e:
    msg = f"Requête SQL invalide ou non analysable: {e}"
    raise ValueError(msg) from e

# Filtrer les statements vides (None) que sqlglot peut produire
statements = [s for s in statements if s is not None]
if len(statements) == 0:
    msg = "Seules les requêtes SELECT sont autorisées."
    raise ValueError(msg)
if len(statements) > 1:
    msg = "Une seule instruction SQL est autorisée."
    raise ValueError(msg)

root = statements[0]

def _is_readonly(node: exp.Expr) -> bool:
    """SELECT, UNION/INTERSECT/EXCEPT, ou WITH envelopant une lecture seule."""
    if isinstance(node, exp.Select):
        return True
    if isinstance(node, exp.Union | exp.Intersect | exp.Except):
        return True
    if isinstance(node, exp.With):
        return node.this is not None and _is_readonly(node.this)
    return False

if not _is_readonly(root):
    msg = "Seules les requêtes SELECT (ou WITH … SELECT) sont autorisées."
    raise ValueError(msg)
```

- Lines 1-5: `sqlglot` parses the text as PostgreSQL. What it cannot parse is refused.
- Lines 7-14: Only one statement may remain. This rule looks for a second command after a semicolon.
- Lines 18-26: A `SELECT`, a `UNION` and similar, or a `WITH` around them, count as reading.
- Lines 28-30: Anything else is turned down.

After this, the code also refuses `SELECT INTO` and words such as `DROP`. That last filter is blunt: a search for the text "create" is refused too. The portal's own read-only permissions remain the real barrier.

Try the examples in order, then write your own query. The last example is a harmless one.

Each rule catches something the previous ones let through, and the last one pays for its caution by refusing a shop's name.

## The Montréal dashboard

`mtl_show_dashboard` draws cards and a map in clients that support MCP Apps, and the same page is at `/montreal` in a browser.

*Diagram: A source that fails shows an error in its own card. The others still appear.*

[helpers/mtl/dashboard.py](https://github.com/antoinebou12/donneesqc-mcp/blob/bb408b44cc1e7962665e37ad223819e3dffd4857/helpers/mtl/dashboard.py#L121-L141)

```python
async def section(
    fn, nearby: bool, extra: dict | None = None, *, expand_empty: bool = False, latlng: bool = False
) -> dict:
    try:
        async with asyncio.timeout(25):
            args = {
                **({"lat": lat, "lng": lon} if latlng else point),
                **({"radius_m": radius_m, "limit": 6} if nearby else {}),
                **(extra or {}),
            }
            raw = await fn(**args)
            data = json.loads(raw)
            if expand_empty and not data.get("error") and not data.get("lots"):
                raw = await fn(**{**args, "radius_m": 5000})
                data = json.loads(raw)
                data["expanded_from_radius_m"] = radius_m
                data["search_radius_m"] = 5000
    except (TimeoutError, ValueError, OSError):
        return {"error": "Source indisponible. Réessayez dans quelques instants."}
    else:
        return _compact_section(data)
```

- Lines 4-5: Each source gets 25 seconds of its own.
- Lines 6-10: Arguments are built to match what that tool accepts.
- Lines 11-12: The same function an agent would call, returning JSON text.
- Lines 13-17: For snow-removal lots, an empty result widens the search to five kilometres and says so.
- Lines 18-19: A failure becomes a short message in that card only.

## Run it

You need Python 3.11 or later and [uv](https://docs.astral.sh/uv/). These commands follow the README, pointed at the fork; I did not run them.

```bash
git clone https://github.com/antoinebou12/donneesqc-mcp.git
cd donneesqc-mcp
uv sync --extra dev
uv run python main.py
```

The agent connects to `http://localhost:8000/mcp`, and `/health` answers when the server is up. `docker compose up -d` is the container route. `DEPLOY.md` covers Vercel; the README's one-click button deploys the original repository, not this fork.

## What it needs, and what to watch

| Access | Detail |
| --- | --- |
| Accounts | None for most sources; live STM data needs a free `STM_API_KEY` |
| Network | Outgoing HTTPS to the portals, map services and public sites |
| Port | 8000 |
| Login | None: whoever reaches the port can use every tool |
| Location | Some tools can guess a caller's position by sending their public IP address to ipapi.co |

The default listening address is `0.0.0.0`, which accepts other machines. Set `MCP_HOST=127.0.0.1` for local use. The program does not read `.env` by itself, and the Docker Compose file does not pass `STM_API_KEY` to the container.

## Limits

- On December 24, 2026, the Montréal portal accepted the query above when sent as a POST body, but answered that the `sql` value was missing when the same query came in the address. The server uses the second way, so `mtl_query_sql` may fail there until one side changes. `mtl_query_data`, which filters without SQL, uses another route of the portal that answered normally.
- Open data can be old. The dashboard's 311 card may show the latest published month rather than this one, and labels the dates.
- Some sources are web pages read by the server, which can break when a site changes.
- Parking answers do not replace the signs on the street.
- The cache and rate limit live in one process.


