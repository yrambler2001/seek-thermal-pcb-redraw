# Board B step 5: B.Cu far-east drafter bf (2026-12-01, wave 2)

Opus; ~344k tokens, 129 tool calls. The drafter's final report, saved by the orchestrator. File
`B/decisions/tracks/B.Cu/far_east.yaml`, 31 entries TBF001-TBF031 (TBF031 sits after TBF008: one trace split late);
crops `work\B\views\bf\`.

Drawn (raw; design = raw + 0.2):
- g48 (VBUS): L3.1 -> VE008 own width **`w 5.6`** (25 readings, mean 5.37 -> 5.57 design); VE008 -> L1.1 wide link
  (10.2-12.5).
- g49 / g50: L3.2 -> VE015, L3.3 -> VE017 thin (mirror-image short links: SE / NE step, a short E piece, a 45 stub into
  the ring; narrowest 3.43-3.90).
- g45: R10.2 -> R11.2 thin (4.0-4.25); R11.2 -> VE004 thin short link (narrowest 5.74).
- g51 (VIN), all wide: L1.2 -> VE009 link (10.9-12.7); VE009 -> C1.1 link at y 146.0 (narrowest 10.75); C1.1 -> U4.4
  (9.2-10.0); U4.4 -> U4.5 (8.9-9.4).
- g52: C1.2 -> J8.1 wide link (9.7); VE010 sits inside J8.1.
- g53 / g66: the via inside the land: joined, nothing to draw.
- g55 (BUCK_SW): U4.1 -> L8.2 wide (9.05-10.2).
- g57 (BUCK_FB): R24.2 -> R19.2 -> C23.2 and R24.2 -> U4.3 wide (9.0-9.8).
- g58 (BUCK_MODE): VE016 -> U4.2 thin (4.0-4.4).
- g59: TP8.1 -> VE019 wide (9.6-10.0).
- g60: VE028 -> L4.2 wide.
- g62: VE032 -> J1.7 **mid** (narrowest 7.76).
- g64 / g65: J1.9 -> VE033, J1.10 -> VE034 thin (3.6-4.0).
- g34 (VDD): the R3.5-R3.8 chain thin (3.5-4.4); R3.5 -> C10.1 thin (4.1-4.25); the top row C10.1 ... C6.1 one wide track
  through the lands and vias (joints 11.5-13.7); C6.1 -> VE027 -> C23.1 -> R19.1, the branch to TP7.1, and TP7.1 -> L8.1
  wide (9.1-9.8).
- g35 (GND): the bottom row C10.2-VE029-C9.2-C8.2-C6.2 one wide track (bridges a constant 9.0-9.4); C6.2 -> L4.1 and
  L4.1 -> VE031 wide links.
- g54: only VE012 -> VE013 drawn (wide link). g56: only VE014 -> R24.1 (wide link, 9.6).

Left for step 6 (zones):
- g35: the middle band (y ~316-322, x 985-1119) with spokes down to the GND lands and dark pockets between: read as a
  pour with thermal reliefs (gap ~10), not a trace (the width survey had it as a plain thin trace); the band y 358-368
  under C10.2 / VE029 with its dead-end branch down to y ~394; L4.1's east spoke (y ~337.6, raw 5.8-6.3) into the strip
  x 1170-1184; the floating pour round L4.2 and the piece y 303-318, x 1140-1200.
- g54 (open in trackcheck): the band from VE013 curving into U4.7's top-left corner (13-15 wide), the copper U4.7 - U4.6,
  the pour with VE021 / VE022.
- g56 (open): the strip x 1170-1177 from y 166 down to a blob at y 268-278 (left edge steps at y ~205: 3.4 above, 5.8
  below: a pour sliver); R24.1's east spoke into it (5.7-6.2); VE014's wide body down to VE018.

Unsure:
- VE028-L4.2 (1203-1220, 312-323): a broad wedge (13-20 across): drawn wide; maybe a small zone.
- VE032-J1.7 (1104.5, 384.3): the narrowest reading where two round ends touch: mid.
- VE009-C1.1 (1256-1268, 141-153): a sloping flare, narrowest centred at y 146.8; drawn at 146.0 to stay within ~1 of
  the copper on both sides.
- VE012-VE013 (1263, 170.8): as tall as the via rings and continuing as the g54 area: maybe all zones.
- The R3 chain: joints at x 970.9, 0.53 left of the lands' centres: the measured axis kept.
- The two rows: one straight wide track each through several lands / vias, within 0.11 (top) / 0.28 (bottom) of the
  centres.

Checks: `draw.py B --work bf --drc`: no PROBLEM line, no off-45 note for this file, readback 0. DRC on B.Cu with these
tracks: only USB_DP_CONN / USB_DM_CONN TBF020 / TBF021 (x 1188-1200, y 405-414), drawn 4.38 vs the 5-mil rule; photo gap
4.85-5.14 raw (4.65-4.94 design): the original's (drawn smaller because those traces read 3.6-4.0 raw, below the thin
class). trackcheck (owned groups): 18 joined, 2 open (g54, g56: zones), 0 extra, 0 loose; whole layer 0 extra, 0 loose.
Overlay checked along every trace.
