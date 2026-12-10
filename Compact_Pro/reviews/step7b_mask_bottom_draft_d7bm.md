# Board C step 7b: bottom mask, drafter d7bm (2026-11-29)

Opus; ~321k tokens, 144 tool calls. The drafter's final report (saved by the orchestrator):

**Files**: `graphics/mask_bottom.yaml` 11 filled polygons on B.Mask, GMB01-GMB11 (every edge measured on the registered
photo, + mask shift (1.54, -0.48)); `parts/bottom_east.yaml` one change: U2 `mask_pads: {A1: 3.78}` (evidence in the
note). No PROBLEM line, readback 0.

**Windows** (crops `work\C\views\d7bm\ov_*.png`):
- **X1 (GMB01)**: one outline round the 4 lands + both necks (real openings: the copper in them reads much brighter
  than traces under the mask, both photos). Top neck to C20.2: right edge a clean 45-deg line, left edge near-vertical
  where the XTAL1 trace ends under the mask; bottom neck to C21.1 ~7.3 wide; the right edge steps in 1.8 at y ~117 where
  the VDD pour begins (real, drawn).
- **L3 (GMB02)**: both bottom tabs and the uneven top (rises to 182.9 over L3.8's trace, a bump over L3.1's corner tab;
  the tabs / raised parts follow the lands' corner tabs); on this part the registered photo reads ~1.5 lower in y than
  the survey's numbers.
- **U4 (GMB03)**: one rectangle round all 7 lands, 4.5 beyond the side lands (mean); height = the EP's + 0.65 per side,
  but ~0.9 higher than the EP (doubtful).
- **U6 (GMB04 / 05), L5 (GMB06 / 07), L2 (GMB08 / 09)**: one window per land column (L2's bottom edges over copper:
  taken in gray).
- **R2 (GMB10)**: one window with the web stubs cut out (they show at 1x; right stubs ~16 long, 2.2-2.9 wide; left ones
  short bumps).
- **R3 (GMB11)**: a window after all: webs separate the lands within each column, but a ~10-wide bare-laminate channel
  runs the full height between the columns (the lands' own openings would leave a 4.2-wide mask strip): one outline with
  the 2.8-wide webs cut out.

**Land openings**: U2.A1 d 22.33 / 22.13 on the two photos -> 3.78 (centred, now matches; A2 21.2 / A3 20.3 stay in the
class: row growth); R9.1 / R8.1 x 3.74 / 3.66 vs 3.0 (0.7 per side, high zoom only: not changed; R9.2 3.78 too); C5.2 /
C17.2 not changed: on the registered photo their bottom sides are 1.7 past the land (the survey's 0.35 came from the
unregistered photo's ~1.3 y offset), y ~2.0 like the other 0402s there (1.9-2.5); no other bottom opening shows wrong.

**DRC**: the known 63 unchanged; + 54 rear `solder_mask_bridge` from the 11 windows (R3 13, L3 7, U4 6, L2 9, L5 8, U6
6, X1 3, R2 2): shared windows join lands / traces of different nets as on the original (step 8).

**Maskcheck B**: before (no silk) WHITE 1055 blobs / 49,158 mil^2, OPEN+ 29,615; windows added 957 / 39,345, OPEN+ 33,181;
final incl. the bottom silk WHITE 31,268, OPEN+ 33,262. WHITE -9,800 from the windows alone; the rest mostly silk and
bright copper edges under the mask; the OPEN+ rise = bare laminate inside the windows (the tool cannot tell it from mask
on C); per-window boxes: laminate, edge reflections, silk outside: no misplaced edge.

**Doubtful (photo coordinates)**: U4's window ~0.9 higher than the EP (top 1.56 above it, bottom 0.26 above its bottom
edge; drawn as measured with the shift); X1's top neck's left side (962, 50-59) curved / blurred by the mask over the
trace at y ~52.5; L3's top over L3.8's trace (x 1018-1028) taken where the silver starts (183.0: no saturation edge over
copper); L2's window bottoms (y ~287) gray + 0.4. Not drawn: window corners r 1-2 (square), R2 / R3 web ends rounded
(square), a 0.6 dip in X1's top edge at x 920-938.
