# Coach sim: maps and dice combat

Plain HTML/CSS/JS. No build step. Open the files directly in a browser.

- `editor.html`: map editor
- `fight.html`: place two players, run a fight, read the dice log
- `node sim/tests/run.js`: smoke tests (Node, no dependencies)

The old real-time game (`index.html`, `main.js`) is unchanged.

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

## Making a map (Ascent)

1. Open `editor.html`. It starts with the rough Ascent draft.
2. **Choose image**: load a top-down Ascent image from your computer. It stays in the browser. Do not commit Riot images to the repo.
3. Set opacity, then X / Y / Scale (or **Fit to map width**) so the image lines up. Or drag zones to fit the image.
4. Fix zones (drag corners), walls (draw with Wall tool, set height), spots (place where players stand).
5. Click a spot to see what it can see. Use force yes/no on pairs the raycast gets wrong.
6. **Export .js** and replace `sim/maps/ascent.js`, then commit. **Export .json** if you want plain JSON.

Work autosaves in the browser (localStorage). `fight.html` loads the editor's autosaved map by default.

## Limits of the draft

- Ascent geometry is approximate, built from rectangles from memory of the layout. Orientation: defenders north, attackers south, A west, B east.
- Floors are not modeled, only walls. Use overrides for sight lines over/under platforms.
- Cover is not directional: a spot's cover applies from every angle.
- Visibility uses standing eye height only.
