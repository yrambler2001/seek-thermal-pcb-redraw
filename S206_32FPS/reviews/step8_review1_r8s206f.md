# S206_full step 8 review 1 (reviewer r8s206f, 2026-12-03)

Frozen build `--work b8s206f` (the build before step 8b: `o8a`). Seen: the photos, the X-rays, the drawing (`view.py`,
`items.py`, `measure.py`, `trackcheck.py`, `innercheck.py`), the build's `drc.json`, `kicad-cli pcb render` / `export glb`
of the build's board (into my views folder), `frame.yaml`, `nets.yaml`, `exclusions.yaml`, `board.yaml rules`. Not seen:
the decision notes, the drafters' reports. Crops: `work/S206_full/views/r8s206f/`.

**Result: 1 wrong (W1), 0 doubtful, the rest ok.** W1 is the In2 teardrop at V027 (brief item 4), with the same track's
other end at V010 (no In2 teardrop at all): one re-drawn track fixes both.

## Wrong

### W1 -- In2.Cu, CAM_VCC16 track V010 -> V027: detached teardrop at V027, no teardrop at V010

- **Drawing:** the track (ids `TK012/1-3`) runs V010 (236.7, 192.3) -> (231.7, 192.3) -> one 45-degree diagonal ->
  (83.5, 340.5) -> V027 (88.9, 340.5). The diagonal lies on x + y = 424.0. V027's centre is on x + y = 429.4 and V010's on
  429.0, so the diagonal passes **3.82 mil** from V027's centre and **3.54 mil** from V010's. At both ends the diagonal
  stops inside the pad (5.4 / 5.0 mil from the centre, outside the hole) and a short stub inside the pad (5.4 mil
  horizontal at V027, 5.0 mil horizontal at V010) makes the join.
- **What KiCad makes of it** (readback of the filled board):
  - V027: one In2 teardrop of 10.3 mil^2 at x 92.7-97.2, y 326.8-330.7. That is a bump on the diagonal **11.5 mil from
    V027's centre, about 4 mil outside its pad**, and it touches nothing. Crop `v027_In2_fill.png`.
  - V010: **no In2 teardrop at all.** Every other In2 via that has a track has one (V003, V008, V012, V015, V016, V022,
    V026, V029-V031, V033, V034, V036, V037, V040, V043, V044, V046, V048, V054, V055: each 0.1-1.4 mil from its via
    centre). Crop `v010_In2_fill.png`.
  - Both builds (o8a and b8s206f) are the same here. Step 8b did not cause this.
- **Suggested change (the clean form):** draw the track as **path `[V010, [236.7, 192.7], V027]`**, one entry, w 2.76: a
  0.4-mil stub inside V010's pad, then one exact 45-degree run (dx -147.8, dy +147.8) that ends on V027's centre. The
  trunk moves 3.8 mil south-east (onto x + y = 429.4). That is allowed: In2 is a supposed layer, and the X-ray has no line
  to keep it on (see below). Both ends then meet their via centre, like V040 / V048 after this step, so KiCad's normal
  teardrops form at both vias.
  - Checked on the drawn board (geometry): copper gap to the CAM_VCC14 diagonal `TK011/2` 8.41 (now 12.23); nearest
    other-net holes V014 21.6, V012 22.4, the TH2 hole 29.3, H2 80 from the run. No new DRC item expected.
  - Equivalent form: `[V010, [237.1, 192.3], V027]`.
  - **Do not** turn V027's teardrops off instead. The flag is per via, so it would also remove V027's two B.Cu teardrops
    on the 8.66 rails, and those match the photo.
- X-ray along the run (`xr_tk012.png`, `xr_tk012_bare.png`): the only grey diagonal band near it lies on x + y ~ 400-405.
  That is the In1 FLAG+ channel (`TJ001/2`, x + y = 400), 13-17 mil north-west of the track. It is not an In2 line.

## Checked and right

### 1. DRC (`drc.json` of b8s206f, KiCad 10.0.8)
- **0 violations, 0 unconnected, 4 excluded.** The 4 excluded are exactly EXF01-EXF04 (via_dangling at V023, V044,
  V054, V056). The project holds those 4 exclusions and no others.
- o8a had 1 more item: a hole_clearance of 5.62 (the In2 CAM_VCC2 track past V024's drill). **It is gone.**
- Ignored checks are the project's usual ones: missing courtyard, track not centred on via, tuning profile, the 2
  footprint-filter / type checks.

### 2. Step 8a: rules, exclusions, the U3 teardrop flag
- **Rules** in the build's project match `board.yaml rules`:
  - clearance 3.94 (net class too);
  - edge 21.4, hole-to-hole 13.5, hole clearance 7.5;
  - text 12.5 / 3.0;
  - min track 2.7, min via 15.0, min hole 5.9.
  
  The custom rules file is identical to o8a's.
- **Photo checks of the rules:**
  - **Hole-to-hole.** The V002 / V005 drills measure on the photos (`measure.py circle`) at B.Cu (640.60, 38.02) /
    (644.35, 57.81) and F.Cu (641.80, 38.58) / (645.10, 58.14). That is 14.14 (B) / 13.84 (F) edge to edge with d 6.0;
    drawn 13.91, rule 13.5.
  - **Edge.** The B.Cu pour's top-left corner on the 225-degree ray reads 21.07 raw (`edges`) against the drawn 21.53
    on that ray (board minimum 21.44, rule 21.4).
  - **Text.** The 14 designators are 13.0 x 12.5 / 3.1.
  - **Hole clearance.** Every copper item of another net is now at least **8.21** from a hole (TK007/4 vs V028; 8.28
    vs V020), against the rule's 7.5.
- **Exclusions:** each is a real via, and the faces show what the notes say. Crops `ex1-ex4_*`, each on F.Cu, B.Cu and
  the X-ray.
  - EXF01 **V023** MISO (564.9, 326.2):
    - B.Cu: joined by its track, ring against P3.14 (same net).
    - F.Cu: its own ring in a closed pour clearance, with no joining copper. The note's "no copper on F.Cu" means no
      joining copper; the via's ring itself is there, as drawn.
    - X-ray: a barrel inside a dark ring, so no inner copper joins it.
  - EXF02 **V044** U3_4 (400.8, 437.5):
    - Closed clearances on both faces: F ring in the pour gap; B ring d 14.86 in a gap d 33.98 (`circle`).
    - X-ray: a barrel in a dark disc d ~38.
  - EXF03 **V054** FLAG+ (164.7, 539.2): bare rings in closed clearances on both faces; X-ray barrel.
  - EXF04 **V056** FLAG+ (400.5, 559.2): F ring with the plugged hole and B ring, both in closed clearances; X-ray
    barrel.
- **U3's bond lands have no teardrops.** In the board file the 18 U3 pads carry no teardrop block. The 12 F.Cu teardrops
  are all at vias (x 211-275). The nearest to the row is V034's, toward U3.2, and it ends at x 275.3; the lands start at
  281.08. No flare at any land, and the same in o8a.

### 3. The supposed In2 tracks CAM_VCC2 (V034 -> V048) and CAM_VCC14 (V012 -> V040)

Before / after crops on the X-ray: `in2_west_xray_o8a.png`, `in2_west_xray_b8s206f.png`, `xr_n_*.png`, `xr_s_*.png`.

- **New paths**, all segments exactly 0 / 45 / 90 degrees (off-45 0.000 on every segment):
  - CAM_VCC2: V034 -> (259.9, 331.0) -> (223.9, 295.0) -> (203.2, 295.0) -> (146.0, 352.2) -> (146.0, 419.3) -> V048.
  - CAM_VCC14: V012 -> (205.5, 239.7) -> (117.0, 328.2) -> (117.0, 377.3) -> V040.
- **Joins:** `innercheck` gives the same result on o8a and b8s206f: 12 joined (2: V012-V040; 4: V034-V048), 0 open,
  0 EXTRA JOIN, 0 loose.
- **Clearances** (geometry of the drawn board; no DRC item left):
  - CAM_VCC2:
    - TK007/4 runs midway between the GND vias V020 / V028: 8.28 / 8.21 to their holes.
    - TK007/3 at y 295 sits in the middle of the allowed band between V016's In2 pad (copper 6.47) and V021's hole
      (10.12). The band is y 292.5-297.6.
    - TK007/2 runs midway between V025 / V018: 11.95 / 12.10.
    - TK007/5 at x 146 lies halfway between CAM_VCC14 (x 117; copper 26.2) and the GND column (24.3 to the holes).
  - CAM_VCC14: V014's hole 10.5-10.8 away; copper gap to CAM_VCC16 12.23 (o8a had 7.28).
- **Why the detour north is needed** (measured on the drawing): the old corridor south of V024 / V025 cannot meet both
  limits at once.
  - From V024's hole: 7.5 + 1.38 puts the track centre at y >= 344.3.
  - From V030's ARESET_N In2 pad: 3.94 + 1.38 puts it at y <= 344.1.
  - The gap between V021 and V024 is 16.9, and the track needs 17.76.
  
  So the first path that fits is the y 295 gap between V016 and V021, which the drafter used.
- **The X-ray shows nothing against the new paths:**
  - TK007/2 / TK007/3 cross the black all-layer clearance blob round the V016-V034 via group, as the old run at
    y 342.4 did. No light line marks either route. The unchanged In2 runs inside these blobs (TK007/1 at x 259.9,
    TK005/1, TK006/1) show no line either, so the X-ray cannot show a 2.76-mil In2 trace there.
  - TK011/3 (x 117) and TK007/5 (x 146) run along the light bands between the grey pockets of the B.Cu cap column.
  - The diagonals cross only pour-light areas or the grey bands of that column.
- The In2 teardrops at V040 / V048 now follow the new directions and touch their pads (`td_V040.png`, `td_V048.png`).
  V034 / V012 are unchanged.

### 4. TH1 / TH2 inner pads
- TH1 (FLAG-) and TH2 (FLAG+) each have an **In1 pad**: area 2870 mil^2, d 60.45 as a polygon (60.5). Each sits where
  the In1 track TJ004 / TJ001 leaves the hole centre. There is no In2 pad (no In2 FLAG track leaves them). No teardrop,
  because round PTH pads have none on this board, the same as on F / B.
- **The In1 plane is unchanged.** The fill is geometrically identical to o8a's; the anti-pad radius is 37.6 on every
  15-degree ray round both holes in both builds, a 7.35 gap to the new pad.
- X-ray (`measure.py circle XRay`): the dark ring round TH1 / TH2 has inner r 27.3 / 26.9 and outer r 38.0 / 38.6. The
  drawn anti-pad (37.6) lies inside it, and the B.Cu gap d ~78 makes the outer edge. Consistent (crops
  `th_TH*_xray_in1*.png`).

### 5. 3D models
Renders `r3d_top.png`, `r3d_bottom.png`, `r3d_iso_top.png`, part crops `r3d_*_bottom.png`, `r3d_U3_top.png`. GLB
geometry is taken in board mil (origin = the board origin).

- **Files** (sha256) are equal to the `sensors_common/models/INDEX.md` entries and to B's copies (die, shutter): P3
  07cc3bdb..., U3 02936ca0..., shutter 4de1c6c2.... Every bottom part is on the bottom (z -0.085 .. -0.59 mm) and U3 /
  the shutter are on top.
- **U3** (the user's 18-wire die):
  - **Stitches.** The 18 stitch ends lie at x 284.7-286.2, on the lands (x 281.08-293.92). The photo's wedge marks are
    at ~286-290. The drift along the row from the land centres is **-1.40 .. +1.17 mil** (mean -0.23; stitch pitch
    0.2331 mm vs the lands' 0.2292). This is the known pitch mismatch; B was +-1.26.
  - **Pin 1.** The model's 18 die pads match the photo's irregular die-pad pattern (`measure.py cut F.Mask` at
    x 324.5) within +0.1 .. +0.6 mil in y (mean +0.28), so pin 1 is the right way.
  - **Die position.** The model's die pads sit 1.9 mil east of the photo's (326.1 vs 324.1-324.2). The die body
    (x 319.4-469.0, y 217.1-394.2) lies inside the photo's dark die square (left line ~318.8, right 470.2, top 214.3,
    bottom 396.6). The die waits for the user's B variant: **known**.
- **Shutter** on TH1 (pin 1 = TH1 = FLAG-):
  - **Pins.** The parts of the pins below the board centre on (78.70, 554.00) and (117.95, 239.12), 0.24 mil from TH1 /
    TH2.
  - **Paddle.** The plate (x 328.6-474.6, y 239.6-427.6, z 3.795 mm) is over the die, 0.535 mm above U3's cap
    (3.260 mm). The wires reach 2.467 mm.
  - **Under the frame** (x 1.5-195.1, y 199.5-593.5): only tented vias and the pour; no part (U3 starts at x 284.7).
  - **The shutter photo.** Its paddle aperture (`circle F.Mask@Shutter`: centre (419-420, 317), d 96-102) sits about
    (+14, -7) mil from the model's (405.2, 324.4, d 98.4). The photo's pin tops sit ~+33 mil in x from the holes at
    ~7 mm height, so this is the camera's tilt (~+12 mil at the paddle's height), not a placement error.
- **P3** (Hirose's DF40C-24DP-0.4V(51) STEP, unchanged):
  - **On its lands.** It is centred (638.4, 318.5), with 14 tails per row at y 216.1, 231.85 ... 420.85. Those are the
    14 lands per row, 12 contacts plus the MP tabs, within 0.03 mil. The tail feet (x 579.9-592.6 / 684.1-696.8) are
    on the lands (572.4-609.9 / 666.8-704.4).
  - **Body length.** The housing (y 194.1-442.9) reads ~6 mil longer per end than the fitted plug's outline on
    B.Mask@Parts (~200-437). That is the manufacturer's model, kept unchanged by decision: ok.
  - Info: the STEP's internal solid name is "DF40C-30DP-0.4Vnew" (Hirose's base name). It has 28 tails, which fit the
    24 contacts + 4 tabs.
- **U2:** the closest model, OnSemi XDFN4 1.0 x 1.0, z -90. It is centred on the pads (594.4, 95.9). The model's pin-1
  dot is at U2.1 (581.07, 76.79), next to the printed dot (`r3d_U2_bottom.png`).
- **R2 / R3** (R_Array_Convex_4x0402), **R5** (R_0402) and **C1-C7, C9** (C_0402): each body is centred on its lands
  within 0.1 mil (bounding boxes) and lies across both lands.
- **No model:** J1 (unfitted), TH2 (the shutter sits on TH1), H1-H3, as decided.

### 6. Nothing else moved
- **Readback o8a -> b8s206f.** Only these changed:
  - the models of 15 footprints;
  - TH1 / TH2's pads gained In1;
  - TK007 / TK011 were re-routed;
  - the In2 teardrops at V040 / V048 were re-made;
  - the In1 fill lost one point, with the same geometry.

  Labels, graphics, mask, other pads, vias and tracks are identical.
- **Copper geometry per layer:**
  - F.Cu and B.Cu: added 0.00 / removed 0.00 mil^2.
  - In1: only the two TH pads.
  - In2: only the two tracks and the two teardrops.
- **trackcheck F.Cu / B.Cu:** identical output on both builds. F.Cu has 13 joined plus the known F1 / F5 join through
  V014's neck (S3c); B.Cu has 23 joined, 0 open, 0 loose.
- **zonecheck** was not re-run: the changes are on the inner layers, which have no photo, and the outer copper is
  geometrically identical to o8a.

## Known / zoom-level (not findings)
- U3: stitch drift -1.40 / +1.17 mil and the die pads 1.9 mil east of the photo's. The user's B variant is pending.
- **Shutter leads.** Below the board the model's leads are a flat 1.06 x 0.60 mm section in the 1.034 mm TH holes. The
  corners reach 0.09 mm past the hole wall; it shows only on a zoomed bottom view. This is the user's model, as on B / C.
- P3's housing is ~0.15 mm longer per end than the photo's outline (the manufacturer's model).
- The shutter photo's paddle is offset by the camera's tilt, as above.
