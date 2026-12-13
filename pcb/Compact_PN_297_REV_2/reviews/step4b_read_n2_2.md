# Board B step 4b: reader n2_2 (team 2, In2.Cu) (2026-12-01)

Opus; ~187k tokens, 87 tool calls. The reader's final report, saved by the orchestrator. File
`B/netlist/team2/In2.Cu.yaml`: **11 groups (25 vias), 113 isolated**; `netcheck.py --layer In2.Cu` 0 problems.

In2 has no pour, only 11 plain traces, each from one via pad to another, no dead ends; isolated vias = bare barrels.
Method: 44 overlapping 140 x 140 tiles at zoom 5, then 50-100 crops at zoom 7-12 (with / without overlay) at every
junction and every via close to a trace; `measure.py cut --dark` on narrow gaps. The pale green woven patches (e.g. x
600-660, y 195-270) are bare laminate (~190 vs ~225-235 on the traces).

| Group | Members | Path |
|---|---|---|
| g01 | VW015, VW025 | long diagonal |
| g02 | VW027, VCE029 | y ~404, then y ~374 |
| g03 | VCW001, VCW025, VCE020 | VCW025 partway along the trace |
| g04 | VW006, VCE024 | |
| g05 | VCW005, VCE022 | |
| g06 | VCW016, VE002 | |
| g07 | VCW020, VE003 | |
| g08 | VCW019, VCE017 | |
| g09 | VE006, VCE012 | |
| g10 | VE008, VCE013, VCE010, VE032 | wide trace; VCE010 joins by a thin trace meeting it ~(910, 168) |
| g11 | VCW028, VE016 | long run, ends going up x ~1177 |

Doubtful (all read as clean gaps): (731, 173) g08 passes VCW020's pad, ~3.5 at the narrowest; (795.5, 266.5) / (795.5,
276.5) g05 between VCE017's and VCE020's pads, ~4.3 / 4.4; (595, 69) g03 passes VCW005's pad, ~3-4; close isolated
vias: VE032's pad ~8 clear of g11's run below; VCW023, VCE008, VCE018 ~5 from a passing trace. Nothing undecided.
