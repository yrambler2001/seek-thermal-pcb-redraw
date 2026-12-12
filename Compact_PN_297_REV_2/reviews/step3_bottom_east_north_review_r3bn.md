# Board B step 3: review r3bn (bottom east-north, 2026-11-30)

Opus; ~226k tokens, 91 tool calls. The reviewer's final report, saved by the orchestrator. Parts X1, C20, C21, U6,
R10, R11, C18, L1, C1, FID6, J7, J8: **no wrong findings**; all on their photo lands with the right pin 1, paste and
labels; five remarks, three notes for later steps. B.Cu (`rect --hint`, `edges --thr 150` profiles via prof.py,
`circle`, `holes`, `level --ch s`); PNGs `work\B\views\r3bn\`.

| # | Sev | Place | Measured | Drawn | Suggestion |
|---|---|---|---|---|---|
| 1 | ok | X1 corner radius | 45-deg insets X1.4 r 5.5 / 6.1 / 6.4, X1.2 6.3 / 7.1 / 7.2 / 7.4; area deficit 7.0 / 7.1 | r 6.0 | keep (6 vs 7: 0.4 at the corner) |
| 2 | ok | C1 x (~1297, 148) | C1.2 free edges 1307.25 / 1325.05 (centre 1316.15, 17.8 wide); C1.1 no free x edge: mask openings ~1276.5-1276.9, the 1.0 mm pitch 1276.8 | 1277.30 / 1316.67 | keep or shift ~-0.4 in x (noise level) |
| 3 | ok | C20.2 top edge (971, 25.8) | B.Cu top 25.5-26.0 (C20.1 24.0); both mask photos show C20.2's copper to ~23.5-24.5 like C20.1 | 23.35 | keep (erosion / stain on the B.Cu photo) |
| 4 | ok | L1 width | L1.1 1137.4-1170.1 (32.7), L1.2 1201.07-1233.5 (32.4), height 28.9, pitch 63.55 | 33.05 x 29.0, 63.4 | keep (each end ~0.3 inside) |
| 5 | ok | FID6 | d 26.86, centre (1225.062, 72.088); the six fiducials read 26.9-27.9 (mean 27.3) | d 27.44 | keep FID_D27.5 |
| 6 | step 4a | J7, J8 | via holes inside: J7 (1235.61, 33.40) d 7.65, J8 (1346.71, 139.79) d 7.61 | - | vias |
| 7 | step 7 | X1, U6, FID6 | X1 in one large mask window of bare laminate (~916-990 x 54-142); each U6 column its own window; FID6 a clearance opening (all brown laminate on the intact photo) | per-land | mask step |
| 8 | step 5 | (1174, 166-178) | a dead-end trace stub with a rounded end, under mask: not a land | - | routing |

0402 (pitch; land 1 / 2 w x h; centre measured / drawn): C20 39.35, 17.3 x 16.65 / 17.15 x ~16.9, (951.43, 32.4) /
(951.45, 32.2); C21 39.4, 17.5 x 18.3 / 17.8 x 17.8, (951.75, 164.3) / (951.8, 164.28); R10 39.65, 17.9 x 16.85 / 16.8
x 17.2, (1168.28, 32.55) / (1168.5, 32.5); R11 39.8, 17.0 x 16.9 / 16.75 x 17.8, (1168.3, 67.0) / (1168.42, 66.95); C18
39.05, 17.65 x 18.1 / 17.5 x 17.9, (1067.33, 144.65) / (1067.2, 144.7); C1 mask estimate 39.3-39.7, - x 17.1 / 17.8 x
17.3, (~1296.5, 148.05) / (1296.98, 148.07). Means w 17.37, h 17.45, pitch 39.47 (the photos read x ~0.32 % large: 1.0
mm reads 39.50): **the board-wide type fits**.

Specific spots: **X1** lands 24.6-25.6 x 26.65-27.3 (drawn 24.9 x 26.85), centres X1.4 (936.42, 70.23), X1.1 (975.80,
69.97), X1.2 (975.90, 125.40), X1.3 (936.26, 125.6); pitch 39.4 x 55.4 = 1.0 x 1.4 mm (drawn 39.37 x 55.12; Murata's
recommended 1.35 mm does not fit); **pin 1 = X1.1 top-right, sure** (red dot (992, 50), printed white dot ~(992.5,
46.5) on B.Mask@4Bottom2 and the intact photo; X1.1 / X1.3 on the diagonal run to C20.2 and C21.1 / U2; X1.2 / X1.4 no
joins; 1-2-3 clockwise in top view = Murata's electrode-side view). **U6** 8 lands, no centre land; 26.8-27.0 x 9.7-10.1
(drawn 26.8 x 9.94), pitch 19.65-19.68 (0.5 mm), columns 1021.3 / 1112.0 (1021.37 / 1111.93); **pin 1 = U6.1
bottom-left, sure** (red dot (1020, 120), printed dot ~(1020.5, 119); the only three trace-less lands U6.3-5 = NC pins
3-5; U6.1 GND / U6.8 VCC to pours on the C18.1 / C18.2 sides; clockwise in top view for a bottom part). C1.1 y from its
free top / bottom edges (148.05, drawn 148.07). **J7 gold bare (no paste right), J8 grey solder-coated (paste right),
FID6 gold bare (right)**; sizes J7 48.9 x 16.6-17.4 at (1237.55, 33.0), J8 17.0-17.9 x 48.9-49.5 at (1348.5, 140.5) vs
49.5 x 17.35. **C18 fitted** (solder on both lands, the user's "C18 100n"; paste right).

Checked right: placement within ~0.5; paste (X1, U6, 0402s, L1, J8 soldered; J7, FID6 bare); missing / extra none (x
900-1384, y 0-225); labels match (C20 / C21 18PF, X1, U6, R10 / R11 2k2, L1, C1 4u7, C18 100n; FID6 / J7 / J8 by role).
