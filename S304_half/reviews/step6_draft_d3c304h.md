# S304_half step 6 (S3c) draft: teardrops, pour rules, pours, the In1 plane, keep-outs -- drafter d3c304h (2026-12-02)

Opus, one drafter for all layers (the user's lean method). Private builds `--work d3c304h` only; no git. Helper scripts
(they only batch `measure.py` / the surveyor's `pw.py` at points I chose, fit circles to my own edge points, make
images for the eye, or compare builds): scratchpad `d3c304h\` (`rays.py`, `cfit.py`, `tfit.py`, `fgap.py`, `gb.py`,
`gbprof.py`, `gbimg.py`, `spokes.py`, `sheet.py`, `tdj.py` / `tde.py` / `trial.py` / `mkspec.py`, `ed*.py` = exact
string edits of my own zone / join files). Crops: `work\S304_half\views\d3c304h\`.

## Result in short

- **DRC: 7 violations, 0 unconnected** (was 45 unconnected + 25 dangling warnings before the zones): H1's annular ring
  (step 8) and the 6 known track / land clearance items (L1 / L3 land shapes, DATA3 vs L3.4 / L3.5: step 8, left as
  the brief says). No zone error (no clearance / short / zones_intersect / starved thermal / isolated copper).
  Readback 0 differences, no PROBLEM line.
- **trackcheck** F.Cu 19 groups joined, 0 open / extra / loose; B.Cu 60 joined, 0 open / loose, 1 EXTRA JOIN = the
  intended supposed X1 copper (C11.1 / X1.1 / X1.4 / V050, the S2 5a answer).
- **innercheck** (no `--skip`, no `--extra`): 19 numbers joined (number 1 = all 19 GND vias through the In1 plane),
  0 open, 13 single, 0 EXTRA JOIN, 0 loose.

## Files and entries

| File | Entries |
|---|---|
| `board.yaml` `teardrops:` | via / round / rect classes + note |
| `decisions/teardrops/main.yaml` | 64 (TD001-TD064) |
| `decisions/rules.yaml` | 17 rules |
| `decisions/zones/fcu.yaml` | 3 (ZF01 pour, ZF02 die pad, ZF03 round keep-out) |
| `decisions/zones/bcu.yaml` | 9 (ZB01 pour, ZB02 +2V8 comb, ZB03 potting keep-out, ZB04-ZB07 P3 T-bars, ZB08 U2.2 joins, ZB09 B55 island) |
| `decisions/zones/in1.yaml` | 1 (ZJ01 plane) |
| `decisions/joins/fcu.yaml` | 12 (JF01-JF12) |
| `decisions/joins/bcu.yaml` | 19 (JB01-JB19) |

## 1. Teardrops (first, before the pours)

Fitted lean on B.Cu (sanded; design = raw + 0.1): width cuts across the track every 0.5 mil from the drawn land / via
edge, on 124 of 139 track ends (15 left out: the potting area and the supposed X1 copper), compared with 13 private
builds. F.Cu is read through the mask (pair-mid needs the highlight method), so the via class is shared and F was
checked by eye (rounded flares at the fan vias, none at the bond lands: `f_bond.png`).

| class | values | photo (s 0 / 0.5 / 1 / 2 / 3 / 4) | drawn | rms (none) |
|---|---|---|---|---|
| via (board) | 8 long x 12 wide, curved | thin 7.9 / 7.4 / 7.2 / 6.0 / 5.6 / 4.4 (n 26) | 8.2 / 7.3 / 6.5 / 5.0 / 4.9 / 4.2 | thin 0.82 (2.62), mid 0.70, wide 1.08 |
| rect (board) | 6 x 11 | thin 7.5 / 6.5 / 5.7 / 4.7 / 3.7 / 3.4 (n 23) | 9.5 / 6.3 / 5.5 / 4.5 / 3.9 / 3.5 | 1.13 (1.98) |
| round (board) | 6 x 11 | TP1 7.1 / 7.0 / 6.5 / 4.8 / 3.5 | 7.3 / 6.4 / 5.7 / 4.7 / 4.0 | 0.40 (2.21) |
| per pad: L1-L3 (24), U5 bond lands (23) | **false** | arrays 4.0 / 3.8 / 3.6 / 3.3 (no flare beyond the rounded land corners) | none | 1.34 (as photo) |
| per pad: 17 mid / wide link lands (U3, U4, R6.1, C1 / C4 / C5 / C10 / C3, C2.2, U2) | 6 x 16 | mid 11.6 / 11.1 / 9.9 / 8.6 / 8.7 / 8.5 | 14.2 / 10.0 / 9.2 / 8.4 / 7.8 / 7.5 | mid 1.54 (1.87 with rect), wide 1.62 (1.92) |

All groups 1.17 vs 1.98 with none. Flat over via 7-9 x 12-13 (B's 7 x 12 0.92, 9 x 13 0.85). **For the orchestrator:**
the L1-L3 array land type and U5's bond-land type would be cleaner with their own `teardrops: false` (I could not edit
`sensors_common/footprints/`), and the 0402 / U3 / U4 link lands a land-type class (now per-pad entries).

## 2. Pour rules (`rules.yaml`, zone-only, design values)

| rule | value | evidence |
|---|---|---|
| pour_pad_F | 6.0 | TH1 / TH2 pour edge r 36.17-36.47 pair-mid (n 6, mean 36.33 -> 36.43 design) = pad r 30.45 + 6.0 |
| pour_track_F | 6.1 | finger edge to TF003, 8 cuts y 188-195.5: raw 5.77-6.31, mean 5.93 -> 6.13 |
| pour_via_F | 6.6 | V032 / V040 / V044 / V055 / V056 / V004 / V007 x 8 directions: raw 6.17-6.67, mean 6.43 (n 54) -> 6.6 |
| pour_zone_F | 6.0 | floor (no other-net F zone) |
| pour_pad_B / track_B / via_B / zone_B | 5.9 / 6.0 / 6.0 / 5.9 | ws2 S304_half section 3 (lands 6.0, TH 5.95 / 6.32, traces 6.07, rings 6.09 raw) |
| pour_U2_B | 9.1 | U2's lands: the pour edge left of U2.1 / U2.4 cut --dark at y 74 / 108 / 115: 9.36 / 9.18 / 9.01 raw |
| pour_TP1_B | 7.8 | ws2 TP1 round clearance 7.75-7.94 (not binding: TP1 lies outside the pour's outline) |
| pour_H2_F / _B | hole 8.0 | the F pour's irregular clearance d ~83 (step 2) |
| plane_via_hole_In1 | hole 12.65 | X-ray dark rings round cleared vias, 17 clean rays, median r 15.7 -> anti-pad d 31.4 |
| plane_track_In1 | 6.0 | no X-ray channel: the outer faces' pour-to-track value |
| plane_TH_hole_In1 | hole 16.1 | X-ray ring round TH1 / TH2 r 36.8-39.1, median 37.4 |
| plane_H1_hole_In1 | hole 12.0 | X-ray ring r ~41.5 (same net: made by ZJ01's hole, see below) |
| plane_H2_hole_In1 | hole 10.75 | X-ray dark disc r 42.4-47.8, median 44.2 |

F's via clearance (6.6) is wider than B's (6.0): the two faces' artworks differ (ws2's relief gaps 9.0 / 9.4 too).

## 3. Zones, keep-outs, joins

**F.Cu**
- **ZF01 GND pour** (F1): pull-backs left 15.7, top 12.65, right 14.1, bottom 17.5 (ws2 + my edges); tangent corner
  arcs fitted on my rays: BR r 62.85 (rms 0.08), BL 64.25, TR 64.4, TL 54.0 (burnt corner). Inner edge = the keep-out
  ZF03 and the rules round the fan vias / traces (checked on a green-minus-blue image, `gb_fan_fill.png`: the fill
  follows the masked pour edge round the via column). A hole for the die area (inside the keep-out).
- **ZF03 the round copper-free area** (7a, copper keep-out rule area) traced on the photo: **it is not a full
  circle**: a circle r 295.18 about (392.58, 313.17) (27 cream / olive edge points, rms 0.14; it continues under the
  mask along the top-right teal pour), a straight top y 47.8 (6 edges), a top-left arc r 174.98 about (337.12, 222.79)
  (18 points, rms 0.20) tangent to the top line, then the left pour's own free edges: the finger top y 186.3 and the
  straight edge x 190.05 (pair-mid, 7 cuts) down to the circle at (190.05, 527.9); closed through the fan laminate at
  x 236 / y 395. The left pour (x 97-190) and the top band (y 18-47.8) are copper inside the full circle on the photo.
  The method survey's rough R ~245 was an estimate.
- **ZF02 die pad**, `supposed (hidden ...)`: x 291.5-481, y 183-417.5 (the X-ray's bright rectangle edges, the attach
  edge x ~290); joins U5.1 / 18 / 20 (TF020-022 end at x 295) and V009 / V054 (TF018 / TF019); it is already the
  S3a tracks' "die-pad join tracks", so nothing else was drawn.
- **Joins** JF01-JF12: spokes N / E / S / W (petals on the diagonals), 6.9 / gap 9.0 (ws2); 3 spokes at V001 / V002
  (S open into the area), V012 (W open), V033 (E open), V068 E + S only (`j_sheet_F.png`). H1 solid (connect).

**B.Cu**
- **ZB01 GND pour** (B1): pull-backs 16.0 / 13.2 / 14.3 / 17.6 (ws2), ws2's corner radii (BL concentric); a C shape
  open at P3 (no pour beside P3's right row). Its inner edge runs along the centrelines of the bounding traces (TB025,
  TB017, TB012, TB066, TB062, TB050 CAM_VCC2, TB013, TB018) and through L3 / L1.5 / U3.1 / U4.2 / V012 / V052, so every
  edge on the pour side is the rule. Thermal for GND lands: KiCad's 4 spokes 7.1 / gap 9.0 (spokes measured 6.5-7.6 on
  10 lands). Holes: the comb (+ the edge strip's straight free edge x 22 at y 372-384), U2's two pockets, the R2
  middle strip's straight edges x 53.35 / 64.05 (the rule from the drawn land corners bulged 2.6 between the lands).
- **ZB02 +2V8 comb** (B50, area): strip x 28.15-36.05 (3 cuts), V040 / V055 funnels by eye; joins V055.
- **ZB03 potting circle** (7a keep-out): r 118.59 about (363.45, 128.59) fitted on 12 potting-edge points (rms 0.24);
  agrees with the X-ray's F-bare + B-bare region (right edge 479-487); it cuts the top band as on the sister S206_half,
  so V001's B group (B5) stays apart as read. (A first X-ray rectangle left 2850 mil^2 of photo copper undrawn.)
- **ZB04-ZB07 P3 corner-tab T-bars** (areas, 8.4 = ws2 8.34 raw + 0.1): V011-MP-P3.2, P3.24-MP-V051, V012-MP,
  MP-V052 (`jb_p3.png`); priority 1.
- **ZB08** U2.2's top / right joins and its link to U2's diamond U2.5 (by eye, `b_u2.png`); U2.2 / U2.5 `none` in
  the pour.
- **ZB09 B55 GND island** (U3.4, V060): outline through the other-net items round it, own free edges on the left
  (`fx_u34.png`); V060's E spoke.
- **Joins** JB01-JB19 (via spokes 7.1 / gap 9.4, ws2; per via as the photo, `jb_sheet1.png`, `fx_v54.png`): V054 /
  V062 / U4.3 share one pocket (no S / N / N spokes), U4.3 no W spoke, V033 / V046 / V057 4 spokes (own NE / SE
  pockets), V012 / V052 / V067 N + S, V068 E / S / W, H1 solid.
- Not a zone: the y ~492.5 pour finger beside R2.8's run comes out of the rules (~2.7, min_width 2.0).

**In1.Cu**
- **ZJ01 GND plane**, whole, `supposed (inner plane ...)`: left 12.6 / top 12.4 / bottom 16.5 (the X-ray's outermost
  copper, method survey / ws2; the left is 3 mil outside both outer pours, so inner), right 14.2 (the reading varies
  12-16.5: the outer faces' mean), tangent corners r 64 (not readable). Anti-pads by the rule match the X-ray's dark
  rings, merged in the fan / P3 fields as the X-ray shows (`ov_in1.png`). The three islands TJ001-TJ003 in 6.0
  channels. **H1** is GND but unnumbered: KiCad's fill ignores a hole rule for a same-net hole (the first build filled
  over it: innercheck EXTRA JOIN), so ZJ01 has a hole r 41.5 = the X-ray's ring. In2: no pour.

## 4. zonecheck (what stays and why)

- **B.Cu** (`zc_bcu.png`): MISSING 736 mil^2 in 45 small blobs (largest 121: C8.2's photo has no SW relief pocket,
  KiCad's thermal draws one; the rest <= 30: relief-pocket corners, scratches, teardrop slivers). EXTRA 15153 mil^2:
  7134 under the H1 stain and 4530 under the H2 stain (the reading: "a stain round H1 / H2 hides the copper"; filled by
  the rules), 458 + 123 + 121 the supposed X1 copper / X1.4 land under the hand wire, 64 TB001's residue blob, the rest
  <= 56 and <= 3.5 thick (rounded clearance corners, the R2.8 finger's edge, X1 / R1 land shapes).
- **F.Cu** (`zc_fcu.png`): the gray threshold cannot tell masked copper (teal) from masked laminate (blue), so the
  masked pours, the die pad and the masked traces list as EXTRA (57866 left pour, 43788 die pad, 12894 top-right teal,
  traces / rings); the bare cream bands and the keep-out's circle show no blob; H2's irregular clearance 363 / 465 /
  303 (burnt rim); the board-edge highlights MISSING. The masked edges were checked on the g-b image instead.

## 5. For the user / the reviewer

1. The round F area is a circle only on its right / bottom: the top is straight (y 47.8), the top-left a smaller arc
   (r 175), the left the pour's straight edge x 190 (ZF03's note has the numbers). Crops `ov_fcu.png`, `chk_f1.png`.
2. The B potting circle cuts the top band (as on the sister): the B pour's west and east halves join only through the
   GND vias / In1 (the reading's doubt 1). If the top strip runs on under the potting, V001 would join the B pour.
3. In1 joins **all 19** GND vias: the X-ray read V009 / V022 / V060 as cleared from both pours and V011 / V051 /
   V054 / V062 with one-layer rings (p02). V022 and V060 have no other way to GND; the others follow the user's number.
4. U2's lands keep 9.1 (a U2-only rule) and two traced pockets; C8.2's missing SW pocket not drawn (KiCad's relief).
5. KiCad's "none" join on a same-net pad keeps no gap (found here): pockets round such pads are traced as holes.
6. Teardrops are fitted on B.Cu only; the F fan vias share the via class.

## Overview crops

`work\S304_half\views\d3c304h\ov_fcu.png`, `ov_bcu.png`, `ov_in1.png` (In1 over the X-ray); zonecheck pictures
`zc_fcu.png`, `zc_bcu.png`; close-ups `chk_f1.png`, `chk_b1.png`, `gb_fan_fill.png`, `j_sheet_F.png`,
`jb_sheet1.png`, `jb_sheet2.png`, `jb_p3.png`.
