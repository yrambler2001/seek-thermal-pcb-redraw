# Board B step 4b: reader n1_2 (team 1, In2.Cu) (2026-11-30)

Opus; ~178k tokens, 75 tool calls. The reader's final report, saved by the orchestrator. File
`B/netlist/team1/In2.Cu.yaml`: **11 groups, 113 isolated vias**; `netcheck.py` 0 problems (all 138 vias once). Crops
`work\B\views\n1_2\`.

In2 has no pour or plane: thin traces between via pads plus one wider run (g10); every via no trace reaches shows only
its bare barrel (~9-11) in open laminate.

| Group | Members | Copper path |
|---|---|---|
| g01 | VW015, VW025 | long 45-deg diagonal |
| g02 | VW027, VCE029 | along y ~403, then y ~374 |
| g03 | VW006, VCE024 | down x ~496, then the lower of two parallel runs (y ~318) |
| g04 | VCW001, VCW025, VCE020 | down x ~591 into VCW025, then the upper parallel run (y ~306) |
| g05 | VCW005, VCE022 | x ~685, diagonal, y ~271, y ~303 |
| g06 | VCW019, VCE017 | y ~177, x ~757, diagonal |
| g07 | VCW016, VE002 | y ~114, then y ~52 |
| g08 | VCW020, VE003 | y ~146, then y ~68 |
| g09 | VCE012, VE006 | x ~808, y ~152, y ~120 |
| g10 | VCE010, VCE013, VE008, VE032 | wide run: VE032 up x ~1150, through VE008, west along y ~143 to a 3-way junction ~(912, 165), branching south to VCE013 and west (thinner) to VCE010 |
| g11 | VCW028, VE016 | long run east (y ~335, 352, 385, 402), then up x ~1176 |

Measured gaps (all clean, not joins): VCW020 pad to the g06 trace 3.6 at (731, 173); VCW019 pad to the x ~685 trace
4.6 at (689, 162); the g05 run at y ~271 vs the VCE017 pad above 4.3 and the VCE020 pad below 4.35 (x 795.5); VE003 pad
to the y ~52 trace 8.0 at (1050, 55); VCW029 to the y ~374 trace 6.3; VE032 pad to the y ~402 trace 9.9; VCE010 to the
x ~808 trace 6.7; VW026 to the g02 trace 7.1.

Doubtful: none undecided. The g10 junction (905-918, 160-170) clearly continuous with three branches (listed as a doubt
only to check first if the readings differ). The large pale-green patches are not In2 copper (x 615-655 / y 180-280
round VCW022 / VCW024, x 980-1080 / y 230-330, both board ends): smooth, green-tinted (`level` r ~170, g ~205) vs In2
copper neutral and textured (both ~210-225); vias inside them show bare barrels, no clearance ring. TH1, TH2 and the
plated mounting holes show only their rings on this layer, no trace.
