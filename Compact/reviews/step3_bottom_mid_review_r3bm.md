# Board B step 3: review r3bm (bottom middle-west, 2026-11-30)

Opus; ~270k tokens, 94 tool calls. The reviewer's final report, saved by the orchestrator. Parts U1, R2, C5, C17, R9,
C11, C27, R22, C14, L27, C7, R8, TP9, J4, J5: all on their B.Cu lands; labels, values, pin 1, paste right except one
doubtful paste case; nothing wrong above noise. `measure.py` on B.Cu; PNGs and helpers (mcut.py, m0402.py)
`work\B\views\r3bm\`.

| # | Sev | Place | Measured | Drawn | Suggestion |
|---|---|---|---|---|---|
| 1 | **doubtful** | R2's right column (386, 233-280), outer ends under the bus | free left lands 10.6-10.9 long, inner edges 367.6 / 380.55 (gap 12.95), heights 7.94-8.11, row pitch 15.66; R3 (same 0.4 mm array): left 10.7-11.1, free right lands **11.6-12.2** (right ends 977.1-977.3), inner gap 12.8; B.Mask group openings R2 353.15-391.9 (38.75), R3 937.8-976.8 (39.0), the same 3.85 margin to the left lands' outer edge -> very likely the same footprint; R3's right lands end 0.4 past its opening -> R2's ~392.3 | R2 `RARRAY4_P0.4_bm` 10.55 x 8.05 symmetric, columns 362.29 / 386.09 (23.80), right ends 391.37; R3 `_bs1` 10.69 / 11.81 x 7.80, 24.24 | one footprint for both arrays (R2 takes R3's type or what R3's review settles): R2's right lands ~380.6-392.3 (~11.7, centre ~386.4); not 1x (ends merge into the bus), matters for paste / consistency |
| 2 | **doubtful** | TP9 (495.3, 312.0) paste | intact back photo: TP9 **silver (solder)**; TP1-TP4, J4, J5 bare copper / gold | no paste | keep bare (the test-point rule) but put it to the user (soldered later, or had paste) |
| 3 | ok | U1.5 thermal pad (437.8, 254.3) | diamond widths 21.26 / 21.46 (one pair of sides), 20.1-21.1 (mean 20.53, the other); centre (437.83, 254.33) vs the pins' centre (438.3-438.8, 254.73): the photo also shows ~(-0.6, -0.4) off | rotated rect 21.7 x 21.0, centre (437.75, 254.25) | follows the photo within 0.3-0.5; datasheet DQN0004A centres the pad: a ~21.0 square centred on the pins would be the symmetric choice (<= 0.7, zoom-only): orchestrator's choice |
| 4 | ok | J4 / J5 | heights J4 17.5-17.75 (5 clean cuts; 18.2-18.4 by its bottom trace), J5 16.48-16.63 (7 cuts); lengths J4 ~49.4 (left end from arc points), J5 49.6-50.4 | one type 49.55 x 17.35 | keep one type (the 1.05 height gap within same-type spread on this photo) |
| 5 | ok | J4 / J5 holes | via-size holes inside: J4 d 7.47 at (427.59, 33.08), J5 d 6.52 at (309.40, 433.70) (a nearby via 6.8); open on the intact photo | not drawn | step-4a vias |
| 6 | ok | left 0402 column inner edges (C11.1, C27.1, C14.1, L27.1) | 504.9-505.2; lands 18.25-18.6 where both edges show | 504.3-504.76 | noise |
| 7 | ok | R8.2 (529.65, 382.5) | 16.9 x 16.9 | 17.7 | zoom-only |
| 8 | ok | C5.2 / C17.2 | centres +0.25-0.35 in x (pitch 39.6-39.7); C17.2 bottom 200.97 (fillet) | 390.83 / 390.94; 200.3 | noise |

0402 (pitch; land 1 / land 2 w x h): R9 39.25, 17.3 x 17.6 / 17.2 x 17.5; C11 39.2, 18.3 x 17.4 / 18.1 x 17.95; C27
~39.1-39.4 (gap centre 515.67), - x 17.7 / - x 18.5; R22 ~39.4, - x 18.35 / 17.8 x 17.9; C14 38.9, 18.25 x 18.2 / - x
~18.6; L27 39.35, ~18.6 x 17.75 / 17.9 x -; C5 39.7, 17.85 x 17.4 / 17.55 x -; C17 39.6, 18.3 x 17.6 / 17.85 x 18.3;
C7 (vertical) 39.15, 18.2 x 18.0 / 18.85 x 17.7; R8 (vertical) 39.35, 17.5 x 17.4 / 16.9 x 16.9. Pitches 38.9-39.7,
lands 16.9-18.85 (median ~17.9): **the board-wide type fits all ten**.

Checked right: placement within 0.3-0.5 everywhere (U1 pins: U1.2 bottom 247.7 (247.81), U1.1 top 261.76 (261.6),
U1.3 / U1.4 heights 11.3-12.1 (11.8), centres y 241.85 / 267.6 (241.905 / 267.495), inner column edges 427.9 / 448.75
(428.34 / 448.6), U1.3 right edge 466.4 (466.7), chamfer gaps 6.5-7.2 (6.1-6.8)). **U1 pin 1 = U1.1 bottom-left, sure**:
silk L bracket on B.Mask (397-425, 262-292) + the user's red L; U1.2 (top-left) joined to the thermal pad (pin 2 =
GND); the datasheet land pattern rotated 180. R2 numbering: 1/8 and 4/5 share rows (isolated CAY10), pin 1 bottom-left
as C's R2. Paste: U1, R2, 0402s soldered (right); J4 / J5 bare (right). Missing / extra: none (B.Mask openings and B.Cu
over x 280-560). Labels and values agree with the notes (C5 2u2 / C17 1n / C27 100n unnamed = C's roles; TP9 = C's TP9
role (C at (488, 318)); J4 / J5 new). 0402 orientation horizontal (necks R9.1-C11.1, C14.1-L27.1; 35-mil row spacing is
not a 1.0 mm pitch). Hidden left edges C27.1 / R22.1: drawn inside the photo's 486.5-505.2. TP9 d 17.62 (circle), 17.67-
17.82 (cuts), drawn 17.3: the same type as TP1-TP4 (17.1-17.5) within noise.
