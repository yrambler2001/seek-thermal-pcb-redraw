# Phase 3 review rv9: S304_half and S304_full, all pages (2026-12-04)

Reviewer rv9 (brief SCH3_review, section rv9). Checked the integrated builds `work/S304_half/schematic/int/` (5 pages)
and `work/S304_full/schematic/int/` (4 pages): the 150 dpi pages `work/schematic/sc3int/<B>_int-<n>.png` at 100 %,
300 dpi crops from `<B>_int.pdf` (in `work/schematic/rv9/`), the check logs `work/schematic/orch/sc3_check_<B>.log`,
the sheets in `<B>/decisions/schematic/sheets/`, the templates `die23`, `filt304`, `mclk_osc`, `sensor_ldo`,
`p3_plug`, `sensor_flash`, both `nets.yaml` and parts files, A's `nets.yaml` (J3), C's Camera / Power pages
(`out/review_sch_C/C_schematic.pdf`), the datasheets (LP5907 Table 4-2, MX25L3233F section 3 / DC table), and the
pair netlists `work/pairs/S304_half_A`, `S304_full_A` (read only).

Verified and right:
- **Every connection** against `nets.yaml`, pad by pad: P3 (all 24 + MP), TH1 / TH2, L1-L3 (line k = pads k / 9-k:
  L1 1-8 ARESET_N, 2-7 FRAME, 3-6 RW, 4-5 PCLK; L2 / L3 5-8 P3 side DATA0-3 / DATA4-7, 4-1 die side), R1, R2 (S304_half
  4-5 CAM_VCC21, 3-6 CAM_VCC19, 2-7 CAM_VCC2, 1-8 FLASH_VCC; S304_full 3-6 / 2-7 / 1-8, R2.5 no net), the rail caps
  (S304_full C1 + C2 / C4 + C5 / C6 + C7; S304_half C1 / C4 / C5, C2 1nF on +2V8_CAM), X1 (1 OE + 4 VDD + C11.1 on
  CAM_VCC2, 2 GND, 3 CAM_MCLK), U2, C3, C8 / C9, R5, U3 / U4 / R6 / R7 / C10 / C13, TP1-TP18, TP1 on U5_4, the
  holes. The check logs agree: netlist 42 / 42 and 36 / 36 same pads, 0 split, 0 joined; lint 0; ERC 0 left.
- **Pins vs datasheets**: LP5907 X2SON 1 OUT / 2 GND / 3 EN / 4 IN / 5 thermal pad (Table 4-2); MX25L3233F 8-USON
  1 CS# / 2 SO / 3 WP# / 4 GND / 5 SI / 6 SCLK / 7 HOLD# / 8 VCC (section 3), ZB = 4 x 3 mm USON = the footprint;
  74AHC1G32 1 / 2 in, 3 GND, 4 Y, 5 VCC; the XO 1 Tri-State / 2 GND / 3 OUT / 4 VDD; die U3 / U5 as C's U3.
- **Values and codes** all match the parts files and decode right (GRM155R61A225KE95D 2.2 uF X5R 10 V, GRM155R71C104KA88D,
  CC0402JRNPO8BN102 1 nF C0G, ERJ-2GEJ510X 51R, ERJ-2GEJ223X 22k, EXB-28V100JX 4 x 10R 0804, BK20104M121-T,
  LP5907SNX-2.8/NOPB, 74AHC1G32GW,125, MX25L3233FZBI-08G, DF40C-24DP-0.4V(51)); R1 `DNP` and X1 `?MHz` (6.8).
- **No-connects** only on no-net pads (U5 / U3 lands 3 / 22 / 23, S304_full R2.5).
- **Pair join**: every P3 pin is a global label or power symbol with its `nets.yaml` name; the mating rule holds pin by
  pin against A's J3 (P3 even n <-> J3 26 - n, odd n <-> J3 24 - n); the pair netlists join 22 / 22 nets
  (S304_half + A) and 18 + the four as-built GND pins (S304_full + A). Mating notes right on both boards.
- **Notes**: the LDO note (A's J3.14 = FPA_EN = P2_10 / E8), the flash notes (2.8 V - 10R x 15 mA = 2.65 V = the
  datasheet's VCC minimum, ICC2 / ICC4 15 mA max), the as-built P3.4 / 6 / 10 / 14 note, TP18, the Overview power
  trees, outlines (18.4 x 16.3 / 18.6 x 16.4 mm), holes (plated / NPTH, GND pads).

## Findings

| id | board, sheet, zone, refs | severity | rule | what is wrong | what to do | crop |
|---|---|---|---|---|---|---|
| rv9-1 | S304_half Sensor C3-B5: X1.3 -> U5.17 (CAM_MCLK) | **major** | 3.1, 8 | X1's clock reaches the die by a CAM_MCLK local-label pair inside one block (label on the clock line's end at [7200, 5400], label at the die's MCLK stub), while C (R4 -> MCLK_P), the sister S206_half (X1 into the bus) and the `die23` / `mclk_osc` headers ("X1's output wired to the die's MCLK stub") all draw a wire. The reason in sc3_ys2 ("a wire would cross CAM_ARESET_N's flag") holds only for a wire from the template's output end at x 7200 (it would cut the `[5]`); a wire from the corner of X1's OUT wire at x 6900 is free: up to y 4100 and right to the die's label stub, 200 mil above CAM_ARESET_N's flag and `[5]`, nothing crossed | ys1 (`mclk_osc`): give the output-end stub `[[700, 1000], [1000, 1000]]` an id (e.g. `out_end`; S206_half unchanged). ys2 (`S304_half/.../sensor.yaml`): `omit: [note_freq, note_r1, out_end]` on the mclk_osc placement, delete the local label CAM_MCLK at [7200, 5400], add the wire `[[6900, 4400], [6900, 4100], [8600, 4100]]` (ends on the die's CAM_MCLK label point; that label stays, as C's). The clock line from R1 then bends up at [6900, 5400] into X1's OUT (a dot at [6900, 4400]). Drop the "3.1 inside the die block" row of sc3_ys2 section 5 | `work/schematic/rv9/rv9-1.png` |
| rv9-2 | S304_half Sensor C2-C3: X1.1 / X1.4, C11.1, notes | **major** | 7.2 | X1's VDD (4) and C11.1 are on CAM_VCC2 by supposed copper: `nets.yaml` marks it an INFERRED JOIN (the user's S2 5a: drawn as designed; the measured unit has a hand-made wire there, "in the notes only"), and `mclk_osc`'s header says S304_half needs its own note on this join. The page has none: the only "Inferred:" line names the die's GND lands. The sister S206_half notes its X1 supply join ("Inferred: ... X1 / C11 on CAM_VCC2 ..."); here a reader cannot tell this join from seen copper | ys2: replace the text at [4000, 5800] with "Inferred: lands 1 / 18 / 20 to GND (die pad) and X1.4 / C11 to CAM_VCC2 (unit: a hand-made wire)" (96 characters; one line, so the four notes still end 200 mil above the frame line) | `work/schematic/rv9/rv9-2.png` |
| rv9-3 | S304_half Flash B4-B5: C10, U3.8 | minor | 6.1 | With C9 omitted, C10 (U3's only supply cap) stays at its template place 1200 mil past the empty C9 place, about 2000 mil from U3's VCC tap, with a bare rail between; on S206_half the cap nearest the pin stands 200 mil from it | yf (`sensor_flash`): give the rail stretch `[[6300, 2400], T_C10.1]` an id (e.g. `rail_c10`). S304_half placement: `refs: {..., T_C9: C10}` instead of `T_C10: C10`, `omit: [T_C10, rail_c10, note_cs, note_pull, note_spi]` (C10.1 = FLASH_VCC, C10.2 = GND as T_C9's pins: no turn) |  |
| rv9-4 | S304_half and S304_full Overview B1-B3 (Board frame, line 1) | minor | 7.2 | The first note has 102 characters (limit 100) and its sentence runs on into line 2 (";") | yp (`root.yaml`, both boards): "Sensor board: bare 23-land sensor die U5 (wire-bonded, part unknown), LDO U2, shutter TH1 / TH2;" (96; U3 on S304_full). The 206 boards' line 1 likely the same (rv8 / rv10) |  |
| rv9-5 | S304_full Overview C1-C3 (Board frame) | minor | 7.2, 7.3 | "P3.4 / 6 / 10 / 14 (the SPI positions) and P3.7 are tied to GND on this board (as built)": P3.7 is the connector table's GND pin (GND on S304_half too, A's J3.17 GND), not an as-built oddity; the Connector page's own note rightly names only 4 / 6 / 10 / 14 | yp: "P3.4 / 6 / 10 / 14 (the SPI positions) are tied to GND on this board (as built)." |  |
| rv9-6 | S304_half Sensor B2: C2 (1nF on +2V8_CAM), X1's CAM_VCC2 symbol | minor | 2.4 | C2's GND symbol sits on x 4200 about 200 mil above the CAM_VCC2 arrow that feeds X1's rail (texts ~150 mil apart): two nets' symbols stacked in one column read as one at a glance | ys2: C2 at [4200, 3150] (rot 180) and the comb wire to [4200, 3000]: GND text ~300 mil above CAM_VCC2's, C2's code still ~200 mil under the FLASH_VCC text |  |
| rv9-7 | S304_half Sensor A2-A4, die frame title | minor | 1.3 | "Image sensor die, supply and clock: +2V8_CAM -> R2 -> die (U5), X1": ", X1" after the main ref, outside "<function>: <in> -> <out> (<main ref>)" | ys2 (`frames`): "Image sensor die, supply and clock: +2V8_CAM -> R2 / X1 -> die (U5)" |  |
| rv9-8 | S304_half Flash C1-C2 (note 5); the same line on S206_half | minor | 7.2 | "Inferred: U3 holds the sensor's calibration data, read by the main board while the die is in reset": "Inferred:" is the kind for a join not seen in the photos; this is a guess at what the firmware stores, from neither the copper nor a datasheet. Note 1 already says what the circuit allows (U3 selectable only while the die is in reset) | yf (`sensor_flash`): drop the line from the template (keep the reading in the decision file's `note:`), on both half boards |  |

Counts: **error 0, major 2, minor 6**.

## Seen, not counted

- Accepted bends that read well at 1x (drafters' reports): the two-block Sensor page joined by CAM_* label pairs; the
  100 mil rail-name stubs and the GND comb 100 mil under the die; FLASH_VCC's symbol pointing down at the end of R2.8's
  drop; S304_full's GND comb (P3.2 / 4 / 6 / 10 / 14) running to a bus past the right label column, between MCLK /
  FPA_EN / ARESET_N and their `[n]`; the TP1-TP18 frame on the TPs' own global labels; CAM_ARESET_N's global label at
  L1.1 on a hook up into the free R1 row.
- `die23`'s header already says S304_half's X1 output is wired (true after rv9-1); `mclk_osc`'s header asks for the
  CAM_VCC2 note (rv9-2).
- Pair project S304_full + A (orchestrator): A's MOSI / SCLK / SCT_NSS / MISO (J3.22 / 20 / 16 / 12) stay one-sided in
  the pair netlist because P3's side is GND (names differ, ya's note); the as-built short of A's SSP0 pins to GND shows
  only in the sensor board's notes. A line in the pair root's mating note would keep it visible.
- Title blocks (orchestrator, rv10's family check): "S304_half: sensor board, oscillator and flash" / "S304_full:
  sensor board, 23-land die" have no "Board" (1.2) and describe the two 304 boards differently.

## What is good

Both boards read like one family with C: the die block is C's (R2 comb -> three nested rails named where made, PWR_FLAG,
2.2uF + 1nF with the small cap nearest the die, GND comb, UNK no-connects, the same as-built die note), the filters
block shows each array as a clean four-line run with P3's names in one column and the CAM_* names in another, every
array line matches the PCB, and the LDO page has `ldo_main`'s look with the EN pull-down beside the EN line. The
Connector page is identical on both boards apart from the board's own facts (S304_full's grounded SPI pins and its
TP frame, each with an as-built note), the mating note is right, and every P3 net joins A's J3 by name in the pair
netlists. The Flash page explains the OR-gated chip select and the zero supply margin with the datasheet's numbers.
No wrong connection, name, value or code was found.

## Questions for the user

None new (X1's frequency is the known open question).
