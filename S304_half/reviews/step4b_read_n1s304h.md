# Step 4b reader n1s304h (team 1), S304_half (2026-12-02)

Brief: the orchestrator's `S_n_common.md` + `S_n_n1s304h.md` (scratchpad). Report as given by the agent (saved by the
orchestrator). Files `S304_half\netlist\team1\` (`F.Cu.yaml`, `B.Cu.yaml`, `Numbers.yaml`); netcheck 0 bookkeeping
problems (32 numbers on 70 objects, 0 vias unnumbered). Digit crops `work\S304_half\views\n1s304h\NC1..NC4.png`.

**X1.4 (the brief's question)**: X1.4's own copper joins nothing: isolated on B.Cu (~70 % sure). No sanded land shows on
B (hidden under the hand-made wire loop); on the X-ray the only bright shape there is the wire's U-shaped loop; left of,
right of and below X1.4 black (no copper on any layer); above it the bright band toward X1.1 follows the wire's two arms
(a short trace under the wire cannot be ruled out; the land may have been torn off in the rework). C11.1 alike: only the
wire leaves it (C11.2 -> X1.2 is a visible sanded trace; none on C11.1's side): isolated with a doubt. On B, X1.1 joins
V050 by board copper; X1.2 joins C11.2 and V001.

**Counts**
- F.Cu: 19 groups (F1-F19), 7 isolated entries (42 objects). F1 = the outer ground pour, one piece round the board (12
  vias on thermal spokes + H1); 17 fan-out traces, one via to one die land; F19 = the pad under the die: V009, V054,
  U5.1, U5.18, U5.20; U5.3, U5.22, U5.23 join nothing; the right and bottom via islands are mask over bare laminate (their
  vias isolated on F).
- B.Cu: 60 groups, 5 isolated entries (7 objects: X1.4, C11.1, V009, V010, V015, TH1, TH2); B1 = the outer ground pour
  (32 members).
- Numbers: all 68 vias carry a dot, plus TH1 (14), TH2 (15); none on a land; H1, TP1 none. Number 1 on 19 vias; 3 and
  21-32 each on one via only; the "16" dot beside V042; every digit clean (6 / 9, 1 / 7 unambiguous).

**From the X-ray**: under the die the traces from V009 (stub at 320, 182) and V054 (stub at 463, 422) stay bright into a
bright rectangle under the die (~285-480 x 185-420). U5.1, U5.18, U5.20 are the only lands whose copper runs on without a
break to the die-glue edge at x ~291-294 (every other land ends at x ~278, a gap before its gold wire). The potting area:
the V008-X1.3 trace shows as a bright bar at y 151-156 (and the X1.4 / C11.1 findings). V009 on B: no copper leaves it
left, up or right.

**Doubtful**
- F19, the die pad (285-480, 185-420): the bright rectangle could be silver-filled glue or an inner plane rather than F
  copper; the three land extensions (2.5-3 wide) could be flat-lying double bond wires (then U5.1, U5.18, U5.20 isolated
  on F).
- H1 (128, 80): on F the ring burnt / torn out to r ~36 (no clearance or spokes visible); on B a stain over most of the
  ring, copper runs into it on the right: joined to the pour on both faces.
- B1 continuity: the west part and the U2 / top-strip / V012 part meet only under the X1 potting (the top strip hidden
  at x 312-405, y 15-30) or through P3.MP; the two left P3.MP lands touch only V011 + P3.2 and P3.24 + V051 by copper
  (they reach B1 only because P3.MP is one pad name); the right edge (x > 708, y 200-432) bare laminate.
- V013-L1.3 (x 349-366, y ~235): a residue blob over the trace; a brightness peak at every x: continuous.
- R6.2-V053-U4.2 (thin trace at y 438-441, x 375-428, then down x ~430): between two gaps 6-8 from the pour band above;
  not joined to R7.2.
- V008-X1.3 (B): dim under potting residue; read from the X-ray bar and the parts photo.
- V009 (280, 167) on B: at the potting edge: isolated.

**The circuit hangs together**: U2 the LDO, its output (C8.1, V004 = 2) feeds R2's common side; R2's four outputs to the
die rails (4, 5, 6) and the flash VCC (7); U4 a one-gate SC-70 (GND pin 3, VCC 7 pin 5, output to the flash's chip
select U3.1; inputs the die via L1.1 / 11 and P3.10 / 12, with R6 / R7 as 22k pull-up / pull-down); the flash's SPI pins
to P3.4, P3.6, P3.14 (numbers 9, 8, 10).
