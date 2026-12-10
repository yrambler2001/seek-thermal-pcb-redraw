# Board B step 6c: B.Cu east pours, drafter zbe (2026-12-01)

Opus; ~425k tokens, 98 tool calls. The drafter's final report, saved by the orchestrator. Private build `zbe`: no PROBLEM
lines for its files, no zone without fill; DRC no item involving its zones (111 known clearances; 5 warnings on other
drafters' layers). trackcheck B.Cu 106 groups joined, 0 open / extra / loose. Scratch / crops / logs `work\B\views\zbe\`.

**Tool problem found (fixed by the orchestrator, below): VE029's spokes deleted.** VE029 (1016.6, 340) has an N (5.88 raw)
and an S spoke (5.90 raw), clear on the photo; in the build both were missing (zonecheck MISSING 66 + 70 mil^2, crops
`T_VE029_photo/_build.png`): the spokes (x 1013.65-1019.55) lie inside the square pockets of C10.2 (to x 1018.68) and C9.2
(from x 1016.06); `relief()` took each item's spokes out of its own keep-out only, so a neighbour's keep-out removed them
(also ~5 mil^2 off C10.2's / C9.2's N spokes next to their lands). Connectivity unaffected (C10.2's spokes and the row
track join everything). **Orchestrator: `board.yaml relief_spokes_cross: true` + the tool change (each join's spokes, clipped
to its own relief, are taken out of every relief keep-out on that layer); private build `tfix`: the VE029 box (995-1040,
320-360) MISSING 0, EXTRA one 4 mil^2 blob; board C built with the option off: unchanged (readback 0, DRC 0 / 0 / 3
excluded).**

**Files:** `B/decisions/zones/bcu_east.yaml` ZBE01-ZBE07, `B/decisions/joins/bcu_east.yaml` JBE001-JBE013; no local rule.

**Sides:** only ZBE06 reaches an outer side (the bottom, decided y 440.49; raw 440.0-440.4 = 440.1-440.5 design at 6 points
x 1140.5-1146, its only stretch there). **The U4 pour's E edge is a straight line x 1356.6** (photo 1356.3-1357.1 raw: the
U4.4-U4.6 lands' right ends), ~27.3 from the board edge (F.Cu's right side 28.5): step 6a said no B.Cu pour reaches the right
side; this may be B.Cu's right side (orchestrator's decision).

| zone | net | priority | what |
|---|---|---|---|
| ZBE01 | GND | 27 | eastg54, U4's pour: the VE012-VE013 bar into U4.7, U4.6, VE021, VE022 (all solid) |
| ZBE02 | GND | 21 | eastg56: VE014's body down to VE018 |
| ZBE03 | GND | 22 | eastg56: R24.1's E spoke, the strip x ~1173, the blob above TP7 |
| ZBE04 | GND | 23 | g35: the band y 317.6-321.5, the S lobe and its branch |
| ZBE05 | GND | 24 | g35: L4.1's bridge pour round L4.2 / VE028 (its tip at (1290, 335) exactly from the rules) |
| ZBE06 | GND | 25 | eastg63: the J1 pour |
| ZBE07 | VDD | 20 | g34's wedge at L8.1's W side (lowest priority: on the photo it keeps the zone-to-zone gap from ZBE05's GND tip) |

All `min_width` 3.0 (the narrowest joins come out 3.9 band / 3.95 strip). Every outline through other-net centres; cuts
through same-net via centres only at VE012's W end and VE014's N half (inside reliefs, or where the photo ends at the via).

**Joins:** via reliefs (gap 11.0, spoke 5.91) VE014 S, VE018 N, VE029 N + S, VE035 SE (spoke 9.84: its link to J1.6); VE031
a closed ring (`join: none`). Pad pockets (gap 9.84, spoke 5.91) R24.1 E, C10.2 N + S, C9.2 N, C8.2 N, C6.2 N, L4.1 E
(spokes 5.47-6.07 raw; C6.2's 5.47 a little narrow: standard kept). J1.6 N / E / NW (5.91 / 9.84 / 9.84), J1.8 N / E / W
(5.91 / 5.91 / 9.84): their oval pockets grow round, the photo's within ~1. **Two wide links that could be step-5 tracks
(orchestrator's call):** the J1.6-J1.8 band (9.65-9.76 design, axis y 434.0) and the VE035 -> J1.6 link (~10.7 design),
drawn as wide spokes for now.

**Pockets without a cause (filled):** K_U4BAR (1258, 161), x 1252-1265, y 158-164, 56 mil^2 (the bar's top between VE012 and
C1.1: the photo at ring height 162.9 raw, the VE009 / TBF008 clearances fill to 157.9; joins nothing new; crops
`K_U4BAR_photo/_build`); K_J1BAND (1092, 426), x 1084-1100, y 420-430, 89 mil^2 (+22 below the band) (the original kept the
track gap from this same-net band; KiCad cannot cut a same-net gap; J1.6-J1.8 band to the pour, both GND, already joined;
`K_J1BAND_photo/_build`). Two areas that looked like pockets come out dark by the rules (unconnected islands): W of VE035
(with its relief), the strip below the GND row E of VE030.

**Places where the photo's gap differs (rule stays):** new: **U4.7's sides** (the photo shows the land-to-land gaps 10.8 /
9.7 design vs 7.87: ~2.5 / 1.8 more copper beside U4.7, EXTRA 280 + 178 mil^2, `P_U47SIDES_*`); new: VE028's VDD-side gap
~10 vs 8.27 (EXTRA 69 + 46, `P_VE028VDD_*`); known: the gaps between the R19 / C23 / R24 lands where tracks run (~35 each),
U4.5 S (36), the L4.2 corners (14-18 each), VE012's square bar end vs the round ring (MISSING 37).

**zonecheck** over its five zone boxes: MISSING 297 mil^2 (135 = VE029, fixed since; ~90 pre-existing non-zone copper: VIN
items, the VE028-L4.2 link); EXTRA 1426 mil^2 (mostly the places above).

**Look first:** VE029 (tool), U4.7's sides, K_U4BAR, K_J1BAND, the U4 pour's E side x 1356.6, the VE014 S / VE018 N reliefs
(its reading: 7.1 / 6.0 raw necks), ZBE07's priority.
