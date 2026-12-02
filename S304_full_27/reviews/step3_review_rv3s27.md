# Step 3 review, S304_full_27: reviewer rv3s27 (2026-12-02)

Brief: the orchestrator's `S_rv3_common.md` + `S_rv3s27.md` (scratchpad); drafter p3s27 (`--work p3s27`). Report as
given by the agent (saved by the orchestrator). Crops and measuring scripts `work\S304_full_27\views\rv3s27\` (`V\`).

**Verdict:** the drawing fits the photos. One small "wrong" (C1's land size), one "doubtful" (pin 1 of the arrays,
which nothing on the board marks), a few remarks. All the brief's specific spots check out.

## Findings

| # | Severity | Place | Measured (command) | Drawn | Suggestion | Crop |
|---|---|---|---|---|---|---|
| 1 | wrong (small) | C1 (466.5, 258.8), B.Cu / B.Mask | `measure rect`: C1.1 19.38 x 20.75 (B.Cu), 18.82 x 20.57 (B.Mask); C1.2 20.11 x 21.20 / 19.99 x 21.26. The other 10 cap lands 21.2-22.1 tall (`edges`; `rect` on C2.1, C4.1, C7.2: 19.1-19.9 x 21.2-22.1) | SMD0402_P36, 19.8 x 22.4; the C1.1 box ~0.9 outside the copper at top and bottom | C1 its own measured land (~19.6 x 20.9, centre unchanged), or accept the shared type: only shows at zoom >= 10; the centre is right (466.58, 258.83) | `V\F1_C1_land_height.png`; compare C2 `V\c12_bcu.png` |
| 2 | doubtful | R2, L3, U1, U2: which end is pin 1 | no pin-1 dot on the bodies (B.Mask@NoPlastic) or the silk (B.Mask) | R2 / L3 pin 1 top-left; U1 / U2 pin 1 top-right; lines pair 1-8, 2-7, 3-6, 4-5 across | harmless for 4-line arrays; G2 may renumber to C's line convention | `V\u12_silk.png` |
| 3 | ok, remark | 0402 land height | board mean ~21.7 (B.Cu 21.6-22.1, B.Mask 21.2-22.3) | 22.4 | +0.7, zoom-only: no change | - |
| 4 | ok, remark | TH1 / TH2 value | - | "MountingHole" (carried over from H1 / H2) | optional: "shutter coil terminal" (C uses "TH") | - |
| 5 | ok, remark | U3, TH1, TH2 names | not printed; names from C's roles | - | notes / README should say "provisional" | - |
| 6 | ok, remark | U1 / U2 / L3 value | no red label on IMG_9510 | "4-line filter array 0804" | C's matching parts (L2 / L5) are BK20104M121-T 120R bead arrays: a provisional candidate | - |
| 7 | ok, remark | U3 mask | one window round the whole row on the photo (x ~231-450, y ~262.6-284) | per-land openings | step 7 | `V\u3_fcu.png` |

## Specific spots
1. **U3's bond lands (F.Cu): ok, high confidence.** 23 lands at 9.449 (0.24 mm), centred on x 340.25; land centres
   within +-0.19 of the drawing (`width` cuts at y 276; land 1 233.22-239.43, drawn 236.31; land 23 441.17-446.97,
   drawn 444.19). Bottom ends 279.7-280.1 (drawn 279.83); lands with no trace above end at 264.8-265.3 (drawn 265.08).
   Width 5.8-6.2 at 50 % against 5.63 (gold bloom: ok). Land 1 at the left end is right: the copper runs on from land 1
   (left, down to y 282.3) and from lands 18 and 20 (down to y 283.45, under the die) = C's GND pins 1, 18, 20
   (`C\decisions\nets.yaml`); lands 22 / 23 have no trace, like C's unconnected 22 / 23; numbering from the right would
   put GND at 23, 6, 4 from the left (none run on). Crops `V\u3_left_bare.png`, `V\u3_right_bare.png`,
   `V\u3_l3l4.png`.
2. **P3: ok, high confidence.** Using the mask photos is right: on B.Mask the land y-offsets are -0.23..+0.07 (left row)
   and ~-0.4..+0.3 (right row) (`edges`, `p3rows.py`); on B.Cu the left row ~0 but the right row +0.45..+1.07 (mean
   +0.65); B.Cu also reads the via holes beside the right row 0.44-0.76 lower than B.Mask (e.g. (564.98, 331.36) vs
   (564.54, 330.60)), +0.22 at the left row; R1 at x 520-580 agrees on both: a local distortion of the sanded photo, not
   the artwork. Row spacing fits: B.Cu free ends (left-row inner ends median 517.6, right-row outer ends 612.68) give
   95.08 (drawn 94.96); B.Mask row centres 497.9 / 592.48 (drawn 497.69 / 592.65); lands B.Mask 8.3-8.65 x 38.4-39.9,
   B.Cu 7.6-9.4 x 39.8-40.3 (drawn 8.5 x 39.6). Pin 1 = the right row's top end at (592.65, 316.2), a tab above it;
   ground: top-left tab + pin 2 (into the pour past x 526), pin 7 (outer end into the right-hand pour), bottom-left tab +
   pin 24 (joined, via at (523, 496)), the top-right and bottom-right tabs; no other contact touches the pour: the plug
   column's ground set {2, 7, 24} + the four tabs. Remark: the same copper also fits the receptacle column (J1) with pin
   1 at the bottom-right: the 180 deg renumbering gives every land the same signal; the plug numbering matches the part.
   Crops `V\p3_bmask.png`, `V\p3_tl_zoom.png`, `V\p3_pin7_zoom.png`, `V\p3_bl_zoom.png`, `V\p3_tr_zoom.png`,
   `V\p3_br_zoom.png`.
3. **U1, U2, L3, R2: ok.** R2: free inner ends (B.Cu 100.80 / 122.0) -> y 111.40 (drawn 111.54), x within 0.4 per land.
   L3: inner ends 487.53 / 508.98 -> 498.26 (drawn 498.08); bottom outer end 530.52 (drawn 530.80). U1 / U2: left column
   362.6-384.3 (centre 373.45, drawn 373.27), right 405.6-428.0 (~416.6, drawn 416.9); in y B.Mask 0..+0.6, B.Cu
   -0.4..-0.2, the drawing between. Lands 9.3-10.7 x 21.5-22.1 (drawn 10.45 x 21.8). Rotation U1 / U2 -90, R2 / L3 0.
   U1 / U2 are arrays, not ICs: bodies ~37 x 82 mil (0.94 x 2.08 mm), 4 half-round terminals per long side at 0.5 mm,
   identical to L3; no leads, no markings, no 6-pin part. The copper strip under U1 (x 391-399) and U2 (x 393.6-397.2)
   is a trace under the mask. Crops `V\u12_noplastic.png`, `V\l3_noplastic.png`, `V\r2_bcu.png`, `V\r2_bmask.png`.
4. **The six caps and R1: values ok; C1's land is finding 1.** IMG_9510 (`V\img9510_caps.jpg`): R1 51R; R2 10r (body
   "100"); C1 2u2, C2 1n, C4 2u2, C5 1n, C6 2u2, C7 1n, each red label on its own cap next to its silk: all match. Cap
   centres within 0.25 on both photos. R1 (530.06 / 569.64, 215.85) vs drawn (530.13 / 569.63, 216.19); land 19.9 x 19.5
   vs 20.05 x 19.9.
5. **holes.yaml: ok.** Footprint blocks of the step-1-2 build (`drafts\r12s27`) vs p3s27: only Reference H1 -> TH1, H2
   -> TH2; H3-H5, positions, pads, drills and values identical.
6. **Missing or extra: none.** Every B.Mask opening has a drawn land (R2 8, caps 12, R1 2, U1 / U2 16, L3 8, P3 28, plus
   the holes); the F side has only the bond window, TH1 / TH2 and H3-H5. No C3 anywhere (no silk, land or label: a gap in
   the original's numbering). Vias (the 3 x 7 grid at x 130-210, y 285-520; (300, 48), (453, 251), (350 / 390, 495)):
   step 4. Crops `V\whole_bmask.png`, `V\whole_fmask.png`, `V\whole_bcu.png`.

## Checked and right
Paste: U3's bond lands F.Cu + F.Mask only; every soldered B-side land has B.Paste incl. P3's four tabs; TH1, TH2,
H3-H5 none. Designators: the printed R1, R2, C1, C2, C4-C7, U1, U2, L3, P3 each beside the part drawn under that name.

## The orchestrator's routing (2026-12-02)
- 1 (C1 0.6-0.9 mil lower lands, zoom >= 10 only): accepted (no over-polishing); the centre is right.
- 2 (arrays' pin 1): accepted for step 3; G2 numbers the lines by C's convention if needed.
- 4 (TH1 / TH2 value): the five boards' values differ ("TH", "shutter coil lead", "Shutter coil terminal",
  "MountingHole"): one value for all five, B / C's "TH", in the cross-board fix batch.
- 3, 5, 6, 7: no change (5: the drafter's notes say provisional; 7: step 7).
