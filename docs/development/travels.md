# Travels page

`/blog/travels/` (`/blog/fr/travels/`): every trip in order, with photos, beside a 3D globe that follows the reading position.

## Files

| Concern | Location |
|--------|----------|
| Trips, places, texts, alt texts (EN and FR) | [`hugo/data/travels.yaml`](../../hugo/data/travels.yaml) |
| Photos, one folder per place | `hugo/assets/travels/<place id>/` |
| Page | [`hugo/layouts/travels/list.html`](../../hugo/layouts/travels/list.html) |
| Globe, search, photo viewer | [`hugo/assets/labs/travels.js`](../../hugo/assets/labs/travels.js), `travels.css` |
| Country borders | `hugo/static/labs/travels/world.json`, made by [`travel_world.mjs`](../../scripts/build/travel_world.mjs) |
| Markdown view for agents | [`hugo/layouts/travels/list.context.md`](../../hugo/layouts/travels/list.context.md) |
| Browser test | [`tools/ux-audit/e2e/travels.spec.ts`](../../tools/ux-audit/e2e/travels.spec.ts) |
| Photo preparation and privacy check | [`travel_photos.py`](../../scripts/build/travel_photos.py) |

## Add a trip

1. Prepare the photos. The script turns them upright, limits them to 1600 px and drops all metadata, then prints the lines to paste.

   ```bash
   python scripts/build/travel_photos.py add lisbon ~/photos/IMG_1.jpg ~/photos/IMG_2.heic
   ```

2. Add the trip to `travels.yaml`, after the earlier ones. A new country also needs a line in `countries` (ISO numeric code, English name, French name).
3. Run the check. CI runs it too.

   ```bash
   python scripts/build/travel_photos.py --check
   ```

The line of each trip leaves from `home`, goes through the places in order and comes back. The last entry, home itself, has no year and no line.

When a photo holds no location and the town is unknown, use a point for the country or the coast, and say so in a comment.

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

## Globe

Drawn with WebGL 2, without a 3D library. It draws only when something moves, and the borders load when the map comes into view. Without JavaScript or WebGL the page is the list of trips with its photos. With reduced motion the globe jumps to a place instead of turning.

The borders are [Natural Earth](https://www.naturalearthdata.com/) 1:50m (public domain) through `world-atlas`. `hugo/assets/labs/vendor/earcut.js` cuts them in triangles (ISC licence, in the file).
