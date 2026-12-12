# Board B step 4b: third reader n3_F (F.Cu spots F1, F2) (2026-12-01)

Opus; ~231k tokens, 109 tool calls. The reader's final report, saved by the orchestrator. File
`B/netlist/team3/spots_F.yaml` (F1, F2a, F2b, F2c, F2sets; all high certainty); photos only, overlay on and off; every
number from `measure.py`; crops `work\B\views\n3_F\`.

**F1: C22.1 and VCW009 are NOT joined to the VCW010 - U5.7 trace** (= team 2).
- C22.1's left area and finger are one piece with the land; VCW009 joins the land by a 4.3 neck; the finger runs down x
  ~607 to y ~226, then diagonally to a dead end ~(621, 246).
- A clean constant-width dark gap separates this copper from the trace all round: at the junction (600-625, 135-160) one
  unbroken diagonal band >= 6.7; beside the finger 6.8-7.2 down to y 222, ~6.7 across the diagonal; under C22.1 8.0-8.5;
  narrowest 5.0 between the land's right edge (x 647.0) and the x ~654 run (x 652.0) at y 130.
- The trace continuous as described, entering U5.7's bottom at x ~701-708.

**F2: two separate pieces of copper** (= team 1).
- (a) J2.4's trace: down x ~972, diagonally to ~(1008, 272), along y ~272 (~4.4 wide) into VE023's ring from the left; a
  4.4 link joins VE023's ring to J6.4's left end. Reaches only VE023 and J6.4; no branches; dark >= 6.7 on both sides.
- (b) VE011, VE014, VE018 in one piece, joined to the big top pour: spokes ~6 (VE011 W / E / S, VE014 N / S / W, VE018
  N / W); VE011's area to VE018 by a strip >= 18 under VE017; a column 21.8 joins VE018 to VE014; VE014 opens into an
  area left of VE008. From there two solid necks into the top pour, no dark line across either: at (1078-1088, 131-141)
  (between the trace clearance and VE007's anti-pad) 14.6, not 8-10; the 8-10 neck is further left at x ~1053 (between
  VE005's relief and the trace clearance) 9.6 from (1053.8, 115.8) to (1054.2, 125.5), VE005's spokes in the same
  copper. Every other close approach a clear gap (VE007's anti-pad closed all round ~8; VE008 and its link to J6.1 cut
  off; the J6 lands 10-19 away).
- (c) VE023 / J6.4 vs that pour: not joined; narrowest 6.3 ring to ring VE018 / VE023 at x 1128, y 260-267; the pour's
  lower edge 6.7-7.0 from J2.4's trace all along.
- Sets: (1) J2.4, its trace, VE023, J6.4; (2) VE011, VE014, VE018 + the big top pour (incl. VE005); no shared copper on
  F.Cu.

Doubtful: a hairline neck 1.3-3.1 between VE017's anti-pad and VE018's upper-left relief ~(1111-1115, 238-243) (the
answer does not depend on it: VE018's spokes join both sides). The trace bundle beyond its ends at VE015 / VE017 not
followed.
