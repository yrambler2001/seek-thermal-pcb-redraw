# S304_full_27 step 5 (S3a): review of the outer-layer tracks, F.Cu and B.Cu -- reviewer r3a27 (2026-12-02)

Independent review of the frozen build `s3a` against the photos (F.Cu = 4_Top_No_Shutter read through the blue mask,
B.Cu = the sanded component side; B.Mask used once as a cross-check). I saw only the photos, the drawing (`view.py`,
`items.py`, `trackcheck.py` with `--work s3a`), `measure.py`, the width survey's numbers and the surveyor's report-only
scripts (`fmeas.py`, `hprof.py`). My own helper scripts only sample the photos at points / along lines I chose (the B.Cu
cuts run across every drawn segment at 6-mil spacing; the masked F.Cu is also read by colour: copper under the mask
has g - b about -20, laminate about -45, calibrated on V023 / V011 / TF004 / TF006 and on the 13 fan traces whose bare
ends in the bond window agree with the drawing). Crops: `work/S304_full_27/views/r3a27/`. All numbers in mil; B.Cu raw =
design. Track ids are the build's (TF0nn / TB0nn); the drafter's names are F(n) = TF0(n-1), B(n) = TB0(n+1) (F15 =
TF014, B41 = TB040, B33-B36 = TB034-TB037, B7 = TB008, B24 = TB025, B29-B32 = TB030-TB033).

## Summary

| Class | F.Cu | B.Cu |
|---|---|---|
| wrong | 0 | 2 (W1 missing C2.1 - V017 link, W2 FLAG+ end at P3.20) |
| doubtful | 1 (D1 the MCLK diagonal near V019, ~1 mil) | 0 |
| ok | 19 groups / 71 segments | 39 of 41 groups / 167 segments |

**DRC (39 clearance errors): 37 checked on the photo (27 B.Cu, 10 F.Cu). Every photo gap is 4.1 - 5.1 (B.Cu) /
about 4.6 - 6.2 (F.Cu); the tracks sit on the photo's centrelines (within 0.5 at 33 of the 37 spots).** The cause is
the via artwork: the original's via pads are the drawn 15.8 rings **cut back on the side that faces other-net copper**
(B.Cu to r 5.3 - 6.9, F.Cu to r about 5.0 - 7.0), and the lands' corners are rounded. Not smaller round rings: the
free sides read the full 15.8. Details and numbers in "DRC" below. None of the "six F.Cu spots tight on the photo
itself" is tight: they read 4.6 - 5.3.

## Wrong

### W1 -- B.Cu, CAM_VCC21: the short link C2.1 -> V017 is missing (x 440, y 231 - 236)

- Photo: C2.1's bottom edge and V017's ring are joined by a straight solid neck of copper (crop `B_v017.png`), the
  same kind of land-to-via link the drafter drew for R1.1 -> V014 (TB008). `measure.py cut B.Cu --at 438.5,232..235
  --angle 0 --len 8`: centre x 440.12 / 440.22 / 439.86 / 439.75, width 5.86 / 5.66 / 5.46 / 5.74 at y 232 / 233 / 234 /
  235 (narrowest 5.46 design).
- Drawing: nothing; `trackcheck.py B.Cu`: group B5 open, [C2.1, R2.5] + [C1.1, V017] (V017 - C1.1 join by the
  overlapping ring and land corner, which is right: a broad merge on the photo). The net CAM_VCC21 is split on B.Cu.
- Class: narrowest reading 5.46 -> supply 5.51 (the net's other B.Cu runs R2.5 - C2.1 are supply; mid 4.33 is 1.1
  away). The common brief: "a short solid link between a land and an adjacent via is drawn as a track (classed by its
  narrowest reading)".
- **Change: add a B.Cu track, net CAM_VCC21, w 5.51, path [[440.0, 219.66], [440.0, 243.8]]** (vertical on the neck's
  axis; ends on the axis at the points nearest C2.1's centre (inside the land, x 435.9 - 455.7) and nearest V017's
  centre (2.2 from it, inside the ring)). Its gap to TB006 (x 424.03, supply) is 10.2: no new DRC item.

### W2 -- B.Cu, FLAG+ TB040 (V047 -> P3.20): the end run is 1.5 below the photo, the corner 2.5 off (x 517 - 535, y 441 - 456)

- Photo (crop `B_tb040.png`): the trace leaves V047 on a 45-degree diagonal, turns to a short horizontal at the
  height of P3.20's top edge and runs into the land's top-right corner with a fillet.
  - Diagonal, `measure.py cut B.Cu --angle 45 --len 6` at x - y = 75 ... 80 (6 cuts): x + y = 976.80 / 976.84 / 977.03 /
    977.08 / 977.07 / 977.00 -> **x + y = 977.0**; drawn 976.0 (0.7 to the SE).
  - Horizontal, vertical cuts (thr 157) at x 523 / 522 / 521 / 520: centre y 452.17 / 452.35 / 452.43 / 452.78, width
    3.33 / 3.24 / 3.32 / 3.65 -> **y 452.35**; drawn 453.9 (1.55 lower). At x 519 / 518 the copper widens into the
    land's corner (451.1 - 455.6, 451.7 - 457.9). P3.20's top edge on the photo: 453.7 (cuts at x 495 - 514: centre
    457.87, height 8.05 - 8.6).
  - Corner: photo (524.65, 452.35), drawn (522.1, 453.9).
- Because the photo's horizontal axis (452.35) lies above the land's top edge (453.68), the run needs a short
  45-degree stub into the land.
- **Change: TB040 path [[535.35, 441.65], [524.65, 452.35], [519.5, 452.35], [516.5, 455.35]]** (net FLAG+, w 3.54;
  the start is the foot of V047's centre on x + y = 977.0, 1.9 from the centre, inside the ring; the end lies 1.0
  inside P3.20's right edge and 1.7 below its top edge). Note: on the photo's diagonal the drawn gap to V049 (round
  15.8 ring) becomes 3.06 (now 3.77); the photo gap there is 4.50 (V049's ring is cut back to r 6.6 - 6.7 on its N /
  NW side): the via-artwork question below, not a reason to keep the track off its axis.

## Doubtful

### D1 -- F.Cu, CAM_MCLK TF014/3 (F15's diagonal): bowed ~1 mil to the NW between V010 and V019 (x 401 - 416)

- Photo: 25 cuts across the diagonal (x 418 ... 390, angle 45, the colour method; the strong SE highlight line read
  with `fmeas.py`). The lower part (x 390 - 400) is on the drawn line x + y = 649.9 (colour centre -0.03 ... +0.12 of
  the drawn, the SE inner line at +1.71 ... +1.79 = on axis). The upper part reads NW of it: x 416 - 418 0.3 - 0.6,
  x 410 - 414 0.6 - 0.9, **x 402 - 409 1.0 - 1.3** (colour centre -1.03 ... -1.30 against the lower part's ~0; the
  unlit NW edge alone moves 0.8), back to 0.55 at x 401 and 0 at x 400. From V010 (SE ray) the trace's copper reads
  at s 12.6 - 14.6 (drawn centre 14.14), from V019 (NW ray) at 12.4 - 14.5 (drawn 12.23): the original runs the trace
  midway between the two vias (x + y = 648.55) where it passes them, the drawing is 1.0 closer to V019.
- Why doubtful: about 1 mil on the masked photo, where one reading carries ~0.3 - 0.5; at 1x it hardly shows.
- **Optional change: TF014 path ... [523.22, 230.82], [417.73, 230.82], [401.5, 247.05], [401.5, 248.4], [388.27,
  261.63], ...** (the upper diagonal on x + y = 648.55, a 1.35 vertical step at x 401.5 back onto the present line).
  It adds 1.0 to the drawn gap to V019 (2.56 -> ~3.5) and takes 1.0 from the gap to V010 (4.47 -> ~3.5; photo 6.0, V010's
  SE ring edge r 6.6): either way a round-ring DRC item stays, so it only matters for faithfulness.

## The drafter's choices (brief) -- my answers

- **F.Cu fan: axis kept, land centre joined by a stub: right.** The bare trace ends in the bond window (`measure.py
  cut F.Cu --at X,263.3 --angle 0 --len 4`, 16 traces) read on the drawn axes within 0.27 (TF002 0.27, TF016 0.22,
  TF011 0.19, the rest <= 0.15), widths 3.30 - 3.64 (thin) and 3.96 / 4.10 / 4.29 (TF001 / TF015 / TF016, mid). The
  lands are where drawn (land 14 edges 355.88 / 362.58 -> centre 359.23, land 15 365.24 / 371.82 -> 368.53), so the
  0.4 - 1.05 offsets to the land centres are the original's and the stubs are right.
- **F12 / F13 into lands 14 / 15 and F17 as 45-degree steps: ok.** The photo's curves are within 0.5 - 0.65 of the
  steps (TF011/3 0.47 NW, TF016/2 ~0.6 E, TF012's 0.95 jog to x 369.65 as on the photo; bare ends 360.01 / 369.74 /
  425.70). Faint at 1x.
- **B.Cu bottom horizontals (ARESET_N TB025/4, DATA4-DATA7 TB030/1 - TB033/6) drawn level: ok.** B.Cu cuts
  (`hcut`, thr 157, x 340 - 540) read them lower to the right by 0.9 (DATA5-7) to 1.7 (DATA4), but on **B.Mask**
  (`fmeas.py B.Mask`, inner-pair middles) DATA5 and DATA7 are flat (DATA5 -0.04 ... -0.11 from x 360 to 500) and B.Cu's
  P3 right row reads 0.5 - 0.9 low against the B.Mask-placed lands (cuts at x 595: 316.89 / 332.84 / 348.20 / 363.95 /
  380.12 vs drawn 316.20 / 331.94 / 347.69 / 363.44 / 379.19): the B.Cu photo's tilt, as the drafter thought. Real, on
  both photos: **a ~0.8 jog at x ~473** on DATA4 (B.Mask -0.43 left / +0.42 right of the drawn y; B.Cu 522.3 -> 523.1)
  and on ARESET_N (B.Mask -0.95 -> -0.2; B.Cu 514.3 -> 515.0). The level lines are within 0.45 (DATA4) and 0.55 - 0.95
  (ARESET_N's 30-mil stretch x 443 - 473): below the 1-mil rule; draw the jogs only if wanted (DATA4: y 522.1 for x <
  473, 522.95 beyond; ARESET_N: 514.25 for x < 474).
- **B41 V047 -> P3.20: wrong**, see W2 (1.55 off near the land, not 1.2).
- **B29 into P3.17: ok.** TB030/7 on axis (3 cuts -0.19 mean, -0.58 ... +0.29), entering P3.17's lower-left end as on
  the photo (crop `B_tb030_p317.png`).
- **B33-B36 (V024 / V029 / V030 / V035 -> P3.1 / 3 / 5 / 9): ring-to-land junctions, not traces.** The ring edge and
  the land end are only 1.2 - 1.8 apart in x; there is no constant-width stretch. Vertical extent of the copper at x
  571.5 / 572.5: V024 6.76 / 6.94, V029 8.49 / 8.07 (the land's own height: ring and land abut on one axis), V030 6.39 /
  6.28, V035 7.29 / 5.51 (the offset ones are fillets running at an angle, so their true necks are narrower than these
  vertical extents). Keep the thin links as the joins (thin by the narrowest-reading rule; the photo's fillet shape is
  step 6's: teardrops or a fill) -- or make them areas if the orchestrator prefers; either is faithful. One faint
  detail: the two angled centre-to-centre links run up to 1.3 - 1.6 above their lands' top edge just past the land end
  (TB034's top edge 310.95 at x 575, P3.1's photo top 312.51; TB037 at x 575 1.3 above P3.9). If wanted: TB034
  [V024, [577.0, 316.196]], TB037 [V035, [577.0, 379.188]] (ends inside the lands; checked inside the photo copper at x
  571.5 / 572.5 / 573.5 / 575). Not a finding (zoom-only).
- **B7 R1.1 -> V014, 2.9 degrees off vertical: ok.** The visible link (y 227 - 230) reads x 530.74 - 530.83, the drawn
  segment passes 530.7 - 530.8 there; the slant is hidden inside the lands.
- **Supposed F.Cu GND tracks from lands 18, 20, 1 to y 290: ok.** They join U3.18 / U3.20 / U3.1 and dangle into the
  supposed pour (step 6). The photo's tails at y 280.6 (bare, Otsu) sit at x 396.86 / 415.76 / 235.49, width 3.46 /
  3.33 / 3.48 (drawn x 396.943 / 415.841 / 235.56, thin).

## DRC: the 39 clearance errors on the photo

Method: along the line of closest approach (via centre or the pad's nearest point -> the track's nearest point), B.Cu
`measure.py cut` (Otsu); F.Cu the colour runs (copper / laminate under the mask, the trace's near edge at its highlight
line). "ring" = where the via's copper ends along that line (drawn: 7.9). "track" = photo trace centre minus drawn
(+ = farther from the via / pad).

**B.Cu (27 of 27)**

| Pair (drawn track) | Drawn gap | Photo gap | Photo ring r / pad edge | Track vs photo |
|---|---|---|---|---|
| P3.MP - DATA7 TB033/8 | 3.44 | 4.73 | pad corner 1.4 inside the drawn square corner | -0.01 |
| P3.23 - DATA6 TB032/8 | 3.37 | 5.13 | corner 1.4 inside | +0.28 |
| P3.21 - DATA5 TB031/10 | 3.37 | 5.08 | corner 1.4 inside | +0.33 |
| V048 - DATA4 TB030/7 | 2.92 | 4.78 | 6.51 | +0.45 |
| P3.14 - ARESET_N TB025/16 | 3.30 | 5.04 | corner 0.8 inside | +0.87 (a ~1.3 jog in this diagonal at (524, 416); drawn in the middle, +-0.6 - 0.9) |
| V042 - ARESET_N TB025/15 | 3.10 | 4.56 | 6.54 | +0.02 |
| V042 - ARESET_N TB025/14 | 3.20 | 4.52 | 6.77 | +0.11 |
| V042 - ARESET_N TB025/13 | 3.68 | 4.76 | 6.85 | +0.09 |
| V042 - ARESET_N TB025/16 | 2.07 | 4.66 | 6.14 | +0.68 |
| V024 - MCLK TB009/3 | 3.63 | 4.19 | 7.36 | -0.02 |
| V059 - ARESET_N TB025/4 | 3.73 | 4.35 | 6.50 | -0.77 (the left stretch before the x 473 jog) |
| V047 - FLAG- TB039 | 3.13 | 4.71 | 6.07 | -0.37 |
| V047 - ARESET_N TB025/11 | 3.23 | 4.33 | 6.74 | -0.02 |
| V049 - FLAG+ TB040/1 | 3.77 | 4.50 | 6.56 | -0.71 (W2) |
| C4.2 - CAM_VCC21 TB007/3 | 3.17 | 4.87 | corner 1.7 inside | -0.16 |
| V017 - CAM_VCC19 TB006/2, /3 (their corner) | 3.13 | 4.84 - 4.98 | 6.5 - 7.2 | TB006/2 on axis (-0.01, 3 cuts) |
| V019 - CAM_PCLK TB021/1, /2 (their corner) | 2.74 | 4.71 | 6.25 | +0.49 at the corner; runs +0.12 / -0.02 |
| U1.8 - CAM_RW TB020/6 | 3.72 | 4.83 | corner 1.1 inside | -0.01 |
| V011 - CAM_DATA3 TB014/1 | 3.73 | 4.45 | 7.30 | +0.02 |
| V012 - CAM_DATA5 TB012/2 | 3.18 | 4.27 | 7.01 | +0.09 |
| V011 - CAM_DATA5 TB012/2 | 2.68 | 4.12 | 6.20 | -0.20 |
| V016 - CAM_DATA0 TB017/4 | 2.43 | 4.56 | 5.82 | +0.03 |
| V016 - CAM_DATA0 TB017/2, /3 | 2.28 | 5.07 | 5.29 | +0.40 |
| V058 - ARESET_N TB025/5 | 3.41 | 4.46 | 6.72 | -0.04 |

**F.Cu (10 of 12; not measured: V011 - TF004/4 at its corner, V018 - TF001/1 inside V015's ring flare)**

| Pair (drawn track) | Drawn gap | Photo gap | Photo ring edge (side) | Track vs photo |
|---|---|---|---|---|
| V011 - CAM_DATA5 TF004/2 (x 287.85) | 1.48 | ~4.9 | r ~5.0 (W: laminate colour from r 5.0 to the trace) | on axis (colour, calibrated); lines 0.35 |
| V011 - TF004/3 (F5's jog) | 2.21 | ~4.8 | 5.8 (SW) | on axis (+-0.2) |
| V009 - CAM_DATA3 TF006/2 (x 313.55) | 2.68 | ~5.8 - 6.2 | ~5.1 (W) | on axis |
| V016 - CAM_DATA2 TF007/2 (F8) | 2.81 | ~4.6 | 6.9 (W) | ~0.2 |
| V016 - CAM_DATA0 TF009/2 (F10) | 3.48 | ~4.7 | 6.3 (E, the inner of its double line) | on axis |
| V016 - CAM_DATA0 TF009/3 (F10) | 3.27 | ~4.9 | 6.3 (SE) | on axis |
| V019 - CAM_MCLK TF014/3 (F15) | 2.56 | ~5.3 | 6.8 (NW) | ~1.1 (D1) |
| V017 - CAM_MCLK TF014/2 (F15) | 3.31 | ~4.7 | 7.0 (N) | on axis (photo y 230.7) |
| V018 - CAM_VCC2 TF001/2 | 3.28 | ~5.1 | 6.9 (W) | on axis |
| V013 - CAM_RW TF012/3 (F13) | 3.27 | ~4.8 | 6.6 (SE) | on axis |

**What the original has at these vias -- the via artwork (vias.yaml), for the orchestrator:**

- **Free sides = the drawn 15.8.** B.Cu, per-ray Otsu edges (72 rays per via, sector medians, registration-free
  diameters E+W / N+S): V004 15.87 / 16.29, V005 15.81 / 16.15, V008 16.05 / 16.66, V010 15.90 / 16.58, V014 16.10 /
  16.84, V015 15.88 / 16.06, V018 15.82 / 15.81, V028 16.27 / 15.84, V031 15.76 / 15.94, V043 15.78 / 15.76, V050 16.38 /
  15.69; `measure.py circle B.Cu` full-circle fits V028 r 7.81 / 7.87, V050 r 7.89. F.Cu free vias (V023, V028, V043,
  V050, inside their pour clearances): the ring edge at r 7.5 - 8.6 (inner highlight line / colour), as the survey's r
  7.9.
- **Cut back where other-net copper passes: on both faces, one side only, keeping ~0.1 mm.** B.Cu sector medians of
  the side facing a trace or land: V016 E 5.9 / NE 5.5 (its SW side 8.9), V011 W 6.4, V009 NW 6.3 / W 6.5, V042 NW 6.3 /
  N 6.6 / W 6.8 (SE 8.3), V047 NW 6.3, V049 NW 6.7 / N 6.8, V019 W 6.5, V012 SW 6.7, V036 E 6.0, V023 SE 6.4, V024 NE
  6.6, V037 N 6.4, V048 SE 6.7, V059 S 6.6, V058 E 7.0. Per ray the radius dips smoothly toward the trace (V016: 5.3 at
  320 deg, 9.0 at 140 deg), a flattened side, while the diameter across the other axis stays ~15.5 - 16. F.Cu (colour):
  V011 W ~5.0 (nearly to the hole; its E side 7.3 - 7.8), V009 W ~5.1, V016 W 6.9 / E 6.3 / SE 6.3, V019 NW 6.8, V017 N
  7.0, V018 W 6.9, V013 SE 6.6. (The drafter's "V011 W r 5.3" is confirmed by the colour; note that a highlight at r
  5.2 - 5.5 also shows on the W / N sides of free vias -- the mask dimple's rim -- so the colour, not that line, is the
  evidence.)
- So: **not smaller round rings, not the drawn size everywhere: 15.8 rings trimmed beside traces** (the photo keeps
  >= 4.1 on B.Cu, >= ~4.6 on F.Cu at every spot). KiCad cannot trim a via pad; the choice (a smaller ring for the
  affected vias, about 13 on B.Cu / less on F.Cu, or 15.8 with a local clearance rule / DRC exclusions) is the
  orchestrator's. The P3 / U1 / C4 land corners read rounded (the photo's corner 0.8 - 1.7 inside the drawn square
  corner along the approach line): the land types' corner radius, step 8.
- Note on `measure.py circle --a0 --a1`: it fits a whole circle to the partial arc, which is unstable on one side
  (V011's W sector fitted r 9.9 with the centre 3.6 off), so the per-side numbers above are per-ray edge radii from the
  drawn centre (B.Cu registration <= ~0.9 can shift one side; the E+W / N+S sums are free of it).

## Completeness

- **F.Cu:** every plain trace on the photo is drawn (the fan TF001 - TF016, the MCLK run to V014); nothing extra.
  The rest of the sensor side is the GND pour with the isolated vias in clearances.
- **B.Cu:** one missing link (W1); nothing extra (747 cuts on 137 segments all found copper under the drawn track; the
  30 segments without a free cut lie inside lands / rings: short links and ends, checked on the crops).
- **Areas left for step 6 (as expected):** B.Cu: the GND pours with the solid 3 x 7 via grid; the +2V8 comb (R2.1 -
  R2.4 stubs, bar, V001); the GND piece C5.1 - V002 - V003 - C4.1; the island P3.24 / P3.MP / V058; the band between L3's
  rows with V054 / V055; V056 / V057; the one-spoke reliefs of C6.1 / C7.1 / C1.2 / C2.2; P3.2 / P3.7's GND strips; the
  merges V017 - C1.1, V037 - P3.11, V041 - P3.13 and the four fillets V024 / V029 / V030 / V035 -> P3 (joined by thin
  links now). F.Cu: the GND pour round the fan with its window, U3.1's W spoke, the pour finger between V041 / V048's
  clearances, the supposed pour under the die.

## trackcheck

- `trackcheck.py S304_full_27 F.Cu --work s3a`: 16 groups joined; F1 (GND pour) open in 29 pieces (pour not drawn);
  0 extra joins, 0 loose.
- `trackcheck.py S304_full_27 B.Cu --work s3a`: 38 joined; B1 (GND) open (pour); **B5 open: [C2.1, R2.5] + [C1.1, V017]
  -> W1**; B2 (+2V8 comb) and B6 (GND piece) not drawn (areas by the user's answers); 0 extra joins, 0 loose.

## Checked and found right

- **F.Cu: 19 groups, 71 segments.** Centrelines: 56 highlight-line cuts (`fmeas.py`), 16 bare-end cuts, ~125 colour
  cuts (verticals, diagonals, the MCLK horizontal at x 430 - 510: on axis, -0.20 ... -0.28 like the calibration). All
  on the photo's centreline within ~0.5 except D1; TF006's 1.25 jog (313.55 -> 312.3) is real (both parts on axis).
  Classes: 13 thin + F15 thin, F2 / F16 / F17 (TF001 / TF015 / TF016) mid -- right. Ends: every fan trace starts at or
  inside its via's ring and ends in its land; supposed tracks as the brief.
- **B.Cu: 41 groups, 167 segments, 747 automated cuts at 6-mil spacing plus ~60 targeted cuts.** 33 of 41 groups
  within +-0.5 everywhere; the larger readings are the jogs / tilt discussed above (bottom horizontals, TB025/16) and
  W2. Widths (raw = design): thin runs 3.0 - 3.9 (segment means 3.2 - 3.9) -> 3.54; CAM_VCC2 C6.2 - C7.2 - V015 4.30 /
  4.35 -> 4.33; the supply runs 5.19 - 5.65 (TB001, TB004 - TB007) -> 5.51; +2V8 V049 - P3.22 7.41 -> 7.48. No class
  change. Corners at the photo's bends and 0 / 45 / 90 where the photo shows them (R1.1 - V014 the only slanted one, ok).
- DRC: 37 of the 39 spots measured (table above).
