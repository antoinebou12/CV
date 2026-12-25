# ComfyUI-UML: draw diagrams inside ComfyUI

> Custom ComfyUI nodes that turn Mermaid, PlantUML and other diagram text into images in a workflow, with an optional language model to write it.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/comfyui-uml/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/comfyui-uml/index.md
- Published: 2026-10-23
- Updated: 2026-12-25
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/ComfyUI-UML
- Created: 2026-02-23. Last activity: 2026-12-05
- Commits: 47. Stars: 4. License: -
- Languages: Python 51%, JavaScript 46%, HTML 3%



## Why it exists

ComfyUI builds image pipelines by wiring boxes together: a box loads a model, another writes a prompt, another shows the picture. It has no box that draws a diagram from text.

These five nodes add one. You type `graph LR; A --> B`, or ask a language model for it, and the diagram comes out as a normal ComfyUI image that other nodes can use. It also saves the file and gives you a link.

![A ComfyUI graph: a UML Render node holding Mermaid source, wired to a Diagram Viewer node that shows the finished sequence diagram](https://antoineboucher.info/CV/blog/projects/notes/comfyui-uml/images/workflow.webp "The source on the left, the picture it makes on the right. Change the text, run the graph, and the picture follows.")

## What the nodes do

| Node | What goes in | What comes out |
| --- | --- | --- |
| UML Render | Diagram source, type and format | Image, file path, Kroki link, viewer link |
| LLM Prompt Engine | A description and a template | A prompt |
| LLM Call | A prompt | Text from Ollama, OpenAI, Anthropic or Gemini |
| UML Code Assistant | A description | Diagram code, prompt and call in one node |
| Diagram Viewer URL | A Kroki link | Viewer and iframe links, with a preview |

UML Render knows 28 Kroki diagram types, and for each one which formats work: PNG, SVG, JPEG, PDF, text or base64. A `diagram_options` field passes settings such as a theme or a scale to the drawing engine.

One thing to expect: ComfyUI shows images made of pixels. A PDF or text output still gives you the file, but the image socket gets a PNG copy when the type has one. An SVG is turned into an image only if the `cairosvg` package is installed, otherwise the socket gets a tiny black placeholder.

## A diagram from a sentence

**With a local Ollama model**

```text
actors: You | Code Assistant | Ollama | UML Render | Kroki
You -> Code Assistant: "Show how a login works"
Code Assistant -> Ollama: Template plus your sentence
Ollama --> Code Assistant: Mermaid code, often inside fences
Code Assistant -> UML Render: `code_input`
UML Render -> UML Render: Keeps only the diagram code
UML Render -> Kroki: Sends the source
Kroki --> UML Render: PNG
UML Render --> You: Image, saved file and link
```

## How the pieces connect

*Diagram: Two ways to reach UML Render: two small model nodes, or the one that does both.*

The nodes live in `nodes/`, and `kroki_client.py` does the drawing. A second part runs in the browser: a viewer page with zoom, a save button and a copy-link button. ComfyUI also gets three small routes: save a diagram, list Ollama models, and fetch a picture from kroki.io only, so the browser is not blocked by cross-origin rules.

*Diagram: The local backend is a preference: anything it cannot draw still goes to Kroki.*

## Cleaning up what a model says

Language models like to wrap code in three backticks and add a sentence before it. Kroki would reject that. This function keeps the diagram and drops the rest.

[nodes/uml_diagram.py](https://github.com/antoinebou12/ComfyUI-UML/blob/1f1411580e0db67efd7a4ad669e42ba8677f546a/nodes/uml_diagram.py#L59-L77)

```python
if diagram_type_hint:
    pattern = re.compile(
        rf"```\s*{re.escape(diagram_type_hint)}\b(.*?)(?:```|\Z)",
        re.DOTALL | re.IGNORECASE,
    )
    match = pattern.search(raw)
    if match:
        return match.group(1).strip()

match = DIAGRAM_FENCE_RE.search(raw)
if match:
    return match.group(2).strip() if match.group(2) else match.group(0).strip()

# Generic: first code block only
generic_match = re.search(r"```(?:\w*\s*\n)?(.*?)```", raw, re.DOTALL)
if generic_match:
    return generic_match.group(1).strip()

return raw
```

- Lines 1-7: If the node's type is known, look for a block labelled with that name first. A missing closing fence is accepted.
- Lines 9-11: Otherwise take the first block labelled with any of the 28 types.
- Lines 13-16: Still nothing: take the first fenced block, whatever its label.
- Lines 18: No fence at all means the text is already the source.

Take an invented answer with two blocks, sent to a node set to `mermaid`:

````text
Sure! Here is the code, then the diagram.
```python
login(user)
```
```mermaid
sequenceDiagram
  User->>App: Signs in
```
Let me know if you want more detail.
````

The first rule finds the `mermaid` block and returns only `sequenceDiagram` and the line under it. A simpler rule, "take the first block", would have sent Python to the drawing service. That is why the label is checked before the position. The example workflow for Ollama does ask the model for no fences and no explanation. The function is there for the times it does not listen.

Here are the rules at work. Pick an answer, change the type of the node, or paste a reply you got from a model.

The answer cut off before the end is the common one: a model stops at its length limit and never closes the block. The rule saves what arrived, but it cannot invent the missing line.

## Install and run

From the Comfy registry:

```bash
comfy node install comfyui-uml
```

Or copy the repository into `ComfyUI/custom_nodes/` and run `pip install -r requirements.txt`. These commands come from the README; I did not run them for this page. Restart ComfyUI, add **UML Render** from the UML category, and press run. Five example workflows are in `workflows/`.

To draw Mermaid without the internet, install Node.js, run `npm ci` in `web/js`, and set the backend to `local`. Graphviz works locally when the `graphviz` Python package is installed.

## What it needs, and what to watch

| It uses | For | What to know |
| --- | --- | --- |
| Network access to kroki.io | Most diagram types | The source leaves your machine. Point `kroki_url` to your own Kroki if it is private |
| Ollama on port 11434 | Local models | No key, nothing leaves your computer for the model |
| An API key | OpenAI, Anthropic or Gemini | Use the environment variables. A key typed into a node is a widget value, which ComfyUI saves with the workflow |
| Write access to `output/uml` | Saved diagrams | Files accumulate there |
| Package installation | First load | When ComfyUI loads the nodes, they try to install their own dependencies |

The route that lists Ollama models fetches whatever address it is given. That is fine on your own computer; think twice before opening ComfyUI to a network.

## Limits

- A viewer link and a Kroki link are produced even with the local backend. The Kroki link contains the whole source, so sharing it shares the diagram.
- The test suite covers the Kroki options and the routes, and can replace the model with a fixed answer (`COMFY_UI_UML_MOCK_LLM=1`), so continuous integration needs no key.
- The README and `pyproject.toml` say MIT, but the repository has no license file.


