# S206_full step 7 draft (drafter d4a206f, 2026-12-03): solder mask of both faces, silkscreen, B.Fab marks

Brief: scratchpad `briefs/S_d4a_common.md` + the S206_full part. Private build `tools\draw.py S206_full --work d4a206f --drc`:
no PROBLEM line, readback 0 differences. Scripts (report-only, batched measure.py-style profiles at points I chose):
scratchpad `d4a206f\landopen.py`, `agg.py`, `inkprof.py`. Crops `work\S206_full\views\d4a206f\`. Units mil, board frame.

## One deviation from the brief (please decide)

**R2's +2V8 comb is NOT drawn as one strip.** The brief lists "its left column's lands and necks open as ONE strip" as
decided; it comes from the survey g4m206, not from the user (the G4 choices page never mentions R2's comb or a strip).
The photos show four separate openings, exactly like R2's right column:
- B.Mask, S-channel column profiles beside the necks (x 24.5 and x 39.5): mask (S ~155, H 82 = masked laminate) at y
  376.3-380.3, 395.7-400.0, 415.3-419.2 on both sides of the necks: ~4-mil mask webs between the lands, the same as the
  right column's webs at x 71.3 (375.9-380.4, 394.6-400.2, 415.0-420.2).
- The necks (x 30-35) read khaki (S 83-98, V ~200, H 43) like the masked GND strip between the columns, not white
  finish (S < 30); the thin white lines along them are copper-edge glints under the mask.
- B.Mask@Parts (1_Bottom, R2 fitted): each left land in its own dark rounded opening with teal mask between them
  (`b_r2_parts.png`). Crops: `ck_r2.png` (the drawing over B.Mask), `b_r2.png`, `b_r2neck.png` (25x), `b_r2neck_cu.png`.
Drawn: R2's 8 lands at the board's 2.6, no graphic. To draw the strip anyway: R2 `mask_pads {1: null, 2: null, 3: null,
4: null}` + one B.Mask poly round the left column (x ~20-43, y ~356-440).

## Files and entries

| File | Entries |
|---|---|
| `decisions/board.yaml` | `mask_expansion: 2.6` (the only key added) |
| `decisions/footprints/MH_PTH_41_61.yaml`, `MH_PTH_60_84.yaml`, `MH_PTH_91_147.yaml`, `MH_PTH_OV62x68_90.yaml` | `mask: 0` each (TH1 / TH2, H3, H1, H2) |
| `decisions/parts/bottom.yaml` | P3 `mask: 2.1`; J1 `mask: 2.0`, `mask_pads {13: 2.8, 14: 2.8}`; U2 `mask: -1.6`, `mask_pads {5: -2.1}` (+ a comment line above each) |
| `decisions/parts/top.yaml` | U3 `mask: 0` (+ a comment line) |
| `decisions/graphics/mask_top.yaml` (new) | GMT01: the sensor-side window |
| `decisions/graphics/silk_bottom.yaml` (new) | GSB01-GSB04: "PCB2433", "REV3", the bar, U2's pin-1 dot |
| `decisions/graphics/fab_bottom.yaml` (new) | GFB01-GFB05 on B.Fab: UL mark, "JK1", triangle, "94V-0", "0820" |
| `decisions/labels/bottom.yaml` (new) | 14 (all printed, ADDED) |
| `decisions/labels/top.yaml` (new) | 6 (all hidden) |
No `mask_bottom.yaml` (no B window: see R2 above). Shared `sensors_common/footprints/` untouched.

## Mask openings (B.Mask; F only TH1 / TH2 and the window)

Method: S-channel cuts across each land (3 per side, `landopen.py`, measure.py's profile / registration; the edge at
S 130 = the rise to the mask's own saturation: mask over laminate S 165-180, the bare-laminate band inside an opening
S 75-110, the finish < 60); per-land axis means (L+R)/2, (T+B)/2 so the fab's shift cancels; sides merged with a trace /
neck / other opening (> 5 or none) left out. S 115 reads ~0.3 smaller, S 145 ~0.4 larger. Opening = finish + the dark
bare-laminate band + the mask's bright rim (as B's "the crossing lies on the thin light rim").

| Type / part | Value | Measured (n, range) |
|---|---|---|
| board default = 0402 (C1-C7, C9, C3, R5) | **2.6** | x 2.68 (14, 2.42-3.10), y 2.55 (11, 2.22-3.60) (survey 2.9) |
| RARRAY4 (R3, R2) | default | x 3.19 (10, 2.54-4.24), y 2.37 (12, 2.18-2.56), perimeter-weighted 2.7 |
| P3 | **2.1** | long sides 1.78 (28, 1.04-2.13), ends 3.56 (14, 3.13-3.78), perimeter-weighted 2.07 |
| J1 contacts / tabs | **2.0 / 2.8** | contacts y 1.69 (11), x 3.06 (8) -> 1.99; tabs x 3.56 / y 2.39 (2) -> 2.79 |
| U2 lands / EP | **-1.6 / -2.1** | mask-defined (below) |
| U3 bond lands | 0 | inside the F window |
| H1-H3 | 0 | the pad IS the B gold annulus = the opening (step 2: 147.01 / 85.5 x 94.6 / 83.96) |
| TH1 / TH2 | 0 | ring openings, circle fits: F 60.58, B 60.04 / 60.27 (pad 60.5) |

Fab shift check (median (R-L)/2, (B-T)/2): 0402 x -0.89, y +0.27; arrays -0.84 / -0.18; P3 -0.35 / -0.01; J1 -1.12 / -0.21
-> frame.yaml's (-0.6, -0.1) holds (the film-scale spread as the survey).
- **U2 (doubtful, look at `ck_u2b.png`)**: every U2 land's white finish is ringed by a yellow-olive band of the masked
  necks' colour (S 55-80, V 205-220) with the copper-edge glint outside it, and no dark bare-laminate band (unlike every
  other land here): the mask covers the land edges. Finish (S <= 60): lands 6.8-7.9 wide (land 10.3) / 12.0-14.5 tall
  (17.15) -> -1.45 / -1.8; the diamond 17.4-17.9 across its sides (21.9) -> -2.1. The survey's "~0-1" read the band as open.
- Anisotropy: the ends of the long lands (P3, J1, arrays) open ~1.3-1.8 wider than their long sides; KiCad has one margin
  per pad, so the long sides are drawn ~0.3 wide and the ends ~1.5 short (zoom only).

**Window GMT01 (F.Mask)**: one poly, 40 points; inside: the die and its cavity, the 18 bond lands, H1 / H2 / H3, vias
V001 V032 V039 V047 V053 V059 V060. Sides from measure.py edgeline fits on F.Mask (gray, Otsu ~208; rms 0.02-0.35): left
x 270.30 (top) / 269.9 (across the fan; survey 270.5), the notch round H2 x 253.43 with 45-deg steps x+y 377.19 / x-y 84.41,
below the bond lands x-y -123.40, bottom y 416.62, x-y -10.09, the lower part's left side x 424.63 to the bottom outline;
right x 560.36 from the top outline, x+y 735.79, x 514.79, x-y 75.55, y 450.70 to the right outline. Through the pull-back
to the outline at the top (x 270.3-560.4), right (y 450.7 down), round the bottom-right corner arc (23 chords on
outline.yaml's arc) and the bottom (to x 424.6): the bare-laminate band judged on view.py crops (`f_tl`, `f_tr`, `f_br`,
`f_bot`, `f_corner`: teal = masked laminate outside, grey-olive = bare laminate inside). No masked islands (the dark spot
at (530, 143) is residue on the gold). F fab shift 0: design = photo.

## Silk (B.SilkS; as printed, silk shift 0) and the fab marks (B.Fab)

Ink measured with S-channel row / column profiles (`inkprof.py`, edge at S 80: ink S 20-26, masked copper 107-140,
masked laminate 160-180); every text's w / at then set from the build's readback so the drawn ink = printed box shrunk
~0.25 per side (the formula was 3.4 / 5.8 off on the two lines). All texts rot 90, mirrored (top view: the letters run +y,
their tops at -x) - checked on `ck_text.png` / `ck_fab.png`.

| Id | What | Printed ink box | Drawn |
|---|---|---|---|
| GSB01 | "PCB2433" | x 183.8-225.9, y 226.3-449.8 (cap 42.1) | h 33.2, w 33.69, thick 8.0 |
| GSB02 | "REV3" (a ~23 gap before the 3: KiCad's even spacing) | x 230.0-271.3, y 262.7-412.8 | h 33.2, w 43.02, thick 8.0 |
| GSB03 | bar right of P3 | x 707.95-714.05, y 164.15-468.43 | line w 5.55 at x 710.98 |
| GSB04 | U2's pin-1 dot (the survey's "(569, 63) mark": silk ink by colour, the same on 1_Bottom) | x 565.3-574.5, y 56.2-67.5 | filled d 9.0 at (570.0, 61.9) |
| GFB01 | UL mark (blob with two slits) | x 355-400, y 389.5-454.5 | traced poly, 50 points |
| GFB02 | "JK1" (the K prints as a bar + a rounded "<": reads "JKC1" at first sight; board C's same fab prints JK1) | x 365.4-398.1, y 461.6-535.9 | h 25.8, w 28.29, thick 6.4 |
| GFB03 | filled triangle | tip x ~363.5, base x ~397.5, y 569.6-604.6 | poly, tip cut flat |
| GFB04 | "94V-0" | x 401.5-434.5, y 366.0-484.8 | h 26.4, w 24.5, thick 6.1 |
| GFB05 | "0820" (date code, smaller font) | x 406.0-434.4, y 509.4-600.3 | h 22.35, w 24.76, thick 5.55 |

**Designators** (labels/bottom.yaml, every note "ADDED (the user's 3a)"): one class `size [13.0, 12.5], thick 3.1`
(board B's bottom class, unchanged), mirrored. The cap column C1 C2 C5 C4 C7 C6 rot 90 in one column x 85.4-101.5 at each
cap's row (2.5 / 2.6 to R2's and the caps' openings; C4 1.9); R2 above R2; R3 above R3; R5 right of R5; U2 below U2
(inside its U-shaped trace, 6 left to keep off V007); C9 left of C9; C3 rot 90 right of C3; P3 above P3; J1 left of its
contacts. All on mask, clear of the openings, the board text, the bar, the dot and the fab marks (readback ink boxes
checked). labels/top.yaml: U3, H1, H2, H3, TH1, TH2 hidden.

## Checks

- **DRC 231, 0 unconnected** = 199 solder_mask_bridge (all from GMT01, the F window: U3's lands / the fan tracks / the 7
  vias against the GND pour - expected, step 8 as B / C's `mask_windows_allow_bridges`), 14 text_height + 14
  text_thickness (the 14 added labels under KiCad's default minimums - step 8, as B), 4 via_dangling (the g4 baseline,
  unchanged). No B-side bridge, no silk item.
- **maskcheck F**: WHITE 296 blobs / 5124 mil^2 (copper-edge glints round the relief vias, TH2's clearance, the pour
  edge; 2-2.5 thick), OPEN+ 100 / 43104 (the die 22925, the bond cavity ~3500, the bare-laminate band top / right /
  bottom ~13000, the photo's top row: all inside the window by design), SILK+ 0.
- **maskcheck B**: WHITE 521 / 15629 = the fab marks 8376 (B.Fab, not printed), the original's wider / bolder glyphs
  of the board text ~2230 (KiCad's font; only the line ends line up, as B), copper-edge glints, and a white smear at
  (137, 305) between C1's lands (under C1's body on 1_Bottom: removal damage / residue, not drawn). OPEN+ 272 / 9758 =
  the bare-laminate band inside every land opening (S 75-110, which the class smax 60 calls mask; rims 2.6-3.8 thick),
  H1's lower crescent 213 (thick 2.6: its opening sits (-0.1, -1.3) from the drill on the photo, 1.2 beyond the fab
  shift; zoom only, not drawn), H2's 108. SILK+ 95 / 3471 = the 14 added designators and KiCad's glyph strokes in the
  board text.
- Crops: `ck_caps.png`, `ck_r2.png`, `ck_r3.png`, `ck_p3.png`, `ck_j1.png`, `ck_u2b.png`, `ck_r5.png`, `ck_c3.png`,
  `ck_text.png`, `ck_fab.png`, `f_*.png`; maskcheck pictures `mc_F.png`, `mc_B.png`.
- **Overviews**: `work\S206_full\views\d4a206f\ov_F.png`, `ov_B.png`.

## For the reviewer / the user

1. R2's left column: separate openings (above) - the brief said one strip.
2. U2's openings smaller than its lands (negative margins -1.6 / -2.1): the olive ring read as masked copper.
3. H1's B opening ~1.2 off its pad in y on the photo (pad centred on the drill, mask 0): left, zoom only.
4. "REV3": the photo's gap before the 3 is not reproduced (KiCad spacing); "JK1" reading.
5. The cap-column labels sit 1.9-2.6 from the openings (21 mil of room for a 16-mil text).
