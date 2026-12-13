# Board B step 4b: reader n1_F (team 1, F.Cu) (2026-12-01)

Opus; ~572k tokens, 737 tool calls. The reader's final report, saved by the orchestrator. File
`B/netlist/team1/F.Cu.yaml`: **41 groups, 72 isolated** (all 204 objects); `netcheck.py --layer F.Cu` 0 problems. Visual
on `view.py` crops; each link confirmed with `measure.py` at chosen points (batched along hand-drawn paths and as rays
just outside each via ring); no region-finding / thresholding. Helper scripts in the scratchpad subfolder `n1_F\`.

**Main findings**
- Big left pour (g01): 12 vias + U3.1, U3.13, U3.15 (U3.13 / U3.15 through thin bars; U3.1 through a trace to VW011).
- Pour round TH1 (g02): VW001 / 002 / 004 / 008 / 010 / 012, VCW026; a dark channel at x 375-407 separates it from the
  left pour.
- Large ring-shaped pour (g17): from the top-middle over the right end and back along the bottom edge: 17 vias + U5.4
  (through VCE032).
- J2 to J6: J2.2 -> VE015, VE034 -> J6.2; J2.3 -> VE017, VE033 -> J6.3; J2.4 -> VE023 -> J6.4; J6.1 joins VE008; J6.5
  joins VE028.
- U3 traces: each traced land to exactly one via; U3.8 -> VCE020 and U3.12 -> VCE028 run a long way.
- Single-via pour islands (isolated): VCW024, VCW027, VCW029, VCE015, VE020, VE029.
- Other isolated pads: both J2.MP tabs, all holes and fiducials, U3.4, U3.5, U3.6, U3.18.

**Doubtful (decided; worth a second look)**
- (1075-1090, 120-140): a neck ~8-10 wide links g17's top part to the region round VE014, between the J2.2-top trace
  clearance and VE007's anti-pad.
- (1263-1288, 333-345): a tongue ~7 wide carries g17 from the right pour down to VE036 and the bottom strip.
- The pour round VE011 reaches the rest of g17 only through the spokes of VE018 and VE014.
- (1213-1219, 402-408): the J2.3 route's end at VE033 passes 5-6 from the J2.2 route rising to VE034: dark gap
  measured: separate.
- (658-661, 381-385): a 1-mil sliver joins g17 to an empty pour island (no connection change).
- U3.15 bar (286-297, 347): one brightness sample at the threshold, but the bar 3.6 wide all along: joined.
- TH2 / H5 stains: an olive patch on TH2's left anti-pad (440-446, 355-370), a yellowish bridge from H5 to the nearby
  unplated hole: stains, not copper.
- Thin pour slivers inside groups (no connection change): y 324.8 at x 610-720 (VCW027's island), y 413.5 at x 480-512
  (R27.1's group g29), along x + y ~951 (VCW024's island).
