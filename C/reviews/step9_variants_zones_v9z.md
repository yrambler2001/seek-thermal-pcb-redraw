# Board C step 9: drafter v9z (variants: pours and planes, 2026-11-30)

Opus; ~369k tokens, 69 tool calls. The drafter's final report (saved by the orchestrator). The user's choices 2a, 3a,
4a, 5a, 7a and the settled connection-width handling. Part files `C/decisions/variants/jlcpcb.zones.yaml` /
`pcbway.zones.yaml`: 4 widened-track rules, 83 neck rules, the 7a hole rules, 2 connection-width exception rules, 1
`zones` entry, each with its note. Private builds `v9z_j` / `v9z_p`: **DRC 0** on both (readback 0, no PROBLEM lines,
0 unconnected).

**2a, necks.** Base: each pour keeps its faithful edge along every widened 4-mil track (pour-to-track clearance = the
faithful value - 0.5: F.Cu 6.5, B.Cu 6.6, In2 6.7, In3 6.8; Z305 keeps R301). 83 per-item rules ease the pinching
neighbour (track net, land, via ring or hole; per zone, vias by position), measured from the true faithful neck width,
aiming at 4.3: pour-to-item >= 4.3, inner hole clearances >= 8.45 (both fabs' minimums hold). Restored: N1 (1,282
mil^2), N3 (1,109), the ZFE01 piece x 848-901 (768), In2's bottom strip (293), In3 Z303's strip along T3017 (209; the
dangling-track finding gone), the In1 / In4 plane webs between cut-outs, the pinch necks along the widened tracks.
**The In4 neck at (663, 342)** (v9t's note): the VDD plane web between VCW027's and VCW031's cut-outs (3.75 drawn),
which KiCad filled as a 1.4-3.05 pinch or not at all: both cut-outs eased 9.6 -> 9.3, the web 4.35, filled the same
way every time (builds b3-b5, both fabs); the matching In1 webs alike. Not restored (both fabs): ZFW01 (650, 157) 42
mil^2 (pinched by its own traced outline), ZFW01 (319, 202) 29 and In3 (1127, 143) 6 (easing U3.2 + its track / the
VBUS track did not bring them back: rules dropped), ZFW01 (640, 247) 20 (would need < 4 spacing), a 2-mil sliver along
N1 (42), the B.Cu island (695, 406) 39 (a separate piece, not pinched), 49 mil^2 of interior tips pinched only by their
own outline or In4's split (ZBC05, the split corner x 638-648, two In2 tips).

**3a, fingers.** ZBW03 restored (R9.2 / C11.2 eased for that zone; +93 mil^2). ZFW03: the outline's east edge 808.3 ->
808.9 at y 128-158 and C13.2's clearance 6.6 for that zone: the strip 4.5 wide. Still lost: the two finger tips toward
x 826 (lands ~12 apart) and two spur points (~14 mil^2): no 4-mil copper fits there with 4-mil spacing.

**7a, plated holes to inner copper.** JLCPCB: In1 / In4 0.3 mm from every copper item at all 7 holes; In2 / In3 H4 /
H5's pour cut-outs to 0.3 mm, tracks / vias checked against all 7 holes (the larger TH / H1-H3 cut-outs on In2 / In3
untouched); cost 12,784 mil^2 of plane in 18 pieces. PCBWay: In1 / In4 to 8 mil; cost 125 mil^2.

**4a / 5a (accepted).** The taper tips along the straight outer sides: 26 pieces, 337 mil^2 (both fabs). The chipped
corner: 0 (JLCPCB) / 6 mil^2 (PCBWay) at the time (the corner redrawn meanwhile by ol9).

**Connection width** 25 / 24 -> 0: the plane loops kept as documented exceptions by rules `*_necks_In1_GND` /
`*_necks_In4_VDD` (min 3.65; KiCad found 3.71-3.84; the build's `exclusions` cannot target connection-width markers, so
D's rule pattern); ZFW01 (695, 57) / ZFE03 (1063, 307) gone with the necks.

**Fill area, faithful vs variant:** JLCPCB -5,458 mil^2 (the 7a cut-outs -12,784, growth elsewhere ~+7,300); PCBWay
+6,890. The growth: pour closer along the eased nets' tracks / vias (KiCad's rules are per net and layer): F.Cu ZFE01
+1,895, ZFW01 +1,167, ZFE03 +535, ZFE02 +470; PCBWay also In2 +1,077, In3 +589.

**Doubtful (the drafter):** some easings move a pour edge up to ~2.7 closer along a whole net in that zone (BUCK_MODE in
ZFE01 4.3, RESET_N in ZFE02 4.3, USB0_VDDA3V3 4.4, USB_DM_CONN 5.0-6.0, USB0_ID 5.3): visible at 1x along USB0_ID
(`c02`); the alternative is losing those pieces. VE012 / VE013's In1 joints (3.76-3.81) fall under the In1 loop
exception. **Orchestrator:** the easings are accepted as D's (D: "thin pour bands grow along those nets' items"; the
user's "no piece lost"); VE012 / VE013 also join on F.Cu (JFE010 / JFE011 spokes), In2 (J2018 / J2019), In3 (J3015 /
J3016) and B.Cu (solid): In1 is not their only joint, so the loop exception holds. A stray build log the drafter left in
Git Bash's root (`C:\Program Files\Git\b0_p.log`) could not be removed by the session (safety check): for the user.

**Crops** `work/C/views/v9z/` (`cNN_*_photo` / `_faith` / `_jlc`, cross on the spot): c01 N1 strip, c02 N3, c03 ZFE01
768 piece, c04 ZBW03, c05 ZFW03, c06 Z303 / T3017, c07 In4 web (663, 342), c08 the 7a cut-out at H1 on In1, c09 In2
bottom strip. Helpers in the scratchpad `v9z/`.
