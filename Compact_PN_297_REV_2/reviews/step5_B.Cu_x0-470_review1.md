# Step 5 review: B.Cu tracks, box x 0-470, y 0-473 (reviewer rba)

Board B, B.Cu, the far west: the west GND pour's plain traces, Q1 / R28 / C28, the sensor supply stack R2 / C3-C5 /
C15-C17 / TP1-TP4, TP4's link, the +2V8 net round U1 / C7 / TP9, U1's VIN_LDO links to C14 / L27 (the last two
checked past x 470 because the brief lists them, and R22.1 -> C14.2 for the same reason).
Frozen build `rv5b`; photos and drawing only (view, items, measure, trackcheck). Design = raw + 0.2 (B.Cu offset).
Cuts: `measure.py B cut B.Cu X Y --angle A --len 10` style profiles across each run (a small helper only batched
such cuts at points spaced 1.5-3 mil along every drawn segment, angle across the segment; plus extra cuts at 0.5-1
mil steps where noted). About 1,050 cuts in all.

## Summary

| class | count | items |
|---|---|---|
| wrong | 2 | W1 VIN_LDO links TBA021 / TBA022 / TBA023: a constant ~6.45 design width, not thin; W2 TBA019's bend at (376.8, 353.0): the photo has a straight ~16 deg segment there |
| doubtful | 1 | D1 TBA029 (C28.1 -> VW007, 7.7 deg): slant only partly shown |
| ok | all other tracks in the box | 31 entries checked, every class right, every run within ~0.35 of the photo axis |

trackcheck (`trackcheck.py B B.Cu --work rv5b --box 0 0 470 473`): 9 groups joined, 4 open (westg01, westg02,
westg03, westg08: all pours for step 6, listed below), **0 EXTRA JOIN, 0 loose**.
Clearance: the brief lists no DRC item in this box; none seen.
Completeness: no plain trace missing, no drawn track without copper under it.

## Findings

### W1 (wrong, class): the three VIN_LDO links read a constant ~6.45 design, not thin

Place: U1.3 -> C14.1 (TBA021, y ~240.9, x 467-487), U1.4 -> L27.1 (TBA022, y ~266.3, x 467-486), C14.1 -> L27.1
(TBA023, x ~495.4, y 246-262).
Photo: each link has a **straight middle with parallel edges** 7-11 mil long, then a short flare (rounded corners)
into the larger land at the C14 / L27 end; not a taper from ~6 to ~9 along its length. Cuts at 1-mil steps
(`cut B.Cu X Y --angle 90/0 --len 7`):
- TBA021, x 469-477 (9 cuts): raw 6.13-6.52, design 6.33-6.72, **mean 6.46**; centre y 240.79-240.89 (drawn
  240.945, 0.1 off). Top edge y ~237.6, bottom ~244.0, both straight to x ~479; flare from x ~479 to C14.1 (7.2 at
  479, 8.1 at 481, 10.5 at 483).
- TBA022, x 469-475 (7 cuts): raw 6.08-6.44, design 6.28-6.64, **mean 6.43**; centre y 266.24-266.42 (drawn
  266.535, 0.2 off); flare from x ~476 (6.9, 7.3, 7.7 at 476 / 477 / 478), bending down toward L27.1.
- TBA023, y 250-259.4 (7 cuts at 1.6-mil steps): raw 6.10-6.43, design 6.30-6.63, **mean 6.45**; centre x
  495.39-495.48 (drawn 495.78, 0.34 off); flares from y ~260 (8.8) and below y ~248.5 (7.5).
All three alike: 23 cuts, design 6.28-6.72, mean **6.45**; 2.1 above thin (4.33), 1.0 below mid (7.48), constant
along each straight middle. The class rule for these links ("thin by the narrowest reading if the edges are straight
flares") assumes a taper; the photo shows a constant-width trace instead, i.e. an own width.
Drawing: all three `w 4.33` (photo copper ~1 mil beyond each drawn edge along the whole middle; teardrops will not
fill a middle).
**Suggested change:** TBA021, TBA022, TBA023: `w: 6.5` (own width: mean of 23 cuts 6.45 design, raw 6.08-6.52;
0.165 mm if a metric value is preferred; 6.4 is equally close to 0.1 mil). Paths unchanged (axes within 0.1 / 0.2 /
0.34 of the drawn lines).

### W2 (wrong, path): TBA019 (CAM_VCC16, VW024 -> R2.1): the bend at (376.81, 353.02) is a straight ~16 deg segment on the photo

Photo: the vertical run x ~376.75 ends at y ~339-340; from there to y ~357 the trace runs **straight at ~16 deg off
vertical**, then joins the 45-deg diagonal (x+y 729.9) at y ~358. Horizontal cuts at 2-mil steps
(`cut B.Cu 375 Y --angle 0 --len 9`): y 342 / 344 / 346 / 348 / 350 / 352 / 354 / 356 -> centre x 375.94 / 375.48 /
374.86 / 374.32 / 373.74 / 373.12 / 372.50 / 371.99 (slope -0.288 mil per mil, line fit within +-0.05; widths raw
7.5-8.1 across a 16-deg run = 7.3-7.8 perpendicular, the same mid trace). Above y 338: x 376.67-376.74 (vertical);
the diagonal TBA019/2 x+y 729.77-729.96 (4 cuts) up to x ~370.
Drawing: one sharp corner at (376.81, 353.02): the photo's centreline passes **3.8 mil** from that corner (at y 353
the photo centre is x 372.87); the drawn track overhangs bare laminate on the right side by up to ~3 mil between y
342 and 358 and leaves photo copper uncovered on the left (crop `tba019_bend.png`).
**Suggested change:** TBA019 path `[VW024, [360.63, 369.2], [371.22, 358.61], [376.81, 339.2], [376.81, 309.78],
[362.625, 295.595], R2.1]` (w 7.48 unchanged). The segment (371.22, 358.61) -> (376.81, 339.2) is off-45 (16.1 deg
from vertical) on purpose: the photo's own angle (note it). Check: it passes x 373.70 at y 350 (measured 373.74),
374.85 at 346 (374.86), 376.00 at 342 (375.94), 372.55 at 354 (372.50); (360.63, 369.2) -> (371.22, 358.61) is exactly
45 deg on the drawn diagonal x+y 729.83. The two lower bends of TBA019 ((376.81, 309.78), (362.625, 295.595)) are
sharp 45-deg corners on the photo (x-y 67.0 on the diagonal; transition 1-2 mil): unchanged.

### D1 (doubtful): TBA029 (GND, C28.1 -> VW007), the 7.7-deg segment

Place: (152-166, 148-157). Photo: C28.1 sits in a thermal relief of the west pour with two spokes: N (x ~142.6, raw
5.6-6.0 = 5.8-6.2 design, y 137-145, into the pour) and E (this link) across to VW007's ring (VW007 is embedded in
the pour). The E link is a waist between two rounded relief gaps, not a trace with straight parallel edges.
Vertical cuts at 1-mil steps (`cut B.Cu X 152 --angle 90 --len 12`): x 155-163 centre y 152.46, 152.38, 152.32,
152.20, 152.16, 152.06, 151.88, 151.71, 151.53; narrowest raw 6.80-6.88 at x 157-159 (**7.0-7.1 design: thin by
the link rule, at the band edge**; 7.3 at x 160, flaring to 9.7 at x 163). Edges: upper 148.8 -> 148.5 (x 155-160),
lower 156.1 -> 155.6: they rise ~3-6 deg, then the upper edge curves into the via flare.
So the photo does show a slight slant, but less than 7.7 deg and from curved edges: the drawn line lies 0.2-0.66
below the measured mid-points in the waist (mean ~0.45, perpendicular cuts -0.85 / -0.71 / -0.46 / -0.21 at x 153 /
155.6 / 158.1 / 160.6).
Suggestion: no change needed (fit ~0.5, class thin right). If the orchestrator prefers 0 / 90 here: horizontal at y
152.25, path `[[142.98, 152.25], [170.7, 152.25], VW007]` (starts inside C28.1 on the axis at the point nearest
its centre, ends with a 1.25-mil stub inside VW007's ring), which fits the waist within +-0.2.

## The brief's points to check

- **VIN_LDO links: own width?** Yes: W1 (constant 6.45 design over 7-11 mil on all three, 23 cuts).
- **U1.1-VW018 (wide) vs VW018-C7.1 (mid), one line: do they really differ?** Yes, consistently. Each link has a
  short constant waist between the land and the via ring (cuts every 0.5 mil, `cut B.Cu 417.7/417.9 Y --angle 0
  --len 8`): U1.1-VW018, y 276-279.5 (8 cuts): raw 8.77-8.96, **design 8.97-9.16 (mean 9.05) -> wide** (>= 8.6),
  centre x 417.58-417.77 (drawn 417.66); VW018-C7.1, y 296.5-299.5 (7 cuts): raw 7.93-8.11, **design 8.13-8.31
  (mean 8.22) -> mid** (7.3-8.5), centre x 417.95-418.02 (drawn 417.92). The 0.8 difference is 8x the scatter; the
  axes are 0.3 apart too, as drawn. Both drawn right: ok.
- **The U1.2-U1.5 bridge (TBA031): track or pour?** Track. A 45-deg band between U1.2's lower-right corner and the
  diamond's upper-left edge, straight parallel edges, perpendicular width raw 9.69-9.73 (9.9 design, 2 cuts in the
  ~5-mil gap; 10.25 at its U1.2 end) -> wide, centre x-y 184.22-184.26 (drawn 184.1). The drawn wide track covers it:
  ok.
- **R22.1 -> C14.2 (TBA034, outside the box): track or pour?** Track. A constant-width trace with 45-deg bends:
  vertical x 514.84-515.14 (8 cuts, drawn 515.05), raw 8.86-9.37 = 9.06-9.57 design -> wide; diagonals x-y 305.67 /
  305.98 (drawn 306.1) and 284.56 / 284.75 (drawn 284.9). Ok.
- **The far-west 7.7-deg track:** TBA029, D1 above.

## Checked and found right

Per track: axis offset (photo centre - drawn) and width from the cuts across each straight run (count of cuts in
brackets, including ends and flares); corners from the intersection of the measured legs.

- **TBA001** CAM_VBIAS Q1.2 -> VW015 (30): horizontal y 272.74-272.84 (drawn 272.665), raw 3.94-4.40 thin; diagonal
  x+y 368.80-369.14 (369.07); vertical x 107.42-107.57 (107.37); corners within 0.25. Ok.
- **TBA002** VW015 -> R28.2 (19+): x 107.38-107.52 at y 209-217 (107.37); 0.3-0.7 right only in VW015's flare (y
  219-227); raw 4.33-4.64 thin. Ok.
- **TBA003** R28.2 -> C28.2 (18): y 193.93-194.06 (194.0), raw 3.75-4.17 thin. Ok.
- **TBA004** +2V8 VW005 -> R28.1 (14): x 107.34-107.44 (107.37), raw 4.37-4.51 thin. Ok.
- **TBA005** CAM_VCC2 TP3 -> VW013 (24): vertical x 298.71-298.76 (drawn 298.99, 0.25: the run aims at TP3's centre,
  allowed); diagonal x-y 84.50-84.74 (84.73); horizontal y 229.41-229.48 (229.5); raw 7.03-7.43 mid. Ok.
- **TBA006** VW013 -> C17.2 (30): diagonal x+y 566.72-566.90 (566.8); horizontal y 213.72-213.99 (213.93); short
  diagonal and vertical x 390.70; raw 7.00-7.43 mid; corners within 0.3. Ok.
- **TBA007** C17.2 -> C5.2 (16): x 390.75-390.87 (390.77), raw 7.13-7.45 mid. Ok.
- **TBA008** VW013 -> R2.3 (14+6): diagonal x-y 106.08-106.47 (106.34); leg into R2.3 y 247.31-247.75 (247.83), raw
  7.04-7.27 on the diagonal, 7.69-8.14 next to R2.3 (flare): mid. Ok.
- **TBA009 / TBA010** U1.1 -> VW018 -> C7.1: see above. Ok.
- **TBA011** +2V8 C7.1 -> TP9 (41): y 311.66-312.16, mostly 311.8-311.96 (311.795), raw 3.89-4.48 thin. Ok.
- **TBA012 / TBA013** CAM_VCC14 C4.2 -> C16.2 -> TP2 (37): horizontals y 320.46-320.74 (320.735) and 329.83-330.09
  (329.82); diagonal x-y -54.49..-54.83 (-54.3, 0.28 perpendicular); raw 9.10-9.83 wide. Ok.
- **TBA014** TP2 -> R2.2 (37+10): vertical x 298.45-298.56 (298.76, 0.25, aims at TP2's centre); diagonal x+y
  602.77-603.13 over 20 cuts (602.94); leg y 263.23-263.56 (263.574); raw 6.97-7.62 mid. Ok.
- **TBA015** TP2 -> VW022 (13): a short land-to-via link; narrowest at x ~309.8, raw 8.95 (9.15 design) centred y
  330.63 on the drawn horizontal (330.7) -> wide; beyond it the copper widens downward into VW022's flare (the photo's
  lower edge runs diagonally (308, 336) -> (321, 345)); the drawn 45-deg leg to VW022's centre is the right reading of
  that flare. Ok.
- **TBA016 / TBA017** CAM_VCC16 C3.2 -> C15.1 -> VW024 (60): horizontal y 355.68-355.90 (355.84; one cut 356.22 on a
  scratch); diagonal x-y -55.86..-56.12 (-56.04); horizontal y 368.48-368.75 (368.67); raw 9.07-9.69 wide; corners
  within 0.1. Ok.
- **TBA018** TP1 -> trunk (13): x 298.49-298.58 (298.58); diagonal x+y 680.87-681.24 (681.30, 0.18); raw 9.16-9.86
  wide. Ok.
- **TBA019** VW024 -> R2.1 (41+37): apart from W2: horizontal y 368.93-369.03; diagonal x+y 729.77-729.96; vertical x
  376.67-376.91 (y 309-338); lower diagonal x-y 66.90-67.16 (67.03); leg into R2.1 x 362.39-362.58 (362.625); raw
  7.05-7.54 mid; the leg into R2.1 reads raw 6.57-7.06 (mean ~6.9 = 7.1 design: the R2-leg mid class, its neighbours
  7.2-7.6). Ok.
- **TBA020** U3_3 TP4 -> VW016 (19): diagonal x+y 560.21-560.59 (560.22); horizontal y 250.23-250.48 (250.2); raw
  4.06-4.30 thin. Ok.
- **TBA024** GND VW009 -> C16.1 (40): vertical x 267.01-267.33 (267.13); diagonal x+y 501.93-502.39 (502.13);
  vertical x 241.12-241.22 (241.05); raw 9.13-9.64 wide; isolated by clearance gaps on both sides, enters C16.1 by
  its N relief spoke. Ok.
- **TBA025** GND Q1.3 -> pour (21+): horizontal y 292.46-292.69 (292.35, 0.24); diagonal x+y 375.20 (375.2); raw
  3.71-4.25 thin; ends at (75, 300.2), ~2.5-3 mil inside the pour edge (crop `tba025_end.png`). Ok.
- **TBA026** GND C4.1 -> C3.1 (12): x 165.35-165.45 (165.425), raw 9.38-9.50 wide. Ok.
- **TBA027** GND C3.1 -> VW029 (23): x 165.42-165.46, diagonal x-y -210.30..-210.47 (-210.44), x 182.12-182.31
  (182.3); raw 9.50-9.78 wide. Ok.
- **TBA028** GND C5.1 -> C17.1 (16): x 351.38-351.52 (351.47), raw 7.14-7.40 mid. Ok.
- **TBA030** GND VW012 -> U1.2 (11): x 417.71-417.86 (417.9), raw 9.18-9.42 wide. Ok.
- **TBA031** U1.2 -> U1.5: above. Ok.
- **TBA035** GND VW023 -> C7.2 (14): y 351.03-351.16 (351.165), narrowest raw 9.30-9.51 wide (it is also C7.2's W
  relief spoke; the via sits in the pour: drawn as a land-to-via link, as the rule says). Ok.
- **TBB013** CAM_DATA0 from VW026, the part in the box (x 424-470; 16 cuts): diagonal x-y 36.59-37.04 (36.8),
  horizontal y 403.28-403.47 (403.37), raw 3.81-4.20 thin. Ok.
- **TBA023 / TBA021 / TBA022** positions ok (W1 is the width only).

Ends: every track ends in the land / via the photo shows it entering (stubs to centres inside the land where the axis
passes off-centre), TBA025 ~3 mil inside the pour. Vias without a B.Cu trace on the photo and none drawn: VW006
(CAM_CTRL), VW020 (CAM_PCLK), VW025 (CAM_VBIAS), VW027 (CAM_DATA1), VW017 (GND, isolated on B.Cu).

## Undrawn pours / areas (for step 6)

- **P1, the big west GND pour (westg01)**, x ~10-355, y ~20-445 (edge pull-back on the left, top and bottom). Joins:
  J3 (+ VW003 in the land; two spokes, at ~(95, 62) NE and ~(55, 100) SW), C28.1 (relief, N spoke x ~142.6 5.8-6.2
  design; the E link is TBA029), VW007 (solid), VW014, VW021 (joined on its E side), VW028 (solid), Q1.1 (top and
  right), Q1.3 (E spoke y ~290-296, x 131-140; TBA025 also ends in the pour by Q1.1), C4.1 (spokes N, W, E), C3.1
  (spokes W, E), C16.1 (4 spokes; the N one carries TBA024), C5.1 / C17.1 (relief, spokes; the part x ~330-370, y
  ~125-205), VW011 (solid, a ~12-mil neck at its top, (318-330, 195-200)); the N1 strip x ~186 (y 302-372) to P2.
  Islands inside: R28.1 / VW005 (+2V8), R28.2 / C28.2 / VW015 / Q1.2 (CAM_VBIAS), the CAM_VCC14 / 16 / 2 traces and
  lands, TP1-TP4, VW009 (TBA024's via, ringed by a gap), VW013, VW016, VW020, VW022, VW024, VW025; the hole rings
  H1 / H4 / H5 and FID4 (no net).
- **P2, C15.2 / VW030 / VW031 piece**, x ~195-288, y ~385-430, joined to P1 only by the N1 strip.
- **P3, the J5 piece**, x ~290-362, y ~380-445: J5 (+ VW032), round TP1's and VW025's clearances; separate from P2
  (gap x ~280-290 at y 415-435) and from P4 (gap x ~362-388).
- **P4, the C7.2 pour (westg03)**, x ~380-470 and on east, y ~290-445: C7.2 (relief, spokes N, E, S; the W one is
  TBA035 to VW023), VW023, VW033 (relief with 3 gaps), the clearances round VW026 / VW027 / TBB013 and TH2's ring;
  a **flat-topped dead-end finger** x 389.3-400.5, y ~291-328 (raw 10.9-11.4 = 11.1-11.6 design, square end: pour,
  not a track) and a band y ~321-331 from x ~400 to a point at x ~468, under TBA011.
- **P5, the top GND pour with J4 (westg02)**, x ~388-470 and on east, y ~20-230: J4 (+ VW001; spoke S at x ~430),
  VW002 and VW004 (reliefs with spokes), VW008 / VW010 (TBA032 / TBA033 leave east), VW012 (joined at its top-left;
  TBA030 runs down to U1.2), C27.1; a strip y ~220-228, x ~432-478 above U1.3 belongs to it.
- **P6, the +2V8 band at R2's right ends (westg08)**: R2.5-R2.8 joined by a vertical band x ~393-404, y ~228-285,
  with a stub east to U1.1 at y ~260-270 (x 404-410).

## Crops (work/B/views/rba/)

`overview.png` (whole box), tiles `t_X_Y.png`, `tba019_bend.png` (W2), `vinldo_ov.png` and `u1_bare.png` / `u1_ov.png`
(W1), `tba029.png` / `c28_bare.png` (D1), `u12_ov.png` (U1.2-U1.5), `r22_bare.png` / `r22_ov.png` (TBA034),
`vw022_bare.png` / `vw022_ov.png` (TBA015), `vw029_bare.png` / `vw029_ov.png` (TBA027), `tba025_end.png`,
`finger_bare.png` and `se_bare.png` (P4), `bot_ov.png` / `bot2_ov.png` (P2 / P3), `vw011_ov.png`, `vw006_ov.png`,
`vw027_bare.png`, `r2_ov.png` (P6), `c16_ov.png`.
