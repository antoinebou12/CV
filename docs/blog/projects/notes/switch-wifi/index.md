# switch-wifi: check and benchmark a Switch's connection

> A homebrew app that shows a Nintendo Switch's Wi-Fi state, measures latency and speed over HTTPS, and says when a number is not available.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/switch-wifi/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/switch-wifi/index.md
- Published: 2026-10-23
- Updated: 2026-12-24
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/antoinebou12/switch-wifi
- Created: 2026-08-09. Last activity: 2026-08-10
- Commits: 14. Stars: 0. License: MIT
- Languages: C++ 87%, CMake 8%, Python 5%



## Why is my download slow?

The Switch says little about its own network: a few signal bars and a short test. If you move your router, change a channel or add a mesh point, you want to know whether it helped. switch-wifi gives the console a small instrument panel for that.

It has five tabs: Connection (link type, network name, addresses, signal), Wi-Fi (saved networks and allowed channels), Benchmark, Bluetooth and About, which can save a text report.

## An honest number or none

The design rule is that every figure says where it comes from, and a figure the console cannot provide is shown as unavailable.

| You see | It comes from | What it means |
| --- | --- | --- |
| Signal bars | The console's network service | Its own 0 to 3 estimate |
| Signal in dBm | An older radio service | Only on firmware that still offers it |
| Latency and speed | HTTPS transfers with libcurl | The whole path to a server, not the radio alone |
| Radio noise, signal-to-noise | Nothing verified | Shown as unavailable |
| Nearby networks | Not decoded yet | The math exists, the scan does not |

A result of 200 Mbps therefore means that 200 Mbps arrived through your router, your provider and the server. To judge only the Wi-Fi, the documentation suggests testing against a server wired to your own network.

## What one benchmark does

**Running a benchmark**

```text
actors: You | Benchmark tab | Test engine | Speed server
You -> Benchmark tab: Start
Benchmark tab -> Test engine: Runs in a background task
Test engine -> Speed server: 8 empty requests, one at a time
Speed server --> Test engine: First byte of each answer
Test engine -> Speed server: Download 25 MB
Speed server --> Test engine: Data, counted and thrown away
Test engine -> Speed server: Upload 10 MB of zeros
Test engine --> Benchmark tab: Latency, jitter, speeds
Benchmark tab --> You: Numbers and history graphs
```

The default server is Cloudflare's speed test. It sees your public address, as any website does. Nothing from your SD card is uploaded; the upload is a block of zeros made in memory. The addresses are settings in the code, so using your own server means rebuilding.

## Eight samples, three different stories

One measurement lies easily. Suppose the eight round trips take 20, 22, 21, 60, 23, 22, 21 and 22 ms. The average is about 26 ms, pulled up by one bad probe. The median is 22 ms, which is what you usually get. The 95th percentile is about 47 ms: how bad the slow end is. Jitter, the average change from one probe to the next, is about 12 ms.

Drag a bar up or down, or use the arrow keys. Can you make the median lie?

One slow answer out of eight moves the average and leaves the median alone. It takes four to move the median. The app's history graph keeps only the median, so a short hiccup shows up in P95 and jitter, not on the graph.

[include/switch_wifi/core/metrics.hpp](https://github.com/antoinebou12/switch-wifi/blob/8ff883f6925c37b14b9683f8b933a9403654d08d/include/switch_wifi/core/metrics.hpp#L187-L213)

```cpp
inline double percentile(std::vector<double> values, double p) {
    if (values.empty()) return 0.0;
    std::sort(values.begin(), values.end());
    const double clamped = std::max(0.0, std::min(1.0, p));
    const double index = clamped * static_cast<double>(values.size() - 1);
    const auto lower = static_cast<std::size_t>(std::floor(index));
    const auto upper = static_cast<std::size_t>(std::ceil(index));
    if (lower == upper) return values[lower];
    const double fraction = index - static_cast<double>(lower);
    return values[lower] + (values[upper] - values[lower]) * fraction;
}

inline LatencyStats summarizeLatencySamples(const std::vector<double>& samples) {
    LatencyStats stats;
    if (samples.empty()) return stats;
    stats.samples = samples.size();
    stats.minimumMs = *std::min_element(samples.begin(), samples.end());
    stats.averageMs = std::accumulate(samples.begin(), samples.end(), 0.0) / static_cast<double>(samples.size());
    stats.medianMs = percentile(samples, 0.5);
    stats.p95Ms = percentile(samples, 0.95);
    if (samples.size() > 1) {
        double deltaSum = 0.0;
        for (std::size_t i = 1; i < samples.size(); ++i) deltaSum += std::abs(samples[i] - samples[i - 1]);
        stats.jitterMs = deltaSum / static_cast<double>(samples.size() - 1);
    }
    return stats;
}
```

- Lines 3: Sort a copy, so the caller's order stays intact.
- Lines 5-10: A percentile often falls between two samples, so it blends the two neighbours.
- Lines 18-20: Median is the 50th percentile, P95 the 95th.
- Lines 21-25: Jitter walks the samples in the order they arrived, not sorted, and averages the jumps.

This file needs nothing from the console, so it is tested on an ordinary computer, including a run with memory and undefined-behaviour checkers.

## Did moving the router help?

This is the question the app is for, and one run cannot answer it. The project's benchmark notes suggest a small protocol:

1. Leave the console in one spot, and note whether it is docked.
2. Run the benchmark three times. Keep the median of each figure.
3. Change one thing only: the router's place, the channel, or 2.4 against 5 GHz.
4. Run it three more times and compare medians with medians.

If your firmware gives a signal in dBm, the app also puts a word on it. The scale is negative, so closer to zero is stronger:

| Signal | The app says |
| --- | --- |
| -50 dBm or better | Excellent |
| -51 to -60 | Good |
| -61 to -70 | Fair |
| Below -70 | Poor |

A stronger signal with the same speed is a useful answer too: the Wi-Fi was not what was slowing you down.

## The layers

*Diagram: The screens never call the console directly. The calculations in the core have no console code at all.*

Keeping the console services behind a small layer pays off when firmware changes. Where a data structure from the system is not understood, the project does not guess its fields. That is why the nearby network scan is left for later.

The Bluetooth tab follows the same rule. It shows the radio state and how many devices are connected or known, on firmware that reports it. A scan runs only when you ask, lasts a limited time and returns at most ten addresses, because the rest of each advertisement is not decoded.

## Run it and build it

On a Switch that already runs homebrew, copy `switch-wifi.nro` from a release to your SD card and open it from the Homebrew Menu. Start it with full memory access for steadier results, and keep the console in the same spot between runs.

To build it, the README uses the official devkitPro container. I did not run these commands.

```bash
git clone --recursive https://github.com/antoinebou12/switch-wifi.git
cd switch-wifi
docker run --rm -v "$PWD:/work" -w /work devkitpro/devkita64:latest bash -lc \
  'cmake -S . -B build-switch -DPLATFORM_SWITCH=ON -DUSE_GLFW=ON -DCMAKE_BUILD_TYPE=Release && cmake --build build-switch --target switch-wifi.nro --parallel'
```

The automated builds also compile against the newest development version of libnx, the console library, to catch breakage early. Compiling is not the same as testing on a console, and the compatibility notes keep the two apart.

## Access it needs

| It reads | What to know |
| --- | --- |
| Network status and addresses | Shown on screen |
| Saved network names and security types | Passwords are never shown or exported |
| Bluetooth status and nearby devices | The scan only listens; it does not pair or disconnect anything |
| SD card | The report is saved as `switch-wifi-diagnostics.txt` |

The report contains your network name and addresses. Read it before you send it to anyone.


