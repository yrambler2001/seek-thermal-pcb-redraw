# Board C step 5 batch 3: B.Cu far west drafter ba -- report (2026-11-27)

Saved by the orchestrator (the agent returns text). Opus, wave 1. File `C/decisions/tracks/B.Cu/far_west.yaml`,
41 entries (TBA001-TBA041): 18 trace groups joined; the big west GND pour (westg01 + eastg29) left for the zones step
except its plain traces. Crops `work\C\views\ba\`.

**Drawn** (raw widths)
- westg02 (+2V8): VW019 -> C2.2 wide `w 9` (8.85-9.13). The C2.2 -> R2.1 link (7.2-8.25) and the straight strip
  R2.4-R2.1 at x 147.4 (7.30-7.56, constant, parallel edges) at their own width `w 7.4`.
- Thin `w 3` (2.3-3.4): westg03 R2.6 -> C5.2, C5.2 -> C17.2 -> a junction on TP4.1 -> TP3.1, TP4.1 -> VW010;
  westg04 R2.7 -> C16.2 -> C4.2 -> TP2.1 -> VW021; westg05 the R2.8 -> TP1.1 trunk with its branch into C3.1,
  C3.1 -> C15.1, TP1.1 -> VW026; westg06 TP5.1 -> VW005; westg07-14 the L5 / L2 left links (the four very short
  via-land links VW003, VW008, VW012, VW017 narrowest 4.96-5.75: thin); westg26-28, 30, 31 R5.1 -> VW023,
  R5.2 -> VW024, VW022 -> R4.1, R1.2 -> VW027, VW020 -> TP9.1.
- westg01 / eastg29 (GND), plain traces only: VW014 -> C2.1 `w 9`; the land-land links C5.1-C17.1, C16.1-C4.1,
  C3.2-C15.2 `w 9`; the run round the CAM_VCC2 area C17.1 -> VW009 and C4.1 -> VW009 `w 9`; C15.2 -> VW025 `w 9`;
  N5 (VW025 -> R1.1) `w 3`; the via-land links VCW033 -> C26.1 and VCW035 -> C24.1 `w 9` (narrowest 13 raw);
  C19.2 -> VCE034 `w 3`. The 9-mil bands count as tracks: the pour keeps a dark slot between itself and them, and each
  ends in a land or via (like VW014 -> C2.1).

**Left for the zones step** (westg01 + eastg29)
- The pour areas and every spoke / neck from a land or via into the pour: VW014 N / S / W; C2.1 S; C5.1 N / W / S;
  C17.1, C16.1, C4.1's necks; VW009's N neck (340, 176) and the narrow gap (350, 171); C3.2 / C15.2's N necks;
  R1.1's bottom neck and right-side join; VCW033's bottom; C26.1's bottom neck and the tongue at x 624-629; C24.1's E
  neck to the strip at x 733-740; VCE031's spokes; C19.2's top and left joins; VCE034's S spoke.
- Pour bars and fingers: the bar at x 467.6 between the L5 / L2 columns (8.4-9.0 wide, square end at y 115.5, merges
  into the area at y 290); the bar at y 202.6 (13 wide); the finger at x ~392 between R4 and R1 (7 -> 5 wide).
- The pour band at y ~366-371 above C3.2 / C15.2; the N4 edge strip and the bottom strip E to x 740.

**Unsure**
- (128-148, 254-308) TBA002 / TBA003: the +2V8 link and strip at their own width 7.4 (design 7.1-7.5), neither class;
  could be read as an area.
- (885.5, 414) TBA041: C19.2 -> VCE034 narrowest 6.84 raw (6.74 design), just over the thin limit; it matches
  VCE031's spokes (6.7-7.3): may be VCE034's N spoke (zones step).
- (352.7, 189.4) TBA035's end at VW009: the diagonal passes 8.6 from VW009's centre; a horizontal stub on VW009's y.
- (389, 137) TBA018: the diagonal passes 3.3 from VW002's centre; a 4.7 horizontal stub inside the ring.
- (367.6, 436.1) N5's end: enters R1.1's left side 6.2 from its centre.
- (467.6, 115-290): the bar kept as pour could be read as a wide dead-end trace.

**Checks**
- `draw.py C --work ba --drc`: no PROBLEM line, no off-45 note for the file, readback 0; no clearance error involving
  these tracks (B.Cu: the USB0 pair, mid_east's, and the known via VIN vs C23.2; the known F.Cu items; H5's edge).
- `trackcheck.py C B.Cu --groups` (19): 18 joined, 1 open (westg01 + eastg29, the pour), 0 EXTRA JOIN, 0 loose.
- Every trace looked at over the photo with the overlay.

Agent usage: ~378k tokens, 193 tool calls, ~30 min.
