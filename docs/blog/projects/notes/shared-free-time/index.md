# Shared free time: when are we both free this week?

> Compares two weekly calendars and lists the moments when both people are free, on the desktop, in a browser or in a terminal.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/shared-free-time/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/shared-free-time/index.md
- Published: 2026-12-24
- Updated: 2026-12-24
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

Rounding this way can hide ten free minutes. It never promises a moment that is already taken, which is the mistake that matters.

*Diagram: What happens to each event before the two weeks are compared.*

## Three ways to use it

*Diagram: The window, the web page and the command all use the same grid, so they give the same answer.*

- **On the desktop**, two weeks sit side by side. You click a box to mark it busy, add a title, undo, and highlight what overlaps.
- **In a browser**, you choose two calendar files and a time zone. The page lists the free moments, day by day.
- **In a terminal**, one command compares two files, which is handy in a script.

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

## What it reads and keeps

It reads ICS files, the format that Google Calendar and most calendars export, and simple CSV tables. The desktop program also saves its own weeks. It never asks for access to your calendar account: you choose the file you share. The web version reads the two files to answer, and its code does not save them.

## Its limits

- The comparison is between two people. For a group, you would compare the result with a third week, and so on.
- Every event lands on one typical week. A dentist visit from last spring still blocks its Tuesday box, so export a recent period.
- An event marked as "free" in your calendar is ignored, and an all-day event fills the whole day.

## In short

| | |
| --- | --- |
| Period | December 2018, taken up again until April 2026 |
| Language | Python |
| Main tools | PyQt5 for the desktop, FastAPI for the web page, icalendar to read calendars |
| Checks | Automatic tests for the grid, the files and the command |

