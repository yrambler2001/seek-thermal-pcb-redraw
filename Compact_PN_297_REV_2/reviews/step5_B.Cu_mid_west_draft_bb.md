# Board B step 5: B.Cu mid-west drafter bb (2026-12-01, wave 2)

Opus; ~278k tokens, 113 tool calls. The drafter's final report, saved by the orchestrator. File
`B/decisions/tracks/B.Cu/mid_west.yaml`, 20 entries TBB001-TBB020; crops `work\B\views\bb\chk1-10.png`.

All 17 groups drawn as plain traces; none of them has pour / island / area copper (nothing left for step 6).

Drawn (raw; design = raw + 0.2):
- westg18 (SHUTTER_B): TBB001 TH1's ring -> R9.1 neck (narrowest 6.40: thin); TBB002 link R9.1 -> C11.1 (narrowest
  4.31, thin); TBB003 C11.1 -> U2.D9 (4.0-4.6, thin: S, E, SE, down x 515.65, E y 184.65, up x 574.69, E y 161.48, NE
  into D9).
- westg19 (P2_5): TBB004 R9.2 -> U2.D10, 4.1-4.6, thin.
- westg20 (SHUTTER_A): TBB005 link C11.2 -> VCW013 (narrowest 7.15: thin); TBB006 VCW013 along y 130.1, SE into U2.D8,
  4.1-4.4, thin.
- westg21 (VDD): TBB007 link C27.2 -> VCW017 (narrowest 9.36): wide 9.84.
- westg22 (VDD): TBB008 VCW021 -> U2.F10, wide; the bent band drawn flat / 45 / flat, narrowest 9.72 across the 45 part.
- westg23 + eastg14 (USB0_RREF): TBB009 R22.2 -> U2.F3, 3.9-4.4, thin; jogs y 219.37 -> 224.58, between U2's rows F / G.
- westg17 (VIN): TBB010 link L27.2 -> VW019 (narrowest 9.29): wide.
- westg14 (SHUTTER_A): TBB011 TH2's ring -> R8.2, a plain 3.9-4.0 trace: thin.
- westg15 (P1_17): TBB012 R8.1 -> U2.H10, 3.8-4.4, thin.
- westg13 + eastg28 (CAM_DATA0): TBB013 VW026 -> U2.K2, 3.8-4.6, thin: along y 403.37, NE, along y 369.65, NE.
- Dogbones (ball centre -> via centre): thin A10-VCW001 (6.28), B10-VCW004 (6.13), C10-VCW008 (6.27), B8-VCW010 (5.53);
  wide C8-VCW009 (9.28), G8-VCW024 (9.25). westg27 is a trace, not a dogbone: TBB020 VCW005 along y 67.18, NE into
  U2.A8, 3.9-4.3, thin.
- Neck-down at U2: none of these escapes reads 3.2-3.7 next to its ball: thin all along.

Unsure:
- C11.2 - VCW013 (547.5, 131.5): 7.15 raw = 7.35 design, on the thin / mid edge; drawn thin like the neighbouring
  all-flare links (wave 1's C19.2-VCE035 at the same reading, C28.1-VW007); mid 7.48 would also fit.
- TH1 -> R9.1 neck axis x 496.3, 0.7 off R9.1's centre: kept on its axis, ends inside R9.1.
- VCW021 -> F10: the bent band approximated flat / 45 / flat; the survey's 11.0-11.5 were across the c-c line; across
  the 45 segment 9.7-10.5.
- Axes off the ball centres (kept on the measured axis, a short 45 stub inside the ball): D10 3.16, H10 0.85, D9 0.56,
  K2 0.54.
- Slow drifts along long runs: y 369.46 -> 369.85 on the VW026 run (x 580-800), 224.35 -> 224.7 on the R22.2 run: the
  mean drawn (maybe photo registration).
- Tight spots of the original: at (622.2, 224.6) the photo gaps to the F9 / G9 balls 5.42 / 4.73, drawn 5.6 / 6.2 (the
  photo's G9 copper reaches ~1.6 above the drawn ball; G9 not this drafter's); westg18 - westg19 traces at (514.5,
  152.5): 5.58 photo, 5.75 drawn.

Checks: `draw.py B --work bb --drc`: no PROBLEM line, readback 0; ten off-45 notes, all the meant c-c dogbones / links;
no clearance error or short with these tracks (left: the USB0 pair, the inner layers, U3's fingers); unconnected GND
items (G8's dogbone among them) wait for the zones. trackcheck (owned groups): 17 joined, 0 open, 0 extra, 0 loose;
whole layer 0 extra, 0 loose. Overlay checked along every trace.
