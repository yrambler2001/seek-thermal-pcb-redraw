# Board C step 3: top-side review -- independent reviewer r3t (2026-11-27)

Saved by the orchestrator (the agent returns text). Photos + drawing only. Measured on F.Cu (bottom-face lands on
B.Cu) with `measure.py` cut / edgeline / circle / level and batch scripts in `work\C\views\r3t\` (`sides.py`,
`landin.py`, `rays.py`, `u3cuts.py`: measure.py profiles at chosen points); datasheet pages rendered there (pypdfium2).
No misplaced part and no wrong pin 1.

## Findings

| # | Severity | Place | Measured | Drawn | Suggestion |
|---|---|---|---|---|---|
| 1 | wrong | U1.5 - U1.2, (1212.3, 361.3) F.Cu | no gap: solid copper joins the centre diamond to U1.2 (dark cuts at 45 deg across the drawn gap find only 0.2-0.4 specks) | 4.85 gap (a DRC item) | per LP5907 the centre pad and pin 2 are both GND: join them in the netlist / zones step, or merge in the footprint |
| 2 | wrong (small) | U1 gaps diamond - U1.4 / U1.3 / U1.1 | 5.64 / 5.15 / 5.26 (dark cuts at 45 / 135 deg, 3 offsets each); diamond edges UL x+y 1539.29 (drawn 1538.45), UR x-y 869.56 (869.49), LL x-y 838.24 (837.81) | 4.85 each | side 22.2 centred (1204.44, 350.54) fits all three (drawn 22.4 at (1203.97, 350.32)); land chamfers: U1.4 x+y 1531.2, U1.3 x-y 877.0, U1.1 x-y 830.45 -> gaps 5.3-5.7 (U1 DRC items gone) |
| 3 | doubtful | U1 corner lands' outer ends | no edge: U1.4 / U1.3 merge into one bridge up to y ~312 (EN tied to IN); U1.1 / U1.2 run on as ~12-wide necks into vias at (1190.6, 383) / (1215.4, 383); one big mask opening round U1 (x ~1184-1225, y ~312-381) | length 16.2, ends 324.45 / 376.19 | the outer end is a free choice; inner ends match (340.4-340.5, 360.0-360.2); widths 12.85 (left) / 11.6 (right) vs 12.0; outer span 38.05 vs 38.06 |
| 4 | doubtful (user's call) | U3 land pitch | steps exactly 0.24 mm rounded to whole mils: 10,9,10,9,10,9,10,9,9,10,9,10,9,10,9,10,9,9,10,9,10,9 (short 8.67-8.97, long 9.8-10.3) | each land at its measured centre, all within 0.10 of the reviewer's | optional: y = 202 + n, n = 0,10,19,29,38,48,57,67,76,85,95,104,114,123,133,142,152,161,170,180,189,199,208 (largest change 0.59 at U3.23; the 9-mil gaps become 5.1, clearing DRC). Caveat: the measured row is 207.33 long, not 208: a -0.33 % local photo scale in y (near the frame's x/y 0.997) or a true pitch ~0.2393 mm |
| 5 | ok | U3 land gaps (DRC 4.76-4.98) | the photo shows 4.4-5.0 at the 9-mil pairs (vertical profiles at x 313 / 316) | 4.76-4.98 | the drawing matches the photo; only #4 would change it |
| 6 | minor | U3 lands | free ends look rounded (pill-like), only when zoomed | square 12.40 x 3.90 | optional fully rounded ends; size fine (length 12.2-12.5, width 3.5-4.2, mean ~3.95) |
| 7 | decision | the large copper under U3 | part of the top POUR, not a land: continuous with the surrounding pour (only a 0.33-mil scratch / mask line at its boundary); one large mask opening exposes it (left x ~59, top y ~162-175, bottom ~448); etched L-shaped corner marks at (95-110, 183-200) / (95-110, 405-422) + the bare strip at x 300-307 frame a 5.1 x 5.9 mm body (the 6 x 5 mm sensor); pins 1, 18, 20 join it | nothing drawn | a GND zone + a mask-opening graphic; the corner marks for U3's body outline; whether the sensor is soldered to it cannot be told |

## U3 checks

Exactly 23 lands (vertical profiles: 23 plateaus between y 196 and 414, nothing beyond). Numbering 1..23 from the top
CONFIRMED by the wiring: U3.1 has a ~7-wide neck into the big area (GND, pin 1); U3.18 and U3.20 join it on the left
(cuts y 362.9 / 381.6) (GND, pins 18 / 20); U3.19 (VCC) does not; U3.3 / 22 / 23 isolated = UNK 3 / 22 / 23; numbering
from the bottom would leave pins 1 / 2 (GND / VCC) isolated: impossible. Land x extent 306.94-319.71, centre 313.33
(drawn 307.15-319.55 at 313.35).

## Other parts: checked and right

- U1 pin 1 bottom-left (U1.1): the red dot ~(1177, 382); the datasheet's DQN bottom view mirrored to top view runs
  counter-clockwise as drawn; wiring: the land joined to the centre pad = GND (pin 2), the bridged pair = IN / EN (4 / 3).
- J2: contact centres 905.02 / 925.03 / 945.01 / 963.93 / 983.88 (20 / 20 / 19 / 20 = 0.5 mm rounded to mils; drawn
  within 0.07); contacts 11.0-11.7 x ~36.4 (ends 184.25-184.45 / ~220.7; drawn 11.53 x 36.47; shorter than the
  datasheet's 0.3 x 1.4 mm: the photo governs); tabs 19.5-19.65 x 39.4-39.5 at (876.0, 248.8) / (1013.2, 248.8)
  (drawn 19.7 x 39.3; datasheet 0.52 x 1.0 mm; outer span 157 = the datasheet's C 4.0 mm); pin 1 = the left contact
  (red dot + silk dot at (880, 192); the datasheet's component-side view).
- U5: lands 16.0-16.45 x 32.15-32.55 (drawn 16.15 x 32.4), centres within 0.25, rows at y 217.9 / 434.4 (5.5 mm);
  x pitch exactly 50.0 from 646.71 (residuals <= 0.11; drawn columns <= -0.21 off); NO exposed pad on the original
  (masked between the rows, vias / traces under it; the datasheet lets it float); pin 1 bottom-left (red + silk dot
  ~(623, 433)), counter-clockwise; U5.4 (GND) runs into the pour.
- TH1 / TH2: F.Cu rings d 61.6 at (508.59, 55.43) and d ~60.6-61.1 at TH2; drills 40.6-42.1 (drawn 41.3), ~0.7 left of
  the ring (as H1-H5); B.Cu rings d 60.5-60.6. TH1 inner layers barrel only in clearance rings (In1 / In4 d ~56, In2 /
  In3 d ~70; the light ring d ~43 = drill wall): drawn F / B only, right. TH2: In2 pad d ~61.9 joined to copper lower
  left; In1 / In3 / In4 barrel only: the In2 variant right (In2 centre 0.9 off in y: In2 unregistered). TH2's F.Cu ring
  bulges to r 32.6 on its left (neck / teardrop: zones step).
- FID1-FID6: every position has a round land on both faces with a mask opening: d F 28.41 / 28.17 / 28.30, B 28.31 /
  28.66 / 28.21 (drawn 28.34); centres within 0.03 (inward-ray circle fits).
- Missing / extra: none over the whole top side (F.Mask + F.Cu scanned).

## 0402 table (pitch centre to centre or from like edges on trace-free edges; edgeline +-5 + inward profiles)

| Part | Rot | Type | Pitch | Land x x y | Centre vs drawn |
|---|---|---|---|---|---|
| C7 | 0 | P39 | 39.13 (L-L 39.36, R-R 38.90) | 18.0-18.45 x 19.0-19.35 | <= 0.2 |
| C12 | 0 | P39 | 39.11 (R-R 38.86) | 18.6-19.0 x 18.9-19.4 | <= 0.25 |
| C13 | 0 | P39 | 39.03 (L-L 39.18) | 18.7-19.0 x 19.4-19.7 | <= 0.3 |
| C25 | 0 | P39 | 39.03 (R-R) | 18.9 x 18.7-19.0 | <= 0.15 |
| R25 | 0 | P39 | 39.19 (R-R; inner gap 20.44) | 18.75 x 19.2-19.4 | <= 0.15 |
| R26 | 0 | P39 | 38.97 (L-L 39.38, R-R 38.57) | 18.4 x 18.9-19.4 | y 73.2-73.3 vs 73.5 |
| C22 | -90 | P39 | 38.83 (T-T 38.67, B-B 38.98) | 18.1-18.4 x 18.6-18.9 | C22.1 y 139.2 vs 138.92 |
| C27 | -90 | P39 | 39.12 (T-T 39.24, B-B 39.01) | 18.1 x 19.2-19.4 | <= 0.1 |
| R22 | -90 | P39 | 39.12 (T-T; B-B ~39.5, trace) | 19.0 x 19.0-19.4 | <= 0.2 |
| L6 | 0 | P40 | 40.06 (L-L 39.92, R-R 40.2) | 19.0-19.4 x 19.9 | <= 0.1 |
| L7 | 0 | P40 | 39.84 (L-L 39.71, R-R 39.97) | 19.0 x 19.5-19.7 | <= 0.2 |
| C14 | -90 | P40 | 40.0 (T-T 39.99) | 18.2-18.6 x 18.85-19.1 | <= 0.15 |
| L27 | -90 | P40 | 39.96 (T-T 40.01, B-B 39.9) | 18.5 x 19.3-19.4 | <= 0.1 |

Two pitch groups as drawn: P39 (38.8-39.2) C7 C12 C13 C22 C25 C27 R22 R25 R26; P40 (39.8-40.1) L6 L7 L27 C14. Land
sizes indistinguishable between the groups: every 0402 land reads ~0.7 smaller in x than in y whatever its rotation
while the round fiducials read equal: an edge effect; overall mean ~18.9 (both drawn types fit). Corners slightly
rounded; square fine.

PNGs (`work\C\views\r3t\`): U1 u1_lr.png (#1), u1_cu.png, u1_cu_bare.png, u1_wide.png, u1_mask_wide.png, u1_notes.png
(#2-3); U3 u3_top.png, u3_bot.png, u3_gnd.png, u3_1_bare.png, u3_topend.png, u3_botend.png (#4-6, numbering),
u3_all.png, u3_cu_bare.png, u3_mask.png, u3_bigedge.png (#7); J2 j2_cu.png, j2_mask.png, j2_p1.png; U5 u5_cu.png,
u5_mask.png; holes / fiducials th1_all.png, th1_in23.png, th2_all.png, th2_in2_bare.png, fid_all.png; 0402s
r_col800.png, r_c25r25.png, r_c27r22.png, r_r22.png, r_c22.png, r_l27c14.png, r_c7.png, r_c27.png; datasheet pages
ds_lp_p3.png, ds_lp_p49.png, ds_lp_p50.png, ds_j2_p2.png, ds_j2_p5.png, ds_w25_p6.png, ds_w25_p69.png.

Agent usage: ~365k tokens, 134 tool calls, ~25 min.
