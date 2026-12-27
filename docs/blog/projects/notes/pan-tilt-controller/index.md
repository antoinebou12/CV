# Pan-Tilt-Controller: aim a motorized mount from the keyboard

> Small Python 2 tools that steer a PTU-46-17.5 pan-tilt unit over a serial port, from a window, the arrow keys or a text prompt.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/pan-tilt-controller/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/pan-tilt-controller/index.md
- Published: 2026-10-23
- Updated: 2026-12-26
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/Pan-Tilt-Controller
- Created: 2017-04-24. Last activity: 2018-07-08 (archived)
- Commits: 13. Stars: 2. License: -
- Languages: Python 100%



## A motorized neck for a camera

A pan-tilt unit is a motorized mount: pan turns it left and right like shaking your head, tilt moves it up and down like nodding. The one here is a PTU-46-17.5, and it takes short text commands over a serial cable. `pp100` means "go to pan position 100", `tp0` means "go to tilt position 0".

Typing those by hand gets old quickly. This 2017 project wraps them in a small window.

## Three ways in

| Program | What it is |
| --- | --- |
| `pantiltcontroller.py` | The main window, written with PyQt5: two number fields, OK, Reset, a reply log and an arrow-button dialog (Ctrl+O) |
| `PTC-command.py` | A prompt that forwards each typed line and prints the answer |
| `old/PTC.py` | An earlier screen made with Kivy |

*Diagram: All three programs end at the same serial port, and only one can hold it at a time.*

## One click, one small move

**Clicking the ▶ button**

```text
actors: You | Window | Serial port | Pan-tilt unit
Window -> Serial port: Opens COM3 and sends setup commands
Serial port -> Pan-tilt unit: Speeds, go to centre, limits
You -> Window: Click ▶ in the arrow dialog
Window -> Window: Adds 5 to the pan target
Window -> Serial port: `pp5`
Serial port -> Pan-tilt unit: Turns to position 5
```

The program remembers the position it asked for. It does not read back where the unit really is.

## How far is "100"?

The unit counts in motor steps, not in degrees. This model turns by about 0.051 degrees per step, so the numbers in the code can be turned into angles:

| Sent by the program | In degrees, about |
| --- | --- |
| One click on an arrow button, 5 steps | 0.26 |
| `pp100` | 5 |
| `pxu1500` and `pnu-1000`, the pan limits | 77 one way, 51 the other |
| `txu585` and `tnu-850`, the tilt limits | 30 one way, 44 the other |

This explains the two ways of driving it. The arrows are for fine aim: turning 45 degrees with the buttons takes about 175 clicks. For anything bigger, you type the position.

Try both. Press ▶ a few times, then send 875 with OK. After that, press an arrow again. If you have a keyboard, compare the ▲ button with the up key: the key sends two commands, and [the reason is below](#twice).

The program keeps only the last number it asked for. Type a position and that number becomes text, so the arrows stop working until Reset. Ask for 1600 and the program believes it, whatever the unit did.

## The arrow keys

An "event filter" lets a program look at every key press before the normal widgets do.

[pantiltcontroller.py](https://github.com/antoinebou12/Pan-Tilt-Controller/blob/b565efdf9d3fc83096d18c667b6d7a7e21383377/pantiltcontroller.py#L51-L72)

```python
if event.type() == QEvent.KeyPress:
    #print(event.key())
    if event.key()== 16777235:  # QtCore.Qt.Key_Escape is a value that equates to what the operating system passes to python from the keyboard when the escape key is pressed.
        #print 'up'
        positionTilt = int(positionTilt + 5)
        #print 'tp' + str(positionTilt) + '\r\n'
        ser.write('tp' + str(positionTilt) + '\r\n')
    elif event.key() == 16777237:
        #print 'down'
        positionTilt = int(positionTilt - 5)
        #print 'tp' + str(positionTilt) + '\r\n'
        ser.write('tp' + str(positionTilt) + '\r\n')
    elif event.key() == 16777234:
        #print 'left'
        positionPan = int(positionPan - 5)
        #print 'pp' + str(positionPan) + '\r\n'
        ser.write('pp' + str(positionPan) + '\r\n')
    elif event.key() == 16777236:
        #print 'right'
        positionPan = int(positionPan + 5)
        #print 'pp' + str(positionPan) + '\r\n'
        ser.write('pp' + str(positionPan) + '\r\n')
```

- Lines 1: Only key presses are handled.
- Lines 3-7: 16777235 is Qt's number for the up arrow: the tilt target grows by 5 and is sent as `tp`.
- Lines 8-12: Down arrow: the target shrinks by 5.
- Lines 13-17: Left arrow does the same for pan, with `pp`.
- Lines 18-22: Right arrow adds 5 to pan.

One thing to watch: the on-screen buttons are wired the other way for tilt. The up button subtracts 5 while the up key adds 5. Test which way the unit moves before trusting either.

## One key press, two commands or four {#twice}

Reading that code, you would say that one key press sends one command. It sends more. The filter is installed on the whole application, and Qt shows it the same press again at each stop. The window gets it first, then the widget you are typing in. If that widget has no use for the key, Qt hands it to the parents, and the filter sees it there too.

I rebuilt the window's layout with the same filter, then pressed each arrow once:

| Where the cursor is | Key | Commands sent | Total move |
| --- | --- | --- | --- |
| In the Pan or Tilt box | Up or down | 4 | 20 steps, about 1 degree |
| In the Pan or Tilt box | Left or right | 2 | 10 steps |
| In the reply log, on a button or in the arrow dialog | Any arrow | 2 | 10 steps, about half a degree |

A text box keeps left and right for its own cursor, so those keys stop there. It has no use for up and down, which is why they travel further.

**One press of the up key, in the Pan box**

```text
actors: You | Window | Pan box | Form | Main window
You -> Window: Press the up key once
Window -> Window: Filter sends `tp5`
Window -> Pan box: Passes the key on
Pan box -> Pan box: Filter sends `tp10`
Pan box -> Form: No use for it
Form -> Form: Filter sends `tp15`
Form -> Main window: No use for it
Main window -> Main window: Filter sends `tp20`
```

The repair is one more condition: act only when the key reaches the widget that has the cursor.

```python
if event.type() == QEvent.KeyPress and source is QApplication.focusWidget():
```

With that line, each of the 24 presses I tried sent exactly one command. The on-screen buttons never had the problem.

I tested with Qt 6.10 and no motor, because the original needs Python 2.7. Qt 5, which the program uses, passes keys along in the same way, but I have not run it on that version.

## Typing a position

[pantiltcontroller.py](https://github.com/antoinebou12/Pan-Tilt-Controller/blob/b565efdf9d3fc83096d18c667b6d7a7e21383377/pantiltcontroller.py#L192-L204)

```python
def buttonClick(self, button):
    global positionPan
    global positionTilt
    if button ==  self.ok:
        panText = self.pan.text()
        tiltText = self.tilt.text()
        panInput = str('pp' + panText)
        tiltInput = str('tp' + tiltText)
        ser.write(panInput + '\r\n')
        ser.write(tiltInput + '\r\n')
        positionPan = panText
        positionTilt = tiltText
        self.textBox()
```

- Lines 4-7: Glues the letters `pp` or `tp` to whatever was typed. Nothing checks that it is a number.
- Lines 8-9: Sends each command with the end-of-line the unit expects.
- Lines 10-11: Remembers the typed values, but as text: an arrow key pressed right after should fail, because it adds a number to them.
- Lines 13: Reads the reply after a one second wait and adds it to the log.

## Running it

This is old, Windows-only code. It needs Python 2.7, pyserial, PyQt5 and pywin32 (used to size the window). The README still lists Kivy, which only the old version uses. The port is fixed to COM3, so change it in the source if yours differs.

```bash
python pantiltcontroller.py
python PTC-command.py
```

These are the README's commands. I did not run the programs themselves, and the packaged download it mentions is not in the repository.

## Before you plug in motors

- The window moves the hardware as soon as it starts: it sends the unit to position 0 on both axes before you click anything. (The `rd` it also sends is not a reset. In the maker's command list, it turns off the automatic reset at power-up.) Clear the space around it first.
- Soft limits are sent at startup, but the two programs disagree: tilt from -850 to 585 in the window, -900 to 900 in the prompt, with slightly different command names.
- The README's example labels the pan limits the other way round from the code. Check the unit's manual before typing limit commands.
- There is no stop button. Keep the power switch within reach.
- The program needs no network and no account, only access to the serial port.

The repository is archived, so treat it as a record of how to talk to this unit, and a starting point if you port it to Python 3, where serial writes need bytes.


