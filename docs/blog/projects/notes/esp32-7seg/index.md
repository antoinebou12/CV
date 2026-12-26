# ESP32-7SEG: a Wi-Fi countdown on four digits

> Firmware and an Android app that turn an ESP32 board and a four-digit display into a countdown timer and stopwatch you control over Wi-Fi.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/esp32-7seg/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/esp32-7seg/index.md
- Published: 2026-10-23
- Updated: 2026-12-24
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/ESP32-7SEG
- Created: 2024-02-13. Last activity: 2026-12-16
- Commits: 30. Stars: 1. License: MIT
- Languages: Kotlin 58%, C++ 40%, C 2%



## A timer you set from across the room

A kitchen timer makes you walk to it. This one sits where everyone can read it, and you start it from your phone. An ESP32, a small and cheap board with Wi-Fi built in, drives a four-digit display like the ones on an alarm clock, showing minutes and seconds.

The board is its own website. There is no cloud service and no account.

![The web page served by the board, with stopwatch, countdown and preset buttons](https://antoineboucher.info/CV/blog/projects/notes/esp32-7seg/images/featured.png)

## What it does, and what is shaky

| Feature | State in the code |
| --- | --- |
| First-time Wi-Fi setup from a browser | The board opens its own network and lists nearby ones |
| Countdown and stopwatch | Run in a background task, up to 99 minutes 59 seconds on the display |
| Live updates | Sent to browsers and apps over a WebSocket |
| Android app | Native controls, presets and a notification |
| Pause | Suspends the timer; pressing start begins again from the values sent, it does not resume |
| Bluetooth | A scanning function exists but nothing calls it |

One honest warning: in the current source, the pause handler in `web_server.cpp` uses a variable it never declares, so I expect the build to fail there until it is added. A compiled `firmware.bin` from February 2024 is in `firmware/v0.0.1.zip`.

## Starting a countdown

**Five minutes, from the phone**

```text
actors: You | Phone or browser | ESP32 | Display
You -> Phone or browser: Pick 5 minutes, press start
Phone or browser -> ESP32: `POST /timer-action`
ESP32 -> ESP32: Creates the timer task
ESP32 --> Phone or browser: "Timer started" on the WebSocket
ESP32 -> Display: Shows 5:00
ESP32 -> Display: One update per second
ESP32 --> Phone or browser: Remaining time on each tick
```

## The parts

*Diagram: The web page and the Android app use the same HTTP addresses, so the board has one interface to maintain.*

*Diagram: The intended life of the timer. Stop always brings it home.*

## From five minutes to five bytes

The display knows nothing about time. The firmware turns 5 minutes 0 seconds into the plain number 500 (minutes times 100, plus seconds), and the Adafruit library turns each digit into one byte. Each bit of that byte is one bar of light. Press a digit, or build your own shape:

For a five-minute countdown, the first update holds these five values:

| Position | Shows | Byte |
| --- | --- | --- |
| 0 | nothing | `0x00` |
| 1 | 5 | `0x6D` |
| 2 | the colon | `0x02` |
| 3 | 0 | `0x3F` |
| 4 | 0 | `0x3F` |

The first digit is dark because 500 has only three digits, and `print` does not add zeros in front. With 45 seconds left, the display reads `:45`, and at the end a single `0` after the colon. To get `05:00`, the code would have to write the four digits one by one.

## Counting without drifting

The ESP32 runs FreeRTOS, which lets several tasks take turns. The timer gets its own task, so the web server stays responsive while it counts.

[src/display.cpp](https://github.com/antoinebou12/ESP32-7SEG/blob/6cac20eed8dc6293d011a0c8a8341654e0870b80/src/display.cpp#L77-L92)

```cpp
unsigned long now = millis();
int elapsedTime = (now - startTime) / 1000;

switch (currentMode)
{
    case COUNTDOWN:
    {
        int remainingTime = max(setTimeSeconds - elapsedTime, 0);
        int remainingMinutes = remainingTime / 60;
        int remainingSeconds = remainingTime % 60;
        updateDisplay(remainingMinutes, remainingSeconds, callbacks->displayCallback);
        if (remainingTime <= 0)
        {
            stopTimeTask(callbacks->timerCallback);
        }
        break;
```

- Lines 1-2: `millis()` is the time since power-up. Elapsed time is computed from the start, so a late tick does not add up.
- Lines 4-5: What happens depends on the mode.
- Lines 8-10: Countdown: what is left, never below zero, split into minutes and seconds.
- Lines 11: Writes the digits and tells the listeners.
- Lines 12-15: At zero the task stops itself.

There is a subtlety here. Stopping "itself" deletes the running task immediately, so the lines that clear the display and set the mode back to stopped are not reached when a countdown ends. The last `0` stays lit, and the program still believes a countdown is running.

## Finding the network

[src/main.cpp](https://github.com/antoinebou12/ESP32-7SEG/blob/6cac20eed8dc6293d011a0c8a8341654e0870b80/src/main.cpp#L17-L30)

```cpp
// Attempt to load saved WiFi credentials
String ssid, password;
if (loadWiFiCredentials(ssid, password)) {
    if (!connectToWiFi(ssid.c_str(), password.c_str())) {
        Serial.println("Failed to connect with saved credentials. Switching to AP mode.");
        setupWiFi();
    }
} else {
    Serial.println("No stored WiFi credentials found. Setting up as AP.");
    setupWiFi();
}

startClockDisplay();
setupWebServer();
```

- Lines 3: Reads the network name and password saved in NVS, the board's small permanent memory.
- Lines 4-7: Tries them. If they fail, for instance after moving house, the board opens its own network instead.
- Lines 8-10: Nothing saved: first run, same fallback.
- Lines 13-14: Only then does it start the display and the web server.

## Driving it from a script

The web page and the Android app have no special access. They call plain addresses on the board, and so can you:

| Address | What it does |
| --- | --- |
| `GET /` | The control page, or the Wi-Fi setup page on first boot |
| `POST /timer-action` | Starts, stops or pauses. Needs `action`, `mode`, `minutes` and `seconds` |
| `POST /update-display` | Shows a time without counting |
| `GET /current-time` | Where the timer is now |
| `GET /device-info` | Signal strength, address, free memory and chip model |
| `GET /scan` | Nearby Wi-Fi networks |
| `POST /connect` | Joins a network, with `ssid` and `password` |
| `POST /reset-wifi` | Forgets the saved network, without asking for confirmation |
| `GET /docs` | The board's own help page |

This would start a five-minute countdown from a computer. It is written from the source and I did not run it:

```bash
curl -X POST http://esptimer.local/timer-action \
  -d action=start -d mode=countdown -d minutes=5 -d seconds=0
```

Send all four fields every time, even to stop. If one is missing, the code prepares the message "Missing parameters" and returns before sending it, so your command waits for an answer that never comes. And any mode other than `stopwatch` counts as a countdown, including a typing mistake.

## Build it

You need an ESP32 board (the README uses a FireBeetle), an Adafruit 7-segment display with I2C backpack, wires, and PlatformIO.

```bash
git clone https://github.com/antoinebou12/ESP32-7SEG.git
cd ESP32-7SEG
pio run --target upload
pio device monitor
```

These are PlatformIO's usual commands applied to the project's `platformio.ini`; I did not run them. On first boot, join the `ESPTimer` network and open the address shown in the serial monitor. Choose your Wi-Fi, then use `http://esptimer.local`, the name the board announces on your network. The `android` folder opens in Android Studio.

## Access and safety

| What | Detail |
| --- | --- |
| Open setup network | `ESPTimer` has no password. Anyone nearby can join while it is up |
| Web server on port 80 | Plain HTTP, no login. Anyone on the network can run the timer or reset the Wi-Fi settings |
| Any web origin allowed | Other web pages open in your browser can call the board |
| Stored Wi-Fi password | Kept in NVS, not encrypted by this code |
| Android permissions | Location and Wi-Fi (Android requires location to scan networks), internet and notifications |

Keep it on a home network you trust and never forward its port from your router. A guest or separate network for gadgets is a good place for it.


