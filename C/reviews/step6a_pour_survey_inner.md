# Board C step 6a -- pour-rule survey of the inner layers In1-In4, agent `zsi`, 2026-11-27

Report only (no project file changed). Spots chosen on `view.py` crops (`work\C\views\zsi\*.png`), numbers from
`tools\measure.py C ...` (registration applied). Helpers in `work\C\views\zsi\` only run measure.py at my listed points
(`mb.py`, specs `*.spec`, outputs `*.out`) or do arithmetic on its numbers (`ana1-5.py`, `gen*.py`: radii, centre offsets,
means, a least-squares circle through my own edge points). **Design = raw + offset** for copper, **raw - offset** for gaps:
In1 / In4 0 (+-0.3), In2 -0.5, In3 -0.7 (a gap / dark disc reads +0.5 / +0.7 in design; a pull-back, one copper edge, +0.25 / +0.35).

## Method
- Via surroundings: `edges` along 2 (planes: 0 / 90 deg, +-22 / +-18) or 4 (In2 / In3: 0 / 90 / 45 / 135, +-22) diameters
  through the drawn centre of **every** via (137 x 4 layers); per side the outer clearance edge and the inner object edge
  (relief disc / pad r 7-10.8, barrel r 3-6.8). Spokes: `cut --len 5-6` across each spoke at r 12.5 (planes, diagonals)
  / 12.9 (In2 / In3, N E S W) on every joined via. `circle` was not usable (the hole speck becomes its first circle).
- Slot: `cut --dark` across each piece (46 cuts) + `edges` at corners / ends. Pull-back: `edgeline --len 10` in 3-7 pieces
  per side and layer, `edges` along radial rays (every 6 deg, fixed `--thr` = mid level 160-170) on the two left arcs,
  diagonals / profiles at the right corners. Holes: `edges` along 4 diameters of TH1 / TH2 / H1-H5 / VW027 per layer.
- Necks: `cut` at the midpoint of every via pair < 36 apart (planes, 68 pairs per layer), `cut` / `width` at listed necks.
- Note: `vias.txt` lost its first line (BOM): VW027 is missing from the batch tables; measured on its own (section 2).

## 1. Plane reliefs, In1 / In4 (all 33 + 20 joined vias)

| layer | type (vias) | relief disc d | outer d | gap (outer - disc) / 2 | disc centre - drawn centre |
|---|---|---|---|---|---|
| In1 | L (28) | 20.27 sd 0.60 (n54) | 35.04 sd 0.94 (n42) | 7.38 sd 0.62 | x 0.00 sd 0.35, y -0.14 sd 0.41 |
| In1 | S (5: VW009 VW014 VW025 VE033 VE036) | 18.51 sd 0.25 (n10) | 33.38 sd 0.58 (n6) | 7.41 sd 0.32 | x -0.09, y 0.02 |
| In4 | L (15) | 20.27 sd 0.29 (n30) | 35.26 sd 0.84 (n16) | 7.47 sd 0.56 | x -0.01, y 0.18 |
| In4 | S (5: VCE005 VW019 VW020 VE032 VE035) | 18.23 sd 0.50 (n10) | 33.73 (n7; 32.6-33.2 unmerged) | 7.5 (unmerged) | x 0.08, y 0.25 |

- **Drill-based** (S - L = -1.9 / -1.6, as the drills 6.2 / 8.05): disc d = finished hole + 12.2, outer d = hole + 27.1;
  against the 16.25 via pad: copper ring 2.0 (L) / 1.1 (S) outside the pad, relief gap 7.4, outer gap from the pad 9.45 (L) / 8.65 (S).
- **Centred on the via artwork** (drawn centre, 0.0 +- 0.4), not on the drilled hole. Outer edge = concentric arcs.
- **Spokes on the exact diagonals**: In1 131 of 132 found, width **5.41** sd 0.62, angle - 45/135/225/315 = **-0.14** sd 1.56;
  In4 79 of 80, **5.37** sd 0.59, **0.00** sd 1.28. Raw = design. No R via joins a plane.
- Spokes missing / clearly off (crop or neighbour named by the reading): In1 VE005 NE none (VE002's anti-pad); VE012 NE 3.21 / SE
  3.56 and VE013 SW 3.51 / NW 3.56 (the two reliefs 23.4 apart share their facing gap bars: spokes narrowed); VE036 NE 3.69, VE027
  SE 3.44 (scratch splits), VE018 SW 4.17, VE010 NE 7.27. In4 VE007 SE none (VE008's anti-pad), VW020 SW 3.89 (VW024's anti-pad),
  VE004 NW 3.33 / VE025 NW 3.86 (scratch splits), VE023 SE 7.05, VCE005 SE 6.73, VW019 NW 6.72. Merged gap bars as the reading lists them
  (e.g. VCE031 W, VE012 / VE013, VCE030 / VE032 / VE035 into the In4 slot, VCW002 / VCW001 / VCE001 N into the top pull-back).

## 2. Plane anti-pads, big holes, VW027

| layer | L | S | R (VE015-017) | centre - drawn centre | barrel d (L / S) |
|---|---|---|---|---|---|
| In1 | 27.24 sd 0.70 med 27.18 (n125) | 25.56 med 25.31 (n49) | 27.2-27.8 | x -0.03 sd 0.37, y -0.07 sd 0.42 | 10.0 / 8.3 (centre +0.4, +1.5) |
| In4 | 27.14 sd 0.82 med 27.02 (n138) | 25.39 med 25.26 (n40) | 27.45 (n4) | x -0.04, y 0.07 | 10.6 / 8.8 (centre +0.5, -0.5) |

- Anti-pad = finished hole + **19.2** (L 27.2, S 25.3): a **hole clearance 9.6**, centred on the artwork (the barrels read 0.4-1.5 off).
- **VW027** (R, L drill): In1 25.18 / 26.02 / 25.28 / 24.66 (4 diameters, mean **25.3**, barrel ~8.8 = S-like); In4 27.32 / 27.36 /
  27.05 / 27.18 (**27.2**, barrel ~10.6 = L-like); In2 ~33 (W side merged), In3 32.5 / 33.0 / 33.7 / 32.5 (**32.9** = R-like).
- Big holes (mean of 4 diameters; "merged" = no copper between the anti-pad and the pull-back on that side):

| hole (finished d) | In1 | In4 | In2 | In3 |
|---|---|---|---|---|
| TH1 (41.3) | 56.6 (N: 1.76 copper sliver to the top pull-back) | 57.2 (N sliver 1.5) | 74.5, N merged; light ring d ~43 (barrel) | ~74, N merged; ring d ~43 |
| TH2 (41.3) | 56.8 (54.6-58.3, centre ~(+1.1, +1.3)) | 57.3 | pad **61.6 / 62.0** raw, clearance 74.5-75.2 | 75.0 (no pad) |
| H1 (61.4) | 76.8 | 76.8 | ~111.5, N merged | 110-116, N merged |
| H2 | 77.2 | ~77.5, S merged into the slot (section 3) | ~112, N / E merged | ~111, E merged |
| H3 | 77.9 | 77.6 | ~111-112, E / S merged | ~112.5, E / S merged |
| H4 (41.0) | 57.1, W merged | 57.2, W merged | 58.8, W merged | 58.1, W merged |
| H5 | ~57, W merged | 56.8 (W 1.2 sliver) | ~59.8, W merged | ~59, W merged |

Planes: big holes = hole + ~16 (TH 7.8, H1-H3 7.95, H4 / H5 8.05 from the hole edge), **not** the vias' 9.6.
In2 / In3: TH and H1-H3 = their F / B pad + 2 x ~6.8-7.3 raw (TH 61.2 + 13.5; H1-H3 96.9 + 14.6), with or without an inner
pad; **H4 / H5 are not** (56.7 pad + 2 x 1.0; = hole + 17.8-18.8).

## 3. In4 split slot (g01 VDD north / g02 +2V8 west-south-east)

| piece | axis (cut centres) | width raw = design (n) | note |
|---|---|---|---|
| s1 | x 421.4-421.8, y 25 -> 131 | 21.35-21.60, mean 21.46 (5) | T-junction into the top pull-back (dark from y 0 to 40 at x 421) |
| s2 | x - y 290.4-290.8 (exact 45), to VW013 | 20.3-21.5, mean 21.0 (4, across) | VW003 (421.4, 144.8) on s1's line, its anti-pad in the corner |
| s3 | y 254.4-254.5, x ~545 -> 580 | 10.8-11.3 (3) | from VW013 on the slot is ~11 wide |
| s4 | x + y 834.6-834.9 (NE 45) | 11.5 (2) | |
| s5 | x 602.4-602.6, y 232 -> 177 | 11.3-11.6 (3) | |
| s6 | y 176.5 (U top) | 12.4 at x 641; 19.7-19.8 at x 625-633 | VCW016's N gap bar merged into it |
| s7 | x 661.5-662.0, y 177 -> 325 | 10.9-11.8 (6) | VCW013 / VCW021 / VCW027 on the axis |
| s8 | x + y 986.9 (SW 45) | 10.1-11.0 (3) | VCW030 / VCW031 anti-pads merged at (630, 360); ends on VCW033 |
| s9 | x - y 183.9 (SE 45) | 11.2 (2) | |
| s10 | y 423.0-424.0 (0.07 deg drift), x 607 -> 1159 | 10.2-11.9, mean ~11.3 (13) | VCW036 / 037, VCE032-035, VE037 / 038 on it |
| s11 | x 1159.3-1159.4, y 423 -> 180 | 10.9-12.0, mean 11.45 (8) | |
| s12 | x + y 1338.9-1339.1 (NE 45) | 11.3-11.6 (3) | |
| s13 | y 123.1-124.1, x 1215 -> right pull-back | 11.1-12.1 (5); 13.9 at x 1215; 16.0 at x 1300 | T-junction into the right pull-back; H2's anti-pad merges at x ~1285-1305 |

- Main slot **11.3 +- 0.4** (n 46, 10.1-12.4); the first part (s1 + s2) **21.0-21.5**, about twice.
- Every piece at 0 / 45 / 90 (axis spreads 0.1-0.4). Corner points (axis intersections): (421.5, 130.9), s2 -> VW013 (passes 3.3 off
  its centre), (580.3, 254.5), (602.5, 232.3), (602.5, 176.5), (661.7, 176.5), (661.7, 325.2) ~VCW027, (585.4, 401.5) = VCW033,
  (607.4, 423.5), (1159.35, 423.5), (1159.35, 179.65), (1215.4, 123.6). The slot runs through via anti-pads (they merge into it).
- Corner shapes: the U's top-left (602.5, 176.5) is **rounded** (one diagonal ray: outer edge ~12 inside the sharp corner ->
  outer R ~26-29, inner R ~14; crop `slot1.png`); the other corners look 45-degree / sharp on `slot1-3.png` (not measured).

## 4. Edge pull-back per outline segment (raw; mean of the pieces, range = piece means)

| segment | In1 | In2 | In3 | In4 |
|---|---|---|---|---|
| top y 0 (x 130-1240, 7 pieces) | **24.66** (24.25-24.99) | **25.77** (25.50-26.16) | **25.79** (25.53-26.16) | **25.18** (24.78-25.51) |
| bottom y 472.01 (x 330-1240) | **17.77** (17.58-18.12) | **18.4** (17.7-18.6, 8 spots) | **18.0** (17.5-18.9) | **17.62** (17.34-18.16) |
| bottom x 200-330 | 18.7-19.9 (rising toward the bl corner) | 18.8-19.7 | 18.9 | 18.2 |
| left x 0 (y 226-246 / 318-322) | 16.49 / 18.42 | 17.0 / 16.6 | 16.68 / 16.63 | 16.65 / 16.53 |
| right x 1371.84 (y 140-340) | **16.14** | **17.30** | **17.23** | **16.77** (16.92 / 16.61) |
| right near the top (y 30) / bottom (y 440) | 16.99 / 16.52 | -- (H2 / H3 merged) | -- | 17.27 / 16.48 |

- Fit directions of the straight pieces 0.0-0.3 deg (photo distortion level). Top pull-back is ~7 larger than the other sides on every layer.
- **Right corners** (In1 / In4): the diagonal rays and the y 30 / y 440 profiles fall on the two pull-back lines: sharp, or a radius
  < ~5 (not resolvable). On In2 / In3 H2's / H3's clearances merge with both edges there (no pour corner).
- **Top-left arc: an own arc, not concentric** with the outline (R 117.1 about (117.1, 117.1)): pull-back from the outline arc
  24-25 at its left end (a181), rising to **37.4** at a229-a235, 31-32 at a265. Circle through my edge points: In4 centre
  **(153.4, 160.0) R 136.0** rms 0.17 (15 rays), tangent to x 17.4 / y 24.0; In1 (149.3, 157.9) R 132.1 rms 0.19 (11 rays); In2 / In3
  scattered by scratches and H1's clearance (it merges with the top pull-back at x ~120-170): their ray pull-backs read In4 + 0.5-1.5.
- **Bottom-left: follows the photos' cut**, no single arc (fits rms 0.3-3, centres disagree). Pull-back from the outline arc
  (R 150.25 about (150.25, 321.76)) per ray a91 / 97 / 103 / 109 / 115 / 121 / 127 / 133 / 139: In1 20.5 / 19.3 / 15.8 / 12.2 / 8.8 / 7.2 /
  6.5 / 5.6 / 5.4; In4 18.3 / 17.6 / 15.3 / 11.8 / 9.8 / 10.1 / 11.4 / 9.4 / 7.8; In2 18.5 / 19.2 / 15.5 / 12.2 / 8.6 / 7.9 / 11.2 / 13.5 / 8.6;
  In3 18.7 / 17.9 / 15.9 / 12.2 / 13.6 / 13.9 / 14.0 / 10.6 / 8.7 (ragged edges: chipped). a145-a163 = H5's anti-pad merged with the
  pull-back (every layer); a169 / a175 14.0-14.4 / 16.2-16.9 (the left edge). Points in `work\C\views\zsi\ana4.txt`.

## 5. Planes: narrowest copper, free edges, islands, fill
- Neighbouring via pairs (< 36 apart, cut at the midpoint): In1 53 of 68 pairs keep copper, 15 merged; at the BGA pitch 30-33.5 the
  neck is **3.57 sd 1.56** (In1, n48) / **4.17 sd 1.48** (In4, n50); two L anti-pads at 31.5 leave 4.3; anti-pad + relief leave
  **0.4-1.8 slivers** (In1: VCE019-VCE020 0.66, VCW026-VCW027 0.74, VCW007-VCW010 0.82, VCW010-VCW011 1.02, VCW012-VCW015 1.11, VE001-VE003
  1.70; In4: VCE012-VCE013 0.74, VCE010-VCE012 1.11, VCE009-VCW015 1.21, VCW027-VCW031 1.43, VE001-VE002 1.56; list in `neck.out`).
  None carries a join (the planes stay connected round them).
- Slivers at the edges: TH1's anti-pad to the top pull-back 1.76 (In1) / 1.5 (In4); H5 W 1.2 (In4; H4 / H5 elsewhere merged with
  the left pull-back, the light ring at r 20.3-21.7 there is the barrel); In4 H2 / slot:
  merged over x ~1285-1305, slivers beside it (1.4 at x 1300, crop `q8_in4_h2slot.png`).
- Narrowest join-carrying plane copper: In4's strip under the y~423 slot (15.0-15.8 per the reading) and the relief spokes (5.4); the
  In4 U finger (g02, VCW016 only) is open to the south. Free edges: only the slot and the pull-back. No island; solid fill on both.

## 6. In2 / In3 clearances by object type (all vias measured; medians robust to merges)

| object | In2 raw | In2 design | In3 raw | In3 design | n / note |
|---|---|---|---|---|---|
| (a) other-net via pad -> pour | gap med 7.20; clearance d med 31.0 | **7.6** (d 31.5) | gap med 7.33; d 31.5 | **8.0** (d 32.2) | 21 / 29 pads; pad d 16.76 / 17.28 raw = 16.25 design |
| (b) track -> pour (one side) | 6.69 sd 0.65 (5.20-7.91) | **7.2** | 6.60 sd 0.80 (4.72-8.01) | **7.3** | 74 / 38 spots, table below |
| (c) bare via (no pad) anti-pad d | L 31.04, S 31.04 (med), R ~33.0 | **31.5**, R 33.5 | L 30.96, S 30.82, R ~33.1 | **31.6**, R 33.8 | 57 L + 26 S / 55 + 22; centre on the artwork (In2 -0.10 / +0.09, In3 -0.53 / -0.14) |
| (d) TH (no pad / TH2 pad) | 74.5-75.2 | 75.0-75.7 | 74-75 | 74.7-75.7 | pad-based: 61.2 + 2 x 6.8 |
| (d) H1-H3 / H4-H5 | ~111.5 / 58.8-59.8 | ~112 / 59.3-60.3 | ~111-113 / 58.1-59 | ~112 / 58.8-59.7 | section 2 |

- **One knockout for every via on In2 / In3, pad or not**: d = its outer ring + 2 x ~7.6 design (S / L 16.25 -> 31.5; R 18.5 -> 33.7). As a
  hole clearance (KiCad, removed pads) that is L 11.7, S 12.65, R 12.8.
- Pour -> track and pour -> pad are **two values only by ~0.4-0.7** (In2 7.2 / 7.6, In3 7.3 / 8.0), about one sd of the track gaps.

| x | y | cut angle | raw (side) | design | note (group) |
|---|---|---|---|---|---|
| 320 | 200-410 (6) | 0 | W 7.23-7.79 / E 5.20-6.29 | W 7.7-8.3 / E 5.7-6.8 | i2g02: channel symmetric about x 319.5, trace at 320.3-320.7 |
| 450-590 | 311 (5) | 90 | N 6.60-7.91 / S 5.38-6.33 | N 7.1-8.4 / S 5.9-6.8 | i2g03 |
| 720-900 | 59.5 (5) | 90 | N 6.53-6.98 / S 7.15-7.73 | | i2g09 (L): N = pour, S = island i2g10 |
| 944 | 130-320 (5) | 0 | W 6.62-6.82 / E 7.06-7.81 | | i2g09 x 944 |
| 1005-1215 | 240.6 / 351.2 (6) | 90 | 6.28-7.27 | 6.8-7.8 | i2g12 wide; diagonals 6.45-7.13 (135) |
| 1196.5 | 200-260 (3) | 0 | W 5.31-5.42 / E 5.78-6.67 | W 5.8-5.9 | i2g13 wide (VIN): narrow channel |
| 835-875 | 440.7 (3) | 90 | S 5.92-6.96 | 6.4-7.5 | T_e -> bottom strip |
| 860-1030 | 61 (4) | 90 | N 6.45-7.32 | 7.2-8.0 | In3 g02 -> top band (S side = H2, netless) |
| 1141 | 200-305 (4) | 0 | E 6.12-7.80 | 6.8-8.5 | In3 g06 wide |
| 960-1040 | 148.6 (3) | 90 | S 5.49-6.51 | 6.2-7.2 | In3 g06 wide |
| 526.5 / 547.5 | 300-370 (6) | 0 | g11 W 7.55-8.01 / E 6.44-6.63; g10 W 6.77-7.20 | | In3: the strip between them (T3017) |
| 620-680 | 157-217 (3) | 135 | SW 6.18-7.60 / NE 5.03 | | In3 g07 |
| 720 / 750 | 306 / 311 | 90 | 4.83 / 6.35 | 5.5 / 7.1 | In3 g13 -> P_S |
| 741 | 230 | 0 | 4.72 | 5.4 | In3 g14 -> P_S |

## 7. Joins of the pours' own vias (In2 / In3: every GND via)
Relief (diagonals of the joined vias): In2 outer d med **34.7** raw (35.2 design), pad d 17.1 raw, gap med 8.78 raw (**9.5** design from
the 16.25 pad); In3 outer **34.3** (35.0), gap 8.62 (**9.35**). S = L within the scatter (S med 35.8 / 36.0 with merges).
Spokes N / E / S / W, width at r 12.9: In2 **~7.3 raw (6.8 design)**, In3 **~7.4 raw (6.7)**, centred on the axes (offsets <= 0.5).

| via | In2: spokes (raw w) | In3: spokes (raw w) |
|---|---|---|
| VW009 | N 7.65, E 8.95 | N 7.97, E 6.83, W 7.62 |
| VW014 | N S E 7.5-7.9, **W 4.17** | N E W 6.8-7.7, **S 3.12** |
| VW025 | E 6.65 (only join, into its island) | **W / E as wide as the band** (N / S = VW021-024's band and VW026's anti-pad; reading: "solid") |
| VCW001 | E 6.80, S 7.54, W 7.47 (N = pull-back) | S 8.50, **E 3.38, W 4.77** (narrowed by the top pull-back) |
| VCW006 / VCW020 / VCW033 | W N S / W N / 4 spokes, 7.0-7.7 | 4 / W neck 6.43-7.73 / S E W, 6.5-8.3 |
| VCE001 | E 7.18, W 6.74 (the top strip's only W-E link; cut 7.96 / 7.32 at x 875 / 905) | E 7.32, W 6.99 (cut 7.36 / 7.01): **the only join of g01's W and E halves** |
| VCE002 | **E link 7.42 only**, C-relief whose N side merges with the DBGEN channel | N 7.31, E 7.48 |
| VCE016 / VCE021 | S E W 7.2-7.6 / S E W 6.9-7.3 | S E W 7.2-8.4 / S E W 7.5-8.2 |
| VCE031 / VCE034 | S neck 6.89 (= a spoke) / N 7.20 | -- / N S W 6.9-8.1 |
| VE005 / VE006 | S W 7.1-7.2 / 4 spokes 7.1-7.8 | -- / N E 7.1-7.9 |
| VE010 / VE011 | N E W 7.4-7.8, **S 3.24** / 4 spokes 7.0-7.6 | 4 spokes 7.5-7.8 / S E W 7.3-8.1 |
| VE012 / VE013 / VE014 | S 7.35 / S E 7.2-7.6 / 4 spokes 7.0-7.4 | S 7.20, **W 4.37** / **N 5.39**, S E 6.2-7.2 / S W 6.5-7.5 |
| VE018 / VE019 / VE020 | N E W 7.1-7.2 / N W 7.3-8.0 / **N 5.40, S 5.23, E 10.82** | **solid** (crop `q5`) / N S W 6.8-7.5 / N S 6.4-7.3 |
| VE027 / VE029 | 4 spokes 7.0-7.6 / E W 6.9-7.3 | 4, **W 4.67**, S 6.13 / N W 7.3-8.0 |
| VE033 / VE036 / VE037 | N E 7.0-7.1 / S E 6.7-7.3 / 4 spokes 7.1-7.4 | N E 7.0-7.4 / E 5.81 (+ S 4.58?) / E W 6.8-7.3, **N 3.22, S 4.64** |
| VCW022 / VCW033 (In3 islands) | -- | S W 7.6-7.7 / S E W 7.2-7.3 |

Spokes match the agreed reading's lists everywhere; bold = narrower / wider than ~6.5-8.3 raw (cut short by a neighbour's clearance,
the pull-back or a scratch: worth one look each).

## 8. Pours: narrowest copper, islands, netless copper, fill
| x | y | command / angle | raw | design | note |
|---|---|---|---|---|---|
| 840-900 | 448.5-453.4 | cut 90 / edges | 4.96-5.07 | **4.5** | In2 bottom strip under T_e (P's south link x 310-970); 6.00 (5.5) at x 440, 8.5 at x 340 |
| 688 | 56.9 | cut 90 | 6.52 | 6.0 | In2 neck under VCW002's clearance |
| 402.5 / 425 | 140 / 297.7 | cut 0 / 90 | 6.78 / 7.43 | 6.3 / 6.9 | In2 necks to the region inside i2g02 |
| 875 / 905 | 38.5 | cut 90 | 7.96 / 7.32 | 7.5 / 6.8 | In2 top strip = VCE001's W / E spokes |
| 769 | 74.2 | cut 90 | 7.42 | 6.9 | In2 i2g10's link to VCE002 |
| 619.5 / 616 | 262.8 | cut 90 | 6.43 / 7.73 | 5.7 / 7.0 | In3 VCW020's W neck |
| 878 / 903.8 | 38.4 | cut 90 | 7.01 / 7.36 | 6.3 / 6.7 | In3 VCE001's W / E spokes (W-E join) |
| 536.5 | 300 / 330 / 360 | cut 0 | 3.28 / 4.35 / 4.29 | 2.6 / 3.65 / 3.6 | In3 strip between g11 and g10 = P_33's dead-end finger (drawn as T3017) |

- **In3 "H2" (no net)**: straight run axis y 73.3-73.6 (x ~836 -> 1046), width 8.55-9.55 raw (mean 9.05, **8.35 design**, n5); diagonal leg
  axis x + y 908.9-910.5, 6.33-6.81 raw (mean 6.54, **5.8 design**; one 4.58 scratch); W end **rounded**, tip (772.7, 133.3); E end at x
  ~1045.9, at x 1046 only y 69.7-73.3 left: square end with the **SE corner chamfered** (crop `q10`). Gaps: g02 above 5.63-6.38 raw
  (6.3-7.1 design), g03 below 5.94-6.33 (6.6-7.0); diagonal 5.95 / 5.99 (wsi).
- **In3 P_E1 (floating, no via)**: x 766-795 at y 220, y 175.5-249.5 at x 783; NE finger axis x + y 966.4-967.1, 9.7-11.1 raw wide, rounded
  tip ~(832, 134). VCE018's pad 6.25 below (wsi).
- GND islands holding one via: In2 VW025's island (x ~335-428 at y 395, y 382-429 at x 390); In2 i2g10 (VCE002 E link, VCE016 S E W);
  In3 P_S (y 250: x 668-715; x 700: y 241.6-281; reading bbox x 640-797, y 200-303; VCW022), P_33 (y 410: x ~540-650; x 600: y
  398.6-433.7; VCW033; + the finger above). In2's pale patch (780-790, 350-370): level 153 vs copper 237 / laminate 133: see-through, no copper.
- Free edges (no object causing them; to trace): In2 the U2 laminate field (x ~640-860, y ~60-445), In3 the laminate areas of the BGA
  field and south row (x ~640-860, y ~400-426), In3 below g11 at x 575-797 (no pour between g11 and the bottom edge). Solid fill everywhere.

## 9. Proposed values (design units)
| item | In1 | In4 | In2 | In3 |
|---|---|---|---|---|
| via anti-pad (no join) | hole + 19.2 (L 27.2, S 25.3, R as L; VW027 25.3) = hole clearance **9.6** | same | ring + 2 x **7.6** (S / L 31.5, R 33.7) | same (31.6 / 33.8) |
| via relief | disc hole + 12.2 (L 20.3 / S 18.4), outer hole + 27.1 (35.15 / 33.55), spokes **5.4** at 45 deg | same | outer 35.2 (gap **9.5** from 16.25), spokes **6.8** N E S W | outer 35.0 (gap 9.35), spokes **6.7** |
| pour -> other-net pad | -- | -- | **7.6** | **8.0** (7.8 on In3's pad reading) |
| pour -> track | -- | -- | **7.2** | **7.3** |
| TH / H1-H3 / H4-H5 | 56.6-56.8 / 76.8-77.9 / 57.1 | 57.2-57.3 / 76.8-77.6 / 56.8-57.2 | 75.0 / ~112 / 59.3-60.3 | 74.7-75.7 / ~112 / 58.8-59.7 |
| pull-back top / bottom / left / right | 24.7 / 17.8 / 16.5 / 16.1 | 25.2 / 17.6 / 16.6 / 16.8 | 26.0 / 18.7 / 17.0 / 17.5 | 26.1 / 18.3 / 17.0 / 17.6 |
| top-left arc | own arc ~R 132-136 about ~(150-153, 158-160) | R 136.0 about (153.4, 160.0) | as In4 + 0.5-1.5 | as In4 + 0.5-1.5 |
| slot | -- | 11.3 (s1 + s2: 21.3) | -- | -- |
| narrowest copper | slivers 0.66-1.8 join nothing; joins >= 5.4 (spokes) | slivers 0.74-1.8; joins >= 5.4 | 4.5 (T_e strip, a join) | 2.6-3.65 (T3017 finger, dead end); joins >= 5.7 |

## 10. Where one rule will not reproduce the photo
| name | layer | place | photo | one rule gives |
|---|---|---|---|---|
| C320 | In2 | i2g02 x 320, y 170-430 | W 7.2-7.8 / E 5.2-6.3 raw (channel centred 1 mil W of the trace) | 6.7 both sides |
| C311 | In2 | i2g03 y 311, x 425-620 | N 6.6-7.9 / S 5.4-6.3 raw | 6.7 both |
| VIN | In2 | i2g13 x 1196.5, y 190-275 | W 5.3-5.4 raw (5.8 design), E 5.8-6.7 | 7.2: ~1.4 wider |
| TE | In2 | bottom strip x 825-915 | gap T_e 5.9 raw (6.4), strip 5.0 raw (4.5 design) | 7.2 gap, strip 3.7 |
| DBG | In2 | VCE002 / DBGEN L trace (756.5, 63.5) | trace inside the pad's relief ring, pad-trace 4.46 raw; single E link | relief ring 9.5 round the pad would cut the trace's channel |
| PS1 / PS2 | In3 | g13 -> P_S (720, 306); g14 -> P_S (741, 230), bend (752, 284.5) | 4.83 / 4.72 / 5.49 raw (5.4-6.2) | 7.3 |
| G07 | In3 | g07 NE side (623.5, 153.5) | 5.03 raw | 7.3 |
| G06 | In3 | g06 y 148.6 S side x 960-1040 | 5.49-6.51 raw | 7.3 |
| G11 | In3 | g11 x 526.5 W 7.55-8.01 vs E 6.44-6.63 | asymmetric | 7.3 both |
| PADS | In3 | VCE014 pad - VCE016 pour (905, 244) 5.66; VCE018 pad - P_E1 6.25 (wsi) | 6.4 / 7.0 design | 8.0 |
| HOLE | In2 / In3 | H4 / H5 clearance 58-60 vs H1-H3 ~112 | H4 / H5 not pad-based | one pad clearance gives H4 / H5 ~71 |
| BIG | In1 / In4 | big holes hole + ~16 | vs vias hole + 19.2 | one hole clearance cannot give both |
| TOP | all | top pull-back 24.7-26.1 vs 16-18.7 elsewhere | per segment (user's choice) | -- |
| ARC | all | top-left: own arc R ~132-136, pull-back 24 -> 37.4 -> 31 | not concentric | concentric arc misses by up to 13 |
| BL | all | bottom-left follows the chipped cut, 5.4-14 from the drawn arc | ragged | -- |
| W027 | In1 | VW027 anti-pad 25.3 (S-like), In4 27.2 (L-like) | | one L via gives 27.2 on In1 |
| SLOT | In4 | s1 + s2 21.0-21.5 wide, the rest 11.3; U corner rounded | two widths | one slot width |
| H2S | In4 | H2's anti-pad merges into the slot at x ~1285-1305 | merged | anti-pad 77.5 leaves ~2-6 copper |
| SPK | In1-In4 | the narrowed / missing spokes of sections 1 and 7 (VE005 NE, VE012 / VE013, VE007 SE, VW020 SW; In2 VE020, VW014 W, VE010 S; In3 VCW001 E / W, VW014 S, VE037 N / S, VE012 W, VE027 W, VE013 N) | 3.1-5.4 raw | 5.4 / 6.8 |

## 11. Doubtful spots
- VW027 on In1 (S-like barrel 8.8 and anti-pad 25.3 vs L on In4): a different inner padstack or a reading effect; crops not taken.
- In2 / In3 S-via relief outer (35.8-36.0 med) vs L (34.3-34.7): merged neighbours inflate the S medians; I read S = L.
- In3 VW025 ("solid" by the reading): W / E copper band, N / S cut by neighbours: no relief of its own visible (crop `q4`).
- In3 VE036 S 4.58 and VE037 N / S 3.2-4.6: partial spokes or scratches; the reading lists VE036 E only, VE037 four.
- In3 tl / In2 tl arc rays: scratches and H1's merged clearance; only In1 / In4 give clean fits.
- In2 bottom strip at x ~940: a first `cut` read 2.7 (scratch); `edges` at x 860-1020 give the pour edge at 453.4-454.1.
- Right corners: radius not resolvable (< ~5); TH2's In1 anti-pad off-centre ~(+1.1, +1.3).
