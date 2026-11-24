# Board D, step 6a: pour-rule survey, outer layers F.Cu / B.Cu (surveyor `dzo`, 2026-11-24)

## Method

- Every spot was chosen by eye on `view.py D <layer> ... --overlay none|auto [--labels]` crops (zoom 3.2-11; the crops are in
  `work\D\views\dzo\`), then measured there with `measure.py D`: `edges X0 Y0 X1 Y1` across a gap (gap = distance between
  the light->dark crossing at the pour edge and the dark->light crossing at the object; robust against my coordinate
  errors), `cut ... --dark` (dark plateau width) / `cut` (copper width, spokes, strips), `circle` (via ring / anti-pad),
  `edgeline` (straight pour edges along the board outline), and `edges` along radial segments about the outline's arc centres
  (radius of each crossing = distance from the centre). A helper in my scratch folder only ran `measure.py` at the points I
  listed and shortened its text; the radial helpers only did the arithmetic of segment end points and crossing radii. No
  thresholding / region / contour / skeleton code of my own. Board A's files were not opened.
- Reading offsets (step 5a): F.Cu 0, B.Cu 0, so **all numbers below are raw = design values**. Thresholds were Otsu's
  (printed by `measure.py`, levels ~80 / ~235 on both layers).
- Noise of one reading ~0.2-0.3; scratches give false specks: such readings are dropped or flagged ("speck").
- "Gap" = bare laminate between the pour edge and the other object's photo edge. Land / finger names as drawn
  (`items.py`); P1's row A on B.Cu is the mirror of row B (A_n under B_(13-n)).

---------------------------------------------------------------------------------------------------------------------

## F.Cu

### F1. Clearance pour -> other-net copper

(a) Rectangular lands (0402 / 0603 / SOT / J3-type lands, X1, L8, FB):

| x | y | command / angle | raw | note (object, group) |
|---|---|---|---|---|
| 101 | 109.35 | cut --dark 90 | 7.55 | C8.2 (VDD island) top, g01 |
| 83.2-90.5 | 123 | cut --dark 0 | 7.32 | C8.2 left, from the strip x ~82 |
| 101 | 137.1 | cut --dark 90 | 6.68 | C8.2 bottom |
| 83.3-90.9 | 158 / 197 / 237 | edges 75->95 | 7.66 / 7.50 / 7.62 | C6.2 / C26.2 / C27.2 left, from the strip x ~82 |
| 78 | 561.6-569.1 | edges 550->580 | 7.47 | L8.2 (VDD) top |
| 42.1-49.8 | 578 | edges 30->60 | 7.75 | L8.2 left |
| 109.1 | 588 | cut --dark 0 | 7.51 | L8.2 right |
| 42.3-49.7 | 660 | edges 30->60 | 7.32 | L8.1 (BUCK_SW) left |
| 150 / 155 | 588.9-597.6 | edges 580->610 | 8.71 / 8.36 | R24.2 (BUCK_FB) top (8.89 at x 140) |
| 164.5 | 610 | cut --dark 0 | 6.81 | R24.2 right |
| 201.8 | 505 | cut --dark 0 | 7.81 | FB4.1 (+2V8) left |
| 183.2 | 612 | cut --dark 0 | 7.39 | FB1.2 (VBUS) left |
| 552 | 270.3-278.7 | edges 255->285 | 8.34 | C22.1 (+2V8) top |
| 552 | 300.1-307.8 | edges 320->295 | 7.71 | C22.1 bottom |
| 552 | 319.7-327.8 | edges 312->335 | 8.10 | C9.1 (VDD) top |
| 552 | 347.5-354.9 | edges 362->340 | 7.43 | C9.1 bottom (strip y ~356 between) |
| 561.2-569.1 | 333 | edges 580->556 | 7.90 | C9.1 right (strip x ~570.6) |
| 552 | 357.8-365.4 | edges 345->370 | 7.59 | C10.1 (VDD) top |
| 552 | 385.4-393.2 | edges 402->380 | 7.84 | C10.1 bottom |
| 561.3-569.1 | 372 | edges 580->556 | 7.82 | C10.1 right |
| 133.9-141.2 | 327 | edges 128->148 | 7.30 | X1.4 (no net) right |
| 133.5-141.4 | 318 | edges 128->148 | 7.85 | X1.4 right, upper |
| 134.0-141.3 | 380 | edges 128->148 | 7.31 | X1.3 (XTAL1) right |
| 324.8-333.3 | 702.4 | edges 320->340 | 8.48 | U7.5 (no net, SOT/UMLP land) right |
| 325.8-333.5 | 718.2 | edges 320->340 | 7.65 | U7.4 right |
| 428 | 703.7-712.0 | edges 716->696 | 8.34 | FB2.1 (USB_GND_CONN) top |
| 412.1-419.6 | 723 | edges 425->405 | 7.43 | FB2.1 left |

**Lands: n 30, mean 7.68, sd 0.45, range 6.68-8.71.**

(b) U2's balls (all pour-to-ball gaps are at the GND "diamonds"; `cut --dark` on the line ball centre -> diamond centre,
centred 12 from the ball centre):

| diamond centre | ball | raw | | diamond centre | ball | raw |
|---|---|---|---|---|---|---|
| (388, 294.5) | G5 (GND!) | 8.46 | | (388, 357.5) | G3 TDI | 7.44 |
| | H5 (no net) | 7.24 | | | H3 TDO | 7.42 |
| | G4 (no net) | 8.00 | | | G2 P0_0 | 7.80 |
| | H4 (no net) | 7.52 | | | H2 TCK | 7.76 |
| (388, 326) | G4 | 7.70 | | (419.5, 357.5) | H3 | 7.59 |
| | H4 | 7.78 | | | J3 (GND!) | 8.21 |
| | G3 | 8.15 | | | H2 | 7.69 |
| | H3 | 8.01 | | | J2 J3_16 | 7.75 |

**Other-net balls: n 14, mean 7.70, sd 0.25, range 7.24-8.15** (same as lands). The two GND balls G5 / J3 have the same
gap (8.46 / 8.21) and no spoke to the diamond. Necks of the TFE041 / TFE042 chain between two balls: see F5.

(c) Tracks:

| x | y | command | raw | note |
|---|---|---|---|---|
| 400 / 440 / 375 | 65.5-73.4 | edges 55->80 | 7.31 / 7.93 / 7.65 | TFN001 (J3_6, thin) under the top band |
| 310.8-318.4 | 490 | edges 325->307 | 7.61 | USB0_DP (thin) right side |
| 240 | 573.5-581.3 / 588.9-596.6 | edges 565->610 | 7.76 / 7.70 | VBUS (g04) y ~585, above / below |
| 260 | 572.7-580.9 / 588.7-596.3 | edges 565->610 | 8.19 / 7.59 | same |
| 257.8-265.8 / 275.0-282.9 | 850 | edges | 8.04 / 7.88 | B9 feed (VBUS, wide) W / E |
| 356.3-364.4 / 373.6-381.3 | 850 | edges | 8.17 / 7.74 | B4 feed W / E |
| 198.7-206.8 / 216.2-223.5 | 850 | edges | 8.08 / 7.24 | B12 feed W / E |
| 415.1-423.6 / 432.7-440.6 | 850 | edges | 8.58 / 7.92 | B1 feed W / E |

**Tracks: n 16, mean 7.84, sd 0.34, range 7.24-8.58** (thin TFN001 / USB 7.31-7.93; wide feeds 7.24-8.58).
(USB0_DM's left side at y 490 reads 5.39, but that light area is C4.1's GND land, not pour: dropped.)

(d) Other-net via rings inside the pour (round part):

| via (net) | command | raw gap | anti-pad r (ring r) |
|---|---|---|---|
| VU011 (VDD) | edges E / N | 8.75 / 8.93 | |
| VU064 (+2V8) | edges W / N | 9.00 / 8.42 | |
| VU072 (VDD) | edges W | 9.07 | |
| VL008 (VDD) | edges W | 8.82 | |
| VU070 (TDO) / VL006 (CLK0) / VL014 | edges E | 8.97 / 8.76 / 8.42 | |
| VU004 / VU005 / VU006 | edges N (top band) | 8.83 / 8.77 / 8.80 | |
| VL062 / VL065 / VL058 | edges SE / S / NE | 8.35 / 8.90 / 8.81 | |
| VL045 (VDD) | cut --dark 0, W | 8.76 | |
| VL032 / VL062 / VL063 | circle rmax 26 | 8.69 / 8.92 / 8.84 | 16.81 (8.12) / 16.81 (7.89) / 16.79 (7.95) |
| VL069 / VL070 / VU012 / VU056 | circle | 9.22 / 9.10 / 8.80 / 8.79 | 17.12 / 16.99 / 16.71 / 16.75 |

**Via rings: n 23, mean 8.81, sd 0.21, range 8.35-9.22; anti-pad r 16.85 (n 7, sd 0.15) = d 33.7.** Clearly larger (+1.1)
than lands / tracks. Exceptions (much smaller) in F8.

(e) J1 pads and P1:

| object | command | raw |
|---|---|---|
| J1.5 E / W / NE, J1.7 E / W | radial edges from the pad centre | 7.86 / 7.87 / 8.00, 8.06 / 7.48 |
| J1.4 S, J1.10 N / E, J1.9 S | radial edges | 8.14, 8.45 / 8.04, 8.14 |
| fingers B11 / B10 / B8 / B7 | edges along the finger axis, 868->900 (pour bottom y 882.2-883.0) | 7.73 / 7.36 / 8.04 / 7.39 |
| fingers B6 / B5 / B3 / B2 | same | 7.39 / 7.63 / 8.23 / 8.23 |
| end pads S4 (x 183.5 / 192), S3 (x 446) | edges 860->890 (pour bottom y 870.4-871.0) | 7.65 / 7.87, 7.60 |

**J1: n 9, mean 8.00 (sd 0.26); fingers + end pads: n 11, mean 7.74 (sd 0.32).** (S3 at x 455.7 reads 6.80 with specks:
dropped.) The fingers B11 / B10 face the floating island (F7), not g01.

**One value per type?** Lands, balls, tracks, J1, fingers: means 7.68-8.00 (sd 0.25-0.45 each) -> one clearance ~7.7-7.8
fits them all. Via rings need their own ~8.8. Exceptions: F8.

### F2. Cut-out shape at land corners

`edges` along the 45-deg diagonal from 4 mil inside the land outward (photo land corner -> pour). Distance from the
**drawn (sharp) land corner** to the pour, with the side clearance ~7.7 a Minkowski (round, r = clearance) cut-out gives
~7.7, a square one ~10.9:

| corner | dist. drawn corner -> pour | photo land corner inset (diag) |
|---|---|---|
| L8.2 top-left / top-right | 9.90 / 9.46 | 1.75 / 1.50 |
| L8.1 bottom-left | 10.0 (from the photo corner) | 1.0 |
| FB4.1 bottom-left | 9.31 | 1.5 |
| FB2.1 top-left, FB1.2 bottom-left | 9.90, 10.37 | 1.77, 1.24 |
| C10.1 bottom-right, U7.4 bottom-right, X1.3 bottom-right | 9.80, 10.15, 9.73 | 1.15, 0.78, 1.53 |
| C22.1 top-left, R24.2 top-right | 7.11, 6.59 | 1.46, 1.46 |

- Larger lands (L8, FB, X1, U7, C10.1): **9.3-10.4 -> nearly square cut-out corners, r ~1-3** (r_c = (c*sqrt2 - d) /
  (sqrt2 - 1)). Two 0402 corners: 6.6-7.1 -> round (r ~ clearance). Not one rule; KiCad's rounded corners (r = clearance)
  put copper up to ~2.3 closer than the original at large-land corners (visible only on zoom).
- Land corners themselves read **rounded, r ~2-4** (inset 0.8-1.8 on the diagonal), X1.4's top-right r ~7
  (inset 2.8).

### F3. Thermal reliefs and joins

Per GND pad: `cut` along the middle of the relief gap 4.5 outside each side (copper plateaus = spokes, width across the
middle of the gap) and `edges` from inside the land outward at 0.35 of the side length off the centre line (relief gap).

| pad | spokes (width) | relief gap per side | note |
|---|---|---|---|
| C8.1 | N 6.80, E 6.35, W link 12.3 | N 8.82, E 9.06, W 9.77 (corner) | W = wide drawn track to VU010; S merged with C6.1's relief |
| C6.1 | E 6.16, W link 12.8 | E 8.79, W 8.44 / 9.49 | **N, S none** (reliefs merge with C8.1 / C26.1) |
| C26.1 | E 5.83, W link 12.5 | E 8.43, W 8.82 | **N, S none** |
| C27.1 | E 5.98, S 6.14, W link 12.8 | E 8.36, S 8.80, W 7.74 (corner) | N none |
| C21.2 | N 6.13, W 6.05, E 8.98 (wide?) | N 8.97, E 8.34, W 8.88 | S faces X1.4 |
| C20.1 | S 6.13, W link 12.6 (VL018) | S 8.87 | N / E face XTAL traces (6.15 / 7.07) |
| FB6.1 | W 7.53, S 4.65 (?) | S 8.76, W 9.07 | **unusual widths**; N / E none |
| R24.1 | E 6.17, W 6.26, S link 10.2 (VL059) | W 8.46, E 10.25 (corner) | N faces R24.2 |
| C1.2 | N 6.96 (from VL059), S 5.93 | N 9.27, S 8.62, W 9.60 | E faces the VIN trace at 5.13 |
| C22.2 | N 5.51, S 5.84 | N 9.15, S 9.52 | VU065 at its E end joins solid E |
| C9.2 | N 6.11, W 6.42 | N 9.04, W 9.43 | VU073 in the land joins solid E |
| C10.2 | S 5.90, W 5.93 | E 9.31, S 9.40, W 9.00 | VL007 in the land joins solid E; N none |
| FB2.2 | N 5.81, E 5.48, S 6.19 | N 9.18, E 8.96, S 8.94 | W faces FB2.1 |
| C13.1 | S 6.16 | S 8.75 / 8.87 | **one spoke** (N faces C13.2, E C4.1) |
| C4.1 | S 5.74 | S 9.25 | **one spoke** (E faces USB0_DM at 3.94) |
| U7.3 | E 5.91 | E 5.61 (?) | **one spoke**, odd small gap (y 737.4) |
| U3.8 | joined at its top (not measured) | | |
| J1.6, J1.8 | solid (no relief) | | |
| U2.A1-A5 | one neck each to the W (ball reliefs ~ dark ring) | | not measured |

**Relief gap: n 31, mean 8.94, sd 0.34, range 8.34-9.60. Spoke width: n 24, mean 6.04, sd 0.28, range 5.48-6.80.**
Directions 0 / 90 deg only (no 45-deg spokes found); count 1-3 per pad, a spoke is missing wherever it would run into
another relief / other-net clearance. Relief gap (8.9) = via clearance (8.8), not the land clearance (7.7).

**GND vias in pours** (8 radial `edges` 5.5-22 per via):
- **solid** (copper right up to the ring on the pour side): VU001, VU010, VU019, VU030, VU039 (W side; E faces the caps'
  reliefs), VU057, VU058, VU074, VL009, VL015, VL018, VL026, VL030, VL039, VL042, VL043, VL052, VL061, VL066, VL067, VL071.
- **inside GND lands, joined solid on one side only**: VU065 (C22.2, E), VU073 (C9.2, E; gaps 3.6 / 4.3 NE / SE to the
  right strip), VL007 (C10.2, E).
- **spokes**: VL059 (149.5, 662.7): 4 at 0 / 90 deg (N = R24.1 link 10.2, S = C1.2's N spoke 6.96, E finger, W column);
  diagonals dark.
- not in a pour on F.Cu: VL003 (dogbones A3 / B3 only), VU046 (dogbones J6 / K6 only; N side faces the J7-K7 link), VU003 /
  VU038 (GND, isolated in dark), VL012 (TFE041 stub), VL041 (in U3.5), VL057 (g05 area).

### F4. Edge pull-back (pour edge -> outline in `outline.yaml`)

`edgeline ... --rising down` with profiles pointing outward (fit line); arcs: radial `edges` about the outline arc centre.

| side | spots | pour edge (fit) | pull-back | note |
|---|---|---|---|---|
| top (y 0) | x 140-240 / 260-360 / 380-480 / 490-560 | y 11.06 / 11.10 / 11.02 / 10.68 | **10.96** (sd 0.19) | 490-560 tilts 10.78 -> 10.47 |
| left (x 0) | y 130-250 / 300-450 / 500-680 | x 10.28 / 9.89 / 9.90 | **10.02** (0.22) | |
| right (x 638.5) | y 100-250 / 300-450 / 500-690 | x 627.79 / 627.76 / 627.99 | **10.65** (0.13) | |
| chamfer (x+y 104.18) | 17 pts (30,91)-(90,31), dir -45.04 | x+y 123.67 | **13.78** | |
| blend left->chamfer (20, 112.5) r 20 | 7 rays 182-224 deg | r 6.17-7.98 | 12.0-13.8 (13.2) | |
| blend chamfer->top (121.6, 42) r 42 | 6 rays 228-268 deg | r 28.4-31.5 | 10.5-13.6 (11.8) | |
| top-right arc (566.5, 72) r 72 | 9 rays 275-355 deg | r 59.5-61.4 (mean 60.1) | 10.6-12.5 (**11.9**) | 12.5 at mid-arc, 10.6-11.3 at the ends |
| bottom-left arc (68.6, 692) r 68.6 | 9 rays 95-175 | r 54.2-58.3 | 10.3-14.4 (12.2) | outline arc +-6 (estimate) |
| bottom-right arc (574.8, 695.9) r 63.7 | 9 rays 5-85 | r 50.0-53.5 | 10.2-13.7 (12.6) | outline arc +-6 |
| flat left / right (y 760.6 / 759.6) | x 64-80 / 558-576 | y 751.0 / 750.7 | 9.6 / 8.9 | short, on the arc run-out (tilt 5-6 deg) |
| notch inner arcs (77.8, 779.6) r 19 / (561, 776.1) r 16.5 | 9 rays each | r 27.5-29.6 / 24.4-28.8 | 8.5-10.6 (9.2) / 7.9-12.3 (9.4) | not concentric (r_pour - r_outline varies) |
| notch side left (x 96.8) | y 788-815 | x 108.60 | **11.80** | |
| notch side right (x 544.5) | y 785-815 | x 530.22 | **14.28** | |
| notch outer corners r 9.9 / 8 | crop | sharp pour corner | - | outline r < pull-back |
| step left (y 833.3) / right (y 832.7) | x 110-142 / 498-530 | y 820.31 / 820.35 | **13.0 / 12.35** | |
| shoulders (130.7, 858.8) r 25.5 / (508.2, 855.7) r 23 | 9 rays each | r 34.7-44.6 / 34.2-42.3 | 9-19 | **not concentric**: the pour corner is its own fillet, `circle` from inside the gap: r **16.16** c (148.78, 836.52) / r **13.86** c (488.82, 834.44), tangent to the step and tongue lines |
| tongue left (x 156.2) | y 842-867 | x 165.35 | **9.15** | pour only y ~838-873 (end pad S4 below) |
| tongue right (x 485.2) | y 845-935 | x 474.2 (845-869), 471.0-472.4 (887-905), 476.4 (911-935) | **11.05** / 13-14 / 8.8 | a 3-mil dent at y 887-905 where the outline note suspects one |

Means: top / left / right 10.54 (the long routed edges); all straight sides (top, left, right, chamfer, notch sides,
steps, tongue sides) 11.70. Sides that differ from ~10.5 by more than the ~1 mil photo distortion: chamfer (+3.2),
notch right (+3.7), notch left (+1.3), steps (+1.8 / +2.5), tongue left (-1.4), the bottom flats (-1 / -1.6); these
are the same on B.Cu (B4), so they are not photo noise: either the original's pour outline was drawn with its own
offsets, or the measured outline is off there (the chamfer and notch sides carry +-1-1.5 of outline uncertainty).

### F5. Narrowest pour copper

| piece | x | y | command | width | gaps (each side) | type |
|---|---|---|---|---|---|---|
| TFE041 neck between G4 / H4 | 388 | 310.3 | cut 0 / --dark | 2.71 | 6.15 / 5.57 (to the balls) | **track-like** |
| TFE041 neck between G3 / H3 | 388 | 341.8 | cut 0 | 2.72 | 5.70 / 5.59 | track-like |
| TFE042 neck between H3 / H2 | 404 | 357.4 | cut 90 | 3.02 | 5.70 / 6.04 | track-like |
| diamonds (4) | (388, 294.5 / 326 / 357.5), (419.5, 357.5) | | F1b | up to 16.5-17.4 | 7.24-8.46 | pour fill |
| diagonal neck to the top-right | 572.2 | 128.1 | cut 20.6 deg | 3.05 | 5.95 / 6.09 (VU012 / VU017 rings) | track-like |
| right-edge strip | 623-628 | 165 / 173.6 / 180 / 195 / 210 / 212.3 | cut 0 | 4.77 / 5.12 / 4.50 / 16.9 / 4.56 / 4.04 | at VU029 **4.03**, VU037 **6.59**; right side = pull-back | via gap far below 8.8 |
| line above VU055 | 518 | 243.5 | cut 90 | 3.01 | 5.32 (g32 trace) / 6.49-7.00 (VU055 ring) | track-like |
| strip between the C9 / C10 islands | 552 / 540 | 356.4 | cut 90 | 2.84 / 2.71 | 7.44 / 7.59 (C9.1 / C10.1) | **pour fill** |
| strip x ~570.6 (C9.1 / C9.2) | 570.6 | 333 | cut 0 | 3.15 | 7.91 (C9.1) / 8.10 (C9.2 relief) | pour fill |
| strip x ~570 (C10.1 / C10.2) | 570.2 | 384 | cut 0 | 2.85 | 8.09 / 9.83 | pour fill |
| strip x ~82 (caps column) | 80.1-84.7 | 116 / 140 / 158 / 190 / 215 | cut 0 / edges | 2.80 / 4.09 / ~3.1 / 3.19 / 4.56 | 7.3-7.7 to the VDD lands, 8.4-9.1 to the GND reliefs | pour fill |
| strip between the L2 rows | 395 | 493.6 | cut 90 | 6.09 | ~8.0 / ~7.7 (to the land edges) | pour fill |
| J1.3-J1.4 strip | x ~566.9 | 474.7 | radial edges | 2.80 | 5.51 / 5.52 | track-like |
| J1.3-J1.5 strip | 542.4 | y ~499.6 | radial edges | 3.81 | 5.46 / 4.72 | track-like |
| strip W of J1.2 | x ~567.5 | 424.6 | radial edges | 3.28 | 5.71 / 5.0 | track-like |

Two kinds: **pour fill** (gaps = the normal 7.4-8.1 to lands, 8.1-9.8 to own-net reliefs) down to **2.71** wide, and
**track-like strips** 2.7-3.8 wide whose gaps are only 4.7-6.2 on both sides (the thin-trace class with the original's
track clearance): no zone rule that reproduces the 7.7 / 8.8 elsewhere can make them (see F8).

### F6. Free edges

None found on F.Cu apart from board-edge geometry: the shoulder fillets (r 16.2 / 13.9, F4) and the sharp pour corners at
the notches' convex corners. Every other pour edge I looked at follows a clearance (lands, scallops round anti-pads,
parallel to traces) or a GND relief (the left column's straight edge x ~43.3 is the caps' 8.4-9.8 relief, not free).

### F7. Fill style, islands, stains

- Fill **solid** (no hatching) everywhere.
- **Floating island**: x **223.3-257.9** (edges at y 830), y **~772-883.0** (top 774.0 at x 228, 791.0 at x 240, 797.6 at x
  252 = parallel to the VBUS diagonal / round VL078's anti-pad; bottom 882.4-883.0); no pad, via or track. The area x 280-358
  below VL076 / VL077 (y 785-883) is **not** an island: it joins g01 round VL076's right side (crop `F_u7s.png`). No other
  island found in the crops I looked at (I did not scan every square mil).
- Stains / scratches: grinding scratches everywhere (straight, random angles); false specks at C8.2's left (0.06 plateau),
  S3's top (877.4-880.0: reading 6.80 dropped), L8.2's left side (`rect` spread 14). The photo's black cut-out lies inside
  the outline at the top-right corner (crop `F_tr.png`): the pour arc is still fully visible.

---------------------------------------------------------------------------------------------------------------------

## B.Cu

### B1. Clearance pour -> other-net copper

(a) Lands:

| x | y | command | raw | note |
|---|---|---|---|---|
| 70.4-78.4 | 240 | edges 60->85 | 8.03 | R26.1 (VSSA) left |
| 24.9-32.1 | 325 | edges 15->38 | 7.18 | R7.1 (+2V8) left |
| 52 | 263.1-270.5 | edges 255->276 | 7.46 | R25.1 (VDD) top |
| 77.8-86.1 | 425 | edges 70->92 | 8.30 | C5.1 (+2V8) left |
| 68.9-76.0 | 535 | edges 60->82 | 7.07 | R19.1 (VDD) left (specks to 77.9) |
| 160.5-167.5 | 603 | edges 155->175 | 6.96 | R1.2 (BUCK_MODE) right |
| 422 | 504.0-512.3 | edges 520->498 | 8.24 | R4.1 (J3_18) bottom |
| 295.9 / 327.4 | 556.2-564.4 | edges 545->568 | 8.17 / 7.96 | J3.16 / J3.12 top |
| 469.0-476.9 | 680 | edges 460->481 | 7.89 | C2.2 (+2V8) left (from a 5.7-wide strip) |
| 599.2-607.0 | 718 | edges 615->594 | 7.77 | C14.1 (VIN_LDO) right |
| 230 / 264.1 / 299.7 | 61.9-71.1 | edges 50->76 | 8.26 / 8.74 / 7.97 | C24.2 / R9.1 / R9.2 top, under the top band |

**Lands: n 14, mean 7.86, sd 0.52, range 6.96-8.74.** Doubtful (not in the stats): C23.1 left 8.8 (speck at 70.04), C2.2
top 9.66 (from a 3.4 strip), R4.2 bottom 6.53 and U1.1 top 5.52 (both from thin strips, B5), C3.2 top 7.58 (trace end?).

(b) No BGA on B.Cu (U6's WLCSP lands not adjacent to the pour; not measured).

(c) Tracks:

| x | y | command | raw | note |
|---|---|---|---|---|
| 138.6-146.1 / 138.3-146.0 | 220 / 180 | edges 125->152 | 7.50 / 7.73 | TBN009 (TMS_SWDIO) W side |
| 193.1-201.0 / 193.2-201.1 | 520 / 580 | edges 180->205 | 7.95 / 7.87 | g44 (J3_21) x ~202.8 W side |
| 580 | 526.3-534.1 | edges 535->500 | 7.79 | TBM008 / TBM009 below |
| 443.4-451.1 | 560 / 580 / 600 | edges 455->432 | 7.73 / 7.73 / 7.75 | TBM019 (J3_9) E side |
| 347.6 / 421.2 / 456.8 / 490.9 | 54.0-61.7 | edges 50->76 | 6.76 / 7.51 / 7.51 / 7.35 | g06 (J3_8) trace y ~63 under the top band |
| 185 | 340.4 | cut --dark 135 | 7.66 / 7.42 | the TBW032 band's gaps to g22 / g23 |
| 356.1-363.8 / 373.5-381.2 | 850 | edges | 7.70 / 7.71 | A9 feed (VBUS) W / E |
| 257.8-265.0 / 432.3-440.2 / 197.5-205.2 | 850 | edges | 7.22 / 7.88 / 7.74 | A4 W, A12 E, A1 W |

**Tracks: n 19, mean 7.61, sd 0.28, range 6.76-7.95.**

(d) Via rings:

| via (net) | command | raw gap | anti-pad r (ring r) |
|---|---|---|---|
| VU011 (VDD) / VU020 / VU044 / VL024 | circle rmax 26 | 9.34 / 8.96 / 8.62 / 9.00 | 16.93 (7.59) / 16.75 (7.79) / 16.56 (7.94) / 16.93 (7.93) |
| VL037 (J3_12) / VL044 (VBUS) | circle | 9.10 / 9.10 | 16.98 (7.88) / 17.02 (7.92) |
| VU031 S, VU011 W, VL028 W, VL037 N | edges | 8.74 / 9.06 / 8.07 / 8.53 | |
| VL072 (VIN) E / VL073 (VBUS) W | cut --dark 0 at (189, 722) (the trunk) | 8.64 / 8.91 | |

**Via rings: n 12, mean 8.84, sd 0.34, range 8.07-9.34; anti-pad r 16.86 (n 6, sd 0.17) = d 33.7** (same as F.Cu).
Exceptions (B5 / B8): VL028 S 5.8 (TBW031), VL068 4.9 (TBW033), VL073 / VL075 5.4 / 5.45 (TBW034), VL034 / VL033 5.3 / 6.65
(TBM021).

(e) P1 (row A; pour or island bottom y 882.4-882.9, end-pad pours y 870.8-870.9):

| finger (x) | raw | | finger (x) | raw |
|---|---|---|---|---|
| A11 (408.24) | 7.93 | | A2 (230.96, under the island) | 7.53 |
| A10 (388.54) | 7.90 | | S1 top (183.5) | 8.31 |
| A3 (250.66, under the island) | 7.53 | | S2 top (455.7) | 7.60 |

**Fingers + end pads: n 6, mean 7.80, sd 0.31.** (A5 at x 290 has its CC trace above: no pour.) J1 is on F.Cu only.

**One value per type?** Lands 7.86, tracks 7.61, fingers 7.80: one clearance ~7.7 fits; via rings ~8.8.

### B2. Cut-out shape at land corners

Diagonal `edges` as on F.Cu; distance from the drawn corner -> pour: R4.1 bottom-left 6.83, R7.1 bottom-left 6.96, R26.1
top-left 7.12, R19.1 top-left 7.41 (all ~ the side clearance -> **round, r ~ clearance**), C14.1 top-right 9.73 (squarer).
Land corners inset 0.5-1.3 on the diagonal (r ~1-3).

### B3. Thermal reliefs and joins

| pad | spokes (width) | relief gap per side | note |
|---|---|---|---|
| C24.1 | N 5.78, E 5.84, S 6.03, W 7.42 | N 9.42, E 8.60, W 8.43 | **4 spokes** (W wider) |
| R26.2 | N 5.81, W 5.43 | N 9.26, E 8.96, W 9.01 | E none, S faces R26.1 |
| C5.2 | N 6.21, E 6.77, S 5.83 | N 9.41, E 8.74, S 8.47 | W faces C5.1 |
| C19.1 | N 6.27, W 5.74 | N 8.45, W 9.12, E 9.76, S 10.25 | **an object ~4.4 wide at its SE corner (292, 442)**: a 45-deg spoke? doubtful |
| R1.1 | E 5.68, W 6.01, S link 10.6 (TBW041, VL059) | E 9.39, W 9.11 | N faces R1.2 |
| U4.6 | W 6.44, S 6.45, N link 7.55 (TBW040, U4.7) | W 8.73, S 7.23 | E faces U4.5 |
| C14.2 | N 6.03, E 6.34, S 5.85, W join 11.7 (U1.2 / VL066) | N 9.11, E 8.97, S 9.09 | |
| C2.1 | N 6.15, E 7.21, S 5.93, W 5.90 | N 7.75, E 9.26, S 9.03, W 8.44 | 4 spokes; E (toward VL071) wider |
| R22.1 | E 6.16, S 5.85, W 5.83 | E 9.20, S 8.92, W 9.35 | N faces R22.2 |

**Relief gap: n 23, mean 8.98, sd 0.33, range 8.43-9.42. Spokes: n 23, mean 6.01, sd 0.30, range 5.43-6.77** (outliers C24.1
W 7.42, C2.1 E 7.21). Directions 0 / 90 deg; 2-4 spokes.

**GND vias in pours** (8 radial `edges` each):
- **solid**: VU001, VU010, VU019, VU030, VU039, VU038 (E side), VU057, VU058, VU065, VU067, VU073, VU074, VL005, VL007,
  VL009, VL012, VL015, VL018, VL026, VL030, VL039, VL042, VL052, VL061, VL066, VL067; islands g20 / g21: VU015, VU027, VU045,
  VU046.
- **spokes / partial**: VL059 (E, W solid + N = R1.1 link; S gap 7.4 to the copper below; diagonals dark), VL071 (joined
  W / SW toward C2.1, 6.8 gap E), VL041 (joined W only; 4.7-11 gaps elsewhere), VU061 (joined W / NW: the neck; gaps 5-11
  elsewhere).
- not a pour join: VL003 (only the TBW032 band reaches it; 5.1-6.9 gaps to the VDDA / VSSA traces), VL057 (only its wide
  diagonal link to J3.17; 9-10 gaps to the traces round it).

### B4. Edge pull-back

| side | pour edge (fit) | pull-back | note |
|---|---|---|---|
| top (x 140-560, 4 segments) | y 11.20 / 11.07 / 10.84 / 10.71 | **10.96** (sd 0.22) | |
| left (y 130-680, 3 segments) | x 10.20 / 10.12 / 10.00 | **10.11** (0.10) | |
| right (y 100-690, 3 segments) | x 628.89 / 629.13 / 629.26 | **9.41** (0.19) | F.Cu 10.65: the layers differ by 1.24 here (B.Cu's registration is extrapolated beyond the last via at x ~614) |
| chamfer | x+y 123.77, dir -44.76 | **13.85** | |
| blend chamfer->top r 42 | r 28.4-31.2 | 10.8-13.6 (12.3) | blend left->chamfer: photo cut-out in the way, not measured |
| top-right arc r 72 | r 60.0-61.1 | 10.9-12.0 (**11.4**) | |
| bottom-left / bottom-right arcs | r 56.7-58.6 / 50.1-53.8 | 10.0-11.9 (11.2) / 9.9-13.6 (12.3) | outline arcs +-6 |
| flat left / right | y 751.19 / 751.21 | 9.4 / 8.4 | arc run-out |
| notch inner arcs r 19 / 16.5 | r 27.5-29.8 / 24.4-28.6 | 8.5-10.8 (9.2) / 7.9-12.1 (9.3) | |
| notch side left / right | x 108.33 / 530.41 | **11.53 / 14.09** | |
| step left / right | y 820.48 / 820.62 | **12.82 / 12.08** | |
| shoulder fillets | `circle`: r **15.45** c (148.86, 835.65) / r **14.03** c (488.67, 834.50) | | as F.Cu |
| tongue left | x 164.85 (y 842-867) | **8.65** | |
| tongue right | x 473.65 (845-869), 471.0-472.3 (887-905), 475.9-476.0 (917-935) | **11.55** / 12.9-14.2 / 9.2-9.3 | the same dent as F.Cu |

Means: top / left / right 10.16; all straight sides 11.51. Same pattern as F.Cu (chamfer, notch right, steps larger; tongue
left smaller), so F.Cu and B.Cu agree side by side within ~0.5 except the right edge (1.24).

### B5. Narrowest pour copper (step-5 strips and others; `cut` 0 / 90 / 135 for width, `cut --dark` for both gaps)

| piece | at | width | gaps (each side, to) | type |
|---|---|---|---|---|
| TBW031 | (116, 507.4) | 3.81 | 5.80 (VL028 ring) / 7.07 (g37) | track-like |
| TBW032 | (185, 340.4) cut 135 | 6.73 | 7.66 / 7.42 (g22 / g23 traces) | **pour fill** |
| TBW033 | (170.6, 692) | 4.01 | 6.13 / 4.92 (VL068 ring) | track-like |
| TBW034 | (210, 738.2) | 3.44 | 5.40 (VL073 ring) / 5.45 (VL075 ring) | track-like |
| TBW035 | (50-60, 300.2) | 3.55 | 4.98 (R25.1) / - (joins TBW037) | track-like |
| TBW036 | (75.6, 282) | 3.01 | 5.49 (R25.1) / 6.33 (R25.2) | track-like |
| TBW037 | (59.5, 318) | 3.35 | 5.66 (R7.1) / 5.85 (R7.2) | track-like |
| TBW038 | (66.1, 635) | 3.31 | 4.68 (U4.1) / 3.98 (U4.2) | track-like |
| TBW039 | (91.6, 635) | 3.82 | 4.03 (U4.2) / 5.22 (U4.3) | track-like |
| trunk x 184-194 | (189, 722) | 7.79 | 8.64 (VL072) / 8.91 (VL073) | **pour fill** (= 25.4 between the rings - 2 x 8.8) |
| neck to VU061 | (339.8, 255) | 2.97 | 10.61 / 11.61 (free); 7.26 / 6.98 at y 265 | free strip |
| top-band finger x 247 | (247.1, 82) | 3.29 | 5.63 (C24.2) / 5.28 (R9.1) | track-like (dead end?) |
| top-band finger x 282 | (281.8, 82) | 3.17 | 5.88 (R9.1) / 6.42 (R9.2) | track-like |
| finger under R7.2 | (90, 339.9) | 5.48 | ~6.6 (R7.2) / 8.41 (the y ~352 trace) | pour |
| TBM021 (g02 link) | (323-345, 500.5-504.5) | ~4.0 | 5.1-5.4 (g53 above) / 5.30 (VL034) / 6.65 (VL033), free between them | track-like |
| strip on U1.1's top | (525.4, 655.5-659.2) | 3.69 | 4.38 above / 5.52 (U1.1) | track-like |
| strip on C2.2's top / left | (482, 655.7-659.1) / (463.3-469.0, 680) | 3.41 / 5.74 | 9.66 / 7.89 (C2.2) | pour |
| strip under R4.2 | (468, 510.8-513.9) | 3.10 | 6.53 (R4.2) | ? |
| strip N of VL037 | (477.8, 508.5-511.1) | 2.59 | 8.53 (VL037 ring) | pour fill |

Pour fill reaches down to **2.6** (VL037 N); the step-5 GND strips TBW031 / TBW033-TBW039 and the top-band fingers are
**track-like**: 3.0-4.0 wide with 4.0-6.3 gaps (4.0 / 4.7 at U4's lands), far below the 7.6-7.9 / 8.8 of the pour edges.

### B6. Free edges

- The neck to VU061 (x ~339.8, y ~245-260): nothing within 10.6 / 11.6 on either side: a free 3-wide strip.
- TBM021's lower edge between VL033 and VL034 (x ~330-337, y ~504.5): nothing below within 15.
- The shoulder fillets (B4). No other free edge found.

### B7. Fill, islands, stains

- Fill **solid**.
- **Floating islands**: (1) x **222.7-257.4** (y 830), y **770.7** (at x 228; 791.2 at x 240, 798.7 at x 252) - **883.0**;
  (2) x **333.0-356.3**, y **~791-882.2** (top 792.5 / 792.2 / 791.0 at x 337 / 345 / 353, below VL076 / VL077's
  anti-pads). Both closed on every side; no pad, via or track. No other island found in my crops.
- Stains / scratches: false specks at R19.1's left (76.7-77.9), C23.1's left (70.04: a 5.1 vs 8.8 reading), VU031's E side
  (a 2.2-wide light speck at x 136-138); the background beyond the edges is grainy (the edge fits used `--rising down`
  from the pour so it was not picked up).

---------------------------------------------------------------------------------------------------------------------

## Proposed rule values (raw = design on both layers)

| rule | F.Cu | B.Cu | proposal (shared) |
|---|---|---|---|
| pour -> other-net lands | 7.68 (sd 0.45, n 30) | 7.86 (0.52, n 14) | **7.7** |
| pour -> BGA balls | 7.70 (0.25, n 14) | - | 7.7 (same as lands) |
| pour -> tracks | 7.84 (0.34, n 16) | 7.61 (0.28, n 19) | **7.7** |
| pour -> fingers / end pads / J1 | 7.74 (n 11) / J1 8.00 (n 9) | 7.80 (n 6) | 7.7 (J1 a little wider, 8.0) |
| pour -> other-net via rings | 8.81 (0.21, n 23); anti-pad d 33.7 | 8.84 (0.34, n 12); d 33.7 | **8.8** (a via-specific zone clearance) |
| relief gap, pads | 8.94 (0.34, n 31) | 8.98 (0.33, n 23) | **9.0** |
| spoke width, pads (mid-gap) | 6.04 (0.28, n 24) | 6.01 (0.30, n 23) | **6.0** |
| spoke directions | 0 / 90 deg, 1-3 per pad | 0 / 90 deg, 2-4 per pad | 0 / 90; missing where blocked (lists F3 / B3) |
| GND vias in pours | solid (VL059: 4 spokes ~ pads' gap) | solid (VL059: 3 spokes) | **solid** |
| edge pull-back, top / left / right | 10.96 / 10.02 / 10.65 | 10.96 / 10.11 / 9.41 | **10.5** (mean of the long edges, both layers 10.35) |
| edge pull-back, all straight sides | 11.70 | 11.51 | 11.6 if one value for every side |
| corner arcs | TR r 60.1 (pb 11.9) | TR r 60.6 (pb 11.4) | about the outline centres; shoulders: own fillets r 13.9-16.2 |
| min width (pour fill) | 2.71 (C9 / C10 strip) | 2.6 (VL037 N) | **2.5** |
| cut-out corners | large lands ~square (r ~1-3), 0402 round | mostly round | KiCad's round corners (r = clearance) |

F.Cu and B.Cu can share every value (differences 0.03-0.25 in the means, below one reading's noise), except the right-edge
pull-back (1.24 apart) if per-layer edges were wanted.

## 8. Where one rule per layer will not reproduce the photo (> ~1 mil)

1. **Track-like GND strips** (2.7-4.0 wide, 4.0-6.3 gaps on both sides): the rules above (7.7 / 8.8) drop them all.
   F.Cu: TFE041 / TFE042 necks between balls (388, 310.3) / (388, 341.8) / (404, 357.4) (the diamonds then lose their only
   join); the **diagonal neck (572, 128)** (5.95 / 6.09 to VU012 / VU017); the **right-edge strip** at VU029 (4.03) and
   VU037 (6.59) - these two are the F.Cu top-right corner's only joins to the right-hand part of g01 (README step 4b), so
   with the via rule **g01's right part would separate** from the left part on F.Cu; the line above VU055 (518, 243.5)
   (not needed for a join); the J1 strips between J1.3 / J1.4, J1.3 / J1.5 and W of J1.2 (check whether a join depends on
   them). B.Cu: TBW031, TBW033, TBW034, TBW035, TBW036, TBW037, TBW038, TBW039, TBM021, the top-band fingers x 247 / 282,
   the strip on U1.1's top (525.4, 657). They read as thin traces with the original's track clearance (~5-6), not as pour
   fill; KiCad reproduces them only as tracks (or zones with a local clearance ~4-5). **Pour fill that the rules do
   reproduce**: TBW032 (7.4-7.7 gaps), the trunk x 184-194 (8.6 / 8.9), the C9 / C10 / caps / L2 strips on F.Cu (7.4-8.1).
2. **Vias at the F.Cu right edge**: VU029 4.03 and VU037 6.59 from the strip (rule 8.8): see 1.
3. **Lands off the mean by > 1**: F.Cu C8.2 bottom 6.68 (101, 137), R24.2 right 6.81 (164.5, 610) vs its top 8.4-8.9, U7.5
   right 8.48 (329, 702.4); B.Cu R1.2 right 6.96 (164, 603), R19.1 left 7.07, R9.1 top 8.74 (264.1, 66). Most other spots
   lie within +-0.5 of 7.7.
4. **Large-land cut-out corners** are near-square in the original (diagonal 9.3-10.4 from the sharp corner; KiCad round
   ~7.7): KiCad's fill puts copper ~2 closer at those corners (L8.2, L8.1, FB1.2, FB2.1, FB4.1, X1.3, U7.4, C10.1, B.Cu
   C14.1).
5. **Pull-back sides**: chamfer 13.8 (both layers) vs ~10.5; notch sides 11.5-11.8 (left) / 14.1-14.3 (right); steps
   12.1-13.0; tongue left 8.7-9.2; tongue right 11.1-11.6 with a 13-14 dent at y 887-905 and 8.8-9.3 below y 911; bottom
   flats 8.4-9.6; corner arcs not concentric (TR 10.6-12.5, BL / BR 10-14.4); shoulder pour corners are fillets r 13.9-16.2
   of their own (not r 25.5 / 23 + pull-back). One value per class (10.5) moves these edges by up to 3.8.
6. **Odd reliefs**: U7.3 E gap 5.61 (322, 737.4); C19.1 (B.Cu) E / S 9.8 / 10.3 and an object at its SE corner (292, 442);
   C2.1 N 7.75, U4.6 S 7.23 (B.Cu); FB6.1 (F.Cu) spokes W 7.53 / S 4.65; C21.2 E 8.98 (F.Cu). VU073 (F.Cu, inside C9.2): 3.6 /
   4.3 gaps NE / SE to the right strip.

## Doubtful spots

- (292, 442) B.Cu: object ~4.4 wide at C19.1's SE corner (45-deg spoke or something else) - look at it before drafting.
- (99.3, 485.5) F.Cu: FB6.1's S "spoke" 4.65 - may be a scratch-cut spoke.
- (133.9, 287.4) F.Cu: C21.2's E plateau 8.98 - spoke plus flare or two spokes.
- (322, 737.4) F.Cu: U7.3's E gap 5.61 against the usual 8.9 (relief corner?).
- Right edge 1.24 F.Cu vs B.Cu: registration extrapolation (B.Cu) or real; the outline is one line.
- (455.7, 877-880) F.Cu S3 top: specks; (70.04, 570) B.Cu C23.1's left: speck - readings dropped.
- My crops did not cover every square mil: further floating islands are possible but none seen.
