# Board S304_full_27 steps 1-2: review rv12s27 (2026-12-01)

Opus; ~360k tokens, 135 tool calls. The reviewer's final report (saved by the orchestrator).

Review rv12s27 (board S304_full_27, drafter r12s27): steps 1-2 (frame, registrations, outline, holes). No notes,
READMEs or drafter files used. The drafter worked only from the aligned photos, which end in the pipeline's cut,
inside the board at the bottom edge; `registration.yaml` has no `unmasked:` entries. So the reviewer mapped the six
unmasked stacks itself with `sensor_inputs.unmasked_one` into its own folder (`work\S304_full_27\rv12s27\
unmasked_{Fns,Bm,Bs,Bp,Fsh,Bd}.jpg`) and read the board edges there: inside-out and outside-in colour-distance
profiles every 5 mil, plus crops. The green-mat stacks (Bm, Bd) are the cleanest; on the top-side stacks the white
glint on the edge pulls the inside-out reading inward. Units mil unless marked um; "+" = the photo is outside the
drawn line.

## Findings
| # | Place | Class | Measured | Drawn | Suggestion |
|---|---|---|---|---|---|
| 1 | Bottom edge (Edge.Cuts) | **wrong** | The visible edge is at about **725.5**. Intact parts x 85-235 / 400-555: Bm 725.65 / 725.63, Bd 725.32 / 725.62, Fns 725.38 (outside-in), Fsh 725.59, crops 725.3-725.6. The aligned B.Mask is cut at about 724.0 and the aligned F.Cu at about 725.6. | 724.66, so about 0.85 inside the edge (height about 725.75 with the top at -0.25) | E_bottom y = 725.5, bottom arc centres y 647.46. Map the unmasked stacks for this board (`unmasked:` in `registration.yaml`). |
| 2 | TR corner arc | doubtful | Radius tangent to the measured edges (Bm / Bd): **TR 75.4 / 76.9**, TL 79.8 / 79.4, BR 77.6 / 78.0, BL 79.2 / 79.2. At 312-318 deg the board is +1.0 to +1.9 outside the drawn arc (Bm, Bd, Fns by eye). Not damage: more board there, not less. | One R 78.04 for all four (the mean of the four is 78.2) | Keep one R (the user's rule; the TR error is about 0.8 at 45 deg), or ask the user about a separate TR radius, as board B had. |
| 3 | All 5 holes, face offset | doubtful | The B-face rings / lands sit at (-0.4..-1.9, +0.55..+1.5) from the F-face ones; mean about (-1.1, +0.9): H1 (-0.8, +1.4), H2 (-1.9, +0.9), H3 (-1.1, +0.7), H4 (-1.5, +1.0), H5 (-1.0, +0.6). The drills agree F to B: holes within 0.5; 21 vias F-B mean (+0.06, -0.04), sd 0.35. So the photos are registered and this is the fab's artwork offset between the faces. | The F-face centres (all within 0.2 of F); the face mean is about (-0.5, +0.45) away | Choose one rule (F face or the face mean) and use it for the vias (step 4) and the bottom parts too. |
| 4 | P3 on B.Cu vs B.Mask | doubtful (for step 3) | On B.Cu the right column reads 0.43 lower (+y) than on B.Mask and B.Mask@Dirty; the left column only +0.1. B.Cu's horizontal copper near there tilts +0.16..+0.41 deg in the drawn frame; the edges and vertical traces don't: a local warp of the B.Cu photo. | P3 not drawn yet | In step 3, place P3 from B.Mask, or check both photos. |
| 5 | Numbers photo, corner lands | doubtful, minor | Land outer edge (bluish ring) vs B.Cu: H3 100 um (+2.1, -3.4 mil), H4 80 um, H5 66 um; the phone photo is oblique (the hole walls show). | n/a | No dots there, nothing to change (lens distortion is fine for reading the numbers). |

Everything else **ok**.

## Frame fit (drawn: 320.77 px/mm along y, rotation -0.073 deg, canvas field dx = -3.8969 u, so x = 319.52 px/mm)
- **y: P3 is 2 x 14 lands at 0.4 mm on all three bottom photos.** Pitch per column (right x 585-605 / left x
  495-512): B.Cu 320.90 / 320.69 px/mm; B.Mask 320.69 / 320.72; B.Mask@Dirty 320.82 / 320.92; mean **320.79**. In the
  drawn frame the pitch reads 15.744-15.754 (0.4 mm = 15.748); per-land residual rms 0.05-0.09 mil (max 0.16).
  U1 / U2 0.5 mm columns: 320.06-321.95 (mean 321.0 +- 0.45).
- **x:** F.Cu die bond fingers (23 at 0.24 mm) 76.681 px = **319.50** px/mm (residual rms 0.89 px, 2.8 um); B.Cu R2 /
  L3 0.5 mm rows 319.81, 318.94, 320.09, 319.34, mean **319.55**. Measured anisotropy -0.40 % vs drawn -0.39 %; the
  scan's canvas_x 319.63 / canvas_y 320.59 (-0.30 %), within 0.06 %.
- **Via grid** (21 vias, ~1 mm): pitch 39.33 / 39.21 (0.999 / 0.996 mm); drill scatter 0.4-0.6.
- **Rotation:** intact edges top -0.03 deg, bottom 0.00, left -0.045, right -0.056; long vertical bus traces -0.036;
  P3's rows level on the mask photos (0.15 over 91 mil): right to about 0.05 deg.

## Registrations (scratch `regcheck.py`, `blobc.py`, `annulus2.py`)
- **B.Numbers vs B.Cu:** NCC at 14 interior features 13-42 um (ncc 0.53-0.89); 21 via-grid drills mean (+32, -8) um,
  rms 39, max 45; H2 ring 28 um; corners: finding 5.
- **All 22 green dots are readable** (mirrored in top view), each on its own via or hole; offset from the via centre
  at most 7.8 mil against a dot radius of ~12.8, none ambiguous: 4 on H1, 3 on H2; 2 on the via at (297.6, 50.3); the
  two 1s on the vias at about (300, 197) and (328, 197); 11 to 5 on the via column x 458-469; 11 to 5 on the via
  column x 559-567; 4, 3, 2, 1 on the vias at (535, 419), (532, 440), (535, 459), (521, 497).
- **XRay (b9307b17)** vs the mean of the F / B drills: 21 via-grid vias rms 11 um, max 19; 11 vias in the P3 area at
  most 25 um, except (521.3, 497.3) at 66 um; holes H1-H5 10-15 um.
- **XRay@A (67d59d47):** via grid rms 10, max 19; P3 area max 69 um at (566.6, 391.6); holes at most 16 um.
- **Choice:** the 7-image pose group (40463531, 515090b2, 60053962, 66f553be, 6f98799a, 9e0aa768, b9307b17) shows the
  board's true aspect 1.131 (face-on); the 8 upright images are foreshortened ~3.5 % along y (~15 deg tilt).
  b9307b17's through-hole openings 55.9 / 59.2 / 63.2 vs 53.5 / 56.1 / 59.9 on 67d59d47 (drills 60.9 / 64.5 / 68.3):
  the less oblique. The choice is ok.

## Edges (+ = photo edge outside the drawn line)
- **Top ok:** Bm +0.10 / +0.26, Bd +0.15, Fns +0.3..+0.9, Fsh +0.3; a tab remnant at x 245-395 up to 10 out (straight
  through is right).
- **Bottom: finding 1.** A break-off at x 240-290 +3; a recess at x 295-395 -2.5 on the bottom face only.
- **Left ok:** Bm +0.16 / +0.48, Bd +0.32 / +1.2, Fns +0.27 / +0.24, Fsh +0.6 / +1.6; a filed recess at y 240-460
  (-1 to -2.3) on every photo (straight through is right).
- **Right ok:** Bm -0.21 / +0.21 (y 85-330), Bd 0.0; the lower stretch y 450-580 0.5-0.7 in on Bm / Bd / Fns.
- **Corners, radial offset vs the drawn arcs:** Bm TL -0.31, TR +0.89, BR +0.64, BL +0.48; Bd TL -0.19, TR +0.42, BR
  +0.48, BL +0.39 (BR / BL mostly the bottom edge, finding 1; TR finding 2).

## Holes (centre / diameter)
| Hole | Ring or land, F face | Ring or land, B face | Hole (drill) | Drawn | Verdict |
|---|---|---|---|---|---|
| H1 (plated) | F.Cu (87.72, 78.00) d 60.86 | B.Cu (86.90, 79.58) d 60.67; B.Mask (86.88, 79.23) d 60.74 | B 41.86-42.02, F 42.9; F-B within 0.5 | (87.72, 78.18), pad 61.1, drill 42.2 | ok |
| H2 (plated) | (402.82, 117.04) d 60.97 | (400.67-401.07, 117.6-118.1) d 61.0-61.4 | B (402.07, 115.86) d 42.0-42.3 | (402.71, 117.36) | ok (finding 3) |
| H3 (unplated) | F.Cu (571.99, 76.41) d 86.73; F.Mask@Shutter (571.89, 76.27) d 86.59 | B.Mask (570.85, 77.31) d 86.12; @Dirty (570.79, 76.96) d 85.91 | d 60.6-61.2 | (572.0, 76.39), drill 60.6, land 86.5 | ok |
| H4 (unplated) | F.Cu (76.33, 651.11) d 98.42; F.Mask@Shutter d 98.96 | (74.6-74.9, 651.9-652.2) d 97.60 | torn, irregular: d 64.5-64.6 (fit rms 1.7) | drill 64.0, land 97.9 | ok (0.5 inside the hole's raggedness) |
| H5 (unplated) | F.Cu (571.68, 651.60) d 94.34; F.Mask@Shutter d 94.88 | (570.6, 652.2) d 94.0 | F 68.0-68.1, B 68.6 | (571.66, 651.65), drill 68.0, land 94.4 | ok |

- The drills of H1, H2, H3 and H5 sit about 1.3-1.6 mil to -y of their lands: the fab's drill registration; the drawn
  holes concentric with their lands is right.
- H1 / H2 plated (rings with clearance gaps on both faces and in the X-ray); H3-H5 unplated with an exposed land on
  both faces (plating cannot be fully settled from the photos; nothing shows plating). No large hole missing. The
  shutter's leads run to H1 and H2 (F.Mask@Shutter, out of focus), consistent with the dots 4 and 3 on them.

## Crops (`work\S304_full_27\views\rv12s27\`)
F1_bottom_edge.png, F2_TR_corner.png, F3_hole_faces.png, F4_P3_BCu_vs_BMask.png, F5_numbers_H3.png; dots_P3.png,
dots_top.png; context u_tabs.png, uc_all_Bm.png, uc_all_Fns.png, holesN_H345.png, holesN_H12.png, xrays_sheet.png,
ov_shutter.png. Scratch scripts and the unmasked images in `work\S304_full_27\rv12s27\`.

## Orchestrator's routing (2026-12-02)
1 (bottom edge) and 3 (the faces' offset, the `canvas_B` rule, SENSORS.md) to the drafter; 2 kept (one radius, the
user's rule; TR ~0.8 at 45 deg accepted); 4 noted for step 3 (P3 placed from B.Mask); 5 accepted.

## Fix (drafter r12s27, 2026-12-02; 35 tool calls)
- **Edges on the unmasked stacks** (`registration.yaml` `unmasked:` Fns, Fsh, Bm, Bp, Bn, Bd, Bs; grid residuals
  0.02-0.24 px; inputs.yaml *@Unmasked on `canvas`; Edge.Cuts -> B.Mask@Unmasked). Edge read at the steepest rise into
  the board's blue surface (not a fixed threshold), median of the six stacks over the regular sections (the regular
  sections corrected: the top tab region had partly counted as straight). **Outline 641.40 x 725.55 mil** (16.292 x
  18.429 mm; was 641.07 x 724.66; the bottom 0.9 out, as the reviewer read); every edge within 0.6 of the single
  stacks (the shutter stack 0.9). Origin px (216.224, 306.479) (was (219.378, 306.824)): every coordinate moved
  (+0.39, +0.04). **One R 77.97** (clean fits only, rms < 0.45: TL 80.15, TR 76.07, BL 77.85, BR 77.79). Not drawn: top
  tab remnant x 238-411 up to 12.7 out (the aligned cut had hidden most of it) + a notch 3.9 in at x 411-454; bottom
  2.5 out at x 238-294, 5.2 in at x 294-398; left filed 3.2 in at y 232-478; right chip 1.1 in at y 459-496.
- **`canvas_B`**: B minus F ring / land centres at the 5 holes on B.Cu, B.Mask, B.Mask@Dirty (15 readings) **(-1.18,
  +0.75) mil**, sd (0.44, 0.37), top and bottom holes alike (a constant); vias as a cross-check only (-0.85, +1.67, their
  B pads pulled +y by teardrops / traces). frame.yaml `canvas_B` dx [-1.18, -3.8969, 0, 0, 0, 0], dy [0.75, 0, ...]; on
  it: B.Cu, B.Mask, B.Mask@Parts / @NoPlastic / @Dirty, B.Numbers; on `canvas`: the sensor-side photos, the X-rays, all
  @Unmasked. Holes at the F ring centres: H1 (88.11, 78.23), H2 (403.09, 117.41), H3 (572.39, 76.43), H4 (76.67,
  651.15), H5 (572.05, 651.69). Checks `chk_holes_B.png`, `chk_outline_unmasked.png`. Build: readback 0, DRC 0 / 0.
