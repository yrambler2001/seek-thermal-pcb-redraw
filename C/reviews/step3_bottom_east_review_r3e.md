# Board C step 3: bottom-east review -- independent reviewer r3e (2026-11-27)

Saved by the orchestrator (the agent returns text). Photos + drawing only; every measurement against B.Cu itself.

## Findings

| # | Class | Place (B.Cu) | Measured | Drawn | Suggestion |
|---|---|---|---|---|---|
| 1 | wrong | C26 (626, 401) | C26.1 inner edge 614.9-615.2 (horizontal crossings y 393-394 / 407-408 + edgeline); C26.2 636.55 -> 656.2-656.4 (clean left edge, n 15) = 19.8 long centred 646.4; gap 21.65 -> pitch ~41.3 | 596.75-615.95 / 636.15-655.35, pitch 39.4 | C26.2 at x ~646.4, C26.1 at ~605.1-605.4, or its own land type (~19.8 x 18.9 at ~41.3) |
| 2 | wrong (borderline) | C24 (737, 401) | C24.1 707.3-726.9, C24.2 747.8-767.1, pitch 40.35 (L-L 40.5, R-R 40.2); each land ~0.5 off | 708.0-727.2 / 747.4-766.6, pitch 39.4 | centres 717.1 / 757.45 if C24 / C26 get their own type |
| 3 | doubtful | all 0402 pitches | most 38.9-39.1 (C21 R19 C23 C20 C6 C8 C9 C10); R10 R11 C18 R24 39.8-40.2; lands mostly <= 0.35 off; C8.1 0.6 off (305.92 vs 305.3) | all 39.4 | group board-wide (table); on a 1-mil grid 39 / 40 / 41 |
| 4 | doubtful | U4 thermal pad top edge (1300, 185) | copper ends at y 185.35 (edgeline x 1290-1312, 12 pts, +-0.15); the bluish exposed area starts at 186.8 (= drawn); the strip between is cream (mask-covered) copper: the EP under the mask or the GND pour joined along its top; left / right edges match (1276.2-1276.4 / 1314.1-1314.5); bottom merges into the pour inside the single U4 mask window | 1276.33-1314.13 x 186.83-258.83 | keep; the zones step covers 185.35-186.8 (alternative: top 185.35, 73.5 tall) |
| 5 | doubtful | L3.8 left end (1012, 192) | clean edge 1012.6 (y 191-194); the other left-column lands end at 1009.7-1010.7 | 1010.45 | a single-land outlier: keep the land type |
| 6 | ok (cosmetic) | X1 numbering | pins 1 / 3 (crystal terminals, one diagonal) right; pads 2 / 4 mirrored vs Murata's electrode-side view (that puts 2 bottom-right, 4 top-left); 2 / 4 are the same no-connect terminal | 1 TR, 2 TL, 3 BL, 4 BR | swap 2 / 4 only if the numbering should follow the datasheet |
| 7 | ok (note) | R11 | R11.2 18.3 x 18.2-18.5; neighbour R10.2 19.4 x 19.2-19.4 | 19.2 x 19.0 | probably etching; keep |

## 0402 table (B.Cu; length along the pitch x width across)

| Part | Pitch c-c | Lands | Remark |
|---|---|---|---|
| C21 | 39.0-39.1 | .1 19.1 x 19.1; .2 18.6-19.0 x 19.1 | L-L 39.13, clean |
| R19 | 38.9-39.0 | .1 19.4; .2 19.1 | edges clean; width hidden by necks |
| C23 | 38.9 | .1 19.6; .2 19.2-19.4 | clean |
| C20 | 39.0-39.25 | .2 18.9-19.1 x 19.6-19.9; .1 width 20.0 | C20.1 left side has a trace |
| C6 / C9 / C10 / C8 (vertical) | 39.0 / 39.05 / 38.9 / 38.7 | along 18.65-19.3; across ~19-20 | tops / bottoms clean |
| C19 | 39.45 | .1 18.7 x 18.0-18.3; .2 19.4 x 18.2-18.4 | C19.2 left edge noisy |
| C1 | 39.5 | .1 19.3 x 18.9; .2 19.6 x 17.8 | |
| R11 | 39.5-39.8 | .1 ~18.9 x 18.5; .2 18.3 x 18.2-18.5 | R-R 39.53, clean |
| R10 | 39.8-40.1 | 19.2-19.6 x 19.0-19.4 | R-R 40.07, clean |
| C18 (DNP) | 40.0 | .2 18.7-18.9 x 19.0-19.7 | L-L 40.15 / R-R 39.9, clean |
| R24 | ~40.1 | .1 19.7 x 18.7 | R24.1 left edge by the pour: less reliable |
| C24 | 40.35 | 19.6 / 19.3 x 18.9 / 18.6 | |
| C26 | ~41.3 | .2 19.8 x 18.8; .1 width 19.1 | finding 1 |

Groups by pitch: ~39 (C21 R19 C23 C20 C6 C8 C9 C10, probably C19 C1), ~40 (R10 R11 C18 R24 C24), C26 ~41 (C24 / C26
might share ~40.8). Land size ~19 x 19 everywhere within +-1.

## Specific spots

- U2 ball A1 = TOP-RIGHT in top view, very sure. Drawn names (rows A-K down, columns 1-10 to the left) = the chip's
  bottom view, right for a bottom part. Evidence vs the datasheet: B1 (XTAL1) -> C20.2 and X1.1; C1 (XTAL2) -> X1.3
  and C21.1; E1 (USB0_DP) / E2 (USB0_DM) -> the middle L3 lands, F1 (USB0_ID) along y ~280 -> L3.4; A4 (WAKEUP0) / A5
  (RTCX1) join a via at (757, 74) to the In1 ground plane, B5 (RTCX2) floats; ground balls D5 / J3 / J6 -> In1 vias with
  thermal spokes, their neighbours J4 / J7 -> isolated vias. No pin-1 silk mark (the top-right silk corner only
  carries the "U2" text).
- U2 land positions: circles on all 100 balls (63 clean): mean offset (0.00, +0.01), sd 0.2; steps alternate short /
  long (31.0-31.3 / 31.8-32.2) in the drawn 0 / 31 / 63 / ... phase; small residual scale (+-0.3 at the outer
  rows / columns), within noise. Diameter median 14.74 (rows A-B 13.8-14.3, C-K 14.4-15.2); drawn 14.68: ok.
- X1: lands 25.9-26.7 x 27.1-29.0, pitch 39.2 x 55.0, positions +-0.3, rounded corners (drawn 26.5 x 28.75): ok; pin 1
  top-right (the user's dot).
- U6: lands 25.5-26.0 x 9.05-9.25 (drawn 25.9 x 9.1), positions +-0.4; pin 1 bottom-left by the user's dot and the
  wiring (U6.2 SDA -> R10 + a via, U6.6 SCL -> R11 + a via, U6.1 in the ground pour, U6.8 on separate copper, 3-5
  unconnected); no centre pad on the photo, none drawn: ok.
- U4: pins 26.1-26.5 x 10.7-11.2, centres within 0.2: ok; pin 1 bottom-left (user's dot); pin 6 (GND) into the
  thermal-pad pour, pin 1 (SW) beside L8.1, pin 3 (FB) toward R24 / R19; EP: finding 4.
- L3: numbering right (pin 1 = VBUS top-right), pretty sure: GND pins L3.5 / L3.8 -> vias at (984, 262) / (1023, 168),
  both joining the In1 ground plane (the second also in U6.1's ground pour); L3.4 = ID (to U2.F1), the L3.7 row = D-
  (from E2); bars 7.1-7.6 x 23.9-24.9 (drawn 7.4 x 24.6); corner tabs visible (small, rounded, +-1).
- J1: rounded-end lands 26.1 x 18.8-19.2 (drawn 26.19 x 18.7), positions +-0.3, pitch 50.2 x 50; pin 1 top-left (a
  printed silk dot on B.Mask at (935, 389) + the user's dot); odd top / even bottom row = the usual 2-row convention
  (not checkable: J1 is not in the parts list).
- C18: lands drawn; the footprint carries `dnp` in out/C/C.kicad_pcb: ok.

Also right: L1, L4, L8 (every free edge within 0.3), TP7 (d 19.6), TP8 (d 18.5-19.5), R3 (lands 12.0-12.15 x 7.6-8.0,
pitch 16.0, pairs across rows). Land corners ~1.5-2 mil etch rounding: rectangles fine. Nothing missing or extra.

PNGs (`work\C\views\r3e\`): C26 c26_z16.png, c26_2_z16.png; C24 c24_ov.png; U4 u4_ep_top.png, u4_bare.png,
u4_mask.png, u4.png; L3 l3_ov.png, l3_bare.png, l3_ctx.png, l3_In1.Cu.png, l3_1z.png, l3_4trace.png, f1_trace.png; U2
x1_u2.png, usb_u2.png, a5_b.png, u2q1_b.png, u2q1_in1.png, u2q2_b.png, u2q2_in1.png, u2_silk.png; U6 u6.png, u6z.png;
J1 j1.png, j1_mask_l.png; 0402s r10r11_ov.png, c18.png, c10c6.png, r24r19c23.png, c1.png, c19.png.

Agent usage: ~414k tokens, 175 tool calls, ~36 min.
