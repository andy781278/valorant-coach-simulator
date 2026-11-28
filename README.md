# Coach sim: maps and dice combat

Plain HTML/CSS/JS. No build step. Open the files directly in a browser.

- `index.html`: fight test. Place two players, run a fight, read the dice log.
- `editor.html`: map editor
- `node tests/run.js`: smoke tests (Node, no dependencies)

## Files

| File | What it does |
|---|---|
| `config.js` | Every tunable number: AC, stances, cover, conditions, weapons, crit range, armor, FOV |
| `combat.js` | `resolveFight(a, b, ctx)` and `simulateMany(...)` |
| `geometry.js` | Height-aware line of sight, visibility table, facing check, walk times |
| `maps/ascent.js` | Rough Ascent map (data only) |
| `render.js`, `mapio.js`, `sim.css` | Shared drawing, import/export/autosave, styles |

## Map model

- **Zones**: polygons (A Main, A Site, Mid...). Have an elevation.
- **Paths**: zone to zone, with walk seconds. Empty seconds = auto from distance at `runSpeedMps`.
- **Walls**: segments with `height` and `base` in meters. A wall blocks sight where the eye-to-eye line passes between `base` and `base + height`. Box cover ~1-1.2 m (standing players see over), full walls 8 m. A ledge on a raised area is a wall with height = platform elevation + railing.
- **Spots**: named positions inside zones, with elevation and cover (`none`, `half`, `three_quarter`).
- **Visibility**: computed per spot pair by raycasting walls. `visOverrides` forces a pair to yes/no when the raycast is wrong.

## Combat

Skills are 1-20. Modifier = `floor((skill - 10) / 2)`.

1. Fight only happens if the two spots can see each other.
2. **AC** = 10 + mod(movement) + stance + cover at the defender's spot + conditions.
3. **Caught off guard**: if you can see the enemy and they are not facing you (outside their 103 degree FOV), you shoot first with advantage on that first shot.
4. Otherwise **initiative** = d20 + mod(reaction) + stance + conditions. Tie goes to higher reaction.
5. Turns alternate. **Attack** = d20 + mod(aim) + weapon accuracy at range (close < 10 m, mid < 30 m, long) + stance + high ground + conditions. Hit if total >= target AC. Natural 1 misses, natural 20 hits.
6. **Headshot (crit)**: natural roll >= 20 - mod(headshot), never wider than 16-20. Deals weapon head damage instead of body damage.
7. Damage goes 66% to shield until the shield is empty, rest to HP.
8. Stops at a kill or after 16 turns (both disengage).

Advantage = roll 2d20 keep high. Disadvantage = keep low. Having both cancels.

## Ascent data

- Coordinates use the official in-game minimap orientation: defenders left, attackers right, A top, B bottom. A minimap image fits the map with **Fit to map width**.
- 22 callout positions (A Main, A Lobby, A Site, A Rafters, A Wine, A Garden, A Window, A Tree, Mid Top, Catwalk, Cubby, Courtyard, Mid Bottom, Market, Pizza, Link, B Main, B Lobby, B Site, Boathouse, both spawns) come from Riot's map data as served by valorant-api.com (`/v1/maps`), converted with that map's `xMultiplier`, `yMultiplier`, `xScalarToAdd`, `yScalarToAdd`.
- Scale: 1 map unit = 0.1429 m (1000 units = 1 / 0.00007 game units).
- Zone shapes, walls, boxes, and the extra spots (Generator, Hell, Heaven Rail, Market Door, B Stairs, etc.) are approximations placed around those points. Fix them in the editor over the minimap image.

## Making a map

1. Open `editor.html`. It starts with the Ascent data.
2. **Choose image**: load a top-down Ascent image from your computer. It stays in the browser. Do not commit Riot images to the repo.
3. Set opacity, then **Fit to map width** (for the official minimap) or X / Y / Scale.
4. Fix zones (drag corners), walls (draw with Wall tool, set height), spots (place where players stand).
5. Click a spot to see what it can see. Use force yes/no on pairs the raycast gets wrong.
6. **Export .js** and replace `maps/ascent.js`, then commit. **Export .json** if you want plain JSON.

Work autosaves in the browser (localStorage). `index.html` loads the editor's autosaved map by default.

## Limits

- Zone shapes are rectangles placed around the real callout points. They are not traced from the real geometry.
- Floors are not modeled, only walls. Use overrides for sight lines over/under platforms.
- Cover is not directional: a spot's cover applies from every angle.
- Visibility uses standing eye height only.
