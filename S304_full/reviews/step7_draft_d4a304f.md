# S304_full step 7 draft (mask F + B, silk, B.Fab) -- drafter d4a304f, 2026-12-03

Brief: `S_d4a_common.md` + the S304_full part (the user's G4 answers). Private build `--work d4a304f`: no PROBLEM line,
readback 0 differences. Helper scripts (they only batch `measure.py` / read the build's readback):
scratchpad `d4a304f/` (`openings.py`, `tpcircles.py`, `fedges.py`, `window.py`, `labcuts.py`, `inkprof.py`,
`inkedge.py`, `labfit.py`, `gbox.py`). Crops: `work/S304_full/views/d4a304f/`.

## Files and entries

| File | Entries |
|---|---|
| `decisions/board.yaml` | `mask_expansion: 3.1` (the only key added) |
| `decisions/parts/bottom.yaml` | `mask` on P3 (2.6), U2 (0.7), TP18 (0), each with a comment line |
| `decisions/parts/top.yaml` | `mask: 0` on U3 (its lands lie in the F window) |
| `decisions/footprints/MH_PTH_94_146.yaml` (H1), `MH_PTH_68_87.yaml` (H3) | pad `mask: 0` (mask-defined lands) |
| `decisions/graphics/mask_top.yaml` (new) | GMT01: the one sensor-side window (33 points) |
| `decisions/graphics/mask_bottom.yaml` | not written: the component side has no window |
| `decisions/labels/bottom.yaml` (new) | 34: 16 printed, 18 hidden (TP1-TP18) |
| `decisions/labels/top.yaml` (new) | 6 hidden (U3, H1-H3, TH1, TH2: the sensor side prints nothing) |
| `decisions/graphics/silk_bottom.yaml` (new) | GSB01-GSB04: "PCB2436", "REV", "3", U2's pin-1 dot |
| `decisions/graphics/fab_bottom.yaml` (new) | GFB01-GFB06 on B.Fab: UL mark, "JK", "1", triangle, "94V-0", "1320" |

No file in `sensors_common/footprints/` was touched.

## Mask openings (B.Mask, HSV saturation, thr 120; the fab's B shift (-0.26, -2.09) taken out)

- **Board default 3.1** = the median of the clean land margins: TP1-TP17 circle fits (measure.py circle, 17) r 12.04-12.73 on
  d 18.3 -> **3.22** (2.89-3.58; opening centres -0.24 / -2.12 from the lands = the fab shift); L1-L3 long sides (9
  profiles per side, both sides clean, n 8) **3.08 / 3.13 / 2.77**, cuts 2.8-3.3; 0402 x **2.89** (2.51-3.00, n 6), y cuts
  3.1-3.5; R2 x **2.74** (n 4), y cuts 3.2-3.4. H2's B opening and TH1 / TH2 (B and F, F 3.13 / 3.25 survey) sit on their
  photo edges at 3.1 (crops `b_h2.png`, `b_th1.png`, `b_th2.png`, `f_th2.png`).
- **P3 2.6**: long sides 2.61 (2.28-2.68, n 13); its ends read 3.0-3.4 (0.4-0.8 short, not at 1x).
  **P3's ~0.9 lower centre (dy -1.16 vs -2.09): accepted as a known difference** -- KiCad centres a land opening on its
  land; the strip is ~0.9 thick, below maskcheck's 1.5 tolerance (no blob listed), ~2 px at 1.9 px/mil (`ov_B.png`,
  `b_p3.png`). Not polished.
- **U2 0.7**: the openings hug the lands: x 0.66-1.72 per side (median ~1.3), y -0.83..+0.36 (~0); 0.7 = the mean
  (survey ~0.5-1.0). The board's 3.1 was ~2.4 too large at 1x (`b_u2.png` -> `b_u2b.png`).
- **0 (mask-defined)**: H1 / H3 (their lands are the openings, step 2) and TP18 (the contact = its opening, step 3; cuts
  25.93 x 26.04 on d 25.2). **U3 0**: all bond lands lie in the F window (as B / C).
- Vias: tented both sides (board.yaml); the 6 in the F window open with it. V014 / V015 sit half in P3.MP's openings (the
  MP openings cover their lower halves: nothing extra).

## The F window (GMT01; F.Mask = the F.Cu photo, S thr 120; design = photo + (0, 1.6))

One simply connected window: the cream field round H1 / H3, the die / bond-land window, and the olive edge bands (copper
pulled back, no mask) run to the outline, so the polygon follows the outline there (top edge, bottom edge, right edge, the
BR arc at 5-degree steps). Sides from measure.py edgeline fits (rms 0.05-0.45): left of the top band x 276.73; a 45-deg
step to the die window's left side x 263.96 (cuts H2's gap ring as printed); bottom-left 45-deg corner; die window bottom
y 419.40 photo (421.00 design); the 45-deg diagonal x - y -28.13; the bottom block's right side x 430.79 to the bottom
edge; the right block's bottom y 446.15 photo (447.75; the fit tilts 0.4 deg, drawn level, +-0.7 at the ends); its
45-deg corner; its left side x 513.95; the 45-deg diagonal x + y 740.35; the top-right block's left side x 568.30 to the
top edge. Inside: V002, V003, V060, V063, V065, V066, H1, H2's ring, H3, U3 and its 23 lands. TH1 / TH2 keep their own
openings (keyhole necks masked). Crops `ov_F.png`, `f_win_l.png`, `f_win_top.png`, `f_win_bl.png`, `f_edge_bl.png`.
(Note: the survey's "die window bottom y ~425-428" reads 419.4 on the photo.)

## Silk (B only; silk shift 0) and Fab marks

Ink measured with measure.py cut on B.Mask, gray thr 152 (the 50 % point, ink ~233 / mask ~72), batched; copper-edge
glint lines (~1-1.5 wide, gray up to 247, as bright as ink) and opening rims left out by reading the plateaus.

- **Designators (16)**: C1 C2 C5 C4 C7 C6 (left column), C9, R5, C3, U2, R1, P3, L1, L2, L3, R2; along y, rot 90, mirrored.
  **Class measured: printed cap ink 15.6** (clean labels 15.05-16.2: L1 15.78, L2 15.13, L3 15.05, U2 15.65, R1 15.35, C9
  15.84, R5 15.30, P3 16.2), strokes 4.5-6.0 -> drawn h + t = 15.1, **h 12.08, thick 3.02** (KiCad's 25 % cap; 2.85-2.98
  where w < h), w per label 11.4-13.1 so each drawn string has the printed length - 0.5 (19.4-24.05 printed). The survey's
  h 12.4 / t 3.1 came from ink 16.0 at another threshold: mine is 0.4 smaller. Drawn boxes on the targets within 0.05
  (readback). Hidden: TP1-TP18 (bottom), U3, H1-H3, TH1, TH2 (top).
  Doubtful: **C3**'s start (its C is clipped round V009: start = end - the class length); the left column's caps (C
  clipped round V026 / V035 / V043 / V049 / V055 / V059, the cap side merges with the Cn.2 opening rims) and R2 (R by
  V056): cap line = measured baseline - 15.6. The drawn C's cross those tented via rings (not drawn clipped, as C).
- **Board text**: "PCB2436" (ink x 215.2 .. 256.4 = cap 41.2, y 232.9 .. 458.0) and "REV 3" (x 261.9 .. 303.1, y 270.0 ..
  420.8); strokes 6.9-8.2 (median 7.5) -> h 33.7, thick 7.0. **"REV 3" is drawn as two texts "REV" + "3"**: the
  original's space is ~16 wide, KiCad's narrower; one text put the V 4-8 and the 3 5-9 mil off their prints (SILK+ 238
  mil^2 at the V). Both lines' ends sit on the print within 0.1; inside "PCB2436" the letters differ by 2-4 mil (the
  original's wide filled sans vs KiCad's stroke font, as B's board text). Crop `ov_txt.png`.
- **U2's pin-1 dot (new; the survey missed it)**: a round ink dot d ~10.6 at (577.0, 63.2) next to U2.1 (OUT), on B.Mask
  and on the parts-on photo @NoEpoxy (`b_u2dot.png`, `b_u2dot_ne.png`): GSB04, d 10.1, as the circle minus the corner over
  U2.1's opening (0.1 clear; the full circle raised a silk_over_copper item).
- **Fab marks on B.Fab** (`ov_fab.png`): the UL mark traced (36.65 x 55.9, one outline with its notch, wedge and slit),
  "JK" (cap 26.75), "1" (27.2, printed ~9 after the K: its own text), the filled triangle (sides by edgeline, rounded tip
  / corners chamfered), "94V-0" (cap 23.9), date code "1320" (cap 29.85, plain digits). KiCad texts at the printed boxes
  (readback within ~0.3).

## Checks

- **DRC** (`draw.py S304_full --work d4a304f --drc`): 232, 0 unconnected = **199 solder_mask_bridge, all GMT01's** (the F
  window: tracks 95, vias 27, bond lands 61, the holes H1 / H2 / H3 7, zones / teardrops 9; none on B) + **16 text_height + 16
  text_thickness** (the 16 designators under KiCad's default 0.8 mm / 0.08 mm; the board text passes) + **1 via_dangling**
  (V057, the g4 baseline). Nothing else new.
- **maskcheck B** (frame classes): WHITE 651 blobs / 44602 mil^2: the fab marks (B.Fab by decision, ~5500), copper-edge
  glints under the mask (thin, merged), the epoxy-residue band along the right edge x ~691-733 (1878) and the BR corner
  (2902; mask under a grey haze / damage), the scraped BL corner (972), the original's bolder glyph strokes (3-4 thick).
  **OPEN+ 43 / 510**: 40 at the L1-L3 lands' outer (trace) ends (4-18 mil^2, ~2.5 thick: the photo opening ends ~0.3-1.3
  past the drawn land there, 2.6 at the inner ends, 3.1 on the long sides; one expansion per land, the long sides win; a
  land-shape matter for step 8's optional L land drafter -- **known difference**), U2's diamond 30, TP18 21 (below), one
  4-mil^2 speck at P3. **SILK+ 27 / 857**: PCB2436's letters (font), designators <= 15 each.
- **maskcheck F**: WHITE 284 / 22323 (glints, the filed BL corner / right side beyond the edge); OPEN+ 21 / 6238 = the
  olive edge bands read S 100-128 (h ~40) > the frame's smax 120. With an olive class `--dark 50 135 165`: OPEN+ 14 / 451
  (die colours on the die strip, edge chips). SILK+ 0.
- Overviews: `work/S304_full/views/d4a304f/ov_F.png`, `ov_B.png` (+ `mc_F.png`, `mc_F_dark.png`, `mc_B.png`,
  `mc_B_text.png`).

## For the orchestrator / the user

1. **U2's pin-1 dot** is printed (missed by the survey): drawn as GSB04.
2. **"REV 3" as two texts** ("REV", "3") so each sits on its print (KiCad's space is narrower).
3. **TP18 sits 2.1 off its design position**: its land (mask-defined) was placed at the PRINTED opening (B.Mask circle
   (483.39, 555.90) r 13.05 on the land (483.37, 555.83)), so the tools' fab shift moves its drawn opening 2.1 up off the
   print (OPEN+ 21 at its bottom). Fix (step 3's `at`, not my key): TP18 at (483.65, 557.99) = print - shift; no copper
   effect (pour contact).
4. **P3's 0.9 offset** and **L1-L3's outer ends** (~2.5): known differences, zoom level.
5. `frame.yaml maskcheck F.Mask` could take `dark: {hmax: 50, smax: 135, vmax: 165}` (the olive bands) -- not my file.
6. Step 8: `mask_windows_allow_bridges` (199 on GMT01), text minimums at the designator class (h 12.08 = 0.307 mm, thick
   2.85-3.02 = 0.072-0.077 mm), V057's exclusion.
