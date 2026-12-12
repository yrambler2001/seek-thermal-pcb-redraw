# Step 4b X-ray reader xs27, S304_full_27 (2026-12-02)

Brief: the orchestrator's `S_x_common.md` + `S_x_xs27.md` (scratchpad). Report as given by the agent (saved by the
orchestrator). File `S304_full_27\netlist\xray\Inner.yaml` (8 findings: 2 paths, 1 plane, 5 blind areas; valid YAML);
crops `work\S304_full_27\views\xs27\`, helper scripts in its `scripts\` (crops, contrast, blends, profiles on chosen
lines only). Blind to the user's numbers; no git, no draw.py.

**How read**: the raw 16-bit `_origin.raw` files, not the CLAHE jpgs: pose C (XRay, least oblique) = the average of its 7
exposures, pose A (XRay@A) of its 8, mapped with registration.yaml. Higher = more absorption. Both faces are poured
almost everywhere, so the X-ray mostly shows **gaps** in copper as dark lines: a wide B.Cu gap ~2.9 units below the pour
level, the inner gap lines ~0.7-0.8. Every view compared with B.Cu and F.Cu shifted by each pose's face offset (checked
on the via holes: pose C component side +4.3 x, sensor side -5.0; pose A -7.5 / +6.8 in y). A "tint" view (X-ray grey,
B.Cu bare copper red) separates component-side gaps. Parts mounted in pose A (R2, C4-C7, U1, U2, L3 bright), removed in
pose C; the die in both.

**Paths: 2, both medium, far ends not seen**
- **x01, from TH1** (shutter coil terminal), ~9 mil copper, gap centres 14.5 apart, on neither face. Leaves TH1's ring on
  the right (TH1's clearance ring lighter on that side: the strip joins TH1); along y ~77 to x ~272, bends down-right under
  R2 through (308, 95), (335, 121), (362, 143), then beside the component-side trace from R2; lost at ~(373, 157); no via
  on its line before that. Crops `x01_TH1_strip.png`, `x01_x02_at_V001_R2.png`.
- **x02, from V001**, ~17 mil copper; gap lines at y 37.8 / 60.5 centred on V001 and stopping there (V001 one end); right
  to x ~410, then 45 deg down-right (lines at x - y = 344.5 / 376.5) to ~(574, 213), above P3's right row. Below that the
  dark lines are two vertical lines that follow the sensor-side shift between poses and show on the F.Cu photo, plus P3's
  lands: the end not resolved. By position only it might end at the P3 right via column (V024, V029, V030, V035, V037,
  V041): not seen. Crops `x02_V001_band.png`, `x02_end_F_lines.png`, `r_diag2.png`.
- **Depth**: the horizontal parts of x01 / x02 shift only +0.9..+2.1 in y between the poses, against ~-6.6 / +5.8 for the
  outer faces: both inner; which inner layer cannot be told (registration error ~1 mil, 1.8 near P3).

**Plane p01** (whole board, medium): the X-ray is uniform at pour level wherever the outer faces are; the x01 / x02 gap
lines have copper on both sides: their layer is a plane holding two isolated strips.
- Joined (no ring in either pose): all 21 vias of the 3 x 7 field (V020-V062; six checked one by one,
  `p01_joined_vias.png`, the others alike on `q1.png` / `q3.png`); V054-V057, V058, V002, V003.
- Cleared: V023, V028, V031, V036, V043, V050, V059 (a dark ring ~30 across, centred on the via in both poses: an inner
  clearance, `p01_cleared_vias_P3left.png`); TH1 and TH2 rings in all poses (TH1 joined to x01 only on its right).
- How many inner planes: not told by the X-ray.

**Blind areas** (x0, y0, x1, y1): n01 (215, 255, 470, 500) under the die; n02 (225, 185, 455, 265) the fan-out arc
(V004-V019 undecided, `n02_fanout_undecided.png`); n03 (475, 200, 625, 525) P3 (the right column shows no centred inner
ring, may join x02, undecided; V042, V047, V048, V049 undecided, `n03_P3right_undecided.png`; x02's end lost here); n04
(230, 455, 480, 565) L3 and the trace bundle (only component-side gaps show); n05 (215, 60, 480, 270) pose A only (the
mounted parts hide what is under them; pose C, parts off, was the main view).

**Second angle**: pose A (oblique along y) places the horizontal inner lines between the faces (inner) and proved the
vertical lines near P3 (x ~556 / 598 in pose C) are sensor-side copper, not x02; its frames add nothing beyond
averaging. Poses B and D mirrored and not registered: not used.

**Doubts**: x01's continuation along the component-side trace past (373, 157); x02's end near (560-600, 210-300);
whether V001 is joined only to x02 (it sits inside the component-side copper island tying R2.1-R2.4).

## The orchestrator (2026-12-02)
For 4c: compare with the user's numbers (TH1, TH2, V001 and the P3 right group carry numbers on this board). The plane
p01's joined / cleared lists are evidence for the layer-count trial.
