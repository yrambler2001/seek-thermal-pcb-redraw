# Step 3 draft, S304_half: placement drafter p3s304h (2026-12-02)

Brief: the orchestrator's `S_p3_common.md` + `S_p3s304h.md` (scratchpad). Report as given by the agent (saved by the
orchestrator). Private build `--work p3s304h`; helper scripts and crops `work\S304_half\p3s304h\`,
`work\S304_half\views\p3s304h\`.

All 24 step-3 parts placed (23 on the component side, the die on the sensor side), every centre measured. Private
build: readback 0, no PROBLEM lines; DRC 1 / 0 (the known H1 annular ring from step 2, the user's 2a).

## Files written
- `decisions\parts\bottom.yaml` (23 parts), `top.yaml` (1); notes give the measured edges and the pin-1 evidence.
- `decisions\footprints\SMD0402_19x19_P1.0mm_POT.yaml`: one board-own land type.
- `README.md`: "Step 3 draft" section and the status row; CRLF kept.

## Placements (component side unless marked top; mil, design frame; B.Cu, the die on F.Cu)

| ref | land type | at | rot | value | pin-1 / orientation evidence |
|---|---|---|---|---|---|
| P3 | DF40C_24DP_P0.4 | 637.83, 315.69 | 270 | DF40C-24DP-0.4V(51) | fp3a's numbering; y = mean of 28 land centres |
| C2 | SMD0402_19x19_P1.0mm | 43.12, 327.22 | 270 | 1n | none |
| C1 | same | 126.15, 333.45 | 0 | 2u2 | none |
| C4 | same | 126.33, 404.95 | 0 | 2u2 | none |
| C5 | same | 126.10, 475.99 | 0 | 2u2 | none |
| R2 | ARRAY0804_8P_A | 59.13, 414.30 | 0 | 10r | none |
| C10 | SMD0402_19x19_P1.0mm | 176.97, 548.59 | 270 | 2u2 | none |
| R6 | same | 322.20, 427.60 | 0 | 22k | none |
| R7 | same | 429.92, 458.83 | 0 | 22k | none |
| C13 | same | 438.68, 597.28 | 0 | 100n | none |
| C14 | same | 600.80, 34.95 | 0 | 2u2 | none |
| R5 | same | 643.70, 94.27 | 270 | 22k | none |
| C3 | same | 679.10, 94.80 | 270 | 2u2 | none |
| C15 | SMD0402_19x19_P1.0mm_POT | 363.16, 56.95 | 0 | 100n | none |
| C16 | SMD0402_19x19_P1.0mm_POT | 362.12, 201.13 | 0 | DNP (`dnp: true`) | none |
| L1 | ARRAY0804_8P_L23 | 457.07, 244.76 | 0 | filter array | none (C's L2 / L5 role) |
| L2 | same | 329.72, 315.66 | 0 | filter array | none |
| L3 | same | 456.99, 383.50 | 0 | filter array | none |
| U3 | USON8_4x3_P0.8 | 286.44, 529.20 | 0 | MX25L3233F | moulded dot at the top-left |
| U4 | SC70-5_S | 439.55, 527.93 | 0 | AG | 3-land row and dots on the top side (fp3b) |
| U2 | X2SON4_DQN_EP | 593.97, 93.70 | 0 | LP5907SNX-2.8/NOPB | from the copper (below) |
| X1 | XO_4P_2.5x2.0_S | 363.27, 128.94 | 0 | oscillator | convention only, no mark |
| TP1 | TP_D18.3 | 205.31, 438.73 | 0 | TP | round land, d 18.41 |
| U5 (top) | SENSOR_23P_P0.24_S304H | 272.08, 299.47 | 180 | image sensor (unknown) | die right of the row; 23 fingers, pitch 9.444, rms 0.11 |

- U2: the thermal diamond is joined to the top-right land and the ground pour, so that land is GND (pin 2); the
  bottom-right land is joined to R5, a 22k to ground = EN (pin 3). Only rot 0 puts pin 2 there.
- Moved from the type agents' starting lists by more than 0.5: R5 +1.7 in x (their 642.0 is off the lands), U2 -1.1 in
  x, C3 -0.9 in y, C1 +0.55 in x.

## Names given by role (provisional until step 4)
- U5: the die (B / C call it U3, but this board prints U3 on the flash: the next free U number).
- X1: the oscillator can (no designator visible under the potting; X as B / C's crystal X1).
- C14: the 2u2 left of U2 (its silk at ~(649, 38) is an unreadable ink blob, on S206_half as well).
- C15: the fitted 100n under the potting. C16: an empty 0402 site under the potting (a C by position; kind unknown).
- TP1: the test land (nothing printed beside it).

## Label problems
- "100n" beside the can (fp3a's question): it names the fitted 0402 C15 (its right end covers that capacitor, left of
  the can); the can has no value label.
- 13 lands against 12 labels: the 13th 0402 site, C16, is not fitted (two bare soldered lands, no body on the parts
  photo and IMG_9519). The 12 labels match the 12 fitted 0402s, plus "10r" on the array.
- C5 doubtful: the silk is smudged ("C" plus one digit); 5 read, 6 or 8 not excluded (the red "2u2" hides it on
  IMG_9519).
- R6 doubtful: the second character could be 6 or 8; R6 because S206_half prints R6 on the same part.
- Read clearly: P3, U2, U3, U4, L1, L2, L3, R2, R5, R7, C1, C2, C3, C4, C10, C13.

## Board-own land type
`SMD0402_19x19_P1.0mm_POT` (C15, C16): the four lands under the potting read 17.6 x 17.7 on both B.Cu and B.Mask; the
other 0402s here ~19 x 19; pitch still 1.0 mm (39.22). Doubtful: the potting area is stained, so these could be the
shared 19 x 19 lands with residue on the edges (fp3a folded them into the shared type as a threshold effect); if that
reading wins, C15 / C16 go back to the shared type at the same centres.

## Doubtful places (shared type kept)
- X1's fourth land at ~(327.8, 152.4): drawn as the design has it; on the photo a hand-made wire loop runs from the
  top-left land down over that spot.
- R2: inner gap 21.97 against the type's 23.31 (0.67 per side; fp3a read 22.45).
- U2: inner land ends 19.3-21.5 apart against 21.0.
- C3: pitch 40.45 against 39.37 (0.54 per land).
- Relief lands: C2.1, C1.2, C4.2, C5.2, C10.2, C13.2, C14.2, R5.1, C3.1 sit in pour relief pockets; centres from the
  free land of each pair.
- Die orientation: rot 180 to confirm in step 4 against C's GND / VCC fingers (1 / 18 / 20 and 2 / 19 / 21).
- U4's function and X1's pin 1 unknown.

## Build and DRC
`draw.py S304_half --work p3s304h --drc`: 28 footprints, no PROBLEM lines. DRC 1 / 0: `annular_width` on H1 (step 2,
the user's 2a). No courtyard or hole-clearance findings (these land types carry no courtyards; no land near H1, H2,
TH1, TH2).

## Check PNGs (`work\S304_half\views\p3s304h\`)
chk_all_BCu, chk_all_parts (whole board); per area on B.Cu and the parts photo: chk_left_*, chk_u2_*, chk_osc_*,
chk_u3u4_*, chk_L_*, chk_p3_*; the die chk_die_FCu, chk_die_FMask; labels_check (C5, C14, R6 silk, the "100n" label,
C15 / C16); c5_thr (C5 at several thresholds beside C4). Every drawn land sits on its photo land, every body over its
lands.
