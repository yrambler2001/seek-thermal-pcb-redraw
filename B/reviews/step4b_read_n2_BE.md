# Board B step 4b: reader n2_BE (team 2, B.Cu east, x >= 740) (2026-12-01)

Opus; ~441k tokens, 427 tool calls. The reader's final report, saved by the orchestrator. File
`B/netlist/team2/B.Cu.east.yaml`: **66 groups, 23 isolated**; `netcheck.py --layer B.Cu --part east --x 740 1400` 0
problems.

Method: every group traced by eye on `view.py` crops (labelled and bare, zoom 6-24, x 700-1384); every deciding junction
/ gap confirmed with `measure.py` edges / cut / level at chosen points (numbers in the notes); a helper only batched
`level` readings on a ring 2.5 outside each object (where copper leaves it); no thresholding / region scripts; no
decision rests on a scratch.

**Isolated (23)**: U2.B5, B4, C5, C3, G5, G4, G2, H5, H4, J5; VCE013, VCE014, VCE017, VCE033, VE020; X1.2, X1.4, U6.3,
U6.4, U6.5, FID6.1; H2.1, H3.1 (dark all round 3 outside their rings).

**Crossings of x = 740 (`ext`)**: U2.F5 dogbones to VCW023; U2.F3 a trace west along y ~224 to R22.2; U2.K2 a trace west
(y ~369, then ~402) to VW026; the bottom-edge pour (C19.2, VCE035, VCE032) reaches C24.1 and VCW031 through a finger at x
~741-747; the top-edge pour (A1-A5, B3, VCE001, VCE002, C20.1) runs west to x 710.7 but joins no west object (gaps to
A6, VCW007, VCW003 measured): no `ext`.

**Large groups**: g34 = the R3 east column, the upper C6-C10 row with VE024-VE027, then C23.1, R19.1, TP7, L8.1; g35 =
the lower C6-C10 row with VE029, L4.1, VE031 (+ dead-end bands and the pour east of L4.2); g36 = U6.1, VE005, C18.1,
VE011, C21.2, L3.8; g58 = U4.7's pour with VE012, VE013, U4.6, VE021, VE022; g61 = the pour between the J1 rows with J1.6,
J1.8, VE035.

**Doubtful (all measured, decided)**: (1185-1200, 398-418) the thin traces J1.9 -> VE033 and J1.10 -> VE034 pass the
tip of the pour between the J1 rows: gaps 7.7, ~5, ~7.5: not joined. (1040, 155) the C18.1 stem meets VE011 beside a
2.5 dark sliver, continuous along y = 160: joined. (1195.6, 272) the end of the band from the x ~1174 strip (R24.1 /
VE014 / VE018 group) 5 from the TP7 region: not joined. (997, 394) the dead-end finger under C10.2 ends 6 from the
VCE030 -> J1.3 trace: not joined. The C24.1 / VCW031 link into the bottom pour is in the west part (for the west reader).
