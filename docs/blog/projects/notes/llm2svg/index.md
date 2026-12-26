# LLM2SVG: tools to study drawings written by language models

> Python utilities that load text descriptions and SVG drawings, check them against strict rules and study them, ahead of training a model.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/llm2svg/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/llm2svg/index.md
- Published: 2026-10-23
- Updated: 2026-12-24
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/LLM2SVG
- Created: 2025-03-07. Last activity: 2025-03-08. Fork of pranavAL/LLM2SVG
- Commits: 5. Stars: 0. License: -
- Languages: Python 100%



## The problem

SVG is a picture written as text: `<circle cx="50" cy="50" r="40"/>` draws a circle. A language model writes text, so it can draw. Doing it well is harder: the file can be invalid, too large, or look nothing like the request.

The task here is to turn a short description, such as "a starlit night over snow-covered peaks", into SVG. It comes with contest rules: at most 10,000 bytes, only listed elements, no embedded or outside images, and a score based on how close the rendered picture is to the text.

The task description comes from [pranavAL/LLM2SVG](https://github.com/pranavAL/LLM2SVG). My fork adds the data folder and the Python utilities. It does not contain a model.

## What is in it

| Part | Job |
| --- | --- |
| `data/train` | 15 descriptions with 52 example drawings made with several models |
| `svg_constraints.py` | Rejects a file that breaks the rules |
| `data_loader.py`, `svg_dataset.py` | Pair each description with its drawings, ready for PyTorch |
| `svg_analyzer.py` | Counts sizes and elements, and reports by source model |
| `text_parser.py` | Picks out colours, shapes and materials from a description |
| `svg_utils.py` | Builds simple shapes and renders SVG to PNG with cairosvg |

Several models drew the same sentence, so the folder lets you compare them side by side:

![Nine drawings of a starlit night over snow-covered peaks, in a grid labelled with the model names: some have layered mountains and a moon, others a few triangles and dots](https://antoineboucher.info/CV/blog/projects/notes/llm2svg/images/one-sentence.webp "One description, a starlit night over snow-covered peaks, drawn by nine of the files in the repository. Labels are the file names.")

*Diagram: Solid boxes exist in the repository. The dashed ones, the model and the scorer, are still to be written.*

## The gatekeeper

A generated file cannot be trusted. It could hold a script, fetch a web address or hide an image inside. The validator first checks the size, parses the XML with `defusedxml`, which refuses known XML attacks, then inspects every element against an allow list: anything not named is refused.

[utils/svg_constraints.py](https://github.com/antoinebou12/LLM2SVG/blob/a8337761b49bbdcbac24f58c6adc5f17d1ac2a07/utils/svg_constraints.py#L193-L221)

```python
# Check elements and attributes
for element in tree.iter():
    # Check for disallowed elements
    tag_name = element.tag.split('}')[-1]
    if tag_name not in elements:
        raise ValueError(f'Disallowed element: {tag_name}')

    # Check attributes
    for attr, attr_value in element.attrib.items():
        # Check for disallowed attributes
        attr_name = attr.split('}')[-1]
        if (
            attr_name not in self.allowed_elements[tag_name]
            and attr_name not in self.allowed_elements['common']
        ):
            raise ValueError(f'Disallowed attribute: {attr_name}')

        # Check for embedded data
        if 'data:' in attr_value.lower():
            raise ValueError('Embedded data not allowed')
        if ';base64' in attr_value:
            raise ValueError('Base64 encoded content not allowed')

        # Check that href attributes are internal references
        if attr_name == 'href':
            if not attr_value.startswith('#'):
                raise ValueError(
                    f'Invalid href attribute in <{tag_name}>. Only internal references (starting with "#") are allowed. Found: "{attr_value}"'
                )
```

- Lines 2: Walk through every element of the drawing.
- Lines 4-6: Drop the XML namespace, then refuse any tag that is not on the list.
- Lines 9-16: Each attribute must be allowed for this tag or for all tags.
- Lines 18-22: No data hidden in a value.
- Lines 24-29: A link may only point inside the same file.

### Try the gatekeeper {#try}

Edit the drawing and watch both the picture and the verdict. Then pick the second example: the same picture, refused for one word.

That second case is the most common one in the repository. I wrote the same checks separately and ran them over the 49 example drawings that the loader finds: 36 pass and 13 are refused.

| Reason | Drawings |
| --- | --- |
| A `style` attribute on a gradient's `<stop>` | 8 |
| An element that is not on the list (`feDropShadow`, `feDisplacementMap`, `style`) | 3 |
| A `version` attribute on `<svg>` | 1 |
| Larger than 10,000 bytes | 1 |

Most of these are good drawings written in a slightly different style. A small cleaning step that rewrites `style="stop-color:..."` as `stop-color="..."` would bring eight of them back.

## A red that isn't there

`text_parser.py` looks for known words in a description: colours, shapes, materials and landscapes. The first example is "a starlit night over snow-covered peaks". It mentions no colour, yet the parser finds one: red.

The reason is a single line, `if color in description_lower`. It searches for letters, not for words, and "covered" ends with "red". I ran the parser on the 30 descriptions in the repository, and 7 of them come back with something they never mention:

| The description says | The parser also finds |
| --- | --- |
| a **star**lit night over snow-cove**red** peaks | a star and red |
| black and white checke**red** pants | red |
| crimson rec**tan**gles | tan |
| magenta trapezoids laye**red** on a sheet | red |
| a wine-colo**red** shape | red |
| ch**arc**oal cashmere overcoat | an arc |
| scarlet squares in a disorde**red** array | red |

Looking for whole words removes all of them:

```python
import re

def has_word(term, text):
    return re.search(rf"\b{re.escape(term)}s?\b", text) is not None
```

The `s?` keeps plurals such as "prisms". One reasonable match is lost along the way: "cloudy" no longer counts as "cloud". Nothing else in the repository uses this parser yet, so the mistake has no effect today. It would matter as soon as these words guided a model.

## Loading one example

**Reading a training item**

```text
actors: Your code | SVGDataset | Data loader | Validator
Your code -> SVGDataset: Give me item 0
SVGDataset -> Data loader: Description and drawing path
Data loader --> SVGDataset: Both
SVGDataset -> Validator: Does this SVG follow the rules?
Validator --> SVGDataset: Yes, or an error
SVGDataset --> Your code: Description and SVG
```

When a drawing fails, the dataset prints why and returns an empty `<svg></svg>`. With the counts above, about one example in four would be an empty picture paired with a real description, which teaches a model to draw nothing. Filter them out before training.

## Running it

There is no requirements file. The code imports PyTorch, pandas, matplotlib, `defusedxml` and `cairosvg`. The default data path in the loader classes points to my own computer, so pass yours.

```python
from utils.svg_dataset import SVGDataset

dataset = SVGDataset(split="train", data_dir="data")
print(len(dataset), dataset[0]["description"])
```

I wrote this from the class signatures and did not run it. It works on local files, with no account, key or network.

## Limits

- The loader looks for drawings in a folder named `svg` under each description. The three files of `f9edd5` sit in folders with other names, so they are never loaded.
- The README shows `from model import Model`, but there is no `model.py`.
- The similarity score it describes, with a SigLIP model, is not implemented.
- The built-in check for an oversized file uses 6,000 characters, below the 10,000-byte limit, so that example does not fail as announced.
- The repository has no licence file.


