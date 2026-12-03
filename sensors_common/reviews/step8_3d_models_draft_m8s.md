# Sensor boards step 8: 3D models, drafter m8s (2026-12-03)

Every fitted part on the five sensor boards now has a 3D model, following the user's rule: KiCad's exact model where its
library has the package; else the manufacturer's model (Hirose's own P3 STEP, the user's G4 answer 7b; A's Taiyo Yuden
file for the filter arrays); else KiCad's closest model scaled to the datasheet. The die (U3 / U5) and the shutter (on
TH1) are the user's own models, placed so that the stitches sit on the bond lands, land 1 by land 1.

No model, as on A-D: the test points, the holes, TH2 (the shutter sits on TH1), S206_full's unfitted J1 FPC lands and
the potting dome. Parts under the potting (X1, C11; R1 is not fitted) have their fitted models.

## Files

- **Land types**: a `model:` line in 19 shared files (`sensors_common/footprints/`) and in S206_half's own
  `RARRAY4_0804_END_L18.3` (20 in total).
- **Parts**: a part-own `model:` on 17 part lines.
  - TH1 on all five boards (the shutter).
  - 11 resistors on the 0402 capacitor land type: S206_full R5; S206_half R1, R5, R6, R7; S304_full R1, R5; S304_half
    R1, R5, R6, R7. R1 on both half boards is not fitted: KiCad's DNP flag keeps it out of the renders, as C's C18.
  - S304_full_27 R2: its land type carries the filter-array model, so R2 has its own resistor-array model.
- Every entry is noted `STEP 8 m8s (2026-12-03)` with the datasheet size, the reason for the transform and the check.
  Each edit added one line or one field; the CRLF files are still all CRLF.
- **`sensors_common/models/`**: four unchanged copies (sha256 identical to their sources), each with a row in
  `INDEX.md`:
  - the user's 18-wire die (from B);
  - the user's 23-wire die (from C);
  - the user's shutter (from C);
  - A's Taiyo Yuden BK20104M121-T.

  The Hirose row is now marked used. `INDEX.md` also gained the list of KiCad library models used and the list of
  manufacturer models not available.
- Nothing was downloaded and no terms were accepted.

## How it was checked

1. **Probe first.** Every transform was first tried on copies of the built boards (scratch only): KiCad's GLB export,
   with every model's vertices measured in board mil. Measured per part:
   - size, and centre against its lands;
   - height above its face (component faces at +1.595 / -0.085 mm);
   - which lands the seated metal touches;
   - the pin-1 mark against land 1;
   - for the dies, the stitch box on each land;
   - for the shutter, the pin tips against the holes, the paddle against the die, and the frame's plan.
2. **Then the decision files were written**, and each board was built with `draw.py <board> --work m8s --drc`.
3. **Then the same GLB check was run on the real builds.** The results are in
   `work/<board>/views/m8s/glbcheck_final.txt`.

Renders in `work/<board>/views/m8s/`:
- `top.png`, `bottom.png`, `angle_top.png`;
- `die_stitches.png`, a close top view of the bond row rendered from a copy without the shutter (`<board>_noshutter`
  in the m8s drafts folder);
- photo crops: `die_fcu.png`, `stitch_fcu.png`, `paddle_photo.png` / `shutter_photo.png`, and on S304_full_27
  `pads_left.png`, `pads_right.png`, `wires_left.png`, `R2_parts.png`.

**Build results on all five boards:**
- no PROBLEM line;
- `readback check: 0 differences` (this includes the 3D models as decided).
- **DRC** (models add or remove no item):
  - S206_full: 0 / 0, 4 excluded.
  - S206_half: 0 / 0, 1 excluded.
  - S304_full: 0 / 0, 1 excluded.
  - S304_half: 0 / 0.
  - S304_full_27: 84 items, 0 unconnected, 3 excluded. All 84 come from the ring flats the board drafters are still
    drawing: 39 clearance, 22 via diameter, 16 annular width, 5 mask bridge, 2 hole clearance.

## The dies: placement per board

**The rule:**
- Along the row, the model's stitch row is centred on the land row.
- Across the row, the die is centred on its photo outline (the no-shutter photo, `measure.py edges`).
- The die is turned so that finger 1 is at land 1. The order of the photo's die pads confirms it on the 206 pair: the
  model's irregular gaps appear in the same order.
- The transform is rotate z 90 in each land type's frame, as on B / C.

| Board / part | Model | Stitch drift along the row | Stitch across (vs land centre) | Die position (model / photo) |
|---|---|---|---|---|
| S206_full U3 (18 lands at 0.2292) | user's 18P (0.233 mm), offset (-106.73, +1.77) | -1.26 .. +1.26 mil (pitch mismatch, as on B). Lands 1 / 2 / 17 / 18: the stitch box is 0.23 / 0.08 mil past the land side | 2.0 die-side, on the land | x 319.43-469.03 / 318.7-469.75. Die-pad fit along y: 305.32 vs the model's 305.65. Pads x 2.3 mil off |
| S206_half U5 (18 at 0.2327) | user's 18P as is, offset (-105.21, +1.77) | 0.00 (same pitch) | 0.49 die-side; lands 13 / 15 (longer) carry theirs too | x 317.70-467.30 / 317.4-467.6; silicon ends y ~216.5 / ~396 vs 216.89 / 394.05. Die-pad fit along y is 1.8 mil off (parallax) |
| S304_full U3 (23 at 0.24) | user's 23P (C's), offset (-121.47, +1.69) | 0.00 | 3.95 die-side, inside the land's die-side end | x 299.95-496.81 / 299.65-497.1. Pad row along y 2.35 mil off (parallax) |
| S304_half U5 (23 at 0.24) | user's 23P, offset (-121.42, +1.69) | 0.00 | 3.90 die-side; the box is 0.7 mil inside the land's die-side end | x 295.07-491.93 / ~296.5-490.5 (the photo's die is 4.92 mm, the model 5.00). Pad row 0.3 mil off |
| S304_full_27 U3 (23 at 0.24, rot 90) | user's 23P, offset (-117.15, +1.69) | 0.00 | 0.37, on the land | y 291.17-488.03 / 288.4-~491.5. Along x, see doubtful item 1 |

- **Height:** every die is 1.665-1.67 mm high and seated on the top face.
- **S206_full U3:** the user's later B variant (B's question "1: b (later)": wires on 0.2292 mm) is the same die and
  will serve S206_full too.

## The shutter (TH1's own model, the user's model as on B / C)

Pin 1 is in TH1 (FLAG-) and pin 2 in TH2 (FLAG+) on every board, the nets as C. The pins are 8.0598 mm apart.

| Board | Holes apart | rotate z, offset (mil) | Pin tips vs hole centres | Paddle circle (model) | Paddle vs die / photo |
|---|---|---|---|---|---|
| S206_full | 8.0476 mm | -89.879, (-0.030, -0.239) | 0.24 mil | (405.2, 324.4), 0.55 mm from the die centre | 0.535 mm above the cap. Photo circle (418.8, 317.1), measured: 0.39 mm away |
| S206_half | 8.0409 | -89.809, (-0.047, -0.370) | 0.37 | (404.0, 326.2), 0.60 mm | 0.535 above. Photo ~(423, 300), estimated by eye: ~0.8 mm away |
| S304_full | 8.0425 | -89.860, (-0.042, -0.338) | 0.34 | (409.6, 321.9), 0.60 mm (C: 0.65) | 0.53 above. Photo (427.1, 318.1), measured: 0.45 mm away |
| S304_half | 8.0458 | -89.921, (-0.034, -0.274) | 0.28 | (405.0, 321.9), 0.60 mm | 0.53 above. Photo ~(405, 308), by eye: ~0.35 mm away |
| S304_full_27 | 8.0621 | +0.107, (0.046, -0.006) | 0.05 | (317.9, 404.6), 0.65 mm | 0.53 above. Photo ~(320, 400), by eye: ~0.15 mm away |

- **Nothing under the frame or the paddle.** The frame lies at the board's edge on every board, and no other top-side
  part is under it or under the paddle: the top side carries only the die and the holes.
- **Hairpins:** drawn uncompressed, as C.
- **Paddle vs photo:** the paddle on the shutter photos sits 0.15-0.8 mm from the model's. The paddle is 2.2-2.7 mm
  above the board, so the photo's parallax and the pins' play in the 1.04 mm holes both move it. The model is set by
  its pins, so nothing was changed.

## The other parts

Every part below was checked in the final GLB:
- centred 0.00 mil on its lands;
- seated on the bottom face;
- metal on every land;
- for the parts that have a pin-1 mark, the mark at land 1.

| Land type (boards) | Parts | Model | Source | Transform | Size checked (mm) |
|---|---|---|---|---|---|
| `DF40C_24DP_P0.4` (4 boards), `DF40C_24DP_P0.4_S27` | P3 DF40C-24DP-0.4V(51) | Hirose's STEP, unchanged | manufacturer (7b) | rotate [-90, 0, 90] (A's DF40 transform), offset 3.16 / -0.855 / 0.65 mm | 6.320 x 2.970 x 1.140 (catalog 6.32 / 2.97 / 1.14); all 560 seated tail vertices on the 28 lands; symmetric |
| `SMD0402_19x19_P1.0mm`, `SMD0402_P36` | 0402 capacitors | C_0402_1005Metric | KiCad exact | none | 1.0 x 0.5 x 0.5 |
| part-own on 0402 types, `SMD0402_P39` | 0402 resistors | R_0402_1005Metric | KiCad exact | none | 1.0 x 0.5 x 0.35 |
| `RARRAY4_0804_END_L17.9`, `_L18.3`, `ARRAY0804_8P_A`; S304_full_27 R2 (part-own) | 4-resistor 0804 arrays | R_Array_Convex_4x0402 | KiCad exact (convex: from the photos / the land type) | none; R2 z -90 | 1.0 x 2.0 x 0.35 |
| `ARRAY0804_8P_L23` (S304 pair L1-L3), `ARRAY0804_8P_D` (S304_full_27 U1, U2, L3) | filter arrays | Taiyo Yuden BK20104M121-T (A's file) | manufacturer, C's / D's part in the same role | z 90 (C) / 0 (D) | 1.0 x 2.0 x 0.45; electrode feet 1.1-1.5 mil under the body past the lands' inner ends |
| `X2SON4_DQN_W10.3`, `X2SON4_DQN_EP` | U2 LP5907 | OnSemi_XDFN4-1EP_1.0x1.0mm | KiCad closest (TI's model only via a login portal) | z -90 (A) | 1.0 x 1.0 x 0.385; dimple at land 1 |
| `USON8_4x3_P0.8` (half boards) | U3 MX25L3233F 8-USON 4 x 3 | WSON-8_4x4mm_P0.8mm | KiCad closest, scaled 0.75 / 1 / 0.6707 | z -90 (C's U6) | 3.98 x 3.00 x 0.55 (datasheet 4.00 x 3.00 x 0.55); dimple at land 1 |
| `SC70-5_S` (half boards) | U4 'AG' | SOT-353_SC-70-5 | KiCad exact package | z -90 | 2.0 x 2.1 x 1.1; mark at land 1 |
| `XO_4P_2.5x2.0_S` (half boards) | X1 oscillator (OE / GND / OUT / VDD by its nets) | Oscillator_SMD_SeikoEpson_SG210-4Pin_2.5x2.0mm | KiCad closest (part unknown) | none | 2.5 x 2.0 x 0.8; no pin-1 feature |

## Doubtful places

1. **S304_full_27 U3 along the row.** Put on the photo's die, the model's stitches would land one land to the right. So
   the stitches are kept on their lands, and the model's die sits about 9-10 mil left of the die as the photo shows it.
   - **Where the photo puts the die:** die x 229.5-466.3; its 23 bond balls at x ~244.2-451.6, 7.7 mil right of their
     lands (crops `pads_left`, `pads_right`, `wires_left`).
   - **The evidence that this is parallax:** the photo is taken off vertical. The die's left side wall shows as a light
     band 4.0-4.3 mil wide (`measure.py edges` at y 400 / 480), and the right wall does not show. Raised features
     therefore appear about 4 mil (die top) to 8 mil (cap) further +x than they are, and the visible wire loops rise
     almost straight towards their own lands.
   - **Where the real die is:** within about 4 mil of the model's.
   - **The die's turn:** the photo's die is also turned about 1.25° clockwise (all four edges and the pad row agree).
     This is not drawn: turning the model would push its die further from the photo's. Up to ±2.6 mil at the corners.
2. **The die pads along the row on S206_half and S304_full sit 1.8 / 2.35 mil from the model's.** This is the same
   kind of parallax at the die's height. On S206_full and S304_half the difference is 0.3 mil.
3. **The stitches across the row.**
   - On the 304 boards, the model's stitches sit 6-7 mil die-side of the photo's, as the g4m304 survey predicted: the
     user's model centres the stitch on the land, while the photo's stitches lie near the lands' free ends.
   - On S206_full, the 0.233 / 0.2292 pitch mismatch puts the stitch box 0.23 mil past the land side at lands 1 and
     18. The user's later B variant fixes this.
4. **The paddle against the shutter photos: 0.15-0.8 mm** (see the shutter table). The model is fixed by its pins.
5. **Parts identified by role or package, not by marking:**
   - the filter arrays, taken as Taiyo Yuden BK20104M121-T: the same package and the same role as C's / D's L2 / L5,
     but no marking was read;
   - X1, a 2.5 x 2.0 oscillator whose maker is unknown;
   - U4 'AG', a part not identified;
   - U3, the MX25L3233F, drawn with KiCad's WSON model scaled to the datasheet: its leads come out 0.3 mm long instead
     of 0.6.

## For the orchestrator / the user

- **A coloured P3 would help the view.** Hirose's file is one grey solid, while the real plug has a black LCP housing
  and gold contacts (catalog). Hirose's terms forbid modification without permission. A coloured local copy, as A's
  DS receptacle, needs the user's OK.
- **S206_full needs B's variant.** It will use the user's B variant of the 18-wire die when it exists (the same die as
  B).
- **No other manufacturer model seems worth a download.** Macronix's MX25L3233F 8-USON model was not looked up; the
  scaled KiCad model already matches the datasheet's outline and height.
