# Board B step 6c: F.Cu fixer ffa (west / centre) (2026-12-01)

Opus; ~210k tokens, 43 tool calls. The fixer's final report, saved by the orchestrator. Build `ffa`: no PROBLEM line,
readback 0; DRC the same 111 clearance items + one new `track_dangling` on TFF003's free end (a real dead end on the
photo: a step-8 exclusion); trackcheck F.Cu 42 joined, 0 open / extra / loose. Crops `work\B\views\ffa\` (n8_bare, n8_rfx,
n8_ffa_full, n8_ffa, bl_ffa, zc_bl_rfx, zc_bl_ffa).

**Files:** `B/decisions/zones/fcu_west.yaml` (ZFW01's outline and note), new `B/decisions/tracks/F.Cu/ffa.yaml`
(TFF001-TFF003); ZFC03 unchanged.

1. **rfw W1, the bottom-left corner (ZFW01):** the point [30.3, 440.29] -> `{arc: [127.7, 342.89, 97.4, 90, 180]}` (tangent
   to y 440.29 and x 30.3). Two edge points (`edges --thr 155`): x 93 design 434.14 vs arc 433.90 (-0.24); x 99 435.47 vs
   435.97 (+0.50). zonecheck box (20-160, 320-450): EXTRA (94.8, 438.0) 63.6 mil^2 gone; the rest identical (three bore-rim
   MISSING blobs; EXTRA (152.2, 440.1) 15.8 = rfw's D1); `--tol 0.5` in x 80-115, y 420-445: 0 blobs. Elsewhere the arc lies
   inside the H5 / H9 / H10 clearances (the corner piece SW of H5 / H9 is removed as an island before and after).
2. **rfc, the N8 strip and stubs as GND tracks:**
   - **TFF001 strip `w 3.54`** (812.4, 50.0) -> (813.47, 152.0): axis from 26 cuts at y 55-149 (centres 812.44-812.60 by R26,
     812.78-813.04 by L7, 813.21-813.43 by C13): a straight line 0.60 deg off vertical following the part column (rms 0.12;
     the build's off-45 note intended); width 3.39-4.04 raw, mean 3.47 design. It stops short of the brief's y ~187: the
     strip is constant only between the GND pockets (y 46.5-154.6); beside C12.1 / L6.1 the photo copper is 4.6-6.7 raw
     (centre 811.6-812.2), which ZFC03 already draws 4.9 wide. Gaps to the E lands drawn vs photo: R26.2 8.00-8.19 /
     7.97-8.27, L7.2 7.84-8.02 / 7.88-8.09, C13.2 7.99-8.18 / 8.00-8.12.
   - **TFF002 stub y 83.4 `w 2.76`** (812.75, 83.4) -> (846.9, 83.4): axis 83.39, width 2.80-2.87, tip 848.24 design; gaps
     7.40 / 6.89 drawn vs 7.34 / 6.85 photo.
   - **TFF003 stub y 118.05 `w 2.76`** (813.12, 118.05) -> (830.5, 118.05): axis 118.06, width 2.73, tip 831.87; gaps 7.30
     / 7.09 vs 7.33 / 7.10.
   - ZFC03 stays (the wider ends by C12.1 / L6.1, the nub at y 48.5, the three E spokes, which still reach the strip).
     zonecheck box (800-860, 40-195) MISSING 124 -> 4 mil^2 (the stub blobs 85.4 / 34.1 gone; `--tol 0.3` the strip's edge
     blobs 10.1 / 8.8 gone).
   - **Side effect in ZFE01 (ffb's file):** TFF002's tip now touches a small ZFE01 fill cusp at x ~842-849, y ~78-89 (before
     removed as an island): EXTRA (847.7, 80.9) 9.9 + (848.1, 85.2) 7.6 mil^2, no extra join. Fix: ZFE01's outline through
     R26.2 -> TFC008's axis -> VCE004 -> TFC009's axis -> L7.2 (passed to ffb by the orchestrator).
