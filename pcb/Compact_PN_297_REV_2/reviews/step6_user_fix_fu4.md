# Board B: fixer fu4 -- the user's review comments 13-19 on B.Cu ("omit filling as on the image") (2026-12-01)

Opus; ~237k tokens, 60 tool calls. The fixer's final report, saved by the orchestrator. Build `draw.py B --work fu4 --drc
--no-photos`: no PROBLEM line, readback 0, 472 teardrops, every zone filled; DRC copper items identical to ru1's 116 (111
clearances, 2 In4 tongues, 2 dangling tracks, 1 dangling via; the other items = the step-7 drafts' mask bridges / text
warnings); trackcheck B.Cu 106 joined, 0 open / extra / loose. Files: `zones/bcu_west.yaml` (ZBW01 two holes, ZBW04, ZBW05),
`tracks/B.Cu/far_west.yaml` (TBA036); notes `FIXER fu4 (user review, 2026-12-01)`. Raw `measure.py` on B.Cu; design copper =
raw + 0.1 per edge.

- **13 (58.4, 306.3) / 14 (52, 331.6)**: the K3 band W of the Q1.1 / VW021 copper (ru1 filled from VW017's ring down to H5,
  EXTRA 540, plus fill below the finger under VW014, 64): one traced hole in ZBW01. E side the copper's own edge: 45 deg x + y
  = 371.9 (W edges at y 296 / 298 / 300 / 302: 76.08 / 73.89 / 72.03 / 70.35; vertical cuts x 72 / 76 / 78: x + y 372.0-372.1;
  continues TBA025's NW edge 372.14) from inside TBA025's pour_gap disc (82.0, 289.9) to a sharp corner (62.7, 309.2), then
  straight down x 62.7 (62.80-62.87 at y 310-317; Q1.1's land edge 62.97) into VW021's ring (below it the ring is the edge:
  copper from 325.63 / 324.2 / 323.25 / 322.46 at x 54-60), inside the ring to the ring / H5 overlap; the other sides inside
  bare clearances (H5, H8, H7, VW017's closed ring JBW008, Q1.2's 7.87): VW017 alone inside the hole (the agreed reading:
  isolated on B.Cu); top y 266.45 (the tip of the finger below VW014: copper ends 266.32 at x 52.3).
- **15 (85.3, 305.4)**: the dark lobe E of Q1.1 under TBA025's channel (EXTRA 76): a second hole in ZBW01, a rounded rectangle W
  x 79.2 / E x 91.0 (dark 78.98-91.27 at y 302), bottom y 309.0 (309.0-309.25 at x 84-88), corners r 5.0, top y 298.5 (inside
  the channel); the neck to fu2's Q1W hole (y 309-315) stays copper, as the photo.
- **16 / 17 / 18**: the gaps between R2.5-R2.8's E lands that the +2V8 band ZBW05 filled (EXTRA 35.1 / 35.9 / 32.1): ZBW05's W
  side gets three identical notches (the lands' own top / bottom edges carried E; photo gap heights 7.1-8.5 raw, centred on
  the land gaps within 0.2; the end x 396.5 (dark to 396.68 / 396.70 / 396.38); corners r 3.0 (dark width at x 396 4.8-5.9));
  between the notches the W side stays x 391.85 (R2.5-R2.8 still join the band by their E ends); TBA036's W end 398.4 -> 400.5
  (its round end reached 2.5 into the notch below R2.7).
- **19 (514.5, 239.5)**: the fill sliver below TBA034's elbow (EXTRA 13.5; the photo's copper edge = the track's own edge):
  ZBW04's E side `[515.65, 240.945]` -> `[515.65, 230.15], C14.1, [495.775, 240.945]` (inside the track's round end, then C14.1's
  clearance / land).

Zonecheck ru1 -> fu4 (mil^2): x 25-120 / y 250-360 EXTRA 702 -> 44 (MISSING 0 both); x 375-425 / y 222-292 EXTRA 113 -> 10
(MISSING 20 both); x 495-540 / y 205-255 EXTRA 18 -> 4 (MISSING 21 both); no new blob anywhere.

Not done: the finger below VW014's E side as the rule draws it (EXTRA 22.9; the photo's finger 1.9-2.8 wide < min_width 3.0:
drawn that thin it would vanish); the band's bottom-right corner (EXTRA 9.6, < 10, not commented); Q1.1's land corner ~1 into
the lobe (the land's position from step 3); JBW008 unchanged (VW017 now inside the hole); MISSING 20 at the band's E edge by
U1.2 (the known "U1.2 to the band 7.34").

Crops `work\B\views\fu4\`: `c13_{photo,ru1}`, `c13w_{photo,ru1,fu4}`, `c13top_{photo,ru1}`, `left_{photo,ru1}`,
`c16_{photo,ru1,fu4}`, `c19_{photo,ru1,fu4}`, `c19w_{photo,ru1}`, `zc_{s13,s16,s19}_{ru1,fu4}`; log `build1.txt`.
