# Step 4b third reader n3a: spot checks on S206_full, S304_full, S304_full_27, S206_half (2026-12-02)

Brief: the orchestrator's `S_n3_common.md` + `S_n3a.md` (scratchpad). Report as given by the agent (saved by the
orchestrator). Answers per board in `<BOARD>\netlist\team3\spots_n3a.yaml`; crops in `work\<BOARD>\views\n3a\`. All five
answers high certainty; nothing undecided.

- **S1 (S206_full, B.Cu, V014 at (211.3, 254.9)): joined.** A solid neck from the large component-side pour on the west
  into V014's ring, y ~252.9-257.3, 4.4 mil at its narrowest (x 201); no edge along y 254-255 from x 188 to 207; north,
  east, south of the ring bare clearance; the same neck on B.Mask. Crops `s1_z16_none.png`, `s1_z16_ov.png`,
  `s1_bmask_none.png`.
- **S2 (S304_full, F.Cu, V049): joined by solid copper** (not spokes, not a closed ring): one short wide neck from the
  pour edge (x ~150) to the ring (x ~158), y ~400.5-408.5, 6.5-7.6 mil on the green channel, no edge along five lines
  through it; the bright copper-edge line runs along the neck's top and bottom and does not cross it; the neck has the
  pour's colour (green ~92 vs ~90 pour, ~70 clearance). Crops `s2_z15_none.png`, `s2_z15_ov.png`, `s2_ctx_none.png`.
- **S3 (S304_full_27, B.Cu): one piece, not joined to the ground pour.** C5.1 joins the band holding V002 and V003 by a
  7.2-7.3 mil neck under C5.1's bottom edge; V002 / V003 solid in the band (14.7-17.4 wide); the band joins C4.1's west
  side by a 7.0-8.2 neck; the piece closed all round by laminate (6.4-7.7 to V004, V005, V009; 6.7 to C5.2; > 12.9 at the
  band's west end; laminate on C5.1's and C4.1's other sides). Crops `s3_piece_none.png`, `s3_piece_ov.png`,
  `s3_a_none.png`, `s3_b_ov.png`, `s3_c_ov.png`, `s3_e_ov.png`.
- **S4 (S206_half, F.Cu, V004 at (617.1, 57.9)): joined by one spoke from the top** (cream = copper, dark olive =
  clearance on this photo; V001's relief nearby confirms): 6.5-7.2 wide over x ~613.8-620.3 from the ring (y ~49.5) to the
  pour (y ~40), no edge along it; west, east, south clearance; F.Mask@Shutter the same. Crops `s4_z15_none.png`,
  `s4_ctx_ov.png`.
- **S5 (S206_half, B.Cu)**: two traces of ~2.5-3 mil leave each via. **V016**: one NE then east along y 261.3 into the west
  side of **R3.4**; the other SW, down x 183.2, SE, east along y 536.1, down x 333.9 into the top of **U3.5**. **V021**: one NE
  then east along y 303.2 into the west side of **R3.2**; the other down x 194.85, SE, east along y 421.2 into the west
  side of **R6.1**. None touches any other land, via or pour (neighbouring gaps >= 6); V016 and V021 not joined on B. R3.4
  and R3.2 each joined on B only to its trace (other sides bare laminate inside R3's mask opening); R3.2 joined to R6.1 by
  R3.2 -> V021's ring -> R6.1. A 1.1-mil dip of the edges tool at (321, 536.6) on the V016-U3.5 trace is not a break
  (cross cuts at x 319-323 read 2.8-3.45 continuous; zoom 24 shows no gap). Crops `s5_paths_ov.png`,
  `s5_vias_left_marks.png`, `s5_v016ne_z18_none.png`, `s5_mid_455_none.png`, `s5_r3_ov.png`, `s5_r3_bmask.png`,
  `s5_bend_z15_none.png`, `s5_y420_ov.png`, `s5_r61_z14_none.png`, `s5_diag_none.png`, `s5_diag2_none.png`,
  `s5_u35_ov.png`.

## The orchestrator (2026-12-02): the settlements
- S206_full: team 2's B.Cu (V014 joined); the agreed reading = team 2.
- S304_full: team 2's F.Cu (V049 joined); the agreed reading = team 2.
- S304_full_27: team 2's B.Cu (one piece); the agreed reading = team 2.
- S206_half: team 1's F.Cu (V004 joined) and B.Cu (V016 -> R3.4 / U3.5, V021 -> R3.2 / R6.1); the agreed reading = team 1.
