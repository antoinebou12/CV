---
title: "LLM2SVG: tools to study drawings written by language models"
date: 2026-10-23T12:00:00-04:00
lastmod: 2026-12-23
description: "Python utilities that load text descriptions and SVG drawings, check them against strict rules and study them, ahead of training a model."
translationKey: repository-note-llm2svg
repository_note: "LLM2SVG"
docs: true
mermaid: true
---

## The problem

SVG is a picture written as text: `<circle cx="50" cy="50" r="40"/>` draws a circle. A language model writes text, so it can draw. Doing it well is harder: the file can be invalid, too large, or look nothing like the request.

The task here is to turn a short description, such as "a starlit night over snow-covered peaks", into SVG. It comes with contest rules: at most 10,000 bytes, only listed elements, no embedded or outside images, and a score based on how close the rendered picture is to the text.

The task description comes from [pranavAL/LLM2SVG](https://github.com/pranavAL/LLM2SVG). My fork adds the data folder and the Python utilities. It does not contain a model.

{{< usecases >}}

## What is in it

| Part | Job |
| --- | --- |
| `data/train` | 15 descriptions with 52 example drawings made with several models |
| `svg_constraints.py` | Rejects a file that breaks the rules |
| `data_loader.py`, `svg_dataset.py` | Pair each description with its drawings, ready for PyTorch |
| `svg_analyzer.py` | Counts sizes and elements, and reports by source model |
| `text_parser.py` | Picks out colours, shapes and materials from a description |
| `svg_utils.py` | Builds simple shapes and renders SVG to PNG with cairosvg |

{{< diagram "architecture" "Solid boxes exist in the repository. The dashed ones, the model and the scorer, are still to be written." >}}

## The gatekeeper

A generated file cannot be trusted. It could hold a script, fetch a web address or hide an image inside. The validator first checks the size, parses the XML with `defusedxml`, which refuses known XML attacks, then inspects every element against an allow list: anything not named is refused.

{{< walk lang="python" file="utils/svg_constraints.py" url="https://github.com/antoinebou12/LLM2SVG/blob/a8337761b49bbdcbac24f58c6adc5f17d1ac2a07/utils/svg_constraints.py#L193-L221" >}}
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
===
2 | Walk through every element of the drawing.
4-6 | Drop the XML namespace, then refuse any tag that is not on the list.
9-16 | Each attribute must be allowed for this tag or for all tags.
18-22 | No data hidden in a value.
24-29 | A link may only point inside the same file.
{{< /walk >}}

## Loading one example

{{< sequence title="Reading a training item" >}}
actors: Your code | SVGDataset | Data loader | Validator
Your code -> SVGDataset: Give me item 0
SVGDataset -> Data loader: Description and drawing path
Data loader --> SVGDataset: Both
SVGDataset -> Validator: Does this SVG follow the rules?
Validator --> SVGDataset: Yes, or an error
SVGDataset --> Your code: Description and SVG
{{< /sequence >}}

When a drawing fails, the dataset prints why and returns an empty `<svg></svg>`. Watch for this: an empty example can slip into training unnoticed.

## Running it

There is no requirements file. The code imports PyTorch, pandas, matplotlib, `defusedxml` and `cairosvg`. The default data path in the loader classes points to the author's own computer, so pass yours.

```python
from utils.svg_dataset import SVGDataset

dataset = SVGDataset(split="train", data_dir="data")
print(len(dataset), dataset[0]["description"])
```

I wrote this from the class signatures and did not run it. It works on local files, with no account, key or network.

## Limits

- The README shows `from model import Model`, but there is no `model.py`.
- The similarity score it describes, with a SigLIP model, is not implemented.
- The built-in check for an oversized file uses 6,000 characters, below the 10,000-byte limit, so that example does not fail as announced.
- The repository has no licence file.
