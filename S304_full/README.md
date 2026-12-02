# Board S304_full (PCB2436 REV3) -- redrawn from its photos, every element decided by the agent

Same principle, conventions, tools and agent rules as boards A-D: the shared inputs, the user's decisions for the sensor
boards, the method and the stops are in `SENSORS.md`; the principle, conventions, decision-file fields and tools in the
top-level `README.md`; the agent rules in `DRAFTING.md` (for this board every `A` in its commands and paths reads
`S304_full`). This file holds board S304_full's inputs, measurements, results and status. Main board A; a split of C.

## Inputs

`S304_full/inputs.yaml`: the aligned microscope set `..\aligned_sensors\S304_full\` (6848 x 5952 px, registered to
3_Top_No_Shutter; the component side from `bottom_flipped\`); every layer borrows the frame's `canvas` field, the
component-side artwork photos (B.Cu, B.Mask, B.Mask@*, B.Numbers) `canvas_B` (+ the faces' artwork offset); the
*@Unmasked edge layers and the X-ray stay on `canvas`.

| Layer | Photo |
|---|---|
| F.Cu, F.Mask | 3_Top_No_Shutter (copper through the thin blue mask; the cream field round the die bare) |
| F.Mask@Shutter | 2_Top (the coil shutter on) |
| B.Cu | 7_Bottom_No_Components_Sanded |
| B.Mask, B.Mask@Parts | 6_Bottom_No_Components, 1_Bottom (grey epoxy over the right end) |
| B.Mask@NoEpoxy, @NoEpoxy2 | 4_ / 5_Bottom_No_Epoxy(_2) (parts on, epoxy cleaned off) |
| *@Unmasked* (6) | the pipeline's unmasked stacks (the board on the mat / the yellow tape: the true edge), `tools\sensor_inputs.py unmasked` |
| B.Numbers | the user's numbers photo IMG_9528, warped (25 points, homography 10.0 / 18.4 px = 31 / 57 um mean / max: phone-lens distortion; fine for reading numbers) |
| XRay | x_ff103f11d4794ad69037a8d44900defe (the sharpest of the four X-rays in one pose; 24 points, 4.1 / 10.3 px = 13 / 32 um) |

The user's values photo IMG_9516 (red labels) is read by eye from `work\S304_full\inputs\src\`.

## Measurements and decisions so far

### Steps 1-2 draft: frame, registrations, outline, holes (agent r12s304f, 2026-12-01; review rv12s304f, fixes 2026-12-02)

Private build `--work r12s304f`: readback 0, DRC 0 / 0. Scratch `work\S304_full\r12s304f\`, crops `work\S304_full\views\r12s304f\`.
- **Frame**: y scale (all designed pitches run along y here) from P3 (2 x 14 = 28 lands, 0.4 mm; lands 2-13) B.Cu 321.87 +-
  0.11 / B.Mask 321.69 +- 0.09 px/mm and the filters' 0.5 mm pitch 320.69 +- 0.48 / 321.33 +- 0.18 -> **321.69 px/mm**;
  the scan 321.66 (y 321.40). No designed pitch along x: the scan's aspect **x / y = 1.00162** as the linear `canvas`
  field. Rotation 0 (P3 and the edges within +-0.1 deg). Bond fingers (22) 0.2396 mm. Origin = the outline's top-left.
- **The faces' artwork offset** (the orchestrator's rule, 2026-12-02): B ring - F ring over 16 via rings + H2 / TH1 /
  TH2 = **(+0.01, +0.19) mil** (se 0.04 / 0.03; drills agree F to B within 0.07): `canvas_B` = canvas + that constant
  (smaller than on the other sensor boards, 0.8-1.4 mil); the B rings sit on the drawn H2 / TH1 / TH2 pads.
- **Registrations**: numbers photo mirrored (as expected); X-ray not mirrored (board turned 177.3 deg), its two faces
  ~1.5 % apart in scale (registered on the vias' mid-depth).
- **Outline 732.66 x 646.42 mil (18.610 x 16.419 mm), four corners R 76.7** (redrawn 2026-12-02 to **the user's S1a
  answer "1: a"**: one clean rounded rectangle, each side at its outermost intact (routed) level = the board's physical
  edge; inward steps = filing / breakout; panel-tab remnants left out by their breakaway signs; one corner radius fitted
  to the visible corners, arcs tangent). **The sides decided by the orchestrator after the third reader rr12c**
  (`S304_full/reviews/step12_third_reader_rr12c.md`): the drafter and re-reviewer rr12a disagreed at the top / left; rr12c
  read the physical edge (air -> laminate 50 % = mid-depth wall) on the UNCLIPPED X-ray shots 84a9 / d517 / e69a (+ 79b9;
  the step-1 XRay ff103f11 clips bare laminate to black). Top at the routed sections x 64-260 / 490-650 (X-ray; the band
  out to -3.3 on the component-side photos is side wall / shadow; the **tab remnant x ~269-484** left out); left at the
  X-ray (+0.30 / -0.20; scratched laminate on the sanded photo from -0.3; the bump at y ~252-297 left out, the lower third
  4-7 in); right 732.66 from the photos (F 732.63 / B 732.69; the X-ray sees epoxy past it); bottom 646.42 = the sensor
  face (the X-ray 646.86 / 646.42). R 76.7 = the radius where the unfiled corners TL and BR deviate 0 on average on the
  X-rays (84a9 / d517 / e69a, rr12c's registration, read along rays) and the sensor-side photos. Diagonal deviation,
  visible corner minus arc (mil): TL +1.4 / +1.6 / +1.4 (X-ray), +1.5 / +2.0 (F); BR -0.6 / -1.2 / -1.1 (X-ray), -2.0 /
  -3.0 (F); TR -1.7 / -1.3 / -1.2 (X-ray, epoxy), -4.1 (F mask edge); BL (filed) -3.5 / -3.5 / -3.3 (X-ray), -3.3 / -7.6
  (F). Crop `work\S304_full\views\r12s304f\corner_check_new.png`. Origin = the new outline's top-left (every first-draft coordinate + (0.42, -3.54)). Earlier: the
  first draft 729.89 x 647.26, R 74.23; the S1a redraws 733.56 x 649.30 R 79.5 and 733.56 x 649.18 R 78.0.
- **Holes** (all plated): H1 hole 93.67 / land 146.3 at (487.93, 94.13), H2 65.81 / 80.33 at (308.80, 145.46) (closed gap,
  no net), H3 68.32 / 86.62 at (563.72, 541.18) (re-measured after review rv12s304f: its
  two faces disagree by (1.03, 0.71) mil -> the mean); H1 / H3 have no ring of their own (B pour + gold mask opening; the cream
  field on the sensor side); **TH1 / TH2** = the shutter coil's terminals, hole 42.68 / pad 60.72 at (122.34, 236.92) /
  (83.07, 551.11), the user's numbers **5 / 8**. Not drawn: a round B-side land d ~25 at (481, 554) (no hole).

## Status

| Step | State |
|---|---|
| 1. Inputs and frame | drafted (r12s304f), reviewed (rv12s304f: ok); the faces' offset `canvas_B` added |
| 2. Outline and holes | drafted (r12s304f), reviewed (rv12s304f): holes ok after the H3 fix; outline redrawn to the user's S1a answer, sides after the third reader rr12c (2026-12-02) |
| 3. Parts | - |
| 4. Netlist | - |
| 5. Routing | - |
| 6. Zones | - |
| 7. Silkscreen and mask | - |
| 8. DRC to zero, the user's review | - |
| 9. Gerbers and drill files | - |
