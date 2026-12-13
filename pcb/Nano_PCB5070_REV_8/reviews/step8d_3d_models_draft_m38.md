# Board D step 8d: 3D models, drafter m38's report (2026-11-25; saved by the orchestrator)

Done: 53 of D's 54 parts have a 3D model; J1 none (bare programming pads, as A's J1). Private build: no PROBLEM line,
`readback check: 0 differences`; each part checked in KiCad's GLB export and in top / bottom / angled / side renders.

**Files written:** the `model:` key in 17 of the 18 files in `D/decisions/footprints/` (`PADS2x5_P50`, J1: none); no other
key touched (written with a re-read-before-write helper; td8 had added no `teardrops:` keys yet). `D/models/`: unchanged
copies of A's `ST_ECMF02-4CMX8.step`, `TaiyoYuden_BK20104M121-T.step`, `Hirose_DF40C(2.0)-24DS-0.4V_coloured.step`
(sha256 identical to A's); `INDEX.md` rows for them, P1's model marked used, the models not available listed.

## The models

Checked by the GLB export, measured in footprint-local mil: every body centred within 0.01 mil and seated on its face
(top parts on F.Cu's side, bottom parts on B.Cu's); "lands" = every terminal on its land.

| Part(s) | Package (datasheet) | Model | Source | Placement check |
|---|---|---|---|---|
| 15 caps on `SMD0402_P39` + C25 (`_C25`) | 0402 MLCC 1.0 x 0.5 x 0.5 (no MPN) | C_0402_1005Metric | KiCad, exact (A's choice) | 1.000 x 0.500 x 0.500; lands |
| 13 R on `SMD0402_P36` | 0402 resistor 1.0 x 0.5 x 0.35 | R_0402_1005Metric | KiCad, exact | 1.000 x 0.500 x 0.350; lands |
| C4 C13 C22 C5 C12 (also on `SMD0402_P36`) | 0402 MLCC | part-own C_0402 (added by the orchestrator, below) | KiCad, exact | terminals 11.8-19.7 mil from the centre on the P36 lands (7.9-27.7) |
| FB1-FB5 | TDK MMZ1005, 1.0 x 0.5 x 0.5 (TDK's series size; catalog not in `datasheets/`) | L_0402_1005Metric | KiCad, matches (A's choice for beads) | 1.000 x 0.500 x 0.500; lands |
| L8 | Murata LQM21PN2R2NGCD, 2.0 x 1.25; height not known | L_0805_2012Metric, unscaled stand-in | KiCad | 2.000 x 1.250 x 1.250; terminals on the inner part of the lands |
| U2 | TFBGA100 9 x 9, A max 1.2 (p.143) | TFBGA-100_9.0x9.0 | KiCad (A) | 9.000 x 9.000 x 1.112; 100 balls on lands; A1 mark at ball A1 (user's dot) |
| U5 | WSON 6x5, 0.75 (p.69) | WSON-8-1EP_6x5 | KiCad, exact (A) | 6.000 x 4.980 x 0.750; pin-1 dimple at pin 1 |
| U4 | WSON-6 2x2, 0.7-0.8 (p.24) | WSON-6-1EP_2x2, rot 0 (D's footprint in TI's view) | KiCad (A) | 2.000 x 1.980 x 0.820; 6 pins + EP on lands; dimple at pin 1 |
| U1 | X2SON-4 1x1, max 0.4 (p.49) | OnSemi_XDFN4, rot 0 | KiCad closest (A: TI's model only via Ultra Librarian) | 1.000 x 1.002 x 0.385; dimple at pin 1 |
| X1 | 2.0 x 1.6 x 0.65 (spec p.3) | Crystal_SMD_2016, z scale 0.7, rotate z 180 | KiCad, scaled (A) | 2.000 x 1.600 x 0.651; 4 terminals on lands; the model has no mark: the turn puts KiCad's pad-1 corner on the renumbered pad 1 |
| L2 / L5 | 2.0 x 1.0 x 0.45 (p.1) | A's Taiyo Yuden file, rot 0 (D's rows along x) | the user's download (A) | 2.000 x 1.000 x 0.450; each electrode on its land |
| U3 | 2.5 x 1.2 x 0.5 (p.7) | A's ST file, rotate [-90, 0, 90], z +0.02 mm | the user's SamacSys download (A's L3) | 1.200 x 2.500 x 0.50; 8 leads on lands; pin-1 foot on pad 1 (user's choice); the corner feet run 3.2 mil past the land feet, under the body |
| J3 | DF40C(2.0) 24 pos, 1.95 high | A's coloured Hirose copy, A's rotation / offset | Hirose (A) | 7.400 x 3.380 x 1.950; 24 tails on lands within 0.05 mil |
| R3 | 4 x 0402 convex array; Bourns CAY10 example 2.0 x 1.0 x 0.35 (p.2) | R_Array_Convex_4x0402 | KiCad, exact | 1.000 x 2.000 x 0.350; 8 terminals on lands |
| U7 | onsemi 523BC: 1.40 x 1.80, A 0.45 / 0.50 / 0.55 (p.8) | UQFN-10_1.4x1.8, rotate z 90, z scale 0.877 | KiCad, scaled to 0.50 nominal (unscaled 0.57 high) | 1.800 x 1.400 x 0.500; 10 terminals on lands; dimple at the pin-1 / 10 corner (user's dot) |
| U6 | the user's spec: 1.45 x 1.15, balls 0.4 / 0.5, height unknown | WLP-4_0.86x0.86 scaled 1.3772 / 1.7365 / 1 | KiCad closest (no public Apple model) | 1.150 x 1.450 x 0.509; ball centres 2.9 / 3.8 mil off (scaled with the body) but inside the lands; dot at A1 |
| P1 | Hirose CX60-24S-UNIT, 8.25 x 2.40 x 10.90; PCB 1.50 into the plug | Hirose's file (the user's download, already in `D/models`), rotate [90, 0, 180], offset [8.61, 16.099, -1.05] mm | the user's download | below |

**P1's placement:**
- The STEP places the part with its own transform (turned 180 deg about x, moved 8.61 / 0.515 / 21.447 mm); the offsets
  allow for it.
- Which side up: the model has the shell seam on one face and the HRS logo on the other. The drawing is third-angle
  (circles left of the cone in the projection symbol), so HRS is the A side and the seam the B side. D has row B on top,
  so the seam faces up and HRS down.
- Depth: the model has a stop wall in the slot 1.43 mm inside its rear face; the drawing's 1.50 (a reference dimension)
  would push the board into it, so the tongue tip sits on the stop.
- Result: the 12 + 12 contacts (0.2 mm wide) are centred within 0.07 mil on their fingers, at board y 900.8-927.3 (fingers
  890.5-940); the shell tabs sit on the S pads; the slot is centred on the board's mid-plane (contacts overlap each face
  by 0.04 mm only because KiCad's 3D board is 0.88 thick).
- Width: the tongue (8.36) is 0.05 mm per side wider than the plug (8.25); Hirose's own recommended paddle is 8.70, so this
  is expected.

## For the orchestrator

1. The 5 capacitors on `SMD0402_P36` (C4, C13, C22 on the top, C5, C12 on the bottom) need a part-own C_0402 model (A's
   "each kind its own model", via `draw.py`'s part-own model, library variant `<fp>__<model stem>`); YAML provided (not
   build-tested: the parts files are not mine).
2. The brief lists two parts as shared with A that are not: A's L8 is TDK MLZ2012M2R2HT000, D's Murata LQM21PN2R2NGCD;
   A's R3 a Panasonic 4 x 0201 array, D's a 4 x 0402 convex array. The right model was used for each D part.
3. Side finding on A: KiCad 10 ships `L_TDK_MLZ2012_h1.25mm.step` (2.02 x 1.25 x 1.25), arguably the exact model for A's L8
   (which uses the generic L_0805) under the user's rule.

## Parts without a model

J1: bare programming pads, no component (as A's J1).

## Downloads to ask the user for (none made)

1. L8 Murata LQM21PN2R2NGCD (`https://www.murata.com/en-us/products/productdetail?partno=LQM21PN2R2NGCD`): the datasheet
   PDF (for the height T) and Murata's 3D model if offered (for X1 Murata only offered it through a SnapEDA plugin, which
   needs a login). Size not known. With T known: scale z to T / 1.25, or Murata's own model.
2. U7 onsemi FSUSB42UMX: the CAD model link on onsemi.com's FSUSB42 product page (probably a third-party portal with a
   login). Optional: KiCad's model is the same outline.
3. FB TDK MMZ1005Y601CT000: the MMZ1005 catalog from product.tdk.com, to confirm the 0.5 mm height (TDK probably offers
   no 3D model).
4. Same as A, not asked again: X1 (Murata, only via SnapEDA), U1 (TI, only via Ultra Librarian).

Decision for the user (not a download): P1's model is one grey solid; the real plug has a black overmold and gold
contacts; a coloured copy (as J3's on A) would need the user's OK under Hirose's no-modification terms.

## Doubtful

- L8's height (1.25 mm stand-in, not checked).
- U6: body scaled to the user's size, balls oval and 3-4 mil off, height unknown.
- U7: height scaled to the datasheet's nominal.
- P1: the tip on the model's stop (1.43 mm) rather than the drawing's reference 1.50; the A / B side rests on reading the
  drawing as third-angle.

Renders and checks (`work\D\views\m38\`): `top.png`, `bottom.png`, `angle_top.png`, `angle_bottom.png`, `side_left.png`;
`p1_angle_top_crop.png` (seam up), `p1_angle_bottom_crop.png` (HRS down); `sheet_top_ics.png`, `sheet_bottom_ics.png`;
`glbcheck_final.txt`, `build_final.log`. Helpers in the scratchpad's `m38` folder.

## Orchestrator's decisions (2026-11-25)

- Item 1 applied: the five capacitors carry the part-own C_0402_1005Metric model (`parts/top.yaml`, `parts/bottom.yaml`).
- Item 2: noted (the brief was wrong about L8 / R3; the drafter's choices are right).
- Item 3 (A's L8): board A is finished; a possible follow-up, not changed here.
- Murata's product page for L8 is rendered by script and could not be read by a page fetch (no T); L8's height, the
  optional downloads and P1's colouring are questions for the user.

## Addendum (m38, after the user's answers)

1. **P1 coloured copy** (`D/models/Hirose_CX60-24S-UNIT_coloured.step`): colours only. Hirose's single grey solid is now
   black (the insulators), with 672 contact faces gold and 362 faces nickel. Faces picked by position in the part's own
   frame: gold = every vertex within 0.105 mm across of one contact centre (+-0.25 + 0.5k mm) and inside the two contact
   rows (y 0.5-1.75): 672 faces = 24 contacts x 28; nickel = every vertex within 0.16 mm inside the plug's outline (the 0.15
   mm shell sheet) plus the rear ground tabs (|x| >= 3.0 mm and z >= 4.2 mm); black = the other 834 faces (inside the
   shell). The drawing's "overmolding line" cannot be followed: the model's outer skin is one continuous face front to
   rear, so the whole outside is nickel (a black rear band would need a geometry change). Colour: silver grey (0.65 0.65
   0.67; KiCad's 0.824 rendered almost white). Geometry check: GLB extents and contact positions as with the original.
   Render: silver shell and tabs, black insulator through the shell's windows, gold tails on the fingers; from the front a
   silver rim round a black mouth. Hirose's original kept unchanged (no longer used); the new INDEX.md row (size, sha256,
   rules) records the user's OK despite Hirose's no-modification terms; local only, never in git.
2. **L8:** KiCad's L_0805 model scaled z 0.72: 2.000 x 1.250 x 0.900 mm, centred and seated, terminals on the inner parts of
   both lands; the note cites Murata's product page (L 2.0 +-0.15, W 1.25 +-0.15, T 0.9 +-0.1 mm, read by the orchestrator in
   the user's Chrome).
3. **FB1-FB5:** the note cites TDK's product page (1.00 x 0.50 x 0.50 mm, +-0.05): KiCad's L_0402 matches.
4. **U7:** KiCad's UQFN-10 kept, scaled to 0.50 mm; onsemi's models open only in a third-party viewer: skipped, as the user
   allowed.

Other checks: C4 / C13 / C22 / C5 / C12 read 1.000 x 0.500 x 0.500 mm with their terminals on the P36 lands; td8's
`teardrops:` keys present in six footprint files and untouched; all 17 `model:` keys as decided. Renders
`p1_angle_top_crop.png`, `p1_angle_bottom_crop.png`, `p1_front.png`, `top.png`, `bottom.png`, `angle_top.png`,
`angle_bottom.png`; `glbcheck_add.txt`, `build_add3.log`.
