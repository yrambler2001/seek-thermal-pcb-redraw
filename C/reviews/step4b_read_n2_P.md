# Board C step 4b: reader n2_P (team 2, planes In1.Cu + In4.Cu) -- 2026-11-27

Saved by the orchestrator (the agent returns text). Opus, strictly visual. Files `C/netlist/team2/In1.Cu.yaml`,
`In4.Cu.yaml`; `netcheck.py --layer` 0 problems on both.

**Result:** In1 one unbroken plane; In4 split into two regions by one long gap. No via joins both planes: 33 join In1,
20 join In4, 84 neither.

Method: 150-mil tiles over the whole board at zoom 5; 80-mil crops at zoom 9 over U2's via field (x 560-935); 44-100
mil close-ups at each doubtful via and along the In4 gap; `measure.py edges` along chosen lines to confirm continuous
copper; no region-finding scripts.

**In1.Cu: 1 group, 104 isolated.** One region pulled back ~25 mil from the board edge, no slot / island / trace (edge
lines along y 60, 90, 125, 230, 290, 330, 445 (x 30-1350) dark only at anti-pads, relief gaps, mounting-hole
clearances). g01 = 33 vias by thermal reliefs: VW009, VW014, VW025, VCW001, VCW006, VCW020, VCW022, VCW028, VCW033,
VCW035, VCE001, VCE002, VCE006, VCE016, VCE021, VCE026, VCE031, VCE034, VE005, VE006, VE010, VE011, VE012, VE013,
VE014, VE018, VE019, VE020, VE027, VE029, VE033, VE036, VE037. All other vias in dark anti-pads.

**In4.Cu: 2 groups, 117 isolated.** One continuous dark slot (~10 mil wide, ~22 on its first leg) from the top edge to
the right edge: from the top edge at x 410-433 down to y ~128, diagonally to VW013; east along y ~250, round an
upside-down U (up x ~600 to y ~183, across to x ~655, down x ~657); through the merged anti-pads VCW021, VCW027,
VCW030, VCW033; east along y ~420 to VE038 / VE034; north along x ~1157, diagonally to (1200, 125), east along y ~122 to
the right edge.
- g01 region 1 (5 vias): VW019, VW020, VCW016, VE032, VE035 -- the west part, south of the gap (incl. the inside of
  the U, open to the south), the bottom strip y ~430-455 along the whole board, the south-east corner.
- g02 region 2 (15 vias): VCW002, VCW005, VCW011, VCW017, VCW018, VCW034, VCE005, VCE028, VCE030, VE004, VE007, VE023,
  VE024, VE025, VE026 -- the middle and top-east part incl. U2's via field.
- The bumps on the anti-pads of VCW012, VCW032, VCE024, VE033, VE036 = a neighbour's relief gap merged in, not joins.

**Doubtful (each decided joined; at least one spoke clearly reaches the ring):**
- In1, relief gaps merged into a neighbour's anti-pad or the edge pull-back: VCE006 (755.6, 137.1) (N gap into VCE003's,
  W into VCW012's); VW025 (341.9, 392.8) (N side against VW021 / VW022's anti-pads); VE005 (1040.2, 106.1) (N and E
  gaps into VE002's); VCW006 (630.6, 106.2) (E gap into VCW007's); VCW001 (604.8, 38.8) (N gap into the top
  pull-back); VE020 (1336.8, 265.2) (E gap into the right pull-back).
- In4: VW020 (423.4, 351.2) (SW side merged with VW024's anti-pad); VCE030 (774.6, 402.4) (E gap into VCE031's
  anti-pad, near the y ~420 slot; joined at least by the NW spoke); VCW034 (663.5, 402.3) (S side against the y ~420
  slot).

Crops: `work\C\views\n2_P\`. Agent usage: ~209k tokens, 219 tool calls, ~18 min.
