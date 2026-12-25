# D2COpenAIPlugin: diagram links for ChatGPT

> A small web service that turns PlantUML, Mermaid, D2 or Kroki source into diagram links for a Custom GPT or a ChatGPT app.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/d2copenaiplugin/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/d2copenaiplugin/index.md
- Published: 2026-10-23
- Updated: 2026-12-25
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/D2COpenAIPlugin
- Created: 2023-04-25. Last activity: 2026-12-21
- Commits: 206. Stars: 9. License: MIT
- Languages: Python 100%



## Why it exists

ChatGPT can write diagram code, but it cannot turn it into a picture on its own. This service, called Diagram2Code, takes the code and gives back three things: a link to the image, the source, and a link to an editor where you can keep working.

It began in 2023 as a plugin for ChatGPT's plugin store. That way of installing is gone, so it now serves two newer ones: Actions in a Custom GPT, and apps that speak the Model Context Protocol (MCP). The old plugin manifest and URLs still answer.

![ChatGPT answer from the plugin: a sequence diagram, then its steps written out as a numbered list](https://antoineboucher.info/CV/blog/projects/notes/d2copenaiplugin/images/chat.webp "The plugin at work in ChatGPT, during local tests.")

## What you can do with it

- Give an existing Custom GPT a way to draw, by importing one schema file. The repository's GPT is the [UML diagram creation expert](https://chatgpt.com/g/g-B1Bfoq5qh-uml-diagram-creation-expert).
- Connect an MCP client to `/mcp/` and call the single `generate_diagram` tool.
- Call the HTTP API from your own script.

The fields are the same in all three cases:

| Field | Meaning |
| --- | --- |
| `lang` | `plantuml`, `mermaid`, `d2`, `graphviz` or another Kroki language. `mermaidjs`, `d2lang` and `terrastruct` also work |
| `type` | The kind of diagram, such as `class` or `sequence` |
| `code` | The source, up to 100,000 characters |
| `theme` | Optional |

## From a chat to a link

**A Custom GPT asks for a diagram**

```text
actors: You | ChatGPT | Diagram2Code | uml-mcp
You -> ChatGPT: "Draw the login flow"
ChatGPT -> ChatGPT: Writes PlantUML
ChatGPT -> Diagram2Code: `POST /generate_diagram`
Diagram2Code -> Diagram2Code: Validates the fields
Diagram2Code -> uml-mcp: `generate_uml` over MCP, SVG
uml-mcp --> Diagram2Code: Image and editor links
Diagram2Code --> ChatGPT: `url`, `content`, `playground`
ChatGPT --> You: The picture and a link to edit it
```

### One real request {#example}

I sent this to the public copy on December 24, 2026:

```json
{
  "lang": "mermaidjs",
  "type": "flowchart",
  "code": "flowchart LR\n  Shop --> Payment --> Delivery"
}
```

It answered with three fields. The two links are cut short here:

```json
{
  "url": "https://mermaid.ink/svg/pako:eNpFjLEOwjAMRH_F8kx…",
  "content": "flowchart LR\n  Shop --> Payment --> Delivery",
  "playground": "https://mermaid.live/edit#pako:eNpFjLEOwjAMRH_F8kx…"
}
```

A picture for the chat, the text to keep, and an editor to go on: that is the whole contract. When I left out `code`, the answer was a 422 that names the missing field, so the model knows what to send next time.

The first link points to mermaid.ink, which gives something away. The public copy still runs version 1.1.2, from before uml-mcp was wired in. The rest of this page describes version 2.0, the code in the repository.

## One function behind two doors

*Diagram: Both entry points end in the same function, so they cannot drift apart.*

Think of a shop with a front door and a side door that lead to the same counter. The HTTP route and the MCP tool both call `render_diagram`. Since the 2.0 version, that function hands the work to [uml-mcp](https://github.com/antoinebou12/uml-mcp), my diagram server, unless you set `UML_MCP_URL` to an empty string. Then it uses the older adapters: the public PlantUML server, mermaid.ink or Kroki.

*Diagram: A bad request gets a 422, a failed renderer a 502.*

## Speaking MCP as a client

The service is an MCP server for ChatGPT and, at the same time, an MCP client of uml-mcp. This function is the whole bridge between the two contracts.

[uml_backend.py](https://github.com/antoinebou12/D2COpenAIPlugin/blob/1cc81d3c75af3a841439ed6ad0b79181fa25e757/uml_backend.py#L18-L43)

```python
async def generate_with_uml_mcp(lang: str, diagram_type: str, code: str, theme: str) -> dict:
    # UML-MCP uses PlantUML type keys and language keys for other renderers.
    kind = diagram_type if lang == "plantuml" else lang
    arguments = {"diagram_type": kind, "code": code, "output_format": "svg"}
    if theme:
        arguments["theme"] = theme
    with anyio.fail_after(30):
        async with streamable_http_client(backend_url()) as (read, write):
            async with ClientSession(read, write) as session:
                await session.initialize()
                result = await session.call_tool("generate_uml", arguments)
    if result.is_error:
        raise ValueError("UML-MCP rejected diagram generation")
    payload = result.structured_content
    if not payload:
        for block in result.content:
            if block.type == "text":
                try:
                    payload = json.loads(block.text)
                except (ValueError, TypeError):
                    continue
                if isinstance(payload, dict):
                    break
    if not isinstance(payload, dict) or payload.get("error") or not payload.get("url"):
        raise ValueError("UML-MCP returned no diagram URL")
    return {"url": payload["url"], "content": code, "playground": payload.get("playground") or ""}
```

- Lines 2-3: The two projects name diagrams differently. For PlantUML the useful key is the `type`; for everything else it is the language.
- Lines 4-6: The request uml-mcp understands, always asking for SVG.
- Lines 7-11: Opens a fresh MCP session for each request and calls one tool. The whole exchange has 30 seconds.
- Lines 12-13: A refusal becomes an error, which the caller turns into a 502.
- Lines 14-23: Prefers the structured answer; older servers may only send JSON as text.
- Lines 24-26: Checks that there is a link, then returns the same three fields as before, with your own source as `content`.

Fill in the three fields as ChatGPT would, and see what is left of them when they reach uml-mcp.

A clear refusal is part of the design here. A person would shrug at a 422, but a model reads which field is wrong and tries again.

## Run it and host it

You need Python 3.12 or newer. These commands are the README's; I did not run them for this page.

```bash
uv venv --python 3.14
uv pip install -r requirements-dev.txt
uvicorn app:app --host 127.0.0.1 --port 5003
```

The API documentation is served at the root, and `/health` says which backend is in use. A public copy runs on Vercel at [openai-uml-plugin.vercel.app](https://openai-uml-plugin.vercel.app). On December 24, 2026 it was still version 1.1.2: `/generate_diagram` worked, but `/health` and `/mcp/` answered 404. For the MCP door, run the code yourself. `vercel.json` sends every path to `app.py`. On another domain, set `PUBLIC_BASE_URL` to your HTTPS address: it fills the schema's server address and the list of host names the MCP endpoint accepts.

For a Custom GPT, import `/openapi.json` in the Actions settings and choose no authentication. The schema is generated from the running code, so it matches the request model.

## What it needs, and what to watch

| It uses | For | What to know |
| --- | --- | --- |
| Outbound HTTPS | The renderers | Your source goes to uml-mcp, or to PlantUML, mermaid.ink or Kroki in direct mode |
| No key, no account | Callers | The API is open to anyone who knows the address |
| Allowed origins | Browsers | ChatGPT and localhost only; this is a browser rule, not a password |
| Port 5003 | Local run | Bound to `127.0.0.1` by default |

Do not send secrets or private architecture through a public diagram service. The privacy text in the repository dates from March 2024 and does not mention uml-mcp by name.

## Limits

- A returned link does not prove the picture will render; a renderer may only draw it when the link is opened.
- In direct mode, the theme only affects Mermaid.
- The `D2/` folder, with a 15 MB binary, is an older way of encoding D2. The service no longer imports it: D2 goes through the other two routes.
- The tests replace the renderers for most cases, so a green build says the contract holds, not that the public services are up.


