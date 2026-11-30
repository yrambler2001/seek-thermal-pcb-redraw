# Board C step 9: fixer ol9 (the outline's bottom-left corner, 2026-11-30)

Opus; ~265k tokens, 79 tool calls. The fixer's final report (saved by the orchestrator). The user (choice 6's note):
"i believe pcb has to be a little bit wider so that circle is ok, i see pcb line is over pcb photo instead of its
corner".

**Readings** (rays from (117.1, 354.91) every 2 deg over 92-178 deg on all 11 photos; the material's outer end: where
background starts (G-B drop), else the black cut): 92-146 deg (the corner's middle): on every photo the material runs
straight into the pipeline's black cut (the board is at least that big, its real end hidden); 146-178 deg (the left
side): B.Cu, F.Cu, In2, F.Mask show blurred / speckled background beyond a ragged end (the chip). The old arc: material
up to 8.5 outside it (B.Cu +8.46, F.Cu +8.23, F.Mask +7.85, In2 +6.73, B.Mask@4Bottom2 +4.6, B.Mask +3.2): the user's
observation. The mirror arc (R 117.1): all material inside it (largest excursion +0.15, F.Mask); where background shows,
the outermost ends reach it (B.Cu -0.6, F.Mask +0.15, F.Cu -1.35, In2 -2.85). Per-photo tangent fits R 143-153 (outer /
mask photos), 158-165 (In1 / In3 / In4: their cuts 2-4 inside the board, as on the straight edges): they fit the cuts
and chips, not the board's end. Fit to the outermost material of all photos: **R 138.4 about (138.4, 333.61)** (rms
3.2); its left part alone (where background shows) R 131.5 (rms 2.2). The tangent radius through each single reading
ranges 108-148.

**Drawn (the fixer's choice, pending the user):** the mirror of the top-left arc, centre (117.1, 354.91), R 117.1;
tangent points (0, 354.91) on E_left (was (0, 321.76)), (117.1, 472.01) on E_bottom (was (150.25, 472.01)); old values,
method, readings in the notes. Doubtful: at 45 deg the mirror lies 13.7 outside the old arc (in the black on the crops:
~8 beyond B.Cu's black cut, 12 beyond B.Mask's). The alternative R 138.4 is 4.9 wider than the old arc at 45 deg; H5's
land then 6.5 from the edge (below the fabs' 7.87 / 9.84).

**Consequences (mirror):** H5's land 12.89 from the edge (was 2.45), hole edge 20.76 (was 10.31); `edge_H5` commented
out in `rules/step8.yaml` (note, old line kept); `edge_clearance` stays 3.75 (comment updated in board.yaml); smallest
copper-to-edge H5's land 12.89, then In1's plane 16.46 (top-right); the corner's pours 16.6-17.7 (B.Cu 17.72, was
4.16). The variant files still name `edge_H5` in their notes. Self-check (`--work ol9`): no PROBLEM lines, readback 0,
DRC 0 / 0 / 3 excluded; zone fills as the baseline (594 pieces).

**Crops** `work/C/views/ol9/` (photo | old | new | new + the R 138.4 crosses, H5 included): `ol9_B.Cu.png`,
`ol9_F.Cu.png`, `ol9_In2.Cu.png`, `ol9_F.Mask.png`, `ol9_B.Mask.png`, `ol9_B.Mask_4Bottom2.png`, `ol9_F.Mask_1Top.png`,
`ol9_F.Mask_3Top2.png`.

## Round 2: the user's choice, the visible corner (2026-11-30)

The user (from `ol9_B.Cu.png`): **the visible corner, R 138.4** (not the mirror). ol9 (16 tool calls): E_bl = R 138.4
about (138.4, 333.61), exactly tangent to E_left at (0, 333.61) and E_bottom at (138.4, 472.01) (fits the outermost
material of all 11 photos, rms 3.2; on the diagonal 4.9 outside the step-2 arc, at B.Cu's visible corner); the note
keeps R 150.25 and the mirror as history. Faithful: H5's land 6.48 from the edge (was 2.45), hole edge 14.4; `edge_H5`
stays dropped (>= 3.75; comments updated in `rules/step8.yaml`, `board.yaml`); smallest copper-to-edge H5 6.48, then
the corner pours B.Cu 9.10, F.Cu 10.22, In1 10.33.

**6a, H5's ring in the fab sets:** H5 got its own identical land type `footprints/MH_PTH_41_57_H5.yaml` (H4 unchanged;
`parts/holes.yaml` points H5 to it); the trims in `variants/jlcpcb.outline.yaml` / `pcbway.outline.yaml` (`pads`).
The cut **follows the edge's curve** (as D's P1 end pads), not a straight chord: straight, PCBWay's ring would be 3.67
at its narrowest (< its 4-mil ring). JLCPCB 0.2 mm: depth 1.42, narrowest ring 6.48, 19.7 mil^2; PCBWay 0.25 mm:
depth 3.39, narrowest ring 4.51, 69.6 mil^2.

Self-check: faithful `ol9` no PROBLEM lines, readback 0, DRC 0 / 0 / 3; `ol9_j` / `ol9_p` readback 0, no edge-clearance
findings (readback polygons 7.84 / 9.81: polygon approximation). Crops `work/C/views/ol9/` (photo | new line):
`ol9_B.Cu.png`, `ol9_F.Cu.png`, `ol9_In2.Cu.png`, `ol9_F.Mask.png`, `ol9_B.Mask.png`, `ol9_B.Mask_4Bottom2.png`,
`ol9_F.Mask_1Top.png`, `ol9_F.Mask_3Top2.png`; H5 per fab `ol9_H5_fabs_B.Cu.png`, `ol9_H5_fabs_F.Cu.png`.
