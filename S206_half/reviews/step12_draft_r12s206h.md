# Board S206_half steps 1-2: drafter r12s206h (2026-12-01)

Opus; ~449k tokens, 266 tool calls. The drafter's final report (saved by the orchestrator).

The private build (`draw.py S206_half --work r12s206h --drc`) has readback 0 differences and DRC 0 violations / 0
unconnected. The orchestrator's mid-task rule is applied (x and y scales measured separately, the `canvas` field, the
P3 land count, the unmasked photos); the outline and holes were re-measured and checked with `view.py` on both faces.

Files written: `S206_half/` README.md (CRLF), inputs.yaml, registration.yaml, frame_points.yaml, and in decisions/:
frame.yaml, board.yaml, outline.yaml, parts/holes.yaml, footprints/MH_PTH_42_61.yaml and MH_PTH_65_84.yaml. Scratch
scripts are in `work\S206_half\r12s206h\`, crops in `work\S206_half\views\r12s206h\`.

## Inputs

| Layer | Photo |
|---|---|
| F.Cu, F.Mask | 3_Top_No_Shutter (copper shows through the thin mask) |
| F.Mask@Shutter | 2_Top (shutter on) |
| B.Cu | 5_Bottom_No_Components_Sanded (bottom_flipped) |
| B.Mask | 4_Bottom_No_Components |
| B.Mask@Parts | 1_Bottom |
| B.Numbers | IMG_9527, warped |
| XRay | x_8055582098..., warped |
| *@Unmasked (5 layers) | the pipeline's unmasked stacks, from `sensor_inputs.py unmasked` (residual rms 0.02-0.23 px) |

- `kicad_layer_photo` follows B's pattern, with Edge.Cuts read from F.Cu.
- Every layer borrows the field with `registration: canvas`.

## Frame

**Scale (y axis, from P3's 0.4 mm pitch):**
- B.Mask gives 128.276 px per pitch = 320.69 +- 0.09 px/mm; B.Cu gives 320.80 +- 0.22. Combined: **320.705 +- 0.08**.
- The scan has no reading for this board; its estimate is 320.85 (the mean of the other four boards). That is 0.045 %
  off, more than the fit's uncertainty, so the pitch wins.

**Scale (x axis):**
- The only designed row along x is the 8-pin part's land rows at 0.8 mm: 256.32 +- 0.12 px = **320.40 +- 0.15
  px/mm**, which is -0.095 % from y.
- Put in as the linear field `canvas` (dx = -0.95 x / 1000; the origin does not move).
- This rests on the 0.8 mm pitch. If step 3 finds the part is not 0.8 mm, the field goes.
- The left 2 x 4 part (0.5 mm along y) gives 320.0 +- ~1, too coarse to use.
- Ellipse fits of the round rings read x 0.9-1.6 % larger than y. That comes from the lighting; not used.

**Other frame values:**
- **P3 has 2 x 14 = 28 lands**, not 24. Row spacing is 778 px = 2.43 mm.
- Rotation is **+0.025 deg**, the mean of the four long copper-pour edges over four photos.
- The die's 18 bond fingers are at 0.2327 mm (9.16 mil). That is not B's 0.229 mm, so they are not used for scale.
- The origin is the outline's bounding-box top-left, px (336.046, 226.003). P3 land R2 now sits at (688.01, 231.30).

## Registrations

| Photo | Points | Residual mean / max | Mirrored | Worst points (mil) |
|---|---|---|---|---|
| B.Numbers (IMG_9527) | 163 matched patches on a 35-mil grid (green dots skipped), started from SIFT | 21 / 68 um | yes | (355, 40), (636, 145), (566, 75) |
| XRay | 44 via barrels from B.Cu, matched to an X-ray via template | 17 / 56 um | yes | (226, 262), (157, 590), (494, 495) |

- **Numbers photo:** the residual over a 3 x 3 grid of regions is <= 2 px everywhere except the top-left ninth (5
  px). Fine for reading numbers.
- **X-ray choice:** x_8055... is the sharpest square-on view of the whole board. x_6b42... is the same view from the
  other side, x_0c79... is tilted, and x_1861... is cut off by the image border.
- **X-ray face offset:** the two board faces sit about 90 canvas px (~0.28 mm) apart in x. Component-side features
  appear about 0.12 mm left of their B.Cu position, sensor-side features about 0.16 mm right of their F.Cu position.
  An offset, not a scale difference. The via barrels register the board's mid-plane.
- **X-ray reading:** large air regions come out dark (most likely a 16-bit wrap), so the X-ray cannot tell solder
  from air.
- **Overlay crops:** `regN_whole`, `regN_p3`, `regN_tl`, `regN_bl`, `regX_whole`, `regX_p3_Bcu`, `regX_die_Fcu`,
  `regX_ml`.

## Outline: 730.83 x 644.73 mil (18.563 x 16.376 mm)

| Element | Geometry | Evidence |
|---|---|---|
| Top | y 0 | F.Cu +0.16, F@Shut -1.35, B.Mask +0.09, B@Parts -0.10 |
| Right | x 730.83 | F.Cu 730.65 (reaches the pipeline's cut), B@Parts 731.03 |
| Bottom | y 644.73 | F.Cu 645.0 / 644.5, F@Shut 644.3 / 645.7, B.Mask 645.0, B@Parts 643.0 (the component-side photos read about 1.5 mil higher) |
| Left | x 0 | F.Cu -0.34, F@Shut -1.46, B.Mask +0.72, B@Parts +0.34 |
| TL, TR, BL corners | one radius R 77.6 | median of 10 per-photo fits; per photo 73.3-81.9 |
| BR corner | R 89.3 | 85.9-93.4 per photo; 7-8 mil larger than TL on the same photo |

- On the unmasked photos the drawn edges sit on the board end within about 1-2 mil, and the arcs follow the
  corners. A colour fit on B.Mask@Unmasked gives TL 81.3, TR 71.8, BL 79.5, BR 87.5.
- B.Cu is not used for any edge: there is a dark side band beyond the laminate on every side.
- **Damage:** none on the edges or corners. The burnt areas are around holes H1 and H2, inside the board.
- **Tab remnants, not drawn:** a shallow recess on the bottom edge (x ~223-511, 5-6 mil deep), one on the right edge
  (y ~230-408, 2-7 mil deep), and a small dip on the top edge. The straight edges are drawn through them.
- What was first read as a protruding tab stub on the left edge is background, as the unmasked photos show.

## Holes (4; none unplated)

| Ref | At (mil) | Type | Hole / pad | Drill - ring offset | User number | Edge distance |
|---|---|---|---|---|---|---|
| TH1 | (116.46, 239.52) | plated, shutter coil lead | 41.9 / 61.0 | (+1.40, +1.06); B ring - F ring (+0.74, +0.82) | 9 | 95.5 from left |
| TH2 | (76.72, 553.65) | plated, shutter coil lead | 41.9 / 61.0 | (+0.48, +0.49); B ring - F ring (+0.65, +0.83) | 8 | 55.8 left, 70.1 bottom |
| H1 | (126.46, 83.10) | plated, burnt corner | 65.0 / 84 (doubtful) | no clean ring | none | 50.6 top |
| H2 | (651.73, 564.40) | plated, burnt corner | 65.0 / 84 (doubtful) | ring rough, ~(+1.8, -0.2) | none | 46.6 right, 47.8 bottom |

- **TH1 / TH2:** each ring sits in a closed copper gap on both faces (F 4.0 mil, B 6.3 mil), so there is no
  outer-layer net; the user's numbers point to inner-layer nets. Footprint `MH_PTH_42_61`.
- **Shutter leads:** the coil's two leads run towards TH1 and TH2. Their ends are out of focus on the shutter photo,
  about 30-40 mil from the holes. There are no lands under the coil on F.Cu, so the leads end in these two holes
  (the same kind as B's TH1/TH2).
- **H1 / H2:** both show a black solder ring on the parts photo (d ~83-100) around a light aperture (d ~48), with grey
  blobs on the component side. Read as plated holes that carried soldered lugs and were burnt when the lugs came off.
  Footprint `MH_PTH_65_84`.

## Other features (listed, not drawn)
- Vias: 44 found on B.Cu (d ~7.4); there may be more on F.
- Four-spoke via reliefs on the sensor side at the right edge, three of them.
- The grey epoxy blob over the large round area on the component side (d ~5.3 mm). In the X-ray it is a dark disc
  with a small component inside (five lands).

## Questions for the user (crops: photo | drawing | cross)
1. **H1 / H2 type and size** (`q1_H1_BParts.png`, `q1_H1_FCu.png`, `q1_H2_BParts.png`, `q1_H2_FCu.png`,
   `chk_holes.png`). Recommended: plated hole 65 / pad 84 for both, with H1 joined to the sensor-side copper pour.
   Alternatives: unplated holes; H2 drilled 88.8 as the X-ray shows; or the user knows what was soldered there.
2. **Tab remnants** (`q2_bottom_recess.png`, `q2_right_recess.png`, `q2_left_tab.png`, `q2_left_tab_B.png`).
   Recommended: straight edges with the recesses not drawn. The alternative is to draw them as measured.
3. **Corner radii** (`q3_corner_BR.png`, `q3_corner_BL.png`). Recommended: one R 77.6 for TL / TR / BL and BR at 89.3
   as measured. The alternative is BL as measured at 74.0.

For the orchestrator: the x field depends on the 8-pin part's pitch being 0.8 mm (the USON-class flash), which step 3
confirms or drops. No tool change is needed.
