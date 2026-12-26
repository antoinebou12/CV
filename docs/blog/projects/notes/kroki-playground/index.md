# kroki-playground: write a diagram and see it live

> A Next.js editor that previews Kroki diagrams as you type, shares them through the address bar and offers a small rendering API.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/kroki-playground/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/kroki-playground/index.md
- Published: 2026-10-23
- Updated: 2026-12-25
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/kroki-playground
- Created: 2024-03-31. Last activity: 2026-12-05
- Commits: 96. Stars: 0. License: MIT
- Languages: TypeScript 98%



## Why it exists

[Kroki](https://kroki.io) is a web service that draws diagrams from text in many notations. To try one, you have to put your source into a URL in a special compressed form, which nobody does by hand.

This playground is the missing front end: choose a diagram type, type on top, look below. The picture follows your typing, and the address bar keeps a copy of your work that you can send to someone.

![The editor page: a diagram type menu set to PlantUML, a text box with a short login exchange, and the drawn sequence diagram below it](https://antoineboucher.info/CV/blog/projects/notes/kroki-playground/images/editor.webp "The live page with a short PlantUML text. The address bar holds the same text, compressed.")

## What works, and what to expect

- 27 diagram types in the picker, from PlantUML and Mermaid to Vega-Lite and WireViz.
- A live SVG preview, with buttons to download the SVG or copy the Kroki link.
- A shared link (`?type=...&source=...`) that reopens the same diagram.
- An HTTP endpoint that returns the picture as base64 in JSON.

The preview and download are SVG only. The API can ask for PNG, PDF and other formats when the type supports them.

## What happens while you type

**One keystroke in the editor**

```text
actors: You | Editor page | Address bar | Kroki
You -> Editor page: Type a character
Editor page -> Editor page: Compresses the whole source
Editor page -> Address bar: Writes `type` and `source`
Editor page -> Kroki: `GET /type/svg/source`
Kroki --> Editor page: SVG, or an error
Editor page -> Editor page: Ignores answers that arrive too late
Editor page --> You: New picture
== Someone opens the link
You -> Editor page: Visit with `source=`
Editor page -> Editor page: Decompresses it into the editor
```

## Where the pieces are

*Diagram: The page talks to Kroki directly from your browser. The API route is a second, separate door for programs.*

`components/DiagramGenerator.tsx` is the whole page. `lib/kroki` holds the list of types, their formats, the encoder and the input checks, each with tests. The API route and the page share the encoder, so both build the same URL for the same source.

## Answers that arrive out of order

Each keystroke starts a request, and a slow old one can finish after a newer one. Without care, the picture would jump back to an earlier version.

**Two keystrokes, and the first answer is slow**

```text
actors: You | Editor page | Kroki
You -> Editor page: Type `a`
Editor page -> Kroki: Request 1
You -> Editor page: Type `b`
Editor page -> Editor page: Marks request 1 as cancelled
Editor page -> Kroki: Request 2
Kroki --> Editor page: Answer 2, shown
Kroki --> Editor page: Answer 1, late, thrown away
```

This effect does the marking.

[components/DiagramGenerator.tsx](https://github.com/antoinebou12/kroki-playground/blob/8def712a64de0f9badb65f2e1a3bb855aeb25523/components/DiagramGenerator.tsx#L91-L124)

```typescript
let cancelled = false;
void (async () => {
  try {
    const encoded = encodeDiagramPayload(diagramSource);
    const url = `${getKrokiBaseUrl()}/${selectedDiagram}/svg/${encoded}`;

    const response = await fetch(url);
    if (cancelled) {
      return;
    }
    if (response.ok) {
      const svgContent = await response.text();
      if (cancelled) {
        return;
      }
      startTransition(() => {
        setDiagramSvg(svgContent);
        setDiagramUrl(url);
        setError("");
      });
    } else {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
  } catch (err) {
    console.error(err);
    if (cancelled) {
      return;
    }
    startTransition(() => {
      setError("Failed to fetch the diagram");
      setDiagramSvg("");
    });
  }
})();
```

- Lines 1: A flag that belongs to this one version of the text.
- Lines 4-5: Compress the source and build the address Kroki expects.
- Lines 7-10: Ask Kroki, and stop at once if the text has changed since.
- Lines 11-20: A good answer updates the picture and the link together, so they always match.
- Lines 24-33: A failure shows a message and clears the old picture, unless a newer request is already running.

React runs the cleanup just after this excerpt: it sets the flag to `true` as soon as the text or type changes. The old request still reaches Kroki, only its answer is ignored. A real cancellation, or a short pause before asking, would also spare the server.

Set the delays yourself. The first answer starts slower than the second, as on a bad connection. Then untick the box.

The flag costs one line, and without it the page would be right most of the time. That is what makes this kind of bug hard to find: it needs a slow answer at the wrong moment.

To see what `encodeDiagramPayload` does to a text, try the [link maker on the uml-skill page](https://antoineboucher.info/CV/blog/projects/notes/uml-skill/#link). It follows the same two steps.

## Checking what a program sends

The API accepts strangers' input, so it checks before it calls Kroki.

*Diagram: Every refusal is a 400 with a code that says which field is wrong. A failure from Kroki is a 502.*

Each refusal carries a short code, so a program can react without reading the sentence next to it:

| Code | What happened | What to do |
| --- | --- | --- |
| `MISSING_DIAGRAM_TYPE` | `selectedDiagram` is empty | Send a type, such as `mermaid` |
| `INVALID_DIAGRAM_TYPE` | The type is not on the list | Check the spelling against the picker |
| `SOURCE_TOO_LARGE` | More than 512,000 characters | Split the diagram |
| `INVALID_OUTPUT_FORMAT` | This type cannot make that format | Pick one from the `allowed` list in the answer |
| `KROKI_UPSTREAM_ERROR` | Kroki answered with an error, often a mistake in the diagram text | Open `attemptedUrl` to read Kroki's own message |
| `INTERNAL_ERROR` | Kroki could not be reached, for example | Read `details`, then try again |

Leave the format out and the route takes the first one the type supports. An empty source is not refused here: it goes to Kroki, which decides.

## Run it and deploy it

You need Node.js 22. These commands are the README's; I did not run them for this page.

```bash
git clone https://github.com/antoinebou12/kroki-playground.git
cd kroki-playground
npm install
npm run dev
```

Open `http://localhost:3000`; `npm test` runs the Vitest tests. `vercel.json` sets the project up for Vercel. To call the API:

```bash
curl -X POST http://localhost:3000/api/generate-diagram \
  -H 'Content-Type: application/json' \
  -d '{"selectedDiagram":"graphviz","diagramSource":"digraph{a->b}"}'
```

## What it needs, and what to watch

| Setting or access | Default | Note |
| --- | --- | --- |
| `NEXT_PUBLIC_KROKI_BASE_URL` | `https://kroki.io` | Used by the browser preview |
| `KROKI_BASE_URL` | `https://kroki.io` | Used by the API route |
| Account or key | None | Anyone who can reach the app can use the API |
| Local storage | Type and source | Stays in your browser |

Your source goes to the Kroki server, and a shared link contains all of it: compression is not encryption. The preview inserts the SVG that Kroki returns directly into the page, so use a Kroki server you trust.

## Limits

These come from reading the code.

- The documented API path is `/api/generateDiagram`, in the README and the OpenAPI file, but the route folder is `generate-diagram`. Use the second one.
- Every keystroke sends a request and adds a browser history entry, so the Back button steps through your typing without changing the editor.
- The saved copy in local storage is read when you return to the tab, not when the page loads.


