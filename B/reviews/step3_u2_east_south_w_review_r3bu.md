# Board B step 3: review r3bu (U2 + bottom east-south-west, 2026-11-30)

Opus; ~258k tokens, 93 tool calls. The reviewer's final report, saved by the orchestrator. Parts U2, C26, C24, C19,
FID5, L3, R3, C10, C9, C8, C6, J1: **nothing wrong**; every land on its photo land within noise; pin 1 right on every
polarised part; three doubtful points (none affecting placement). PNGs `work\B\views\r3bu\`.

| # | Sev | Place | Measured | Drawn | Suggestion |
|---|---|---|---|---|---|
| 1 | ok | U2, 100 balls | circle per ball: mean offset (-0.01, +0.02), all within ~0.7 (F4 dy -1.1 by a trace); mean d 15.34, median 15.36 (67 clean) | d 15.38 (polygon), 0.8 mm grid | keep |
| 2 | ok | U2 rows A / B d | row medians A 14.89, B 14.64, C-K 15.33-15.81: a photo effect (via holes in the same band read larger; both mask photos show no row trend) | one type | keep one d |
| 3 | ok, sure | U2 A1 top-right (873.8, 52.5) | datasheet Table 3 TFBGA100: XTAL1 = B1, XTAL2 = C1; drawn B1 / C1 wired straight to X1 | rot 180 | keep |
| 4 | ok | FID5 | (565.71, 420.40) d 27.60, gold (bare) | (565.72, 420.42) d 27.44, no paste | keep; (+0.4, +1.5) to FID2 = B.Cu's registration (step 4a) |
| 5 | ok | L3 bars | widths 7.1-8.3 (~7.7); inner ends 1041.25-1041.72 / 1058.50-1058.92; rows within 0.3 | 7.65, 1041.41 / 1058.67, 19.685 | keep |
| 6 | ok, sure | L3 pin 1 | red dot ~(1072, 176) + a silk dot ~(1072, 179) (intact photo) above L3.1; L3.1 (VBUS) runs to the L1 bead; L3.8 / L3.5 in GND copper | L3.1 top-right | keep |
| 7 | ok | L3 centre land | none (bare laminate in the window) | none | keep |
| 8 | D | L3 feet width | free right feet L3.4 5.1-5.5, L3.1 hump ~3.4-5.5; the left feet's outer sides merge into GND copper | left 8.0, right 6.0 | one width for all four, mirrored: 6.0 from the free feet (paste / mask only) |
| 9 | ok | L3.1 short foot | foot heights L3.1 1.6-2.4, L3.8 / L3.5 ~4.0, L3.4 3.5-4.8 (B.Cu and B.Mask; C's L3.1 short the same way) | 2.17 / 4.20 / 4.04 / 4.48 | keep L3.1 short; the other three could share ~4.2 |
| 10 | ok | R3 right outer ends | edgeline 976.95-977.04, profiles 977.13-977.32; inner ends 952.14-952.48 / 965.25-965.53; heights 7.2-8.3 (~7.9) | 977.19, 952.39 / 965.38, 7.80 | keep |
| 11 | D | R3 left vs right length | one free left outer end (R3.1 941.6-941.96: ~10.7); right ~11.6-11.9 | 10.69 / 11.81 | keep as measured unless symmetry preferred; R2 (other area) has a different array type (10.55 x 8.05, gap 13.25 vs 7.80, 12.99): check whether one package |
| 12 | ok | C10 / C9 / C8 / C6 | top lands centres within 0.1; lengths 17.64 / 17.63 / 17.51 / 17.31; pitch 39.40 / 39.49 / 39.36 / 39.31 | 17.7 at 39.37 | keep |
| 13 | ok | labels C10 / C9 / C8 / C6 | each mirrored designator ends 23-33 right of its own part ("C10" 1005-1023, "C9" 1050-1068, "C8" 1075-1093, "C6" 1110-1130): "C8 100n" = the part at x 1070 | as drawn | keep |
| 14 | ok | J1 pin 1, pitch | red dot ~(938, 390) + a white silk dot (intact) left of J1.1; column offsets c1 -0.46, c2 -0.45, c3 -0.17, c5 +0.51 / +0.60 (span 201.0 here, 200.5-200.6 on both mask photos; U2 reads +0.16 % in x on this photo): photo scale | J1.1 top-left, 50.0, 24.75 x 17.75 | keep 1.27 mm; re-read after 4a |
| 15 | D | J1 numbering | odd top row / even bottom (standard 2-row header): not decidable from photos | | confirm in step 4 by the nets (Cortex 10-pin: 3 / 5 / 9 GND) |
| 16 | ok | paste | U2 balls, 0402s, L3, R3 soldered with paste; J1, FID5 gold without | | keep |
| 17 | ok | missing / extra | maskcheck B --box 575 30 1195 452 + mask photos: only clearance rings, U2's silk box, L3 / R3 windows | | step 7: one window each for L3 (~1015-1085 x 176-257) and R3; silk pin-1 dots at L3 and left of J1.1 |
| 18 | ok | 0402 corners | rounded r ~1.5-2 (etch) | square | keep |

0402 (B.Cu): C26 horizontal, inner gap 21.24 (drawn 21.68), across 17.73; C24 gap 21.46, across 17.49 / 17.73; C19
39.01-39.5, across 17.82 / 17.97, along 17.73 / 17.3-17.6, x +0.21 / -0.14; C10 39.40, along 17.64 / ~18.0; C9 39.49,
17.63 / 17.7; C8 39.36, 17.51 / 17.85; C6 39.31, 17.31 / 17.33. The board-wide type fits (C19 / C26 gaps 0.2-0.45
narrow: noise limit). Labels: U2, C26 / C24 / C19, L3, R3 on the matching parts; J1 no note label (C's J1 role).
