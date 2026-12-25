---
title: "Three years of getting an assistant to draw a correct diagram"
date: 2026-09-02T14:00:00-04:00
lastmod: 2026-12-24T12:00:00-05:00
description: "From prompt templates to a ChatGPT plugin, a Custom GPT with 25k conversations and uml-mcp, an open-source MCP server for diagrams."
translationKey: uml-mcp-post
post_kind: article
topic: ai-data
project_docs: uml-mcp
images: ["images/featured.png"]
image_alt: "A Mermaid client/server sequence diagram rendered in a chat by uml-mcp, with a link to the image and a link to an editable playground"
aliases:
  - /posts/chatgpt-airprm-sequence-diagrams/
  - /posts/d2c-openai-diagram-plugin/
  - /posts/gpt-store-diagram-tool/
  - /posts/comfyui-uml-diagram-workflows/
tags:
  - MCP
  - UML
  - Mermaid
  - PlantUML
  - ChatGPT
---

At school, UML is how we share an idea, and I was tired of dragging boxes and arrows around in Lucidchart. So I tried to get ChatGPT to do it. It took a prompt template, a plugin, a Custom GPT and finally an MCP server before I could ask for a diagram in the editor where I work. Each version fixed a problem the previous one had left open.

<!--more-->

## A form instead of a conversation

UML is a shared set of conventions for drawing software. A sequence diagram, for example, shows who talks to whom and in what order. Several languages let you write one as plain text:

```text
Browser -> Server: Can I see this page?
Server --> Browser: Here it is
```

PlantUML turns those two lines into two columns and two arrows, and works out the layout itself. Mermaid and D2 follow the same idea with their own spelling.

Ask a chat model to "draw a sequence diagram" and you get a different kind of answer every time: PlantUML once, Mermaid the next, sometimes a set of generic boxes. The cheapest fix was to stop leaving that open. I wrote a template with four fields and published it on [AIPRM](https://www.aiprm.com/), a browser extension that stores ChatGPT prompts:

```text
[DIAGRAM TYPE] - Sequence
[ELEMENT TYPE] - Messages
[PURPOSE] - Communication Frontend React Server - Backend FastAPI - Cache Redis - Database MongoDB
[DIAGRAMMING TOOL] - PlantUML
```

Naming the tool and the diagram type did most of the work. The first draft usually landed in the right language, and I corrected details instead of negotiating the format.

![PlantUML sequence diagram of a request going through React, FastAPI, Redis and MongoDB, once with a cache hit and once with a cache miss](images/frontend-backend-caching.jpeg "The template's example: the same request with a cache hit, then a cache miss.")

The template still left me with text. I had to copy the source into a renderer to find out whether the syntax was valid, then go back to the chat if it was not.

## A plugin that rendered inside ChatGPT

ChatGPT plugins closed that gap. On April 25, 2023, I created [D2COpenAIPlugin](https://github.com/antoinebou12/D2COpenAIPlugin), a small FastAPI service with a manifest ChatGPT could read. The model wrote the source, the plugin sent it to a renderer, and the image came back in the thread. The recording below is from the next day, with the plugin still running on my own machine.

<figure class="article-figure">
<video controls muted loop playsinline preload="metadata" width="1114" height="1116" style="width:100%;height:auto" aria-label="Recording of ChatGPT in April 2023 calling the diagram plugin: the request in JSON, the returned image link, then the rendered sequence diagram and its explanation">
  <source src="images/d2c-plugin-demo.mp4" type="video/mp4">
</video>
<figcaption>April 2023: one sentence in, a PlantUML sequence diagram with OAuth and a cache out.</figcaption>
</figure>

It grew to handle PlantUML, Mermaid and D2. The loop I wanted was there: a teammate describes a flow, and ten minutes later the diagram is in the repository as text that can be reviewed in a diff. A photo of a whiteboard never could be.

## The Custom GPT found the audience

Then OpenAI moved from plugins to Custom GPTs. I put one in front of the same API, called it UML Diagram Expert and published it on the GPT Store. All it asked of anyone was a sentence.

In October 2025 its store page showed more than 25,000 conversations and a 4.0 rating. The repository with the code behind it has 9 GitHub stars as of December 2026. Most of the people who wanted a diagram were never going to read a README.

The GPT had a limit I could not code around, though. It lived in ChatGPT, while my documentation and code lived in an editor, so I was back to copying text between two windows.

## MCP put the tool in my editor

The Model Context Protocol lets any compatible assistant call the same server, so I started [uml-mcp](https://github.com/antoinebou12/uml-mcp) at the end of March 2025. Cursor, VS Code or Codex can use it with one entry in their configuration, which looks like this:

```json
"uml-mcp": {
  "transport": "http",
  "url": "https://uml-mcp.vercel.app/mcp"
}
```

MCP works like a standard wall socket. The server announces what it can do, the assistant picks a tool and sends it the text of a diagram, and neither needs to know who made the other.

The assistant gets five tools: render a diagram, render it as an inline image, validate the source, list the supported types and render a batch. Version 1.4.0 handled 46 diagram types, 37 of them through [Kroki](https://kroki.io/), which puts many diagram languages behind one HTTP interface.

The design choice I care about most is what the server returns. A rendered picture is hard to fix, so the answer carries the image, a link to the file and a link to a playground where the source can be edited. `validate_uml` exists for a similar reason: it gives the model an error it can act on before anything is drawn.

Here is one I provoked in December 2026. The last arrow points at nobody, and the strict check says so:

```text
sequenceDiagram
Browser->>Server: Can I see this page?
Server-->>
```

```json
{
  "message": "Mermaid (strict): sequence message on line 3 has an arrow but no target actor.",
  "code": "MERMAID_DANGLING_ARROW",
  "line": 3
}
```

A line number and a reason are enough for a model to repair its own text and try again. Without the strict option, the same text passes, so an assistant that wants this help has to ask for it.

Try the four examples, then break one yourself.

{{< try "dangling" >}}

Two of the four mistakes get through. A misspelled name is still a name, and an arrow that should not exist is still an arrow.

Running it for other people brought new problems. Kroki's Mermaid engine can stall, so the server gives it eight seconds and, when fallback is on, tries another renderer. Local clients talk to the server over standard output, where a stray print breaks the connection; a contributor fixed that one before the first tagged release in April 2026. As of December 2026 the project has 112 stars and 29 forks. The [project page]({{< ref "/projects/notes/uml-mcp/index.md" >}}) follows a tool call step by step and has a video of the viewer that opens inside the chat.

| Version | What you give | What you get | What was still missing |
| --- | --- | --- | --- |
| Prompt template | Four filled fields | The diagram as text | The picture |
| ChatGPT plugin | A sentence | The picture, in the chat | A future: ChatGPT replaced plugins with Custom GPTs |
| Custom GPT | A sentence | The same, for anyone on the GPT Store | A way out of ChatGPT |
| uml-mcp | A request in your own editor | The picture, a file and an editable link | Someone to check that it is true |

## The same idea as nodes in ComfyUI

In February 2026 I took the idea somewhere less obvious. ComfyUI is a node editor best known for image generation, and a diagram is also an image made from text. [ComfyUI-UML]({{< ref "/projects/notes/comfyui-uml/index.md" >}}) adds a node that takes Mermaid, PlantUML or another of its 28 Kroki types and outputs a picture, a file and a shareable link.

![ComfyUI graph with a UML Render node holding Mermaid source, connected to a Diagram Viewer node that shows the resulting sequence diagram](images/comfyui-uml-workflow.png "The source stays in the graph, next to the diagram it produced.")

It can also take the output of a language model. The node picks the diagram block out of the surrounding prose, preferring one that matches the selected type. That cleans the text, and the renderer still has the last word on whether the syntax is valid.

## What a renderer cannot check

The loop closed in November 2026, when I changed the old plugin's API to send its rendering to uml-mcp by default. That is true of the code. The public copy of the plugin was still running an older version when I checked on December 24. I would still like someone to take over the Custom GPT, and I am glad to pass on what I learned from it.

{{< diagram "article-loop" "The assistant can go around the first loop alone. The last question needs someone who knows the system." >}}

Models still get the syntax wrong sometimes, but now the mistake is caught, reported and easy to fix. A diagram can pass all of that and still show a call the system never makes. I use uml-mcp for figures on this blog, and checking that the arrows are true is still my job.
