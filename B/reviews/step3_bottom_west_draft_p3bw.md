# Board B step 3: drafter p3bw (bottom west, 2026-11-30)

Opus; ~317k tokens, 115 tool calls. The drafter's final report, saved by the orchestrator. Private build: no PROBLEM
line for its files (its 17 DRC errors are U3's land row on the top, p3tw's area). Files:
`B/decisions/parts/bottom_west.yaml` (13 parts); footprints `SMD0402_L17.25_P39.1_BW`, `TP_D17.3_BW`,
`SOT523_3P_P1.0_BW`, `PAD_OVAL_76.2x17.2_BW`; p3tw's `FID_D28.4` (d 27.5) for the fiducial. Raw readings on the
unregistered B.Cu photo (Otsu edges); helper `work\B\p3bw\sides.py` (a copy of C's p3w helper).

## Land types

| Type | Used by | C's candidate | B measured | Verdict |
|---|---|---|---|---|
| SMD0402_L17.25_P39.1_BW | R28 C28 C3 C4 C15 C16 | SMD0402_P39 / 40 / 41 (18.95 sq) | lands 17.07-17.53 on free sides (mean 17.24); pitch 38.63-39.37 (mean 39.13) | own: lands 1.7 smaller (39 whole mil within 0.13; 1.0 mm fits the 4 capacitors, R28 0.74 off) |
| TP_D17.3_BW (bare, no paste) | TP1-TP4 | TP_D19_BW (19.0) | d 17.10 / 17.46 / 17.66 / 17.08 | own: 1.7 smaller (0.44 mm = 17.32) |
| SOT523_3P_P1.0_BW | Q1 | none | pins 1-2 39.3 apart -> 1.0 mm; columns 50.15 apart; lands 18.4 x 11.6 | own (1.27 mm = 50.0); **the MMBT3906 is not a SOT-23**: SOT-523 / SC-89 class |
| PAD_OVAL_76.2x17.2_BW (bare) | J3 | none | 76.24 x 17.18, axis at 45 deg | own |
| FID_D28.4 (d 27.5) | FID4 | 28.4 | d 27.08 (x 27.86 / y 26.97) | B's size |

0402 per part: R28 22k vertical pitch 38.63 (17.21 x 17.29); C28 1u vertical 38.98 (17.10 y, ~17.3 x); C4 2u2
horizontal 39.2 (17.53 y, ~18.35 x corners only); C3 2u2 horizontal 39.3 (17.34 y, ~18.0 x); C16 1n vertical 39.3
(17.20 y); C15 1n vertical 39.37 (17.07 / 17.15 y). The photo reads x ~0.3-0.9 wider than y even on round lands (TP4
17.55 / 17.29, FID4 27.86 / 26.97): lands drawn square; p3bu reads 18.6-18.7 x 17.6 on horizontal lands: square vs
rectangle to be decided across all areas.

## Placements (bottom)

| Ref | type | at | rot | pin 1 |
|---|---|---|---|---|
| Q1 | SOT523_3P_P1.0_BW | (96.98, 293.54) | 0 | no mark; package convention: pin 1 the bottom-left land (71.9, 313.2) |
| R28 | 0402 | (107.15, 175.11) | 270 | pad 1 top |
| C28 | 0402 | (142.75, 175.79) | 270 | pad 1 top |
| C4 | 0402 | (184.9, 321.75) | 0 | - |
| C3 | 0402 | (185.0, 356.96) | 0 | - |
| C16 | 0402 | (240.8, 302.15) | 270 | - |
| C15 | 0402 | (241.3, 376.6) | 270 | - |
| TP3 / TP4 / TP2 / TP1 | TP_D17.3_BW | (298.70, 194.30) / (298.58, 262.38) / (298.57, 330.95) / (298.62, 399.99) | 0 | - |
| FID4 | FID_D28.4 | (279.51, 37.13) | 0 | - |
| J3 | PAD_OVAL_76.2x17.2_BW | (76.89, 71.23) | 45 | - |

Pairings confirmed by copper: R28.2-C28.2, C4.2-C16.2, C3.2-C15.1 joined (the other pairing would short a part).

Names by role (provisional until step 4): Q1 (MMBT3906; C has no transistor), R28 (22k; C has no 22k; R27 already
p3tw's), C28 (the 1u; the notes give C14 to another 1u), C4 / C16 and C3 / C15 (C's 2u2 + 1n pairs at the same
heights), J3 (the oval bare contact land: gold, no solder on the intact board, a via inside), FID4 (C's bottom
fiducial at the same place). Next-free numbers can clash between drafters.

## Label problems in the notes
- **TP3 / TP4**: each "TP? ?" label sits on one land, but TP3 / TP4 are swapped against C's order (C: TP4 upper at y
  200, TP3 at 268); TP1 / TP2 match C. The user's labels kept: needs the user's answer.
- MMBT3906: on B.Cu land 3 (collector) joins land 1 (base) by a 4-mil trace at y 291.8-295.8: a diode-connected PNP,
  or the pin-1 reading is wrong: step 4.

## Doubtful
TP2 on a trace junction (only its bottom arc free, +-0.4); Q1.3 (122.05, 293.6) in a pour (edges only at rounded
corners); Q1.1 y 313.2 +-0.4; lands in relief pours C4.1, C3.1, C16.1, C15.2 from spoke centres / gap edges
(+-0.3-0.5); R28.2's photo land reaches x ~117.3 at (117, 190), ~1.3 beyond (neck flare?); **a second oval contact
land** ~(312, 434.2), horizontal, width ~16.3, via at (309.4, 433.7), just east of the box (p3bm's area), same kind as
J3. Missing datasheet: MMBT3906 (pins by the package standard 1 B, 2 E, 3 C).

Check images `work\B\views\p3bw\`: chk_J3, chk_R28_C28, chk_Q1, chk_C3C4C15C16, chk_TP, chk_FID4, chk_montage1 / 2.
