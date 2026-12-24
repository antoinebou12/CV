# Demos, shaders and 3D models in posts

These shortcodes work in English and French pages.

## Links to live demos: `demos`

The site's security policy does not allow other sites in a frame, so each demo opens in a new tab.

```markdown
{{< demos note="Needs a browser with WebGPU." >}}
Render | https://antoinebou12.github.io/Dimension/render/ | Cube, tetrahedron and cylinder
{{< /demos >}}
```

One demo per line: label, `https://` address, short description. Any other kind of address stops the build.
A project page links its demo from `hugo/data/project_demos.json`.

## Shaders: `shader`

Runs a GLSL file from `hugo/assets/shaders/` in the page, one at a time, with an editor.

```markdown
{{< shader src="name" title="What it shows" id="shadertoyId" fixed="name-fixed" >}}
```

`id` links the original on Shadertoy. `fixed` adds a second version to compare. Player: `hugo/assets/shader-player.js`.

## Small demos: `pen`

`{{< pen name="wave" id="codepenId" >}}` shows a demo written in `hugo/assets/pens.js` and links the original on CodePen.

## Full-page demos

`hugo/content/projects/{philosophy-links,prime-spiral,ray-tracer}` use `layouts/projects/lab.html`, a partial in `hugo/layouts/partials/labs/` and a script in `hugo/assets/labs/`.

## 3D models: `modelviewer`

```markdown
{{< modelviewer src="models/part.glb" title="Printed parts" height="460" >}}
```

- `src` is required. Put the model in the page bundle, or under `hugo/static/` when both languages share it.
- `title` is the caption and the accessible description.
- `height` is in pixels (default 420). `poster` is an optional preview image. `rotate="false"` keeps the model still.
- The viewer script comes from jsDelivr with an integrity hash, once per page.

Keep models small: the figurines post leaves its 20 to 75 MB files out of git (`.gitignore`).
