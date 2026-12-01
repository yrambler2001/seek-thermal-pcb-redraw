# Board B: fixer fu1 -- the user's review comments 1-2 (F.Cu) and 9 (B.Cu, U4's pour) (2026-12-01)

Opus; ~229k tokens, 70 tool calls. The fixer's final report, saved by the orchestrator. Build `--work fu1`: no PROBLEM line,
readback 0; DRC 117 -> 116 (TFC026's dangling track gone, nothing new); trackcheck F.Cu 42 / B.Cu 106 joined, no EXTRA JOIN,
nothing loose. Files: `tracks/F.Cu/centre.yaml` (TFC024, TFC025, TFC026 removed; a header comment says why),
`zones/fcu_centre.yaml` (ZFC01), `zones/fcu_west.yaml` (ZFW03 note), `zones/bcu_east.yaml` (ZBE01).

- **1. F.Cu (607.1, 225.7) "field instead of a wire"**: the lower part of C22.1's GND finger and its 45-deg dead-end strip
  (the zone fill stopped at y ~221; only track copper below). TFC024 / TFC026 (with its `pour_gap`) removed; ZFC01's
  `[595.72, 239.4], [629.5, 273.18]` -> `[595.72, 221.97], {arc: [620.67, 242.21, 3.33, 135, -45]}` (SIO3's corner (633.07,
  237.1) follows). Rule-made: the finger x 604.8-609.35 (SCK / SIO3 clearances; photo 4.68 raw at y 215 / 222) and the
  strip's NE edge (SIO3's clearance x - y 383.17; photo 383.16). Traced: the strip's SW edge, a free edge beside the 10.28-wide
  bare channel (-45-deg cuts at 4 points: axis x - y 378.42-378.49, width 6.78-6.89 raw = 6.66 design -> edge x - y 373.74);
  the round end (copper to (623.10, 244.62) raw: a tangent arc r 3.33 at (620.67, 242.21)); the 3.3-wide strip beside SCK's
  clearance and the channel's end outside the outline (bare as on the photo). Box 585-645 x 140-262: 0 / 0 before and after.
- **2. F.Cu (733.5, 34.7) "field instead of a wire"**: the GND stub TFC025 (x 732.5) inside ZFW03: removed; the stub is now
  ZFW03's own fill between R25.1's / R25.2's 8.4 clearances (x 730.1-734.9) up to the layer's top side y 23.3 (outline points
  unchanged, note updated). Not done: 4.8 wide vs the photo's 5.5 (0.35 per side), tip at 23.3 vs 24.24: one straight top
  side, no local rule (not visible at 1x). Box 700-765 x 18-62 unchanged (MISSING 28, EXTRA 14 at the band's edges).
- **9. B.Cu (1300.4, 188.3) "poly more like on the photo (90/45 degree angles)"**: ZBE01 round U4.7 (round corners and
  clearance bulges vs the photo's straight-sided polygon). Outline from C1.1: `C1.1, (1279.5,162), (1298.06,180.56),
  (1320.65,180.56), (1320.65,224.51), (1328.14,232), (1356.6,232), (1356.6,274.04), ..., (1291.22,261.59), (1299.65,253.16),
  (1284.45,237.96), (1284.45,186.185), (1279.62,181.355), U4.3` (no longer through U4.4 / U4.5 / U4.1 / U4.2). Traced (raw,
  design +-0.1 outward): W on U4.7's land edge x 1284.45 (fit 1284.64, rms 0.07), E on its land edge x 1320.65 (1320.83), N y
  180.56 (9 points 180.57-180.84; 8.57 from the VIN track, the rule gave 178.99), NE corner square, SE chamfer x - y 1096.14,
  the bottom under U4.5 y 232.0 (1232.08; the old known place "U4.5 S"). Kept / extended rule lines: NW 45 deg along TBF031/3
  (x - y 1117.5), NW chamfer from U4.7's corner x - y 1098.265 (photo ~1098.55) into U4.3's clearance, SW 45 deg TBF012/4's
  line (x - y 1046.49; photo 1046.6-1046.8) to the W side; the bar unchanged. **Judgement**: the N side traced as a free side
  (1.57 further from VIN than the rule). Box 1238-1362 x 140-280: EXTRA 594 -> 100 (8 -> 5 blobs; W, E, N, SW and U4.5-S gone),
  MISSING 49 (40.5 = the VIN flare at U4.4, not this zone).
- DRAFTING.md / README listed "F.Cu TFC025 island stub 5.5" as one of B's own widths: updated by the orchestrator.

Crops `work\B\views\fu1\`: `c1_photo`, `c1z_photo`, `c1z_shared`, `c1_shared2`, `c1_fu1`; `c2_{photo,shared,fu1}`;
`c9_{photo,shared,fu1}`, `c9w_*`, `c9e_*`, `c9sw_*`; `zc_c1_*`, `zc_c2_*`, `zc_c9_*`.
