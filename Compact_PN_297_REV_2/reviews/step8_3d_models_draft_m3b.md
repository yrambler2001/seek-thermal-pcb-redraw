# Step 8 drafter m3b: 3D models (board B, 2026-12-01)

57 of board B's 92 parts have a 3D model. The build passes its self-check, but U3 has one placement conflict worth a look: the user's sensor model cannot put its stitches at the finger centres and its die centred on the etched marks at the same time.

**Files and entries (29 in total, each noted "STEP 8 m3b (2026-12-01)" with the evidence and the check results):**
- Footprints: 14 `model:` lines, covering the 0402 type, 0603, 0805, crystal, U6, U4, L3, the resistor arrays, U1, U2, U5, Q1, J2 and U3.
- Parts: 15 part-own `model:` lines. These are the 11 resistors on the 0402 type, L6, L7, L27 and TH1's shutter.
- Models folder (`B/models/`, not in git): four unchanged copies, each matching its source's sha256, plus `INDEX.md` listing them:
  - the user's 18-bond sensor;
  - the user's shutter (identical to C's copy);
  - A's ST ECMF02-4CMX8 and Amphenol J2 models.
- Nothing was downloaded and no terms were accepted.
- Parts with no model, as on A, C and D: fiducials, test points, holes, J1, J3-J9 and TH2 (the shutter model sits on TH1).

**Decisions:**
- KiCad's exact model: the 0402 capacitors, resistors and beads, L1 / L4, L8, U2 and U4. TDK's catalog gives L1 / L4 (MPZ1608Y101BTA00) a thickness of 0.8 mm, which settles the thickness C could not read.
- A's local manufacturer copies: L3 with C's transform, and J2 with its offset recomputed for B's signal row (-2.7508 mm).
- KiCad's closest, scaled (as C): U1, U6, X1 and R2 / R3.
- U5 (S25FL032P, USON 5 x 6): KiCad's WDFN 6 x 5. Its exposed pad (3.4 x 4.0 mm) matches the datasheet exactly; the height is scaled to 0.50 mm. The pin-1 dot lands at the corner where the photo's red dot is.
- Q1 (SOT-523): KiCad's own footprint names a SOT-523 model that KiCad 10 does not ship. SOT-323 scaled 0.762 x 0.8 x 0.682 is used instead. That gives the datasheet's 1.6 mm lead span, 1.6 mm body length and 0.75 mm height, but the body comes out 0.95 mm wide instead of 0.80.
- Shutter on TH1: pin 1 in TH1 (SHUTTER_B), pin 2 in TH2 (SHUTTER_A), as on C. Rotation z 90.205, offset (0.035, 0.28) mil.
  - The holes are 8.0455 mm apart and the pins 8.0598, so each pin sits 0.28 mil off its hole centre.
  - The paddle sits over U3, 0.53 mm above its cap.
  - No other top-side model is under the frame or the paddle. The closest is R1, 19 mil below the frame.

**U3, the doubtful place:**
- Along the row: the stitch row is centred on the finger row (offset y +1.77 mil). The stitches drift from -1.26 mil (finger 1) to +1.26 mil (finger 18). All are on their lands; at fingers 1 and 18 the stitch box reaches 0.18 mil past the land side.
- The conflict:
  - In the user's model the stitch lies 0.76-0.78 mm outside the die edge; the user's own footprint puts the finger centre at 0.72 mm.
  - On B it is 0.57-0.62 mm. On the fitted-sensor photos the die runs x ~128-280 and the stitches sit at x ~302, the finger centre. The etched marks frame the die tightly, with their centre at (203.2, 297.6).
- The choice: the die as close to the marks' centre as still keeps every stitch wholly on its finger. That is offset x -100.19 mil, putting the die centre at (202.35, 295.55).
  - The stitch boxes span x 305.9-308.26 and end at the fingers' outer tips, about 4.5 mil out from the land centres.
  - Each wire's loop reaches x 311.9, about 0.2 mm above the board. In a top view that is about 3.6 mil past the tips of the 6 free fingers (4, 5, 6, 13, 15, 18); this only shows at zoom.
  - The die is 2 mil north of the marks' centre.
- The alternative: centring the stitches on the fingers would move the die about 4.5 mil further west, over the west marks. That kind of offset was flagged as visible at 1x on C.
- Crops: `u3_3top2.png`, `u3_1top.png`, `u3_stitch_top.png`, `u3_marks_fcu.png` and the renders `u3_top.png`, `u3_stitches.png`, `u3_angle.png`.

**Other places worth a look:**
- R2 / R3's array centre is 0.29 mil from the lands' centre; left as noise.
- The shutter's hairpins (1.06 mm) are slightly wider than the 41.3-mil drills, uncompressed as on C.

**Self-check:**
- The build `m3b` (no photos) has no PROBLEM lines and reports readback check: 0 differences.
- The KiCad GLB export confirms every body is centred on its lands (0.00 mil), on the right side and at the right height. Pin-1 marks are correct for U1, U4, U5, U6, Q1 and U2's A1.
- Renders are in `work/B/views/m3b/`: `top`, `bottom`, `angle_top`, `angle_bottom` plus the U3 views above.
- DRC with `--drc`: 0 violations, 0 unconnected, the 5 decided exclusions. The start (`o8a`) had 4 clearance items; they are gone because of the other drafter's and the orchestrator's changes in the shared files. 3D models add or remove no DRC item.

**Possible manufacturer model to ask the user about:** a real SOT-523 model for Q1 (e.g. from Diodes for MMBT3906T). Not looked up (no web access), so no page URL or terms.
