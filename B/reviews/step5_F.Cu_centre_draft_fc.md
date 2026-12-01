# Board B step 5: F.Cu centre drafter fc (2026-12-01)

Opus; ~292k tokens, 114 tool calls. The drafter's final report, saved by the orchestrator. File
`B/decisions/tracks/F.Cu/centre.yaml`, 23 entries TFC001-TFC023; crops `work\B\views\fc\`.

No PROBLEM line; no clearance error involving these tracks; one deliberate DRC item (a 0.08 mm leg in g11b, below).
trackcheck: 14 groups joined, 0 extra joins, 0 loose; g10 open and g02 / g03 not drawn (pour / area).

Drawn (raw; thin w 4.33, mid 7.48, wide 9.84):
- g04: one wide track C25.2 -> VCW003 -> R25.1, horizontal through the via centre: the band judged plain very short
  links, not an area (11.7-12.2 tall at its narrowest; as board C's TFC003).
- g05: R25.2 -> C12.1 (3.7-4.4, thin); R25.2 -> x 747.56 -> VCE003 (4.2-4.6, thin).
- g06: VCE002 -> R26.1 link (narrowest 4.8, thin); necks R26.1-L7.1 (narrowest 3.97) and L7.1-C13.1 (3.86), thin.
- g07: C12.2-R26.2 neck (3.8-4.6); R26.2 -> 45-deg step -> down into VCE004 (4.1-4.9); thin.
- g08: L7.2 -> VCE006 diagonal (4.2-4.9, thin).
- g09: C13.2-L6.2 neck (narrowest 4.28); L6.2 -> y 170.6 -> 45 deg -> VCE007 (3.9-4.9); thin.
- g10: C22.2-VCW022 whole-length flare link (narrowest 6.30, thin); the L6.1 trace (3.8-4.7, thin), ending 3 mil inside
  the merged region.
- g11: the VCW009-C22.1 neck only (4.3-4.8, thin).
- g11b: VCW010 -> U5.7 in three entries (the x 654 leg its own width, below); the rest thin (4.0-4.6).
- g12: VCW006 -> U5.6, six segments (4.2-4.9, thin).
- g13: U5.5 -> x 804 -> 45-deg stub into VCE017 (3.8-4.7, thin).
- g14 / g15 / g16: U5.1-VCW032, U5.2-VCW033, U5.3-VCE033 links (narrowest 8.34 / 7.88 / 8.24, mid).
- g30: R1.2 -> 45-deg step -> y 441.4 -> long 45-deg diagonal -> VCW028 (3.7-5.0, thin).

Left for the zones step: g02 (the pour x 405-590 round TH1 and the VW004-VW010 comb, the band y ~281-306 with VCW026,
the empty pour below U5.6 / U5.5; no plain trace in it); g03 (the island x 585-745, y 22-58: VCW002 by spokes W / E /
S, C25.1 in it; band 9-14, finger x 732.5 5.6-6.1: no plain C25.1-VCW002 link); g10's merged region (628-662,
182-215: VCW022's ring, U5.8's top-left corner, a void at (640-645, 199-209)); g11's area left of C22.1 (605-619,
106-150, joined to the land by a 5.8-7.1 link at y 131.6) and its finger x 607.1 (y 150-225) ending in a 6.9-wide blob
at the dead end (621, 246).

Unsure:
- g11b's x 654 leg (653.9, 113-145) reads clearly narrower (raw 3.0-3.8, mean 3.37 = 3.17 design): drawn at its own
  width 3.15 (0.08 mm), below the board's min track 3.9 (one track_width DRC item); alternatives 3.54 / 3.94 / thin.
  **Orchestrator: own width accepted (DRAFTING.md "own width"); board.yaml min_track lowered to 3.1.**
- g11's finger x 607.1 (y 150-225) reads a constant 4.5-4.7, like a dead-end trace; left as area per the brief.
  **Orchestrator: a plain dead-end trace of constant width is a track (the template's rule; the user's rule "tracks,
  not hand-drawn copper"): to be added as a thin track after the review (the reviewer rc measures it).**
- g10's run at y ~177: the bottom edge bulges ~0.7 west of x 713 (177.8 vs 177.2): drawn straight at 177.4.
- g30's long diagonal drifts x+y 1028.2 (bottom) -> 1029.1 (top) (~0.4 deg, no visible bend): kept 45 deg on the mean
  1028.77.
- g06's VCE002 -> R26.1 link: its axis (y 66.8) passes 0.8 from VCE002's centre: kept on the axis.

DRC: besides the track_width item, a dangling-track warning at TFC013's end inside the g10 area (expected); the other
errors are U3's land gaps, the USB pair, inner-layer items and one via pair. trackcheck: g10 open in 3 pieces (U5.8
joins only through the area).
