# Board B step 3: drafter p3bs2 (bottom east-south-east, 2026-11-30)

Opus; ~283k tokens, 129 tool calls. The drafter's final report, saved by the orchestrator. `B/decisions/parts/bottom_east_south_e.yaml`
(9 parts; C6 kept only as a comment: placed by p3bs1, its reading agrees within 0.3); last private build: no PROBLEM
lines, DRC 17 (U3). Footprints `WSON6_2x2_EP_P0.65_bs2`, `SMD0805_P1.6mm_bs2`, `PAD_OVAL_57.5x17.7_bs2`.
Batches `work\B\p3bs2\`; checks `work\B\views\p3bs2\` (chk_all, chk_u4, chk_col, chk_l4tp, chk_l8, chk_j9;
intact_crop / intact_tp8: bare vs tinned). **The area is C's layout shifted by ~(+7.3, -5.8)**: U4, L8, L4, R24 / R19 /
C23, TP7, TP8 where C's are.

## Land types

| Name | Used by | C's candidate | B measured | Verdict |
|---|---|---|---|---|
| WSON6_2x2_EP_P0.65_bs2 | U4 | WSON6_2x2_EP_BE (26.0 x 10.85, columns +-41.5, 26-mil rows, EP 37.8 x 72, chamfer 14.28) | lands 25.65 x 10.5 (9 / 14 readings); columns +-41.24; rows 25.64 apart; EP width 36.17, top edge 181.42; 45-deg chamfer bottom-left, legs 16.4 | own: rows exact 0.65 mm (25.591, within 0.05; C's 26 is 0.82 off at the outer rows) |
| SMD0805_P1.6mm_bs2 | L8 | SMD0805_P63_BE (46.35 x 54.3, pitch 63.45) | 44.75 x 52.97, pitch 63.08 (edge fits rms 0.08-0.13) | own: lands 1.3-1.6 smaller; pitch exact 1.6 mm (62.99) |
| SMD0603_P63.4_bn (p3bn's) | L4 | SMD0603_P63_BE: does not fit | 33.05 x 29.4-29.55, pitch 63.17 | p3bn's type reused (same bead mpn, within ~0.5) |
| TP_D17.3_BW (p3bw's) | TP7, TP8 | TP_D19_BE: does not fit | TP8 d 17.33 / 17.47 (circle), cuts 16.8-17.4; TP7 ~17.6 from chords | fits |
| PAD_OVAL_57.5x17.7_bs2 | J9 | none | 57.53 x 17.73 oval, via inside | own, bare |

0402 (pitch; land w x h): R24 P40 39.69 cut centres / 39.46 left edges (17.70 x 17.21 / 17.7-18.16 x ~17.3); R19 P39
39.37 (17.77 x ~17.24 / 17.24 x ~17.7); C23 P39 39.40 (18.0 x ~17.4 / 17.34 x 17.4); C6 (p3bs1's) 38.93 (~17.4 x 17.25
/ ~16-17.4 x 17.5-18, bulges in a copper strip).

## Placements (bottom)

| Ref | type | at | rot | evidence |
|---|---|---|---|---|
| U4 | WSON6_2x2_EP_P0.65_bs2 | (1302.31, 218.55) | 0 | pin 1 = bottom-left land (1261.07, 244.14): the user's red bracket + the board's printed white L-bracket (mask and intact photos); pins 4 / 5 joined by a neck; pin 6 into the GND pour (as C) |
| L8 | SMD0805_P1.6mm_bs2 | (1294.45, 301.69) | 0 | pad 1 = the side joined to U4.1 |
| L4 | SMD0603_P63.4_bn | (1177.35, 339.05) | 0 | bead |
| R24 / R19 / C23 | P40 / P39 / P39 | (1173.30, 183.45) / (1173.31, 218.35) / (1173.33, 252.95) | 0 | horizontal pairs (label and C) |
| TP8 / TP7 | TP_D17.3_BW | (1225.10, 233.50) / (1178.00, 292.50) | 0 | - |
| J9 | PAD_OVAL_57.5x17.7_bs2 | (1225.99, 435.83) | 0 | - |

Names by role: TP7 / TP8 (C's test lands in the same places); J9 = a bare oval contact land right of J1's field
(longer than B's other ovals; none on C; bare gold on the intact photo). Collisions settled: C6 left to p3bs1; J8 -> J9
(p3bn's J8); J1's column 5 at x ~1168 left to p3bs1 (its cuts read the centres 0.3-0.8 right of the drawn 1167.59;
lengths 24.0-25.5, heights 17.75-18.2). Labels: "R24 237K", "R19 665K", "C23 22PF" span their pairs; U4 / L8 / L4
match; "C6 4u7" between the C8 and C6 strips (C's order settles it, as p3bs1).

Doubtful: U4's EP height 74.26 (bottom merges into the pour: drawn symmetric about the lands, bottom ~255.7; C used 72
from the tinned area; the pad overlaps the via hole at (1318, 258.5) by ~1 mil); **TP8 tinned on the intact photo**
(TP7 / J1 / J9 bare gold): kept bare by the test-land rule, may have had paste; TP7's sides hidden by a trace (centre
from vertical chords, +-0.4); R24 the only P40 here (C's too), traces on one side of both lands; C23.1's bottom edge
threshold-dependent; L4 shares p3bn's type though 0.45 taller.
