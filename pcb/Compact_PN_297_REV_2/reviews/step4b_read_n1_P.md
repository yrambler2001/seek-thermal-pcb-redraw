# Board B step 4b: reader n1_P (team 1, planes In1.Cu + In4.Cu) (2026-11-30)

Opus; ~202k tokens, 155 tool calls. The reader's final report, saved by the orchestrator. Files
`B/netlist/team1/In1.Cu.yaml`, `In4.Cu.yaml`; `netcheck.py` 0 problems each; visual only (`view.py --work n4r`); crops
`work\B\views\n1_P\`.

**In1.Cu: 1 group, 88 isolated.** One plane, no split. Two slots run in from the left edge clearance (down from the top
at x ~300 to y ~255; up from the bottom at x ~285 to y ~345); neither splits the plane (solid copper between their ends,
zoom 4). 50 vias joined: 6 solid (no anti-pad, hole barely visible: VW007, VW009, VW028-VW031, zoom 7-14), 44 through
thermal reliefs. 88 in closed anti-pads (isolated).

**In4.Cu: 3 groups, 117 isolated.** Three dark split bands meet at ~(598, 266), each to the board edge:
- band 1: from the top edge down x ~428, diagonally to y ~222, a hook around (635, 190), back to the meeting point; 16-21
  wide;
- band 2: from the bottom edge up x ~512, then along y ~267 to the meeting point; 8-21 wide;
- band 3: from the meeting point down x ~597, east along y ~416 to x ~1140, up x ~1165 and along y ~113 under H1 (sic) to
  the right edge; ~10 wide.
- g01 west region (3 vias): VW005, VW018, VCW022 (inside the hook).
- g02 east / centre region (15): VCW003, VCW008, VCW015, VCW017, VCW021, VCW030, VCE009, VCE027, VCE031, VE004, VE007,
  VE024-VE027.
- g03 south region (3): VW019, VE009, VE019.
- All 21 joined through thermal reliefs; no solid joins on In4.

The planes fit together: every via joined on In4 sits in an anti-pad on In1, and the other way round.

**Doubtful:**
- In4 (600, 240): the hook's inside read as open to the strip between bands 1 and 2 (~30 mil of copper at zoom 2.4 and
  5), so VCW022 belongs to the west group; otherwise VCW022 alone in its own region.
- In4 VCE031 (781.9, 395.1), VE007 (1099.6, 119.5): some relief gaps run into neighbouring anti-pads or band 3 along y
  ~416; counted joined from the remaining spokes (NW / NE for VCE031, NE / SW for VE007, zoom 10-12).
- In1 VW014, VW017, VW021: at the uneven left-edge clearance, a relief gap only on the east side, copper above and below
  into the plane: counted joined.
