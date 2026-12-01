# Board B step 6a: plane-rule survey In1.Cu / In4.Cu (`zsp`, 2026-12-01)

Opus, report only (no project file changed, no draw.py, no git); ~62 tool calls. Frozen build `--work s6a`. Scratch, raw
outputs and crops in `work\B\views\zsp\` (helpers `mrun.py`, `relief.py`, `apad.py`, `pull.py`, `arcs.py`, `bandcuts.py`,
`band2.py`, `necks.py`, `holes.py`: they only batch `measure.py` at points I chose and do arithmetic on its numbers;
`endmodel.py` / `spokemodel.py` are arithmetic models of a relief piece; raw per-via data `rel_In1.json`, `rel_In4.json`,
`ap_In*.json`). **Offset In1 / In4 = 0: design = raw** (step 5a); one value column below means both.

## Method
- Reliefs (all 50 In1 and 21 In4 joined vias): `edges` +-27 along 0 / 90 deg (disc and outer edges, disc centre), then
  from that centre 120 radial `cut --dark --len 9` at r 15.7 every 3 deg (each gap piece's inner / outer radius vs angle),
  copper `cut` across the four diagonal spokes at r 13 / 15.7 / 17.5 / 18.5 (width and angle). Gap-piece end shape: the
  radial profile compared with an arithmetic model (ring sector minus straight spokes, corners rounded by radius rho).
- Anti-pads: `circle --rmax 16` on every isolated via (In1 88, In4 117); holes: `edges` on 12 radial lines (30 deg) each.
- Edges: `edgeline` (step 5, `--len 8`, fixed `--thr 168`: the dark board surround breaks Otsu) along each side; corner
  arcs from 18 radial `edges` per corner, own circle fits; In4 bands: ~70 `cut --dark --len 12-16` and `edges` rows /
  columns (thr 170) at transitions and band ends. Crops for every special spot (`mt_*.png`, `bands_*.png`, `hookJ.png`).

## Planes and nets
- **In1 = one GND plane** (agreed g01, 50 vias, all GND; the 88 isolated vias are other nets). Solid fill, no hatch.
- **In4 = three zones** (by their vias): **g01 +2V8** (west, VW005, VW018, VCW022), **g02 VDD** (centre / east, 15 vias),
  **g03 VIN** (south strip + SE, VW019, VE009, VE019). All GND vias are isolated on In4. Solid fill.

## 1. Relief geometry (joined vias)
Per layer and type, clean vias only (merged / cut ones listed below), raw = design:

| layer / type | n vias | disc d (0/90 lines) | gap inner r | gap outer r | gap | outer d | spoke w @ r 15.7 | @ r 13 | @ r 18.5 |
|---|---|---|---|---|---|---|---|---|---|
| In1 N | 32 | 22.35 sd 0.58 (54 lines) | 11.19 sd 0.28 | 20.01 sd 0.43 | 8.82 | 40.02 | 7.42 sd 0.50 (105) | 7.55 | 8.54 |
| In1 L | 5 (VW001, VW003, VW032, VE001, VE036) | 22.80 sd 0.37 | 11.36 | 19.91 | 8.55 | 39.82 | 7.74 sd 0.58 (18) | -- | -- |
| In4 N | 15 | 22.58 sd 0.35 (30) | 11.32 sd 0.23 | 20.03 sd 0.27 | 8.71 | 40.06 | 7.59 sd 0.44 (59) | 7.64 | 9.13 |

Sample vias (`edges` 0 / 90 deg, `cut` across spokes SE / SW / NE / NW at r 15.7; full table `relsum.py`):

| x | y | command | raw = design | note |
|---|---|---|---|---|
| 914.6 | 249.4 | edges h / v; cut 45/135/315/225 | disc 22.60 / 22.52, outer 40.0 / 39.78; spokes 7.5 7.4 7.6 7.0 | In1 VCE015 N |
| 1030.0 | 163.4 | same | disc 22.46 / 22.32, outer 40.34 / 40.25; spokes 7.3 7.0 7.8 7.8 | In1 VE011 N |
| 1016.6 | 340.0 | same | disc 22.62 / 21.66, outer 40.15 / 40.19; spokes 7.7 8.1 7.8 7.8 | In1 VE029 N |
| 892.8 | 417.8 | same | disc 22.23 / 22.22, outer 39.48 / 40.23; spokes 7.8 7.5 7.7 7.2 | In1 VCE035 N |
| 705.7 | 395.3 | same | disc 22.0 / 22.1, outer 40.21 / 40.2; spokes 6.9 6.8 7.9 7.1 | In1 VCW031 N |
| 76.7 | 69.6 | same | disc 23.3 / 23.02, outer 40.13 / 40.44; spokes 7.7 7.7 7.9 8.1 | In1 VW003 L |
| 418.1 | 287.6 | same | disc 23.01 / 22.61, outer 40.02 / 39.61; spokes 7.4 8.2 7.7 7.9 | In4 VW018 N (g01) |
| 779.8 | 193.6 | same | disc 22.5 / 22.81, outer 40.38 / 39.79; spokes 7.7 7.2 7.8 8.1 | In4 VCE009 N (g02) |
| 1017.0 | 300.8 | same | disc 22.4 / 22.29, outer -- / 40.78; spokes 7.1 7.1 7.4 7.0 | In4 VE024 N (E lens merged with VE025's) |
| 534.9 | 295.3 | same | disc 22.48 / 21.89, outer -- / 40.04; spokes 8.1 7.5 7.7 7.1 | In4 VW019 N (g03) |

- **Disc** d ~22.5 (0.57 mm = 22.44), **centred** on the via (disc centre to drawn centre 0.32-0.44 mean = registration
  residual). **N = L**: L reads +0.4 (22.8), far less than the outer-ring difference (+2.1): one disc for both types.
- **Outer d 40.0** (1.02 mm = 40.16), **gap 8.75** (0.22 mm = 8.66). wsi's "gap ~8.6" fits.
- **Spokes: four, at exactly 45 / 135 / 225 / 315**: across-spoke cuts at r 13.5 / 17.5 on 12 vias per layer: mean
  angle error **0.00 deg (In1) / +0.04 deg (In4)**, sd 1.0-1.2 (96 cuts each). **Width 7.5** (0.19 mm = 7.48) across the
  middle of the gap, the same at r 13 (7.55 / 7.64): **straight parallel-sided bars** (radial edges would read 6.2 at r 13).
- **Gap pieces are not lens / round-cap arcs**: ring sectors (r 11.2-20.0) whose ends are the spokes' straight edges, with
  rounded corners. Radial profile (In4, 12 vias; In1 the same within 0.2), angle from the piece's middle:

  | offset deg | 0-15 | 18 | 21 | 24 | 27 | 30 | 33 |
  |---|---|---|---|---|---|---|---|
  | inner / outer r (photo) | 11.3 / 20.1 | 11.39 / 20.18 | 11.59 / 20.14 | 11.98 / 20.12 | 12.81 / 20.00 | 14.53 / 19.43 | gone in 75 of 96 |
  | model, spoke 7.5, rho 0 | 11.3 / 20.05 | = | = | 11.30 / 20.05 | 12.15 / 20.05 | 14.50 / 20.05 | 18.05 / 20.05 |
  | model rho 2.5 | 11.30 / 20.05 | = | 11.40 / 20.05 | 11.70 / 20.05 | 12.35 / 19.80 | 14.55 / 19.15 | gone |

  The 30-deg inner edge (14.53 / 14.39) is exactly the straight spoke edge (14.50); a round cap of r 4.4 would close the
  piece at ~30 deg. **Corner rounding rho ~2.4 (0.06 mm = 2.36)**: outer corners 2.0-2.5 (spoke at r 18.5 reads 8.54 /
  9.13 vs model 8.72 at rho 2, 9.92 at rho 2.5), inner corners read rounder (3-3.5 from the 24-27 deg profile); one rho 2.4
  fits both within ~0.3.
- **Neighbouring reliefs**: closer than ~40 their facing pieces merge into one dark piece (In4 VE024-VE025-VE026 at 35.4,
  VCW017 / VCW021 at 35.1; VE026-VE027 at 39.8 touch) = KiCad's union. **But In1 VE012-VE013 (22.7 apart) and VE021-VE022
  (26.4) have no gap at all between them** (solid copper; their outer pieces normal): see "one rule".
- **Joined vias with other spokes (In1)**: **solid, no relief: VW007, VW009, VW028, VW029, VW030, VW031** (radial cuts find
  no gap; crops). **VW011** (323.5, 206.4): W piece lies inside the top slot (slot edge x 311.7, disc edge 312.3), S piece
  merged with VW013's anti-pad, SE spoke gone; NE full; NW / SW only through **2.5 / 4.1-mil necks** between the N / S
  piece ends and the slot (`edges` y 192 / 220). **VW014, VW017, VW021** (left end): only the E piece free; the W pieces
  merge with H7 / H8's anti-pads and the pull-back (VW017 also N / S): joined by NE / SE spokes. **VW032 L**: W piece in
  the bottom slot, S piece in the bottom pull-back, SW spoke gone, NW through an 8.3 neck beside the slot. Pieces merged
  with the pull-back, spokes intact: VW001, VCE001, VE001, VCW002 (N), VW033, VE036 (S), VE010 (E). **VE020, VCW009, VCE002,
  VCE005, VCE025**: a piece merges with a neighbour's anti-pad, spokes intact.
- **In4**: no solid joins. **VE007** only NE + SW spokes (NW / SE lost in VE006 / VE008's anti-pads, crop `mt_In4_odd`).
  **VCW021**: S piece = band 1; SW / SE cut to 1.5-4 strips between the piece ends and the band. **VCW030, VCE031**: S
  piece = band 3 (VCE031's E piece in VCE032's anti-pad, SE gone). **VCW022**: N / E pieces merge with the hook band.
  **VE019**: E piece in VE020's anti-pad. **VW005**: W piece in H6's anti-pad. All follow from the rules (other-net
  clearance cuts the spokes); no via shows a narrower spoke without such a cause.

## 2. Isolated vias and holes (anti-pads)
| object | In1 d (n, sd) | In4 d | hole (drawn) | clearance (d - hole) / 2 | note |
|---|---|---|---|---|---|
| via N | **24.45** (35, 0.23, 23.65-24.86) | **24.25** (51, 0.29, 23.44-24.80) | 7.1 | 8.67 / 8.58 | `circle`; wsi 24.29 / 24.40; 0.62 mm = 24.41 |
| via L | 24.30 (3) | 24.38 (3) | 7.1 | 8.6 | N = L |
| TH1 / TH2 | ~60.1 / 59.42 | 58.92 / 59.10 | 41.3 | 9.4 / 9.05 / 8.8 / 8.9 | `edges` 12 rays; TH1 In1 merges W with VW002's relief |
| H1 / H2 / H3 | 81.07 / 81.97 / 81.21 | 81.47 / 81.87 / 81.77 | 62.7 | 9.2-9.6 (mean 9.45) | plated barrel only, no inner pad |
| H4 / H5 | 59.64 / 60.04 | 59.64 / 59.90 | 40.1 | 9.8-10.0 | both reach the left pull-back |
| H6-H13 NPTH | 47.1-48.4 (H6 47.98, H9 47.14, H10 48.35, H11 47.94, H12 48.23, H13 47.53) | 47.6-49.7 (H6 48.5, H7 48.9, H9 48.4, H10 49.7, H11 48.1, H12 48.9, H13 47.6) | 29.53 | 9.0-10.0 (mean 9.4) | H7 / H8 In1 unreadable (merged) |

- **Centred**: clean via fits mean offset (0.00, +0.04) In1, (+0.01, -0.02) In4, sd 0.2-0.35. Merges = spacing < 24.4
  (the reading's chains: In1 VW026-027, VCE021-023-026, VE015-017, VE033-034, VCE031-033; In4 also VCE013-015, VE012-013,
  VE018-023, VE021-022): rule-made.
- **VCW028 on In4: confirmed eccentric**: d 24.28, centre **(+1.53, +0.60)** (rms 0.6 px, 62 / 72 rays, the cleanest
  fit on the layer); on In1 centred. Nothing nearby explains it: no item within 40 mil (VCW031 45, VCW030 54 away), no
  band within 100. A one-off of the artwork (e.g. the via nudged ~1.6 after the In4 pour, not repoured). Crop
  `rule_In4_VCW028.png`. Doubtful second case: In4 VW027 (-0.51, -1.00), but its fit is biased by the VW026 merge.

## 3. In4 split bands
**Two widths, not one clearance**: narrow **10.28 sd 0.50** (50 cuts, 8.8-11.0; band 3 alone 10.39 sd 0.40, n 28) and
wide **20.02 sd 0.54** (11 cuts, 19.2-20.7). Ratio 2:1: 10 / 20 mil (or 0.26 / 0.51 mm). Within each part the width is
constant; anti-pads / reliefs widen it locally. All corners 0 / 45 / 90 (each segment's centre reads constant x, y, x+y
or x-y within +-0.5). Centrelines (from `cut` centres; w = width):

| band | route (centreline) | w | cuts (examples: x, y, angle -> width, centre) |
|---|---|---|---|
| 1 (g01 / g02) | top pull-back (429.0, 16.35) -> (429.0, 123.2) -> 45 deg (x-y 305.8) -> **step at (511.4, 205.7)** | **20.0** | (428,60) 0 -> 20.69 @429.01; (428,80) 19.99; (428,100) 20.23; (450,140) 135 -> 19.21 x-y 305.70; (490,180) 19.93 / 305.88; (505,195) 20.25 / 305.92 |
| 1 | (511.4, 205.7) -> 45 deg -> (531.1, 225.35) -> (581.5, 225.35) -> 45 deg NE (x+y 806.8) -> (603.4, 203.4) -> (603.4, 181.2) -> 45 deg (x+y 784.6) -> (621.4, 163.2) -> (640.7, 163.2) -> 45 deg (x-y 477.5) -> (661.1, 183.6) -> (661.1, 210.2) -> 45 deg SW (x+y 871.3) -> J | **10.3** | (540,220) 90 -> 10.15 @225.29; (575,220) 9.91 @225.41; (594,215) 45 -> 9.65; (602,185) 0 -> 9.76 @603.39; (630,163) 90 -> 8.70 @163.52; (610,172) 45 -> 10.02; right leg E edge 666.2 (rows y 185-205); (650,221.3) 45 -> 10.29 x+y 871.18; (640,231.3) 10.54 / 871.44; (612,259.3) 10.86 / 871.28 |
| 2 (g01 / g03) | bottom pull-back (508.95, 448.0) -> (508.95, ~397) | **20.0** | (512,440) 0 -> 20.70 @508.47; (512,420) 19.90 @508.88; (512,400) 19.31 @508.44 |
| 2 | 45-deg transition y ~400 -> ~386 (W edge 498.8 -> 513.2, E edge 519.0 -> 523.4) -> **(518.4, ~388) -> (518.4, ~339)** -> 45 deg -> (509.2, ~330) -> (509.2, 278.0) -> 45 deg NE (x+y 787.2) -> (518.0, 269.2) -> J along y 269.2 | **10.3** | rows y 375 / 365 / 355 / 345: 513.2-523.4, 513.0-523.4, 513.6-523.5, 513.2-523.6; (509,290) 0 -> 10.68 @509.05; (509,310) 8.82 @509.78; (503,320) 10.93 @508.94; (545,268) 90 -> 9.03 @269.37; (585,268) 10.68 @268.93 |
| 3 (g02 / g03) | J -> (595.4, 395.6) -> 45 deg (x-y 199.84) -> (615.9, 416.1) -> (1138.5, 416.1) -> 45 deg NE (x+y 1554.6) -> (1166.5, 388.1) -> (1166.5, 173.1) -> 45 deg NE (x+y 1339.6) -> (1223.6, 116.0) -> right pull-back (1362.5, 116.0) | **10.4** | x 595.29-595.56 (y 300-360: 10.69 10.20 10.94 10.53); (612,405) 135 -> 10.82; y 415.29-416.58 (x 650-1120: 10.07 10.61 9.97 10.55 10.94 10.65 9.61 10.35 10.69); (1152,407) 45 -> 11.47; x 1166.39-1166.64 (10.45 10.37 10.40 10.54); x+y 1339.1-1340.0 (10.98 10.90 10.88); y 115.8-117.0 (9.67 10.12 10.03) |

- **J** ~(598, 272): band 3's vertical (x 595.4), band 2's y 269.2 and band 1's SW leg (x+y 871.3) meet in a small dark
  triangle (x 590-606, y 264-280; crop `hookJ.png`).
- **The hook** encloses VCW022 (g01) on N / E / S-W; its interior opens SW into the g01 strip between band 1 (y 230.4
  edge) and band 2 (y 264 edge) through a ~35-mil wide passage (rows along x+y 820-850 find copper all the way).
- **Width steps**: band 1 changes 20 -> 10 with a square step across the diagonal at x+y ~717 (lower edge at x ~507, upper
  at x ~517: `edges` columns x 500-535); band 2 with 45-deg edges at y ~386-400, and **its narrow lower part is off the
  wide part's axis by +9.5** (518.4 vs 508.95), then jogs back at 45 deg (y ~330-339).
- **Ends**: band 1 meets the top pull-back at x 429.0 (flares to 416.3-439.4 at y 18: rounded copper corners ~2-3);
  band 2 the bottom pull-back at x 508.95 (498.1-519.3 at y 440-445); band 3 the right pull-back at y 116.0 (110.8-120.8 at
  x 1335-1360), merged with H2's anti-pad (bottom y ~115.8) over x ~1270-1335.
- **On / into the bands** (anti-pads merged): VW001 L (band 1 top), VW008 (on band 1's diagonal axis), VCW024 (SW leg, 15.7
  off its axis), VCW025 (band 2 horizontal), VCW029 (band 3 vertical), VCW032, VCW033, VCE033, VCE034, VCE036, VCE035,
  VE035 (band 3 horizontal, anti-pad bottoms at y 429.9-431.2), H2 (band 3 east). Reliefs touching: VCW021 (band 1),
  VCW022 (hook), VCW030, VCE031 (band 3), VE009 (N piece 1.4 below band 3 east), VW019 (W piece into band 2 at y 295).

## 4. Edge pull-back (from the drawn outline; `edgeline`, thr 168)
| side | In1 edge mean (n, sd, range) | In1 pull-back | In4 edge mean | In4 pull-back | straight line? |
|---|---|---|---|---|---|
| top (y) | 16.36 (204, 0.33, 15.55-17.34) | **16.36** | 16.34 (227, 0.28) | **16.34** | yes: slope -0.02 / +0.02 deg, rms 0.31 / 0.24, quarters 16.05-16.63 |
| right (x) | 1362.72 (77, 0.28) | **21.17** | 1362.52 (83, 0.25) | **21.37** | yes: rms 0.26 / 0.20 |
| bottom (y) | 448.03 (192, 0.43) | **24.36** | 447.88 (212, 0.45) | **24.51** | tilted +0.06 / +0.05 deg: quarters 447.6 -> 448.4 W -> E; a line parallel to the outline stays within +-0.8 |
| left (x) | 22.61 (9: only y 160-346 between holes, 0.24) | **22.61** | 23.54 (12, 0.16) | **23.54** | short pieces only (tongues between H4 / H7 / H8) |

- Both planes share one outline within 0.2-0.9. Metric: 16.35 = 0.415 mm, 21.3 = 0.54, 24.4 = 0.62, 23 = 0.58 mm. Top +
  bottom 40.8: the planes sit ~4 mil high of the board's centre line (the sides differ by 8).
- **Top-left corner: the plane's own arc, not concentric**: pull-back from the outline arc runs 22.9 (left) -> 16.3 (top)
  monotonically (18 points each layer). Arc tangent to the measured sides: **In1 R 136.3 about (158.91, 152.66), rms 0.44
  (max 0.90)**; **In4 R 137.8 about (161.34, 154.14), rms 0.44** (free fits: In1 R 133.3, In4 R 138.2). One arc R ~137
  tangent to x 23.0 / y 16.35 (centre (160.0, 153.35)) fits both within ~1.
- **Bottom-left corner: no free arc** -- H5, H9, H10 anti-pads cover it; two fragments (between H10 / H9 at 108-112 deg:
  pull-back 23.9-24.8; between H9 / H5 at 140-148 deg, In4: 22.98-23.17) = r 100.3-102.1 from the outline centre, i.e. an
  arc ~R 101 about ~(124.5, 346.5) tangent to the left / bottom lines.
- **Right corners: sharp** on both layers (the edge on the bisector sits 0.8-1.55 inside the side lines' crossing: rho <=
  ~2 after photo blur; crops `mt_left.png`); H2 / H3's anti-pads stop 16.8-18.2 short of the sides (not cut).
- **Left end**: H4 / H5 anti-pads (d 59.8) reach the left line (merge); H7 / H8 (centres x ~30.7) and H9-H12 (centres y
  ~444) cut through the pull-back; H6 stands ~20 inside the TL arc; H13 inside In1's top slot (In4: isolated in copper).
  The edge exists only as the TL arc + left line down to H4, two tongues between H4 / H7 and H7 / H8 (x 23 -> 36-46), and the
  BL fragments.

## 5. Narrowest plane copper
| x | y | command | raw = design | note |
|---|---|---|---|---|
| 775.3 | 431-448 | edges column | **16.8** | In4 g03 strip under band 3 at VCE033's anti-pad (17.3 VCW033, 17.4 VCW032, 18.1-18.5 VCE035 / 034 / 036, 21.0 VE035; clear strip 26.7); carries VW019's region to the SE (VE009, VE019) |
| 1303.5 / 1345-1362 | 16-34 / 74.9 | edges | 18.1 / 16.8 (In4), 17.4 / 18.2 (In1) | above / right of H2; H3 17.6-18.1; H1 top 18.3-18.6. In4: the strip east of H2 (x 1345-1362, y 34-111) is a g02 dead end held only by the neck above H2 |
| 507.0-512.9 | 362 | edges row | **5.9** | In4 g01 web between TH2's anti-pad and band 2's narrow part (9.7 at y 375, 10.1 at y 350); joined at both ends: carries nothing |
| 311.7-314.2 / 311.7-315.8 | 192 / 220 | edges rows | **2.5 / 4.1** | In1 VW011's NW / SW joins beside the top slot (its NE spoke is full) |
| 294.5-302.8 | 418 | edges row | 8.3 | In1 VW032's NW join beside the bottom slot |
| 548-569 | 213.9-216 | edges columns | ~1.5-4 | In4 VCW021's S-side strips between disc / pieces and band 1 |
| U2 field | -- | arithmetic | ~7.1 | web between two isolated vias at 0.8 mm (31.5 - 24.4) on both planes |
| ~600 | ~240 | edges along x+y 820-850 | ~35 | In4 hook opening (g01 into the hook) |

## 6. Free edges, islands, fill
- Fill solid on both; grinding streaks only. **Free edges (no other-net cause)**: In1's two dead-end slots (K1, K2 below).
- **Islands (netless, no via)**: In4 two tongues at the left end: **N** x 23.5 -> ~46, y ~212-230 (closed by H4 / H7 / VW014
  anti-pads + the pull-back; H4-VW014 centres 41.5 apart vs radii 42.0) and **S** x 23.4-36.4, y ~280-296 (H7 / VW017 /
  H8 anti-pads; a dark stain at (35-42, 220-228) on the N tongue is on copper, not laminate). The same rules make them
  islands in KiCad; the question is island removal. **In1 has no island**: at VW017's W side the rules would leave an
  island x 22.6-28, y 277-294, which the photo does not have (removed), while In1's N tongue joins the plane through the
  window between H4's and H7's anti-pads (copper at y 226 from x 22.4 to 72.2).

## Proposed values
| item | In1 (GND) | In4 (+2V8 / VDD / VIN) |
|---|---|---|
| zones | one, g01 | g01 / g02 / g03, outlines along the band edges (zone clearance <= ~9 so the outlines make the bands) |
| via anti-pad (isolated, N = L) | d 24.35 -> hole clearance **8.6** (0.22 mm = 8.66) | the same |
| TH1 / TH2 | d ~59.5 -> 9.1 from drill 41.3 | d 59.0 -> 8.85 (or 9.1 shared) |
| H1-H3 | d 81.4 -> 9.35 | d 81.7 -> 9.5 |
| H4 / H5 | d 59.8 -> 9.85 | the same |
| H6-H13 (NPTH) | d 47.9 -> 9.2 | d 48.5 -> 9.5 (one value 9.35) |
| relief | disc **22.5**, outer d **40.0** (gap **8.75**), **4 spokes 45 / 135 / 225 / 315, w 7.5**, corners **rho 2.4** | the same (In4 reads 22.6 / 40.1 / 7.6) |
| relief exceptions | solid: VW007, VW009, VW028-VW031; VE012-VE013 and VE021-VE022: no gap between the pair | none (VE007's 2 spokes follow from the rules) |
| splits / slots | 2 dead-end slots w 21.0 (K1, K2) | split lines 10.3 and 20.0 (routes in section 3) |
| pull-back top / right / bottom / left | 16.36 / 21.17 / 24.36 / 22.61 | 16.34 / 21.37 / 24.51 / 23.54 (one shape for both: 16.35 / 21.3 / 24.4 / 23.0) |
| TL arc | R 136.3 about (158.91, 152.66) | R 137.8 about (161.34, 154.14) (shared: R 137, (160.0, 153.35)) |
| BL arc | ~R 101 about (124.5, 346.5) (fragments only) | the same |
| right corners | sharp | sharp |
| min_width | <= 2 (VW011's 2.5 neck; else >= 7) | <= 1.5 for VCW021's strips, else 5.9 (TH2 web) / 16.8 (g03 strip) |

## Where one rule per layer will not reproduce the photo
1. **In4 bands: two widths** (10.3 / 20.0) between the same pairs of nets: a zone-to-zone clearance cannot make both; the
   outlines must carry them (wide: band 1 from the top to (511.4, 205.7), ~110 x 20; band 2 from the bottom to y ~397, ~51 x
   20). Band 2's narrow lower part (y ~339-388) is offset +9.5 from the wide part's axis (crop `rule_In4_band2_jog_TH2.png`).
2. **In1 VE012-VE013 (1251.8 / 1274.5, 170.5) and VE021-VE022 (1317.0 / 1343.4, 258.5)**: copper between each pair where
   the rules cut two facing gap pieces (or their union, ~9 x 17 each); crop `rule_In1_VE012_VE022_pairs.png`.
3. **In1 six solid joins** (VW007, VW009, VW028-VW031: the U3 / left area) against the relief standard.
4. **In4 VCW028's anti-pad 1.6 off-centre** (+1.53, +0.60); no cause found.
5. **Hole clearances by type**: via 8.6, TH 8.85-9.1, NPTH ~9.35, H1-H3 ~9.45, H4 / H5 9.85: one hole rule is off by up to
   1.25 (anti-pad d by 2.5) on H4 / H5; a rule for vias and one or two for the big holes fit within ~0.3.
6. **Pull-back per side** (16.35 / 21.3 / 24.4 / 23.0) and the TL corner's own arc (R ~137, not concentric with R 158.9):
   a single pull-back would be off by up to 8 on a whole side.
7. **Necks below a plane min_width**: In1 VW011's 2.5 / 4.1 joins beside the slot; In4 VCW021's 1.5-4 strips.
8. In1 bottom edge tilted +0.06 deg (447.6 -> 448.4): photo distortion by DRAFTING's rule; one parallel line at 448.0.

## Pockets without a cause (the user decides; crops in `work\B\views\zsp\`)
| name | centre | box | what filling would join | crop |
|---|---|---|---|---|
| **K1 In1 top slot** | (301.0, 138) | x 290.1-311.8, y 16.4-259.6 (w 21.0-21.6) | GND copper west of x 290 (under U3) to the east along 243 mil; H13's anti-pad sits in it; its lower end merges with VW016 / VW013's anti-pads | `pocket_In1_top_slot.png` |
| **K2 In1 bottom slot** | (284.2, 397) | x 273.7-294.7, y 345.5-448.0 (w 20.6-20.9, round end r ~10.5) | GND copper either side along 100 mil | `pocket_In1_bottom_slot.png` |
| K3 In4 left tongue N (island) | (35, 221) | x 23.5-~46, y ~212-230 | nothing (netless island either way; keep / remove = island rule) | `pocket_In4_left_tongue_N.png` |
| K4 In4 left tongue S (island) | (30, 288) | x 23.4-36.4, y ~280-296 | as K3 | `pocket_In4_left_tongue_S.png` |
| K5 In1 at VW017 W (absent island) | (25, 286) | x 22.6-28, y 277-294 | the rules leave an island the photo lacks (fine with island removal) | `pocket_In1_left_VW017.png` |

K1 / K2 are 21 wide like In4's wide split lines (20): they look deliberate (they steer U3's ground return); K2 has a
round end, K1's end is hidden by the anti-pads.

## Doubtful spots
- In1 left end x 35-80, y 230-345: torn-looking copper edges (+-3-5) around VW014 / VW017 / VW021 and H7 / H8; the
  reading of those vias' W sides is approximate (crop `mt_tongues.png`, `left_In1.png`).
- Band transitions (band 1 at x+y ~717, band 2 at y ~386-400): shapes from 5-10 mil spaced profiles; the hook's right leg
  centre (661.1) from its E edge only (its W edge merges with VCW022's E piece).
- Right corners: sharp vs rho <= 2 (photo blur). TL arc R 133-138 between fits (the tangent fits agree within 1.5).
- In4 VW027 anti-pad 1.1 off (merged-pair fit); In1 H7 / H8 anti-pads not measurable (merged with reliefs and the edge).
