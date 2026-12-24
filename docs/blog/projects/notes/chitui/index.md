# ChitUI: a browser front end for resin printers

> A web page on your own network that finds SDCP resin 3D printers, sends them files and starts prints, with a forked branch that adds accounts.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/chitui/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/chitui/index.md
- Published: 2026-10-23
- Updated: 2026-12-24
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/ChitUI
- Created: 2025-05-01. Last activity: 2025-05-04. Fork of jangrewe/ChitUI
- Commits: 9. Stars: 0. License: -
- Languages: JavaScript 49%, HTML 25%, Python 23%, CSS 4%



## Printing without walking a USB stick around

A resin printer builds an object one thin layer at a time by shining light into a tank of liquid. Newer ones are on the network and speak a protocol called SDCP. ChitUI is a small program you run on a computer at home: open its page, pick the printer, send a file, press print.

ChitUI is Jan Grewe's project, and this repository is a fork. Two things live in it:

- The default branch, `master`, is the original code, unchanged.
- The `changes` branch is where my work is. In May 2025 I rebuilt the app around user accounts and more printer controls. I proposed it to the original project as pull request 5, which was still open when this page was written.

The rest of this page says which of the two it is talking about.

## The original app

## What the changes branch adds

| Area | `master` | `changes` |
| --- | --- | --- |
| Sign in | None | Accounts with admin and user roles, admin page |
| Print control | Start | Start, pause, resume, stop, and a waiting queue (through the web API only) |
| Finding printers | Broadcast at start | Per network interface, LAN scan, add by address |
| Camera | None | Passes the video of camera-equipped models through |
| Extra | | Scheduled jobs, database backups, API description page, `.goo` file viewer |
| Storage | Memory only | SQLite by default |

These are features present in the code. I did not run either branch or test them against a printer, and the branch is one weekend of fast work, so expect rough edges.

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
Browser -> ChitUI: `action_print`
ChitUI -> Printer: Start command over the WebSocket
Printer --> ChitUI: Status and layer number
```

*Diagram: ChitUI sits between the two: the browser never talks to the printer itself.*

The camera follows the same rule. ChitUI fetches the video from the printer and forwards it.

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

## Refusing strangers on the live channel

Protecting web pages is not enough when buttons also send messages over Socket.IO, a live two-way connection. The branch checks the login there too.

[app/socket_handlers.py](https://github.com/antoinebou12/ChitUI/blob/6c9c7301b5794da23fc3d94b4f095a96d3fe32ba/app/socket_handlers.py#L21-L33)

```python
@socketio.on('connect')
def handle_connect():
    """Handle client connection event."""
    if not current_user.is_authenticated:
        return False  # Reject connection

    logger.info(f"Client connected: {current_user.username}")
    emit('printers', printers)

    # Send active uploads
    for task_id, task in upload_progress.items():
        if task['status'] not in ['complete', 'error'] or task['progress'] < 100:
            emit('upload_progress', task)
```

- Lines 1-2: Runs when a browser opens the live connection.
- Lines 4-5: No signed-in user, no connection. Every later command travels over this connection.
- Lines 8: A newcomer immediately receives the known printers.
- Lines 10-13: Uploads already running are replayed, so a reloaded page picks up the progress bar.

## A queue, one file after another

[app/printer_manager.py](https://github.com/antoinebou12/ChitUI/blob/6c9c7301b5794da23fc3d94b4f095a96d3fe32ba/app/printer_manager.py#L641-L664)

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

The Print button on the page does not use this queue: it sends the start order right away, even if the printer is busy. Only the web API can queue a file, with `"queue": true` in the request to `/api/printer/<id>/print`.

The queue lives in memory, so restarting ChitUI empties it. A resin printer also needs a person between jobs, to remove the part and check the tank. I would not queue prints without standing next to the machine.

The code decides that a print is finished with one test: the last report said "printing" and this one says "idle".

*Diagram: Only the direct step from printing to idle moves the queue.*

That short test has two surprises, as I read it. If the printer goes straight from printing to idle when you stop a print by hand, the next file starts, which is probably not what you wanted. And if it reports any other state in between, or if you stop from a pause, the queue stays still until you act.

Try it. The vase is printing and two files wait behind it. Stop the vase, start over, then stop it during a pause.

The queue never knows why a print ended. It only compares the last two reports, which is why stopping one part can launch the next.

## Run it

For the branch with accounts, its README gives a Python setup (3.10 or newer):

```bash
git clone -b changes https://github.com/antoinebou12/ChitUI.git
cd ChitUI
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python main.py run
```

I took these from the repository and did not run them. The page is on port 54780. There is also a Dockerfile and a Compose file. Discovery works by broadcasting on the local network, so the container needs host networking, which means it shares the computer's network with no separation.

## Access and safety

| What | Detail |
| --- | --- |
| Network | UDP broadcast on port 3000 to find printers; HTTP and WebSocket to each printer on port 3030; camera on port 8899 |
| Listening | All network interfaces, port 54780, plain HTTP |
| `master` | No login at all. Anyone who reaches the page can print and delete files |
| `changes` default login | `admin` / `admin` unless you set `ADMIN_PASSWORD`. Change it first |
| `changes` roles | Adding users is admin only, but printer actions and the log are open to any signed-in user |
| Session key | Random at each start unless `SECRET_KEY` is set |
| Hardening missing | No protection against forged cross-site form posts |

Whoever controls this page controls a machine that heats, moves and uses a chemical resin. Keep it on your home network, do not expose it to the Internet, and use a VPN if you need it from elsewhere.

The branch declares a licence in its README but includes no licence file, and the original has none that GitHub detects.


