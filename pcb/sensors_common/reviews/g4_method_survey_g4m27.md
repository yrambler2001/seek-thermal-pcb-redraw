# G4 method survey g4m27: S304_full_27 (PCB5103 REV1; main board D, a split of C) -- steps 7-8 (2026-12-03)

Survey agent g4m27 (Opus), report only: nothing in the board files was changed, nothing built (the frozen build
`--work s3c` and its `drc.json` / `readback.json` were read), nothing committed. Scripts (data only, each with a
docstring) in `work/sensors/g4m/g4m27/`: `drcpairs.py` (the 71 DRC items on the photos), `ringscan.py` (every via's
photo ring edge every 5 deg on F.Cu / B.Cu), `flats.py` (ring flats for a pad-zone rule c), `maskland.py` (land
openings vs lands), `misc.py` (via tenting, mask edge pull-back, hole openings), `silkmeas.py` (ink boxes, strokes),
`minima.py` (edge / hole minimums), `crops.py` (the crops). Units mil, board frame (top view) unless said.

Read first: SENSORS.md (facts, G3 answers, S3c results, checkpoints), `S304_full_27/README.md`, B's step 7 / 8
sections, C's and D's step 7 / 8 sections, top README "Decision file fields", DRAFTING "Drafting mask and silkscreen",
the S3a review `S304_full_27/reviews/step5_outer_review1_r3a27.md` (it already measured 39 of the clearance items on
the photos) and `sensors_common/reviews/g3_width_survey_ws3.md`.

**Board D is the key reference**: D's bottom carries the same fab's marks ("XY-M4" + triangle, "94V-0" + UL, date
"2433"; here "2432", one week apart), and D's user already chose how to draw that fab's trimmed via rings (D README
"Step 8 method": ring flats). C is the reference for the die (the same 23-land sensor at 0.24 mm).

## 1. Mask photos and registration

- **F.Mask = the F.Cu photo** (`4_Top_No_Shutter`, the canvas reference; F.Cu is read through this thin blue mask):
  the mask openings sit on the drawn copper by construction. The die is still mounted on this photo (no die-less
  sensor-side photo exists); F.Mask@Shutter (`3_Top`) has the coil shutter on.
- **B.Mask** (`6_Bottom_No_Components`, borrows `canvas_B`): the finish seen in 67 land openings sits **(+0.15, +0.10)
  median** from the drawn lands (P3 (+0.15, 0.00), arrays (+0.30, +0.25), 0402 P36 (+0.12, +0.12), P39 (-0.07, -0.20));
  no regional trend. **No per-photo field is needed** (unlike B's `rgmb`): `canvas` / `canvas_B` do.
- **The fab's mask shift** (opening centre - drawn land centre, the openings measured on both sides of each land;
  `maskland.py`): **B (+0.50, +0.65)** median, mean (+0.41, +0.71), sd 0.62, n 67 (P3 (+0.30, +0.52), arrays (+0.70,
  +0.75), 0402 (+0.52, +0.77)). F: not measurable (no individual land openings; one window and five round openings):
  take (0, 0).
- **The fab's silk shift**: no silk element is centred on a part on either side (no body outlines, no circles): taken
  as printed (as C's top).
- `frame.yaml maskcheck:` for the blue mask (photo samples): mask S 135-185 (H 97-107, gray 65-110), silk S 40-90 (gray
  175-230), finish S < 20 (gray > 235), the bare laminate band inside an opening S 45-65 (H 73-95, gray 95-120) -> WHITE =
  S <= ~95 on both photos (the laminate band is open, so it may count as WHITE); F's window laminate S 50-90.

## 2. Mask openings

- **Vias: all 62 tented on both sides** (`misc.py tent`: no via shows finish in its ring annulus r 4.6-7.2 on either
  photo; V039 0.17 on B is the "2432" silk over it). `via_tent: both`, no via opening graphic.
- **Land openings, B side** (shift-free: the mean of opposite sides; my edge = the first sample with S > 110 for
  >= 1 mil after the finish, which reads ~0.3 wide of a class edge: the drafter calibrates as B / C did):

  | Land type (only S304_full_27 uses it) | Parts | n sides | Opening - drawn land | Note |
  |---|---|---|---|---|
  | `SMD0402_P36` (D's type) | C1, C2, C4-C7 | 48 | **2.15** (x 2.40, y 2.00), sd 1.1 | by eye on C2.2 2.2-2.5 |
  | `SMD0402_P39` | R1 | 8 | **2.25** (x 2.23, y 2.25) | by eye 2.5-3.0 |
  | `ARRAY0804_8P_D` (D's type) | R2, U1, U2, L3 | 121 | **1.95** (x 1.88, y 2.05) | each land its own opening (no shared windows) |
  | `DF40C_24DP_P0.4_S27` | P3 (28 lands) | 112 | **~1.6** (x 1.7, y 1.55) | webs between lands ~4.1; the inner ends (column vias 1.2-1.8 away) stop ~0.5-1 past the land |
  | `MH_PTH_42_61` | TH1 / TH2 | 4 x 36 rays | **~2.3** (finish r 30.6, mask from r 32.8-33.0, both faces) | |
  | `MH_NPTH_*` | H3 / H4 / H5 | 6 x 36 rays | **~0** (opening 0.4-1.4 past the drawn land = the rim) | mask-defined: the white annulus IS the opening over the pour copper (the lands were drawn at the finish edge) |

  D's bottom values for the same land types: P36 2.5, P39 2.35 (D's survey edge rule): the same fab, the same range.
  **No land opening reaches a tented via**: D's `mask_via_trim` is not needed here.
- **F side: one window over the 23 bond lands** (crop `S304_full_27_bond_window.png`): a rounded rectangle **x
  232.5-448.8, y 263.3-283.3** (the lands' box + ~1.0 left, ~1.8 right, ~1.8 above, ~3.5 below; corners r ~3-4; the
  supposed GND tails of lands 1 / 18 / 20 end at y 282.3-283.4 inside it): a mask graphic, the lands inside at
  expansion 0 (as C's U3 lands). KiCad will report ~22 solder-mask bridges in it: `mask_windows_allow_bridges` (MW1, as
  B / C).
- **Under the die: not visible.** The mask runs up to the die's edges on all four sides (no bare margin; the green-blue
  band between the window and the die edge y 283.3-288.4 is mask; crop at the die's bottom-right shows the mask meeting
  the glue line and a tented via half under the die). C / B had one large die window (the copper under U3 + lands);
  here a window, if any, would be smaller than the die. **Proposal: draw only the visible window (the die sits on mask);
  the supposed pour under the die stays tented** -- a user decision (no evidence either way under the die).
- **Board edge**: the mask runs to the outline on both faces (within ~0.5-1 on all four sides; `misc.py edge`); the
  inward readings (left y 232-478 3-3.5, top x ~150 F 5.5, bottom x 320 4-5.5) are the filed / chipped sections the
  outline already passes outside. **No bare end strip** (unlike B / C: nothing to draw, no fab note).
- **Damage, not design**: scratches and a scuffed blob on F (x ~600-640, y ~395-410); stains / flux on B.Mask@Dirty;
  the user's glue at three corners on @Parts; H4's non-round bore.

## 3. Silkscreen

**Sensor side: nothing printed** (no designator, no text, no mark). **Component side** (crop
`S304_full_27_silk_inventory.png`; ink measured on B.Mask with `silkmeas.py`, gray > 145 and S > 22; every text is
mirrored in top view):

| Kind | Item | Ink (photo, board frame) | Notes |
|---|---|---|---|
| designators (12 of 13 parts) | R2 | x 205.0-249.4, y 95.6-122.0, cap ink 26.3, stroke 5.4 | rot 0 |
| | C6 | x 161.3-204.4, y 151.5-180.3, ink 27.9-28.8, stroke 5.2 | **prints like "C8"** (the 6 closed): the values photo IMG_9510 reads C6 (step 3) |
| | C7 | x 161.3-204.2, y 187.0-215.3, ink 26.7-28.3 | |
| | R1 | x 529.4-567.6, y 164.8-191.2, ink 25.3-26.4, stroke 5.6 | |
| | C4, C5, C2, C1 | ~(378, 159), ~(318, 200), ~(404, 221), ~(405, 260) | printed over tented vias: the ink is clipped round each via (bubbles) -- measure on clean glyph edges |
| | U1, U2 | ~(452, 334), ~(452, 428) | **rot 90** (vertical), clipped round V-ring neighbours |
| | L3, P3 | ~(302, 447), ~(545, 538) | |
| board text (designer's: silk) | "QVGA" | x 330.1-481.2, y 21.5-62.0, ink 40-40.5, stroke 6.3, wide letters (34-39 each) | also on S304_half (the sensor's resolution) |
| | "PCB5103" / "REV1" | x 253.3-402.2, y ~559-586.7 (ink ~27) / x 284.6-370.8, y 589-616.6 (ink 25.5-27.5), strokes 4.6-5.2 | two lines, centred on x ~328 |
| fab marks (B.Fab as D) | "XY-M4" + dot + filled triangle | x 31.6-235.3, y 268-308 (letters 38-38.8 tall; dot d ~13.5) | the same fab as D's "XY-M4" |
| | "94V-0" + UL logo | x 28-172.7, y 328.5-365 (36 tall); the logo block x 180.9-238.6, y 327.8-365 | D: "94V-0" + UL |
| | "2432" (date code, seven-segment) | x 51.4-200.8, y 385.4-438 (52.6 tall; digits 29-34 wide) | D: "2433" |

- **Designators are printed on this board** (C's way, not B's 4b): every part except U3 (the die), TH1 / TH2, H3-H5
  (hidden). No C3 (a gap in the numbering, step 3). No outlines, no pin-1 marks, no logo of the designer.
- **Class**: cap ink 25.3-28.8 (median ~27), stroke 5.2-5.6 -> drawn h + t = ink - 0.5 -> **about h 21.0-21.75, t 5.25-5.4**
  (KiCad's 25 % cap needs h, w >= 21.6 for t 5.4): **D's bottom designator class `[21.75, W] / 5.4` (ink 27.6) fits**;
  the board text "PCB5103" / "REV1" the same height; "QVGA" its own (ink 40: h ~33, t at the cap ~6.3 needs w >= 25).
- The original's silk is **clipped round tented vias** (C5, C2, C1, U1, U2, "2432", "94V-0"): the fab's CAM; drawn as
  plain text (as C: KiCad's "subtract mask from silk" covers only openings; the via clipping is a fab note, step 9).
- **Fab marks on B.Fab, not printed** (D's user decision, the same fab): "XY-M4" + dot + triangle, "94V-0" + the UL
  block, "2432"; crop `S304_full_27_fabmarks_B.png`.

## 4. Step-8 research (evidence only)

### 4a. The s3c DRC: 74 = 71 clearance + 3 isolated_copper, 0 unconnected

- **By type** (items): via-track 34, via-via 20 (9 pairs, each on F and B; V047 / V049 also on In1, V035 / V037 also on
  In2), via-pad 11, pad-track 6; ~60 unique pairs. **By place**: the die fan-out via field 37 (V004-V019, F and B), the
  P3 field 29 (V023-V059 vs P3's lands and the ARESET_N / DATA / FLAG runs), L3's rows vs V054 / V055 4, U1.8 1.
  Against the board's 3.8 (the drafters' clearance). Smallest 1.48 (V011 vs CAM_DATA5 TF004/2, F.Cu).
- **isolated_copper 3**: ZB06-ZB08, the no-net B.Cu islands (on the photo; S3c review) -> documented exclusions, as A /
  C / D.

### 4b. What the original has at the 71 items (`drcpairs.py`: the drawn closest approach measured on the photo)

| Layer, pair type | n | Drawn gap | **Photo gap** (min / median / max) | What the photo shows |
|---|---|---|---|---|
| B.Cu via-track | 22 | 2.05-3.75 | **3.80 / 4.60 / 5.00** (min V011 - TB012/2; r3a27 read 4.12 there) | the ring cut back on the facing side, the track on its photo axis |
| B.Cu via-via | 9 | 2.37-3.70 | 4.30 / 4.60 / 4.90 | both rings cut |
| B.Cu via-pad | 11 | 2.15-3.67 | 4.20 / 5.90 / 6.60 | ring cut + land corner / end 0.8-2.4 inside the drawn (P3, L3) |
| B.Cu pad-track | 6 | 3.18-3.71 | 4.80 / 5.00 / 5.10 | land corner 0.9-1.7 inside the drawn square corner (P3.MP / 21 / 23 / 14, C4.2, U1.8) |
| F.Cu via-track | 12 | 1.50-3.50 | ~4.1 median (hue through the mask, +-0.7; low 2.5-2.8 readings are the lit-side rim) | r3a27's colour readings of 10 of them: 4.0-6.2 |
| F.Cu via-via | 9 | 2.37-3.70 | ~4.0 median (same caveat) | |
| In1 / In2 (supposed) | 2 | 3.74 / 2.84 | no photo | inner pads of V047 / V049 (In1), V035 / V037 (In2) |

- **The rings** (`ringscan.py`, 72 rays per via and face; crops `S304_full_27_ringflats_fan.png`,
  `S304_full_27_ringflats_P3.png`): **free sides r 7.9** (E+W / N+S sums 15.8-16.3, as ws3 / r3a27); **only the side that
  faces other-net copper is cut back**, smoothly (a flat), to r 5.35-7.35 on B.Cu (34 via layers with other copper
  within ~12.3 of the centre) and r 4.95-7.5 on F.Cu (V011 W 4.95-5.05, V009 W 5.1: nearly to the hole). This is the
  fab's CAM clearance shaving (D's rings, the same fab), not a smaller ring: **round 15.8 rings with a flat**.
- **One rule makes the flats** (`flats.py`): a flat at f = d_min - c (d_min = the drawn distance from the via centre to
  the nearest other-net copper). **B.Cu: c 4.4 gives photo r - f median +0.03, mean +0.12, sd 0.55 (n 34)** (c 3.94:
  -0.36; c 5.0: +0.60). F.Cu (noisier, through the mask): c 3.8-4.2 fits by hue (sd 0.9); r3a27's colour radii imply c
  3.5-5.2 (mean ~4.2). **One value 0.11 mm (4.33) for both faces** sits inside both fits (a plausible fab CAM setting).
  Flats at c 4.33: ~34 B.Cu + ~22 F.Cu via layers; the smallest pads: F V011 d ~10.0 (annular 2.0: the original's own
  ~1.1-2.0 on that side, the drill sits (+0.32, +0.81) off the ring centre), B d ~11.3.
- **The original's own minimums** (for the board clearance): B.Cu trace-trace 3.94 (ws3, B15-B16), via-trace 3.80-4.1
  (V011), land-trace 4.4 (ws3) / 4.8 here; the bond lands 3.82 apart (5.63 lands at 0.24 mm: the land type, read bare
  on F; the step-3 DRC 22 at the default rule). So the design clearance is 0.1 mm except U3's own land gaps.
- **Land shapes** (SENSORS.md "Land shapes (step 8)"): P3's corners read 0.8-1.7 inside the drawn square corner (r ~3-4
  if round; A / D's etch baseline r ~2.7-3); P3's lands 0.4-0.65 short at the ends on B.Mask's finish; L3's ends 1.0-1.4
  short beside V054 / V055; C4.2 1.7, U1.8 1.1 inside at the corner. KiCad 10's own `Hirose_DF40C-24DP-0.4V` land
  pattern is roundrect (rratio 0.25), a hint that P3's lands are rounded by design. All five land types are used by
  S304_full_27 only: changing them touches no other board.
- **Edge / holes** (`minima.py`, the s3c drawing): copper to the outline: pours **7.9** (B.Cu ZB01 and In1 at the
  bottom-right corner), F 8.21, the straight sides ~10 (the photo's pour-edge highlight 9-11 in); **the pour corners
  are not concentric with the board corners** (they come ~2 closer than the sides: the user asked D for symmetric
  corners r = R - d; zoom-level, mention only); lands H5 21.2. Hole to hole **12.18** (V011 / V005), 12.22 (V009 /
  V005), 12.3 (V018 / V012). Holes to the edge >= 34.4 (H5). No hole_clearance item at KiCad's 5.0.
- **Teardrops of the land types** (S3c `teardrops/main.yaml`, 34 per-pad entries): U3's funnel class on lands 2-17, 19,
  21-23 (20 entries) and `false` on 1 / 18 / 20; P3 `false` on 9 lands (P3.8, P3.16-P3.23) -- no P3 junction shows a
  flare; the wide-track lands R2.6 / R2.7, C2.1, C5.2, C6.2, C7.2 their own class. Movable into the types: `SENSOR_23P_
  P0.24_S27 teardrops:` = the funnel class (lands 1 / 18 / 20 stay per-pad `false`: one class per footprint),
  `DF40C_24DP_P0.4_S27 teardrops: false` (all of P3). The six wide-track lands stay per pad (their types also carry
  normal lands).

## 5. 3D models (nothing downloaded)

| Part | Model | Source / fit |
|---|---|---|
| U3 sensor die | **the user's `Sensor_COB_6.0x5.0mm_WireBond_23_P0.24mm`** (C's, `C/models/`) | the die on F.Mask: x 229.5-466.3 = **6.01 mm**, y 288.4-~491.5 = **~5.16 mm** (C's photo 6.00 x 5.12, model 5.00); 23 wires at 0.24 mm = C's; die edge 8.6 mil (0.22 mm) from the lands' die-side ends. The same sensor as C: the model as is, turned to rot 90 (land 1 left), checked like C's `u3m` (every stitch on its land); a variant only if the stitches miss |
| TH1 / TH2 shutter | **the user's `Shutter_PaddleCoil_10.0x4.9x5.5mm_P8.00mm`** (B / C) | holes 317.40 mil = **8.062 mm** apart (C 8.034, B 8.045; the model's pins 8.06: fits); the TH1 -> TH2 line tilted 7.09 deg; pin 1 in TH1 (FLAG-) as C; F.Mask@Shutter shows the paddle's frame over the die (x ~335-475, y ~335-475): check the paddle position in KiCad's 3D view as on C |
| U1, U2, L3 (0804 8-terminal filter arrays) | A's `TaiyoYuden_BK20104M121-T.step` (C's L2 / L5, D's L2 / L5) | the same bodies (step 3) |
| R2 (4 x 10 R array 0804, "100") | KiCad `R_Array_Convex_4x0402` (or `_Concave_`, by the terminations on B.Mask@Parts) | exact size (2.0 x 1.0 mm); B / C scaled it only because theirs were 1.4 x 0.6 |
| C1, C2, C4-C7 / R1 | KiCad `C_0402_1005Metric` / `R_0402_1005Metric` | exact |
| **P3 DF40C-24DP-0.4V(51) plug** | **none locally** | A / D hold only the DS receptacles (Hirose DF40C(2.0)-24DS, coloured; the SamacSys DF40C-24DS(51)); KiCad 10's footprint `Hirose_DF40C-24DP-0.4V_2x12-1MP_P0.4mm` names `Connector_Hirose_DF40.3dshapes/...24DP...step`, but that 3dshapes folder is not installed here. Options: Hirose's DP plug STEP (a download: the user's OK; Hirose's no-modification terms as A's J3), or no model |
| TH holes, H3-H5 | none | as A-D |

## 6. What does not fit B / C's method, and risks

- **No added designators**: the board prints its own (B's 4b question does not arise); one string trap (C6 reads "C8").
- **The sensor side has no silk and only one window** (smaller than C's U3 window); the die covers what lies beneath.
- **The trimmed rings are the bulk of step 8** (64 of 71 items): B / C had none; D's ring-flat tools exist (`dia_layers`,
  pad zones `PZF_` / `PZB_`, zone-to-zone rules, relief keep-outs that spare trimmed rings). D drew per-via rules at the
  photo gap (RF04-RF41); the user's later standing rules (one rule per layer and object type; copper by rules, not hand
  cuts) point to **one pad-zone rule per face** here. Risks: via-via pairs need both pads flatted (KiCad fills zones by
  priority; D used RF03 / RB04 zone-to-zone at 3.94); the fitted via teardrops (3 x 9) anchor on the smaller pad (D's
  known compromise): re-check zonecheck on the ~56 via layers; `min_via_dia` / `min_annular` drop to ~10 / ~2.
- **F.Cu is read through the mask**: the F flats' rule rests on hue / highlight readings (+-0.7); B.Cu's 4.4 is the
  reliable number. If the F fit stays within noise of B's, one value for both faces.
- **P3 has no model**; P3's land corners: a land-type change (roundrect) is cleaner than tight local rules.
- **Board clearance 0.1 mm meets U3's 3.82 land gaps**: a land-type rule or narrower lands (section 7).
- Expected new DRC items from step 7: ~22 solder-mask bridges in the bond window (MW1), text_height / thickness for 15
  texts (KiCad's 0.8 mm default) -> `min_text_height` / `min_text_thick` at the drawn smallest (as A / C / D).

## 7. Proposals for the G4 method (S304_full_27; lean, as the user's G3 1b)

**S4a, step 7 (silk and mask)** -- one drafter (both faces: F window + hole openings; B land classes; B.SilkS labels and
board text; B.Fab marks), one reviewer, fixers ~5 findings each only if needed: **~2-3 agents**.
- Mask: per land type, centred (fab shift measured, not drawn: B (+0.50, +0.65)); expansions from the table in section 2
  (P36 / P39 ~2.2-2.5, arrays ~2.0, P3 ~1.6, TH ~2.3, H3-H5 0 (mask-defined), U3 0 in its window); `via_tent: both`;
  `mask_min_web: 0`; the bond window as a mask graphic; nothing at the board edge.
- Silk: the 12 printed designators at one class (D's bottom `[21.75, W] / 5.4`, w per text to the printed length,
  mirrored; U1 / U2 rot 90), "PCB5103" / "REV1" and "QVGA" as `graphics/silk_bottom.yaml` texts, U3 / TH1 / TH2 / H3-H5
  hidden; the fab marks on B.Fab; `maskcheck:` classes for the blue mask.

**S4b, step 8 (DRC 0 / 0, 3D)** -- 8a by the orchestrator (rules, MW1, exclusions ZB06-ZB08, the U3 rule), then in
parallel a **lands + ring-flats drafter** and a **3D-model drafter**, one reviewer each (or one for both), fixers as
needed: **~4-6 agents**. Board total for G4 **~6-9 agents**.
- Lands first (as A / D): P3 / arrays / 0402 corners and ends re-measured on B.Cu free edges against the etch baseline;
  the 6 pad-track and most pad-via items should clear (photo gaps 4.2-6.6).
- Ring flats as D, by one rule per face (~0.11 mm), each via layer's `dia_layers` = 2 x (d_min - c); inner pads of V035
  / V037 (In2) and V047 / V049 (In1) smaller (supposed layers).
- Rules from the drawn minimums: clearance 0.1 mm (netclass too), edge ~7.8 (the pour corners), hole_to_hole ~12,
  hole_clearance from a test build, `min_via_dia` / `min_annular` after the flats, silk text at the drawn smallest.

**Decisions for the user** (with these crops):
1. **The trimmed rings**: (a) **ring flats as D, one pad-zone rule per face (~0.11 mm, the photo's fit)** -- recommended;
   (b) D's per-via rules at each photo gap; (c) keep the round rings with a documented via-only rule or 64 exclusions.
2. **The board clearance vs U3's lands (3.82)**: (a) **0.1 mm on the board + a U3-only rule 3.8** (the original's own land
   gaps) -- recommended; (b) U3's lands 5.50 wide (-0.13, below the photo noise); (c) keep 3.8 everywhere.
3. **Fab marks** "XY-M4" / triangle / dot, "94V-0" + UL, "2432" on **B.Fab, not printed (as D)**; "QVGA" and "PCB5103 /
   REV1" printed as the designer's silk.
4. **Under the die**: (a) **only the visible bond-land window (the die on mask)** -- recommended; (b) a die window like
   B / C (unseen, a guess).
5. **P3's 3D model**: (a) download Hirose's DF40C-24DP plug STEP (the user's OK; Hirose's terms) and colour it as A's J3;
   (b) no model for P3.

## Crops (`work/sensors/views/g4m/`)

| File | Caption |
|---|---|
| `S304_full_27_mask_overview.png` | F.Mask and B.Mask side by side (grid 100): F no silk, one bond-land window (yellow), all vias tented, mask to the edges; B per-land openings and the silk |
| `S304_full_27_bond_window.png` | the measured bond-land window (yellow) over the 23 drawn lands (cyan), the die still on below it |
| `S304_full_27_silk_inventory.png` | every printed text boxed: designators (green), board text (yellow), fab marks (magenta), with ink heights |
| `S304_full_27_fabmarks_B.png` | the fab marks close up: "XY-M4" + dot + triangle, "94V-0" + UL block, "2432" (mirrored; silk clipped round the grid vias) |
| `S304_full_27_ringflats_fan.png` | the die fan-out via field on B.Cu and F.Cu: drawn round rings (cyan), the photo ring edge per 5 deg (yellow), DRC items (red) |
| `S304_full_27_ringflats_P3.png` | B.Cu round P3: trimmed rings V023-V059, P3's land corners, DRC items with their drawn gaps |
