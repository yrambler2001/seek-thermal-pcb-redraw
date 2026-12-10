# Firmware vs PCB pin check: review rv3 (copper side)

Scope: an independent check of the PCB facts that the firmware-vs-PCB reports (`schematic/reviews/fw_pins/fw_pins_{A1,A2,B,C,D}.md`)
rely on, in the decision files AND on the original copper photos. Read-only; crops under `work/fw_pins/rv3/`.

## Summary

**7 facts checked: 7 CONFIRMED, 0 WRONG, 0 DOUBTFUL.** None of the conflicts comes from a misread of the copper: in
each case the redraw matches the photos, so the firmware / PCB conflicts are real (or documentation-only, item 5).

| # | fact | verdict | key evidence | crop for the user |
|---|---|---|---|---|
| 1 | U2 K6 (CLK2) tied to GND on A, B, C, D | CONFIRMED | on every board K6 is necked on its outer layer to the via of J6 (VSSIO), on A / D also into the GND pour | `work/fw_pins/rv3/item1_K6_CLK2_GND.png` |
| 2 | S304_full P3.4 / 6 / 10 / 14 on GND | CONFIRMED | one etched copper comb on the sanded B.Cu photo: V018 + P3.2 (GND contact) + P3.4 / 6 / 10 / 14; the weakest joints (P3.4, P3.10) solid at 70x | `work/fw_pins/rv3/item2_S304_full_P3_SPI_GND.png` |
| 3 | B: U6 RST on G1 (P0_1), G4 (P1_7) open | CONFIRMED | G1 - VCE012 - In2 trace - VE006 - U6.7 (= RST per Apple's 2.0C pinout), every piece on its photo; G4 a bare land | `work/fw_pins/rv3/item3_B_CP_RST_G1_G4.png` |
| 4 | A: MODE on H6, K7 = FRAME (with J4 / J7) to J3.19 | CONFIRMED | H6 - VU052 - In3 - VL036 - U4.2 (MODE) + R1 237k; J7 - K7 - VU040 - In3 - VL053 - J3.19 | `work/fw_pins/rv3/item4_A_MODE_H6_FRAME_K7.png` (extra) |
| 5 | 18-land die symbol types, lands 8-11 | CONFIRMED (types 9 / 10 / 11 backwards) | symbol: 8 / 10 / 11 input, 9 tri_state (LPC-master view, also the p3_plug template and A's camera-sheet labels); the user's connector table: MOSI In, SCLK In "from Sensor", MISO Out, nSS Out (processor side) = die drives SCLK / MOSI, as fwB says; land 8: table and symbol agree, fwB's read-only use disagrees | - |
| 6 | strap / boot-pin ties A / B / C / D | CONFIRMED | all direct ties, no resistors, no DNP; every GND / VDD via checked on both planes | table in section 6 |
| 7 | D's U6 | CONFIRMED as recorded: MFI343S00176 (4-ball WLCSP), not the 2.0C | 4 lands 0.5 x 0.4 mm with SCL / SDA / +2V8 / GND, no reset; the part number only from the user's `parts D.txt` (the chip is off in every photo) | - |

Questions for the user:
1. K6: the tie is real on all four boards. Keep the schematic as built and flag a firmware fix (SFSCLK_2 back to a
   non-output function), or note only? (fwB Q4, fwA1 item 2.)
2. S304_full: its comb puts A's MOSI (K1 = BOOT1), SCLK, SCT_NSS on GND directly and MISO (K2 = BOOT0) through R2 100R.
   The firmwares that toggle these lines on every boot drive into ground while S304_full is fitted. Is that board
   meant to be used with A and those firmwares at all?
3. Item 5: change the die symbol's lands 9 / 10 / 11 (and the matching label shapes) to the table / firmware view
   (9 input, 10 / 11 output, or all bidirectional, since the LPC masters the same lines on the half boards while the die
   is in reset)? Nothing on copper changes.
4. D's U6: can you confirm the chip's marking (MFI343S00176) from the board itself? Our photos show the bare site.

## Progress

1. K6 (CLK2) of U2 to GND on A, B, C, D: done (CONFIRMED)
2. S304_full connector pins P3.4 / 6 / 10 / 14 to GND: done (CONFIRMED)
3. B: U6 (MFi) reset on G1 (P0_1), G4 (P1_7) unconnected: done (CONFIRMED)
4. A: buck MODE on H6 (P1_10), K7 (P1_12) = FRAME to J3.19: done (CONFIRMED)
5. Die symbol pin types for lands 8-11 (18-land die): done (CONFIRMED: types 9 / 10 / 11 backwards vs table + fwB)
6. Strap and boot-pin ties per board: done (CONFIRMED)
7. D: what U6 is: done (CONFIRMED MFI343S00176 as recorded; the part number rests on the user's list)
8. Summary: done

## 1. U2 ball K6 (CLK2) to GND on A, B, C, D: CONFIRMED

Datasheet `datasheets/LPC4330/LPC4350_30_20_10.pdf` Table 3: the row "D14 P10 K6 99" is CLK2 (TFBGA100 ball K6),
reset "O; PU", FUNC0 EMC_CLK3, FUNC1 CLKOUT. Symbol `schematic_common/symbols/LPC4330FET100.yaml:164` K6 = CLK2.

On every board K6 shares copper on its own outer layer with the via of ball J6 (VSSIO), and on A / D also with the
outer-layer GND pour. The photos show solid copper from the K6 land to that via, no gap anywhere:

| board | decision | photo (crop) |
|---|---|---|
| A (F.Cu) | `A/decisions/nets.yaml:11` U2.K6 in GND; `A/decisions/joins/fcu.yaml:36` JF30: spokes E (into the F.Cu GND pour ZF05) and NW (neck to VU045, GND, `A/decisions/vias/upper.yaml:103`), VU045 - J6 by TFE004 (`A/decisions/tracks/F.Cu/bga_e.yaml:16`) | land joined E to the pour and NW to the via ring; the via ring joined to J6 by a wide neck |
| B (B.Cu) | `B/decisions/nets.yaml:14`; TBC015 K6 -> VCW026 (`B/decisions/tracks/B.Cu/bga_west.yaml:34`), VCW026 GND (`B/decisions/vias/centre_west.yaml:69`), VCW026 - J6 by TBC014 (`bga_west.yaml:33`) | a ~4 mil track from K6 NW then N to the via; the via ring joined to J6 |
| C (B.Cu) | `C/decisions/nets.yaml:14`; TBC025 VCW028 -> K6, TBC024 J6 -> VCW028 (`C/decisions/tracks/B.Cu/bga_west.yaml:46-47`), VCW028 GND (`C/decisions/vias/centre_west.yaml:73`) | K6 and J6 both necked into one via ring (a three-lobed copper island) |
| D (F.Cu) | `D/decisions/nets.yaml:14`; TFE040 K6 -> VU046, TFE039 J6 -> VU046 (`D/decisions/tracks/F.Cu/bga_e.yaml:65-66`), VU046 GND (`D/decisions/vias/upper.yaml:140`); JF021 spoke E into the pour (`D/decisions/joins/fcu.yaml:27`) | land necked NW to the via (shared with J6) and E to the pour |

Crop for the user: `work/fw_pins/rv3/item1_K6_CLK2_GND.png` (top row: the four photos alone; bottom row: the
drawn copper in green over them). Single crops: `work/fw_pins/rv3/{A,D}_K6_FCu[_photo].png`,
`work/fw_pins/rv3/{B,C}_K6_BCu[_photo].png`.

The ball map itself is not in doubt: the U2 orientation on each board was fixed from the crystal (B1 / C1) and
the sensor-line wiring (`*/decisions/parts*` U2 notes), and K7 / K10 next to K6 carry FRAME / RW on A / C / D as
the connector demands. So the redraw is right: K6 is hard-tied to GND, one land away from a VSSIO ball, on all
four main boards. A firmware that sets SFSCLK_2 to CLKOUT drives a clock into a ground tie.

## 2. S304_full grounds P3.4 / 6 / 10 / 14: CONFIRMED

Decision: `S304_full/decisions/nets.yaml:10` (GND holds P3.2 / 4 / 6 / 7 / 10 / 14 / 24 / MP; note "the comb V018 - P3.2 /
4 / 6 / 10 / 14"). The copper is on the component side's outer layer (B.Cu, the sanded photo
`7_Bottom_No_Components_Sanded`), so it is read straight from the photo, not from the user's inner-layer numbers or
the X-ray:

| link | decision | photo |
|---|---|---|
| V018 ring - P3.2 | TB022 (`S304_full/decisions/tracks/B.Cu/main.yaml:42`), V018 GND (`S304_full/decisions/vias.yaml:64`) | ring and land merged, no gap |
| V018 - P3.4 | TB023 (`:43`), a 7-9 mil band | the band runs into P3.4's left end, solid (zoom) |
| P3.4 - P3.6 | TB024 (`:44`), 2.8 mil | a thin trace at x ~574 curving into P3.6's left end |
| P3.6 - P3.14 | TB025 (`:45`), 2.8 mil | P3.6's right end turns down a trace at x ~622 into P3.14's right end |
| P3.10 - that trace | TB026 (`:46`) | P3.10's land runs on into the trace (copper solid across x 616-621, y 289.5-296, zoom; cut at x 619.5: one light plateau 8.8 mil) |

P3.2 is a ground contact of the connector (mates A's J3.24 = GND, `schematic_common/pairs/S304_full+A.yaml`), so the
whole comb is GND whether or not V018 reaches a plane. The odd-row lands next to the comb (P3.8 MCLK, P3.12 FPA_EN)
stop ~5 mil short of the trace on the photo, as drawn. Everything is clean etched copper (even-width trace, 45-degree
bends), not solder residue: the photo was taken with the connector removed and the face sanded.

On the other sensor boards the same contacts are the flash lines (S304_half: P3.4 -> U3.5, P3.6 -> U3.6, P3.14 -> U3.2,
P3.10 -> R6.2 / U4.2; S206_full / S206_half: P3.4 / 6 / 10 / 14 -> R3 to the die), and S304_full_27 leaves them open
(`<S>/decisions/nets.yaml`). In the pair the mate map (`S304_full+A.yaml:19-22`) puts A's MOSI (K1), SCLK (A8 + J1),
SCT_NSS (A10 + J2) and MISO (via R2 to K2) on this GND. So with S304_full fitted, a firmware that drives nSS high and
toggles MOSI / SCLK drives those three lines into ground (MISO only through R2).

Crop for the user: `work/fw_pins/rv3/item2_S304_full_P3_SPI_GND.png` (photo, drawing, two zooms of the weakest
joints). Single crops: `work/fw_pins/rv3/S304_full_P3comb_BCu[_photo].png`, `S304_full_P3_4_join_photo.png`,
`S304_full_P3_10_join_photo.png`.

## 3. B: U6 (MFi) RST on G1 (P0_1), G4 (P1_7) unconnected: CONFIRMED

Decision: `B/decisions/nets.yaml:29` CP_RST = [U2.G1, U6.7] (no resistor, nothing else); U2.G4 in the no-net list
(`B/decisions/nets.yaml:13`). Ball positions: U2 on B is bottom-side, rot 180 + flip, A1 top-right in top view
(`B/decisions/parts/bottom_u2.yaml:6`, fixed by the crystal on B1 / C1): G1 = (874.16, 240.62) on the right edge, G4
three columns left (779.67, 240.62). U6 = MFI337S3959 (`B/decisions/parts/bottom_east_north.yaml:14`, the user's note
"U6 MFI337S3959"); Apple's CP 2.0C pinout (`datasheets/MFI337S3959/MFI337S3959_pinout.png`): 7 = RST (at reset: I2C
address select; then warm reset), 1 GND, 2 SDA, 6 SCL, 8 VCC. The drawn U6 lands carry GND / SDA / SCL / VDD on 1 / 2 /
6 / 8 as that table says, so pin 7 is identified by its neighbours too.

The path, every piece seen on its photo:

| piece | decision | photo |
|---|---|---|
| G1 -> VCE012 (B.Cu) | TBD023 (`B/decisions/tracks/B.Cu/bga_east.yaml:59`), VCE012 CP_RST (`B/decisions/vias/centre_east.yaml:49`) | G1's land necked NW into the via ring |
| VCE012 -> VE006 (In2.Cu) | T2010 (`B/decisions/tracks/In2.Cu/all.yaml:22`) | one continuous trace: W, N at x ~807, NE, E at y ~153, NE, E at y ~118, NE into VE006; no branch |
| VE006 -> U6.7 (B.Cu) | TBE026 (`B/decisions/tracks/B.Cu/mid_east.yaml:45`), VE006 (`B/decisions/vias/east.yaml:50`) | trace N then NE then E into the right-column land second from the bottom (pin 7) |
| G4 | no net | a bare land with a dark clearance ring all round; no neck, no hole in the land; the nearest via (VCE017, SPIFI_MOSI) sits apart |

The readback has no other track at VCE012 / VE006 (only TBD023 + T2010 and T2010 + TBE026).

Context: on C the same function is wired the other way (`C/decisions/nets.yaml:54` CP_RST = [U2.G4, U6.7]; C's G1
goes to L2.7, a sensor data line); B has no L2, so its G1 was free. The difference between B and C is in the copper,
not a misreading. The firmware's P1_7 pulse goes to an open ball on B, and U6's RST sees only P0_1's reset-state pull-up.

Crop for the user: `work/fw_pins/rv3/item3_B_CP_RST_G1_G4.png` (B.Cu at U2, In2.Cu route, B.Cu at U6; photo left,
drawing right). Single crops: `work/fw_pins/rv3/B_G1_G4_BCu[_photo].png`, `B_CP_RST_In2[_photo].png`,
`B_U6_BCu[_photo].png`.

## 4. A: buck MODE on H6 (P1_10), K7 (P1_12) = FRAME to J3.19: CONFIRMED

Decisions: `A/decisions/nets.yaml:30` BUCK_MODE = [R1.1, U2.H6, U4.2]; `A/decisions/nets.yaml:22` FRAME = [J3.19,
U2.J4, U2.J7, U2.K7]. U4 = TPS62590DRV (`A/decisions/parts.yaml:50`); datasheet `datasheets/TPS62590/tps62590.pdf`
p.3: 1 SW, 2 MODE, 3 FB, 4 EN, 5 VIN, 6 GND; the drawn U4 lands carry SW / BUCK_MODE / FB / EN+VIN / VIN / GND, so pin 2
is identified by its neighbours too. R1 = 237k to GND (`A/decisions/parts.yaml:47`). J3.19 mates P3.5 = FRAME on the
sensor boards (mate map P3 odd n <-> J3 24 - n).

| piece | decision | photo |
|---|---|---|
| H6 -> VU052 (F.Cu) | TFE019 (`A/decisions/tracks/F.Cu/bga_e.yaml:31`), VU052 (`A/decisions/vias/upper.yaml:110`) | a dogbone neck SW from H6 into the via ring; nothing else touches H6 |
| VU052 -> VL036 (In3.Cu) | T3010 (`A/decisions/tracks/In3.Cu/all.yaml:18`) | a thin trace in its own channel through the In3 plane: W at y ~241 / 255, S at x ~187-197, SW into VL036 |
| VL036 -> U4.2, VL036 -> R1.1 (B.Cu) | TBS008 / TBS007 (`A/decisions/tracks/B.Cu/sw.yaml:21-22`), VL036 (`A/decisions/vias/lower.yaml:93`) | ring merged into U4.2's land top (middle land of the top row); a trace E along y ~568 / 564 into R1.1 |
| J7 - K7 - VU040 (F.Cu) | TFE002 (`bga_e.yaml:14`), J7 -> J4 TFE003 (`:15`) | K7 joined W to J7 by a thin trace and E to VU040; J7 also runs SW then S at x ~422 (to J4) |
| VU040 -> VL053 (In3.Cu) | T3009 (`In3.Cu/all.yaml:17`), VU040 (`upper.yaml:98`) | a trace S from VU040, SW, W along y ~208, S at x ~433, W at y ~365, S at x ~224 into VL053 |
| VL053 -> J3.19 (B.Cu) | TBS021 (`sw.yaml:40`), VL053 (`lower.yaml:110`) | a trace SE from VL053 to J3.19 |

So on A, MODE is H6 and K7 is part of FRAME (three LPC balls J4 / J7 / K7 joined to the sensor's FRAME output). This is
also the pattern on C and D (BUCK_MODE on H6: `C/decisions/nets.yaml:21`, `D/decisions/nets.yaml:39`); only B has
MODE on K7 (`B/decisions/nets.yaml:17`, R1 = 100k there). A firmware that sets K7 as a MODE output on A drives the
FRAME net (against the sensor's FRAME and whatever J4 / J7 are set to) and leaves the real MODE pin (H6) on R1's
pull-down (power-save mode).

Crop (extra, not asked): `work/fw_pins/rv3/item4_A_MODE_H6_FRAME_K7.png`; the whole In3 route:
`work/fw_pins/rv3/A_MODE_FRAME_In3[_photo].png`.

## 5. The 18-land die's pin types for lands 8-11: the symbol's types for 9 / 10 / 11 are backwards: CONFIRMED (documentation only, copper unaffected)

What the files say (nothing changed):

| source | land 8 nSS (SCT_NSS) | land 9 MISO | land 10 MOSI | land 11 SCLK | view |
|---|---|---|---|---|---|
| die symbol `schematic_common/symbols/Sensor_Die_18L.yaml:18-21` | `input` | `tri_state` (a die output) | `input` | `input` | die = SPI slave of the LPC; its `source:` note (`:7`) says so: "LPC master: MISO K2, MOSI K1, SCK A8, nSS GPIO A10" and "MISO is tri-state: S206_half shares lands 9-11 with its SPI flash" |
| template `schematic_common/templates/die18.yaml` | no types of its own (pin positions only, `:2-5`); it uses the symbol | | | | |
| template `schematic_common/templates/p3_plug.yaml:10-11, 93-98` (label shapes "as seen from the sensor board") | input | output | input | input | same as the symbol |
| template `schematic_common/templates/sensor_flash.yaml:81-84` (half boards' flash sheet) | input | output | input | input | the flash's view (always a slave): right for the flash |
| A's camera sheet `A/decisions/schematic/sheets/camera.yaml:99-102, 120-125` | output | input | output | output | LPC = master |
| the user's connector table (`SENSORS.md:104-109`; screenshots `datasheets/DF40-sensor-connector/sensor_connector_22.36.10.png` / `22.36.17.png`), processor side | **Out** "Sensor SPI Chip Select" | **Out** | **In** | **In** "Sensor SPI Clock in from Sensor" | sensor = SPI master for SCLK / MOSI, processor drives MISO and nSS |
| LPC datasheet Table 3 | P2_13: GPIO / CTIN_4 / CTOUT_4 | P1_1 FUNC5 SSP0_MISO "I/O" | P1_2 FUNC5 SSP0_MOSI "I/O" | P3_0 FUNC4 SSP0_SCK "I/O" | SSP0 can be master or slave; the ball says nothing about direction |
| die datasheet | none (part unknown, `Sensor_Die_18L.yaml:6`) | | | | |

Nets (B: `B/decisions/nets.yaml:20-24`: CAM_MISO = K2 + land 9, CAM_MOSI = K1 + land 10, CAM_SCLK = A8 + J1 + land 11,
CAM_SCT_NSS = A10 + J2 + J4 + land 8; S206_full / S206_half the same lands behind R3, `S206_*/decisions/nets.yaml:21-28`).
The names came from the table (`schematic/rename/B_nets.yaml:10-13`, q8 a); before that B called lands 8 / 9 / 10 / 11
CAM_FRAME / CAM_DATA0 / CAM_DATA1 / CAM_PCLK, i.e. die outputs.

So: for lands 9 / 10 / 11 the user's table agrees with fwB (die drives SCLK and MOSI, receives MISO) and the symbol,
the p3_plug template and A's camera-sheet labels have the opposite (LPC-master) view. The half boards' own design
says the bus has two masters at different times: their CS# gate U4 (`sensor_flash.yaml:3`, "CS# = ARESET_N OR nSS: the
flash can be selected only while the die is held in reset") lets the LPC master the flash only while the die is in
reset; while the die runs, it owns the bus. So at board level SCLK / MOSI / MISO are bidirectional lines; on the die
land 10 / 11 are outputs (presumably high-Z in reset) and land 9 an input. For land 8 the table ("Out" from the
processor) and the symbol (die input) agree with each other; fwB's finding that the application only reads it
(CTIN_4) disagrees with both: that is a firmware-side question (rv1 / rv2), not a copper one. No PCB fact is wrong here;
only the symbol pin types and the label shapes would change if the user takes the table / firmware view (fwB Q2).

## 6. Strap and boot-pin ties: CONFIRMED on all four boards

Method: each ball's net in `<board>/decisions/nets.yaml`; the drawn copper from the ball traced in the readback
(scratch script `work/fw_pins/rv3/straps_trace.py`); then the photos: the U2 land on its outer layer (a bare land
or a neck to which via), and for every GND / VDD via its join on the GND plane (In1) and the VDD plane (In4):
joined (solid or spokes) on one plane and a clearance ring on the other. Every strap tie is a **direct tie** (no
pull resistor, nothing DNP); "open" = a bare BGA land with a full clearance ring and no hole in it.

Ball map (datasheet Table 3, TFBGA100; `schematic_common/symbols/LPC4330FET100.yaml`): P6_0 H7, P6_1 G5, P6_4 F6,
P6_5 F9, P6_9 F8, P6_11 C9, P1_0 H1, P1_7 G4, P1_8 H5, P1_9 J5, P1_10 H6, P1_1 K2 (BOOT0), P1_2 K1 (BOOT1), P2_8 C6
(BOOT2), P2_9 B10 (BOOT3), P2_7 C10 (ISP).

| ball | A | B | C | D |
|---|---|---|---|---|
| F9 P6_5 | open | open | GND (neck to G8 + VCW020) | GND (VU015) |
| F8 P6_9 | GND (VU026) | open | open | **VDD** (VU026) |
| F6 P6_4 | GND (with G5, VU059) | open | GND (VCW022) | **VDD** (VU052) |
| G5 P6_1 | GND (VU059) | open | GND (VCW022) | GND (VU061) |
| C9 P6_11 | GND (VU025 + C8) | open | GND (VCW006 + C8) | GND (VU024 + C8) |
| H7 P6_0 | open | open | open | GND (VU045) |
| H6 P1_10 | BUCK_MODE | **GND** (VCW026, with J6 / K6) | BUCK_MODE | BUCK_MODE |
| G4 / H5 / J5 P1_7 / 8 / 9 | open / open / ARESET_N | open / open / open | CP_RST / open / CAM_ARESET_N | open / open / ARESET_N |
| H1 P1_0 + B10 P2_9 | joined to each other only: a long F.Cu trace round the BGA (TFW006 / TFW007 via VL011, `A/decisions/tracks/F.Cu/bga_w.yaml:19-20`; VL011 a free ring on B.Cu) | joined to each other only: VCW004 - In3 T3003 - VCE019 (`B/decisions/tracks/In3.Cu/all.yaml:16`) | both open | joined to each other only: VU014 - In2 T2005 - VL025 - TFM010 (`D/decisions/tracks/In2.Cu/all.yaml:16`, `F.Cu/mid.yaml:30`) |
| C6 P2_8 BOOT2 | VDD (VU044) | VDD (VCW015) | VDD (VCW011) | VDD (VU042) |
| C10 P2_7 ISP | VDD (VU003) | VDD (VCW008) | VDD (VCW005) | VDD (VU004) |
| K1 P1_2 BOOT1 | J3.22 MOSI direct (VL004) | die land 10 direct (VCE029 - In2 - VW027) | open | J3.22 MOSI direct (VL017) |
| K2 P1_1 BOOT0 | R2 100R (fitted, `A/decisions/parts.yaml:24`) -> J3.12 MISO | die land 9 direct (VW026) | open | R2 100R (fitted, `D/decisions/parts/top.yaml:29`) -> J3.12 MISO |

Plane checks (photos): A In1 joins VU025 / VU026 / VU059 and clears VU003 / VU044, In4 the reverse
(`work/fw_pins/rv3/A_straps_In1.Cu_photo.png`, `A_straps_In4.Cu_photo.png`); B In1 joins VCW026 and clears VCW008 /
VCW015, In4 the reverse (`B_straps_In*.png`); C In1 joins VCW006 / VCW020 / VCW022 and clears VCW005 / VCW011, In4 the
reverse (`C_straps_In*.png`); D In1 joins VU015 / VU024 / VU045 / VU061 and clears VU026 / VU042 / VU052, In4 the
reverse (`D_straps_In*.png`). Outer-layer lands: `work/fw_pins/rv3/{A,B,C,D}_U2_photo.png` / `_drawn.png` (whole BGA),
zooms `C_port6_BCu[_photo].png`, `C_B10[_photo].png`, `C_H1.png`, `C_H1_K1_K2[_photo].png`; the P2_9 - P1_0 links
`A_B10_H1_FCu_photo.png`, `A_VL011_BCu.png`, `B_B10_H1_In3[_photo].png`, `D_B10_H1_In2[_photo].png`, `D_H1_FCu.png`.

Every tie each report relies on holds:
- A (fwA1 / fwA2): P6_5 open, P6_9 GND -> code 2; P1_0 - P2_9 joined to each other only -> 603; P6_4 / P6_1 / P6_11 GND
  -> revision 0. CONFIRMED.
- B (fwB): P6_9 open (and P6_5 open) -> 297; revision balls G4 / H5 / J5 open, H6 GND -> 0b0111. CONFIRMED.
- C (fwC): P6_5 GND, P6_9 open -> 714; P6_4 / P6_1 / P6_11 GND -> revision 0; H1 and B10 open. CONFIRMED.
- D (fwD): F9 GND, F8 VDD, F6 VDD, G5 / C9 GND (and H7 GND) -> 714, revision 4. CONFIRMED.
- Boot pins: P2_8 VDD on all four; P2_9 HIGH by the reset pull-ups on all four (joined only to P1_0 on A / B / D, open
  on C), so the pin code is never a Table 5 mode and every board needs OTP BOOT_SRC (as the reports say). The sensor
  side can pull K1 / K2 low only on A (with S304_full, item 2: K1 direct, K2 through R2 100R); on B they sit on the die.

## 7. D: U6 is the 4-ball MFI343S00176, not the 2.0C chip of B / C: CONFIRMED (part number from the user's list, package from the copper)

Recorded: `D/decisions/parts/bottom.yaml:17` U6 = MFI343S00176, Apple, WLCSP-4 1.45 x 1.15 mm, land type WLCSP4; symbol
`schematic_common/symbols/MFI343S00176.yaml` (SCL A1, SDA B1, VCC A2, GND B2, "no reset pin"); nets
`D/decisions/nets.yaml:35, 38, 17, 14` (A1 I2C0_SCL with R6 2.2k, B1 I2C0_SDA with R7 2.2k, A2 +2V8, B2 GND).

Evidence:
- The part number: only the user's part list for D (`parts D.txt`, kept beside the project; quoted in `D/README.md:54-56`):
  "U6 MFI343S00176 BGA WLCSP4 1.45x1.15mm 1A=SCL 1B=SDA 2A=Vcc 2B=GND", ball pitch 0.5 / 0.4 mm. Our photos cannot show
  a marking: the U6 site is bare on every photo (the parts were taken off before the photos;
  `work/fw_pins/rv3/D_U6_BNotes_wide.png`: the silk box, the silk "U6" and four bare lands).
- The copper agrees with that package and rules out the 2.0C: four round lands in a 2 x 2 grid, 20.1 mil (0.5 mm) by
  16.3 mil (0.4 mm) apart, inside the U6 silk box (`work/fw_pins/rv3/D_U6_BCu[_photo].png`, `D_U6_BMask.png`); they
  carry SCL, SDA, +2V8 and GND only. The 2.0C chip used on B and C (MFI337S3959, PG-USON-8-1 2.5 x 2.5 mm, 8 lands, RST
  on pin 7, `B/decisions/parts/bottom_east_north.yaml:14`, `datasheets/MFI337S3959/MFI337S3959_pinout.png`) could
  not be soldered there, and D has no RST line at all (G4 = P1_7 is a bare land on D, section 6).
So D's U6 is a different, 4-ball coprocessor; fwD's "CODE-ONLY" for G4 (the firmware's MFi reset pulse goes to an open
ball) is right, and the reset is not needed by this chip. Whether the I2C address the firmware uses (0x10, fwD section
7) is this part's is a firmware / datasheet question (no MFI343S00176 datasheet in the project).

## Where I am

All seven sections and the Summary done (2026-12-10). Nothing open. Scratch scripts: `work/fw_pins/rv3/montage.py` (crop sheets), `work/fw_pins/rv3/straps_trace.py` (what the drawn copper joins at a ball, from the readback).
