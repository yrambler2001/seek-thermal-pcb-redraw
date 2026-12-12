# S206_full step 6 (S3c) draft: teardrops, pour rules, pours, the In1 plane, keep-outs -- drafter d3c206f (2026-12-02)

Private build `--work d3c206f` (`work\S206_full\drafts\d3c206f`). Crops `work\S206_full\views\d3c206f\`. Helper scripts
(only measure-style cuts at points I chose, maps for reading by eye, arithmetic on my points, file writing) in the
scratchpad folder `d3c206f\`: `gp.py` (plateau cuts), `rp.py` / `annulus.py` (X-ray radial profiles), `amap.py` (ASCII
map of a photo region with the drawn copper, read by eye), `tdj.py` / `tde.py` / `trial.py` (teardrop fit, from B's
tdb), `gen.py` + `body.py` (write the rules / zones / joins files from my numbers).

## Files

| File | Entries |
|---|---|
| `decisions/board.yaml` `teardrops:` | 3 classes (via, round false, rect) |
| `decisions/teardrops/main.yaml` | 27 (14 cap lands' own class, 13 U3 bond lands `false`) |
| `decisions/rules.yaml` | 19 zone-only rules |
| `decisions/zones/fcu.yaml` | ZF01 GND pour, ZF02 bond-land cavity keep-out |
| `decisions/zones/bcu.yaml` | ZB01 GND pour (comb notch + 6 traced pockets), ZB02 R2's +2V8 comb |
| `decisions/zones/in1.yaml` | ZJ01 GND plane (3 holes: H1-H3) |
| `decisions/joins/fcu.yaml` / `bcu.yaml` / `in1.yaml` | 21 / 29 / 20 |

## Teardrops (first, the user's rule)

101 junctions (F.Cu 25, B.Cu 76) on the build without teardrops; width cuts every 0.5 mil from the drawn land / ring
edge (design = raw - 0.85 masked F, + 0.09 B); 8 builds. Classes (all curved, prefer_zone false):
- **via**: max_length 8, max_width 11. Photo (22 thin via exits) 7.0 / 6.3 / 6.2 / 5.1 / 4.2 / 3.6 at s 0 / 0.5 / 1 / 2 /
  3 / 4; drawn 6.6 / 6.0 / 6.2 / 4.5 / 3.9 / 3.4; rms 0.72 (none 1.82). 6-9 x 10-12 all within ~0.05.
- **rect**: width_ratio 0.9, 4 x 9 (P3 / J1 / R3 / R5 thin lands): photo 6.6 / 5.6 / 5.0 / 3.9 / 3.5 / 3.1, drawn
  - / 5.7 / 4.8 / 3.6 / 3.1 / 2.8; rms 0.61 (none 1.24).
- **round**: false (only TH1 / TH2 have tracks: In1, no flare on the X-ray).
- **Per pad**: the 0402 caps' wide links flare far more (14.6 / 13.3 / 12.3 / 11.1 / 9.7): C1-C7 .1 / .2, C3.1 / C3.2 get
  6 x 18 (rms 0.52, was 2.07; links 0.99, was 3.27); R5 (same land type, thin track) keeps the board class. **U3's bond
  lands: none** (the method survey; a rect-class trial changed nothing measurable). The shared land types are not
  edited: `SMD0402_19x19_P1.0mm` cannot carry the cap class (R5), `SENSOR_18P_P0.229_S206F` could carry `false`.
- Overall rms 0.72 (none 1.53).

## Rules (design values; notes in the file give every reading)

| Rule | Layer | Value | Evidence |
|---|---|---|---|
| pour_track_F | F | 9.3 | masked raw 7.45-8.01 (n 6, TF001) + 0.425 trace rim + 1.1 pour rim |
| pour_gndtrack_F | F | 9.3 physical | the GND fan traces TF002 / TF004 lie in the bare fan island (agreed F3 / F5); not TF013 (U3.1's tail) nor TF004's first segment (inside V014's relief) |
| pour_pad_F | F | 9.3 | TH1 / TH2 (bare pads): raw 7.9-8.5 (n 11) + 1.1 |
| pour_zone_F | F | 9.3 | floor (one pour) |
| pour_via_S_outer | F, B | 9.45 | B raw 9.11-9.76 (5 vias, mean 9.55) - 0.09; F mean 8.07 + 1.31; = drill + 28.0 (hole-based, ws1) |
| pour_via_L_outer | F, B | 8.8 | V057 only: B 8.53-9.03, F ~7.6 + 1.3 |
| pour_2V8_vias_F | F | 8.6 | V026 / V046 (x < 105 mm): raw 7.05-7.50 + 1.31; V003 keeps 9.45 |
| pour_track_B | B | 8.5 | raw 8.15-9.29 (n 12, mean 8.67) - 0.09 (ws1 8.4) |
| pour_pad_B | B | 8.1 | P3 both rows, R3, the caps (n 34, mean 8.23) - 0.09 (ws1 7.6 from 2 spots) |
| pour_TH_B | B | 8.8 | n 16, mean 8.89 |
| pour_J1_B | B | 9.0 | J1's signal contacts' left ends: pour edge x ~483 vs 492.05 |
| pour_R3_B | B | 8.65 | R3 to its GND strip: edges 382.65-382.83 / 386.78-386.93 vs the drawn land ends (8.4-8.95); keeps the strip at its photo width 4.1 |
| pour_R2_B | B | 9.1 | R2.5-R2.8 to the strip x 53.3 from the drawn lands (the photo's lands read 0.5-1.2 longer: land type, step 8) |
| pour_2V8_vias_B | B | 8.6 | V003 8.70, V026 / V046 r 15.7-16.9 |
| pour_zone_B | B | 6.0 | floor (the comb split is traced) |
| plane_via_hole | In1 | 14.0 hole | X-ray anti-pads d 34 (half-levels r 17.6-18.5, ~0.5-1 window bias) = drill + 28 |
| plane_TH_hole | In1 | 17.2 hole | X-ray half-level r 38.0 / 38.6 -> d 75.1 |
| plane_H_hole | In1 | 12.5 hole | the X-ray's inner ring round H1 (to r ~58.3), H2, H3 |
| plane_track_In1 | In1 | 5.0 | the X-ray's gap pairs ~5 (reader / S3b) |

Faces differ: F pour-track 9.3 vs B 8.5 and TH 9.3 vs 8.8 after the rim corrections, while the via clearances agree (9.4 /
9.46): reported, not forced together.

## Zones

- **ZF01** F.Cu GND (photo + survey): rounded rectangle at the ws1 pull-backs T 21.9 / L 22.2 / R 24.55 / B 24.6, corners R
  56.6 tangent (centres (78.8, 78.5) / (647.36, 78.5) / (647.36, 565.53) / (78.8, 565.53)); masked + gold + under the die
  one pour; min_width 0.5 (keeps the rule-made hairline tip N206-3). The fan island is the rules + island removal.
- **ZF02** F.Cu copper keep-out: the bond-land cavity x 271.0-304.85, y 216.6-393.3, corners r 2, stepped to x 273.8
  below y 385.8 so the pour covers U3.1's tail end (271.3, 391.5) (S3a item: done; trackcheck joins U3.1).
- **ZB01** B.Cu GND: the same outline; a **notch** round R2's comb traced on the GND edge (the margins above V026 / below
  V046, V026's C and V046's U, the strip x 48.48); **holes** traced (gp.py rows + amap.py maps): five pockets in U2's
  corner (the band beside the +2V8 strip with the bare top above C9.2 / V002 and the pocket under U2.2; the pocket
  between the C9.2 / V004 / U2.2 island and V005 / C3.1; right of V005; two under C3.1), and the cap column's left side
  (the strip's straight left edge x 133.25 and the two bands between the land pairs, which the land rule would leave as
  1.6-mil slivers). min_width 1.0.
- **ZB02** B.Cu +2V8: R2's comb traced (light-plateau rows every 2 mil: lands x 22.4-42.2, hourglass necks 28.0-36.8,
  V026 / V046 discs r 7.8 / 7.7, the link to V046 x 36.3-43.9), priority 1.
- **Areas**: the comb (ZB02); the GND strip x ~134.5 = ZB01 between the hole edge 133.25 and the C*.2 pockets' W edge
  (gap 10.6 -> 135.24: 2.0 wide, photo 1.9-2.2 raw), its necks = the C*.2 W spokes 4.6; the strip x ~50.8 = ZB01
  between the notch 48.48 and pour_R2_B (53.32: 4.84, photo 4.8); the R3 strip x ~384.8 by the rules (lands at 8.1:
  4.1 wide by pour_R3_B).
- **ZJ01** In1.Cu GND (supposed): the outer outline (the X-ray's plane edge = the outer pours'); holes round H1 (r 58.05),
  H2 (its stadium hole grown 12.5), H3 (r 42.65) -- as holes because KiCad flashes a plated pad on an inner layer when a
  zone of its net contains its centre (the first build flashed H1, 4.1 from TJ001: the brief's "keep H1 cleared" done);
  anti-pads / channels / TH by the rules; the X-ray's p02 / p03 / x09 filled (4a). In2: no pour.
- The no-net fleck is not drawn (6a).

## Joins

- **F.Cu** (relief gap S 11.25 / L 10.55, spokes 4.33, round 3): 4 spokes V011 / V019 / V042 / V051 / V052 / V058; V006 /
  V009 N / S / W, V017 / V050 N / E / S (zonecheck: their edge-side gaps are bare); the x 175 column V020 N/E/W, V028-V045
  E/W, V049 E/S/W (the X lenses); U2 corner V002 E, V004 N / S, V005 E / S (crop f_v45z); **V014 W (4.6)**; V013 none
  (closed ring 9.45). Solid: V001, V032, V038, V039, V047, V053, V059, V060, H1-H3.
- **B.Cu**: V006 / V019 / V050-V052 / V058 4 spokes, V009 N/S/W, V017 N/E/S; column E/W (+ V020 N 4.8, V049 S 5.5; W = the
  13-mil bar to the cap); V014 W; V011 NW / E; V042 none (9.45). Pads (square pockets r 3): C1.2-C6.2 gap 10.3 (W 10.6),
  W neck 4.6 + E bar 13 (+ C1.2 N / C6.2 S 9.5); R5.1 4 spokes, gaps 10.6 / 10.1 / 10.1 / 10.2; P3.MP (one entry for the
  four tabs) N / S / E / W, the unwanted two per tab cut by the neighbours' pockets; P3.2 / P3.24 E 4.0; J1.1 W 3.8;
  J1.12 N (its whole top) / W / E. Solid: the 9 unnumbered vias, H1-H3, U2.2 / U2.5 / C9.2 / C3.1 (pockets by holes).
- **In1** (supposed): the 20 vias of number 1 by reliefs like the outer faces (the X-ray: spoke sectors 13-143 vs lens
  2-50 at them, solid unnumbered vias 110-150 both); the 9 unnumbered solid.

## Checks (final build)

- `draw.py --drc`: no PROBLEM, readback 0, **DRC 4 violations (4 via_dangling warnings: V044, V054, V056, V023 -- the S3a /
  S3b track items), 0 unconnected**, no clearance / short / zone error.
- **trackcheck** B.Cu 23 joined, 0 extra, 0 loose; F.Cu 13 joined, **1 EXTRA JOIN F1 + F5** (V014's W spoke, below).
- **innercheck** (no --skip / --extra): 12 joined (number 1, the GND number, through the plane), 6 single, 0 open, 0
  EXTRA JOIN, 0 loose, 9 same-net (the 9 unnumbered GND vias in the plane piece with number 1: the X-ray shows them solid).
- **zonecheck B** (offset +0.09): MISSING 919 mil^2 (largest: right of C3.2 / V008 220; under J1.14 150; the cap .2 lands'
  photo larger than the land type 73 / 48 / 20-29), EXTRA 1335 (all blobs <= 39: J1.13's side, MPbl's W, J1.1's pocket ends,
  relief lens tips). **zonecheck F** (thr 133, offset -2.2 for the masked pour edges; box 24..703 x 24..620): MISSING 345,
  EXTRA 32624 of which 29932 is the die over the hidden gold; the rest small (photo specks / a scratch at x 37 / the
  debris blob at (529, 141) / rims; the left edge 1.3 thin band).
- Overview crops: `work\S206_full\views\d3c206f\ov_fcu.png`, `ov_bcu.png`, `ov_in1.png` (In1 over the X-ray); zonecheck
  pictures `zc_fcu.png`, `zc_bcu.png`.

## For the orchestrator / the user to look at

1. **V014 joins the F pour** (crop `f_v14z.png`: a 5-6 raw neck from its ring W into the pour at y 252-258); the agreed F.Cu
   reading has V014 only with U3.13 (F5): drawn as the photo shows -> trackcheck's F1 + F5 EXTRA JOIN (both GND). The B
   reading had the same link on B.
2. The 9 unnumbered vias (V001, V013, V032, V038, V039, V047, V053, V059, V060) are solid in the plane (the X-ray: no
   anti-pad; the reader's p01 "joined"), in one piece with number 1: innercheck lists them as 9 same-net (GND), not extra.
3. Right of C3.2 / V008 (B) the pour edge is a straight line x ~659: 5.35 / 6.9 from them (rules 8.1 / 9.45): not drawn
   tighter (a C3 rule would break C3's other sides); MISSING 220 mil^2.
4. J1.14's bottom gap reads ~4.3 (its left 7.3; J1.13 9 / 8.6): the band under it drawn ~4 narrower (MISSING 150).
5. Footprint-specific B land rules where an area's photo width needs them: R3 8.65, R2 9.1 (compensates R2's short land
   type), J1 9.0; the general land rule 8.1 elsewhere (P3 8.2 / 8.65, caps 7.75 vary +-0.5).
6. The U2-corner pockets and the cap-column hole are traced (+-0.75, maps at 1.5 mil); the reviewer may refine.
7. In1 is supposed: anti-pads d 34 / TH d 75.1 / H rings; number-1 vias by reliefs; H1-H3 as outline holes (KiCad quirk).
8. Not set (board.yaml keys outside my brief): relief rounding is per join (`round: 3`); `relief_spokes_cross` off.
