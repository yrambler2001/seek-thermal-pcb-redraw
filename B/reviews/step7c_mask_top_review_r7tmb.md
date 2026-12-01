# Step 7c review, board B top mask (F.Mask): reviewer r7tmb

Independent review of the top solder mask of the frozen build `r7xm` against the top mask photo (F.Mask = 5Top3,
registered). Seen: the photos, the drawing (`view.py`, `items.py`, `maskcheck.py`, all `--work r7xm`), `measure.py` on
the photos, and the geometry of `graphics/mask_top.yaml`, the footprints' `mask:` and the parts' `mask_pads` (not the
drafters' reports, not the step-7b reviews). All coordinates in mil, board frame.

**Result: 21 items checked, 21 ok, 0 doubtful, 0 wrong.** Nothing differs at 1x on a crop of a whole part or window.
Five zoom-only differences are listed as ok with a note (H1's opening ~1.3 low, J6.1's bottom side ~0.7 small, U5's
square corners, R1 ~0.4 wide, TH1 / VW021 notes).

## How it was measured

- **Edge criterion**: the photo's mask edge = saturation crossing S 130 (`measure.py ... --ch s --thr 130`; B's mask is
  S >= 165, everything open S <= ~125). The survey found S 130 reads ~0.3 per side wider than its g - r edge (on which the
  land classes were set), so a correct opening reads **drawn expansion + ~0.3** below.
- **Drawn on the photo** = design + the fab mask shift (-0.20, +0.63) (as `view.py` / `maskcheck.py` draw it).
- Straight edges: `measure.py B edgeline F.Mask X1 Y1 X2 Y2 --angle A --len 4 --step S --ch s --thr 130` (line fit).
- Lands: 3 cuts across x and 3 down y per land, `measure.py B cut F.Mask X Y --angle 0|90 --len L --dark --ch s
  --thr 130`, the opening plateau containing the land centre; per side = opening edge minus the shifted land edge.
  Values given as the median of the 3 cuts (cuts that run onto a trace leaving the land are dropped).
- Round openings: `measure.py B circle F.Mask X Y --rmax R --ch s --thr 130` and `edges` along rays from the shifted
  drawn centre (radius of the S rise listed).
- Crops (photo `--overlay none`, drawing `--overlay auto [--fill]`) in `work/B/views/r7tmb/`: `u3win_*`, `winTL_*`,
  `winBL_*`, `h13_drawn`, `scallops_drawn`, `via60_*`, `vw014_drawn`, `leftpatch_drawn`, `mid_drawn` (0402 column, J2,
  U5 top row), `u5top_drawn`, `j6_drawn`, `h1fid1_*`, `th1_drawn`, `th1bot_drawn`, `r1fid2_drawn`, `tlcorner_drawn`,
  `mc_all.png` (maskcheck picture).

## 1. Windows and special openings

### W1. U3's window, straight edges -- ok

| edge | photo (S 130 edgeline fit) | drawn on the photo | diff |
|---|---|---|---|
| top short edge right of H6 (x 93-105, y 139) | 8/12 points, y 138.1-138.4 at x 103-105 (noisy fit, rms 0.33) | y 138.5-138.7 | ~0.3 |
| top-left diagonal (112,143.5)-(138,165.5), profiles 130.6 deg | through (125.13, 154.35), **40.64 deg**, rms 0.05 | (106.2,138.5)-(142.2,169.3), 40.62 deg | 0.29 (normal distance) |
| lower top edge x 145-216 | y **169.04**, 0.13 deg, rms 0.07 | 169.34 | 0.30 |
| top-right diagonal (222,167.5)-(231,158.5) | through (225.62, 162.14), **-45.76 deg**, rms 0.08 | (219.0,169.3)-(232.1,155.9), -45.7 deg | 0.29 |
| upper top edge x 236-272 | y **155.61**, rms 0.07 | 155.91 | 0.30 |
| right edge (finger row) y 185-400 | x **313.07**, 89.98 deg, 37/44 points, rms 0.24 | 312.84 | 0.23 |
| bottom edge x 276-296 | y **414.01**, rms 0.06 | 413.85 | 0.16 |
| bottom teeth x 157-167 / 196-206 / 236-246 | y 414.22 / 414.29 / 414.31 | 413.85 | 0.4-0.45 |
| left edge y 252-300 | x **66.15**, rms 0.10 | 66.50 | 0.35 |
| left edge y 232-250 / 318-340 | x 66.45 / 65.78 (slanted, rms 0.33 / 0.54) | 66.5 / 65.1-66.5 | <= 0.7 |

All within the S-130-vs-g-r offset (~0.3) and noise. Bottom-right corner sharp on both (crop `u3win_*`).

### W2. U3's window, the scallops round VW028-VW031 -- ok

Rays from the shifted drawn via centres (`edges ... --ch s --thr 130`, helper batching): VW028 r 13.71 / 13.54 (30 / 60
deg), VW029 13.36 / 13.31 (120 / 150 deg), VW030 13.30 (90 deg) / 13.68 (60 deg), VW031 13.82 / 12.33-14.05 (30 / 60
deg); drawn r **13.33** centred on the vias. The `circle` fit found no consistent edge (the dark via hole inside); on the
zoom-6 crop `scallops_drawn` the four drawn arcs lie on the printed arcs.

### W3. U3's window, left end (H4 / H5 joins, H6 / H9 / H10 / H13 annuli) -- ok

- Crops `winTL_*`, `winBL_*`, `h13_drawn`, `vw014_drawn` (zoom 7-18): the drawn outline follows the green mask edge
  between H6 and H4, along x ~66 (VW014 / VW017 / VW021 side), between H5 and H9 (the yellow copper strip x ~63-70 is
  inside, the mask left of x ~62), between H9 and H10 (photo green from y ~434-436, drawn edge 435.4-437.5 on the
  photo), round VW028's left to H10, and round H13 to the right edge at (313, ~172).
- maskcheck's OPEN+ spots there are **not mask** on the photo: `level F.Mask --ch s --r 1.2` at (66,168) 109, (69,170)
  121, (63,166) 110, (65.7,220.3) 105, (99.9,226.8) 115 (VW015's annulus), (112.9,247) 124 (same), (64.5,398.4) 113,
  (69.5,343.7) 99; the green tongue at (50,163) reads 195. They are the olive bare annuli of H4 / H5 / VW015 whose S
  (99-124) lies just above maskcheck's WHITE limit (92). The dark lobes right of VW014 read S 65-74 (open, as drawn).
- The polygon runs through the NPTH centres of H6 / H9 / H10 / H13; their chipped rims outside it are the hole rims
  (not a finding, as the brief says).

### W4. VW021 at the window's left edge -- ok (note)

The window's left edge crosses VW021's ring by ~2.5 in the drawing (edge x ~65.3 at y 330, ring to x 67.85). On F.Cu the
ring is centred on the drawn via (`circle F.Cu 59 330`: ring edge centre (59.95, 330.02), d 15.65) and merged into the
GND die pour; on F.Mask the mask edge there reads x 65.8 (photo) = ~66.0 design, so the original's window also reaches
~1.8 into that copper (crop `via60_drawn`; the drilled hole sits off-centre at ~(58.2, 330.8)). Same as drawn; it is GND,
which the window exposes anyway.

### W5. VW007's own opening -- ok

`circle F.Mask 170.5 151.63 --rmax 16 --ch s --thr 130`: d **22.30**, centre (170.30, 151.52), 70/72 rays; rays r
10.86-11.53. Drawn GMT06: d 21.70 at (170.50, 151.63) on the photo. Diff = the S-130 offset.

### W6. J2's window -- ok

| edge | photo (edgeline, S 130) | drawn on the photo (GMT07) |
|---|---|---|
| top | y **175.62** (25/31 points, rms 0.11) | 175.90 |
| left | x **903.78** (24 points, rms 0.22) | 903.89 |
| right | x **998.99** (24 points, rms 0.14) | 998.69 |
| bottom (in the gaps between the contacts) | `edges` at x 922 / 942 / 961.5 / 981.5: y 215.16 / 214.87 / 215.00 / 215.49 | 214.95 |

All five contacts in one opening with bare laminate between (crop `mid_drawn`), square corners.

## 2. Land-type openings

| land type | instances | photo per side (S 130), L / R / T / B medians | drawn | ok? |
|---|---|---|---|---|
| 0402 | C12.1 | 2.32 / 2.62 / 2.51 / 2.45 | 2.6 (expect ~2.9 at S 130) | ok |
| | C12.2 | 2.87 / 3.10 / 1.92 / 3.16 | | ok |
| | C22.2 (rot -90) | 3.05 / 2.50 / 3.07 / (4.4 trace) | | ok |
| | L6.2 | 2.37 / (trace) / 3.3-4.4 / 2.7-3.3 | | ok |
| | R25.2 | 2.2-2.9 / 2.7-3.9 / 2.39 / 3.19 | | ok |
| | R1.1 | 3.99 / 3.46 / 3.03 / 2.71 | | ok (note: ~0.4-0.7 wide in x, R1.2 too: 3.33 / 3.36 / 2.05 / 3.14) |
| U5 (SON8) | U5.2 | 3.59 / 3.25-4.05 / 2.97 / 3.23 | 3.3 (expect ~3.6) | ok |
| | U5.3 | 3.56 / 3.25 / 3.18 / 3.48 | | ok |
| | U5.6 | 3.75 / 3.63 / 2.97 / 4.15 | | ok |
| | U5.8 | 3.91 / 3.43 / 4.18 / 3.86 | | ok (y ~0.4 more, zoom only) |
| U5.1 (`mask_pads` 2.25) | U5.1 | 2.68 / 2.28 / 2.59 / 2.25 | 2.25 (expect ~2.55) | ok |
| J6 | J6.3 | 3.23 / (trace) / 3.22 / 3.22 | 3.1 (expect ~3.4) | ok |
| | J6.5 | 3.24 / 3.02 / 3.19 / 3.41 | | ok |
| | J6.1 | 3.75 / (silk bar) / 3.27 / **2.41** | | ok (note) |
| J2 tabs (`mask_pads` MP 2.25) | left tab | 2.55 / 2.42 / 1.97 / 2.85 | 2.25 (expect ~2.55) | ok |
| | right tab | 3.02 / 2.59 / 2.05 / 2.73 | | ok |
| FID (2.5) | FID2 / FID3 | `circle`: d 32.51 / 32.75, centres within 0.4 | d 32.44 | ok |
| | FID1 | rays r 15.1-16.9 (top 15.1, bottom 16.9) | r 16.22 | ok |
| H1-H3 (2.95) | H2 / H3 | `circle`: d 101.76 / 102.04, centres (+0.56, +0.16) / (+0.30, +0.19) | d 101.63 | ok |
| | H1 | `circle`: d **100.59**, centre (+0.37, **+1.31**) from the shifted land | d 101.63 | ok (note) |
| TH1 (oval, 2.5) | | rays up 29.08-29.63, left / right 33.5-34.1 / 33.6-33.8; bottom at y ~77.3 on the crop | 29.3 / 33.47 | ok |
| TH2 (2.6) | | `circle`: d 65.60, centre (-0.23, +0.23) | d 65.23 | ok |
| H4 / H5 own openings (2.65) | left halves | rays 100-260 deg: H4 r 28.7-29.75, H5 r 28.4-29.6 | r 28.97 | ok |
| U3 fingers, J2 contacts, H6-H13 (0) | | inside U3's / J2's windows; H6-H13 open to the hole | 0 | ok |

Notes (all zoom-only; at 1x the drawn openings sit on the printed ones on crops `mid_drawn`, `u5top_drawn`, `j6_drawn`,
`r1fid2_drawn`, `h1fid1_drawn`, `th1_drawn`, `u3win_drawn`):
- **H1**: its printed opening sits ~1.3 lower than the land (FID1 beside it the same, ~0.9): the fab's mask registration
  near the top edge differs locally from the board-wide shift. The drawn opening's top is ~1.8 above the printed one
  (maskcheck OPEN+ (180.4, 29.5), 182 mil^2, 3.3 thick, a thin crescent). A centred land opening cannot follow it; not
  visible at 1x.
- **J6.1**: its bottom side reads 2.41 against 3.2-3.4 elsewhere on J6 (survey: J6.1 ey 2.59 vs 3.08): maskcheck OPEN+
  (1186.3 / 1205.6, 146.2), 24 + 29 mil^2, 2.0 thick. A `mask_pads {1: ~2.7}` would match it; not visible at 1x.
- **U5**: the printed openings have rounded corners (r ~3); the drawn ones are square: OPEN+ 13-17 mil^2 at each corner.
- **R1**: ~0.4-0.7 wider than the class in x on both lands.
- **TH1**: the bright band just below its opening (y 78.5-83: gray 180-214, S 53-76) is glare on the mask's edge (crop
  `th1bot_drawn`), not an opening; the OPEN+ spots at its left (484.7, 46.9) and lower right (543.3, 61.8) lie on its olive
  clearance ring (S < 130 but > 92), as in W3.

## 3. maskcheck over the whole side

`maskcheck.py B F --work r7xm --png work/B/views/r7tmb/mc_all.png`: WHITE 378 blobs (31979 mil^2), OPEN+ 83 (1363), SILK+
37 (875); 201 blobs >= 20 mil^2 (172 WHITE, 12 OPEN+, 17 SILK+). Looked at with `--box` over the window (0 120 330 472),
J2 (895 165 1035 265), J6 (1130 115 1240 350), the 0402 column (620 15 850 190), TH1 (440 15 590 90), R1 / TH2 / FID2
(440 330 590 445), U5 (630 190 830 450), and the crops listed above. Every blob >= 20 mil^2 falls in one of these:

| class | blobs (centre) | finding? |
|---|---|---|
| fab marks printed on the original, drawn on F.Fab (the user's 5a / 6a): the "MyRsky" logo + ellipse, UL mark + "4", "E360046", "MRK 94V-0", date code "2915" | (485.6,186.6) (494.9,273.4) (656.7,281.9) (640.1,340.9) (544.4,275.8) (765.3,288.0) (730.3,341.9) (837.2,341.7) (816.6,288.4) (727.5,289.1) (486.1,185.5) (686.0,337.6) (439.9,275.0) (514.2,191.3) (758.9,337.9) (780.6,339.8) (437.7,198.3) (790.8,301.4) (800.1,334.2) and the date-code bars (881-1054, 309-376) | no (not drawn by choice) |
| board text "PN 297, Rev 2" / "30 Sept 2014" ink not covered by the drawn text, and all 17 SILK+ blobs (x 959-1187, y 26-91); the silk circle near VCW012 (750.8, 87.4) | ~30 WHITE + 17 SILK+ | not mask: for the silk review |
| copper-edge glints under the mask (thin white lines; thick 2-4): the pour edge along the top (y 17-35, x 82-1275), trace edges round U5 / J2 / J6 / the USB pair, the pour clearances round H1 / H2 / H3 / TH1 / FID1 / FID2, the right-end pour edge x ~1355 | e.g. (247.4,32.9) (341.2,25.1) (115.4,33.8) (463.0,25.5) (510.0,76.0) (726.8,175.2) (659.1,185.1) (1025.6,132.9) (1254.4,200.5) (1136.1,212.8) (52.3,86.0) (544.6,423.0) | no (crops `tlcorner_drawn`, `u5top_drawn`, `j6_drawn`, `th1bot_drawn`, `r1fid2_drawn`) |
| hole rims of H6-H13 (chipped, d ~36-40), incl. H13's upper left | (195.0,437.5) (244.5,439.1) (317.8,156.1) (49.8,259.1) (53.5,432.2) (18.3,324.5) (115.0,457.6) (282.9,142.6) (13.7,251.3) (286.9,142.7) (71.6,443.1) (277.7,431.2) (143.9,433.5) (49.9,135.4) (48.5,149.8) (55.8,118.0) (48.4,321.0) (26.0,272.7) | no |
| bare strip at the board ends (not drawn, the user's 7a) | (3.1,247.5) (2.7,137.3) (1382.3,9.4) | no |
| mask damage / thin patch on the window's left edge | (63.3,307.4) (54.3,312.9) (crop `leftpatch_drawn`: mottled light patch inside the mask, no copper finish) | no |
| OPEN+ on olive bare rings (S 99-124) | window left end (6 blobs), TH1 (2), FID1 top (281.2, 21.3) | no (W3, TH1 note) |
| OPEN+ real but zoom-only | H1 top crescent, J6.1 bottom strip (2), U5 corners (< 20 each) | no (notes above) |

No missing opening and no extra opening on the top side.

## 4. DRC items of the top (`drc.json` of r7xm)

103 front `solder_mask_bridge` items, all from the two shared windows; no other front mask item (the 2 `text_height`
items are the board text's silk).

- **U3's window (GMT01), 38 items**: U3 pads 1-3 and 7-16 and their tracks / teardrops (GND, CAM_VCC2, U3_3, CAM_CTRL,
  CAM_FRAME, CAM_DATA0, CAM_DATA1, CAM_PCLK, CAM_MCLK, CAM_VCC14, CAM_VCC16), the GND vias VW009 (268.2, 180.9),
  VW028-VW031 and VW021 (60.1, 330.0), and the GND die pour ZFW01. Photo (crops `u3win_*`): one opening over the die
  copper, all 18 fingers (exposed from the slot x ~289-297 to the window edge x ~313), VW009 and VW028-VW031 inside it,
  VW021's ring copper reached by its edge (W4). The original's window: **ok**.
- **J2's window (GMT07), 65 items**: J2.1-J2.5 (VBUS, USB_DM_CONN, USB_DP_CONN, USB0_ID, USB_GND_CONN) with their tracks
  and teardrops at the window's top and bottom edges. Photo: one opening over all five contacts, bare laminate between
  them, no web. The original's window: **ok**.

## Summary

| # | item | class |
|---|---|---|
| W1 | U3 window straight edges | ok |
| W2 | U3 window via scallops | ok |
| W3 | U3 window left end / H joins | ok |
| W4 | VW021 at the window edge | ok (note) |
| W5 | VW007's opening | ok |
| W6 | J2's window | ok |
| L1-L13 | 0402, U5.2-8, U5.1, J6 (incl. J6.1 note), J2 tabs, FID1-3, H1-H3 (H1 note), TH1, TH2, H4 / H5, U3 fingers, J2 contacts, H6-H13 | ok (13) |
| M | maskcheck whole side | ok (no missing / extra opening) |
| D | front DRC mask items | ok |

21 ok, 0 doubtful, 0 wrong.
