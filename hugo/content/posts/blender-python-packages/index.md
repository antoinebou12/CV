---
title: "Install Python packages for a Blender add-on without freezing it"
date: 2025-02-08T12:00:00-04:00
lastmod: 2026-12-24T12:00:00-05:00
description: "A short script that installs pip packages into Blender's own Python, keeps the interface responsive, and when to ship wheels instead."
translationKey: blender-python-packages
topic: graphics
post_kind: tutorial
tags:
  - Blender
  - Python
  - pip
  - Addons
images:
  - images/blender-scripting-installer.webp
image_alt: "Blender's Scripting workspace with an installer script open in the Text Editor and the system console beside it"
show_hero: false
---

You write a Blender add-on, it needs `meshio`, you run `pip install meshio`, and Blender still says the module does not exist. The package went to the wrong Python. Here is a short script that puts it in the right one while the interface stays usable, and the reasons behind each part.

<!--more-->

## Two Pythons on one computer

Blender ships with its own Python interpreter. The one you use in a terminal is a different program with a different package folder, often a different version, and neither looks into the other's folder.

*pip* is the tool that downloads Python packages and puts them in a folder. It serves whichever Python started it. Typed in a terminal, that is the computer's Python, so the installation succeeds and Blender still finds nothing.

{{< diagram "article-pythons" "Both installations work. Only the script's one lands where Blender looks." >}}

Two things solve this. Inside Blender, `sys.executable` points to Blender's Python, so pip can be started with it. And each user has a `scripts/modules` folder that Blender adds to its import path. It is writable without administrator rights, unlike the program folder on Windows.

Install a package four ways and see what each one gives you. Pip says that it succeeded every time.

{{< try "whichpython" >}}

The best hidden trap is Blender's own Python without `--target`. It cannot write in the program's folder, so pip falls back to your personal folder for that version of Python. Blender leaves that folder out of its search unless you start it with [`--python-use-system-env`](https://docs.blender.org/manual/en/latest/advanced/command_line/arguments.html).

I ran into this while adding packages to [bloc, my cloud storage add-on]({{< ref "/posts/bloc-blender-cloud-storage/index.md" >}}), which uses the same trick.

![Blender 4.3 with the first version of the installer in the Text Editor, the console on the left and the default cube above](images/blender-scripting-installer.webp "The first version of the installer in Blender's Scripting workspace.")

## The script

```python
import importlib.util
import site
import subprocess
import sys

import bpy

REQUIRED = {
    "meshio": "meshio==5.3.4",
    "fileseq": "fileseq==1.15.2",
}


def modules_dir():
    path = bpy.utils.user_resource("SCRIPTS", path="modules", create=True)
    site.addsitedir(path)
    return path


def popup(message, icon="INFO"):
    def draw(self, _context):
        self.layout.label(text=message)

    bpy.context.window_manager.popup_menu(draw, title="Python packages", icon=icon)


def install_missing():
    target = modules_dir()
    missing = [
        spec for name, spec in REQUIRED.items()
        if importlib.util.find_spec(name) is None
    ]
    if not missing:
        return

    process = subprocess.Popen(
        [sys.executable, "-m", "pip", "install", "--target", target, *missing]
    )

    def check():
        code = process.poll()
        if code is None:
            return 1.0  # still installing, look again in one second
        importlib.invalidate_caches()
        if code == 0:
            popup("Packages installed. Restart Blender if an import still fails.")
        else:
            popup("pip failed. Open the system console for details.", icon="ERROR")
        return None  # stop the timer

    bpy.app.timers.register(check, first_interval=1.0)


install_missing()
```

To try it, open the Scripting workspace, paste it into the Text Editor and press Run Script. On Windows, `Window > Toggle System Console` shows what pip is doing.

In an add-on, keep the functions and call `install_missing()` from `register()`. Import the packages inside the operators that use them. An import at the top of the file runs before the installation and stops the add-on from loading.

`REQUIRED` maps the name you import to the name you install, because they can differ: you install `Pillow` and import `PIL`.

Read from top to bottom, the script does this:

{{< diagram "article-install" "The loop is the part that keeps Blender usable. It asks a short question once a second and never waits for the answer." >}}

## Why there is no thread

My first version ran pip in a background thread and updated Blender's progress bar from there. That is exactly what the Blender documentation [warns against](https://docs.blender.org/api/current/info_gotchas_threading.html): its Python interface is not thread-safe, and touching it from another thread can crash the program in ways that are hard to trace.

Pip does not need a thread, since it already runs as a separate process. `Popen` starts it and returns immediately. A timer then runs on Blender's main thread once a second and asks whether the process has finished. Only that timer touches the interface.

The first version also announced success even when a package had failed. This one reads pip's exit code.

An *exit code* is the number every program leaves behind when it ends. Zero means that all went well, and anything else means that something failed.

This version was checked in Blender 5.0.1 on Windows, without the interface, by installing a small local package into an empty profile.

## When a package brings its friends

With `--target`, pip ignores what Blender already has. `meshio` depends on NumPy, so pip downloads another NumPy next to the one Blender ships. If the versions differ, other add-ons can break in confusing ways.

Check Blender's version in its Python console with `import numpy; numpy.__version__`, and pin that same version in `REQUIRED`, or install with `--no-deps` and list what you need yourself. Pin everything else too. Each Blender release can move to a newer Python, and a compiled package built for one will not load in the other.

## If the import still fails

Two lines typed in Blender's Python console answer most questions:

```python
import importlib.util
import sys

print(sys.executable)
print(importlib.util.find_spec("meshio"))
```

The first shows which Python is running. On my Windows computer it is `C:\Program Files\Blender Foundation\Blender 5.0\5.0\python\bin\python.exe`. If you see a path outside Blender's folder, you typed it in the wrong console. The second shows where the package was found, or `None` if Blender cannot see it.

| What you see | Likely cause | What to do |
| --- | --- | --- |
| `None`, but pip said it succeeded | The terminal's pip installed it for the other Python | Run the script inside Blender |
| `None`, and the popup said pip failed | No network, or a version that does not exist | Read pip's message in the system console |
| The package is found, but the add-on will not load | An import at the top of the file runs too early | Move it inside the operator |
| `None`, and pip said "Defaulting to user installation" | It went to your personal folder, which Blender ignores | Add `--target`, as the script does |
| `cannot import name '_imaging'`, or another complaint about a compiled part | The package was built for another version of Python | Install it with Blender's Python |
| Another add-on broke at the same time | A second NumPy came along | Compare the versions, as in the section above |

## If you plan to publish it

Downloading code on first launch is fine for your own tools or a small team. For something you distribute, Blender 4.2 brought a better way: extensions that carry their packages with them. You download the wheels, put them in a `wheels` folder and list them in `blender_manifest.toml`:

A *wheel* is a package already prepared for installation, in a single file. Its name says what it fits. In the example here, `py3-none-any` means any Python 3, on any system.

```toml
wheels = [
  "./wheels/fileseq-1.15.2-py3-none-any.whl",
]
```

Blender installs them with the extension, offline, and gives you no first-launch step to explain. The [manual page on wheels](https://docs.blender.org/manual/en/latest/advanced/extensions/python_wheels.html) covers packages with compiled code, which need one file per platform.

I would start there today, and keep the script for the experiments that never leave my computer. An earlier version of this article ran on [Medium](https://medium.com/@antoine.boucher012/a-method-to-install-python-packages-for-add-ons-plugins-in-blender-windows-blender-4-2-98bcbe10fa81).
