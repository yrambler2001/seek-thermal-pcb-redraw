# Sensor boards G5: the user's 3D-model answers 7b and 8a, drafter m9s (2026-12-03)

The user's G5 answers (SENSORS.md, "G5 method: the user's answers"):

- **7b**: a coloured local copy of Hirose's DF40C-24DP STEP for P3, as A's J3 (black housing, gold contacts; not in
  git), on all five boards.
- **8a**: "place current model (sensor) as on real photos". The user's die models are kept. Each die body goes where
  the photo shows the die, and the wire stitches follow the model, not the lands.

**Result**:

- P3 uses the coloured copy on all five boards.
- Two dies moved:
  - S304_full_27's U3: +5.99 / +0.73 mil and turned 1.17 deg clockwise. That is +7.8 mil at the pad row (r8s27's D1).
  - S304_full's U3: -2.41 mil along the row.
- Three dies checked against their photos and kept, each off by less than ~2 mil: S206_full, S206_half (1.6-1.8:
  borderline) and S304_half.
- Every private build: readback 0 differences, DRC 0 / 0 with only the decided exclusions.

Units mil, board coordinates (top view, y down) unless mm is given.

## Files changed

- `sensors_common/models/Hirose_DF40C-24DP-0.4V_coloured.step`: new, not in git (`*/models/*` is ignored).
  - Hirose's original `Hirose_DF40C-24DP-0.4V.step` is unchanged: sha256 07cc3bdb..., the same as before.
- `sensors_common/models/INDEX.md`:
  - a row for the coloured copy;
  - the original's row now reads "kept unchanged, no longer used".
- `model:` fields only, one Edit per entry; the CRLF files are still CRLF:
  - `sensors_common/footprints/DF40C_24DP_P0.4.yaml` and `DF40C_24DP_P0.4_S27.yaml`: the file is now the coloured
    copy. Offset and rotate are unchanged. The source and note are updated, and the stale "would need the user's OK"
    is gone.
  - `SENSOR_23P_P0.24_S27.yaml`:
    - offset (-117.15, 1.69) -> (-117.88, -4.30);
    - rotate z 90 -> 91.17;
    - a STEP 9 note. The STEP 8 note is kept and marked superseded.
  - `SENSOR_23P_P0.24_S304F.yaml`: offset y 1.69 -> -0.72, with a STEP 9 note.
  - `SENSOR_18P_P0.229_S206F.yaml`, `SENSOR_18P_P0.233_S206H.yaml`, `SENSOR_23P_P0.24_S304H.yaml`: a STEP 9 note only
    ("checked, not moved", with the readings). Offset and rotate are unchanged.
- Helper scripts in `work/sensors/m9s/`:
  - `recolour_df40_24dp.py`: the coloured copy (adapted from A's m3 `recolour_df40.py`);
  - `df40_faces.py`, `df40_extra.py`: the face survey;
  - `stepdiff.py`: the entity-by-entity diff;
  - `die_probe.py`: a scratch copy of a build with the die model's transform replaced (and the shutter left out),
    then a GLB export and a top render;
  - `die_fit.py`: the die model from the GLB: top-face corners, turn, die-pad row, stitch vs land;
  - `glb.py` / `glbcheck.py`: copies of m8s's;
  - `crops.py`: photo | render with the die outline;
  - `p3_crop.py`: bottom renders and P3 crops.
- Probe folders `work/sensors/m9s/probe_*`: scratch only.

## Task 1: the coloured P3 (the user's 7b)

**The model's frame** (measured with `df40_faces.py`):

- 419 faces in one solid with one grey colour.
- The housing is 1.85 mm wide (x -1.78 .. +0.07).
- 14 contact positions per row along z (0.56 + 0.4k), each 0.15 wide. These are the 24 signal contacts plus the 4 corner
  contacts, which the catalog p.14 note 3 says are used as retention tabs.
- The only contact metal in the model is the 28 SMT tails outside the housing (y -0.65 .. -0.40), 12 faces each. The
  contacts' parts inside the slot are not modelled separately.
- Two housing faces (the slot's end walls at z 0.63 / 5.69) also lie within a contact's width. They are excluded by
  requiring each gold face to lie wholly outside the housing's sides.

**The rule**:

- gold = the 336 tail faces;
- black = the solid's own colour (every other face);
- the colours are A's J3 values: black 0.148 0.145 0.145, gold 0.859 0.738 0.496 (KiCad's library colours).
- Catalog p.5 (plug): housing LCP black; contacts phosphor bronze, gold plated.

**The file**: one COLOUR_RGB changed (grey -> black). 344 entities are appended: one colour and its styles, 336
STYLED_ITEMs and a presentation representation. A header comment says the file was changed at the user's request,
colours only, geometry unchanged, not to be redistributed.

- `stepdiff.py`: 13846 entities, 1 changed, 0 removed, 344 added.
- 671668 bytes, sha256 0a6aaa1ce6884c0ec8729bb8efd1987f0c07b22e890b7181ed13cd018bbc5253.

**Check** (kicad-cli GLB of each private build; `work/<board>/views/m9s/glbcheck_final.txt`). On all five boards:

- P3 is 6.320 x 2.970 x 1.140 mm, centred 0.00 mil on the 28 lands and seated on the bottom face.
- P3 has two materials: black (0.019 linear) and gold (0.709 / 0.504 / 0.21 linear).
- All 560 seated tail vertices are gold and on a land.
- Each build's `3dmodels/` holds only the coloured copy.
- Renders: `p3_bottom.png` (the black housing, gold tails on the lands), `bottom.png`, `angle_bottom.png`.

## Task 2: the dies placed as the photos show them (the user's 8a)

**Inputs**: every board's F.Cu photo is the sensor side's no-shutter photo. F.Mask is the same photo, and the die is
on it on all five boards. The @Shutter variants show the die covered (not used).

**Method**:

1. **The die's outline**, read with `tools/measure.py`:
   - `edgeline`: line fits along each edge;
   - `edges`: profiles across the silicon's outer edge;
   - `tools/view.py`: crops at 16-47 px/mil.
2. **The die body** is the silicon outline:
   - the outer edges of the pad strip, which the lid / array does not cover;
   - the far edge;
   - the array's edges where they continue the same line.
3. **The model's die** was read from each build's GLB (`die_fit.py`): the top-face corners, centre and turn.
4. **The rule**: move the die if it is off by more than ~2 mil.
5. **Crops** in `work/<board>/views/m9s/`, each pairing the photo with the kicad-cli top render (shutter left out),
   drawn with the green model outline (red dashed = before) and yellow crosses at the photo edges used:
   - `die_photo_render.png`: the whole die;
   - `corner_*.png`: 40 x 30 mil corners;
   - `photo_*.png` / `die_wide.png`: plain photo crops.

| Board / die | Photo die (silicon) | Model before | Off by | Done |
|---|---|---|---|---|
| S304_full_27 U3 (rot 90, row along x) | sides 228.1 / 464.6 at y 296-308 (6.01 mm); pad-side edge 291.79, far edge 488.92 at x 346; turned 1.17 deg cw (lines 1.12 / 1.25 / 1.16 / 1.15 / 1.24 deg); centre (344.55, 390.33) | centre (338.56, 389.60), not turned | +5.99 / +0.73 at the centre, +7.8 at the pad row; corners up to 2.4 from the turn | **moved and turned**: offset (-117.88, -4.30), rotate z 91.17 |
| S304_full U3 (rot 180, row along y) | ends 180.78 / 416.31 in the pad strip (array 181.83 / 415.70), centre 298.55; sides 299.73 / 497.11; no turn (0.0-0.2 deg) | y 182.85-419.07 (centre 300.96), x 299.95-496.81 | -2.41 along the row (die-pad row -2.35); across +0.04 | **moved** along the row: offset y -0.72 |
| S304_half U5 | ends 183.09 / 419.85, centre 301.47; far side 490.32 at y 300 (turned 0.66 deg ccw); pad side 294.0 (or 296.5, m8s) | y 183.05-419.27 (centre 301.16), x 295.07-491.93 | +0.31 along (pads +0.34); across 0.1-1.3; corners <= 1.4 from the turn | kept |
| S206_full U3 | ends ~216.8-217.7 / ~393.8-394.3 (centre ~305.5); sides 318.7 / 469.52 | y 217.07-394.23 (305.65), x 319.43-469.03 | <= 0.35 (pads -0.33) | kept |
| S206_half U5 | ends 218.5-218.95 / 395.35-395.43 (4.49 mm), centre 307.08; far side 468.48 | y 216.89-394.05 (305.47), x 317.70-467.30 | +1.6 along (pads +1.8, m8s); across ~0 | kept (borderline) |

### S304_full_27 U3: moved and turned

**Edges read on the photo**:

- The silicon's pad-side edge: a line through (353.83, 291.94) at 1.12 deg.
- The far edge, the dark array's end: thresholds 30 / 38 give 1.25 / 1.16 deg, y 488.92 at x 346.
- The array's left and right edges: 1.15 / 1.24 deg.
- The silicon's outer sides in the uncapped strip: x 228.1 / 464.6 (`edges` at y 296-308). That is 236.5 mil, the
  model's 236.2.
- So the photo's die is 6.01 x 5.01 mm, turned 1.17 deg clockwise (the mean of the four lines), centred at (344.55,
  390.33).

**The probe** gave the transform:

- The die centre in the land frame is (offset x, -offset y).
- KiCad's rotate z is + = clockwise from the top; the probe confirmed the sign.

**GLB of the final build**:

- Die top-face corners: (228.47, 289.51), (464.65, 294.34), (460.63, 491.15), (224.45, 486.32); turn +1.170 deg.
- At y 300 the photo's sides are 228.1 / 464.6, the model's 228.26 / 464.53.
- The pad-side edge at x 346: photo 291.79, model 291.91.
- The far edge: photo 488.92, model 488.81.
- The die-pad row centre (347.44, 298.80) sits about 1 mil from the photo's bond balls (~348.5, ~297.75). Before, it
  was 8.8 mil off.

**The stitches**:

- They now lie 8.37-8.41 mil right of their lands along the row: each sits wholly on the next land (stitch k on land
  k+1), and stitch 23 is beside land 23.
- STEP 8 foresaw this: the photo's wires lean ~8 mil, the model's drop straight.
- The brief accepts it as the user's choice, but it is visible at 1x in the 3D view.

**The array / lid**: the photo's dark array sits ~3.4 mil right of the model's cap. At y 396 its edges are 230.5 / 465.3,
the model's 226.3 / 462.6 (`corner_br.png`). Either the raised lid is seen slightly off vertical, or it is placed so.
The silicon die body is what was fitted.

**Shutter**: the paddle is still 0.53 mm above the cap.

### S304_full U3: moved along the row

- The silicon's ends (edgeline, pad strip x 301-320) agree with the array's ends and with the die-pad row (photo 297.59,
  model 299.94). The photo's die length is 235.5 mil (5.98 mm).
- Moved -2.41 mil (board y; rot 180: board y = part y + offset y). Across and the turn are unchanged.
- GLB: die y 180.44-416.66 (centre 298.55); die-pad row 297.53.
- Every stitch is now 2.41 along the row from its land centre:
  - each still touches only its own land;
  - the 0.05 mm box reaches 1.26 mil past the side of the 4.26-wide land.

### The three kept dies

- **S304_half**:
  - Along the row the die is within 0.3 mil.
  - The far side reads 1.6 inside the model's and turns 0.66 deg counter-clockwise. The array's top edge turns 0.73 deg
    the same way, its bottom 0.21.
  - The pad side depends on which edge is the die. A blue band at x 291.2-294 sits outside the edge implied by the die
    pads; it reads as glue, because the same die's pad-to-edge distance on S304_full is ~5.6. So the pad side is 294.0,
    or 296.5 as m8s read it.
  - Across, the die is 0.1-1.3 off.
  - The turn moves the corners by at most 1.4.
  - Everything is under the rule.
- **S206_full**: off by at most 0.35 mil.
- **S206_half**:
  - The photo's die reads 1.6 mil lower along the row. The die pads read 1.8 (m8s).
  - This is under the ~2-mil rule, but close.
  - Moving it would put the 1.77-mil stitch boxes ~0.9 mil past the sides of the 3.46-wide lands (`corner_tl.png` /
    `corner_bl.png`).

## Builds and checks

**Private builds**, `tools/draw.py <board> --work m9s<x> --no-photos --drc`: m9s206f, m9s206h, m9s304f, m9s304h, m9s27.

- No PROBLEM lines.
- `readback check: 0 differences` on all five.
- DRC 0 violations, 0 unconnected on all five, with only the decided exclusions:
  - S206_full 4;
  - S206_half 1;
  - S304_full 1;
  - S304_half 0;
  - S304_full_27 3.
- After the note-only edits, the three unchanged boards were rebuilt: still 0 differences.

**GLB checks**, kicad-cli `pcb export glb --grid-origin` on each final build (`glbcheck_final.txt`, `die_fit_final.txt`
in `work/<board>/views/m9s/`):

- Dies: 1.665 / 1.67 mm high, seated on the top face; the shutter's paddle 0.53-0.535 mm above the cap.
- Every other part as m8s's check found it.

## For the orchestrator / the user

1. **S304_full_27's stitches now sit one land over** (8.4 mil, on land k+1). This follows from placing the die body as
   the photo shows it. The user's earlier option (a model variant with the die pads ~0.2 mm right of the stitches)
   would put both the die and the stitches right.
2. **S206_half is borderline at 1.6-1.8 mil**: kept under the ~2-mil rule. It is a one-line offset change if wanted:
   offset y 1.77 -> about 0.1, the die 1.6-1.8 mil lower.
3. **The photo's lid / array on S304_full_27 sits ~3.4 mil right of the fitted silicon**, which the model (cap as long
   as the die) cannot show.
4. **The shared builds need rebuilding.** `out/<board>/` and m8s's drafts still carry Hirose's grey file and the old die
   placements. Rebuild them with KiCad closed. The fab variants build from the same land types, so they pick both
   changes up.
5. **The coloured copy is not in git** (Hirose's terms, as A's J3). Keep it out of anything shared.
