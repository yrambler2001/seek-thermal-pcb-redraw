# Step 6a: pour-rule survey, outer layers F.Cu and B.Cu (surveyor `zso`)

Purpose: measure the original's pour rules on F.Cu and B.Cu (clearance per object type, relief gap and spokes,
edge pull-back, narrowest copper, corner style) and list where one rule per layer will not reproduce the photo.
Measurements only; the proposed values at the end of each layer are a proposal for the orchestrator.

## Method

- Spots chosen by eye on `view.py` crops (bare photo and drawing overlay, zoom 4-20); every number below is a
  `measure.py` result at a point I chose. A small helper only ran `measure.py` at listed points and shortened the
  printed text; no thresholding, region or contour code of my own.
- Commands (all `measure.py A <cmd> LAYER ...`): `cut --dark aD` = `cut X Y --angle D --dark --len 10..26` (width of
  the dark plateau, i.e. the gap); `cut aD` (no `--dark`) = copper width (spokes, necks); `circle` = `circle X Y
  --rmax 25` (radius of the via ring and of the next edge = anti-pad or relief); `edges` = `edges X1 Y1 X2 Y2`
  (gap = distance between the two crossings); `edgeline` = straight-edge fit; diagonal = `cut` at 45 / 135 deg.
- Radial cuts: for every via in or at a pour, four `cut --dark` through its centre (0, 45, 90, 135 deg, +-26 mil).
  A dark plateau from r ~8 to r ~18 is a relief arc (copper beyond it); no plateau = copper (spoke, link or
  solid); a plateau running to the end of the cut (r >= 23-26) = no copper in that direction ("open").
- Reading offsets (step 5a): F.Cu copper reads 0.5 narrower than design, B.Cu 0.4 wider. So
  - gap (clearance, relief gap): corrected = raw - 0.5 (F.Cu), raw + 0.4 (B.Cu);
  - copper width (spoke, neck): corrected = raw + 0.5 (F.Cu), raw - 0.4 (B.Cu);
  - one pour edge against a fixed line (half the offset): pull-back to the outline and anti-pad / relief radius
    around a via centre: corrected = raw - 0.25 (F.Cu), raw + 0.2 (B.Cu); radius of a pour corner arc about the
    outline arc centre: corrected = raw + 0.25 (F.Cu), raw - 0.2 (B.Cu).
- Noise: ~0.3-0.5 mil per spot (step 5a). Scratches give sub-mil false plateaus (e.g. a 2.34 + 3.95 split at
  C10.1 E on F.Cu); such spots were re-read with `edges` or dropped.
- Units mil, board coordinates (origin top-left of the outline, y down). Pour groups named as in the team-1
  netlist reading (F01, F02, F03, F05, F15, F96 on F.Cu; g01-g04, "top-right pour", VU027 / VU045 pieces on B.Cu).
  Every pour on both outer layers is GND.

## Summary (corrected = design values; details per layer below)

| quantity | F.Cu | B.Cu | both |
|---|---|---|---|
| clearance pour - rectangular SMD land | 6.83 (n 25, sd 0.38) | 6.96 (n 13, sd 0.27) | ~6.9 |
| clearance pour - J1 oval land | 7.24 (n 23, sd 0.31) | (no J1 on B.Cu) | 7.2 |
| clearance pour - track | 7.25 (n 12, sd 0.29) | 7.35 (n 8, sd 0.13) | ~7.3 |
| clearance pour - via ring | 7.54 (n 13, sd 0.24) | 7.49 (n 13, sd 0.14) | 7.5 |
| via anti-pad radius (ring 16.5) | 15.78 (d 31.6) | 15.80 (d 31.6) | d 31.5-31.6 |
| relief gap, via (ring edge to pour) | 9.46 (median, n 35 arcs) | 9.67 (median, n 84 arcs) | ~9.5 |
| relief gap, pad | 9.10 (n 14, sd 0.57) | 9.03 (n 19, sd 0.57) | ~9.1 |
| spoke width | 6.57 (n 44, sd 0.34) | 6.47 (n 73, sd 0.35) | 6.5 |
| spoke angle | 0 / 90 deg | 0 / 90 deg | 0 / 90 |
| edge pull-back | top 15.3, left 17.1, right 17.5, bottom 18.3 | top 16.0, left 17.6, right 18.1, bottom 17.2 | see 4. |
| narrowest pour copper | 3.86 | 3.78 | min width <= ~3.7 |
| cut-out corner at a land | square, outer corner rounded r ~2-3 | same | square, small round |
| fill | solid | solid | solid |

The object types differ: the pour keeps ~0.5 mil more from via rings (7.5) than from rectangular lands (6.9),
tracks and J1 lands in between (7.2-7.3). The difference is the same on both layers and larger than the
uncertainty of the means (~0.1), so it looks real; one value of ~7.2 would put every type within 0.3-0.35 mil.

---

## F.Cu

### F1. Clearance pour to other-net copper

Rectangular SMD lands (raw = dark plateau from the land edge to the pour edge):

| land / side | x, y | command | raw | corrected |
|---|---|---|---|---|
| C8.2 (VDD) W | 91, 86.5 | cut --dark a0 | 7.68 | 7.18 |
| C8.2 N | 104.2, 73 | cut --dark a90 | 7.58 | 7.08 |
| C8.2 S | 104.2, 100 | cut --dark a90 | 7.14 | 6.64 |
| C6.2 (VDD) W | 91, 123.8 | cut --dark a0 | 6.76 | 6.26 |
| C6.2 S | 104.3, 137 | cut --dark a90 | 7.24 | 6.74 |
| C26.2 (VDD) W | 91, 160.3 | cut --dark a0 | 6.96 | 6.46 |
| C27.2 (VDD) W | 91, 199.6 | cut --dark a0 | 7.37 | 6.87 |
| C27.2 S | 104.2, 213 | cut --dark a90 | 7.14 | 6.64 |
| C9.1 (VDD) E | 567, 300.25 | cut --dark a0 | 7.57 | 7.07 |
| C9.1 N | 554.3, 287 | cut --dark a90 | 8.03 | 7.53 |
| C9.1 S | 554.3, 313.5 | cut --dark a90 | 7.11 | 6.61 |
| C22.1 (+2V8) N | 554.4, 236.5 | cut --dark a90 | 7.42 | 6.92 |
| R2.1 (P1_1_BOOT0) W | 485, 456.2 | cut --dark a0 | 7.39 | 6.89 |
| R2.1 E | 513, 456.2 | cut --dark a0 | 6.61 | 6.11 |
| R2.1 S | 498.9, 470 | cut --dark a90 | 6.59 | 6.09 |
| R2.2 (J3_12) W | 485, 495.6 | cut --dark a0 | 7.43 | 6.93 |
| R2.2 E | 513, 495.6 | cut --dark a0 | 7.23 | 6.73 |
| R2.2 N | 498.9, 482 | cut --dark a90 | 7.65 | 7.15 |
| X1.2 (no net) E | 140, 289.4 | cut --dark a0 | 7.76 | 7.26 |
| L4.2 (USB_GND_CONN) E | 452, 616 | cut --dark a0 | 7.53 | 7.03 |
| L4.2 S | 430, 635 | cut --dark a90 | 7.02 | 6.52 |
| C13.2 (USB0_VDDA3V3) W, F03 | 226, 469.5 | cut --dark a0 | 7.51 | 7.01 |
| C13.2 N, F03 | 239.9, 456 | cut --dark a90 | 7.92 | 7.42 |
| L7.2 (USB0_VSSA) W, F03 | 226, 430.8 | cut --dark a0 | 6.87 | 6.37 |
| L6.1 (+2V8) E, F03 | 213, 506.6 | cut --dark a0 | 7.70 | 7.20 |

Mean raw 7.33, sd 0.38, range 6.59-8.03 -> corrected **6.83**.

J1 oval lands (other nets, in F01), `cut --dark` through the land centre at 0 deg (W, E) and 90 deg (N, S):
J1.5 (545, 487) W 7.80 E 7.88 N 8.38 S 7.37; J1.7 (545, 537) W 7.95 E 7.66 N 7.98 S 7.45; J1.3 (545, 437) W 7.97
S 7.08; J1.4 (595, 437) W 7.73 E 7.55 N 7.89 S 7.43; J1.9 (545, 587) E 7.50 S 7.79; J1.10 (595, 587) W 7.89 E 7.25
N 8.33 S 7.66; J1.2 (595, 387) W 7.90 N 7.99 S 7.52. Mean raw 7.74, sd 0.31 -> corrected **7.24**.

Tracks:

| track / side | x, y | command | raw | corrected |
|---|---|---|---|---|
| F18 (y 31) - top band | 250, 27 | cut --dark a90 | 7.65 | 7.15 |
| F18 - top band | 300, 27 | cut --dark a90 | 7.65 | 7.15 |
| F18 - top band | 400, 27 | cut --dark a90 | 7.77 | 7.27 |
| F18 - top band | 460, 27 | cut --dark a90 | 7.93 | 7.43 |
| F18 (x 507) - F01 finger | 512, 215 | cut --dark a0 | 7.52 | 7.02 |
| F18 (x 507) - F01 finger | 512, 300 | cut --dark a0 | 7.55 | 7.05 |
| DBGEN (x 574) - F01 (W) | 573, 215 | cut --dark a0 | 7.60 | 7.10 |
| DBGEN (x 574) - F96 (E) | 573, 215 | cut --dark a0 | 8.02 | 7.52 |
| DBGEN (x 569) - top-right part of F02 (E) | 572, 88 | cut --dark a0 | 7.50 | 7.00 |
| DBGEN (x 569) - top-right part of F02 (W) | 572, 88 | cut --dark a0 | 8.57 | 8.07 |
| F11 USB0_ID (x 339) - F01 | 343, 530 | cut --dark a0 | 7.52 | 7.02 |
| F28 band (y 583) - F01 above | 380, 583 | cut --dark a90 | 7.67 | 7.17 |

Mean raw 7.75, sd 0.29 -> corrected **7.25** (8.57 is the only outlier: the pour edge W of the DBGEN trace near
VU002 / VU009 is shaped by their anti-pads).

Via rings (vias of other nets inside a pour; `circle`: anti-pad radius minus ring radius; only clean circles,
fit rms <= 2.4 px):

| via | x, y | ring r raw | anti-pad r raw | gap raw | gap corrected |
|---|---|---|---|---|---|
| VU075 (VDD) | 31.7, 341.8 | 7.96 | 15.74 | 7.78 | 7.28 |
| VL043 (J3_8) | 525.2, 603.2 | 7.96 | 16.09 | 8.13 | 7.63 |
| VL061 (J3_23) | 202.4, 668.2 | 7.90 | 15.44 | 7.54 | 7.04 |
| VL062 (J3_7) | 357.2, 668.2 | 8.02 | 15.85 | 7.83 | 7.33 |
| VL064 (J3_3) | 404.4, 666.7 | 7.98 | 15.86 | 7.88 | 7.38 |
| VL065 (J3_1) | 428.0, 667.8 | 7.99 | 15.97 | 7.98 | 7.48 |
| VL066 (VIN_LDO) | 570.4, 670.3 | 7.91 | 15.98 | 8.07 | 7.57 |
| VL023 (J3_9) | 441.8, 502.8 | 8.06 | 16.22 | 8.16 | 7.66 |
| VL025 (J3_12, R2.2 island) | 498.8, 514.7 | 8.03 | 16.09 | 8.06 | 7.56 |
| VU013 (VDD, C8.2 island) | 123.3, 86.3 | 7.95 | 16.04 | 8.09 | 7.59 |
| VU032 (VDD, C26.2 island) | 123.4, 160.2 | 8.07 | 16.60 | 8.53 | 8.03 |
| VU049 (VDD, C27.2 island) | 123.7, 199.4 | 7.96 | 16.21 | 8.25 | 7.75 |
| VU069 (VDD, C9.1 island) | 534.8, 299.9 | 8.10 | 16.27 | 8.17 | 7.67 |

Mean gap raw 8.04, sd 0.24 -> corrected **7.54**. Anti-pad radius raw 16.03 -> corrected 15.78 (d **31.6**).
The other vias in F01 (VL034, VL037, VL051, VL060, VL063, VL020-VL022, VU002, VU009, VU019, VU047) have
non-circular cut-outs (merged with neighbouring clearances, fit rms 3.7-17 px): radial cuts at VU002 give
8.0..16.6 on six of eight rays (= the rule; S is its own DBGEN trace) and 21 to the SE where it merges with VU009 / the DBGEN trace.

Pour to pour of different nets: none on F.Cu (all pours GND). The nearest case, GND pour against other-net land
areas (L8, L1, J2 lands), is covered by the land rows.

**One value?** Lands 6.83, tracks 7.25, vias 7.54: the via - land difference (0.7) is above the noise of the
means; spot spread (sd 0.24-0.40) is at the noise level within each type.

### F2. Cut-out shape around rectangular lands

Diagonal `cut --dark` through the drawn land corner at 45 / 135 deg, outward. "Pour at" = distance along the
diagonal from the drawn corner to the pour edge; the dark starts 0.5-2 mil inside the drawn corner (the photo
lands have slightly rounded corners). Side gap from the drawn edge: C8.2 W 7.50, N 7.39 (from the same cuts).

| land corner | point | pour at (raw) |
|---|---|---|
| C8.2 NW | 94.7, 77.0 | 9.89 |
| C8.2 SW | 94.7, 96.0 | 8.56 |
| C6.2 NW | 94.8, 114.3 | 9.52 |
| C6.2 SW | 94.8, 133.3 | 8.92 |
| C27.2 NW | 94.7, 190.1 | 9.45 |
| C27.2 SW | 94.7, 209.1 | 9.09 |
| R2.1 SW / SE | 489.4 / 508.4, 465.7 | 8.66 / 8.54 |
| R2.2 NW / NE | 489.4 / 508.4, 486.1 | 9.33 / 8.92 |
| C9.1 SE | 563.8, 309.75 | 8.93 |
| L4.2 SE / NE | 446.95, 631.4 / 600.9 | 9.53 / 9.22 |
| C13.2 SW / NW | 230.4, 479 / 460 | 9.06 / 9.49 |

Mean 9.15 against a side gap of ~7.45 from the drawn edge: ratio 1.23 (round offset 1.0, square 1.41).
At zoom 20 (C8.2 NW, R2.1 / R2.2) the cut-out is a **square offset whose outer corner is rounded with a radius
of about 2-3 mil** (estimate; consistent with 10.5 - 0.41 x r = 9.15 -> r ~3.3). Not chamfered. KiCad's own
clearance shape (round corner of radius = clearance) would bring the pour ~1.5-2 mil closer at every land corner.

### F3. Thermal reliefs (spokes at 0 / 90 deg everywhere; no 45-deg spokes on F.Cu)

Relief gap of vias = width of the diagonal dark arcs (ring edge to pour), from the radial cuts: 35 arcs, median
raw 9.96 (IQR 9.62-10.16), arc from r 8.07 (ring) to r 17.90 -> corrected gap **9.46**, outer radius 17.65
(relief d ~35.3). Spoke widths: `cut` across the spoke at r ~13.

| via (GND) | x, y | relief arcs raw (diag) | spokes raw | other directions |
|---|---|---|---|---|
| VU001 | 170.4, 43.0 | 9.21 / 10.97 / 9.48 / 10.79 | N 6.45, W 6.11, E 6.49 | S faces VU010 ring (J3_16), no pour |
| VL067 | 505.5, 672.8 | 10.11 / 9.56 / 11.06 / 9.62 | N 5.94, S 6.72, W 5.89, E 5.96 | 4 spokes |
| VL052 | 571.3, 635.7 | 10.14 / 10.43 / 9.97 / 9.88 | N 6.14, W 5.79, E 5.63 | S open (VL066 clearance) |
| VL042 | 460.4, 590.9 | SE 9.99, SW 11.45, NW 13.2 | N 5.84, S 5.97 | W, E open laminate |
| VL059 | 268.9, 662.9 | SE 9.91, NE 9.58, SW 9.78 | W 5.75, S 6.36 | E open; N gap 13.2 then pour (no spoke) |
| VU068 | 46.0, 302.3 | NW 10.16, NE 10.38, SW 9.96 | W 6.28, N 6.17 | E, S open (pour corner) |
| VU012 / VU020 / VU031 / VU048 | 45, 86.5 / 123.9 / 160.7 / 199.7 | 9.7-10.2 | W 5.62 / 6.55 / 5.92 / 6.09 | E = wide link to C8.1 / C6.1 / C26.1 / C27.1; N, S: neighbouring reliefs merge, no copper |
| VU078 | 171.1, 349.8 | NW 10.00, SW 10.16 | W 5.90 | NE neck to U2.A2; N gap 14.2, S gap 15.8 |
| VL028 | 28.6, 534.0 | SE 9.73, NE 9.09 | S 6.33 | all else open; feeds the VL028 piece |
| VU054 | 142.5, 249.9 | N 10.35 (r 7.7-18.1), NE 10.07 | **none** | W = link to C21.2; E, S open |
| VU056 | 613.4, 249.6 | N 10.44, NW 8.98 | **none** | W = link to C22.2; E, S open |
| VU077 | 613.3, 337.8 | S 10.69 (r 8.1-18.8) | **none** | W = link to C10.2; rest open |
| VU070 | 613.6, 300.0 | - | none | W = link to C9.2; everything else open laminate |
| VU057 (F24 piece) | 172.9, 256.1 | SW 9.85 to the F05 pour | **none** to F05 | NE / SE links to U2.A5 / A4 |
| H1 (pad r 69.4 raw) | 97.25, 480.9 | E / SE gap to F03: 10.01, 9.23, 10.28, 9.97 (a0 at y 470 / 492 / 460 / 505), 9.98 (SE) | E 5.75-6.96 (x 171 / 169) | N, W, S: open laminate (>= 15) |

| pad (GND) | x, y | relief gap raw | spokes raw | other sides |
|---|---|---|---|---|
| J1.6 | 595.05, 486.9 | ~10.1 (NW, SW; radial from the end-arc centres) | N 6.07, S 6.34, W 6.13, E 5.93 | 4 spokes |
| J1.8 | 595.05, 536.9 | ~10.2 / 10.0 | N 5.92, S 5.91, W 5.99, E 5.87 | 4 spokes |
| L4.1 | 429.95, 561.65 | N 9.68 / 9.71, E 9.58 / 10.35 | N 5.96, E 5.65 | S, W open laminate |
| C21.2 | 122.99, 250.3 | W 9.61, N 8.67 | W 5.47 | E link VU054; S open |
| C22.2 | 593.79, 249.8 | N 9.00 | N 6.35 | W faces DBGEN trace (8.85, pad-trace); E link VU056; S faces VU061 |
| C8.1 / C6.1 / C26.1 / C27.1 | 64.8, 86.5 / 123.8 / 160.3 / 199.6 | (N / S merged dark) | E 5.48 / 5.87 / 5.84 / 6.34 | W link to the via |
| C9.2 / C10.2 | 593.69, 300.25 / 337.75 | - | W 5.84 / 5.99 (only spoke) | N, E, S open laminate |
| U2.A3 | 186.27, 303.74 | NW 10.11, SW 8.51 (arcs) | W 6.46 | SE link VU071; N, S, E 12-13 (BGA area) |
| C13.1 (F03) | 200.5, 469.5 | W 8.33, E 9.40 | N 6.85 | S open |
| L7.1 (F03) | 200.4, 430.8 | E 9.6 (to a 4-mil strip) | W link to VL013, 9.28 wide | N, S open |

Pad relief gap: 14 values, mean raw 9.60, sd 0.57 -> corrected **9.10**. Spokes (vias, pads and H1's neck, 44
values): mean raw 6.07, sd 0.34 (5.47-6.96) -> corrected **6.57**.

Joins without relief (solid): U2.K6 to the F15 block on its E side (no gap on a 0-deg cut, 469.7-489, y 209.25);
U2.J6 only through its neck to VU045 (gaps 7-12 elsewhere); VU071 joined to U2.A3 and U2.B3 by links (not a
pour relief). The netlist reading's "A3 joined directly" is a 6.5-wide spoke W with relief arcs, not solid.

Fewer spokes than pour directions (pour copper at relief distance, no spoke):
- VU054 (142.5, 249.9): N and NE, relief gap ~10.4 / 10.1; the via reaches GND only through C21.2.
- VU056 (613.4, 249.6): N, gap 10.4; only through C22.2.
- VU077 (613.3, 337.8): S, gap 10.7; only through C10.2.
- VL059 (268.9, 662.9): N, gap 13.2 (larger than a relief).
- VU057 (172.9, 256.1): SW, gap 9.9 to F05; VU057 / U2.A4 / A5 (F24) stay separate from F05 on F.Cu although
  both are GND: a zone drawn over it would join them by a spoke.
- Single-spoke joins (starved, for step 8): C9.2, C10.2 (W), C21.2 (W), H1 (E, ~6 wide), VL028 (S).

### F4. Edge pull-back

`edgeline` along each pour side (fit rms 0.07-0.19); pull-back = distance to the outline (y 0, x 0, x 645, y 725).

| side | sampled | edge raw | pull-back raw | corrected (raw - 0.25) | note |
|---|---|---|---|---|---|
| top (F02 band) | x 90-520, step 20 | y 16.86 (x 90) .. 14.42 (x 520) | 14.4-16.9, mean 15.5 | 15.25 | edge tilted -0.32 deg (2.4 mil over 430) |
| top (`cut a90`) | x 150 / 250 / 350 / 450 / 540 | 16.57 / 15.73 / 15.25 / 14.78 / 15.95 | | | |
| left (F02) | y 70-330 | x 16.96-17.96, fit 17.31 | 17.0-18.0, mean 17.3 | 17.05 | |
| right (F01) | y 380-640 | x 626.87-627.97, fit 627.23 | 17.0-18.1, mean 17.8 | 17.5 | |
| bottom (F01 strip) | x 190-580 | y 704.90 (x 190) .. 708.43 (x 559) | 16.6-20.1, mean 18.5 | 18.25 | edge tilted +0.51 deg |

Corners (radius of the pour edge from the outline arc centre, `edges` along rays at 15-deg steps, r 45-85):
- top-left (80, 80): 63.55 / 63.39 / 63.63 / 63.26 at 195 / 210 / 225 / 240 deg -> r 63.5 raw (63.7 corrected),
  pull-back 16.5 raw (16.25 corrected); at 255 deg 60.4 (the top edge near x 64 runs at y 21.6, lower than further east).
- top-right (565, 80): 61.5 / 61.1 / 62.6 / 65.0 / 64.1 at 285-345 deg: **not an arc about the outline centre**
  (best circle through the five points: centre (569.3, 80.6), r 60.5, residual 1.1). The same shape is on B.Cu.
- bottom-right (565, 645): 62.6 / 62.7 / 63.1 / 63.4 / 63.3 -> r 63.0 (63.25 corrected), pull-back 17.0.
- bottom-left: no pour (F.Cu has no pour west of x 170 below y 330).
Pours stopping well short of the edge: the VL028 piece's left edge x 19.26-19.52 (`edges` at y 570 / 580; 2 mil
more than F02); the bottom strip ends at x ~177 on the VL068 anti-pad arc; no pour along the right edge for
y 255-360 and along the whole left edge below y 330.

### F5. Narrowest pour copper

| place | x, y | command | raw | corrected (+0.5) |
|---|---|---|---|---|
| between the C6.2 and C26.2 VDD islands | 105, 142 | cut a90 | 3.36 | 3.86 |
| between the C8.2 and C6.2 islands | 105, 105 | cut a90 | 4.20 | 4.70 |
| F01 finger end (follows the P2_9 trace) | 517.5, 330 | cut a0 | 4.83 | 5.33 |
| between the C26.2 and C27.2 islands | 105, 180 | cut a90 | 5.87 | 6.37 |
| between the R2.1 and R2.2 islands | 498.9, 476 | cut a90 | 5.88 | 6.38 |
| strip between the GND land reliefs and the VDD islands | 85.5, 140 | cut a0 | 6.60 | 7.10 |
| top band | 300, 19 | cut a90 | 7.02 | 7.52 |

-> zone minimum width must be **<= ~3.8** (design) to keep the 3.4-raw neck; e.g. 3 mil.

### F6. Free edges

Almost every F.Cu pour boundary is a clearance edge, a relief arc or the edge pull-back. True free edges:
- F01 finger end at (515-528, 340-357): a 5-7 wide strip ending in a rounded end (estimate r ~3, zoom 9).
- Bottom strip top edge below J2.MP: `edgeline` y 656.0-660.5 for x 220-256 (8.96 below the left J2.MP, `cut
  --dark a90` at (249.7, 653)) and y 661.2-662.3 for x 376-402 (11.80 below the right J2.MP); not straight
  (rms 1.7), it bends into the J3 via anti-pad arcs.
- VL028 piece: left edge x 19.4 straight; other sides are the anti-pad arcs of VL041 / VL035.
- Where two straight edges meet (pour cut-out corners, the top-right part's bottom right at (628, 95)) the corner
  is square with an etch rounding of ~2 mil (zoom 10-20, estimate). No 45-deg chamfers seen on free edges.

### F7. Fill style, islands, stains

- Solid fill everywhere (no hatching).
- No copper piece touching no pad / via found in the areas surveyed (all pour areas viewed at zoom 4-9; not an
  exhaustive scan). Pieces joined only through one item: the VL028 piece (x 19-48, y 545-592, one spoke S of
  VL028); F96 (C22.2 + VU056, x 575-620, y 190-265, joined only through C22.2's N spoke); F15 block (x 478-500,
  y 185-280, joined through U2.K6).
- Scratches: sub-mil false plateaus at C10.1 E (564-570, 337.75: 2.34 + 3.95), L7.2 W, VU078 cuts. The
  laminate at (290-340, 625-650) has a darker diagonal band (no copper question there).

### F.Cu proposed rule values

| rule | value (corrected) | spread / outliers |
|---|---|---|
| clearance to rectangular lands | 6.8 | sd 0.38; 6.1 (R2.1 E / S), 7.5 (C9.1 N) |
| clearance to J1 lands | 7.2 | sd 0.31 |
| clearance to tracks | 7.25 | sd 0.29; 8.07 (DBGEN W near VU002 / VU009) |
| clearance to via rings / anti-pad | 7.5 / d 31.6 | sd 0.24; 8.03 (VU032) |
| (single value if one is wanted) | ~7.2 | all types within 0.4 |
| thermal gap | via 9.5, pad 9.1 | IQR 9.1-9.7 (via) |
| spoke width | 6.5 | 6.0-7.5 |
| spoke angle | 0 / 90 deg | |
| edge pull-back | top 15.3 (14.2-16.6), left 17.1, right 17.5, bottom 18.3 (16.4-19.9) | tilted top / bottom edges |
| corner arcs | top-left r 63.7, bottom-right r 63.3 about the outline centres; top-right traced | |
| minimum width | <= 3.8 | |
| cut-out corners | square with ~2-3 mil rounding | not reproducible by KiCad's round clearance |

---

## B.Cu

### B1. Clearance pour to other-net copper

Rectangular SMD lands:

| land / side | x, y | command | raw | corrected (+0.4) |
|---|---|---|---|---|
| R26.2 (VSSA) N | 107.8, 289 | cut --dark a90 | 6.28 | 6.68 |
| R26.2 S | 107.8, 316 | cut --dark a90 | 6.39 | 6.79 |
| R25.2 (VDDA) S | 107.1, 355 | cut --dark a90 | 6.55 | 6.95 |
| R25.1 (VDD) N | 67.7, 328.5 | cut --dark a90 | 6.97 | 7.37 |
| R25.1 S | 67.7, 355 | cut --dark a90 | 7.18 | 7.58 |
| C19.1 (RESET_N) W | 267.5, 350.2 | cut --dark a0 | 6.87 | 7.27 |
| C19.1 E | 294, 350.2 | cut --dark a0 | 6.62 | 7.02 |
| R22.1 (USB0_RREF) W | 346, 349.2 | cut --dark a0 | 6.42 | 6.82 |
| R4.1 (CLK0) E | 483.5, 455.6 | cut --dark a0 | 6.50 | 6.90 |
| R4.2 (J3_18) E | 483.5, 495 | cut --dark a0 | 6.55 | 6.95 |
| C2.1 (+2V8) W | 476, 639.2 | cut --dark a0 | 6.30 | 6.70 |
| C14.2 (VIN_LDO) N | 590.1, 662 | cut --dark a90 | 6.42 | 6.82 |
| R19.2 (VDD) W | 226.5, 469.7 | cut --dark a0 | 6.26 | 6.66 |

Mean raw 6.56, sd 0.27 -> corrected **6.96**. Tighter spots (not in the mean): the top-row fingers of g01, C24.2
(VDD) W 5.43 / 5.71 (`cut --dark a0` (219, 42.9); `edges` y 36), R9.1 E 5.9, R9.2 W 6.0 (`edges` y 42.8 / 36):
corrected 5.8-6.4, see item 8.

Tracks (`edges` across; gap between crossings):

| track / side | x, y | raw | corrected |
|---|---|---|---|
| VBUS trace (x 328) - g01 strip | 319.5-326.5, 330 | 7.06 | 7.46 |
| VBUS trace - g02 | 329.7-336.6, 330 | 6.98 | 7.38 |
| VBUS trace - g01 strip | 319.6-326.3, 380 | 6.70 | 7.10 |
| VBUS trace - g02 | 329.6-336.6, 380 | 6.94 | 7.34 |
| g02 bottom edge - trace y 471 | 400, 462.4-469.5 | 7.09 | 7.49 |
| trace y 471 - g03 band | 400, 472.7-479.5 | 6.82 | 7.22 |
| TMS trace (x 151) - g01 | 142.5-149.4, 150 | 6.90 | 7.30 |
| VSSA wide trace (y 302) - g01 above | 190, 291.0-298.1 | 7.08 | 7.48 |

Mean raw 6.95, sd 0.13 -> corrected **7.35**.

Via rings (`circle`, clean fits rms <= 2.4 px):

| via | x, y | ring r raw | anti-pad r raw | gap raw | gap corrected |
|---|---|---|---|---|---|
| VU013 (VDD) | 123.3, 86.3 | 8.50 | 15.49 | 6.99 | 7.39 |
| VU021 (VDD) | 123.5, 123.4 | 8.49 | 15.42 | 6.93 | 7.33 |
| VU032 (VDD) | 123.4, 160.2 | 8.51 | 15.45 | 6.94 | 7.34 |
| VU049 (VDD) | 123.7, 199.4 | 8.52 | 15.47 | 6.95 | 7.35 |
| VL008 (P1_16) | 410.5, 396.7 | 8.47 | 15.66 | 7.19 | 7.59 |
| VL025 (J3_12) | 498.8, 514.7 | 8.51 | 15.62 | 7.11 | 7.51 |
| VU037 (U0_RXD) | 391.1, 161.5 | 8.48 | 15.60 | 7.12 | 7.52 |
| VU075 (VDD) | 31.7, 341.8 | 8.47 | 15.68 | 7.21 | 7.61 |
| VL018 (RESET_N) | 545.0, 486.1 | 8.72 | 15.59 | 6.87 | 7.27 |
| VL064 (J3_3) | 404.4, 666.7 | 8.52 | 15.84 | 7.32 | 7.72 |
| VU072 (USB0_RREF) | 359.6, 318.8 | 8.45 | 15.68 | 7.23 | 7.63 |
| VL040 (USB_DM_CONN) | 594.8, 586.1 | 8.57 | 15.64 | 7.07 | 7.47 |
| VU018 (U0_TXD) | 533.1, 97.2 | 8.48 | 15.69 | 7.21 | 7.61 |

Mean gap raw 7.09, sd 0.14 -> corrected **7.49**; anti-pad radius raw 15.60 -> corrected 15.80 (d **31.6**), the
same as F.Cu. Non-circular cut-outs (merged): VU002, VU019, VU030, VU039, VU047, VL005, VL020-VL023, VL029, VL062,
VL063 (see item 8 for VU039 and VL005).

Pour to pour of different nets: none (all B.Cu pours GND). Nearest: the VIN_LDO land group U1.3 / U1.4 / C14.2
against g03 (C14.2 N 6.42 raw, in the land table).

**One value?** Lands 6.96, tracks 7.35, vias 7.49: the same order and size of difference as on F.Cu.

### B2. Cut-out shape around rectangular lands

| land corner | point | pour at (raw) |
|---|---|---|
| R26.2 NW | 98.29, 293.05 | 9.18 |
| R25.1 NE / SE | 77.22, 332.14 / 351.14 | 8.43 / 8.56 |
| C19.1 NW / NE | 271.27 / 290.27, 340.72 | 8.95 / 8.66 |
| C19.1 SW / SE | 271.27 / 290.27, 359.72 | 8.68 / 8.43 |
| R22.1 NW / SW | 349.68, 339.67 / 358.67 | 8.00 / 8.58 |
| R4.1 SE | 479.81, 465.15 | 8.60 |
| C2.1 SW | 479.76, 648.73 | 9.38 |

Mean 8.68; side gap from the drawn edge ~6.8 (photo land edges sit ~0.2 outside the drawn ones on B.Cu): ratio
1.28 -> **square offset with the outer corner rounded r ~2** (same as F.Cu; not chamfered).

### B3. Thermal reliefs (spokes at 0 / 90 deg; no 45-deg spokes on B.Cu)

Relief arcs from the radial cuts: 84 arcs, median raw 9.27 (IQR 9.07-9.61), arc from r 8.45 (ring) to r 17.70
-> corrected gap **9.67**, outer radius 17.90.

| via (GND) | x, y | relief arcs raw (diag) | spokes raw | other directions |
|---|---|---|---|---|
| VU012 | 45.0, 86.5 | 8.27 / 9.31 / 8.94 / 9.14 | W 7.04, E 7.14, N 7.38 | S open (merged reliefs) |
| VU020 | 44.8, 123.9 | 9.41 / 9.67 / 9.38 / 9.02 | W 6.89, E 6.75 | N, S open |
| VU031 | 44.8, 160.7 | 9.23 / 9.68 / 9.51 / 8.64 | W 7.15, E 6.74, S 6.81 | N open |
| VU048 | 44.8, 199.7 | 8.94 / 9.03 / 9.15 / 8.90 | W 7.16, E 7.10, N 6.52, S 6.58 | 4 spokes |
| VL001 | 64.2, 382.9 | 9.13 / 9.44 / 9.39 / 9.28 | W 6.99, E 7.30, N 7.22, S 6.82 | 4 spokes |
| VL030 | 595.0, 535.9 | 9.18 / 9.52 / 8.91 / 8.99 | W 6.71, E 7.29, N 6.77, S 7.05 | 4 spokes |
| VL002 | 171.1, 381.4 | 9.89 / 9.54 / 9.27 / 9.52 | W 5.48, E 7.12, S 7.26 | N gap 15.4 |
| VU068 | 46.0, 302.3 | NW 9.10, SW 9.22 | W 6.74, N 6.88, S 6.64 | E = link to R26.1 |
| VL013 | 179.7, 430.3 | 9.09 / 9.19 / 9.27 | N 6.84, E 6.87, S 6.90 | W: gap 9.6 to a 4.2-wide strip, no spoke |
| VL048 | 41.7, 637.3 | NW 9.36, SW 9.04 | W 7.04, N 6.37, S 6.94 | E runs into U4.7 (16 wide) |
| VL049 | 128.0, 636.8 | NW 9.22, SW 10.09 | W 7.54, N 6.68 | S faces VL058 ring (VIN_LDO), 7.9 gap; E open |
| VU001 | 170.4, 43.0 | NW 8.77, SW 9.45 | W 6.79, N 7.45 | E link to C24.1; S faces VU010 |
| VU054 | 142.5, 249.9 | 9.03 / 8.84 / 9.07 | N 7.07, S 7.16, W (copper) | E open |
| VL009 | 31.2, 410.45 | NE 8.57 | N 6.68, E 6.55 | W, S open (edge side) |
| VL014 | 283.8, 430.0 | SE 9.35, NE 9.50, SW 8.67 | W 6.75, N 6.98 | E, S open (VBUS trace) |
| VU073 | 453.9, 318.9 | NW 8.93, NE 8.98, SW 9.26 | W 6.79, N 7.26 | E, S open |
| VU081 | 390.9, 350.5 | SE 9.61, NE 9.45 | N 7.07, E 6.63 | W gap 13.6, S open (pocket) |
| VL019 | 595.0, 486.6 | SE 9.20, NE 9.50, SW 9.13 | W 6.77, E 6.85, S 6.88 | N: RESET_N trace (ring-trace 7.1) |
| VU027 (piece) | 390.9, 130.0 | 9.31 / 9.13 / 9.17 / 9.08 | W 6.71, E 7.25 | N, S face VU015 / VU037 rings |
| VU057 | 172.9, 256.1 | SE 8.53, SW 9.13 | S 6.91 (only) | W, E, N open |
| VU063 | 265.3, 287.5 | SW 9.07 | S 7.15 (only) | others open / 12-19 |
| VL012 | 337.9, 424.9 | SE 9.40, SW 9.16 | E, S, NE copper | W 10.8, N 13.1 |
| VL052 | 571.3, 635.7 | N 9.54 (r 8.3-17.8) | **none N** | W / E joined by lands (U1.2, C14.1); S open |
| VU056 | 613.4, 249.6 | NW 9.05, W 10.31 | N 6.50 (only) | E, S open |
| VL046 | 152.4, 626.2 | - | solid: copper W-E band 133.5-178.4 (`cut a0`), N to R1.2 | NW / NE / SW open |
| H1 (pad r 70.5) | 97.25, 480.9 | NE 8.7 (r 70.5-79.2) | N 6.73, E 6.66 | S gap 15.4; NW / SW / SE >= 19; W open |

| pad (GND) | x, y | relief gap raw | spokes raw | other sides |
|---|---|---|---|---|
| C19.2 | 280.77, 389.59 | W 8.36, E 8.49, N 8.57 | N 6.78, W 6.52, E 7.02 | S open |
| R22.2 | 359.18, 388.54 | W 7.97, N 9.37, S 8.83 | N 6.53, W 7.06, S 7.60 | E open (pocket, 14.2) |
| R26.1 | 68.42, 302.55 | E 7.02, N 7.78, S 8.78 | N 7.34, S 6.48 | W link to VU068 |
| C14.1 | 590.13, 635.91 | E 9.37, N 9.22, S 9.52 | N 6.50, E 6.32, S 6.15 | W lands (VL052 / U1.2) |
| C2.2 | 489.26, 678.60 | W 8.96, N 7.90, S 8.60 | W 5.89, S 6.90 | E land to VL067 |
| C24.1 | 192.96, 42.93 | W 8.52, E 9.04, N 9.19 | N 6.77, E 7.29 | W link VU001; S open (VU010) |
| J3.24 | 231.36, 577.54 | W 7.98, E 7.55 | N 7.05, W 6.78 | |

Pad relief gap: 19 values, mean raw 8.63, sd 0.57 -> corrected **9.03**. Spokes (vias + pads, 73 values): mean raw
6.87, sd 0.35 (5.48-7.60) -> corrected **6.47**.

Solid joins: VL046 (in a 45-wide W-E band, joined N to R1.2); U4.7 (EP) solid on its N side (zoom 5, no gap; the
W / E sides face the VL048 / VL049 reliefs); U4.6 and R1.2 called solid by the reading (not re-measured).
Note: C24.1, called "solid" by the netlist reading, has relief gaps 8.5-9.2 on three sides with N and E spokes.

Fewer spokes than pour directions:
- VL013 (179.7, 430.3): W, relief gap 9.6 to a 4.2-wide strip of g01 (between VL013 and H1's relief).
- VL052 (571.3, 635.7): N, relief 9.5, no spoke.
- VU056 (613.4, 249.6): W, relief 10.3; the whole top-right pour hangs on VU056's single N spoke (6.5).
- H1: S (gap 15.4) and NE (8.7) without spoke; only N and E spokes.
- VU057, VU063: one spoke S each (W / E / N open, not missing).

### B4. Edge pull-back

| side | sampled | edge raw | pull-back raw | corrected (raw + 0.2) | note |
|---|---|---|---|---|---|
| top (g01 band) | x 90-320 | y 16.60 (x 90) .. 15.14 (x 320) | 15.1-16.6, mean 15.8 | 16.0 | tilted -0.33 deg (as F.Cu) |
| top (top-right pour) | x 540 / 552 | y 14.47 / 15.16 | 14.5-15.2 | 15.0 | curves into the corner from x ~560 |
| left (g01) | y 90-640 | x 16.58-17.88 | 16.6-17.9, mean 17.4 | 17.6 | no pour edge y 415-540 (H1 relief) |
| right (g03) | y 460-640 | x 626.74-627.51 | 17.5-18.3, mean 17.85 | 18.05 | no pour at the right edge for y 255-455 |
| bottom (g04) | x 420-560 | y 707.47-708.50 | 16.5-17.5, mean 17.0 | 17.2 | tilted +0.42 deg |
| bottom (g01, x 85-220) | | y 705.7-712.3 (rms 1.9, items close) | ~13-19 | | uneven; pour stops at y ~690 for x 40-55 |

Corners (same method as F.Cu): top-left 63.39 / 64.07 / 64.18 / 63.77 (195-240 deg) -> r 63.9 raw (63.7 corrected),
61.1 at 255 deg; top-right 61.2 / 61.2 / 62.3 / 64.8 / 63.9 (not concentric; best circle centre (569.7, 80.1) r 59.7,
residual 1.1 - same shape as F.Cu); bottom-right 62.3 / 63.0 / 61.9 / 63.8 / 63.6 -> r 62.9 (62.7 corrected);
bottom-left 61.2 / 61.4 at 135 / 150 deg (r 61.3 raw, 61.1 corrected, pull-back 18.9), the pour then stops at
y ~690 (`edges` x 40: copper to 690.27) instead of following the edge.

### B5. Narrowest pour copper

| place | x, y | command | raw | corrected (-0.4) |
|---|---|---|---|---|
| strip between VL013's relief and H1's relief | 159.7, 430.3 | cut a0 | 4.18 | 3.78 |
| strip E of R26.1 (between its relief and R26.2) | 88.5, 295.5 | cut a0 | 4.63 | 4.23 |
| g02 strip between the VBUS trace and R22.2's relief | 339, 380 | cut a0 | 4.73 | 4.33 |
| top-row finger between C24.1 and C24.2 | 211.7-216.6, 36 | edges | 4.96 | 4.56 |
| between the VU021 and VU032 anti-pads | 123.4, 141.8 | cut a90 | 5.62 | 5.22 |
| between the VU013 and VU021 anti-pads | 123.3, 104.9 | cut a90 | 6.40 | 6.00 |
| g01 strip between VU032's anti-pad and the TMS trace | 139, 150 | cut a0 | 6.76 | 6.36 |
| g03 neck between R4.1 and R4.2 | 482, 474 | cut a90 | 6.84 | 6.44 |

-> zone minimum width **<= ~3.7**.

### B6. Free edges

- Bottom-left: g01 stops at y ~690 for x 40-55 (35 mil above the edge) and runs at y ~700-712 further east,
  uneven around the U4 / L27 lands.
- Right side y 255-455: no pour; the g03 top boundary at (608-622, 456-475) runs at ~43 deg (`edges` points
  (609.2, 468), (615, 462.3), (622, 456.0)) parallel to the RESET_N trace's diagonal (a clearance edge).
- Top-right pour: west and south edges are clearance edges (traces, the U0 / P2_6 vias); its east side at
  y 90-210 is the merged anti-pads of VU019 / VU030 / VU039 / VU047.
- Corners where straight edges meet: square with ~2 mil rounding (estimate, as F.Cu).

### B7. Fill style, islands, stains

- Solid fill.
- Pieces joined through one item only: the top-right pour (x 520-628, y 14-257; VU056's N spoke, 6.5 raw); the
  VU027 piece (x 358-447, y 106-169; VU027 spokes W 6.71 / E 7.25); the VU045 strip (x 336-462, y 165-202).
  No copper piece touching no pad / via found in the areas viewed (not an exhaustive scan).
- The H1 drill hole on B.Cu shows a light rectangle (inside the hole); it breaks `circle` fits around H1, so H1
  was measured with cuts. Scratches give sub-mil plateaus (R26.1 / R19.1 scans).

### B.Cu proposed rule values

| rule | value (corrected) | spread / outliers |
|---|---|---|
| clearance to rectangular lands | 7.0 | sd 0.27; top-row fingers 5.8-6.4 (C24.2, R9.1, R9.2) |
| clearance to tracks | 7.35 | sd 0.13 |
| clearance to via rings / anti-pad | 7.5 / d 31.6 | sd 0.14 |
| (single value if one is wanted) | ~7.25 | all types within 0.3 |
| thermal gap | via 9.7, pad 9.0 | IQR 9.5-10.0 (via) |
| spoke width | 6.5 | 5.1-7.2 |
| spoke angle | 0 / 90 deg | |
| edge pull-back | top 16.0, left 17.6, right 18.05, bottom 17.2 | tilted top / bottom edges |
| corner arcs | top-left r 63.7, bottom-right r 62.7, bottom-left r 61.1; top-right traced | |
| minimum width | <= 3.7 | |
| cut-out corners | square with ~2 mil rounding | |

---

## 8. Where one rule per layer will not reproduce the photo

Both layers:
1. **Object types**: via clearance 7.5 vs land 6.9 vs track 7.3 (above). One zone clearance will be 0.3-0.4 off
   for one type; a via-specific rule (KiCad custom rule for via - zone) would remove most of it.
2. **Land cut-out corners** are square (rounded ~2-3); KiCad's rounded clearance corners put pour 1.5-2 mil closer
   at every rectangular land corner. Small, everywhere.
3. **Pull-back is not one value and the pour edges are not parallel to the outline**: top 15-16, left 17-17.5,
   right 17.5-18, bottom 17-18.5; the top edge tilts -0.32 deg and the bottom +0.4-0.5 deg on both layers. The
   top-right corner is not an arc about the outline centre (r 61.1-65.0) on both layers. Trace them.
4. **Relief gap** (~9.5) is larger than the clearance; reliefs of neighbouring GND items merge into one dark
   area (left columns of both layers): KiCad does the same, no shaping needed.

F.Cu:
5. No pour (outline must exclude): (a) x ~578-627, y ~262-357 around C9.2 / VU070 and C10.2 / VU077 - each joined
   only by one 6-mil spoke W to a 6-10-wide strip at x 565-576; (b) x ~185-420, y ~605-660 (J2.MP lands and the
   J3 vias VL044-VL057): the pour's top edge follows the J3 via anti-pads and runs 9.0 (left J2.MP) and 11.8
   (right J2.MP) below the J2.MP lands, more than the land rule; (c) the whole area west of x ~170 below y ~330
   except the VL028 piece, H1 and F03; (d) right edge y ~255-360.
6. Gaps clearly larger than the rule: VL059 N 13.2 (relief 10); VU078 N 14.2 / S 15.8 (the dark finger
   (155-180, 335-345) and the area below); J2.MP S sides above; VU002 SE 21 (merged with VU009 / DBGEN).
7. Spoke / join exceptions: VU054, VU056, VU077 have no spoke of their own (GND only through their land link)
   although pour copper is at relief distance N / N / S; VU057 (with U2.A4 / A5) stays separate from F05 (SW
   relief, no spoke); single-spoke joins C9.2, C10.2, C21.2, H1 (E), VL028 (S); VU068 two spokes (W, N) at the
   pour corner; U2.K6 solid into F15.
8. Thin necks a 4-mil minimum width would delete: (105, 142) 3.86 corrected, (105, 105) 4.70.

B.Cu:
9. No pour (outline must exclude): the U5 / BGA trace area x ~160-500, y ~60-290 (except the VU027 piece and the
   VU045 strip); the right side x ~595-645, y ~255-455; the bottom-left below y ~690 for x 40-150.
10. **Pocket in g02 around VL005 / VL008** (x ~369-430, y ~358-412): bare laminate reaching r 20.8 (W), 27 (N),
    22 (NW), 30 (SW) from VL005 against an anti-pad of 15.6 (`cut --dark` 0 / 90 / 45 / 135 from (389.8, 385.8));
    it joins R22.2's east side (14.2 gap, `cut --dark` (373, 388.5)) and VU081's south side. Needs a keep-out or an
    outline notch.
11. Top-right pour: VU039's anti-pad is r 19.2 N / S (`cut --dark a90`, gap 10.8 vs 7.1), merged with VU030 /
    VU047 into one dark band at x ~595-630, y 90-210; the pour is joined to the board only by VU056's single N
    spoke (VU056 W relief without spoke).
12. Missing spokes: VL013 W, VL052 N, VU056 W, H1 S / NE (only N and E spokes). Solid: VL046 (W-E band), U4.7.
13. Tighter than the land rule (~1 mil): top-row g01 fingers next to C24.2 (W 5.4-5.7 raw), R9.1 E 5.9, R9.2 W 6.0;
    the C24.1 - C24.2 finger is only 5.0 wide. A 7.0 rule would narrow these fingers to ~3-4 mil.
14. Thin necks: (159.7, 430.3) 3.78 corrected, (88.5, 295.5) 4.23, (339, 380) 4.33, (214, 36) 4.56.

## Doubtful / not done

- Free-edge corner radii and the cut-out corner rounding radius are visual estimates (zoom 9-20), backed only
  indirectly by the corner-diagonal cuts.
- Pad relief gaps of 0402 lands were read on the corner lines (beside the spokes); the four corner arcs of each
  land were not fitted.
- Island search was visual on overview crops, not exhaustive.
- The netlist reading's "solid" for C24.1 (B.Cu) and "A3 joined directly" (F.Cu) disagree with the cuts (reliefs
  with spokes); U4.6 and R1.2 solid not re-measured.
- B.Cu bottom pull-back west of x 220 is uneven (rms 1.9 on the edge fit): not a single value there.
