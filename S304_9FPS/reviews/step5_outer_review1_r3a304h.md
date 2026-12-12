# S304_half -- step 5 outer-layer tracks (F.Cu, B.Cu): review 1 by r3a304h (2026-12-02)

Independent reviewer of the frozen build `s3a` (photos and drawing only; no decision-file notes, no other reviews read
except the numbers of the ws2 width survey). Units mil, board coordinates (x right, y down, top view).

Reading rules used (DRAFTING.md "Width classes, sensor boards", S304_half): B.Cu (sanded) design = raw + 0.1, measured
with `measure.py cut B.Cu` (local Otsu); F.Cu through the blue mask: the edge = the midpoint of the two highlight lines at
each copper edge (the surveyor's pair mode of `work/sensors/g3w/ws2/pw.py`, gray, peaks >= 150 or 120), design = raw - 0.2;
bare cream (bond lands, the die window) `measure.py cut F.Cu`, offset 0. Classes thin 3 / mid 7 / wide 9, CAM_VCC2 own
4.72. Offsets below are the photo centreline minus the drawn centreline, perpendicular to the track.

## Summary

| class | F.Cu | B.Cu |
|---|---|---|
| wrong | 0 | 10 (W1-W10: 1 path, 1 link class / shape, 8 corners) |
| doubtful | 1 (V054's bend, by eye) | 1 (V008 -> X1.3 under the residue) |
| ok | 22 tracks | 65 tracks, the 5 DRC items explained |

- Most important: **W1** the MCLK trace into P3.8 is not a straight diagonal on the photo (vertical piece on x 558.6, up to
  ~4 off); **W2** U4.5 -> C13.1 is a slanted bar of mid width (6.9-7.3 raw across it), drawn as a vertical wide track;
  **W3-W10** eight corners where the photo's 45-degree chamfer is larger than the drawn one (or the drawn corner is
  sharp): 1.4-5.3 off at the chamfer.
- **DRC**: only DATA3 vs L3.4 / L3.5 is the original's tight gap (photo 3.7-4.5 raw). The other four are land-shape
  questions, **including DATA4 vs L3.6 and ARESET_N vs L1.7** (the drafter called those the original's): along the corner
  bisector the photo gap is 7.5-8.0 raw at all four; the tracks themselves are on the photo centrelines.
- No missing and no extra trace on either layer; trackcheck: no loose copper, the one EXTRA JOIN is the intended supposed
  copper.

## Wrong findings (B.Cu)

**W1 -- B.Cu MCLK, the diagonal into P3.8 (548.25, 253.85) -> (570.72, 276.32).** The photo trace runs 45 degrees down to
about (558.6, 264.2), then **vertical on x 558.6** down to y ~270.5, then 45 degrees again into the land row y 276.32 at
x ~564.4 (crop `z_mclk_p38.png`: the drawn diagonal crosses bare laminate at (560-568, 265-273)). Cuts (`measure.py cut
B.Cu`, len 5-6): horizontal at y 264 / 266 / 267 / 268 / 269 / 270 -> x 557.96 / 558.54 / 558.61 / 558.62 / 558.69 / 558.99;
135-degree cuts at (560.5, 272.5), (561.2, 273.2), (562, 274) -> x - y 288.01 / 288.17 / 288.16 (w 2.6-3.1); the first
diagonal x - y 294.57 / 294.66 at y 260 / 262 (drawn 294.40); vertical cuts at x 565 / 567 / 569 -> y 276.16 / 276.49 /
276.31. The drawn diagonal is up to ~4 off (the first pass: +1.29 / +1.66 at 0.5 / 0.8 of the segment, w 0.7 at 0.8 = on
the laminate edge). **Change:** replace the corner (570.72, 276.32) of the MCLK track by three corners: path
(548.25, 253.85) -> **(558.6, 264.2) -> (558.6, 270.5) -> (564.42, 276.32)** -> (590.586, 276.32) [P3.8]; w 3. Clearance:
V020's ring 5.3, the SCLK trace 5.1 (both the photo's).

**W2 -- B.Cu U3_VCC link U4.5 -> C13.1, drawn vertical x 414.6, (414.6, 570) -> (414.6, 592), w 9.** The photo link is a
straight **slanted bar** between the two offset lands (crop `z_u45_c131.png`), its axis ~50 degrees from the x axis;
horizontal cuts at y 577 / 579 / 581 / 583 / 585 give centres x 411.6 / 412.2 / 413.8 / 415.6 / 417.1 (x - y -165.4 ..
-167.9) and horizontal widths 9.1-9.8 (the slanted section); **across the bar** (cuts at -30 / -34.6 / -40 / -45 deg) it
reads **6.9-8.0 raw, narrowest 6.89-7.14** -> design 7.0-7.2 = **mid**. The drawn vertical track is 2.5 off at the bar's
ends and one class too wide. **Change:** the track becomes **w 7, path (403.09, 570.19) -> (424.59, 591.69)** (exact 45 deg,
on x - y = -167.1, the bar's measured axis within +-0.8 over y 579-585; both ends are the axis points nearest the land
centres, inside U4.5 / C13.1). (If the orchestrator prefers, the bar is the kind of odd link that could be an area; as a
track it is mid by its narrowest reading.)

**W3 -- B.Cu U3_CS_N, the corner below U3.1: chamfer (239.196, 510.9) -> (243.196, 514.9).** The photo bends much
earlier: a 45-degree run from ~(239.2, 503.5) to ~(250.6, 514.9) (crop `z_csn_corner.png`; the drawn chamfer lies on the
dark gap). 135-degree cuts at (243, 509), (244.5, 510.5), (246, 512): x - y -264.30 / -264.21 / -264.31, w 2.95-3.05
(drawn chamfer x - y -271.70: **5.25 off**). **Change:** corners (239.196, 510.9) and (243.196, 514.9) -> **(239.196,
503.47) and (250.63, 514.9)**.

**W4 -- B.Cu U3_VCC (R2.8's mid chain), the bottom-left corner: chamfer (65.51, 494.59) -> (74.51, 503.59).** 135-degree
cuts at (70, 493), (72, 495), (74, 497), (76, 499): x - y -424.31 / -424.23 / -424.25 / -424.48, w 6.7-7.3 (drawn -429.08:
**3.4 off**; crop `z_r28_corner.png`). **Change:** corners -> **(65.51, 489.81) and (79.29, 503.59)**.

**W5 -- B.Cu nSS, the sharp corner (429.95, 439.7)** (the y 439.7 run turning down on x 429.95 towards U4.2). The photo
has a 45-degree chamfer (crop `z_c_066.png`): 135-degree cuts at (426.5, 441.3), (427.3, 442.1), (428.1, 442.9) -> offsets
+0.02 / -0.01 / -0.09, w 2.96-3.22, i.e. x - y = -14.8; the runs check (y 439.7: offsets -0.01 / +0.14; x 429.95: x
429.82-429.85). The drawn sharp corner is **3.6 off** the chamfer. **Change:** replace (429.95, 439.7) by **(424.9, 439.7)
-> (429.95, 444.75)**.

**W6 -- B.Cu CAM_VCC2 (w 4.72), the sharp corner under V050 (251.42, 440.89).** The photo trace leaves V050 downwards and
turns left through a 45-degree bend (crop `z_c_050_12.png`; the drawn corner's lower right lies on the laminate). 45-degree
cuts at (248, 439.5), (249, 438.5), (250, 437.5): x + y 687.26 / 687.54 / 687.12, w 4.5-5.3; the y 440.89 run checks
(offsets -0.05 / -0.20 at x 240 / 244). The drawn corner is **3.5 off**. **Change:** replace (251.42, 440.89) by
**(246.41, 440.89) -> (251.42, 435.88)** (then on to V050 as now).

**W7 -- B.Cu CAM_VCC2, chamfer (182.28, 454.56) -> (186.28, 458.56)** (bottom of the x 182.28 run). 135-degree cuts at
(184.5, 455.6), (185.5, 456.6), (186.5, 457.6): offsets -2.05 / -1.97 / -1.93 -> x - y -268.29 (drawn -272.28: **2.8
off**; crop `z_c_050_6.png`). **Change:** corners -> **(182.28, 450.57) and (190.29, 458.56)**.

**W8 -- B.Cu U3_CS_N, chamfer (433.6, 514.9) -> (437.6, 518.9)** (the y 514.9 run turning down on x 437.6). 135-degree
cuts at (434.4, 515.7), (435.6, 516.9), (436.8, 518.1): offsets +2.29 / +2.46 / +2.40 -> x - y -84.67 (drawn -81.30: **2.4
off**; crop `z_c_062_4.png`). **Change:** corners -> **(430.23, 514.9) and (437.6, 522.27)**.

**W9 -- B.Cu U3_CS_N, chamfer (437.6, 559.62) -> (441.6, 563.62)** (into the y 563.62 run to U4.4). 135-degree cuts at
(440, 559.2), (441, 560.2), (442, 561.2): offsets -0.02 / +0.09 / +0.06 -> x - y -119.27 (drawn -122.02: **2.0 off**; crop
`z_c_062_6.png`). **Change:** corners -> **(437.6, 556.87) and (444.35, 563.62)**.

**W10 -- three smaller chamfers, 1.4 off each (2.0 along each run; minor, fix with the others):**
- B.Cu CAM_VCC2 chamfer (222.68, 444.89) -> (226.68, 440.89): 45-degree cuts at (224, 443), (225, 442): +1.81 / +1.92 ->
  x + y 669.64 (drawn 667.57). Change: corners -> **(222.68, 446.96) and (228.75, 440.89)**.
- B.Cu CAM_VCC2 (wide, R2.7 -> C5.1) chamfer (101.99, 424.143) -> (106.99, 429.143): 135-degree cuts at (103, 425.1),
  (104.5, 426.6), (106, 428.1): +1.54 / +1.31 / +1.47, w 8.6-8.9 -> x - y -324.19 (drawn -322.15). Change: corners ->
  **(99.95, 424.143) and (106.99, 431.18)**.
- B.Cu U3_VCC chamfer (208.98, 587.04) -> (213.98, 592.04) (V063 down to U3.8): 135-degree cuts at (210.5, 587.6),
  (211.5, 588.6), (212.5, 589.6): -0.82 / -0.75 / -0.63, w 7.1-7.4 -> x - y -376.06 (drawn -378.06). Change: corners ->
  **(208.98, 585.02) and (216.0, 592.04)**.

(The CAM_VCC2 chamfer (218.68, 458.56) -> (222.68, 454.56) reads 0.8 off: left as is.)

## Doubtful

- **B.Cu V008 -> X1.3, drawn on y 152.44** (under the potting residue). Vertical cuts at x 368 / 371 / 374 give centres y
  152.13 / 151.20 / 154.01 (w 5.6 / 3.4 / 2.3), x 377-383 no copper level at all (the residue), x 386 152.5 at X1.3's flare.
  The drawn line lies inside that scatter, between V008's centre (151.15) and X1.3's (152.44): keep it; the photo cannot
  say better. The V008 -> R1.1 run (x 360.15) reads x 360.1-361.0 at y 163-179 (dim; w 2.1-5.5): ok.
- **F.Cu V054's lower bend into its via (~460, 446-450), drawn by eye.** The pair method finds no highlight pairs across the
  bend (the highlights curve); by eye the drawn 45-degree piece lies within the photo's arc to ~1 mil; the vertical part
  (x 460.6) reads offsets -0.05 .. +0.05 and pair-mid 8.81-8.93 raw = 8.6-8.7 design (wide): ok.

## The drafter's judgement calls (all ok unless named above)

- **R2.8's chain on to C10.1 / V063 / U3.8 / U3.7 and R6.1 -> U3.3, mid:** raw along the runs 6.60-7.44 (R2.8 diagonal /
  x 65.5 / y 503.6 / the 45-degree run / y 528.9), C10.1 -> V063 6.91-7.40 at its narrow middle, V063 -> U3.8 6.99-7.44,
  U3.8 -> U3.7 6.86, R6.1 -> U3.3 7.14-7.52 -> design 6.7-7.6: **mid ok**.
- **Short all-flare links drawn mid** (narrowest raw in the gap; a fine series of cuts every 5 % of the link): V028 -> P3.12
  7.85; V029 -> P3.11 7.2-7.6 (P3.11's own photo height) / 8.5 in the 1-mil gap; V036 -> P3.15 8.0-8.6 = P3.15's own photo
  height (ring and land ~1 apart); V039 -> P3.18 7.2 (the land) / 8.9 in the gap; V043 -> P3.20 8.2-8.3; V047 -> P3.22
  6.6-7.0 (the diagonal); U2.3 -> V006 7.74; V001 -> C11.2 6.69-7.07; U3.2 -> V058 6.91-7.01; V064 -> U4.5 7.29-7.72.
  **Mid ok** (V043's 8.3 raw = 8.4 design sits between mid and wide; its neighbours of the same kind are mid, and a wider
  track would exceed P3's 7.25 land).
- **R2.7 -> C5.1 wide:** 8.39-9.06 raw on the y 424.14 run, 8.67-9.32 on the x 106.99 run: **wide ok** (its chamfer: W10).
- **Short links reading 9.2-13 raw, drawn wide** -- tracks, the excess is teardrop (step 6); the narrowest raw readings:
  V004 -> U2.1 9.19, V004 -> C8.1 10.2, V006 -> R5.2 11.4, V032 -> C1.1 11.0, R2.6 -> C4.1 9.15 (the gap; R2.6's land itself
  reads 8.3-8.5), V044 -> C4.1 8.61-8.96 (a 10-mil plain run), V056 -> C5.1 11.5, U3.3 -> V059 9.33, V061 -> U4.1 9.28,
  V022 -> P3.7 9.0-9.6, C2.2 -> V040 9.74, U3.4 -> V060 9.21-9.65, V007 -> C3.2 11.75: all ring-to-land or land-to-ring
  links 1-4 mil long, raw >= 9 at the narrowest -> **wide tracks ok**. Exception: **U4.5 -> C13.1 (W2)**.
- **V008 -> X1.3** and **V054's bend**: doubtful above.

## Supposed copper

- **B.Cu C11.1 -> X1.1** (diagonal (347.69, 60.95) -> (327.77, 80.87), then x 327.77) is the exact mirror of C11.2 -> X1.2
  about x 363.27 (378.85 / 398.77 -> 347.69 / 327.77), and **X1.1 -> X1.4** is vertical on x 327.77; the photo shows the
  hand-made wire as light streaks along the same lines under the potting: plausible. C11.2 -> X1.2 itself (real GND, thin)
  is on the photo (offsets +0.12 / -0.04 / +0.10, w 2.2-3.1).
- **F.Cu V009 and V054 into the die-pad rectangle (wide):** the visible parts are on the photo's centrelines (V009: the
  y 167 run +0.05 / +0.07, the diagonal +0.08 / +0.04, pair-mid 9.07 raw = 8.87 design; V054: above) up to the die window
  (y ~178 / ~424, where both show as bare cream patches centred x ~320.5 / ~460.5); beyond: supposed, plausible.
- **F.Cu lands 20 / 18 / 1 run on to x 295 (thin):** judged **copper tails, not bond wires**: each tail leaves its land
  without a gap, in the land's cream tone (land 1's dark centre streak continues into its tail), reads **3.2-3.3 (lands 20
  / 18, x 282-285) and 3.0-3.4 (land 1)** raw on the bare cream against **1.5-1.6 for every bond wire** (lands 19, 21, 2;
  `measure.py cut F.Cu`, len 4), and narrows at x ~290 into a **single** wire to a single ball on the die (two flat wires
  would end in two). Centres y 224.14-224.27 / 242.90-243.05 / 403.27-403.47 (drawn 223.88 / 242.78 / 403.41: <= 0.4).
  Thin (3.2 design) ok; beyond x ~291 supposed.

## DRC items (board clearance 5.0)

| item | drawn gap | photo gap (raw / design) | verdict |
|---|---|---|---|
| DATA4 track vs L3.6 (DATA5) | 4.28 | 7.77 / 7.67 along the corner bisector (dark cut at -45 deg through L3.6's drawn corner (491.3, 369.03)) | land shape: the photo land's corner is rounded, ~3.1 inside the drawn corner; the track is on the photo (offsets -0.30 / +0.10 / -0.04) |
| DATA3 track vs L3.5 / L3.4 | 4.47 | 3.67-4.55, mean ~4.0 (10 vertical dark cuts at x 426-488) / ~3.9 | **the original's tight gap**; the photo land tops sit ~0.4 above the drawn ones, the trace's lower edge at 344.89 = drawn |
| ARESET_N track vs L1.7 (FRAME) | 4.69 | 7.95 / 7.85 (bisector through (491.4, 259.23)) | land shape (not the original's gap) |
| FRAME track vs L1.6 (RW) | 4.69 | 7.97 / 7.87 (bisector through (491.4, 239.54)) | land shape |
| DATA5 track vs L3.7 (DATA6) | 4.29 | 7.51 / 7.41 (bisector through (491.3, 388.72)) | land shape |

The drafter's split differs from mine for DATA4 / L3.6 and ARESET_N / L1.7: their photo geometry is the same as the
L1.6 / L3.7 pair. The photo lands also read shorter than drawn: horizontal cuts 1.9 mil off the land axis give L1.6 / L1.7 /
L1.8 20.4 long (right ends x 488.8-489.1, drawn 491.4) and L3.6 / L3.7 21.9-22.6 (right ends 490.35-490.47, drawn 491.3)
-- a land-type (corner radius / length) question for the orchestrator (step 3 / 8), **no track change**.

## Completeness and joins

- **Missing traces: none. Extra traces: none.** B.Cu scanned in 25 tiles of 150 mil at zoom 6 plus 20 zoomed crops; F.Cu
  in 5 fan tiles at zoom 9 plus 4 overview crops of the rest. The only thin line on F.Cu outside the fan (V023's relief
  towards V032, x 65-85, y 300-330) is curved and crosses everything: a fibre / scratch.
- `trackcheck.py S304_half F.Cu --work s3a`: 17 groups joined, F19 open (the die pad: U5.20, U5.1, V054, V009, U5.18 --
  step 6), F1 not drawn (the pour, 13), 0 extra joins, 0 loose.
- `trackcheck.py S304_half B.Cu --work s3a`: 58 joined; **EXTRA JOIN C11.1, X1.1, X1.4, V050** = the intended supposed
  copper (the user's S2 5a); B50 open (the +2V8 pour: C2.2 / V040 drawn, R2.1-R2.4 and V055 by the pour); B1 not drawn (the
  GND pour, 32); 0 loose.

**Undrawn pours / areas seen (step 6):**
- B.Cu: the GND pour over most of the board (B1): the GND lands sit in it with bars / links (C1.2, C4.2, C5.2, C2.1,
  C10.2, C13.2, R7.2, U4.3, U3.4's right-side bar, X1.2's surroundings under the potting), P3.2 and P3.24 joined to the MP
  tabs by T-bars, the U2 cluster (U2.2, U2.5's diamond, R5.1, C3.1, C8.2), the GND vias in spoke reliefs (e.g. V002, V005,
  V023, V062) or merged (V011, V012, V051, V060's right side); the +2V8 pour at the left edge (x ~20-50, y ~370-470) joining
  R2.1-R2.4, V055 and V040.
- F.Cu: the left pour under the mask (F1; GND reliefs at V023, V033, V046, V057; V032, V040, V044 in clearances), the
  top-right pour (reliefs at V003, V005; V004, V006, V007 in clearances), the right island round the P3-side vias
  (x ~515-700, y ~180-455), the bottom area (x ~220-430, y ~470-560), the bare cream areas (V001, V002, V012, V052, V067,
  V068 reliefs), and the die-pad zone under the die (F19).

## What was checked and found right

- **B.Cu: 75 tracks (220 segments).** Cuts across every segment longer than 4 mil at 0.2 / 0.5 / 0.8 (629 cuts) and at
  0.05 / 0.35 / 0.65 / 0.95 of every segment longer than 15 (615 cuts), fine series (every 5 %) along 25 short links
  (~600 cuts), ~60 cuts at corners and the DRC spots. On the runs the offsets are within +-0.3 at ~95 % of the cuts
  (larger ones only at the corners above, inside lands / rings and at flares). Widths: thin 2.5-3.5 raw on the runs
  (MCLK R1.2 -> L1 2.1-2.6: still thin), CAM_VCC2 4.7-5.1 (own 4.72 ok), mid 6.6-7.5, wide 8.2-9.1. The small jogs on DATA2
  (413-417, 326 -> 329.5), DATA3 (414-416, 345.6 -> 343.4), CAM_DATA6 (251-254, 389.6 -> 387.0) and ARESET_N (x 509.9,
  249.5 -> 245.5) are on the photo (both sides measured on their lines). The VIN corner (581.175, 137.92) matches the
  photo's rounded wide corner.
- **F.Cu: 22 tracks (65 segments).** Pair-mid cuts at 0.15 / 0.5 / 0.85 of every segment (195 cuts) plus ~40 retries:
  the fan traces read 3.0-3.6 raw = 2.8-3.4 design (thin), MCLK's y 151.15 run 2.99-3.17 raw, offsets within +-0.4 (the
  failed pairs are inside rings or at the bond-land window, where a bare / masked boundary breaks the pairs; those spots
  were checked by eye at zoom 9-16). All 17 fan traces end in the right bond land (lands 3, 22, 23 have none), lands 1 /
  18 / 20 carry the supposed tails.

## Crops (`work/S304_half/views/r3a304h/`)

`z_mclk_p38.png` (W1), `z_u45_c131.png` (W2), `z_csn_corner.png` (W3), `z_r28_corner.png` (W4), `z_c_066.png` (W5),
`z_c_050_12.png` (W6), `z_c_050_6.png` (W7), `z_c_062_4.png` (W8), `z_c_062_6.png` (W9), `z_c_050_8_10.png`,
`z_c_055_2.png`, `z_c_059_2.png` (W10), `z_drc_L36.png` / `z_drc_L17.png` (DRC land corners), `z_v008*.png` (V008),
`Ft_470_440.png` (V054), `z_F_lands20_18_bare.png` / `z_F_land1_bare.png` (the tails), tiles `Bt_*.png`, `Ft_*.png`,
`Fo_*.png`.
