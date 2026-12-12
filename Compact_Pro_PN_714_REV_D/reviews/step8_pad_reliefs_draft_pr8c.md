# Board C step 8: pad thermal pockets like the original, drafter pr8c (2026-11-29)

Opus; ~392k tokens, 142 tool calls. The drafter's final report (saved by the orchestrator). The user's choice
(2026-11-29, after crops): the pads' pockets like the original (nearly square outer corners, round ends at the spokes).

**Result:** every pad pocket on F.Cu / B.Cu drawn square with each corner rounded r 3.5 on both layers (the photos
measure ~twice the brief's 1.6-1.8). Build: no PROBLEM line, readback 0; DRC unchanged; the same groups joined.

## Files
- `board.yaml`: `relief_pads: {corners: square, round: {F.Cu: 3.5, B.Cu: 3.5}}` with the measurements in its comment.
- `joins/bcu_west.yaml`: new JBW015 (C5.1, spokes N / S / W) and JBW016 (C17.1, spokes E / S); STEP 8 note on JBW007
  (R1.1), header line. `joins/fcu_west.yaml` JFW009 (C25.1), `joins/bcu_centre.yaml` JBC009 (C18.1): notes only. No other
  join values, no via entries changed.
- Zones: 14 holes traced only to square pocket corners removed (each zone noted): ZFW01 1 (C25.1 SE); ZBW01 9 (C5.1 NW /
  SW, C2.1 NE, C17.1 SE, C19.2 NW, C26.1 SE, C24.1 SE, R1.1 SW / SE); ZBC03 3 (C18.1); ZBE06 1 (L4.1 NE).

## Inventory
29 pads joined by a pocket and spokes: F.Cu 9 (C25.1, C27.1, R22.1, C14.1, C22.1, L7.1, R26.1, C13.1, U5.4); B.Cu 20
(C5.1, C17.1, C2.1, C16.1, C4.1, C3.2, C15.2, R1.1, C26.1, C24.1, C19.2, U2.A2-A5, U6.1, C18.1, C10.2, R24.1, L4.1). Only
C5.1 / C17.1 still had KiCad's own four-spoke relief (the spokes the photo lacks lay inside 9-mil ground bands, i.e.
tracks: no copper change); every other pad keeps its drawn spokes (checked pad by pad); no stubs, no `join: none` needed.
Not joined by a pocket: C1.2, C9.2, C21.2, L3.8, U2.A1, U1.5 (no pour reaches them); U3.1 / U3.18 / U3.20, J1.6 / J1.8,
U4.6 / U4.7 join solid.

## The shape

Each corner fitted from edge samples on both straight sides near it plus the 45-degree crossing:

| layer | pocket outer corners (median r) | spoke ends, pour side (median r) | design |
|---|---|---|---|
| F.Cu | 3.70 (7 corners; 3.44 by the diagonal) | 3.65 (23) | 3.48 |
| B.Cu | 3.70 (11) | 3.70 (35) | 3.64 |

zonecheck mismatch (MISSING + EXTRA mil^2, tolerance 1) in boxes round the 29 pads: F.Cu KiCad's round 288, r 1.8 169,
3.0 137, **3.5 136**, 4.0 147; B.Cu 376 / 318 / 279 / **272** / 294. At high zoom the photo's corners follow 3.5
(`sheet_radius.png`, R22.1 and C18.1). Gaps / spokes kept: mid-side cuts gap 8.58 (F.Cu) / 8.77 (B.Cu) design, spokes
6.90 / 6.74.

## Self-check
Readback 0, no PROBLEM line; DRC 0 / 0 / 3 excluded at start and end (8a's rules already in); trackcheck F.Cu 48 / B.Cu
119 joined, 0 open, 0 extra, 0 loose. zonecheck round the 29 pads (mil^2, blobs): F.Cu MISSING 14 (3) -> 4 (1), EXTRA 157
(12) -> 63 (7); B.Cu MISSING 44 (7) -> 41 (6), EXTRA 82 (12) -> 86 (13).

## Doubtful
- The radius 3.5 rather than the brief's 1.6-1.8 (`sheet_radius.png`).
- **U5.4** (796.6, 434.5, F.Cu): its land is now a rounded rectangle (r 4.7, la8c), so the grown pocket corners come out r
  14.7 while the photo's are square (5.6 mil^2 at (814.6, 452.6), about the same as before). Suggested tool change: grow
  the pad's bounding rectangle when `corners: square` (`sh_u54.png`).
- **C22.1** (630.75, 139): its pocket reads ~0.4 larger all round; without its three traced corner holes the drawing would
  have 17 / 15 / 9 mil^2 too much copper: the holes stay (`t35_C22.1z.png`). **C25.1's SW corner** (613, 52): the pocket
  runs into VCW001's relief: its hole stays.
- ZBW01: six more traced corners inside larger traced holes (C16.1 SW, C17.1 NE, C4.1 SE, C2.1 SE / SW, C15.2 NE) kept;
  the flat holes between paired lands kept (two standard pockets side by side do not meet flat as the photo's do).
- Zoom-level: U2.A2-A5's balls fit best at <= 3.0 (~2 mil^2 per ball); the spoke-to-land fillet r 4-5 on the photo,
  smaller drawn; C5.1's W pocket ~0.6 wider on the photo; a 0.35-wide strip at L4.1's stem edge.

Crops `work/C/views/pr8c/`: `sheet_F1.png`, `sheet_F2.png`, `sheet_B1.png`-`sheet_B3.png` (photo | r8x | pr8c per pad),
`sheet_converted.png` (C5.1, C17.1), `sheet_radius.png`.
