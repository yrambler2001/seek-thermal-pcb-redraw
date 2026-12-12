# Step 5a: board-wide track width survey (width surveyor `ws`)

Purpose: a picture of the track widths that exist on the four routed layers (F.Cu, B.Cu, In2.Cu, In3.Cu), how
noisy one measurement is, and the smallest gaps, so that the orchestrator can choose the width classes before
drafting. Measurements only; the classes at the end are a proposal.

## Method

- Spots were chosen by eye: 3 x 3 tiles of 230 x 240 mil per layer (`view.py --overlay none`, zoom 3.8, 10-mil
  grid), then 7-20x crops of each area of interest. A spot sits on a straight run, mostly 8-10 mil or more from
  bends, pads, vias, junctions and visible scratches or stains (exceptions are marked: BGA dogbone necks and
  stubs are short by nature).
- Positions were refined with `measure.py A edges LAYER X1 Y1 X2 Y2` lines across groups of traces, or a first
  `width` run without `--angle`; the reported value is then `measure.py A width LAYER X Y --angle DEG` with the
  angle perpendicular to the run (0 = cut along x for a vertical trace, 90 for a horizontal one, 45/135 for
  diagonals). "auto (a)" = no `--angle` given, the tool chose the narrowest cut at angle a.
- Gaps: `measure.py A width LAYER X Y --angle DEG --dark` at the middle of the gap, angle along the shortest line
  between the two copper edges.
- The threshold is measure.py's Otsu threshold of a +-40 mil window (printed with the dark / light medians). Near
  the board edge the window takes in the black photo background and Otsu fails ("no plateau"); those few spots
  use a fixed threshold at the mid-level between laminate and copper ("fixed" in the tables).
- A small helper only ran `measure.py width` at the listed points and collected the printed numbers; no
  thresholding, region or skeleton extraction of my own.
- Units mil, board coordinates (origin top-left of the outline, y down). Trace names are the team-1 netlist group
  ids of that layer (Fnn on F.Cu, gnn on the other layers) and the pads / vias they join.

## Per-layer measurements

### F.Cu (29 thin, 8 wide, 3 in between, 8 dogbone necks, 1 stub)

| x | y | angle | width | thr | dark / light | note |
|---|---|---|---|---|---|---|
| 380.0 | 31.3 | 90 | 2.56 | 154.5 | 84 / 239 | thin: F18 top run (B10-H1), y 31 |
| 300.0 | 31.5 | 90 | 2.44 | 152.5 | 83 / 233 | thin: F18 top run, y 31 |
| 380.0 | 44.9 | 90 | 2.31 | 160.5 | 86 / 237 | thin: F71 top run (D8-VU008), y 45 |
| 295.6 | 85.0 | 0 | 2.75 | 155.5 | 83 / 229 | thin: F70 vertical (D9-VU005) |
| 327.8 | 75.0 | 0 | 2.91 | 157.5 | 83 / 231 | thin: F71 vertical x 328 |
| 203.8 | 54.0 | 0 | 2.82 | 160.5 | 85 / 234 | thin: F18 vertical x 204 |
| 507.0 | 150.0 | 0 | 2.56 | 157.5 | 84 / 230 | thin: F18 vertical x 507 |
| 507.1 | 300.0 | 0 | 2.48 | 159.5 | 86 / 229 | thin: F18 vertical x 507 |
| 480.0 | 411.9 | 90 | 2.28 | 160.5 | 85 / 234 | thin: F18 horizontal y 412 |
| 480.0 | 397.1 | 90 | 2.19 | 159.5 | 84 / 233 | thin: F17 horizontal y 397 (H2-J1.1) |
| 568.7 | 150.0 | 0 | 2.80 | 157.5 | 86 / 229 | thin: F111 vertical (VU002-VU061) |
| 574.7 | 210.0 | 0 | 2.69 | 160.5 | 87 / 231 | thin: F111 after its jog |
| 422.9 | 215.0 | 0 | 2.51 | 157.5 | 84 / 229 | thin: F08 vertical x 423 |
| 440.0 | 288.6 | 90 | 2.18 | 156.5 | 85 / 227 | thin: F56 horizontal y 289 (H3-VU067) |
| 47.3 | 360.0 | 0 | 2.49 | 161.5 | 87 / 238 | thin: F22 vertical x 47 (X1.3-U2.C1) |
| 99.9 | 402.0 | 90 | 2.75 | 158.5 | 82 / 232 | thin: F22 horizontal y 402 |
| 141.0 | 382.6 | 90 | 2.19 | 158.5 | 85 / 231 | thin: F23 (C20.2-U2.B1) y 383 |
| 343.6 | 390.0 | 0 | 2.28 | 158.5 | 84 / 232 | thin: F11 (F1-L3.4) x 344 |
| 338.8 | 525.0 | 0 | 2.42 | 159.5 | 85 / 231 | thin: F11 (L3.4-J2.4) x 339 |
| 265.2 | 360.0 | 0 | 2.39 | 157.5 | 84 / 229 | thin: F14 (D3-L7.2) x 265 |
| 359.6 | 385.0 | 0 | 2.48 | 156.5 | 84 / 230 | thin: F31 (G2-L2.8) x 360 |
| 374.8 | 380.0 | 0 | 2.42 | 156.5 | 83 / 229 | thin: F32 (G1-L2.7) x 375 |
| 398.1 | 405.2 | 135 | 2.18 | 156.5 | 85 / 227 | thin: F33 diagonal (VL005-L2.6) |
| 420.3 | 131.9 | 45 | 2.48 | 157.5 | 83 / 230 | thin: F07 diagonal (H8-J9) |
| 296.6 | 204.0 | 0 | 2.13 | 156.5 | 84 / 229 | thin: F72 (D7-VU050) between balls |
| 327.9 | 200.0 | 0 | 2.37 | 157.5 | 84 / 230 | thin: F67 (E7-VU051) between balls |
| 260.3 | 445.0 | 0 | 2.48 | 157.5 | 86 / 227 | thin: F04 (VL010-C13.2) x 260 |
| 239.4 | 489.0 | 0 | 2.11 | 157.5 | 88 / 224 | thin: F04 link C13.2-L6.2 x 239 |
| 239.9 | 409.0 | 0 | 2.73 | 156.5 | 85 / 227 | thin: F14 end into L7.2 x 240 (9 mil above the land) |
| 301.0 | 380.0 | 0 | 8.08 | 158.5 | 84 / 232 | wide: F40 (U2.E2-L3.7) x 301 |
| 315.6 | 390.0 | 0 | 7.86 | 159.5 | 85 / 233 | wide: F41 (U2.E1-L3.6) x 316 |
| 301.0 | 525.0 | 0 | 8.00 | 159.5 | 86 / 232 | wide: F13 (VL031-J2.2, USB pair) x 301 |
| 315.3 | 525.0 | 0 | 7.89 | 159.5 | 85 / 232 | wide: F12 (VL032-J2.3, USB pair) x 315 |
| 380.0 | 583.2 | 90 | 8.38 | 155.5 | 85 / 224 | wide: F28 band (J2.5-L4.2) y 583 |
| 280.9 | 256.5 | 0 | 8.19 | 157.5 | 84 / 230 | wide: F20 U2.D5-D4 link between balls |
| 312.5 | 256.5 | 0 | 8.38 | 158.5 | 84 / 231 | wide: F09 U2.E5-E4 link between balls |
| 327.6 | 265.9 | 90 | 8.41 | 159.5 | 84 / 232 | wide: F09 branch E4-F4 y 266 |
| 278.9 | 525.0 | 0 | 6.66 | 159.5 | 86 / 231 | in between: F06 (VL024-J2.1, VBUS) x 279 |
| 239.1 | 565.9 | 126.25 | 5.96 | 156.5 | 85 / 225 | in between: F06 band J2.1-L1.1 (runs at 36 deg) |
| 25.4 | 630.0 | 0 | 7.30 | 147.5 | 87 / 230 | in between: F25 strip (VL041-L8.2) x 25 |
| 462.0 | 153.7 | 46.1 | 4.16 | 157.5 | 83 / 230 | dogbone neck K8-VU038 (mid-point, ~3.5 mil from ball / ring) |
| 446.1 | 138.0 | 43.8 | 3.47 | 156.5 | 83 / 229 | dogbone neck J8-VU028 |
| 351.7 | 248.4 | 133.7 | 3.65 | 158.5 | 84 / 231 | dogbone neck F5-VU058 |
| 477.5 | 374.4 | 134.8 | 3.95 | 157.5 | 84 / 229 | dogbone neck K1-VL004 |
| 320.2 | 295.6 | 44.3 | 3.45 | 158.5 | 84 / 231 | dogbone neck E3-VU065 |
| 383.1 | 138.1 | 44 | 8.51 | 156.5 | 83 / 230 | dogbone neck G8-VU027 (wide neck) |
| 241.4 | 201.3 | 135.5 | 8.50 | 155.5 | 83 / 227 | dogbone neck C6-VU044 (wide neck) |
| 210.1 | 342.6 | 46 | 8.65 | 157.5 | 84 / 230 | dogbone neck B2-VU079 (wide neck) |
| 535.0 | 155.5 | auto (91.8) | 3.82 | 157.5 | 85 / 229 | short stub L5.3-VU041 (curved) |

Brightness check: at the centre of thin traces the copper is as bright as wide copper (`level --r 0.6`: 218-240
against light levels 229-239), so the 2.1-2.9 mil traces are fully resolved, not dimmed by blur.

### B.Cu (32 thin, 4 wide, 1 strip)

| x | y | angle | width | thr | dark / light | note |
|---|---|---|---|---|---|---|
| 450.0 | 26.6 | 90 | 4.16 | 147.5 | 83 / 230 | thin: g15 top-edge trace (VU005-C3.2) y 27 (highest value of a 3.0-3.5 run, see noise) |
| 270.0 | 75.7 | 90 | 3.26 | 160.5 | 89 / 229 | thin: g17 (VU062-VU009) y 76 |
| 480.3 | 81.7 | 90 | 2.72 | 157.5 | 85 / 228 | thin: g17 y 81 |
| 151.1 | 150.0 | 0 | 3.47 | 162.5 | 88 / 237 | thin: g17 vertical x 151 |
| 230.0 | 75.6 | 90 | 3.38 | 162.5 | 88 / 235 | thin: g17 at x 230 |
| 280.4 | 299.6 | auto (140.2) | 2.96 | 164.5 | 90 / 237 | thin: g09 branch to C19.1 x 281 |
| 380.1 | 270.7 | 90 | 3.11 | 160.5 | 89 / 233 | thin: g09 main run y 271 |
| 598.0 | 290.0 | 0 | 3.00 | 161.5 | 89 / 236 | thin: g09 x 598 |
| 617.1 | 420.0 | auto (11.8) | 3.36 | 153.5 | 79 / 238 | thin: g09 x 617 |
| 328.1 | 350.0 | 0 | 3.40 | 164.5 | 92 / 237 | thin: g39 (VU065-VL024) x 328 |
| 550.7 | 205.0 | 0 | 2.92 | 162.5 | 88 / 234 | thin: g40 (VU041-VU058) x 551 |
| 400.0 | 240.9 | 90 | 3.30 | 159.5 | 88 / 232 | thin: g40 y 241 |
| 508.9 | 380.0 | 0 | 3.61 | 159.5 | 86 / 235 | thin: g38 (VU067-VL017) x 509 |
| 518.6 | 380.0 | 0 | 3.59 | 159.5 | 85 / 235 | thin: g37 (VU066-VL016) x 519 |
| 582.8 | 300.0 | 0 | 2.49 | 160.5 | 85 / 236 | thin: g34 (VU061-R3.5) x 583 |
| 595.2 | 365.0 | auto (176.8) | 3.10 | 160.5 | 86 / 238 | thin: g35 (R3.7-VL007) |
| 110.0 | 567.8 | 90 | 2.80 | 159.5 | 88 / 230 | thin: g11 (VL036-R1.1) y 568 |
| 400.0 | 518.0 | 90 | 3.42 | 163.5 | 90 / 235 | thin: g44 (R4.2-J3.18) y 518 (three parallel traces) |
| 400.0 | 526.6 | 90 | 3.24 | 162.5 | 89 / 234 | thin: g41 (VL031-VL040) y 527 |
| 400.0 | 534.6 | 90 | 3.27 | 162.5 | 89 / 233 | thin: g42 (VL032-VL039) y 535 |
| 420.0 | 606.2 | 90 | 3.60 | 160.5 | 87 / 231 | thin: trace y 606 (pair with y 615, net not identified) |
| 430.0 | 615.0 | 90 | 3.32 | 160.5 | 87 / 230 | thin: trace y 615 |
| 430.0 | 471.2 | 90 | 3.12 | 162.5 | 88 / 234 | thin: g43 (VL004-J3.22) y 471 |
| 300.0 | 85.4 | 90 | 3.19 | 160.5 | 88 / 232 | thin: g22 (VU033-U5.6) y 85 |
| 349.7 | 140.0 | 0 | 3.12 | 164.5 | 88 / 241 | thin: g22 x 350 |
| 400.0 | 177.4 | 90 | 3.33 | 162.5 | 89 / 234 | thin: g22 y 177 |
| 313.0 | 150.0 | 0 | 3.08 | 161.5 | 86 / 237 | thin: g23 (VU024-U5.7) x 313 |
| 400.0 | 208.7 | 90 | 3.47 | 160.5 | 88 / 231 | thin: g23 y 209 |
| 230.0 | 115.5 | 90 | 3.51 | 159.5 | 86 / 232 | thin: g23 at x 230 |
| 452.8 | 420.0 | 0 | 3.26 | 162.5 | 89 / 235 | thin: vertical x 453 |
| 470.6 | 420.0 | 0 | 3.34 | 162.5 | 88 / 235 | thin: vertical x 471 |
| 325.9 | 662.0 | 0 | 2.93 | 158.5 | 88 / 227 | thin: J3 pin-to-via trace x 326 |
| 190.0 | 301.7 | 90 | 7.20 | 165.5 | 91 / 239 | wide: g14 (C12.1-VU080, VSSA) y 302 |
| 170.0 | 316.7 | 90 | 8.40 | 164.5 | 91 / 237 | wide: g13 (C12.2-VU079, VDDA) y 317 |
| 177.2 | 540.0 | 0 | 8.92 | 162.5 | 89 / 236 | wide: g08 (C23.1-VL038) x 177 |
| 150.0 | 583.4 | 90 | 9.56 | 163.5 | 89 / 238 | wide: g08 horizontal y 583 |
| 400.0 | 193.0 | 90 | 14.46 | 161.5 | 89 / 233 | strip of VU045 (isolated copper, x 336-462) y 193 |

### In2.Cu (32 thin; no wide traces on this layer)

| x | y | angle | width | thr | dark / light | note |
|---|---|---|---|---|---|---|
| 469.6 | 320.0 | 0 | 2.95 | 176.5 | 127 / 225 | g13 (VU038-VL005) x 470 |
| 430.5 | 220.0 | 0 | 3.12 | 179.5 | 130 / 228 | g13 x 430 |
| 501.5 | 320.0 | 0 | 3.95 | 177.5 | 135 / 222 | g08 (VU016-VL008) x 501 |
| 422.7 | 118.0 | 0 | 3.28 | 174.5 | 127 / 222 | g08 x 423 |
| 480.0 | 412.3 | 90 | 4.02 | 179.5 | 131 / 228 | g08 y 412 |
| 518.8 | 320.0 | 0 | 3.64 | 178.5 | 136 / 221 | g09 (VU019-VL062) x 519 |
| 518.8 | 430.0 | 0 | 3.05 | 178.5 | 130 / 226 | g09 x 519 lower |
| 550.3 | 320.0 | 0 | 3.02 | 177.5 | 137 / 219 | g10 (VU030-VL063) x 550 |
| 566.7 | 430.0 | 0 | 3.45 | 176.5 | 123 / 229 | g10 x 567 lower |
| 470.0 | 634.0 | 90 | 3.16 | 174.5 | 134 / 215 | g10 y 634 |
| 566.1 | 320.0 | 0 | 3.28 | 174.5 | 134 / 215 | g11 (VU039-VL064) x 566 |
| 610.1 | 430.0 | 0 | 3.22 | 169.5 | 121 / 229 | g11 x 610 |
| 480.0 | 653.3 | 90 | 3.76 | 174.5 | 132 / 217 | g11 y 653 |
| 598.2 | 320.0 | 0 | 2.98 | 177.5 | 139 / 216 | g12 (VU047-VL065) x 598 |
| 620.8 | 430.0 | 0 | 3.04 | 178.0 fixed | 117 / 229 | g12 x 621 (near the board edge) |
| 540.0 | 689.4 | 90 | 2.82 | 168.5 | 131 / 215 | g12 y 689 |
| 300.0 | 83.1 | 90 | 3.34 | 173.5 | 124 / 221 | g05 (VU010-VU082) y 83 |
| 373.9 | 201.0 | 0 | 2.83 | 179.5 | 132 / 227 | g05 x 374 |
| 339.3 | 60.0 | 0 | 2.88 | 174.5 | 124 / 223 | g06 (VU014-VU018) x 339 |
| 400.0 | 44.5 | 90 | 3.13 | 175.5 | 129 / 222 | g06 y 44 |
| 440.0 | 79.1 | 90 | 2.91 | 171.5 | 128 / 214 | g07 (VU015-VU046) y 79 |
| 300.0 | 145.7 | 90 | 3.81 | 178.5 | 130 / 227 | g15 (VU023-VL003) y 146 |
| 343.4 | 240.0 | 0 | 3.17 | 176.5 | 134 / 219 | g15 x 343 |
| 400.0 | 366.8 | 90 | 2.67 | 173.5 | 121 / 224 | g15 y 367 |
| 281.2 | 300.0 | 0 | 3.44 | 179.5 | 129 / 228 | g14 (VU036-VL050) x 281 |
| 309.6 | 420.0 | 0 | 2.93 | 173.5 | 120 / 224 | g14 x 310 |
| 261.6 | 510.0 | 0 | 2.35 | 173.5 | 123 / 222 | g14 x 262 (dim, see doubtful spots) |
| 246.4 | 580.0 | 0 | 3.04 | 170.5 | 117 / 224 | g14 x 246 |
| 298.5 | 615.0 | 0 | 2.76 | 171.5 | 121 / 222 | g16 (VL020-VL057) x 299 |
| 310.2 | 630.0 | 0 | 3.00 | 170.5 | 121 / 219 | g17 (VL021-VL060) x 310 |
| 416.7 | 530.0 | 0 | 3.05 | 174.5 | 129 / 221 | g18 (VL022-VL054) x 417 |
| 441.7 | 540.0 | 0 | 2.91 | 179.5 | 133 / 226 | g19 (VL023-VL056) x 442 |

In2 levels: copper 214-229, laminate / see-through 117-139; the brownish see-through bands sit between the two
and did not create false plateaus at these spots (each spot was checked on a crop to be the clearly light trace).

### In3.Cu (27 thin; no wide traces on this layer)

| x | y | angle | width | thr | dark / light | note |
|---|---|---|---|---|---|---|
| 400.0 | 22.5 | 90 | 4.07 | 166.0 fixed | 116 / 212 | g08 (VU005-VL043) y 22 (near the board edge) |
| 612.6 | 450.0 | 0 | 3.65 | 154.5 | 116 / 204 | g08 x 613 |
| 597.0 | 200.0 | 0 | 3.58 | 170.5 | 133 / 207 | g08 x 597 |
| 400.0 | 33.2 | 90 | 3.88 | 166.0 fixed | 120 / 210 | g07 (VU042-VU002) y 33 |
| 400.0 | 115.2 | 90 | 3.61 | 164.5 | 114 / 212 | g12 (VU050-VU022) y 115 |
| 400.0 | 144.4 | 90 | 4.11 | 164.5 | 112 / 212 | g13 or g14 run at y 144 |
| 330.0 | 334.5 | 90 | 3.23 | 159.5 | 108 / 207 | g13 (VU028-VL061) y 335 |
| 211.2 | 450.0 | 0 | 2.91 | 166.5 | 116 / 215 | g13 x 211 |
| 330.0 | 255.0 | 90 | 3.96 | 167.5 | 117 / 216 | g16 (VU052-VL036) y 255 |
| 196.7 | 450.0 | 0 | 3.67 | 167.5 | 116 / 217 | g16 x 197 |
| 330.0 | 365.9 | 90 | 2.98 | 158.5 | 105 / 208 | g15 (VU040-VL053) y 366 |
| 224.5 | 450.0 | 0 | 2.97 | 166.5 | 117 / 213 | g15 x 225 |
| 457.2 | 450.0 | 0 | 3.36 | 164.5 | 116 / 210 | g19 (VL003-VL033) x 457 |
| 480.4 | 450.0 | 0 | 3.62 | 164.5 | 121 / 206 | g21 / g22 vertical x 480 |
| 514.3 | 450.0 | 0 | 4.12 | 169.5 | 132 / 208 | g17 (VU053-VL047) x 514 |
| 350.0 | 597.6 | 90 | 4.39 | 165.5 | 126 / 201 | g17 or g20 run at y 598 |
| 560.1 | 450.0 | 0 | 4.54 | 169.5 | 130 / 209 | g09 (VU008-VL037) x 560 (on a width step, see neck-downs) |
| 549.2 | 200.0 | 0 | 2.69 | 169.5 | 130 / 208 | g09 x 549 |
| 574.1 | 450.0 | 0 | 4.09 | 167.5 | 126 / 209 | g11 (VU017-VL055) x 574 |
| 566.3 | 200.0 | 0 | 3.24 | 170.5 | 129 / 210 | g11 x 566 |
| 350.0 | 697.7 | 90 | 3.85 | 163.0 fixed | 109 / 214 | g11 y 698 (near the board edge) |
| 585.3 | 190.0 | 0 | 3.45 | 169.5 | 128 / 210 | g10 (VU009-VL007) x 585 |
| 585.3 | 212.0 | 0 | 2.87 | 171.5 | 131 / 210 | g10 x 585 |
| 484.6 | 200.0 | 0 | 3.88 | 161.5 | 127 / 197 | vertical trace x 485 |
| 350.0 | 684.3 | 90 | 3.62 | 162.5 | 112 / 212 | g21 (VL024-VL029) y 684 |
| 248.0 | 600.0 | auto (169.0) | 3.14 | 161.5 | 119 / 201 | g21 x 248 |
| 385.0 | 568.8 | 90 | 3.30 | 161.5 | 125 / 196 | g22 (VU082-VL044) y 569 |

Excluded spots (measured, then dropped because the spot was bad, not because of the value): In3 (585.3, 200) 1.82
(scratch along the trace), In3 (400, 569) auto 1.77 (dark band along the edge), In3 (407.7, 200) 5.25 (on a bend);
B.Cu (230, 86.9) 5.21 (on a bend; the same trace is 3.1-3.3 a few mil further on), B.Cu (588, 360) 5.33 and
(311, 656) 4.53 (the point was on a land / a different feature; replaced by the g35 and J3-trace rows above).

## Noise (repeat measurements on one straight run)

Three points along the same run, 7-40 mil apart; "fixed" = the same points with `--thr` at the mid-level between
the printed laminate and copper levels.

| layer | trace | points | widths (Otsu) | widths (fixed thr) | range |
|---|---|---|---|---|---|
| F.Cu | F18 y 31.4 (thin) | x 280 / 300 / 320 | 2.23 / 2.44 / 2.41 | 2.17 / 2.39 / 2.36 (thr 161) | 0.21 |
| F.Cu | F18 x 507 (thin) | y 140 / 150 / 160 | 2.62 / 2.56 / 2.80 | | 0.24 |
| F.Cu | F22 x 47.2 (thin) | y 345 / 360 / 375 | 2.01 / 2.49 / 2.64 | | 0.63 (2.01 = edge bite) |
| F.Cu | F40 x 301 (wide) | y 380 / 390 / 400 | 8.08 / 8.25 / 7.80 | 8.08 / 8.26 / 7.81 (thr 158) | 0.45 |
| F.Cu | F13 x 301 (wide) | y 515 / 522 / 529 | 7.81 / 7.89 / 7.82 | | 0.08 |
| B.Cu | g17 y 75.7 (thin) | x 250 / 270 / 290 | 3.07 / 3.26 / 3.04 | 3.08 / 3.27 / 3.04 (thr 159) | 0.22 |
| B.Cu | g09 x 598 (thin) | y 280 / 290 / 300 | 3.03 / 3.00 / 3.28 | | 0.28 |
| B.Cu | g22 y 177.4 (thin) | x 380 / 400 / 420 | 3.26 / 3.33 / 3.49 | | 0.23 |
| B.Cu | g14 y 301.7 (wide) | x 175 / 190 / 205 | 7.31 / 7.20 / 7.01 | 7.32 / 7.21 / 7.02 (thr 165) | 0.30 |
| B.Cu | g08 x 177.2 (wide) | y 530 / 540 / 550 | 9.38 / 8.92 / 9.42 | | 0.50 |
| B.Cu | g15 y 26.6 (thin, top edge) | 13 points x 340-510 | 2.87 .. 4.16 (most 3.0-3.5) | | 1.29 |
| In2 | g09 x 518.8 | y 300 / 320 / 340 | 3.67 / 3.64 / 3.62 | 3.67 / 3.65 / 3.60 (thr 178) | 0.05 |
| In2 | g11 x 566.1 | y 280 / 295 / 310 | 2.95 / 3.79 / 3.32 | | 0.84 |
| In2 | g14 x 281.2 | y 290 / 305 / 320 | 3.36 / 3.05 / 3.00 | 3.38 / 3.06 / 3.00 (thr 178) | 0.36 |
| In2 | g05 y 83.1 | x 260 / 280 / 300 | 3.47 / 4.16 / 3.34 | | 0.82 |
| In2 | g08 x 501.5 | y 290 / 330 / 370 | 3.03 / 3.89 / 3.16 | | 0.86 |
| In3 | g09 x 560.1 | y 430 / 450 / 470 | 3.05 / 4.53 / 3.81 | 3.05 / 4.53 / 3.81 (thr 170) | 1.48 (width step, see below) |
| In3 | g16 x 196.7 | y 430 / 450 / 470 | 3.62 / 3.67 / 3.03 | | 0.64 |
| In3 | g15 x 224.5 | y 420 / 450 / 480 | 3.38 / 2.97 / 3.12 | 3.39 / 2.99 / 3.10 (thr 165) | 0.41 |
| In3 | g12 y 115.2 | x 380 / 400 / 420 | 3.51 / 3.61 / 2.88 | | 0.73 |
| In3 | g11 x 574.1 | y 430 / 450 / 470 | 3.57 / 4.09 / 4.02 | | 0.52 |

What this says:
- **Fixed threshold**: changes a width by 0.00-0.06 mil everywhere (Otsu sits within 1-5 grey levels of the
  mid-level, and the edges are steep). The threshold is not a noise source.
- **Scatter of one measurement** (edge roughness, grinding marks, scratches): F.Cu and B.Cu about +-0.15-0.3
  (range 0.1-0.5 on one run); In2 and In3 about +-0.4 (range up to 0.85, In3 up to 1.5 where the width steps). A
  single inner-layer measurement cannot tell 3.0 from 3.8.
- The spread of each layer's thin cluster (sd 0.22 / 0.31 / 0.37 / 0.48 on F / B / In2 / In3) is the same size as
  the within-trace scatter, so each layer's thin traces look like one width.

## Gaps (smallest seen per layer)

| layer | x | y | angle | gap | thr | dark / light | between |
|---|---|---|---|---|---|---|---|
| F.Cu | 294.5 | 430.0 | 0 | 5.05 | 159.5 | 86 / 233 | VL014 ring - L3.7 land / F40 (drawn: 4.35, a DRC error) |
| F.Cu | 441.9 | 483.0 | 0 | 5.76 | 160.5 | 87 / 231 | L2.4 neck - F01 pour |
| F.Cu | 462.4 | 121.8 | 136.3 | 6.28 | 156.5 | 83 / 229 | VU028 ring - U2.K9 ball (diagonal) |
| F.Cu | 308.2 | 525.0 | 0 | 6.32 | 159.5 | 86 / 232 | F13 - F12 USB pair, trace - trace |
| F.Cu | 308.3 | 390.0 | 0 | 6.56 | 159.5 | 85 / 233 | F40 - F41 trace - trace |
| F.Cu | 319.7 | 122.0 | 44.5 | 6.58 | 156.5 | 83 / 230 | VU026 ring - U2.E9 ball |
| F.Cu | 437.0 | 293.2 | 90 | 6.79 | 156.5 | 85 / 226 | F56 trace - F50 (J3) trace |
| F.Cu | 301.5 | 209.2 | 0 | 6.96 | 157.5 | 84 / 229 | F72 thin trace - U2.E6 ball |
| F.Cu | 462.4 | 170.0 | 46.8 | 7.00 | 158.5 | 83 / 231 | VU038 ring - U2.K7 ball |
| F.Cu | 291.6 | 209.2 | 0 | 7.14 | 156.5 | 84 / 228 | F72 thin trace - U2.D6 ball |
| F.Cu | 441.9 | 478.0 | 0 | 7.18 | 160.5 | 87 / 231 | L2.4 land - F01 pour |
| F.Cu | 512.0 | 215.0 | 0 | 7.52 | 159.5 | 85 / 231 | F18 trace x 507 - pour finger |
| F.Cu | 300.0 | 27.0 | 90 | 7.58 | 149.5 | 82 / 233 | F18 trace y 31 - top pour band |
| B.Cu | 420.0 | 29.5 | 90 | 2.34 | 150.5 | 85 / 230 | g15 top trace - R8.1 land |
| B.Cu | 494.0 | 29.5 | 90 | 2.52 | 149.5 | 83 / 231 | g15 top trace - C3.1 land |
| B.Cu | 384.0 | 30.3 | 90 | 3.65 | 152.5 | 86 / 234 | g15 top trace - C25.2 land |
| B.Cu | 354.0 | 30.3 | 90 | 3.68 | 154.5 | 87 / 237 | g15 top trace - C25.1 land |
| B.Cu | 291.0 | 89.5 | 90 | 3.78 | 160.5 | 88 / 232 | g22 trace y 85 - U5.4 land |
| B.Cu | 400.0 | 530.6 | 90 | 4.73 | 162.5 | 89 / 234 | g41 - g42 parallel traces |
| B.Cu | 430.0 | 610.7 | 90 | 5.28 | 160.5 | 87 / 231 | y 606 - y 615 traces |
| B.Cu | 400.0 | 522.4 | 90 | 5.32 | 162.5 | 89 / 235 | g44 - g41 traces |
| B.Cu | 518.8 | 139.6 | 126.5 | 5.75 | 160.5 | 90 / 229 | VU029 ring - U5.6 land corner (drawn: 4.9) |
| B.Cu | 513.7 | 380.0 | 0 | 6.03 | 159.5 | 85 / 235 | g38 - g37 traces |
| B.Cu | 383.9 | 678.0 | 73.7 | 6.36 | 159.5 | 87 / 229 | VL063 ring - J3.3 land corner (drawn: 4.5) |
| B.Cu | 404.5 | 677.5 | 90 | 6.41 | 159.5 | 87 / 229 | VL064 ring - J3.1 land (drawn: 4.8) |
| B.Cu | 590.0 | 662.2 | 90 | 6.41 | 157.5 | 85 / 230 | U1.3 / C14.2 land - pour g03 |
| B.Cu | 518.2 | 161.3 | 68.6 | 7.33 | 160.5 | 90 / 229 | VU041 ring - U5.6 land corner (drawn: 4.76) |
| In2 | 577.2 | 644.8 | auto (60.8) | 3.81 | 174.5 | 133 / 215 | VL052 pour bar - g11 trace |
| In2 | 192.5 | 78.0 | 90 | 4.62 | 178.5 | 131 / 223 | g05 trace - large pour above |
| In2 | 605.1 | 537.2 | auto (30.0) | 4.70 | 171.5 | 130 / 222 | VL030 pour piece - g11 trace |
| In2 | 202.0 | 78.0 | 90 | 5.41 | 178.5 | 133 / 223 | g05 trace - large pour above |
| In2 | 241.3 | 551.8 | auto (17.8) | 6.01 | 172.5 | 122 / 222 | g14 trace - large pour |
| In2 | 276.4 | 288.0 | 0 | 6.03 | 178.5 | 131 / 226 | g14 trace - large pour |
| In2 | 400.0 | 39.5 | 90 | 6.59 | 169.5 | 127 / 222 | g06 trace - top pour band |
| In2 | 572.0 | 430.0 | 0 | 6.95 | 175.5 | 122 / 228 | g10 trace - VL019 island |
| In2 | 425.6 | 200.0 | 0 | 7.02 | 178.5 | 129 / 227 | g03 pour - g13 trace |
| In2 | 379.8 | 200.0 | 0 | 7.16 | 179.5 | 132 / 227 | g05 trace - g03 pour |
| In2 | 615.5 | 430.0 | 0 | 7.57 | 178.0 fixed | 120 / 229 | g11 - g12 traces (near the board edge) |
| In3 | 454.0 | 119.2 | 90 | 4.17 | 165.5 | 122 / 207 | g12 trace - VU028 pad |
| In3 | 330.0 | 260.1 | 90 | 6.31 | 167.5 | 117 / 217 | g16 trace - P4 pour |
| In3 | 617.6 | 450.0 | 0 | 6.56 | 165.0 fixed | 115 / 205 | g08 trace - right-edge pour band |
| In3 | 400.0 | 27.9 | 90 | 6.62 | 166.0 fixed | 118 / 211 | g08 - g07 traces |
| In3 | 229.4 | 450.0 | 0 | 6.75 | 165.5 | 117 / 212 | g15 trace - P6 pour |
| In3 | 330.0 | 339.5 | 90 | 6.76 | 159.5 | 107 / 207 | g13 trace - copper below |
| In3 | 330.0 | 371.0 | 90 | 7.15 | 158.5 | 105 / 208 | g15 trace - P6 pour |
| In3 | 447.8 | 82.0 | 0 | 8.52 | 166.5 | 122 / 208 | VU006 island - VU017 trace |
| In3 | 591.0 | 200.0 | 0 | 9.01 | 170.5 | 131 / 208 | g10 - g08 traces |
| In3 | 567.0 | 450.0 | 0 | 9.66 | 168.5 | 128 / 209 | g09 - g11 traces |

Notes on gaps:
- The original is below the approved 5-mil clearance in several places: B.Cu top-edge trace vs R8.1 / C3.1
  (2.3-2.5) and vs C25 (3.7), B.Cu g22 vs U5.4 (3.8), In2 3.8-4.7, In3 4.2, B.Cu g41 / g42 4.7. These are photo
  gaps; B.Cu reads copper about 0.4-0.9 wider than F.Cu (see below), so its true gaps may be ~0.5 larger.
- At land corners the photo gaps are larger than the drawn ones (VU029 / VU041 vs U5.6, VL063 / VL064 vs J3.3 /
  J3.1: photo 5.8-7.3 against drawn 4.5-4.9; VL014 vs L3.7 photo 5.05 against drawn 4.35): the photo lands have
  rounded corners that the drawn rectangles do not have.
- On F.Cu, the thin traces between BGA balls clear the balls by 7.0-7.1 and the via rings clear the diagonal balls
  by 6.3-7.0.

## Neck-downs and width changes along one trace

- **F.Cu F06** (VL024 - J2.1 - L1.1, VBUS): 6.25-6.66 along x 279 (y 520-555), 5.96 on the band from J2.1 to L1.1
  at (239, 566). Difference ~0.5: borderline, may be one width.
- **F.Cu F13 / F12 / F06**: widen to 8.9-10.7 at y 560-572 where they enter the J2 lands (land flare, already in
  the J2 note); at y 477-503 the 8-10-wide copper is the L3.2 / L3.3 lands themselves, not the trace.
- **F.Cu F11**: 4.4 at (338.4, 500) just below the L3.4 land (flare into the land), 2.1-2.4 elsewhere.
- **F.Cu dogbones**: two neck widths: 3.4-4.2 (K8, J8, F5, K1, E3) and 8.5-8.7 (G8 -> VU027, C6 -> VU044,
  B2 -> VU079). The necks are only ~7 mil long between ball and ring, so fillets / teardrops may decide their
  width; the narrow ones are wider than the 2.5-mil thin traces on the same layer.
- **In3 g09 (x 560) and g11 (x 574)**: both step at y ~445-455: g09 3.1-3.3 (y 400-445) -> 3.7-3.9 (y 455-520),
  g11 3.7-3.8 -> 4.0-4.2; the third trace g08 (x 613) does not step (3.4-3.65). Two neighbours stepping at the
  same y looks like a grinding-depth / photo band, not a design neck. Doubtful.
- **B.Cu g15** (top-edge trace): 2.87-4.16 along x 340-510 with no clear step (most points 3.0-3.5): edge noise.
- Local thinning (damage, not design): B.Cu g17 2.29-2.36 at x 275-278 (y 75.6) against 3.0-3.3 around; B.Cu g09
  branch 2.67 at (281, 323) against 3.2-3.3 at y 310 / 330.
- No width change seen along F40 / F41 (7.5-8.3 from the BGA ball to L3) or the thin F.Cu / B.Cu runs.

## Clusters

| layer | cluster | n | mean | sd | min - max | spots that fit none |
|---|---|---|---|---|---|---|
| F.Cu | thin | 29 | 2.46 | 0.22 | 2.11 - 2.91 | |
| F.Cu | wide | 8 | 8.15 | 0.22 | 7.86 - 8.41 | F06 6.0-6.7 (VBUS), F25 strip 7.30 |
| F.Cu | dogbone necks | 5 + 3 | 3.74 / 8.55 | 0.31 / 0.09 | 3.45 - 4.16 / 8.50 - 8.65 | narrow necks: between the classes |
| B.Cu | thin | 32 | 3.25 | 0.31 | 2.49 - 4.16 | |
| B.Cu | wide | 4 | (7.20, 8.40, 8.92 / 9.56) | | 7.0 - 9.6 | the four do not agree: g14 7.0-7.3 (VSSA), g13 8.4 (VDDA), g08 8.9-9.6; VU045 strip 14.5 |
| In2 | thin | 32 | 3.15 | 0.37 | 2.35 - 4.02 | none |
| In3 | thin | 27 | 3.58 | 0.48 | 2.69 - 4.54 | none |

Board-wide: every routed trace falls into a thin group (2.1-4.5 depending on the layer) or a wide group (7-9.6, F.Cu
and B.Cu only). No reading falls between 4.6 and 5.9; only the F06 / F25 copper (6.0-7.3) lies between the two
groups.

**The thin cluster sits at a different value on each layer** (2.46 / 3.25 / 3.15 / 3.58), far more than the noise
of the means (+-0.05-0.1). This matches how the layers read other copper: via rings F.Cu 16.0 vs B.Cu 16.9 (step
4a), 0402 lands F.Cu 18.3-18.6 vs B.Cu 19.3-19.4 (step 3), inner via pads ~17. The F / B difference of the thin
traces (0.79) equals the ring difference (0.9) within noise, so it is a per-layer reading offset (etch, grinding,
photo), the same for all copper on a layer, not a different design width.

Reading offset per layer, if the design via ring is the decided 16.5: F.Cu -0.5, B.Cu +0.4, inner layers about
+0.5 (pads ~17). Removing it: thin = F 2.96, B 2.85, In2 2.65, In3 3.08 -> **one thin class of about 2.9 mil**
(board-wide mean of the corrected layer means ~2.9, sd of the four ~0.2). Wide on F.Cu: 8.15 + 0.5 = 8.65.

Bias-free check: the difference wide - thin on F.Cu is 5.69 +- 0.1 (no offset in it). Candidate pairs:
0.075 / 0.22 mm (2.95 / 8.66, difference 5.71), 3 / 8.5 mil (5.5), 4 / 10 mil (6.0), 0.1 / 0.25 mm (5.9),
2.5 / 8 mil (5.5). **4 / 8 mil (difference 4) does not fit**: it would need the thin traces to lose ~1.5 mil while
the wide traces, via rings and BGA lands on the same layer lose almost nothing. 4 / 10 mil fits the difference but
would put the F.Cu offset at about -1.6, which would make the F.Cu via rings ~17.6 and the BGA lands ~0.39 mm
-- unlikely next to the 16-16.5 ring and 0.35 mm land readings.

**Round mil or round metric?** Cannot be told from the widths: 3 mil vs 0.075 mm differ by 0.05 mil and 8 mil vs
0.2 mm by 0.13 mil, both far below the +-0.3-0.5 reading offset uncertainty. The bias-corrected values happen to
sit very close to 0.075 mm and 0.22 mm (2.95 / 8.66), but 3 / 8.5 mil is within the same uncertainty.

## Proposed width classes (the orchestrator decides)

1. **Thin (signal) class, all four layers: 3 mil (= 0.076 mm; 0.075 mm equally possible).** Reason: the four
   layers' thin clusters become one value (~2.9) after the per-layer offset taken from the via rings; it also
   matches the tightest original gaps (~2.3-3.7 on B.Cu), i.e. a 3/3-mil design. Drafters should classify a trace
   as thin if it reads <= ~4.6 mil on any layer (F.Cu 2.1-2.9, B.Cu 2.5-4.2, In2 2.3-4.0, In3 2.7-4.5) and not
   record their raw reading as the width.
2. **Wide class: 8.5 mil (0.22 mm = 8.66 equally possible)**, used on F.Cu (USB pair F12 / F13, F40 / F41 to L3,
   BGA links D5-D4, E5-E4-F4, J2.5 band F28, the wide dogbone necks). If the orchestrator prefers the raw F.Cu
   reading, 8 mil is the alternative (raw mean 8.15).
3. **Own widths (outliers, keep as measured after the layer offset)**: F.Cu F06 VBUS (raw 6.0-6.7 -> ~6.5-7.2),
   F.Cu F25 strip (7.3 -> ~7.8), B.Cu g14 VSSA (7.0-7.3 -> ~6.8), B.Cu g13 VDDA (8.4 -> ~8.0, could join the
   wide class), B.Cu g08 FB / VL038 trace (8.9-9.6 -> ~8.5-9.2, could join the wide class), B.Cu VU045 strip
   (14.5, an isolated copper strip; possibly a zone piece rather than a track).
4. **F.Cu dogbone necks**: narrow ones 3.4-4.2 raw -> the thin class plus teardrops would explain them better
   than a separate 4-mil class; wide ones -> wide class.

## Doubtful spots

| layer | place | what |
|---|---|---|
| F.Cu | (47.2, 345) | edge bite on F22: 2.01 against 2.49-2.64 a few mil away |
| B.Cu | (275-278, 75.6) | discoloured spot on g17: 2.29-2.36 against 3.0-3.3 around (also in the netlist notes) |
| B.Cu | (281, 323) | g09 branch to C19.1 thins to 2.67 (3.2-3.3 above and below) |
| B.Cu | (420, 29.5), (494, 29.5) | pad top edges of R8.1 / C3.1 are rough (edge scans cross the threshold several times between y 30.8 and 31.8): the 2.3-2.5 gaps may be 0.5-1 mil larger |
| B.Cu | (450, 26.6) | g15 reads 4.16 here, 3.0-3.5 at most other points |
| B.Cu | (400, 193) | VU045's 14.5-mil isolated strip: a track or a zone remnant? |
| In2 | (342-343, 225-232) | dark scratch along the left edge of g15: 2.10 there, 3.17 at y 240 |
| In2 | (400, 42-43) | dark / blue line along the upper edge of g06: 1.93 at y 43, 3.13 at y 44.5 |
| In2 | (261.6, 500-515) | g14 dim and grainy: 2.35-2.90 against 3.0-3.4 elsewhere on g14 |
| In2 | whole layer | within-trace scatter up to 0.85 (see-through texture, scratches): one In2 reading is good to +-0.4 at best |
| In2 | (615-621, 430) | near the board edge: Otsu fails, measured with a fixed threshold 178 |
| In3 | (584-587, 197-202) | scratch along g10: 1.82 at y 200, 2.87-3.45 at y 212 / 190 (excluded) |
| In3 | (395-415, 567-569) | dark band along the upper edge of g22: 1.77 at x 400, no plateau at x 415, 3.30 at x 385 |
| In3 | x 560 / 574, y ~445-455 | width step on g09 and g11 at the same y (see neck-downs) |
| In3 | y 22 / 33 / 698 | near the board edge: measured with a fixed threshold 163-166 |
| F.Cu, B.Cu | dogbone necks, short stubs | too short for a clean trace width (fillets / teardrops) |

Known doubtful places from the netlist step that lie on traces but were not re-measured here: F.Cu (209, 395.5)
scratch on F22, F.Cu (123, 369) X1.1-C20.2 neck, In2 (343.5, 282.3) round dark spot on g15, In2 (454.5, 410)
bite on g08, In3 (248, 635) and (222, 666) grey spots.
