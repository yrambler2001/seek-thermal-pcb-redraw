# Board B step 3: review r3bs2 (bottom east-south-east, 2026-11-30)

Opus; ~209k tokens, 90 tool calls. The reviewer's final report, saved by the orchestrator. Parts U4, L8, L4, R24,
R19, C23, TP8, TP7, J9: one wrong (TP8 paste), two doubtful (U4's exposed pad height, the 0402 height), the rest ok.
`measure.py` on B.Cu (2-6 profiles away from traces); PNGs `work\B\views\r3bs2\`.

| # | Sev | Place | Measured | Drawn | Suggestion |
|---|---|---|---|---|---|
| 1 | **wrong** (paste) | TP8 (1225.1, 233.5) | intact back photo: covered with flat reflowed solder (texture as U4 / 0402 lands); TP7, J9, J1.9 / J1.10 bare gold; land fine: circle (rays 125-415, 71) centre (1225.16, 233.50) d 17.35 | TP_D17.3, no paste | paste (a TP_D17.3 variant with paste); role name provisional (a soldered single land may be a wire / terminal land) |
| 2 | **doubtful** | U4.7 exposed pad (1302.3, 218.6) | free edges left 1284.37, right 1320.58 (36.21), top 181.3-181.8; the bottom merges into the GND pour (copper to y ~268) | 36.17 x 74.26, y 181.42-255.68, chamfer bottom-left | **36.2 x 63.0 (1.6 mm), centred on the pin rows (y 187.05-250.05)**, chamfer on the measured line (1284.37, 239.47)-(1294.95, 250.05); the copper above / below = GND pour (step 6). Evidence: one B.Mask window over all of U4 (x 1242.4-1359.1, y ~183.0-254.0) = the pins' outline (x 1248.3-1356.8, y 187.6-249.9) + ~4.1-4.35 all round -> the pad <= ~63 tall (the drawn one pokes 1.5-1.7 past the window at top and bottom); the via below (hole (1317.38, 259.14) d 7.98, F ring (1316.97, 258.50) d 15.9) has its hole top ~255.15, 0.5 inside the drawn pad's bottom (the hole cuts the land); datasheet DRV0006D: land (1) x (1.6) mm |
| 3 | doubtful (board-wide) | the six 0402 lands here | along x 17.4-18.4 (mean 17.8), across y 16.6-17.2 (mean 16.9); via rings read round (17.54 x 17.52) | 17.7 x 17.7 | compare with the other areas; if they agree: 17.8 along x 16.9 across |

0402: R24 (1153.27, 183.41) / (1193.16, 183.68), pitch 39.89, w 17.98 / 17.76, h 17.12 / 17.16; R19 (1153.60, 218.34) /
(1192.99, 218.17), 39.39, 17.80 / 17.39, 16.64 / 16.99; C23 (1153.64, 253.06) / (1193.01, 252.93), 39.37, 18.38 / 17.72,
16.71 / 16.99 (drawn centres within 0.35; R24's +0.5 pitch = noise by a trace flare).

Checked right: U4 pins (U4.1 1248.29-1274.26 x 239.0-249.6; U4.4 1330.46-1356.80 x 187.6-198.3; pitch 25.7 (drawn
25.59 = 0.65 mm); row span 82.36 (82.48); heights 10.35-10.6 (10.5); widths ~0.4 over 25.65: noise); U4 chamfer x - y
= 1044.6-1045.0 (drawn 1044.94); **U4 pin 1 bottom-left, sure** (the user's red L + the printed white L-bracket (B.Mask
1233-1255, 244-266), the pad's chamfer at that corner, pins 4 / 5 (EN / VIN) joined by a neck, pin 6 (GND) in the pad's
pour, numbering = datasheet mirrored + 180); L8 45.0 x 53.0 / 44.7 x 53.1, centres 1262.9 / 1326.04, y 301.7, pitch
63.1 (drawn 44.75 x 52.97, 62.99); L4 33.2 x 29.5 / 33.25 x 29.3, centres 1145.7 / 1208.98, y 339.1, pitch 63.28 (drawn
33.05 x 29.0, 63.4; fits L1's type); TP7 circle through 10 points on the free arcs (1178.00, 292.51) d 17.53 (drawn
17.25), bare gold (no paste right); J9 1197.23-1254.74 (57.51) x 426.85-444.82 (17.97), centre (1225.99, 435.83)
(drawn 57.48 x 17.73), round ends, bare gold (right); J9's hole (1225.73, 435.31) d 8.0 = a via (step 4a); paste on U4 /
L8 / L4 / R24 / R19 / C23 right; missing / extra none (every B.Mask opening in x 1115-1385, y 150-470 covered); labels
R24 237K / R19 665K / C23 22PF / U4 / L8 / L4 on the matching parts (TP7 / TP8 / J9 by role); sense check: R24.2, R19.2,
C23.2 one piece of copper, R19.1-C23.1 joined: R19 parallel to C23, R24 on the other side (a feedback divider);
corners slightly rounded (etch), drawn sharp: ok at 1x.
