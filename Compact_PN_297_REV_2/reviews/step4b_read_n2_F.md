# Board B step 4b: reader n2_F (team 2, F.Cu) (2026-12-01)

Opus; ~468k tokens, 477 tool calls. The reader's final report, saved by the orchestrator. File
`B/netlist/team2/F.Cu.yaml`: **42 groups, 72 isolated entries**; `netcheck.py --layer F.Cu` 0 problems (all 204 objects
once; the two J2 tabs share `J2.MP`, listed once). Visual on `view.py` crops (`work\B\views\n2_F\`, build n4f); doubtful
junctions checked with `measure.py` cuts, a circle fit on all 138 via rings, and cuts in 8 directions round any via not
plainly free.

**Main groups**
- g01, the pour under U3 (x 55-375): 12 vias + U3.1, U3.13, U3.15 (U3.13 / U3.15 run into the pour at their left ends;
  U3.1 joins only through VW011's ring).
- g02, the pour right of the dark slot at x 375-407: VW001, VW002, VW004, VW008, VW010, VW012, VCW026.
- g31, the big pour (probably ground: top, right, bottom-edge pours and the pour near U5): VCE001, VE001, VE005, VE010,
  VE012, VE013, VE021, VE022, VE035, VE036, VCE035, VCW031, VCE032, VCE025, U5.4.
- U3 bond lands U3.2, 3, 7-12, 14, 16, 17: each by a trace to one via.
- 0402 column, U5 lands, J2, J6: mostly pairs / triples with a via. J2.2 -> VE015, VE034, J6.2; J2.3 -> VE017, VE033,
  J6.3; J2.4 -> VE011, VE014, VE018, VE023, J6.4; J2.1 -> VCE013; J2.5 -> VCE014.

**Doubtful**
1. g31 is one region only through narrow necks: below VE004 (1188, 105-111) ~6 wide; (1240-1273, 115-134) between H2
   and VE009; a diagonal strip (1241-1298, 316-372) 5-13 wide; (816-834, 376-383) east of VCE032. U5.4 in g31 only
   through VCE032's ring.
2. Pour islands with a single via (isolated, the note names the island): VCE015 (x 836-930, y 263-372); VE020 (x
   1237-1262, y 222-345); VE029 (x 944-1010, y 293-357); VCW027 (x 490-605, y 323-395; also a 2-mil sliver along y ~325
   to a dead end at (778-790, 296-312)); VCW029 (x 588-672, y 344-432).
3. J2.2 / J2.3 bottom traces: matched to their far ends (VE034 / J6.2, VE033 / J6.3) by their order through the bends at
   (1000-1080, 305-415); parallel, not crossing.
4. VCW024: a wide stub ends ~5 from VCW023's ring at (735, 212); the gap dark: isolated.
5. VCE016 / VE031 (g40): kept apart from g31 only by the traces at y ~406 / ~415 and the dark gaps along y 400-424 (x
   1060-1200).
6. Both J2.MP tabs, TH1, TH2, H1-H5, FID1-FID3: in closed dark rings: isolated.

Nothing undecided; no net names beyond g31 "probably ground".
