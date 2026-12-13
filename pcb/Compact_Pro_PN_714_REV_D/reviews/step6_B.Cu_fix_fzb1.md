# Board C step 6c batch 3: B.Cu pours, fixer fzb1 (2026-11-28)

Opus; ~318k tokens, 99 tool calls. The fixer's final report (saved by the orchestrator):

All four items applied. The private build `fzb1` matches `rbx` on DRC and trackcheck; every spot better or unchanged in
zonecheck.

**1. West W1, the bar at x ~392 (`zones/bcu_west.yaml`, ZBW01).** The bar's west edge measured at 13 points between y
387 and 411 (raw 388.45-389.13, mean 388.72), cuts at y 388 / 395 / 402 / 408 (widths 6.96 / 7.14 / 7.02 / 6.52). The
outline edge moves from x 390.05 to 388.75 for y 376-412, then steps back to 390.05 at y 412 (where the photo's edge
steps). R4.1's 7.3 rule now sets the edge at 388.98: the bar drawn 5.42 wide instead of 4.35 (photo 7.0); the R4.2
side stays at the rule. zonecheck: the 34.9 mil^2 missing sliver on the west side gone; the 23.4 on the R4.2 side stays
(the one-rule difference).

**2. West D1, the dead-end finger between C11.2 and R9.2 (new zone ZBW03, and ZBW01).** ZBW03: GND, priority 2,
`min_width` 2.2, no clearance rule; its outline runs over the other-net items whose rules make the gaps; only the free
edges traced from measurements (the bar's lower west edge at x 413.35, two 45-degree corner chamfers, the finger's tip
at x 476.95).
- Beyond the brief: a notch in ZBW01's outline round the finger (else ZBW01's own fill could come back west of
  ZBW03's traced edge, x 406-413, y 92-98, where the photo is dark); ZBW01's fill otherwise unchanged except at the
  root.
- The root join: KiCad hands a higher-priority zone of the same net its own area, so the two fills touch along ~17 mil
  instead of overlapping; KiCad still treats ZBW03 as connected (fill kept, 0 unconnected), so `island: never` was not
  needed.
- Result: the bar 2.33 wide (photo 4.0, the rule difference), joined; trackcheck 119 joined, no extra join.
- zonecheck: the 534 mil^2 missing blob gone; left: the bar's rule-narrowed west side (37.8) and a new 5.7 extra at
  R9.2's corner (LCORN type).

**3. Centre W1, the C18.1 - VE011 neck (`tracks/B.Cu/mid_east.yaml`).** The entry split: **TBE014** (the diagonal) w 3
-> 5.0 (11 cuts across the neck raw 5.63 -> 4.89 -> 5.76; the nine between the end flares mean 4.96 design; rms along
the diagonal vs the photo 2.08 at w 3, 0.33 at 4.9, 0.30 at 5.0, 0.29 at 5.1); **TBE028** (the stub into VE011) new,
w 3 as before. Both teardrops as in `rbx` (VE011's still points east along the stub, C18.1's about the same size).
zonecheck: missing 13.1 + 11.7 -> 8.4 mil^2 (C18.1's corner flare). Still not drawn: the photo's flare into VE011
along the diagonal (a teardrop difference).

**4. East W1, U4.7's bottom-left chamfer (`zones/bcu_east.yaml`, ZBE03).** The chamfer edge sampled at 19 points (rms
0.18): free part x - y = 1030.07 raw -> 1030.14 design; outline points -> (1306.0, 275.85) and (1276.13, 245.98).
Fill beyond the photo's edge 57.0 -> 0 mil^2; nothing else in ZBE03's fill changed (the BUCK_SW gap elsewhere as
before); U4.7, VE019, VE020 joined. zonecheck unchanged (15.4 missing, 107.1 extra: the extra is U4.7's square land,
the step-8 footprint fix).

**Checks (`fzb1`)**: no PROBLEM lines, no zone without fill, readback 0; DRC 63, 0 unconnected, identical to `rbx` item
by item; trackcheck B.Cu 119 joined, 0 open, 0 extra, 0 loose; the reviewers' zonecheck boxes `rbx` -> `fzb1`: west
missing 907 -> 376 mil^2, extra 758 -> 764; centre missing 110 -> 94; east and bottom unchanged.

**Files changed**: `zones/bcu_west.yaml` (CRLF kept; two header lines saying it is now edited directly, not via
`gen.py`; ZBW01 changed, ZBW03 added), `zones/bcu_east.yaml` (ZBE03's line only), `tracks/B.Cu/mid_east.yaml` (CRLF
kept; TBE014 changed, TBE028 added); each changed entry has a `FIXER fzb1 (2026-11-28, ...)` note with the measured
points.

Crops `work\C\views\fzb1\`: W1 `w1_bare.png`, `w1_before_fill.png`, `w1_after_fill.png`; D1 `d1_bare.png`,
`d1_before_fill.png`, `d1_after_fill.png`, `d1_root_after.png`, `d1_tip_after.png`, `d1_corner_after.png`; centre W1
`c3_bare.png`, `c3_before_fill.png`, `c3_after_fill.png`, `c3_td_rbx_fzb1.png`; east W1 `e4_bare.png`,
`e4_before_fill.png`, `e4_after_fill.png`.
