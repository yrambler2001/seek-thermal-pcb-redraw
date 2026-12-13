# Board B step 6c: F.Cu re-review rrf (2026-12-01)

Opus; ~144k tokens, 63 tool calls. The re-reviewer's final message, saved by the orchestrator. Frozen build `--work rrf`;
check images `work/B/views/rrf/` (s1_corner, s1_corner_bare, s1_neck_zoom, s1_h5h9, zc_s1, s2_n8, s2_n8_bare, s2_stubs,
s2_spokes, s2_strip_top, s2_strip_end, zc_s2, s3_neck, zc_s3, s4_ve031, s4_ve031_fill, zc_s4, s5_vbus, zc_s5, s6_piece,
s6_neck, s6_neck_z, zc_s6). **All six spots ok**; trackcheck F.Cu 42 joined, 0 open / extra / loose. Design values unless
"raw".

1. **Bottom-left arc R 97.4 about (127.7, 342.89): ok.** Between H9 and H10 (x 93-100) the photo's edge on the arc within
   0.24-0.48 (photo 434.27-436.13 vs arc 433.90-436.27); free only x 91.5-101.2, else inside H9's / H10's clearance; the rest
   inside the H5 / H9 / H10 clearances but a 2.4-mil free stretch at (53-55, 406-408), bare on both. zonecheck MISSING
   (54.8, 441.3) 54 / (57.4, 411.2) 7 mil^2 = glare on H9's drill wall; not the arc's: MISSING 9.8 at H10's NE clearance
   (139.8, 433.4), EXTRA 15.8 (1.8 thick) along the bottom pull-back x 146-160.
2. **N8 strip / stubs: ok.** Strip axis 0.03-0.18 off at y 55-146, width mean 3.45 (3.21-3.71) vs 3.54, both ends in
   photo-shaped fill. Stub y 83.4: axis 83.38-83.49, width 2.71 vs 2.76, tip 848.24 / 848.28 drawn. Stub y 118.05: axis
   117.93-118.13, width 2.76 / 2.76, tip 831.87 / 831.88. R26.1 / L7.1 / C13.1 one E spoke each (photo y 65.85 / 100.50 /
   135.47 at x 806, 5.6 wide vs 5.91). No pour beside the y 83.4 stub's tip. Only land-corner slivers 4-10 mil^2.
3. **g17 neck x 1246.55: ok.** Photo centre mean 1246.61, width 4.37-4.62 (mean 4.49) vs 4.33; both ends open into the pour
   (6.2-6.3 wide at y 381 / 399); no EXTRA; MISSING 7.9 under VE034's ring (1226.4, 400) unrelated.
4. **J6 keep-out corner and VE031: ok, one note.** Corner radius 11.40-11.86 (mean 11.64) vs 11.5. VE031: copper reaches the
   ring from ~180 to 249 deg as drawn; the N gap piece within 1 mil. Note: a small dark pocket at ~201 deg, r 15.2 (x
   1129-1134, y 356-360) filled by the 198 / 216-deg spokes: EXTRA 16.2 mil^2, 4.0 thick (< 20, real laminate).
5. **VBUS link TFE011 7.87: ok.** Constant part x 1140.5-1143.5: photo 8.06 (raw 8.17-8.36); drawn 0.19 narrower, axis 0.22
   above (photo 134.13, drawn 133.91). Known places: the taper into VE008 (photo 10.8 at x 1132, 13.5 at 1128): MISSING 42.9
   at (1129.7, 140.7), 4.7 thick; the pour gap above (photo 8.59 at x 1132 vs the 6.89 rule): EXTRA 31.8, 2.0 thick, x
   1115-1137, y 121-126; below the taper the pour corner EXTRA 22.4, 4.2 thick at (1134.1, 147.8).
6. **g17 piece E of VCE011: ok, one note.** Edges photo / drawn: top 179.78-179.82 / 179.63, E 899.5-899.74 / 899.72, bottom
   215.04-215.08 / ~215.1, W VCE011's clearance radius 15.97 / 16.15; fills and joins through the neck (899-905, 166-171).
   Note: the neck's narrowest ~1.2-1.4 on the photo, ~2.8 drawn (J2.1's rounded clearance corner = the land-corner place:
   EXTRA 4.9 at (901.3, 171.9)); a 7.2 EXTRA corner at (898.7, 215.7).
