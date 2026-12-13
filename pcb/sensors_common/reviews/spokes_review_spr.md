# Pinched pour spokes: review spr (2026-12-10)

Opus reviewer spr, checking agent sp1's fix (`spokes_fix_sp1.md`, rounds 1 and 2) and the orchestrator's shared
rebuild (`work/schematic/orch/sp_shared2.out`). Check only: no decision, tool or `out/` file changed, nothing
committed. Private builds only (`--work spr`). Units mil, board frame (x right, y down).

**Method.** True copper is read from Gerbers, not from KiCad's readback:
- the published fab files (`out/<B>/fab/<set>/<B>_<set>_ENIG`);
- the original state: kicad-cli's export of agent sp1's unchanged baseline build `work/<B>/drafts/sp1_0` (faithful),
  and of the last variant builds before this change (`S206_full/drafts/sc3_after_j` / `_p`, `S304_full/drafts/rp2_jlcpcb`
  / `rp2_pcbway`).

Each source is rastered with `tools/gerber.py` (gerbonara) at 0.05 mil (crops) or 0.1 mil (whole board). It is
compared with the photo in view.py's own frame. Photo edges are read with `tools/measure.py` and grey profiles.

## Verdict on the user's three complaints

| Complaint | Verdict |
|---|---|
| img 1, "these are common vias why they are cut in half???" | **Resolved.** V002's and V005's copper rings were never cut. The published Gerbers, faithful and both fab sets, show V002's ring whole: edge r 7.55-7.63 on every ray, the E spoke and its two rounded roots apart (r 8.20 / 8.35). It is the same in the original. The cut look came from the old `view.py --fill`, which never filled via pads, so the part under V005's relief keep-out showed bare. The new `--fill` paints them, and the round-2 crop shows both rings whole. |
| img 2, "that pad is cut on bottom right - it has to be symmetrical left and right" (C6.2) | **Resolved.** C6.2's bottom edge is at y 484.65-484.70 on both sides of the S spoke, at x 143 / 145 / 156 / 158 / 160. The photo reads 484.5-484.8 on both sides. The S spoke's root is now symmetric about the pad centre 150.70: copper 147.15-154.25 at y 485 (3.55 / 3.55), 147.55-153.85 at y 485.5. The pour-row corners are also symmetric: 146.55-154.85 at y 494.5. Before, the root was 148.05-151.35. |
| img 3, "pad has to be symmetrical its top right is smaller than top left" (C1.2) | **Resolved.** C1.2's top edge is at y 289.00 on both sides of the N spoke (x 143-160). The photo's edge is also level, at 288.3-288.8 on both sides (left 288.5 / 288.6, right 288.3 / 288.6 / 288.8). The N root is symmetric about 150.715: 147.00-154.45 at y 288.7 (3.7 / 3.75), 147.40-154.00 at y 288.2. Before, it was 147.90-151.75. |

The same holds in the JLCPCB and PCBWay Gerbers. They are identical to each other at all three spots.

## Check 1: true copper against the photo

| Spot | Published Gerber (faithful = JLCPCB = PCBWay) | Photo |
|---|---|---|
| S206_full V002 E spoke, F.Cu | 5.55 wide (34.95-40.45) from the ring (x 648.6) to the pour. Both roots rounded alike: at 0.2 off the spoke edges the copper reaches 648.15 / 648.05. Ring whole. | 7.31-7.52 raw (masked face). V005's E spoke, a class spoke drawn 4.33, reads 6.04-6.21 raw the same way. So 7.4 - 1.8 = 5.6, which agrees with the drawn 5.5. The lens of V005's relief ends at the spoke's lower edge, as drawn. |
| S304_full C6.2 S spoke, B.Cu | 5.35 in the middle. Roots 7.15 / 6.35 / 5.50 at y 485 / 485.5 / 486.5. Pour-row end 8.35 at y 494.5. | 4.73-5.51 (mean ~5.1). The drawn 5.3 is within that range. |
| S304_full C1.2 N spoke, B.Cu | 5.65 in the middle. Roots 7.50 / 6.65 at y 288.7 / 288.2. Pour-row end 8.50 at y 278.2. | 5.08-5.22 across the middle (y 282-285), 6.32 at y 286.5. See finding 1. |
| C2.2 / C5.2 / C4.2 / C7.2 W spokes | 5.55 in the middle. Both ends now flare, symmetric top / bottom. At x 140.8 (0.3-0.6 from the pad): 7.25 / 7.25 / 7.55 / 7.00. At x 131.6 (0.1-0.4 from the strip): 9.4 / 9.4 / 8.75 / 10.4. Strip-side pocket corners rounded r 3. | The pocket corners are rounded, r ~3, on all four. |
| Three hourglasses (C1.2-C2.2, C5.2-C4.2, C7.2-C6.2) | Waist 9.0-9.15: 146.15-155.25, 146.15-155.10, 146.15-155.10, centred within 0.2 of the two pads' mean centre. Roots 13.2 wide at 0.3 from each pad: the teardrops of TB070-TB072, as before. | Waist 8.29-8.47 (pre-existing, unchanged). |
| x 166 column vias V026 / V035 / V043 / V049 / V055 / V059 | Rings whole: the copper edge is at r >= 7.75 on every ray. | Whole. |

Pad shoulders at every cap are level on both sides: e.g. C2.2 / C5.2 / C4.2 / C7.2 at x 143 / 145 against 156 / 158.
Each pad's own edges are unchanged from the original to the last 0.05 mil.

## Check 2: nothing else moved

Whole-board Gerber differences, keeping only pieces at least 0.2 mil thick (`work/sensors/spr/gdiff_*.txt`):

| Board / set | Copper gained | Copper lost | Where |
|---|---|---|---|
| S206_full faithful (sp1_0 -> published) | 16.3 mil^2, 2 pieces | 0 | Only V002's E spoke, F.Cu (x 647.8-658.7, y 32-43.3). In1 / In2 / B.Cu: none. |
| S206_full JLCPCB / PCBWay (sc3_after -> published) | 21.4 mil^2, 1 piece each | 0 | Only V002's joint, F.Cu. |
| S304_full faithful (sp1_0 -> published) | 64.0 mil^2, 44 pieces | 0 | All B.Cu, inside the cap column (x 131.4-161.3, y 277-495). F.Cu / In1 / In2: none. |
| S304_full JLCPCB / PCBWay (rp2 -> published) | 75.8 mil^2, 40 pieces each, the same pieces in both sets | 0 | B.Cu, cap column only (x 131.4-160.8, y 277.7-495.2). |
| Like-for-like kicad-cli export, sp1_0 -> shared `out/<B>`, all layers | | | F.Mask, B.Mask, both silks and both pastes are identical (xor 0.00). Copper differs only at the places above. |

The samecopper "2 / 28 differences" (`sp_same_*.log`, round 1 -> round 2, faithful and both variants) are all at
the intended places:
- **S206_full:** relief JF19's outline, and the ZF01 fill near (642.1, 41.5). That fill change (27.6 mil^2) lies under
  V002's own pad, except the 0.11 mil^2 of V002's lower root, which the Gerbers confirm.
- **S304_full:** 27 relief outlines (JB05-JB08, JB10, JB11 x 2, and the pieces of JB14-JB19), and the ZB01 fill in
  the cap column.
- In every log, pads, tracks, vias, footprints, labels, graphics and DRC markers are identical.

All sub-0.2-mil slivers elsewhere are export or raster noise. The fab Gerbers against the shared board's own export
also differ only by slivers (no piece at least 0.2 mil thick).

## Check 3: tools

- `tools/decisions.py`: the `cross` checks are right. It only goes with `join: spokes` that has spokes, each item must
  be one of the join's spokes, and compass names or angles both work.
- `tools/draw.py`: `cross` is passed as spoke indices in `_spokes` order, the same order as the plan's `spokes`.
- `tools/kicad_build.py`, correctness:
  - Boards without `cross` take the old path: `r` is the same value, only computed earlier, and the zones are made in
    the loop as before.
  - Board B's `relief_spokes_cross` path is unchanged.
  - With `cross`, every relief is deferred and then made in the same order, and only keep-outs that a mask overlaps are
    changed.
  - The mask is the strip clipped to the own hull, plus the given-back fillets within `round` of the spoke, inside the
    hull deflated by `round`, minus the own rounded ring. It also covers the own land near the spoke, which only lets
    fill onto the own pad: no change in true copper (as at V002, 27.6 mil^2 of fill, 0.11 of copper).
- Regression, built privately with the current tools against shared builds from 2026-12-07, which used the old tools:

| Board | Build | samecopper against the shared build |
|---|---|---|
| D (`--work spr --drc`) | readback 0; DRC 0 / 0 (12 excluded) | IDENTICAL. Fills within 0.005 mm, largest edge 0.073. |
| S304_full_27 (`--work spr --drc`) | readback 0; DRC 0 / 0 (3 excluded) | IDENTICAL. Fills within tolerance, largest edge 0.115: the known ring-flat variance. |

- `tools/view.py`: see finding 4.

## Check 4: variants

- `sp_shared2.out` gives DRC 0 / 0 for S304_full JLCPCB and PCBWay. The only marker is the excluded via_dangling
  (EXF01, U3_4). There is no connection_width finding at C6.2.
- `jlc_cw_C62` / `pw_cw_C62` are only YAML comments now. The published fab notes say "copper connections 4 mil
  minimum." with no C6.2 exception, and the S206 notes no longer mention V002.
- The joints are at full width in both sets:
  - V002: 5.55 (5.65 at the ring).
  - C6.2 S: 5.35, root 7.15.
  - C1.2 N: 5.65, root 7.50.
- S206_full's three excluded markers are the old via_dangling ones (FLAG+, U3_4, MISO).

## Check 5: records

- The `git diff` text, `spokes_fix_sp1.md`, the new SENSORS.md / SCHEMATIC.md lines and the fab notes contain no
  usernames and no local paths.
- sp1's helper `work/sensors/sp1/gcu.py` has an absolute path, but `work/` is git-ignored.

## Findings

1. **minor**: `S304_full/decisions/joins/bcu.yaml` JB14, C1.2's N spoke. It stays 5.6 wide. The photo reads
   5.08-5.22 across its middle (sp1 read 5.14-5.32), so the drawn spoke is 0.35-0.5 wider over its whole length. sp1
   kept 5.6 as "within the noise" and listed it as unsettled. C6.2's S spoke (5.3 against 4.7-5.5) is within the
   noise. This is not a pinch and not the user's complaint; it is the user's call whether 5.6 -> ~5.2. Crop
   `spr_c12_BCu_faithful.png`.
2. **minor** (accepted as zoom-only): the cap column's spoke roots are drawn r 3; the photo reads them about 1 mil
   rounder. C6.2 S: photo 8.4 at 0.85 from the pad (sp1's reading), drawn 6.35. C1.2 N: photo 6.3 at y 286.5, drawn ~5.7. Both sides
   are alike, so the symmetry the user asked for holds. sp1 kept the board's single relief radius.
3. **minor**, records: `sensors_common/reviews/spokes_fix_sp1.md` round 2 ("What was wrong", "True copper gained", the
   "Hourglass roots" rows), and the round-2 notes of JB14-JB19 ("so its right root is rounded as its left one: the
   via's lens no longer cuts it").
   - sp1's "true copper" model (fill + pads + vias + tracks from the readback) leaves out the teardrops. The roots of
     the hourglass links (tracks TB070-TB072, 8.66 wide) sit under B.Cu teardrops: (145.8, 308.6), (155.3, 309.7),
     (155.3, 320.9) and (145.9, 322.6) are all inside one.
   - In the Gerbers, the hourglass roots were already flared and near-symmetric in the original: 144.05-157.2 at
     0.3 from C1.2, about 0.2 mil off centre from the tracks' offset. Round 2 changed them only by slivers at most 0.25
     mil thick along the waist's right edge: 0.06-1.08 mil^2, not the listed 1.12-4.49 on the right and 0.32-1.03 on
     the left.
   - The `cross` on the hourglass spokes is harmless, and it does centre the waist. But the stated left / right
     difference did not exist in the true copper.
   - The round-1 -> round-2 total on B.Cu is 48.5 mil^2 by Gerber (pieces at least 0.2 mil thick), not 74.22.
   - Wording only. No copper change is needed.
4. **minor**: `tools/view.py --fill` and its docstring. The docstring says "every copper item ... in ONE colour", but
   copper graphics are still painted only as 1-px outlines in the graphic colour, not filled at their width. Board C
   has 17 such F.Cu lines, 2 mil wide (e.g. GF09). The sensor boards have none, so no crop of this task is affected.
   The rest of the change is right: via pads are filled on their flashed layers, and pads and tracks use the zone
   colour on copper views (the mask views keep the pad colour).
5. **minor**: `tools/decisions.py` / `tools/kicad_build.py`. On a board with `relief_spokes_cross: true` (board B), a
   join's `cross` is silently ignored. The board-wide masks are used instead, without the rounded roots. No board has
   both today. A decisions.py note ("cross has no effect with relief_spokes_cross") would prevent a surprise.

**No errors and no majors.**

Outside this task, not graded: the cap pads' own convex corners are square, while the photo shows them rounded (e.g.
C1.2 / C2.2 at (141.2, 308)). sp1 lists this as unsettled; it belongs to the land type.

## Crops and files (`work/sensors/spr/`)

| File | Shows |
|---|---|
| `spr_v002_FCu_faithful.png` | photo / original Gerber / published faithful Gerber / difference |
| `spr_v002_FCu_variants.png` | JLCPCB / PCBWay Gerbers |
| `spr_c62_BCu_faithful.png`, `spr_c62_BCu_variants.png` | C6.2 |
| `spr_c12_BCu_faithful.png`, `spr_c12_BCu_variants.png` | C1.2 |
| `spr_c22_BCu_faithful.png`, `spr_c52_BCu_faithful.png`, `spr_c42_BCu_faithful.png`, `spr_c72_BCu_faithful.png` | the other four caps: W spokes, strip corners, shoulders |
| `spr_c12c22_BCu_faithful.png`, `spr_c52c42_BCu_faithful.png`, `spr_c72c62_BCu_faithful.png` | the three hourglass links |
| `gdiff_*.txt` | whole-board Gerber differences |
| `regress.out`, `draw_*.log`, `same_*.log` | regression builds D / S304_full_27 |
| `cu.py`, `gdiff.py`, `prof.py`, `yamldiff.py` | helpers, report-only |
