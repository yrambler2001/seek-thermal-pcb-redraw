# Board C step 4b: reader n2_2 (team 2, In2.Cu) -- 2026-11-27

Saved by the orchestrator (the agent returns text). Opus, strictly visual. File `C/netlist/team2/In2.Cu.yaml`;
`netcheck.py --layer In2.Cu` 0 problems. 13 groups, 88 isolated; each of the 138 objects once.

**Groups:**
- g01, the main pour (25 vias): the left end and top band; the right end; round the VW003-VW017 via chain and a pocket
  at x 355-412, y 115-215; the lower pour, the bottom strip, and x 855-935, y 335-445. Most join by thermal spokes;
  VCE001, VCE031, VCE034 by necks or partial spokes.
- g02, a separate enclosed pour: VCE002, VCE016 (x 770-935, y 68-316), closed on every side by trace clearances.
- g03: VW001 - TH2.1, the only copper leaving TH2's pad (enters the pad at its lower left, ~(445, 395)).
- Two-via traces: g04 VW024-VCW026, g05 VCW010-VCW037, g06 VCW013-VCW036, g07 VCW008-VCE032, g09 VCW004-VCE027, g10
  VCE009-VCE035, g11 VCE007-VCE011.
- g08: VCW009, VCE023, VCE033 (a trace with a T-junction at (836, 325.7)).
- Wide traces (~9.3-10 mil): g12 VE009-VE022, g13 VCE015-VE028.

**Isolated (88):** almost all plated barrels (light, d ~9-12) in closed clearances or in the dark BGA field; VW025 below.

**Doubtful (decided in the file):**
- (430-460, 448-454) and (830-900, 448-453): the lower pour (with VCW033, and the VCE031 area via the bottom strip)
  reaches the rest of g01 only through these two bottom-edge strips, each ~5 mil wide; both look continuous (the
  western one crossed by a scratch).
- (380, 405): VW025 on a closed pour pocket with no other pad / via -> isolated.
- (778, 426): a dark gap ~5 mil between VCE032's pad and the VCE031 area -> not joined.
- (885, 415): VCE034 joins the pour only through a single neck to the north, ~8 mil wide.
- (340, 189): VW009's relief partly merged with neighbouring clearances; joins on the N and E sides.
- (775-812, 345-395): a pale green stain (brightness 147-153), not copper; joins nothing.

Agent usage: ~337k tokens, 316 tool calls, ~46 min.
