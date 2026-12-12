# Step 8 review rr8: the pads' thermal pockets (A) and three fixed spots (B), board C, build r8y

Reviewer `rr8`, independent. I judged from the photos and the drawing only (`view.py`, `items.py`, `measure.py`, `zonecheck.py`,
`trackcheck.py`, the DRC file, a `kicad-cli pcb render`). Crops: `work/C/views/rr8/` (`sheet_*.png` = bare photo | drawing with
fill, one row per pad; zoomed crops named after the spot).

**Independence note:** when I looked for `relief_pads` I ran one search over the whole `C` folder. It printed a few lines of the
off-limits join files (`decisions/joins/bcu_*.yaml`, `fcu_west.yaml`) and the headers of some zone files. I did not open those files
and did not use what they say. Every number below is my own measurement.

**Method.** For each of the 29 pads I cut across the pocket with `measure.py cut LAYER X Y --angle 0|90 --dark` every 1 mil along
each land side, through the middle of the gap. I took the far edge of the dark plateau (the pour edge) as a distance from the drawn
land edge. The drawing was read along the same lines from the read-back geometry (zone fills, tracks, lands, via rings; shapely
arithmetic only). I cut the same way along the 45-degree diagonal from every land corner (the outer pocket corner), across the
spokes at mid-gap, and along 15-degree rays from each U2 ball. I ran `zonecheck.py` in a box (land + 18) round every pad and looked
at all 29 pads on bare / fill sheets at 1x (zoom 7), then closer where something showed. Offsets: a pour edge reads 0.1 mil further
out on F.Cu and 0.05 mil further in on B.Cu. The values below are raw unless marked "design".

## Findings

### W1: C2.1, N side, B.Cu (around (104, 244) and (133, 244)): both N pockets are drawn ~1.3 mil too deep

- **Photo:** the far edge of both N pockets is 7.51 / 7.71 / 7.87 / 7.75 raw from the land top at x 110.4-113.4 (NW pocket) and
  7.22 / 7.26 at x 124.4-125.4 (NE pocket), from `cut B.Cu X 248 --angle 90 --dark`. Mean photo minus drawn is **-1.29** (n 3 on the
  straight part). Design gap ~7.65. The S side of the same land reads 8.85-9.12 raw, which is standard. One more cut at
  (104, 248) put the NW pocket's top edge at y 244.29, against 243.15 drawn.
- **Drawing:** gap 8.95 on every side, so the pocket's N edge is at y 243.15.
- **At 1x:** the drawn rounded outline runs above the photo's dark edge over both N pockets, with a bright band of photo copper
  inside it (`c21_N_fill.png`; also `sheet_C17_1.png`, lower row). `zonecheck` shows only the thick ends of the sliver: MISSING
  (124.2, 244.8) 6.8 mil^2 and (102.9, 244.4) 5.1 mil^2 (`--tol 1` removes most of a 1.3-mil strip).
- **Fix:** N-side gap **7.65** for C2.1 (S / E / W stay 8.95), if a pad join can take one gap per side. Otherwise accept under one
  rule per layer.

### W2: C26.1, the W arm of its SW pocket, B.Cu (around (587.8, 415)): ~1.2 mil too wide

- **Photo:** cuts at y 414 / 416 / 418 (`cut B.Cu 591 Y --angle 0 --dark`) put the pocket's W edge at x **587.78 / 587.75 /
  588.03**. The land's W edge is 595.49, so the arm is ~7.7 wide (design). The bottom edge agrees: 420.1 / 420.55 raw against
  420.55 drawn at x 591 / 598. The SW diagonal reads 10.07 on the photo against 11.19 drawn.
- **Drawing:** gap 8.95, W edge at x 586.54.
- **At 1x:** a light band of photo copper shows inside the drawn outline along the arm's W side (`sheet_c192n.png`, lower row).
  `zonecheck`: MISSING (587.7, 414.8) 10.4 mil^2.
- **Fix:** W-side gap **7.7** for C26.1 (only the arm below the wide link to VCW033 is pocket on that side), if per-side gaps are
  possible. Its E side reads +0.6 (noise).

### W3: R22.1, F.Cu (965.2, 38.15): the pockets sit ~0.95 mil W of the land (W side too narrow by 0.9, E side too wide by 1.0)

- **Photo:** W pocket far edges 9.87 / 9.75 / 9.59 (top) and 9.52 / 9.57 (bottom) raw from the drawn land edge: photo minus drawn
  **+0.88**. E pocket 8.03 / 7.88 / 7.69 and 7.45 / 7.69 raw: **-0.98**. The S side agrees (9.07 / 8.82 / 8.81 raw). The land
  itself sits where it is drawn: the pocket's inner (land) edge reads -0.10 to +0.05 on the straight parts of both sides. The S
  spoke centre is 964.80 against 965.20 (`cut F.Cu 965.2 52 --angle 0`: width 6.70 raw), shifted the same way. Diagonals: SW 11.82,
  SE 10.33 on the photo, 10.91 drawn.
- **Drawing:** a symmetric 8.75 gap.
- **At 1x:** the drawn W pockets stop ~1 mil short of the photo's dark W edge, and the drawn E pockets reach ~1 mil past the
  photo's (`sheet_R22_1.png` top row, `r221_fill.png`). `zonecheck`: EXTRA (946.9, 49.4) 13.2 mil^2 and (946.4, 28.5) 11.8 mil^2.
- **Fix:** gaps **W 9.6 / E 7.8** (S 8.75, N open), that is, the pocket set centred 0.95 W of the land, if per-side gaps are
  possible. Otherwise accept.

### D1: C14.1, N side, F.Cu (1219.5, 245): the N pockets read ~0.85 mil shallower than drawn

- **Photo:** N far edges 8.05 / 8.03 / 7.84 (NW pocket) and 7.73 / 7.95 (NE) raw, so design ~7.7-7.95 and photo minus drawn
  **-0.84** (range -0.8 to -1.1). The S side is standard (8.31-8.83 raw), and so is the land's top edge (inner edges -0.5 to +0.3).
- **Drawing:** 8.75.
- **At 1x:** a thin light band shows inside the drawn outline at the top of both N pockets (`c141_N_fill.png`).
- **Doubtful** because the difference is at the edge of the noise. If W1-W3 are fixed, use N gap **7.9**; otherwise leave it.

### Zoom-level only (no change proposed, no over-polishing)

- **C19.2 N, B.Cu (881, 383):** the drawn fill tooth between C19.2's N pocket edge and the diagonal track's clearance ends ~1.5-2
  mil further SE than the photo's rounded tip (`zonecheck` EXTRA (880.3, 382.8) 10.8 mil^2, thick 2.7; `sheet_c192n.png`). It is
  hardly visible at 1x.
- **U5.4 N neck, F.Cu (793.5, 414):** the neck's W edge at mid-gap is drawn ~1-2 mil W of the photo's curved edge (straight
  diagonal against curved; EXTRA (793.6, 415.4) 12.5 mil^2). This is the neck / teardrop shape, not a pocket.
- **Land-side round ends** (C3.2 NE (221, 378), C25.1's SW arm end (619, 44)): the photo rounds them a little more (r ~4-5) than
  the drawing (~1 mil), as the drafter's own note says.
- **C24.1 SW (700, 420):** the drawn pour corner between the pocket, the wide link and VCW037's clearance bulges ~1 mil (diagonal
  12.75 photo against 11.65 drawn; EXTRA 6.2 mil^2). It does not show at 1x.

## Checked and found right

| What | Result |
|---|---|
| Pocket width along the sides, F.Cu (8.75) | C25.1 S / E 8.67-8.95 raw; C27.1 S 8.78-9.0 (W +0.45); C22.1 S / W 8.89-9.23; L7.1 E 8.55-8.87; R26.1 E 8.78-9.25 (drawn 9.12); C13.1 E 8.9-9.13 (drawn 9.12); U5.4 E 10.07-10.66 (drawn 10.0). Long W / E pockets (C14.1 W, C22.1 E, L7.1 W, C13.1 W, U5.4 W) follow the photo within ~0.4. Only W3 / D1 are off. |
| Pocket width along the sides, B.Cu (8.95 and the per-pad values) | 33 straight side parts: photo minus drawn mean **+0.17**, median +0.12. Everything is within -0.25 to +0.7 except W1. The per-pad narrower gaps agree within -0.05 to +0.46: C3.2 / C15.2 N (7.65) and S (5.92 / 5.77), C16.1 / C4.1 N (7.65 / 7.56), R1.1 S / E (8.6), U6.1 N (9.9). The largest wider sides (C4.1 S +0.64, R1.1 W +0.67, C26.1 E +0.61, C5.1 W +0.53) are noise level and not one group. |
| Outer corner shape (diagonal cut from each land corner) | F.Cu standard corners: photo 10.73-11.82 raw (mean 11.38, design ~11.28) against 10.91 drawn: **+0.37**. B.Cu: photo 10.81-11.76 (mean ~11.4) against 11.19: **+0.26**. So r 3.5 fits within noise (the photo implies r ~2.6-3.0). KiCad's own relief (r = gap) would read 8.75 / 8.95 here, 2.2-2.5 less, so it is clearly not the original. |
| Round ends at the spokes (pour side) | The profiles beside every spoke follow the photo within ~0.5-1 mil (e.g. C25.1 S end 6.37 / 7.06, E 7.13 / 7.08; C18.1 N 6.86 / 7.35; R24.1 E 6.90 / 7.35); they are round on both. |
| Spoke widths and positions | F.Cu, at mid-gap (`cut ... --angle 0/90`): C25.1 S 6.58, C27.1 S 6.64, R22.1 S 6.70, C22.1 S 6.70, C14.1 S 6.71, C25.1 E 6.50, C13.1 E 6.89, C22.1 W 6.40 raw, so design 6.6-7.1 against 6.9; centres within 0.4 of the land centre (R22.1 see W3). B.Cu: C2.1 N 6.87-7.38 / S 6.88-7.59, C10.2 S 6.82-7.17 raw against 6.8; centres +0.6 / +0.55 (C2.1), -0.8 (C10.2), noise level. |
| Spokes where the photo has copper, none where it has a gap; no stubs | All 29 pads, every side, agree. The special ones: L7.1 N / S the 3-mil tracks only; C22.1 E, C14.1 W, U5.4 W and the free N sides (C25.1, C27.1, R22.1, R26.1, C10.2, R24.1) have no spoke; broad necks at R26.1 W / E, L7.1 E, R24.1 W (~10), L4.1 W, U5.4 N, C14.1 E; bands at C5.1 E, C17.1 N / W, C16.1 / C4.1, C3.2 / C15.2. No drawn copper stub where the photo has none. |
| Paired lands with one shared pocket edge | C5.1 / C17.1, C16.1 / C4.1, C3.2 / C15.2: horizontal cuts at x 221-247 at 20 heights show one shared gap with no rib between, on both photo and drawing. The C5.1-C17.1 band joins both at y 215 on both (its ends within ~1). |
| Pockets running into a via's relief | C25.1 W into VCW001: the neck is y 33.0-43.0 on the photo and 32.9-43.9 drawn at mid-gap; its SW arm end is ~1 mil rounder (zoom level). C22.1 N into VCW006: only the 3-mil track joins (photo 2.39-3.29 raw, drawn 3.0-3.6 with flares); the NW / NE pockets merge with the via's relief on both. |
| U2.A2-A5 ball pockets | Rays at 240 / 300 deg: 8.51-9.29 raw against 8.91; at 225 / 315 deg: 8.86-9.78 against 8.97 (photo ~0.4 squarer, as the drafter noted); N spokes 255-285 deg on both. |
| U5.4 | The r 14.7 grown corners face no pour and do not show. E gap and spoke right; W long pocket within 0.2-0.4. |
| U6.1, C18.1, C10.2, R24.1, L4.1, R1.1, C19.2, C5.1, C17.1, C16.1, C4.1, C3.2, C15.2, C24.1 | Shape right at 1x (sheets). C10.2's E-side "pocket" in the cuts is the drill hole of the via E of it (1009, 345), not a pocket. |
| `zonecheck` round each pad | Apart from the spots above, all blobs are <= 13 mil^2 and <= 2.2 thick: pour free edges, land corners, teardrops. The largest, R1.1 (395.2, 431.9) 32.9 mil^2, lies outside R1.1's pocket: it is the pour's clearance to the next land, not part of this review. |
| `trackcheck.py C LAYER --work r8y` | F.Cu 48, B.Cu 119, In1 1, In2 13, In3 14, In4 2 groups joined; 0 open, 0 extra joins. In3's 2 loose pieces are the no-net zones Z304 / Z305 (excluded as decided). |
| DRC `work/C/drafts/r8y/drc.json` | 0 unconnected; 3 violations, all excluded: VCW023 via_dangling and Z304 / Z305 isolated_copper. |

## (B) Re-check of the three fixed spots

| # | Spot | Result |
|---|---|---|
| 5 | In3 **VW014** (40.2, 261.3), S spoke | **ok.** Drawn 6.70 (x 36.85-43.55, centred), the In3 standard; all four spokes 6.70. Photo (`cut In3.Cu 40.2 Y --angle 0`): 6.08 (+1.10 sliver) at r 10, **7.00** raw at r 11.5 (design 6.3); at r 12.8 a dark diagonal mark splits it (3.47 + 1.67); at r 14.2 5.02 (mark), then the flare. N 7.52 / 7.64 raw (6.8-6.9), W 6.91 (6.2). On the crop (`sheet_vw014.png`) the drawn spoke covers the photo's spoke, apart from the mark. |
| 6 | In3 **VE036** (1216.6, 411.4), S spoke | **ok.** Drawn 6.70 (x 1213.25-1219.95, centred); the E spoke is also 6.70, and the N / W sides are one pocket. Photo: 6.01 / 6.44 / 7.32 raw at r 10 / 11.5 / 14.2 (design 5.3-6.6), split by scratches at r 12.8 (2.30 + 4.61). On the crop the light spoke between the W pocket and the SE pocket looks as wide as the drawn one, so standard is a fair reading. |
| 7 | **U3's 3D model** | **ok.** `kicad-cli pcb render` of the r8y board (top, orthographic, 7984 px wide; 5.397 px/mil from the board outline, the same on both axes): the model block measures **196.77 x 236.28 mil (4.998 x 6.002 mm)** with its centre at **(196.40, 304.39)**. U3's four L marks on the F.Cu photo (`edges F.Cu`): left 91.12 / 91.71, right 300.95 / 301.35, top 182.37 / 182.66, bottom 425.74 / 426.30, so the frame centre is **(196.28, 304.27)** and the model is off by (+0.12, +0.12): centred. Populated photos (F.Mask@3Top2 / @1Top, `edges`): sensor outline left 89.5-90.3, right ~298.7, top 182.8-183.3, bottom 428.8-429.2, centre ~(194.3, 306.0), size ~5.3 x 6.25 mm. That outline is wider than the stated 6 x 5 mm (rim / fillet, and the top face 1.6 mm up), its top edge matches the L frame and its bottom edge sits 3 mil below it, so the model's -1.6 in y against it is within its uncertainty. The L frame is the firmer reference. The long side runs along y, as on the photo. Height: the base model body 1.025 x 1.560976 = 1.600 mm (the pin-1 dot reaches 1.631). |

## Summary

The pockets match the photo at 1x on 25 of the 29 pads: square outer corners rounded r 3.5, round spoke ends, standard gaps and
spokes, the right spokes and no stubs. Four single sides differ by ~0.85-1.3 mil, which shows at 1x: **W1** C2.1 N (-1.3), **W2**
C26.1 SW arm W (-1.2), **W3** R22.1 pockets shifted 0.95 W on the photo (drawn W pocket 0.9 too narrow, E pocket 1.0 too wide), **D1** C14.1 N (-0.85). Each is fixed
by a per-side gap, or accepted under one rule per layer. B5 / B6 / B7 are all ok.

## Orchestrator's routing (2026-11-29)

B5-B7 ok: f8a's fixes closed. W1 (C2.1 N 7.65), W2 (C26.1 W 7.7), W3 (R22.1 W 9.6 / E 7.8) and D1 (C14.1 N 7.9) show at 1x -> fixer f8b, with a new tool option: a pad join's `gap` as a list [N, E, S, W] (square pockets grown side by side). The independence slip (one search printed a few off-limits lines, not used) noted; the findings rest on the reviewer's own measurements.
