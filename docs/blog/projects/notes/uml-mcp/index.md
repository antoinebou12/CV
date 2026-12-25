# uml-mcp: diagrams for AI assistants

> An MCP server that lets an AI assistant turn diagram source into a picture inside the chat, for developers who explain systems with drawings.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/uml-mcp/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/uml-mcp/index.md
- Published: 2026-10-23
- Updated: 2026-12-25
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/uml-mcp
- Created: 2025-04-01. Last activity: 2026-12-23
- Commits: 589. Stars: 112. License: MIT
- Languages: Python 92%, TypeScript 5%, JavaScript 2%



## Why it exists

An AI assistant can write PlantUML or Mermaid all day, but a chat window shows that as text. You then copy it into another site to see the picture, find a mistake, and go back.

uml-mcp closes that loop. It is a server for the Model Context Protocol (MCP), the plug socket that assistants use to reach outside tools. The assistant writes the diagram source, calls one tool, and the picture comes back in the conversation with a link to the file and a link to an editor. The source stays readable text, so you can keep it in your repository next to the code it describes.

## See it work {#demo}

The recording comes from the repository. One `generate_uml_batch` call returns four diagrams as tabs in the viewer; the user switches tabs, then renders one diagram again in another format.

<figure class="article-figure">
<video controls muted playsinline preload="none" width="640" height="808" poster="media/mcp-app-demo.png" style="width:100%;height:auto;border-radius:8px" aria-label="Recording of the uml-mcp viewer inside a chat: four diagram tabs from one batch call, switching tabs, then re-rendering with another format">
  <source src="media/mcp-app-demo.mp4" type="video/mp4">
  <a href="https://github.com/antoinebou12/uml-mcp/blob/main/docs/assets/mcp-app-demo.mp4">Download the demo video</a>
</video>
<figcaption>The MCP App viewer: four diagrams from one batch call, then a new render in another format.</figcaption>
</figure>

Clients without MCP Apps get the same result as an inline image plus links:

![A chat answer from uml-mcp: a Mermaid sequence diagram between a client and a server, with links to the rendered file and to the Mermaid playground](https://antoineboucher.info/CV/blog/projects/notes/uml-mcp/images/client-server-chat.png "In any chat client: the inline image, then links to the rendered file and an editable playground.")

![Small flow diagram: you describe, Cursor, uml-mcp MCP, UML diagram](https://antoineboucher.info/CV/blog/projects/notes/uml-mcp/images/uml-mcp-card-flow.svg "The short version: you describe the diagram, the editor's assistant calls uml-mcp, and the diagram comes back in the chat.")

## What it can draw

| Tool | What it does |
| --- | --- |
| `generate_uml` | Renders one diagram and returns a `url`, a `playground` link and `display_markdown` for the chat |
| `generate_uml_image` | The same, as an inline image (PNG by default) |
| `validate_uml` | Checks the source before rendering and says how to fix it |
| `list_diagram_types` | The live list of types and output formats |
| `generate_uml_batch` | Several diagrams in one call, 20 at most by default |

The README counts 106 diagram types in December 2026, from three sources:

- 37 go through [Kroki](https://kroki.io/), a web service that draws many text notations: PlantUML, Mermaid, D2, Graphviz, C4, BPMN and more.
- 15 are interactive types from bundled plugins: cloud diagrams with real logos, database schemas, dependency graphs, state machines, timelines, maps of the layers of a language model.
- 54 are `design_*` types taken from [diagram-design](https://github.com/cathrynlavery/diagram-design) by Cathryn Lavery (MIT). The assistant draws the SVG itself, and uml-mcp checks it (no scripts, no remote files) before showing it.

![Nine diagrams in three rows: a sequence diagram, a bar chart and a decision tree, then a database schema, the timeline of an assistant's tool calls and the layers of a language model in 3D, then stacked layers, a Sankey flow and a swimlane process](https://antoineboucher.info/CV/blog/projects/notes/uml-mcp/images/nine-types.webp "Nine outputs from the repository, one row per source: Kroki, the bundled plugins, then the design types.")

The server also offers resources, prompts and skill files that teach the assistant each notation.

## One tool call, step by step {#pipeline}

**Drawing a diagram that Kroki can render**

```text
actors: Assistant | uml-mcp | Cache | Kroki
Assistant -> uml-mcp: `generate_uml(type, code, format)`
uml-mcp -> uml-mcp: Checks the type and the size of the source
uml-mcp -> Cache: Looks up a fingerprint of the request
Cache --> uml-mcp: Nothing yet
uml-mcp -> uml-mcp: Compresses the source into a URL
uml-mcp -> Kroki: `GET /{type}/{format}/{source}`
Kroki --> uml-mcp: SVG or PNG
uml-mcp -> Cache: Stores the result
uml-mcp --> Assistant: Image, link, editor link
== Same request again within five minutes
uml-mcp --> Assistant: The stored answer
```

On December 24, 2026, I sent the hosted server a diagram of two boxes: `graph TD`, then `Phone --> Server`. This is part of what came back:

```json
{
  "url": "https://kroki.io/mermaid/svg/eNpLL0osyFAIceFSUAjIyM9LVdDVtVMITi0qSy0CAHNDCF4=",
  "playground": "https://mermaid.live/edit#pako:eNpFjUEKwkAMRa8S…",
  "source": "kroki",
  "render_ms": 1117.42,
  "cache_hit": false,
  "fallback_used": false
}
```

The assistant shows the first link as an image and offers the second one for editing. The other fields tell it who drew the picture, how long it took (about one second here) and whether the spare had to step in. The [uml-skill page](https://antoineboucher.info/CV/blog/projects/notes/uml-skill/#link) lets you watch such a link being made.

A few details matter. An unknown type is not a dead end: the server suggests the closest names, and in clients that can show a form it asks you to pick one. If you ask for PNG and the type only draws SVG, the server converts the SVG afterwards. The cache key is a SHA-256 of the type, source, format, theme, scale and renderer settings, so changing any of them draws again. The cache lives in memory, for 300 seconds and 128 entries by default, and calls that write a file skip it.

On the hosted server, SVG requests get the link without downloading the picture first. PNG requests are fetched so the chat can show the image.

Before drawing, the server can also check the text for mistakes. Try the strict check on a sequence diagram, and look for an error it lets through.

A misspelled name is still a valid name, so a checker accepts it and the drawing gains a stranger. That is a good reason to look at the picture before sharing it.

## How it is put together

*Diagram: Follow one line from left to right. Only the render pipeline talks to the outside world.*

Each box is a folder or a file in the code. `server.py` and `app.py` are the two doors: standard input and output for a local client, HTTP for a hosted one. `mcp_core/tools` holds the tools, `mcp_core/core` the checks, cache and rendering, `mcp_core/plugins` the plugin loader. A plugin is a Python package that can add tools or diagram types; it runs inside the server with its permissions, so only the bundled ones load unless you allow more.

## Try Kroki, keep a spare {#fallback}

This function is the heart of the server. Plugin types are drawn locally a few lines above. Everything else goes to Kroki first, and to a second service only if Kroki fails.

[mcp_core/core/diagram_rendering.py](https://github.com/antoinebou12/uml-mcp/blob/f466775cd948f2f119ca96c157600e897019cff3/mcp_core/core/diagram_rendering.py#L835-L857)

```python
success, err = try_kroki_render(ctx, kroki_client=kroki_client)
if success is not None:
    out = dict(success)
    _attach_render_metadata(
        out,
        attempts=[{"backend": "kroki", "ok": True}],
        fallback_used=False,
        render_ms=elapsed_ms(),
        cache_hit=False,
        output_format=ctx.output_format,
    )
    return out

assert err is not None
kroki_attempt: dict[str, Any] = {
    "backend": "kroki",
    "ok": False,
    "error_summary": _handle_diagram_error(err, ctx.prepared_code),
}
if not MCP_SETTINGS.diagram_fallback_enabled:
    result = _kroki_failure_when_fallback_disabled(ctx, err)
else:
    result = run_fallback_if_needed(ctx, err)
```

- Lines 1: One attempt at Kroki. It returns a result or an error instead of raising, so the rest reads top to bottom.
- Lines 2-12: The normal case. The answer records which backend worked and how long it took.
- Lines 15-19: The failure is written down before anything else, so the final answer can say what happened.
- Lines 20-23: If the fallback is off, return Kroki's error. If it is on, PlantUML sources go to the PlantUML server and Mermaid sources to mermaid.ink.

The second trick is how a whole diagram fits in a link. Kroki reads the source from the URL itself:

[tools/kroki/kroki.py](https://github.com/antoinebou12/uml-mcp/blob/f466775cd948f2f119ca96c157600e897019cff3/tools/kroki/kroki.py#L362-L373)

```python
compress_obj = zlib.compressobj(
    level=9,
    method=zlib.DEFLATED,
    wbits=15,
    memLevel=8,
    strategy=zlib.Z_DEFAULT_STRATEGY,
)
compressed_data = compress_obj.compress(text.encode("utf-8"))
compressed_data += compress_obj.flush()

encoded = base64.urlsafe_b64encode(compressed_data).decode("ascii")
return encoded.replace("+", "-").replace("/", "_")
```

- Lines 1-7: Sets up zlib at its strongest level. Diagram source repeats itself a lot, so it shrinks well.
- Lines 8-9: Compresses the text and flushes what is left in the buffer.
- Lines 11: Turns the bytes into characters that are safe inside a URL.
- Lines 12: `urlsafe_b64encode` already uses `-` and `_`, so this last replace changes nothing.

## When a service hangs

The Mermaid engine on the public kroki.io sometimes stops answering. Without protection, every Mermaid request would wait out the timeout before trying the spare. uml-mcp uses a circuit breaker, like the one in an electrical panel: after two failures in a row it stops calling for a while.

*Diagram: A syntax error counts as a success here: it proves the engine answered.*

The breaker only acts when there is a spare to go to, and it keeps nothing but the health of that one engine.

## Get started {#installation}

The quickest way is the hosted server. Add it to your MCP client:

```json
"uml-mcp": {
  "transport": "http",
  "url": "https://uml-mcp.vercel.app/mcp"
}
```

Or install it on your computer and let the setup command write the client configuration:

```bash
uv tool install uml-mcp && uml-mcp setup
```

These commands come from the README; I did not run them again for this page. Then ask for something like "Draw a sequence diagram of a user logging in through an API gateway." The repository has ready configurations for Cursor, VS Code, Codex, Claude Desktop and Open WebUI. A local install needs Python 3.12 to 3.15.

## Where it runs {#operations}

*Diagram: Three ways to run the same server. With Docker Compose, the diagrams stay on your own Kroki.*

Docker Compose starts the server with its own Kroki containers; the `kroki-extra` profile adds BPMN and Excalidraw. A Helm chart targets Kubernetes. For a team, sign-in with Microsoft Entra ID or OAuth 2.1 is optional and works with Docker and Helm; the server refuses to start with it on Vercel.

`uml-mcp admin` opens a console on `http://127.0.0.1:8765/admin` for setup, settings, activity, logs, metrics, rate limits and plugins. Local changes need a one-time setup token.

![uml-mcp admin console overview: calls, error rate, p95 latency, denied calls, uptime, a traffic chart and a getting-started checklist](https://antoineboucher.info/CV/blog/projects/notes/uml-mcp/images/desktop-overview.png "The local admin console: health, traffic and a setup checklist.")

## What it needs, and what to watch

| It uses | For | What to know |
| --- | --- | --- |
| Network access to Kroki | 37 of the types | Your diagram source leaves your machine unless you run Kroki yourself |
| PlantUML server, mermaid.ink | The spare route | Third parties. Set `MCP_DIAGRAM_FALLBACK=false` if the source is private. The hosted server has it on |
| A folder to write in | Saving files | Only when you pass `output_dir` |
| No account or key | The hosted endpoint | It is open by design. Do not send secrets in a diagram |
| Port 8000 | Docker | Turn on sign-in before exposing it |

## Limits {#limits}

- Very large diagrams make very long links, because the source travels in the URL. The server accepts 500,000 characters by default, and a proxy or browser may refuse the link well before that.
- The cache is not shared between server instances.
- MCP Apps support varies by client; the others get the image and links.
- The project's backlog lists shared state with Redis for several replicas, follow-ups on OAuth and newer MCP features. Full conformance with the MCP 2026-07-28 test suite is marked as blocked there.

## Read further {#sources}

- [Documentation](https://antoinebou12.github.io/uml-mcp/)
- [`mcp_core/tools/diagram_tools.py`](https://github.com/antoinebou12/uml-mcp/blob/main/mcp_core/tools/diagram_tools.py), where the five tools are declared
- [`mcp_core/core/diagram_service.py`](https://github.com/antoinebou12/uml-mcp/blob/main/mcp_core/core/diagram_service.py), for the checks and the cache
- [Companion article](https://antoineboucher.info/CV/blog/posts/uml-mcp/)


