# Board D step 3: bottom-side parts -- independent review r3b (2026-11-23)

Saved by the orchestrator from the reviewer's final message. The reviewer saw the photos, datasheets, the part
list and the drawing (own build `--work r3b`), not the drafter's notes or report. All numbers from `measure.py` on
B.Cu as it is (unregistered): `rect --hint` (median of 9 profiles), `edges`, `circle`, `cut`; B.Mask only where a
land is hidden in a pour. Orchestrator's decisions at the end.

Summary: no wrong pin 1 and no wrong land type among the 27 bottom parts; one real change (U6 to the user's spec),
one small move (C2); unsure: U4's exposed pad, J3's pin 1.

## Findings

| Ref / footprint | Item | Drawn | Measured | Diff | Verdict |
|---|---|---|---|---|---|
| U6 WLCSP4_B | ball spacing A1-B1 / A1-A2 | 20.10 / 16.30 | free edges: 20.0-20.2 / 16.1-16.3; user's spec 19.685 / 15.748 | +0.41 / +0.55 vs spec | CHANGE |
| U6 | ball land d | 10.05 | circle 10.08, 10.00, 10.22; chords 9.5-10.5 (spec: the chip's ball pad 9.84) | ~0 | OK |
| U6 | centre | (114.55, 376.45) | (114.6, 376.4) | < 0.1 | OK |
| U1 X2SON4_1x1_B | pads 1-4 | 12.10 x 18.65; pitch 27.08 x 38.14 | 12.24-12.5 x 18.3-19.0; pitch 27.25 x 38.15-38.8 | U1.1 dy -0.55, others <= 0.37 | OK |
| U1 | exposed pad (diamond) | side 23.35 at (541.8, 697.0) | half-widths along the diagonals 11.84 / 11.60 / 11.32 -> side ~23.2; centre (541.76, 697.07); corners rounded (corner to corner 29.4 vs 33.0 drawn, r ~3.6) | ~0.15 | OK |
| U1 | pad gap | 4.72 (DRC 0.1199 < 0.127 mm) | 4.7 / 5.3 / 5.1 | - | OK: the original's gap; a rules question for step 8 |
| U4 WSON6_B | lands | 12.88 x 27.45; pitch 25.83; rows 83.75 | 12.5-13.0 x 27.3-27.8; pitch 25.66 / 25.94; rows 83.5 | <= 0.5 | OK |
| U4 | exposed pad | 67 x 40 at (77.54, 677.58) | inside the GND pour (B.Cu does not show it); the B.Mask opening 65.7 x 39.3 (lands read ~0.5 smaller there -> ~66.2 x 39.8), 0.75 left of the leads' centre: x ~76.85, y 677.7 | x -0.7 | UNSURE |
| U5 WSON8_6x5_B | lands | 33.65 x 18.10; pitch 50.02; columns 216.74 | 33.5-34.4 x 17.9-18.4; pitch 50.0; columns 216.8 | left column +0.3..+0.6 y, right -0.2..-0.6 (photo tilt ~0.2 deg) | OK |
| U5 | exposed pad | none | traces under the body, no B.Mask opening | - | OK |
| J3 DF40C_B | pitch | 15.755 (0.4 mm) | 15.87-15.90 over 11 pitches (+0.8 %: the photo's scale) | end lands -0.86 / -0.89 (J3.1 / J3.3), +0.68 (J3.23 / J3.24) in x | OK: keep 0.4 mm |
| J3 | land size, rows | 8.55 x 27.70; rows 118.55 | width median 8.56; outer span 146.65, inner gap 90.7 -> length 27.98, rows 118.7 | +0.3 / +0.15 | OK |
| J3 | row tilt | axis-aligned | outer ends drop 1.1-1.5 left to right | end lands up to +-0.75 y | OK: photo distortion, recheck after 4a |
| R3 RARRAY4_B | lands | 19.9 x 15.0 / 10.1; columns 39.75 | outer 14.7-15.1, inner 9.8-10.4; columns 39.63 | R3.4 +0.5 y, rest <= 0.2 | OK |
| C2 C0402_B | position | C2.2 (489.60, 682.71), C2.1 (489.60, 721.97) | C2.2 free edges (489.13, 682.57); C2.1 in a thermal relief, from spokes + outer relief edges (489.2, 722.8) | C2.1 (-0.4, +0.85), C2.2 (-0.47, -0.14) | CHANGE (small) |
| C14 C0402_B | position | (592.65, 678.62) / (592.65, 717.88) | C14.2 from relief spokes (592.1-592.4, 678.3); C14.1 edges -> (592.82, 718.35) | <= 0.47 (pitch 40.05 here) | OK |
| C23 C0402_B | position, size | 82.13 / 121.39 at y 575.2 | ~20 x 20.4 (C type); C23.1 y 574.5, C23.2 y 575.4 (tilt) | -0.7 / +0.2 | OK (optional y -0.25) |
| R5 R0402_B | position | 237.70 / 273.30 | 237.0-237.5 / 273.29; pitch 36.6 | <= 0.65 | OK |
| FB3 FB0402_B | lands | 21.80 x 24.91; pitch 34.03 | 22.21 x 25.01 / 24.75; pitch 34.09 | +0.4 | OK |
| other 0402s (C3 C5 C12 C19 C24 C25 R1 R4 R6-R9 R19 R22 R25 R26) | positions | - | free-edge centres | <= 0.5 | OK |

## Land types
Three 0402 land types, each used in the right place (same photo region: R8.2 19.90 x 21.62, C3.2 19.69 x 19.76):
C type pitch 39.0-39.4 (gap ~19.3), lands ~19.8 x 19.8 (drawn 19.86 x 19.94 at 39.26: right); R type pitch
35.1-36.1 (gap 15.2-15.9), lands ~19.9 x ~22.0 (drawn 19.95 x 21.73 at 35.6: right); FB type pitch 34.1, lands
22.2 x 25.0. C5 (pitch 35.85-36.1, gap 15.7) and C12 (35.1, 15.9) really sit on R-type lands; C2, C14, C23 are C type
(their 40.0-40.3 pitch is the photo: R5 reads 36.6 in the same lower area). B.Cu's local scale varies (R-type pitch
35.1-36.6): up to ~0.5 per land until step 4a. Fixed-pitch footprints: J3 exact 0.4 mm, U5 exact 1.27 mm; U4 drawn at
the photo's 25.83 (chip 0.65 mm = 25.59; photo +0.8 % here, as at J3); U6 at the photo's spacing, not the spec.

## Pin 1 / numbering
All four ICs are on the bottom (top view of the board = the datasheet's bottom view); `fplocal.py` confirms each
footprint is in the component view.
- U1: 1 TL -> 2 TR -> 3 BR -> 4 BL clockwise = Fig 4-2; pins 1-2 at the short pitch, pads long in the 1-4 direction
  (DQN0004A); GND (U1.2) joined to the exposed pad by a copper neck (an `edges` profile crosses no gap); no mark. OK.
- U4: local pin 1 (-41.9, -25.8), pin 6 (41.9, -25.8) = TI's top view; clockwise on the board; pin 6 (GND, at
  (51.7, 719.5)) the only land joined to the GND pour round the exposed pad; no mark. OK.
- U5: the user's red dot ~(283, 309) right below U5.1 (282.4, 289.4); clockwise; pin 4 (GND) joined to the pour. OK.
- U6: B2 (GND) the ball joined to the pour; A2 (Vcc) by a trace to C5.1; A -> B along x (0.5 mm), 1 -> 2 along y
  (0.4 mm): all four balls settled; no dot in the silk box. OK.
- J3: no mark anywhere (DF40: no polarity); drawn 1 bottom-left, odd pins bottom row, even top. UNSURE: should match
  how board A numbers its J3 (the user's call).
- R3: pairs 1-8, 2-7, 3-6, 4-5 across (isolated array); which end is pin 1: arbitrary.

## Completeness
All 27 bottom parts drawn; every bottom mask opening outside P1's tongue has a drawn land; no drawn land without a
photo land. For step 4a: U5.5 has a via hole inside its land at (504.84, 137.02), d 5.9.

## Recommended changes
1. U6 to the user's spec, centred on (114.55, 376.45): local balls +-7.874 x +-9.843 (now +-8.15 x +-10.05); d 10.05
   kept.
2. C2 from (489.60, 702.34) to ~(489.15, 702.65).
3. (unsure) U4's exposed pad x ~76.85, size maybe 66.9 x 39.8 (evidence: only the unregistered B.Mask opening).
4. Optional: U4 pitch 25.59 (0.65 mm); C23 y -0.25.
5. After step 4a: re-check J3's end lands and tilt, and the lower-right parts (C2, C14, R5).

## Orchestrator's decisions (2026-11-23)
- Adopted: 1 (U6 on the user's spec, which the user also chose), 2 (C2 moved: 0.85 > the ~0.7 threshold), and 4's
  U4 pitch = the chip's 0.65 mm (consistent with J3 / U5 at their exact pitches; rows and sizes as measured).
- Not adopted: 3 (U4's exposed pad stays centred on its leads: the B.Mask opening also carries the fab's own mask
  registration, ~1 mil on board A's bottom); C23 (below the threshold).
- J3 numbered with board A's J3 convention (KiCad's DF40C footprint: component view, odd pins on the +y row from
  -x, pin 2 facing pin 1) and placed rot 180, so pin 1 sits where A's does: the right end of the lower row in top
  view (J3.1 at (407.05, 698.41)); A's J3 is at almost the same place on its board.
- To re-check after step 4a: J3's end lands and tilt, C2 / C14 / R5 (5 above).
Private build after the changes: 54 parts, readback 0 differences, DRC 10 (U1's 4 gaps, P1's 6 edge clearances).
