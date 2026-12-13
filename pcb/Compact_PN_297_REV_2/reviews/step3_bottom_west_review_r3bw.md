# Board B step 3: review r3bw (bottom west, 2026-11-30)

Opus; ~232k tokens, 85 tool calls. The reviewer's final report, saved by the orchestrator. Parts Q1, R28, C28, C4, C3,
C16, C15, TP1-TP4, FID4, J3: **nothing wrong**; all 13 on their photo lands with the right size, pin 1 and paste.
PNGs / helper `work\B\views\r3bw\`.

| # | Sev | Place | Measured | Drawn | Suggestion |
|---|---|---|---|---|---|
| 1 | ok | Q1 package / pin 1 | pins 1-2 39.35 apart (1.0 mm), row to pin 3 49.97; free Q1.2 18.56 x 11.55 at (71.95, 273.88) | SOT523 18.4 x 11.6, pins (71.9, 313.2) / (71.9, 273.9) / (122.06, 293.54) | keep: SOT-523 / SC-89 class (MMBT3906T; SOT-323 1.3 mm, SOT-23 1.9 mm); pin 1 sure (package handedness + wiring, row 2) |
| 2 | ok | Q1's joined lands, y 291-296 | a thin trace (raw 3.85) from Q1.1's top-right along y 293.7 into Q1.3 | - | **Q1.1 (base) joined to Q1.3 (collector): a diode-connected PNP**; both lands also reach the pour (Q1.3 spokes ~6, Q1.1 a spoke + a trace to the via (58, 330)); Q1.2 (emitter) its own trace right at y 271.5-276.5; with pins 1 / 2 swapped the trace would short E-C: confirms row 1. For step 4 |
| 3 | ok | R28.2 right edge (117, 187-191) | 116.6-117.8 growing into the trace to C28.2; left edge 98.27-98.35 | right edge 116.0 | keep (the trace's flare = teardrop; the left edge gives the drawn centre) |
| 4 | ok | R28 position | R28.1 (107.36, 155.75), R28.2 y 195.1 | (107.15, 155.425 / 194.795) | ~0.3 low in y: noise |
| 5 | ok | C4.2 / C3.2 right edges | 214.0-214.5 where a link joins C16.2 / C15.1; left edges 195.55-196.1 | 213.4-213.5 | keep (link flare; centres ~204.75 / 204.9) |
| 6 | ok | land sizes low here | free 0402 edges 16.8-18.0 (~17.3); test lands 17.1-17.5; FID4 27.04 | 17.7 / 17.3 / 27.5 | keep the board-wide types (all ~0.2-0.45 small here: the photo) |
| 7 | step 4a | hole inside J3 (75.9, 71.2) | d 7.6 F.Cu / 8.0 B.Cu; on F.Cu a via in the pour with relief | J3 a plain land | step 4a: a via inside the land (J5 the same at (309.4, 433.7)) |
| 8 | ok (step 7) | silk near Q1 | white L-shaped corner marks (88-116, 261-280) / (88-116, 316-334) (what the user's red brackets copy; on the pin-3 side, not pin 1); a small white fragment (48-53, 314-322) beside Q1.1 (a worn pin-1 mark? weak support for row 1) | - | step 7 |
| 9 | ok | white blob on B.Mask (265-273, 330-340) | no land under it (pour) | - | a chip / debris |

0402 (measured centres; pitch; land along x across): R28 vertical (107.36, 155.75) / (~107.2, 195.1), 39.35, 17.0-17.9
x 17.26 / 17.35-18.0 x 17.6; C28 vertical (142.8, 156.3) / (142.7, 195.2), 38.9, 17.7 x 17.4-17.7 / 16.8-17.4 x
17.35-17.6; C4 (165.25, 322.0) / (~204.75, 321.75), 39.5; C3 (165.6, 356.9) / (204.95, 357.0), 39.35; C16 (241.0,
282.4) / (241.1, 321.7), 39.3; C15 (241.55, 356.97) / (241.3, 396.3), 39.33. Within ~0.3 of the drawn centres (R28
~0.35); pitch 1.0 mm within noise (38.9-39.5): **the board-wide type fits**.

Checked right: placement of all lands; test lands 17.09 / 17.46 / ~17.3 / 17.09, centres within 0.1 (TP2 ~0.1 low;
lower arc (298.59, 331.05)); **J3** length 76.24, width 17.13 (six cuts 16.7-17.5) / 17.35 (edge lines), angle 44.6
deg (edges -44.42 / -44.79), centre x+y 148.05 (drawn 148.12); FID4 (279.53, 37.15) (drawn (279.51, 37.13)); pairing:
(204.6, 321.8)-(241, 321.8) and (204.7, 357)-(241.3, 357) joined by copper (cannot be one part), R28.2-C28.2 a trace,
cross spacings 35-36.6 (not 39.37): the drawn pairs are the only possible ones; paste: 0402s / Q1 soldered (right),
TP1-TP4 / FID4 / J3 bare gold (right); labels "22K" R28, "1u" C28, "2u2" C4 / C3, "1n" C16 / C15, "MMBT3906" Q1, "TP3
?" y 194.3, "TP4 ?" 262.4, "TP2 ?" 331, "TP1 ?" 400 as drawn (TP3 / TP4 by net in step 4, the user's decision);
missing / extra: none (maskcheck (0, 0)-(320, 472) + the copper photo).
