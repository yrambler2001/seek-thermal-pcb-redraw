# Board C step 4b: reader n2_F (team 2, F.Cu) -- 2026-11-27

Saved by the orchestrator (the agent returns text). Opus, strictly visual. File `C/netlist/team2/F.Cu.yaml`;
`netcheck.py --layer F.Cu` 0 problems. 48 groups, 72 isolated; all 215 names (216 objects; both J2 tabs `J2.MP`) once.

Method: by eye on `view.py` crops (bare and labelled overlay; a 40 x 40 crop for every via); doubtful places by
`measure.py` cut / level. Cross-check: a batch script cut every via in 16 directions and reported where copper leaves
the ring (point measurements); it agreed everywhere except VCE026, which turned out joined (now in g02).

**Content:** most of F.Cu is pour, traces in dark channels between pour areas.
- g01, the west pour: 12 members incl. U3.1, U3.18, U3.20, VW025, VCW033.
- g02, the large pour (probably ground): 21 members, from the U5 centre over the south and east edges to the whole
  north-east: VCW022, VCW035, VCE026, VCE031, VCE034, U5.4, VE037, C27.1, R22.1, C14.1 and many VE vias.
- g03-g48: traces (the 18 U3 fan runs, the J2, U5, U1 and passive connections).

**Doubtful (decided):**
1. (1157.7, 245-312): a sliver 1.4-2.0 wide is the only link between the two halves of g02 (copper all along:
   brightness 200-247 vs 72 bare). If not copper, VCW022, VCW035, VCE026, VCE031, VCE034, U5.4, VE037 form a separate
   pour.
2. (925-940, 281-296): a neck 1.6-3.1 wide joins the pour piece with VCE016 to the band running to VE027 (g44).
3. Tangential contacts: the y 412.4 trace touches the bottom of VE034's ring at (1129-1142, 412); the y 420.1 trace the
   top of VE038's ring at (1129-1142, 420) -> joined: g41 {J2.3, VE034, VE017}, g40 {J2.2, VE038, VE015}.
4. (1212-1215, 358-362): the U1.5 diamond joined to U1.2 (g47); a 0.7-mil break at x 1215 read as a scratch.
5. (698, 425): a 1-mil break inside U5.2's land, a scratch -> U5.2 joined to VCW037.
6. (325-336, 382-388): the U3.20 run to VW025 read on crops only; VW025 also opens into the west pour on its east side
   (g01 either way).
7. Under FID2, y 447-453: a narrow strip along the bottom edge joins the south pour piece (with VCW033) to the west
   pour.
8. (661-666, 385): a dark neck from VCW034's clearance is the only thing separating g01 from the part of g02 west of
   VCW035.

Judgement calls: VCW028 and VE029 have spokes into enclosed pour pieces touching no other pad / via -> isolated;
VCE031 sits directly in copper (no clearance ring), U5.4 joined to g02 through it (and its own spoke at y 432); J2.MP
tabs in closed dark frames -> isolated.

Agent usage: ~490k tokens, 541 tool calls, ~117 min.
