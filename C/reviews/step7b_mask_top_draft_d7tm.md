# Board C step 7b: top mask, drafter d7tm (2026-11-29)

Opus; ~304k tokens, 129 tool calls. The drafter's final report (saved by the orchestrator):

**Files**: `C/decisions/graphics/mask_top.yaml` 2 entries (GMT01, GMT02; the header also lists what was looked at and
not drawn); `C/decisions/parts/top.yaml` one change: J2 `mask_pads: {MP: 2.3}` (evidence in its note). No PROBLEM line
from these files, readback 0 differences.

**Windows** (F.Mask, `measure.py`, crops; then + mask shift (0.56, 1.18)):
- **GMT01, U3's large window**: one 25-point polygon over the pour, the 23-land row and its stubs, joining H4's / H5's
  round openings (running 2.5 inside their circles). Straight edges (photo): top y 175.44, short top 143.02, left x
  58.83, right x 324.97, bottom 424.88 (each fit rms <= 0.2); top-left diagonal 41.06 deg (not 45), the slanted side
  105.48 deg into H4's opening; bottom-right corner ~30 deg from vertical (not the survey's 45-deg chamfer) then a step
  to x 320.7; bottom-left lobe: right side 101.8 deg, left side 72.75 deg up into H5's opening, bottom an arc fitted on
  16 points (centre (117.43, 351.91), r 97.10, rms 0.42) drawn as 12 pieces.
- **GMT02, U1's window**: rectangle (1182.36, 318.38)-(1227.21, 382.63) design (photo L 1181.8, R 1226.65, T 317.2, B
  381.45).

**Part level**: J2's tabs 2.3 per side (measured x 2.48 / 2.92, y 2.00 / 1.82); J2's contacts kept 1.6 (tops +1.0,
bottoms -0.3 vs the class: zoom 16 only); U5 kept 3.6 (corners r ~5-6 vs 3.6: ~1 mil at the corner, not visible on a
whole-part crop); L27.1 / C14.1 tops kept (the openings end at photo y ~246.3-246.8 = expansion 1.9-3.0; the survey's
4.3-8.5 read the pour's copper edge under the mask).

**Board ends: not drawn.** The mask stops 4.9 short of the left end and 6.0 short of the right end (over bare laminate,
no copper); the bottom shows the same at the right end (6.9 on B.Mask; its left end is hidden by the photo's black
cut-out); the long edges have mask to the edge. Read as the fab's clearance along the two routed ends (doubtful); if
wanted: bands x <= 5.45 and x >= 1366.37, full height.

**Doubtful**: U3 window top-right (325, 176-192) rounded r ~3-4 and 1-1.5 further in at y 182-191 (not drawn); its
bottom-right corner (325.5, 409.3)-(321.3, 416.6) rounded on the photo; its horizontal edges 0.19-0.23 deg off
horizontal (drawn on the axes, < 0.3 mil); U1's left edge bulges to ~1184 at y 343-356 (follows the trace outside; not
drawn); U1's corners r ~2; U1's top middle (x 1197-1209) 318.16 vs 317.2.

**DRC**: the known 63 unchanged; + 147 solder-mask bridges from the original's shared windows (145 GMT01: U3's lands,
stubs, teardrops of 18 nets in one window with the GND pour; 2 GMT02: a GND track inside U1's window): step 8 (exclude
or relax for the windows). Others' entries in the same build: 52 bottom-mask bridges, 69 text height, 67 text thickness,
1 silk over copper.

**Maskcheck F**: before (no windows / silk) WHITE 808 blobs 37,702 mil^2, OPEN+ 295 / 7,531; after (incl. 38 silk items
of d7ts) WHITE 731 / 16,804, OPEN+ 334 / 56,510. U3 box: the window's 12,187 WHITE gone (left: U3's label, slivers <= 28
of a light band of mask over copper); U1 box: 1,003 gone. OPEN+ left inside the windows (U3's adhesive residue 47,590,
the bare slot, the H4 / H5 clearance rings, U1's gaps: expected, the tool cannot tell laminate from mask over copper);
elsewhere silk, fab marks, trace reflections; no misplaced opening. Crops `work\C\views\d7tm\` (fin_gmt01, fin_gmt02,
fin_j2, mc_all).
