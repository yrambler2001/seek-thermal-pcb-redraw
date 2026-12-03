# S304_half step 7 draft: solder mask (both faces), silkscreen, Fab marks -- drafter d4a304h (2026-12-03)

Brief: `S_d4a_common.md` + my part (everything: mask F and B, silk, B.Fab). Private build `--work d4a304h`
(`work/S304_half/drafts/d4a304h/`). Helper scripts (report-only: they batch profiles at points / segments / boxes I chose
on crops): scratchpad `d4a304h/` -- `openings.py` + `summ.py` (land openings, adapted from the survey's), `edges.py`
(edge segments, crossing met first from the open side), `rays.py` (circle edges), `inkbox.py` (printed ink boxes),
`labels_gen.py` / `gbox.py` (drawn vs printed boxes from the readback), `hsv.py`, `prof.py`.

## Files and entries

| File | Entries |
|---|---|
| `decisions/board.yaml` | `mask_expansion: 1.9` (the only key added; comment with the evidence) |
| `decisions/parts/bottom.yaml` | `mask:` on 6 parts: P3 1.0, TP1 2.4, U2 / X1 / C11 / R1 0 (only that key added) |
| `decisions/graphics/mask_top.yaml` | GMT01: the sensor side's open area, one polygon (93 points) |
| `decisions/graphics/mask_bottom.yaml` | GMB01 U2's window (rectangle), GMB02 the potting circle |
| `decisions/labels/bottom.yaml` | 23: 20 printed, 3 hidden (X1, C11, R1: under the potting) |
| `decisions/labels/top.yaml` | 5, all hidden (U5, H1, H2, TH1, TH2: the sensor side prints nothing) |
| `decisions/graphics/silk_bottom.yaml` | GSB01 "PCB1887", GSB02 "REV 3", GSB03 "QVGA", GSB04 U3's pin-1 dot |
| `decisions/graphics/fab_bottom.yaml` | GFB01 UL, GFB02 "JK1", GFB03 the triangle, GFB04 "94V-0", GFB05 "1519" (B.Fab) |

No footprint file touched (no `mask:` needed in the board's own footprints; the shared ones untouched).

## Land openings (B.Mask = 4_Bottom_No_Components; design = photo - (0.4, 1.1))

Per land, the opening edge on the HSV saturation channel at 120 (9 profiles per side), expansion per axis = (opposite
margins) / 2 where both sides are clean (6 of 9 profiles within 0.6 of the median):

| Type (parts) | n axis pairs | x / y expansion | Decision |
|---|---|---|---|
| all but P3 / windows / round lands, pooled | 58 | median 1.96, mean 1.94, IQR 1.63-2.11 | **board default 1.9** |
| `SMD0402_19x19_P1.0mm` (C1-C5, C8, C10, C13, R5-R7) | 17 | x 2.0 / y 1.35 (C's 1.45, R's 2.0) | default |
| `ARRAY0804_8P_L23` (L1-L3) | 19 (y) | y 1.86 (1.36-2.11); x spoilt by the drawn land's long outer ends | default |
| `USON8_4x3_P0.8` (U3) / `SC70-5_S` (U4) / `ARRAY0804_8P_A` (R2) | 4-7 each | 2.2 / 1.6, 2.45 / 1.5, 2.15 / 2.0 | default |
| TH1 / TH2 (`MH_PTH_42.6_60.9`), circle fits | 4 | F 1.92 / 1.63, B 1.82 / 1.96 (r 32.08-32.41 on 30.45, rms 0.22-0.27) | default |
| `DF40C_24DP_P0.4` (P3) | 22 (y) | **y 1.04** (0.81-1.44), x ~2.1 | **P3 `mask: 1.0`** (the y web, 6.5 as the photo) |
| `TP_D18.3` (TP1), rays 0-240 deg | 25 rays | r 11.2-11.8 (median ~11.55) on land r 9.12 -> 2.4 | **TP1 `mask: 2.4`** |
| U2 (X2SON4), X1, C11, R1 | - | lands inside the windows | **`mask: 0`** (the window is their opening) |
| H1 (burnt on both faces), H2 (NPTH) | - | B unreadable (scorch); F inside the window | default |

The y openings read ~0.5 smaller than the x ones on most types: one KiCad margin cannot follow it; 1.9 is the middle
(~1 mil under the sister S304_full's 3.0, as the survey found). The survey's 1.8 vs my 1.9: within noise.

## Windows

- **F (GMT01)**: the open area (cream bare-copper pour, the olive copper-free circle with the die and the 23 bond lands,
  the bare laminate edge strips), traced from 40 measured edges (E1-E20 round the left masked block, G1-G20 round the
  right one; S 120, first crossing from the open side; medians of 8-191 profiles, iqr mostly 0.1-0.7), 45-degree edges as
  x +- y, the slanted lower-right edge of the U as a line fit (36.7 deg, rms 0.30), the tab round the via at (591, 433)
  with its three 45-degree chamfers (found by maskcheck), the window run to the outline (corner arcs as points).
  Design = photo + (0.24, -0.42). Inside: the 6 open vias V001, V002, V012, V052, V067, V068 (checked: exactly these
  6 via centres lie inside, no via ring crosses the outline), H1, H2, the die. TH1 / TH2 lie in the masked left block
  with their own openings.
  **The brief's "window with holes" does not apply on this photo: no masked island stands free.** The survey's islands
  3 and 4 (the U-shaped block) join the top-right block 2 through a mask neck x ~600-618.5, y 150-213, and island 5
  (the V054 block) joins the left block 1 through a mask band x 427-449, y 496-508 (HSV there h 101-106, S 178-189 =
  mask; crops `F_right.png`, `F_lowmid.png`); blocks 1 and 2 touch the board edge (the edge strips are mask: h 104-108,
  S 173-194). So GMT01 is one simple polygon, no `holes:`. The thin light line at (625-645, 130-155) is a copper edge
  under the mask, not an opening.
- **B U2's window (GMB01)**: rectangle 571.9 .. 617.21 x 61.2 .. 124.32 (photo edges 572.3 / 617.61 / 62.30 / 125.42,
  25-102 profiles each); margins to U2's lands 3.0 / 4.2 / 4.5 / 2.6.
- **B potting circle (GMB02)**: centre (363.52, 128.93) r 115.54, from the clear 240-deg arc (rays every 5 deg, S 110:
  rms 0.74; S 100 / 120 within 0.4 in r). ~3 inside the B.Cu keep-out ZB03 (r 118.59). Open inside: X1 / C11 / R1's lands,
  the bare traces, V001 / V008 / V009 (the 3 vias inside: checked).

## Silk (B.SilkS; silk shift 0: design = photo) and Fab

All texts turned 90 deg, reading top to bottom in top view: rot 90, mirrored (proved on the build's overlay turned to
the readable view: `T_U3r.png`). Ink boxes from batched row / column profiles (grey >= 185, S <= 95, lands / via discs
left out); `at` from the trial builds' readback so the drawn glyph box sits on the printed box (final readback: every
designator centred within 0.01; via-hidden ends aligned on the other end: C3, C10, R7 end, P3 start).

| Text | Printed ink | Class (size [h, w], thick) | Remarks |
|---|---|---|---|
| 20 designators | cap 19.5-23.75 (clean median 21.25), 2-glyph length median 29.6 | [16.75, 16.0], 4.0 (KiCad's 25 % cap) | C8 (blob round via V003), R6 / C5 smudged (step 3 names) |
| TP1 (20th) | blob x 169.25-197.0 / y 419.5-467.0 | the class, start on the blob's start | **not in the survey's 19**: read T-bar, P, 1 (3 glyphs, as long as C13) -- doubtful reading |
| PCB1887 | x 197.0-239.75 / y 201.25-415.25, stroke 8.15-8.7 | [34.55, 32.0], 7.7 | drawn box on target within 0.1 |
| REV 3 | x 247.0-289.25 / y 251.0-394.25 | [34.55, 33.35], 7.7 | the printed space is wider than KiCad's: w per line |
| QVGA | cap 516.75-574.25 / y 436.25-622.25 (read on 1_Bottom: on 4_Bottom the A is scorched), stroke ~10.8 | [47.2, 50.4], 10.3 | glyphs land within ~1.5 of the printed ones |
| U3's pin-1 dot | circle fit (197.68, 467.81) d 14.5, box 16 x 16.5 | filled circle d 15.0 at (197.7, 468.3) | board graphic |
| UL / JK1 / triangle / 94V-0 / 1519 (B.Fab) | read on 1_Bottom (UL burnt on 4_Bottom) | texts at the printed boxes; triangle a polygon | the UL logo's raster shape not traced (two letters at its box, as B's logo letters) |

## Checks

- `draw.py S304_half --work d4a304h --drc`: no PROBLEM line, readback 0 differences. **DRC 226 = the g4 baseline 7**
  (H1 annular 1, the 6 L-array clearances, unchanged) **+ 199 solder_mask_bridge** (the original's shared windows: F
  window 180, potting circle 13, U2's window 6; no land-to-land bridge from the 1.9 expansion) **+ 20 text_height
  warnings** (the designators' 16.75 < KiCad's default 31.5 minimum; step 8's `min_text_height`, as B / C). No other item
  (a silk_overlap of TP1's label with the U3 dot in a trial was removed by putting TP1's start on the blob's start).
- `maskcheck.py S304_half F`: the board's class (smax 120) reads the window's olive bare laminate (h 24-29, S 104-150)
  as mask: 64 OPEN+ / 6866 mil^2, all in that laminate. With a dark-laminate class (`--dark 45 170 160`): **OPEN+ 18 / 476
  mil^2**: the bottom edge's last ~2 mil (x 130-234, 498-582: a blue band at the very edge, S 155-190, 2 mil wide: edge
  bevel / mask lip, the window kept to the outline as the brief says), the left edge (x < 1.5), the die's edge (glued on
  top), the U-tab's corner (13 -> fixed by the chamfers; now < 4). **WHITE 300 / 4841 mil^2**, all thin copper-edge glints
  under the mask inside the masked blocks (thick 2-4; the left edge strip x ~14, the clover reliefs, TH2's ring, the fan
  traces); none an opening. SILK+ 0 (no silk on F).
  **Suggestion for the orchestrator**: `frame.yaml maskcheck: F.Mask: {smax: 120, dark: {hmax: 45, smax: 170, vmax: 160}}`
  for the reviewer (I do not edit frame.yaml).
- `maskcheck.py S304_half B` (whole side, and boxes round U2's window, the potting, each text group, P3): **OPEN+ 29 /
  198 mil^2**, all 1.5-2.5 thick: the L1-L3 lands' outer ends (the shared land type's ends are longer than the photo's:
  the survey's optional step-8 land shape), U3 / C13's bottom ends (the y openings ~0.5 smaller than x), the potting
  circle's lower right (16). **SILK+ 37 / 897**: font shapes (QVGA's V 304: KiCad's V vs the original's straight-sided
  V; PCB1887's 1 / 7 / 8s 4-105), no misplaced text. **WHITE 1153 / 84243**: the two scorched patches round H1 / H2
  (13.5k each, exposed copper: damage), the fab marks' ink (on B.Fab, not drawn as silk: as decided), the flux residue
  under U3 (4.1k), the potting film spread past the circle's bottom (1.9k), the printed ink spread beyond the drawn
  glyphs (bold, bleeding ink: thick 4-10 round every text), the copper-edge glints along every trace, the bare bottom /
  right edge stretches (step 2's filed dips).
- Crops (`work/S304_half/views/d4a304h/`): overviews **`ov_F.png`, `ov_B.png`**; maskcheck pictures `mc_F.png` (with the
  dark class), `mc_B.png`; windows `chk_F_tab.png`, `F_right.png`, `F_lowmid.png`, `chk_B_U2.png`, `B_pot_raw.png`,
  `chk_B_potL.png`, `chk_B_potLL.png`; texts in the readable orientation `chk_silk_left_r.png`, `chk_silk_right_r.png`,
  `chk_silk_pcb_r.png`, `chk_silk_qvga_r.png`, `chk_fab_r.png`, `chk_silk_mid.png` (top view); P3 `chk_B_P3.png`.

## For the user / the reviewer

1. **F: no holes** (above): the islands-as-holes construct is not needed on S304_half; the window is one simple polygon.
2. **TP1's designator printed** (a 20th text, the survey had 19): doubtful reading of a smeared blob (`B_TPparts_r.png`,
   `chk_silk_left_r.png`); if it is not TP1's, hide it.
3. **The potting circle's lower half** cannot be read (translucent film over traces and pour; r 113-123 there) and its
   lower left reads r 120-122 at 140-155 deg (`chk_B_potLL.png`: potting spread over the mask, or the opening): the
   circle is fitted on the clear 240-deg arc.
4. **U2's window corner and the via (569.30, 54.80)**: in design the window's top-left corner covers ~0.95 mil of the
   via's ring (on the board the fab's +1.1 mask shift keeps them apart: photo clearance 0.2); counted in the window's 6
   bridges, left as measured.
5. **Damage not drawn**: exposed copper wedges where the mask flaked off pour slivers beside the potting circle (top
   left (290-330, 10-35), `chk_B_wedge.png`; one at its right), the scorched patches round H1 / H2, the flux residue
   under U3, the potting film past the circle.
6. The mask expansion is one value for both axes (y reads ~0.5 smaller than x on most types); P3's x ends are ~1.1
   shorter than the photo's per side with 1.0 (the y web governs).
