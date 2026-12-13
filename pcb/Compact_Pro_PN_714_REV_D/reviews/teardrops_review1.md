# Board C teardrops -- independent review 1 (`rtdc`, 2026-11-28)

Build reviewed: `work\C\drafts\tdc` (teardrops on), `rfx` only for the zonecheck totals. Photos and drawing only (no
decision files, no other reviews, no drafter notes). Crops: `work\C\views\rtdc\*.png` (`*_ov` overlay, `*_ph` bare photo).

## Method

- **Width profiles.** Per junction: a point on the track axis and the direction toward the land / via; the anchor is
  where that axis enters the drawn land / via ring. At distances d from the anchor a cut across the track: the photo
  width with measure.py's own `cut` code (local Otsu, band 2 px; batched in a helper,
  `<scratchpad>\rtdc\tdw.py`, no thresholding / contours of my own), design value = raw + layer offset (F +0.2,
  B -0.1, In2 -0.5, In3 -0.7); the drawn width = the drawn copper piece (tracks + lands + rings + zone fills +
  teardrop fills, from the build's readback) on the same line. Spot checks match `measure.py C cut ... --len 12`.
- **Photo land edge.** The photo lands of rect parts sit 0.2-1.0 mil inside the drawn land edge on average (etch
  rounding / registration). At a steep flare that alone moves a reading by 1-2 mil. So, where marked "photo edge",
  the photo widths are taken at d from the photo's own land edge (found on two profiles along the track at +-k beside
  the axis). Without it the 0402 thin flares looked ~2 mil too wide at 0.5 mil; with it they fit (see the table).
- `zonecheck.py C <layer> --work tdc --png work\C\views\rtdc\zc_<layer>.png` (and `--top 3000`, text
  `zcall_<layer>.txt`), every blob >= 5 mil^2 within 2.5 mil of a land / via looked at; `trackcheck.py C <layer>
  --work tdc`; `work\C\drafts\tdc\drc.json`.
- About 150 junctions measured (46 vias, 26 at U2, 25 0402 lands, 51 other lands, 13 short links, 22 9-mil vias).

## Findings: drawing errors (W)

**W1 -- 9-mil tracks into 0402 lands and U5's lands: the flare is too small (too narrow and too short).**
Mean of 9 junctions (B.Cu C15.2, C16.1, C17.1, C2.1, C23.1, R19.2, C6.2, C8.2; F.Cu C25.1), photo edge, design widths:

| d from land edge | 0.5 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| photo | 14.8 | 13.9 | 11.8 | 11.0 | 10.3 | 9.7 | 9.5 |
| drawn | 11.5 | 10.2 | 9.2 | 9.0 | 9.0 | 9.0 | 9.0 |

Photo flare ends ~6-7 mil out, drawn ~2.5-3; +3.3 / +3.7 / +2.6 / +2.0 mil at 0.5 / 1 / 2 / 3 mil. Clear at 1x
(`c23_ov.png` / `c23_ph.png`: at C23.1 the photo copper is the full land width at the land and narrows over ~6 mil;
the drawn flare is a small fillet). The F.Cu wide links U5.1-VCW036 / U5.2-VCW037 / U5.3-VCE032 (U5 has the same
teardrop class): photo 13.8 / 15.4 / 14.1 / 12.4 at 0.5 / 1 / 2 / 3, ~11 in mid-link, drawn 10.1 / 9.2 / 9.3 / 9.4,
9.4-10 mid-link; the B.Cu link C1.2-VE010: photo 13.8 / 12.6 / 11.5 / 10.7 at 0.5 / 1 / 2 / 3 vs 11.5 / 10.2 / 9.3 / 9.4.
Zonecheck MISSING 5-8 mil^2 (thick ~2) beside each of these junctions: B.Cu C6.2 (x2), C8.2 (x2), C9.2 (x2), C23.1
(x2), C23.2, R19.1, R19.2 (x2), R24.1, C2.1, C26.1; F.Cu C25.1, C7.1, U5.1, U5.2, U5.3 (x2).
*Fix:* for every land joined by a 9-mil track (KiCad keeps teardrop settings per pad): max length 4 -> ~8 mil and the
width at the land ~ the full land width (best width ratio 0.85 -> ~1.0), curved; target the profile above (check at
C23.1 and C15.2). Keep the thin-track 0402 lands as they are (they fit, see the table).

**W2 -- U4.4 / U4.5 (WSON6) 9-mil link: flare far too narrow.** Photo edge, mean of both ends: photo 15.9 / 14.8 / 13.3 /
11.6 / 10.5 / 10.3 at 0.5 / 1 / 2 / 3 / 4 / 5, mid-link ~9.7; drawn 10.6 / 10.4 / 9.9 / 9.5 / 9.0 / 9.0 (the class's
max width 11 caps it). Photo flare ~20 wide at the land edge, ending ~6 out. MISSING 6.2 + 5.3 + 5.2 mil^2 at
(1342.5, 205.6), (1329.9, 205.4), (1342.4, 217.6). Crop `u4_ov.png` / `u4_ph.png`.
*Fix:* U4.4 / U4.5: max width 11 -> ~22, max length 4 -> ~6, curved edges.

**W3 -- U4.2 (thin track into the land's short side): flare too wide.** Photo edge (-0.14): photo 6.4 / 5.5 / 4.8 / 3.4
/ 3.1 at 0.5 / 1 / 2 / 3 / 4; drawn 9.0 / 8.2 / 6.5 / 4.7 / 3.0 (+2.6 / +2.7 / +1.7 / +1.3). The drawn straight-edged
pentagon spans the whole 10.85 land side and covers the photo's rounded land corners (`u4_ov.png`, left middle).
U4.3 (9-mil, same side) fits (photo 10.2 / 10.1 / 10.4 / 10.1 vs 10.6 / 10.4 / 9.9 / 9.5).
*Fix:* U4.2 (and the other thin U4 lands): width ~0.6 of the land side (~6.5 at the land), curved edges; U4 is the only
class with straight edges.

**W4 -- TH2 on B.Cu: the flare is far too large (copper over the bare bay below the trace).** One teardrop setting per
pad serves In2 and B.Cu. On In2 it fits (TH2.1 into T2001: photo 24.7 / 22.0 / 14.3 / 12.9 / 8.3 / 7.3 / 6.0 at d 0 / 2
/ 6 / 8 / 10 / 12 / 14 vs drawn 26.0 / 21.5 / 14.0 / 11.1 / 8.8 / 7.0 / 5.6; no blob; `th2_in2_fill.png`). On B.Cu
(TH2.1 -> R8.2, y 387.9) the photo has a fillet only on the upper side (r ~6-8) and none below: the photo trace is
3.8 / 2.7 / 2.4 / 2.5 / 2.6 at d 6 / 8 / 10 / 12 / 16 from the pad edge, the drawing 10.8 / 7.9 / 6.3 / 5.2 / 3.9 (the
TH class: 0.4 x 61 = 24 mil long). Zonecheck EXTRA 106.8 mil^2 at (491.4, 393.0) box 473-508 x 387.8-400 (thick 5.5)
and 23.6 mil^2 at (501.9, 384.9). Crop `th2_b_ov.png` / `th2_b_ph.png`.
*Fix:* KiCad cannot give TH2 a different teardrop per layer. Either a small TH2 teardrop (B.Cu: ~6-8 mil long, ~15 wide
at the pad) plus the In2 SW flare drawn as a small In2 zone (net of T2001, outlined on the photo; today's In2 teardrop
outline is a good template), or TH2's teardrops off on B.Cu's track (not possible per layer) -- so the zone route.

**W5 -- thin very short links: the teardrops leave a waist much narrower than the photo's link.**

| link (layer, land-ring gap) | photo narrowest (design) | drawn narrowest |
|---|---|---|
| VE011-L3.8 (B.Cu, ~12) | 5.2-6.0 over the middle 5 mil, 14-17 at the land (0.5-3) | 3.0-3.5 |
| VCE023-R3.3 (B.Cu, ~6) | 5.8 (6.5 / 5.8 / 6.5 at 1 / 2 / 3 from R3.3) | 3.9 (4.7 / 3.9 / 4.5) |
| C19.1-VCE033 (B.Cu, ~5.3) | 6.7-7.0 | 4.7-5.1 |
| C22.2-VCW016 (F.Cu, ~4.5) | 6.0 | 4.95 |

Visible at 1x (`l38_ov.png` / `l38_ph.png`: the photo neck spans x 1017.5-1026 at y ~186, the drawing 1021.5-1024.5;
`r3_ov.png` at (930, 321); `c19_ov.png` left). MISSING 19.1 + 7.5 mil^2 at L3.8 ((1026.7, 187.0), (1020.6, 188.3)).
Not fixable within the current classes: a 3-mil track with a land teardrop of 4-4.5 mil and a via teardrop of 8.1 mil
narrows to ~3.5-5 wherever the gap is >= ~4.5. *Fix (orchestrator's choice):* per-via / per-pad longer teardrops on
these ends (via length ratio 0.5 -> ~0.8-0.9, land max length -> ~7, VE011-L3.8 needs both), or let the track drafter
draw these four links at their own width (narrowest design reading ~5.5-6) under the teardrops. The other thin links
fit or are slightly wide: L2.7-VW016 photo 5.7-5.8 vs 4.9-5.4 (ok), C27.1-VCE001 5.8-6.1 vs 6.6, C19.2-VCE034 4.2-4.4
vs 5.0-5.4 (D6).

**W6 -- R3 (B.Cu array) chain R3.5-R3.6-R3.7-R3.8: flare too narrow at the land (minor).** 6 ends, photo edge: photo
7.4 / 6.0 / 4.8 / 3.5 / 3.0 at 0.5 / 1 / 2 / 3 / 4; drawn 5.5 / 4.7 / 3.8 / 3.3 / 3.0 (+1.9 / +1.3 / +1.0 near the land,
same length; the waists between the lands agree: photo 3.0-3.1 vs 3.05-3.2). Seen in `r3_ov.png` / `r3_ph.png` as
rounder fillets on the photo. *Fix:* R3's lands: width at the land edge ~8-9 (now ~6.5), length unchanged (~4).
Lowest priority of the W's.

## Findings: doubtful / minor (D) and KiCad limits

- **D1 -- U2's thin dogbones: the waist is ~1 mil narrower than the photo.** 5 dogbones (H6, G5, C6, K4, G3): ball end
  photo 5.2 / 4.8 at 2 / 3 mil vs drawn 4.0 / 3.9; via end photo 4.8 / 5.0 at 4 / 5 mil vs 3.9 / 3.9. The two teardrops
  meet with a small notch (~1-1.5 mil, `k4_ov.png` at (766.5, 333.5)); the photo waist is a smooth S of ~4.7-5.0. Near
  the ball and the ring the flares fit (ball 6.8 / 6.2 / 5.5 vs 6.5 / 5.7 / 5.0; ring 8.0 / 7.4 / 6.7 vs 7.9 / 7.2 /
  6.5). Zonecheck finds nothing (slivers < 1 mil thick). If wanted: dogbone balls only (per pad) max length 5 -> ~7, or
  U2-field vias length ratio 0.5 -> ~0.65; the escape traces at other balls fit and should keep theirs.
- **D2 -- round pads joined by 9-mil tracks (TP7.1, J1.7, U2's wide dogbone balls J6 / G8 / E4): flare ~1.2-1.8 too
  narrow.** TP7.1 / J1.7: photo 11.8 / 11.4 / 10.7 / 10.3 / 9.9 at 0.5 / 1 / 2 / 3 / 4 vs drawn 10.2 / 9.6 / 9.3 / 9.2 /
  9.1; U2 balls 10.7 / 10.5 / 10.2 vs 9.4 / 9.3 / 9.1 at 0.5 / 1 / 2 (the round class's max width 11.5 caps them).
  MISSING 7.8 + 6.0 mil^2 at TP7.1, 5.9 at J1.7, 5.2 at U2.J6. If W1 is fixed, give these pads max width ~15, length ~7.
- **D3 -- U5's thin lands (U5.5, U5.6): photo flare a bit longer / wider** (photo edge: 10.3 / 8.8 / 6.1 / 5.0 / 3.9 at
  0.5 / 1 / 2 / 3 / 4 vs 8.8 / 6.9 / 4.7 / 3.5 / 3.0). Only 2 samples; the 0402 thin lands of the same class fit.
- **D4 -- L8.2 (B.Cu, 9-mil track at 45 deg): the upper flank is drawn over the gap to VE019's pour** (EXTRA 13.1 mil^2
  at (1302.2, 278.4), thick 1.8; `l82_ov.png`); the photo has a fillet on the lower side only. KiCad limit (symmetric
  teardrop); it will show again as a pour-clearance bulge once B.Cu's pours are drawn. Accept or turn L8.2's teardrop
  off and accept the missing lower fillet.
- **D5 -- J2's lands (F.Cu, thin into the short side) and J1 (thin): drawn ~1-2 wider at 0.5-1.** J2.4: photo 4.0 / 3.5 /
  3.2 (land end rounded, edge uncertain) vs 5.9 / 5.05 / 4.0; J1.5 / J1.2 / J1.4 mean photo 6.0 / 5.3 / 4.1 vs 6.8 / 6.0 /
  4.7 at 0.5 / 1 / 2. EXTRA 5-8 mil^2 at the bottom corners of J2.2 / J2.3 / J2.4 (y ~220), partly the square-cornered
  lands. Optional: J2's width ratio ~0.6.
- **D6 -- C19.2-VCE034 drawn waist 5.0-5.4 vs photo 4.2-4.4; C27.1-VCE001 6.6 vs 5.8-6.1** (F.Cu). ~0.8 mil, accept.
- **D7 -- VE016 on In3 is not a teardrop matter.** The In3 copper round reads 20.2 (x) x 17.0 (y) design, centre (1211.3,
  213.8) (`cut In3.Cu 1211 214.4 --angle 0 / 90 --len 16`; `circle` d 18.98 raw at (1211.34, 213.82)) vs the via (1212.6,
  214.4) d 18.5: MISSING 7.8 + 5.2 mil^2 on the west, EXTRA 7.1 on the north-east -- a ~1.3 mil west shift of the photo
  round, on the side away from the trace. The NW teardrop itself fits (photo 8.1 / 5.9 / 6.6 / 5.4 vs 8.1 / 7.4 / 6.2 /
  5.2 at 0.5 / 1 / 2 / 3). Leave to registration / step 8.
- **D8 -- In2 VE028 (9-mil T2011/5):** the photo has no flare there and the trace reads 8.2-8.7; drawn 10.1 / 9.9 / 9.7
  at 0 / 0.5 / 1 (EXTRA 12.6 mil^2 at (1233.8, 355.8)). Minor.
- **Limits (not counted):** U3's lands (3.9 wide, thin tracks): no teardrop is drawn (track ~ land width); photo 4.2 /
  4.0 / 3.4 at 0.5 / 1 / 2 -- at most ~1 mil, cannot exceed the land. X1.3: the track enters 3 mil off-centre next to the
  land's rounded corner and the photo fillet is one-sided (lower side ~1.5-2 more, upper side less, `x1_ov.png`).
  In3 VCW012 / VCW015: the photo pads read flattened on their east side (EXTRA 9.8 / 10.0 / 6.8 mil^2): pad image, not
  the teardrops.

## What was checked and found right

Per kind: mean design widths, photo / drawn, at d from the ring / land edge (n junctions):

| kind | n | 0 | 0.5 | 1 | 2 | 3 | 4 | 6 | flare end photo / drawn | verdict |
|---|---|---|---|---|---|---|---|---|---|---|
| F.Cu vias, thin | 9 | 7.8/7.9 | 7.1/7.2 | 6.5/6.5 | 5.4/5.4 | 4.4/4.6 | 3.7/3.9 | 2.9/3.2 | ~5-6 / ~6-8 | ok |
| B.Cu vias, thin | 8 | 8.6/8.2 | 7.8/7.4 | 7.0/6.6 | 5.7/5.4 | 4.8/4.6 | 3.9/4.0 | 3.0/3.2 | ~5-6 / ~6-8 | ok |
| In2 vias, thin | 5 | 8.7/7.9 | 7.6/7.2 | 6.9/6.5 | 5.7/5.4 | 4.7/4.6 | 4.1/3.9 | 3.0/3.2 | ~5-6 / ~6-8 | ok (+0.4 noise) |
| In3 vias, thin | 8 | 8.8/8.1 | 8.0/7.3 | 7.1/6.7 | 5.9/5.5 | 4.6/4.7 | 3.8/4.0 | 3.3/3.3 | ~5-6 / ~6-8 | ok (+0.4-0.7 near the ring, scratches) |
| In2/In3 vias, 9-mil | 5 | 10.0/10.1 | 9.8/9.9 | 9.5/9.7 | 9.1/9.4 | 9.0/9.2 | 8.9/9.1 | -- | ~2-3 | ok |
| F/B vias, 9-mil | 9 | 10.0/10.1 | 9.8/9.9 | 9.6/9.7 | 9.4/9.4 | 9.2/9.3 | 9.3/9.1 | -- | ~2-3 | ok |
| U2 escapes, ball end | 10 | 6.7/6.5 | 5.9/5.7 | 5.2/5.0 | 4.1/4.0 | 3.6/3.4 | 3.0/3.1 | 2.7/3.0 | ~4-5 / ~4-5 | ok |
| U2 thin dogbones, ball / via end | 5+5 | 6.8/6.5, 8.0/7.9 | 6.2/5.7, 7.4/7.2 | 5.5/5.0, 6.7/6.5 | 5.2/4.0, 5.5/5.4 | 4.8/3.9, 4.8/4.6 | -- | -- | waist D1 | near ends ok |
| 0402, thin (photo edge) | 15 | -- | 10.5/9.8 | 7.2/7.5 | 4.9/4.9 | 3.7/3.5 | 3.3/3.1 | -- | ~4-5 / ~4 | ok |
| 0402 + U5, 9-mil | 9 | -- | 14.8/11.5 | 13.9/10.2 | 11.8/9.2 | 11.0/9.0 | 10.3/9.0 | 9.5/9.0 | ~6-7 / ~3 | W1 |
| L2 / L5 arrays, thin (photo edge) | 4 | -- | 6.1/6.0 | 5.5/5.1 | 4.5/4.0 | 3.4/3.4 | 3.2/3.1 | 2.7/3.0 | ~3-4 / ~4 | ok |
| R2.6 (array, short side) | 1 | -- | 4.1-5.6/4.9 | 3.9-5.7/4.3 | 2.9-4.1/3.6 | 2.8-3.0/3.2 | -- | -- | -- | ok (edge uncertain) |
| U6.2 / U6.6 (USON) | 2 | -- | 5.1-6.7/5.4-6.0 | 4.3-6.4/4.7-5.1 | 3.3-5.8/3.8-4.0 | -- | -- | -- | -- | ok within the edge uncertainty |
| R3 chain, thin (photo edge) | 6 | -- | 7.4/5.5 | 6.0/4.7 | 4.8/3.8 | 3.5/3.3 | 3.0/3.0 | -- | ~3-4 / ~3-4 | W6 |
| TP1-TP5, TP9 (round), thin | 5 | 6.6/6.9 | 5.8/6.0 | 5.2/5.3 | 4.3/4.2 | 3.5/3.5 | 3.0/3.1 | 2.7/3.0 | ~4-5 / ~4-5 | ok |
| J1 (round), thin | 3 | 7.2/7.9 | 6.0/6.8 | 5.3/6.0 | 4.1/4.7 | 3.5/3.8 | 3.2/3.2 | -- | ~4 / ~4 | D5 (minor) |
| L1 / L4 / L8, 9-mil | 4 | -- | 16.8/16.1 | 14.8/14.3 | 12.6/12.1 | 11.4/10.8 | 10.5/10.0 | 9.5/9.1 | ~6-8 / ~6-7 | ok |
| U4.3 (9-mil, short side) | 1 | -- | 10.2/10.6 | 10.1/10.4 | 10.4/9.9 | 10.1/9.5 | 9.9/9.0 | 9.5/9.0 | ~6 / ~4 | ok (+0.6 at 3-5) |
| J2.1 / J2.5 (9-mil) | 2 | -- | 9.4-9.8/9.0-9.2 | 9.3-9.8/9.0-9.3 | 9.2-9.8/9.0-9.5 | -- | -- | -- | -- | ok |
| TH2 on In2 (SW flare) | 1 | 24.7/26.0 | -- | -- | 22.0/21.5 | -- | -- | 14.3/14.0 | ~15 / ~20 (6.0 / 5.6 at 14) | ok |
| TH1 on B.Cu (both tracks) | 2 | crops `th1_b_*` | | | | | | | | ok (EXTRA 5.0 mil^2 only) |
| short links L2.7-VW016, C27.1-VCE001, J2.1-VCE014 | 3 | | | | | | | | | ok |

Where the photo's track width beyond the flare reads below 3 (2.4-2.9 design on F / B / U2), that is the track
class, not the teardrop.

## Zonecheck blobs at lands / vias (>= 5 mil^2), judged

- Teardrop errors: the W1 / D2 MISSING list above (B.Cu 0402s, TP7.1, J1.7, U2.J6; F.Cu C25.1, C7.1, U5.1-U5.3), W2 (U4.4 /
  U4.5), W4 (TH2 B.Cu EXTRA 106.8 + 23.6), W5 (L3.8 MISSING 19.1 + 7.5), D4 (L8.2 EXTRA 13.1), D8 (In2 VE028 EXTRA 12.6).
- Small EXTRA at teardrop flanks, 5-11 mil^2 thick 1.4-2.1, mostly where the drawn square land corner meets the flank and
  the photo corner is rounded (not teardrop errors): F.Cu J2.2-J2.4 (5 blobs), U5.5, L6.1, C27.2, C7.2, U5.2-U5.4 bottom
  ends (land corners), U3.23; B.Cu R11.1 (10.4), VW027 (10.2), VCW035 (11.1), VE028 (8.9), VE008 (8.1), VE009 (7.8),
  C5.2, U6.8 (x2), L3.3, R11.2, X1.1, C3.1, VCE030, VE027, C19.1, C1.2, TH1.1 (5.0-7.8 each). Each is below ~1.5 mil of
  flank offset; noise / land corners.
- Not teardrop matters: In3 VE016 (D7), In3 VCW012 / VCW015 pad shapes, In2 VE009 MISSING 49.9 + 17.2 (a sliver
  along the trace side, thick 1.5-2.2), In2 VE020 / VE019, In3 VE014 / VE011 / VCW006 / VW014 / VE013 / VE036 / VCE013 /
  VCE018 / VE001 blobs (td dist > 1.5: pour edges, trace sides, pad images), F.Cu TH2.1 / H1 / H2 / H5 / FID3, B.Cu
  U4.7 EP / H5 / H3 / X1.4 / X1.3 / U2.A9 / VCW004 / VCE014, and B.Cu's large MISSING areas (pours not drawn yet).
- Totals tdc vs rfx (rfx also differs in F.Cu's pours): MISSING F.Cu 437 vs 741, In2 940 vs 1231, In3 1516 vs 1767
  mil^2: the teardrops close ~250-300 mil^2 of flare per layer.

## Side effects

- `trackcheck.py C <layer> --work tdc`: F.Cu 48 / In2 13 / In3 14 groups joined, **0 extra joins** on all four layers;
  In3 2 loose = zones Z304 / Z305 (no net, not teardrops); B.Cu 112 joined, 5 open (pours not drawn yet), 0 loose.
- DRC (`work\C\drafts\tdc\drc.json`): 63 violations = 55 clearance (routed copper, USB pairs etc.), 2 annular + 2
  via_diameter (VE012 / VE013), 2 isolated copper (In3 Z304 / Z305), 1 copper_edge_clearance (H5), 1 via_dangling
  (VCW023), plus 4 unconnected on B.Cu: exactly the known list; **no item involves a teardrop**.
- No thin neck is widened where the photo has none: the only drawn waists wider than the photo are C19.2-VCE034 /
  C27.1-VCE001 (~0.8 mil, D6); the pour necks N1-N4 are zones and carry no teardrops. The flares that sit over bare
  laminate are W3 (U4.2), W4 (TH2 B.Cu), D4 (L8.2), D8 (In2 VE028).

## Commands (examples)

- `.venv/Scripts/python.exe <scratchpad>\rtdc\tdw.py <spec> --ds 0,0.5,1,2,3,4,5,6,8,10 [--edge K]` (spec: name,
  layer, axis point, direction toward the land, half length, optional K)
- `tools\measure.py C cut In3.Cu 1211 214.4 --angle 0 --len 16`; `tools\measure.py C circle In3.Cu 1211 214 --rmax 16`
- `tools\view.py C B.Cu 1150 255 60 50 --work tdc --overlay auto|none --zoom 12 --out work\C\views\rtdc\c23_ov.png`
  (also `u4_*`, `h6_*`, `k4_*`, `x1_*`, `r3_*`, `c19_*`, `l38_*`, `th2_in2_*`, `th2_b_*`, `th1_b_*`, `l82_*`, `j2_*`,
  `ve016_*`, `vcw012_*`, `u55_*`)
- `tools\zonecheck.py C <layer> --work tdc --png work\C\views\rtdc\zc_<layer>.png`; `tools\trackcheck.py C <layer> --work tdc`

## Orchestrator's routing (2026-11-28)

- Tool change first (commit 730b3ef): per-pad / per-via teardrop classes (`teardrops/*.yaml`), so a land with a
  9-mil track can get its own flare while its land type keeps the thin-track class.
- Fixer `ftd1`: **W1** (per-pad classes for every 0402 / U5 land joined by a 9-mil track), **D2** (round pads with
  9-mil tracks: TP7.1, J1.7, U2.J6 / G8 / E4), **W2** (U4.4 / U4.5 per-pad), **W3** (U4's footprint class curved,
  ~0.6 of the land side).
- Fixer `ftd2`: **W4** (TH2.1 a small teardrop fitted to B.Cu + the In2 SW flare as a small SHUTTER_A zone on In2),
  **W5** (the four short links at their own measured width), **W6** (R3's land type its own class), **D8** (VE028's
  teardrop off if no layer shows a flare).
- Accepted: D1 (U2 dogbone waists ~1 narrower), D3 (U5 thin lands, 2 samples), D4 (L8.2's one-sided flare: KiCad
  limit; looked at again when B.Cu's pours are drawn), D5 (J1 / J2 ~1-2 wider at 0.5-1), D6 (~0.8), D7 (VE016: not a
  teardrop matter, registration), the listed KiCad limits.
