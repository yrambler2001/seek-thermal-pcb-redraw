# Board C step 5 batch 3: B.Cu mid west drafter bb -- report (2026-11-27)

Saved by the orchestrator (the agent returns text). Opus, wave 2. File `C/decisions/tracks/B.Cu/mid_west.yaml`,
23 entries (TBB001-TBB023) for all 17 owned groups, all joined; no pour, island or area in them. Private build
readback 0. Crops `work\C\views\bb\` (`chk_*.png`).

**Drawn** (raw widths; all thin `w 3` except one wide dogbone)
- westg15 SHUTTER_B, 3 entries: the C11.1-R9.1 link (2.42-3.01); R9.1 -> TH1's W side (2.50-2.91); TH1's E side ->
  U2.D9 (2.48-3.02), down x 598.6 between the B / C balls.
- westg16 SHUTTER_A, 2 entries: the C11.2-VW001 neck (narrowest 3.63: thin); VW001 -> U2.D8 (2.50-3.16), along
  y 169 between the D and E rows.
- westg17 R9.2 -> U2.D10 (2.52-3.12). westg18 L5.5 -> U2.G9 (2.48-3.17). westg19 the L5.6-VW004 short link
  (narrowest 3.75). westg20 L5.7-VW007 (2.65-2.82). westg21 L5.8 -> U2.G10 (2.56-3.34). westg22 L2.5 -> U2.H9
  (2.40-3.39). westg23 L2.6-VW013 (2.65-2.96). westg24 L2.7-VW016 (all flare, narrowest 5.74 raw = 5.64 design: thin).
  westg25 L2.8-VW018 (2.60-3.06).
- westg29 + eastg24 CLK0, one run R4.2 -> U2.K3 (2.24-2.98).
- westg32 TH2 -> R8.2 (2.46-2.98). westg33 R8.1 -> U2.H10 (2.32-3.03).
- westg34 the U2.C10-VCW005 dogbone (narrowest 4.28). westg35 the U2.F10-VCW018 dogbone (narrowest 9.26 raw =
  9.16 design: wide `w 9`).
- westg36 CAM_RW, 4 entries: dogbones K10-VCW029 (5.04), J9-VCW023 (4.41), VCW023-H8 (4.63); the thin K10 -> J9
  trace (2.35-2.89).

**Unsure**
- Three diagonals drawn off 45 (both edges straight at that angle, fit error <= 0.1): TBB003 TH1 -> D9 at (550-570,
  55-74) 42.7 degrees; TBB007's second diagonal at (545-578, 169-200) 43.7 (the most marginal: an exact 45 would sit
  ~+-0.5 off the photo at its ends); TBB015's NE diagonal at (533-566, 409-377) 43.5. The dogbones ball centre -> via
  centre, 0.7-2.5 degrees off 45, as wave 1's. draw.py's off-45 notes only for these 8 segments.
- TH1 / TH2 ends: inside the copper ring, 25-27 from the centre (not across the 41-mil hole). On TH1's W side the
  axis passes 29.6 from the centre (along the ring edge), joined by a short 45 stub; TH2 -> R8.2 meets TH2's ring to
  one side, 18.7 below its centre.
- westg21 / westg22 parallel verticals at x 552.5 / 544.6, y 228-237: photo gap ~4.65-5.37 design; centrelines moved
  +0.03 / -0.07 to keep the drawn gap at 5.05.
- Ends on the measured axis, not the ball centre: D10 (TBB006, axis 0.37 from the centre); H10 (TBB017, 0.75 from the
  drawn centre, pointing at the photo's ball centre (583.50, 278.35)); the K10 -> J9 trace (TBB021, 0.49 from both
  balls). U2.G10 named, its last run moved 0.3 onto the ball's y.
- Tight spots, drawn faithfully: the trace at x 598.6 to U2.B10 / C10 drawn 5.87 (brief's photo 5.94); the trace at
  x 552.55 to VCW018's ring drawn 5.43 (brief's photo 4.84 raw).

**Checks**
- `draw.py C --work bb --drc`: no PROBLEM line; of 55 clearance errors none involves these tracks (the known F.Cu /
  B.Cu USB pairs, CAM_DATA3 / 4, via P2_2 vs U5.6, via VIN vs C23.2, another area's BUCK_SW vs U4.7); H5's edge;
  3 dangling tracks (the F.Cu U3 bridges, In3's T3017).
- `trackcheck.py C B.Cu --groups` (17): 17 joined, 0 open, 0 EXTRA JOIN, 0 loose.

Agent usage: ~326k tokens, 140 tool calls, ~22 min.
