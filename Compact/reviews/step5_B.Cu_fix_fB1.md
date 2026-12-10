# Board B step 5: fixer fB1 (west B.Cu + the F.Cu end strip) (2026-12-01)

Opus; ~160k tokens, 54 tool calls. The fixer's final report, saved by the orchestrator. Build `--work fB1`; check
images `work/B/views/fB1/` (w2_before_shared, w2_after, w2_after_wide, w1_after, f1_before_shared, f1_after).

All three findings applied (F-1 at 6.69, not the brief's 6.89: see below).

**A-W1 applied** (`B.Cu/far_west.yaml` TBA021 / TBA022 / TBA023, VIN_LDO): `w 4.33 -> 6.5`, paths unchanged (axes within
0.5). Cuts (1-mil steps, `--len 8`): TBA021 x 469-477, 9 cuts, raw 6.14-6.48, mean 6.27 = 6.47 design, centre y
240.74-240.89 (0.1 off); TBA022 x 469-475, 7 cuts, raw 6.08-6.45, mean 6.24 = 6.44, centre y 266.24-266.42 (0.2 off);
TBA023 y 250-259, 7 cuts, raw 6.10-6.39, mean 6.23 = 6.43, centre x 495.41-495.48 (0.34 off).

**A-W2 applied** (TBA019, CAM_VCC16): the corner (376.81, 353.02) replaced by one straight segment (371.23, 358.6) ->
(376.81, 339.21), deliberately off-45 at the photo's own angle (16.06 deg from vertical; noted). 8 cuts y 342-356:
centres x 375.94 -> 371.99, fitted x = 474.435 - 0.2878 y, residuals within +-0.07; meets the vertical x 376.81 at y
339.21 (re-cuts y 334-338: x 376.67-376.74) and the 45-deg diagonal x+y 729.83 at (371.23, 358.6) (re-cuts 729.77-730.05);
within 0.01 of the reviewer's points; the rest unchanged.

**F-1 applied, width 6.69** (`F.Cu/centre.yaml`, new TFC026, GND): (609.25, 230.77) -> (620.67, 242.19), exactly 45
deg; TFC024 unchanged (the strip's axis x-y 378.42-378.57 in 8 cuts, mean 378.48 = TFC024's last point). 8 cuts across
(`--angle -45 --len 8`) raw 6.67-7.06, two `width --len 10` 6.90 / 6.86: mean 6.89 raw = **6.69 design** (F.Cu -0.2):
0.17 mm fits exactly (the brief's 6.89 was the raw mean). End: the copper ends along the axis at (623.10, 244.62); the
track end = that minus half the width, the round cap reaching the photo's end (13 edge runs: the end a little flatter
than a semicircle, up to ~1 mil of corner copper outside the cap). Drawn gaps 6.86 to SPIFI_SIO3, 10.16 to SPIFI_SCK.
Note "dead end as on the photo". The header comment of `centre.yaml` (lines 10-12) still said the end blob stays for
step 6 (updated by the orchestrator).

Checks: `draw.py B --work fB1 --drc`: no PROBLEM line; off-45 notes near these entries only TBA019's new segment
(16.055 deg, meant) and TBA029's existing 7.714 (untouched). DRC: nothing new with the changed entries except TFC026's
dangling end (replacing TFC024's); the USB_DM / DP_CONN items at x 1167-1200 (B.Cu) are not in these files (fB2's area).
trackcheck B.Cu box 300 200 520 380: 6 joined (incl. westg10 / westg16), 4 open (westg01 / 02 / 03 / 08: pours, as
before), 0 EXTRA JOIN, 0 loose. F.Cu box 580 140 640 260: 0 EXTRA JOIN, one loose piece TFC024 + TFC026 (the expected dead
end in C22.1's GND area), g10 open as before. Overlays: outlines follow the photo's copper at all three spots.
