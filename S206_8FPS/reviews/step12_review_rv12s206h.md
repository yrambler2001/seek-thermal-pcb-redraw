# Board S206_half steps 1-2: review rv12s206h (2026-12-02)

Opus; ~424k tokens, 34 tool calls after a resume (it stopped once at the usage limit). The reviewer's final report
(saved by the orchestrator).

The drafter r12s206h's drawing checked against the photos only (no notes, `decisions/**`, drafter folders or reports;
no draw.py). P3 is not drawn yet: the reviewer's own measured positions in the drafted frame. Crops in
`work\S206_half\views\rv12s206h\`; scratch scripts in `work\S206_half\rv12s206h\`.

## Findings
| # | Class | Place | Measured | Drawn | Suggestion |
|---|---|---|---|---|---|
| 1 | **wrong** (size doubtful) | Frame: angle between the axes | Horizontal lines tilt -0.03 deg (6 straight B.Cu lines, y 260-373, +-0.01). Vertical lines tilt +0.14 to +0.34 deg: F.Cu boundary at x ~193 +0.14 (drifts -0.73 mil from y 250 to 575); via column at x ~164.5 +0.14; trace at x 638 +0.20; P3 land ends +0.27 (B.Mask) and +0.34 (B.Cu); pour gap at x 668 +0.28. The X-ray fit independently gives a 0.2 deg shear. | One rotation, 0.025 deg, no shear term | Add a v-term to `canvas` dx of about -2.5 mil per 1000 mil (-2 on the left, -4.5 at P3). Re-fit the origin, then re-read the side edges and the BR corner. Without it a vertical line drifts 1.4-3.2 mil over the board height. |
| 2 | doubtful | The x field (-0.095 %) | The flash's bottom row (4 lands, 0.8 mm along x), raw px: B.Cu fit 320.52 / end-to-end 320.75 px/mm; B.Mask fit 320.92 / end-to-end 320.79. Along y (P3) 320.55-320.97. Two methods differ by 0.25 % on the same row; the top row is unusable (land 3 joined, land 4 notched). | x 320.40 px/mm (y 320.705 x 0.99905) | This row cannot resolve 0.1 %; the readings slightly favour no x/y difference. No other feature confirms it (every fine pitch runs along y; the X-ray is 2.5 % stretched; round pads read 1-3 % wider in x from the lighting). At most 0.69 mil (at x = 730): either value acceptable. |
| 3 | ok | P3 and the y scale | 2 x 14 lands, plus shell tabs at y ~196 and 440. Pitch in this frame 15.749-15.761 mil (0.4000-0.4003 mm) on B.Cu and B.Mask. Rows at y = 215.47 + 15.75k; columns at x ~592.5 and 688. Right-column land ends run 706.5 -> 705.5 from k1 to k13 (finding 1). | 320.705 px/mm | - |
| 4 | **wrong** | B.Numbers, left part | TH2 ring off ~(-3.5..-4.2, +2.5..+3.0) mil = 110-130 um; H1 ring ~115 um by eye. Patch correlation: top-left (60-300, 60-140) 65-215 um (low texture, correlation 0.25-0.51); (140, 540) 74 um. Middle and right 1-27 um. | Warp from registration.yaml | Add matched points on the left / top-left (TH2 and H1 ring edges, trace corners; the dots cover the vias). The dots are readable and still sit on what they mark. |
| 5 | ok (note wrong) | XRay | 20 via holes vs B.Cu: sd (0.61, 0.99) mil, worst 2.27 (58 um); TH1 / TH2 within 1.2 / 1.8. | x_8055... | A good choice (x_6b42... the other whole-board shot, ~5 % larger; 0c79 oblique; 1861 cut off). The inputs.yaml note says "copper dark", but copper is light here (TH1's pad white, its clearance ring dark, holes black). |
| 6 | **wrong** | BR corner | F.Mask@Unmasked: the photo edge 1.8-2.4 outside the drawn arc at 30-60 deg. Free circle fit: R 80.56, centre (649.22, 563.37), rms 0.21; B.Mask@PartsUnmasked R 80.55. The F copper-pour corner arc at BR is R 63.0, concentric with the board arc; TR 62.2-62.5, BL 61.9, the same 17.5 band at TR and BR. | Its own radius: R 89.3, centre (641.53, 555.43) | BR looks like the other corners: the common radius. The larger tangent radius (84-93) only appears because the photo's right edge reads +0.9..+1.7 inside at y 450-575 (finding 1's shear). |
| 7 | doubtful | TL / TR / BL corners | Free circle fits: TL 76.5-80.4 (the TL mask band scraped), TR 78.5-79.75, BL 76.2 (B photo; the F photos messy there). Fits forced tangent to the drawn edges ~77.5; pour arc + the 17.5 band ~80. | R 77.6 | Keep for now; a common R ~79-80 changes the arc middle by at most 0.8; re-read after finding 1. TR reads +0.7..+1.6 outside (the top-right part sticks out). |
| 8 | doubtful | Top edge, y = 0 | F photos: +0.6 for x 85-255, -0.6 for 265-495, -1.7 for 505-645 (a step at x ~500 that sticks out). | y = 0 | Inside that range; acceptable if the part right of x ~500 is a tab remnant. |
| 9 | ok | Bottom edge, y = 644.73 | -0.4 for x 85-215, +0.7 for 505-635; a filed recess 6-8 deep at x 225-495 drawn straight through (the rules). | - | - |
| 10 | doubtful | Left edge, x = 0 | -0.3 for y 85-235; -1.3 for y 400-575 (rms 0.19); the B photo +0.7. A tab remnant 10 out at y 250-390 (drawn straight through). | - | The lower half ~1 outside: the shear; re-read after finding 1. |
| 11 | ok | Right edge, x = 730.83 | -0.6 / +0.05 / -0.44 for y 85-190 on three photos; filed recesses of 1.5-7 further down. | - | - |
| 12 | **wrong** | H2 (651.73, 564.4) | Not plated: a copper-free ring with outer d 91.3-91.4 (F, centre 651.3-651.5, 564.3); the X-ray shows no copper on any layer inside d 89.3; B.Cu has no copper ring at the hole. Hole d 65.0 (B.Mask) to 66.7-67.1 (F). | Plated, drill 65, pad 84 | Unplated hole d ~66 with a copper keep-out d ~91 on all layers; the centre is fine. |
| 13 | doubtful | H1 (126.46, 83.1) | Looks plated: B.Cu shows a bright copper ring d 57.9-63.7 at the hole edge, centre (126.42, 83.06); the X-ray has copper right at the hole edge. Hole d 63.1-63.7. No pad visible (the B side burnt to d ~100; on F the pour runs up to the burnt rim). | Drill 65, pad 84 | Pad unreadable, drill ~1.5 large. H1 and H2 differ. On the B side with parts on, both holes carry a black ring d 95-97 with a white bore d 47-48: a mechanical part, not board copper. |
| 14 | ok / minor | TH1 / TH2 | Plated; pads 60.55-60.85 (F and B); centre 0.45 / 0.40 from the mean of the two faces' pads. The B pads sit (+1.05, +0.87) from the F pads; the via rings show the same, (+0.6, +0.9): the fab's layer registration. Bore 40.9-41.6; copper clearance around them d 72.6-73.7. | Pad 61, drill 41.9 | The drill 0.3-1.0 large: minor. Shutter leads hidden by the shutter on F; the B parts photo shows a translucent block inside each TH hole; in the X-ray the TH holes are empty. |
| 15 | ok | Holes not drawn | The photos and the X-ray show only H1, H2, TH1, TH2 and vias. | - | - |

## Frame fit (raw px; drafter: 320.705 px/mm, rotation 0.025 deg)
- **P3, 28 lands** (centre of many edge profiles per land): B.Cu right column 320.65, left 320.55, together 320.60;
  B.Mask middle 12 lands right 320.73, left 320.77; each land centre scatters 0.4-1.2 px.
- **Rotation:** horizontal lines -0.03 deg (6 traces); vertical lines: finding 1.
- **Die bond fingers (F.Cu):** 18 at 74.52 px = 0.2324 mm (9.15 mil) in this frame; no known design value (board B's
  0.229 mm), no scale check.
- **F vs B photo registration:** 20 via holes agree to sd 0.24 / 0.28 mil, no mean offset. B.Mask vs B.Cu: sd 0.13 / 0.17.

## Registrations
XRay: 20 vias (finding 5) plus TH1, TH2, H1. B.Numbers: patch correlation where no dots are, plus the hole rings
(finding 4); fitting via holes on that photo fails because the dots cover them (`numbers_check.png`).

## Crops
Finding 6: `F1_BR_corner_FMaskUnmasked.png`, `F1b_BR_corner_BPartsUnmasked.png`, `F1c_TR_corner_FMaskUnmasked.png`. All
corners: `corners_F.Mask_Unmasked.png`, `corners_B.Mask_PartsUnmasked.png`. Finding 1: `F2_P3_column_tilt.png`
(`F2a_P3_ends_top_BCu.png`, `F2b_P3_ends_bot_BCu.png`), `fcu_left_mid.png`. Finding 4: `F3_numbers_left.png`,
`numbers_check.png`. Findings 12, 13: `F4_H2_FCu.png`, `F4b_H2_XRay.png`, `h2_all.png`, `h1_all.png`, `F5_H1_BCu.png`.
Finding 14: `F6_TH1_BCu.png`, `th_shutter_xray.png`. Edges: `strip_top.png`, `strip_bottom.png`, `strip_left.png`,
`strip_right.png`. Finding 2: `u_flash_bcu.png`, `u_flash_top_bcu.png`, `u_flash_bmask.png`. Finding 5: `xrays_all.png`.

## Orchestrator's routing (2026-12-02)
1 (the shear term), 2 (the x term to 0: the difference is inside the row's 0.25 % method spread, the rule), 5 (the
label), 6 / 7 (re-read the corners after the shear; one common radius if BR then looks alike), 12 (H2 unplated), 13 (H1
plated, drill ~63.4, pad from the ring seen at the hole edge), 14 (the `canvas_B` rule) to the drafter. 4: accepted (the
dots are readable and sit on what they mark). 8-11, 15: ok.

## Fix (drafter r12s206h, 2026-12-02; 29 tool calls)
- **Shear / rotation**: rotation **-0.0264 deg** (14 long horizontal B.Cu trace edges); the shear in `canvas`: dx =
  -0.85 v - 5.47 u v (fitted from 11 vertical edges at x 14-714 on several photos: -0.85 per 1000 at the left edge,
  -1.75 at x 164, -4.68 at P3; a constant shear fits much worse, chi2/dof 14.2 vs 2.75). Unmasked left edge now -0.6..+0.6
  per 1000, right -0.6..-1.6. Origin re-fitted to px (336.942, 226.572). The outer pour edges at the left / top deviate
  ~1.8e-3 from the inner lines (left out: distortion near the edge).
- **x term 0.**
- **Outline 729.70 x 644.07 mil** (18.534 x 16.359 mm; was 730.83 x 644.73); **one R 78.3** on all four (16 tangent fits:
  TL 80.25, TR 78.09, BL 76.14, BR 78.63; BR's earlier R 89.3 came from the shear). Each edge the mean of the four
  unmasked photos; the faces disagree (sensor side outside, component side inside by ~0.3-1.4 per side); every mean
  within 0.03 of the drawn line. The left "tab stub" is background.
- **H2** unplated, hole 65.7 (`MH_NPTH_65.7`), at the F.Cu keep-out centre (652.26, 565.11) (d 90.5; the drill ~(+0.5,
  +0.1) from it); keep-out ~d 91 on all layers noted for step 6.
- **H1** plated, hole 63.4 / pad 64.1 (`MH_PTH_63_64`; `MH_PTH_65_84` deleted) at the B.Cu ring centre (125.79, 82.52)
  (outer edge d 64.06, rms 0.46; the X-ray's clear opening d 61.38). The pad is unreadable (burnt): 64.1 is the smallest
  the photo allows. **DRC 1**: H1's annular width 0.35 mil < 4: keep as measured or a normal annulus (S304_half's twin
  hole 59.1 / 64): **to the user at S1a**.
- **X-ray label** fixed.
- **`canvas_B`** = `canvas` + **(+0.48, +0.61)** (32 clean vias (+0.43, +0.55), sd (0.30, 0.64); TH1 (+0.70, +0.82), TH2
  (+0.63, +0.87) weighted as four vias each; a linear fit does not predict the TH rings, so a constant). B.Cu, B.Mask,
  B.Mask@Parts, B.Numbers on it. TH1 (116.39, 239.56), TH2 (76.75, 553.65) at the new F.Cu ring centres; the B rings
  within 0.2-0.25.
- Not done: the optional numbers-photo points. Crops `chk2_holes.png`, `chk2_corners.png`. Build: readback 0; DRC 1
  (H1's ring).
