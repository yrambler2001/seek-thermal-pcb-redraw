# S304_full_27 step 7 draft (drafter d4a27, 2026-12-03): solder mask of both faces, silkscreen, B.Fab marks

Private build `tools\draw.py S304_full_27 --work d4a27 --drc`: no PROBLEM line, readback 0 differences, DRC 287 / 0
unconnected (below). Helper scripts (report only; measure.py's sampling, no contour extraction) in the scratchpad
`d4a27\`: `masklands.py` (land openings), `maskround.py` (round openings), `winedges.py` / `wintop.py` /
`wincorner.py` (the bond window), `p3ends.py`, `viatrim.py`, `prof.py`, `inkbox.py` / `rowruns.py` (ink boxes),
`textfit.py` (drawn glyph boxes from the readback vs the printed boxes). Crops: `work\S304_full_27\views\d4a27\`.

## Files and entries

| File | Entries |
|---|---|
| `decisions/board.yaml` | `mask_expansion: 1.82` (the only key added) |
| `decisions/parts/bottom.yaml` | `mask` on 8 parts: C1, C2, C4, C5, C6, C7 2.28; R1 2.19; P3 1.44 (comment lines with the evidence) |
| `decisions/parts/top.yaml` | U3 `mask: 0` |
| `decisions/footprints/MH_PTH_42_61.yaml` | `mask: 2.35` (TH1 / TH2) |
| `decisions/footprints/MH_NPTH_61_87 / _64_98 / _68_94.yaml` | `mask: 0` (H3 / H4 / H5) |
| `decisions/graphics/mask_top.yaml` (new) | GMT01: the bond-land window |
| `decisions/labels/bottom.yaml` (new) | 12 printed designators |
| `decisions/labels/top.yaml` (new) | 6 hidden: U3, TH1, TH2, H3, H4, H5 |
| `decisions/graphics/silk_bottom.yaml` (new) | GSB01 "PCB5103", GSB02 "REV1", GSB03 "QVGA" |
| `decisions/graphics/fab_bottom.yaml` (new) | GFB01 "XY-M4", GFB02 triangle, GFB03 dot, GFB04 "94V-0", GFB05 UL logo, GFB06 "2432" |

No `graphics/mask_bottom.yaml`: the component side has no window and no opening that is not a land's own.
`sensors_common/footprints/` untouched.

## Mask

**Edge definition.** On this board's blue mask the edge of an opening is a ~1 mil gradient of the HSV saturation
(laminate band inside the opening S ~45-65, finish S < 20; a pale thin-mask rim S ~105-130; mask S ~150-190). The edge
is taken at **S 110**, the 50 % point between the laminate band and the mask. D's survey used the same rule for the
same fab. Sensitivity: S 100 / 120 move the type values by -0.25 / +0.45. The fab's shift cancels in the per-axis mean
of opposite sides.

| Land type (parts) | n | Expansion drawn | Measured (S 110) |
|---|---|---|---|
| ARRAY0804_8P_D (R2, U1, U2, L3): **board default** | 64 axis values (32 lands) | **1.82** | median 1.82, mean 1.83, x 1.89 / y 1.76, range 1.02-2.72 |
| SMD0402_P36 (C1, C2, C4-C7) | 24 (12 lands) | 2.28 | median 2.28, mean 2.26, x 2.59 / y 1.85, range 1.21-3.31 |
| SMD0402_P39 (R1) | 4 (2 lands) | 2.19 | 2.11-2.33 |
| DF40C_24DP_P0.4_S27 (P3) | 56 (28 lands) | 1.44 | median 1.44 (x 1.44 / y 1.44), range 0.28-3.18; the webs then come to 4.37 (photo ~4.1-4.4) |
| MH_PTH_42_61 (TH1, TH2), both faces | 4 circle fits, 72 rays each | 2.35 | B 2.12 / 2.60, F 2.38 / 2.28 (rms 0.29-0.36) |
| MH_NPTH_* (H3-H5), both faces | 6 circle fits | 0 (mask-defined) | the finish annulus is the drawn land: B -0.38 / -0.30 / -0.31, F +0.02 / +0.09 / -0.18. The S crossing reads 0.3-1.7 outside because the thin mask over the pour copper is pale (D's survey: use the silver edge there) |
| SENSOR_23P_P0.24_S27 (U3) | - | 0 | the lands lie in GMT01 |

The survey estimated 0402 2.2-2.5, arrays 2.0, P3 1.6, TH 2.3 and H ~0. Its edge rule (S > 110 for >= 1 mil) read about
0.2-0.3 wider than the class edge, so the drawn values are 0.1-0.2 smaller than the survey's. The 0402 openings are
anisotropic on the photo (x 0.7 wider than y). KiCad has one value per pad, so the mean is drawn.

**F window GMT01** (sensor side, F.Mask = the F.Cu photo, fab shift (0, 0)):
- It holds U3's 23 bond lands and the laminate between them. No via lies inside it.
- It is a rectangle x 231.8 .. 448.8, y 263.3 .. 283.2, with round corners r 2.6. The survey had x 232.5 .. 448.8,
  y 263.3 .. 283.3, r ~3-4.
- Top: S 110 measured in the 22 gaps between the lands, median 263.30.
- Bottom: 231 profiles between the bond wires, median 283.18 (p10 / p90 283.05 / 283.39).
- Left: median 231.80.
- Right: 448.4-448.9 on the clean upper stretch. Lower down, the pale mask rim reads up to 450.3, but the dark laminate
  ends at ~449.
- The window is symmetric on the lands: +1.70 / +1.80 at the sides, +1.78 above, +3.37 below.
- Corners: TR r 2.81 and BR r 2.28; TL and BL are noisy.
- Below the window, a blue mask band and a darker strip run up to the die's edge at y ~289.5. That strip is the die
  attach, seen through: no opening there, and nothing under the die is guessed.
- The window is drawn as the photo's dark region (crop `chk_window.png`). Maskcheck in a box round it: 0 OPEN+.

**Vias**: all 62 tented on both faces (board.yaml, set before). No via graphic.

## Silk (B.SilkS, mirrored; silk taken as printed)

Ink boxes come from row / column profiles: gray >= 150 (the 50 % point between ink and mask) and S 22-100, runs >= 2 mil.
Each box edge is the median of the 3 outermost lines. Lines that run into trace shine are left out (shine has the ink's
colour), and so are via rims. On the cluttered designators the edges were read on zoom crops (+-0.5).

**Designator class: `size [21.0, w]`, `thick 5.25`:**
- Printed ink height of the twelve: 25.1-28.7, median 26.7 (the round C / 6 / 8 print 1-2 taller than R / L / 1).
  So h + t = 26.2.
- Printed stems are 5.5-6.8 wide, which would give 5.4 drawn. That is above KiCad's 25 % cap, so the stroke is
  0.25 h = 5.25.
- Where w < 21 the stroke is 0.25 w: C1 (w 20.24, t 5.06) and U1 (w 16.92, t 4.23).
- `w` is set per text so the drawn length = printed - 0.5. `at` is fitted to the readback: every drawn box sits on the
  printed one within 0.1 (length and centre).

| Text | Ink box (photo = design) | rot | Notes |
|---|---|---|---|
| R2 | x 202.15-249.35, y 95.65-122.05 | 0 | |
| C6 | 161.35-204.35, 151.55-180.15 | 0 | prints like "C8" (the 6 closed); drawn "C6" |
| C7 | 161.25-204.05, 186.95-215.15 | 0 | |
| R1 | 529.35-567.55, 164.85-191.15 | 0 | |
| C4 | 353.6-393.7, 147.3-172.4 | 0 | the smallest print; KiCad's 4 draws 1 mil taller |
| C5 | 277.8-327.1, 186.0-212.6 | 0 | printed round V004 |
| C2 | 380.3-423.3, 211.3-238.0 | 0 | printed round V008 and V010 |
| C1 | 386.0-423.3, 246.3-271.5 | 0 | V019 inside the C |
| U1 | 434.3-463.0, 326.5-357.8 | 90 | reads downward, as D's rot-90 texts; the U's lower arm is not printed; the printed "1" is narrow |
| U2 | 434.2-462.3, 409.7-449.5 | 90 | |
| L3 | 273.6-310.75, 423.0-449.75 | 0 | traces' shine runs under it |
| P3 | 523.3-562.6, 526.3-553.8 | 0 | over six traces |
| "PCB5103" (GSB01) | 253.25-402.10, 559.1-586.15 | 0 | `[21.45, 22.43] / 5.25`, centred |
| "REV1" (GSB02) | 284.55-370.65, 589.05-616.35 | 0 | `[21.45, 24.46] / 5.25`, centred under PCB5103 |
| "QVGA" (GSB03) | 330.1-480.9, 21.6-62.6 (the Q's tail to 64.3) | 0 | ink 41.0, strokes 6.4-7.9: `[34.0, 41.37] / 6.5` |

U3, TH1, TH2 and H3-H5 are hidden (labels/top.yaml): nothing is printed for them. The sensor side has no silk at all.

## Fab marks (B.Fab, not printed; as D)

- **"XY-M4"** (GFB01): box 31.75-173.50 × 269.05-308.00.
- **Triangle** (GFB02): three sides from measure.py edgeline (rms 0.11-0.35), corners 0.5 inside the ink.
- **Dot** (GFB03): d 12.1 at (194.9, 301.25).
- **"94V-0"** (GFB04): box 26.75-172.30 × 328.65-369.30.
- **UL logo** (GFB05): one outline of 70 points, traced from row runs every 1.5 mil. The R's d ~3.5 counter is not
  drawn (as D).
- **"2432"** (GFB06): box 51.35-200.30 × 385.45-444.90. Printed as seven-segment bars; drawn as KiCad text.
- **Fitting:** all three texts contain a 4, and KiCad's 4 rises 4.7 % of h above the cap line. So h = (height - 0.5 -
  t) / 1.047, and each drawn box matches the printed one within 0.15.

## Checks

**DRC** (`drafts/d4a27/drc.json`): 287 / 0 unconnected.
- The g4 baseline is unchanged: 71 clearance + 3 isolated_copper.
- New: **199 solder_mask_bridge, all at GMT01** (the bond-land window, between U3's lands and tracks of different
  nets). Step 8 handles them with mask_windows_allow_bridges, as B / C. The survey expected ~22, but KiCad counts every
  track segment.
- New: **14 text_height** (the 12 designators + PCB5103 + REV1 against KiCad's 0.8 mm default). Step 8 sets
  min_text_height.
- Nothing else new: no silk-over-copper, no text_thickness.

**maskcheck F** (whole side): WHITE 14.5k mil^2, OPEN+ ~0, SILK+ 0. What the WHITE is:
- the die region: its top strip, the bond pads, the bond wires below the window, the face reflection;
- bright pour-edge reflections under the mask (the thin red arcs);
- the board-edge strip, including the top tab remnant;
- a pale scuff blob in the mask at (182.6, 288.9), damage (`mcF_182_289.png`);
- the pale thin mask at H3's right rim (`mcF_618_76.png`).

Window box: 30 small WHITE (the bond wires, trace shine at the top edge), 0 OPEN+.

**maskcheck B** (whole side): WHITE 24.0k, OPEN+ 1.4k, SILK+ 2.6k mil^2.
- **WHITE:** the six B.Fab marks (~9k, not printed by design), the board-edge strips, copper-edge shine under the mask
  along the traces, and glyph interiors where the original's font is bolder than KiCad's.
- **OPEN+:** one-sided slivers <= 3.2 thick where a land's own mask shift differs from the board's (+0.50, +0.65).
  The largest is C1.1's bottom side (56 mil^2; that land reads y 1.25).
- **SILK+:** KiCad's letter shapes against the original's font: the 1s of R1 / REV1 / PCB5103, the U's lower arm in
  U1 / U2 (not printed), the Q's tail.
- Per text box: QVGA 0 OPEN+; R2 / C6 / C7 4 OPEN+ (46 mil^2, land edges); the middle group 25 OPEN+ (209 mil^2,
  land-edge slivers); R1, U1 / U2, L3, P3 0 OPEN+.

**Overviews for the orchestrator / reviewer:** `work\S304_full_27\views\d4a27\ov_F.png`, `ov_B.png`. Per-element crops
with the overlay:
- `chk_window.png`, `chk_R2C6C7.png`, `chk_mid.png` (C4 / C5 / C2 / C1), `chk_R1.png`, `chk_U12.png`
- `chk_L3P3.png`, `chk_QVGA.png`, `chk_PCB.png`, `chk_fab.png`, `chk_TH1_B.png`, `chk_H5_B.png`, `chk_P3inner.png`
- maskcheck maps `mc_F.png` / `mc_B.png`

## For the user / orchestrator to look at

1. **P3.11 / P3.13**: their openings run about 2-3 mil onto the tented rings of V037 / V041 (crop `chk_P3inner.png`).
   The photo cuts those openings back round the rings, which is D's `mask_via_trim` rule for the same fab. That is a
   `board.yaml` key, which I did not add. No other land opening reaches a tented via.
2. **The threshold choice**: the drawn expansions are at the S 110 midpoint. The pale thin-mask rim counts as mask.
   With the survey's rule, everything would be ~0.2-0.3 larger. Either way the difference only shows when zoomed in.
3. **U1's label** uses a thinner stroke (4.23) so that the short printed "U1" keeps its length (D's rule for narrow
   texts). The other option is the class stroke with the text drawn ~7 mil longer than printed.
4. **The original clips its silk round some tented vias** (C5, C2, C1 and the fab marks). This is not drawn; it is
   a fab note for step 9, as on C.
