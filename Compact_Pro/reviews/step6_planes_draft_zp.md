# Board C step 6b: the planes In1 / In4 -- drafter zp, report (2026-11-27)

Saved by the orchestrator (the agent returns text). Opus, ~437k tokens, 133 tool calls, ~39 min. Files
`C/decisions/zones/planes.yaml` (ZP01 In1 GND, ZP02 In4 VDD, ZP03 In4 +2V8; `min_width` 2.5) and
`C/decisions/joins/planes.yaml` (JP001-JP053: In1 33, In4 15 + 5). Helpers and outputs `work\C\views\zp\`.

**Build (`--work zp`)**: no PROBLEM line, no "no fill" note, readback 0 differences; trackcheck In1 / In4 every group
joined, 0 EXTRA JOIN; DRC only the known items (55 clearances of the routed copper, H5's edge); the warnings / 12
unconnected are GND / VIN_LDO items on layers whose pours are not drawn yet.

**Edge pull-back (survey -> drafter)**: In1 top 24.66 -> 24.60, bottom 17.77 -> 17.66, left 16.49 -> 16.63, right
16.14 -> 16.46 (the full height; the survey's y 140-340 only, the photo bows ~1); In4 top 25.18 -> 25.15, bottom
17.62 -> 17.42, left ~16.6 -> 16.67, right 16.77 -> 16.87. The bottom rises toward the bottom-left on both layers
(In1 2.2, In4 1.4, several times the scatter): one tilted straight piece from x 473 (In1) / 545 (In4). Right corners
sharp (readings r ~0.3-3.2, not resolvable). Top-left: an arc tangent to the drafter's side lines, In1 centre
(151.99, 159.96) R 135.36, In4 (152.32, 160.80) R 135.65 (the free fits agree with the survey, 0.5-1.1 off the side
lines). Bottom-left: traced through the drafter's own radial measurements; where H5's anti-pad merges with the cut the
outline runs through the anti-pad.

**In4 slot**: axes within ~0.3 of the survey; width 11.3 (39 cuts, 11.26), the first part 21.3 (21.34). Two changes to
the survey: the U's two top corners are 45-degree chamfers (both edges measure straight), not an arc; the east end
does not turn at (1159.35, 423.5): it leaves y 423.55 through VE038's / VE034's anti-pads diagonally to (1159.4,
396.5). The 21.3 -> 11.3 step lies just before VW013 (a vertical step at x 511.3 on the VDD side, a horizontal step at
y 220.1 on the +2V8 side). 45-degree corners sharp within 0.5, except the inner corner at (1159, 180) (~2.7 deeper):
a short chamfer on ZP03.

**Joins**: the standard relief (disc 20.25 L / 18.4 S, gap 7.45, four spokes 5.4 on the diagonals) on every other via
(each via looked at on a crop, every spoke cut at 4 radii). Missing: In1 VE005 NE, In4 VE007 SE. Narrower: In1 VCE001
NE 4.4, VCE021 NE / NW 4.5, VE012 NE / SE 3.45 / 3.65, VE013 SW / NW 3.95 / 4.35, VE018 SW 4.3, VW025 NW 3.15; In4
VCW002 NE 4.4, VW020 SW 4.35 (a stub cut by VW024's anti-pad). Wider: In1 VE010 NE 6.9, In4 VE023 SE 7.25. Scratches
kept at 5.4: In1 VE027 SE, VE036 NE; In4 VE004 NW, VE025 NW, VCE028 SE.

**Extra tracing** (dark laminate no rule makes, found by zonecheck, traced from measurements): In1 the VCW024 ->
VCW028 tab; In4 the VCW008-VCW009 bar, the VE009-VE012 bar, the VW021 / 022 / 025 cluster, the lobe below VW013 /
VW016, VW001's neck into the slot.

**zonecheck**: In1 309 MISSING (3610 mil^2) / 35 EXTRA (428); In4 145 / 1156 and 27 / 280. Mostly crescents round the
via barrels (read 0.4-1.5 off-centre) and slivers below the 2.5 minimum width (TH1's N sliver, H5's W sliver). Kept,
not patched into the rules: TH2 on In1 (its anti-pad (+1.2, +1.3) off-centre and elongated: 58.4 wide, 54.6 high:
MISSING 103, EXTRA 46 + 28), VCW035 on In4 (anti-pad ~2.7 lower than the rule circle), H2's W / H3's SE anti-pads
1-2.7 larger, the top-left arc's 2-mil EXTRA where it meets the top edge. VW027 confirmed: anti-pad In1 25.2, In4
27.1 (the rules give the same).

**Look at first**
1. VE012 / VE013 on In1 (reliefs 23.4 apart): each relief's keep-out cuts the other via's spokes; the V-shaped spoke
   copper between the two vias is lost (MISSING 65 + 59 mil^2, 5.4 thick), and the photo's shared gap bar also eats
   into both copper discs, which the build cannot do (EXTRA 22 + 13). The drafter wrote the photo's spoke widths and
   did not work around it; both vias stay joined through their other spokes.
2. The U chamfers and the east-end diagonal (both differ from the survey).
3. ZP03's added outline points (the VW013 lobe, VW001's neck) and the four holes.

## Follow-up (orchestrator's decision on item 1, 2026-11-27)

Decision: no tool change; the VE012 / VE013 pair drawn with existing mechanisms. The drafter deleted JP020 / JP021 (both
vias join ZP01 solid; the ids stay unused, 51 join entries) and traced the photo's seven gap bars round the pair as
`holes` of ZP01 (`edges --thr 165`): the shared middle bar x 1250.19-1262.74, y 169.22-185.82 (13 measured points, its
edge bulges), VE012's N bar (merges into VE009's anti-pad above; bottom y 167.5-168.2, rounded bottom corners r 3.5),
VE012 S / W, VE013 N / S / E (stadium bars, arc ends r 3.45-3.75; VE013's S bar keeps the photo's small notch). The
spokes, the V-shaped copper above and below the shared bar and the discs are fill now (crop `work\C\views\zp\pair_after.png`).
zonecheck in the box 1220 150 1295 205: MISSING 9 blobs 190 mil^2 -> 1 blob 35 (VE009's off-centre barrel ring);
EXTRA 2 blobs 36 unchanged (the shared bar reaches 6.0 / 4.9 from the via centres, inside the 16.25 via pads: a zone
hole cannot remove pad copper). Rebuild clean: readback 0, DRC unchanged, trackcheck In1 joined, 0 EXTRA JOIN.
Other close pairs checked (reliefs within ~35): In1 VE019-VE020 (27.6 apart), VE033-VE036 (27.1); In4 VE032-VE035
(27.9), VE023-VE024 (34.8), VE024-VE025 (35.1): the facing spokes stay out of the neighbour's relief (but ~0.7 at their
outer ends), the facing gap bars merge as drawn; zonecheck blobs <= 8.7 mil^2 / 2.5 thick (one 28 mil^2 at In4 VE023's
S bar = the bar smaller on the photo). No change.
