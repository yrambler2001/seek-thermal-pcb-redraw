# Board B, step 6: re-review of the fixes of the user's 12 comments on C4b (re-reviewer `rru`)

Frozen build `ru1` (all fixes) = "after", the shared build at C4b = "before". Photos and drawing only (view, items,
measure, zonecheck, trackcheck, the DRC file). Crops: `work\B\views\rru\` (`sNN_3.png` = photo | before | after per
spot, `sNNz_3.png` zoomed). Offsets: F.Cu -0.2, B.Cu +0.2, In4 0 (design width = raw + offset). Numbers in mil.

**Result: 12 ok, 0 doubtful, 0 wrong.** Every fix does what the user asked, matches the photo within the
measurement noise, and changes nothing else on its layer (whole-layer zonecheck deltas add up to the spots' own).

## Checks

- **trackcheck ru1:** F.Cu 42 joined, B.Cu 106 joined, In4 3 joined + the 2 known netless tongues (ZP401#2 / #3,
  "loose" as before); 0 open, 0 EXTRA JOIN, nothing new loose.
- **DRC ru1:** 116 = the shared 117 minus TFC026's dangling track (F.Cu at 117.07, 107.46 mm, gone). The 111
  clearances, 2 isolated copper (In4 tongues), 2 dangling tracks (the N8 stubs), 1 dangling via are the same items as
  in the shared build; nothing new on copper.
- **zonecheck whole layer, before -> after (mil^2):** F.Cu MISSING 515 / EXTRA 804 unchanged (spots 1-2 matched the
  photo already as tracks and still do as pour); B.Cu MISSING 759 -> 727, EXTRA 5585 -> 4136 (-1449 = the sum of
  the spot boxes below); In4 MISSING 1603 unchanged, EXTRA 950 -> 959 (spot 12's straightened side, as asked).

## The spots

1. **F.Cu (607.1, 225.7), C22.1's GND finger as pour: ok.** TFC024 / TFC026 are gone; ZFC01's outline now runs on
   SPIFI_SCK's centre (x 595.72) and a 45-deg free edge (x-y 373.75) to a round end (r 3.35 at 620.67, 242.19), with
   SPIFI_SIO3 on the other side. Photo (`cut F.Cu 607 200 --angle 0`): finger centre 607.04, raw 4.54 (design 4.34),
   gaps to SCK / SIO3 6.9 / 7.0 = the track rule; the drawn fill there is 604.78-609.36. Diagonal (`cut F.Cu 612 236
   --angle 135`): strip x-y 373.55-383.36 (drawn 373.75-383.17), the bare channel SW of it between the strip and
   SCK's diagonal as on the photo. zonecheck box 585-640 x 140-255: 0 / 0 before and after.
2. **F.Cu (733.5, 34.7), the GND stub as pour: ok.** TFC025 is gone; the fill between R25.1 / R25.2's clearances
   reaches ZFW03's top side (y 23.3). Photo (`cut F.Cu 733.5 33 --angle 0`): stub centre 732.49, raw 5.65; top edge
   (`edges` along x 733.5) y 24.35 raw. zonecheck box 715-752 x 15-55: unchanged (only the old slivers at the band
   below, <= 14 mil^2). The stub's top sits ~1 above the photo's end because it follows the measured top pull-back
   23.3 (the rule; zoom-only).
3. **B.Cu (75.4, 323.5), the lobe below Q1.1 bare: ok.** The dark finger between VW021 / Q1.1 and the pour E of it
   (x ~68-90, y 315-345) is now unfilled; VW021's ring and the neck NE of it into Q1.1 stay copper (VW021 still
   joined, trackcheck). zonecheck box 40-100 x 290-350: EXTRA 961 -> 591 (the blob at 77.6, 327.6 of 369 mil^2
   gone), 0 MISSING; the rest is the listed Q1W pocket (499, unchanged, filled by the user's choice).
4. / 5. **B.Cu (167.9, 136.9) / (171.2, 162.9), VW007's gap pieces: ok.** The N piece now ends in the photo's pointed
   tip at ~(172, 141), the S piece reaches x ~176 with its leg down at x ~148-152; VW007 solid in between.
   zonecheck box 140-185 x 128-172: before MISSING 40 / EXTRA 22 (the old lens shapes), after 0 / 0.
6. **B.Cu (216.2, 399.5), the curved finger above VW030: ok.** The finger from C15.2's pocket curving down to a round
   end at ~(210, 413) is now bare; its outline follows the photo's edges (zoom crop `s06z_3.png`). zonecheck box
   200-245 x 370-420: EXTRA 225 -> 21 (the 208 mil^2 finger gone); at `--tol 0.5` only two edge slivers of 1.0-1.4
   thickness remain (zoom-only). VW030 still solid in the pour; the MISSING 16 at C15's pocket corner is unchanged.
7. **B.Cu (402.8, 268), the +2V8 stub as a track: ok.** TBA036 (398.4, 266.535) -> U1.1 (419.6, 266.535), w 9.84;
   ZBW05's E side straight at x 404.0 from y 240.9 to 283.3; the lobe S of the stub bare. Photo (`cut B.Cu x 406 /
   406.5 / 408 / 409, --angle 90`): stub centre y 266.54-266.82, raw 8.76-9.22 (design ~9.0-9.4): the track is
   ~0.2-0.4 per side wider than the photo over its ~6 mil free length (the 9.84 class; zoom-only). Band E edge
   (`cut B.Cu 398 248`): 403.95 raw. zonecheck box 385-435 x 225-295: the lobe's EXTRA 115 gone; new only a 9.6
   mil^2 sliver (thick 1.8) at the band's SE corner (402.4, 282.2), where the photo's corner is slightly rounded
   (zoom-only). The other blobs there (R2's notches on the band's W side) are unchanged and not this comment.
8. **B.Cu (405, 213.7), the GND fill W of VW012 bare: ok.** ZBW04 now runs (405, 194) -> (413.5, 202.5) -> (411, 214)
   -> VW012; the fill stops at the via ring on the W, VW012 has no W spoke. Photo (`edges` along y 219.2): ring W
   edge 409.96 (drawn ring edge 410.15); the dark area's E edge x 414.1-414.8 at y 203-209 (`cut B.Cu 405 203/206/209
   --angle 0`) matches the drawn edge. zonecheck box 395-435 x 190-240: EXTRA 252 -> 6 (the 246 mil^2 lobe gone).
   Small remark: the pour's corner at (408.5-412.5, 198-202) is a 45-deg chamfer where the photo's corner is square
   (photo edge at x 410.5 ends at y 201.75, `edges`; drawn ~199.5): MISSING 7.8 mil^2, zoom-only; optional tweak:
   start the chamfer at ~(408.5, 200.5) instead of (405, 194).
9. **B.Cu (1300.4, 188.3), U4's pour at 90 / 45 deg: ok; the N side is right on the photo.** ZBE01: W x 1284.45 and E
   x 1320.65 (U4.7's land edges), N y 180.56, chamfers (1279.5, 162) -> (1298.06, 180.56), (1320.65, 224.51) ->
   (1328.14, 232), (1284.45, 237.96) -> (1299.65, 253.16). Photo (`edges B.Cu` along x 1302 / 1310 / 1317, y 168-192):
   the pour's N edge at y 180.64 / 180.63 / 180.78 raw (design ~180.5-180.7) = drawn 180.56; on the NW chamfer y 177.6
   at x 1295 (drawn 177.5) and 171.0 at x 1288 (drawn 170.5). W edge 1284.55-1284.74 raw at y 192-230 (drawn
   1284.45); E edge 1320.77-1320.94 (drawn 1320.65); E chamfer 1326.07 at y 230 (drawn 1326.14); SW chamfer within
   0.5. zonecheck box 1240-1360 x 140-270: EXTRA 593 -> 100 (the side bulges 279 + 177 and the 36 strip at y 232
   gone), MISSING unchanged (49: the known spot NE at 1333.9, 183.5 and a sliver).
10. / 11. **In4 (516.7, 202.2) / (507.6, 210.9), band 1's step at 45 deg: ok.** VDD side: vertical step x 518.2, y
   198.21 -> 205.07; +2V8 side: horizontal step y 212.3, x 504.01 -> 510.87; each 6.86 long = 4.85 across the band,
   together 20.0 -> 10.3 (the narrow part's two diagonals are 10.30 apart). Photo (`edges In4.Cu`): the VDD step at x
   518.54 (y 201.5), the +2V8 step at y 212.24 (x 507.5). zonecheck box 490-535 x 185-230: EXTRA 20 -> 0, MISSING 0.
12. **In4 (596, 198.7), the hook leg's VDD side straight, then 45 deg: ok (as the user asked).** VDD's outline now
   (598.25, 201.37) -> (579.42, 220.2): the leg's W side straight at x 598.25 like the E side (608.55), the 45-deg turn
   at the inner corner, the band 10.30 wide through the bend. Photo (`edges In4.Cu` along y 185 / 192 / 198 / 204): W
   edge 598.5 / 598.0 / 595.1 / 594.9, E edge 608.3 / 610.5 / 609.1 / 608.6: the photo's band wobbles (a 3 mil bulge
   to the W at y 196-206, a 2 mil one to the E at y 188-195). zonecheck box 570-620 x 170-232: the new EXTRA 31 mil^2
   (597.0, 198.7) is the W bulge, now copper by the user's choice; the E one (10.5) was there before.

## Nothing wrong; small remarks (zoom-only, no change needed)

- Spot 8: the 45-deg chamfer at the pour's NW corner by VW012 cuts ~2 into the photo's square corner (7.8 mil^2).
- Spot 7: TBA036 (9.84) reads ~0.5 wider than the photo's stub (design ~9.0-9.4) over ~6 mil; the band's SE corner
  sliver 9.6 mil^2.
- Spot 2: the stub's top follows the top side's pull-back (23.3), ~1 above the photo's end.
