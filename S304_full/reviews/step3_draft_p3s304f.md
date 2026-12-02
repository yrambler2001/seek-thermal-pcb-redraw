# Step 3 draft, S304_full: placement drafter p3s304f (2026-12-02)

Brief: the orchestrator's `S_p3_common.md` + `S_p3s304f.md` (scratchpad). Report as given by the agent (saved by the
orchestrator). Private build `--work p3s304f`; check images `work\S304_full\views\p3s304f\`; values-photo crops
`work\S304_full\p3s304f\`.

All 35 parts placed. Private build: no PROBLEM lines, readback 0, DRC 0 / 0. One board-own land type; the third
filter's silk reads **L3, not L4** (as the brief and SENSORS.md had it).

## Files written
- `decisions\parts\bottom.yaml` (34 parts, component side), `decisions\parts\top.yaml` (the die U3).
- `decisions\footprints\X2SON4_DQN_W10.3_S304F.yaml` (board-own, U2).
- `README.md`: "Step 3 draft" section and the status row; CRLF kept. TH1, TH2, H1-H3 as step 2 left them; 40
  footprints in the build.

## Placement (mil, top view; every part `side: bottom` except U3)

| ref | fp | at | rot | value | pin-1 / orientation evidence |
|---|---|---|---|---|---|
| P3 | DF40C_24DP_P0.4 | 643.11, 316.08 | 270 | DF40C-24DP-0.4V(51) | fp3a's numbering: pad 1 = the right row's top contact under the MP tab, at (690.3, 229.5) (checked on the build) |
| U2 | X2SON4_DQN_W10.3_S304F | 599.10, 93.56 | 0 | LP5907SNX-2.8/NOPB | copper: top-right land merges with the diamond's pour (pin 2 GND); top-left to C9 and a via (pin 1 OUT); bottom-right to R5 through via (623, 115) (pin 3 EN); bottom-left a plain trace (pin 4 IN); body unmarked |
| L1 | ARRAY0804_8P_L23 | 470.65, 227.52 | 0 | filter array 0804 8P | no polarity |
| L2 | ARRAY0804_8P_L23 | 391.52, 306.37 | 0 | same | no polarity |
| L3 | ARRAY0804_8P_L23 | 470.39, 384.32 | 0 | same | no polarity |
| R2 | RARRAY4_0804_END_L17.9 | 54.43, 394.89 | 0 | 10R | no polarity |
| R1 | SMD0402_19x19_P1.0mm | 393.40, 167.94 | 0 | 51R | no polarity |
| C1 | SMD0402_19x19_P1.0mm | 131.03, 298.51 | 0 | 2u2 | no polarity |
| C2 | same | 131.05, 332.73 | 0 | 1n | - |
| C5 | same | 131.05, 369.19 | 0 | 1n | - |
| C4 | same | 130.91, 404.47 | 0 | 2u2 | - |
| C7 | same | 131.19, 440.98 | 0 | 1n | - |
| C6 | same | 131.02, 475.15 | 0 | 2u2 | - |
| C9 | same | 606.25, 36.10 | 0 | 2u2 | - |
| R5 | same | 648.79, 94.70 | 270 | 22k | pad 1 at the top (checked on the build) |
| C3 | same | 684.41, 94.54 | 270 | 2u2 | pad 1 at the top |
| U3 (top) | SENSOR_23P_P0.24_S304F | 276.91, 299.27 | 180 | image sensor (unknown) | the die lies right of the finger row, so C's pin order needs rot 180 (pin 1 at the bottom); the copper confirms it: fingers 1, 18, 20 (C's GND pins) are the ones bridged to the bar beside the die |
| TP1-TP17 | TP_D18.3 | list below | 0 | TP | - |
| TP18 | TP_PourMask_D25.2 | 483.37, 555.83 | 0 | TP | - |

TP1 (639.26, 138.19), TP2 (122.01, 155.92), TP3 (440.50, 173.04), TP4 (523.21, 181.22), TP5 (574.83, 176.31), TP6
(657.31, 170.92), TP7 (524.41, 211.99), TP8 (536.05, 244.22), TP9 (456.46, 279.55), TP10 (502.71, 293.33), TP11 (456.33,
319.15), TP12 (502.54, 331.87), TP13 (526.02, 355.58), TP14 (527.00, 467.72), TP15 (579.23, 468.64), TP16 (630.83,
469.01), TP17 (157.30, 554.25). Centres from circle fits on B.Cu; TP18's from B.Mask.

## Names
- From the printed silk (read in bottom view): C1, C2, C5, C4, C7, C6 (top to bottom down the left column), C9, C3, R1,
  R2, R5, U2, P3, L1, L2, L3. No C8, R3 or R4 on the board.
- By role, provisional until step 4: U3 (C's name for the die).
- By position, provisional: TP1-TP18, top to bottom, left to right where their y values are within ~5 mil.

## Silk and labels
- **The third filter reads L3, not L4** (the brief / SENSORS.md read it off the phone photo): on four microscope photos
  the digit is the same glyph as the 3 in "P3", and S304_half prints L3 in the same place. Crops `lL4_all.png`,
  `glyphs2.png`.
- The cap at (606, 36) is C9 (a counter on top and a slit below). Crop `g9_big.png`.
- The values photo's red labels match their parts without conflicts (matched with an affine fit of the holes).
- The six left-column caps form three pairs joined at pad 1, each one 2u2 + one 1n = C's 2.2 uF + 1 nF on each sensor
  supply pin.
- L1-L3, U2 and P3 have no value label.

## Board-own land type
`X2SON4_DQN_W10.3_S304F` for U2: the shared X2SON4_DQN_W10.3 gives four PROBLEM lines ("chamfer longer than half the
pad's short side": 5.5 on a 10.3 land). The copy keeps the shared geometry and draws the four lands as custom polygons
with the measured chamfer 5.41 (5.18 / 5.42-5.57 / 5.55). S206_full uses the same shared type and hits the same PROBLEM
lines: the shared file needs a fix.

## Doubtful places
1. U2's bottom-left land (581-591, 103-122) reads 1.2 and 0.8 longer than the type at its two ends; the other free land
   ends within 0.45. Type's lands kept.
2. The left-column caps' pad 1 is 18.25 wide on all six (type 19). Pad 2 sits in the GND pour with relief slots; its
   copper and mask opening run to ~x 163.5. Drawn as the type (fp3a's note).
3. C9 (606.25, 36.10): left land 17.8 wide, the right land runs into the pour; centre from the free edges; pitch 39.9
   against 39.37.
4. TP6 = fp3b's "about (654, 169)": a real test land in its own mask opening, no hole, no part; a trace and a stub join
   it; circle fitted on its free arc: d 18.3 at (657.31, 170.92).
5. fp3b's candidate at (163.8, 116.7) is not a land (plain pour on B.Cu, the UL logo's silk on B.Mask): not placed.
6. TP2 (122, 156) and TP17 (157, 554) are land-only (no hole on either face, nothing on F.Cu). Step 2's note called the
   land above TH1 a via.
7. U3's row centre y 299.27 (fp3b 299.50).
8. L1-L3's land outer ends run into traces: the type's length 23.0 (+-0.8) kept; one free stretch on L2 supports it.
9. Roles for step 4: R1 (51R) has no counterpart on C; R5 (22k) looks like U2's EN pull-up; R2 10R here, 0R on C; C9
   and C3 look like U2's output and input caps.
10. P3 plug (DP) vs receptacle: fp3a's question for the user at stop S1b.

## Build (`draw.py S304_full --work p3s304f --drc`)
No PROBLEM lines; only the expected NOTE "pad number MP used by 4 pads" on the two DF40C types. Readback 0. DRC 0 / 0:
no courtyard overlaps, no clearance findings against step 2's holes.

## Check images (`work\S304_full\views\p3s304f\`)
Drawing over the photos: chk_p3_bcu, chk_caps_bcu, chk_tr_bcu, chk_mid_bcu, chk_low_bcu, chk_top_bcu, chk_u3_fcu,
chk_tr_noepoxy, chk_caps_noepoxy, chk_mid_parts, chk_p3_noepoxy (every drawn land on its photo land, every body over
its lands). Silk and evidence: lab_caps_T, lx_big, larr_all, lL4_all, glyphs2, g9_big, tp654_3, tp164_3, tpth_6,
bar_top, bar_bot. Values photo: `work\S304_full\p3s304f\v_caps.jpg`, `v_u2.jpg`.
