# Maestro: from a page of sheet music to a MIDI file

> A team web app that reads a scanned score with Audiveris and returns a MIDI file, with my fork's work on containers, CI and the backend.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/maestro/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/maestro/index.md
- Published: 2026-10-23
- Updated: 2026-12-25
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/Maestro
- Created: 2024-08-14. Last activity: 2024-08-19. Fork of MaestroETS/PFE008
- Commits: 147. Stars: 0. License: AGPL-3.0
- Languages: Java 47%, TypeScript 32%, Python 16%, Dockerfile 3%, HTML 1%



## Hearing a score you cannot play

A picture of sheet music is silent. To hear it, someone has to read the notes and type them into a music program. Maestro tries to do that reading for you: upload a PDF, PNG or JPG, say how fast it should go, and get back a MIDI file, which is a list of notes and timings that music software can play.

It is meant for a musician or a student with a printed or scanned page and no patience for retyping. The hard part is optical music recognition, the reading of symbols from an image. The project does not invent it. It calls [Audiveris](https://github.com/Audiveris/audiveris), an existing open source engine, and builds a web application around it.

![Maestro web page: a box to drop a music sheet, and options for tempo and measure](https://antoineboucher.info/CV/blog/projects/notes/maestro/images/app.webp "The app: drop a music sheet, choose the tempo, get a MIDI file.")

## Who made what

Maestro started as a final-year project at ÉTS, in the [team repository](https://github.com/MaestroETS/PFE008), by JereDacosta, Alfech, CharliePoncsak, PrimePhil and XJeanson. This page describes their application.

My fork adds commits from August 2024: separate container images for the frontend and the backend, a Compose file, a CI workflow, and changes to the upload controller, its tests, the MIDI script, the browser client and the backend guide.

## From picture to notes

**One conversion**

```text
actors: Musician | Web page | Server | Audiveris | music21
Musician -> Web page: Drops a score and sets tempos
Web page -> Server: Sends file and tempos
Server -> Server: Checks size and real file type
Server -> Audiveris: Reads the picture
Audiveris --> Server: MusicXML, the score as data
Server -> music21: Turns it into MIDI, adds tempos
music21 --> Server: MIDI file
Server --> Web page: File download
```

*Diagram: The browser page only talks to the server. The server runs two other programs and passes files between them.*

| Part | Built with |
| --- | --- |
| Web page | React and TypeScript, in English and French |
| Server | Java 22 and Spring Boot, built with Gradle |
| Score reading | Audiveris, run as a command |
| MIDI writing | Python 3.12 and [music21](https://www.music21.org/) |

## Do not trust the file name

[backend/src/main/java/PFE008/backend/ConvertController.java](https://github.com/antoinebou12/Maestro/blob/6dca488e6e0e6bc444d3e57d6d3d62bad4ca4783/backend/src/main/java/PFE008/backend/ConvertController.java#L57-L71)

```java
// Check file size (under 10MB)
if (multipartFile.getSize() > 10485760) { // 10MB
    return ResponseEntity.status(HttpStatus.BAD_REQUEST)
            .body("File is too large. The maximum allowed file size is 10MB.");
}

// Check the file signature
if (!FileUtil.isValidFile(multipartFile)) {
    return ResponseEntity.status(HttpStatus.BAD_REQUEST)
            .body("Invalid file type. Accepted file types are: PDF, JPG, JPEG, PNG.");
}

// Save input file
String fileExtension = "." + StringUtils.getFilenameExtension(multipartFile.getOriginalFilename());
Path filePath = FileUtil.saveFile(fileExtension, multipartFile, "In");
```

- Lines 1-5: Files over 10 MB are refused before any heavy work.
- Lines 7-11: The type is read from the first bytes of the file, so renaming a file does not fool the check.
- Lines 13-15: The file is saved under a random eight-character name, so two uploads do not collide.

Try to get a file past these checks. Change what it contains, then change its name.

The content decides who gets in, but line 14 still trusts the name for the ending. A PNG called `sonata.pdf` is saved as a PDF, and a file without an ending is saved as `.null`. Using the type found on line 8 would settle both. I found this by reading the code, not by sending files to the app.

## Tempo without overwriting the composer

A score often prints its own speed. The script adds yours only where a measure has none.

[backend/src/main/MxlToMidi.py](https://github.com/antoinebou12/Maestro/blob/6dca488e6e0e6bc444d3e57d6d3d62bad4ca4783/backend/src/main/MxlToMidi.py#L20-L40)

```python
def apply_tempo_to_part(part, measure_number, metronome_mark):
    measure = part.measure(measure_number)
    if measure and not measure.getElementsByClass(tempo.MetronomeMark):
        measure.insert(0, metronome_mark)
        print(f"Inserted custom tempo {metronome_mark.number} at measure {measure_number} in part {part.id}")

def apply_custom_tempos(score, custom_tempos):
    try:
        tempo_marks = json.loads(custom_tempos)
    except json.JSONDecodeError as e:
        print(f"Error parsing custom tempos JSON: {e}")
        sys.exit(1)

    with ThreadPoolExecutor() as executor:
        for mark in tempo_marks:
            measure_number = mark.get('measure')
            tempo_value = mark.get('tempo')
            if measure_number is not None and tempo_value is not None:
                metronome_mark = tempo.MetronomeMark(number=tempo_value)
                for part in score.parts:
                    executor.submit(apply_tempo_to_part, part, measure_number, metronome_mark)
```

- Lines 1-5: Insert a tempo mark in one measure of one instrument, unless a mark is already there.
- Lines 7-12: The page sends a JSON list; a broken list stops the script.
- Lines 14-21: Each entry is a measure and a speed in beats per minute, applied to every part.

## What the reader makes of a real line

The team drew ten small scores to test the reader. This is the first line of the fifth, which is about speed.

![Four measures of music on two staves, marked in order: dotted eighth note equals 200, dotted eighth equals quarter, Swing, Allegretto](https://antoineboucher.info/CV/blog/projects/notes/maestro/images/test-score.webp "The first line of the team's test score 05.")

The repository also keeps what Audiveris read from it. The script then looks for a speed in that text, either a number after an equals sign or an Italian word it knows:

| Printed | What Audiveris wrote down | Speed the script keeps |
| --- | --- | --- |
| Dotted eighth = 200 | `= 200` | 200 |
| Dotted eighth = quarter | `= J` | None, `J` is not a number |
| Swing | `Swing` | None, not a speed |
| Allegretto | `Allegretto` | 120, from its table |

The first row hides a mistake that is easy to miss. The little note before the equals sign is lost. The script therefore counts 200 quarter notes a minute, where the composer asked for 200 dotted eighths, which is 150 quarters. That measure would play a third too fast, and no error message would say so. This table comes from reading the file and the script, not from running them.

## Where the fork stands {#limits}

I checked this by reading the code; I did not build or run it.

- At its current head, my fork does not build: the controller calls `getFileAsResource` as a static method, but it is not one.
- The MIDI script calls a function, `mxl_to_midi`, that was removed during my cleanup, so conversion would stop there.
- The Compose file mounts the local `backend` folder over the one built inside the image, which hides the build.
- The original team repository has neither of the first two changes. Start there.

Other limits apply to both:

- The server builds shell commands from values sent by the browser, and accepts requests from any web page. Keep it on your own computer and never expose it to the Internet.
- Temporary files are removed with Windows-style paths, so they stay behind on Linux.
- The page expects errors as JSON, but the server answers in plain text.
- The form's force option for tempos is not used by the script.
- Recognition depends on the scan. A crooked or handwritten page can give wrong notes, so listen before trusting it.

## Try the original

The team's Dockerfile gives this route. I did not run it, and its downloads may have moved since 2024.

```bash
git clone https://github.com/MaestroETS/PFE008.git
cd PFE008
docker build -t maestro .
docker run -p 127.0.0.1:3000:3000 -p 127.0.0.1:8080:8080 maestro
```

Then open `http://localhost:3000`. The addresses above keep both ports on your machine.

| Needed | Why |
| --- | --- |
| Docker and several gigabytes of disk | Java, Node, Python and Audiveris go into the image |
| Internet during the build | Downloads those tools |
| Ports 3000 and 8080 | Web page and server |

No account or key is needed. The license is AGPL: if you change the program and offer it to others over a network, you must share your source.

## Sources {#sources}

- [My fork](https://github.com/antoinebou12/Maestro)
- [Team repository](https://github.com/MaestroETS/PFE008)
- [My changes compared with the team's](https://github.com/antoinebou12/Maestro/compare/MaestroETS:main...antoinebou12:main)
- [Backend guide](https://github.com/antoinebou12/Maestro/blob/main/backend/README.md)


