# S304_full_27 step 7 (mask, silk, Fab marks) -- review r4a27

Reviewer r4a27 (independent; photos and the frozen build `--work r4a27` only). Crops in
`work/S304_full_27/views/r4a27/`. Units mil, board coordinates (top view). "Shift" = the fab's B mask registration
(+0.50, +0.65) from `frame.yaml` (F: 0).

**Result: 2 wrong (both B), 0 doubtful, the rest ok.**

- **W1 (B)**: the land openings are drawn untrimmed; the photo trims 5 of them round tented vias. Concrete change:
  `board.yaml mask_via_trim: {B: 7.56}` (no F value is needed: no land opening on F comes near a tented via).
- **W2 (B)**: the C4 designator is printed about 2 mil smaller than the other designators; the drawn C4 is about
  1.3 mil too tall at its bottom. The change is under W2.

## How I measured

- **Mask edges**: HSV saturation (S) profiles at points I chose. Blue mask reads S 150-185. Mask over copper (via
  rings) reads S 110-165. The bare laminate band inside an opening reads S 40-65 and the finish S 0-20. As the drafter
  did, I took the opening edge at **S 110** (the 50 % point between mask and the laminate band). A profile counts a
  crossing only if S stays on the new side for >= 0.6 mil, so single specks in the band are skipped. At the via trims
  the step goes from mask over copper straight to finish, with no band in between. There I took the local 50 % point
  (r50) and also report S 110 and where the finish starts.
- **Land expansions**: 7 profiles per side (spread over the middle 60 % of the side), outwards from the drawn copper
  edge. Expansion = the mean of opposite sides, which cancels the fab shift. The shift itself = half their difference.
- **Round openings**: 36 rays from the hole centre, with a circle fit.
- **Silk**: S profiles across the strokes at chosen columns (silk reads S 40-90). The drawn edge is taken where the
  same line crosses the drawn glyph polygons. Also `measure.py edges` at grey `--thr 195`, view.py crops and
  maskcheck.
- **Tools**: `maskcheck.py S304_full_27 F|B --work r4a27` (whole side), view.py crops of every spot listed below,
  `measure.py width / edges` cross-checks.

## Wrong

### W1 -- B.Mask: land openings next to tented vias are trimmed on the photo, not in the drawing

**What the photo shows.** Five land openings stop on a circle round the tented via beside them. Inside that circle
the mask covers the via ring (teal); the finish starts on the arc. Crop `trim_B1.png` (circles r 7.9 / 8.7 round
via + shift) shows these four vias:

- V017 / C1.1: the top-left corner of the opening is cut away.
- V037 / P3.11 and V041 / P3.13: the left ends are cut.
- V058 / P3.24 and P3.MP (497.7, 505.2): the right ends are cut.

**What the drawing has.** The full rectangular openings, whose edges come 1.5-4.3 mil from these via centres. No
`mask_via_trim` is in the build (no "mask trim" shapes).

**Trim radius.** Rays every 1 deg from the via centre + shift, keeping only the rays where the untrimmed opening
would start <= 6 mil out. Along those rays the photo's edge lies 2.8-5.4 mil beyond the untrimmed edge.

| via / land | rays | r50 (from via + shift) | r at S 110 | finish starts | r50 from the via itself |
|---|---|---|---|---|---|
| V017 (437.8, 243.8) / C1.1 | 96 | 7.16 (sd 0.21) | 6.98 | 7.50 | 7.83 |
| V037 (567.1, 392.3) / P3.11 | 76 | 7.40 (sd 0.39) | 7.16 | 7.80 | 8.04 |
| V041 (568.0, 412.0) / P3.13 | 60 | 7.00 (sd 0.09) | 6.56 | 7.25 | 7.43 |
| V058 (521.9, 497.7) / P3.MP (497.7, 505.2) | 43 | 8.08 (sd 0.17) | 8.01 | 8.85 | 8.11 |
| V058 (521.9, 497.7) / P3.24 | 16 | 8.18 (sd 0.44) | 7.99 | 8.42 | 7.39 |
| **mean of the 5 spots** | 291 | **7.56** (median 7.40, sd 0.48) | 7.34 | 7.96 | 7.76 (sd 0.30) |

- **Why the centre is via + shift.** The trim is part of the mask artwork, so it moves with the fab's mask
  registration. KiCad draws it round the via, and the shift is then applied on top, as the tools do. Measured round
  the bare via centre, the mean is 7.76. Both centre choices give 7.6-7.8, close to the ring radius 7.9.
- **Fewer than 10 spots.** The brief asked for >= 10 spots. Only these 5 exist on B: no other land opening comes
  within ~7.3 mil of a tented via.
- **Marginal spots: untrimmed openings 7.3-8.8 mil from the via.** None shows a cut beyond the normal scatter of
  P3's land-end edges. Those ends read 0.35-2.0 from the copper, on lands with and without a via beside them.
  - V035 / P3.9: photo edge +0.62 beyond the untrimmed edge (45 rays).
  - V029 / P3.3: +0.69 (49 rays).
  - V024 / P3.1: +0.31 (19 rays).
  - V030 / P3.5: -0.33 (27 rays).
  - V036 / P3.12: +0.61 (8 rays).
  - V023 / P3.MP (497.7, 300.4), V002 / C5.1, V054 / L3.1, L3.2, L3.7, L3.8, V055 / L3.5, L3.6: no cut visible
    (crop `trim_B2.png`, circles r 7.5 / 8.7).
- **D's 8.7 does not fit this board.** It would cut P3.9 by ~1.3 and P3.3 by ~1.1, and P3.MP (V023), P3.1 and P3.5
  by 0.4-0.7. The photo shows none of these cuts.

**F side.** No land opening on F comes near a tented via:
- the TH1 / TH2 openings (r 32.87) are > 100 mil from every via;
- H3-H5 have no via nearby;
- U3's lands sit inside the window, and the nearest via is ~20 mil from the window.

The F radius therefore changes nothing and can be left out (`decisions.py` accepts B alone).

**Change.** `board.yaml`:

```yaml
mask_via_trim: {B: 7.56, note: "step 7 review r4a27: B.Mask, the opening starts at r50 7.56 round the tented via (mean of 5 spots, 7.00-8.18, centre via + the fab shift; 7.76 round the bare via): V017/C1.1, V037/P3.11, V041/P3.13, V058/P3.24 and P3.MP; no land opening on F near a tented via"}
```

With r 7.56, KiCad trims these lands (design distance from the via centre to the untrimmed opening):

| land | via | distance |
|---|---|---|
| C1.1 | V017 | 1.53 |
| P3.13 | V041 | 3.41 |
| P3.MP (497.7, 505.2) | V058 | 3.46 |
| P3.24 | V058 | 3.94 |
| P3.11 | V037 | 4.31 |
| P3.9 | V035 | 7.37 to its corner arc |

The P3.9 cut is a 0.2-mil sliver, invisible at 1x. P3.3 (7.61 from V029) stays whole.

**Tool note for the orchestrator (not a drawing decision).** P3's four mounting lands all have the pad number "MP".
When a land is trimmed, `kicad_build.py` writes a library variant of the footprint, and in that variant it removes
B.Mask from *every* library pad with the trimmed pad's number. So P3's variant would lose all four MP openings,
while the board keeps three of them. The library footprint and the board's footprint would then differ.

### W2 -- B.SilkS: C4 is printed smaller than the other designators

**What the photo shows.** The C4 ink, measured across the strokes:

| column | printed (S 110) | drawn |
|---|---|---|
| the C at x 380 | 147.07-172.14 (h 25.1) | 147.70-173.00 |
| the C at x 382 | 147.48-172.20 (h 24.7) | 147.25-173.45 |
| the C at x 384 | 147.65-172.03 (h 24.4) | 147.25-173.45 |
| the 4's stem at x 357-358 | 147.5-171.1 / 172.2 | (not comparable: the glyph shapes differ) |

- Grey `--thr 195` agrees: the C reads 149.2-171.3 and the 4's stem 147.69-170.63 (22.9 tall). R2's R reads 24.9
  tall and C6's C 26.4 the same way.
- The sibling designators' C's at S 110 read **26.6-28.3** tall: C2 27.35, C5 26.6, C6 28.0, C7 27.7, C1 28.3. The
  round C overshoots the drawn 26.1-26.2, and those boxes stay within ~1 mil.
- C4's C reads **24.4-25.1**: about 2.5-3 mil smaller than its siblings, and 1.2-1.4 mil shorter than drawn.
- The top matches within 0.6. The bottom is printed at 171.8-172.2, but drawn at 173.0-173.45.
- The string's length matches: printed 353.55-393.94 at y 160, drawn 354.3-393.5.
- Crops `silk_C4.png`, `silk_C4_4bottom.png`.

**What the drawing has.** The class size, `at` (374.18, 161.41), size [21.0, 21.23], thick 5.25: ink 147.25-173.6.

**Change.**
- Scale C4 to its siblings' ratio (drawn / printed 0.95 on the C): drawn ink 23.6 -> size h 18.9, thick 4.72 (25 %).
- Keep the ink top (147.25): ink centre 159.05, so `at` y = 159.05 + 0.046 x 18.9 = **159.92**.
- Keep the string length (1.523 w + t = 37.58): w = **21.58**.
- Result: C4 `at: [374.18, 159.92], size: [18.9, 21.58], thick: 4.72` (B.SilkS, mirrored as now).

## Checked and right (ok)

### Mask, B

All 79 B openings are present and no extra ones (maskcheck B: every WHITE blob larger than a few mil^2 looked at).
- The large WHITE blobs are the fab marks (on B.Fab by decision) and the bare strips along the left and bottom edges
  (not drawn, by decision).
- The thin WHITE lines are highlights along copper and pour edges under the mask, e.g. the top pour edge at y ~10
  (`b_top_edge.png`).
- The rest are differences between the original font and KiCad's in the texts.
- No missing opening. All 62 vias are tented on the photo.

**Land expansions** (S 110; "first" = the earliest crossing, without the 0.6-mil hold):

| type | drawn | measured | n |
|---|---|---|---|
| arrays R2 / L3 | 1.82 | x 1.96 / y 1.75 -> **1.94** (first 1.4-1.7) | 16 lands |
| arrays U1 / U2 | 1.82 | x 1.73 / y 1.54 -> **1.67** | 16 lands |
| 0402 C1-C7 | 2.28 | x 2.27 / y 1.74 -> **1.95** (first 1.70) | 12 lands |
| R1 | 2.19 | 1.91 / 2.01 -> **1.96** (first 1.54) | 2 lands |
| P3 (incl. the 4 MP) | 1.44 | x 1.48 / y 1.29 -> **1.38** (first 0.97) | 28 lands |

- The shift medians come out (+0.5, +0.6-0.7), which confirms `fab_shift` (+0.50, +0.65).
- Every type lies within 0.35 of the drawn value, below the ~1-mil limit.
- The values depend on the threshold: about -0.4 at S 95 and +0.5 at S 125.
- 0402 is the largest difference: the drawn 2.28 sits ~0.3 above the reading. At 1x, the C1 lands (`b_c1_lands.png`)
  show the drawn openings up to ~1 mil outside the laminate band in places. This is not a finding. If the fixers want
  it, 2.0 would fit better.
- Cross-check with `measure.py width B.Mask --ch s --thr 110 --dark`: C5.1 opening 24.22 wide x 25.85-26.05 tall,
  i.e. expansion x 2.21 / y 1.72-1.83.

**Round openings.**
- TH1 / TH2: opening r on F 32.93 / 32.74 and on B 32.67 / 33.16, against the land r 30.52. So the expansion is 2.41 /
  2.22 / 2.15 / 2.65, mean **2.36** (drawn 2.35). The B circle centres are offset (+0.48, +1.08) / (-0.37, +0.57),
  which is the fab shift.
- H3-H5 (drawn 0, the opening is defined by the mask): at 1x the finish edge sits on the drawn land (`f_h3.png`). At S
  110 the edge reads 0.3-0.6 out on B and 1.0-1.6 out on F (the pale rim of the mask edge; F rms up to 1.2). ok.

### Mask, F

**Window GMT01**, S profiles at S 110 (`f_window.png`, `f_win_left.png`, `f_win_right.png`):

| side | drawn | photo |
|---|---|---|
| top | 263.3 | 263.30 (n 22, sd 0.15) |
| bottom | 283.2 | 283.45 (n 17, sd 0.49) |
| left | 231.8 | 231.76 (n 15; a few rays hit the bond wires) |
| right | 448.8 | 448.7-448.8 at y 266-270 and 281 |

- On the right side the wire from land 23 runs along the edge at y 272-280 and reads 449.4-450.5 there; that is the
  wire, not the edge.
- The threshold changes the numbers by <= 0.25 (S 95 / 125: top 263.37 / 263.22, bottom 283.29 / 283.61).
- The corners r 2.6 fit at 1x.
- No islands; no vias inside the window. The die below the window is not drawn (decided).

**Other F openings.**
- The five round openings are present (TH1, TH2, H3-H5). Nothing else on F is open.
- The F OPEN+ slivers at the top of TH1 ((84.9, 46.4), (73.2, 49.8), 4.5 mil^2 each): both TH openings on F sit ~0.7
  lower than drawn, F centre offsets (-0.11, +0.74) / (+0.14, +0.66). F's `fab_shift` is 0 ("not measurable"). This
  is below 1 mil: information only, no change.
- The F WHITE blobs are the die (decided), the strips at the board edges, the pour-edge highlights, and one pale,
  mottled patch at (182.6, 288.9) (~10 x 14 mil, `f_blob_182_289.png`). The patch has no finish colour and no edge:
  it is a scuff on the mask, not an opening.

### Silk (B.SilkS)

**All 12 designators.** All are present, with the right strings and mirrored correctly ("C6" drawn as C6, as decided).
Ink boxes checked by S profiles across the strokes, on crops `silk_*.png`:

| item | measured | result |
|---|---|---|
| R2 | 95.78-121.40 vs drawn 95.75-121.95 | ok |
| R1 | 165.30-191.12 vs 164.90-190.50 | ok |
| L3 | 423.49-449.31 vs 423.25-448.45 | ok |
| U2 (rot 90) | x 435.40-461.95 vs 435.15-461.35 | ok |
| U1 (rot 90) | U and 1 on the printed glyphs at 1x; the string length matches | ok |
| P3 | 526.1-553.5 vs 526.95-553.15 | ok |
| C1, C2, C5, C6, C7 | round C overshoot only, boxes within ~1 mil | ok |
| C4 | | **W2** |

- Glyph-shape differences are not findings: e.g. C1's and R1's "1" is a plain bar in the original font, while KiCad
  centres the stem.

**Board texts.**
- "PCB5103": top 558.1-559.6 vs 559.3-559.95, bottom 584.2-586.4 vs 585.8-585.95. ok.
- "REV1": 589.5-616.4 vs 589.35-616.0. ok.
- "QVGA": 21.6-62.75 vs 21.85-62.3. ok, and the drawn glyphs follow the printed ones closely (`silk_qvga.png`).

**Silk off the openings.** Only one drawn silk touches a drawn opening: the top of C5's "5" meets the bottom of
C5.1's opening.
- The overlap is 1.24 mil^2 in design and a 0.7-mil sliver over x 283-297 with the shift.
- The printed "5" top is at 187.5-188.8, versus 186.2 drawn.
- C5's printed box centre is ~0.6 below the drawn one: C top 185.9-187.2 / bottom 212.6-213.5, versus drawn 186.3-187.5
  / 211.2-212.4.
- This is below 1 mil, so not a finding. If wanted, moving C5 `at` y from 200.36 to 200.9 clears the opening and
  centres the box (`silk_C5_top.png`).

**Hidden designators.** U3, TH1, TH2, H3-H5: no print on either photo. ok. Nothing is printed on F. ok.

The silk clipped round the tented vias (C5, C2, C1, the fab marks) is not drawn (step 9 note): not checked as a
finding.

### Fab marks (B.Fab)

All six marks are on B.Fab, at the printed place and size (`fab_marks.png`): "XY-M4", the triangle, the dot, "94V-0",
the UL logo, "2432".

| mark | drawn vs printed ink (projections) |
|---|---|
| XY-M4 | 32.4-173.4 / 270.9-307.9 vs 32.9-172.9 / 269.4-307.4 |
| 94V-0 | 27.1-172.1 / 330.5-369.3 vs 27.6-171.9 / 330.3-368.5 |
| 2432 | 51.7-199.5 / 388.1-444.8 vs 51.7-198.2 / 385.8-444.6 |
| UL | 181.4-238.4 / 329.5-368.5 vs 181.4-238.2 / 328.0-368.8 |
| triangle | 191.9-233.6 / 268.5-304.7 vs 192.6-233.1 / 268.5-308.0 |
| dot | d 11.5 vs 13.0 |

### DRC (the build's drc.json)

287 items, 0 unconnected: clearance 71, isolated_copper 3, solder_mask_bridge 199, text_height 14, as the brief says.

- Every one of the 199 solder_mask_bridge items involves the F window polygon. The other side of each bridge is a
  track (116), a teardrop (31), a U3 land (50) or zones ZF01 / ZF02 (1 each). These bridge inside the window, as the
  photo shows.
- text_height: the 12 designators, "PCB5103" and "REV1" (step 8).
