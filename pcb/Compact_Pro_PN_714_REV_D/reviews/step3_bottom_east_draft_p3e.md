# Board C step 3: bottom-east parts -- drafter p3e's report (2026-11-27)

Saved by the orchestrator from the drafter's final message. Files: `C/decisions/parts/bottom_east.yaml` (28 parts),
11 footprints `C/decisions/footprints/*_BE.yaml`. Private build: no PROBLEM lines, readback 0; no DRC finding on these
parts (the build with all 80 parts: 10 F.Cu clearance errors between the top drafter's U1 / U3 pads (0.121-0.1265 mm
vs 0.127) + step 2's H5 edge). Every land on its photo land in the check crops; every B.Mask opening in the area
covered except two round lands not on the list (fiducials, drawn by p3t).

## Land types (mil; B.Cu Otsu edges, measure.py edges / cut / circle + a batch of 7 profiles per side)

| Name | Used by | Pads, size | Pitch | Spread | Whole mil? |
|---|---|---|---|---|---|
| BGA100_P0.8_BE | U2 | 100 circles d 14.75 | step 1's 1-mil pattern 0 / 31 / ... / 283 | circle fits on 95 lands: centre residual sd 0.21 / 0.24, no row / column bias; d median 14.76, sd 0.34 | pattern confirmed; d = 0.375 mm |
| SMD0402_P39_BE | C1 C6 C8 C9 C10 C18 C19 C20 C21 C23 C24 C26 R10 R11 R19 R24 | 2 x 19.2 x 19.0 | 39.4 | length 18.4-20.7, pitch 38.7-41.0 | 19 x 19; 1.0 mm pitch |
| SMD0603_P63_BE | L1, L4 | 2 x 34.8 x 30.9 | 62.9 | within 0.5 | ~35 x 31, 1.6 mm |
| SMD0805_P63_BE | L8 | 2 x 46.35 x 54.3 | 63.45 | one part | no |
| TP_D19_BE | TP7, TP8 | circle d 19.2 | - | 18.5 (TP8) / 19.7 (TP7) | ~19 |
| XTAL_2016_4P_BE | X1 | 4 x 26.5 x 28.75, roundrect r 5 | 39.2 x 55.0 | 26.1-27.2 wide | 1.0 x 1.4 mm |
| WSON6_2x2_EP_BE | U4 | 6 x 26.0 x 10.85; EP 37.8 x 72.0 | 26.1; columns 83.4 apart | width 25.8-26.3 | 26 |
| USON8_2.5x2.5_P0.5_BE | U6 | 8 x 9.1 x 25.9, no centre land | 19.74; rows 90.97 apart | rows +-0.5 | 0.5 mm |
| QFN8_2.5x1.2_P0.5_BE | L3 | 8 bars 24.6 x 7.4; corner bars with a 5.9 x 3.2 foot (custom pads) | 19.74; columns 42.2 apart | +-0.3 | 0.5 mm |
| RARRAY4_P0.4_BE | R3 | 8 x 12.15 x 7.7 | 16.02; columns 21.82 apart | +-0.3 | 16 |
| PADS2x5_P50_BE | J1 | 10 ovals 26.25 x 18.7 | 50.1 x 50.0 | lengths 26.1-26.35 | 50 x 50 (1.27 mm) |

## Placements and pin-1 evidence

| Ref | at | rot | Evidence |
|---|---|---|---|
| U2 | 725.55, 198.73 | 180 | ball A1 = the TOP-RIGHT land in top view (866.95, 57.2), from the wiring (below) |
| X1 | 949.68, 102.9 | 180 | red dot + printed silk dot at the top-right land; the 1-3 diagonal runs to C20 / U2.B1 and C21 / U2.C1 |
| U6 | 1059.82, 75.07 | 90 | red dot under the left column's bottom land = pin 1; the three free lands are exactly NC 3 / 4 / 5 |
| L3 | 1043.85, 221.5 | 180 | no dot; the left column's corner lands go to vias joined to the In1 GND plane = GND pins 5 / 8 -> pin 1 (VBUS) top-right |
| U4 | 1295.23, 222.83 | 0 | red dot bottom-left = pin 1 (SW, to L8); EN and VIN tied by a neck; pin 6 merges into the GND pad |
| J1 | 1060.39, 415.0 | 0 | red dot top-left = pin 1; odd / even rows assumed |
| R3 | 952.26, 328.18 | 0 | no polarity; pin 1 bottom-left |
| C20 / C21 | 944.69, 36.45 / 945.03, 168.55 | 0 | - |
| C18 (DNP) | 1060.25, 148.96 | 0 | `dnp: true`, value "DNP" |
| R10 / R11 | 1161.09, 35.65 / 1161.43, 71.4 | 0 | - |
| L1 / L4 / L8 | 1178.0, 146.8 / 1170.2, 342.85 / 1287.4, 305.7 | 0 | - |
| C1 | 1289.5, 152.95 | 0 | - |
| R24 / R19 / C23 | 1166.37, 188.1 / 1166.2, 223.0 / 1166.2, 257.45 | 0 | - |
| TP8 / TP7 | 1217.55, 237.45 / 1170.6, 297.0 | 0 | - |
| C10 / C9 / C8 / C6 | 993.1, 325.51 / 1027.4, 325.5 / 1063.7, 325.0 / 1098.7, 325.37 | 270 | - |
| C26 / C24 / C19 | 626.05, 400.75 / 737.3, 400.8 / 866.15, 401.1 | 0 | - |

**U2 ball A1** (no silk or copper mark: the printed outline has four plain corners, no note dot): X1's crystal pins
reach the right-edge row-2 / row-3 balls = B1 XTAL1 / C1 XTAL2 only with A1 top-right (no other orientation of a
flipped part puts them there); the USB0 balls E1-E3 / F1 then face L3 (the USB filter); D4 / D5 (VSSIO) and A1-A5 /
B3 (unused ADC inputs, WAKEUP0, RTCX1, tied together) join vias spoked to In1, which is GND (U4's exposed-pad vias
join it).

U6: numbering from the user's MFI337S3959 images (footprint note says so).

## Doubtful places

1. SMD0402_P39_BE pitch spread 38.7-41.0 (above the noise; no C / R split): C24 (737.3, 400.8) and C26 (626.05,
   400.75) ~41 (outer ends next to via rings), C18 (1060.25, 148.96) and R11 ~40: a reviewer may split ~39 / ~40.
2. U4 EP height 72.0 (+-2): top / bottom merge into pour; taken from the tinned area on B.Mask (187.5-259.5).
3. TP7 (1170.6, 297.0) on a copper strip: size approximate; shares one type with TP8 though they read 0.9 apart.
4. X1 corner radius r 5: estimate from a 20x crop.
5. L3 pin 1 from the wiring only (medium-high); L3.8's outer end reads 1012.7 vs 1010.45 drawn.
6. J1's odd / even rows assumed; R3's order arbitrary.
7. Not drawn here: round lands without holes at (1217, 75) and (559, 424) (fiducials, p3t). The U2 silk line at x ~905
   runs on down to y ~415 (step 7).

Missing datasheets: MFI337S3959 (the user's images used), MPZ1608Y101BTA00 (beads: no polarity), R3's array size
(CAY10 isolated-array convention), J1 unknown (looks like a 1.27 mm 2 x 5 programming / test pad field: a guess).

Check images (`work\C\views\p3e\`): chk_U2.png, chk_U2_in1.png, chk_U2_gnd.png, chk_U2_c45.png, chk_U2_c45_in1.png,
chk_A1_in1.png, chk_X1_U2.png, chk_X1_U6.png, chk_R10_L1_C1.png, chk_L3_R24.png, chk_L3.png, chk_U4_L8.png,
chk_L4_L8_TP7.png, chk_R3_C6_L4.png, chk_J1.png, chk_C26_C24_C19.png, chk_notes_east.png, chk_bmask_overview.png.

Agent usage: ~350k tokens, 204 tool calls, ~36 min.
