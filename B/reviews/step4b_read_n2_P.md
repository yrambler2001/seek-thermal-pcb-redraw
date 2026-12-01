# Board B step 4b: reader n2_P (team 2, planes In1.Cu + In4.Cu) (2026-11-30)

Opus; ~208k tokens, 136 tool calls. The reader's final report, saved by the orchestrator. Files
`B/netlist/team2/In1.Cu.yaml` (1 group of 50 vias, 88 isolated), `In4.Cu.yaml` (3 groups 15 + 3 + 3, 117 isolated);
`netcheck.py --layer` 0 problems each; visual only (`view.py --work n4r`; `measure.py width --dark` for the In4 slot
widths).

**In1.Cu**: one plane, not split. Two dead-end slots ~20 wide: from the top edge at x ~290-311 down to y ~262, from the
bottom edge at x ~275-295 up to y ~350; between them a continuous neck ~88 long. 50 vias join it, almost all through
thermal reliefs; 88 in closed dark anti-pads.

**In4.Cu**: three regions, split by one long dark slot plus a branch (8.7-20 wide):
- main slot: from the top edge at x ~430 down, diagonally to (525, 222), round a lobe at (600-665, 160-205), back to a
  junction (600, 272); down x ~596, east along y ~415 to x ~1140, up x ~1166, diagonally to (1200, 118), east through
  H3's (sic) anti-pad to the right edge;
- branch: from the junction west along y ~270, down x ~505-520 to the bottom edge.
- N (middle / BGA area), 15 vias: VCW003, VCW008, VCW015, VCW017, VCW021, VCW030, VCE009, VCE027, VCE031, VE004, VE007,
  VE024-VE027.
- S1 (left end + the pocket under the diagonal + the lobe interior), 3: VW005, VW018, VCW022.
- S2 (pocket round VW019 + the bottom strip + the right-bottom area), 3: VW019, VE009, VE019.
- Every joined via on In4 a thermal relief. In the slot itself (isolated): VW001, VW008, VCW024, VCW025, VCW032,
  VCW033, VCE033-VCE036, VE035.

**Doubtful:**
- In1, six vias with no visible barrel: VW007 (170.7, 151), VW009 (268.2, 180.9), VW028-VW031 (y ~412, x 142-261): no
  hole on In1, only a faint ring mark in solid copper: read as solid joins (if they did not pass through In1 they would
  not be joined there); on In4 all six show normal barrels in dark anti-pads.
- In4 VCW022 (637.5, 193.1): the lobe slot cuts it off from its BGA neighbours: S1, not N (its lobe pocket opens SW
  into S1).
- In4 VE007 (1099.6, 119.5): relief gaps merge into the neighbours' anti-pads; only the NE (1110, 106) and SW (1087,
  130) corners light: joined to N.
- In4 S2 continuity: the pocket round VW019 and the right-bottom area connect only through the bottom strip (~20-25
  wide) under the y ~415 slot: continuous on every tile.
