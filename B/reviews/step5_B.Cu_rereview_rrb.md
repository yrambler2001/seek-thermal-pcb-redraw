# Board B step 5: B.Cu re-review rrb (2026-12-01)

Opus; ~129k tokens, 50 tool calls. The re-reviewer's final message, saved by the orchestrator. Frozen build `--work rrb`;
check images `work/B/views/rrb/` (s1_vinldo(_bare), s2_camvcc16(_bare), s3_fcu_deadend(_bare), s45_tdo_tck,
s6_dogbone_c2(_bare), s7_ve012_ve013(_bare), s7_ve012_wide, s8_usb_pair, s8_vbus).

**All 8 spots ok** (none off by more than 0.5 along a run, no wrong class); trackcheck: no EXTRA JOIN, nothing loose
except the expected. Raw readings, design after the arrow (B.Cu +0.2, F.Cu -0.2).

1. VIN_LDO links (w 6.5): U1.3 -> C14.1 9 cuts x 469-477, 6.15-6.49, mean 6.28 -> 6.48, axis y 240.79-240.89 (drawn
   240.945); U1.4 -> L27.1 7 cuts x 469-475, 6.10-6.46, mean 6.25 -> 6.45, axis y 266.24-266.42 (drawn 266.535, ~0.2
   off); C14.1 -> L27.1 10 cuts y 250-259, 6.09-6.40, mean 6.24 -> 6.44, axis x 495.39-495.54 (mean 495.45, drawn
   495.78: 0.33, under the 0.5 limit). Parallel, constant edges in the middles: 6.5 fits.
2. CAM_VCC16 off-angle segment: 18 horizontal cuts y 340-357 fit the drawn line (371.23, 358.6) -> (376.81, 339.21)
   within -0.11 / +0.12; the centre starts moving at y ~339.5; the vertical above 376.58-376.89 (drawn 376.81); the 45
   segment below 359 within -0.39 / +0.13; width ~7.4 across -> 7.6: mid right.
3. F.Cu GND dead end (w 6.69): 10 cuts at -45 deg 6.84-7.07, mean 6.94 -> 6.74; centreline x-y 378.42-378.58 (drawn
   378.48); the photo's end edge (623.105, 244.625), the drawn round end reaches (623.04, 244.56) (within 0.1); the finger
   above 4.56-4.68 (thin right); the 3-mil w 4.33 piece (607.1, 228.62) -> (609.25, 230.77) lies under the 6.69 round
   end.
4. TDO_SWO step at (881.55, 318.52): before 15 cuts 3.41-3.87, mean ~3.62 -> 3.82 (3.94); after: the diagonal 4.10-4.34,
   the vertical x 891.07 4.01-4.57, mean ~4.2 -> 4.4 (4.33); the step shows at x ~880 (3.52 at 878, 4.01 at 880); axes on
   the copper (x-y 562.9-563.1, x 890.96-891.19).
5. TCK_SWCLK step at (906.95, 287.51): before 11 cuts 3.35-3.84, mean 3.59 -> 3.79 (3.94); after 19 cuts on x 911.99
   3.84-4.41, mean 4.06 -> 4.26 (nearer 4.33); the step at the bend. Outside the fix: in the short bend piece drawn
   vertical at x 910.2 the photo's centre drifts 909.55 -> 910.62 (a gentle curve; local).
6. Dogbone U2.C2 -> VCE004 mid 7.48: the narrowest neck 7.95-7.98 at 35-55 deg -> 8.15-8.18 (mid band, below B's wide
   dogbones 8.4+).
7. VE012 - VE013 is pour (agree): the bar 14.9-15.2 tall at x 1246 / 1263 (rings 15.25), runs right, bends down at x ~1283
   into U4.7's GND pour; an edge scan down x 1286 (y 168-215) finds no edge.
8. USB pair and VBUS: DP 3.69-3.88, mean 3.75 -> 3.95; DM 3.59-3.93, mean ~3.77 -> 3.97 (3.94); centrelines unchanged
   on the copper (404.83-404.96 / 413.57-413.70; diagonals within 0.3); photo gap 4.88-5.03 raw = 4.79 design, drawn
   4.77 (the DRC's 0.1212 mm vs the 5-mil rule: the photo's own gap). VBUS 15 cuts 5.00-5.79, mean ~5.33 -> 5.53 (drawn
   5.51); axes y 186.34-186.53 (186.542), x+y 1280.72-1280.89 (1280.81), x 1107.38-1107.68 (1107.45).

Trackcheck: all B.Cu boxes no EXTRA JOIN, nothing loose; expected only: the F.Cu dead end TFC024 / TFC026 loose until
step 6, eastg54 not drawn yet (VE012 / VE013), westg03 open (GND C7.2 / VW023 + VW033: pour). DRC near these spots: only
those dangling items and the photo-gap USB clearances.
