# S206_half step 8b draft (drafter d8s206h, 2026-12-03)

Start: the orchestrator's 8a build `o8a` (DRC 3 hole_clearance + 2 track_dangling, 0 unconnected, EX01 excluded).
Result: build `--work d8s206h`: readback 0 differences, no PROBLEM line, **DRC 0 violations, 0 unconnected, EX01
still listed as excluded**. Crops in `work/S206_half/views/d8s206h/` (names below; `_o8a` = before, `_d8` = after).

## Files and entries changed

| File | Change |
|---|---|
| `S206_half/decisions/tracks/In2.Cu/main.yaml` | 2 entries moved: TK001 (FLAG+), TK009 (CAM_DATA0) |
| `S206_half/decisions/tracks/F.Cu/main.yaml` | 2 entries removed (TF014, TF015: the land 13 / 15 stubs); 1 changed (TF003: last point); header comment |
| `sensors_common/footprints/SENSOR_18P_P0.233_S206H.yaml` (this board's own die type) | pads 13 and 15: own `at` / `size`; description line |
| `S206_half/decisions/footprints/MH_PTH_42_61.yaml` | pad 1: `In2.Cu` added to `layers`; description line |
| `S206_half/decisions/teardrops/main.yaml` | 1 entry added: TD028 V026 `teardrop: false` |

Every changed / added entry carries a `STEP 8 d8s206h (2026-12-03)` note with the numbers; the old notes follow as
"Before: ...".

## A. Hole clearance 7.5: the supposed In2 tracks moved

Gap = track edge to the other net's drill wall (drill 7.9, track w 3); KiCad's DRC and my arithmetic on the readback agree.

| Track | Change | Before | After |
|---|---|---|---|
| TK001 FLAG+ (TH2 -> V027) | the run up V006's west x 288.46 -> **287.0**; the NE diagonal stays on the X-ray band x+y 415, its end corner (288.46, 126.54) -> (287.0, 128.0) | V006 (CAM_VCC2, no In2 pad) 6.55 (vertical) / 6.80 (corner) | 8.01 / 8.57; the y-110 run unchanged 8.64 |
| TK009 CAM_DATA0 (V022 -> V044) | the descent x 257.9 -> **257.1**; both 45-degree legs keep their lines (x-y -106.42 / -230.68), only the corners move: (257.1, 363.52), (257.1, 487.78) | GND V032 7.25 | 8.05; CAM_VCC2's V031 (In2 pad d 17.9) pad gap 7.3 -> 6.51 (>= 3.94) |

- The smallest track-to-drill gap on the inner layers is now **7.95** (TK010 CAM_PCLK past V032, unchanged; was the
  next item), then 8.01 / 8.05.
- X-ray: at V006 the FLAG+ run sits on the band's left edge as before (it was the reader's low-certainty path); at
  V031 / V032 the X-ray shows no In2 track of its own (crops `a_v006_xray_o8a/_d8`, `a_v032_xray_o8a/_d8`).
- Nothing else on In2 within ~17 of either moved run; In2 has no zones. In1 plane: fill unchanged (the zone fills of
  both builds compared: In1 +0.28 mil^2 at (247-250, 362 / 378), from V026's In1 teardrop going, item C; F.Cu / B.Cu
  pours identical).

## Lands 13 / 15 at their photo length (the user's 6a)

- Die-side ends measured on F.Cu (`measure.py edges`, fixed threshold 155 = the mid level of the 92 / 218 levels; 8
  profiles across each land; bare gold, design = raw + 0.25 per end):
  - land 15: 310.29 / 310.47 / 310.59 / 310.39 / 310.20 / 310.15 / 310.12 / 310.42 (y 251.8-254.6), mean 310.33 raw ->
    **x 310.6** (Otsu per profile 310.08-310.47; the old stub TF015 reached 310.23).
  - land 13: 310.72 / 310.74 / 310.79 / 310.74 / 310.61 / 311.28 / 312.03 / 312.37 (y 270.2-273.0), mean 311.16 raw ->
    **x 311.4** (the end slants: its lower corner runs ~1.7 further; the old stub TF014 reached 311.13).
- In the land type: the free end kept at the type's (board x 281.06), so pad 13 = `at [-8.938, 32.106]`, `size
  [30.345, 3.46]`; pad 15 = `at [-8.538, 50.453]`, `size [29.545, 3.46]` (local frame, U5 at rot 180). Rect like the
  other lands (the photo's ends are rounded: corners ~0.5 past the photo, zoom only). Readback: pad 13 x 281.06-311.40,
  pad 15 x 281.06-310.60.
- **TF003** (V013 -> U5.13, F4) named `U5.13` as its end; the land's centre (`at`) moved to x 296.23 with the longer
  pad, which would have turned the 0.4 stub into a 9.3-long 2.5-degree segment. Its last point is now the old centre's
  coordinates [287.29, 271.594]: the same copper, still inside the land.
- TF014 / TF015 removed; the two track_dangling items are gone. zonecheck F.Cu round the lands: the same as o8a (the
  only MISSING blobs are the bond wires / die edge right of x 301 (129.7 mil^2, not board copper) and land 13's slanted
  corner (311.5, 273.9) 4.1 mil^2, was 5.6). Crops `l1315_bare`, `l1315_o8a`, `l1315_d8`, `l13_end`, `l15_end`,
  `zc_l1315_o8a / _d8s206h`.
- **EX01**: still valid without change. The fill run's unconnected pair is the same two pads (U5.13 / U5.15, GND); the
  marker now sits at the new pad centres (x ~296); the build lists it as excluded, 0 unconnected. EX01's note text
  still describes "TF015 ... paired with TF014, U5.13's stub" (and `exclusions.yaml`'s header comment): **stale wording
  for the orchestrator** (not in my files).

## B. TH1 / TH2 inner pads

- Both FLAG tracks leave on **In2** (TK001 FLAG+ from TH2.1 east along y 240.96; TK002 FLAG- from TH1.1 SE), so TH1 and
  TH2 keep the one type: `MH_PTH_42_61` pad 1 `layers: [F.Cu, In2.Cu, B.Cu, F.Mask, B.Mask]` (C's TH_PTH_41_61_IN2 way),
  no variant, no `fp:` change.
- Size: the outer pad d 61.0. The X-ray (crops `th2_in2_d8`, `th1_in2_d8`): the bright annulus of the superposed pads
  ends at r ~30, the dark clearance ring round it to r ~38: d 61 fits. Nearest other In2 copper: TK006 (y 280 under TH2),
  pad gap 7.0. In1 keeps no copper (the plane's TH anti-pad rule unchanged).
- Readback: both pads flashed on F.Cu, In2.Cu, B.Cu. innercheck: numbers 8 (V024, TH1.1) and 9 (V027, TH2.1) joined as
  before. KiCad's small `round`-class teardrops at the FLAG tracks on In2 were there before and are unchanged (In2
  teardrop area identical).

## C. The F.Cu via teardrop at (238.7, 363.8): V026 -> TF009 (ARESET_N)

- **The photo shows no flare there**: width cuts across TF009 from V026's ring edge (the S3c drafter's junction cuts,
  F.Cu copper core r - b + 0.5, re-run): photo **2.84 / 2.59 / 2.53 / 2.61 / 2.37 / 2.13** at s 0 / 0.5 / 1 / 2 / 3 / 4;
  o8a drew 8.19 / 7.47 / 6.76 / 5.66 / 4.88 / 4.15 (the full via class 13 x 8.5); s4a (clearance 4.9) 3.65 / 3.48 / 3.34
  / 3.25. The S3c teardrop fit already listed V026 among the F junctions that hardly flare. Crops `td_bare`, `td_s4a`,
  `td_o8a`, `td_d8`.
- **Decided: TD028 V026 `teardrop: false`** (the brief's remedy). Now drawn 3.05 / 3.02 / 3.06 / 3.05 / 3.04 / 3.03 (rms
  vs photo 3.87 -> 0.57).
- **Doubtful (for the orchestrator / reviewer): a via keeps one teardrop setting for all layers**, so this also drops
  V026's **B.Cu** flare into TB036 (east), which the photo **does** show and the class matched: photo 6.95 / 6.11 / 5.46 /
  4.79 / 4.35 / 3.70; drawn with the class 7.27 / 6.47 / 5.73 / 4.63 / 3.93 / 3.40 (rms 0.32), now 3.10 all along (rms
  2.39). Visible at 1x on a whole-via crop (`tdB_o8a` vs `tdB_d8`). Sum of squares over s 0-4: false 2.0 (F) + 34.2 (B)
  = 36 vs the class 89.9 + 0.6 = 90, so false is the smaller error; a compromise class (~5 wide at the ring) would score
  ~22 in total but be ~1.3 rms wrong on both faces. Its In1 teardrop (no photo) goes too. The only alternatives I see
  are not allowed here (a hand-drawn flare zone on B; a local rule to make KiCad shrink the F teardrop): left as is,
  listed.
- Teardrop pieces: F 13 -> 12, B 106 -> 105, In1 8 -> 7 (only V026's), In2 22 -> 22.

## Self-check

| Check | o8a (before) | d8s206h (after) |
|---|---|---|
| readback | 0 differences | 0 differences; no PROBLEM line; no new off-45 segment |
| DRC violations | 5: hole_clearance 3 (TK001 x2 / V006 6.55, 6.80; TK009 / V032 7.25), track_dangling 2 (TF014, TF015) | **0** |
| unconnected | 0 (EX01 U5.13 / U5.15 excluded) | **0** (EX01 excluded, the same pad pair) |
| innercheck | 13 joined, 0 open / EXTRA JOIN / loose, 3 same-net | the same (only the zone-piece count 31 -> 30: V026's In1 teardrop) |
| trackcheck F.Cu | 13 groups joined, 0 open / extra / loose | the same (2 fewer segments, 1 fewer fill piece) |
| trackcheck B.Cu | 33 joined, 1 EXTRA JOIN (B1 + iso3: H1's solid B.Cu join, the user's G4 6a; not mine) | the same |
| zone fills | - | F.Cu / B.Cu identical; In1 +0.28 mil^2 at V026 |
| min inner track-to-drill | 6.55 | 7.95 (TK010 / V032, unchanged) |

Overview crops for the reviewer: `ov_F_fan_d8.png` (the fan, lands 13 / 15, V026 on F.Cu), `ov_In2_xray_d8.png` (all In2
tracks on the X-ray, the moved places and TH1 / TH2 marked).

## Doubtful places (coordinates, crops)

1. V026 (232.26, 370.21): F.Cu now right, B.Cu flare lost (item C) -- `td_d8`, `tdB_o8a`, `tdB_d8`.
2. Land 13's die-side end (311.4, 269.9-273.3): the photo's end slants (310.6 at the top, 312.4 at the bottom); drawn
   square at the mean -- `l13_end`, `l1315_d8`.
3. EX01's note / `exclusions.yaml` header still name the removed stubs TF014 / TF015 (wording only; the exclusion
   matches).
