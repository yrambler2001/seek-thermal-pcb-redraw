# Step 9: teardrop sizes fitted to the original's flares (drafter td)

The board is drawn with teardrops on (the user's choice). The track drafters left the flares where a track meets a land or via to KiCad. With KiCad's default sizes (width = the whole land / via, length half its size) the teardrops are 2–8 mil too wide (5–20 mil at the large lands). This step measured the original's flares on the photos and set KiCad's teardrop settings to match them.

## Decided values

`board.yaml teardrops:` (fields not written keep KiCad's defaults: filter_ratio 0.9, two_segments yes, prefer_zone yes):

| class | applies to | values | drawn size |
|---|---|---|---|
| via | all 151 vias (ring 16.5) | length_ratio 0.45, width_ratio 0.7, curved | 11.55 wide where it meets the ring, 7.4 mil along the track from the ring's edge, concave sides |
| round | circle / oval pads: U2's balls (d 13.78), J1's oval pads, TP7, H1 | length_ratio 0.4, width_ratio 0.95, curved | on a ball: 13.1 wide, 5.5 long |
| rect | every other land (J3, R3, L2 / L5, U5, X1, J2, L3, U1, J1.1's pin-1 roundrect) | length_ratio 1.0, width_ratio 1.0, max_length 4, max_width 8, curved | min(land width, 8) wide, 4 long: one size whatever the land, as on the original |

Footprint classes (top-level `teardrops:` in the footprint file). These are the land types whose tracks are mostly 6.2–8.5 mil wide, where the original's flares are much larger than the rect class allows:

| footprint | parts | values | drawn size |
|---|---|---|---|
| SMD0402_19x19_P1.0mm | 32 C / R / L parts | length_ratio 0.3, width_ratio 1.0, curved | 19 wide (the land), 5.7 long |
| WSON6_DRV_EP | U4 | length_ratio 0.3, width_ratio 1.0, straight | 11.5 wide (the land), 3.45 long |
| SMD0603L_34x30.5_P54.5 | L1, L4 | length_ratio 0.25, width_ratio 0.5, curved | 15.25 wide, 7.6 long |
| SMD0805L_45.5x54_P62.5 | L8 | length_ratio 0.15, width_ratio 0.35, curved | 15.9 wide, 6.8 long |

**Last private build:** readback check 0 differences. DRC 0 violations, 0 unconnected, plus 2 findings excluded as decided (VL010 / VL011 via_dangling). 450 teardrop fill pieces.

No teardrop is cut back by a clearance: every fill covers its teardrop outline except inside the land or via itself. At VL031 on F.Cu, KiCad's outline spans two track segments and folds back inside the via ring; nothing is missing outside the ring.

## How the original's flares were measured

- **Choice of junctions.** A junction is a track end inside a land or via of the drawn board. I chose clean ones spread over the board and the layers, where the track does not run past other copper in its first ~10 mil.
- **Cuts.** The photo copper width was measured across the track at s = −3 … 16 mil in 0.5-mil steps. s is the distance along the track from the point where its centre line leaves the drawn land / via outline, so s = 0 is the land / via edge on the track axis.
  - Each cut is the same measurement as `measure.py A cut LAYER X Y --angle (track + 90)` / `width --angle`: a profile averaged over a 5-px band, with the edge at the threshold.
  - One Otsu threshold per junction, taken over ±20 mil around the edge point (both brightness levels recorded). The width is that of the copper plateau containing the track axis.
  - A small script only batched these cuts at points I chose.
- **Cross-check with measure.py.** `measure.py A cut B.Cu --at 367.05,287.4 … --angle 90 --len 10` at VU066 (track to the east) reads raw 7.83 / 6.15 / 5.13 / 3.87 / 2.88 at s 0 / 1 / 2 / 4 / 10. That is the same as the batch (7.4 / 5.7 / 4.7 / 3.5 after the offset).
- **Design widths:** raw + the layer's reading offset (F.Cu +0.5, B.Cu −0.4, In2 / In3 −0.5).
- **Flare length:** the first s from which the width stays within 0.5 of the track's own width read farther out (s 8–14). Given only for runs of 20 mil or more.
- **Comparison with the drawing.** The drawn copper of a build (lands, vias, tracks, zone and teardrop fills, from the read-back board) was cut at the same lines, so photo and drawing are compared point by point. rms and largest difference of drawn − photo are taken over s −2 … 7 for vias, −0.5 … 5 for balls and 0.5 … 6 for lands. U2's balls read ~1 mil larger on the photo than drawn at s < −0.5; that is a land-size matter, not a flare.
- **Junctions used: 156** on F.Cu, B.Cu, In2 and In3: 52 at vias (21 of them on In2 / In3), 25 at round pads, 79 at rect lands.
  - Lands with tracks exist only on the outer layers (U2's balls and J1.1 on F.Cu, TP7 on B.Cu). The round and rect classes are therefore measured on F.Cu / B.Cu; the inner signal layers have via junctions only.
  - 19 junctions are listed but not used for the fit (group `excluded`):
    - the track runs past the via / land off its centre: VU029, VU039, VL016, VL045, VL063, U2.F4, L8.1, C14.2, C2.1, U5.6;
    - the cut runs into a pour or another land: VL068, J3.13, U2.A2, L3.5, L5.1 / L5.2 / L5.7, U4.4;
    - the track is wider than the land: J3.4.

## KiCad's teardrop geometry (checked on private builds; the brief's description is confirmed)

- The teardrop is a zone of the land's net, filled with the other zones. Its 1-mil minimum width rounds the corners by ~0.5 mil.
- **Length** = length_ratio × the land / via size, measured from the edge of the land / via along the track, capped by max_length. With the default 0.5 the teardrop outlines read 8.21 mil on a via and 6.89 on a ball.
- **Width** where it meets the land / via = width_ratio × the size, capped by max_width.
  - For rect lands the size is the smaller side. On J3 (8.2 × 27.35), 0.25 / 0.7 gave length 2.05 and anchors at ±2.87 = 0.7 × 8.2 / 2.
  - With width_ratio 1 on a round item, the sides are tangents from the track to the ring.
- **Curved:** concave sides, a quadratic curve from the track edge (tangent to the track) to the anchor on the land (tangent to the land's edge on rect lands). For the same width and length it is much slimmer than straight, so curved needs larger ratios.
- **No teardrop is drawn when:**
  - the track is wider than filter_ratio × the land;
  - the land or via is joined to a pour of its net (prefer_zone);
  - the track's first segment beyond the land is shorter than ~1 mil (J3.10, J3.23, U5.1, VL032, VL038);
  - the track leaves a via off its centre (sometimes: VU037 on In3).

## What the original's flares look like

Means of the measured junctions (design widths, mil; s from the land / via edge):

| group | n | photo s 0 / 0.5 / 1 / 2 / 3 / 4 | drawn (decided) s 0 / 0.5 / 1 / 2 / 3 / 4 |
|---|---|---|---|
| vias, 3-mil tracks, all four layers | 33 | 7.7 / 7.0 / 6.2 / 4.8 / 4.0 / 3.4 | 7.4 / 6.7 / 6.0 / 5.0 / 4.2 / 3.7 |
| vias, BGA dogbones (F.Cu, ~6.5-mil neck) | 4 | 7.2 / 6.7 / 6.0 / 5.0 / 4.5 / 4.7 | 7.2 / 6.6 / 6.0 / 5.0 / 4.2 / 4.2 |
| vias, 6.9–8.5 tracks | 4 | 8.9 / 8.6 / 8.4 / 7.8 / 7.7 / 8.1 | 9.3 / 9.1 / 8.8 / 8.6 / 8.5 / 8.7 |
| U2 balls, dogbone necks | 12 | 7.2 / 6.1 / 5.5 / 4.5 / 4.0 / 4.2 | 6.9 / 6.1 / 5.3 / 4.2 / 3.7 / 4.2 |
| U2 balls, 3-mil escape traces | 6 | 6.9 / 5.5 / 4.6 / 3.6 / 3.1 / 2.9 | 6.9 / 6.1 / 5.3 / 4.2 / 3.5 / 3.2 |
| balls / TP7, 8.5 tracks | 4 | 10.1 / 9.8 / 9.3 / 8.6 / 8.3 / 8.5 | 10.2 / 9.8 / 9.4 / 8.9 / 8.7 / 9.1 |
| J3 lands, 3-mil tracks | 6 | 5.8 / 5.1 / 4.6 / 4.3 / 3.0 / 2.8 | 7.7 / 5.5 / 4.6 / 3.7 / 3.2 / 3.0 |
| other rect lands, 3-mil (R3, L2, L5, U5, X1, J1.1, J2.4, L3.4, U4.2) | 16 | 7.5 / 5.6 / 4.6 / 3.7 / 3.2 / 3.1 | 9.3 / 5.7 / 4.8 / 3.9 / 3.3 / 3.3 |
| 0402 lands, 3-mil tracks | 15 | 9.4 / 6.5 / 4.7 / 3.7 / 3.2 / 2.7 | 16.7 / 12.2 / 10.0 / 7.1 / 5.2 / 3.9 |
| 0402 lands, 6.2–8.5 tracks | 11 | 15.2 / 14.0 / 12.1 / 10.4 / 9.4 / 8.8 | 17.9 / 13.7 / 12.0 / 9.8 / 8.8 / 8.2 |
| short 8.5-mil links land / ball → via (both ends) | 16 | 13.7 / 13.2 / 12.9 / 12.2 / 11.8 / 12.6 | 14.2 / 12.3 / 11.6 / 11.4 / 11.5 / 12.2 |

At s 0 on a rect land the cut runs along the land's edge, so it is not a flare width; read s 0.5 there.

- **Vias:** the most regular flares on the board, the same on F.Cu, B.Cu, In2 and In3 (sd ~0.6).
  - 7.7 wide at the edge on the axis.
  - The concave sides meet the ring ~2 mil before the edge, ~10 mil apart there.
  - Back to the 3-mil track at ~4.5 mil (3–6.5).
  - With a wide track the flare is small (~1 mil for ~1.5 mil): the width at the ring is about the same whatever the track, as KiCad does it.
- **U2's balls:** shorter flares than at vias.
  - Escape traces are back to the track at ~2–3 mil: G1 / D2 / F1 / C1 ~1.5–2.5, F6 3, H8 4.5.
  - Dogbone necks between ball and via read 3.8–4.0 at their narrowest: the 3-mil class plus the two flares on a ~6.5-mil neck.
- **Rect lands with 3-mil tracks:** one size on every land type (J3 8.2 wide, R3 8.5, L2 / L5 9, 0402 19). About 5–6 wide 0.5 mil out, back to the track at ~2.5–3 mil, concave.
- **Rect lands with 6.2–8.5 tracks:** much larger flares.
  - 0402: 14–17 wide 0.5 mil out, back to the track at 5–6 mil.
  - U4 11–11.5; L1 12.8; L8 12.5; J2.5 16.3; U5.8 12.6.
  - KiCad sizes a teardrop by the land, not by the track, so one class cannot give both sizes. The land types where wide tracks are the majority got their own class.
- **No flare on the original** (the photo width is the track's, within ~0.5, from the edge on):
  - L3.4: 3-mil track off a 6.7-wide L3 land; 3.0 / 2.9 at 0.5 / 1.
  - C3.2: track leaves the 0402 land diagonally at its corner; 3.6 / 3.2.
  - U5.3 / U5.7: 4.1 / 4.2 at 0.5, back to 3 at ~1.5.
  - L4.2: 8.5 track leaving diagonally, ~1 mil.
  - U2.A2: 8.5 track, 9.5 all along.
  - VL026: 8.5 track into the via, 10.0 all along (the track reads 10 there).
  - Tracks as wide as or wider than their land (J3.4, J3.20, L3.7): the land just continues. KiCad also draws none at these three. At the others KiCad draws its class's (small) teardrop.

## Trials (private builds)

Each cell is the mean of the per-junction rms of drawn − photo, then the mean difference.

| set | vias thin | vias dogbone | vias wide | balls dogbone | balls escape | J3 | rect thin | 0402 thin | 0402 wide | short links |
|---|---|---|---|---|---|---|---|---|---|---|
| no teardrops | 1.94 / −1.2 | 2.48 / −2.1 | 1.24 / −0.1 | 2.27 / −2.0 | 1.69 / −1.0 | 1.07 / −0.4 | 1.35 / −0.7 | 1.22 / −0.4 | 2.66 / −1.8 | 2.81 / −1.7 |
| KiCad's defaults (0.5 / 1.0, straight) | 2.91 / +2.7 | 2.86 / +2.7 | 3.10 / +2.9 | 2.97 / +2.8 | 2.97 / +2.8 | 1.45 / +1.1 | 5.69 / +5.5 | 8.56 / +8.0 | 5.08 / +4.9 | 3.20 / +2.8 |
| best straight (via 0.25 / 0.6, round 0.2 / 0.7, rect 3 / 6 mil) | 0.68 / +0.2 | 0.68 / 0.0 | 1.07 / +0.5 | 0.72 / −0.2 | 0.75 / +0.2 | 0.77 / +0.2 | 0.91 / +0.3 | (0402 class) | (0402 class) | 1.38 / −0.5 |
| **decided (curved)** | **0.61 / +0.1** | **0.52 / −0.1** | 0.99 / +0.6 | **0.58 / −0.1** | 0.76 / +0.4 | **0.78 / +0.1** | **0.89 / +0.1** | 2.74 / +2.0 | **0.93 / −0.3** | 1.31 / −0.5 |
| rect class on 0402 too (no 0402 class) | | | | | | | | 0.61 / 0.0 | 2.62 / −1.7 | 2.37 / −1.3 |

About 100 builds were tried:
- vias and balls: ratios 0.15–0.7 × 0.4–1.0, straight and curved;
- rect lands: ratios, and mil caps (length 3–6, width 6–10);
- own classes for 0402, U4, L1 / L4, L8, J2 and U1.

Around the decided values the fit is flat: via 0.4–0.5 × 0.65–0.8, round 0.35–0.45 × 0.9–1.0 and rect 3.5–4.5 × 7.5–8.5 all lie within ~0.05 rms. The values are the middle of that flat region, not a sharp optimum. Curved fits the original's concave flares a little better than straight and looks like them. The measurement noise per junction is ~0.4–0.6 mil.

**Why these values:**
- **via 0.45 / 0.7 curved:** best on the 33 thin junctions of all four layers and on the dogbones at once. It also gives the small wide-track flares (drawn ~0.5 wider than the photo there).
- **round 0.4 / 0.95 curved:** best on the dogbone necks, which are the majority of U2's 61 thin junctions. Escape traces vary from ball to ball (G1 1.5 mil long … H8 4.5) and stay within ~1–1.8 either way.
- **rect: caps of 8 wide / 4 long, curved:** the original uses one size on all thin-track lands, and caps in mil give that. A ratio would make the 0402 flares 2.3× the J3 ones.
- **0402 class 0.3 / 1.0 curved:** 31 of the 47 0402 junctions that get teardrops carry 6.2–8.5 tracks (supply, decoupling, short links to vias) with large flares. The 16 thin ones (C3, C13, C19, C20, C21, R1, R4, R9, R22, R24, L6.2, L7.2) get the same large teardrop and are listed below. Using the rect class there would turn it around: the thin ones would fit and the 31 wide ones would be ~2.6 too narrow.
- **U4 0.3 / 1.0 straight:** 5 of U4's 6 junctions carry 6.6–8.5 tracks. Straight fits them (rms 0.78) better than any curved setting tried (1.06–1.37).
- **L1 / L4 (0603L) 0.25 / 0.5 curved** (rms 0.47) and **L8 (0805L) 0.15 / 0.35 curved** (0.56): wide tracks only.
- **Not given a class:**
  - J2: J2.4's 3-mil track fits the rect class; J2.1 / J2.5 would need a flare wider than the land itself (J2.5 16 mil at a 10.8 land).
  - U5: its 6 thin junctions fit the rect class; U5.8 is the only wide one.
  - U1: U1.1's track reads ~7 on the photo against the drawn 8.5, a track-width matter.
  - L3: fits the rect class.

## Junctions that stay off by more than ~1 mil (rms of drawn − photo over the flare range)

- **0402 lands with 3-mil tracks.** Drawn 4–8 too wide at 0.5–2 mil from the land (rms 2.4–3.4): C19.1, C3.1, R1.1, R22.1, R4.1, R4.2, R9.2 (B.Cu); C13.2, C20.2 (both tracks), C21.1, L6.2, L7.2, R24.1 (F.Cu). Also C3.2, which has no flare on the photo (rms 1.1). This is the price of the 0402 class (above).
- **Wide tracks at lands where the photo flare is larger than any land-sized teardrop:**
  - J2.5: photo 16.3 / 15.0 / 13.0 at 0.5 / 1 / 2; drawn none (rms 3.8).
  - U5.8: 12.6 / 12.5 / 11.9; drawn none (2.7).
  - J2.1: 9.0 / 8.5 / 8.2; drawn next to nothing (1.2).
  - R19.2 / C23.1 (0402): ~2 narrower at 0.5–1 mil (1.4 / 1.1).
- **Short 8.5-mil links land → via.** The whole link is flare: the original reads 11.5–13 along it, the drawing is ~1.5–2 narrower mid-link.
  - C1.2 → VL068 (VIN, F.Cu): 12.7–13.0 vs 9.7–11 (the reviewers' 3–4 mil flares). On B.Cu the VL068 / L27.2 cut runs into a pour and is not compared.
  - C10.1, C22.1, C26.2, C27.2, C9.1: rms 1.1–1.5.
  - U2.F10 → VU011, ball side: 12.9 / 13.0 / 11.7 vs 9.8 / 9.5 / 9.3 (rms 1.3).
  - VU013 / VU049 / VU076: the cuts beyond s ~2 run into the 0402 land; not a teardrop difference.
- **Single balls, lands or vias whose flare differs from the others** (rms 1.1–2.3):
  - U2.J8: dogbone, photo wider at 1–3 mil (−2.1).
  - J1.1 (pin-1 land, rect class): photo 9.4 / 6.1 at 0.5 / 1 vs drawn 5.5 / 4.9.
  - TP7.1: the 8.5 track reads ~7 on the photo (+3).
  - J3.18: photo 6.3 / 7.1 / 5.7 at 0.5 / 1 / 2 vs 5.5 / 4.6 / 3.7.
  - L5.6: 7.7 / 6.8 / 5.5 vs 5.5 / 4.6 / 3.7.
  - L2.2: cuts at s > 3 run into L2's next land.
  - X1.3 (TFN002): 9.4 at 0.5 vs 5.5.
  - U4.2: its 3-mil track gets U4's land-wide teardrop (+5 at 0.5).
  - U1.1: track reads ~7 (+2).
  - VL034 / VL041 on B.Cu: wide tracks read 7–8 on the photo (drawn +1–2).
  - In3 VL025: photo 9.5 / 7.9 / 5.3 at 0 / 0.5 / 1, then 3.6 — a short wide flare, drawn longer and narrower (rms 1.6).
  - In3 VL043 (−1.9), In3 VL044 (+2.3).
  - In2 VL023: a scratch across the track at s 2 (+2.4).
- **No teardrop drawn although the photo has a flare:**
  - In3 VU037: the track leaves the via off its centre; photo 10.6 / 6.8 / 4.7 at 2 / 3 / 4 mil vs 3.0.
  - J3.23: first segment 0.6 mil long; −2.1 at 1 mil.
  - J3.10 / U5.1 / VL032 / VL038 (first segment < 1 mil): not compared, because the track turns right after the land.
- **BGA dogbone necks.** The brief notes U2.K7 → VU040 reads ~6 wide. With both teardrops the narrowest drawn width there is 4.2–4.9, against the photo's 5.5–5.6. At the other dogbones it is drawn 3.5–3.8 vs photo 3.8–4.0, within noise.

## Per-junction numbers

- Widths are design widths in mil (photo = raw + layer offset), at s mil from the land / via edge along the track.
- `len` = flare length (runs ≥ 20 mil only).
- rms / max = drawn − photo over the flare range (decided values, last build).
- Group names:
  - via_thin / via_dogbone / via_wide;
  - ball_dogbone / ball_thin / ball_wide (U2, TP7);
  - rect_J3; rect_thin (other lands, 3-mil tracks);
  - r0402_thin / r0402_wide;
  - short_link (land → via links of 8.5 mil, ~10 mil long);
  - w_\<type\> (wide tracks at U4, L1 / L4, L8, J2, U5, U1, L3);
  - excluded (not used for the fit, see above).

| group | layer | junction | track w | photo s0 / 0.5 / 1 / 2 / 3 / 4 | len | drawn s0 / 0.5 / 1 / 2 / 3 / 4 | len | rms | max |
|---|---|---|---|---|---|---|---|---|---|
| via_thin | B.Cu | VL004 (TBS016/1) | 3 | 6.6 / 6.4 / 5.9 / 4.8 / 3.6 / 3.4 | 4.5 | 7.3 / 6.6 / 6.0 / 5.0 / 4.2 / 3.7 | 4.5 | 0.5 | +0.8 |
| via_thin | B.Cu | VL054 (TBS017/1) | 3 | 7.9 / 7.0 / 6.4 / 5.2 / 4.6 / 3.2 | 5.0 | 7.3 / 6.6 / 6.0 / 4.9 / 4.2 / 3.7 | 4.5 | 0.4 | −0.8 |
| via_thin | B.Cu | VL060 (TBS018/1) | 3 | 6.7 / 6.5 / 6.3 / 4.8 / 3.9 / 3.1 | 0.5 | 7.2 / 6.5 / 5.9 / 4.9 / 4.2 / 3.6 | 4.5 | 0.4 | −0.9 |
| via_thin | B.Cu | VU061 (TBM004/1) | 3 | 7.1 / 6.5 / 5.7 / 4.8 / 4.0 / 3.2 | 6.0 | 7.3 / 6.6 / 6.0 / 5.0 / 4.2 / 3.7 | 4.5 | 0.4 | +0.8 |
| via_thin | B.Cu | VU062 (TBM018/2) | 3 | 8.5 / 7.8 / 6.2 / 5.1 / 4.7 / 3.9 | 5.0 | 7.3 / 6.6 / 6.0 / 5.0 / 4.2 / 3.7 | 4.5 | 0.6 | −1.2 |
| via_thin | B.Cu | VU065 (TBM014/1) | 3 | 8.0 / 7.1 / 6.3 / 5.3 / 4.2 / 3.6 | 4.5 | 7.3 / 6.6 / 6.0 / 5.0 / 4.2 / 3.7 | 4.5 | 0.3 | −0.7 |
| via_thin | B.Cu | VU066 (TBM013/1) | 3 | 7.4 / 6.5 / 5.7 / 4.7 / 4.1 / 3.5 | 5.0 | 7.3 / 6.6 / 6.0 / 5.0 / 4.2 / 3.7 | 4.5 | 0.2 | +0.4 |
| via_thin | B.Cu | VU067 (TBM012/1) | 3 | 7.8 / 6.7 / 6.1 / 5.0 / 4.2 / 3.6 | 4.5 | 7.3 / 6.6 / 6.0 / 5.0 / 4.2 / 3.7 | 4.5 | 0.2 | −0.6 |
| via_thin | F.Cu | VU002 (TFN025/1) | 3 | 7.5 / 6.8 / 5.9 / 4.6 / 4.2 / 3.8 | 4.5 | 7.3 / 6.6 / 6.0 / 5.0 / 4.2 / 3.7 | 4.5 | 0.2 | +0.4 |
| via_thin | F.Cu | VU050 (TFW020/2) | 3 | 7.1 / 6.5 / 5.7 / 4.9 / 4.3 / 3.5 | 4.5 | 7.3 / 6.6 / 6.0 / 5.0 / 4.2 / 3.7 | 4.5 | 0.2 | +0.3 |
| via_thin | F.Cu | VU051 (TFW016/2) | 3 | 7.0 / 6.1 / 5.7 / 4.8 / 3.7 / 3.4 | 3.5 | 7.3 / 6.6 / 6.0 / 5.0 / 4.2 / 3.7 | 4.5 | 0.3 | +0.5 |
| via_thin | F.Cu | VU067 (TFE020/2) | 3 | 7.4 / 6.7 / 5.7 / 4.8 / 4.0 / 3.2 | 4.5 | 7.3 / 6.6 / 6.0 / 5.0 / 4.2 / 3.7 | 4.5 | 0.2 | +0.4 |
| via_thin | In2.Cu | VL022 (T2014/1) | 3 | 6.3 / 5.7 / 5.0 / 3.9 / 3.4 / 3.1 | 4.5 | 7.3 / 6.6 / 6.0 / 5.0 / 4.2 / 3.7 | 4.5 | 1.0 | +2.2 |
| via_thin | In2.Cu | VL023 (T2015/1) | 3 | 8.0 / 7.2 / 5.9 / 2.9 / 3.9 / 3.9 | 5.0 | 7.3 / 6.6 / 6.0 / 5.0 / 4.2 / 3.7 | 4.5 | 1.1 | +2.4 |
| via_thin | In2.Cu | VL050 (T2010/9) | 3 | 7.2 / 6.4 / 5.6 / 4.4 / 3.7 / 3.0 | 4.5 | 7.3 / 6.6 / 6.0 / 5.0 / 4.2 / 3.7 | 4.5 | 0.7 | +1.9 |
| via_thin | In2.Cu | VL054 (T2014/2) | 3 | 6.2 / 5.9 / 5.3 / 4.2 / 3.7 / 2.9 | 4.0 | 7.4 / 6.6 / 6.0 / 5.0 / 4.2 / 3.7 | 4.5 | 0.8 | +1.4 |
| via_thin | In2.Cu | VL062 (T2005/9) | 3 | 7.2 / 6.5 / 6.0 / 5.0 / 3.8 / 3.2 | 3.0 | 7.3 / 6.6 / 6.0 / 5.0 / 4.2 / 3.7 | 4.5 | 0.3 | +0.8 |
| via_thin | In2.Cu | VU018 (T2002/5) | 3 | 8.2 / 8.0 / 6.6 / 4.4 / 4.6 / 4.1 | 5.5 | 7.3 / 6.6 / 6.0 / 5.0 / 4.2 / 3.7 | 4.5 | 0.7 | −1.4 |
| via_thin | In2.Cu | VU019 (T2005/1) | 3 | 7.4 / 7.1 / 5.0 / 4.5 / 3.4 / 3.1 | 3.0 | 7.3 / 6.6 / 6.0 / 5.0 / 4.2 / 3.7 | 4.5 | 0.7 | +1.2 |
| via_thin | In2.Cu | VU036 (T2010/1) | 3 | 7.8 / 6.7 / 6.1 / 4.0 / 3.1 / 2.8 | 5.0 | 7.3 / 6.6 / 6.0 / 5.0 / 4.2 / 3.7 | 4.5 | 0.8 | +1.2 |
| via_thin | In2.Cu | VU047 (T2008/1) | 3 | 6.8 / 7.0 / 6.6 / 3.5 / 3.5 / 2.5 | 4.0 | 7.3 / 6.6 / 6.0 / 5.0 / 4.2 / 3.7 | 4.5 | 0.9 | +1.7 |
| via_thin | In2.Cu | VU082 (T2001/5) | 3 | 7.5 / 6.7 / 6.0 / 4.6 / 4.0 / 3.6 | 4.5 | 7.3 / 6.6 / 6.0 / 5.0 / 4.2 / 3.7 | 4.5 | 0.5 | −0.9 |
| via_thin | In3.Cu | VL003 (T3013/1) | 3 | 10.0 / 8.7 / 8.0 / 6.4 / 4.7 / 3.8 | 5.5 | 9.6 / 8.0 / 6.3 / 4.9 / 4.2 / 3.7 | 4.5 | 0.7 | −1.7 |
| via_thin | In3.Cu | VL024 (T3015/1) | 3 | 9.0 / 7.8 / 7.5 / 4.9 / 4.6 / 3.3 | 6.5 | 8.6 / 7.2 / 6.3 / 5.1 / 4.3 / 3.7 | 5.0 | 0.5 | −1.2 |
| via_thin | In3.Cu | VL025 (T3014/1) | 3 | 9.5 / 7.9 / 5.3 / 3.6 / 3.8 / 3.8 | 1.5 | 7.3 / 6.6 / 6.0 / 5.0 / 4.2 / 3.7 | 4.5 | 1.6 | −3.1 |
| via_thin | In3.Cu | VL043 (T3002/14) | 3 | 8.9 / 8.0 / 7.1 / 4.7 / 5.3 / 4.4 | 6.0 | 7.3 / 6.6 / 6.0 / 5.0 / 4.2 / 3.7 | 4.5 | 1.1 | −1.9 |
| via_thin | In3.Cu | VL044 (T3016/7) | 3 | 9.6 / 8.5 / 7.2 / 5.7 / 3.9 / -- | 4.5 | 7.9 / 7.0 / 6.2 / 5.1 / 4.3 / 3.7 | 5.0 | 1.2 | +2.3 |
| via_thin | In3.Cu | VL053 (T3009/9) | 3 | 7.0 / 6.1 / 5.5 / 4.2 / 3.2 / 2.9 | 4.5 | 7.3 / 6.6 / 6.0 / 5.0 / 4.2 / 3.7 | 4.5 | 0.8 | +1.6 |
| via_thin | In3.Cu | VU005 (T3002/1) | 3 | 8.0 / 7.4 / 6.9 / 5.8 / 4.1 / 3.9 | 4.5 | 7.5 / 6.7 / 6.1 / 5.0 / 4.2 / 3.7 | 4.5 | 0.6 | +1.6 |
| via_thin | In3.Cu | VU009 (T3004/1) | 3 | 8.2 / 7.5 / 7.0 / 5.9 / 5.0 / 3.7 | 5.5 | 7.3 / 6.6 / 6.0 / 5.0 / 4.2 / 3.7 | 4.5 | 0.7 | −1.2 |
| via_thin | In3.Cu | VU028 (T3007/1) | 3 | 7.7 / 7.4 / 6.9 / 6.3 / 3.7 / 3.3 | 3.5 | 7.3 / 6.6 / 6.0 / 5.0 / 4.2 / 3.7 | 4.5 | 0.6 | −1.3 |
| via_thin | In3.Cu | VU050 (T3006/1) | 3 | 7.3 / 6.5 / 5.9 / 5.0 / 4.3 / 3.5 | 5.0 | 7.3 / 6.6 / 6.0 / 5.0 / 4.2 / 3.7 | 4.5 | 0.1 | +0.3 |
| via_thin | In3.Cu | VU053 (T3011/1) | 3 | 8.3 / 7.7 / 6.3 / 5.3 / 4.4 / 4.0 | 5.5 | 7.3 / 6.6 / 6.0 / 5.0 / 4.2 / 3.7 | 4.5 | 0.5 | −1.1 |
| via_dogbone | F.Cu | VU040 (TFE002/2) | 3 | 8.0 / 7.6 / 6.6 / 5.5 / 5.6 / 6.9 | -- | 7.2 / 6.6 / 5.9 / 4.9 / 4.2 / 5.3 | -- | 0.9 | −1.6 |
| via_dogbone | F.Cu | VU043 (TFW027/1) | 3 | 6.9 / 6.4 / 6.0 / 5.0 / 4.5 / 4.2 | -- | 7.2 / 6.6 / 6.0 / 5.0 / 4.2 / 3.6 | -- | 0.4 | −0.9 |
| via_dogbone | F.Cu | VU062 (TFW023/1) | 3 | 7.0 / 6.3 / 5.5 / 4.7 / 4.0 / 3.7 | -- | 7.3 / 6.6 / 6.0 / 5.0 / 4.2 / 4.0 | -- | 0.4 | +0.8 |
| via_dogbone | F.Cu | VU083 (TFE011/1) | 3 | 7.1 / 6.5 / 5.7 / 5.0 / 4.1 / 3.8 | -- | 7.3 / 6.6 / 6.0 / 5.0 / 4.2 / 3.7 | -- | 0.4 | −1.0 |
| via_wide | B.Cu | VL034 (TBR005/1) | 8.5 | 8.6 / 8.3 / 8.0 / 7.1 / 6.9 / 7.2 | -- | 9.5 / 9.3 / 9.1 / 8.9 / 8.8 / 8.6 | -- | 1.3 | +1.9 |
| via_wide | B.Cu | VL041 (TBS009/1) | 8.5 | 9.2 / 8.4 / 8.1 / 8.0 / 8.0 / 9.1 | -- | 9.5 / 9.3 / 9.1 / 8.9 / 9.2 / 10.1 | -- | 2.1 | +8.0 |
| via_wide | F.Cu | VL041 (TFN022/1) | 6.9 | 8.3 / 8.0 / 7.8 / 7.1 / 6.9 / 7.0 | -- | 8.7 / 8.4 / 8.1 / 7.7 / 7.4 / 7.2 | -- | 0.4 | +0.6 |
| via_wide | F.Cu | VU080 (TFW024/1) | 8.5 | 9.7 / 9.6 / 9.6 / 9.0 / 8.8 / 9.1 | -- | 9.4 / 9.2 / 9.1 / 8.9 / 8.7 / 8.9 | -- | 0.3 | −0.5 |
| ball_dogbone | F.Cu | U2.B6 (TFW027/1) | 3 | 7.0 / 6.5 / 5.8 / 5.1 / 4.1 / 4.5 | -- | 6.9 / 6.1 / 5.3 / 4.2 / 3.7 / 4.2 | -- | 0.4 | −0.9 |
| ball_dogbone | F.Cu | U2.B8 (TFW025/1) | 3 | 6.1 / 4.9 / 4.6 / 5.2 / 4.2 / 4.5 | -- | 6.9 / 6.1 / 5.3 / 4.2 / 3.8 / 4.5 | -- | 0.7 | +1.2 |
| ball_dogbone | F.Cu | U2.C7 (TFW021/1) | 3 | 6.9 / 6.2 / 6.7 / 6.1 / 4.2 / 4.1 | -- | 6.9 / 6.1 / 5.3 / 4.2 / 3.6 / 4.1 | -- | 0.9 | −1.9 |
| ball_dogbone | F.Cu | U2.E8 (TFW015/1) | 3 | 7.4 / 5.7 / 5.2 / 3.7 / 3.5 / 3.6 | -- | 6.9 / 6.1 / 5.3 / 4.2 / 3.5 / 3.9 | -- | 0.4 | +0.7 |
| ball_dogbone | F.Cu | U2.G10 (TFE021/1) | 3 | 7.2 / 6.0 / 4.4 / 3.8 / 3.9 / 4.5 | -- | 6.9 / 6.1 / 5.3 / 4.2 / 3.8 / 4.4 | -- | 0.4 | +0.9 |
| ball_dogbone | F.Cu | U2.G3 (TFE025/1) | 3 | 6.9 / 5.9 / 6.3 / 5.2 / 4.0 / 3.7 | -- | 6.9 / 6.1 / 5.3 / 4.2 / 3.5 / 3.6 | -- | 0.6 | −1.1 |
| ball_dogbone | F.Cu | U2.H6 (TFE019/1) | 3 | 7.1 / 6.2 / 4.4 / 3.9 / 3.9 / 4.2 | -- | 6.9 / 6.1 / 5.3 / 4.2 / 3.7 / 4.3 | -- | 0.5 | −1.5 |
| ball_dogbone | F.Cu | U2.J2 (TFE015/1) | 3 | 7.0 / 6.1 / 5.6 / 3.8 / 3.8 / 4.0 | -- | 6.9 / 6.1 / 5.3 / 4.2 / 3.8 / 4.3 | -- | 0.3 | −0.6 |
| ball_dogbone | F.Cu | U2.J8 (TFE013/1) | 3 | 7.2 / 6.8 / 6.0 / 5.3 / 5.7 / 4.4 | -- | 6.9 / 6.1 / 5.3 / 4.2 / 3.5 / 3.8 | -- | 1.1 | −2.1 |
| ball_dogbone | F.Cu | U2.K1 (TFE012/1) | 3 | 7.9 / 6.6 / 5.5 / 3.8 / 3.8 / 4.4 | -- | 6.9 / 6.1 / 5.3 / 4.2 / 3.8 / 4.4 | -- | 0.4 | −1.0 |
| ball_dogbone | F.Cu | U2.K3 (TFE010/1) | 3 | 8.3 / 7.0 / 6.6 / 4.0 / 3.4 / 4.2 | -- | 6.9 / 6.1 / 5.3 / 4.2 / 3.8 / 4.3 | -- | 0.8 | −1.4 |
| ball_dogbone | F.Cu | U2.K8 (TFE008/1) | 3 | 7.0 / 5.4 / 4.5 / 3.8 / 3.9 / 4.8 | -- | 6.9 / 6.1 / 5.3 / 4.2 / 3.9 / 4.6 | -- | 0.5 | +0.8 |
| ball_thin | F.Cu | U2.C1 (TFN002/12) | 3 | 6.3 / 4.7 / 3.9 / 3.4 / 2.9 / 3.0 | 2.5 | 6.9 / 6.1 / 5.3 / 4.2 / 3.5 / 3.2 | 3.5 | 0.8 | +1.4 |
| ball_thin | F.Cu | U2.D2 (TFS011/1) | 3 | 6.0 / 4.3 / 4.0 / 3.1 / 2.9 / 2.6 | 2.0 | 6.9 / 6.1 / 5.3 / 4.2 / 3.5 / 3.2 | 3.5 | 0.9 | +1.8 |
| ball_thin | F.Cu | U2.F1 (TFS008/1) | 3 | 6.7 / 4.8 / 4.1 / 3.3 / 3.1 / 2.8 | 2.0 | 6.9 / 6.1 / 5.3 / 4.2 / 3.5 / 3.2 | 3.5 | 0.7 | +1.3 |
| ball_thin | F.Cu | U2.F6 (TFE006/1) | 3 | 8.4 / 7.8 / 6.5 / 4.1 / 3.0 / 2.8 | 3.0 | 6.9 / 6.1 / 5.3 / 4.2 / 3.5 / 3.2 | 3.5 | 0.9 | −1.7 |
| ball_thin | F.Cu | U2.G1 (TFE007/1) | 3 | 6.8 / 5.4 / 3.8 / 3.1 / 2.7 / 2.9 | 1.5 | 6.9 / 6.1 / 5.4 / 4.2 / 3.5 / 3.2 | 3.5 | 0.9 | +1.6 |
| ball_thin | F.Cu | U2.H8 (TFE001/1) | 3 | 7.5 / 5.9 / 5.1 / 4.5 / 4.0 / 3.4 | 4.5 | 6.9 / 6.1 / 5.3 / 4.2 / 3.5 / 3.2 | 3.5 | 0.3 | −0.6 |
| ball_wide | B.Cu | TP7.1 (TBS010/1) | 8.5 | 8.7 / 8.6 / 7.8 / 7.0 / 6.8 / 7.6 | -- | 10.7 / 10.2 / 9.7 / 9.1 / 8.8 / 10.5 | -- | 2.2 | +3.0 |
| ball_wide | F.Cu | U2.C10 (TFN010/1) | 8.5 | 10.9 / 10.6 / 10.4 / 9.7 / 9.1 / 9.0 | 1.5 | 9.8 / 9.5 / 9.3 / 8.9 / 8.7 / 8.6 | 2.0 | 0.7 | −1.1 |
| ball_wide | F.Cu | U2.E1 (TFW014/1) | 8.5 | 10.1 / 10.1 / 9.6 / 8.4 / 8.2 / 8.5 | 2.0 | 10.7 / 10.0 / 9.4 / 8.9 / 8.6 / 8.5 | 2.0 | 0.3 | +0.6 |
| ball_wide | F.Cu | U2.K5 (TFE009/1) | 8.5 | 10.6 / 9.7 / 9.5 / 9.4 / 9.1 / 8.9 | -- | 9.8 / 9.5 / 9.3 / 8.9 / 8.7 / 8.8 | -- | 0.5 | −1.0 |
| rect_J3 | B.Cu | J3.11 (TBS017/1) | 3 | 5.1 / 4.1 / 3.3 / 3.8 / 2.5 / 2.6 | 2.5 | 7.7 / 5.5 / 4.6 / 3.7 / 3.2 / 3.0 | 2.5 | 0.7 | +1.4 |
| rect_J3 | B.Cu | J3.14 (TBS014/1) | 3 | 5.3 / 3.6 / 3.1 / 2.8 / 2.9 / 2.7 | 1.0 | 7.7 / 5.5 / 4.6 / 3.7 / 3.2 / 3.0 | 2.5 | 0.9 | +1.9 |
| rect_J3 | B.Cu | J3.15 (TBS019/1) | 3 | 4.8 / 4.5 / 3.8 / 4.3 / 2.6 / 2.7 | 3.0 | 7.7 / 5.5 / 4.6 / 3.7 / 3.2 / 3.0 | 2.5 | 0.5 | +1.0 |
| rect_J3 | B.Cu | J3.18 (TBM016/5) | 3 | 6.7 / 6.3 / 7.1 / 5.7 / 3.7 / 3.3 | 3.5 | 7.7 / 5.5 / 4.6 / 3.7 / 3.2 / 3.0 | 2.5 | 1.4 | −3.0 |
| rect_J3 | B.Cu | J3.22 (TBS016/10) | 3 | 7.3 / 6.9 / 5.6 / 4.8 / 3.3 / 2.8 | 2.5 | 7.7 / 5.5 / 4.6 / 3.7 / 3.2 / 3.0 | 2.5 | 0.8 | −1.7 |
| rect_J3 | B.Cu | J3.9 (TBR011/1) | 3 | 5.4 / 5.0 / 5.0 / 4.2 / 3.1 / 2.5 | 2.5 | 7.7 / 5.5 / 4.6 / 3.7 / 3.2 / 3.0 | 2.5 | 0.4 | +0.7 |
| rect_thin | B.Cu | R3.1 (TBM009/1) | 3 | 5.4 / 5.0 / 4.2 / 3.0 / 2.5 / 2.6 | -- | 6.9 / 5.5 / 4.6 / 3.7 / 3.2 / 3.1 | -- | 0.7 | +1.1 |
| rect_thin | B.Cu | R3.4 (TBM007/1) | 3 | 8.9 / 4.6 / 3.6 / 2.8 / 2.7 / 2.7 | -- | 6.8 / 5.5 / 4.6 / 3.7 / 3.2 / 3.1 | -- | 1.0 | −1.8 |
| rect_thin | B.Cu | R3.5 (TBM004/1) | 3 | 6.0 / 5.3 / 5.0 / 3.2 / 2.7 / 2.3 | 2.5 | 8.9 / 5.5 / 4.6 / 3.7 / 3.2 / 3.0 | 2.5 | 0.6 | +0.8 |
| rect_thin | B.Cu | U4.2 (TBS008/1) | 3 | 6.1 / 5.2 / 4.8 / 4.6 / 4.4 / 4.7 | -- | 11.2 / 10.3 / 9.0 / 6.6 / 4.2 / 4.9 | -- | 2.3 | +5.1 |
| rect_thin | B.Cu | U5.2 (TBN003/4) | 3 | 7.8 / 5.9 / 5.6 / 4.5 / 3.3 / 2.8 | -- | 16.2 / 5.5 / 4.6 / 3.7 / 3.2 / 3.0 | -- | 0.5 | −1.0 |
| rect_thin | B.Cu | U5.3 (TBN004/4) | 3 | 5.5 / 4.1 / 3.4 / 2.8 / 2.7 / 2.6 | -- | 7.2 / 5.4 / 4.5 / 3.5 / 3.1 / 3.0 | -- | 0.7 | +1.3 |
| rect_thin | B.Cu | U5.7 (TBN006/10) | 3 | 8.1 / 4.2 / 3.7 / 3.0 / 3.3 / 3.0 | -- | 7.2 / 5.4 / 4.5 / 3.5 / 3.1 / 3.0 | -- | 0.5 | +1.1 |
| rect_thin | F.Cu | J1.1 (TFS020/6) | 3 | 11.4 / 9.4 / 6.1 / 4.0 / 3.1 / 3.1 | -- | 7.2 / 5.5 / 4.9 / 4.1 / 3.6 / 3.3 | -- | 1.2 | −3.9 |
| rect_thin | F.Cu | J2.4 (TFS009/1) | 3 | 5.7 / 4.7 / 4.2 / 3.9 / 3.5 / 2.9 | 3.5 | 7.3 / 5.5 / 4.6 / 3.7 / 3.2 / 3.0 | 2.5 | 0.4 | +0.7 |
| rect_thin | F.Cu | L2.2 (TFS026/1) | 3 | 6.6 / 5.3 / 4.4 / 3.5 / 3.5 / 4.1 | -- | 8.1 / 5.5 / 4.6 / 3.7 / 3.2 / 3.4 | -- | 1.3 | −3.1 |
| rect_thin | F.Cu | L2.3 (TFS025/1) | 3 | 6.7 / 5.0 / 4.1 / 3.7 / 3.6 / 4.4 | -- | 8.1 / 5.5 / 4.6 / 3.7 / 4.1 / 4.8 | -- | 0.4 | +0.6 |
| rect_thin | F.Cu | L3.4 (TFS009/1) | 3 | 3.3 / 3.0 / 2.9 / 2.8 / 2.7 / 2.7 | 0.0 | 4.7 / 3.9 / 3.5 / 3.2 / 3.0 / 3.0 | 1.5 | 0.5 | +1.0 |
| rect_thin | F.Cu | L5.6 (TFR006/1) | 3 | 7.8 / 7.7 / 6.8 / 5.5 / 2.8 / 2.8 | -- | 8.1 / 5.5 / 4.6 / 3.7 / 3.2 / 3.2 | -- | 1.7 | −3.4 |
| rect_thin | F.Cu | X1.1 (TFN003/1) | 3 | 8.6 / 4.3 / 3.9 / 3.3 / 2.8 / 2.9 | 2.0 | 16.9 / 5.5 / 4.6 / 3.7 / 3.2 / 3.0 | 2.5 | 0.5 | +1.2 |
| rect_thin | F.Cu | X1.3 (TFN001/1) | 3 | 9.5 / 6.6 / 6.3 / 4.9 / 3.9 / 3.1 | 3.5 | 11.9 / 5.5 / 4.6 / 3.7 / 3.2 / 3.0 | 2.5 | 0.9 | −1.6 |
| rect_thin | F.Cu | X1.3 (TFN002/1) | 3 | 11.9 / 9.4 / 5.0 / 3.6 / 3.0 / 2.6 | -- | 11.9 / 5.5 / 4.6 / 3.7 / 3.2 / 3.0 | -- | 1.2 | −3.9 |
| r0402_thin | B.Cu | C19.1 (TBM002/1) | 3 | 10.8 / 5.0 / 4.8 / 3.9 / 3.3 / 2.3 | 3.5 | 17.3 / 12.8 / 10.5 / 7.3 / 5.3 / 4.0 | 4.5 | 3.2 | +7.8 |
| r0402_thin | B.Cu | C3.1 (TBN002/1) | 3 | 13.7 / 7.4 / 3.9 / 3.2 / 2.6 / 2.9 | 1.0 | 15.6 / 11.7 / 9.6 / 6.9 / 5.1 / 3.9 | 4.5 | 2.7 | +5.7 |
| r0402_thin | B.Cu | C3.2 (TBN001/4) | 3 | 3.7 / 3.6 / 3.2 / 2.5 / 2.7 / 2.9 | -- | 5.8 / 5.4 / 5.0 / 4.3 / 3.8 / 3.3 | -- | 1.1 | +1.9 |
| r0402_thin | B.Cu | R1.1 (TBS007/3) | 3 | 7.0 / 5.4 / 4.5 / 3.0 / 2.6 / 2.5 | -- | 18.2 / 12.8 / 10.5 / 7.3 / 5.3 / 4.0 | -- | 3.4 | +7.4 |
| r0402_thin | B.Cu | R22.1 (TBM015/1) | 3 | 7.6 / 6.3 / 5.7 / 4.4 / 3.3 / 2.5 | 1.5 | 17.4 / 12.9 / 10.4 / 7.3 / 5.3 / 4.0 | 4.5 | 2.7 | +6.6 |
| r0402_thin | B.Cu | R4.1 (TBM011/4) | 3 | 11.9 / 7.0 / 5.6 / 4.8 / 3.0 / 2.8 | 3.0 | 17.3 / 12.8 / 10.5 / 7.3 / 5.3 / 4.0 | 4.5 | 2.6 | +5.9 |
| r0402_thin | B.Cu | R4.2 (TBM016/1) | 3 | 13.9 / 9.4 / 4.7 / 3.7 / 3.3 / 3.2 | -- | 17.3 / 12.8 / 10.5 / 7.3 / 5.3 / 4.0 | -- | 2.6 | +5.8 |
| r0402_thin | B.Cu | R9.2 (TBN001/1) | 3 | 13.0 / 6.9 / 5.3 / 4.7 / 3.7 / 2.7 | -- | 17.3 / 12.8 / 10.5 / 7.3 / 5.3 / 4.0 | -- | 2.7 | +5.9 |
| r0402_thin | F.Cu | C13.2 (TFS014/1) | 3 | 9.3 / 6.1 / 4.0 / 3.3 / 2.9 / 2.6 | 2.5 | 17.9 / 12.7 / 10.4 / 7.3 / 5.3 / 4.0 | 4.5 | 3.2 | +6.7 |
| r0402_thin | F.Cu | C20.2 (TFN004/2) | 3 | 8.3 / 7.5 / 5.3 / 4.1 / 2.9 / 2.8 | -- | 16.8 / 12.6 / 10.2 / 7.2 / 5.3 / 3.9 | -- | 2.5 | +5.0 |
| r0402_thin | F.Cu | C20.2 (TFN003/1) | 3 | 9.2 / 7.4 / 5.3 / 4.6 / 3.8 / 2.8 | 3.5 | 18.1 / 12.8 / 10.4 / 7.3 / 5.3 / 4.0 | 4.5 | 2.4 | +5.4 |
| r0402_thin | F.Cu | C21.1 (TFN001/1) | 3 | 10.6 / 5.5 / 4.5 / 3.6 / 3.5 / 3.0 | 2.0 | 18.2 / 12.8 / 10.5 / 7.3 / 5.3 / 4.0 | 4.5 | 3.2 | +7.4 |
| r0402_thin | F.Cu | L6.2 (TFS014/1) | 3 | 8.0 / 6.8 / 3.8 / -- / 3.9 / 2.4 | 3.5 | 18.1 / 12.8 / 10.5 / 7.3 / 5.3 / 4.0 | 4.5 | 2.8 | +6.7 |
| r0402_thin | F.Cu | L7.2 (TFS016/4) | 3 | 7.7 / 6.3 / 5.0 / 3.3 / 4.0 / 3.3 | 3.5 | 18.1 / 12.8 / 10.5 / 7.3 / 5.3 / 4.0 | 4.5 | 3.0 | +6.5 |
| r0402_thin | F.Cu | R24.1 (TFN024/2) | 3 | 7.0 / 6.4 / 5.3 / 3.3 / 3.0 / 2.5 | -- | 16.8 / 12.6 / 10.2 / 7.2 / 5.3 / 3.9 | -- | 3.0 | +6.2 |
| r0402_wide | B.Cu | C12.1 (TBM020/2) | 6.6 | 13.6 / 12.9 / 10.9 / 9.6 / 7.8 / 7.5 | 4.5 | 16.6 / 13.0 / 11.3 / 9.2 / 7.9 / 7.1 | 4.5 | 0.2 | −0.5 |
| r0402_wide | B.Cu | C12.1 (TBM019/1) | 6.6 | 16.0 / 13.9 / 11.2 / 8.5 / 7.9 / 7.2 | 2.0 | 18.1 / 13.5 / 11.7 / 9.4 / 8.0 / 7.2 | 4.5 | 0.4 | +1.0 |
| r0402_wide | B.Cu | C12.2 (TBM021/1) | 6.2 | 16.5 / 13.0 / 9.3 / 8.2 / 7.4 / 6.7 | 1.5 | 17.9 / 13.4 / 11.5 / 9.1 / 7.7 / 6.8 | 4.5 | 0.8 | +2.2 |
| r0402_wide | B.Cu | C23.1 (TBS004/1) | 8.5 | 14.9 / 14.9 / 13.9 / 12.3 / 10.7 / 9.9 | 4.5 | 18.5 / 15.3 / 13.1 / 10.3 / 9.4 / 8.8 | 4.0 | 1.1 | −1.9 |
| r0402_wide | B.Cu | C23.2 (TBM024/1) | 8.5 | 15.4 / 14.1 / 13.1 / 11.6 / 10.6 / 9.9 | 6.0 | 18.1 / 13.8 / 12.2 / 10.3 / 9.4 / 8.8 | 4.0 | 1.0 | −1.4 |
| r0402_wide | B.Cu | R19.1 (TBS004/1) | 8.5 | 16.4 / 14.8 / 13.1 / 11.2 / 10.3 / 9.8 | 6.0 | 18.1 / 13.8 / 12.2 / 10.3 / 9.4 / 8.8 | 4.0 | 0.9 | −1.2 |
| r0402_wide | B.Cu | R19.2 (TBM024/1) | 8.5 | 17.2 / 16.6 / 14.3 / 11.8 / 10.8 / 9.8 | 5.0 | 18.1 / 13.8 / 12.2 / 10.3 / 9.4 / 8.8 | 4.0 | 1.4 | −2.8 |
| r0402_wide | B.Cu | R25.1 (TBM023/1) | 8.5 | 15.4 / 14.2 / 12.9 / 11.5 / 10.6 / 10.1 | 5.5 | 18.0 / 13.8 / 12.2 / 10.3 / 9.4 / 8.8 | 4.0 | 0.9 | −1.2 |
| r0402_wide | B.Cu | R25.2 (TBM021/1) | 6.2 | 14.3 / 12.9 / 11.5 / 9.8 / 7.7 / 6.9 | 3.0 | 17.9 / 13.4 / 11.5 / 9.1 / 7.7 / 6.8 | 4.5 | 0.3 | −0.7 |
| r0402_wide | B.Cu | R26.2 (TBM019/1) | 6.6 | 11.7 / 10.8 / 10.2 / 8.5 / 7.7 / 7.3 | 2.0 | 18.1 / 13.5 / 11.7 / 9.4 / 8.0 / 7.2 | 4.5 | 0.9 | +2.8 |
| r0402_wide | F.Cu | C20.1 (TFN016/1) | 8.5 | 16.3 / 15.5 / 13.0 / 11.9 / 11.8 / 12.1 | -- | 17.0 / 13.7 / 12.1 / 10.3 / 10.3 / 11.5 | -- | 2.3 | +7.7 |
| short_link | F.Cu | C1.2 (TFN021/1) | 8.5 | 13.1 / 12.8 / 13.0 / 12.7 / 12.3 / 12.6 | -- | 11.4 / 11.0 / 10.6 / 9.7 / 10.3 / 11.6 | -- | 1.8 | −3.0 |
| short_link | F.Cu | C10.1 (TFR009/1) | 8.5 | 16.3 / 15.2 / 14.7 / 12.2 / 11.7 / 12.1 | -- | 18.1 / 13.8 / 12.2 / 10.3 / 9.9 / 10.7 | -- | 1.5 | −2.4 |
| short_link | F.Cu | C22.1 (TFR011/1) | 8.5 | 16.6 / 14.7 / 13.5 / 11.9 / 11.5 / 12.0 | -- | 17.3 / 13.8 / 12.2 / 10.3 / 10.1 / 11.3 | -- | 1.1 | −1.9 |
| short_link | F.Cu | C26.2 (TFN014/1) | 8.5 | 14.8 / 14.3 / 13.1 / 12.0 / 12.1 / 12.2 | -- | 17.2 / 13.8 / 12.2 / 10.3 / 10.4 / 11.7 | -- | 1.1 | −2.0 |
| short_link | F.Cu | C27.2 (TFN015/1) | 8.5 | 15.7 / 14.8 / 13.5 / 11.8 / 11.6 / 12.0 | -- | 17.1 / 13.7 / 12.1 / 10.3 / 10.2 / 11.3 | -- | 1.1 | −1.7 |
| short_link | F.Cu | C6.2 (TFN013/1) | 8.5 | 14.5 / 14.3 / 13.6 / 11.4 / 11.7 / 12.6 | -- | 16.9 / 13.6 / 12.0 / 10.2 / 10.5 / 11.9 | -- | 0.9 | −1.6 |
| short_link | F.Cu | C8.2 (TFN012/1) | 8.5 | 15.6 / 14.1 / 13.3 / 11.6 / 11.6 / 12.3 | -- | 17.1 / 13.7 / 12.1 / 10.3 / 10.5 / 12.1 | -- | 0.8 | −1.3 |
| short_link | F.Cu | C9.1 (TFR010/1) | 8.5 | 16.7 / 14.8 / 13.9 / 12.1 / 11.6 / 12.2 | -- | 17.4 / 13.8 / 12.2 / 10.3 / 10.1 / 11.3 | -- | 1.3 | −1.9 |
| short_link | F.Cu | L6.1 (TFS029/1) | 8.5 | 15.3 / 14.0 / 13.0 / 11.5 / 10.4 / 9.8 | -- | 17.3 / 13.8 / 12.2 / 10.3 / 9.4 / 8.8 | -- | 0.9 | −1.1 |
| short_link | F.Cu | R2.1 (TFS023/1) | 8.5 | 12.3 / 11.1 / 11.2 / 11.3 / 10.1 / 10.6 | -- | 17.3 / 13.8 / 12.2 / 10.4 / 9.8 / 10.5 | -- | 1.0 | +2.8 |
| short_link | F.Cu | U2.F10 (TFE026/1) | 8.5 | 12.9 / 13.0 / 11.7 / 9.7 / 9.5 / 8.9 | -- | 9.8 / 9.5 / 9.3 / 8.9 / 8.7 / 8.7 | -- | 1.3 | −3.5 |
| short_link | F.Cu | VL026 (TFS029/1) | 8.5 | 9.9 / 10.0 / 10.0 / 9.8 / 10.1 / 10.9 | -- | 9.5 / 9.3 / 9.1 / 8.9 / 9.1 / 9.9 | -- | 0.9 | −1.2 |
| short_link | F.Cu | VU011 (TFE026/1) | 8.5 | 10.0 / 9.9 / 9.6 / 9.1 / 9.1 / 9.0 | -- | 9.4 / 9.2 / 9.1 / 8.9 / 8.7 / 8.6 | -- | 0.6 | −0.9 |
| short_link | F.Cu | VU013 (TFN012/1) | 8.5 | 12.4 / 13.5 / 14.3 / 16.4 / 18.0 / 18.6 | -- | 11.3 / 12.5 / 14.4 / 19.0 / 19.0 / 19.0 | -- | 1.4 | +3.2 |
| short_link | F.Cu | VU049 (TFN015/1) | 8.5 | 12.0 / 12.8 / 14.2 / 16.1 / 10.1 / 18.3 | -- | 10.7 / 11.5 / 12.8 / 19.0 / 19.0 / 19.0 | -- | 4.0 | +9.5 |
| short_link | F.Cu | VU076 (TFR009/1) | 8.5 | 11.8 / 12.4 / 13.1 / 15.2 / 17.4 / 18.2 | -- | 10.1 / 10.7 / 11.6 / 15.1 / 19.0 / 19.0 | -- | 1.4 | +2.5 |
| w_U4 | B.Cu | U4.1 (TBS009/1) | 8.5 | 12.8 / 11.1 / 9.7 / 8.7 / 7.9 / 7.9 | -- | 11.3 / 11.1 / 10.6 / 9.8 / 8.9 / 9.0 | -- | 0.9 | +1.3 |
| w_U4 | B.Cu | U4.5 (TBS001/1) | 6.6 | 13.0 / 11.5 / 10.7 / 9.5 / 8.0 / 7.4 | -- | 11.2 / 10.8 / 10.1 / 8.7 / 7.2 / 6.6 | -- | 0.7 | −1.0 |
| w_0603 | F.Cu | L1.1 (TFS003/3) | 6.7 | 15.8 / 12.8 / 11.8 / 9.6 / 8.1 / 7.5 | -- | 14.2 / 11.7 / 10.5 / 9.0 / 8.2 / 7.5 | -- | 0.6 | −1.3 |
| w_0603 | F.Cu | L4.2 (TFS021/2) | 8.5 | 9.8 / 10.2 / 9.4 / 8.8 / 8.6 / 8.7 | 2.0 | 9.2 / 9.1 / 8.9 / 8.7 / 8.6 / 8.5 | 1.0 | 0.4 | −1.1 |
| w_0805 | F.Cu | L8.2 (TFN022/4) | 6.9 | 12.8 / 12.5 / 10.7 / 8.7 / 7.6 / 6.8 | -- | 15.0 / 12.0 / 10.7 / 9.1 / 8.2 / 7.6 | -- | 0.6 | +0.9 |
| w_J2 | F.Cu | J2.1 (TFS002/1) | 6.7 | 9.3 / 9.0 / 8.5 / 8.2 / 7.9 / 6.9 | 4.0 | 7.3 / 6.7 / 6.7 / 6.7 / 6.7 / 6.7 | 0.5 | 1.2 | −2.3 |
| w_J2 | F.Cu | J2.5 (TFS021/1) | 8.5 | 19.1 / 16.3 / 15.0 / 13.0 / 10.5 / 10.1 | 5.0 | 8.5 / 8.5 / 8.5 / 8.5 / 8.5 / 8.5 | 0.0 | 3.8 | −7.8 |
| w_U5 | B.Cu | U5.8 (TBM026/1) | 8.5 | 12.1 / 12.6 / 12.5 / 11.9 / 10.8 / 10.0 | -- | 8.5 / 8.5 / 8.5 / 8.5 / 8.5 / 8.6 | -- | 2.7 | −4.7 |
| w_U1 | B.Cu | U1.1 (TBR012/1) | 8.5 | 11.9 / 8.9 / 8.1 / 7.3 / 7.2 / 6.9 | -- | 8.5 / 8.6 / 8.6 / 8.6 / 8.7 / 8.9 | -- | 1.3 | +2.0 |
| w_L3 | F.Cu | L3.7 (TFS010/4) | 8.5 | 8.4 / 8.6 / 8.7 / 8.4 / 8.5 / 8.6 | 0.0 | 8.5 / 8.5 / 8.5 / 8.5 / 8.5 / 8.5 | 0.0 | 0.2 | −0.3 |
| excluded | B.Cu | C14.2 (TBR015/1) | 8.5 | 15.9 / 9.1 / 8.5 / 8.5 / 8.9 / 9.6 | -- | 13.1 / 11.4 / 10.6 / 9.8 / 9.7 / 10.4 | -- | 1.3 | +2.3 |
| excluded | B.Cu | C2.1 (TBR013/1) | 8.5 | 11.5 / 10.6 / 9.5 / 10.1 / 11.4 / 13.0 | -- | 13.0 / 11.4 / 10.7 / 10.1 / 10.8 / 12.5 | -- | 0.6 | +1.2 |
| excluded | B.Cu | J3.13 (TBS018/1) | 3 | 5.9 / 5.0 / 3.8 / 2.8 / 3.1 / 2.9 | -- | 7.7 / 5.5 / 4.6 / 3.7 / 3.2 / 3.1 | -- | 0.5 | +0.9 |
| excluded | B.Cu | J3.4 (TBR005/1) | 8.5 | 7.8 / 7.5 / 7.3 / 7.1 / 7.0 / 7.7 | -- | 8.6 / 8.6 / 8.6 / 8.7 / 8.9 / 9.0 | -- | 1.4 | +2.0 |
| excluded | B.Cu | U4.4 (TBS002/1) | 6.6 | -- / -- / -- / -- / -- / -- | 7.5 | 20.2 / 20.1 / 20.0 / 19.7 / 19.4 / 6.6 | 3.5 | 1.4 | −1.4 |
| excluded | B.Cu | U5.6 (TBN005/11) | 3 | 10.8 / 10.8 / 10.0 / 8.8 / 3.3 / 2.9 | 3.5 | 12.0 / 11.3 / 10.7 / 9.3 / 5.2 / 3.0 | 4.0 | 1.4 | +4.1 |
| excluded | B.Cu | VL016 (TBM013/6) | 3 | 12.9 / 12.4 / 11.0 / 8.1 / 5.4 / 4.1 | 5.5 | 13.1 / 12.4 / 11.6 / 3.6 / 3.2 / 3.1 | 2.5 | 2.0 | −5.7 |
| excluded | B.Cu | VL045 (TBS013/1) | 3 | 8.2 / 14.9 / 14.6 / -- / 13.0 / 12.6 | 5.5 | 16.8 / 16.6 / 16.3 / 15.7 / 14.8 / 13.4 | 6.0 | 5.8 | +11.4 |
| excluded | B.Cu | VL063 (TBR009/1) | 3 | 6.9 / 15.4 / 15.3 / 15.1 / 14.3 / 14.2 | 6.0 | 17.4 / 17.3 / 17.1 / 16.6 / 15.9 / 14.9 | 6.5 | 6.0 | +12.1 |
| excluded | B.Cu | VL068 (TBS003/1) | 8.5 | 13.5 / 13.5 / 13.6 / 14.2 / 14.6 / 15.6 | -- | 9.5 / 9.3 / 9.1 / 10.3 / 11.0 / 12.0 | -- | 3.4 | −4.9 |
| excluded | F.Cu | L3.5 (TFS028/1) | 3 | 4.8 / 4.7 / 4.6 / 5.4 / 6.3 / 8.1 | -- | 5.1 / 4.4 / 4.8 / 5.7 / 6.9 / 8.5 | -- | 0.5 | +0.8 |
| excluded | F.Cu | L5.1 (TFR001/1) | 3 | 5.3 / 4.7 / 4.5 / 4.8 / 4.1 / 3.8 | -- | 5.2 / 4.6 / 4.0 / 3.4 / 3.1 / 3.1 | -- | 2.0 | −5.0 |
| excluded | F.Cu | L5.2 (TFR002/1) | 3 | 8.1 / 7.2 / 7.3 / 6.6 / 6.8 / 8.9 | -- | 6.3 / 4.9 / 4.6 / 5.2 / 6.6 / 8.9 | -- | 1.3 | −2.7 |
| excluded | F.Cu | L5.7 (TFR007/1) | 3 | 7.0 / 7.8 / 6.8 / 6.7 / 6.4 / 6.9 | -- | 6.6 / 5.1 / 4.4 / 4.6 / 5.5 / 6.7 | -- | 1.5 | −2.7 |
| excluded | F.Cu | L8.1 (TFN023/1) | 8.5 | 14.1 / 11.7 / 11.7 / 10.5 / 9.8 / 9.1 | -- | 11.7 / 10.4 / 9.8 / 9.2 / 9.0 / 8.9 | -- | 1.1 | −1.9 |
| excluded | F.Cu | U2.A2 (TFW003/1) | 8.5 | 9.6 / 9.5 / 9.5 / 9.4 / 9.5 / 9.5 | -- | 9.8 / 9.5 / 9.3 / 8.9 / 8.7 / 8.9 | -- | 0.5 | −0.8 |
| excluded | F.Cu | U2.F4 (TFW005/1) | 8.5 | 17.0 / 16.9 / 16.3 / 15.8 / 14.2 / 11.8 | 6.0 | 16.5 / 16.2 / 15.9 / 15.0 / 13.6 / 8.5 | 4.0 | 1.7 | −3.3 |
| excluded | F.Cu | VU029 (TFR002/1) | 3 | 8.8 / 7.4 / 6.7 / 6.7 / 7.3 / 8.1 | -- | 8.5 / 7.2 / 6.4 / 5.1 / 4.7 / 9.0 | -- | 1.1 | −2.7 |
| excluded | F.Cu | VU039 (TFR006/1) | 3 | 13.2 / 12.2 / 10.4 / 6.6 / 3.2 / 2.6 | -- | 13.1 / 12.4 / 11.6 / 3.6 / 3.2 / 3.1 | -- | 1.5 | −3.6 |
