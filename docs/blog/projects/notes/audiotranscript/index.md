# AudioTranscript: split a recording and turn it into text

> A small Python command that cuts a WAV recording at the silences and sends each piece to a speech service, for people curious about transcription.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/audiotranscript/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/audiotranscript/index.md
- Published: 2026-10-23
- Updated: 2026-12-29
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/AudioTranscript
- Created: 2023-04-07. Last activity: 2023-12-15
- Commits: 6. Stars: 1. License: MIT
- Languages: Python 100%



## The idea

Speech recognition services usually work better, and accept requests more easily, on short pieces than on an hour of audio. Cutting every 30 seconds is easy but slices words in half. A better cut lands where nobody is talking.

This command-line program does that: it reads a WAV file, cuts it at the pauses, sends each piece to a recognition service and joins the answers. It is a short experiment in one file, with a second script that tries another model.

## Finding a silence: a small example

Sound level is measured here in *dBFS*, decibels relative to the loudest value the file can hold. 0 is the maximum, and quieter sounds are negative. Every 20 dB down divides the amplitude by 10.

The program does not use a fixed level for silence. It takes the file's average and adds an offset. With the command's default offset of −14:

- a recording averaging −20 dBFS counts anything under −34 dBFS as silence;
- a quieter one averaging −32 dBFS uses −46 dBFS.

An offset of −14 dB means about one fifth of the average amplitude (10 to the power −14/20 is 0.20). So a quiet recording and a loud one are cut in the same places. A silence must also last at least 500 ms, and up to 500 ms of it stays around each piece so words are not clipped.

Move the first slider toward −30: the breath at 12 seconds stops being a silence, then no pause is quiet enough and the recording stays whole. The third slider lowers the volume of everything, and the cuts do not move.

So when a cut looks wrong, these are the settings to touch:

| What you see | What to try |
| --- | --- |
| Pieces that are too long | A higher offset, such as `-s -10`, or a shorter silence, such as `-m 300` |
| Sentences cut in the middle | A longer silence, such as `-m 900` |
| A noisy room that never counts as silent | A higher offset, closer to 0 |

## What works, and what does not

| Item | State, from reading and running the code |
| --- | --- |
| Reading a WAV file and cutting at silences | Implemented with `pydub` |
| Saving the pieces to `audio-chunks/` | Implemented; the files are left there afterwards |
| Recognition | The code calls Amazon, although the README and docstrings say Google |
| `--language` | Accepted, then never passed to the recognition call |
| `--path` in the README | The file is a plain argument: `python main.py file.wav` |
| `ai.py` | A separate Whisper demo on a sample sound, not connected to the command |

There is a more serious gap. In the SpeechRecognition library, `recognize_amazon` starts a job and raises `TranscriptionNotReady` to say "ask again later". The program only catches `UnknownValueError`, so it stops on the first piece. The next section shows it happening.

## What happened when I ran it {#run}

I gave it a real recording: a podcast episode from this site, 111 seconds long, with two voices. First the cutting, with different settings:

| Setting | Pieces | Shortest | Longest |
| --- | --- | --- | --- |
| Default: `-m 500 -s -14` | 39 | 0.9 s | 6.6 s |
| `-m 300` | 54 | 0.9 s | 4.3 s |
| `-m 900` | 15 | 1.7 s | 14.6 s |
| `-s -10` | 46 | 0.9 s | 6.6 s |
| `-s -30` | 19 | 1.3 s | 12.7 s |

The promise about volume holds: with the same file 20 dB quieter, I got the same 39 pieces. Two other changes were less gentle:

- **Steady noise.** With a hiss at −34 dBFS under the voices, 36 pieces. With a slightly louder one, at −30, a single piece: the whole file. The noise had passed the threshold, and no pause counted any more. `-s -10` brought back 42 pieces.
- **A long silence at the end.** One minute of nothing after the voices lowers the average of the file, and so the threshold. The same speech then gives 36 pieces instead of 39.

Then the sending. A stand-in answered in place of Amazon, so nothing was uploaded and no account was needed. The library itself was the real one, version 3.19.

**What the program really does with the first piece**

```text
actors: main.py | SpeechRecognition | Storage | Transcribe
main.py -> SpeechRecognition: Piece 1
SpeechRecognition -> Storage: Uploads it
SpeechRecognition -> Storage: Makes it readable by everyone
SpeechRecognition -> Transcribe: Starts a job, in `en-US`
SpeechRecognition --> main.py: `TranscriptionNotReady`
main.py -> main.py: Stops, with 38 pieces left
```

The library deletes the upload when it hands over the finished text. The program never comes back for that text, so nothing deletes the file. On a real account that accepts public files, the start of your recording would stay there, open to anyone who has its address.

### What a repair needs

```python
job, sound = f"piece-{i}", audio_listened
while True:
    try:
        text, confidence = r.recognize_amazon(sound, job_name=job, **aws)
        break
    except sr.exceptions.TranscriptionNotReady:
        sound = None       # the job is running: only ask for its result
        time.sleep(10)
```

Three things change: each piece gets its own job name, the program asks again without sending the sound twice, and it takes apart the pair that comes back, the text and its confidence. With the stand-in, the ten pieces of a 20 second extract all came back, and every upload was deleted. I have not tried it on a real account.

## What should happen

**Transcribing a file**

```text
actors: You | main.py | pydub | Amazon
You -> main.py: `python main.py talk.wav`
main.py -> pydub: Load the file and split at silences
pydub --> main.py: A list of chunks
main.py -> main.py: Saves each chunk as a WAV file
main.py -> Amazon: Sends a chunk with your AWS keys
Amazon --> main.py: Text for that chunk
main.py -> main.py: Adds it to the full text
main.py --> You: Prints the whole transcript
```

## How it is put together

*Diagram: The cutting happens on your machine. The words are recognized on Amazon's side.*

*Diagram: The threshold follows the loudness of each file, so one setting suits quiet and loud recordings.*

The split itself is one call:

```python
chunks = split_on_silence(sound, min_silence_len=min_silence_len,
                          silence_thresh=sound.dBFS + silence_thresh, keep_silence=keep_silence)
```

## The loop that does the work

[main.py](https://github.com/antoinebou12/AudioTranscript/blob/91b458e4385f0be729d8af54d8b500dc9d00a274/main.py#L58-L83)

```python
with console.status("[bold green]Transcribing...") as status:
    whole_text = ""
    for i, audio_chunk in track(enumerate(chunks, start=1), total=len(chunks)):
        chunk_filename = os.path.join(folder_name, f"chunk{i}.wav")
        audio_chunk.export(chunk_filename, format="wav")

        console.print(f"Processing chunk {i} of {len(chunks)}")

        with sr.AudioFile(chunk_filename) as source:
            audio_listened = r.record(source)
            try:
                console.print("Recognizing...")
                if not os.getenv("AWS_ACCESS_KEY_ID") or not os.getenv("AWS_SECRET_ACCESS_KEY") or not os.getenv("AWS_BUCKET_NAME"):
                    raise Exception("AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY and AWS_BUCKET_NAME must be set in .env file")
                text = r.recognize_amazon(audio_listened,
                                          region="us-east-1",
                                          access_key_id=os.getenv("AWS_ACCESS_KEY_ID"),
                                          secret_access_key=os.getenv("AWS_SECRET_ACCESS_KEY"),
                                          bucket_name=os.getenv("AWS_BUCKET_NAME"),
                                          job_name="speech-recognition-cli2-job",
                                          file_key="speech-recognition-cli",
                                          )
            except sr.UnknownValueError:
                text = ""

            whole_text += f"{text} "
```

- Lines 1-2: Shows a spinner and starts an empty transcript.
- Lines 3: Numbers the chunks from 1 and draws a progress bar.
- Lines 4-5: Writes each chunk to its own WAV file.
- Lines 9-10: Reads it back into the form the recognition library expects.
- Lines 13-14: Stops with a clear message if the three AWS settings are missing.
- Lines 15-22: Calls Amazon with a fixed region, job name and file key. Two runs at once would share those names.
- Lines 23-24: Only "I did not understand" is caught.
- Lines 26: Joins the pieces with a space. No timestamps are kept.

## Run it

The first three lines follow the repository. I ran the last one on my own file, with the stand-in described above: it cuts, sends the first piece and stops.

```bash
git clone https://github.com/antoinebou12/AudioTranscript.git
cd AudioTranscript
pip install -r requirements.txt python-dotenv
python main.py talk.wav -m 700 -s -16
```

`main.py` imports `dotenv`, which `requirements.txt` does not list. The README's clone address is a placeholder. A `.env` file holds `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY` and `AWS_BUCKET_NAME`. `ai.py` needs `transformers`, `datasets` and `torch`, and downloads the large Whisper model.

## Access it needs, and what to watch

| It uses | For | What to be careful about |
| --- | --- | --- |
| AWS keys in `.env` | S3 and Transcribe | Use a user limited to those two services and one bucket. Never commit the file |
| Network | Uploading audio | Your recording leaves your machine |
| An S3 bucket | Temporary storage for the job | The library's code asks for the uploaded file to be publicly readable. Buckets that block this refuse it |
| Local disk | `audio-chunks/` | Delete the pieces when you are done |
| Money | AWS bills | Transcription and storage are paid services |

Do not send recordings of other people without their consent.

## Limits and lessons

The library always sends `en-US` as the language, so the command's default of `es-co` has no effect. A library call is part of your program: reading it shows the upload, the public access request and the "not ready" answer that the small script does not mention. Recognition on your own machine, as `ai.py` begins to try, would keep the audio private.

## Where to look in the code

- [`main.py`](https://github.com/antoinebou12/AudioTranscript/blob/main/main.py): the whole command.
- [`ai.py`](https://github.com/antoinebou12/AudioTranscript/blob/main/ai.py): the Whisper demo.
- [`requirements.txt`](https://github.com/antoinebou12/AudioTranscript/blob/main/requirements.txt): the listed packages.


