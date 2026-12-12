# S304_full step 9: drafter v9pt (variants: tracks, vias, plated-hole pads; 2026-12-03)

Opus variant drafter v9pt (also S304_half: `S304_half/reviews/step9_variants_v9pt.md`). Work list: the survey
`sensors_common/reviews/g5_method_survey_g5m304.md` sections 4-5; the user's answers (SENSORS.md "G5 method: the user's
answers"; C's 1a, D's "nudge all", C's T2012 / step 8b for inner tracks past holes, the survey's q1a settled on the G5 page
as the user's S1a 2a / C's 10a, B's q5a). Units mil. Part files `S304_full/decisions/variants/jlcpcb.tracks.yaml` (6
`track_paths`) and `pcbway.tracks.yaml` (3 `track_paths`, 1 `pads`, 1 `add_rules`). Private builds `v9ptfj` / `v9ptfp`
(`--no-photos --drc`); helpers in `work/sensors/g5v/v9pt/` (`pre.py` checks proposed paths on a readback, `filldiff.py`,
`crops.py`; the survey's `gaps.py` / `mask.py` re-run on these builds: `gaps_*.txt`, `mask_*.txt`, `tc_*.txt`).

## What changed

Every nudged run moves straight sideways; its corners slide along the unchanged neighbouring legs; ~0.03 margin.

**Both fabs (1a / nudge all; the same geometry in both sets), 13 DRC items -> 0:**

| track | spot | before (4 mil) | move | after |
|---|---|---|---|---|
| TB021 ARESET_N (B.Cu, P3 bundle) | upper vertical x 627.84 vs FRAME TB019 x 635.52, (629.8, 211.6) / (629.8, 244.6) | 3.68 / 3.72 | 0.35 W (x 627.49) | 4.030 |
| TB021 | lower vertical x 629.75 vs GND TB025 x 621.88 / TB026's end, (623.9, 265.9) ... (623.8, 319.2) | 3.87 / 3.91 | 0.16 E (x 629.91) | 4.030 / 4.068 |
| TB019 FRAME (B.Cu) | NE diagonal x-y 427.27 vs TB021's diagonal x-y 416.24 and corner (600.86, 184.62), (629.3, 210.2) / (602.5, 183.5) | 3.80 / 3.84 | 0.231 NE (x-y 427.597) | 4.031 / 4.069 |
| TF012 CAM_DATA4 (F.Cu die fan) | NE diagonal x+y 576.04 vs CAM_DATA5 TF013 x+y 587.1, (222.6, 361.7) / (238.9, 345.4) | 3.82 / 3.86 | 0.21 SW (x+y 575.743) | 4.031 / 4.069 |

First try moved TB021's diagonal instead of TB019's: it brought P3.MP's land opening (2.6 expansion) 3.67 -> 3.48 from
TB021, below JLCPCB's 3.54 (13a); TB019's diagonal moves instead, so `mask.py` lists the same JLCPCB land openings as the
probe (13). The other sides keep: TB017 (RW) 5.22 from TB019 (was 5.45), V028 / V039 6.84 / 7.94 from TB021, V037 5.77
and TF011 4.465 from TF012. TB025, TB026 and TF013 are not moved.

**JLCPCB only (C's T2012 / step 8b: the supposed In2 tracks moved, not the holes), 5 hole_clearance items -> 0:**

| track (In2) | hole | before (4 mil; faithful) | move | after | limit |
|---|---|---|---|---|---|
| TK001 +2V8, diagonal (465, 33) -> (446, 52) | H1 (PTH GND, 93.67) | 10.60 (11.22) | 1.24 NW (x+y 498 -> 496.25; corners 465 -> 463.25, 446 -> 444.25) | 11.84 | PTH 0.3 mm = 11.81 |
| TK001, vertical x 56 | V021 (GND, hole 8.6) | 7.50 (8.12) | 0.40 E (x 56.4) | 7.90 | via 0.2 mm = 7.874 |
| TK007 DATA1, y 295.4 run | V030 (FPA_EN, 6.9) | 7.55 (8.17) | 0.35 N (y 295.05) | 7.90 | 7.874 |
| TK008 DATA2, y 321.4 run | V030 | 7.55 (8.17) | 0.35 S (y 321.75) | 7.90 | 7.874 |

Side effects: CAM_VCC21 TK003's x 66 run 5.60 from TK001 (was 6.00); V038's In2 pad 4.30 from TK008 (was 4.65); V023's
In2 pad 8.20 from TK007. PCBWay's hole-to-inner-copper 7 is met as drawn, so the PCBWay set keeps these tracks.

**PCBWay only (q1a), 1 annular_width item -> 0:** H2's land (`MH_PTH_66_80`, H2's only) d 80.33 -> **81.87** (ring 7.26
-> 8.03 = the 1-oz medium 8 + 0.03; the page's 81.81 would sit at 8.000). New rule `pw_pour_H2_outer` 6.81 (the faithful
`pour_H2_outer` 7.58 eased by the land's 0.77) keeps the F / B pour edge at r 47.745: the fill round H2 is unchanged
(`filldiff.py`: no piece >= 1 mil^2 near H2). TB001 (CAM_MCLK) 4.26 from the land (was 5.03). JLCPCB keeps 80.33 (0.15
mm = 5.91 met).

## Checks

- Builds: readback 0 differences, no PROBLEM line, both. DRC (final builds, with the zones drafter's part files present):
  JLCPCB 26 -> 2, PCBWay 22 -> 2: clearance 13 -> 0, hole clearance 5 -> 0 (JLCPCB), annular 1 -> 0 (PCBWay); the 2 left
  are connection-width warnings (the pours, v9pzf's). EXF01 (V057) still excluded as decided.
- `gaps.py` (zones and teardrops included): no different-net gap < 4.0 on any layer in either set; the smallest after my
  moves 4.020 (TF012 to V044's CAM_DATA5 teardrop, which KiCad places again: faithful 72.6 mil^2, lost in the probe, 79.3
  now); every hole-to-copper item of JLCPCB >= 7.90 (vias) / 11.84 (H1).
- `trackcheck.py` (all four layers, both sets): the same as the probe builds (B.Cu GND group B1 in 4 pieces as in the
  probe; 0 extra joins, 0 loose).
- Fill against the probe (my entries alone, built before the zones files existed): F / In1 / B.Cu 0.0 lost / 0.0 gained in
  both sets.
- Teardrops (KiCad, by the board's own teardrop rules): back at V044 on F.Cu (as faithful); JLCPCB In2: a new 53 mil^2
  teardrop at V032 on TK008 (its leg from V032 now ends 0.1 outside the via pad, so KiCad fits one; the faithful has none
  there) and V039's In2 teardrop 81.3 -> 85.9. Supposed inner copper, harmless; listed, not chased (B's q4a spirit).

## Global files (Edit tool, one entry per Edit)

`jlcpcb.yaml`: the header (thickness 1.0 mm, the user's 2b) and `via_drill`'s note (1.0 mm: 5.7 / 4.6; a no-op).
`pcbway.yaml`: the header, the top `note` (via rings medium (9a), via holes normal at 1.0 mm: 8a not needed), `via_drill`'s
note, `rules.min_hole`'s note. **For the orchestrator**: `via_drill` (0.15 mm) changes no via on this board in either set
(all holes >= 0.175 mm); it was the probe's 1.6-mm entry (8a) and may be dropped from both global files.

## For the other drafters

- **Mask (v9pm)**, PCBWay: H2's land openings follow the grown land (default 3.1: d 86.53 -> 88.07); the B opening is then
  1.19 from TB001 (was 1.96). PCBWay states no land-opening-to-trace limit and no web < 4.5 appears there; if the opening
  should stay as printed, a part mask entry `{ref: H2, mask: 2.33}` keeps d 86.53.
- **Pours (v9pzf)**: `pw_pour_H2_outer` (in `pcbway.tracks.yaml`) loads before `pcbway.zones.yaml`; a later pour rule that
  matched H2's pad on F / B would replace it (none does now). The nudged tracks are 4 mil, so your `B.Width < 0.105mm`
  rules cover them.

## Crops (`work/S304_full/views/v9pt/`; photo | faithful | probe or the other fab | variant, crosses on the spots)

`v01_TB021_TB019_BCu.png`, `v01b_TB019_diag_BCu.png`, `v02_TF012_FCu.png`, `v03_TK001_H1_In2.png`,
`v04_TK001_V021_In2.png`, `v05_TK007_TK008_V030_In2.png` (In2 over the raw X-ray), `v06_H2_ring_BCu.png`,
`v07_H2_ring_FCu.png`. The moves are 0.16-0.40 (1.24 for TK001 at H1): within the photo's tracks at 1x.
