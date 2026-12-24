# Project use cases

Every project page opens with a one-line summary, then **What you can do with it**: the uses and one worked example.
The projects list shows the summary; the Markdown version of the page (`index.md`, `llms-full.txt`) has the uses and the example.

`hugo/data/project_use_cases.json` → `repositories.<RepoName>`:

| Field | Content |
|-------|---------|
| `summary` | `[English, French]`, at most 140 characters each |
| `actors` | 1 to 3 items: `id`, `kind` (`person` or `system`), `label` `[en, fr]` |
| `use_cases` | 3 to 6 items: `id`, `actors`, `label` `[en, fr]`, optional `detail` `[en, fr]`, `evidence` paths |
| `scenario` | `title` `[en, fr]` and 3 to 6 `steps`, each `[en, fr]` |
| `evidence` | files of the repository that were read |

Facts come from the repository's README and source, never from its name.

To add or change one, write `RepoName.json` in a folder, then:

```bash
python scripts/build/merge_use_cases.py path/to/folder
python scripts/build/merge_use_cases.py --check
```
