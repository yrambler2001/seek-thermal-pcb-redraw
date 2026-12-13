# Board B step 4b: reader n1_BE (team 1, B.Cu east, x >= 740) (2026-12-01)

Opus; ~474k tokens, 427 tool calls. The reader's final report, saved by the orchestrator. File
`B/netlist/team1/B.Cu.east.yaml`: **66 groups, 23 isolated**; `netcheck.py --layer B.Cu --part east --x 740 1400` 0
problems. Visual on `view.py` crops (build n4r); every join / gap checked with `measure.py` (edge cuts along trace axes,
cut grids, ring fits, brightness); no region-finding scripts.

**Crossing x = 740 (`ext`)**: g13 U2.F5 -> VCW023; g14 U2.F3 -> R22.2 (long trace along y ~225); g28 U2.K2 -> VW026
(thin trace y ~370, then ~400); g36 the bottom pour (VCE032, VCE035, C19.2) -> C24.1 (stub at x 742-748; the bottom
strip carries on west); g01 the top-edge pour (A1-A5, B3, VCE001, VCE002, C20.1) runs west to x ~710 but touches no west
object: no `ext`.

**Large groups**: g34 R3.5-R3.8, C10.1, C9.1, C8.1, C6.1, VE024-VE027, TP7.1, C23.1, R19.1, L8.1; g35 C10.2, C9.2, C8.2,
C6.2, VE029, L4.1, VE031 (+ a pour round L4.2 with no other pads); g42 U6.1, VE005, C18.1, VE011, C21.2, L3.8; g54
VE012, VE013, U4.7, U4.6, VE021, VE022; g51 L1.2, VE009, C1.1, U4.4, U4.5.

**Doubtful (decided; the tightest calls)**
- VCE009 (779.8, 193.6): ring between balls E4 and F4 (nominally 0.3 from each); bare photo one solid column of copper:
  E5, E4, F4, VCE009 one group (g09).
- L8.1 joins g34 only at its top-left corner (x 1236-1241, y 277-295): the seam reads 190-200 vs ~225 copper: counted
  copper; its other three sides 8-15 gaps.
- VE011 to C18.1: the link goes round a dark tip at (1036-1040, 153-157); the path along (1038-1043, 157-162) 228-237 =
  copper: merges C21.2 / L3.8 with U6.1 / C18.1 (g42).
- Dead-end copper with no pad (joined to nothing near): stub tip (911, 131.7) 7.8 below the C1-X1.3 trace; strip x
  948-956 ending at y 150.8; branch ending (991, 394) 7.5 above the VCE030 trace; pour arm tip (1048, 170) 5-7 from
  VE011; R24.1's strip, open at the top end at y 168, ending in a blob at x 1196 near C23.2; the L3.5 band ending at x
  1088, 7 from the L3.4 trace.
- Narrow gaps called separate: band b to VCE036 5.6-7.3; band b to J2 6.4, to J1 6.8; the K2 thin trace to the bottom
  pour 6.7.

Nothing undecided.
