# Board D, step 5: In2.Cu tracks, whole layer -- independent review (reviewer r2, 2026-11-24)

Shared build only (`items.py`, `view.py`, `measure.py`, `trackcheck.py`, no `--work`, no `draw.py`). I did not open
the track decision files, the drafters' reports or the netlist readings. Box: x 0-640, y 0-960 (the whole layer).
Units mil; "raw" = as read on the In2 photo, "design" = raw - 0.4 for widths, raw + 0.4 for gaps, raw - 0.2 for a pad
edge (radius). Directions from a via centre: 0 = E (+x), 90 = S (+y, down), -90 = N, 180 = W.

Drawn on In2: 18 tracks, 129 segments (T2001-T2018), 34 vias with an In2 pad (every one of them a track end).

## Verdict

| question | result |
|---|---|
| missing plain traces | **none** found |
| extra tracks (no copper under them) | **none** |
| centrelines | every track within noise: median offset per track -0.14..+0.08, all dedicated re-cuts <= 0.35 mil |
| widths | thin tracks raw 3.5-4.2 (design 3.1-3.8) -> 3.5 right; VBUS narrow leg 5.25 design (drawn 5.2) right; VBUS wide 9.35 design (drawn 9.4) right |
| corners / angles | no off-45 segment; corners on the photo's bends (cuts 5 mil from every corner fit) |
| ends / joins | every end at a via lies within the 4.6 join radius; `trackcheck`: 16 joined, 0 open, **0 EXTRA JOIN**, 1 loose (the GND strip T2018, expected until the pour is drawn) |
| the four jogs (brief a) | all **real copper jogs**, not seams; drawn within noise |
| GND strip x ~566 (brief b) | **a trace** (not pour): drawing right |
| diagonal strip x+y ~1052 (brief c) | **pour** (pour-clearance finger) |
| strip y ~415.9 (brief c) | doubtful, **leans pour** |
| VBUS widths (brief d) | both right |
| user's fact (290.5, 468.2) | confirmed: no via, the y ~457 trace keeps a clean gap to the pour |
| via pads | **12 of the 34 In2 pads are trimmed flat** towards a close other-net neighbour; the drawn round d 18.2 pads overlap the photo's gap there by 1.0-2.0 mil (table in section 5) |

Findings: **1 wrong** (W1, the trimmed via pads: 12 vias, 27 measured sides, a pad-shape matter, no track change),
**3 doubtful** (D1-D3), the rest **ok**.

## Method

- Completeness: 42 tiles of 107 x 120 mil at zoom 7 with `--overlay auto` over x 0-640, y 0-840 (the tongue y > 760 seen
  on two zoom-2 overviews: plain pour, no trace), then zoom 9-16 crops (`--overlay none` and `auto`) at every doubtful
  spot.
- Path / width: a small batch script running `measure.py cut` logic (Otsu of the +-10 mil window) perpendicular to
  every drawn segment every ~10 mil, >= 5 mil from each corner, skipping within 11.5 mil of a via: **725 cuts**; then
  ~150 dedicated `measure.py cut` / `width` runs at every flagged cut, the jogs, the VBUS run and the strips.
- Via pads: radial profiles (same threshold rule) from every In2 pad centre every 30 deg plus the exact direction of
  each other-net neighbour within 8 mil of the drawn circle (34 pads, 429 rays); two of them re-checked with
  `measure.py cut --len 16` (identical within 0.01).

## Findings

### W1 (wrong, pad shape): trimmed inner via pads -- 12 vias

On the photo every In2 pad is round (free sides 8.9-9.8 raw = 8.7-9.6 design, i.e. the drawn 9.1) **except** on the
sides that face a close other-net track or pad: there the edge is cut back flat to 7.2-8.3 raw (7.0-8.1 design),
keeping a photo gap of 3.6-4.7 raw (4.0-5.1 design). The drawing has round 18.2 pads, so on those sides the drawn gap
is 1.0-2.0 mil smaller than the photo's. The tracks themselves sit on their measured centrelines (checked at each of
these spots: e.g. J3_6 beside VU035 from the pad edge + gap: x 538.4, drawn 538.5), so **no track should move**.
Vias: VU009, VU016, VU021, VU035, VU047, VU049, VU059, VU060, VL002, VL025, VL033 (and VL058 towards a bare barrel,
small). Numbers: section 5. Suggestion (orchestrator's choice): model the trim (e.g. a smaller inner pad / per-via
padstack where KiCad allows it) or keep the round pads and list these 10 DRC via-pad pairs as the original's trimmed-pad
gaps with the photo values of section 6.

### D1 (doubtful, report only): strip at y ~415.9 between J3_20 and P2_9_P1_0, x ~262-432

`measure.py cut` (vertical, x 280/300/330/360/390/420): centre 415.78-416.10 (J3_20 at 405.7, P2_9_P1_0 at 426.1:
midpoint 415.9), width raw 3.60-4.19 (design 3.2-3.8), gaps raw 5.70-6.84 (mean 6.4) above and below. It is centred
exactly and its gaps are near In2's pour-to-trace clearance (6.6-7.0 raw elsewhere): a pour finger reproduces it
(within ~0.3 per side), a thin GND trace would too. Lean: **pour**. It joins at its left end a triangle of copper
(x 240-262, y 385-417, between J3_20's and P2_9_P1_0's diagonals) and at its right end bends down-right (x ~432) into
the area x 445-490, y 428-455, which joins the island around VL005 through a narrow strip between the via columns at
x ~467 (D2). Not drawn; leave it to the zones step.

### D2 (doubtful, zones step): necks of the island around VL005

The strip between the VL013 / VL016 and VL006 / VL014 / VL017 via columns (x ~467) narrows to raw 3.75 (y 388) and
~4.5 split by a speck (y 419) at the ring waists (`measure.py cut` at x 466.5). With min_width 3 they survive, but they
are the only link of the y ~416 strip / area x 445-490 to VL005 / VL012 seen.

### D3 (doubtful, zones step): GND pour close to VU035 (524.4, 201.3) on its south side

Profile S from VU035: pad edge 7.89 raw, then a gap of only 4.54 raw to the pour around VU038 (everywhere else on
In2 the pour keeps 6.2-7.2 raw from a pad). The pad is trimmed there (like its J3_6 side). The zone drawn with the
standard pad clearance will leave ~2 mil more laminate here than the photo.

## Brief's specific places

### (a) Jogs: all four are real jogs in the copper (ok)

A seam moves everything on one side by the same vector; a real jog moves only that trace and the pour edges that
follow it (the pour's clearance contour, which rounds off the step on opposite sides).

- **(210.5, 67), J3_8.** Vertical cuts: centre 66.76 (5 cuts, x 196-209) -> 68.03 (5 cuts, x 212-226), step 1.27;
  drawn 66.6 -> 68.0 (offsets +0.16 / +0.03). Pour edge above steps 57.8 -> 58.6-59.1 over x 210-214, the one below
  75.55 -> 76.9 over x 206-211: the rounded clearance contour of a step at x 210 (shifted to opposite sides), not a
  sharp seam line. Independent features do not step: the pour's top edge at the board edge (y 9.6-9.7 for x 196-226)
  and the P2_9_P1_0 diagonal crossing x 194-220 (normal offsets +0.07..+0.43). Real.
- **(320.5, 311-313), J3_16 and (324.5, 303-304), DBGEN.** Vertical cuts x 306-338: DBGEN 303.13 (7 cuts) -> 303.90
  (5 cuts), step 0.77 between x 323 and 325; J3_16 311.15 -> 313.00, transition x 319-323 (312.34 at x 321). The two
  steps differ (0.77 vs 1.85) and the gap between the traces changes from 4.0 raw (x <= 318) to 5.0 raw (x >= 322):
  impossible for a seam. Real; drawn 303.1 -> 303.9 at x 324.1-324.9 and 311.3 -> 313.0 at x 319.65-321.35: right.
- **VBUS (480-486, 638-644).** Cuts at 45 deg: VBUS x+y 1123.85 (5 cuts, x-y -200..-164) -> 1121.40 (6 cuts, x-y
  -154..-120), i.e. 1.7 mil sideways, transition centred near x-y -159. Its neighbour J3_3 (x+y 1070.2, 12 cuts over
  the same span) and the J3_3-side edge of the GND strip between them (x+y 1082.8) do not step; only VBUS and both its
  pour edges step (by 2.4 in x+y). Real; drawn 1124.0 / 1121.25 with the stub at x-y -159.2..-156.45: right.

### (b) GND strip at x ~566 (T2018/1): a trace (ok)

- Width raw 4.19 / 4.44 / 4.83 / 4.13 / 3.59 / 4.34 (y 240..480; batch median 4.21 over 26 cuts) -> design 3.8:
  thin class. Centre 566.0-566.4 (drawn 566.2).
- Gap to J3_7 (x 557.1) raw 4.2-5.3 (y 236-450); gap to J3_3 (x 577.2) raw 6.6-7.5. Where the area right of J3_7 is
  plainly pour (y 218-230) its gap to J3_7 is 6.9-7.0 raw; from y 236 down it narrows to 4.2-5.0. Pour fill between
  J3_7 and J3_3 (20.1 apart, 6.7 raw clearance) would be ~2.7 wide centred at 567.2; the photo strip is 4.2 wide at
  566.2, 2 mil closer to J3_7 than a pour may come. So it is a GND trace from the pour above VU047 to the diagonal
  pour finger below (the vertical part is continuous: level 210-235 along x 566.2, y 270-304; a brightness band at
  y ~299 is polish, not a gap).
- Ends: top: the strip leaves the pour at y ~233-235 (VU047's clearance ring begins), drawn end y 231 = 2-4 mil inside:
  right. Bottom: it enters the diagonal finger (c) at y ~480.5 (finger edge x+y ~1046.7); the drawn end (566.2, 488) is
  ~7.5 mil inside, near the finger's centreline: harmless (optional: shorten to y ~484).
- `trackcheck` "loose" for T2018/1: expected (it touches no via; it joins the pour pieces once they are drawn).

### (c) Diagonal strip along x+y ~1052 (not drawn): pour

17 cuts at 45 deg (x-y +85..-195): centre x+y 1051.4-1052.6, width raw 7.3-8.2 (design 6.9-7.8), gaps to J3_7
(x+y 1034.5) and to J3_3 (x+y 1070) both ~6.6 raw: exactly the pour clearance on both sides of two parallel traces
25 mil apart. It widens at its lower-left end into the pour piece x 385-430, y 625-648 (between J3_7's horizontal and
J3_3's diagonal) and meets the GND trace (b) at its upper-right end. A pour finger; leave it to the zones step (it
is far wider than min_width).

### (d) VBUS widths (ok)

- VL073 -> VL078 leg (T2016/1, drawn 5.2): cuts across at x 218-242: raw 5.51 / 5.76 / 5.83 / 5.50 / 5.61 / 5.66,
  mean 5.65 -> **5.25 design** (two cuts at x 222 / 246 split by scratches; x 249-251 6.5 = flare). Centre x-y -513.7
  vs drawn -513.2 (0.35 normal): right.
- The junction above VL078: horizontal cuts y 766 / 769 give copper 247.7-258.4 / 248.7-258.3 (a ~10 raw wide vertical
  band between the narrow leg and the pad): the drawn 9.4 stub at x 253.6 (248.9-258.3) matches.
- Wide part (drawn 9.4): T2017/3 (dark-gap cuts) 9.58-10.3 raw, centre x-y -527.9 (drawn -527.6); T2017/4 9.48 /
  8.85 / 9.85 / 9.90 / 10.72 / 9.34 (y 811.96, drawn 811.9); T2017/5 9.50-10.86 (x+y 1152.3, drawn 1152.0); T2017/6
  9.30-10.09 (x 368.79, drawn 368.9); T2017/7 median 10.01 (17 cuts); T2017/9 median 9.76: mean ~9.75 raw ->
  **~9.35 design**: wide class right.

### User's fact (290.5, 468.2): confirmed (ok)

Vertical cut at x 290.5: trace at 457.07 (raw 4.11), then a 6.2-6.7 raw dark gap, pour from y ~465.8; `measure.py holes`
in x 280-300, y 458-478: none. Nothing is drawn there.

## 5. Via pads: trimmed sides (all In2 pads with other-net copper within ~8 mil of the drawn circle)

Pad edge = the outermost copper edge along the ray from the drawn via centre (the drilled hole, ~3.5 mil +x, skipped).
Drawn gap = from the drawn 18.2 circle to the neighbour's drawn edge.

| via | net | direction | neighbour | pad edge raw / design | gap raw / design | drawn gap | trimmed? |
|---|---|---|---|---|---|---|---|
| VU009 (167.8, 108.7) | J3_16 | -135 (NW) | P2_9_P1_0 diag T2005/3 | 7.52 / 7.32 | 4.46 / 4.86 | 3.08 | trimmed (flat: 7.86-7.87 raw over 210-270) |
| VU009 | J3_16 | -90 (N) | P2_9_P1_0 T2005/2 (y 94.6) | 7.86 / 7.66 | 4.41 / 4.81 | 3.25 | trimmed |
| VU014 (230.4, 134.6) | P2_9_P1_0 | 90 (S) | J3_23 T2004/2 (y 150.7) | 9.09 / 8.89 | 5.07 / 5.47 | 5.25 | round |
| VU016 (504.6, 136.1) | SPIFI_MOSI | -135 (NW) | U0_RXD diag T2008/4 | 7.26 / 7.06 | 4.55 / 4.95 | 2.66 | trimmed |
| VU016 | SPIFI_MOSI | -90 (N) | U0_RXD T2008/3 (y 122.2) | 7.24 / 7.04 | 4.73 / 5.13 | 3.05 | trimmed |
| VU016 | SPIFI_MOSI | -165 (W) | U0_RXD T2008/5-6 | 7.82 / 7.62 | 4.63 / 5.03 | 3.42 | trimmed |
| VU016 | SPIFI_MOSI | 180 (W) | U0_RXD diag T2008/6 | 8.14 / 7.94 | 6.96 / 7.36 (along the ray) | 5.9 (along the ray) | trimmed (partly) |
| VU016 | SPIFI_MOSI | -45 (NE) | U0_RXD diag T2008/2 | 9.22 / 9.02 | 4.71 / 5.11 | 4.85 | round |
| VU016 | SPIFI_MOSI | 0 (E) | U0_RXD T2008/1 (x 522.5) | 9.78 / 9.58 | 6.20 / 6.60 | 7.05 | round |
| VU021 (520.4, 163.3) | U0_RXD | 0 (E) | J3_6 T2001/2 (x 534.6) | 8.00 / 7.80 | 4.43 / 4.83 | 3.35 | trimmed |
| VU022 (167.8, 168.3) | J3_20 | 0 (E) | J3_16 T2003/3 (x 183.8) | 9.04 / 8.84 | 5.05 / 5.45 | 5.15 | round |
| VU035 (524.4, 201.3) | P2_2 | -44 (NE) | J3_6 T2001/2-3 | 8.06 / 7.86 | 4.50 / 4.90 | 3.40 | trimmed |
| VU035 | P2_2 | 0 (E) | J3_6 T2001/4 (x 538.5) | 8.26 / 8.06 | 3.73 / 4.13 | 3.25 | trimmed |
| VU035 | P2_2 | 43 (SE) | J3_6 T2001/5-6 | 7.83 / 7.63 | 4.59 / 4.99 | 3.19 | trimmed |
| VU035 | P2_2 | 90 (S) | GND pour (not drawn) | 7.89 / 7.69 | 4.54 / 4.94 | -- | trimmed (D3); the whole E half reads 7.8-8.3 raw |
| VU044 (357.9, 231.2) | U0_RXD | 90 (S) | SPIFI_MOSI T2006/3 (y 247) | 9.11 / 8.91 | 4.99 / 5.39 (cut: 4.86 / 5.26) | 4.95 | round |
| VU047 (580.8, 245.0) | J3_3 | 180 (W) | GND trace T2018/1 (x 566.2) | 8.30 / 8.10 | 4.20 / 4.60 | 3.75 | trimmed (short flat: 9.77 at 150, 9.19 at 210) |
| VU048 (200.7, 263.5) | DBGEN | 180 (W) | J3_16 T2003/3 (x 183.8) | 9.30 / 9.10 | 5.81 / 6.21 | 6.05 | round |
| VU049 (262.1, 262.7) | SPIFI_MOSI | 135 (SW) | DBGEN diag T2011/2 | 7.80 / 7.60 | 4.15 / 4.55 | 3.08 | trimmed |
| VU049 | SPIFI_MOSI | 90 (S) | DBGEN T2011/3 (y 276.8) | 7.94 / 7.74 | 4.17 / 4.57 | 3.25 | trimmed |
| VU049 | SPIFI_MOSI | 85 (S) | DBGEN diag T2011/4 | 8.09 / 7.89 | 4.27 / 4.67 | 3.30 | trimmed |
| VU055 (516.2, 259.9) | DBGEN | 45 (SE) | J3_6 diag T2001/7 | 9.34 / 9.14 | 5.08 / 5.48 | 5.55 | round |
| VU059 (234.3, 294.6) | I2C0_SDA | -135 (NW) | J3_16 diag T2003/6 | 8.20 / 8.00 | 3.76 / 4.16 | 3.01 | trimmed |
| VU059 | I2C0_SDA | -139 (NW) | J3_16 T2003/5 (corner) | 8.19 / 7.99 | 3.58 / 3.98 | 3.04 | trimmed |
| VU059 | I2C0_SDA | -90 (N) | J3_16 T2003/7 (y 280.7) | 7.86 / 7.66 | 4.41 / 4.81 | 3.05 | trimmed |
| VU059 | I2C0_SDA | -45 (NE) | J3_16 diag T2003/8 | 8.19 / 7.99 | 3.89 / 4.29 | 3.26 | trimmed |
| VU059 | I2C0_SDA | -40 (NE) | J3_16 T2003/9 (corner) | 8.18 / 7.98 | 4.18 / 4.58 | 3.31 | trimmed (whole N half 7.8-8.6 raw: J3_16 bridges over it) |
| VU060 (326.0, 289.5) | P2_2 | 98 (S) | DBGEN T2011/5-6 (corner 324.1, 303.1) | 7.37 / 7.17 | 4.48 / 4.88 | 2.88 | trimmed |
| VU060 | P2_2 | 90 (S) | DBGEN T2011/7 (y 303.9) | 7.74 / 7.54 | 4.68 / 5.08 | 3.55 | trimmed |
| VL002 (139.1, 351.6) | I2C0_SDA | 180 (W) | J3_20 T2009/4 (x 125.2) | 7.70 / 7.50 | 4.38 / 4.78 | 3.05 | trimmed |
| VL002 | I2C0_SDA | 90 (S) | J3_20 T2009/6 (y 365.6) | 7.62 / 7.42 | 4.45 / 4.85 | 3.15 | trimmed |
| VL002 | I2C0_SDA | 135 (SW) | J3_20 diag T2009/5 | 9.31 / 9.11 | 4.88 / 5.28 | 5.41 | round (between the two flats) |
| VL025 (457.8, 465.1) | P2_9_P1_0 | 45 (SE) | J3_6 diag T2001/9 | 7.91 / 7.71 | 4.05 / 4.45 | 2.73 | trimmed (8.07 / 8.27 at 30 / 60) |
| VL033 (323.1, 519.3) | J3_8 | -4 (E) | pad of VL034 (J3_6) | 8.34 / 8.14 | 4.25 / 4.65 | 3.35 | trimmed |
| VL034 (344.6, 517.9) | J3_6 | 176 (W) | pad of VL033 (J3_8) | 8.99 / 8.79 | 4.21 / 4.61 | 3.35 | round (-0.3, noise) |
| VL058 (389.4, 659.5) | J3_3 | 120-150 (SW) | bare barrel of VL065 (J3_5, no In2 pad drawn) | 8.56 / 8.36, 8.50 / 8.30 | 5.12 / 5.52 (at 120) | -- (drawn pad to VL065's hole 8.65) | slightly trimmed (-0.75) |

Pads with no other-net copper within 8 mil (all sides round): VU002, VU006, VU013, VU017, VU028, VL013, VL016, VL024,
VL032, VL037, VL044, VL050, VL056, VL073, VL078, VL079.

**Free sides differing from the drawn circle by more than 0.6 mil** (directions where a joined track leaves are flares,
up to 10-12.9 raw, not counted):
- VU035: the whole east half and the south (above; D3).
- VL058 SW: 8.30-8.36 design (-0.75..-0.8), towards VL065's bare barrel (above).
- VL056: SE side 9.83-10.20 raw (dir 45-105; design 9.6-10.0, up to +0.9), NW side 8.76-8.78 raw (-0.5): the photo pad
  sits ~0.7 mil SE of the drawn via centre (registration-level; the via position is step 4a's). ok.
- VU048 N: 8.61 raw (8.41 design, -0.69) with S 9.31: pad reads ~0.35 low. ok (noise level).
- All other free sides: 8.75-9.95 raw (8.55-9.75 design).

## 6. Clearance pairs from the DRC (In2.Cu)

| pair (drawn gap) | photo gap raw / design | photo vs drawing |
|---|---|---|
| track J3_20 vs track P2_9_P1_0, 4.35 near (117.2, 363.8) | diagonals 3.67 / 3.82 / 3.92 -> 4.1-4.3; verticals 3.77 -> 4.17; horizontals 4.01 -> 4.41 | **ok**: the original's own tight gap; drawn centres within 0.1-0.2 (diag x-y -235.39 / -246.67, drawn -235.5 / -246.6) |
| via I2C0_SDA (VL002) pad vs J3_20, 3.05 | W 4.38 -> 4.78; S 4.45 -> 4.85 | W1: pad trimmed (7.70 / 7.62 raw) |
| via J3_16 (VU009) pad vs P2_9_P1_0, 3.08 | 4.46 -> 4.86 (N 4.41 -> 4.81) | W1: trimmed (7.52 raw) |
| via I2C0_SDA (VU059) pad vs J3_16, 3.01 | 3.76 -> 4.16 (corner 3.58 -> 3.98) | W1: trimmed (8.20 raw) |
| via SPIFI_MOSI (VU049) pad vs DBGEN, 3.08 | 4.15 -> 4.55 | W1: trimmed (7.80 raw) |
| track DBGEN vs track J3_16, 4.35 near (289.6, 303.1) | diagonals 3.71 / 4.45 / 4.18 -> 4.1-4.85 (mean 4.5); horizontals 4.13 / 3.97 / 4.00 -> 4.4 | **ok** |
| via P2_2 (VU060) pad vs DBGEN, 2.88 | 4.48 -> 4.88 | W1: trimmed (7.37 raw) |
| track DBGEN vs track P2_2, 4.40 near (332.5, 296.0) | 3.83 / 3.88 / 4.17 / 3.83 (x 340-370) -> 4.2-4.6, mean 4.33 | **ok** |
| via U0_RXD (VU044) pad vs SPIFI_MOSI, 4.95 | 4.86-4.99 -> 5.26-5.39 | **ok** (pad round, 0.3-0.4 noise) |
| via P2_9_P1_0 (VL025) pad vs J3_6, 2.73 | 4.05 -> 4.45 | W1: trimmed (7.91 raw) |
| via SPIFI_MOSI (VU016) pad vs U0_RXD, 2.66 | 4.55 -> 4.95 (N 4.73 -> 5.13) | W1: trimmed (7.26 raw) |
| via U0_RXD (VU021) pad vs J3_6, 3.35 | 4.43 -> 4.83 | W1: trimmed (8.00 raw) |
| via P2_2 (VU035) pad vs J3_6, 3.19 | SE 4.59 -> 4.99, E 3.73 -> 4.13, NE 4.50 -> 4.90 | W1: trimmed (7.83-8.26 raw) |
| via J3_3 (VU047) pad vs GND trace, 3.75 | 4.20 -> 4.60 | W1: trimmed (8.30 raw) |

Not in the DRC list but also tight: VL033 / VL034 pads, drawn 3.35, photo 4.21-4.25 -> 4.6 (VL033 trimmed).

## Checked and found right

- **Path**, per track (batch cuts; median offset / mean |offset| / cuts over 0.6):
  T2001 J3_6 61 cuts +0.01 / 0.18 / 2; T2002 J3_8 94, -0.03 / 0.15 / 2; T2003 J3_16 52, +0.01 / 0.12 / 1; T2004 J3_23
  21, -0.05 / 0.07 / 0; T2005 P2_9_P1_0 79, -0.02 / 0.12 / 0; T2006 SPIFI_MOSI 29, +0.05 / 0.16 / 0; T2007 J3_7 65,
  +0.07 / 0.21 / 4; T2008 U0_RXD 25, -0.02 / 0.13 / 0; T2009 J3_20 56, -0.03 / 0.09 / 0; T2010 J3_3 50, +0.01 / 0.19 / 0;
  T2011 DBGEN 40, +0.02 / 0.19 / 0; T2012 P2_2 23, -0.02 / 0.13 / 0; T2013 I2C0_SDA 11, -0.14 / 0.16 / 0; T2014
  BUCK_MODE 19, -0.05 / 0.17 / 0; T2015 J3_12 28, -0.08 / 0.18 / 0; T2016 VBUS 6; T2017 VBUS 40, +0.08 / 0.26 / 4;
  T2018 GND 26, +0.08 / 0.24 / 1.
  Every cut over 0.6 was re-measured or looked at: scratches / stains splitting the plateau (J3_8 at (233, 68), J3_6 at
  (551, 90), J3_7 at x 557 y 306-346 (a dark stain band, trace continuous), J3_7 (561, 209), GND strip (566, 384)),
  flares at vias (VL073, the VBUS jog), or the jogs. Re-cuts with `measure.py cut`: J3_6 into VL034 x+y 862.0 (drawn
  862.5, 0.35 normal); U0_RXD into VU044 589.5 (589.1, 0.28); DBGEN into VU055 775.64 (776.1, 0.33); J3_16 diagonal x-y
  61.7-62.6 (62.2); J3_7 into VL056 1000.46 / 1000.48 / 999.99 (1000.45; nearer the pad the upper-left side flares
  into the pad: teardrop); J3_6 horizontal y 489.0-489.3 (489.3).
- **Widths**: all thin tracks raw medians 3.53-4.21 (design 3.1-3.8) -> 3.5; BUCK_MODE (T2014) the narrowest (median
  raw 3.53, p10 3.01) still thin; GND trace 4.21 -> 3.8 thin.
- **Corners**: no off-45 segment in the drawing; the photo shows 0 / 45 / 90 everywhere on In2.
- **Ends**: every via end within the join radius (offsets 0-2.6 mil: VL002 2.26, VU048 1.9, VL056 2.58, VL058 2.2,
  VU016 / VU021 2.1, VU047 3.6); each via the photo shows the trace entering.
- **trackcheck** (`D In2.Cu --box 0 0 640 960`): 129 segments, 16 groups joined, 0 open, 6 not drawn yet (pour / island
  groups), 0 extra joins, 1 loose (T2018/1, see (b)).
- **Completeness**: no plain trace undrawn, no drawn track over laminate. The vias of the other nets on In2
  (J3_1, J3_5, J3_10, J3_11, J3_13, J3_19, J3_21, J3_22, USB_*, VIN*, +2V8, VDD, TDI, TDO_SWO, TMS_SWDIO, TCK_SWCLK, CLK0,
  P1_*, RESET_N, SPIFI_*, I2C0_SCL, USB0_RREF, VSSA, VDDA, BUCK_SW, BUCK_FB, P2_5 and the second vias of J3_16 / J3_20 /
  J3_23 / J3_12) all sit in anti-pads or as bare barrels with no trace on In2.

## Undrawn pours / areas / islands (for the zones step; not exhaustive as to which piece joins which)

In2 is a GND pour over the whole layer with channels around the traces (pour-to-trace gap 6.6-7.0 raw, pour-to-pad
6.2-7.2 raw, anti-pads d ~25). GND vias: 38 of the 39 show copper right up to the barrel on In2 (ring brightness at r
10.5 around each, confirmed by eye where a channel passes near); **VU045 (395.8, 227.3) is a bare barrel in laminate,
not joined on In2** (it sits in the channel between U0_RXD and SPIFI_MOSI). Pieces seen:

1. Main pour: board-edge frame (left column x < 90, top band, right column x > 585, the lower body and the whole
   tongue), with VU010 / VU019 / VU030 / VU039 / VU074, VU065 / VU073 / VL007, VL018 / VL026 / VL030 / VL039,
   VL057 / VL059 / VL061 / VL066 / VL067 / VL071, VU003 / VU015 and the upper middle area.
2. Finger between J3_6 and J3_7 at x ~545.7 (y ~100-290): width raw 4.9-5.2, gaps 6.6-7.0 both sides (pour).
3. GND trace T2018 (drawn) from the pour above VU047 down to the diagonal finger x+y ~1052 (c), which runs down-left
   into the piece x 385-430, y 625-648.
4. Dead-end finger between J3_12 (x+y 1005.6) and J3_7 (x+y 1034.5): from the pour at VL043 (419.7, 595.1, joined) up
   to a rounded dead end at ~(476, 543).
5. Diagonal strip between J3_3 (x+y 1070) and VBUS (x+y ~1122) with VL052 (458.9, 633.3, joined).
6. Area around VL005: x ~300-470, y ~335-400 with VL005 and VL012 joined (VL004, VU071 in anti-pads), continuing left
   above J3_20 over x ~195-300, y ~300-370 with VU067 and VL003 joined (VU066, VU068, VU069 in anti-pads); linked by
   the inter-column strip at x ~467 (D2) to the area x 445-490, y 428-455, from there to the y ~416 strip and the
   triangle at x 240-262, y 385-417 (D1). Whether this joins the main pour I did not trace.
7. Area x 130-175, y 270-340 (between J3_20, J3_16 and I2C0_SDA) with VU057 and VU058 joined.
8. Area x 190-420, y 155-245 (inside J3_23, J3_16, DBGEN / SPIFI_MOSI and U0_RXD; closed: VU013-J3_16 and VU028-U0_RXD
   leave ~10-11 mil, too little for pour) with VU024 and VU027 joined; VU023, VU025, VU026, VU032-VU034, VU041-VU043 in
   anti-pads; VU045 not joined.
9. Area x 330-395, y 250-292 with VU061 joined (between SPIFI_MOSI, VU060 / P2_2 and P2_2's diagonal); a finger
   (width raw 6.1-6.4, centre x+y 670.5, gaps ~6.8 raw to both traces: pour) runs up-right between the SPIFI_MOSI and P2_2
   diagonals into the area with VU046 (450.7, 231.3, joined) and VU038 (520.1, 220.6, joined), where the pour comes to
   4.5 raw of VU035 (D3).
10. Strip between J3_8 (x 93) and P2_9_P1_0 / J3_20 (x 111-125) from y ~120, opening below y ~370 into the area inside
    J3_8's loop (x 97-240, y 375-540, below P2_9_P1_0) with VL009 and VL015 joined; VU011 / VU020 / VU031 / VU040
    (VDD) and VL028 (+2V8) in anti-pads.
11. Lens x 150-200, y 74-88 between J3_8 and P2_9_P1_0 with VU001 joined; area x 200-300, y 75-130 (VU004, VU005 in
    anti-pads).
12. The user's spot (290.5, 468.2): pour below the BUCK_MODE trace with a clean 6.2-6.7 raw gap; no via, no link.

## Orchestrator's decisions (2026-11-24)

- **W1 adopted** (the user's choice for trimmed pads): the 11 clearly trimmed vias get a round In2 pad of 2 x their
  smallest trimmed edge distance (`dia_layers`): VU009 14.6, VU016 14.0, VU021 15.6, VU035 15.2, VU047 16.2, VU049
  15.2, VU059 15.3, VU060 14.3, VL002 14.8, VL025 15.4, VL033 16.2; the rest of each pad's d 18.2 copper is a pad zone
  in step 6 with clearance = the photo gap (in each via's note). VL058 (-0.75 towards VL065's bare barrel, no copper
  neighbour) stays round. `board.yaml` min_via_dia 14.0 (was 15.5). Shared build: the inner pad / track gaps now
  4.05-4.95 drawn (photo 4.0-5.1 design); readback 0 differences; trackcheck In2 16 joined, 0 extra, 1 loose (T2018).
- No track changed: the four jogs are real (a), T2018 stays a track (b; its bottom end ~7.5 mil inside the pour
  finger is left: the zone covers it), (c) the x+y ~1052 strip is pour.
- D1 (strip y ~415.9), D2 (necks at x ~467 beside VL005's island), D3 (GND pour 4.5 mil from VU035's pad, S side):
  for step 6 (zones), with the undrawn pour list.
