# Shared free time: when are we both free this week?

> Compares two weekly calendars and lists the moments when both people are free, on the desktop, in a browser or in a terminal.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/shared-free-time/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/shared-free-time/index.md
- Published: 2026-12-24
- Updated: 2026-12-26
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



## Why I built it

"When are you free?" often takes ten messages. Both answers are already in two calendars. This project puts them on the same weekly grid and shows the empty spaces they have in common.

I started it in 2018 as a desktop program with a grid you fill in by hand. I came back to it in 2026 to read real calendar exports, and to add a small web page and a command.

## The whole idea is one grid

A week becomes seven columns of 48 boxes, one box for each half hour. That makes 336 boxes, each either busy or free. Two people are free together when the same box is free on both grids.

Calendars rarely follow half hours, so an event fills every box it touches. A course from 9:10 to 10:05 takes three boxes, from 9:00 to 10:30:

| Box | 8:30 | 9:00 | 9:30 | 10:00 | 10:30 |
| --- | --- | --- | --- | --- | --- |
| You | free | busy | busy | busy | free |
| Your friend | busy | busy | free | free | free |
| **Both free** | no | no | no | no | **yes** |

Rounding this way can hide ten free minutes. It never offers half an hour that an event touches, which is the mistake that matters.

Neighbouring free boxes are then joined, so you read "13:00 to 17:00" and not eight half hours. Try it: mark an hour as busy and watch the longest shared moment move.

*Diagram: What happens to each event before the two weeks are compared.*

## Three ways to use it

*Diagram: Everything reads calendars and fills the grid the same way. Only the last step differs.*

- **On the desktop**, two weeks sit side by side. You click a box to mark it busy, add a title, undo, and highlight what overlaps.
- **In a browser**, you choose two calendar files and a time zone. The page lists the free moments, day by day.
- **In a terminal**, one command compares two files, which is handy in a script.

The web page and the command run the same strict test, so they always agree. The window still uses its comparison from 2018, which asks whether two boxes are in the same state. Two busy boxes are also "the same", so it can highlight an hour when nobody is free. To choose a meeting time, trust the web page or the command.

**Comparing two calendars in the browser**

```text
actors: You | Web page | Server
You -> Web page: Two calendar files and a time zone
Web page -> Server: Sends the files
Server -> Server: Puts each event on a weekly grid
Server -> Server: Keeps the boxes free on both
Server -> Server: Joins neighbouring boxes
Server --> Web page: Monday, 13:00 to 15:30, and so on
Web page --> You: The list of shared free time
```

## One week in the terminal

I invented two calendars, Sam's and Léa's, and gave them to the command. Each character is half an hour, from midnight on the left to midnight on the right. A `#` means at least one of them is busy.

```text
compare sam.ics lea.ics --tz America/Montreal --grid

Mon  ................########..########..............
Tue  ................########....###.................
Wed  ................########...#####................
Thu  ................####################............
Fri  ................########........................
Sat  ................................................
Sun  ................................................
```

Above the grid, the command writes the same thing in words. For Monday it gives 0:00 to 8:00, 12:00 to 13:00 and 17:00 to 24:00.

Look at Tuesday. Léa has an appointment from 14:10 to 15:05, and the three `#` cover 14:00 to 15:30. That is the rounding from earlier, on a real run.

Two things surprise people the first time:

- **Nights count as free.** The tool knows your calendars, not your sleep. You skip the first eight hours yourself.
- **Without `--tz`, the times are in universal time.** Monday's lunch hour then reads 17:00 to 18:00, because Montréal is five hours behind in winter. The moment is the same, only its label moved. Someone who reads it as local time will miss the meeting.

## What it reads and keeps

It reads ICS files, the format that Google Calendar and most calendars export. The desktop program also opens simple CSV tables and saves its own weeks. It never asks for access to your calendar account: you choose the file you share. The web version reads the two files to answer, and its code does not save them.

## Its limits

- The comparison is between two people. For a group, you would compare the result with a third week, and so on.
- Every event lands on one typical week. A dentist visit from last spring still blocks its Tuesday box, so export a recent period.
- A repeating event only counts on the day it first happens. A course every Tuesday is fine. One course every Monday and Wednesday, written as a single event, blocks Monday only.
- An event marked as "free" in your calendar is ignored, and an all-day event fills the whole day.

## In short

| | |
| --- | --- |
| Period | December 2018, taken up again until April 2026 |
| Language | Python |
| Main tools | PyQt5 for the desktop, FastAPI for the web page, icalendar to read calendars |
| Checks | Automatic tests for the grid, the files and the command |

