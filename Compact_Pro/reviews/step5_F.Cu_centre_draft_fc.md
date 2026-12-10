# Board C step 5 batch 2: F.Cu centre drafter fc -- report (2026-11-27)

Saved by the orchestrator (the agent returns text). Opus. File `C/decisions/tracks/F.Cu/centre.yaml`, 24 entries
(TFC001-TFC024) for its 16 groups (g20-g35). Crops `work\C\views\fc\`.

**Drawn** (raw widths; F.Cu design = raw + 0.2)
- g20: VW027 -> VCW032 (E at y 431.9, a 45-degree diagonal, E at y 377.37, a diagonal, E into VCW032) and VCW024 ->
  VCW032 (E at y 294.7, a 45-degree chamfer, S at x 724.6); thin, raw 2.45-3.04.
- g21: C25.2 -> VCW002 -> R25.1, one wide `w 9` link at y 38.5 (narrowest 13.0).
- g22: the R25.2 - C12.1 bar at y 38.3 (raw 2.24-2.98) and R25.2 -> VCE003 (S at x 741.8, a diagonal into the via; raw
  2.05-2.52); thin.
- g23: the C12.2 - R26.2 neck (raw 2.42-2.71) and R26.2 -> VCE004 (raw 2.39-2.58); thin.
- g24: VCE002 -> R26.1 (narrowest 3.33) and the land-to-land necks R26.1 - L7.1, L7.1 - C13.1 at x ~784.9 (raw
  2.20-2.56); thin. The rest is zones (below).
- g25: L7.2 -> VCE007 (raw 2.40-2.44). g26: the C13.2 - L6.2 neck (raw 2.26-2.93) and L6.2 -> VCE008 (raw 2.27-2.64).
  Thin.
- g27: C22.2 -> VCW016 thin (see doubts), VCW016 -> U5.8 wide, the long thin run U5.8 -> L6.1 under U5 (raw 2.01-2.73).
- g28-g32: single thin traces, raw 1.85-3.3 (3.3 at a land flare); g32 runs out of the area to R22.2.
- g33-g35: U5.1 -> VCW036, U5.2 -> VCW037, U5.3 -> VCE032 as wide `w 9` links (narrowest 10.6-10.9).

**Not drawn (zones step, g24 GND)**
- The strip x ~801-808, y 27-196 (raw 3.6-7.3, irregular), its broad links to R26.1 / L7.1 / C13.1 (9-11 tall), and two
  blind fingers at y 90.6 and 125.6 (x 808-826).

**Places to look at**
- The g24 fingers: taken as pour fill, not dead-end tracks: they read 1.3-1.9 raw, taper to a point and sit midway in
  the channels between lands (R26.2 / L7.2, L7.2 / C13.2), like pour fill. As tracks they would need an own width ~1.7,
  below the 3-mil minimum.
- C22.2 -> VCW016 at (630.8, 190): the neck reads 5.8-6.9 raw (design ~6.0), between the classes; drawn thin (the whole
  4.5-mil neck is flare; teardrops will widen it). The nearby land-to-via links are wide.
- VCW016 -> U5.8 at (634-639, 205): a short horizontal wide link through the merge's middle (a first 45-degree link from
  the via centre stuck out ~2 mil past the copper); overhang now 0.5-1 at most.
- TFC017 (g28) at (714.5, 116.6): one diagonal moved 0.2 (the allowance) to keep 5.0 from VCW009's ring; the photo gap
  there reads 5.09 raw (~4.89 design).
- The VCE005 and VCE012 end segments shifted 0.5 to aim at the via centres.
- g23's end at VCE004: the trace enters the ring 4.35 off centre; a 6.15-mil vertical stub inside the ring reaches the
  centre.
- g32 at R22.2: leaves the land vertically at x 964.5 (0.7 off the land's centre); starts on its measured axis.

**Checks** (private build with the east drafter's file present)
- `draw.py C --work fc --drc`: no PROBLEM line, no off-45 segment of its own, readback 0 differences. DRC: only the known
  items (via P2_2 vs U5.6, H5's edge) plus the east drafter's USB pair clearances; dangling tracks TFE012 (east) and
  T3017 (In3), none of fc's.
- `trackcheck`: 16 joined, 0 open, 0 extra joins; the only loose item TFE012 (east).
- Every trace looked at over the photo with the overlay (crops `chk*`).

Agent usage: ~283k tokens, 124 tool calls, ~18 min.
