# Board C step 4b: reader n1_BE (team 1, B.Cu east part, x >= 733) -- 2026-11-27

Saved by the orchestrator (the agent returns text). Opus, strictly visual. File `C/netlist/team1/B.Cu.east.yaml`;
`netcheck.py --part east --x 733 1400` 0 problems. 63 groups, 28 isolated: all 208 east objects once. By eye on crops;
doubtful gaps by `measure.py` cut / edges at chosen points (plus rays of edge measurements round single vias, a script
that only batches point measurements).

**Crossing x = 733 (`ext`):**
- g01, the top-edge pour (U2.A5-A1, B3, VCE001, VCE002, C20.1): runs west to x ~701 but reaches no west object (A6 and
  VCW004 behind dark gaps) -> no ext.
- g10 U2.E5 / E4 / F4 -> VCW017; g11 U2.F5 -> VCW019; g12 U2.G5 -> VCW022.
- g24 U2.K3 -> R4.2: a long trace in a dark channel at y ~377-407, passing R8.2 without touching it.
- g29, the bottom pour (VCE031, C19.2, VCE034) -> C24.1 through a 6.9-mil neck at (729.5, 402) (VCW035 seems to touch
  C24.1 on its west side: the west reader's call).

**Doubtful (decided):**
1. (962, 55): the trace from U2.B1 meets both C20.2 (a neck up) and X1.1 (a bend down) -> both joined.
2. (1035, 167): the neck between C18.1 and VE011 ~5 wide but clean -> joined (both in g34 with U6.1, VE005, L3.8,
   C21.2).
3. Copper fingers ending 4-7 short of something (clean, constant gaps = clearance pull-backs) -> not joined: (1168, 286)
   the strip down from R24.1 above TP7.1; (1178, 173) a strip down from the top-right pour above R24.2; (985, 400) a
   stem below C10.2 above the VCE029-J1.3 trace; (1165, 378) the strip right of L4.1 above J1.9; (1146, 316) a band tip
   7.5 from the TP7 area.
4. VE006: joined to a large pour at the top right (x ~1125-1275, y ~85-130) that touches no other pad / via (dark gaps
   5-11 to L1.1, L1.2, R24.2, R11.1, VE004; FID6 and H2 in clearances) -> VE006 isolated (noted).

**Other:** U2.F1 isolated (the band near F1 comes from the pour left of L3, g43). VCE032, VE032, VE035 in closed dark
rings inside pours -> isolated. L8.1 not joined to the L4.2 / VE028 band (dark gap ~6); it belongs to the large chain
g52 (R3.5-8, the row of parts and vias along y ~307, C23.1, R19.1, TP7.1).

Agent usage: ~401k tokens, 793 tool calls, ~102 min.
