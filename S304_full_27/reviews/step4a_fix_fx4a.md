# Step 4a fix fx4a: S304_full_27's via positions -- one rule (2026-12-02)

Brief: the orchestrator's `S_fx4a.md` (+ `S_fx3_common.md`), scratchpad. Report as given by the agent (saved by the
orchestrator). Build `--work fx4a`; scripts and readings `work\S304_full_27\fx4a\` (the old file `vias_before.yaml`).

All 62 vias in `S304_full_27\decisions\vias.yaml` now sit at their drill + the board's ring - drill offset **(+0.32,
+0.81)** (larger than the expected ~(0, +0.6); why below). Build clean, DRC unchanged.

**1. Drill per via**: the F dimple (`measure.py circle F.Cu --ch s` at rmax 7 / 9 / 12, from the drawn point and again
from the first reading; counted if d 7.2-8.8, rms <= 2 px, >= 45 rays; the median of the runs that read) and the B hole
(the first B.Cu edge, d 4.8-7.2, two runs, plus canvas_B's (-1.18, +0.75)); the drill = their mean (56 vias); B only on
six: V028, V031, V036, V043, V050 (the die's edge cuts the F dimple; crops `f_v0xx.png`, `oF_v036.png`) and V026 (a mask
blemish on F, d 7.1, rms 2.3 px). F dimple - B drill median (+0.07, -0.24), sd (0.40, 0.33), n 56 (the reviewer: (+0.16,
-0.01)). Over 0.6 apart: 21 vias, largest V020 / V021 1.05 (the left field's top row, mostly y), V040 0.89, V055 0.88,
V048 0.83, V037 / V041 0.80: inside the board's spread; the mean used for all.

**2. The offset (+0.32, +0.81)** = the median of B ring - drill over 21 free rings (V005-V008, V010, V012, V013, V015,
V018, V019, V023, V028, V030, V031, V036, V042, V043, V047, V049, V050, V059); sd (0.50, 0.51), IQR x -0.03..+0.53, y
+0.53..+1.20; standard error of the median ~0.14. Left out: merged with a land or neck (V014, V017, V037, V041, V058),
inside wide tracks (V011, V016), broad copper (V004, V048), a wide trace (V009, V024, V035); with the wide-trace and
broad-copper groups (+0.35, +0.92) on 24, (+0.32, +0.99) on 26. Trace pull: fits leaving out the trace side give the same
centres (V005, V010, V028 within 0.04). Against the draft's drawn positions the same rings read (+0.12, +0.60), close to
the reviewer's (+0.03, +0.62): the draft's F-ring and B-ring placements had pulled that baseline toward the rings.

**3. Shifts** (new - old): all 62 median (+0.25, +0.90), median size 0.92, max 1.39 (V021); 57 over 0.5, 26 over 1.0. By
the draft's convention: 51 F dimple (+0.3, +0.9) up to 1.39; 7 F ring (+0.2, +0.6) up to 1.03; 4 B ring ~0.05 up to 0.7.
The reviewer's findings: V028 (465.4, 324.0) -> (465.5, 324.1); V036 (467.5, 390.0) -> (467.7, 390.1); V043 (466.1,
426.6) -> (466.4, 426.6); V050 (466.0, 465.6) -> (465.8, 465.6); V048 (559.7, 439.6) -> (560.6, 440.1); V004 (290.7,
214.1) -> (290.9, 214.3). Each note: one "step 4a fix (fx4a)" line; the header: a paragraph with the rule, the offset and
its spread (replacing the draft's position paragraph; the rest kept).

**4. Vias that do not fit the rule** (the rule kept): V036 1.20 off its own free ring (chords (466.5, 390.5), 1.25);
V013 1.02 (chords (368.8, 238.6), 1.08): on B the drill sits off-centre in its pad (annulus 6.5 / 2.2 on V036, 7.1 / 3.8
on V013); F does not show the same shift (the draft's F ring for V036 (467.47, 389.99) sits at the rule; V013's F pad
line looks centred at the rule by eye only); B ring - F ring varied with sd ~0.45 on the draft's 7 vias, so one B ring
does not pin the F ring to 1 mil. Their own rings would be V036 (466.5, 390.5), V013 (368.8, 238.7). Borderline: V047
(1.02 circle / 0.8 chords), V024 (wide trace, 1.06 / 0.8), V019 (0.89 / 1.03). The 21 free rings sit a median 0.66
from the rule.

**Build** (`draw.py S304_full_27 --work fx4a --drc`): no PROBLEM lines, readback 0; DRC 160 / 0: 22 clearance (U3 bond
lands), 62 drill_out_of_range, 62 via_diameter, 5 hole_clearance, 5 solder_mask_bridge, 4 via_dangling: the same set.
Touching-via hole gaps now: V017-C1.1 0.93 (was 1.85), V037 2.75, V041 1.85, V058 2.97 / 2.46 (all merged copper on the
photo).

Check images (`work\S304_full_27\views\fx4a\`): `chk_fan_*.png`, `chk_right_*.png`, `chk_left_*.png`,
`chk_below_*.png`, `chk_top_B.Cu.png` (the rings on the B pads, concentric with the F clearance arcs at 1x);
`sheet_B.Cu_rings.png`, `sheet_B.Cu_q1.png`; outliers `o_v013.png`, `o_v036.png`, `o_v047.png`.

## The orchestrator (2026-12-02)
Accepted as is (one rule for all 62; V013 / V036 keep the rule: about 1 mil, not visible at 1x).
