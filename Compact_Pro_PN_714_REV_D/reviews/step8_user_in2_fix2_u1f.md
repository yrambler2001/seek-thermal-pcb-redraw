# Board C step 8, the user's review batch 1: fixer u1f, second round (In2, 2026-11-30)

Opus; ~300k tokens (both rounds), 29 tool calls this round. The fixer's final report (saved by the orchestrator). The
user's comments 3, 4, 10 (`step8_user_review_comments_1.md`) and the rule "all 4 sides ... straight line without extra
small angles". Only `C/decisions/zones/in2.yaml`. No reviewer this time (the user checks on the review page).

- **3 bottom-left corner**: one arc R 107.79 about (124.81, 345.56), tangent to the bottom line (x 124.81) and the left
  line (y 345.56), fitted to 13 `measure.py` ray readings (rms 1.7; the chipped edge wanders -3.7 .. +2.5 round it);
  replaces the 17 traced corner points and the three points inside H5 (the arc passes 21.5 from H5's centre, inside its
  knockout).
- **4 free end above H5**: the traced end (17.02, 357.03) .. (26, 353.56) removed; the copper between the arc and H5's
  knockout tapers out at y ~361 by min_width (+22 mil^2).
- **10 edge under VCW035**: hole 1 now (717.3, 402.2) -> VCW035's centre (698.7, 402.2) -> (680.25, 402.2) -> (680.25,
  413.25) -> VCW036, replacing (717.3, 426.3) .. (682, 424); VCW035 (GND, unflashed on In2) gets the normal via
  knockout (r 15.725): the copper stops there, 1-6 above the photo's edge (+56 mil^2); hole 1 has no traced edge left.
- **Straight sides**: Z201 top y 26.01 (x 154.01 .. 1296.1), right x 1354.33 (y 81.59 .. 395.82), bottom y 453.35 (x
  1296.49 .. 124.81), left x 17.02 (y 345.56 .. 163.03); top-left arc R 136.99 about (154.01, 163.03) unchanged; the
  right corners one chord each inside H2's / H3's knockouts ((1296.1, 26.01) -> (1354.33, 81.59), (1354.33, 395.82) ->
  (1296.49, 453.35)), ending where the strip is below min_width (replaces the traced tips and the step at (1348.9 ..
  1354.33, 101.4)). Z202 / Z203 do not touch the outline.
- Pins 5-9, 11, 12, 14, 43: the batch-1 spots. Pin 13 sits on VE020's E spoke: P_BAR is gone; VE020's own relief
  (J2023, gap 6.2, N 4.9 / E 8.7 / S 4.2) unchanged (if meant: a joins question).

**Self-check** (`--work u1f --no-photos --drc`): no PROBLEM lines, readback 0; DRC 0 / 0 / 3 excluded; trackcheck In2 13
joined, 0 open / extra / loose (as shared); Z201 / Z202 / Z203 one fill piece each, Z202 / Z203 17.44 from Z201.

**Crops** `work/C/views/u1f/b2_*`: before / after corner_bl (3, 4), 10_vcw035 + cmp_10, corner_tr / corner_br +
cmp_corners_right, vcw035_wide.

**Doubts / questions**: (1) the right corners now run on as thin tapers (2.5 .. ~5) past the photo's old tips (top to y
~85 instead of 101.4, +58 mil^2; bottom to y ~392 / x ~1287); H2's / H3's knockouts read ~1-1.4 larger on the photo;
one chord at the photo's tips is the alternative (`b2_cmp_corners_right.png`). (2) The bottom-left arc sits up to 3.7
beyond the chipped photo edge (most at (63, 430)), 7.7 inside the outline arc. (3) VCW035's edge depends on it staying
unflashed on In2. (4) `C/README.md` still describes the old corner / tips / VCW035 edge (orchestrator).
