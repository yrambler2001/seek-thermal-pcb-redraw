# Board C step 8, the user's review: fixer u3w (hand-drawn copper -> tracks, 2026-11-30)

Opus; ~251k tokens, 71 tool calls. The fixer's final report (saved by the orchestrator). The user (review page, F.Cu
(1202.5, 320.9)): "is it possible to draw this using the wire instead of hand drawn plane"; the user's choice: all
three small hand-drawn copper areas of that kind become tracks. No reviewer (the user checks).

1. **VIN_LDO area** (zone ZFE04 removed), `tracks/F.Cu/east.yaml`: **TFE015** L27.2 -> (1190.94, 315.09) -> U1.4, w 9
   (a 45-degree diagonal from L27.2's centre, then down into U1.4; the diagonal 8.90-9.30 raw = 9.29 design, centre x-y
   876.0 vs L27.2's 875.85; the vertical's centre 0.15 from U1.4's x); **TFE016** (1217.0, 299.35) -> U1.3, w 10
   (straight down from inside C14.2; centre x 1216.97, 9.67-9.92 raw at y 313-316 = 10.0 design, 1.0 over the 9 class);
   **TFE017** the bar (1190.94, 322.4) -> (1217.0, 322.4), w 10 (centre y 322.40, 9.64-10.15 raw at x 1200-1207). The
   flares into L27.2 / C14.2 come from their land type's teardrop setting (U1's adds none to tracks this wide). New
   difference: TFE016's right edge ~0.5-0.9 past the photo at y 317-321 (6.9 mil^2, zoom-level).
2. **GND neck U1.5 - U1.2** (zone ZFE05 removed): **TFE018** U1.5 -> (1217.0, 363.1) -> U1.2, w 10.4 (SE at 45 degrees
   from U1.5's centre, a short vertical stub inside U1.2; five cuts: centre x-y 853.0-853.4, width 12.0 -> 10.2 raw
   narrowing toward U1.2; the narrowest design reading, no teardrop on U1's lands at this width).
3. **SHUTTER_A at TH2, B.Cu** (zone ZFL01 removed; `zones/flares.yaml` has no entries now): TH2's teardrop setting alone
   drew a 24.5 flare on both sides of TBB016 (129 mil^2 over the photo); the setting also makes the In2 flare, so a
   per-pad entry **TDT02** for TH2.1 in `teardrops/th.yaml` (the same 0.4 / 0.9, curved, prefer_zone, plus
   `two_segments: false`) and a straight-through point on TBB016 at (501.0, 387.88) (where the photo's fillet meets the
   trace's top edge): the B.Cu teardrop stops there. Result 0 missing, 20.5 mil^2 extra on the lower side (the zone left
   11.4); the upper fillet matches; the In2 flare unchanged.

Notes: `FIXER u3w` in the `zones/fcu_east.yaml` / `zones/flares.yaml` headers, TBB016, the `joins/fcu_east.yaml`
header (comment only), the teardrop note in `footprints/TH_PTH_41_61_IN2.yaml` (values unchanged).

**Self-check** (`--work u3w --drc`): no PROBLEM lines, readback 0; DRC 0 / 0 / 3 excluded; 32 zones (35 - 3), 560
teardrop pieces; trackcheck F.Cu 48 / B.Cu 119 joined, 0 open / extra / loose (as shared); g46, g47, westg32 joined.

**Doubtful**: the TH2 fix uses the extra point on TBB016 + `two_segments` (the B.Cu teardrop shorter than In2's from the
same pad setting; the plain alternative: 24.5 on both sides, 129 mil^2 over the photo); a sliver up to ~2.5 of the
lower teardrop side over dark laminate at B.Cu (490-499, 388-391); TFE016 / TFE017 / TFE018 own measured widths (10.0 /
10.0 / 10.4) instead of the 9 class.

**Crops** `work/C/views/u3w/`: `s1_vinldo_sbs.png`, `s2_gndneck_sbs.png`, `s3_shuttera_sbs.png` (photo | before | after;
single `_photo` / `_before` / `_after` crops beside them).
