# S304_full step 8b draft -- drafter d8s304f (2026-12-03)

Board S304_full, step 8b (the user's G4 answer 6a: hole clearance 7.5 with the supposed In2 tracks moved; TH1 / TH2 inner
pads; the teardrop changes after 8a). Start = the orchestrator's 8a build `o8a`: DRC 3 hole_clearance, 0 unconnected,
V057 excluded. Private build `--work d8s304f`.

## Files and entries changed

| File | Entries |
|---|---|
| `decisions/tracks/In2.Cu/main.yaml` | 3 changed: TK001 (+2V8), TK007 (DATA1), TK008 (DATA2) -- path and a `STEP 8 d8s304f` note in front of the step-5 note |
| `decisions/footprints/MH_PTH_43_61.yaml` | 2 lines: the pad's `layers` (+ In1.Cu, with a step-8 note) and the `description` (now TH1 only) |
| `decisions/footprints/MH_PTH_43_61_IN2.yaml` | NEW: the same land with In2.Cu (TH2 only), `teardrops: false` as the base type |
| `decisions/parts/holes.yaml` | 1 changed: TH2 `fp: MH_PTH_43_61_IN2` (TH1's line not touched) |
| `decisions/teardrops/main.yaml` | none |

## A. Hole clearance 7.5: the supposed In2 tracks moved

All three are supposed In2 copper; the X-ray shows no inner line where they run (crops `before_V030_xray_In2`,
`before_V021_xray_In2`), so they are moved freely. Each keeps its net's joins, the thin class 2.76 and exact 0 / 45 / 90
degree segments. Gaps below are design arithmetic on the written coordinates (hole gap = centre distance - drill / 2 -
2.76 / 2), confirmed by the DRC.

- **TK007 (DATA1) past V030** (FPA_EN, S via drill 6.9, a bare barrel on In2): the run along y 296.8 (6.77 to V030's
  drill, centres 11.6) moved up to **y 295.4**: now 13.0 from V030's centre = **8.17** to its drill. A 1.4-mil 45-degree
  step out of V027 (inside its pad); the 45-degree leg down to (611.5, 308.3) stays on the same line x - y = 303.2 (it
  starts 1.4 earlier, at (598.6, 295.4)). Other copper: V023's pad 9.17 (was 10.57), TK006 12.64, TK008 10.34, V028 /
  V039 pads 6.27 / 6.87 (unchanged).
- **TK008 (DATA2) past V030**: the run along y 320.2 (6.97, centres 11.8) moved down to **y 321.4**: 13.0 from V030's
  centre = **8.17** (V030 now centred between DATA1 and DATA2). The 45-degree steps are now 5.2 out of V032 and 2.9 into
  V039. The tightest neighbour is V038's pad (DATA3, joined on In2): **5.27** copper gap (was 6.47; the clearance is 3.94).
  V038's drill is 9.57, TK009 11.64, TK007 10.34.
- **TK001 (+2V8) past V021** (GND, L via drill 8.6): the long run down the left side moved from x 55 to **x 56**: 13.8
  from V021's centre = **8.12** to its drill (was 7.12). The top-left corner diagonal stays on x + y = 160 (it now ends
  at (56, 104)); the last 45-degree leg into V033 starts at (56, 317.8) (7.6 x 7.6). TK003 (CAM_VCC21, x 66) is now 10
  centre to centre (copper gap 7.24, was 8.24), so the left bus is spaced 10 / 11 instead of 11 / 11. V001-V003 stay
  9.32-9.82 to their drills.

The smallest hole clearance on the board is now 8.12 (TK001 / V021); the next was 9.31.

## B. TH1 / TH2 inner pads

FLAG-'s supposed In1 island TJ001 leaves **TH1** on In1; FLAG+'s supposed In2 track TK004 leaves **TH2** on In2. They
need different inner layers, so there are two types (as C, where TH2 has `TH_PTH_41_61_IN2`):
- `MH_PTH_43_61` (TH1): In1.Cu added; `MH_PTH_43_61_IN2` (TH2, new): In2.Cu. No pad on the other inner layer
  (nothing joins there).
- **Size: the outer pad, 60.72** (this board's inner pads = the outer ring size; no inner photo). There was no reason to
  make it smaller:
  - TH1 on In1: the GND plane clears TH1 by `plane_TH_In1` (hole clearance 17 = r 38.34; the X-ray's dark disc r 38.0).
    That is 7.98 beyond the pad edge (r 30.36), more than the 3.94 clearance, so the plane's fill is unchanged. It is
    also the same on the polygons: the In1 plane ZJ01 differs by < 0.05 mil^2 from `o8a`. The new pad lies on the
    X-ray's white ring, i.e. the outer pads seen through the board (crops `before_` / `after_TH1_xray_In1`).
  - TH2 on In2 (no pour there): the nearest other-net copper is TK005 at 13.1-18.6 from the pad edge, TK001 34.6 and
    TK003 ~28. The nearest other-net drill is V020, 16.3 from the pad edge (crops `before_` / `after_TH2_xray_In2`).
    TH2 on In1 and TH1 on In2 stay without a pad (`after_TH2_xray_In1`, `after_TH1_xray_In2`).
- The readback has TH1.1 on F.Cu, In1.Cu, B.Cu (FLAG-) and TH2.1 on F.Cu, In2.Cu, B.Cu (FLAG+). The types keep
  `teardrops: false` (8a), so no inner teardrop is drawn at them.

## C. Teardrops after 8a

Polygon comparison of the teardrop fills, `s4a` -> `o8a`:

| Layer | Change |
|---|---|
| B.Cu | +0.54 / -0.08 mil^2 in total; the largest piece is 0.06 mil^2 at (684.0, 403.6), on P3's lands (crop `teardrop_B_684_404`) |
| F.Cu | +0.16 / -0.08 |
| In2 | 0.08 |

Nothing shows at 1x, so nothing was changed. The 0.06 piece flips back in my build: KiCad's fill noise.

My own build changed only the In2 teardrops at the moved tracks:
- V027's and V033's teardrops follow the new track ends.
- **New: a teardrop at V039** on In2 (73.9 mil^2, along DATA2). KiCad now draws one at the 2.9-mil end step; it drew none
  at the earlier 4.1-mil step. V032 / V038 / V056 still have none at their 4-5 mil steps.
- This is on an inner layer (no photo), so I accepted it. The board's via class applies to every via, and the other In2
  via junctions (V023, V027, V028) have teardrops too.

## Doubtful places (for the reviewer)

- (545.5, 321.4) In2: TK008 now passes V038's pad at 5.27. This is the tightest of the moves. A local jog could keep 6.47
  but would add two bends; I chose a straight run centred on V030.
- (56, 200-318) In2: the left bus is now 10 / 11 apart (TK001 / TK003 / TK005), no longer evenly 11.
- (647.6, 324.3) In2: V039's new KiCad teardrop (above).
- TH1 / TH2 inner pads at the outer pad's size: no inner photo; the X-ray cannot separate an inner pad from the outer ones.

## Self-check

| Check | `o8a` (before) | `d8s304f` (after) |
|---|---|---|
| draw.py | readback 0 | no PROBLEM line, readback check 0 differences |
| DRC | 3 hole_clearance (DATA1 6.77, DATA2 6.97, +2V8 7.12); V057 via_dangling excluded (EXF01); 0 unconnected | **0 violations, 0 unconnected**; V057 excluded (EXF01) |
| innercheck | 13 joined, 0 open, 2 single, 0 EXTRA JOIN, 0 loose, 9 same-net | the same 13 groups with the same members (TH1.1 in 8, TH2.1 in 5) |
| trackcheck | F.Cu 18 / B.Cu 46 joined, 0 open / extra / loose | the same |
| Fills | -- | every pour and plane unchanged (< 0.05 mil^2): In1 ZJ01, the F / B pours |

trackcheck has no readings for In1 / In2; innercheck covers those layers.

Crops in `work/S304_full/views/d8s304f/`:
- `before_V030_xray_In2`, `before_V030_xray_In2_fill`, `after_V030_xray_In2`
- `before_V021_xray_In2`, `after_V021_xray_In2`
- `before_TH1_xray_In1`, `after_TH1_xray_In1`, `before_TH2_xray_In2`, `after_TH2_xray_In2`
- `after_TH2_xray_In1`, `after_TH1_xray_In2`
- `teardrop_B_684_404`
- overview `overview_inner_after` (In1 + In2 over the X-ray, the changes marked)
