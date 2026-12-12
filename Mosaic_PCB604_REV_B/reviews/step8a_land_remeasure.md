# Step 8a: re-measurement of the flagged lands (drafter `la`, 2026-11-23)

Scope: the lands flagged by the step 5-7 surveys and reviews (README "Step 6c results", "Step 7a results",
"Step 8 method"). Top parts were measured on F.Cu, bottom parts on B.Cu (registered photos); the mask photos are
used as supporting evidence only. Result: **4 footprints changed** (U5, U4, J3, J1.1), **1 track entry adjusted**
(TBS006); R3, L3, L2, U1, U2.A1 and the 0402 lands C14.2 / C2.2 / C23.1 **unchanged**.

## Method

- **Sides and ends:** `measure.py rect --hint W,H` (median of 9 profiles over the central 70 % of each side) and
  `measure.py edges` profiles across one edge at chosen offsets along it (a small batch script that only runs
  `edges` at points I chose and prints the crossings; free edges only, threshold fixed at 158 = midway between
  laminate ~86 and copper ~230, or Otsu where noted). Ends that carry a trace are not used for land lengths
  (the trace flares, evidence rule 5).
- **Corner radius:** the sides from `rect`, then one `edges` profile along the corner's 45-degree diagonal, from
  4 mil outside the fitted corner inwards; d = distance from the corner (intersection of the fitted sides) to the
  first copper crossing; **r = d / (sqrt 2 - 1) = 2.414 d**. Cross-check on some corners: a side-profile arc fit
  (`edges` across both sides at 0.5-9 mil from the corner, least-squares radius). Method check: TP7 (round,
  d 19) reads r 8.1 at the corner of its bounding box, as a circle should.
- **Units / basis:** all numbers are raw photo readings in mil, the basis on which these footprints were drawn.
  The layer reading offsets of step 5a (F.Cu copper edges read ~0.25 inward, B.Cu ~0.2 outward) are not applied;
  they shift sizes, not positions, and are mentioned where they matter.
- **Noise:** ~0.3-0.5 per clean edge. A change was made only where the difference is clearly larger, or where a
  0.4-0.6 difference holds with the same sign on every free edge of the type (U5 columns, J3 ends).

## 1. Etch-rounding baseline (lands drawn square, not flagged)

| set | corners | r mean | sd | range | d mean |
|---|---|---|---|---|---|
| B.Cu 0402 (C3.1, C3.2, R4.1, R4.2, R22.1, C19.1, R1.1, C14.1, L27.1, R19.1; free corners only) | 32 | 2.92 | 0.68 | 1.46-4.53 | 1.21 |
| B.Cu U4 pins, outer-end corners | 12 | 3.51 | 0.92 | 2.15-5.22 | 1.45 |
| F.Cu 0402 (C21.1, C20.2, C8.2, C6.2, C26.2, C27.2, C22.1, R2.1, R2.2, C13.2, L6.2: the lands next to the BGA included), J2 signal ends + mounting lands, L5, X1.1, L4.1, L1.2 | 64 | 3.16 | 0.93 | 0.60-5.41 | 1.31 |

A land drawn square reads **r ~3 (d ~1.25 along the diagonal)** on both layers (etch plus photo blur). Corners
next to a trace, a neck or a pour were left out (they read 6-17 or negative).

## 2. Corners: square or rounded

| type | corners measured (diagonal method, r) | mean | decision |
|---|---|---|---|
| **U5** (WSON8, B.Cu) pins 2-8 | U5.2 6.40 4.70 5.70 4.75; U5.3 6.14 4.26 5.90 5.80; U5.4 4.42 6.52 (inner end in the pour); U5.5 5.44 5.32 4.03 5.84; U5.6 5.95 3.67 5.80 5.79; U5.7 6.73 2.04 4.98 5.08; U5.8 5.75 5.48 (outer end has a trace) | 5.27 (median 5.59; 22 of 24 at 4.0-6.7, mean 5.49) | **roundrect r 5.5** (was rect): d 2.2-2.3 vs the baseline's 1.25, i.e. ~1 mil more along the diagonal, alike on 7 lands. Arc fit agrees: U5.2 5.6 / 4.9, U5.3 6.5 / 5.7 / 3.9, U5.8 5.3. |
| **U5.1** (pin 1) | 3.06 3.35 1.90 1.01; arc fit 3.3 / 3.7 / 1.9 / 2.5 | 2.3 | **stays square**: baseline. The original marks pin 1 by a different land shape elsewhere too (X1.1 square vs r 5; J1.1 rounded rectangle vs ovals). |
| R3 (ARRAY4R, B.Cu) | all 8 lands, 31 corners: 0.0-6.7 (most 2.2-5.0); R3.8 3.57 / 2.30 / 3.08 / 3.84 | 3.69 (sd 1.42) | **unchanged (square)**: 0.3 mil more than the baseline along the diagonal (below the noise), and not alike (the left-column lands are joined by the VDD strip, which spoils some sides). |
| J3 (DF40C, B.Cu) | 41 free corners: outer ends 1.5-4.0, free inner corners 2.1-3.9; J3.1 2.55 / 2.92 / 2.56 / 3.08, J3.3 1.63 / 3.19 | 2.76 (sd 0.73) | **unchanged (square)**: = baseline. |
| L3 (QFN8_L3, F.Cu) | free inner-end corners L3.7 2.73, L3.6 4.78 / 2.18, L3.2 5.11, L3.3 5.63 / 3.24 (the outer ends run into traces) | 3.95 (sd 1.4) | **unchanged (square)**: not clearly rounder, not alike. |
| (L2, for comparison) | 16 inner-end corners | 3.08 | baseline |

**L3.7 / VL014** (DRC 4.35): the flagged corner (294.66, 436.4) is not a free land corner. The USB0_DM trace
leaves L3.7's outer end there and the photo shows a curved junction. Rays from VL014's centre (`edges F.Cu`,
thr 158): photo gap ring-to-copper 4.9 / 5.0 / 5.1 raw at -10 / 0 / 10 deg (to the trace above the land), 6.0 at
20-25 deg, **7.0 at 30 deg (toward the drawn corner)**, 6.5-7.3 at 35-40 deg; the land's left edge reads 295.0-295.5
(drawn 294.66). Raw gaps on F.Cu read ~0.5 larger than design. Left for step 8c.

## 3. Sizes and positions

### J3 (DF40C, B.Cu): land length 28.4 -> **27.35**, centres unchanged

`edges B.Cu` at thr 158, offsets -1.5..+1.5 about each land's axis, free ends only:

| ends (board view) | drawn | photo | n |
|---|---|---|---|
| upper row (even pins) outer ends | 563.34 | 564.16 / 563.93 / 563.99 / 564.05 / 563.31 / 564.02 / 563.79 (J3.2-J3.16) -> **563.89** | 7 |
| upper row free inner ends | 591.74 | 591.4 / 592.0 / 591.1 / 590.8 / 590.9 (J3.2, J3.4, J3.18, J3.20, J3.22) -> **591.24** | 5 |
| lower row (odd pins) outer ends | 708.14 | 708.55 (J3.1) .. 706.77 (J3.21) -> **707.75** | 12 |
| lower row free inner end | 679.74 | **681.62** (J3.1 only) | 1 |

Upper row: land 563.89 .. 591.24 = **27.35 long, centre 577.57** (drawn 577.54). The free ends lie on average
0.4-0.55 inside the drawn ones (20 of 25 inside; the 5 outside by 0.03-0.41 are J3.12's outer end, J3.4's inner end
and the lower row's three right-hand outer ends, where the row's tilt puts it lowest), so the type changes (the
length difference, 1.05, is clearly above the noise of a length). The lower row reads tilted ~0.4 deg (outer ends 708.55 at x 405 to ~707.3 at x 231; the upper
row is flat): the photo's distortion near the bottom edge, as seen on the pours in step 6. The other inner ends
carry traces; their shoulders 2-3 mil off the axis read 678.3-681.1 (flared, not used). Width 8.2 kept (`rect`
widths 7.64-8.58, mean 8.1). With the B.Cu reading offset the design length would be ~26.95; not applied (the
type's width and the other B.Cu types were drawn on the raw basis).

**J3.1** reads shorter still: free inner end 681.62 (1.35 inside the new end; 681.55-681.80 across the land),
outer end 708.55, with a faint greenish band above the inner end. Its B.Mask opening top (678.72, `edges --ch s
--thr 120`) is only 0.4 lower than J3.3's (678.33). Not drawn differently: **doubtful**, (404.6, 681.6).

### U4 (WSON6_DRV_EP, B.Cu): pin rows y +-41.5 -> **+-40.74** (rows 81.47 apart, was 83.0); land size kept

| land | outer end | inner end | length | centre y | drawn centre |
|---|---|---|---|---|---|
| U4.1 | 581.53 | 608.24 | 26.71 | 594.89 | 594.43 |
| U4.2 | ~580.7 (beside its trace) | 608.28 | - | - | 594.43 |
| U4.3 | 582.02 | 608.52 | 26.50 | 595.27 | 594.43 |
| U4.4 | 689.81 | 663.61 | 26.20 | 676.71 | 677.43 |
| U4.5 | 689.54 | 663.24 | 26.30 | 676.39 | 677.43 |
| U4.6 | 689.94 | (joins the pour) | - | - | 677.43 |

(`edges B.Cu` thr 158, offsets -2..+2.) Lengths ~26.4 (= the drawn 26.5); both rows sit 0.65 / 0.88 closer to
the EP, symmetric about the part centre (635.82 vs 635.93). Side edges as drawn (U4.2 77.16 / 88.70, U4.5 77.19 /
88.56, U4.3 102.69, U4.4 102.55 / 113.75). The rows were measured on the uncorrected photo in step 3 (83.0 apart)
and then moved as a whole by the step 4a registration, whose field varies across the part. B.Mask (supporting):
the openings' rows are 81.15 apart (tops 578.8-579.2 / 659.3-660.5, bottoms 608.3-609.1 / 689.7-690.3), so the
mask shows the same row spacing. This answers the step 6 flag "U4.3-U4.5 drawn longer": their outer ends were
0.84 / 0.87 / 1.14 beyond the photo.

### U5 (WSON8, B.Cu): columns x +-107.8 -> **+-108.24** (216.48 apart, +0.88); size 33.5 x 17.5 kept

`edges B.Cu` thr 158, offsets -3..+3 about the row centre, free ends only: left column outer ends 268.11 /
267.73 / 267.93 / 267.65 (U5.1-U5.4; drawn 268.26), inner ends 301.58 / 301.29 / 301.21 (drawn 301.76) -> centre
284.61 (drawn 285.01); right column inner ends 484.73 / 484.22 / 484.06 / 484.09 (drawn 483.86), outer ends 517.79 /
517.94 / 517.90 (drawn 517.36) -> centre 501.08 (drawn 500.61). Every land sits 0.4-0.5 outward with its own
length (33.55); the part centre 392.85 (drawn 392.81) is right. Heights 16.9-17.7 (mean 17.27): kept. The step 7a
bottom survey read the same (~0.8 wider spacing). Corners: section 2.

### J1.1 (F.Cu): width 19.5 -> **18.4**, position, height and r 6 kept

`edges F.Cu` thr 158 across the straight sides: right edge 554.34-554.81 (8 spots, median 554.57; drawn 554.80);
left edge 536.00-536.36 away from the trace (6 spots, median 536.16; drawn 535.30); 535.0-535.4 only where the
left trace's flare joins (y 382-391). Width 18.41, centre 545.37 (drawn 545.05: 0.32, kept). The oval lands read
18.22-18.89 wide the same way (mean 18.57; drawn 18.5), so pin 1 has the ovals' width; its height reads 26.58
(373.78 / 400.36 vs 373.65 / 400.15). F.Mask (supporting): the step 7a survey found J1.1's opening as wide as the
ovals'.

### L2 (ARRAY0804, F.Cu): **unchanged**

Inner ends (`edges F.Cu` thr 158, offsets -2..+2): top row 445.35 / 445.49 / 445.58 / 445.63 (drawn 445.05),
bottom row 467.63 / 468.05 / 467.82 / 467.97 (drawn 468.35): **0.48 beyond the drawn ends on average** (0.30-0.72).
L5 (same type) reads as drawn: inner ends 556.66-556.86 (drawn 556.85) and 579.89-580.18 (drawn 580.15), outer ends
537.17 / 536.46 (drawn 536.85). The outer ends of L2 carry traces (unknown whether the lands are longer or the
rows closer). F.Mask (supporting): openings' inner ends 445.9 (top row) and 464.49 (bottom row), i.e. +0.25 / +0.46
beyond the drawn lands' openings. A 0.4-0.5 difference between two instances of the same footprint is not clearly
above the noise, so no own type for L2. **Doubtful** (375-434, 445.5 and 468.0).

### U1 (X2SON4, B.Cu): **unchanged**

Free edges (`edges B.Cu` thr 158): right-hand lands' left (inner) edges U1.2 547.42, U1.3 547.15 (drawn 547.385);
U1.3 right edge 559.64-560.16 where free (drawn 559.885); left lands U1.1 / U1.4 left 521.72 / 521.74, right 534.48 /
534.51 (drawn 521.795 / 534.295); tops / bottoms 625.48-625.82 / 681.60-681.82 (drawn 626.02 / 682.02). All within
0.25 (U1.2's top 0.54): the right-hand lands are where the symmetry put them. The survey's 1-1.5 doubt came from
the mask openings (local fab shift), not confirmed on copper.

### U2.A1 (BGA, F.Cu): **unchanged** (doubtful)

Radial `edges F.Cu` from the ball centre (186.268, 366.732), thr 158, every 15 deg: lower-right half (15-90 deg)
7.12 / 7.78 / 7.21 / 7.23 / 6.74 / 7.28 (a clean ball, (249.26, 272.24), reads 6.5-7.3, mean 6.95); upper side
-105 / -90 / -75 / -60 / -45 deg: 9.11 / 8.56 / 9.80 / 11.08 / 10.66; left 180 / 195 deg 8.33 / 7.82 (the wide GND
trace leaves at 105-165 deg). So A1 is a normal ball plus a bulge toward the upper right (up to r 11) and the left,
not a larger circle (circle fit d 16.0 but rms 0.7). Its F.Mask opening has the other balls' size (d ~18.8), so the
design pad is most likely the same 0.35 mm. Not a trace neck (it lies opposite the trace). **Doubtful**: copper
residue or a pin-1 copper mark at (186-195, 355-362); no clearance affected.

### 0402 lands C14.2, C2.2, C23.1 (B.Cu): **unchanged**

`edges B.Cu` thr 158 (offsets -5..+5, free parts only); the other B.Cu 0402 lands read 19.1-19.8 raw (`rect`).

| land | L | R | T | B | drawn L / R / T / B |
|---|---|---|---|---|---|
| C14.2 | 581.13 | 600.59 | 665.33 | 684.61 | 580.63 / 599.63 / 665.77 / 684.77 |
| C14.1 | (pour) | 600.68 | 625.59 | 645.99 | 580.63 / 599.63 / 626.40 / 645.40 |
| C2.2 | 478.67 | ~498.8 (VL067 near) | 668.25 | 689.04 | 479.76 / 498.76 / 669.10 / 688.10 |
| C2.1 | 478.84 | (trace) | 629.30 | 649.79 | 479.76 / 498.76 / 629.73 / 648.73 |
| C23.1 | 190.26 | 210.35 | (strip) | 517.20 | 190.74 / 209.74 / - / 516.34 |
| C23.2 | 229.68 | 249.59 | (strip) | - | 230.10 / 249.10 |

- C14.2 has the type's size (19.46 x 19.28) but sits ~0.7 to the right (both C14 lands' right edges +1.0): a part
  placement question (parts.yaml `at`), not a land type. **Doubtful** (590, 636-675), for the orchestrator.
- C2's lands read 20.1-20.8 tall raw (C2.1 20.5, C2.2 20.8; about 19.7-20.4 with the B.Cu offset), 0.7-1.1 taller
  than the other 0402s, their x centre ~488.5 (drawn 489.26). The step 3 review saw the same (~20.4) and kept the
  type. Below a clear own-type difference per edge (0.35-0.55); **doubtful** (478-499, 629-690).
- C23.1 / C23.2: widths 20.1 / 19.9 raw, C23.1's bottom 0.86 beyond: within ~0.5 per edge after the B.Cu offset.
- None of them is in a clearance error.

## 4. Track entry adjusted

- **TBS006** (`tracks/B.Cu/sw.yaml`, BUCK_FB, U4.3 -> VL038): U4.3's centre moved from y 594.43 to 595.19, which
  made the first segment 3.4 deg off. Added a 0.76-mil vertical stub inside the land: path `[U4.3, [108.5106,
  594.43], [121.37, 594.43], VL038]`; the run keeps its axis (594.43). Note starts `step 8a:`.
- No other track or join came off its land (DRC 0 unconnected, no dangling track; trackcheck unchanged).
  TBM026 (U5.8 -> VU055) stays the meant 1.5-deg link (1.57 now).

## 5. DRC clearance errors, before / after

Full lists from `kicad-cli pcb drc --all-track-errors` on the orchestrator's baseline board and on this build
(`draw.py --drc` reports only one error per track segment, so its count moves between 13 and 18 from run to run
with the same board).

**Gone (5):**

| pair | gap before | after |
|---|---|---|
| U5.3 (SPIFI_SIO2) / SPIFI_SIO3 track | 2.76 | clear (rounded corner, column 0.44 left) |
| J3.3 (J3_3) / VL063 (J3_5) | 4.48 | **4.98** (computed; 0.0004 mm under 0.127, inside KiCad's DRC epsilon, so not reported: 8c may want a 0.02-mil move) |
| U5.6 (SPIFI_SCK) / VU P2_2 via | 4.76 | clear (rounded corner) |
| J3.1 (J3_1) / VL064 (J3_3) | 4.79 | 5.32 |
| U5.6 (SPIFI_SCK) / VU U0_RXD via | 4.92 | clear (rounded corner) |

**Remaining (23 pairs at 15 places), unchanged values:** R8.1 and R8.2 / J3_8 B.Cu top-edge trace 4.29 / 4.29;
R3.8 / TMS_SWDIO 4.33 (R3 square, see 2); L3.7 / VL014 4.35 (see 2); C3.1 / J3_8 4.41; **U5.4 / SPIFI_SCK 4.48**
(the land's straight top edge: drawn 91.58, photo `rect` 91.75 raw; not a corner, not changed); USB0_DM / U2.E1
4.51; TDI / RESET_N 4.60 (3 segments); J3_18 track / USB_DM_CONN via 4.67; U2.D1 / USB0_DM 4.70; C25.1 and C25.2 /
J3_8 4.73 / 4.73; In2 J3_3 track / GND via 4.74; TMS_SWDIO / VDD via 4.75; J3_6 / J3_8 F.Cu 4.76 (3 pairs); RESET_N /
TMS_SWDIO 4.78 (3 pairs); In3 SPIFI_MOSI / VU J3_23 4.95. No new clearance error; 0 unconnected.

## 6. Other checks (private build)

- `draw.py A --work la --drc`: no PROBLEM line, readback 0 differences, DRC 0 unconnected (the two J1-area
  dangling vias are now decided exclusions).
- `trackcheck.py` F.Cu 111 / B.Cu 68 groups joined, 0 open, 0 extra joins, 0 loose (as before).
- `maskcheck.py` B: OPEN+ 42 blobs / 420 mil^2 -> 18 / 191 (box U5: 18 / 172 -> 2 / 10; box J3: 10 / 85 -> 2 / 17;
  box U4: 1 -> 1: the old sliver at U4.4's outer end is gone, a new 6 mil^2 / 1.8-thick sliver at U4.2's inner-end
  corner (77.6, 608.7) comes from the local mask shift: the openings sit ~1.3-1.65 above the copper here instead of
  the board's 0.6). F: unchanged (11 / 101; box J1.1: 0).

## 7. Doubtful places

- (404.6, 681.6) J3.1's inner end 1.35 shorter than the new type (greenish band above it; mask opening not shorter).
- (186-195, 355-362) U2.A1's copper bulge (up to r 11 toward the upper right).
- (375-434, 445.5 / 468.0) L2's inner ends 0.48 beyond the drawing (L5 as drawn).
- (590, 636-675) C14 ~0.7 right of its drawn position (both lands' right edges +1.0).
- (478-499, 629-690) C2's lands 0.7-1.1 taller than the 0402 type.
- (517.5, 141.7) and (517.5, 191.7): U5.6 / U5.7 top-right corners read sharper (r 3.7 / 2.0) than the other U5
  corners; drawn with the type's r 5.5.
- (384.7, 680.3) J3.3 / VL063 at 4.98: below 5 mil by 0.02, not reported by KiCad.
- Basis question for the orchestrator: bottom-only land types (U5, U4, J3, R3, U1) are drawn on the raw B.Cu
  reading, which step 5a found ~0.4 too large for widths; applying it would shrink them by ~0.4 (below the noise
  per land, so not done here).
