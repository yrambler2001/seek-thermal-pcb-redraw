# Pinched pour spokes: fixer sp1 (2026-12-10, the user's "fix it")

Opus fixer sp1. Three GND pour spokes were drawn narrower than the photo shows, because a neighbouring via's relief
keep-out (the gap ring of a `join: spokes` relief) cut into them (SENSORS.md "G5 results", "Found, for the user's
review"). All three are now drawn at their photo width from the pad / ring to the pour, in the faithful build and in
both fab sets. Nothing else on either board moved. Units mil, board frame (x right, y down). Private builds only
(`--work sp1`, `sp1_jlcpcb`, `sp1_pcbway`, the unchanged baseline `sp1_0`, the tool check `sp1_reg`). Nothing
committed.

## What the photos show, and the method

At all three spots the photo shows the same thing: the spoke runs whole, with straight edges, across the
neighbouring via's relief gap. That via's bare lens ends at the spoke's edge. The drawing let the neighbour's relief
keep-out run over the spoke. This is the case board B met in step 6c (VE029's spokes through C10.2's / C9.2's pockets,
`board.yaml relief_spokes_cross`). The user rejected that board-wide option for the sensor boards.

**No existing per-relief field can draw this:**
- A via's `gap` is one value all round. V059's, V026's and V005's free relief edges are at the standard radius
  (V059: rays at 30 / 60 / 300 / 330 deg read r 18.1-18.6, drawn 18.85), so a smaller gap would be wrong everywhere
  else.
- `spokes` are radial strips from the cutting via's own centre. Ending its lens at the neighbour's straight spoke edge
  would need an extra, invented spoke that the photo does not show. At V059 such a strip would also free a sliver at
  C6.2's SE pad corner.
- `round` only rounds the gap pieces' corners.

**The new per-join field `cross`.** It is `relief_spokes_cross` for one join's named spokes, so the neighbour's gap
stops at the spoke's edge by rule, not by a hand cut:

| File | Change |
|---|---|
| `tools/decisions.py` | `cross` is a new optional join field: `true`, or a list of the join's own spokes. It is checked: it only goes with `join: spokes`, and each item must be one of the join's spokes. |
| `tools/draw.py` | Passes `cross` into the plan, only when it is set. |
| `tools/kicad_build.py` | The named spokes, clipped to their own relief, are taken out of the other joins' keep-outs on that layer. A keep-out that a spoke does not overlap is left exactly as drawn. Relief zones are made after the join loop, in the same order. |
| `README.md` | "Decision file fields", joins.yaml: `cross` described. |

Boards without `cross` take the old code path. The regression builds confirm it (see the checks table).

## The three spots

| | S206_full F.Cu, V002 E spoke | S304_full B.Cu, C6.2 S spoke | S304_full B.Cu, C1.2 N spoke |
|---|---|---|---|
| Photo, raw | Otsu cuts across it at x 648.5-653: **7.21-7.52**. At 0.3 / 0.5 of the gap (`--thr 147`): 7.40 / 7.61. The centre is y 37.66-37.81, which is V002's y 37.7. | Cuts at x 150.7, middle (y 487.5-491.5): **4.64-5.38**, mean 5.0. Root at the pad (y 485.5-486.5): 6.1-8.4. Root at the pour row: 5.5-6.1. | Cuts at x 150.7, middle (y 281.5-285.5): **5.14-5.32**, mean 5.26. Root at the pad (y 286.5-288.5): 6.3-10.0. |
| Photo, design | **5.5** (masked face: see the note below the table). | **~5.0** (sanded face, offset 0). The drawn 5.3 is kept: 0.3 off is within the noise. | **~5.25**. The drawn 5.6 is kept (0.34 off, noise). |
| Where the neighbour's lens ends on the photo | At the spoke's lower edge (y ~41.4 raw, x 648-656). | Rays from V059 at 140 / 145 / 150 deg stay on copper from the pad to the spoke's left edge (x 148.4 / 148.2 / 147.2). At 130 / 135 deg they leave the dark lens at the spoke's right edge (x 153.15 / 153.48; drawn 153.36). | Rays from V026 at 210 / 215 deg stay on copper to the left edge (x 147.6 / 148.4). At 225 / 230 deg the dark lens ends at the right edge (x 153.60 / 153.40; drawn 153.52). |
| Cause | V005's relief JF19 (r 18.8 round V005 (644.8, 57.2); spokes E / S). Its N lens covered the spoke's lower part between V002's ring and x 652. | V059's relief JB11 (r 18.85). Its S lens's W end (below the W spoke, y >= 482.6) covered x >= 149.85-153.36 at y 484.65-489.5. | V026's relief JB05 (r 18.85, one W spoke). The upper W end of its gap covered x >= ~151.35 at y 284-289. |
| Before: faithful | **3.40** at x 649 (3.31 at (648.4, 37.1)). The spoke itself was drawn 4.33. | **3.20** at y 485.5 (x 148.06-151.26). | **3.43** at y 287 (x 147.92-151.35). |
| Before: fab sets (4-mil minimum) | The joint was lost: 0 at x 648.4-649, 2.68 at 650. V002 was cut from the F pour (v9sfz: trackcheck F.Cu 1 open). | The root was lost: 0 at y 485.5, 1.65 at 486.5. | The root was lost: 0 at y 287. |
| Change | `S206_full/decisions/joins/fcu.yaml` **JF17**: `spoke_w` 4.33 -> **5.5**, plus **`cross: [E]`**. JF19: note only. | `S304_full/decisions/joins/bcu.yaml` **JB19**: plus **`cross: [S]`**. JB11: note only. | The same file, **JB14**: plus **`cross: [N]`**. JB05: note only. |
| After: faithful and both fab sets | **5.50** from the ring to the pour (x 648.4: 5.57; x 656: 5.62). | **5.30** from the pad (y 484.65) to the pour row (y 494.95). | **5.60** from the pour row (y 277.8) to the pad (y 289.0). |
| zonecheck in a box around the spot, before -> after | Box (636-662, 28-48): MISSING 62 -> 42 mil^2. The two blobs left (19 / 23 mil^2, 2.1-2.2 thick) are the masked face's rim at the spoke's root; the class spokes V005 E and V004 S show the same 28 / 23 mil^2 blobs. EXTRA 0. | Box (140-162, 478-496): MISSING 5.9 -> 0. The EXTRA 4.6 at (141.9, 483.2) is C6.2's SW pocket corner: untouched, unchanged. | Box (140-162, 276-294): MISSING 9.0 -> 0. EXTRA 0. |

**V002's width on the masked face.** The board's masked F spokes all read wider than they are drawn. ws1 found 5.70
raw for the 4.33 class: the mask's rim on both edges. Near this corner they read wider still. So V002's spoke is
compared with spokes of the class measured the same way:
- The nearest one, V005's E spoke, has the same direction. It reads 6.25 / 6.32 raw (drawn 4.33).
- V004 N / S, V005 S, V006 N / S and V009 N / S read 6.1-6.9.

V002's E spoke reads 1.1-1.2 wider than V005's E spoke, so 4.33 + 1.15 = **5.5**. Other references give 5.4 (every
local spoke) to 6.3 (the board median of horizontal spokes), so 5.5 is a calibrated estimate.

**About the "1.6 mil" in the brief.** It was the width of the piece that the 4-mil fab sets lost (v9sfz `lost_j*.txt`:
"width 1.61"). The faithful joint was 3.31-3.40.

All notes have a dated sentence appended (2026-12-10, agent sp1, the user's "fix it"): JF17, JF19, JB05, JB11, JB14
and JB19. The notes on the cutting reliefs say that their lens or gap end now stops at the crossing spoke.

## Fill differences (filldiff.py: every changed piece at least 0.2 mil thick, all copper layers, every zone and teardrops)

**Faithful build** (`work/<B>` -> `drafts/sp1`):

| Board / layer | Piece | Centre | Area (mil^2) | Box | What it is |
|---|---|---|---|---|---|
| S206_full F.Cu, ZF01 | gained | (653.60, 34.85) | 7.20 | x 646.46-658.71, y 30.88-35.53 | The spoke's upper edge (35.53 -> 34.95) and its rounded flare into the pour |
| S206_full F.Cu, ZF01 | gained | (647.81, 39.79) | 23.48 | x 640.80-659.10, y 38.42-45.01 | The crossing of JF19 and the lower edge (39.87 -> 40.45). The part at x < 648.35 is fill over V002's own ring. |
| S304_full B.Cu, ZB01 | gained | (152.63, 287.00) | 9.47 | x 151.35-153.65, y 283.38-290.02 | C1.2's N spoke root. The part at y > 289.0 is over the pad. |
| S304_full B.Cu, ZB01 | gained | (152.50, 485.69) | 9.10 | x 151.24-153.36, y 482.75-489.26 | C6.2's S spoke root. The part at y < 484.65 is over the pad. |

Measured as real copper (fill, pads, vias and tracks together), the copper gained is:
- S206_full: +6.94 mil^2 at (653.8, 34.9) and +9.52 mil^2 at (652.7, 40.2).
- S304_full: +8.61 mil^2 at (152.6, 286.8) and +6.64 mil^2 at (152.5, 486.3).

No copper was lost anywhere.

**Fab sets** (`variants/<v>` -> `drafts/sp1_<v>`). JLCPCB and PCBWay are identical:

| Board | Gained piece (centre, area, box) | Copper gained |
|---|---|---|
| S206_full | (649.35, 38.36), 36.23 mil^2, x 640.80-659.20, y 30.87-45.13: the joint the 4-mil minimum had dropped | +21.86 at (652.2, 37.8) |
| S304_full | (151.61, 287.00), 14.02 mil^2, x 147.92-153.65, y 282.64-290.02 | +13.15 |
| S304_full | (151.35, 485.76), 15.11 mil^2, x 148.06-153.36, y 482.75-489.99 | +12.49 |

**Everything else** is slivers under 0.2 mil thick: fill edges and teardrop edges, at most 0.455 mil^2 per layer and
kind. This is kicad-cli's run-to-run noise: the unchanged baseline `sp1_0` against the shared build shows the same
slivers (up to 0.32 mil^2), and samecopper calls it identical.

**Zone outlines that changed** (samecopper "zone"): only the relief keep-outs of the changed joins:
- S206_full: `relief JF17` (346 -> 341 points: its E strip is now 5.5 wide) and `relief JF19` (256 -> 233 points: cut
  by V002's E spoke).
- S304_full: `relief JB05` (279 -> 268 points) and `relief JB11` (129 -> 118 points), each cut by the crossing
  spoke.

The keep-outs of JB14 / JB19 themselves are unchanged. The faithful build and both fab sets give the same result.

## The fab sets (variants)

- **S304_full `jlc_cw_C62` / `pw_cw_C62` removed.** These were the connection_width 3.2 exceptions for C6.2's
  pinched root. Without them, both variant builds give DRC 0 / 0. Each entry is kept as a YAML comment in
  `S304_full/decisions/variants/jlcpcb.zones.yaml` / `pcbway.zones.yaml`, with a dated removal line.
- **S206_full:** V002 is joined to the F pour again in both fab sets. trackcheck F.Cu on `sp1_jlcpcb` /
  `sp1_pcbway` gives 13 joined, 0 open; v9sfz had 12 joined, 1 open (V002). The F1 / F5 extra join is the faithful
  build's own, as before. No S206 variant rule referred to V002's F spoke. The In1 rules `*_necks_In1` (the supposed
  V002 / V005 In1 joints) are untouched.
- **Fab notes** (`<B>/decisions/fab.yaml`, the PCBWay and JLCPCB "Tracks ..." lines), with a dated comment above
  `notes:` keeping the old text:
  - S304_full no longer says "except C6.2's S spoke root, 3.2 mil ...".
  - S206_full no longer says "V002 loses its F.Cu spoke at the 4-mil minimum ...".

## Checks (private builds)

| Check | S206_full | S304_full |
|---|---|---|
| `draw.py <B> --work sp1 --drc` | readback 0; DRC 0 / 0 (EXF01-03 excluded) | readback 0; DRC 0 / 0 (EXF01 excluded) |
| `--variant jlcpcb --work sp1_jlcpcb --drc` | readback 0; DRC 0 / 0 (EXF01-03) | readback 0; DRC 0 / 0 (EXF01), without `jlc_cw_C62` |
| `--variant pcbway --work sp1_pcbway --drc` | readback 0; DRC 0 / 0 (EXF01-03) | readback 0; DRC 0 / 0 (EXF01), without `pw_cw_C62` |
| `samecopper.py work/<B> work/<B>/drafts/sp1` (and each variant against `work/<B>/variants/<v>`) | edge, footprint, graphic, label, pad, track, via: IDENTICAL. zone: only relief JF17 / JF19. fills: ZF01 F.Cu at V002 only. DRC markers identical. | IDENTICAL except relief JB05 / JB11 and the ZB01 B.Cu fill at the two spots. DRC markers identical. |
| Baseline `sp1_0` (no change) against the shared build | IDENTICAL | IDENTICAL |
| `sch.py <B> --work sp1 --pcb-dir work/<B>/drafts/sp1` + `schcheck.py <B> --work sp1` | ERC 13 / 13 accepted, 0 left; parity 8 known, 0 left; netlist 32 / 32 same pads; names 0; lint 0 / 0 | ERC 1 / 1 accepted, 0 left; parity 4 known, 0 left; netlist 36 / 36 same pads (H2 pinless, as before); names 0; lint 0 / 0 |
| trackcheck F.Cu, S206_full | 13 joined, 0 open in sp1, sp1_jlcpcb and sp1_pcbway | - |
| Tool regression: A, B, C, D, S206_half, S304_half, S304_full_27 (`--work sp1_reg --drc` against each shared build) | **IDENTICAL on all seven.** S304_half shows only its known non-deterministic inner-flashing note; without `--drc`, S304_full_27 showed its known PZB_V015 / V018 ring-flat alternation. | |

## Crops

Each crop has four panels:
1. The photo, with the measured width marked.
2. The before build's drawn fill (`view.py --fill`: the real fill, cut by the keep-outs), with the narrowest width marked.
3. The after build's drawn fill, with the new width marked.
4. The fill difference (kept grey, gained blue, lost red; relief keep-outs magenta).

Files:
- `work/S206_full/views/sp1/sp1_s1_v002_spoke_FCu.png` and `..._FCu_jlcpcb.png`
- `work/S304_full/views/sp1/sp1_s2_c62_spoke_BCu.png` and `..._BCu_jlcpcb.png`
- `work/S304_full/views/sp1/sp1_s3_c12_spoke_BCu.png` and `..._BCu_jlcpcb.png`

Helpers and their outputs are in `work/sensors/sp1/`: `geo.py`, `filldiff.py`, `fillpic.py`, `crops.py`,
`spokes_raw.py` (a batch of `measure.py cut` across every via spoke of a joins file), `filldiff_final.txt` and
`samecopper_final.txt`.

## For the orchestrator

1. **Accept or review the tool change:** `tools/decisions.py`, `tools/draw.py`, `tools/kicad_build.py`, and the
   README field docs. It is needed for these three spots; the other seven boards are unaffected (identical).
2. **Rebuild S206_full and S304_full** (shared): `draw.py <B>`, and `--variant jlcpcb` / `--variant pcbway`.
3. **Re-run the schematic checks** on `out/<B>` with schcheck. The netlist is unchanged; the pair projects need
   nothing.
4. **Regenerate the fab sets:** `fab.py` for both boards (all 12 zips each: the copper changed at the spots, and the
   fab notes text changed), then gerbcheck and the review pages `out/review_<B>[-jlcpcb|-pcbway]/`. Optionally, fresh
   `out/<B>_draw` copies.
5. **Update the docs:**
   - SENSORS.md "G5 results": the S206_full row ("V002's F.Cu spoke lost at the 4-mil minimum") and the "Found, for
     the user's review" bullet.
   - SENSORS.md "Next steps": the open item.
   - The memory note.
   - The v9sfz / v9pzf reports stay as history.
6. **Commit.** Nothing else needs a rebuild.

## Unsettled

- **V002's spoke width.** 5.5 is calibrated against the class spokes beside it on the masked face; other references
  give 5.4-6.3.
- **C6.2 / C1.2 widths kept at 5.3 / 5.6.** The photo reads 5.0 / 5.25 across the middle, within the noise. The photo
  also shows the spokes' roots flaring (rounded pocket corners, 6-10 wide at the pad), but the cap column's pockets
  are drawn square (JB14 / JB19 have no `round`). That is the existing pocket style and was not changed here.
- **In1 (supposed) is untouched:** V002's and V005's spoke joints there are still pinched by JJ01-JJ03, and the
  documented `*_necks_In1` rules stay.

## Round 2 (2026-12-10): the user's review of the three crops

The user, verbatim: "img 1 - these are common vias why they are cut in half??? img 2 - that pad is cut on bottom right
- it has to be symmetrical left and right. img 3 also pad has to be symmetrical its top right is smaller than top left
wtf". Here img 1 = `sp1_s1_v002_spoke_FCu.png`, img 2 = `sp1_s2_c62_spoke_BCu.png` and img 3 = `sp1_s3_c12_spoke_BCu.png`.

The comparison base is the shared builds. The orchestrator rebuilt them with round 1 at 18:05-18:10, and samecopper
finds them identical to my round-1 builds `sp1`. The round-2 private builds are `sp2`, `sp2_jlcpcb` and `sp2_pcbway`.
My round-2 edits went into the working tree after the shared builds and fab sets were made (from 18:13).

### What was wrong in each image

All three were first of all a **fault in the picture, not in the copper**. `view.py --fill` never painted vias: it
drew them as outline circles only. It also painted pads, tracks and zone fills in different colours. So wherever a
neighbour's relief keep-out removes the zone fill over a pad or a via pad, that part showed in another colour or not
at all. Yet a keep-out never removes a pad or a via pad: they are copper.

To check the real copper, kicad-cli exported the round-1 build's own Gerbers and gerbonara rastered them (helper
`gcu.py`). The crops are `work/S206_full/views/sp2/sp2_gerber_v002_round1.png` and
`work/S304_full/views/sp2/sp2_gerber_c62_round1.png` / `..._c12_round1.png`:
- **img 1:** V002's ring is a full disc, copper edge r 7.56-7.62 on all 36 rays, apart from the E spoke. That is the
  drawn d 15.1; the photo's masked ring is d 15.65 raw, which is 15.2 after the ring offset -0.42. V005's ring is full
  too.
- **img 2:** C6.2's pad edge is at y 484.65 on both sides of the S spoke (x 141.2-148.06 and 153.36-160.2). The photo
  reads ~484.5-485.
- **img 3:** C1.2's top edge is at y 289.0 on both sides of the N spoke.

**Fix to `tools/view.py`:** with `--fill`, every copper item of a shown copper layer is now painted in one copper
colour: zone fills, pads, tracks and, new, via pads on their flashed layers. The outlines keep their colours per kind,
and mask views keep the pad colour. Every crop now shows the true copper. The before panels of the new crops show the
round-1 build this way: V002's ring is whole and both pads' shoulders are level.

**The real difference the true copper still showed (img 2 / 3) is the pocket corners.**
- On the photo, every spoke root in this cap column is rounded, at the pad end and at the far end. The pocket corners
  at the strip and at the pour rows are rounded too.
- Cuts across the W spokes read 4.9-5.7 in their middle. They widen to 7.4-9.0 at 0.5 mil from the pad and to
  7.8-11.1 at 0.3-0.5 mil from the strip (C6.2, C2.2, C4.2). C6.2's S spoke reads 8.4 at 0.85 from the pad; C1.2's N
  reads 10.0 at 0.5. The profile fits r ~3, the same radius as the board's own via petals (`round: 3.0`).
- The drafter had drawn the pockets square.
- On the right of each pad, the x 166 via's relief lens (r 18.85) also covered the place of the root's rounded corner.
  So once the pockets were rounded, only the left root would have been rounded: the asymmetry the user saw, now for
  real.

The column's hourglasses (C1.2-C2.2, C5.2-C4.2, C7.2-C6.2) had the same left / right difference. Their left roots
were square pocket corners. Their right roots were the via lens' r-3 ends, and the photo shows both roots rounded
alike.

### What I changed

**The cap column's pockets** (`S304_full/decisions/joins/bcu.yaml`; the same design element on all six caps, done the
same way everywhere):

| Join | Pad | Change |
|---|---|---|
| JB14 | C1.2 | `round: 3.0`; `cross` [N] -> [N, S] (S = the hourglass to C2.2) |
| JB15 | C2.2 | `round: 3.0`; `cross: [N]` (the hourglass to C1.2) |
| JB16 | C5.2 | `round: 3.0`; `cross: [S]` (the hourglass to C4.2) |
| JB17 | C4.2 | `round: 3.0`; `cross: [N]` (the hourglass to C5.2) |
| JB18 | C7.2 | `round: 3.0`; `cross: [S]` (the hourglass to C6.2) |
| JB19 | C6.2 | `round: 3.0`; `cross` [S] -> [N, S] (N = the hourglass to C7.2) |

The column vias' reliefs JB05 (V026), JB06 (V035), JB07 (V043), JB08 (V049), JB10 (V055) and JB11 (V059) got a note
only: their gap's W ends now stop at the caps' rounded spoke roots.

**S206_full JF17 / JF19:** a note only. The same tool rule now also rounds V002's lower root at the ring. That adds
0.13 mil^2 of copper at (648.1, 40.5); the rest of the change lies under V002's own ring.

**Tool:**
- `tools/view.py`: true copper with `--fill`, as above.
- `tools/kicad_build.py`: a join's `cross` mask now also carries the spoke's rounded roots. These are the gap corners
  that the join's own `round` gives back within `round` of the spoke, away from the relief's outer edge. The outer edge
  is excluded because there a neighbouring pocket carries on.
- `README.md`: the joins.yaml field text updated.

Board B's `relief_spokes_cross` path and every board without `cross` are unchanged. The seven other boards, built
`--work sp2_reg --drc`, are IDENTICAL to their shared builds. S304_full_27 shows only its known PZB_V015 / V018
ring-flat run-to-run alternation (0.42 mil).

### True copper gained, shared (round 1) -> sp2

Copper here is fill, pads, vias and tracks together; pieces at least 0.2 mil thick. Nothing was lost. Everything is in
the cap column (x 131-162, y 277-495), plus V002's root.

- **S206_full F.Cu:** 0.13 mil^2 at (648.1, 40.5), V002's lower spoke root. Both fab sets are the same.
- **S304_full B.Cu, 74.22 mil^2 in total** (fab sets 76.45):

| What | Pieces |
|---|---|
| Strip-side pocket corners | 14 pieces of 1.99 at x 131.2-134.5, each beside a W spoke's strip end or a pour-row corner: y 278, 295, 302, 329, 336, 366, 373, 401, 408, 437, 444, 472, 479, 494 |
| Pad-side W spoke roots | 12 pieces of 1.03 at x 138.6-141.4 |
| C1.2's N spoke | Roots (147.5, 288.4) / (153.9, 288.4), 1.03 each; pour-row corners (147.2, 278.4) 1.99 and (154.2, 278.3) 2.21 |
| C6.2's S spoke | Roots (147.7, 485.3) / (153.7, 485.3), 1.03 each; pour-row corners (147.4, 494.3) / (154.0, 494.3), 1.99 each |
| Hourglass roots, left | 0.32-1.03 each: (145.8, 308.6), (145.9, 322.6), (145.9, 379.1), (145.8, 394.5), (145.9, 450.7), (145.9, 465.3). Partly under the hourglass tracks, which sit 0.1-0.4 left of the pads' centres. |
| Hourglass roots, right | (155.3, 309.7) 2.42, (155.3, 320.9) 2.98, (155.2, 380.0) 1.75, (155.2, 394.2) 1.12, (155.1, 457.1) 4.49. The spoke's own strip edge (0.14-0.29 beyond the track) plus the rounded roots. |
| Pad / neck corners | (160.7, 290.8) 0.57, (160.7, 361.4) 0.56, (160.7, 412.1) 0.39, (160.9, 433.2) 0.57. The pocket corner between the pad's right edge and the via's 15-wide neck where no via lens covers it. The photo has copper there (C1.2's top-right edge ~290). |
| Slivers | Strip-edge slivers where two caps' pockets meet: (131.5, 351.0) 0.62, (131.3, 386.2) 0.46, (131.4, 423.0) 1.03 (thick 0.27-0.60; the neighbouring pockets' left edges differ by 0.1-0.3). The C5.2-C4.2 waist edge (154.9, 386.6): 0.61, 0.27 thick. |

The full list is in `work/sensors/sp1/cudiff_r2.txt`. Changed zone outlines (samecopper "zone"): only relief keep-outs
— the 20 pieces of JB14-JB19 (rounded) and JB05-JB08, JB10, JB11 (2), whose W ends stop at the caps' spokes (cut by
the cross masks). S206_full: relief JF19 only.

### How close to the photo

zonecheck on S304_full B.Cu, box (128-172, 274-498), `--tol 0.5`:

| Box | Shared (round 1) | sp2 |
|---|---|---|
| Whole column | MISSING 35 blobs / 84 mil^2, EXTRA 106 / 350 | MISSING 25 / 55, EXTRA 106 / 372 |
| C6.2 (128-172, 462-498) | MISSING 10, EXTRA 84 | MISSING 7, EXTRA 92 |
| C1.2 (128-172, 274-310) | MISSING 19, EXTRA 59 | MISSING 10, EXTRA 62 |
| V002 on S206_full | MISSING 54, EXTRA 0 | MISSING 54, EXTRA 0 (no change) |

- The MISSING copper that went is the photo's rounded corners, now drawn.
- The EXTRA that came is +0.5-1.5 at corners of pockets that the drafter drew ~1 mil smaller than the photo's. Those
  pockets already had EXTRA strips along their sides; that is not changed here.
- The drawn roots now flare like the photo's, a little less (r 3, the board's relief radius; the photo's blur reads
  them ~1 rounder):

| Spoke | Drawn after (true copper) | Photo |
|---|---|---|
| C6.2 S | 7.17 / 6.33 / 5.46 at 0.35 / 0.85 / 1.85 from the pad | 8.44 at 0.85, 6.12 at 1.85 |
| C1.2 N | 7.15 / 5.98 at 0.5 / 1.5 | 10.0 / 6.78 |
| C6.2 W, at the pad | 7.06 / 6.34 / 5.6 at 0.5 / 1 / 2 | 7.38 / 6.51 / 5.96 |
| C6.2 W, at the strip | 8.95 / 7.68 / 6.73 at 0.3 / 0.7 / 1.2 | 7.84 / 6.89 / 6.24 |

### Checks (round 2, private builds)

| Check | S206_full | S304_full |
|---|---|---|
| `draw.py --work sp2 --drc` and the `--variant jlcpcb / pcbway --work sp2_<v> --drc` builds | readback 0, DRC 0 / 0 (EXF01-03) x 3 | readback 0, DRC 0 / 0 (EXF01) x 3 |
| samecopper against the shared build / shared variants | Only relief JF19 and the ZF01 fill at V002 differ. DRC markers identical. | Only the relief keep-outs listed above and the ZB01 fill in the cap column differ. DRC markers identical. |
| `sch.py --work sp2 --pcb-dir ...` + `schcheck.py --work sp2` | ERC 0 left, parity 0 left, netlist 32 / 32, names 0, lint 0 | ERC 0 left, parity 0 left, netlist 36 / 36, names 0, lint 0 |
| Variant rules | Nothing to change | Nothing new (round 1 already removed `*_cw_C62`) |

### Crops

Each crop has four panels: the photo; before = the shared round-1 build, true copper; after = sp2, true copper; and
the true-copper difference (kept grey, gained blue, lost red, relief keep-outs magenta).

| Crop | Shows |
|---|---|
| `work/S206_full/views/sp2/sp2_s1_v002_FCu.png` | V002: the whole ring in both builds; the spoke 5.50 with both roots rounded |
| `work/S304_full/views/sp2/sp2_s2_c62_BCu.png` | C6.2: pad shoulders level; S spoke 5.30 with rounded roots; pockets rounded |
| `work/S304_full/views/sp2/sp2_s3_c12_BCu.png` | C1.2: the same; N spoke 5.60 |
| `work/S304_full/views/sp2/sp2_o1_c22_BCu.png` | C2.2 and the lower half of the C1.2-C2.2 hourglass |
| `work/S304_full/views/sp2/sp2_o2_c52_BCu.png` | C5.2 and the C5.2-C4.2 hourglass top |
| `work/S304_full/views/sp2/sp2_o3_c42_BCu.png` | C4.2 and the hourglass bottom |
| `work/S304_full/views/sp2/sp2_o4_c72_BCu.png` | C7.2 and the C7.2-C6.2 hourglass top |

The Gerber proofs of the round-1 copper: `work/S206_full/views/sp2/sp2_gerber_v002_round1.png` and
`work/S304_full/views/sp2/sp2_gerber_c62_round1.png` / `sp2_gerber_c12_round1.png`.

### For the orchestrator (round 2)

1. **Accept or review the tool changes:** `tools/view.py` (true copper with `--fill`; this affects every crop made
   from now on), `tools/kicad_build.py` (the cross mask's rounded roots) and the README field text.
2. **Rebuild S206_full and S304_full again**, faithful and both variants. The 18:05-18:10 shared builds and fab sets
   are round 1.
3. **Regenerate their fab sets**, run gerbcheck and remake the review pages.
4. **Update the docs:** SENSORS.md, the memory note.
5. **Commit.** Nothing else needs a rebuild.

**Unsettled:**
- The photo's roots read ~1 rounder than r 3 (blur, or the original's own radius). I kept the board's single relief
  radius.
- The pads' own convex corners are rounded on the photo (zonecheck EXTRA 4-7 mil^2 at the left pad corners) and stay
  square. They belong to the land type, not this task.

## Review correction (orchestrator, 2026-12-10, from review spr finding 3)

The round-2 copper gains listed for the three hourglass links (C1.2-C2.2, C5.2-C4.2, C7.2-C6.2) and the round-1 ->
round-2 total (74.22 mil^2) came from KiCad's readback without the teardrops: in the published Gerbers those roots were
already flared and near-symmetric under the teardrops of TB070-TB072, round 2 adds only slivers <= 0.25 mil there,
and the B.Cu total is 48.5 mil^2. The same applies to the gain figures in the JB14-JB19 notes. Copper unchanged by
this correction.

