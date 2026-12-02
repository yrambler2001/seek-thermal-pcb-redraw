# Step 3, type agent fp3b: the ICs, the SPI flash, the sensor die's bond lands (2026-12-02)

Brief: the orchestrator's `S_fp3_common.md` + `S_fp3b.md` (scratchpad). Report as given by the agent (saved by the
orchestrator). Scratch `work\sensors\fp3b\`, check PNGs `work\sensors\fp3b\check\` (composites c_flash, c_u4u2h,
c_u2f, c_dies, c_misc).

The SPI flash's 0.8 mm pitch is confirmed, so the x scale of both half boards stands and the frames need no fix. 16
land types in `sensors_common\footprints\`; all load without problems in `decisions.Design` (checked on S206_full and
S304_half); the check drawings sit on the photo lands on every board.

## The flash and the x scale (S304_half, S206_half)
- S304_half's flash is marked "MX25 / L3233F" with a pin-1 dot: a Macronix MX25L3233F. Body about 4.0 x 2.95 mm, 4
  leads per long side: the 8-USON 4 x 3 mm package, pitch 0.80 mm.
- S206_half's flash has a blank top but the same body and the same copper: the same package.
- In the current frames B.Cu reads 0.8005 mm on S304_half (rows 31.54 / 31.48 mil) and 0.7998 mm on S206_half (31.45 /
  31.53); fit noise about +-0.15 %.
- With the scan's +0.10 % instead of the frame's +0.36 %, S304_half's flash would read 0.7984 mm (-0.20 %): the +0.36 %
  frame fits better.
- Datasheet not in `datasheets\`. Wanted: Macronix MX25L3233F,
  https://www.macronix.com/en-us/products/NOR-Flash/Serial-NOR-Flash/Pages/spec.aspx?p=MX25L3233F (its PDF).

## Land types (mil, measured on B.Cu / F.Cu; each file's note has the numbers)

| Type | Part | Boards | Verdict |
|---|---|---|---|
| `USON8_4x3_P0.8` | flash U3; 8 lands 12.5 x 32.5, exact 0.8 mm, rows 125.68 apart, no exposed-pad land | S206_half, S304_half | own; the two boards agree within 0.5 |
| `SC70-5_S` | U4, SOT-353 marked "-AG-" (function unknown); lands 3 + 2, corner lands 21.95 x 22.55 at +-29.475 (outside the 0.65 mm leads), middle land 13.9, rows +-35.27 | S206_half, S304_half | own; the boards differ by up to 0.6 per edge (inner sides, middle width): doubtful whether two variants are needed |
| `X2SON4_DQN_EP` | U2 marked "CI" = TI LP5907SNX-2.8 (LP5907 package addendum) | S206_half, S304_half | A's values: the lands merge into pours there, but columns +-12.8, inner ends +-10.3, chamfer and diamond match A within ~0.3-0.9 |
| `X2SON4_DQN_W10.3` | the same LP5907; lands 10.3 x 17.15 at +-13.375 / +-19.075, chamfer 5.5, diamond 21.9 | S206_full, S304_full | own (narrower and further apart than every A-D type); the outer ends visible only at the land corners: doubtful |
| `XO_4P_2.5x2.0_S` | 4-pad metal can under the potting, ~2.24 x 1.78 mm, probably the MCLK oscillator; lands 21.7 x 28.9, columns +-35.5, rows +-23.5 | S304_half, S206_half (X-ray only) | own; pin 1 by convention only |
| `SENSOR_18P_P0.229_S206F` | die bond lands, 18 at B's 9.0252 pitch (measured 9.0247), 12.84 x 3.84 | S206_full | B's pitch, own length (B's 11.45) |
| `SENSOR_18P_P0.233_S206H` | 18 lands, measured 9.1597 (0.2327 mm), drawn at 0.233 mm, 12.47 x 3.46 | S206_half | own; 1.5 % larger pitch than S206_full / B: real (S206_half's P3 pitch is exact) |
| `SENSOR_23P_P0.24_S304H` | 23 lands, C's 12.4 x 4.18 on a straight 0.24 mm pitch | S304_half | C's land size; C's whole-mil positions do not fit (rms 0.33 vs 0.13) |
| `SENSOR_23P_P0.24_S304F` | 23 lands (not 22), 14.1 x 4.26, 0.24 mm | S304_full | own |
| `SENSOR_23P_P0.24_S27` | 23 lands, 14.75 x 5.63, 0.24 mm | S304_full_27 | own |
| `TP_D17.3` | TP1, round test land | S206_half | B's values (measured 17.67 / 17.39) |
| `TP_D18.3` | round test lands on traces | S304_full (17), S304_half (1) | own (spread 17.8-18.6) |
| `TP_PourMask_D25.2` | round contact cut into the pour by its mask opening, no copper edge of its own | S304_full | own |
| `FPC12_P0.5_TABS` | unpopulated 12-contact connector footprint: 41.4 x 10.7 lands at 0.5 mm plus two 37.85 x 19.4 tabs (pins 13 / 14) | S206_full | own; part unknown |

All the bond-land types use B / C's frame (land 1 at the top) and are bare (F.Cu + F.Mask, no paste).

Bond-land pitch, whole row, per board:

| Board | Fingers | Pitch, mil (mm) | Fit rms |
|---|---|---|---|
| S206_full | 18 | 9.0247 (0.22923) | 0.26 |
| S206_half | 18 | 9.1597 (0.23266) | 0.27 |
| S304_full | 23 | 9.4292 (0.23950) | 0.21 |
| S304_half | 23 | 9.4339 (0.23962) | 0.13 |
| S304_full_27 | 23, along x | 9.4467 (0.23995) | 0.125 |

Finding on the S304 pitch: the two boards scaled from P3 both read 0.2396 mm; S304_full_27, scaled from its 0.5 mm
arrays, reads 0.2400. All three drawn at 0.24 mm, because the boards' scale references differ from each other by
0.1-0.2 % (on S304_full the filters read 0.11 % off P3). If P3's scale is exact, the fingers are 0.2396 mm; the end
fingers then sit +-0.16-0.21 mil off, below the edge noise.

## Starting list for the placement drafters (board mil; bottom = component side)

| Board | Part | Centre | Side, rot | Land type |
|---|---|---|---|---|
| S206_full | U2 | (594.46, 95.7) | bottom, 0 or 180 | `X2SON4_DQN_W10.3` |
| | die | (287.50, 304.11) | top, 180 | `SENSOR_18P_P0.229_S206F` |
| | FPC footprint | (542.3, 318.45) | bottom, 0 | `FPC12_P0.5_TABS` |
| S206_half | U3 flash | (286.5, 532.4) | bottom, 0 | `USON8_4x3_P0.8` |
| | U4 | (440.6, 531.05) | bottom, 0 | `SC70-5_S` |
| | U2 | (595.7, 96.85) | bottom | `X2SON4_DQN_EP` |
| | die | (287.22, 303.71) | top, 180 | `SENSOR_18P_P0.233_S206H` |
| | TP1 | (419.72, 373.71) | bottom | `TP_D17.3` |
| | can | about (361, 128.5), from the X-ray | bottom | `XO_4P_2.5x2.0_S` |
| S304_full | U2 | (599.07, 93.9) | bottom | `X2SON4_DQN_W10.3` |
| | die | (276.95, 299.50) | top, 180 | `SENSOR_23P_P0.24_S304F` |
| | contact | (483.36, 555.79) | bottom | `TP_PourMask_D25.2` |
| S304_half | U3 flash | (286.39, 529.25) | bottom, 0 | `USON8_4x3_P0.8` |
| | U4 | (439.65, 528.05) | bottom, 0 | `SC70-5_S` |
| | U2 | about (595.1, 93.8) | bottom | `X2SON4_DQN_EP` |
| | can | (363.08, 128.85) | bottom | `XO_4P_2.5x2.0_S` |
| | test land | (205.10, 438.88) | bottom | `TP_D18.3` |
| | die | (272.1, 299.40) | top, 180 | `SENSOR_23P_P0.24_S304H` |
| S304_full_27 | die | (340.22, 272.5) | top, 90 | `SENSOR_23P_P0.24_S27` |

S304_full's `TP_D18.3` lands: (440.60, 172.93), (523.20, 181.10), (574.55, 176.22), (639.25, 138.18), (524.48, 211.85),
(535.92, 244.20), (456.45, 279.57), (502.57, 293.23), (456.32, 319.05), (502.57, 331.75), (525.85, 355.62), (526.83,
467.68), (579.15, 468.60), (630.67, 468.77), (122.6, 155.4) by TH1, (156.8, 554.25) by TH2, and about (654, 169)
(centre uncertain).

- Flash and U4: pin 1 is the board's top-left land.
- U2: pin 1 still open (from the "CI" marking or the netlist).
- Dies: rot 180 / rot 90 keeps B / C's pin order relative to the die (the die sits right of or below the row here);
  step 4 should confirm it with the GND / VCC lands.

## Doubtful places, contradictions, checks
- **No 6-pin IC on any board.** S304_full_27's U1 / U2 (silk "U1" / "U2") are 8-terminal 2.0 x 1.0 mm filter arrays at
  0.5 mm, like S304_full's L1 / L2 / L4: fp3a's kind (its brief calls them L1 / L2), left to fp3a.
- **Designator clash**: the flash is printed "U3" on the half boards, so the die cannot keep B / C's name U3 there.
- **S304_half's oscillator**: the fourth land (bottom-left, about (327.5, 152.4)) is missing; a hand-made wire loop lies
  there. S206_half's X-ray shows all four lands; that X-ray is registered on the board's mid-plane with the faces
  ~0.28 mm apart in x, so S206_half's can position may be off by ~5 mil; S304_half's position is the safer one.
- Not lands: the short traces ending at the die edge (S304_half about (461, 420), S206_half about (381, 402)).
- Unchecked round land candidates: S206_full (192.9, 323.3); S304_full about (163.8, 116.7) under paint.
- No fiducials on any board.
- Not measured: the die corner marks (the fitted dies cover them).
