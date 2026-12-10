# Board B step 5: F.Cu west drafter fw (2026-12-01)

Opus; ~253k tokens, 101 tool calls. The drafter's final report, saved by the orchestrator. File
`B/decisions/tracks/F.Cu/west.yaml`, 20 entries TFW001-TFW020; crops `work\B\views\fw\` (check views chk1-chk7).

All 13 groups drafted; no PROBLEM line, readback 0, no DRC clearance error or short involving these tracks.

Per group (raw widths):
- g01 (GND): three tracks at 3.94: U3.1 -> VW011, a 45-deg run into the via (3.24-3.79); the U3.13 bar (3.39-3.67) and the
  U3.15 bar (3.15-3.38), both into the left pour, ending 3 mil inside its edge at x 284.0 (edge x ~287).
- Fan-out with a visible step: g20 (U3.7 -> VW006), g21 (U3.8 -> VCE020), g22 (U3.9 -> VW026), g23 (U3.10 -> VW027),
  g25 (U3.12 -> VCE028): a 3.94 stub from the land to its first bend (medians 3.86-4.20), then 4.33 for the rest (the
  first diagonal reads 4.36-4.67). The step is drawn 0.7 mil past each bend, on the diagonal (at the bend itself the
  4.33 track's round end came 0.2 too close to the neighbouring stub: 4.89 < 5 in DRC). All of g21 and g25 out to x
  ~795 drawn.
- Short traces near U3, 3.94 all along: g18 (3.42-3.93), g19 (3.37-3.92), g24 (4.00-4.19), g26 (3.15-3.48), g27
  (3.59-3.90), g28 (3.40-3.91).
- g29 (R1.1 - VW033): 4.33, a whole-length flare link (narrowest 6.81).

Left for the zones step: g01's left pour (x ~40-375 incl. U3's die area and the block right of U3, x 330-375, y 205-268;
thermal joins VW003, VW014, VW017, VW021, VW032; VW011's N and E spokes; solid VW007, VW009, VW028-VW031); g29's N4
sliver from R1.1's top (y ~413.5, x 449-519, stub at x 477, blob at (512-546, 411-433)), all dead ends.

Unsure:
1. Short near-U3 traces at 3.94: the brief says "where no step is visible, thin all along"; these traces never get far
   enough from U3 to show a step but read 3.2-4.1 raw (below the thin range), so 3.94 is closer to the photo (thin 4.33
   would make g26 / g28 0.8-1 wider than the photo). **Orchestrator: accepted (3.94 = the neck-down class near U3; a
   trace wholly within the near-U3 zone is neck-down all along).**
2. g25 (x 367-461, y 398-420, the start of the y 404 run) reads 3.5-4.1, low for thin; it changes gradually, not at a
   bend, on darker copper 65-160 mil from U3: kept 4.33.
3. g21's long horizontal drifts y 314.4 (x 420-470) -> 314.8 (x 505-710), no visible jog: one run at y 314.65 (at most
   0.42 off at x 425 beside the bend, <= 0.3 elsewhere).
4. g25: diagonal x+y 941.0 -> 941.7 over x 545-600, drawn 941.41; the y 404 run reads 403.4-403.8, drawn 403.68.
5. g23 jog: a 45-deg step x 411.7 -> 408.9 at y ~364-367; the lower vertical passes 0.7 east of VW027's centre: kept on
   its axis, a 0.7 stub to the centre.
6. g29's link slants on the photo: drawn horizontal through its narrowest point (y 432.1), 45-deg stubs to the via and
   land centres.

Checks: DRC 29 clearance errors, none of these tracks (U3's 17 bond-land gaps; 12 In2 / In3 track-via / via-via); two
dangling-track warnings = the U3.13 / U3.15 bars (until the pour exists). trackcheck `--groups g01,g18-g29`: 12 joined,
g01 open (pour), 0 extra joins, 0 loose. Overlay checked along every trace.
