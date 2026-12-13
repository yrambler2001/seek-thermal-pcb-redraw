# Board C step 4b: reader n1_F (team 1, F.Cu) -- 2026-11-27

Saved by the orchestrator (the agent returns text). Opus, strictly visual. File `C/netlist/team1/F.Cu.yaml`;
`netcheck.py --layer F.Cu` 0 problems. 46 groups, 74 isolated: all 216 F.Cu objects once. By eye on `view.py` crops,
`measure.py` cut / width at doubtful spots; no region-finding scripts.

**Content:**
- g01, one large pour (probably GND): the west end, the top edge to x ~640, round U5, the bottom edge and the whole
  north-east; 33 members incl. U3.1, U3.18, U3.20, C25.1, C22.1, U5.4, C27.1, R22.1, C14.1 and the vias that join it.
- 45 point-to-point groups: U3's fan-out lands each to its via (U3.2, U3.4-U3.17, U3.19, U3.21); J2.1 -> VCE014, J2.5 ->
  VCE015, J2.4 -> VE021, J2.2 -> VE034 -> VE017, J2.3 -> VE038 -> VE015; U1's two columns U1.1-VE032-VE035-C7.1 and
  U1.2-VE033-VE036-C7.2, and L27.2-U1.4-U1.3-C14.2; the 0402s and U5's pins in small groups (largest C22.2-VCW016-U5.8-
  L6.1 and VCE002-R26.1-L7.1-C13.1, the second via a vertical bar at x 800-808).
- Isolated (74): fiducials, H1-H5, TH1 / TH2, both J2.MP tabs, U3.3, U3.22, U3.23, U5.3, the U1.5 diamond, and the vias
  in anti-pads / clearances.

**Doubtful (decided; worth a second look):**
1. (1157.7, 247-313): a pour sliver only 1.4-1.95 mil wide (raw) is the only F.Cu link between the north-east part of
   g01 and the rest (measured every 3 mil: continuous). Without it: {C27.1, VCE001, R22.1, VE005, VE006, VE010-VE014,
   VE018-VE020, C14.1} its own group.
2. (548-568, 447-453): a strip ~5 wide under FID2 joins the west pour to the U5 region (a second path north of FID2
   likely).
3. (930-937, 283-293): an arc neck ~3 wide joins VCE016's pour to the band ending in VE027 (g39).
4. VE034 (1135.4, 405.3), VE038 (1135.4, 427.4): each joined only where its ring merges with a passing trace (J2.2 /
   J2.3) -> joined.
5. VE029, VCW028: each joined by spokes to its own pour piece touching no other object (x 990-1135, y 290-405; x
   674-716, y 303-368) -> isolated.
6. (312-316, 193-199): U3.1 joins the pour through a short neck; VW009 joins both U3.1 and the pour from above (g01 does
   not depend on it).

Agent usage: ~387k tokens, 590 tool calls, ~85 min.
