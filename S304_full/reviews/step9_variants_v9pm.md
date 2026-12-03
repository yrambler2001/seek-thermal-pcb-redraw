# Board S304_full step 9: mask / silk variant drafter v9pm (2026-12-03)

Opus drafter v9pm (S304_full and S304_half; the half board's report is `S304_half/reviews/step9_variants_v9pm.md`).
Part files `S304_full/decisions/variants/jlcpcb.mask.yaml` (24 `mask` + 2 `graphics` entries) and `pcbway.mask.yaml`
(11 `mask` + 2 `graphics` entries), LF. Measured on the readback of the private builds `v9pmfj` (JLCPCB) / `v9pmfp` (PCBWay), built with every part
file present at the end (main, `*.tracks.yaml` of v9pt (final), `*.zones.yaml` of v9pzf (its latest file), mine) and
the orchestrator's new `variants.py` (a `graphics` entry with a new id adds a board graphic).
Helpers in `work/sensors/g5v/v9pm/`: `mask9.py` (webs between openings, thin mask, 13a distances; after the survey's
`mask.py`), `solve.py` / `opt.py` (candidate openings modelled on the readback copper: land + e, or `mask xy` [x, y]),
`merge.py` / `run_merge.py` (the 5a fills), outputs `m*_*.txt`, build logs `build*_*.log`. The global files were not
touched.

## Builds (final)

| build | readback | PROBLEM | DRC |
|---|---|---|---|
| `v9pmfj` JLCPCB | 0 differences | none | 0 / 0 (1 excluded: EXF01 V057, as decided) |
| `v9pmfp` PCBWay | 0 differences | none | 0 / 0 (1 excluded: EXF01) |

trackcheck F.Cu / B.Cu on both: 18 / 46 groups joined, 0 open, 0 extra joins, 0 loose. My entries change mask only (no
copper), so the fills are the other drafters' (nothing gained or lost by these files). Mask (`mask9.py`, pieces >=
0.05 mil^2): B.Mask 0 webs / 0 stubs below 4.05 (JLCPCB) / 4.55 (PCBWay); only sub-0.03 mil^2 crumbs (0.01 wide) where
the 5a fills' polygon edges meet the land openings' arc polygons (numerical, not mask).

## JLCPCB (`jlcpcb.mask.yaml`)

**12a, webs between separate openings >= 4.05 (JLCPCB 0.10 mm on blue)**, the openings shrunk just enough:
- P3's 28 webs (rows of 0.4 mm-pitch lands 7.25 wide, gap 8.498; step 7's 2.6 left **3.298**) -> **4.058**: `{ref: P3,
  mask: [2.22, 2.6]}`, the openings narrowed across the lands only (2.6 -> 2.22), the land ends keep 2.6 (draw.py's `mask
  xy` polygon per land, as S304_half's P3). The photo's own webs read ~3.3.
- TP9.1 | L1.1 2.565 -> 4.061 (TP9 3.1 -> 1.60), TP3.1 | R1.2 2.603 -> 4.058 (TP3 1.64), TP12.1 | L3.5 2.985 -> 4.062
  (TP12 2.02). Each test land's opening shrinks (no solder fillet there; the photo's TP9 / TP12 rings read ~1-1.3
  inside the drawn ones at these webs, TP3 / R1.2 both as drawn: crops `tp9_l11_before.png`, `tp3_r12_before.png`,
  `tp12_l35_before.png`). TP7.1 | L1.6 (4.12) is above JLCPCB's limit and becomes 4.86 with TP7's 13a value.
- Narrowest web now 4.058; the L arrays' 4.235 webs stay (>= 4.05).

**13a, land openings >= 3.5433 from other-net copper**: 21 openings below before -> **0**; smallest after 3.5490
(P3.8 / P3.12), all 3.549-3.560. Value = the largest (0.01 steps) that passes; one value all round unless one axis can
keep its value (then an [x, y] pair):
- the probe's 13: L1.8 1.177 -> 3.557 (3.1 -> 0.72), TP5.1 1.618 -> 3.552 (1.16), TP8.1 1.677 -> 3.551 (1.22), H2.1
  1.958 -> 3.555 (1.51; F side in the window), R2.5 2.250 -> 3.550 ([1.80, 3.1]: the end only), TP11.1 2.536 -> 3.552
  (2.08), TP14.1 2.539 -> 3.556 (2.08), TP15.1 2.578 -> 3.555 (2.12), TP10.1 2.618 -> 3.555 (2.16), P3.8 / P3.12 2.639 ->
  3.549 ([2.22, 1.69]: the inner ends by TB025 GND), TP7.1 2.822 -> 3.560 (2.36), P3.6 2.839 -> 3.549 (1.85 all round:
  TB028 MCLK passes its corner diagonally);
- 8 new from the pour drafter's eased ZB01 GND pour (`jlc_neck_capcol` 6.4, `jlc_neck_R52` 6.2, `jlc_neck_C32` 6.05, the
  user's 2a): C1.1 / C2.1 / C4.1 / C5.1 / C6.1 / C7.1 3.320 -> 3.550 (pad 1 only, 3.1 -> 2.87), C3.2 2.970 -> 3.550
  (2.52), R5.2 3.120 -> 3.550 (2.67). Measured on the build with v9pzf's latest file (if its rules change again, these
  eight are measured again: ~2 tool calls).

**5a R5.2 | TP1.1 (FPA_EN both; the photo prints one opening): merged, both fabs.** The two openings overlap (0.62 at
JLCPCB with R5.2's 2.67, 1.05 at PCBWay) and left two mask slivers: JLCPCB 1.92 wide / 6.56 mil^2 at (647.0, 127.5) and
0.83 / 1.13 at (636.9, 125.8); PCBWay 1.98 / 6.75 and 0.81 / 1.15. Growing either opening could not remove them (a
rounded square and a circle meeting at ~24 deg keep an acute corner; R5.2's [x, y] would have to grow ~11 toward TP1 and
so also toward R5.1). Drawn as two new B.Mask graphics per fab, `GMBV1` / `GMBV2` (into MW1 like the windows): the union
of the two openings closed with r = web / 2 + 0.005 (2.03 JLCPCB, 2.28 PCBWay; dilate, erode) minus the union,
overlapping it by 0.1 (`merge.py`); 9.6 / 9.7 mil^2 in two pieces; afterwards no mask narrower than 4.05 / 4.55 there;
7.5 (ZB01 GND) / 23.4 from other-net copper. Crops `r5_tp1_merged_jlcpcb.png`, `r5_tp1_merged_pcbway.png`.

## PCBWay (`pcbway.mask.yaml`; blue mask: webs >= 4.5, drawn 4.55; no 13a at PCBWay)

- P3's 28 webs 3.298 -> **4.558**: `{ref: P3, mask: [1.97, 2.6]}`; P3.6 / P3.8 / P3.12 take the number 1.97 instead (see
  "KiCad" below; their ends 2.6 -> 1.97, 0.63, zoom-level).
- L1-L3's 21 webs 4.235 -> **4.555**: `[3.1, 2.94]` on each array (across 3.1 -> 2.94, the ends keep 3.1); L1.8 takes the
  number 2.94 (KiCad below); L1.6 `[2.66, 2.94]`: its outer end | TP7.1 4.124 -> 4.563 (the photo's L1.6 opening ends ~2.5
  inside the drawn one there, TP7's ring as drawn: crop `q2_l16_tp7_BMask.png` of the survey, `l1_webs_tp7_pcbway.png`).
- TP9.1 | L1.1 2.565 (2.725 with L1's 2.94) -> 4.560 (TP9 1.26), TP3.1 | R1.2 2.603 -> 4.557 (TP3 1.14), TP12.1 | L3.5
  2.985 (3.145) -> 4.561 (TP12 1.68).
- **H2 (the orchestrator's item)**: v9pt grows H2's land 80.33 -> 81.87 (PCBWay's 1-oz medium ring); `{ref: H2, pads: [1],
  mask: 2.33}` keeps its openings at the faithful d 86.53 (read back 86.49 on the polygon; the B opening 1.958 from
  TB001 CAM_MCLK as in the probe, not 1.19). JLCPCB keeps H2's land (its 13a value 1.51 above). Crop
  `h2_opening_pcbway.png`.
- Narrowest web now 4.555; R5.2 | TP1.1 merged as at JLCPCB (above).

## KiCad finding (for the orchestrator): `mask xy` polygons and solder_mask_bridge

With P3 / L1-L3 as `[x, y]` openings, the first PCBWay build gave **24 solder_mask_bridge errors**, all at P3.6 / P3.8 /
P3.12 / L1.8: draw.py draws such an opening as a net-less B.Mask polygon, and KiCad's bridge test counts other-net copper
near it (here 1.3-2.96 from the polygon; not touching) as bridged, while the same opening as a pad's own margin (the
faithful set: P3 2.6, 2.64 from TB025) is not flagged. The observed threshold matches the board's mask expansion (3.1
here: polygons >= 3.549 away pass at JLCPCB, 4.17 at PCBWay; on S304_half (1.9) P3.2's polygon 3.27 away passes):
inferred, not read in KiCad's code. `solder_mask_bridge` is not an excludable check, so those four lands take a number
(their pad margin) at PCBWay; the other polygons are far enough. A draw.py option to give `mask xy` polygons the pad's
net (or to exclude these markers) would remove the workaround.

## Left as is

- F.Mask (the sensor side's window GMT01): 6 corner wedges 0.15-0.16 wide (0.09 mil^2) and 20 slivers where the window
  meets the outline arcs: zoom-level, the original's window (as B's 31 wedges).
- Silk: `silk_min_line` 0.15 mm widened 0 shapes on both fabs; S304_full's silk is texts (kept) and U2's filled dot
  d 0.21 mm: nothing else to do.
- The probe's `via_drill` entries (global files) are the tracks drafter's kind: not touched.

## DRC items for the other drafters

None left on either fab with every part file present (JLCPCB / PCBWay 0 / 0).

## Crops (`work/S304_full/views/v9pm/`, photo | variant drawing, crosses on the spots)

`p3_webs_jlcpcb.png`, `p3_webs_pcbway.png`, `l1_webs_tp7_pcbway.png`, `tp9_l11_jlcpcb.png`, `tp3_r12_jlcpcb.png`,
`tp12_l35_jlcpcb.png` (and `*_before.png`: the drawn openings over the photo before), `l18_13a_jlcpcb.png`,
`capcol_13a_jlcpcb.png`, `h2_opening_pcbway.png`, `r5_tp1_merged_jlcpcb.png`, `r5_tp1_merged_pcbway.png`; the
survey's `work/S304_full/views/g5m/q2_r5_tp1_merged_BMask.png` shows the slivers before.
