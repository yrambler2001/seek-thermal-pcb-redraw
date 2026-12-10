# Board B step 3: drafter p3bn (bottom east-north, 2026-11-30)

Opus; ~287k tokens, 106 tool calls. The drafter's final report, saved by the orchestrator. `B/decisions/parts/bottom_east_north.yaml`
(12 parts); private build `--work p3bn --drc`: no PROBLEM lines, readback 0, DRC 17 (U3's lands, p3tw's). Footprints
`XTAL_2016_4P_bn`, `USON8_2.5x2.5_P0.5_bn`, `SMD0603_P63.4_bn`, `PAD_OVAL_49.3x17.4_bn`,
`PAD_OVAL_49.3x17.4_PASTE_bn`. Helpers `work\B\p3bn\`; checks `work\B\views\p3bn\` (chk_west, chk_east, chk_c1;
evidence pin1_bmask2, intact_ovals, c18z_bcu, c21r_bcu, c1z_bcu).

## Land types (unregistered B.Cu, Otsu)

| Type | Used by | C's candidate | B measured | Verdict |
|---|---|---|---|---|
| XTAL_2016_4P_bn | X1 | XTAL_2016_4P_BE 26.5 x 28.75, r 5, pitch 39 x 55 | lands 24.6-25.3 x 26.7-27.0 -> 24.9 x 26.85; pitch 39.46 x 55.32; corner r 5.2-7.1 -> 6 | own; pitch 1.0 x 1.4 mm (0.09 / 0.20 off; C's 39 x 55 0.46 / 0.32 off) |
| USON8_2.5x2.5_P0.5_bn | U6 | USON8_..._BE 9.1 x 25.9, columns 91 | lands 26.8 x 9.94; row pitch 19.60 / 19.65; columns 90.66 | own; rows 0.5 mm, columns 2.3 mm (90.55) |
| SMD0603_P63.4_bn | L1 | SMD0603_P63_BE 34.8 x 30.9, pitch 63 | 33.05 x 29.0, pitch 63.36 | own (1.6 mm 0.37 off: measured kept) |
| PAD_OVAL_49.3x17.4_bn | J7 | none | 49.35 x 17.29, round ends | own; bare (copper + mask) |
| PAD_OVAL_49.3x17.4_PASTE_bn | J8 | none | 17.47 x 49.2 | own; with paste (soldered on the original) |
| SMD0402_P39 / P40 | C20, C21, R10, C18, C1 / R11 | candidates | below | B's lands 16.6-17.9 |
| FID_D28.4 (d 27.5) | FID6 | - | d 26.86 B.Cu, 27.55 B.Mask | p3tw's type |

0402 (width x height, pitch): C20 17.12 x 16.60, 39.23 (right edges) P39; C21 17.38 x ~17.6, 39.2 / 39.42 P39; R10
16.89 x 16.83, 39.34 P39; R11 16.75 x 16.80, 39.75 P40; C18 17.51 x 17.82, 39.20 P39; C1 ~17.9 x 17.20 / 17.28, ~38.6
+-0.7 (C1.1 doubtful) P39. Width and height read alike here (no "x wider" effect).

## Placements (bottom)

| Ref | fp | at | rot | pin 1 |
|---|---|---|---|---|
| X1 | XTAL_2016_4P_bn | (956.14, 97.83) | 180 | red dot + printed silk dot ~(991, 47) by the top-right land; diagonal 1-3 to C20 / C21 (as C) |
| C20 / C21 | P39 | (951.45, 32.2) / (951.8, 164.28) | 0 | - |
| U6 | USON8_2.5x2.5_P0.5_bn | (1066.65, 70.67) | 90 | red dot + printed silk dot ~(1020, 121) below the left column's bottom land (= pin 1); GND land to the pour, the three free lands = NC pins 3-5 |
| R10 / R11 | P39 / P40 | (1168.5, 32.5) / (1168.42, 66.95) | 0 | - |
| C18 | P39 | (1067.2, 144.7) | 0 | - |
| L1 | SMD0603_P63.4_bn | (1185.54, 142.68) | 0 | - |
| C1 | P39 | (1296.98, 148.07) | 0 | - |
| FID6 | FID_D28.4 | (1225.06, 72.09) | 0 | - |
| J7 | PAD_OVAL_49.3x17.4_bn | (1237.38, 33.02) | 0 | - |
| J8 | PAD_OVAL_49.3x17.4_PASTE_bn | (1348.4, 140.52) | 90 | - |

Names by role (provisional): FID6 (C's bottom fiducial there); J7 = the bare gold oval land with a via between R10 and
H2; J8 = the same oval, vertical, at the right edge (first J4 / J5, renamed after the collision with p3bm's).
p3bm's `PAD_OVAL_49.8x17.3_bm` is probably the same land type (merge). Values as the notes (mpn for X1, U6, L1).

Labels: all on matching land patterns, none duplicated. **C18 100n is fitted on B** (solder on the intact photo; C's
C18 was N/A). The brief's "other 8-land part at x ~1130-1160" does not exist (R10 / R11 pairs there).

Doubtful: C1.1 x (1277.7, 148.1) traces both sides (x from its right edge + C1.2's width, +-0.7; pitch ~38.6
uncertain); C20.2's top (971, 25.8) reads 1.7 lower on B.Cu but level on B.Mask (centre from the bottom edge); C21.2
(971.5, 164.3) / C18.1 (1048, 144.7) in the pour with relief notches; J8's paste (tinned on the intact photo; could be
a hand-soldered wire land); X1's bottom-left land left side and L1's outer sides under traces (L1 pitch +-~0.3); R24
lands (~1150 / 1190, 183) and L3's top lands (y > 175) on the south edge: the south drafters'. Missing datasheet: TDK
MPZ1608Y101BTA00 (L1; non-polar).
