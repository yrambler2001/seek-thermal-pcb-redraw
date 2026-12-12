# Step 9 review g9i: board D fab files, inner copper layers In1.Cu to In4.Cu vs the ground-down photos

Independent reviewer g9i (2026-11-25). Saved by the orchestrator; the orchestrator's decisions are at the end.

Scope: `D-In1_Cu.g1` to `D-In4_Cu.g4` in `out\D\fab\faithful\D_faithful_ENIG`, read with gerbonara. All values are in board mil. Every photo edge is corrected by half the layer's reading offset.

Result: everything at the vias, the In4 split slots and the main pour edges matches the photos. The differences above 1.5 mil are all at the outer pour outlines: four real and two doubtful.

## What I checked

| Item | How | Result |
|---|---|---|
| Pour outer edges (pull-back from the outline) | Rays every 2 mil along the whole outline, Gerber vs photo; `measure.py edgeline` on each straight side | Main sides match within ±0.4 (In4 top −0.9). Local differences in W1–W5 |
| Pad on the via or not (all 153 vias × 4 layers) | Copper share in a ring at r 6.5–8.5 on the side away from the drill offset, Gerber vs photo | 0 mismatches in 612 checks (In1 39 pads, In2 72, In3 69, In4 22) |
| Pad and anti-pad radii | Rays every 7.5° around each via | Match (numbers under "What I found right") |
| Thermal reliefs In1 / In4 | Copper arcs on a circle at r 15.7 | Spoke count, angle and width match; inner ring slightly bigger on the photo (minor) |
| Track exits, teardrops In2 / In3 | Arcs at r 12.9; widths across track ends at r 10 / 11.5 / 13 / 15 | Match within about 1 mil (minor) |
| In4 split slots | 32 cuts across the slots | File 8.43 vs photo 7.85–8.88, centres within ±0.35 |
| All zonecheck blobs (full lists, not only the top 25) | Sorted by place (via / edge / interior), every larger one looked at with `view.py` | Explained below |
| File attributes, job file | Headers | L2–L5 Inr, positive, no clear-polarity objects; stack order correct |

## Findings, ranked

**W1 – In2, tongue left side, GND pour (ZI201), x 155–175 / y 822–912. Verdict: real (probable).**
- On the photo the pour edge sits 5.3–6.0 mil further in than in the file.
- File edge: x 164.5 (pull-back 8.75). Photo (`measure.py edgeline`): 169.7–170.5 at y 840–875, about 169.5 in the dent, 168.6 at y 910, 166.6 at 915, 165.7 at 920, and back at 164.3–164.7 from y 925.
- At the shoulder corner bisector: photo pull-back 21.7 vs file 18.46.
- zonecheck: EXTRA at (166.9, 852.6), 389 mil², thickness 6.9. Visible at 1x.
- The band between 164.5 and 170 reads grey 133 and greenish, against laminate 106 and In2 copper 241. That is In3's pour (edge 164.3) showing through, not In2 copper. In3 matches the file at the same spot.
- Caveat: wearing-off of copper near the edge during grinding cannot be fully excluded, but the edge is crisp and steps back sharply at y about 915.
- Fix: run the In2 tongue-left edge at about x 170.3 from the shoulder to y 905, back to 164.5 by y 922, with a bisector pull-back of about 21.7 at the corner.
- Crops: `W1_In2_tongue_sides.png`, `W1_In2_vs_In3_shoulderL.png`

**W2 – In4, tongue right side, VIN_LDO pour (ZP04), x 460–466 / y 876–916. Verdict: real.**
- The file copies the outline's shallow dent into the pour: edge at x 460.8 over y 884–910, 3.8 deep.
- The photo edge is straight at x 465.2 ±0.3 along the whole of y 840–935, so the difference is 4.0–4.4.
- zonecheck: MISSING at (463.3, 895.5), 130 mil², thickness 4.0.
- In1, In2 and In3 do follow the dent on the photo (In1 460.8–461.3 vs file 460.4; In2 471.0–471.7 vs 470.6; In3 470.5–471.6 vs 470.9), so the file is right on those layers.
- Fix: straight In4 edge at x of about 465 on the tongue's right side.
- The In4 left side probably had no dent either (see W5).
- Crops: `W2_In4_tongue_right_dent.png`, `W2_In1_In2_In3_dent_ok.png`

**W3 – In1 (ZP01) and In4 (ZP04), inner pour corners at the tongue shoulders, about (470, 818) and (170, 819). Verdict: real.**
- On the photo the pour reaches further into these corners: its corner is more rounded than the file's.
- Pull-back measured from the shoulder arc's midpoint along the 45° bisector, file vs photo:
  - In1 right: 31.6 vs 28.7
  - In1 left: 30.3 vs 27.4–27.9
  - In4 right: 31.6 vs 28.3
  - In4 left: 30.3 vs 27.5
- In2 and In3 match (19.97 vs 20.3 / 20.4; 18.4 vs 18.4).
- zonecheck MISSING blobs: In1 67 + 31 mil², In4 68 + 53 mil², thickness 2.7–4.0.
- Fix: smaller corner on In1 / In4 at both shoulders, so the bisector pull-back is about 28.5 on the right and 27.6 on the left.
- Crop: `W3_In1_In4_shoulders.png`

**W4 – In3, lower-right pour corner (ZI301), on the arc with centre (572.0, 697.4). Verdict: real (probable).**
- The edge is clean on the photo, but the curve has a different shape: flatter than the file's arc.
- Pull-back at 5 / 15 / 25 / 35 / 45 / 55 / 65 / 75 / 85° from the arc centre:
  - Photo: 9.45 / 9.8 / 12.0 / 14.1 / 15.9 / 16.9 / 16.9 / 15.8 / 14.3
  - File: 11.5 / 12.85 / 13.85 / 14.55 / 14.95 / 15.05 / 14.75 / 14.15 / 13.2
  - So the photo copper is up to 3.0 mil closer to the edge near (630, 712), and about 2 mil further in near (600, 752).
- In1, In2 and In4 match on this arc (In2 within ±0.9).
- zonecheck: MISSING at (624.8, 711.6), 73 mil², thickness 3.2; EXTRA at (597.3, 741.2), 41 mil².
- Fix: trace this corner from the photo pull-backs above.
- Crop: `W5_In3_lowerright_corner.png` (the crop file names are numbered differently from these findings)

**W5 – In4, left side, outer pour corners rounded on the photo. Verdict: doubtful (likely grinding wear). Visible at 1x.**
- Top-left corner (VDD pour), file corner at (17.05, 116.05):
  - Photo edge x at y 120 / 130 / 140 / 150 / 160: 25.05 / 21.95 / 21.15 / 19.85 / 18.95, against the file's 17.05.
  - 9.6 mil at the bisector.
  - zonecheck: EXTRA at (20.9, 142.7), 406 mil², thickness 8.6.
- Notch corner (VIN_LDO pour), file corner at (115.9, 813.8): photo 9.4 mil in at the bisector. zonecheck: EXTRA at (121.1, 809.2), 128 mil², thickness 8.5.
- Tongue left below the dent: photo x 177.0–177.2 at y 915–930 vs file 174.1. zonecheck: EXTRA 87 mil², thickness 3.5.
- Why I think it is grinding wear:
  - It is all on In4's left side, which is elsewhere ragged and brown-stained (y 230–390 and the lower-left chamfer).
  - The matching right-side corners on In4 are sharp, and In1–In3 match at these places.
- If the orchestrator reads it as design instead: round In4's corners (radius about 23), and use straight tongue sides with no dents (see W2).
- Crops: `W4_In4_topleft_corner.png`, `W4_In4_notch_corner.png`, `W4_In1_In4_tongue_left.png`

**W6 – In1, reliefs of VU010 / VU019 / VU030 / VU039 (x ≈ 42, y 123–237). Verdict: doubtful (photo registration).**
- On the photo the whole relief pattern sits about 1.5–2 mil further +x than in the file.
- West outer gap edge 2.0–2.9 inside the file's (VU019: photo 17.75–18.4 vs 20.15). zonecheck MISSING crescents of 27–44 mil² each, thickness 2.2–2.8; EXTRA on the east side 19–21 mil².
- On In4 the same vias' anti-pads sit within 0.4 of the design. Bare vias near them on In1 are within 0.6.
- No fix.
- Crop: `W6_In1_relief_column.png`

## Minor (under about 1.5 mil, or single zoom-only spots)

- **In4 top edge:** photo pour edge 0.9 closer to the board edge (16.07 vs 17.0). It is tilted 0.17°, going from −1.5 to −0.35 along the edge — the photo tilt near board edges already noted in DRAFTING.md.
- **In1 top-left chamfer:** photo edge 1.3–1.9 further in (low contrast, pale laminate). EXTRA strip at (38.3, 111.8), 367 mil², thickness 3.2. The corner at (116, 17) measures within 0.75.
- **Relief inner ring, In1 / In4:** file r 11.3, photo 11.95 (In1) / 11.75 (In4). The gap's outer radius is equal (20.15 vs 20.02 / 20.20). Relief gap ends are etched rounder on the photo (slivers about 2.5 thick); the new fab will round them too.
- **Teardrops (In2 / In3):** present in the files and small: about 4.9 wide 0.9 mil outside the pad, 3.6–3.9 by r 11.5. The photo flares match within about ±1 mil; VL054, VL049, VL016, VL013 and VL014 on In3 are 1–1.4 wider on the photo.
- **Track–pad joins:** small shape differences at In3 VL062 / VL019 / VL022 and In2 VL056 / VU028 (9–16 mil², thickness ≤ 2.7). The tracks themselves are on axis (e.g. VL062: photo x+y 1072.3–1073.2 vs 1072.35).
- **In1 single spots:**
  - VL055 anti-pad flattened on its east side (585 vs 587.65).
  - VL061 has a pit in its relief ring at (124, 683).
  - VU073's east relief-gap corner (24 mil²) and SE spoke root (47 mil²).

## Photo artefacts (not differences in the files)

- **Crescent at every via without a pad:** the original's drilled holes sit 3.1–3.5 mil +x of the inner artwork, so the plated barrel shows outside the area zonecheck skips. The new fab will centre the artwork on the holes.
- **In1 pale laminate at the edges** (saturation about 93 vs copper 22–25): MISSING blobs at (89, 792) 873 mil², (154.8, 860.1) 320, (13.0, 662.7) 161. The copper edges themselves match (115.0 vs 115.1 at y 800).
- **Ragged, worn pour edges:**
  - In2: left edge y 110–235 (313 + 81 mil²), chamfer at (59–106, 747–768) (174)
  - In2 / In3: tongue bottom-right corner (61 / 32)
  - In3: left edge (103 / 205), top edge x 500–535
  - In4: left edge y 230–390 (166 / 135 / 84), lower-left chamfer (44 / 39)
- **Scratches or stains reading dark on In1 copper:** (577.6, 383.5) 106 mil², (200.2, 39.1), (570.5, 373.0).

## What I found right

- **Pull-backs on the main sides** (top / right / bottom / left, photo minus file):
  - In1: −0.2 / (right side blocked by reliefs) / −0.37 / +0.08
  - In2: −0.08 / +0.27 / +0.16 / +0.25
  - In3: +0.15 / (no reading) / +0.11 / −0.02
  - In4: −0.93 / −0.17 / −0.09 / +0.08
  - Other chamfers and arcs agree within about ±0.8 apart from the places listed above.
- **Pads on vias:** pad present or absent exactly as on the photo for all 612 via-layer checks. In2 / In3 pad radius 9.1–9.2 vs photo 9.23 / 9.24.
- **Anti-pads:** In1 r 12.25 vs 12.12 (n 114); In4 12.25 vs 12.30 (n 131); In2 12.75 vs 12.85; In3 12.75 vs 12.75. Pour gap around other-net pads on In2 / In3: radius 16.55 vs 16.55 / 16.38.
- **Thermal reliefs In1 / In4:** spokes at 45°, including the 2- and 3-spoke vias (VU074, VU073, VU038, VU052). Width 7.4 vs photo 6.6–8.6. Merged reliefs (VU057/VU058) as on the photo.
- **Track exits on In2 / In3:** match at every via with a pad (thin about 3.5, wide about 9.5).
- **In4 split:** slots match. The nets on In4 are VDD, +2V8 and VIN_LDO.
- **No-net copper islands** In2 ZI202 and In3 ZI302 / ZI303 are present on the photo.

Crops are in `work\D\views\g9i\` (W* and m_* files). Helper scripts (edgepull, viaprobe, spokes, gapcut, classify) are in the session scratchpad `g9i\`.

## Orchestrator's decisions (2026-11-25)
- No change. W1-W5 are all on the pours' outer outline, which the user's step-8 review decided as **one designed shape
  on every layer** (set in by one distance per layer, one translated tongue profile, symmetric), the per-layer photo
  differences accepted as artefacts (the user named In2's upper left side, In4's right side without a dent, In4's
  left step and the rounder tip corners). W1 (In2's tongue left side 5.3-6.0 mil further in on the photo, the band
  between reading like In3's pour showing through; In3 shows a narrower band too) is the largest and is reported to
  the user with the step-9 results. W6: photo registration (doubtful), no change.
