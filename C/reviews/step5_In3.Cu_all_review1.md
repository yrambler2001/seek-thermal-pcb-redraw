# Board C step 5 -- In3.Cu tracks, independent review r3 (whole layer, x 0-1372, y 0-472)

Reviewer `r3` (photos and the shared drawing only: `view.py`, `items.py`, `measure.py`, `trackcheck.py`; no decision
notes, no drafter report, no netlist files). Layer offset -0.7 (design = raw - 0.7; gaps: design = raw + 0.7).
Crops: `work\C\views\r3\` (tiles `t_*`, bare-photo crops `n_*`, overlays `o_*`).

## Summary

| class | count | what |
|---|---|---|
| wrong | 1 | a thin GND dead-end trace leaving the pour at x 536.65, y 299-368 is not drawn (F1) |
| doubtful | 0 | |
| ok (noted) | 6 | small off-axis readings near vias (<= 0.47), P2_2's wider ends, VCW031's pad bulge, the VCW027-VCW031 link class, scratch readings (N1-N6) |

Everything else checked is right: all 16 tracks (T3001-T3016, 69 segments) follow the photo's copper centrelines
within 0.5 mil (most within 0.3), every corner sits on the photo's bend, every segment is exactly 0 / 45 / 90 deg,
classes are right (13 thin traces `w 3`, VBUS's two wide runs `w 9`), every end joins the via the photo shows.
`trackcheck.py C In3.Cu --box 0 0 1372 472`: 13 groups joined, 0 open, 0 EXTRA JOIN, 0 loose; g01 (the pour, 25
members) not drawn yet (zones step), as expected.

## Findings

### F1 -- wrong (missing trace): GND dead-end stub between P0_0 and P0_1, x 536.65, y 299.1-368

- **Photo:** a straight vertical copper strip of constant width runs up from the GND pour wedge between P0_0 (T3012)
  and P0_1 (T3011) and ends in bare laminate with a round end. Crops `n_537_300.png`, `n_545_360.png`,
  `o_545_360.png`, `n_540_385.png`.
- **Measured:** centre x (`cut In3.Cu --angle 0 --len 15/12`) 536.56 (y 305), 536.58 (320), 536.60 (340), 536.71 (360),
  536.72 (364), 536.71 (367) -> mean 536.65; raw width (`width --angle 0 --len 10`) 4.30 / 4.35 / 4.25 at y 310 / 330 /
  350 (cuts 4.05-4.35) -> design 3.55-3.65 -> thin. Dead end: `edges` along x 536.6 -> copper starts at y 299.11.
  It widens into the pour between y 367 (4.25, still the trace) and y 370 (7.3, 10.4 at 373): pour edge ~y 368. The
  pour wedge it joins lies between P0_1's diagonal / horizontal and P0_0's diagonal and is the GND pour around
  VCW033 (thermal spokes), so the net is GND.
- **Drawing:** nothing there.
- **Suggested change:** add an In3.Cu track, net **GND**, **w 3**, path **[[536.65, 301.0], [536.65, 371.0]]** (top end
  = the photo's end 299.11 + 0.35 edge offset + 1.5 half-width; bottom end ~3 mil inside the pour edge at ~368).
  Clearances: 7.0 to P0_0 (x 526.6) and 7.7 to P0_1 (x 547.36), edge to edge.
  Note for the orchestrator: until the zones step draws the pour this track touches no pad / via, so `trackcheck`
  will list it as `loose`. If the orchestrator prefers to keep pour fingers in the zones step, move this item there
  instead (outline the finger with the pour); either way it must not be lost.

## Notes (ok, no change)

- **N1 -- small axis offsets at via approaches (all <= 0.5 mil, the "Ends" rule's limit; keep):**
  - T3004/11 BUCK_MODE diagonal (1107.13, 108.93)-(1212.6, 214.4): photo x-y 997.34-997.93, mean 997.6 over 9 cuts
    (`cut --angle 135 --len 8`) vs drawn 998.2 -> 0.42 mil to the lower left; the drawn line runs through VE016's
    centre.
  - T3011/8 P0_1 diagonal into VCE013: photo x+y 1081.98-1082.13 (4 cuts) vs 1082.7 -> 0.47.
  - T3008/3 P2_2 horizontal into VCW019: photo y 232.45-232.47 (6 cuts, x 697-712) vs 232.0 -> 0.46 (the line runs
    through VCW019's centre).
  - T3016/1 SPIFI_MOSI diagonal out of VCW014: photo x-y 524.75-525.23 vs 524.4 -> 0.42.
  - T3015/1 CAM_FRAME diagonal out of VCW027: photo x+y 989.15-990.29, mean 989.5 vs 988.9 -> 0.42.
  - T3001/1 I2C0_SCL diagonal out of VCW012: photo x+y 862.34-862.42 vs 863.0 -> 0.46.
- **N2 -- P2_2 (T3008) reads wider near its ends:** raw 4.65-4.85 at x 536-565 and 697-712 (`width --thr 178 --len 10`,
  `cut`), 3.3-4.0 on the diagonal and 3.8-3.9 at x 585-600 -> design <= 4.15: thin `w 3` is right.
- **N3 -- VCW031's pad bulge (the brief's check):** the photo pad's bottom edge sits at y 366.6-367.2 for x 661-665
  (`edges ... --thr 178` on vertical lines) where a round pad of the read diameter (circle fit d 17.6) ends at ~365.9:
  a ~1 mil bulge toward CAM_ARESET_N (T3013/2, y 372.63). The trace's photo top edge is at y 370.65-371.07, i.e. where
  the drawn track puts it (371.13 - 0.35). Photo gap pad -> trace: raw 3.83 / 4.03 / 4.12 / 4.34 / 4.89 at x 662 / 661 /
  665 / 664 / 667 (2.87 at x 663 over a bright speck at y 367.4-367.8) -> design 4.5-5.6 (3.6 at the speck); drawn gap
  5.61. The difference is the pad's bulge, which a round via pad cannot show; the trace is right. For step 8.
- **N4 -- VCW027-VCW031 link (T3014, CAM_FRAME):** narrowest reading raw 4.07 at y 342 (4.43 / 4.48 at y 340 / 344,
  `cut --angle 0 --len 10`), centre 662.66-662.72 -> thin `w 3` is right (the rest is flare / teardrop).
- **N5 -- scratch readings:** narrow / split readings on T3004/2 (y 342.95), T3004/4, T3011/5 (y 382.52, x 572-602 and
  760-802), T3012/3, T3003/3 (x 890-912), T3013/1 (runs along the scratch direction: raw 2.3-2.8 in spots) are
  grinding scratches; crops `n_600_382.png`, `n_900_121.png` show continuous copper of constant width; edge pairs
  give the centres 382.3-382.5 (drawn 382.52), 119.2-122.7 -> 121.0 (drawn 120.96), 342.6-343.3 (drawn 342.95).
- **N6 -- widths in class:** thin traces raw 3.3-4.3 on clean spots (design 2.6-3.6); VBUS wide runs raw: T3005/1
  y 148.8 8.6-10.4 (mean ~9.4), T3005/2 9.2-9.5, T3005/3 8.0-10.3 (scratched, mean ~9.1), T3006/1 9.0-10.6, T3006/2
  8.6-9.4, T3006/3 9.1-10.0 -> design 8.0-9.3 -> `w 9` right. No trace changes width along its run beyond local
  scratch / flare spots.

## What was checked and found right

Method: `segcuts` (a batch of `measure.py cut` at points chosen every ~10 mil along each drawn segment, 8 mil clear
of its ends, profile across the segment, `--len 10`), plus targeted `cut` (x+y / x-y on diagonals), `edges`,
`width`, `circle` at the spots above. ~430 batch cuts + ~120 targeted cuts. Offsets below are photo minus drawn,
across the segment, means over the clean cuts (flare cuts next to via pads and scratch-split cuts left out).

| track | net | segments | cuts | result |
|---|---|---|---|---|
| T3001 | I2C0_SCL | 6 | 36 + 4 | offsets -0.2..+0.1 (long y 61 run +0.04 over 21 cuts); VCW012 -> VE001 |
| T3002 | I2C0_SDA | 4 | 32 + 4 | -0.1..+0.16 (y 85.8 run, 20 cuts); VCW015 (ends on axis 1.64 off centre, photo axis agrees) -> VE002 |
| T3003 | CP_RST | 4 | 39 | vertical x 756.7 +0.25..+0.36, diag -0.11, y 120.96 run -0.08 (21 cuts), diag -0.12; VCE017 -> VE003 |
| T3004 | BUCK_MODE | 11 | 62 + 17 | all <= 0.25 except the long diagonal (0.42, N1); VCW032 (on axis, 1.63 off centre; photo x+y 1084.5-1084.9 vs 1084.4) -> VE016 |
| T3005 | VBUS (wide) | 3 | 24 + 12 | y 148.8 +0.2; diag x+y 1079.35 vs 1078.98 (0.26); x 905.2: photo 904.9-905.6 (7 cuts); VE008 -> VCE014 |
| T3006 | VBUS (wide) | 3 | 23 + 9 | diag -0.06; x 1140.53 +0.04 (13 cuts); diag x+y 1460.6 vs 1460.9 (0.2); VE008 -> VE031 |
| T3007 | VBUS (thin) | 2 | 8 + 4 | diag x+y 1020.4 vs 1020.6; y 184.59 -0.03; VCE010 -> on T3005/3's centreline |
| T3008 | P2_2 | 3 | 21 + 7 | y 145 +0.2, diag +0.06, y 232 0.46 (N1); VW004 -> VCW019 |
| T3009 | U0_RXD | 2 | 15 + 8 | y 165.2: photo 164.8-165.3; diag +0.15; VW007 -> VCW021 |
| T3010 | P1_15 | 3 | 14 | -0.05..+0.05; VW013 -> VCW030 |
| T3011 | P0_1 | 8 | 52 + 21 | x 547.36: photo 547.33-547.61; y 382.52 -0.1 (24 cuts); x 834.3 -0.0; diag into VCE013 0.47 (N1); VW016 -> VCE013 |
| T3012 | P0_0 | 5 | 54 | x 526.6: photo 526.16-526.86 (mean 526.66); diag -0.08; y 441.65 -0.08 (21 cuts; -0.35 for x 582-634); diag -0.2; x 850.39 +0.0; VW018 -> VCE020 |
| T3013 | CAM_ARESET_N | 4 | 18 + 7 | diag x-y 242.4 vs 242.07 (0.2); y 372.63 -0.1; diag +0.2; y 327.14 +0.08; VCW025 (on axis 1.61 off centre: photo axis agrees) -> VCE024 |
| T3014 | CAM_FRAME | 1 | 8 | x 662.8: photo 662.55-663.25; thin (N4); VCW027 -> VCW031 |
| T3015 | CAM_FRAME | 3 | 12 + 8 | diag 0.42 (N1); y 310.82 +0.09 (8 cuts); diag x-y 462.2 vs 462.1; VCW027 -> VCE025 |
| T3016 | SPIFI_MOSI | 7 | 17 + 4 | y 184.03 -0.05; short 45s -0.40 / -0.01; x 740.93 -0.02; y 278.88 +0.25; diag x+y +0.3; VCW014 -> VCE018 (the photo's copper enters VCE018's pad) |

- **Angles:** all 69 segments exactly 0 / 45 / 90 deg (|dx| = |dy| on every diagonal), as the photo shows.
- **Corners:** both lines meeting at every corner sit within 0.5 of the photo, the short 45-deg bend pieces
  (T3001/5, T3004/3, T3010/2, T3016/3, T3016/5, T3015/1, T3015/3) on their measured axes, so every corner is on the
  photo's bend.
- **Ends:** every via end within the join radius (S 4.6 / L, R 5.5): 0.0 at 24 ends, 0.3-0.7 at 5, 1.61-1.64 at three
  "end on the axis" cases (VCW025, VCW032, VCW015), where the photo's axis passes the via centre ~1.6-1.8 off; T3007's
  branch ends on T3005/3's centreline. Every track enters the via whose pad the photo shows it joining; no via pad
  on the photo is left without its track (VCW024's light disc is the bare barrel: circle d 10.87, same as VCW028's
  10.82).
- **Completeness:** 15 tiles 160 x 160 at zoom 6 over x 500-1260 (`t_*.png`), bare crops over the routed area
  (`n_*.png`), and the pour-only parts x 0-500 / 1240-1372 at zoom 3 (`w1.png`, `w2.png`, `e1.png`, only pour, via
  reliefs and anti-pads there): every plain trace on the photo is drawn except F1; no drawn track lies on bare
  laminate (no extra).

## Clearance (DRC: none on this layer; the tightest drawn gaps checked on the photo)

Photo gaps with `cut --dark --len 6` across the gap (3 cuts each); design = raw + 0.7.

| place | drawn gap | photo raw | photo design |
|---|---|---|---|
| T3016/2 (y 184.03) - VCW015 pad (I2C0_SDA), x 723-727 | 5.31 | 4.70 / 5.52 (2.90 on a scratch) | 5.4-6.2 |
| T3004/4 (x 803.77) - VCE018 pad (SPIFI_MOSI), y 261-264.5 | 5.35 | 4.84 / 4.59 / 4.19 | 4.9-5.5 |
| T3016/6 (y 278.88) - VCE017 pad (CP_RST), x 755-758.5 | 5.45 | 4.62 / 4.61 / 4.24 | 4.9-5.3 |
| T3016/4 (x 740.93) - VCW019 pad (P2_2), y 230.5-233.5 | 5.50 | 4.64 / 4.63 / 4.66 | 5.3-5.4 |
| T3013/2 (y 372.63) - VCW030 pad (P1_15), x 629-632.5 | 5.61 | 4.48 / 4.43 / 4.58 | 5.1-5.3 |
| T3013/2 (y 372.63) - VCW031 pad (CAM_FRAME) | 5.61 | 3.83-4.89 (2.87 at a speck) | 4.5-5.6 (N3: pad bulge) |
| T3013 - T3011/5 (CAM_ARESET_N - P0_1), x 615-678 | 6.89 | centres 372.5 / 382.4: same as drawn | ~6.9 |

Drawn and photo gaps agree within ~0.4 (VCW031: the undrawable pad bulge, ~1 mil). Trace to pour (pour not drawn
yet; for the zones step): SPIFI_MOSI y 278.9 -> pour below 6.1 raw (6.8 design); P0_0 x 850.4 -> pour east
6.4-6.6 (7.1-7.3); I2C0_SCL y 61 -> pour above 6.7-7.0 (7.4-7.7), -> H2 below 5.5-6.2 (6.2-6.9); VBUS x 1140.5 ->
pour 6.0-6.9 (6.7-7.6); VBUS y 148.8 -> pour below 5.5-6.3 (6.2-7.0).

## Undrawn copper for the zones step (not tracks)

- **The main GND pour:** most of the layer (west of x ~560, east of x ~860, the top and bottom strips); GND vias
  joined by thermal spokes seen e.g. at VW009, VW014, VW025, VCW001, VCW006, VCW033, VCE016, VCE021, VCE034, VE006,
  VE010-VE013, VE019, VE020, VE027, VE029, VE033, VE036, VE037; the top strip narrows to a neck through VCE001's pad.
  It reaches into the via field between the P1_15 / U0_RXD / P2_2 diagonals and the CAM_FRAME / SPIFI_MOSI traces
  (x ~580-800, y ~190-320), with VCW020 and VCW022 solid in it (how the pieces there join: for the zones survey).
  Other-net vias sit in round anti-pads; some GND vias are bare barrels in the trace channels (e.g. VCW028, VCW035,
  VCE026, VCE031, VE005).
- **The GND stub of F1** if the orchestrator keeps pour fingers in the zones step.
- **H2**, the netless wide dead-end run (773, 133) - (836, 73.5) - (1046, 73) (as the brief says; its west end is a
  blunt round end at ~(775-780, 128-137), its east end a chamfer at x ~1046).
- **A second netless island**, between CP_RST (T3003) and BUCK_MODE (T3004): a body x ~767-795, y ~177-250 (width
  24-29 raw; `cut --angle 0 --len 22` at y 190 / 210 / 230, `edges` along x 782: 176.9 -> 249.8) with a wide arm
  (raw 9.7-9.8, axis x+y ~966) running NE between the CP_RST and BUCK_MODE diagonals to a blunt end at ~(833, 133)
  (`edges` along the arm axis). It touches no pad or via: 9.4 of dark gap to VCE018's pad below (x 782), and the
  CP_RST / BUCK_MODE channels all round. Crops `n_790_160.png`, `o_790_160.png`. Like H2, copper without a net.
