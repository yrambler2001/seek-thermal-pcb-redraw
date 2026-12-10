# Board C step 3: bottom-west parts -- drafter p3w's report (2026-11-27)

Saved by the orchestrator from the drafter's final message. Files: `C/decisions/parts/bottom_west.yaml` (22 parts),
footprints `SMD0402_P39_BW`, `SMD0402_P40_BW`, `TP_D19_BW`, `RARRAY4_P0.4_BW`, `ARRAY0804_8P_BW`. Private build
`draw.py C --work p3w --drc`: no PROBLEM lines, readback 0; DRC only the known H5 edge clearance (step 2).
Method: Otsu edges on B.Cu (unregistered), 7 profiles per free land side (`work\C\views\p3w\sides.py`) +
`measure.py` cut / edges / edgeline / circle; pitches from like edges (threshold-independent).

## Land types (mil)

| Name | Used by | Pads, size | Pitch / layout | Spread | Whole-mil? |
|---|---|---|---|---|---|
| SMD0402_P39_BW | C11 R9 R4 R1 R8 C3 C15 | 2 rect 18.95 sq | 38.69 | pitch 38.43-39.11; size 18.4-19.6 | 19 / 39 within 0.3 |
| SMD0402_P40_BW | R5 C2 C5 C17 C16 C4 | 2 rect 18.95 sq | 39.92 | pitch 39.80-40.10 | 19 / 40 |
| TP_D19_BW | TP1-TP6 | 1 circle d 19.0 | - | d 18.5-19.4 | 19 |
| RARRAY4_P0.4_BW | R2 | 8 rect 12.15 x 6.88 | columns +-11.0, row pitch 15.6 | widths 12.05 / 12.25; steps 14.8-16.1 | 0.4 mm on the 1-mil grid fits |
| ARRAY0804_8P_BW | L2, L5 | 8 rect 22.0 x 9.3 | columns +-22.1, rows +-9.845 / +-29.535 (0.5 mm) | heights 8.8-9.8; inner gaps 21.73 / 22.62 | 0.5 mm |

- Two 0402 types: the 13 two-land parts split cleanly into pitches 38.45-39.08 and 39.80-40.10 (nothing between; R4 /
  R5 at the same x differ by 1.1); land sizes equal.
- Lands read ~0.35 wider in board x than in y in both orientations (photo / etch): drawn square (mean). Corners look
  rounded (r ~2.9): etching (D's rect lands show the same on the same photos; R2's tiny lands the same radius).
- Bead-array outer ends hidden by trace flares: estimated where the straight edge turns into the flare (+-1).
- Arrays' pin numbering: 1-4 down the left column, 5-8 up the right in component view (isolated-array convention,
  CAY10 sheet); BK20104's sheet has no terminal numbering.

## Placements (all side: bottom)

| Ref | fp | at | rot | Orientation evidence |
|---|---|---|---|---|
| C11 | P39 | 398.08, 57.06 | 270 | label above the column; vertical pair |
| R9 | P39 | 434.0, 57.04 | 270 | label above the column |
| R5 | P40 | 378.72, 340.42 | 0 | label above; horizontal pair |
| R4 | P39 | 392.15, 394.02 | 0 | label right of the row (as a column pair the pitch would be 36.7, unlike all others) |
| R1 | P39 | 392.46, 430.37 | 0 | label right of the row; left land in a pour |
| R8 | P39 | 522.87, 367.25 | 270 | label above |
| C2 | P40 | 118.8, 279.98 | 270 | label above; lands spoked into a pour |
| C5 / C17 | P40 | 216.15, 229.44 / 252.7, 229.53 | 270 | labels above; top lands GND in a relief pour |
| C16 / C4 | P40 | 215.86, 296.1 / 252.64, 296.1 | 270 | labels left / right of the middle pairs |
| C3 / C15 | P39 | 215.8, 367.44 / 252.56, 367.58 | 270 | labels below; bottom lands in the pour |
| R2 | RARRAY4 | 159.38, 279.7 | 0 | no mark; top view: pins 1-4 = left column (the bus) bottom-up, 5-8 right column top-down |
| L5 | ARRAY0804 | 468.37, 153.65 | 0 | no mark; as R2 |
| L2 | ARRAY0804 | 468.14, 247.67 | 0 | no mark; as R2 |
| TP1-TP5 | TP_D19 | (291.43, 404.22) (291.5, 335.38) (291.49, 266.5) (292.19, 198.24) (291.72, 139.05) | 0 | lands right under their labels |
| TP6 | TP_D19 | 488.58, 316.6 | 0 | DOUBTFUL (below) |

Pad numbering checked with items.py: vertical parts pad 1 at the top, horizontal pad 1 left.

## Doubtful places

1. **TP6**: the silk prints "TP6" at ~(150, 198) but there is no land there (solid B.Cu pour, no mask opening). The
   only unlabelled test-point land in the area is at (488.6, 316.6): round, B.Cu only, own mask opening, a trace to
   the left. TP6 placed there (flagged in the note). TP7 / TP8 have lands beside their labels in the east.
2. Pitch outliers: C3 / C15 (y 340-396) read 38.5-38.7 while C16 / C4 just above read 39.9-40.1 (free outer edges);
   R8 39.08 between the types (put in P39).
3. L2 vs L5 inner gaps differ by 0.9 (21.73 / 22.62) on clean edges: one type leaves each inner end up to 0.45 off.
4. R2 row steps 16.1 / 15.9 / 14.8: the uniform pitch leaves the inner lands up to 0.8 off around (170, 272-288).
5. Lands inside relief pours placed from free edges + the land type: C5 / C17 top lands ~y 209.5, C16 / C4 top lands
   ~276, C3 / C15 bottom lands ~386.7, C2's left sides ~x 108-111.

Not placed (not on the list): the fiducial-like disc on both faces at (272.8, 41.2); the plated rings near (508, 55)
and (467, 369) (TH1 / TH2: top drafter). No overlaps with other drafters' parts in the build.

Datasheets: R2's package (0.4 mm pitch, 4 x 0201) has no datasheet in datasheets/ (CAY10 sheet = a 0.5 mm 0804
part, numbering only); BK20104 outer dimensions only (numbering by convention). Nothing downloaded.

Check images (`work\C\views\p3w\`): chk_overview_B.Cu.png, chk_overview_B.Mask.png (every drawn land in a printed
opening), chk_c11r9.png, chk_caps.png, chk_c2r2.png, chk_r541.png, chk_r8.png, chk_l5l2.png, chk_tps.png,
chk_tp6.png.

Agent usage: ~350k tokens, 141 tool calls, ~23 min.
