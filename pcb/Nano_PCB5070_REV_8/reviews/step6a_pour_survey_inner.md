# Step 6a: pour survey, inner layers In1-In4 (surveyor dzi, 2026-11-24)

Measurements only; the orchestrator decides. Board A's files were not opened. All values in mil.

## Method

- **Spot choice (visual):** whole-layer overviews (zoom 1.4) and 6 tiles 320 x 320 per layer at zoom 3
  (`work\D\views\dzi\ov_*.png`, `t_<layer>_<n>.png`), then zoom 4-14 crops wherever a spot was chosen or looked odd
  (`r1_*`, `r4_*`, `s4_*` (In4 split), `e1_*` / `e4_*` / `e14_left` (edges), `n2_a`, `i2_left` (In2), `gnd_sheet`
  (16 GND vias on In2 / In3), `x123` (relief exceptions)). Every number is a `measure.py D ...` result at a point / line
  chosen on a crop: `cut` (widths; `--dark` gaps), `circle` (disc / ring / anti-pad / hole), `edges` (radial crossings,
  arcs, corners), `edgeline` (edges along a side), `level` (GND via surroundings). Batches: a helper (scratchpad
  `dzi\m.py`) only runs measure.py at listed points and prints the plateau / edge / fit numbers; small scripts do the
  arithmetic on those numbers (distances to the outline lines / arc centres, radial distances from via centres, means,
  a least-squares circle through measured arc points). No thresholding / region / contour / skeleton code of my own.
  Raw outputs: scratchpad `dzi\log_*.txt`, summaries `dzi\out_*.txt`.
- The width survey's circle fits (`work\D\views\wsd\data\c_*.tsv`) were reused for anti-pads, barrels and holes
  (arithmetic only: centres vs the drawn vias, paired layer comparisons).
- **Edges near the board edge:** fixed mid-level thresholds (In1 184, In4 177, In2 165, In3 172; the photo's own
  laminate / copper levels at the edge band) instead of Otsu, because the black cut-out falls into many windows (Otsu
  gave 60 / 110 there). Pull-back = distance from the measured copper edge to the drawn outline (`outline.yaml`): lines
  for the sides, radius about the outline's arc centre for arcs.
- **Reading offsets** (design = raw + offset for copper widths / copper discs; gaps, dark discs = raw - offset; a
  pull-back (one copper edge) = raw - offset / 2): **In2 -0.4, In3 -0.7** (step 5a). **In1 / In4: -0.5 used for
  both.** Evidence (paired, same vias): the plated barrel (copper, the same drilled wall on every layer) reads In4 =
  In2 + 0.06..0.10 and In1 = In2 - 0.06 (n 47-54) -> In4 ~ -0.47, In1 ~ -0.35; the holes (dark) say In4 -0.61, In1
  -0.85; spoke widths read the same on both planes (7.90 / 7.77). But every round plane artwork reads In1 copper
  wider than In4 by 0.26-0.37: anti-pad 23.71 / 24.05 (paired -0.35, n 46), relief disc 24.17 / 23.80, relief ring
  39.8 / 40.06 (In1 without its blurred left column). With In1 -0.85 instead, In1's anti-pad / disc would equal In4's
  exactly (24.56 / 24.55; 23.32 / 23.30). Not settled: the plane artwork values are proposed as **one set for both
  planes** below (the two layers most likely carry the same CAM artwork); the In1 / In4 difference stays inside +-0.2
  of it.
- Noise of one edge reading ~0.2-0.3; along the board edge the photo distortion is ~0.5-1 (DRAFTING) and below
  y ~760 (no vias, the registration field extrapolated) it is larger: see 4.

---

## 1. In1.Cu (GND plane)

One unbroken plane, solid fill (no hatch), no island, no free edge: every edge is an anti-pad, a relief, or the board
edge pull-back. 39 joined vias (all by relief, none solid), 114 isolated.

### 1.1 Relief geometry of joined vias (circle fits from inside the hole, `circle --rmax 23`; spokes `cut` at r 13.5 / 16 / 18.5 across each diagonal)

| via | x | y | disc d raw | ring d raw | hole - disc centre | disc centre - via | note |
|---|---|---|---|---|---|---|---|
| VU024 | 230.8 | 168.6 | 24.17 | (no fit) | (+3.29, -0.58) | (-0.43, -0.04) | all 4 lenses run into anti-pads (VU014 / VU023 / VU025 / VU034) |
| VU045 | 395.8 | 227.3 | 24.26 | 40.07 | (+3.19, -0.88) | (+0.08, +0.25) | clean |
| VU046 | 450.7 | 231.3 | 24.30 | 39.80 | (+3.01, -0.55) | (+0.12, 0.00) | S lens into VU054's anti-pad |
| VU058 | 169.6 | 294.3 | 24.29 | (39.11, rms 4.6) | (+3.28, -0.67) | (-0.35, +0.30) | pair with VU057, see exceptions |
| VL005 | 450.7 | 357.1 | 24.27 | - | (+2.77, -0.47) | (+0.45, +0.07) | E / S lenses into VL006 / VL013 |
| VL012 | 387.5 | 388.5 | 24.12 | 39.90 | (+3.05, -0.43) | (+0.13, +0.06) | clean |
| VL026 | 65.0 | 467.8 | 23.94 | 39.22 | (+2.97, -0.38) | (+0.30, +0.19) | SW spoke ends in VL030's lens |
| VL039 | 39.8 | 544.4 | 24.07 | 39.02 | (+3.00, -0.74) | (+0.75, -0.43) | left column |
| VL043 | 419.7 | 595.1 | 23.92 | 39.96 | (+3.32, -1.10) | (-0.24, +0.44) | clean |
| VL052 | 458.9 | 633.3 | 24.03 | 40.19 | (+3.42, -1.17) | (+0.17, +0.29) | clean |
| VL066 | 570.1 | 674.2 | 24.51 | 39.93 | (+3.52, -0.62) | (-1.37, +1.09) | relief sits ~1.7 SW of the drawn via (doubtful, local) |
| VL071 | 503.6 | 712.2 | 24.11 | 39.80 | (+3.11, -0.68) | (-0.34, +0.38) | clean |
| more ring fits | | | | VU015 39.62, VL057 39.82, VU038 39.40, VU074 39.52; left column VU001 38.28, VU010 38.68, VU039 38.12, VL018 38.54, VL030 38.65 | | | left column reads small (blur) |

- **Disc** raw 24.17 (n 12, sd 0.17) -> 23.67 corrected. **Ring (relief outer)** raw 39.31 all (n 15, sd 0.71);
  without the left column (x < 70: 38.1-38.7, the blurred edge) **39.8** (n 11, 39.0-40.2) -> 40.3.
  **Relief gap radial** (ring - disc) / 2 = 7.8 raw -> 8.3.
- **Centred on the artwork, not on the drilled hole:** disc centre - drawn via (-0.06, +0.22) sd 0.5 / 0.4; the hole
  sits (+3.16, -0.69) (sd 0.21 / 0.25) from the disc, the same as from the isolated anti-pads (+3.12, -0.67, n 63);
  relief ring concentric with the disc ((+0.08, -0.04), n 9).
- **Spokes:** 4, on the diagonals, widths across the middle of the gap (r 16): NE 7.91 (n 33), NW 7.83 (35), SE 7.90
  (32), SW 7.96 (33) -> **7.90 raw, 7.40 corrected**; r 13.5 reads the same (7.4-8.6), r 18.5 flares into the plane
  (8.4-12). **Angles exactly 45 / 135 / 225 / 315 through the disc centre:** spoke centrelines at r 16 lie
  +0.13 / +0.09 / +0.03 / -0.19 (sd 0.5-0.6) off the via-centre diagonals (< 0.5 deg); spokes centred on the hole would
  lie +1.8 / +2.7 / -2.7 / -1.8 off.
- **Exceptions (every joined via scanned: radial `edges` r 8-24 along each diagonal + cuts; flagged ones on crops):**
  - spoke cut by a neighbour's anti-pad: **VU038 NE** (VU035's anti-pad, 19.8 away at -77 deg; dark from r 11.7 to
    22.1) -> 3 spokes; **VU061 NW** (VU052's anti-pad, 20.2 away; only a 2.9 remnant) -> 3 spokes (its SE spoke reads
    narrower, 6.4-6.6);
  - **VU057 / VU058 pair (19.1 apart, crop `x123.png` right):** their facing lenses (VU057 E, VU058 W) are absent:
    solid copper between the two discs; VU057's NE and VU058's SW spokes run into the other's N / S lens (dark r
    11.7-17.1 / 12.8-18.4). Each has 3 lenses and 3 spokes, plus the solid web to the other;
  - spokes ending in a neighbour's lens: **VL026 SW / VL030 NE** (37.5 apart; dark from r 18.7 / 18.3 on) -> 3 spokes
    each;
  - edge clearance: **VU074** (x 26.6) W lens opens into the edge pull-back, its NW and SW spokes run into the edge
    band (dark from r 12-13) -> 2 spokes (NE, SE); **VU065, VU073, VL007** E lens opens into the edge clearance, their
    spokes exist; **VU073 SW** spoke narrowed / cut by the lens it shares with VL007 (33.4 apart; dark r 14.7-19.1),
    **VL007 SE** reads 4.9-5.4 (doubtful, scratches): see doubtful spots;
  - narrow-looking spokes that are scratches (edge crossings show copper 7.5-8 wide with 0.2-0.3 dark specks): VL059 NE,
    VL009 NW, VL039 NW, VL003 NW (left as normal 4-spoke vias).
- **Neighbouring reliefs merge:** yes, lens into lens where two joined vias are 31.8-39.5 apart on an axis
  (VU010-VU019-VU030-VU039 column, VU073-VL007, VL009-VL015: one merged lens between them), and lens into a
  neighbour's anti-pad where an isolated via is <= 32 away on an axis (VU001 S, VU003 W, VU024 all four, VU046 S,
  VU067 W, VL003 S, VL005 E / S, VL009 E, VL057 N, VL061 S). The spokes survive in all these (only the cases above lose
  a spoke).

### 1.2 Isolated vias (anti-pads)

- Survey (`c_In1.tsv`): **d 23.66 raw** (n 86, sd 0.34) -> 24.16; without the left column ~23.75 -> 24.25. Centred on
  the artwork (anti-pad - drawn via (-0.02, +0.03), hole (+3.12, -0.67) off). Left column reads small / off: VU056
  22.33, VL045 23.07, VL053 22.06 (blur).
- **Merged anti-pads** (centres < 24 apart, dark all the way between, team 1 and crops): VU018+VU028 (22.9),
  VU054+VU063 (23.8), VU071+VL004 (22.3), VL020+VL023 (22.0), VL033+VL034+VL036 (21.5 / 25.6), VL058+VL062+VL065
  (17.4-20.1), VL076+VL077 (21.3). Lobes where a neighbour's relief lens runs in: VU009, VU014, VU018, VU023, VU025,
  VU028, VU034, VU054, VU066, VL010, VL046, VL049, VL064, VL069, VL070 (team 1); VL022 runs into the edge clearance.
- **In1's left column (x < 70; step 4a) checked locally:** anti-pad / disc centres of VU010, VU056, VL039, VL045, VL053,
  VL067 sit **+0.84 in x** (+0.30..+1.22) from the drawn vias; VL018 / VL026 (x 61-65) -0.86 / +0.19; the right
  column ~-0.1. In4's left column: +0.15. So In1's photo reads its left-edge features ~0.8 too far right: the left
  pull-back below is corrected by -0.84.

### 1.3 Edge pull-back (`edgeline` 30 long at the spot, `--thr 184`; arcs: radial `edges` about the outline centre)

| side | spots (position: raw pull-back) | mean raw | sd | corrected (+0.25) | note |
|---|---|---|---|---|---|
| top | x 140 16.51, 190 16.17, 240 17.14, 290 17.28, 340 16.37, 390 16.30, 440 16.89, 490 16.95, 540 16.94 | 16.73 | 0.40 | 16.98 | |
| left, y 380-630 | 380 16.92, 430 17.00, 480 17.11, 530 17.35, 580 16.86, 630 17.83 | 17.18 | 0.36 | 16.59 (- 0.84 registration) | |
| left, y 130-330 | 130 19.34, 180 18.64, 230 18.14, 280 17.75, 330 18.33 | 18.44 | 0.60 | 17.85 (- 0.84) | top-left reads ~1.3 more |
| right | y 90 17.66, 140 17.42, 240 17.00, 290 17.39, 340 17.54, 390 16.70, 440 16.73, 540 16.83, 590 17.30, 640 16.60 | 17.12 | 0.39 | 17.37 | 190 / 490 dropped (anti-pads of VU029 / VL031 in the band) |
| tongue tip (y 957.9) | x 260 17.25, 320 16.82, 380 16.49, 440 16.89 (200: 18.32 rms 0.98) | 16.86 | 0.31 | 17.11 | |
| chamfer (x+y 104.18) | t 30 22.37, 50 22.17, 70 22.26, 90 21.49 | **22.07** | 0.40 | 22.32 | **+5.1 over the sides** |
| top-right arc (566.5, 72, r 72) | -85 17.56, -75 17.43, -65 17.72, -55 18.22, -45 18.23, -35 17.95, -25 18.59, -15 18.03, -5 16.82 | 17.84 | 0.52 | 18.09 | radius 54.16 about the outline centre; middle 1.5 more than the ends |
| blend chamfer-top (r 42) | 232 22.40, 245 19.98, 258 17.47 | 19.95 | | | follows chamfer -> top |
| body corners BL / BR | BL 16.8-21.3 (mean 19.09), BR 15.8-19.9 (18.47) | | 1.7-1.8 | | outline arcs uncertain +-6 |
| tongue sides (outside the dent) | L y 858-874 19.8-21.3, 920-936 19.7-20.9; R 858-874 20.2-21.0, 920-936 20.3-21.0 | L 20.5, R 20.5 | | 20.7 | **+3.5 over the body sides** |
| tongue dent y ~879-911 | L 22.0-24.0, R 23.1-24.6 | | | | the copper steps in ~3 (both sides) |
| notch sides (x 96.8 / 544.5) | L 19.98 / 19.78 / 20.00, R 20.06 / 20.23 / 20.80 (y 790 / 800 / 810) | L 19.9, R 20.1 | | 20.2 | |
| steps (y 833.3 / 832.7) | L 18.75, R 18.50 (rms 0.97) | | | | |
| body bottom flats | L (x 73) 15.46, R (x 567) 13.97 | | | | 1 short spot each |
| notch concave corners (r 19 / 16.5) | L 15.5-17.8 (mean 16.21), R 13.5-19.2 (15.49) | | | | |

### 1.4 Narrowest plane copper

- Webs between two isolated anti-pads (`cut` along the line of centres, at the middle): 31.2-31.6 pitch 6.6-8.9 raw
  (VU032-VU033 6.97, VU033-VU034 8.67, VU049-VU050 8.21, VU022-VU023 6.63, VL010-VL011 7.68, VL013-VL014 8.11,
  VL016-VL017 8.87, VU023-VU033 vertical 6.78); **narrowest at the 29.6 pitch VU050-VU051: 6.14 raw (5.6 corrected)**.
  Below ~24 they merge (1.2).
- Spokes: 7.9 raw; the cut remnant VU061 NW 2.9 raw joins nothing beyond VU052's anti-pad.
- No sliver that joins nothing.

---

## 2. In4.Cu (split plane: VDD R1, +2V8 R2, VIN_LDO R3)

Solid fill, no island (team 1's check at (617-622, 455-485) confirmed on the crops), free edges = the two splits only.
22 joined vias (relief), 131 isolated.

### 2.1 Relief geometry

| via | x | y | disc d raw | ring d raw | hole - disc | disc - via |
|---|---|---|---|---|---|---|
| VU004 | 229.7 | 96.7 | 23.86 | 39.79 | (+2.83, -0.62) | (+0.11, +0.10) |
| VU007 | 356.5 | 97.6 | 23.56 | 39.92 | (+2.46, -0.59) | (+0.07, -0.29) |
| VU011 | 119.5 | 123.2 | 23.74 | 39.64 | (+2.28, -0.35) | (-0.06, -0.01) |
| VU020 | 119.4 | 160.8 | 23.78 | 40.23 | (+2.24, -0.70) | (+0.02, 0.00) |
| VU031 | 119.3 | 197.5 | 23.68 | 40.44 | (+2.25, -0.43) | (+0.11, +0.16) |
| VU040 | 119.6 | 236.9 | 23.63 | 40.01 | (+2.52, -0.08) | (-0.10, +0.04) |
| VU042 | 230.8 | 231.3 | 23.80 | 40.16 | (+2.49, -0.23) | (-0.26, +0.14) |
| VU056 | 38.7 | 283.6 | 24.00 | 39.55 | (+2.45, -0.27) | (-0.14, 0.00) |
| VU063 | 453.2 | 287.5 | 23.66 | 39.85 | (+2.58, -0.32) | (-0.33, +0.06) |
| VU068 | 297.8 | 325.1 | 23.72 | 40.20 | (+2.46, -0.48) | (+0.29, +0.28) |
| VU072 | 531.5 | 337.7 | 23.98 | 39.55 | (+2.24, -0.43) | (+0.04, +0.02) |
| VL008 | 531.4 | 375.3 | 23.70 | 39.90 | (+2.52, -0.38) | (+0.07, +0.10) |
| VL028 | 117.2 | 492.0 | 23.86 | 40.25 | (+2.18, -0.33) | (+0.11, -0.31) |
| VL035 | 228.6 | 525.0 | 23.96 | 40.22 | (+2.86, -0.22) | (+0.04, -0.02) |
| VL045 | 43.7 | 603.7 | 24.19 | 40.22 | (+2.23, -0.59) | (-0.41, +0.04) |
| VL046 | 388.0 | 604.8 | 23.71 | 40.65 | (+2.54, -0.21) | (+0.05, +0.06) |
| VL063 | 505.4 | 672.7 | 23.79 | 40.38 | (+2.33, -0.10) | (+0.24, -0.02) |

- **Disc 23.80 raw** (n 17, sd 0.16) -> 23.30; **ring 40.06** (n 17, sd 0.32) -> 40.56; **relief gap radial 8.13 raw
  -> 8.63**. Centred on the artwork (disc - via (-0.01, +0.02) sd 0.2; hole (+2.44, -0.37) off, the same as from the
  anti-pads (+2.50, -0.51, n 98)); ring concentric ((+0.03, -0.09)).
- **Spokes** at r 16: NE 7.85 (n 20), NW 7.57 (20), SE 7.72 (21), SW 7.92 (21) -> **7.77 raw, 7.27 corrected**.
  Centrelines -0.05 / 0.00 / +0.06 / +0.02 off the via diagonals (sd 0.22-0.25; hole-centred would be +1.4 / +2.1 /
  -2.1 / -1.4): **exactly 45 / 135 / 225 / 315 through the disc centre**.
- **Exceptions:**
  - **VU052 SE** spoke cut by VU061's anti-pad (20.2 away; dark r 10.9-22.1) -> 3 spokes NE / NW / SW (all four
    lenses run into neighbouring anti-pads, team 1);
  - **VU064 (crop `x123.png` middle):** only N and E lenses; its W side is solid copper up to split 1 (x ~510), and
    split 1 (y 306.5-314.5) runs where its S lens would be (the split is its S relief); SE / SW spokes end in the
    split at r 19-20.6. Joins R2 through NE / NW and the solid W side;
  - **VL069** N lens runs into split 2 below VL061's anti-pad; **VL070** N lens into the lobe of VL066's anti-pad
    (split 2) (team 1; both keep their 4 spokes);
  - scratch-narrowed readings that are full spokes on the edge crossings: VU011 SW (3.6), VL045 NW (4.9), VU007 NW
    (4.4) (copper 7.6-7.8 between the lenses, with 0.2-0.3 dark specks; crop `r4_vu007z.png`).
- **Merging reliefs:** VU011-VU020-VU031-VU040 column (36.7-39.4 apart: one merged lens between neighbours), VU072-VL008
  (37.6); lens into anti-pad: VU007 W (VU003), VU042 W / N (VU041, VU034), VU063 N (VU054), VU068 E (VU069).

### 2.2 Isolated vias

Survey **d 24.05 raw** (n 108, sd 0.25) -> 24.55; centred on the artwork ((-0.01, 0.00); hole (+2.50, -0.51) off).
Merged: VU057+VU058, VU071+VL004, VL020+VL023, VL033+VL034+VL036, VL058+VL062+VL065, VL076+VL077. Anti-pads on / in a
split: VU021, VU029, VU035, VU036 (by a neck), VU038, VU055 (split 1), VL024, VL029, VL059 (split 1), VL061, VL066,
VL067 inside split 2, VL068 / VL071 touch it; VU029, VU037, VU074, VL022, VL031 run into the edge clearance.

### 2.3 Split gaps (`cut --dark` across the gap, `--len 8-10`; Otsu, levels ~120 / 237)

**Gap width raw 7.99** (n 96, sd 0.27, 7.09-8.60; split 1 7.97 n 62, split 2 8.03 n 34) -> **8.49 corrected**.
Team 1's 7.63 / 7.63 / 7.86 (`width --dark`) are single spots; cuts at the same places read (400, 697) 7.64-8.06 within
+-10 along the gap, (567.9, 410) 7.69-7.71, (250, 468) 7.86-8.14. One constant width along both splits (no trend).

**Route (gap centreline; each straight piece from >= 2 cuts; 45-deg pieces as x+y or x-y = const, the 3-4 cuts of
each agree within 0.3):**

| piece | centreline | cuts (centre, raw width) |
|---|---|---|
| S1 a | y = 168.9 from the right edge clearance (merges with VU029's anti-pad, x > ~600) west to x 537.4 | (545, 169.17) 7.77, (550, 169.00) 8.10, (565, 168.93) 8.27, (580, 168.88) 7.99, (588, 169.00) 7.61, (595, 168.81) 7.49 |
| S1 b | x + y = 706.3 (SW) to (506.0, 200.3) | (522.25, 184.25) 8.00, (525.76, 180.26) 7.78 |
| S1 c | x = 506.0 down to the chamfered corner | (505.85, 238) 7.90, (505.93, 242) 7.71, (506.23, 280) 8.02; anti-pads of VU036 / VU038 / VU055 on it |
| corner | 90 deg turn x 506.0 -> y 310.6, **cut by a 45-deg chamfer, legs ~8.9** on the centreline (bisector edge cuts: outer edge 7.83 inside the sharp corner, inner 4.84 -> chamfer offset 6.2 / 6.5 from the centreline corner) | `edges` (497, 319.6)-(512, 304.6) and (516, 300.6)-(504, 312.6) |
| S1 d | y = 310.6 east | (520, 310.52) 8.28, (540, 310.76) 7.75 ((530) 9.61 beside VU064) |
| S1 e | x - y = 236.4 (SE) | (550.74, 314.26) 8.05, (554.74, 318.26) 8.41, (558.58, 322.42) 8.11 |
| S1 f | x = 567.8, y ~347-477 | (567.72, 350) 7.69, (567.86, 380) 7.73, (567.89, 410) 7.71, (568.01, 440) 7.48, (567.78, 465) 7.68 |
| S1 g | x + y = 1044.6 (SW) to (544.4, 500.2) | (560.29, 484.29) 7.92, (555.26, 489.26) 7.67, (550.34, 494.34) 8.34; VL029's anti-pad merges at x 510-535 |
| S1 h | y = 500.2 west to x 352.8 | x 360 500.42 8.14, 370 500.34 8.18, 400 500.41 8.08, 415 500.10 8.41, 430 500.12 8.05, 445 500.02 8.48, 460 499.93 8.13, 475 500.02 7.76, 490 500.23 8.31, 505 500.13 7.82 |
| S1 i | x - y = -147.4 (NW) to (322.4, 469.8) (VL024's anti-pad at the corner) | (331.84, 479.16) 8.01, (338.20, 485.80) 8.12, (344.84, 492.16) 8.15 |
| S1 j | y = 469.8 west to x 168.6 | x 180 469.76 8.23, 200 470.00 8.16, 220 469.82 8.29, 240 469.77 7.98, 260 469.94 8.14, 280 469.69 8.02, 300 469.85 7.67 |
| S1 k | x - y = -301.2 (NW) to (159.7, 460.9) | (161.64, 462.86) 8.30, (163.70, 464.80) 8.19 |
| S1 l | y = 461.0 west to x 100.4 | x 110 461.14 7.85, 125 460.87 7.95, 140 460.96 8.02 |
| S1 m | x + y = 561.4 (SW) to (80.4, 481.0) | (91.75, 469.75) 7.97, (87.62, 473.62) 8.03 |
| S1 n | x = 80.4, y 481-506 | (80.43, 485) 7.77, (80.34, 495) 7.81 |
| S1 o | x - y = -425.5 (SE) to (167.5, 593.0) | (98.88, 524.12) 7.92, (123.54, 549.46) 7.70, (148.82, 574.18) 7.74 |
| S1 p | x = 167.5 down to the T at y 681.9 | y 600 167.26 7.46, 610 167.58 8.02, 625 167.51 7.86, 640 167.55 7.96, 655 167.55 8.08, 670 167.53 7.70 |
| S2 a | y = 681.9 from the left edge clearance (open at x < ~15; VL067 / VL061 anti-pads inside) east to x 265.8 | x 20 681.79 7.58, 52 681.82 7.64, 60 681.83 8.22, 65 681.77 7.09, 80 682.05 8.31, 105 682.08 7.87, 140 681.85 7.89, 210 681.91 8.28, 230 681.91 7.75, 250 682.02 8.05 |
| S2 b | x - y = -416.1 (SE) to (280.3, 696.4) | (269.88, 686.12) 8.26, (274.37, 690.63) 8.12, (278.07, 693.93) 7.80 |
| S2 c | y = 696.4 east to x 527.3 (VL071's anti-pad touches from below at x ~495-515) | x 290 696.27 7.91, 330 696.54 8.05, 345 696.59 7.89, 360 696.26 8.14, 375 696.44 8.15, 390 696.62 8.06, 405 696.42 7.99, 420 696.26 8.31, 435 696.31 8.07, 450 696.36 7.76, 465 696.49 8.05, 480 696.41 8.60 |
| S2 d | x + y = 1223.7 (NE) to (549.0, 674.7) | (532.14, 691.64) 8.21, (535.88, 687.88) 8.12, (539.12, 684.62) 8.37, (542.99, 680.49) 8.09 |
| S2 e | y = 674.7 east through VL066's anti-pad into the right edge clearance | x 555 674.79 8.14, 595 674.73 8.49, 607 674.75 8.11, 615 674.63 8.33 |

- **Corner angles:** every piece is horizontal, vertical or exactly 45 deg; the only 90-deg turn (506, 310.6) is a short
  45-deg chamfer. **T-junction** (167.5, 681.9): plain T, the copper corners of R1 / R2 nearly sharp (bisector cuts
  0.6-1.4 inside the sharp corners).
- **Ends:** all three ends open into the board-edge clearance (no free end); anti-pads on the route merge with the gap.

### 2.4 Edge pull-back (`--thr 177`)

| side | spots | mean raw | sd | corrected (+0.25) | note |
|---|---|---|---|---|---|
| top | x 140 15.50, 190 15.46, 240 15.52, 290 15.57, 340 15.65, 390 15.78, 440 15.95, 490 16.65, 540 16.60 | 15.85 | 0.46 | 16.10 | rises +1.1 to the right (0.16 deg) |
| left, y 430-680 | 430 16.83, 480 16.27, 530 16.25, 580 16.13, 630 16.00, 680 16.23 (profile every 20: 15.6-17.0 for y 410-670) | 16.29 | 0.29 | 16.54 | |
| left, y 110-390 | 130 21.60, 180 18.80, 230 18.55, 280 19.75, 330 20.56, 380 18.69 (profile 18.1-21.6) | **19.66** | 1.22 | 19.91 | **+3.4: a ragged, gradual bulge** (crop `e4_left_jog.png`), no designed step |
| right | y 90 17.02, 140 16.92, 240 16.21, 290 16.09, 340 15.96, 390 15.91, 440 16.62, 540 16.62, 590 16.56, 640 16.51 | 16.44 | 0.39 | 16.69 | 190 / 490 dropped (VU029 / VL031 anti-pads in the band) |
| tongue tip | x 200 16.68, 260 17.56, 320 17.66, 380 17.95, 440 18.42 | 17.65 | 0.64 | 17.90 | tilts 0.4 deg |
| chamfer | t 30 20.00, 50 19.73, 70 19.97, 90 19.80 | **19.87** | 0.13 | 20.12 | **+3.6 over the sides** |
| top-right arc | -85 17.04 ... -45 18.14 ... -5 16.73 | 17.68 | 0.52 | 17.93 | radius 54.32 about the outline centre |
| blend chamfer-top | 232 18.78, 245 18.54, 258 15.79 | 17.70 | | | |
| body corners BL / BR | BL 16.1-20.2 (18.23), BR 16.2-19.6 (18.21) | | | | outline arcs +-6 |
| tongue sides | L y 858-874 17.5-18.3, y 879-940 20.5-22.0 (no return); R 19.7-20.7 constant (no dent) | L 17.8 / 21, R 20.2 | | | |
| notch sides | L 18.01 / 19.78 / 24.52 (n 3, poor fits), R 20.36 / 20.37 / 20.78 | R 20.5 | | | |
| steps / flats | steps L 22.9 (n 3) / R 19.2; flats L 15.21, R 14.57 | | | | poor fits |
| notch concave corners | L 14.6-17.3 (15.51), R 13.8-18.8 (15.49) | | | | |

### 2.5 Narrowest plane copper

Webs between anti-pads: 31.2-31.6 pitch 6.6-8.8 raw (VU032-VU033 7.15, VU033-VU034 7.49, VU049-VU050 7.66, VU022-VU023
6.58, VU023-VU024 8.77, VL013-VL014 7.39, VL016-VL017 7.89, VU066-VU067 7.60, VU023-VU033 6.57); **narrowest VU050-VU051
(29.6 pitch) 5.70 raw (5.2 corrected)**. Copper between an anti-pad and a split: VU036 sits on split 1 "by a neck"
(team 1), VU055 / VU038 / VL029 / VL071 anti-pads merge with the split (no copper neck left). No sliver.

---

## 3. In2.Cu (GND pour on a signal layer)

### 3.1 Clearances

**(a) Pour -> other-net via pads** (radial `cut --dark` at 8 directions from 21 trace-via centres; kept: full plateaus
from the pad edge (r 7.5-11) to the pour edge (r 13-19.5)):

| via | net | spots (direction: gap raw) | mean raw |
|---|---|---|---|
| VU002 | J3_6 | 0: 7.11, 45: 6.23, 90: 7.05, 180: 6.71, 225: 6.26, 270: 6.70, 315: 7.26 | 6.76 |
| VU006 | J3_8 | 0: 6.97, 45: 7.14, 90: 6.94, 135: 6.94, 180: 7.43, 270: 7.00, 315: 7.16 | 7.08 |
| VU017 | J3_7 | 0: 7.01, 45: 6.90, 135: 6.91, 225: 7.01, 270: 6.68, 315: 7.16 | 6.95 |
| VL024 | BUCK_MODE | 0: 7.60, 45: 7.55, 90: 7.27, 135: 7.56, 225: 6.93, 270: 7.33, 315: 7.40 | 7.38 |
| VL032 | BUCK_MODE | 0: 7.42, 45: 7.39, 135: 7.01, 180: 6.88, 225: 7.33, 270: 7.44 | 7.25 |
| VL044 | VBUS | 0: 7.45, 45: 7.21, 90: 7.06, 225: 7.05, 270: 6.96, 315: 7.30 | 7.17 |
| VL050 | J3_12 | 45: 7.29, 90: 6.44, 135: 7.36, 180: 7.22, 225: 6.95, 270: 6.98 | 7.04 |
| VL056 | J3_7 | 0: 6.92, 45: 7.09, 90: 6.99, 135: 6.53, 180: 7.14, 225: 7.05, 270: 6.98 | 6.96 |
| VL058 | J3_3 | 90: 7.16, 180: 6.99, 225: 6.79, 270: 7.22, 315: 7.32 | 7.10 |
| VL073 | VBUS | 0: 6.68, 135: 7.05, 180: 6.98, 225: 7.41, 270: 7.23, 315: 7.30 | 7.11 |
| + 9 more | | VU014 6.99 (3), VU028 6.96 (2), VU044 7.34 (3), VU048 7.41 (1), VU055 7.09 (4), VL013 6.67 (5), VL016 6.64 (5), VL034 6.19 (2), VL037 7.20 (4) | |

**7.02 raw** (n 92, sd 0.33, 6.02-7.60) -> **7.42**. Pad edge r 9.32 (pad d 18.64 raw -> 18.24), pour edge r 16.35
(clearance ring d 32.7 raw -> 33.1). 15 readings fall outside 6-8 (4.2-5.8, 8.3-10.2); the ones checked (VU055 SE,
VL016 SW: a 3.6-4.1-wide plateau beyond the gap; VU044 S, VU014 S: the g07 / g05 trace there) are pad-to-trace gaps,
not the pour; the rest (VU017, VU022, VU028, VU048, VL034, VL037, VL044, VL058) were not checked one by one.

**(b) Pour -> tracks** (`cut` / `cut --dark` across the trace on straight runs; both sides where the pour is there):

| trace (group) | spot | gap(s) raw | note |
|---|---|---|---|
| g03 x 93 | (93, 200) / (93, 300) / (93, 420) | 6.78 + 6.85 / 6.85 / 7.42 + 6.89 | right side at y 200: the floating island (3.4) |
| g02 y 489.3 | (420, 489.3) / (400, 489.3) | 6.63 + 6.81 / 7.04 + 7.43 | |
| g05 y 151 | (250, 151) / (350, 151) | 7.20 / 6.64 + 7.07 | |
| g06 y 426 | (350, 426) | 6.45 (to the y 416 strip) + 7.30 | |
| g10 y 405.7 | (350, 405.7) | 7.41 + 6.68 (to the strip) | |
| g08 x 557 | (557, 400) / (557, 300) | 7.11 / 6.31 (left) | right side: GND track T2018 |
| g11 x 577.2 | (577.2, 400) | 6.75 (right strip) | left: T2018 |
| g16 y 579 | (350, 579) | 6.85 + 7.03 | |
| g17 y 812 (wide) | (320, 812) | 6.82 + 6.77 | |
| g12 y 310.4 | (430, 310.4) | 6.24 (below) | |
| g15 y 457 | (260, 457) | 6.42 + 7.87 | |
| g04 x 183.7 | (183.7, 220) | 7.32 + 7.11 | |
| g02 x 497.5 | (497.5, 370) | 6.73 | |
| g10 x 125.2 | (125.2, 320) | 6.91 | |

**6.92 raw** (n 30, sd 0.36, 6.24-7.87) -> **7.32**. Gaps on both sides of the pour strips (3.4): 6.68 raw (n 28, sd
0.35) -> 7.08. Pour -> pad and pour -> track are the same within 0.1 on In2.

**(c) Vias through the pour without a pad:** anti-pad d **25.09 raw** (survey n 50, sd 0.22) -> **25.49**; **centred on the
artwork** (anti-pad - drawn via (+0.05, +0.03) sd 0.22; the drilled hole / barrel sit (+3.45, -0.59) / (+3.42, -0.61)
off). As a clearance from the drawn hole (drill 5.77): 25.49 / 2 - 2.885 = **9.86**. (A via with a pad has its pour
edge at d 33.1: un-padded anti-pads are 7.6 smaller.)

### 3.2 Joins of GND vias

All 38 GND vias that the reading joins on In2 are **solid** (copper up to the barrel, no relief ring, no spokes):
brightness at 8 directions at r 10.5 / 13 (`level --r 1.2`) is copper (192-251) all round at 23 of them; at the other
15 the dark readings are neighbouring channels / anti-pads, checked on crops (`gnd_sheet.png`: VU001, VL043, VL052,
VU038, VU027, VL009, VU061, VL003; and the In2 review's ring check). **VU045** (GND) is a bare barrel in the channel
between U0_RXD and SPIFI_MOSI (not joined; reading). Two solid vias sit in copper narrower than their 18.2 pad:
**VU001** in a horizontal strip only 10.2-13.7 wide (y ~74-87; `cut` x 155 / 162 / 175 / 182: 13.42 / 13.65 / 12.01 /
10.17; gaps 7.57 / 5.99 to g03 above, 6.24 / 7.77 to g06 below) and **VU061**, whose copper edge is 4.55-4.70 raw
from the g13 trace at x 355-365 (cuts (355, 296) / (365, 296); 6.89 at x 375): there the edge is VU061's pad, not
pour.

### 3.3 Edge pull-back (`--thr 165`)

| side | spots | mean raw | sd | corrected (+0.2) |
|---|---|---|---|---|
| top | x 140 9.99, 190 9.67, 240 9.65, 290 9.64, 340 9.64, 390 10.05, 440 9.91, 490 10.11, 540 10.21 | 9.87 | 0.23 | 10.07 |
| left, y 280-680 | 280 9.50, 330 10.71, 380 11.28, 430 10.03, 480 10.61, 530 10.07, 580 9.64, 630 9.77, 680 9.98 | 10.18 | 0.58 | 10.38 |
| left, y 110-250 | profile 10.5-14.4 (130 12.09, 180 14.01, 230 11.79) | ~12.5 | | wavy (see 6) |
| right | y 90 10.24, 140 10.18, 190 10.14, 240 9.98, 290 10.00, 340 10.08, 390 10.00, 440 9.68, 490 9.78, 540 9.84, 590 9.99, 640 9.71 | 9.97 | 0.18 | 10.17 |
| tongue tip | x 200 10.35, 260 9.81, 320 10.15, 380 10.17, 440 10.42 | 10.18 | 0.24 | 10.38 |
| chamfer | 13.46, 13.56, 13.47, 13.32 | **13.45** | 0.10 | 13.65 (+3.4) |
| top-right arc | 10.45-12.58 | 11.36 | 0.60 | 11.56 (radius 60.64) |
| blend chamfer-top | 13.00, 11.18, 9.20 | | | |
| body corners BL / BR | 9.6-11.7 (10.73) / 10.3-12.3 (11.36) | | | |
| tongue sides | L 13-15 (y 858-911) -> 8.1-8.7 (y 920-940); R 10.0-10.5 / 10.8-11.0 | | | L + R ~23 / ~19 |
| tongue dent y 879-911 | R 11.8-14.2 (+3); L not clear | | | |
| notch sides | L 11.48 / 11.10 / 10.97, R 13.59 / 13.65 / 13.65 | L 11.18, R 13.63 | | |
| steps / flats | steps L 12.27 / R 11.13; flats L 11.84 / R 7.79 | | | |
| notch concave corners | L 10.6-11.9 (11.13), R 7.1-11.6 (8.44) | | | |

### 3.4 Narrowest pour copper (`cut` across; gaps `--dark`)

| piece | spots | width raw | gaps raw (both sides) | joins / note |
|---|---|---|---|---|
| strip y ~415.9 (VL005's island, between g10 y 405.7 and g06 y 426) | x 270 / 300 / 330 / 360 / 390 / 420 | 4.51 / 3.61 / 3.66 / 3.75 / 3.91 / 3.88 | above 6.83 6.83 6.27 6.45 6.52; below 6.44 6.45 6.36 6.56 5.71 6.90 | carries only the wedge at (240-265, 392-410): no via |
| sliver x ~468.7 (VL005's island, between the VL013 / VL016 and VL014 / VL017 columns) | y 385 / 395 / 415 / 425 | 4.33 / 3.71 / 4.72 / 5.07 (19.1 at y 405) | left 6.92 / 6.95 / 7.38, right 7.5-7.8 (into anti-pads) | the area x 445-490, y 425-458 and the y 416 strip hang on it |
| diagonal strip x+y ~1052 (g08 / g11 diagonals) | (485, 567) ... (546, 506), 6 spots | 7.26-8.21 (mean 7.73) | 6.19-7.10 (mean 6.70) | pour |
| strip x ~545.7 (R4 down to the area x 506-548) | (545.7, 250) | 4.75 | 7.27 / 6.89 | R4's lower join |
| R4 neck at (544, 120) (between g02's trace and VU012's anti-pad) | y 115 / 120 / 125 | 5.44 / 3.86 / 3.62 | left (to g02) 6.17 / 6.13 / 5.68 | R4's top join |
| R4 neck at (570, 130) (between VU012's anti-pad and VU017's pad) | (570, 130) / (572, 128) | 4.87 / 3.98 | right (to VU017's pad) 5.31 / 5.46 | R4's top join |
| g18 strip NE (VU061 -> VU046 area) | in2 review: 6.1-6.4, gaps ~6.8 | | | pour |
| VU001's strip | 4 spots | 10.17-13.65 | 5.99-7.77 | narrower than the via pad |
| GND trace T2018 (x ~566) | y 250 / 350 / 400 / 450 (300: 2.93, scratch) | 4.71 / 4.81 / 4.14 / 3.62 | left 4.43-5.30, right 6.61-7.45 | drawn as a track (step 6 method); not pour |

### 3.5 Free edges, islands, fill

- Solid fill. Free edges: none besides the board edge; every other pour edge follows a trace, pad, anti-pad or barrel.
- **Floating copper island (no pad, via or track), new:** the strip between the g03 (x 93) and g06 (x 136.7) traces,
  **x ~101.8-128.1, y ~100-260** (bounding box from cuts: x 119 rows y 123.2-252, columns x 108 / 130 y 85-270), holding
  the anti-pads of VU011 / VU020 / VU031 / VU040 (VDD, not joined on In2). It is one piece through a left neck beside
  each anti-pad: 1.66 raw at VU011's row (y 123.2), 4.73 / 5.26 / 5.27 at y 160.8 / 197.5 / 236.9; the anti-pads open
  into g06's channel on the right. Edge gaps: 6.85 to g03 (y 200), 6.6-8.3 to g06. (Team 1 listed it as "pour island
  holding no via".) Bounding box is approximate (+-3 at the top / bottom ends).
- Islands with a GND via (not floating, but not joined to the main pour on In2): VU038's island (x 461-530, y 212-300),
  VL005's island with the y 416 strip / wedge / x 468.7 sliver, g18-g22 (reading).
- VL005 is joined solid; nothing else in its island.

### 3.6 Trimmed pads at a pour edge (only where it matters)

- **VU035** (P2_2, `dia_layers` 15.2): its S side is **4.53 raw** (4.93 design) from VU038's island copper (cuts
  (520, 210) / (524.4, 211)); its N side 7.78 to the g18 tip. The pad zone needs its own clearance (as planned).
- VU016 / VU021 / VU047 / VU049 / VU059 / VU060 / VL002 / VL025 / VL033: trimmed toward traces, not toward the pour
  (no pour-edge effect seen).

---

## 4. In3.Cu (GND pour on a signal layer)

### 4.1 Clearances

**(a) Pour -> pads** (21 trace vias, as 3.1): VU013 6.72 (6), VL068 6.60 (6), VU025 6.78 (7), VL001 6.56 (7), VU012 7.04
(7), VU037 6.29 (4), VL062 6.74 (5), VL065 6.44 (4), VL020 6.51 (5), VU018 7.02 (5), VU054 7.04 (4), VL014 6.84 (4),
VL027 6.84 (5), VU043 6.99 (6), VL019 6.85 (6), VU069 6.70 (3), VL073 6.72 (6), VL075 6.60 (5), VL074 6.77 (6), VU053
6.68 (6), VL024 6.74 (4) -> **6.75 raw** (n 111, sd 0.39, 5.84-7.59) -> **7.45**; pad edge r 9.46 (d 18.92 -> 18.22),
pour edge r 16.20 (d 32.4 -> 33.1). 11 readings fall outside (4.1-4.6, 8.1-9.9); those checked (VL068 E, VL062 SW,
VL020 E, VU043 S, VU069 NE, VL024 NE, VU037 E) cross to a 3.8-4.5-wide plateau = a trace, not the pour.

**(b) Pour -> tracks:**

| trace | spot | gaps raw |
|---|---|---|
| g01 x 100 | (99.8, 450) / (99.8, 550) | 6.37 + 6.11 / 6.42 + 6.31 |
| g11 x 209.7 | (209.7, 550) / (209.7, 650) | 5.60 + 6.53 / 6.44 + 6.67 |
| g02 y 317 | (150, 317) | 5.88 + 6.16 |
| g05 x 565 | (565, 350) | 6.20 + 6.46 |
| g04 x 614 | (614, 350) | 6.60 (left) |
| g06 x 418 | (418, 380) | 6.50 |
| g08 x 373 | (373, 390) | 6.27 (left); **3.22 right (to the g18 strip)** |
| g15 x 323 | (323, 400) | 6.41 + 6.67 |
| g12 y 739 (wide) | (300, 739) | 6.67 + 6.62 |
| g14 x 471.5 | (471.5, 490) | 6.33 + 6.15 |
| g09 x 497 | (497, 430) | 6.39 |
| g01 x 152.3 | (152.3, 220) | 6.39 + 6.53 |
| g07 y 150 | (430, 150) | 6.45 (above) |
| g03 y 154 | (600, 154) | 6.76 (above) |
| g01 y 643 | (140, 643.2) | 6.12 + 6.58 |
| floating strip Z4 (J3_20 / J3_16) | 5 spots | 6.80, 7.11, 6.49, 7.29, 6.72, 6.70, 6.25 |

**6.46 raw** (n 35, sd 0.31, 5.60-7.29) -> **7.16** (0.3 below the pad clearance; In2 has them equal). Survey spots
for comparison: (272.1, 330) g10 - pour 3.58 (survey; my cut at (276, 300) reads 6.5 / 6.6 with bright specks),
(609.4, 330) g04 - g17 5.07-5.29, (377.5, 390) g08 - g18 3.19.

**(c) Un-padded vias:** anti-pad **24.73 raw** (survey n 66, sd 0.21) -> **25.43**; centred on the artwork ((+0.06, -0.01);
hole / barrel (+3.28, -1.46) / (+3.29, -1.44) off); clearance from the drawn hole 25.43 / 2 - 2.885 = **9.83**.

### 4.2 Joins of GND vias

All 39 GND vias (g16 34, g17 3, g18 2) are **solid**: copper all round at r 10.5 / 13 at 22 of them (`level`), the dark
readings at the other 17 are channels / anti-pads beside them (crops `gnd_sheet.png`: VL052, VL057, VL059, VU061,
VL005, VU067, VU065, VL041; In3 review: all 39 looked at). No spokes, no closed gap.

### 4.3 Edge pull-back (`--thr 172`)

| side | spots | mean raw | sd | corrected (+0.35) |
|---|---|---|---|---|
| top | x 140 9.86, 190 9.37, 240 9.46, 290 9.63, 340 9.63, 390 9.67, 440 9.83, 490 10.13, 540 9.99 | 9.73 | 0.25 | 10.08 |
| left | y 130 9.52, 180 9.84, 230 10.16, 280 9.36, 380 9.96, 430 9.18, 480 9.41, 530 10.00, 580 9.34, 630 10.10 | 9.69 | 0.36 | 10.04 (330: 12.19, 680: 12.43 local recesses) |
| right | y 90 10.77, 140 10.37, 190 10.07, 240 10.39, 290 10.90, 340 10.83, 390 10.79, 490 9.70, 540 9.64, 590 9.77, 640 9.52 | 10.25 | 0.53 | 10.60 (upper 10.6, lower 9.7: tilt) |
| tongue tip | x 200 9.89, 260 10.61, 320 10.43, 380 10.53, 440 11.59 | 10.61 | 0.62 | 10.96 |
| chamfer | 13.06, 13.31, 12.84, 12.82 | **13.01** | 0.23 | 13.36 (+3.3) |
| top-right arc | 10.0-12.2 | 11.29 | 0.71 | 11.64 (radius 60.71) |
| blend chamfer-top | 12.28, 10.50, 8.74 | | | |
| body corners BL / BR | 9.0-14.3 (12.27) / 9.1-13.7 (11.23) | | | |
| tongue sides | L 7.4-7.9 (outside the dent), R 10.6-11.6 | L 7.6, R 10.8 | | L + R 18.4 |
| tongue dent y 879-911 | L 8.8-11.8, R 12.2-14.9 (+3.5) | | | |
| notch sides | L 10.48 / 10.33 / 10.48, R 13.61 / 13.58 / 13.62 | L 10.43, R 13.60 | | |
| steps / flats | steps L 12.21 / R 11.39; flats L 9.38 / R 7.64 | | | |
| notch concave corners | L 7.9-9.8 (8.58), R 7.1-11.2 (8.34) | | | |

### 4.4 Narrowest pour copper

| piece | spots | width raw | gaps raw | joins / note |
|---|---|---|---|---|
| g17 sliver x+y ~1058 (between g05 x+y 1043 and g04 x+y 1072) | (530, 527), (506, 551), (480, 578), (450, 608), (425, 633) | 4.49, 4.53, 4.34, 4.53, 4.39 | 5.55 / 5.99, 5.61 / 6.00, 5.73 / 6.03, 5.57 / 5.98, 5.98 / 6.26 | dead end (g17's tail into the closed pocket at (395-425, 634-655)) |
| g18 finger x+y ~747 (tip (450, 297)) | (440, 307), (430, 317), (420, 327), (410, 337) | 3.99, 4.18, 4.14, 4.51 | 6.94 / 5.41, 5.50 / 5.60, 5.87 / 5.16, 6.53 / 4.56 | dead end |
| g18 strip x 389-410 | y 360 / 380 / 400 / 420 | 23.7-27.1 | 3.2 on the g08 side (above) | holds VL012 |
| neck W of VL001 (g16) | y 342 / 347 / 352 / 357 at x ~83 | 10.97, 9.85, 8.96, 9.84 | 7.86 / -, 6.00 / 7.43, 6.29 / 6.40, 6.40 / 5.92 | joins the g01 / g02 interior to the left strip |
| VU061's pocket N (g16) | x ~339.5, y 240 / 260 | 9.58 / 7.55 (20 at y 250) | 9.38, 4.05 / 6.04 | (the reading's "min 4.5" not found at these y) |

### 4.5 Free edges, islands, fill

- Solid fill; no free edge besides the board edge.
- **Floating copper island Z4** (the known one, J3_20 / J3_16): between the x+y ~922 (g13) and x+y ~985 / 969 (g14)
  diagonals, **from (447-470, 478) down-left to (335-350, 598)**; widths across (cut 45 deg along x+y ~950): 18.4 at
  (457, 483), 26.5 at (442, 512), 8.3 + 7.0 around VL038's anti-pad (426.4, 537.6) at (420, 530), 27.1 at (402, 552),
  15.0 at (378, 568), 15.7 at (358, 588); gaps to both traces 6.2-7.4 (the trace rule). VL038 (J3_9) sits in an anti-pad
  inside.
- No other floating island seen on the six tiles and the zoom crops (g17 / g18 hold GND vias).

### 4.6 Trimmed pads at a pour edge

None seen affecting a pour edge on In3 (the 9 trimmed pads face traces: VU029, VU036, VL013, VL016, VL022, VL023,
VL048, VL049, VL054).

---

## 5. Proposed values (the orchestrator decides)

| item | In1 | In4 | In2 | In3 | proposal |
|---|---|---|---|---|---|
| reading offset used | -0.5 | -0.5 | -0.4 | -0.7 | (In1 maybe -0.85: 1 / Method) |
| plane relief: disc d (copper pad on the plane layer) | 24.17 raw -> 23.67 | 23.80 -> 23.30 | - | - | **23.5** (both planes), centred on the via |
| relief ring outer d | 39.8 -> 40.3 | 40.06 -> 40.56 | - | - | **40.4** (thermal gap (40.4 - 23.5) / 2 = **8.45**) |
| spoke width (middle of the gap) | 7.90 -> 7.40 | 7.77 -> 7.27 | - | - | **7.35** |
| spokes | 4, at 45 / 135 / 225 / 315 through the disc centre | same | - | - | 4 diagonal; exceptions per via (1.1, 2.1) |
| anti-pad d (isolated via) | 23.66 (23.75 w/o left col) -> 24.2 | 24.05 -> 24.55 | 25.09 -> 25.49 | 24.73 -> 25.43 | planes **24.4** (hole clearance 9.3); pours **25.45** (hole clearance **9.85**) |
| In4 split gap | - | 7.99 -> **8.49** | - | - | **8.5**, 0 / 45 / 90 pieces, one 45-deg chamfer (legs ~9) |
| pour -> other-net via pad | - | - | 7.02 -> 7.42 | 6.75 -> 7.45 | **7.45** |
| pour -> track | - | - | 6.92 -> 7.32 | 6.46 -> 7.16 | **7.3** (In3 alone 7.15) |
| pour -> pour strip both sides | - | - | 6.68 -> 7.08 | 5.79 -> 6.49 (slivers) | see 6 |
| GND via joins | relief | relief | solid | solid | as on the photo |
| pull-back, straight sides (top / left / right / tip) | 16.73 / 16.34* / 17.12 / 16.86 raw | 15.85 / 16.29** / 16.44 / 17.65 raw | 9.87 / 10.18 / 9.97 / 10.18 | 9.73 / 9.69 / 10.25 / 10.61 | planes: mean raw 16.66 -> **16.9**; pours: mean raw 10.06 -> **10.3** |
| pull-back chamfer | 22.07 -> 22.3 | 19.87 -> 20.1 | 13.45 -> 13.65 | 13.01 -> 13.36 | +3.3..5.1 over the sides (6) |
| pull-back top-right arc (about (566.5, 72)) | 17.84 -> 18.1 (r 54.2) | 17.68 -> 17.9 (r 54.3) | 11.36 -> 11.6 (r 60.6) | 11.29 -> 11.6 (r 60.7) | 1.0-1.4 over the sides; not concentric (6) |
| narrowest copper that carries a join | webs 6.14 -> 5.6 | webs 5.70 -> 5.2 | R4 necks 3.6-3.9 -> 3.2-3.5; x 468.7 sliver 3.7 -> 3.3 | VL001 neck 9.0 -> 8.3 | min_width planes 2, pours 3 (DRAFTING) fits |

\* In1 left y >= 380 minus its 0.84 registration; \*\* In4 left y >= 430 (the upper part reads 19.7).

**Side spread vs the ~1 mil photo distortion:** the straight sides of one layer agree within 0.4-0.8 (In1 16.3-17.1,
In2 9.9-10.2, In3 9.7-10.6) except In4 (top 15.85 vs tip 17.65: 1.8, opposite tilts top / bottom as DRAFTING notes) and
the local bulges in 6. Planes and pours differ by 6.6 (16.66 vs 10.06): two classes, as the user chose.

---

## 6. Where one rule per layer will not reproduce the photo (section 8)

Planes:
1. **Relief exceptions** (1.1, 2.1): In1 VU038 (3 spokes, NE cut by VU035), VU061 (NW cut by VU052), VU057 / VU058 (facing
   lenses absent, solid web between them, one spoke each cut), VL026 / VL030 (facing spokes end in each other's lens),
   VU074 (2 spokes: W lens and NW / SW spokes in the edge clearance), VU073 SW (doubtful); In4 VU052 (SE cut by VU061),
   VU064 (no W / S lenses: solid to split 1, the split is its S gap). A uniform 4-spoke relief at every via would add
   the missing lenses / spokes there.
2. **Chamfer pull-back** is larger on every inner layer: +5.1 (In1), +3.6 (In4), +3.5 (In2), +3.3 (In3) over the
   straight sides (and the F.Cu pour's +1.5..3.5 in outline.yaml's note). Either the drawn chamfer (moved 1.5 out in
   review r2) sits ~3 mil outside the real edge, or the original pulled back more there. For the user / orchestrator.
3. **Top-right corner:** the pour / plane arcs of all four layers are concentric with each other (free circle fits
   through 9 points each: centres (563.4, 75.1), (562.6, 76.0), (562.5, 75.3), (560.9, 76.6), radii 58.2 / 59.4 / 65.3 /
   67.3, rms 0.2-0.3), ~(-4, +4) from the outline's corner centre: about the outline centre the pull-back is 1.5-1.8
   larger in the middle of the arc than at its ends. A board corner r ~76-77 about (562.4, 75.8) would make them
   concentric (step 2: r 72 +-4, "F.Cu pour corner concentric with an outline r ~76").
4. **Tongue / notches on the planes:** In1 / In4 pull back ~20-20.5 on the tongue sides and notch sides vs ~16.7 on
   the body sides (+3.5); the pours do not (L + R averages 9.2-12). Below y ~760 the registration is extrapolated and
   the layers disagree left / right by up to 3 (In3 tongue L 7.6 / R 10.8, In2 / In3 notches L 11 / R 13.6), so only
   L + R sums are reliable there: planes 40-41 (In1 40.9), pours 18.4-23.
5. **Tongue dent** y ~879-911: the copper steps in by ~3 on both tongue sides on In1, In3, In2 (R) and In4 (L) -- the
   "possible shallow dent ~3 mil at y ~887-901" of step 2 is followed by the copper (the edge probably has it).
6. **In4 upper-left edge** y 110-390: 18.1-21.6 vs 16.0-17.0 below y 410 (gradual, ragged; crop `e4_left_jog.png`).
   In1 upper-left 17.75-19.3 vs 16.9-17.8 (0.84 of it is In1's registration). In2 upper-left (y 110-250) 10.5-14.4 vs ~10.
   In3 left local recesses at y 330 / 680 (12.2 / 12.4 vs 9.7).

In2:
7. **VU038's island <-> g02 trace (x 534.6):** 4.81 / 4.34 raw at y 215 / 225 (survey 4.05-4.81), 7.15 at y 235: ~3
   closer than the track rule over ~15 mil (y ~210-228).
8. **VU061's copper <-> g13 trace:** 4.55-4.70 raw at x 355-365 (VU061's own pad edge; the pour elsewhere 6.9): a
   solid GND via's 18.2 pad keeps this, a zone rule does not create it (and DRC will flag it).
9. **VU001** (GND, solid) sits in a strip 10.2-13.7 wide (gaps 6.0-7.8 to g03 / g06): its 18.2 via pad would reach to ~3
   from both traces; the photo shows no pad wider than the strip.
10. **R4 necks** (544, 120) 3.6-3.9 raw with 5.7-6.2 to g02, and (570, 130) 4.0-4.9 with 5.3-5.5 to VU017's pad: with
    the rules (6.9 / 7.0 raw) they shrink to ~2.7-3.1 raw (2.3-2.7 design) and vanish at min_width 3; R4 then hangs only
    on the x ~545.7 strip (4.75 wide, gaps 6.9-7.3: survives).
11. **Strip y ~415.9** (VL005's island): 3.6-3.9 raw with 5.7-6.9 gaps; the track rule leaves ~2.8 raw (2.4 design) ->
    vanishes with the wedge it carries (no via there: no connection lost).
12. **VU035's pad S side <-> VU038's island:** 4.53 raw (pad zone with its own clearance, as planned).
13. **Floating island** x ~101.8-128.1, y ~100-260 (3.5): its top neck at VU011's row is 1.66 raw (below min_width).

In3:
14. **g08 trace (x 373) <-> g18 strip:** 3.19-3.23 raw at y ~390 (survey + my cut), vs ~6.4 elsewhere.
15. **g17 sliver** x+y ~1058: 4.3-4.5 wide with 5.6-6.3 gaps; the track rule (6.46 raw) leaves ~3.6 raw (2.9 design) ->
    at min_width 3 it may vanish (dead end, no join lost). **g18 finger** x+y ~747 (4.0-4.5 wide, gaps 4.6-6.9): the same.
16. Survey spots: g10 <-> pour W of VU067 (272.1, 330) 3.58, g04 <-> g17 (609.4, 330) 5.07-5.29.

---

## 7. Doubtful spots

- In1 **VL066**: relief disc / ring centred (-1.37, +1.09) from the drawn via (all other In1 reliefs within ~0.5;
  VL066 on In4 is an anti-pad at (-0.55, +0.37)). Local photo distortion or the via 1-1.5 off on In1? Crop before the
  pilot.
- In1 **VU073 SW / VL007 SE / VL007 SW** spokes: the shared lens between VU073 and VL007 (33.4 apart) and heavy
  scratches (crop `x123.png` left) leave it unclear whether these spokes exist (radial cuts dark r 14.7-19.1 for VU073
  SW; VL007 SE 4.9-5.4 wide).
- In1 / In4 reading offsets (Method): the round plane artwork says In1 reads 0.3 wider than In4, barrels / spokes say
  equal.
- Lower outline (y > 760): per-layer x-registration differences up to ~3 (4 in section 6): the tongue / notch / step /
  flat pull-backs are reliable only as L + R sums; the body-corner arcs BL / BR are +-6 on the outline itself.
- In4 notch-left, step-left readings: poor fits (n 3, tilts 35 / 21 deg), not used.
- In2 floating island's top end (y ~100-115) and bottom end (~252-260): bounding box +-3.
- In3 VU061 pocket: the reading's "min w 4.5" (x 336-343, y 232-278) not found at y 240 / 260 (9.6 / 7.6); not
  searched further.

Files: crops `work\D\views\dzi\`; helper and outputs in the session scratchpad `dzi\` (`m.py`, `out_relief.txt`,
`out_spokes*.txt`, `out_split*.txt`, `out_e2_all.txt` (edges), `out_padclr.txt`, `out_trk*.txt`, `out_gndlev.txt`,
`log_*.txt`).
