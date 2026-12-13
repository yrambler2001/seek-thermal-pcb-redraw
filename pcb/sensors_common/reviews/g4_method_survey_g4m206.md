# G4 method survey g4m206: S206_full and S206_half (steps 7-8: silk and mask, DRC to zero, 3D models), 2026-12-03

Agent g4m206 (Opus), report only: no board file changed, nothing drawn, nothing committed, no git command that
changes anything. Brief: `S_g4m_common.md` (scratchpad). Builds read: the frozen `--work s3c` of both boards (S206_half's
U4.2 spot and the `f3c206h4` folder left alone). Scripts `work/sensors/g4m/g4m206/` (viaopen.py, spokeprof.py,
viacolor.py, refcolor.py, landopen.py, holereg.py, maskedge.py, silkblobs.py, inkbox.py, readtext.py, lineprof.py,
drcprobe.py, montage.py + the crop specs `c_*.yaml`). The DRC probes ran kicad-cli on a COPY of each s3c build in
`work/sensors/g4m/g4m206/drc/` with the board minimums raised (no refill), so every pair below the raised value is
listed with its actual value. Crops `work/sensors/views/g4m/S206_*.png` (list at the end). Units mil, board frame.

Facts that hold on both boards:
- **The mask photos need no registration work.** F.Mask is the F.Cu photo itself (3_Top_No_Shutter). B.Mask and
  B.Mask@Parts sit on B.Cu within 0.1 mil: via drill holes on each photo (radial edge fits, `holereg.py`) B.Mask - B.Cu
  (-0.01, -0.09) sd (0.15, 0.16) on 60 vias (S206_full) and (-0.04, -0.03) sd (0.14, 0.14) on 46 (S206_half);
  B.Mask@Parts (+0.01, -0.02) / (-0.04, 0.00). The existing `canvas` / `canvas_B` fields do; **no per-photo field (B's
  `rgmb`) is needed.**
- **Vias read tented** on both faces of both boards, except the vias that lie inside a bare-gold window on the sensor
  side (they open with the window). Evidence (crops `S206_full_vias.png`, `S206_half_vias.png`): the ring shows a gold
  disc that fades over ~4-7 mil into the masked spokes / pour with no sharp mask edge (a real mask edge on the same
  photos changes colour within 0.5 mil); the ring is never as bright as the open gold on the same photo (via rings
  v 200-245 / s 65-133; the open TH1 / TH2 rings and H1-H3 annuli v 247-255 / s 3-62); board C's VW014, tented by the
  user's choice, looks the same. A first automatic sharpness test (`viaopen.py`) was too noisy to count with (the
  masked-copper hue differs per photo); the call is visual + the brightness test. The user should confirm on the crop.
- **The silk is clipped ~1-2 mil round every via ring** on both boards (the fab's CAM, as C's same fab "JK1"): not
  drawn (as C; KiCad's "subtract mask from silk" does not clip at tented vias: a zoom-level difference).
- **The fab marks are on the component side** (B), not on the sensor side as on B / C: they would go to **B.Fab**.
- **The sensor sides carry no silk at all** (`silkblobs.py`: only the gold windows and edge noise).

---

## S206_full (the board prints "PCB2433 REV3")

### 1. Mask photos
- F.Mask = F.Cu (one photo): the copper and the openings agree by construction. B.Mask / B.Mask@Parts on B.Cu within
  0.1 (above). F.Mask@Shutter is on `canvas` (the shutter photo; not needed for step 7).
- **Fab mask shift, B** (land opening centre - drawn land centre, `landopen.py` first pass, 71 / 84 land pairs):
  **(-0.6, -0.1)**, IQR x -1.25..+0.03; by type 0402 x -1.1 (a manual profile on C5.1: opening 102.5-127.4 for the land
  106.7-125.7: -1.25), P3 -0.75, J1 -0.8, R3 -0.5, U2 +0.1. The spread hints at a small scale / tilt of the mask film
  (left -1.2, right -0.75); a constant is enough at 1x. **F: not measurable** (no isolated land opening on F except
  TH1 / TH2, whose openings coincide with the ring): take (0, 0).
- **Silk shift**: nothing printed is centred on a part (the bar beside P3, the board text): **taken as printed** (as
  C's top / A's bottom).
- Mask at the board edge (`maskedge.py` on the unmasked photos, 5-6 profiles per side): the mask runs out to the
  laminate edge (medians F +0.4 / -0.9 / -1.1 / -2.3, B -0.1 / -0.4 / -1.6 / -0.5 L / R / T / B; the top / bottom
  middles follow their filed steps). **Exception: the F gold window runs through the 22-mil pull-back to the board
  edge** at the top (x ~270-560), right (y ~455-640) and bottom (x ~430-700): bare laminate band, no mask (crop
  `S206_full_die.png`).

### 2. Mask openings
- **Sensor side (F)**: one large bare-gold **window** (cream) over the GND pour: from the top edge (x ~270-560) down
  round H2's oval, the die with its gold surround and the **bond-land cavity** (bare laminate, keep-out ZF02, the 18
  bond lands bare inside it), out to the right and bottom edges in the lower right (round H3) (crop
  `S206_full_overview.png`). Its left edge along the fan is a straight line **x ~270.5** (fan traces masked left of it,
  bare right of it; crop `S206_full_die.png`). H1-H3 and **7 vias** (V001, V032, V039, V047, V053, V059, V060) lie in
  it. **TH1 / TH2**: own ring openings, bright ring d ~60.5 = the pad (expansion ~0; the dark clearance d ~77 masked).
  Everything else on F is masked (copper olive, laminate teal). One mask graphic (a ~30-40 point polygon reaching the
  outline) + the TH pads' own openings.
- **Component side (B)**: one opening per land (crop `S206_full_open.png`); first-pass expansions (`landopen.py`,
  median per side; p10-p90): `SMD0402_19x19_P1.0mm` (C1-C7, C9, C3, R5) **2.9** (1.0-4.1, 65 sides),
  `RARRAY4_0804_END_L17.9` (R2, R3) **2.4** (1.4-3.9, 62), `DF40C_24DP_P0.4` (P3) **1.6-2.0** (y; a manual profile
  1.7 / 2.25; 106 sides), `FPC12_P0.5_TABS` (J1, unfitted) **1.9** (53), `X2SON4_DQN_W10.3` (U2, diamond EP + 4
  lands) **~0-1** (-1.1..1.4), H1 / H2 / H3 **0** (the pad IS the gold annulus = the opening: mask-defined, as step 2
  drew them), TH1 / TH2 **~0-1** (opening = ring). The double rims round the lands (laminate band + bright mask rim)
  make the automatic reading +-1 per side: the step-7 drafter re-measures each type (as smtb / smbb on B).
- **R2's +2V8 comb**: the left column's 4 lands and their necks open as ONE strip (the opening follows the comb); the
  right column one opening per land. J1's contacts: the vias V015 / V022 / V029 / V036 sit on the contact ends at the
  opening's end.
- **Vias**: 60; F: 53 tented, 7 open in the window; B: all 60 tented (above). `via_tent: both` + the window graphic.
- Mask web / bridges: no B window joins two nets (every land its own opening); the F window joins the 18 bond lands
  (several nets) and the GND pour: KiCad will report solder_mask_bridge items there -> `mask_windows_allow_bridges`
  as B / C.
- Odd / damage: a bluish smear round H2 on B (x 270-370, y 80-140) and scratches: residue, not design.

### 3. Silkscreen (component side only; crop `S206_full_silk.png`)
- **Board text "PCB2433" / "REV3"** (two lines, rot 90, x ~182-273, y ~222-452): cap ink ~42 tall, stroke ~7.5-8
  (`inkbox.py`); KiCad can draw it (h ~33.7, thick ~7.8: 23 % of h, under the 25 % cap). **Both B photos read
  PCB2433, not PCB2435** (SENSORS.md table, this board's README title): the two last digits are identical 3s.
- **A designer's bar** x 707.2-714.6, y 164.2-468.2 (ink 7.4 wide, round ends) right of P3's right row, ~the length of
  the mating receptacle (A's J3, 7.4 mm): print it (a line w ~6.9).
- **Fab marks** (x ~356-435, y ~367-605): the UL logo (backwards R + U), "JK1", a filled triangle, "94V-0", date code
  "0820" (as C's fab line "JK1 / 94V-0 / date"): -> B.Fab, not printed (B / C's 5a / 6a), if the user agrees.
- A ~6 x 10 white mark at (569, 63) left of V003 / U2.1: U2's pin-1 mark or residue (the drafter decides).
- **No designators are printed.** The sister S304_full prints its own (SENSORS.md: "printed"), this one does not: the
  user's choice for B was 4b (ADDED). Parts that would need labels: P3, U2, R2, R3, R5, C1-C7, C3, C9, J1 (B side, 15)
  and U3 (F: on the gold window, not printable: hide). TH1 / TH2 / H1-H3 hidden as on B / C.

### 4. Step-8 research
- **s3c DRC**: 0 errors, **4 via_dangling** (warnings), 0 unconnected, at the drafters' rules (clearance 5.0;
  KiCad defaults edge 7.9, hole-to-hole 9.8, hole clearance 5.0).
  - V023 MISO (564.9, 326.2): joined on B.Cu only (TB028; its ring touches P3.14's inner end, same net); V044 U3_4
    (400.8, 437.5): In2 only (TK006); V054 FLAG+ (164.7, 539.2): In2 only (TK009); V056 FLAG+ (400.5, 559.2): In1 only
    (TJ002; F hole plugged). All four are real vias (X-ray barrels, the user's numbers) with no copper on one or both
    faces. **Proposal: 4 documented exclusions** (as B's EXB04 VCW025 / C's EXC03 VCW023). Crop `S206_full_drc.png`.
- **Drawn minima** (probe on a copy: clearance raised to 6.7, edge 39, hole-to-hole 39, hole clearance 11.8):
  clearance **5.05** (F fan: CAM_FRAME vs CAM_DATA0's teardrop; then R2.5 no-net vs a B trace 5.07, the 18 bond lands
  5.19 apart; 132 pairs under 6.7); edge **21.47** (the pours' corner arcs, R 56.6 inside the outline's R 80; the sides
  21.9-24.6; R2's +2V8 lands 23.15); hole-to-hole **13.91** (V005 / V002), next 16.29; hole clearance **5.62** (the
  supposed In2 CAM_VCC2 track past V024's drill), next 8.12; annular: vias 4.55 / 5.35, TH 9.9, H3 11.9, H1 28.
- The original's own minimum on the photo (ws1): the smallest track gap 6.2 (trace - ring), the fan's ends 5.7 from
  the next bond land, bond lands ~5.2 apart: the drawing's 5.05-5.2 is the original's class (no copper moves for
  any clearance <= 5.0).
- Proposals: clearance **0.1 mm (3.94)** as B / C / D (one value for every board; nothing moves) or the board's own 5.0;
  `edge_clearance` **21.4** (the drawn pours, = the original's pull-back); `hole_to_hole` **13.5** (B / C's value; 13.91
  drawn); `hole_clearance` **7.5** (B / C's value) with the ONE supposed In2 track (CAM_VCC2 by V024, 5.62) moved, or a
  rule at 5.5; silk text minimums at the printed / added class.
- Teardrops: 13 per-pad `teardrop: false` (U3's bond lands 1, 2, 4, 7-16 in `teardrops/main.yaml`) -> the land type
  `SENSOR_18P_P0.229_S206F` (this board's own) gets `teardrops: false`; the 14 per-pad 0402 classes (the cap links)
  stay per pad.
- TH1 / TH2 have no inner pad (the inner FLAG tracks join the barrel): an inner-pad variant as C's `TH_PTH_41_61_IN2`
  where a FLAG track leaves (SENSORS.md "G3 S3a / S3b results"); no DRC item now.
- No isolated islands, no track stubs, no annular / via-size items (the via minimums are set: 15.0 / 5.9).

### 5. 3D models
| Part | Model (proposal) | Source / note |
|---|---|---|
| U3 die (18 fingers at 0.2292 mm = B's pitch) | the user's `Sensor_COB_4.5x3.8mm_WireBond_18_P0.233mm` as on B | B's own question ("1: b (later)"): the user makes the B variant (wires at 0.2292 mm, stitches 0.556 mm out); this die is the same, so the same variant serves both. Die on the photo ~3.86 x 4.6 mm (dark outline incl. frame), model 3.80 x 4.50 |
| TH1 / TH2 shutter | the user's `Shutter_PaddleCoil_10.0x4.9x5.5mm_P8.00mm` as on B / C | holes 8.047 mm apart (B 8.045, pins 8.06); F.Mask@Shutter shows the paddle's aperture over the die (~(430, 330)): check the paddle / die overlap in the 3D view |
| P3 DF40C-24DP-0.4V(51) plug | **none local** | A / D hold only the DS receptacles (`Hirose_DF40C(2.0)-24DS-0.4V`); KiCad 10 ships no DF40: a download of Hirose's DP STEP needs the user's OK (Hirose's terms as A's) - shared question for all five |
| U2 LP5907 X2SON-4 | KiCad `OnSemi_XDFN4-1EP_1.0x1.0mm` | closest, as B / C |
| R2 / R3 4 x 0402-class arrays | KiCad `R_Array_Convex_4x0402` scaled (as A / B / C) | closest |
| C1-C7, C3, C9 / R5 | KiCad `C_0402` / `R_0402` | exact |
| J1 (unfitted FPC), H1-H3 | none | not fitted / holes |

### 6. Does not fit B / C, risks
- The F window opens to the board edge on three sides (B / C's windows were inside the board): the mask graphic must
  reach (or cross) the outline there, while elsewhere the mask runs to the edge.
- Fab marks on B (-> B.Fab), the board text on B.
- No designators printed although the sister S304_full prints them: the 4b question again.
- Board mark PCB2433 vs the docs' PCB2435.
- Risk: the tented reading of the vias (visual); the first-pass expansions +-1 (double rims).

---

## S206_half (the board prints "PCB1830 REV2")

### 1. Mask photos
- Registration as above: B.Mask / B.Mask@Parts on B.Cu within 0.1; F.Mask = F.Cu. No per-photo field.
- **Fab mask shift, B** (first pass, 64 / 70 land pairs): **(-0.25, -0.25)**, IQR x -0.52..+0.12, y -0.59..+0.12; by
  type 0402 (-0.25, -0.31), P3 (-0.38, -0.25), USON8 (+0.06, -0.38), SC70-5 (-0.25, 0.0). F: (0, 0) (as S206_full).
- **Silk shift**: nothing centred (the U3 dot, designators): taken as printed.
- **Mask at the board edge: it stops ~1.5-5 short of the outline on every side, both faces** (medians F -1.4 / -3.1 /
  -5.1 / -3.3, B -2.1 / -2.4 / -2.1 / -4.9 L / R / T / B; a light band at the edge; the left tab remnant +8). SENSORS.md's
  lesson saw it on the component side; it is on both. Proposal: **not drawn** (B / C's 7a), a fab note in step 9.
- Damage: H1 (F burnt, B scorched x ~60-230, y ~15-150) and H2 (B scorched x ~530-720, y ~520-650), residue at the top
  edge on F (x ~150-250): not drawn.

### 2. Mask openings
- **Sensor side (F)** (crop `S206_half_F.png`), four kinds of area:
  - **bare-gold windows** (cream) over the ring pour: the top band (from the copper edge y ~16 down to ~195 at the left,
    round H1), the top-right group, the right band and the lower right round H2; the mask covers the pour pull-back
    band (3-15 at the top);
  - **the olive DIE WINDOW** = bare laminate with no copper and **no mask** (keep-out ZF03, the C-shape round the
    supposed die-attach pad; h ~37, s ~105, v ~115 on the photo), holding **teal mask islands** round V005, V009,
    V018 / V029, V024 / V027, V037 and the box round V006 / V008 (holes in the opening); its left edge along the fan is
    x ~277.5 (the bond lands and lands 13 / 15's extensions bare);
  - masked copper (light green: the left pour) and masked laminate (teal: the fan, the lower middle);
  - TH1 / TH2: own ring openings (pad 61), in the masked left pour.
  **5 vias** open in the gold windows (V001, V002, V004, V010, V038); 44 tented (in the islands or under mask).
- **Component side (B)** (crop `S206_half_B.png`): **three windows** (bare laminate visible between the lands): **R2**
  (both columns), **R3** (all 8 lands; S206_full's R3 has one opening per land), **U2** (the EP + its 4 lands); the
  rest one opening per land, first pass: `SMD0402_19x19_P1.0mm` **2.9** (1.7-3.6, 103 sides), `DF40C_24DP_P0.4`
  **1.6-2.0** (103), `USON8_4x3_P0.8` (U3 flash) **2.1** (1.4-3.4, 28), `SC70-5_S` (U4) **2.6** (2.1-3.5, 17),
  `TP_D17.3` (TP1) **~0.5**, TH1 / TH2 ~0-1 (ring), the arrays and U2 **0** (in their windows, as B / C's rule),
  H1 (burnt, 58.9 / 64.1) and H2 (NPTH): the scorch hides their B openings (F: in the gold band).
- **Under the potting** (X1, C11, R1 dnp, vias V002 / V006 / V008): no photo of ours. Visible: a masked laminate band
  4-5 wide inside the pour's circular edge (r 119.2), then the dome. The user's screenshot of another unit (3.85
  mil/px) shows X1's 4 lands and C11 as separate light spots in a dark circle: **land openings as the land types** is
  the faithful minimum; whether the whole circle is a mask window (the sister S304_half's dome area is an open window
  per g4m304, 3 open vias) is not decidable here: a question.
- **Vias**: 49; F 44 tented + 5 open in windows; B all tented (3 under the potting unseen).
- Bridges: the F die window and the gold windows join many nets' lands / traces; the B windows R2 / R3 / U2 join nets:
  `mask_windows_allow_bridges` as B / C.

### 3. Silkscreen (component side only; crop `S206_half_silk.png`)
- **Designators printed** (the README's list, confirmed by the ink inventory): P3, U2, U3 (with a pin-1 dot), U4,
  TP1, R1-R3, R5-R7, C1-C10, C13 = **22**, mostly rot 90 (read from below), ink ~19-21 tall, stroke ~5.2-5.6 -> KiCad h
  ~15.5 / thick ~3.9 (KiCad's 25 % cap; the printed stroke is bolder, as A / C). **Not printed**: X1, C11 (under the
  potting), U5 (the die, F), TH1 / TH2, H1 / H2.
- **Board text "PCB1830" / "REV2"** (rot 90, x ~208-303, y ~205-426): ink ~45 tall, stroke ~5.6 (to re-measure);
  **"206"** (x ~515-579, y ~468-608): ink ~63 tall, stroke ~10 (designer's text: the sensor type).
- **Fab marks** (x ~178-250, y ~8-194, half under the H1 scorch): "94V-0", date code "1220", "JK1", a triangle (a UL
  logo may sit under the scorch): -> B.Fab (as on S206_full).
- No outlines; a dot at U3 (pin 1); possibly other pin marks (the drafter checks each part).

### 4. Step-8 research
- **s3c DRC**: **1 annular_width** (H1 2.60 vs 4: the user's 2a, as measured), **2 track_dangling** (TF014 / TF015,
  lands 13 / 15's GND extensions), **1 unconnected excluded** (EX01 U5.15, the user's 6a). Crop `S206_half_drc.png`.
- **Drawn minima** (probe): clearance **4.92** (F fan CAM_FRAME vs ARESET_N's teardrop; 4.93-4.98 track pairs; 123
  pairs under 6.7); edge **14.39** (the pours' corner arcs R 63 / 65 vs the outline's R 78.5; R2's +2V8 lands 19.28);
  hole-to-hole **17.83** (V024 / V027); hole clearance **6.55** / 6.80 / 7.25 (supposed In2 tracks: FLAG+ past V006
  twice, CAM_DATA0 past V032), next 7.95; vias' annular 5.0, TH 9.5. The original (ws2): F trace-trace 5.1, B 5.4.
- Proposals: clearance **0.1 mm** (as S206_full / B / C / D) or the board's 4.9; `edge_clearance` **14.3**;
  `hole_to_hole` **13.5** (shared) or 17.5; `hole_clearance` **7.5** with the 3 supposed In2 tracks moved (inner =
  supposed: nothing faithful lost) or a rule 6.5; **H1's ring**: a narrow custom rule (min annular 2.5 for H1 only, as
  C's `via_VE012_VE013_ring`) or one exclusion; **lands 13 / 15**: (a) the board's own die type
  `SENSOR_18P_P0.233_S206H` draws pads 13 / 15 at their photo length (to x ~310: they are bond area, two wires each;
  the stubs and both track_dangling go, EX01 stays) or (b) two exclusions (as B's N8 stubs EXB01 / EXB02).
- Teardrops: 13 per-pad `teardrop: false` (U5.1, 2, 4, 7-16) -> `teardrops: false` in `SENSOR_18P_P0.233_S206H`
  (this board's own type).
- TH1 / TH2 inner pad (In2 FLAG tracks): as S206_full.

### 5. 3D models
| Part | Model (proposal) | Note |
|---|---|---|
| U5 die (18 fingers at 0.2327 mm) | the user's `Sensor_COB_4.5x3.8mm_WireBond_18_P0.233mm` **as is** | the model's pitch IS this die's (the type note says so); die ~3.86 x 4.41 mm on the photo vs 3.80 x 4.50: placed on the die outline, stitches on the lands |
| TH1 / TH2 shutter | the user's shutter as B / C | holes 8.041 mm apart; the paddle's aperture over the die on F.Mask@Shutter (~(425, 320)) |
| P3 | none local (as S206_full) | the shared question |
| U2 LP5907 (X2SON-4 EP) | KiCad `OnSemi_XDFN4-1EP_1.0x1.0mm` | as B / C |
| U3 MX25L3233F (8-USON 4 x 3, P0.8) | KiCad `WSON-8_4x4mm_P0.8mm` scaled y 0.75 | closest (B's U6 precedent); Macronix's own model needs a download |
| U4 SC70-5 ("AG") | KiCad `SOT-353_SC-70-5` | exact package |
| X1 oscillator 2.5 x 2.0, 4 pads | KiCad `Oscillator_SMD_SeikoEpson_SG210-4Pin_2.5x2.0mm` | closest; under the potting (the dome itself: no model, a B.Fab note) |
| R2 / R3 arrays | KiCad `R_Array_Convex_4x0402` scaled | as S206_full |
| 0402 C / R (C11 fitted, R1 dnp: none) | KiCad exact | |
| TP1, H1, H2 | none | |

### 6. Does not fit B / C, risks
- **The F die window has mask islands inside it** (8 vias in teal islands): a mask graphic polygon has no holes in
  KiCad's `gr_poly`, so the window must be split / keyholed round the islands (or `graphics.yaml` learns `holes`, as
  zones have). Tool point.
- **maskcheck cannot call the olive bare laminate "open"** (h ~37, s ~105, v ~115: neither its white nor its laminate
  class): OPEN+ false alarms over the whole window unless frame.yaml `maskcheck` gets a dark-laminate class (a tool
  change: e.g. v <= 140 and h <= 45) or the reviewers judge the window by view.py.
- The potting window question; the scorched H1 / H2 (openings unseen on B).
- The mask's 1.5-5 pull-back from every edge (B / C saw it only at the board ends).

---

## The 206 pair compared (not sisters: different designs, the same die family)
| Construct | S206_full | S206_half |
|---|---|---|
| F gold windows | one big window, reaching the edge on 3 sides | bands over the ring pour, mask in the pull-back |
| Die / bond lands | in the big window; the cavity is bare laminate | in the olive window (no copper, no mask), islands round vias |
| F window edge along the fan | x 270.5 | x 277.5 |
| Vias open on F | 7 (in the window) | 5 (in the gold bands) |
| B arrays | one opening per land | one window per array; U2 a window too |
| 0402 / P3 expansion | 2.9 / ~1.6-2.0 | 2.9 / ~1.6-2.0 (the same) |
| Fab mask shift B | (-0.6, -0.1) | (-0.25, -0.25) |
| Mask to the edge | to the edge | 1.5-5 short |
| Designators | none printed | 22 printed |
| Board text | PCB2433 REV3 (~42 ink, stroke ~7.8) | PCB1830 REV2 (~45), "206" (~63) |
| Fab marks (B) | UL, JK1, triangle, 94V-0, 0820 | 94V-0, 1220, JK1, triangle |
| DRC now | 4 via_dangling | H1 ring, 2 stubs (+EX01) |
| Drawn min clearance / edge / h2h / hole clr | 5.05 / 21.47 / 13.91 / 5.62 | 4.92 / 14.39 / 17.83 / 6.55 |
| Die model | B's pending variant (0.2292) | the user's P0.233 as is |

Shared land types: 0402 and P3 read the same on both 206 boards, but g4m304 reads them differently on the 304 boards
(e.g. S304_half 0402 1.7, P3 1.0; S304_full P3 2.6): **one `mask:` value per shared type does not fit all five**; the
type keeps a default and each board sets its own per part (`parts/*.yaml mask`, D's mechanism).

---

## 7. Proposals for the G4 method (the 206 pair; lean, as the user chose for G3)

**Before S4a (orchestrator, no agent):** write `fab_shift` (B.Mask mask (-0.6, -0.1) / (-0.25, -0.25), silk as
printed; F none), `maskcheck` classes per photo (B: smax ~60, the laminate rule hlam ~90 so masked laminate h 78-83
with S 110-210 is not called white; S206_half F needs the dark-laminate class or none), `via_tent: both`, the
decisions below. No registration agent (the mask photos already sit within 0.1).

**S4a (step 7), per board:**
- S206_full: **1 drafter** (both mask sides + silk + B.Fab): the F window (one polygon to the outline) + TH openings,
  the B expansions per land type (part-level `mask` where the shared type differs), R2's comb strip opening, the
  board text, the bar, the fab marks on B.Fab, and the designators if 4b. 1 reviewer.
- S206_half: **2 drafters** (mask both sides; silk + B.Fab: 22 designators, two texts, the fab marks) - its F window
  with islands and 3 B windows make one drafter heavy; 1 reviewer (or 2 if the user prefers one per drafter).
- Fixers ~5 findings each (expect 1-2 for the pair), one re-review.
- Shared land types (0402, P3, arrays, X2SON4, USON8, SC70, XO): the drafters write board-level part `mask` values;
  the shared files' defaults set once by the orchestrator after all five drafts (no two agents edit one shared file).

**S4b (step 8):**
- 8a (orchestrator): the rules (clearance, edge, hole-to-hole, hole clearance, silk text, `mask_windows_allow_bridges`),
  the exclusions (S206_full V023 / V044 / V054 / V056; S206_half EX01 kept, H1's ring rule), tested on copies.
- 1 drafter per board (small): the die types' `teardrops: false`, lands 13 / 15 (if (a)), the TH inner pads, the
  supposed In2 tracks moved for hole clearance 7.5 (1 on S206_full, 3 on S206_half).
- **3D models: one drafter for all five boards** (the models are shared: the user's sensor / shutter, P3, LP5907,
  arrays, 0402s; the per-board placement of the die and shutter), one reviewer.
- 1 reviewer per board for 8b, fixers as needed. DRC 0 / 0 with the decided exclusions; the user's review in KiCad.
- Rough count for the 206 pair: S4a ~7-8 (3 drafters, 2-3 reviewers, 1-2 fixers, 1 re-review), S4b ~5 (2 drafters,
  2 reviewers, 1 fixer) + their share of the 3D drafter / reviewer: **~13-15 Opus agents**.

**Decisions for the user (with the crops):**
1. **Vias tented on both faces** (`via_tent: both`, as A-D), the vias inside the F gold windows open with them
   (S206_full 7, S206_half 5) - or the rings are open (the crops `S206_*_vias.png`).
2. **Designators**: S206_full prints none -> (a) ADDED as B's 4b (KiCad class ~h 12.5 / thick 3.0 on the free mask), or
   (b) hidden as printed; S206_half prints 22 -> as printed, X1 / C11 / U5 hidden (or added).
3. **Fab marks** (UL, JK1, triangle, 94V-0, date codes 0820 / 1220) on **B.Fab**, not printed (as B / C 5a / 6a); the
   designer's texts ("PCB2433 REV3", "PCB1830 REV2", "206") and S206_full's bar printed.
4. **Mask at the edge**: S206_half's 1.5-5 bare strip not drawn (B / C 7a); S206_full's F window drawn to the outline.
5. **S206_half's potting circle**: land openings only (faithful minimum) vs the whole circle as a mask window (as the
   sister S304_half reads).
6. **Clearance**: 0.1 mm on all boards (B / C / D) vs each board's drawn minimum (5.0 / 4.9); edge 21.4 / 14.3;
   hole-to-hole 13.5; hole clearance 7.5 with 4 supposed inner tracks moved (vs rules 5.5 / 6.5).
7. **Exclusions**: S206_full's 4 dangling vias; S206_half lands 13 / 15 as land shapes (a) or 2 exclusions (b); H1's
   2.6 ring by a narrow rule.
8. **P3's 3D model**: download Hirose's DF40C-24DP-0.4V(51) STEP (the user's OK; the same terms as A's DS) or no model.
9. Fix the board mark in the docs: **PCB2433** (S206_full).

## Crops (`work/sensors/views/g4m/`)
| File | Caption |
|---|---|
| `S206_full_overview.png` | both mask photos side by side: the big F gold window (to the edge on 3 sides), the B openings, the B silk |
| `S206_full_die.png` | the die / bond-land window, the window edge x 270.5 across the fan (zoom), the window through the top pull-back to the edge, TH1's ring opening |
| `S206_full_vias.png` | the tented-via evidence: F / B relief vias fading into the mask, B V028, an F via in the window, H3's open annulus, board C's tented VW014 |
| `S206_full_silk.png` | "PCB2433 REV3" (mirrored to read), the fab marks UL / JK1 / triangle / 94V-0 / 0820, the bar beside P3, U2's possible pin-1 mark |
| `S206_full_open.png` | B land openings: cap column (shift x), R3, R2's comb strip, P3, U2, J1 with its vias |
| `S206_full_drc.png` | the 4 dangling vias (V023 / V044 / V054 / V056) with every layer's copper, the minimum clearance spot (5.05), the closest drills (13.91) |
| `S206_half_overview.png` | both mask photos side by side: gold bands, the olive die window with islands; B windows, designators, texts, the potting, the scorch |
| `S206_half_F.png` | the olive window with its mask islands, the window edge x 277.5 and lands 13 / 15, the top edge (mask short of the outline), TH2's opening |
| `S206_half_vias.png` | F / B relief vias (tented), the vias round U4, a via open in the gold band, TH2's open ring, silk clipped round vias in "PCB1830 REV2" |
| `S206_half_silk.png` | the cap column's designators, TP1 / R6 / R7 / U4, "206", the fab marks 94V-0 / 1220 / JK1 / triangle, the potting dome, the U2 group |
| `S206_half_B.png` | B windows R3 / R2 / U2, U4's and C13's openings, P3 |
| `S206_half_drc.png` | H1 (F / B: the 2.6 ring, the scorch), lands 13 / 15 stubs, the minimum clearance (4.92), the In2 track by V006's drill (6.55), the edge minimum at a pour corner (14.4) |
