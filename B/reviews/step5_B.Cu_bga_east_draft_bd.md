# Board B step 5: B.Cu BGA-east drafter bd (2026-12-01, wave 2)

Opus; ~287k tokens, 84 tool calls. The drafter's final report, saved by the orchestrator. File
`B/decisions/tracks/B.Cu/bga_east.yaml`, 32 entries TBD001-TBD032; crops `work\B\views\bd\`.

All 20 groups drafted; self-check: no PROBLEM line, readback 0, no DRC error of its own; trackcheck 20 of 20 joined, 0
EXTRA JOIN, 0 loose.

Drawn (raw; design = raw + 0.2):
- eastg01 (GND): 8 tracks, all thin: A4-A3 / A3-A2 / A2-A1 links (4.0 / 4.28 / 4.17: thin traces, not the "8-mil band"
  of the reading), A3-B3 (4.00), the dogbones VCE002-A4 (narrowest 6.11) and VCE002-A5 (5.53), A1 north-NE-east to
  VCE001 (3.8-4.4), VCE001-C20.1 (3.9-4.3). Left for step 6: the top-edge GND pour (y ~23-40, x ~710-872) with its
  spokes down to A5 / A4 / A3 / A2 (every g01 member is already joined by tracks).
- Wide 9.84: C2-VCE004 (g04, narrowest 7.94: doubt 1); D5-VCE005 9.47, D4-VCE005 9.64 (g06); E5-VCE009 (g09, SE then E,
  9.2-9.9); the very short E4-VCE009 / VCE009-F4 links (narrowest 10.46 / 11.07: ball and ring almost touch); J3-VCE025
  9.22 (g23); K5-VCE027 9.29 (g25).
- Thin dogbones / links: E3 5.84, F2 5.65, G3 5.77, G1 6.50, H1 6.55, J4 6.15, J1-VCE022 4.89, K4 6.22, K3 5.71, K1
  6.04, D1-VCE007 4.74.
- Thin escapes: B2 -> VCE003 (g03, 4.0-4.7), C4 -> VCE008 (g05, 4.1-4.6), D3 -> VCE006 (g07, 4.1-4.5), D2-D1 (g08,
  4.2-4.4): none shows the neck-down step next to the ball.
- VCE020 -> J2 (g22): **neck-down `w 3.94` all along** (3.4-3.8 raw over its whole length; stays at U2: the rule for a
  trace wholly near U2 that reads like the neck-down).

Unsure:
1. C2-VCE004 (~849.5, 107.3): narrowest 8.14 design, between mid and wide; drawn wide as the survey / brief say; could be
   mid 7.48.
2. The A1 trace's diagonal (876-878, 34-36) reads 3.8-4.0 raw, just under the neck-down / thin midpoint; neighbours
   4.0-4.4: kept thin.
3. A4-A3 and A3-B3 ~4.0 raw (low end of thin): thin, not neck-down.
4. VCE001 / C20.1: the line A1 -> VCE001 -> C20.1 runs at y 30.3, 0.6 above VCE001's drawn centre (0.64 above C20.1's);
   VCE001's B.Cu ring fits at (899.30, 30.33): the ring may sit ~0.6 off on this layer; the axis kept, each centre
   joined by a 45-deg stub.
5. D2-D1 runs at y 146.9, 0.76 below both ball centres: axis kept, vertical stubs inside the balls.
6. VCE020 -> J2: the SE run enters J2's left side 6.1 off its centre; a horizontal stub inside the ball joins the centre.
7. C4's trace to U2.D4 at (790, 146): photo gap 4.74-5.09 design, drawn 5.53.

DRC: B.Cu errors only the USB0 pair (wave 1, the original's) and items already there (via to In2 / In3 track gaps,
VCE023-VCE026 4.6). Off-45 notes only the dogbone / link segments drawn centre to centre (0.17-2.82 deg, from the
measured via positions: meant). trackcheck box 740-900: 28 joined; eastg14 / eastg28 (another drafter's) not drawn yet.
