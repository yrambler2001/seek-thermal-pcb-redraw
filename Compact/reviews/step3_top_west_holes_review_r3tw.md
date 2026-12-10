# Board B step 3: review r3tw (top west + the left-end holes H4-H13, 2026-11-30)

Opus; ~238k tokens, 107 tool calls. The reviewer's final report, saved by the orchestrator. Parts U3, FID1, TH1, TH2,
R27, H4-H13: **nothing wrong**; one doubtful point (the NPTH drill size), two remarks. PNGs / scripts
`work\B\views\r3tw\`. (A stray file `dark` made by an unquoted `>` in the project root, holding only its own output,
was deleted by the agent at once.)

| # | Sev | Place | Measured | Drawn | Suggestion |
|---|---|---|---|---|---|
| 1 | doubtful | NPTH drill H6-H13 | **In3** (cleanest fits) bore 28.6-29.5, mean 29.06; In2 29.2-31.0, mean 29.9; F.Cu bore edge noisy (H13 28.0-28.4 vertically, ~30.6-31.4 horizontally; by eye the faint F.Cu bore edge matches 31) | d 31.0 | an NPTH has no plating, so the inner-layer bore is the drilled size (~29.1-29.9) -> 0.75 mm = 29.5; 31.0 (0.787 mm) is not round metric; with the outer-face reading (as H1-H5) 0.8 mm = 31.5 is the metric neighbour. Low impact: orchestrator's choice (h13_F_z10, h13_In3_z10, h78_In3.Cu) |
| 2 | ok | TH1 F.Cu ring (515.5, 47.6) | 62.07 x 53.74 (edges along rays); ellipse 62.19 x 53.88 at (515.50, 47.67) rms 0.22; on the 45-deg diagonals the photo edge 0.87 inside the drawn oval (a rounded slot shape, rms 0.39) | oval 61.94 x 53.60 | size / centre right; optional custom ellipse polygon on F.Cu (zoom-only, th1_F_z8) |
| 3 | ok | TH1 B.Cu ring | 58.9 x 52.9 (y 22.1-75.5; B.Cu +1.2 in y unregistered); diagonals fit an oval | oval 58.84 x 52.70 | the face sizes differ for real (H4 / TH2 rings differ only ~0.3) |
| 4 | ok | TH2's In3 pad | not in the current readback (KiCad drops an unconnected inner pad while it has no net, as C's H1) | F.Cu, In3, B.Cu | re-check once the net / zone joins (steps 4-6) |

R27 ("237k"): pitch 39.35 / 39.42; lands 17.78 / 17.94 x 17.81, 17.09 / 18.57 x 16.71-17.48; centre y 430.95-431.4
(drawn 39.37, 17.7, 431.15): fits the board-wide type; both lands inside routing / zone copper; soldered (paste right).
Name R27 a new number (C's 237k is R24 on the bottom, which B also has): fine as provisional.

Specific spots:
- **U3**: exactly 18 fingers (none above 220.6 / below 374.0); pitch fit 9.022 mil (0.2292 mm) rms 0.097 (drawn 9.0247
  rms 0.098, residuals -0.23..+0.17; 0.23 mm rms 0.198, ends +-0.45 off: keep 0.229 mm; if 4a finds y ~0.3 % short the
  true pitch moves toward 0.23 mm, +-0.25 at the ends: noise); width 4.03 (3.5-4.5; drawn 4.08); length 11.1-11.8 on the
  free fingers 4, 5, 6, 18 (drawn 11.45); left ends 296.55-297.07 (296.81); centre x 302.48-302.50 (302.54); no paste
  right (wire-bonded gold fingers); numbering 1-18 top to bottom = C's convention (nothing on B marks pin 1: moderately
  sure); fingers 13 / 15 join the die copper across the slot (GND bond fingers; tracks, step 5).
- **The large copper under U3's die is pour, not a land**: continuous with the pour round H1 (no gap); one large top
  mask opening (x ~67-312, y ~140-420) with glue residue; a glued die on the intact photo: no land drawn = right. The
  four L-shaped voids at the die corners (x ~122-139 / 268-287, y 200-215 / 370-395): zones step.
- TH1: In1 / In4 clearance rings, In2 / In3 hole wall only: pads F / B only (right); hole F 42.4 / B 40.4 (drawn
  41.3); the F hole (-1.66, +0.2) from the ring (fab offset).
- TH2: ring F d 60.08 at (476.18, 361.82), B 59.75 (drawn 60.03 at (475.88, 361.86)); In3 pad d ~60 joined to In3 copper
  at its top right; In2 hole wall only (d ~38.5); In1 / In4 clearance rings d ~59.6: an In3 pad only among the inner
  layers is right; hole F 41.5 / B 40.8 / In3 39.9 (drawn 41.3).
- H4 / H5: rings F 53.24 / 52.86, B 52.96 / 52.67 (drawn 52.64); centres F (52.47, 194.10) / (51.94, 370.84) (drawn
  (52.38, 194.04) / (51.83, 370.82)); holes F 40.99 / 41.02, B 39.65 / 39.89 (drawn 40.1); F holes (-1.7, +1.45) from
  the rings; no inner pads, isolated: no net (right).
- H6-H13: F.Cu clearance circles (full: H6 d 46.16, H13 46.00; arcs with fixed d 46.1): centre - drawn H6 -0.12 / +0.07,
  H10 +0.04 / -0.04, H11 +0.11 / -0.03, H12 +0.11 / -0.03, H13 +0.08 / -0.02, H9 (18-point arc) +0.41 / +0.23; H7 / H8
  (no copper near) from the In3 hole + the In3 offset of the others (-1.27, -0.11): H7 (31.16, 252.84) vs drawn (30.9,
  252.92), H8 (30.78, 317.7) vs (30.4, 318.07): within 0.4. Clearance ~d 46.1 on F.Cu (step 6).
- FID1: F.Cu circle on the free lower three-quarters (279.19, 35.36) d 27.73 rms 0.2 (drawn (279.23, 35.22) d 27.44);
  the F.Mask photo shows it fully round up to y ~21.5; no paste right.
Checked right: every land of U3 (18), TH1, TH2, R27, FID1, H4-H13; paste; nothing missing / extra (the rest = vias,
pour, mask features); the only note label "237k" on R27.
