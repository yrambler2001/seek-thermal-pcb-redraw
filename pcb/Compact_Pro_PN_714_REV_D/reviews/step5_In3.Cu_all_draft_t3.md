# Board C step 5 batch 1: In3.Cu drafter t3 -- report (2026-11-27)

Saved by the orchestrator (the agent returns text). Opus. File `C/decisions/tracks/In3.Cu/all.yaml`, 16 entries
(T3001-T3016). Crops `work\C\views\t3\`.

**Drawn, per group** (raw widths; In3 design = raw - 0.7)
- g02 I2C0_SCL VCW012 -> VE001 (T3001): thin w 3, raw 3.2-4.3.
- g03 I2C0_SDA VCW015 -> VE002 (T3002): thin, raw 3.3-4.5.
- g04 CP_RST VCE017 -> VE003 (T3003): thin, raw 3.2-4.3.
- g05 BUCK_MODE VCW032 -> VE016 (T3004): thin, raw 2.9-4.6.
- g06 VBUS: VE008 -> VCE014 (T3005) wide w 9, raw 9.2-10.4; VE008 -> VE031 (T3006) wide, raw 8.0-9.9 (the x ~1141 leg
  scratched, 8.0-9.4); the VCE010 branch (T3007) thin, raw 3.4-4.0, ending on T3005's centreline.
- g07 P2_2 (T3008): thin; horizontal pieces raw 4.6-4.9 (design 3.9-4.2, still thin); the diagonal scratched (2.7-4.8).
- g08 U0_RXD (T3009), g09 P1_15 (T3010), g10 P0_1 (T3011), g11 P0_0 (T3012), g12 CAM_ARESET_N (T3013): thin.
- g13 CAM_FRAME: the VCW027-VCW031 link (T3014, constant raw 4.1-4.5, a track) and VCW027 -> VCE025 (T3015), thin.
- g14 SPIFI_MOSI (T3016): thin; its two bends are rounded on the photo, drawn as 45-degree chamfers.

**Left for the zones step**
- g01, the GND pour (25 vias with reliefs). VCW020 joins it only by one W neck at x 615-624, y 259-266 (6.8 wide, a
  spoke, not a track). The pour's W and E halves join only through VCE001's spokes at (875-907, 33-42).
- Not this drafter's groups, also zones: the islands P_E1, P_S, P_33 and the H2 run. No trace leaves a pour (no
  "3 mil inside the pour" ends).

**Unsure / measured**
- Trace axes ~1.6 off the via centre: VCW015 (725.0, 169.1), VCW032 (724.6, 357.5), VCW025 (565.4, 325.6; its pad edges
  read ~(565.9, 325.3), still 1.0 off): the traces kept on their measured lines, ended at the nearest axis point inside
  the 5.5 join distance. Smaller: VCE014 0.7, VCE020 0.61, VCE024 0.54 (same treatment). Shifted onto the centre (<=
  0.5): VCW019 0.47, VE016 0.41, VCE017 0.36, VW004 0.21, VE002 0.14. The ~15-mil neck into VCE013 aims at the centre
  (0.57 off; the "within ~1 mil" rule).
- VCW031's pad bulges toward g12 at (662.8, ~368): gap 2.97 raw there, 4.0-4.4 beside it; the drawn round pad leaves 5.6.
- VCW030's pad to g12: 4.43 raw (5.13 design) at x 630.6; drawn 5.6.
- g02 to the H2 run: 5.5-5.8 raw along the diagonal, 5.5-6.15 along y ~61 (one 3.74 at (802.7, 97.7) where H2 reads
  wide: a stain). g14 to P_S 5.9-6.7 raw; g13 to P_S 6.5.
- Scratches only, the traces continue: g05's vertical at x ~803.8 (y 230 / 260 / 270 / 310), g10 at (834, 289); g05's
  start is at x+y 1084.4 (the reading's y ~342 is 342.95).

**Checks**
- `draw.py C --work t3 --drc`: no PROBLEM line, no off-45 segment; DRC only the 3 known errors (via P2_2 vs U5.6, via
  VIN vs C23.2, H5's edge), none of t3's; 137 dangling-via warnings (no outer tracks yet).
- `trackcheck.py C In3.Cu --work t3` (g01-g14): 13 joined, 0 open, 0 extra joins, 0 loose; g01 not drawn (pour).
- Every trace looked at over the photo with the overlay (crops chk1-chk9).

Agent usage: ~299k tokens, 110 tool calls, ~14 min.
