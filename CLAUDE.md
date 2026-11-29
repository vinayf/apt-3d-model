# Purva 3BHK – walkable 3D model

A walkable Three.js model of Vinay's Purva 3BHK apartment in Bangalore (1,690 sq ft super built-up). It is used to finalise the interiors one decision at a time.

## Working style
- Keep answers brief.
- Discuss before changing the model when asked.
- Dimensions and openings must match the builder's plan and site photos. Accuracy comes first, then interiors.
- Wall and floor finishes should be realistic and available in Bangalore. One theme runs across the whole house.

## Build
- `src/` holds the source.
- `python3 build.py` concatenates it into one self-contained `index.html`. Three.js r160 loads via an importmap from cdn.jsdelivr.
- Always rebuild after editing `src/`. Commit both `src/` and `index.html`.
- Order: head.html (CSS + HTML), A.js (renderer, scene, lights), B.js (canvas textures, materials `M`), helpers.js (mk/box/cyl, markCut/markCeil), lib.js (furniture builders), main.js (TYPES registry, theme, wall finishes, `DEFAULT` model, structure build, walk controls, panels, db, minimap, loop).

## Coordinates and units
- Units are feet.
- x = right on the plan, z = down the plan.
- Origin = top-left inside corner of the living room.
- Constants: H=10 (ceiling), T=0.5 (wall thickness), EYE=5.25.

## The model (`DEFAULT` in main.js)
`{rev, theme:{wall,floor}, walls:{}, rooms[], openings[], solids[], items[]}`

**Rooms**
- Each room is a rectangle `x0..x1 × z0..z1`.
- Walls are generated from room edges and cut by openings.
- `noWalls` marks the balcony. `clad` marks bathrooms (tiled walls).

**Openings**
- Kinds: window, door (`hinge`, `into`), open, arch, half (`b` = wall height, optional `ledge`), slider.
- `floor` sets the threshold material.

**Solids**
- Solids are ducts.
- `wall:true` makes a pier (wall material, not cut).

**Items**
- `{t, x, z, r°, w, d, h, c...}`, using builders from the `TYPES` registry. Local front = +z.

**Theme**
- `PALETTES` A/B/C set the base and accent wall colours.
- `SCHEMES` F1/F2/F3 map floor roles (marble, wood, ktile, terrazzo, ath) to tile textures at real sizes.

**Per-wall finishes**
- `computeWalls()` gives every wall segment a code: room code + clockwise number, starting top-left. Example: LV-3 = living TV wall, MB-1 = master headboard.
- Room codes: LV FY KT PL CB PS DR B2 MB MT GB GT.
- `model.walls[code] = {f, c?, trim?}`.
- Values for `f`: base, accent, paint, limewash, panel, slats, stone, kolam, dado, tile.
- Names for walls live in `WALL_HINTS`.

## Persistence (published artifact)
- The page saves to the artifact db doc `layout/current` as `{basedOn, updatedAt, model}`.
- If `basedOn` ≠ `DEFAULT.rev`, the page shows a "keep my edits / use new version" banner.
- When you change `DEFAULT`, **bump `rev`**.
- The live artifact is "Purva 3BHK Walkthrough" on claude.ai. Publishing to it happens from claude.ai, not from here. You can also host `index.html` on GitHub Pages.

## Testing
- `tests/*.py` are Playwright scripts. They need `npm i three@0.160.0` in tests/, playwright and chrome.
- They route the CDN to the local three and use `window.__purva` (setMode, change, model, WALLS) for screenshots and checks.

## Kitchen decisions so far
- The utility is merged into the kitchen, with an open kitchen.
  - The beam and pillar stay.
  - The ledge is a 3'6" wall with a teak ledge and no glass.
- The fridge is single-door for now, flush with the living-room wall line, until the wall is measured on site.
- Sink shifted right, with the dishwasher in the right corner.
- Pantry wall:
  - Washer bay on the left.
  - Oven and microwave tower on the right.
  - The pier stub stays.

## Living room decisions so far
- Orientation: entering from the main door, the long wall is on the left, the short wall on the right. Balcony faces roughly East (East is ~30° left when looking out). The pooja corner on the long left wall is therefore the NE-ish corner.
- TV stays on the short right wall (the builder's wiring point). Sofa on the long left wall, facing the TV across ~11.7 ft.
- Pooja and TV are kept on perpendicular walls — pooja in the long-left-wall corner, TV on the short right wall — so the TV is never beside/facing the pooja.
- Open refinement: the sofa shares the long left wall with the pooja (sofa z≈8, pooja z≈2.3). Acceptable; can nudge the sofa down the wall or angle the end seat later if we want more separation.

## Pooja decisions so far
- Placed in the NE corner against the top (balcony-end, short) wall, deity facing into the room (West), worshipper facing East — the Vastu-ideal orientation given the ~East-facing balcony. In the model: `{t:'pooja', x:1.7, z:1.2, r:0}` (local front = +z = into room). Stone backdrop feature moved to the `z0` (top) wall behind it.
- Designed as a corner temple (the `pooja` builder in lib.js), compact but with real temple presence: storage cabinet base for puja samagri, marble deity platform at seated-on-a-stool / standing height, framed gopuram-arch niche lit warm, closable jaali shutter doors (open for worship, close to screen from guests + Vastu rest), brass lamps/bell/diya, gopuram crown with kalash finial.
- Daily worship: elders sit on a stool, others stand — platform height suits both.
- Idols are placeholder brass forms; swap for real pieces later.
