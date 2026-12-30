# ChitUI: from an idea to a resin print, in the browser

> A web page on your own network that finds a 3D model, prepares and slices it, then sends it to an SDCP resin printer and follows the print.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/chitui/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/chitui/index.md
- Published: 2026-10-23
- Updated: 2026-12-29
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/ChitUI
- Created: 2025-05-01. Last activity: 2026-12-26. Fork of jangrewe/ChitUI
- Commits: 23. Stars: 0. License: -
- Languages: Python 74%, JavaScript 14%, HTML 7%, CSS 5%



## Printing without walking a USB stick around

A resin printer builds an object one thin layer at a time by shining light into a tank of liquid. Newer ones are on the network and speak a protocol called SDCP. ChitUI is a small program you run on a computer at home: open its page, pick the printer, send a file, press print.

ChitUI is Jan Grewe's project, and this repository is a fork. Two things live in it:

- The default branch, `master`, is the original code, unchanged.
- The `changes` branch is my work. It began in May 2025 with accounts and more printer controls. In December 2026 it gained Studio, which makes the file to print, a new interface, and a way for an AI assistant to use it. I proposed it to the original project as pull request 5, still open when this page was updated.

![The Printers page: a printer at work with its layer, time left and temperatures, and the list of files with small pictures](https://antoineboucher.info/CV/blog/projects/notes/chitui/images/printers.webp "The Printers page on the changes branch. The printer is the pretend one from the project's tests.")

The figures at the top describe `changes`. The rest of this page says which of the two it is talking about.

## The original app

## What the changes branch adds

| Area | `master` | `changes` |
| --- | --- | --- |
| Making the file | Done in another program | Studio: find or make a model, prepare it, slice it |
| Sign in | None | Accounts with admin and user roles, admin page |
| Print control | Start | Start, pause, resume, stop, and a waiting queue (through the web API only) |
| Finding printers | Broadcast at start | Per network interface, LAN scan, add by address |
| Files | Names | A picture, the layers, the time and the resin of files sent from ChitUI |
| Follow-up | Status | Past prints with the reason of a failure, wear of the release film and the screen, time-lapses |
| Camera | None | One connection to the printer, shared between everyone watching |
| AI assistants | None | 19 tools, with a question to you before a print starts or stops |
| Storage | Memory only | SQLite by default |

## Studio: four steps to a file that prints {#studio}

A printer does not read a 3D model. It reads a stack of black and white pictures, one per layer. Turning one into the other is called slicing, and it usually happens in a separate program. Studio does it on the page.

*Diagram: From an idea to a print. Sending the file and starting the print are two separate decisions.*

**1. Model.** There are several ways to start:

- Your own file: STL, OBJ, 3MF, GLB, PLY or a ZIP that contains one.
- A picture turned into a relief, or into a thin plate that shows the picture when light shines through it. This needs no graphics card.
- A picture turned into a figure by an AI model that runs on your computer. This needs an NVIDIA card, and the model's licence excludes the European Union, the United Kingdom and South Korea.
- A search in model libraries. The Smithsonian works with nothing to set up. Others need a key, and some only open their own search page.

**2. Prepare.** Studio repairs small holes, then says what could go wrong: open edges, thin walls, and surfaces that lean more than 45° and have nothing under them. Supports are thin pillars that hold those surfaces. You can also resize the model and print several copies.

![Studio's Prepare step: a penguin on the build plate, its size and volume, and the warnings](https://antoineboucher.info/CV/blog/projects/notes/chitui/images/studio-prepare.webp "Prepare. The leaning surfaces that need support can be coloured on the model.")

**3. Slice.** Choose one of ten Elegoo printers and a layer height. Studio writes the `.goo` file, then shows any layer as the printer will light it.

![Studio's Slice step: the finished file with its time, layers and resin, and one lit layer](https://antoineboucher.info/CV/blog/projects/notes/chitui/images/studio-slicing.webp "Slice. The panel on the right shows the light of one layer.")

**4. Print.** Before sending, ChitUI checks that the file was made for the resolution of this printer's screen. Sending copies the file. Starting is another button.

## What the resin sees {#layers}

Move through the layers of a pawn. The lower strip follows a single row of pixels and counts outlines: plus one going in, minus one coming out. Light is on wherever the count is not zero.

That count solves a real nuisance. A pawn is a base, a cone, a collar and a ball pushed into each other. A slicer that only alternates in, out, in, out would leave holes where they overlap. With a count, two overlapping parts give 2, which is still not zero, so the inside stays solid.

Here is that count in ChitUI, for every row of a layer at once:

[app/studio/slicing.py](https://github.com/antoinebou12/ChitUI/blob/c3c024f9c7be5cd08b6dd70e8924fc67e105f8ee/app/studio/slicing.py#L123-L136)

```python
        order = np.lexsort((cross, row))
        row, cross, sign = row[order], cross[order], sign[order]
        if self.even_odd:
            sign = np.ones_like(sign)
        total = np.cumsum(sign)
        new_row = np.empty(len(row), dtype=bool)
        new_row[0] = True
        new_row[1:] = row[1:] != row[:-1]
        # Restart the count on each row so a hole in the mesh cannot smear downwards.
        base = np.maximum.accumulate(np.where(new_row, np.arange(len(row)), 0))
        winding = total - (total[base] - sign[base])
        inside = (winding % 2 != 0) if self.even_odd else (winding != 0)
        inside[:-1] &= ~new_row[1:]
        inside[-1] = False
```

- Lines 1-2: Sort the crossings: by row first, then from left to right.
- Lines 3-4: If the model's faces point in random directions, the signs mean nothing. The code then falls back to in, out, in, out.
- Lines 5: A running total of the plus and minus ones.
- Lines 6-11: Start again from zero on every row. Without this, one missing triangle would light everything below it.
- Lines 12: Not zero means solid.
- Lines 13-14: The space after the last crossing of a row is always outside.

No picture is ever drawn. A layer for a 12K screen has 58,982,400 pixels, but this file only needs where each run of light starts and how long it lasts.

### What takes time, and what does not {#time}

I sliced the same pawn three ways for an Elegoo Saturn 4 Ultra 12K, with layers of 0.05 mm. The pawn is 24 mm wide and 38.5 mm tall. The times are ChitUI's estimates, not prints.

| On the plate | Layers | Print time | Resin | File | Slicing took |
| --- | --- | --- | --- | --- | --- |
| One pawn | 770 | 2 h 41 | 6.8 ml | 2.6 MB | 0.8 s |
| One pawn on 70 supports | 870 | 3 h 01 | 7.2 ml | 3.6 MB | 2.5 s |
| Twelve pawns | 770 | 2 h 41 | 82.1 ml | 24.2 MB | 5.3 s |

Twelve pawns take exactly as long as one. The screen lights the whole plate at once, so only the number of layers costs time. Supports lift the model by 5 mm, which adds 100 layers and 20 minutes.

## Sending a file and printing it

**From the browser to the printer, on the changes branch**

```text
actors: You | Browser | ChitUI | Printer
ChitUI -> Printer: Broadcasts "who is there?"
Printer --> ChitUI: Name, model and address
You -> Browser: Sign in and choose a file
Browser -> ChitUI: Uploads the file
ChitUI -> Printer: Sends it in parts, with a checksum
ChitUI --> Browser: Progress
You -> Browser: Press print
Browser -> ChitUI: Start this file
ChitUI -> Printer: Start command over the WebSocket
Printer --> ChitUI: Status and layer number
```

*Diagram: ChitUI sits in the middle: neither the browser nor an assistant talks to the printer itself.*

### What the start command looks like

A press on print becomes one small JSON message. This is the shape both branches send, with invented identifiers:

```json
{
  "Id": "a1b2c3",
  "Data": {
    "Cmd": 128,
    "Data": { "Filename": "vase.goo", "StartLayer": 0 },
    "RequestID": "4f0c9a7be2d1863c",
    "MainboardID": "000000000001",
    "TimeStamp": 1767225600,
    "From": 0
  },
  "Topic": "sdcp/request/000000000001"
}
```

`Cmd` is the order: 128 starts a print, 129 pauses, 130 stops and 131 resumes. `StartLayer` 0 means from the bottom. The printer answers on `sdcp/response/`, and from then on it reports its progress on `sdcp/status/` without being asked again.

## Letting an assistant help, without handing it the printer {#assistant}

`chitui_mcp.py` gives an AI assistant 19 tools: list printers and files, search for a model, prepare it, slice it, look at a layer or at the camera, send the file. You can ask "find me a small penguin and tell me how long it takes to print" and follow along on the Studio page.

Two tools are different. Starting and stopping a print ask you first:

[chitui_mcp.py](https://github.com/antoinebou12/ChitUI/blob/c3c024f9c7be5cd08b6dd70e8924fc67e105f8ee/chitui_mcp.py#L243-L252)

```python
@mcp.tool(annotations=CAREFUL)
async def start_print(file: Annotated[str, Field(description="File name as list_files or send_to_printer gives it")],
                      ctx: Context, printer: PrinterName = "") -> Any:
    """Start printing a file that is in the printer's own memory. The user is asked to confirm first."""
    found = await find_printer(printer)
    question = await agreed(ctx, f"Print {file} on {found['name']}?", "The build plate is empty and there is enough resin")
    if question:
        return question
    await chitui("POST", "/api/studio/print", json={"printer_id": found["id"], "filename": file})
    return f"{found['name']} is printing {file}. Follow it with list_printers."
```

- Lines 1: Marks the tool as one that needs care, for the app that shows it.
- Lines 6: The question goes to the person, not to the assistant. The box to tick is a promise about the real world: the plate is empty and there is enough resin.
- Lines 7-8: Newer apps show the question, then call the tool again with the answer.
- Lines 9: Only after a yes does the order leave.

*Diagram: An app that cannot show the question cannot start a print.*

The assistant signs in with a key you create on the page. It is shown once, only its fingerprint is stored, and it opens the printer and Studio functions but not the admin page.

This has a limit. The question lives in this small program, not in ChitUI. Another program holding the same key could start a print without asking, so treat the key like a password. Pausing and resuming do not ask either.

## A queue, one file after another

[app/printer_manager.py](https://github.com/antoinebou12/ChitUI/blob/c3c024f9c7be5cd08b6dd70e8924fc67e105f8ee/app/printer_manager.py#L760-L783)

```python
def queue_print(pid: str, filename: str):
    """Enqueue *filename*; start immediately if printer idle."""
    with printer_lock:
        if printers[pid]["machine_status"] not in ("PRINTING", "PAUSED"):
            # Idle → print immediately
            logger.info(f"Queue empty, starting {filename} on {pid}")
            _ws_send(pid, "START_PRINT", {"Filename": filename, "StartLayer": 0})
        else:
            # Add to queue
            job_queues[pid].append(filename)
            logger.info(f"Queued {filename} on {pid} (len={len(job_queues[pid])})")

    _broadcast_queue(pid)

def _start_next(pid: str):
    """Start the next print job in the queue."""
    with printer_lock:
        if job_queues[pid]:
            nxt = job_queues[pid].pop(0)
            logger.info(f"Auto‑starting next job {nxt} on {pid}")
            _ws_send(pid, "START_PRINT", {"Filename": nxt, "StartLayer": 0})

    _broadcast_queue(pid)
```

- Lines 3: A lock stops two requests from changing the queue at once.
- Lines 4-7: Printer not printing or paused: start right away.
- Lines 8-11: Busy: remember the file name for later.
- Lines 13: Tells every open page what is waiting.
- Lines 16-22: Called when the printer goes from printing to idle, it starts the oldest waiting file.

The Print button on the page does not use this queue. Only the web API can queue a file, with `"queue": true` in the request to `/api/printer/<id>/print`.

The queue lives in memory, so restarting ChitUI empties it. A resin printer also needs a person between jobs, to remove the part and check the tank. I would not queue prints without standing next to the machine.

The code decides that a print is finished with one test: the last report said "printing" and this one says "idle".

*Diagram: Only the direct step from printing to idle moves the queue.*

That short test has two surprises, as I read it. If the printer goes straight from printing to idle when you stop a print by hand, the next file starts, which is probably not what you wanted. And if it reports any other state in between, or if you stop from a pause, the queue stays still until you act.

Try it. The vase is printing and two files wait behind it. Stop the vase, start over, then stop it during a pause.

The queue never knows why a print ended. It only compares the last two reports, which is why stopping one part can launch the next.

## Run it

For the `changes` branch:

```bash
git clone -b changes https://github.com/antoinebou12/ChitUI.git
cd ChitUI
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python main.py
```

The page is on port 54780. Use Python 3.12: the README says 3.10 or newer, but on 3.13 one of the pinned libraries, gevent 24.2.1, failed to install on my Windows computer.

There is also a Dockerfile, which I did not try. Discovery works by broadcasting on the local network, so the container needs host networking, which means it shares the computer's network with no separation.

### What I checked {#checked}

The project has 61 tests. They open the real pages in a browser and talk to a pretend printer. On Windows with Python 3.12, 59 passed in one run. Two waited too long for the page on a busy computer, and passed when I ran them again on their own. I did not test this version with a real printer for this page.

![The Printers page on a phone, with the progress of the print at the top](https://antoineboucher.info/CV/blog/projects/notes/chitui/images/phone.webp "The same page on a phone.")

## Access and safety

| What | Detail |
| --- | --- |
| Network | UDP broadcast on port 3000 to find printers; HTTP and WebSocket to each printer on port 3030; the camera |
| Internet | Only for model libraries and for the first download of the AI model |
| Listening | All network interfaces, port 54780, plain HTTP |
| `master` | No login at all. Anyone who reaches the page can print and delete files |
| `changes` default login | `admin` / `admin` unless you set `ADMIN_PASSWORD`. Change it first |
| `changes` roles | The admin page is for admins. Printer actions are open to any signed-in user |
| Session key | Random at each start unless `SECRET_KEY` is set |
| Hardening missing | I found no protection against forged cross-site form posts |

Whoever controls this page controls a machine that heats, moves and uses a chemical resin. Keep it on your home network, do not expose it to the Internet, and use a VPN if you need it from elsewhere.

The branch declares a licence in its README but includes no licence file, and the original has none that GitHub detects.

The article [AI figurines and 3D printing](https://antoineboucher.info/CV/blog/posts/ai-figurines-3d-printing/) tells what happens before and after this page: from a photo to a painted object.


