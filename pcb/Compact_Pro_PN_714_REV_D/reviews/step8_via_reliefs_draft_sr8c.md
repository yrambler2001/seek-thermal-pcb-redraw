# Board C step 8: smooth, symmetrical via reliefs, drafter sr8c (2026-11-29)

Opus; ~472k tokens, 152 tool calls. The drafter's final report (saved by the orchestrator). The user's request
(2026-11-29): "vias thermal gaps are rough, can we make them more smooth like the original design was" / "and
symmetrical".

**Files:** `board.yaml` one line `relief_round: {F.Cu 2.5, B.Cu 2.5, In2.Cu 2.5, In3.Cu 2.5, In1.Cu 3.6, In4.Cu 3.6}`;
`joins/planes.yaml` JP020 (VE012) / JP021 (VE013) added, JP005 / JP018 / JP036 / JP052 changed, header updated;
`joins/in3.yaml` J3024; `joins/bcu_west.yaml` JBW010; `zones/planes.yaml` ZP01's 7 traced holes round VE012 / VE013
removed (the VCW024 -> VCW028 tab hole stays). Pad joins untouched. Every changed entry noted `STEP 8 sr8c`.

**Inventory** (148 via relief joins before, 150 now; no R via has one): F.Cu L 25 / S 3; B.Cu L 10 (+2 closed rings) / S 3;
In2 23 / 5; In3 21 / 5; In1 26 (now 28) / 5; In4 15 / 5. The only hand-traced via reliefs were ZP01's holes round
VE012 / VE013.

## The fit

Photo rays from each via centre every 2 deg across every gap piece between two drawn spokes (In1 98 pieces, In4 56, F.Cu
43, B.Cu 9, In2 49, In3 46), compared with a copy of the tool's shape (mismatch area per piece, mil^2).
- **Planes In1 / In4:** best at the tool's cap 0.48 x 7.45 = 3.58 (half-round bar ends): In1 21.8 -> 13.3, In4 19.2 -> 10.2
  per piece, against the photo's own piece-to-piece scatter 13.1 / 10.0. Disc, gap and spokes as decided fit best; cuts
  across all 190 standard plane spokes: narrowest 5.24-5.36 (sd 0.43-0.48): 5.4 confirmed.
- **Pours (F.Cu / B.Cu / In2 / In3):** best at 2.5 on every layer; the leaves start on the via ring (r 8.23-8.26): no
  disc; the decided gaps and spokes stay.
- **What one radius cannot do:** the original's pour leaves round their inner ends (spoke meets ring) with r ~5-6, their
  outer ends ~2.5; drawn, the inner ends are ~0.5-0.7 mil short. A second parameter (a fillet r ~5-6 where the spokes meet
  the pad) would close most of it (F.Cu 9.4 -> 8.2 per piece vs the photo scatter 7.6): a tool change, not visible at 1x.

## VE012 / VE013

- **In1:** the two standard keep-outs overlap in the shared bar and reproduce all seven bars and the V-shaped spoke copper
  (zonecheck in the pair's box MISSING 4 / EXTRA 11 mil^2, every blob ~1.0 thick); their small pads stay. The spokes facing
  the shared bar are drawn 0.4-1 wider than the photo's 3.0-3.7 near the disc; VE013's S-bar notch at (1267.6, 188.9) is
  not drawn.
- **F.Cu / In3:** already two standard reliefs, nothing traced. **In2:** their smaller gaps (7.8 / 8.4) and pocket P_1213
  kept (the photo's relief radii 15.2-17.1 raw vs the standard 17.6; the standard gap would cut the bridge to VE009).

## Exceptions re-checked

A spoke differs only if outside the standard spokes' spread at every radius, with a visible cause or a clear width
difference.

| | entries |
|---|---|
| back to standard | In1 VCE021 NE (4.88: inside the spread), VE010 NE (6.25: within the drawn-standard range to 6.39); In4 VCE030 SW (was 5.3), VE032 NW (4.77; the 3.6 reading a stain); In3 VE037 N (6.55-7.14); B.Cu VCW035 closed ring 10.0 -> 9.6 |
| kept, narrower | VCE001 NE / NW (4.36 / 4.59: the N bar merged with the top pull-back), VCE021 NW (4.53), VE018 SW (4.22), VCW002 NE (4.29), VW020 SW (a stub cut by VW024's anti-pad) |
| kept, wider | VE029 SE (7.18), VE023 SE (6.92): wider at every radius than any standard spoke |
| kept, missing spoke | VE005 NE, VE007 SE |
| kept, pours | In2 VW009 E (8.5), In2 VE020, In3 VW014 S, In3 VE036 S, F.Cu VE019 W (9.05 vs 6.93 +- 0.22), F.Cu VE027 gap 10.9, B.Cu VE005 W (land link) |

## Pad reliefs (report only)

The original's pad pockets have round ends at the spokes (r ~1.5-2; drawn sharp: zoom-level). Their outer corners are
nearly square (R22.1 F.Cu: the pocket edge 11.8 raw from the land corner on the diagonal, r ~1.6), while KiCad rounds a
pocket's outer corner with r = the gap (8.75): ~3 mil more copper on the diagonal (~16 mil^2 per corner), visible at 1x;
the same land-corner difference accepted in step 6a. Some pads already have traced square corners as zone holes (C25.1,
C22.1, C18.1, R1.1).

## Checks

Build: readback 0, no PROBLEM line. DRC: 406 at the start, 0 violations / 3 excluded at the end (8a's rules landed
meanwhile; these entries add / remove nothing). trackcheck unchanged (F.Cu 48, In1 1, In2 13, In3 14, In4 2, B.Cu 119
joined; 0 open, 0 extra joins; loose only In3's no-net zones). zonecheck in +-20 mil boxes round every joined via
(MISSING / EXTRA mil^2): F.Cu 163 -> 24 / 357 -> 389; B.Cu 135 -> 29 / 145 -> 156; In2 324 -> 198 / 566 -> 625; In3 622 ->
419 / 980 -> 1030; In1 1310 -> 236 / 96 -> 152; In4 806 -> 116 / 45 -> 65. Whole layer MISSING In1 3256 -> 2478, In4
1091 -> 649 (with 8a). VCE030's In4 spoke neck (2.0 drawn, 3.7-4.3 photo in the research) now ~4.0 (the W bar's round
end).

**Doubtful:** the pour inner ends at every pour via (e.g. F.Cu ~1017-1020, 163-166 by VE011); In3 VW014 S kept at 3.2
(cuts 5.2-5.8 at r 13-14 with one 3.2 reading; the crop shows a narrower spoke); In3 VE036 S 5.35 (heavily scratched);
VCE021 now asymmetric (NE standard, NW 4.5); VCW035 B.Cu EXTRA 22 -> 28 mil^2; In4 VE004 NE / NW read 3.3-3.7 at their
narrowest (left standard: scratches).

Crops `work/C/views/sr8c/`: `fit_FB.png`, `fit_In23.png`, `fit_In14.png`; `exc_In1.png`, `exc_In4.png`, `exc_pour.png`;
`changed_vias.png`, `ve1213_final.png`, `ve1213_sheet.png`; `pads_sheet.png`; `t1_F_VE011.png`.
