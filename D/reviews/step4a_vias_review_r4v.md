# Board D, step 4a: vias -- independent review (reviewer r4v, 2026-11-24)

Build: `tools\draw.py D --work r4v` (54 parts, 153 vias, readback 0 differences). Via list:
`tools\items.py D 0 0 640 960 --kind via --work r4v` -> 153 vias (VU001..VU074, VL001..VL079), all one type
(ring d 15.82, drill 5.77, F.Cu-B.Cu, no nets). Views in `work\D\views\r4v\`. I did not open `D/decisions/`, other
reviews, other agents' views or the README's step 2-4 sections.

## Verdict

| question | result |
|---|---|
| missing vias | **none** found |
| extra (non-existent) vias | **none** (every drawn via has a hole on F.Cu and B.Cu) |
| blind / buried | **none**: all 153 holes show on F.Cu and B.Cu; no hole seen on inner layers only |
| positions (F.Cu ring centre) | all within noise; **no via off by more than ~0.5 mil** on robust evidence |
| one type for all | **yes**: ring 15.82 and hole 5.77 fit F.Cu / B.Cu; no larger or different via |
| registration B.Cu / In1..In4 | good: median residual 0.20-0.30 mil, p90 0.37-0.59; two local spots ~0.7-1 mil (doubtful D1, D2) |
| P1 bottom fingers | sit on the mirrored top fingers within ~0.2-0.3 mil |
| spot (290.5, 468.2) | no via: plain copper on In2 (details below) |

No finding is classed **wrong**. Five **doubtful** notes (D1-D5) at the end.

## 1. Completeness

- **Visual scan**: F.Cu and B.Cu, 32 tiles each (165 x 125 mil, zoom 4.5, `--overlay auto`, centres x 80/240/400/560,
  y 62..880). Every hole on the photos carries a drawn via; no drawn via sits on a spot without a hole.
- **holes cross-check** (`measure.py D holes LAYER` in 36 tiles of 170 x 130 per layer, `--dmin 4 --dmax 14`), matched to
  the drawn vias at the layer's usual hole offset:

| layer | blobs | matched drawn vias | unmatched blobs (all looked at) |
|---|---|---|---|
| F.Cu | 157 | 151 (VL046, VU064 found by `circle` instead) | 6, all laminate gaps between lands / pours: (50.2,110.9) (74.0,111.6) (598.3,275.2) (598.5,302.4) (137.2,652.8) (162.2,677.9) |
| B.Cu | 164 | 150 (VL040, VL044, VU040: light-filled holes, found by `circle`) | 14: pour-gap corners and gaps, e.g. (266.5,443.7) d 31.7, (302.5,146.0), (467.7,223.3), (166.5,331.6), (131.4,391.2), (301.2,441.0), (451.5,443.3), (495.0,703.5), (153.2,880.8) (tongue edge) |
| In1 | 116 | 95 | 21: thermal-relief lobes (e.g. (27.4,237.1) = W lobe of VU039), anti-pad pieces, tongue edge (376.7,943.9) |
| In2 | 120 | 116 | 3: gap (149.8,328.7), anti-pad of VU068 (303.0,333.1), gap band (451.6,660.6) |
| In3 | 137 | 133 | 4: anti-pad of VU009 (163.8,114.2), gaps (451.4,331.1) (318.0,346.6) (467.4,568.4) |
| In4 | 151 | 141 | 10: relief lobes of VU040 / VU063 / VU068, anti-pad pieces, tongue edge (469.1,923.6) |

  The only spot listed on several inner layers, (164,114.5) on In1/In3/In4, is the anti-pad annulus of VU009
  (`g_p164_114.png`). No inner-only hole -> no buried via.
- **Holes at every drawn via** (`circle` 1st edge + `holes`, at the layer's median hole offset +-2 mil): F.Cu 153/153,
  B.Cu 153/153 -> no blind via. Inner layers by tool: In1 129, In2 142, In3 145, In4 150; the rest looked at on crops
  (`sh_in1_nohole.png`, `sh_in2_nohole.png`, `sh_in3_nohole.png`, `sh_in4_nohole.png`): a hole core shows at the usual
  offset on nearly all; on In1 the thermal-relief vias' cores are faint (VL015, VU065, VU073 barely visible).

## 2. Positions (drawn = centre of the F.Cu ring)

- `measure.py D circle F.Cu --at=<each drawn via> --rmax 14`, 2nd edge (light->dark), clean fits (rms < 3 px,
  >= 50 rays): **109 vias, offset fit - drawn mean (-0.00, +0.01), median |d| 0.04, p90 0.06, max 0.10 mil.**
- Independent method, `measure.py D edges F.Cu` horizontal and vertical through each drawn centre (+-12 mil), outer
  ring edges: 79 vias with both profiles clean: mean (+0.04, +0.01), sd (0.16, 0.18), median 0.16. The three above 0.5
  (VL077, VU008, VU063) have a neck on the profile (widths 17.9 / 16.6 / 17.7 instead of ~15.8): not real.
- Fixed-radius check (r 7.91, rays of `measure.py D edges F.Cu`, grid fit): VU007 (-0.02,-0.16), VU006 (-0.06,+0.08),
  VU005 (+0.00,-0.02), VU008 (+0.22,-0.08), VU002 (+0.02,+0.02), VU032 (-0.06,+0.08), VU055 (+0.00,-0.14), VU072
  (+0.04,+0.00), VU047 (-0.08,+0.02); VL007 (+0.46,-0.18) and VL041 (-0.46,+0.34) have only 14-15 free edge points
  (ring partly in a land) -- see below.
- **Vias whose F.Cu ring is hidden** (in pours / lands / thermal spokes: VL007 VL009 VL018 VL026 VL030 VL039 VL041
  VL042 VL043 VL052 VL057 VL059 VL061 VL066 VL067 VL071 VU001 VU010 VU019 VU030 VU039 VU057 VU058 VU065 VU073 VU074):
  judged from the F.Cu drill hole minus the mean hole-to-ring offset measured on 113 free vias, **(+0.59, +1.01), sd
  (0.21, 0.22)**: all 26 within 0.32 mil of the drawn centre (largest VL042 (-0.10,-0.30), VU057 (+0.19,+0.19),
  VL009 (+0.10,+0.25), VU074 (+0.00,+0.23)). B.Cu holes (offset (-0.70,+0.34) from the F.Cu ring, sd 0.27/0.29) agree
  within ~0.85 (noisier; largest VL059 (+0.55,-0.63)), B.Cu rings and In4 anti-pads within ~0.7. VL007 / VL041 (rings in a land): F.Cu hole (+0.11,-0.15) /
  (+0.09,-0.19), In4 anti-pad (+0.09,-0.11) / (+0.20,-0.18): ok.
- Cross-layer consensus (median of the B.Cu ring and inner artwork fits, 116 vias with >= 2 fits): sd (0.17, 0.19),
  median 0.22, p90 0.37. Only **VU007** exceeds 0.5: see D3.

**Result: ok** -- no via off by more than ~0.5 mil.

## 3. Size / type

| measured (command, layer) | n | median | spread | drawn |
|---|---|---|---|---|
| ring outer d, `circle` F.Cu | 97 | 15.82 | sd 0.21 (15.42-16.37) | 15.82 |
| ring outer d, `edges` F.Cu H / V | 79 | 15.86 / 15.84 | | |
| ring outer d, `circle` B.Cu | 102 | 15.77 | sd 0.24 (15.21-16.28) | |
| ring outer d, `edges` B.Cu H / V | 77 | 15.77 / 15.64 | | |
| hole d, `circle` 1st edge F.Cu | 138 | 5.57 | sd 0.41 (p5-p95 4.80-6.16) | 5.77 |
| hole d, `circle` 1st edge B.Cu | 150 | 5.98 | sd 0.38 (5.44-6.60) | |
| barrel outer d In1 / In2 / In3 / In4 | 80/60/80/110 | 8.85 / 8.90 / 9.17 / 9.02 | sd 0.12-0.28 | |
| inner pad d In2 / In3 (`circle`; `cut` 18.4-19.1) | 14 / 20 | 18.60 / 19.04 | 17.3-18.9 / 18.7-19.4 | (15.82) |
| anti-pad d In1 / In4 (planes) | 92 / 105 | 23.72 / 24.05 | | |
| pour clearance d In2 / In3 (unconnected vias) | 45 / 58 | 25.19 / 24.78 | | |

The mean of the F.Cu and B.Cu hole readings (5.77) is the drawn drill. No ring or hole stands out as a second via
type: the largest values belong to rings with necks or partly in lands; VU059's B.Cu fit of 14.76 is a ring with a
trace on one side (photo ring ~15.5, `b_vu059.png`). **One type for all 153: ok.** Inner pads: see D4.

## 4. Registration (artwork of each layer vs the drawn via centres)

`circle LAYER --at=<all 153> --rmax 14` (B.Cu) / `--rmax 20` (inner); artwork edge = B.Cu ring outer edge, In1 / In4
anti-pad edge (dark->light, d 19-30), In2 / In3 pad edge (light->dark, d 13.5-19.5) or anti-pad edge; fits with
rms < 3 px and >= 30 rays. Residual = fitted centre - drawn centre (mil).

| layer | fits | mean | median abs | p90 | max (where) | clean fits only (rms < 1.6 px, >= 85 % rays): n / median / p90 / max |
|---|---|---|---|---|---|---|
| B.Cu (rings) | 118 | (-0.01, -0.00) | 0.27 | 0.49 | 0.75 VU006, VU007 (y ~97) | 68 / 0.23 / 0.40 / 0.58 |
| In1 (anti-pads) | 92 | (+0.02, +0.06) | 0.30 | 0.58 | 1.26 VL070 (anti-pad merged with a gap) | 24 / 0.25 / 0.48 / 0.54 |
| In2 (anti-pads 45, pads 14) | 59 | (+0.02, -0.02) | 0.28 | 0.59 | 1.35 VU070 (merged gap) | 15 / 0.19 / 0.37 / 0.41 |
| In3 (anti-pads 58, pads 20) | 78 | (-0.03, +0.01) | 0.25 | 0.50 | 2.02 VL046 (merged gap) | 23 / 0.25 / 0.35 / 0.66 |
| In4 (anti-pads) | 105 | (-0.02, +0.00) | 0.20 | 0.42 | 0.78 VL066 | 68 / 0.20 / 0.37 / 0.47 |

- The large maxima on In1-In3 (VL070, VU070, VU064, VL046, VU071, VU032) are fit artefacts: the anti-pad there runs
  into a neighbouring gap (`outl.png`); on the crops the drawn circle sits centred in them.
- Thermal-relief vias (no circle fit), inner edges of the relief gaps from `edges` H / V (+-17 mil): In4 21 vias,
  mean (-0.07,+0.06), median 0.27, max 0.69; In1 33 vias, median 0.49, p90 1.44 -- see D1.
- Linear trend of the residuals over the board (fit a + b x + c y): gradients <= 0.05 mil per 100 mil on every layer;
  region means (top / middle / low / left / right) all within 0.17 mil.
- Corners and lowest vias (residual x, y; "-" = no clean fit):

| via | at | B.Cu | In1 | In2 | In3 | In4 |
|---|---|---|---|---|---|---|
| VU002 | (560.9, 80.2) | -0.02,+0.56 (fixed r: +0.66) | -0.19,+0.15 | - | -0.22,+0.23 | - |
| VU029 | (611.3, 173.6) | +0.18,+0.14 | - (thermal) | +0.17,+0.07 | -0.16,+0.43 (pad) | - |
| VU074 | (26.6, 345.8) | - (in pour) | thermal | - | - | +0.28,+0.02 |
| VL022 | (613.6, 448.5) | +0.29,-0.06 | - | +0.04,-0.17 | +0.63,+0.47 (pad) | -0.21,+0.24 |
| VL031 | (610.6, 495.9) | +0.39,+0.20 | - | +0.01,+0.31 | +0.40,+0.52 | +0.16,+0.20 |
| VL053 | (32.8, 637.3) | -0.12,-0.21 | +0.80,+0.46 | -0.17,-0.15 | -0.32,+0.01 | -0.18,+0.09 |
| VL067 | (37.5, 679.5) | - | thermal (+1.41 x, D1) | - | - | -0.02,+0.17 |
| VL066 | (570.1, 674.2) | - | thermal | - | - | -0.67,+0.41 |
| VL070 | (568.6, 708.9) | -0.16,-0.04 | (merged gap) | -0.06,+0.36 | +0.03,+0.46 | thermal |
| VL074 | (428.0, 750.6) | -0.34,+0.12 | -0.46,+0.35 | - | -0.32,+0.39 (pad) | -0.13,+0.10 |
| VL075 | (209.8, 753.6) | +0.25,-0.10 | +0.09,+0.11 | - | -0.26,-0.26 (pad) | +0.01,-0.14 |
| VL076 | (335.1, 762.3) | -0.17,+0.10 | -0.17,+0.16 | -0.20,+0.19 | - | -0.18,+0.10 |
| VL077 | (318.9, 776.2) | -0.05,+0.34 | - | - | - | -0.03,-0.06 |
| VL078 | (251.9, 779.5) | +0.10,+0.50 | -0.20,+0.25 | - | -0.28,+0.18 | +0.01,+0.10 |
| VL079 | (368.9, 783.1) | -0.27,-0.04 | -0.28,+0.18 | - | -0.09,+0.19 | -0.08,-0.02 |

- Drilled hole vs artwork per layer (median hole / barrel centre - drawn centre, corrected photos): F.Cu (+0.60,+1.02),
  B.Cu (-0.69,+0.31), In1 (+3.09,-0.60), In2 (+3.46,-0.58), In3 (+3.33,-1.43), In4 (+2.48,-0.46); per region within
  0.12 of the median everywhere except In1 at x < 60 (D1).

**Result: ok** -- the per-layer correction puts the via artwork of every layer on the drawn vias within 0.2-0.3 mil
(median), apart from D1 / D2.

## 5. P1's bottom fingers (B.Cu, extrapolated correction)

`measure.py D edges LAYER 160 Y 480 Y` at y 900 / 915 / 930 across the 12 signal fingers (centre = midpoint of the two
edges, minus the drawn pad centre):

| layer | y 900 | y 915 | y 930 | single fingers |
|---|---|---|---|---|
| B.Cu (A1..A12) | -0.15 | -0.17 | -0.28 | -0.77 .. +0.22 |
| F.Cu (B1..B12) | +0.10 | -0.13 | -0.05 | -0.48 .. +0.50 |

Widths B.Cu 12.6-13.1 (drawn 13.1 / 12.3). Ends (`edges` vertical through the finger centres): inner ends B.Cu
890.26-890.36 (F.Cu 889.9-890.6, drawn 890.5); tips B.Cu 939.4-940.4 (F.Cu 939.6-940.2, drawn 940.0). **The B.Cu
fingers sit on the mirrored drawing within ~0.2-0.3 mil: ok.** (Pad note D5.)

## 6. Special places

- **VU016 (504.6, 136.1), U5 pin 5**: on B.Cu the via sits inside U5.5's land (drawn land (498.24,138.3) 33.65 x 18.1;
  via-in-pad, ring hidden); B.Cu hole at the usual offset (deviation +0.06,+0.06). F.Cu ring free: `circle` (+0.03,+0.03),
  d 15.57. In1 anti-pad (+0.22,+0.07), In3 (+0.12,+0.08), In4 (+0.09,0.00); In2 has a pad with a trace (centred on the
  crop, `g_vu016.png`). Through via, position ok.
- **J1's necks** (J1 = round F.Cu pads d 35; `j1_f.png`): VL021 (J1.1), VL022 (J1.2), VL029 (J1.3), VL031 (J1.4), VL040
  (J1.5), VL044 (J1.7), VL051 (J1.9), VL055 (J1.10) sit on short necks / at the pad edge. F.Cu ring fits use the free
  arcs (51-67 of 72 rays): offsets <= 0.06; B.Cu rings <= 0.39, inner anti-pads <= 0.50. ok. J1.6 / J1.8 lie in the
  pour (no via there).
- **(290.5, 468.2)**: no hole on any layer: `measure.py D holes LAYER 275 453 306 484 --dmin 3 --dmax 14` -> 0 blobs on
  F.Cu and In1-In4; on B.Cu the 2 blobs are a pour-gap corner (266.5,443.7) and a gap (303.8,481.1), not at the spot.
  What is there (`edges` vertical at x 290.5, `g_spot290.png`, `in2_spot290.png`): **In2** plain pour copper (level
  mean 213), 2.9 mil below the lower edge of a horizontal pour gap (gap y 459.1-465.3); **In4** the spot lies in a
  horizontal split gap (y 465.7-473.8) -- seen through In2's dielectric it can look like a dark mark; **F.Cu** inside
  C4.2's land (x 271.9-294.8, y 454.6-474.1); In1 / In3 plain copper; B.Cu pour copper between two diagonal gaps.
  Not a via; the drawing (no via) is right.

## Doubtful notes

- **D1 -- In1, left edge (x < 60): artwork ~+0.5..+0.8 mil right of the drawn vias (x).** Plain anti-pad fits there:
  VL045 (+0.53,-0.12), VL053 (+0.80,+0.46), VU056 (+0.30,+0.50). The In1 barrels at x < 60 sit +0.68 mil further right
  than the In1 median (n 11; `circle` 1st edges and `edges` profiles), while on F.Cu, B.Cu, In2, In3, In4 the barrels
  there deviate only -0.11..+0.04 -- so it is the In1 photo mapping, not the drill. The thermal-relief vias of the
  left column read +0.8..+1.8 in x from the relief gaps' inner edges (VU010 +1.39, VU019 +1.80, VU030 +0.93, VU039
  +0.82, VU074 +1.43, VL030 +1.02, VL039 +0.84, VL067 +1.41; noisy, the In1 photo is blurred near the edge). Suggest:
  refit In1's correction including the left-column relief vias (or a local term), before In1's plane is drafted there.
- **D2 -- B.Cu, top row (y 80-97): local ring residuals up to ~0.8 mil** (fixed-radius fits on `edges` rays): VU002
  (-0.02,+0.66), VU006 (+0.10,-0.42), VU007 (-0.04,-0.80), VU008 (+0.46,-0.30), VU005 (-0.08,-0.18). Opposite signs a
  few hundred mil apart: local photo distortion, not a fit trend. Below the 1 mil level; note only.
- **D3 -- VU007 (356.5, 97.6).** The F.Cu ring is where drawn (fixed-radius fit on its free arc (-0.02,-0.16); `circle`
  on arcs 100..390 deg (+0.07,-0.13)), but everything else puts the via ~0.6-0.8 mil higher: B.Cu ring -0.80, In2
  anti-pad -0.54, In3 anti-pad -0.81, In3 barrel -0.6 vs its median, and on F.Cu itself the hole sits 0.6 mil higher
  relative to the ring than at the other vias ((+0.60,+0.40) vs (+0.59,+1.01)). By the rule (F.Cu ring = reference)
  the drawing is right; if the orchestrator prefers the consensus, y ~97.0 (a 0.6 mil move). Its bottom edge is
  hidden by a neck, so the F.Cu ring's y is the least certain part.
- **D4 -- inner-layer via pads are larger than the drawn ring.** In2 pads d 18.60 (17.3-18.9), In3 19.04 (18.7-19.4)
  (`circle`; `cut` In2 VU014 18.9 / 18.4, In3 VL068 18.6, VU037 19.1) vs 15.82 on F.Cu / B.Cu. Not a position issue; for
  the netlist / zones steps: KiCad draws the via's single diameter on inner layers unless a padstack is used.
- **D5 -- P1 long-pad tips (pads, not vias).** The lower ends of the long fingers and shield pads read longer on B.Cu
  than drawn (946.0): A1 / A12 947.1 / 946.8, S1 / S2 947.6 / 947.6 (F.Cu: B12 / B1 945.8 / 947.0, S4 939.0 (worn
  copper), S3 944.4). For whoever checks P1's lands; the registration itself is fine (section 5).

## What I checked and found right

- 153 vias drawn = 153 vias on the photos (F.Cu and B.Cu full visual scan + `holes` on all six layers); all through.
- 109 free F.Cu rings: drawn centres = ring centres (median 0.04, max 0.10); profile method median 0.16; 26 hidden
  rings consistent with the F.Cu holes within 0.32.
- One via type (ring 15.82 / hole 5.77) matches the measurements on both outer layers.
- Registration: B.Cu and the four inner layers centred on the drawn vias (median 0.20-0.30, p90 0.37-0.59, no linear
  trend left); lowest vias (VL074-VL079) and corners within ~0.5; P1's B.Cu fingers on the mirrored drawing.
- Special places: VU016 via-in-pad in U5.5 (B.Cu), J1 neck vias, (290.5, 468.2) no via.

Scratch scripts (only batching `measure.py` / `view.py` calls and arithmetic on their output) are in the session
scratchpad folder `r4v\`; views in `work\D\views\r4v\`.

## Orchestrator's decisions (2026-11-24)
- No change to the vias: 0 missing, 0 extra, all through; positions and the one via type confirmed.
- D1 (In1's left column reads +0.5..+1.4 in x): the left-column vias join In1 through reliefs near the blurred board
  edge, where the circle fits are poor (only 2 of the 11 vias at x < 60 entered In1's fit); not refitted now. For step
  6: check In1's registration locally at the left edge before its plane edge is drawn there.
- D2: note only (local photo distortion, below 1 mil).
- D3 (VU007): kept on its F.Cu ring (the reference rule; the other layers carry their own photo / registration error).
- D4 (inner via pads d 18.6 / 19.0 vs 15.82): for steps 5 / 6 (a via padstack with an inner size, or not).
- D5 (P1's long-pad tips on B.Cu 0.8-1.6 longer than the top's): row A stays the mirror of row B; re-check in step 8
  with P1's edge clearance.
