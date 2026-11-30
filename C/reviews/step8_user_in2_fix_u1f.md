# Board C step 8, the user's KiCad review: fixer u1f (2026-11-30)

Opus; ~229k tokens, 63 tool calls. The fixer's final report (saved by the orchestrator). The user's finding (KiCad mm):
"near camdata4 and camdata3 vias on in2.cu there is artificial cut in copper pls remove it; also near x112 y110; also
near 118 104, 119 103, 118 108, 112 110". Decision: at these spots the pour edge is what C's rules make (the knockouts'
own cusps), not a traced cut across them; one rule per layer and type, so every In2 pocket / cut cusp of that kind.
Only `C/decisions/zones/in2.yaml` changed (Z201's holes and note, Z202's outline and note), private build `u1f`.

| spot (board mil) | change |
|---|---|
| 1 CAM_DATA4 / CAM_DATA3 (P_C08) | hole removed: a ~4.9 copper bridge between VW008's and VW011's knockouts (the photo dark there) |
| 2 (112, 110) mm (P_C20) | hole removed: the copper runs to T2002's channel / VW020's knockout |
| 3 (118, 104) mm | hole 1 rerouted (661.9, 138.2) VCW010 -> (662.0, 106.2) VCW007 -> (692.8, 106.2) VCW008 -> (692.7, 74.2) VCW003 -> (724.8, 74.1) VCW004, replacing the traced (655, 130) .. (705, 66): the cusp above VCW006 / VCW007 (copper to y ~98.7), the traced corner below them (y ~113.6) |
| 4 (118, 108) mm | (641, 263) -> (662.8, 263.9) replaces (644, 252.4) .. (653.5, 251.8): the cusp to y ~256.6 |
| 5 (119, 103) mm | read as the flat cut between VCW003's and VCW004's knockouts (~706-712, 65-70), fixed by spot 3's reroute (tip y ~69.7). The neck (688, 56) between VCW002 / VCW003 is rule-made, unchanged (fill 4.2, photo 6.0): the user's coordinate is closer to it -> a question |
| same rule | P_LOBE, P_BAR, P_C28, P_1213 removed (all sat where knockouts / channels nearly close, 2.3-5.6 of dark); P_LOBE's finger now runs to T_e's channel (y ~432, flat end) |
| the notch (676-688, 89-97) | not kept: closed below by VCW008 (overlaps VCW007's knockout, 0.55 from VCW003's, below min_width), so a cut cusp too; copper to y ~100.2 / ~92.9 (revert: the old vertices (668, 95) .. (687.5, 88.5)) |
| Z202 (beyond the list) | its traced notch S of VCE002 cut the cusp between VCE002's relief and VCE003's knockout: outline (767.25, 122.05) -> (756.6, 106.1) -> (757, 90) -> (744, 76), +19 mil^2; VCE002's fill disc unchanged, Z202 not joined to Z201 |

**Kept traced:** only the edge under VCW035 ((687, 419.56) .. (702, 424.62)): T2004's / T2003's channels leave ~19.6
open there, not VCW035's knockout -> a question for the user (`before_10_vcw035.png` / `after_10_vcw035.png`).

**Self-check** (`--work u1f --no-photos --drc`): no PROBLEM lines, readback 0; DRC 0 violations / 0 unconnected / 3
excluded; trackcheck In2 13 joined, 0 open, 0 extra, 0 loose; Z201 / Z202 / Z203 one fill piece each; Z202 / Z203 still
17.44 from Z201's fill. Z201 +~400 mil^2; the fill diff against the shared build shows only the intended pieces.

**Crops** `work/C/views/u1f/`: `before_N_*.png` (shared) / `after_N_*.png` (`--work u1f`), `--fill` over the photo, N
= 1 P_C08, 2 P_C20, 3 VCW006 / VCW007, 4 VCW020 cusp, 5 VCW003 + the neck, 6 lobe, 7 bar, 8 C28, 9 P_1213, 10 VCW035,
11 Z202; `cmp_1.png` .. `cmp_5_z202.png` side by side.

**Survey, no change** (the same kind on other layers, from their zone notes): In3 Z301 holes (1024-1033, 303-318)
VE023 / VE024, (905-912, 298-318) VCE022 / VCE023 W, (1189-1203, 203-220) VE016's loop, (1128-1147, 384-396) VE029 /
VE034, (1226-1237, 388-402) VE033 / VE036, the outline notch (473-483, 26-38) at TH1; In1 ZP01 hole (697-707, 296-312)
VCW024 -> VCW028; In4 ZP02 hole (704-714, 102-109) VCW008-VCW009, the outline notches VW013 / VW016 lobe (~518-526,
235-259), VW001 (404-411, 99-117), VCW035's tab; In4 ZP03 holes (335-358, 370-393) VW021 / VW022 / VW025, (1237-1253,
155-171) VE009-VE012; F.Cu ZFW01 holes (317-328, 190-200) W of VW009, (608-618, 46-57) C25.1 into VCW001's relief
(C22.1's three corner holes: a pad-pocket shape, another kind); F.Cu ZFE01 the pocket round VCE021, hole (968-1003,
241-278); B.Cu ZBW01 pockets below C16.1 (197-210, 287-302), the C2.1 strip's E end (128-138, 271-290), between R5.1
/ R5.2 (~374-383, 344-356); B.Cu ZBC04 the "smile" slot (1064-1107, 423-437). Not listed: N27WP's text pocket, the U3
row edge (the user's choices).

**Doubtful:** the new copper at P_C08 / P_LOBE / P_C28 / the notch sits where the photo is dark (the user's decision;
zonecheck EXTRA rises there). `C/README.md` step 6c still says "six traced pockets" (the orchestrator's file).
