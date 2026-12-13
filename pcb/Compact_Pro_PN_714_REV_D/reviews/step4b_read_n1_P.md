# Board C step 4b: reader n1_P (team 1, planes In1.Cu + In4.Cu) -- 2026-11-27

Saved by the orchestrator (the agent returns text). Opus, strictly visual. Files `C/netlist/team1/In1.Cu.yaml`,
`In4.Cu.yaml`; `netcheck.py --layer` 0 problems on both. Every via on both layers has a thermal relief or sits in a
dark anti-pad; none joins solid; no traces or islands.

**In1.Cu: 1 group, 104 isolated.** One plane inside the edge pull-back, no split, slot, island or trace. g01 (33
vias): VCE001 / 002 / 006 / 016 / 021 / 026 / 031 / 034, VCW001 / 006 / 020 / 022 / 028 / 033 / 035, VE005 / 006 /
010 / 011 / 012 / 013 / 014 / 018 / 019 / 020 / 027 / 029 / 033 / 036 / 037, VW009 / 014 / 025. The other 104 in dark
anti-pads (several anti-pads merge into chains; no copper joins them).

**In4.Cu: 2 groups, 117 isolated.** One continuous dark slot, 10-21 mil wide, from the top pull-back to the right
pull-back: straight down at x ~421 from the top edge; diagonally to VW013 (526, 240), east along y ~255; up and round a
U-shaped finger (x 602-662, top y ~178), down through VCW021 and VCW027; diagonally through VCW030 to VCW033 (585, 402),
east along y ~423 to VE038 (1135, 427); north along x ~1160, east along y ~120 into the right edge.
- g01, the north / BGA / centre region (15 vias): VCE005, VCE028, VCE030, VCW002, VCW005, VCW011, VCW017, VCW018,
  VCW034, VE004, VE007, VE023, VE024, VE025, VE026.
- g02, west of the slot + the U finger, the strip under the y ~423 slot and the east end (5 vias): VCW016, VW019,
  VW020, VE032, VE035. The strip under the slot (15.0-15.8 mil of copper down to the bottom pull-back) is the only
  link between the east end and the west part.
- Isolated: the other 117, incl. the vias on the slot itself (VCW021, VCW027, VCW030, VCW033, VCW036, VCW037,
  VCE032-035, VE034, VE037, VE038, VW001, VW003, VW013).

No via joins both planes.

**Doubtful (all decided, noted in the files):** In1 VE005 (1040, 106): two relief gaps run into VE002's anti-pad
(one spoke cut), joins by the other three. In4 VE007 (1092, 127): two relief gaps merge with VE008's anti-pad
extension, joins only by two or three narrow corner spokes. In4 VCE030 (775, 402), VCW034 (664, 402): the bottom relief
gap runs into the y ~418 slot, the other spokes join them to g01. In4 VCW016 (631, 200): the only via in g02's U
finger (open to the south).

Crops / contact sheets: `work\C\views\n1_P\`. Agent usage: ~255k tokens, 163 tool calls, ~27 min.
