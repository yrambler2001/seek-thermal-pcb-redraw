# Board B step 3: drafter p3bm (bottom middle-west, 2026-11-30)

Opus; ~338k tokens, 115 tool calls. The drafter's final report, saved by the orchestrator. `B/decisions/parts/bottom_mid.yaml`
(15 parts); private build `--work p3bm --drc`: no PROBLEM lines, readback 0, DRC 17 clearances (all U3's top pads,
p3tw's). Footprints `X2SON4_1x1_P0.65_bm` (U1), `RARRAY4_P0.4_bm` (R2), `PAD_OVAL_49.8x17.3_bm` (J4 / J5).
Measurements `work\B\p3bm\`; checks `work\B\views\p3bm\` (chk_u1r2, chk_colA, chk_colB, chk_c5c17, chk_c7tp9r8,
chk_j4, chk_j5).

## Land types (B.Cu, threshold 150)

| Type | Used by | C's candidate | B measured | Verdict |
|---|---|---|---|---|
| X2SON4_1x1_P0.65_bm | U1 | X2SON4_1x1_P0.65 | rows 0.65 mm (25.50-25.65; C 26.06); inner ends +-10.13 (C +-9.67); lands 18.1 x 11.8 (C 16.2 x 12.95 / 11.6); 45-deg chamfers legs 6.75; thermal pad 21.7 (NW-SE) x 21.0 (NE-SW), offset (-0.72, -0.45) (C 22.2 sq) | own |
| RARRAY4_P0.4_bm | R2 | RARRAY4_P0.4_BW / _BE | rows exactly 0.4 mm (residuals <= 0.1); lands 10.55 x 8.05 (C 12.15 x 6.88 / 7.7); columns 23.8 apart (C 22) | own |
| PAD_OVAL_49.8x17.3_bm | J4, J5 | none | stadium 49.8 long; J4 18.0 tall, J5 16.55 -> 17.3; no paste | own |
| TP_D17.3_BW (p3bw's) | TP9 | TP_D19 | d ~17.7 | p3bw's type (within 0.4) |
| SMD0402_P39 / P40 | 10 parts | 18.95 sq | below | candidates used |

0402 (pitch c-c; land width x height): R9 P39 38.96 (17.49 x ~18.2 / 17.61 x 17.36); C11 P39 39.46 (18.12 x ~18.2 /
17.51 x 17.97); C27 P40 ~39.5-40.1 weak (- x 17.51 / ~18.6 x 18.74); R22 P40 ~39.55 weak (- x 18.16 / 17.61 x
18.43); C14 P39 38.90 right edges (- x ~18.8 / - x 18.90); L27 P40 39.62 (39.55-39.97) (17.3-18.6 x 18.70 / 17.69 x
~17.7); C5 P40 39.8 (17.9 x ~18.3 / 17.5 x ~17.6); C17 P40 39.6 (17.5-18.0 x ~18.0 / 17.60 x ~18.6); C7 vertical P39
39.42 (18.1 x 18.0-18.1 / - x 17.3-18.0); R8 vertical P39 39.27 (17.84 x 17.4-17.8 / 17.24 x 16.9-17.2).
- Land size 16.9-18.9, mean ~17.85 (~1.1 smaller than the candidates; widths / heights scatter both ways).
- **Pitch: the 8 well-measured pitches average 39.38 (sd 0.33) = 1.0 mm (39.37)**, better than P39 / P40 (rms ~0.57 /
  0.6): supports p3tw's `SMD0402_P1.0mm_L18_tw`; 39 / 40 only nearby values.

## Placements (bottom)

| Ref | at | rot | pin-1 evidence |
|---|---|---|---|
| U1 | (438.47, 254.70) | 0 | printed silk corner bracket (B.Mask@4Bottom2, x ~397-420, y ~265-291) round U1's bottom-left corner (the user's red L on it); the top-left land (pin 2, GND) joins the thermal pad by a neck; pins 3 / 4 both run to the joined C14.1 / L27.1 lands (EN tied to IN, as C) |
| R2 | (374.19, 256.70) | 0 | no own mark; convention pin 1 = left column bottom; its right column joins a copper bus |
| C5 / C17 | (371.14, 156.50) / (371.25, 191.45) | 0 | parallel pair |
| R9 / C11 / C27 / R22 / C14 / L27 | x ~515.1-515.6, y 98.50 / 133.40 / 168.46 / 203.40 / 238.40 / 272.80 | 0 | horizontal (C14 / L27 left lands joined: vertical would short them); L27 2.2uH MLF1005G2R2JT000 |
| C7 | (417.30, 332.58) | 270 | - |
| R8 | (529.65, 362.82) | 270 | C's R8 in the same place |
| TP9 | (495.30, 312.00) | 0 | - |
| J4 / J5 | (427.80, 32.15) / (311.30, 434.15) | 0 | - |

Names by role (provisional): C5 (2u2) + C17 (1n) (C's top pair; p3bw used C3 / C4 / C15 / C16); C27 = the unnamed
100n below C11 (C's only 0.1 uF designator not used by B's notes: value class, not place); TP9 (C's TP9 same role and
place); J4 / J5 bare oval contact lands with a via, unsoldered (gold) on the intact photo (after p3bw's J3).

Label problems: the printed corner bracket (and the user's red L) belongs to **U1's** bottom-left corner, not R2 (the
brief said R2's); C7 notes 2u2 (C's C7 was 22u): 2u2 used; R2 notes 4 x 10R (C's R2 0R): step-4 sense check; the
2u2 / 1n sit at y ~156 / ~191 (brief ~210 / ~245).

Doubtful: R22.1 ~(495.5, 203.4) / C27.1 ~(495.8, 168.5) no free left / right edge (x from the other land + pitch); U1's
bottom-left land inner end 427.66 vs 429.03 top-left; right lands' outer ends run into traces; R2's right column outer
ends under the bus; J4 18.0 / J5 16.55 tall, one type 17.3 (ends from arcs where necks join); C11 / C7 / C17
39.4-39.6 between P39 / P40; TP9 d ~17.7 vs 17.3. Datasheet LP5907 p. 50 checked (pin numbering).
