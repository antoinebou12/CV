# Travels page

`/blog/travels/` (`/blog/fr/travels/`): a 3D map of every trip, with a panel that goes from the trips to their places and to the photos of one place.

## Files

| Concern | Location |
|--------|----------|
| Trips, places, texts, alt texts (EN and FR) | [`hugo/data/travels.yaml`](../../hugo/data/travels.yaml) |
| Photos, one folder per place | `hugo/assets/travels/<place id>/` |
| Page | [`hugo/layouts/travels/list.html`](../../hugo/layouts/travels/list.html) |
| Map, panel, search, photo viewer | [`hugo/assets/labs/travels.js`](../../hugo/assets/labs/travels.js), `travels.css` |
| Country borders | `hugo/static/labs/travels/world.json`, made by [`travel_world.mjs`](../../scripts/build/travel_world.mjs) |
| Markdown view for agents | [`hugo/layouts/travels/list.context.md`](../../hugo/layouts/travels/list.context.md) |
| Browser test | [`tools/ux-audit/e2e/travels.spec.ts`](../../tools/ux-audit/e2e/travels.spec.ts) |
| Photo preparation and privacy check | [`travel_photos.py`](../../scripts/build/travel_photos.py) |

## Add a trip

1. Prepare the photos. The script turns them upright, limits them to 1600 px and drops all metadata, then prints the lines to paste.

   ```bash
   python scripts/build/travel_photos.py add lisbon ~/photos/IMG_1.jpg ~/photos/IMG_2.heic
   ```

2. Add the trip to `travels.yaml`, after the earlier ones. A new country also needs a line in `countries` (ISO numeric code, English name, French name). The first photo of the trip is its picture in the list; `cover: lisbon/02.webp` picks another one.
3. Run the check. CI runs it too.

   ```bash
   python scripts/build/travel_photos.py --check
   ```

The line of each trip leaves from `home`, goes through the places in order and comes back. The last entry, home itself, has no year and no line.

When a photo holds no location and the town is unknown, leave the place out.

The page is tested in both languages, on desktop and phone:

```bash
cd tools/ux-audit && npm ci && npm test -- travels.spec.ts
```

## Privacy rules

The page says where a trip went, never where someone is or lives.

- Add a trip after it is over.
- Write the year only. No month, no day, nothing in a caption that gives them.
- Coordinates are those of the city, with one decimal (about 10 km).
- No people, licence plates, tickets or home addresses in a photo.
- Photos go through the script: original phone files hold the exact position. The page serves the prepared file as it is, so nothing removes metadata after that step.

`--check` fails on metadata left in a file, coordinates that are too exact, a missing translation or alt text, and photos that are not on the page.

## Panel

The panel is the list of trips written by `list.html`. `data-view` on the page says which part of it shows: `trips` (a picture for each trip), `trip` (its places with their photos), `place` or `find` (search results). Opening a trip or a place changes the address, so a link such as `/blog/travels/#reykjavik` opens it, and the Back button works. Without JavaScript the same list shows whole, with every photo.

## Map

Drawn with WebGL 2, without a 3D library. Countries have a height, and the ones on the list stand taller. Only the land within about 5000 km of a place on the list does: a trip to France does not raise French Guiana. It draws only when something moves. Without WebGL the panel works alone. With reduced motion the map jumps to a place instead of flying there.

The wheel zooms. When the whole globe shows, the next turn of the wheel scrolls the page.

The borders are [Natural Earth](https://www.naturalearthdata.com/) 1:50m (public domain) through `world-atlas`. `hugo/assets/labs/vendor/earcut.js` cuts them in triangles (ISC licence, in the file). A shape that crosses the 180° line, such as Russia, has its longitudes made continuous first. Otherwise it is filled around the whole globe.
