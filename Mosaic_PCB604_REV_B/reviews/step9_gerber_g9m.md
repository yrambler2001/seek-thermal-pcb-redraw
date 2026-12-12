# Step 9 review g9m -- fab files: solder mask and silkscreen (both sides), outline, drill map

Reviewer g9m (independent; photos, drawing, gerbcheck results and the fab drawing only -- no decision files, no other
reviews). Layers: **F.Mask + F.SilkS** (photo F.Mask), **B.Mask + B.SilkS** (photo B.Mask), the **board outline**
and the **drill map** (fab drawing, page 2).

## What I checked

- **Whole-board looks** of both sides: the gerbcheck pictures (downscaled) and the colour mask photos with and without
  the drawing overlay. No layer is shifted, mirrored or swapped; every land opening, every designator, the U2 body
  outline and the board text sit where the photos have them. The fab files equal the design (0 G-OPEN / 0 G-SILK).
- **Blob lists**: maskcheck re-run on the fab files with the full lists (same classification and fab shifts as the
  gerbcheck run, same totals). Looked at every listed blob of these groups on contact sheets (colour photo next to
  the gerbcheck picture, blob box marked) and zoomed / measured the doubtful ones:

  | side | WHITE (25 largest + every one thicker than 3 mil) | OPEN+ (all) | SILK+ (all) |
  |---|---|---|---|
  | F | 268 of 764 | 12 of 12 | 18 of 18 |
  | B | 233 of 1209 | 18 of 18 | 39 of 39 |

- **Labels**: for each of the 48 printed designators, the drawn ink box (plus the fab silk shift) against the
  photo's ink box (photo white, S <= 55, near the text).
- **Colour of every F.Cu / B.Cu track on the mask photo** (median saturation / brightness along the track, away from
  openings and vias) to find tracks that lie bare on the original.
- **Outline**: the photo board edge measured along 32 normals of the drawn outline on F.Mask, B.Mask and F.Cu.
- **Drill map**: page 2 rendered at 1200 dpi, the hole symbols read back into board coordinates and compared with
  the drawn vias, then 5 places compared with the via holes / rings on the F.Mask and F.Cu photos.

## Findings

Classes: **real** = the fab would build it differently from the original in a way that matters; **minor** = a real
shape difference above 1 mil but with no functional effect (no change recommended); **doubtful** = cannot be decided
from the photos; **systematic** / **artefact** as in the brief.

| # | place (x, y) | layer | what | class | numbers | suggestion |
|---|---|---|---|---|---|---|
| 1 | U1 (540.8, 654.0), webs at (530.0, 645.5), (551.7, 645.5), (551.7, 662.6), (530.0, 662.6) | B.Mask | U1 openings (4 lands and the EP) are larger in the files than on the original; the 4 land-to-EP mask webs become 1.47 mil in the files, the original's are about 3.5 | **real** | photo openings (`measure.py A cut B.Mask X Y --ch s --dark --thr 90`, mask = S > 90): U1.1 13.6 x 17.9, U1.4 14.1 x 18.6, U1.3 15.4 x 18.5 around 12.5 x 17.5 lands (B.Cu cuts 12.6-13.2 x 16.6-17.3) = expansion about 0.2-1.5, mean ~0.7; EP across 45 deg: opening 23.9 vs copper 22.2 (~0.9). Files: 2.0 on lands and EP (16.5 x 21.5). Webs on the photo (`cut B.Mask 531.0 644.85 --angle 45 --len 8 --ch s --thr 90` and the 3 mirror places): 3.3, 3.3, 3.7 mil (4th not resolved); files 1.47. Ten of the 18 B OPEN+ blobs (2.0-2.5 thick) sit on these openings. | reduce U1's mask expansion to about 0.8 (lands) and 0.9 (EP): webs then ~3.5 like the original and survive manufacture; the fab note on 0.04 mm webs at U1 can then go |
| 2 | U2.E5-E4 strap (312.3, 248..264) | F.Mask | the 8.5-mil VDD strap between balls E5 and E4 is white (bare) on the photo; the files cover it with mask (two separate ball openings) | doubtful | along the strap S 12-46 (median 26), V 205-250 (`level F.Mask 312 255 --ch s`); white band (S <= 55) 6.0-7.6 wide, ragged, centred 312.2-312.5 (`cut F.Mask 311 252/256/260 --angle 0`), copper 8.65 (`cut F.Cu 311 254`). Every other wide track is under mask (S 68-105), incl. the identical D5-D4 GND strap one column left (S 90) and the VDD branch from it to the right (S 90). | narrower than the copper, no laminate rim, unique on the board: more like mask lost from the copper (or solder residue from removing U2) than a designed opening. Keep the files (mask web between the balls); if the user wants it copied, add a filled F.Mask rectangle about 8.5 x 13 over the strap |
| 3 | C2.2 thermal spoke (488.9, 693.1) | B.Mask | the photo's opening continues down the 6.5-mil spoke to the end of the relief gaps (y ~697); the file's opening ends at the land (y ~689.5) | minor | white band 6.97 wide centred 488.2 (`cut B.Mask 489 694 --angle 0 --ch s --dark --thr 70`), spoke copper 6.46 at 488.35; S 0-3, V 255 | none (same net, no copper near) |
| 4 | U5.8 neck to via VU055 (523.2, 251.1) | B.Mask | the photo's opening continues along the 8.5 neck up to the via's tent (x ~526.5); the file's ends at x 521.3 | minor | white width = neck copper width (11.9 to 10.2 vs 12.2 to 9.9, `cut B.Mask/B.Cu 520..526 250 --angle 90`); S 2-7 at x 521-525, S 60 at 527 | none |
| 5 | U5.4, right side (307.5, 101) | B.Mask | same as 4: the opening continues ~4 mil over the GND pour that joins the land | minor | white to x ~308.5 at y 101 (S 0-17 at 303-307, S 83 at 309); file opening edge 304.3 | none |
| 6 | U2 ball-to-via necks, ~25 places (e.g. (278, 337), (302, 140), (313, 120), (243, 200), (399, 216), (448, 307), (519, 72)) | F.Mask | small white wedges 3-4 mil long where a ball opening meets its neck: the original's openings have a short fillet into the neck | systematic | 12-30 mil^2, thick 3.1-4.0 each | none |
| 7 | L3 outer lands' feet: (271.4, 455.7), (346.2, 455.0), (345.7, 477.0), (272.7, 479.7) (F OPEN+ 1, 3, 4, 10) | F.Mask | the files open the 3.65 x 5 foot of each outer L3 land with the full 2.0 expansion; the original's opening edge at the foot is near the copper edge | minor | 7-20 mil^2, 2.0-3.2 thick; L3.5 foot: photo mask at x 346 (S 136) while the file opening reaches 347.1. (L3's body openings measure 10.6-11.1 around 6.8-7.3 copper = expansion ~1.9, as in the files.) | none |
| 8 | L8 left edges (54.6, 603..686) (F OPEN+ 2, 5, 8, 11) | F.Mask | file opening 2 mil wider on the left of L8.1 / L8.2 | systematic (registration) | photo opening left edge 55.3-56.6 = copper edge 55.5-56.4, right edge 111.5-111.9 vs copper 109.4-109.8 (`edges F.Mask .. --ch s`, `edges F.Cu`): the original's mask print sits ~1-1.5 mil right here | none |
| 9 | all other OPEN+ (F 6, 7, 9, 12; B 9-18) | both | slivers 1.5-2.5 thick at land edges | systematic (registration / edge) | | none |
| 10 | (50.5, 615.8) FW117 | F.Mask | light polygon ~9 x 13 next to L8.1, laminate colour (S 65-76, h 88), no copper under it, irregular outline | artefact (mask chip) | | none |
| 11 | J2.3-J2.4 web (328, 586) FW233; L2.8-L2.7 web (382.5, 445.4) FW332; J3 webs (272, 570), (319, 702) | F.Mask / B.Mask | webs read light in the middle | artefact (thin / chipped web) | J2 web S 47-61 over y 582-592 but S 130-176 at its ends; J3 webs S 139-153 except 2 chips (S 60-76) | none (keep the webs) |
| 12 | silk labels, all | F.SilkS, B.SilkS | printed ink larger than drawn; single glyphs (mostly "1", "U", "R") 1-5 mil off inside a label (largest: C12 "1" (139.9, 280.5), SILK+ 58 mil^2) | systematic (ink spread, KiCad stroke font vs the original's font) | ink-box centres of all 48 labels within 0-2.0 mil (largest R1 +2.0, U4 +1.9, C21 +1.5/+0.9, X1 -1.5, TP7 -1.4/+1.2), sizes +0.8 .. +5.8 bigger on the photo (ink spread) | none |
| 13 | board text "PCB604 / Rev B / 15 Mar 2016" (480-600, 625-690) | F.SilkS | printed strokes much bolder than drawn (largest F WHITE blobs on copper) | systematic (KiCad stroke limit, known) | | none |
| 14 | U2 body outline | F.SilkS | in place | ok | printed line centres: bottom y 399.1-399.8 (drawn 399.7 with shift), left x 150.8-153.1 (152.9), right 508.2 (507.3), top 45.8-46.0 (45.3); widths 4.6-9.2 | none |
| 15 | left / right board edges, y ~280-445 (F: (6.3, 445), (7.6, 335), (638.9, 337), (638.1, 283) ...; B: (8.0, 412), (637.7, 361), (637.4, 306) ...) | F/B.Mask | half-round notches with light rings at the board edge, the photo edge a few mil outside the drawn outline | artefact (remains of the original panel's break-off tabs / mouse bites) | | none (the files' plain outline is the board) |
| 16 | J1 area on the bottom (480-640, 470-560), bottom edge strip (y > 690) | B.Mask | large tan / light areas (BW2, 3, 7, 13 ...), chipped mask along the bottom edge (BW29, 58, 150 ...) | artefact (worn mask) | worn mask S 98-140 (normal mask over laminate 167-200) | none |
| 17 | rims | both | thin white lines along copper edges under the mask (pour and trace edges, thermal reliefs, the H1 ring, the U2 outline) -- most of the WHITE blobs | artefact (edge reflections) | | none |

**Outline.** The files have 645 x 725 mil, corner radius 80 (drawing: 16.383 x 18.415 mm, r 2.032 mm). The photo edge
measured along 32 normals lies -6 .. +5 mil from it on F.Mask (median +1.0), -5.5 .. +6.9 on B.Mask (+0.1), -8.2 ..
+6.0 on F.Cu (+1.6): left and right edges stand out 2-8 mil around y 150-470 (where the tab remains are), the
rounded corners lie 2-6 mil inside (chipped / rounder on the original), top and bottom within 0-4. The photo edges are
not straight (board width 643.6-653 along y), so they are rough / tab remains, not a different outline (the outline
size was the user's choice). Nothing to change.

**Drill map.** Page 2 is in top view (outline 645 x 725 at 3.600 px/mil in both axes, not mirrored). It has 152 hole
symbols: 151 small ones, each within 0.20 mil of a drawn via (every via has one), and one large one at (97.4, 481.0)
= H1 (91-mil plated hole). Against the F.Mask photo at 5 vias: the photo's via holes lie 0.4-2.4 mil from the map
positions ((585.3, 64.6) -> hole (586.2, 64.2); (45.0, 86.4) -> (45.4, 86.2); (338.1, 425.0) -> F.Cu hole (339.1,
423.5); (41.8, 637.2) -> (43.5, 635.5); (570.6, 670.3) -> (570.8, 669.0)), while the via rings where fitted
(`circle F.Cu`) are centred within 0.2 mil of the map ((41.7, 637.3), (337.9, 424.9)): the original's holes wandered
1-2 mil inside their rings, the files drill at the ring centres. Correct.

## Notes for the fab / orchestrator

- After finding 1 is fixed, the thinnest webs are the J3 ones (~3.5 mil, as on the original); the fab note's U1 web
  figure (0.04 mm) would no longer apply.
- Finding 2 is the only place where the original shows bare copper over a whole web; it is a user choice whether to
  copy it (I recommend not to).

## Verdict per layer

- **F.Mask**: the fab files match the original, except the E5-E4 strap at (312, 256) (doubtful: bare on the photo,
  covered in the files; recommend keeping the files) and small, harmless opening details (L3 feet, neck fillets,
  L8 registration).
- **F.SilkS**: matches: all 25 top designators, the U2 outline and the board text in place within 2 mil; only ink
  spread and font differences.
- **B.Mask**: matches, except **U1** (real: openings ~1.3 mil per side too large, webs 1.47 instead of ~3.5) and three
  harmless neck / spoke exposures (C2.2, U5.4, U5.8).
- **B.SilkS**: matches: all 23 bottom designators in place within 2 mil; glyph offsets of 1-5 mil inside labels from
  the font.
- **Outline**: matches the chosen 645 x 725 r 80; photo deviations are edge damage and break-off tab remains.
- **Drill map**: 151 vias + H1, all at the drawn positions (<= 0.2 mil); agrees with the photo's via rings.

Totals: 1 real (U1), 1 doubtful (U2.E5-E4 strap), 4 minor (C2.2, U5.8, U5.4, L3 feet), the rest systematic /
artefact.
