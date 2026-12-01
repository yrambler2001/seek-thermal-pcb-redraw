# Board B step 4b: reader n1_3 (team 1, In3.Cu) (2026-12-01)

Opus; ~215k tokens, 102 tool calls. The reader's final report, saved by the orchestrator. File
`B/netlist/team1/In3.Cu.yaml`: **13 groups, 112 isolated** (all 139 objects); `netcheck.py --layer In3.Cu` 0 problems.
Crops `work\B\views\n1_3\`.

In3 has no pour or plane: 13 traces in open laminate (12 thin, one wide ~9 mil). The large pale patches are exposed
glass weave (square weave pattern, no trace ends in them, vias inside show bare barrels). Joined via = pad ~19;
unjoined = barrel ~10-12.

| Group | Members |
|---|---|
| g01 | VW020 - VCW005 |
| g02 | TH2.1 - VCW013 (the only copper leaving TH2's large In3 pad: north along x ~514, then to VCW013) |
| g03 | VCW004 - VCE019 |
| g04 | VCW007 - VCE026 |
| g05 | VCW011 - VCE033 |
| g06 | VCW012 - VCE034 - VCE023 (a T-branch) |
| g07 | VCW014 - VCW033 |
| g08 | VCW018 - VCW032 |
| g09 | VCW023 - VCE024 |
| g10 | VCE008 - VCE036 |
| g11 | VCE006 - VCE011 |
| g12 | VCE014 - VE028 (the wide trace) |
| g13 | VE020 - VE021 |

Isolated (112): every other via, incl. VW001-VW033 except VW020 (bare barrel, no pad, no trace).

Doubtful, all decided: T-junction (841, 322) in g06 (a scratch across its upper corner; copper continuous along y 322
from 838.4 to 852.9: VCE023 in g06); VCE023's pad beside the g04 trace at x ~946: clean gap 4.8-6.2 (y 312-321), not
joined; g01 passes VCW004's pad at 4.7-5.5, g03 passes VCW005's at 6.3-8.5: clean gaps; VE020-VE021: grinding streaks
spoil the width reading, copper continuous at zoom 9: joined.
