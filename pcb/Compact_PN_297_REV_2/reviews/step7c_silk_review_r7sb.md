# Step 7c review r7sb: board B silkscreen (both sides), the fab marks on F.Fab, the added designators

Independent reviewer, frozen build `r7xs` (not rebuilt). Seen: the photos (F.Mask = 5Top3, B.Mask = 2Bottom, a check on
B.Mask@4Bottom2), the drawing (`view.py`, `items.py`, the build's readback), `measure.py`, `maskcheck.py`, the build's DRC
report, and the files the brief allows (labels, silk / fab graphics, the footprints' `graphics:`). Not read: the drafter's
report, the step-7b reviews. Crops: `work/B/views/r7sb/` (`*_pair.png` = bare photo above, drawing over the photo below;
`map_B_*.png` = a drawing-only map of the bottom designators, each label's box with its ref written upright and a green line
to its own part's nearest land; `white_spots.png`, `u6dot.png`).

Coordinates in mil, top view. Photo numbers are on the registered photos; on the bottom the printed silk sits at design +
(-2.22, +3.44) (the fab's silk shift), so "photo" bottom values below are compared with the drawn item moved by that shift.
`edges` = `measure.py B edges LAYER X1 Y1 X2 Y2` (Otsu unless a `--thr` is given), `circle` = `measure.py B circle LAYER X Y
--rmax R`.

## Result in short

- **Wrong: 0.**
- **Doubtful: 5** - designators that read ambiguously or sit cramped: **C14, R10, X1, U4, C1** (U4 / C1 have a concrete
  better arrangement; C14, R10, X1 have none, keep as the drafter's compromise).
- **Ok: 87 items** - all 14 printed designer marks, all 7 fab marks on F.Fab, 66 of the 71 added designators (some with a
  note), plus the hidden set, maskcheck on both sides and the DRC silk items.

## 1. The designer's printed silk

Drawn = printed ink - ~0.5 (spread) is met everywhere within noise; nothing printed is missing, nothing drawn is not printed
(besides the added designators, the user's 4b).

| item | photo (command, raw) | drawing | class |
|---|---|---|---|
| "PN 297, Rev 2" (GST01) | `edges F.Mask 940 35 966 35 --thr 190`: left 952.95; `edges ... 1195 46 1222 46`: right 1209.40; `edges ... 958 5 958 60` (P stem): caps 17.12 .. 49.54 (32.4) | ink x 953.13 .. 1209.57, caps 17.65 .. 49.15 (31.5); h 26.6 + t 4.9; stroke 4.9 vs printed ~5.4 (25 % cap 5.8: ok) | ok |
| "30 Sept 2014" (GST02) | `edges F.Mask 940 86 966 86 --thr 190`: left 951.49; `edges ... 1183 83 1210 83`: the 4's bar end 1195.91; `edges ... 1163 50 1163 100` ("1"): 58.60 .. 88.86 / 90.32 | ink x 951.91 .. 1195.74, caps 59.15 .. 90.65 | ok |
| ring near VCW012 (GST03) | `circle F.Mask 724.5 104 --rmax 34 --thr 190`: inner r 27.63 at (724.33, 104.16), outer r 30.59 at (723.88, 104.37) -> centre-line r 29.11 at ~(724.1, 104.3), ink 2.96 (beaded; 3.4-3.8 at lower thresholds) | c (724.12, 104.10), r 29.05, w 2.9 | ok |
| U5 pin-1 dot | `circle F.Mask 622 432 --rmax 9 --thr 172`: centre (621.91, 431.89) d 9.85; `edges` x 616.99 .. 628.75, y 427.01 .. 436.61 (a two-lobed blob) | centre (621.9, 431.9), d 9.35 | ok |
| bar right of J6.1 | `edges F.Mask 1222 138 1236 138 --thr 172`: x 1226.64 .. 1230.71 (4.07); `edges ... 1228.6 128 1228.6 148`: y 134.20 .. 142.36 (8.16) | x 1226.95 .. 1230.15, y 134.40 .. 142.05 | ok (that it is J6's pin-1 mark stays the survey's doubt; drawn as printed either way) |
| U2 body outline (bottom) | `edges B.Mask` across the sides (photo): left 550.16 .. 555.99 (y 120), 549.31 .. 554.84 (y 280); right 905.50 .. 911.07 (y 280); top 16.67 .. 22.31 (x 800); bottom 370.14 .. 376.69 (x 650), 372.1 .. 375.49 (x 800) -> centre lines ~552.6 / 908.3 / 19.5 / 373.4, ink 5.5-5.8 | centre lines 553.04 / 907.38 / 19.65 / 373.99 (photo), w 5.0 | ok (centred on U2 by construction: the shift was measured on it) |
| Q1 top bracket | `edges B.Mask 100 252 100 285`: bar y 261.76 .. 267.96; `edges ... 80 265 125 265`: x 90.34 .. 117.24; vertical bar cuts at y 270 / 272 / 274 / 276 / 278: inner edge 107.23 / 110.29 / 107.49 / 109.95 / 109.92, outer 116.0-116.35; `edges ... 113 252 113 292`: y 262.17 .. 278.32 | x 90.21 .. 116.24, y 261.95 .. 278.11 (photo), bars 5.95 / 6.29 | ok (the survey's 8.7 vertical bar is a local bulge at y 270-274; most cuts read 5.8-6.1) |
| Q1 bottom bracket | `edges B.Mask 100 310 100 342`: y 326.37 .. 332.74; `edges ... 80 330 125 330`: x 89.08 .. 115.29; `edges ... 100 320 125 320`: 107.17 .. 115.69; `edges ... 113 305 113 342`: to 316.76 .. 332.58 | x 89.09 .. 115.50, y 316.55 .. 332.55, bars 6.32 / 8.25 | ok |
| U1 pin-1 L | vertical bar `edges B.Mask 388 272 408 272`: 395.97 .. 400.46; `edges ... 398 252 398 298`: 262.64 .. 289.09; horizontal bar `edges ... 408 275 408 298`: 283.35 .. 289.14; `edges ... 388 286 430 286`: 397.17 .. 415.68 | x 395.85 .. 415.15, y 262.75 .. 288.80, bars 5.1 / 5.5 | ok |
| U4 pin-1 L | `edges B.Mask 1225 250 1245 250`: 1231.94 .. 1237.48; `edges ... 1235 236 1235 272`: 246.30 .. 266.03 (VE020 in it); `edges ... 1248 252 1248 275`: 260.46 .. 266.17; `edges ... 1225 263.5 1268 263.5`: 1233.68 .. 1257.85 | x 1232.25 .. 1257.05, y 243.75 .. 265.70 (the tapered tip 2.5 higher than the ink: zoom-only) | ok |
| X1 dot | `circle B.Mask 991.2 45.8 --rmax 8`: (991.23, 45.71) d 6.72 | (991.23, 45.77) d 5.97 | ok |
| L3 dot | `circle B.Mask 1071.3 177.3 --rmax 7`: (1071.29, 177.28) d 4.44 | (1071.29, 177.31) d 4.15 | ok |
| U6 dot | `circle B.Mask 1021.2 118.2 --rmax 8`: (1021.10, 118.14) d 6.35 (rms 7 px: an irregular blob reaching y ~125, both bottom photos, crop `u6dot`) | (1021.16, 118.15) d 6.1 | ok |
| J1 dot | `circle B.Mask 938.6 387.9 --rmax 8`: (938.56, 387.85) d 7.45 | (938.59, 387.87) d 6.85 | ok |

Note on the board text (ok, letter shapes): the original font's letters are wider and its spaces narrower than KiCad's, so
with the line ends matched the inner letters sit up to ~3-8 off (N's right stem, "e v", line 2's "2 0"); this is what the
37 SILK+ / the WHITE blobs on the board text in maskcheck are (largest SILK+ 87.6 mil^2 at line 2's "2"). At 1x (crop
`T1_text_pair`) the drawn lines cover the printed lines: same place, height, length.

## 2. The fab marks on F.Fab (documentation, not printed)

| mark | photo | drawing | class |
|---|---|---|---|
| "MyRsky" letters | crop `T7_logo_pair` | KiCad's upright font at the printed box (x ~386 .. 583, caps ~165 .. 206) - the italic raster letters are not traced (the drafter's documented choice) | ok |
| the logo's band | crop `T7_logo_pair` | a traced line on the band's centre line, w 3.3; follows the band incl. the curl at the left end and the irregular upper-right arc | ok |
| UL mark (R + U) | crop `T7_logo_pair` | one filled outline with the R's hole as a keyhole; outer extents on the printed block within ~1-2 | ok |
| "4" | crop `T7_logo_pair` | on the printed 4 | ok |
| "E360046" | `edges F.Mask 615 290 640 290 --thr 185`: left 628.21; `edges ... 818 296 842 296`: right 828.96; `edges ... 632 262 632 315`: E stem 272.56 .. 304.71 | drawn box ~628.5 .. 828.6 (crop `T4_u5_pair`: on the print) | ok |
| "MRK 94V-0" | `edges F.Mask 598 340 622 340 --thr 185`: left 610.24; `edges ... 848 336 872 336`: right 858.88 | on the print (crop `T4_u5_pair`) | ok |
| date code "2915" | 7-segment bars (crop `T6_j2_pair`); `edges F.Mask 1040 355 1062 355 --thr 185`: digit 4's c bar 1048.54 .. 1053.11 | 18 bars (GFT07-GFT24), every bar on its printed bar (GFT24 1048.65 .. 1053.35), the segments read 2 / 9 / 1 / 5 | ok |

## 3. The added designators

Checked on the readback (one label per footprint, 92 / 92, each on its part's side; classes) and with a drawing-only helper
(clearance of each label's drawn glyphs to every opening, the printed silk, the F.Fab marks, the other labels, the board
edge, and its distance to its own part's lands vs the nearest other part's), then on the photo crops and the maps.

- **Class**: top 13 labels `size [12.5, 12.0] thick 3.0`, not mirrored; bottom 58 labels `[13.0, 12.5] thick 3.1`, mirrored
  (56 at rot 0, TP8 / J8 at rot 90); both thicknesses within KiCad's 25 % cap. ok.
- **Hidden set**: H1-H13, FID1-FID3, TH1, TH2 (top, 18) and FID4-FID6 (bottom, 3) hidden (on F.Fab / B.Fab), every other part
  printed. ok.
- **Clear of openings**: every label >= 3.02 from the nearest opening (C21 3.02, C8 3.03, C16 / C3 / C28 / C18 / C6 3.05 ..);
  no DRC silk item. **Clear of the printed silk**: closest U6's dot 3.20 (X1's label), U2's outline 3.89 (U2's label, inside
  it), the ring 12.5 (R25), the board text 12.8 (J6). **Clear of the fab marks**: closest the logo's band 3.58 (C22), the date
  code 28.5 (J2). **Other labels**: closest C14-R22 3.03, C9-C10 6.06, TP9-U1 8.54, L1-R11 8.89. **Inside the board**: all;
  closest to the edge J7 5.95, J1 7.47, J8 7.83, U5 8.18, L8 8.71.
- **Top (13)**: all ok (crops `T2_ring`, `T3_col`, `T4_u5`, `T5_j6`, `T6_j2`, `T8_u3r1`): C25 / R25 centred below their
  parts; the column C12 / R26 / L7 / C13 / L6 each right of its row at one x; C22 left of the vertical C22; U5 centred below
  its lower land row; J2 centred below its tabs (50.8 from its copper, but no other part within 137); J6 centred above J6.1
  (12.8 below the board text); U3 right of its finger row at its centre height; R1 above R1.

### Doubtful (read ambiguously / cramped)

| label | where now | the problem | options |
|---|---|---|---|
| **U4** | ink x 1290.3 .. 1313.6, y 161.4 .. 178.1, centred above U4's window | sandwiched between C1 (above, 3.3 from C1.2's opening) and U4's window (below): it is **nearer to C1's lands (5.9) than to U4's (8.1)**, directly under C1's centre | **better**: U4 at rot 90 in the free strip right of U4's window: ink x ~1364.1 .. 1380.2, y ~207 .. 229 (ink centre (1372.2, 218)): 3.0 from the window (its right edge 1361.07), 3.7 from the right board edge, nothing else there (items.py: only U4's lands, VE022 at (1343.4, 258.5)); then C1's label goes to U4's present place (centred under C1, ink x ~1286 .. 1308, y ~161.5 .. 177.6). Or keep (U4 is centred on its window; C1 has its own label) |
| **C1** | ink x 1240.1 .. 1262.8, y 139.2 .. 155.3, left of C1 | between L1.2 and C1.1 (30-mil gap): **equidistant** (own 5.9, L1 6.1); reads as C1's only because L1 has its label above L1 | the U4 arrangement above (C1 below C1), or keep |
| **C14** | ink x 445.8 .. 481.0, y 213.0 .. 229.7 (the drafter's COMPROMISE) | half a row above C14 (C14's row y ~227-248), **nearer to U1's lands (5.3) than to C14's (7.3)**, 3.03 under R22's label: "R22 / C14" stack beside R22's row; reads as C14's only by the column pattern | no better place found: left of C14 at its row U1's window leaves 16 mil (a rot-90 label needs 16.1 + clearances), below is L27's row, right is U2's outline (4.5). Keep; or smaller text for C14 alone (breaks the class); or hidden |
| **R10** | ink x 1100.0 .. 1134.0, y 13.3 .. 29.4 (COMPROMISE) | above U6's right window column (x ~1096-1127), **nearer to U6 (5.8) than to R10 (6.0)**, its right end 4 from R10.1 | no better place: above R10 ~18 to the edge (label 16.1), right J7 10 away, below R11 (12-mil web), left of R10.1 11 mil. Keep (it touches R10's row; U6 has its own label centred between its windows); or smaller / hidden |
| **X1** | ink x 994.8 .. 1017.5, y 110.8 .. 126.9 (COMPROMISE) | right of X1's window's lower half, but just below U6's left window and **3.2 from U6's printed pin-1 dot**; own 6.3 vs U6 6.6; on the photo (crop `B5_x1_pair`) it reads as "X1 . C18" under U6 | no better place (above C20's row, below C21's row, left U2's outline 9). Keep; or smaller text |

### Ok with a note

- **U2**: inside U2's outline under its top side (3.89 from the outline): it will be under the BGA once mounted. Outside there
  is no room (above the outline ~13.7 to the edge; C's U2 label was above its outline, which B's board does not allow). ok.
- **C20** (COMPROMISE): right of C20.2 at the top edge, over U6's left window's left end; own 5.7 vs U6 6.2; next to its
  part at its row. ok.
- **L27** (COMPROMISE): below L27.2, between L27 and R8, 7.2 from U2's outline; own 5.8, TP9 16.4. ok.
- **Q1**: right of Q1.3 at its row, 13.6 beside C4's label (both at y ~285-306: "Q1 C4"); own 5.6 vs C4 11.4. ok.
- **R2**: centred above R2's window, directly under C17's centre (own 5.1, C17 7.7); C17 has its label right of C17. ok.
- **L4**: right of L4.2 at its row, L8.1's corner 8.3 above-right (own 6.3). ok.
- **J7** (COMPROMISE): up-right of J7 by the top edge (5.95), 5.0 from H2's opening; nearest visible part J7. ok.
- **J8** (rot 90): above-right of J8 by the right edge, nearer to the hidden H2 (11.6) than to J8 (12.6); the only part it
  can name. ok.
- **J3**: 20.8 from J3's long diagonal land, the nearest other label C28's 24.9 away. ok.
- **Labels over tented via holes** (the original also prints over tented vias, e.g. "e p t" over VE003 / VE002, so allowed):
  a via drill lies inside the glyph area of top **L7** (VCE004), **C13** (VCE006) and bottom **C19** (VCE034, VCE035), **C24**
  (VCW033), **L27** (VW019), **R22** (VW010), **C11** (VW006), **R9** (VW004), **L3** (VCE014), **TP8** (VE016), **R24** (VE014),
  **C1** (VE009): the hole will show as a dark dot in the text (still legible at 1x). Where room is free a small move clears it:
  the row C26 / C24 / C19 can go ~8-10 lower (45 mil to the bottom edge), L7 ~10 to the right; optional, not a finding.

## 4. maskcheck and DRC

- `maskcheck.py B F --work r7xs` (full list `--top 2000`): WHITE 380 blobs: the F.Fab marks (not printed, expected), the board
  text's letter shapes, copper-edge glints (cu 40-100 %), the reflection round H1's ring (crop `white_spots`, (512, 72)), the
  left end's hole rims and bare strip (7a, not drawn): no printed item missing. SILK+ 77: 40 at the 13 added designators
  (expected), 37 on the board text's letter shapes (above), none elsewhere.
- `maskcheck.py B B --work r7xs`: WHITE 293 blobs: glints, hole rims / left end, U2's top-side pour-edge glint (y 23-30 under
  the outline's top line, x 625-860; crop `white_spots`, the line itself measured above), two residue spots ((269, 333) ~7 x
  10, (1197, 357) a smear below L4.2's opening): none a printed mark. SILK+ 174: 167 at the 58 added designators, 7 slivers
  <= 26 mil^2 / 2 thick along U2's outline (spread).
- DRC (`work/B/drafts/r7xs/drc.json`): no silk-over-pad / opening, silk-overlap or silk-to-edge item. The 73 text-height and
  71 text-thickness warnings are KiCad's default minimums (step 8), not findings.

## What I checked and found right

Every printed designer mark (14) in place, size and width; nothing printed left out on either side; the fab marks (7) on
their printed places at 1x; one designator per part (92 / 92) on its own side at its side's class; the hidden set; every
label on mask, >= 3 from every opening, clear of the printed silk, the fab marks and the other labels, inside the board;
every top label and all bottom labels but the five above read as their own part's.
