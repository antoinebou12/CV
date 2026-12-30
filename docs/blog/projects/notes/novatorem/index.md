# novatorem: the song I am playing, as a picture

> A small web service that draws your current Spotify or Last.fm track as an animated card you can put in a GitHub profile.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/novatorem/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/novatorem/index.md
- Published: 2026-10-23
- Updated: 2026-12-29
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/novatorem
- Created: 2020-09-07. Last activity: 2026-09-03. Fork of novatorem/novatorem
- Commits: 141. Stars: 1. License: Unlicense
- Languages: Python 82%, Jinja 16%, HTML 2%



## A live picture on a static page

A GitHub profile is a Markdown file. It cannot run code. It can show an image, though, and nothing says the image has to be the same every time. novatorem is a tiny server that answers an image request with a freshly drawn card: album cover, title, artist and moving equalizer bars. My profile uses it, at [this address](https://novatorem-antoinebou13.vercel.app/api/spotify).

## Whose work is what

This is a fork of [novatorem/novatorem](https://github.com/novatorem/novatorem), mainly written by Andrew Novac with contributions from others, including AlexandrosAlexiou, Ethan Shoham and Lloyd Owen. The card, the templates, the Spotify and Last.fm clients and the redirect come from them.

My changes keep my copy running:

- a clear message when Spotify's refresh token has expired, instead of a broken image;
- a fallback to Last.fm meanwhile;
- scripts to renew the token and send it to Vercel without printing it;
- the Node version Vercel requires, the README and ignore rules for secret files.

## From request to card

**Drawing the card**

```text
actors: Profile page | Flask app | Spotify | Last.fm
Profile page -> Flask app: Asks for the image
Flask app -> Spotify: Trades the refresh token for access
Flask app -> Spotify: What is playing now?
Spotify --> Flask app: Track, or a recent one
Flask app -> Last.fm: Only if Spotify refuses the sign-in
Flask app -> Flask app: Takes colours from the album art
Flask app --> Profile page: An SVG card, cached one second
```

**SVG** is an image written as text: shapes, letters and CSS. That is why a server can build one with a template, and why the bars can move with no video. Each bar is a rectangle whose animation starts at a slightly different moment, so the row looks alive. The colours come from the album cover.

## Inside one real answer {#inside}

I asked my own copy for a card on December 24, 2026 and read what came back.

![A wide dark card: a square cover on the left, a song title and an artist on the right, and a row of coloured bars under them](https://antoineboucher.info/CV/blog/projects/notes/novatorem/images/card.webp "The card my server sent, with an invented song, artist and cover put in place of mine.")

The bars are 80 small shapes, and each one gets its own line of CSS. Here are the first three:

```css
.bar:nth-child(1) { animation-duration: 559ms, 45000ms; animation-delay: -3ms, -0ms; }
.bar:nth-child(2) { animation-duration: 548ms, 45000ms; animation-delay: -6ms, -562ms; }
.bar:nth-child(3) { animation-duration: 558ms, 45000ms; animation-delay: -9ms, -1125ms; }
```

The first pair of numbers is the bounce. The server varies its length at random by up to 10%, so neighbours drift apart. The second pair is a slow walk through the four cover colours, 45 seconds long, and each bar starts a little further along the walk. A negative delay means "as if it had already started", so nothing waits when the image appears.

The code would follow the tempo of the song if Spotify gave it one. In this answer the beat was 500 milliseconds and the energy 0.6, exactly the values the code falls back on when it has none.

Here is what the bars would do with a real tempo. Set your song, then press the button to stop or start them.

Energy changes the speed, not the height. An intense song bounces once per beat, and a calm one takes up to one and a half beats to do the same.

The whole answer is 155,273 characters long, and 76% of that is the album cover, written inside the image twice: once sharp, once for a blurred background that this version of the card hides. The cover has to travel inside, because a browser does not let an SVG used as a picture fetch other files.

A **refresh token** is a long-lived key that lets the server ask for short-lived access without you signing in again. According to the repository's notes, Spotify now ends it after six months.

## How it is put together

*Diagram: One route draws the card; the two music services are interchangeable behind it.*

## Staying up when a key expires

This function is the part I added to the request path.

[api/orchestrator.py](https://github.com/antoinebou12/novatorem/blob/5496fe08e19da0da1042236b2600e77b6df39f5d/api/orchestrator.py#L562-L584)

```python
def get_now_playing() -> dict[str, Any]:
    """
    Fetch now-playing data from the preferred service.

    Prefers Spotify when configured. If Spotify authentication fails and
    Last.fm is also configured, falls back to Last.fm so the widget stays up
    while a refresh token is renewed.
    """
    from . import lastfm, spotify
    from .exceptions import AuthenticationError

    if spotify.is_configured():
        try:
            return spotify.get_now_playing()
        except AuthenticationError:
            if lastfm.is_configured():
                return lastfm.get_now_playing()
            raise

    if lastfm.is_configured():
        return lastfm.get_now_playing()

    raise ServiceNotConfiguredError()
```

- Lines 9-10: Imported inside the function, so each service is loaded only when needed.
- Lines 12-14: Spotify comes first whenever it is configured.
- Lines 15-18: If the sign-in fails and Last.fm is set up, use it. Otherwise pass the error on, so the card can say what is wrong.
- Lines 20-23: With no Spotify, use Last.fm. With neither, say so.

Only sign-in errors trigger the fallback. A failure elsewhere still shows as an error card.

## What the card shows, case by case {#cases}

I ran the server on my computer with invented answers in place of Spotify and Last.fm, and asked it for a card in each situation:

| What happens | With Spotify only | With Last.fm as well |
| --- | --- | --- |
| A song is playing | The song | The song |
| Nothing is playing | One of the last ten songs, at random | The same |
| Nothing is playing, and the history is empty | **No picture at all** | The same |
| The refresh token has expired | A message that says how to renew it | The song from Last.fm |
| Spotify cannot be reached at sign-in | A message | The song from Last.fm |
| Spotify answers "error 500" | A message | The same message |

Two of these surprised me. When nothing plays, the card does not show the last song but any of the last ten: 40 requests gave me 10 different songs. Add `show_status=true` to the address and the card says "Recently played", which makes it honest.

The empty history is a real gap. The server prepares a message, "No tracks available", then sends it with code 204. That code means "there is no content", so the message is dropped on the way and the browser shows a broken picture. Code 200 would let it through. The expired token goes out with code 401, and a browser still draws that one.

## Run or host it

Copy `.env.example` to `.env`, fill one of the two services, then:

```bash
python start.py
```

The script makes a virtual environment, installs the requirements and opens a preview on `http://127.0.0.1:5000/preview`. To host it, the fork deploys to Vercel, where `/api/spotify` leads to the app. A `Procfile` and a Dockerfile are also there. The Dockerfile's version does not start: I loaded the app the way it does, and Python stopped with `attempted relative import with no known parent package`. It copies the content of `api/` instead of the folder. The `Procfile` names the app as `api.orchestrator:app`, and that way it loads.

Colours and layout are set in the address: `background_color`, `border_color`, `background_type`, `show_status` and `compact`.

## Access it needs

| It uses | For | What to know |
| --- | --- | --- |
| Spotify client id, secret and refresh token | Reading your playback | Permissions: currently playing and recently played |
| Last.fm API key and username | The other source | Read only |
| Ports 5000 and 8000 | Local server and sign-in callback | Spotify wants `127.0.0.1`, not `localhost` |
| A Vercel project | Hosting | Keys go in environment variables, never in the code |

## Limits

The card is public: anyone with the address sees what you play. Image caches, such as GitHub's, can also make the card lag behind your music.

Two settings deserve a change before you host a copy:

- **The certificate check is off.** Every call to Spotify is made with `verify=False`, including the one that carries your secret and your refresh token. The traffic is still encrypted, but nothing proves that Spotify is at the other end. Removing that option is enough.
- **The local preview is open to your network.** It listens on every address of your computer, with Flask's debug mode on. Use it on a network you trust.


