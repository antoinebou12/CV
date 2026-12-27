# uml-skill: teach an agent to draw diagrams

> A skill that tells AI coding agents how to plan, write and render UML and other text diagrams, with a small script for when no server is there.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/uml-skill/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/uml-skill/index.md
- Published: 2026-10-23
- Updated: 2026-12-26
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/uml-skill
- Created: 2026-04-14. Last activity: 2026-04-22
- Commits: 9. Stars: 0. License: MIT
- Languages: Python 100%



## Why it exists

An agent can write diagram code, but it may guess a type that does not exist, pack forty boxes into one picture or stop at raw text. A skill is a folder of instructions the agent reads when a task calls for it. This one, named `diagramming-uml`, is the recipe card for diagrams.

It is the companion of [uml-mcp](https://github.com/antoinebou12/uml-mcp): the server draws, the skill says how to work.

## What is inside

| File | Role |
| --- | --- |
| `SKILL.md` | When to start, the planning steps, the tool calls, readability rules |
| `references/DIAGRAM-TYPES.md` | Which diagram type suits which intent |
| `scripts/kroki_url.py` | Builds a picture link without the server |
| `AGENTS.md`, `CLAUDE.md` | Reading order for coding agents |

The rules are concrete: stay near 25 nodes in Mermaid and 30 in PlantUML, label every branch, highlight one thing at most.

## From a request to a picture

Before it writes a line, the agent is asked to fill in six blanks. For "Draw our login flow", following the form in `SKILL.md`, that could give:

| Blank | Filled in |
| --- | --- |
| Diagram type | Sequence |
| Element type | Actors and messages |
| Purpose | Documentation |
| Diagramming tool | PlantUML |
| Target language | English |
| Prompt | A person signs in with an email and a password |

The request was four words long. The blanks turn it into choices that you can see and correct before anything is drawn.

*Diagram: What the skill asks the agent to do, depending on what it has at hand.*

**With the server connected**

```text
actors: You | Agent | uml-mcp
You -> Agent: Draw our login flow
Agent -> Agent: Reads the skill, picks a sequence diagram
Agent -> uml-mcp: `validate_uml` (optional)
Agent -> uml-mcp: `generate_uml`
uml-mcp --> Agent: Link, or an error to fix
Agent --> You: Link and the source
```

## What the agent writes

For the login request above, the source could look like this. It is an example written for this page:

```plantuml
@startuml
title Signing in
actor Person
participant "Login page" as Page
participant API
database Accounts

Person -> Page: Email and password
Page -> API: POST /login
API -> Accounts: Find the person
Accounts --> API: Password hash
alt The password matches
  API --> Page: Session token
  Page --> Person: Home page
else It does not
  API --> Page: 401
  Page --> Person: Try again
end
@enduml
```

It follows the skill's advice: every branch and every answer has a label, and there are four participants instead of twelve.

## Which diagram for which question?

`DIAGRAM-TYPES.md` starts from what you want to show and gives a type to draw it with. In short:

| You want to show | Ask for | Watch out for |
| --- | --- | --- |
| Who talks to whom, and when | Sequence | Too many participants side by side |
| What state something is in | State machine | An arrow to "error" from every state |
| Decisions | Flowchart | A branch without a label |
| Who does which step | Activity with lanes, or BPMN | |
| Dates and milestones | Gantt | Equal spacing between unequal dates |
| How data is linked | Entity diagram or class diagram | |
| The parts of a system | C4, D2 or component | |
| A hierarchy | Mind map or work breakdown | A tree too wide to read |
| Sets that overlap | A table, if the drawing gets hard to read | Kroki has no Venn type |

The last row is the useful kind of advice. The skill says when a diagram is the wrong tool.

## A diagram that fits in a link {#link}

When uml-mcp is not connected, the skill falls back on a small script. [Kroki](https://kroki.io/) is a web service that draws text diagrams, and its links carry the whole source, compressed. Building one needs no server call at all.

[scripts/kroki_url.py](https://github.com/antoinebou12/uml-skill/blob/05b27cdbe68ea3a9543b8ce8f66586b62194892a/scripts/kroki_url.py#L22-L39)

```python
def encode_for_kroki(text: str) -> str:
    """Compress and base64url-encode text for Kroki GET requests."""
    if not text:
        return ""
    compress_obj = zlib.compressobj(level=9, method=zlib.DEFLATED, wbits=15)
    compressed = compress_obj.compress(text.encode("utf-8")) + compress_obj.flush()
    encoded = base64.urlsafe_b64encode(compressed).decode("ascii")
    return encoded.replace("+", "-").replace("/", "_")

def kroki_url(
    code: str,
    diagram_type: str = "plantuml",
    fmt: str = "svg",
    base: str = "https://kroki.io",
) -> str:
    """Build a Kroki diagram URL from diagram source text."""
    return f"{base.rstrip('/')}/{diagram_type}/{fmt}/{encode_for_kroki(code)}"
```

- Lines 3-4: Nothing to draw gives an empty string.
- Lines 5-6: Compresses with zlib at the strongest level.
- Lines 7: Base64 with the URL-safe alphabet.
- Lines 8: This replacement changes nothing: line 7 already uses `-` and `_`.
- Lines 11-18: Assembles server, diagram type, format and encoded source.

Below, the same steps run in your browser. Pick the single message first, then the login, and see when compression starts to pay. The last example is too big on purpose.

The last step always costs a third: base64 writes three bytes as four letters. Compression has to win that back, which a short text cannot do. Your browser compresses at its usual level and the script at the strongest, so their links may differ by a few characters. Kroki opens both.

## When the link does not work {#limits}

The script always prints a link and never checks it. Two things can go wrong.

**The diagram is too big.** Kroki refuses an address longer than 4,096 characters, unless its owner raises the limit. I built invented Mermaid flowcharts of growing size and measured their links:

| Boxes | Source | Link | On kroki.io |
| --- | --- | --- | --- |
| 25 | 1,376 characters | About 690 | Drawn |
| 100 | 5,647 | About 1,940 | Under the limit |
| 225 | Not noted | 3,981 | Drawn |
| 300 | 17,624 | About 5,150 | Refused, error 414 |

The skill asks for about 25 boxes, so a diagram that follows its advice uses a sixth of the room. The words count as much as the boxes: with very short labels, 300 boxes still fit. If you do need a huge one, Kroki accepts the source in the body of a request instead, or you can save the picture and share that.

**The accents break, on Windows.** The script reads a file as UTF-8, the usual encoding for text. When the text arrives through a pipe, Python uses the older Windows encoding. I sent the word "Élève" both ways with Python 3.13:

| How the text arrives | What the link contains |
| --- | --- |
| `kroki_url.py diagram.puml` | Élève |
| `cat diagram.puml \| python kroki_url.py`, Git Bash | Ã‰lÃ¨ve |
| The same pipe, Windows PowerShell 5.1 | ??l??ve |
| The same pipe, PowerShell 7 | Élève |

So give the script a file name. If you need the pipe in Git Bash, `PYTHONUTF8=1` in front of `python` also gave the right word.

**Which way to share a diagram**

```text
actors: You | Script | Kroki
You -> Script: The file's name
Script --> You: A link, however long
You -> Kroki: Open the link once
Kroki --> You: The picture, or error 414
```

## Install and use

The README gives this route, among others; I did not run it.

```bash
npx @smithery/cli@latest skill add antoinebou12/uml
```

For Cursor, you can also copy the folder into `.cursor/skills/diagramming-uml/`. The script needs only Python's standard library.

```bash
python scripts/kroki_url.py -t plantuml diagram.puml
```

## What to watch

- The skill itself needs no account or key. The command above needs Node.js.
- A Kroki link contains your source. Anyone with the link can read it, and `kroki.io` receives it when the picture is opened. Use `--base` for your own Kroki server.
- The script takes Kroki's names (`plantuml`, `mermaid`), not uml-mcp's (`class`, `sequence`).
- A skill is advice: the agent may not follow every step.


