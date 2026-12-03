# S206_half step 8 review 1 (reviewer r8s206h, 2026-12-03)

Frozen build `--work b8s206h` (the build before step 8b: `--work o8a`). Seen: the photos, the drawing (view.py, items.py,
measure.py, trackcheck / innercheck / zonecheck / maskcheck on both builds), the build's `drc.json`, readback and
`.kicad_pcb` (read only; kicad-cli render and GLB export into the views / scratch folders). Not opened: the decision
notes, the drafter's report, earlier reviews. Crops: `work/S206_half/views/r8s206h/`.

**Result: 0 wrong, 0 doubtful.** Every step-8 change sits where the photo (or, for the supposed inner copper, the
rule and the X-ray) puts it; nothing else moved; DRC is at 0 / 0 with only EX01; the 3D models sit on their lands,
pin 1 the right way.

## 1. DRC and the 8a rules

- `drc.json` (KiCad 10.0.8): **0 violations, 0 unconnected**; one unconnected item listed as excluded: U5.13 / U5.15
  (GND), EX01. o8a had 5 more (3 hole clearance at the supposed In2 tracks, 2 dangling stubs at lands 13 / 15): all gone.
- Project rules as stated: clearance 3.94 (net class Default too), edge 14.2, hole-to-hole 17.5, hole clearance 7.5,
  silk text 15.0 / 3.4, min track 2.9, min hole 7.8. Closest drills in the build: V027 / V024 17.83 (V028 / V026 17.91).
  Ignored checks only KiCad's usual ones (courtyard, track-not-centred-on-via, footprint filters / type, tuning).
- `ring_H1` (DRU): annular width min 0.0635 mm (2.5), condition `A.memberOfFootprint('H1')` only. H1 drawn pad 64.1 /
  hole 58.9 = ring 2.6. Photo B.Cu: `measure.py circle B.Cu 126.22 84.18` hole edge r 29.32 (d 58.6), ring outer r 31.97
  (d 63.9): raw ring 2.65 -- fits; F.Cu's ring is scorched (no clean reading, as known). Crops `h1_B.Cu_b8.png`,
  `h1_F.Cu_b8.png`.
- EX01 on the photo: land 15 has no trace on F.Cu (the green mask west of x 281 at y 251-255 is bare of copper, crop
  `u5_1316_wide_b8.png`) and its east end (310.2 raw, below) stops 6.4-6.8 short of the die edge (F.Cu `edges` along
  y 252-254.5: laminate -> die at x 316.99-317.08; at y 300 x 316.59): no copper join, as the exclusion says. Land 13 is
  joined by its F.Cu GND trace (trackcheck F.Cu: 13 groups joined).
- The die land type's teardrop flag: every U5 pad carries no teardrop block in either build (KiCad's default off); no
  teardrop zone at any bond land in b8s206h (zone fill diff below).

## 2. Lands 13 / 15 at their photo length (F.Cu, bare gold)

Drawn (readback): U5.15 x 281.06..310.60, U5.13 x 281.06..311.40 (y and widths unchanged; the other 16 lands
unchanged; the stubs TF015 / TF014, which ended at 310.23 / 311.13, are gone). Photo, `measure.py edges F.Cu 296 Y 318 Y`
(Otsu 157, levels 92 / 218; the bare reading offset +0.5 = +0.25 per edge):

| land | y of the cut | raw end | mean raw | design | drawn | diff |
|---|---|---|---|---|---|---|
| 15 | 252.0 / 252.6 / 253.25 / 253.9 / 254.5 | 310.27 / 310.47 / 310.19 / 310.10 / 309.99 | 310.20 | 310.45 | 310.60 | +0.15 |
| 13 | 270.1 / 270.6 / 271.1 / 271.6 / 272.1 / 272.6 / 273.1 | 310.76 / 310.81 / 310.82 / 310.69 / 311.12 / 312.02 / 312.40 | 311.23 | 311.48 | 311.40 | -0.08 |

- ok. Land 13's "slant" is the lower ~1.2 mil of its end (311.1-312.4 at y 272.1-273.1). On the zoomed crops
  (`land13_end_photo.png`, `lands1315_end_b8.png`) that light corner joins the out-of-focus bond wire that runs on east
  at y ~273.5-274.5 to its die pad, so part of it may be the wire, not copper; the upper half alone reads 310.77 raw
  (311.02 design), 0.4 shorter than drawn. Zoom-level either way: the square end at the mean is right at 1x.
- Mask: the F window holds both lands; `maskcheck.py F --box 275 240 325 290` identical on o8a and b8s206h.
- Clearances: the lands' ends are 8.6-9.4 from the supposed die-attach pour ZF02 (x 320): fine.
- Crops before / after / photo: `lands1315_o8a.png`, `lands1315_b8.png`, `lands1315_photo.png`.

## 3. The supposed In2 tracks moved for the 7.5 hole clearance

Readback diff o8a -> b8s206h (the only track changes besides the two removed stubs):

- **FLAG+ west of V006**: the vertical piece moved from x 288.46 to **x 287.0** (y 110..128); the diagonal from TH2's
  run keeps its line (x + y = 415, exact 45 deg, now ending at (287, 128)); the y-110 run starts at x 287. Hole
  clearance to V006 (300.46, 124.09; CAM_VCC2): vertical 6.55 -> **8.01**, corner 6.80 -> **8.57**, the y-110 run 8.64
  (unchanged). Nearest other-net In2 copper 72+ mil away.
- **CAM_DATA0 descent past V032**: the vertical moved from x 257.9 to **x 257.1** (y 363.5..487.8), both 45-degree
  ends kept exact ((231.26, 337.68) = V022 -> (257.1, 363.52); (257.1, 487.78) -> V044 (270.69, 501.37)). Hole
  clearance to V032 (270.60, 404.07; GND) 7.25 -> **8.05**; to V031's In2 pad copper (CAM_VCC2, d 17.9) 6.51; to
  TK008/1 (CAM_VCC2) 13.96.
- Joins: `innercheck.py --extra V006+V031` identical on both builds (14 numbers joined, 0 open, 0 extra, 0 loose; the
  same-net note H1.1 / V002 as before); trackcheck F.Cu / B.Cu unchanged (the B.Cu B1 + iso3 extra join is H1's
  decided solid join, the same in o8a).
- X-ray: no In2 band shows on either path -- the equalised X-ray reads one thin copper layer black. Around V006 the
  X-ray has a copper-free disc (x 284-313, y 108-141); the moved vertical runs on its west rim (o8a's ran further
  inside). Along the CAM_DATA0 descent the X-ray is dark between V031 and V032 (cuts at y 400 / 410: light only at the
  two vias); between U3's lands the light ridge at x ~251 (dark gaps at 243.5-246.4 and 256.4-257.5, `cut XRay 254 Y
  --dark`, y 455 / 470 / 485) is the B.Cu GND pour's web between U3.1's and U3.2's clearances (B.Cu crop
  `bcu_data0_b8.png`), not an In2 track. So the moves (1.46 / 0.8 mil) leave no X-ray path; ok. Crops
  `xray_flag_v006_{photo,o8a,b8}.png`, `xray_flag_diag_*.png`, `xray_flagplus_path_b8.png`, `xray_data0_*.png`.

## 4. TH1 / TH2 inner pads and the In1 anti-pads

- TH1 (FLAG-) and TH2 (FLAG+) now carry an In2 pad, d 60.9 (the 61 artwork), flashed on In2 where TK002 / TK001 leave
  their centres (`zone_layer_connections "In2.Cu"`, remove-unused on); no pad on In1. The In2 teardrops at the TH pads
  are the same as in o8a (no In2 fill difference). Other-net In2 copper >= 7 from the pads; DRC clean.
- In1 GND plane round TH1 / TH2: unchanged by step 8 (zone fill diff 0 there); anti-pad r 36.8 (hole 20.95 + the
  15.85 rule). X-ray `measure.py circle XRay` at TH2 / TH1: hole edge r 18.1 / 17.9, light ring to r 26.6 / 27.4, dark
  ring to r 38.3 / 37.7. The X-ray reads copper ~3-3.5 small per edge (hole 41.9 -> 36, pad 61 -> 53-55), so the dark
  ring's outer edge 37.7-38.3 fits copper at ~35-36.8 on the layers round the hole; ok. Crops `xray_TH1_b8.png`,
  `xray_TH2_b8.png`.

## 5. V026 (ARESET_N) teardrop off

- The via's position, size, drill, net and flashed layers (F, B, In1) are unchanged; its F.Cu / B.Cu tracks and
  In1 track TJ004 unchanged. Only its teardrops went: fill diff F.Cu -107.2 mil^2, B.Cu -100.5, **In1 -107.2** (the
  supposed In1 flare goes too: the same one-setting-per-via reason as B.Cu; known, not a finding), and the In1 GND
  plane fills +0.13 / +0.15 mil^2 beside it. zonecheck F.Cu: the thin MISSING strip along V026's NE track (a 2.5-thick
  edge reading) reaches 4.9 mil^2 further, onto the ring where the o8a teardrop was; zoom-level. Crops
  `v026_{F.Cu,B.Cu}_{o8a,b8}.png`.

## 6. Nothing else moved

- Readback diff o8a -> b8s206h: only U5.13 / U5.15, TH1 / TH2's In2 pad, TK001 / TK009 (above), the stubs TF014 /
  TF015 removed, the V026 teardrops, the In1 plane's 0.28 mil^2, and the 3D model entries. Vias, all other tracks,
  pads, labels, graphics, mask and outline identical. Zone fills: no other difference above 0.05 mil^2 (two B.Cu
  teardrop slivers +-0.06 at (586.7, 249 / 265): numeric).
- zonecheck F.Cu / B.Cu (whole board) on both builds: the same blobs and totals (F MISSING 18121 -> 18124: the V026
  strip; B identical but two +0.1 mil^2 at the potting).

## 7. 3D models (render top / bottom / angled, a close die view, GLB export per part)

Renders `r3d_top.png`, `r3d_bottom.png`, `r3d_angle_top.png`, `r3d_angle_bottom.png`, `r3d_bot_x1.png`; positions from a
GLB export (grid origin) in mil. Top models start at the mask surface (h 62.8 over the 59.45 board + copper), bottom
ones at -3.3 (the mirror): every body on its face.

- **U5 die** (user's 18-wire 0.233 mm, as is): all 18 stitches on their lands -- stitch x 284.9-289.0 (centre 286.9-287.0)
  inside x 281.06..293.52, y on each land's centre (+-0.00; 0.233 mm = the land pitch). Die body x 317.7-467.3,
  y 216.9-394.1 vs the photo's die west edge 316.6-317.0, east 467.5; the model's die pads land on the photo's pads
  within ~1 (crops `diepads_top_b8.png`, `diepads_bot_b8.png` with the model's pad centres marked). The photo's dark
  lid reads ~4 mil lower (222.8-398.6 at x 400): parallax of the raised lid; ok.
- **Shutter on TH1** (rot -89.809): its two leads sit in TH1 / TH2 at (-0.05, +0.37) / (+0.05, -0.37) from the hole
  centres; in the board the lead is 15.8 x 23.7 (max r 14.5 vs hole r 20.95). The paddle x 75.5-473.5, y 241.3-461.1,
  21 mil above the die's cap (h 149.4 vs 128.3); the photo with the shutter on (`shutter_photo.png`) has the paddle's
  top edge at y ~240 and its east edge at x ~470: matches. Frame base x 0-194.1, y 200.8-595.1: only TH1 / TH2 and flat
  copper under it, no other model. (Below the board the user's lead widens to 41.8 at h -12: the model as is.)
- **P3** Hirose DF40C-24DP-0.4V: 12 + 12 tails and the four MP tabs each on its land (y offset 0.00, tails inside the
  land length), base on the bottom surface, body 6.3 mm long, 1.14 mm high, centred on P3. (The STEP's internal mesh
  name reads "DF40C-30DP-0.4Vnew"; its geometry has 24 contacts: fine.)
- **Pin 1** (the model's mark, from the bottom render mapped to board coordinates): U2 dot (582, 84) by U2.1 (582.8,
  77.7); U4 dot (413, 519) by U4.1 (411.1, 495.8); U3 dot (235, 493) by U3.1 (239.3, 469.3). Right on all three.
- **U3** KiCad WSON-8 4x4 scaled (0.75, 1, 0.6707), rot -90: body 3.98 x 3.0 mm, 0.55 high, pin rows on its land rows
  (y +-57.6 inside the lands' 46.6-79.1); **U2** OnSemi XDFN4 1 x 1 (KiCad has no X2SON-4), 0.39 high; **U4** SOT-353,
  2.0 x 2.1 x 1.1; **X1** SG210 2.5 x 2.0 x 0.8 centred on its four lands (KiCad's SG210 numbers pin 1 at the corner
  opposite our X1.1, but the model shows no pin-1 mark from either side: ok); **R2 / R3** R_Array_Convex_4x0402 on their
  land rows; the 0402s (C 0.5, R 0.35 high) centred and turned with their parts; C11 / X1 under the potting placed.
- No model (as A-D): TP1, H1, H2, TH2 (the shutter spans both holes), MW1. R1 (DNP) carries the 0402 model; the
  render leaves DNP parts out.

## Checked and right (summary)

DRC 0 / 0 with EX01 only; the 8a rule values and the H1-only ring rule (photo ring 2.65 raw); EX01 on the photo; the
die land type's teardrops off; lands 13 / 15 at 310.60 / 311.40 (photo design 310.45 / 311.48); FLAG+ and CAM_DATA0
moved 1.46 / 0.8 mil with exact 45-degree ends, hole clearance 8.01 / 8.05, joins unchanged; TH1 / TH2 In2 pads where
the FLAG tracks leave, In1 anti-pads unchanged and consistent with the X-ray; V026: only its teardrops changed; nothing
else moved; all 3D models on their lands and faces, pin 1 right, stitches on lands, shutter leads in the holes and
paddle over the die.

No changes suggested.
