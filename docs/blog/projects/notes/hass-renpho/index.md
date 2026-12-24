# hass_renpho: body scale readings in Home Assistant

> A Home Assistant integration that fetches Renpho scale measurements from the maker's cloud and shows them as sensors, for people who run their own smart home.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/hass-renpho/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/hass-renpho/index.md
- Published: 2026-10-23
- Updated: 2026-12-24
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/hass_renpho
- Created: 2023-09-05. Last activity: 2026-06-08. Fork of neilzilla/hass-renpho
- Commits: 262. Stars: 14. License: -
- Languages: Python 100%



## Why it exists

A Renpho scale sends your weigh-in to your phone, and the phone sends it to Renpho's servers. The numbers then live inside the maker's app. Home Assistant, the program many people use to run their smart home, cannot see them.

This integration goes and gets them. It signs in to the same cloud the app uses, asks for your latest measurements and turns each one into a sensor. A sensor can be charted over months, shown on a wall tablet or used in an automation.

## Whose work it is

The integration started with [neilzilla/hass-renpho](https://github.com/neilzilla/hass-renpho), along with the reverse engineering of the app's API that its author describes on his blog. I work from a fork. I am listed as a code owner, most commits in the fork are mine, and much of that work went back upstream through merged pull requests. My part covers things such as the setup screen, the proxy option, the fallback when Renpho returns no scale users, and the small web API used to test an account.

## What works, and what may not

Read this before installing. The integration talks to the API of the **older** Renpho app, not Renpho Health. The README says so, and also says there are reports of it not working at all now. I have not checked it against the live service for this page.

| Piece | What the code does |
| --- | --- |
| Setup | A screen in Home Assistant, or a few lines in `configuration.yaml` |
| Measurements | Weight, BMI, body fat, water, muscle, bone, basal metabolism, resistance readings and more |
| Body measures | Girth values and girth goals you entered in the app |
| Units | Kilograms or pounds for weights |
| Accounts | One Renpho account and one scale user per Home Assistant |

There are 78 sensor definitions. Many stay empty, because a given scale only measures part of them. These are estimates from a consumer device, not medical measurements.

## From a weigh-in to a sensor

Renpho does not push anything to Home Assistant. The integration has to ask, on a timer. This is called polling: like checking the mailbox every few minutes because the carrier never rings.

**One setup, then one refresh**

```text
actors: You | Home Assistant | Renpho client | Renpho cloud
You -> Home Assistant: Email, password, refresh delay
Home Assistant -> Renpho client: Check these credentials
Renpho client -> Renpho cloud: Sign in, password encrypted
Renpho cloud --> Renpho client: Session key and account id
== Every refresh
Home Assistant -> Renpho client: Get the latest data
Renpho client -> Renpho cloud: Measurements, girths, goals
Renpho cloud --> Renpho client: Lists of records
Renpho client --> Home Assistant: Values for each sensor
```

The session key works like a coat check ticket. You show your password once, get a ticket, and show the ticket afterwards. When Renpho answers that the ticket is no longer good (status `40302`), the client signs in again and retries.

Try the timer. You weigh yourself at 7:08, take off your shoes and weigh yourself again a minute later. Change the delay and watch which numbers arrive.

The integration keeps only the newest weigh-in of each answer, so two of them between two rounds become one. A short delay catches both and is on time, but it asks thousands of times a day for something that changes once.

## The parts

*Diagram: One client class does all the talking to Renpho. The web explorer is a separate program with its own copy of that logic.*

Home Assistant integrations usually share one object, the coordinator, which fetches data once for all sensors. Without it, 78 sensors would each call the cloud. Here the coordinator runs the three requests, and the sensors read from what the client kept in memory.

## Setting it up, step by step

*Diagram: What the setup screen does before anything is saved. A wrong password or a dead proxy stops it here.*

## Asking on a timer

[custom_components/renpho/coordinator.py](https://github.com/antoinebou12/hass_renpho/blob/b38c9dfa5416e5c1d09619d963b7bfaac238494b/custom_components/renpho/coordinator.py#L39-L68)

```python
async def _async_update_data(self):
    """Fetch data from API."""
    try:
        if hasattr(asyncio, "timeout"):
            async with asyncio.timeout(self._refresh):
                await self.api.get_measurements()
                await self.api.list_girth()
                await self.api.list_girth_goal()
        else:
            import async_timeout

            async with async_timeout.timeout(self._refresh):
                await self.api.get_measurements()
                await self.api.list_girth()
                await self.api.list_girth_goal()

        if self.hass.data.get(CONF_USER_ID) is None and self.api.user_id is not None:
            self.hass.data[CONF_USER_ID] = self.api.user_id

        self._last_updated = datetime.now()
    except asyncio.TimeoutError:
        _LOGGER.error("Timeout error fetching data from Renpho API.")
        raise UpdateFailed("Timeout error occurred while fetching data.")
    except asyncio.CancelledError:
        _LOGGER.error("Task was cancelled, possibly during shutdown.")
        # Don't raise UpdateFailed for CancelledError as it's a normal part of operation
    except Exception as e:
        _LOGGER.error(f"Error fetching data from Renpho API: {e}")
        raise UpdateFailed(f"Error fetching data: {e}") from e
```

- Lines 1: Home Assistant calls this method each time the delay has passed.
- Lines 3-8: All three requests share one time limit, equal to the refresh delay. A slow round never overlaps the next one.
- Lines 10-16: The same thing for older Python versions, which lack `asyncio.timeout`.
- Lines 18-19: Remembers the account id found at sign-in, if you did not give one.
- Lines 22-24: A timeout is reported as `UpdateFailed`, the signal Home Assistant understands.
- Lines 25-27: Stopping Home Assistant cancels the task. That is not an error worth a failed state.

One detail matters when you debug. `get_measurements` and the two girth methods catch their own errors and return nothing. So a refused request often shows up as a line in the log and old or empty values, not as a failed update.

## Picking the right body measure

Girth records are a history, and a record often fills only some fields. A waist measured in May and an arm measured in June can live in different records.

[custom_components/renpho/api_renpho.py](https://github.com/antoinebou12/hass_renpho/blob/b38c9dfa5416e5c1d09619d963b7bfaac238494b/custom_components/renpho/api_renpho.py#L692-L701)

```python
elif metric_type == METRIC_TYPE_GIRTH:
    if self._last_updated_girth is None or self.girth_info is None:
        await self.list_girth()
    if self.girth_info:
        valid_girths = sorted([g for g in self.girth_info if getattr(g, f"{metric}_value", 0) not in (None, 0.0)], key=lambda x: x.time_stamp, reverse=True)
        for girth in valid_girths:
            value = getattr(girth, f"{metric}_value", None)
            if value not in (None, 0.0):
                return value
        return None
```

- Lines 2-3: Fetches the girth list only if nothing is in memory yet.
- Lines 5: Keeps the records where this measure is filled, newest first. `neck` becomes the field `neck_value`.
- Lines 6-9: Returns the first real value. Zero means "not measured" here, so it is skipped.
- Lines 10: No record has it: the sensor stays empty.

## Install

You need a Renpho scale, an account for the older app and Home Assistant. The README installs through HACS, the community add-on store, or by hand:

```bash
git clone https://github.com/antoinebou12/hass_renpho
cp -r hass_renpho/custom_components/renpho <config_dir>/custom_components/
```

Restart Home Assistant and add the Renpho integration from its settings. The YAML way also works:

```yaml
renpho:
  email: you@example.com
  password: !secret renpho_password
  refresh: 600

sensor:
  platform: renpho
```

These steps come from the README and the code; I did not run them for this page. `!secret` is standard Home Assistant: the password goes in `secrets.yaml`, not in the main file. Choose a delay of several minutes. The setup screen proposes 60 seconds, the README's example uses 600, and the code sets no minimum. The README warns that asking too often can get you blocked.

## Access and privacy

This handles health data, so look at where it goes.

| It uses | For | What to know |
| --- | --- | --- |
| Renpho email and password | Signing in | The password is encrypted with the app's public key before it is sent, inside HTTPS. Home Assistant still stores it |
| Outbound HTTPS | `renpho.qnclouds.com` | No port is opened on your side |
| Optional proxy | Networks Renpho rejects | Your sign-in goes through it. Use one you control |
| `httpbin.org` | Testing the proxy | A third-party site, called over plain HTTP, without your credentials |

Signing in from Home Assistant also signs you out of the phone app.

Two cautions from reading the code. The setup step writes everything you typed, password included, to the log when debug logging is on, so do not share those logs without cleaning them. And the session key travels in the address of each request, a habit inherited from the app's API.

## The web API for testing

The `api` folder is a FastAPI program that exposes the same Renpho calls with a documentation page at `/docs`, handy to see what your account returns. It is hosted on Vercel and linked from the README. Sending your password to a hosted page means trusting whoever runs it, so running your own copy is safer.

To host it you need `RSA_PRIVATE_KEY` and `RSA_PUBLIC_KEY` in the environment: it can issue an access key that holds your email and password, encrypted. That route takes the two as query parameters, which web servers tend to log, and the API accepts calls from any web origin. Keep your copy private. The Dockerfile in that folder does not look ready: it copies a path that is not in its build context and starts `unicorn` where `uvicorn` is meant.

## When setup says it cannot connect

The setup screen has one message, "cannot connect", for several different problems. The Home Assistant log is more precise. Look there for one of these lines:

| In the log | What it means | What to try |
| --- | --- | --- |
| `Email was not registered` | Renpho does not know this address | Use the address of the older Renpho app. An account in the newer Renpho Health app is a separate matter |
| `Bad Password or Internal Server Error` | Renpho gives the same answer for both | Type the password again, then wait and retry |
| `Proxy check failed` | The proxy did not answer, and Renpho was never asked | Test without the proxy, or fix its address |
| `No users found` | Sign-in worked, but no profile came back | Open the phone app and check that the scale has a profile |

If setup works and the sensors empty out later, start with the refresh delay. The README warns that asking too often can get you blocked.

## What is still open

The README's roadmap lists two items: support more of the user profile, and find a way to stop Home Assistant from logging the phone out. The bigger open question is the move to Renpho Health, which this code does not support.


