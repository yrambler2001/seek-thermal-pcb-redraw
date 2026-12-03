# S304_half step 9: drafter v9pt (variants: tracks, vias, plated-hole pads; 2026-12-03)

Opus variant drafter v9pt (also S304_full: `S304_full/reviews/step9_variants_v9pt.md`). Work list: the survey
`sensors_common/reviews/g5_method_survey_g5m304.md` sections 4-5; the user's answers (SENSORS.md "G5 method: the user's
answers"; C's 1a, D's "nudge all", C's T2012 / step 8b for inner tracks past holes, the user's S1a 2a "the fab sets widen
the ring", C's 10a, B's q5a). Units mil. Part files `S304_half/decisions/variants/jlcpcb.tracks.yaml` (6 `track_paths`, 1
`pads`) and `pcbway.tracks.yaml` (4 `track_paths`, 1 `pads`). Private builds `v9pthj` / `v9pthp` (`--no-photos --drc`);
helpers in `work/sensors/g5v/v9pt/`.

## What changed

Every nudged run moves straight sideways; its corners slide along the unchanged neighbouring legs; ~0.03 margin.

**Both fabs (1a / nudge all; the same geometry in both sets), 4 DRC items -> 0, plus the 3.997 spot:**

| track (B.Cu unless said) | spot | before (4 mil; faithful at 3) | move | after |
|---|---|---|---|---|
| TB017 DATA3, y 343.38 run | over L3.4 (CAM_DATA4) / L3.5 (DATA4) top edges, (422.7 / 468.3, 349.3) | 3.967 (4.47) | 0.063 N (y 343.317) | 4.030 |
| TB022 DATA4, SE diagonal out of L3.5 | L3.6's top-right corner (DATA5), (491.3, 369.0) | 3.782 (4.28) | 0.248 NE (x-y 130.811); start 0.35 E inside L3.5 | 4.031 |
| TB023 DATA5, SE diagonal out of L3.6 | L3.7's top-right corner (DATA6), (491.3, 388.7) | 3.793 (4.29) | 0.237 NE (x-y 111.125); start 0.335 E inside L3.6 | 4.030 |
| TF006 CAM_FRAME (F.Cu die fan) | CAM_RW TF005's parallel diagonal, (249.6, 275.4) | 3.997 (4.997) | 0.033 SW (x-y -28.627) | 4.031 |

TF006's 3.997 passes KiCad's DRC by rounding (not one of the probe's DRC items); it is nudged because the fab's 4 mil is
not met (nudge all). The starts of TB022 / TB023 stay inside their own lands (L3.5 / L3.6 end at x 491.315). The other
sides keep: TB016 9.82 from TB017, V051 (GND) 5.34 from TB022, TB024 5.88 from TB023, V019 5.10 from TF006 (was 5.13).

**JLCPCB only (C's T2012 / step 8b: the supposed In2 tracks moved, not the holes), 3 hole_clearance items -> 0:**

| track (In2) | hole | before (4 mil; faithful) | move | after | limit |
|---|---|---|---|---|---|
| TK004 CAM_VCC21, vertical x 151 | TH2 (PTH FLAG+, 42.6, no In2 pad) | 10.03 (10.53) | 1.81 E (x 152.81) | 11.84 | PTH 0.3 mm = 11.81 |
| TK014 DATA3, corner (555.7, 359.8) | V043 (FLAG+, 6.1) | 7.36 (7.87) | NE diagonal 0.746 NW (x+y 915.5 -> 914.445; corners 1.055 W) | 7.90 | via 0.2 mm = 7.874 |

Side effects: CAM_VCC19 TK003's x 162 run 5.19 from TK004 (was 7.00); DATA2 TK015's diagonal 5.27 from TK014 (was 6.02).
The X-ray is oblique here (x may read 3-4 off): the 1.81 move is within its reading. PCBWay's 7 is met as drawn
(10.03 / 7.37), so the PCBWay set keeps these tracks. No other hole-clearance item on this board (`gaps.py`: every other
via hole >= 7.96 from other-net inner copper; V028 - TK016 7.96, step 8b's).

**H1's burnt ring (S1a 2a; `ring_H1` already left out by both global files' `drop_rules`), 1 annular item per fab -> 0:**
`MH_PTH_59.1_64.0` (H1's only), land d 64.0 (ring 2.45, as measured on the damaged board) -> JLCPCB **70.97** (ring 5.935 =
0.151 mm: 0.15 mm + 0.03; the recommended 0.20 mm would be 74.85), PCBWay **75.16** (ring 8.03: the 1-oz medium 8 + 0.03;
normal 10 would be 79.1). H1 is GND inside the F / B GND pours (B.Cu join JB11 solid): the land grows inside copper that is
already there, so the copper outline and the fills do not change (crops v05 / v06); no other-net copper within 65; land
edge 44.9 / 42.8 from the outline; In1's plane keeps `plane_H1_hole_In1` (no inner pad).

## Checks

- Builds: readback 0 differences, no PROBLEM line, both. DRC (final builds, with the zones drafter's part files present):
  JLCPCB 9 -> 0, PCBWay 6 -> 0 (clearance 4 -> 0, hole clearance 3 -> 0 (JLCPCB), annular 1 -> 0; the connection-width
  warning went with v9pzh's rules).
- `gaps.py`: no different-net gap < 4.0 on any layer in either set (the smallest left: TF015 / TF014 4.004 and TF013 /
  TF012 4.019 in the die fan, untouched and >= 4; L3.7 - TB023 4.030); JLCPCB hole-to-copper TH2 11.84, V043 7.90.
- `trackcheck.py` (all four layers, both sets): the same as the probe builds (0 open; B.Cu's one extra join X1.1 / X1.4 /
  C11.1 / V050 is the faithful design's, as in the probe).
- Fill against the probe: no loss on any layer in either set (the gains in the final builds, F 17 / In1 2,313 / B 1,109
  mil^2, come from v9pzh's rules, built together; my moves shift pour edges by at most the tracks' 0.06-0.35).
- `mask.py`: the JLCPCB land openings of L3.4-L3.7 move 1.88-2.07 -> 2.13 from the nudged tracks (still < 3.54: the mask
  drafter's 13a items, as in the probe); no web or opening item at H1 (its openings grow with the land, default 1.9:
  d 67.8 -> 74.77 JLCPCB / 78.96 PCBWay; on F inside the window).
- Teardrops: TH1 / TH2's In1 teardrops (204 mil^2, the probe's) are gone since the orchestrator's `teardrops: false` fix,
  not by my entries; nothing else changed.

## Global files (Edit tool, one entry per Edit)

`jlcpcb.yaml`: the header (thickness 1.0 mm, the user's 2b) and `via_drill`'s note (1.0 / 0.155 = 6.5; a no-op).
`pcbway.yaml`: the header, the top `note` (via rings medium (9a), via holes normal at 1.0 mm: 8a not needed), `via_drill`'s
note, `rules.min_hole`'s note. **For the orchestrator**: `via_drill` (0.15 mm) changes no via (the one hole 0.155 mm) and
may be dropped from both global files.

## For the other drafters

- **Mask (v9pm)**: H1's openings follow the grown land (above); nothing below a web limit.
- **Pours (v9pzh)**: the nudged tracks are 4 mil, so `pw_pour_w4_*` / `jlc_pour_w4_*` cover them; your position-based
  conditions (TB062 / TB057, vias) name nothing I moved.

## Crops (`work/S304_half/views/v9pt/`; photo | faithful | probe or the other fab | variant, crosses on the spots)

`v01_L3_BCu.png`, `v02_TF006_FCu.png`, `v03_TK004_TH2_In2.png`, `v04_TK014_V043_In2.png` (In2 over the raw X-ray),
`v05_H1_ring_BCu.png`, `v06_H1_ring_FCu.png`. The outer moves are 0.03-0.35: within the photo's tracks at 1x.
