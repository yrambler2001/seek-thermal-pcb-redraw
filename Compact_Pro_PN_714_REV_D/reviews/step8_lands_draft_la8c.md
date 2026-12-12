# Board C step 8: lands, drafter la8c (2026-11-29)

Opus; ~445k tokens, 170 tool calls. The drafter's final report (saved by the orchestrator).

Four land changes, everything else kept. Private build: readback 0, no PROBLEM line; **DRC 0 violations, 0
unconnected, 3 excluded** (with the 8a rules).

**Files (6):** `footprints/WSON6_2x2_EP_BE.yaml` (U4.7), new `footprints/SMD0402_P39_C20.yaml` (C20's 2 lands),
`parts/bottom_east.yaml` (C20's fp + note), `footprints/SMD0402_P39.yaml` (note only), `footprints/WSON8_6x5_P1.27.yaml`
(8 pads + note), `footprints/SENSOR_23P_P0.24.yaml` (23 pads + note).

## Decisions

1. **U4.7's chamfer**: `chamfrect`, legs 14.28, corner `tl` in the footprint (bottom-left in top view; U4 is a bottom
   part; the build's crop on the photo's corner). Photo edge x - y = 1029.96 raw / 1030.03 design (14 points, rms 0.09,
   direction 46.9 deg). BUCK_SW 3.40 -> 5.70 (both clearance items gone); zonecheck EXTRA round U4 121 -> 14 mil^2.
2. **P39 kept 18.95 square**: every side of all 52 P39 lands measured: clean sides -0.02 per side on F.Cu (43 sides),
   +0.09 on B.Cu (82), spread ~0.27; 19.06 pooled design (noise). P40 / P41 not compared (P39 does not differ).
   **C20 its own land type** (`SMD0402_P39_C20`): both lands read ~1 mil taller (20.05 / 20.10 raw vs 18.4-19.3, mean
   18.94, for the other bottom lands: 3-4 x the spread; step 3 had seen it too): 18.95 x 19.97, C20.1 centred y 38.415,
   C20.2 y 37.63. XTAL1 trunk to C20.1 5.03 -> 4.24 (photo 3.9-4.5). **C1.1 unchanged** (top +0.26, bottom +0.13, bumpy
   163.3-165.0: within the spread; the tight band below is a pour matter).
3. **Corners**: a square-drawn land on C reads r ~3.0-3.3 from etching (0402 types, U4 / U6, L1 / L4, L8). **U5 pins 2-8
   rounder** (r 4.75 from 13 corners by arc fit, 4.71 from 15 by the diagonal method) -> roundrect r 4.7; **U5.1** at the
   etch baseline (2.00 / 3.40 / 3.85) stays square (pin 1, as A / D). VCW019 to U5.6 4.64 -> 4.83 (photo 4.81-4.83).
   **C23.2 unchanged** (2.55 / 2.95: etch on a square land); VE022 4.79.
4. **U3's lands 3.9 -> 4.18 wide** (22 measurable lands: straight part 3.98 raw mean -> 4.18 design; 4.13-4.26 by
   threshold); gaps 4.87 / 6.08 raw (4.67 / 5.88 design), drawn 4.82 / 5.82.

## Doubtful / for others

- **C20 on B.Mask**: both lands' tinned area starts at y 29.0 there, while the copper photo shows C20.2 ~0.8 higher and
  C20.1 lower; the copper photo taken (DRAFTING.md). The openings follow the taller lands: OPEN+ round C20 544 -> 569
  mil^2 (`c20_bmask_zoom.png`, `c20_photo.png`, `c20_after.png`).
- **TBD008** (track, not la8c's file): C20.1's new centre leaves its last segment 0.466 deg off 45; suggested
  `[VCE001, [891.46, 38.14], [925.26, 38.14], C20.1]` (applied by the orchestrator).
- **F.Cu pour tips by U5**: the pour now fills further into U5.2 / U5.3 / U5.4's rounded corners: new EXTRA tips at (683.0,
  414.6) 16.7, (732.8, 416.4) 11.4, (793.5, 415.4) 13.1 mil^2 (`u5_2_tl_after.png`).
- **U3.23** drawn 0.6 below the photo (the known drift along the row): EXTRA 15.9 mil^2 at (313.7, 411.8).
- Noticed, not changed: both C13 lands read ~0.65 taller on F.Cu (~805, 143) (`c13_before.png`).
- Not from these changes: VE022's teardrop grew 118 -> 143 mil^2 (4.44 from C23.2, above 0.1 mm); VW025's F.Cu teardrop
  37 -> 75 mil^2.

## Self-check

| | start | end |
|---|---|---|
| DRC | 406 | 0 / 0, 3 excluded (8a's rules) |
| removed by these changes | | the 2 BUCK_SW / U4.7 clearances |
| added below 0.1 mm | | none |
| hole_clearance / copper_edge | | unchanged |
| readback | 0 | 0 |
| trackcheck F / B / In1-In4 joined | 48 / 119 / 1 / 13 / 14 / 2 | unchanged, 0 open, 0 extra joins |

Below 5 mil (a DRC copy at 5): the faithful runs (USB0 4.32-4.78, F.Cu USB 4.60-4.96, CAM_DATA3 / 4 4.53), C20.1 / XTAL1
4.24, U5.6 / VCW019 4.83, C23.2 4.79 / 4.44, U3 land-to-land 4.82-4.97.

zonecheck: U4 EXTRA 121 -> 14; C20 MISSING 7 -> 0; U5 MISSING 28 -> 15, EXTRA 233 -> 218; U3 EXTRA 6 -> 29. maskcheck
OPEN+: U5 1174 -> 754 (the rounded openings fit), U4 477 -> 464, C20 544 -> 569, U3 unchanged. Crops
`work/C/views/la8c/`.
