# Step 7c re-review rr7u: board B, the user's comments 13-19 (B.Cu) and four designator moves

"After" = the frozen build `rr7x`; "before" = `ru1` (copper spots) and `r7xs` (labels). Crops in `work/B/views/rr7u/`
(per spot a photo crop with `--overlay none` and the drawn one, before and after). B.Cu offset +0.2 (design width = raw
+ 0.2, design gap = raw - 0.2).

## Result in short

10 items: **9 ok, 1 doubtful, 0 wrong.** Every copper spot now matches the photo (zonecheck: the listed EXTRA blobs gone, no
new MISSING), B.Cu still has 106 groups joined with no extra join and nothing loose, and the copper DRC items are the same
116 as `ru1`. All the moved labels read as their own part's and clear the via holes. The one doubtful item is U4's label:
it is only 3.06 from the right board edge. That is a fab-rule question, not a drawing error.

| # | spot | class |
|---|---|---|
| 1 | B.Cu 13 / 14: the band W of Q1.1 down to H5 bare | ok |
| 2 | B.Cu 15: the lobe E of Q1.1 under TBA025's channel bare | ok |
| 3 | B.Cu 16 / 17 / 18: three notches in the +2V8 band between R2.5-R2.8 | ok |
| 4 | B.Cu 19: the sliver below TBA034's elbow gone | ok |
| 5a | U4's label, rot 90, right of U4's window | **doubtful** (3.06 to the board edge) |
| 5b | C1's label centred below C1 | ok |
| 5c-e | C26 / C24 / C19's labels 11 lower | ok (3 items) |
| 5f | L7's label 16.5 right (top) | ok |

## 1. B.Cu 13 (58.4, 306.3) / 14 (52, 331.6): the band W of Q1.1 down to H5 (ok)

- **Photo** (`measure.py B cut B.Cu` at 0 deg, light plateaus; raw W edge of the copper):
  - On the 45-deg part, x + y is 372.0 at y 295, 372.0 at y 300 and 373.1 at y 304.
  - Below that the W edge is at x 62.8 (y 310), 63.0 (y 315) and 63.2 (y 320), where it meets VW021's ring (at y 324 the
    ring is lit from x 56.3 to 70.5).
  - In design terms (0.1 outward) that is x + y ~371.9 and x ~63.0-63.1.
  - Everything W of this edge, between VW017 and VW021, is dark laminate. VW017 is a lone ring, and the finger below VW014
    ends at y ~265.
- **Drawing (rr7x)**:
  - The hole's E edge runs along x + y 371.9, then down x 62.7 into VW021's ring. That is within 0.4 of the photo, which
    is noise.
  - VW017 now sits alone with no fill round it. Q1.1's land, VW021's ring with its band up to Q1.1, and the finger below
    VW014 are still copper.
  - The band's E edge from Q1.1's SE corner down to VW021 follows the photo's channel (crops `s12_*`, `s1s_*`, `s1n_*`).
- **zonecheck** (box 35-100 x 265-345):
  - `ru1` had EXTRA 540 + 44 + 76 mil^2, i.e. this band, the tip of the finger below VW014 and spot 2.
  - `rr7x` has 0 MISSING. The only EXTRA is 4.9 mil^2, 1.5 thick, on VW017's ring edge (registration).
- **Note, not a finding:**
  - The finger below VW014 keeps an EXTRA of 22.9 mil^2 (3.2 thick, at (56.4, 261.8); it was 64 in `ru1`).
  - The photo's finger tip is only 2.1-3.1 raw wide (cuts at y 259 / 262 / 264). The fill cannot draw it thinner than
    the pour's min_width 3, and its inner corner is a slightly rounder fillet than the photo's.
  - This only shows when zoomed in (crop `s1f_*`).
  - Q1.1's square NW land corner (63, 306.2) sticks ~2 mil past the photo's rounded corner. That is the standard land,
    which the fill used to hide (< 4 mil^2).

## 2. B.Cu 15 (85.3, 305.4): the lobe E of Q1.1 (ok)

- **Photo** (`cut --dark`):
  - The lobe spans x 79.2-90.6 at y 304 and x 80.6-90.1 at y 307.
  - At x 84 / 85 / 87 the dark runs down from TBA025's channel to y 309.2 / 309.1 / 309.1.
- **Drawing**:
  - The rounded-rectangle lobe is bare, open to TBA025's channel, with its bottom at ~309.
  - The neck from Q1.1 up to TBA025 (x ~72-80 at y 300, photo W edge 72.0) is still copper (crops `s2_*`).
- **zonecheck**: `ru1` EXTRA 76 mil^2 at (85.2, 305.1); `rr7x` none.
- Q1.1's NE land corner (81.4, 306.2) touches the lobe's W edge by ~1 mil. That is the standard land and only shows when
  zoomed in.

## 3. B.Cu 16 (393.8, 256.3) / 17 (393, 240.1) / 18 (393.4, 271.2): notches in the +2V8 band (ok)

- **Photo**:
  - Notch ends (`cut --dark` at 0 deg from x 365): raw x 396.67 / 396.68 / 396.38 at y 239.9 / 255.7 / 271.4. In design
    terms that is ~396.6 / 396.6 / 396.3.
  - Notch widths at x 394 (`cut --dark` at 90 deg): 8.09 / 8.26 / 7.90 raw, centred on y 240.06 / 255.69 / 271.25. At x
    390 they are 7.46 / 7.81 / 7.22. The ends are rounded.
- **Drawing**:
  - Three rounded notches end at x ~396.5, centred between the lands (crops `s3_*`).
  - R2.5-R2.8's E land ends (x 392.85) still overlap the band's W edge (x ~392) above and below each notch.
  - TBA036 now starts at x 400.5 (it was 398.4). Its round end now stays out of the 271 notch, and it still lies inside
    the band.
- **zonecheck** (box 385-410 x 225-290):
  - `ru1` had EXTRA 35.1 / 35.9 / 32.1 mil^2 at the three notches; `rr7x` has none.
  - What is left is unchanged and outside these notches: MISSING 19.8 along the band's E edge x ~403.7, and EXTRA 9.6 at
    (402.4, 282.2).
- trackcheck: every +2V8 group is still joined (see the checks below).

## 4. B.Cu 19 (514.5, 239.5): the sliver below TBA034's elbow (ok)

- **Photo**: the area below the elbow (x ~511-517, y 232-241) is dark. The vertical leg's W edge is at x ~510 (crops
  `s4_*`).
- **Drawing**:
  - The fill sliver at x 512.8-516.0, y 235.8-241.2 is gone. The fill piece inside the track (y < 231) is under the
    track's own copper and makes no visible difference.
  - The pour outline's new edge from (497, 237.5) to (517, 232.5) runs through C14.1 (another net) and the bare gap, so it
    removes nothing the photo shows.
- **zonecheck** (box 495-535 x 222-258): `ru1` EXTRA 13.5 mil^2 at (514.2, 238.7); `rr7x` none. The other small blobs
  (MISSING 9.8 / 4.9 at x ~524, EXTRA 4.0 at (503.7, 245.9)) are unchanged.

## 5. Designators

Glyph clearances come from the drawn glyph polygons in the build's readback (a small helper that only measures
distances). Other silk means other labels plus the printed silk graphics.

| label | at (rr7x) | ink box | own lands / nearest other part | opening | via drill | other silk | edge |
|---|---|---|---|---|---|---|---|
| U4 (bottom, rot 90) | (1373.43, 217.15) | x 1364.12-1380.83, y 206.08-229.38 | 7.52 / J8 44.54 | 3.05 (U4's window) | 36.7 | 63.1 (L8) | **3.06** |
| C1 (bottom) | (1297.25, 170.13) | x 1285.91-1308.62, y 161.43-177.53 | 6.67 / U4 8.65 | 4.10 (C1.1) | 8.93 (VE013) | 54.5 | 75.3 |
| C26 (bottom) | (632.87, 430.63) | y 421.93-438.03 | 17.55 / FID5 37.67 | 14.95 | 23.9 | 48.9 (U2's outline) | 34.4 |
| C24 (bottom) | (743.99, 430.65) | y 421.34-438.05 | 16.94 / C26 70.29 | 14.34 | 3.41 (VCW033) | 48.3 | 34.3 |
| C19 (bottom) | (873.11, 430.67) | y 421.97-438.07 | 17.55 / J1 64.48 | 14.95 | 2.89 (VCE034) | 48.9 | 34.3 |
| L7 (top) | (873.7, 101.1) | x 864.49-884.03, y 92.73-108.23 | 24.15 / C13 30.49, R26 30.95 | 21.55 | 2.74 (VCE004) | 19.25 (R26) | 92.7 |

Before (`r7xs`), the drill distance was 0.00 (the hole inside the glyphs) for C24 (VCW033), C19 (VCE035), L7 (VCE004) and
C1 (VE009). U4 was nearer to C1's lands (5.94) than to its own (8.05).

- **U4: doubtful, for the edge distance only.**
  - It reads as U4's: it is next to U4's window at U4.5's height and no other part is within 44.
  - It clears the window (3.05), the via holes and other silk. It sits on mask on the photo (crop `s5_u4c1_*`), and the
    DRC has no silk item.
  - However, its outer ink is 3.06 from the right board edge (x 1383.89). That is the tightest label on the board (next
    is J7 at 5.95) and below what fabs usually want between silk and the outline (~6-8 mil). The silk registration
    measured on this fab is up to ~3.4 mil, so a fab may clip the stroke nearest the edge.
  - The strip between the window and the edge is 22.8 wide and the rotated "U4" is 16.8 deep, so 3 per side is the best
    this place allows. Below the window there is no room: it is 17.8 to L8's openings, with VE021 / VE022 in it.
  - Options: (a) keep it and add a silk-to-edge note or rule in step 8/9 for the chosen fab; (b) a smaller text for U4
    only, e.g. `size [11, 10.5] thick 2.6` (~14 deep, ~4.3 a side), which breaks the bottom class; (c) hide U4.
  - I would keep it (a) unless the fab's silk-to-edge rule is known to be larger.
- **C1: ok.**
  - Centred under C1 (own lands 6.67, U4 8.65), it now reads as C1's because U4 has its own label right of the window.
  - It clears C1's openings (4.10), and VE013's hole is 8.93 away. The old place over VE009 is free.
- **C26 / C24 / C19: ok.**
  - The row is 11 lower. Each label is 17-17.6 from its own lands, with no other part within 37.
  - The holes are clear: VCW033 3.41, VCE034 2.89, and VCE035 more than that (C19's nearest is VCE034). C26 was already
    clear (23.9).
  - They are 34.3 from the bottom edge and 48 from U2's outline. On the photo they sit on plain mask over the pour
    (crops `s5_row_*`).
- **L7: ok.**
  - Its L stem is 2.74 from VCE004's hole and it sits on L7's row (y 101.1 vs L7 100.5).
  - Its own lands are still the nearest (24.15, against 30.5 for C13 / R26). It no longer lines up with the column
    C12 / R26 / C13 / L6 (2.8 past the column's right end).
  - Nothing else is to its right before J2's window, and it sits on plain mask on the photo (crop `s5_l7_*`).

## Checks

- `trackcheck.py B B.Cu --work rr7x`: 400 segments, 370 fill pieces; **106 groups joined, 0 open, 0 extra joins, 0
  loose.**
- `zonecheck.py B B.Cu` over the whole layer:
  - MISSING is 49 blobs / 727 mil^2 in both builds.
  - EXTRA is 242 / 4136 in `ru1` and 237 / 3366 in `rr7x` (-770 mil^2). Exactly the blobs at spots 1-4 are gone, plus
    part of the finger tip in spot 1 (64.4 -> 22.9, see the note there).
  - The only new listed blob is EXTRA 4.3 mil^2 (2.0 thick) at (383.3, 163.6), far from every fix. It is a blob crossing
    the 4 mil^2 listing threshold, not a change.
- **DRC** (`rr7x` vs `ru1`), copper items compared as unordered sets: **identical 116**, namely 111 clearances, 2 In4
  tongues (isolated copper), 2 dangling tracks (the N8 stubs) and 1 dangling via. No silk-over-opening / pad, silk-overlap
  or silk-to-edge item. Also listed are 199 mask bridges, 73 text-height and 71 text-thickness warnings, all known (step
  8).
