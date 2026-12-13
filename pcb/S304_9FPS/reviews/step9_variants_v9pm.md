# Board S304_half step 9: mask / silk variant drafter v9pm (2026-12-03)

Opus drafter v9pm (S304_full and S304_half; the full board's report, with the tool notes, is
`S304_full/reviews/step9_variants_v9pm.md`). Part files `S304_half/decisions/variants/jlcpcb.mask.yaml` (10 `mask`
+ 4 `graphics` entries) and `pcbway.mask.yaml` (2 `mask` + 4 `graphics` entries), LF. Measured on the readback of the private builds `v9pmhj` (JLCPCB)
/ `v9pmhp` (PCBWay), built with every part file present (main, v9pt's `*.tracks.yaml` (final), v9pzh's `*.zones.yaml`
(final), mine). Helpers in `work/sensors/g5v/v9pm/` (`mask9.py`, `solve.py` / `opt.py`, `merge.py` / `run_merge.py`;
outputs `m*_h*.txt`, `opt_hj.txt`, `merge_hp.txt`). The global files were not touched.

## Builds (final)

| build | readback | PROBLEM | DRC |
|---|---|---|---|
| `v9pmhj` JLCPCB | 0 differences | none | 0 / 0 |
| `v9pmhp` PCBWay | 0 differences | none | 0 / 0 |

trackcheck F.Cu 19 / B.Cu 60 groups joined, 0 open, 0 loose on both; B.Cu's one extra join (C11.1, X1.1, X1.4, V050:
the supposed X1 copper under the potting) is the faithful build's too (v9pzhf, g5phf). My entries change mask only (no
copper): the fills are the pour drafter's.

## JLCPCB (`jlcpcb.mask.yaml`)

**13a, land openings >= 3.5433 from other-net copper**: 12 openings below -> **0**; smallest after 3.5496 (C5.1), all
3.550-3.566. With the tracks drafter's nudges (L3.4-L3.7 1.88-2.07 -> 2.13):
- L3.4 / L3.5 2.130 from TB017 DATA3 along their tops -> 3.550: `[1.9, 0.48]` (across 1.9 -> 0.48, the ends keep 1.9;
  a uniform 0.48 keeps 11 % less);
- L3.6 / L3.7 2.13 (TB022 DATA4 / TB023 DATA5 past the outer ends' corners) -> 3.550 (0.48 all round); L3.8 2.611
  -> 3.551 (0.96); L1.5 2.991 -> 3.551 (1.34); L1.6 / L1.7 2.284 -> 3.554 (0.63);
- P3.2 3.265 from the MOSI teardrop past its outer end -> 3.565 (`[1.0, 2.0]`: the end 2.3 -> 2.0, across keeps P3's 1.0);
- C4.1 3.293 from TB055 CAM_VCC2 below its lower left corner -> 3.553 (`[1.9, 1.64]`: y only; x stays for the 5a merge);
- 2 new from the pour drafter's eased ZB01: C5.1 3.320 -> 3.550 (1.67), U4.5 3.520 -> 3.550 (1.87).
The arrays' openings shrink to 0.48-1.34 round the lands (the original's 4.28-4.47 gaps to these tracks: the fab's 3.54
dam needs it); crop `arrays_13a_jlcpcb.png`.

**12a**: no web between separate openings below 4.05 (R2.7 | C4.1 4.447 -> 4.462); the 5a spots merged (below).

**H1 (the orchestrator's item)**: v9pt grows H1's burnt land 64.0 -> 70.97 (JLCPCB's 0.15 mm ring); `{ref: H1, pads: [1],
mask: -1.585}` keeps both openings at the faithful d 67.8 (64.0 + 2 x 1.9; read back 67.76 on the polygon, land
70.92): the mask covers the land's new outer ring, as S206_half's H1.

## PCBWay (`pcbway.mask.yaml`; blue: webs >= 4.5, drawn 4.55; no 13a at PCBWay)

- R2.7 | C4.1 **4.447** (R2.7's upper right corner to C4.1's lower left corner, diagonal; not in the survey: its
  thin-mask test cannot see a gap between two convex corners) -> **4.555**: C4.1 1.9 -> 1.79 (the photo's C4.1 opening
  reads ~1 smaller at that corner; R2.7 as drawn). Crops `c4_r2_pcbway.png`, `c4_r2_jlcpcb.png`, `r2_c4_wide_before.png`.
- H1: land 64.0 -> 75.16 (v9pt, PCBWay's 1-oz medium ring); `{ref: H1, pads: [1], mask: -3.68}` keeps d 67.8 (read back
  67.76, land 75.11). Crop `h1_opening_pcbway.png`.
- No other web below 4.55 (P3 [1.0, 2.3] webs 6.50, the arrays 6.6); the 5a spots merged (below).

## 5a, the merges (both fabs): drawn as new mask graphics

The orchestrator's `variants.py` now adds a board graphic for a `graphics` entry with a new id; four new B.Mask graphics
per fab, `GMBV1`-`GMBV4` (into MW1 like the windows): the union of the openings closed with r = web / 2 + 0.005 (2.03
JLCPCB, 2.28 PCBWay; dilate, erode) minus the union, overlapping it by 0.1 (`merge.py`).
- **C4.1 | R2.6** (CAM_VCC19 both, joined by a 9-mil track; the photo prints one opening, the band as tall as R2.6's
  opening): web 2.56 (JLCPCB) / 2.67 (PCBWay, with C4.1's 1.79) -> `GMBV1`, a band 33.3 / 35.9 mil^2 between them
  (rounded ends r 2.03 / 2.28); 7.5 / 7.1 from TB055 CAM_VCC2. R2.6's own `[x, y]` opening could not have done it
  without growing its inner end ~4.6 where the photo has mask. Crops `c4_r2_jlcpcb.png`, `c4_r2_pcbway.png`.
- **The potting circle GMB02 | L1.3 / L1.4**: the circle's edge crosses L1.4's opening and passes L1.3's corner at
  ~33 deg (an acute mask tip 2.2 wide / 8.6 mil^2 (JLCPCB; 2.5 / 10.7 PCBWay) and 1.3 / 2.9 mil^2 beside it at L1.3;
  corner wedges 0.5 / 0.5 and 0.1 / 0.05 at L1.4) -> `GMBV2` (the tip filled: the web between L1.4 and L1.3 now ends in a
  rounded end at x ~428; 13.9 / 17.0 mil^2), `GMBV3` / `GMBV4` (L1.4's two wedges, 0.8 / 0.2). GMB02 itself (the
  fitted circle) is unchanged. The photo's web ends bluntly at x ~422: the fill moves its lower corner ~6 right (zoom
  level, the fab's 4-mil tip). 15.1 / 14.7 from TB003 CAM_FRAME. These three fills are simplified to 0.005 mil (at 0.02
  one 0.06 mil^2 crumb was left between the fill's edge and the circle's polygon). Crops `pot_l1_merged_jlcpcb.png`,
  `pot_l1_merged_pcbway.png` (before: `pot_l1_before.png`, the photo alone `pot_l1_photo.png`).
- Afterwards (`mask9.py`, pieces >= 0.05 mil^2): B.Mask 0 webs / 0 stubs below 4.05 / 4.55 on both fabs; only sub-0.03
  mil^2 crumbs 0.00-0.02 wide where the fills' polygon edges meet the openings' arc polygons (numerical, not mask).
  Rebuilt with every drafter's current part files: readback 0, DRC 0 / 0 on both.

## Left as is

- F.Mask (window GMT01): 22 corner wedges 0.17-0.77 wide (<= 1.09 mil^2) and 50 slivers along the outline arcs:
  zoom-level, the original's window. The bond lands' 1.47 gaps lie inside the window.
- Silk: `silk_min_line` widened 0 shapes on both fabs (texts kept; U3's dot d 0.38 mm).
- No DRC item left for the other drafters (both fabs 0 / 0).

## Crops (`work/S304_half/views/v9pm/`, photo | variant drawing, crosses on the spots)

`arrays_13a_jlcpcb.png`, `c4_r2_jlcpcb.png`, `c4_r2_pcbway.png` (merged), `h1_opening_pcbway.png`,
`pot_l1_merged_jlcpcb.png`, `pot_l1_merged_pcbway.png`, `pot_l1_before.png`, `pot_l1_photo.png`, `r2_c4_wide_before.png`
(before).
