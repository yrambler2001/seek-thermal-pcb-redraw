# Board B, step 5: review of the In3.Cu tracks (whole layer) -- reviewer r3

Scope: the whole In3.Cu layer, box x 0-1384, y 0-473 (mil), in the frozen review build `rv5i` (photos and drawing
only; no decision files, notes or drafter reports read). Design = raw on In3 (offset 0). Classes: thin `w 5`, wide
`w 10.83`.

## Result in short

- **wrong: 0**
- **doubtful: 2** -- both are via-pad questions on the DRC list, not track geometry (D1 VCW007's pad / the P2_9_P1_0
  run, D2 the VCE023 / VCE026 pads). No track change is proposed.
- **ok: everything else** -- 14 track entries, 75 segments: every plain trace on the photo is drawn, every drawn
  track lies on copper, centrelines within 0.4 mil on every run, all classes right, every end joins the via / pad
  the photo shows. `trackcheck.py B In3.Cu --work rv5i --box 0 0 1384 473`: 13 groups joined, 0 open, 0 not drawn,
  **0 EXTRA JOIN, 0 loose**.

## How it was checked

- **Completeness**: whole-layer crop (zoom 1), 8 tiles of 200 x 240 at zoom 4 over the west end (x 0-390) and the
  east end (x 990-1384), 12 tiles of 160 x 160 at zoom 6 over x 340-980, all with `--overlay auto`; zoom 10-16
  crops at every via end, every short jog and every place listed below.
- **Path**: on every segment with >= ~8 mil of free run (63 of the 75 segments), a line fit to each edge, done as
  `measure.py edgeline` does it (a profile across the run every 1.5 mil, +-3 mil around the drawn edge, the
  nearest crossing, a straight-line fit with outlier rejection; ~3,975 edge points in total), from 4 mil past each
  corner and 2.5 mil outside each via pad; the centre = the mean of the two fitted edges, given as the offset from the
  drawn centreline. On top of that, series of `cut`s (5 cuts 1 mil apart along the run at each sample, median,
  plateaus split by a dark gap < 2 mil joined; samples every 1-10 mil) on the long runs, the 12 short segments
  (< 8 mil free: checked with cuts and at zoom 16) and every via approach. Positions confirmed with `measure.py B cut
  In3.Cu ... --len 10` at single points.
- **Width**: the edge-fit distance between the two edges per segment, and the medians of the 5-cut series.
- **Clearances**: `measure.py B cut In3.Cu X Y --angle 90|0 --len 8 --dark` (5 parallel cuts 1 mil apart across
  each gap) and the pads' edges by cuts through their centres in 24 directions.

## 1. Completeness

- **Missing traces: none.** Every light trace on the photo is drawn: the 13 via-to-via groups (14 entries with the
  RESET_N branch).
- **Extra tracks: none.** Every drawn segment lies on copper (both edges of every fitted segment found; 3,975 of
  4,250 edge points kept by the line fits, the rest streak outliers).
- **Undrawn pours / areas / islands: none.** The light copper on In3 is the traces, the via pads of the joined vias
  and TH2's large pad only. The unjoined vias show only their barrel with grinding smear (light within r ~2-7 of the
  drawn centre, around a barrel that sits ~2-3 mil west of the drawn centre; e.g. VCW030, VCE005, VCW009 measured):
  no undrawn pad anywhere.
- Information (footprint, not a track): TH2's In3 pad reads r 31.5 (west), 30.6 (south), 31.6 (north) from its
  centre (cuts through the ring: `cut In3.Cu --angle 0 --at 448.9,361.86`, `--angle 90 --at 475.88,388.86 /
  475.88,334.86`) = d ~62-63, as the survey's 62.4; the drawn pad is 60.0.

## 2-4. Path, width, ends -- per track (all ok)

Offsets: the photo centreline minus the drawn one, perpendicular to the run (+ = to the right of the run in its
drawn direction, on the y-down board view); all are below 0.4 mil on every fitted run (noise ~0.3).

| Track | Net, ends | Segments fitted: centre offset | Width (edge fit; 5-cut medians) | Notes |
|---|---|---|---|---|
| T3001 | CAM_PCLK, VW020 -> VCW005 | 5 of 6: -0.18, -0.18, -0.18, -0.01, -0.05 | 4.06 / 3.98 / 4.72 / 4.74 / 4.71; on clean copper (green laminate) medians 4.85 (vertical x 492.6, 14 samples), 4.73 (diagonal to (559.8, 83.6), 11), 4.89 (y 83.6, 7) | thin right (the west part reads low on streaks, glass and a dark gouge along the diagonal's south-east edge: profile at (451.2, 309.3) shows laminate 150, copper 226-253 over 2.6 mil, then a 2-mil band of 90-134 -- darker than laminate -- then laminate: copper ~5.2 wide centred on the drawn line). The last diagonal into VCW005 reads -0.6 / -0.7 over the ~5 mil of free run before the pad flare: it aims at the via centre as the Ends rule asks (axis within ~1 mil) -- ok. |
| T3002 | SHUTTER_A, VCW013 -> TH2 | 3 of 4: +0.08, +0.05 (+0.33 in the flare) | 4.69 / 4.47; medians 4.70 / 4.52 | thin (no other class near). The stub at y 131.6 is centred (cuts -0.01); it ends on its axis 0.9 from VCW013's centre (the photo pad reads centred ~131.8). TH2: the corner (512.7, 325.04) fits the photo's east edge (a 45-degree edge from x 512.7 meets it at y ~324.8-325); the copper west of the diagonal is the teardrop into TH2's pad. |
| T3003 | P2_9_P1_0, VCW004 -> VCE019 | 7 of 8: +0.00, +0.22, +0.11, -0.07, +0.09, +0.02, +0.02 | 4.94-5.33 | the 146-mil run at y 82.2: whole-run fit -0.07, sub-runs -0.05 / -0.49 / +0.12 / +0.22 (x 650-685 / 685-715 / 715-750 / 750-787): a straight line at 82.2 is right. The top run y 51.2 (599-615) reads +0.45-0.62 in mid cuts where one edge is streaked (width 3.75-4.33), fit +0.22: ok. Ends: VCW004's centre; 0.92 from VCE019's centre on its own axis (joins). |
| T3004 | DBGEN, VCW007 -> VCE026 | 4 of 6: -0.22, +0.05, -0.10, +0.02 | 4.77 / 5.11 / 4.71 / 4.85 | the jog (946, 332.9)-(940.5, 338.4) and the stub at y 338.4 match the photo at zoom 16 (cuts -0.11 / +0.55 inside the pad flare). |
| T3005 | SPIFI_SIO2, VCW011 -> VCE033 | 6 of 8: +0.25, +0.10, +0.04, -0.06, -0.05, -0.10 | 4.88-5.47 | jog (716.9, 177.9)-(710.1, 184.7): cuts -0.03 (8 samples). The diagonal into VCE033 is on its axis to (751.7, 406.1) (cuts -0.09 ... -0.28); beyond, the north-east edge flares out (cut widths 6-12) = teardrop; the drawn diagonal follows the straight south-west edge into the pad -- ok. |
| T3006 | RESET_N, VCW012 -> VCE034 | 10 of 10: -0.24 ... +0.12 | 4.76-5.48 | -- |
| T3007 | RESET_N branch, T3006 trunk (840.7, 321.1) -> VCE023 | 1 of 3: 0.00 | 4.93 | T-junction at y 321 on the photo; jog cuts +0.25 (8 samples), stub +0.11. |
| T3008 | SPIFI_MISO, VCW014 -> VCW033 | 4 of 4: -0.26, -0.03, +0.04, -0.28 | 4.91-5.12 | the x 724.9 run reads 0.28 east all along (below noise). |
| T3009 | SPIFI_CS, VCW018 -> VCW032 | 3 of 4: -0.01, +0.12, +0.36 | 5.00 / 3.57 / 4.65 | the diagonal (669.1, 354.6)-(687.9, 373.4) has a dark band along its north-east edge (as T3001): the light core reads 2.7-4.1 with x-y 313.3-314.8 (drawn 314.5; `cut In3.Cu --angle 135 --len 10` at (674, 359.5) ... (684, 369.5)); copper with the band ~5: thin, line right. |
| T3010 | CAM_CTRL, VCW023 -> VCE024 | 2 of 4: +0.22, -0.10 | 5.12 / 5.01 | stub from VCW023 cuts -0.18; diagonal into VCE024 +0.03. |
| T3011 | TMS_SWDIO, VCE008 -> VCE036 | 9 of 10: -0.09 ... +0.13 | 4.68-5.20 | jog (820.35, 363.45)-(825.8, 368.9): cuts +0.31, matches at zoom 16. |
| T3012 | USB0_VSSA, VCE006 -> VCE011 | 1 of 1: -0.05 | 5.07 | -- |
| T3013 | USB_GND_CONN, VCE014 -> VE028 (wide) | 6 of 6: -0.08, -0.03, +0.10, -0.04, +0.07, +0.21 | 10.64 / 10.34 / 10.71 / 10.62 / 10.15 / 10.52 | wide right (survey 10.60). Ends 0.5 / 0.57 from the via centres (within 9.0). |
| T3014 | GND, VE020 -> VE021 | 1 of 1: +0.04 | 4.38; medians 4.12-4.98 (median 4.39, 11 samples) | heavily streaked (crop at zoom 10); reads like CAM_PCLK, no other class near: thin, ok. Ends on its axis 1.8 from VE020's centre (within 6.05). |

- **Angles**: every drawn segment is exactly 0 / 45 / 90 degrees (checked from the coordinates); the fitted edges of
  the long runs lie within 0.5 degrees of the drawn direction. All bends are 45-degree deflections, as on the photo;
  the corners (intersections of runs fitted within 0.4 mil) sit where the photo bends; the four short jogs checked at
  zoom 16.
- **Ends**: every end is the via / pad centre the photo shows the trace entering, or lies on the trace's own axis
  inside the pad within 6.05 (thin) / 9.0 (wide) of the centre (VCW013 0.9, VCE019 0.92, VCE011 0.2, VCE014 0.5,
  VE028 0.57, VE020 1.8, VE021 0.4); the branch T3007 starts on T3006's centreline. No dead ends on In3.

## 5. Clearance items (the orchestrator's DRC list)

| Item | Drawn | Photo gap (raw = design) | Verdict |
|---|---|---|---|
| CAM_PCLK track (y 83.6) vs VCW004's pad (574.8, 67.5) | 4.0 | **4.13** (3.65 / 3.98 / 4.13 / 4.50 / 4.57 at x 572.8-576.8; `cut In3.Cu X 79 --angle 90 --len 14 --dark`); pad edge 76.8 / trace edge 81.0 at x 574.8 | ok |
| P2_9_P1_0 (y 82.2) vs VCW007's pad (DBGEN, 731.8, 66.9) | 3.2 | **3.96** (4.00 / 3.76 / 3.93 / 4.20 / 3.96 at x 729.8-733.8; `cut ... 78 --angle 90 --len 8 --dark`) | **doubtful D1** |
| P2_9_P1_0 vs VCW011's pad (SPIFI_SIO2, 700.2, 98.3) | 4.0 | **4.13** (4.90 / 4.58 / 3.87 / 4.13 / 3.91 at x 698.2-702.2, y 86.5) | ok |
| P2_9_P1_0 vs VCW012's pad (RESET_N, 732.3, 98.8) | 4.5 | **4.27** (4.16 / 4.85 / 4.20 / 4.61 / 4.27 at x 730.3-734.3, y 87) | ok |
| SPIFI_MISO (x 685.8) vs VCW018's pad (SPIFI_CS, 669.1, 161.6) | 4.6 | **4.29** (4.29 / 4.47 / 4.48 / 4.20 / 4.00 at y 159.6-163.6; `cut In3.Cu 681 Y --angle 0 --len 8 --dark`); the pad reads r 9.7 toward the track, the track's west edge 683.3 as drawn | ok |
| VCE023's pad (928.2, 314.6) vs VCE026's pad (928.0, 338.4) | 4.6 | **3.4-3.7** at x 928-930, 5.2-5.5 at x 925-926 | **doubtful D2** |

### D1 -- P2_9_P1_0 run vs VCW007's pad (731.8, 66.9): drawn 3.2, photo 3.96

- Photo: the dark gap between VCW007's pad and the trace is 3.76-4.20 (median 3.96) at x 729.8-733.8, from y ~75.9
  to ~79.9. VCW007's pad reads r 9.0 downward (toward the trace; 9.1-9.8 in the other clean directions, ~18.8 across)
  where the drawing has 9.6 (dia_inner 19.2); the trace's local centre is 82.3 (sub-run fit x 715-750: +0.12; single
  cuts at x 739.5-741.5: 82.28-82.55).
- So the 0.76 difference is ~0.55 from the pad (decided size and centre) and ~0.1-0.2 from the trace, which is on
  its measured line (whole 146-mil run 82.14 at x 717; drawn 82.2). Moving the run down 0.2 would not help overall:
  VCW011's gap would become 3.8 (photo 4.13) and VCW012's 4.3 (photo 4.27).
- Suggested: **no track change**; for step 8, the photo's gap here is ~3.9-4.0 (below 0.1 mm anyway).

### D2 -- VCE023's pad vs VCE026's pad: drawn 4.6, photo 3.4-3.7 on the line of centres

- Photo (`cut In3.Cu X 326.5 --angle 90 --len 8` at x 925.1-931.1, light plateaus): VCE023's lower edge at y 324.6 /
  323.9 / 324.35 / 325.5 / 325.6 / 325.7 / 325.6 (x 925.1 ... 931.1); VCE026's upper edge at 329.8 / 329.4 / 330.2 /
  328.9 / 329.1 / 329.4 / 329.6. Gap: 5.2 / 5.5 / ~5 (x 925-927), **3.4 / 3.5 / 3.7 / 4.0** (x 928.1-931.1). The
  brightness profile at x 929.1 is copper-bright (219-235) right down to y 325.5, then laminate (134-142), copper again
  from 329.1.
- VCE023's pad reads r 9.2-9.6 on its upper-left (directions 210-285 deg) but r 10.9-11.0 toward the lower right
  (x 928-931): a ~1.3-mil bulge on the side facing VCE026, in the direction the grinding streaks run (a copper smear,
  most likely; the In3 artwork is round elsewhere). VCE026's top edge is 0.1-0.3 below the drawn 328.8.
- The tracks are not involved (both stubs end at the via centres as the photo shows). Suggested: **no track change**;
  for step 8, the round 19.2 pads give 4.6, the photo's narrowest gap is 3.4-3.6 (with the bulge) and 5.2-5.5 beside
  it.

## Things checked and found right (summary)

- 14 entries / 75 segments; 63 segments edge-fitted (~3,975 edge points), the other 12 by cuts and zoom-16 crops;
  about 250 five-cut samples on the long runs, the short segments and the via approaches; 14 track-to-via / pad ends; 1 branch; 4 short jogs.
- Offsets: no fitted run off by more than 0.36 mil (largest: T3009 x 687.9 run +0.36, T3002's flare +0.33, T3008
  x 724.9 -0.28); no corner off; no off-45 segment.
- Classes: 13 thin entries (5) and the wide VCE014-VE028 (10.83) -- all right. Thin runs read 4.4-5.5 (median ~5.0);
  CAM_PCLK, SHUTTER_A and the VE020-VE021 GND run read 4.4-4.9 on clean copper (streaks), still thin.
- trackcheck: 13 groups joined, no EXTRA JOIN, no loose.
