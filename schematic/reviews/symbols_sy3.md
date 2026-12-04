# Symbols sy3: the sensor dies, connectors and the rest (agent sy3, 2026-12-04)

Brief: `SCH0_sy.md` part sy3. Written: four family symbol files in `schematic_common/symbols/` (the crystal added after the review, section 7);
everything else is a stock KiCad 10 symbol (no file). Scratch scripts (git-ignored) in `work/schematic/sy3/`: `dump_parts.py` (parts, lands,
nets per board), `check_symbols.py` (my files vs the land types), `stockpins.py` (stock pins), `ptest.py` /
`ptest_fpc.py` (KiCad parity test on private copies of built boards, below).

## 1. Family symbols written

| File (lib_id) | Used by | Pins | Layout |
|---|---|---|---|
| `Sensor_Die_18L.yaml` (`family:Sensor_Die_18L`) | B U3, S206_full U3, S206_half U5 | 18 = lands 1-18 | body 20.32 mm wide (after review); left: MCLK, ARESET_N (after review), gap, nSS, SCLK, MOSI, MISO (the host interface); right: VBIAS, gap, UNK 3 / 4, gap, UNK 5 / 6 / 18; top: VCC 2 / 14 / 16; bottom: GND 1 / 13 / 15 |
| `Sensor_Die_23L.yaml` (`family:Sensor_Die_23L`) | C U3, S304_full U3, S304_half U5, S304_full_27 U3 | 23 = lands 1-23 | left (after review): MCLK_P, gap, ARESET_N, FRAME_P, RW_P, PCLK_P, gap, DATA0-DATA7; right: UNK 3 / 4, gap, UNK 22 / 23; top: VCC 2 / 19 / 21; bottom: GND 1 / 18 / 20 |
| `XRCGB24M.yaml` (`family:XRCGB24M`, after review) | A, B, C, D X1 | 4 | 1 left, 3 right (the crystal, passive), 2 top, 4 bottom (`no_connect`: no flag needed); numbers only |
| `Conn_01x12_Tabs.yaml` (`family:Conn_01x12_Tabs`) | S206_full J1 (not fitted) | 14 = 1-12 + tabs 13 / 14 stacked | generic connector look: pins 1-12 on the left, numbers only (empty names), the two tabs as one stacked pin at the bottom (as KiCad's MountPin) |

**The 18-land die** (no datasheet, no pin list; functions from the wiring):

| Land | Name | Type | B | S206_full | S206_half | Why |
|---|---|---|---|---|---|---|
| 1, 13, 15 | GND | power_in | GND | GND | GND (15 inferred, S2 3a) | |
| 2, 14, 16 | VCC | power_in | CAM_VCC2 / 14 / 16 | same | same | one R2 array line + 2u2 / 1n each |
| 7 | ARESET_N | input | CAM_CTRL | ARESET_N | ARESET_N | the table's ARESET_N via P3.16 = A's J3.10 (= C's reset balls) |
| 8 | nSS | input | CAM_FRAME | CAM_FRAME (-> R3 -> nSS) | same | SPI select (A's GPIO A10) |
| 9 | MISO | tri_state | CAM_DATA0 | CAM_DATA0 (-> MISO) | same, + flash SO | SSP0_MISO (K2); shared with the flash on S206_half |
| 10 | MOSI | input | CAM_DATA1 | CAM_DATA1 (-> MOSI) | same, + flash SI | SSP0_MOSI (K1) |
| 11 | SCLK | input | CAM_PCLK | CAM_PCLK (-> SCLK) | same, + flash SCLK | SSP0_SCK (A8) |
| 12 | MCLK | input | CAM_MCLK (K3) | MCLK | CAM_MCLK (X1 OUT) | clock in |
| 17 | VBIAS | passive | CAM_VBIAS | open | open | B's ~0.6 V from diode-connected Q1 + R28 22k + C28 |
| 3, 4 | UNK | passive | 3: TP4; 4: open | 3: open; 4: probe via | 3: open; 4: TP1 | test lands, function unknown |
| 5, 6, 18 | UNK | passive | open | open | open | bonded (B: a wire on every finger), function unknown |

**The 23-land die**: names exactly as the user's list for C's U3 (`parts C.txt`); types from the connector table seen
from the die (PCLK / FRAME / RW out, DATA0-7 bidirectional, MCLK / ARESET_N in); UNK passive. Wiring equal on all four
boards (land 4 to a test point except on S304_full_27; 3 / 22 / 23 open everywhere).

**Choices**: "UNK", not "NC", for unknown lands: every land carries a bond wire, so "not connected" would claim
more than we know; UNK is the user's own word in the 23-land list. UNK pins are `passive` (no ERC noise when a test
point is wired; unwired ones get a no-connect flag on the sheet). GND / VCC lands are separate pins (each is its own
bond wire; the three VCC rails are separate nets). Active-low spelled as the user's table (ARESET_N, nSS).
The host interface sits on one side (as KiCad's flash / sensor symbols), facing the MCU or P3 and its series parts.

## 2. Stock symbols (no file written)

Every fit below was checked pad by pad against the land types (`dump_parts.py`, `stockpins.py`) and, marked
"parity", in KiCad's own check (section 4).

| Part | lib_id | Pin numbering vs our lands |
|---|---|---|
| Hirose DF40C(2.0)-24DS receptacle (A / D J3) | `Connector_Generic:Conn_02x12_Odd_Even` | 1-24; lands: odd row / even row, 1 and 2 side by side (A's and D's DS lands) = the stock odd/even layout; the reference symbol in the user's screenshots is drawn the same way (numbers only, net labels outside). Parity |
| Hirose DF40C-24DP plug (P3 on all five sensor boards) | `Connector_Generic_MountingPin:Conn_02x12_Odd_Even_MountingPin` | 1-24 + `MP` = our four corner tabs (all `MP`, GND on all five; the reference's pin "0" shell). Parity (S206_full, S304_full_27) |
| Amphenol 59453-051110ECHLF FPC (A, B, C J2) | `Connector_Generic_MountingPin:Conn_01x05_MountingPin` | 1-5 (VBUS, D-, D+, ID, USB_GND_CONN) + `MP` (both tabs, no net: NC flag). Parity |
| 2 x 5 debug / USB pad field (A, B, C, D J1) | `Connector_Generic:Conn_02x05_Odd_Even` | 1-10, 1 / 2 side by side on all four land types; the same nets on all four (1 TCK_SWCLK, 2 TMS_SWDIO, 3 TDI, 4 TDO_SWO, 5 RESET_N, 6 / 8 GND, 7 VBUS, 9 USB_DP_CONN, 10 USB_DM_CONN). Parity |
| B's 5-way solder lands (J6) | `Connector_Generic:Conn_01x05` | 1-5 = J2's order (VBUS, D-, D+, ID, USB_GND_CONN). Parity |
| B's single contact lands (J3, J4, J5, J7, J8, J9; all GND) | `Connector_Generic:Conn_01x01` | pad 1. Parity |
| Shutter terminals TH1 / TH2 (B, C, all five sensor boards) | `Connector_Generic:Conn_01x01` (one each) | pad 1; TH1 = SHUTTER_B / FLAG-, TH2 = SHUTTER_A / FLAG+. Note on the sheet: "to the shutter coil (off board)". Parity |
| ~~Crystal XRCGB24M (A-D X1)~~ (replaced after review by `family:XRCGB24M`) | ~~`Device:Crystal_GND24`~~ | 1 / 3 crystal, 2 / 4 one stacked "G" pin. Murata Fig. 1: (2) "No connect", the 4th land joined to (2) inside the package; no net on A-D -> NC flag on the G pin. Parity |
| Oscillator 2.5 x 2.0, 4 pads (S206_half, S304_half X1) | `Oscillator:ECS-2520MV-xxx-xx` | 1 Tri-State (EN), 2 GND, 3 OUT, 4 VDD = our wiring (1 / 4 CAM_VCC2, 2 GND, 3 CAM_MCLK). Clear its Datasheet field (ECS's): the part is unknown. Parity |
| 74AHC1G32GW (S206_half, S304_half U4) | `74xGxx:74AHC1G32` | 1 A, 2 B, 3 GND, 4 Y, 5 VCC; one unit. Parity |
| MMBT3906T SOT-523 (B Q1) | `Transistor_BJT:MMBT3906` | 1 B, 2 E, 3 C = Diodes' SOT-523 numbering (ds30271) and B's land; B / C on GND, E on CAM_VBIAS (diode-connected). Its fields say SOT-23: Value MMBT3906T, Description / Datasheet to the field convention. Parity |
| 4-resistor arrays (A R3; B R2, R3; C R2, R3; D R3; S206_full R2, R3; S206_half R2, R3; S304_full R2; S304_half R2; S304_full_27 R2) | `Device:R_Pack04` | **R1 = pads 1-8, R2 = 2-7, R3 = 3-6, R4 = 4-5** (every array land type here has pad k opposite pad 9 - k; EXB-18V "isolated"). On every board each line's two ends are on different nets. Unused lines (one pad open): B R2 4-5 (pad 4), C R2 4-5 (pad 5), S206_full R2 4-5 (pad 5), S304_full R2 4-5 (pad 5), S304_full_27 R2 1-8 (pad 8). Parity |
| Holes on a net (GND) | `Mechanical:MountingHole_Pad` | A H1, S206_full H1-H3, S206_half H1, S304_full H1 / H3, S304_half H1. Parity |
| Holes with no net | `Mechanical:MountingHole` (no pin) | B H1-H13, C H1-H5, S206_half H2, S304_full H2, S304_half H2, S304_full_27 H3-H5. Parity: silent (B's plated H1, NPTH H6, S304_full_27's H3 with three pads all numbered 1) |
| Fiducials | `Mechanical:Fiducial` (no pin) | B FID1-6, C FID1-6 (pad "1", no net). Parity: silent |
| Test points | `Connector:TestPoint` | pad 1. Parity |

Not mine: sy1 (U2, U4, U1 / sensor U2 LDO, flashes), sy2 (MFi, FSUSB42, ECMF02, bead / filter arrays, CX60 P1).
`MW1` (the build's board-only mask-window footprint) needs no symbol.

## 3. Symbol per board ref (my parts)

| Board | family | stock |
|---|---|---|
| A | X1 `XRCGB24M` | J1 `Conn_02x05_Odd_Even`; J2 `Conn_01x05_MountingPin`; J3 `Conn_02x12_Odd_Even`; R3 `R_Pack04`; H1 `MountingHole_Pad`; TP7 `TestPoint` |
| B | U3 `Sensor_Die_18L`; X1 `XRCGB24M` | J1 `Conn_02x05_Odd_Even`; J2 `Conn_01x05_MountingPin`; J3, J4, J5, J7, J8, J9 `Conn_01x01`; J6 `Conn_01x05`; TH1, TH2 `Conn_01x01`; Q1 `MMBT3906`; R2, R3 `R_Pack04`; H1-H13 `MountingHole`; FID1-6 `Fiducial`; TP1-TP4, TP7-TP9 `TestPoint` |
| C | U3 `Sensor_Die_23L`; X1 `XRCGB24M` | J1 `Conn_02x05_Odd_Even`; J2 `Conn_01x05_MountingPin`; TH1, TH2 `Conn_01x01`; R2, R3 `R_Pack04`; H1-H5 `MountingHole`; FID1-6 `Fiducial`; TP1-TP5, TP7-TP9 `TestPoint` |
| D | X1 `XRCGB24M` | J1 `Conn_02x05_Odd_Even`; J3 `Conn_02x12_Odd_Even`; R3 `R_Pack04` |
| S206_full | U3 `Sensor_Die_18L`; J1 `Conn_01x12_Tabs` (DNP) | P3 `Conn_02x12_Odd_Even_MountingPin`; TH1, TH2 `Conn_01x01`; R2, R3 `R_Pack04`; H1-H3 `MountingHole_Pad` |
| S206_half | U5 `Sensor_Die_18L` | P3 `Conn_02x12_Odd_Even_MountingPin`; TH1, TH2 `Conn_01x01`; X1 `ECS-2520MV-xxx-xx`; U4 `74AHC1G32`; R2, R3 `R_Pack04`; H1 `MountingHole_Pad`; H2 `MountingHole`; TP1 `TestPoint` |
| S304_full | U3 `Sensor_Die_23L` | P3 `Conn_02x12_Odd_Even_MountingPin`; TH1, TH2 `Conn_01x01`; R2 `R_Pack04`; H1, H3 `MountingHole_Pad`; H2 `MountingHole`; TP1-TP18 `TestPoint` |
| S304_half | U5 `Sensor_Die_23L` | P3 `Conn_02x12_Odd_Even_MountingPin`; TH1, TH2 `Conn_01x01`; X1 `ECS-2520MV-xxx-xx`; U4 `74AHC1G32`; R2 `R_Pack04`; H1 `MountingHole_Pad`; H2 `MountingHole`; TP1 `TestPoint` |
| S304_full_27 | U3 `Sensor_Die_23L` | P3 `Conn_02x12_Odd_Even_MountingPin`; TH1, TH2 `Conn_01x01`; R2 `R_Pack04`; H3-H5 `MountingHole` |

Libraries in full: `Connector_Generic:`, `Connector_Generic_MountingPin:`, `Device:`, `Oscillator:`, `74xGxx:`,
`Transistor_BJT:`, `Mechanical:`, `Connector:` (TestPoint).

## 4. Checks

- `check_symbols.py`: all three files load; keys, names, types, 2.54 grid fine; no duplicate pin numbers; for every
  board ref above the pin set equals the land's pad set (each once): **0 problems**.
- `ptest.py` (KiCad 10 `pcb drc --schematic-parity` on private copies of the built A, B, C, S206_full, S206_half,
  S304_full_27 in `work/schematic/sy3/ptest/`; the three family symbols drawn as probe boxes): for every part placed
  (both dies, the FPC, all the stock symbols above, P3, J3, the holes, fiducials, TPs), **no wrong net, no missing
  pad / pin**. The only items are the known kind "Pad missing net given by schematic (unconnected-(...))" on pins
  with a no-connect flag (J2 MP x 2, X1 G x 2, the dies' open lands, unused array pads, FPC tabs): the checker's
  filter.
- Learned there: **a pad with no net and no pin is silent** in parity (fiducials, no-net holes, NPTH); KiCad 10
  **shows a lone "~" pin name literally**: an unnamed pin is the empty string (as in its own 74xGxx library), which
  `Conn_01x12_Tabs` uses (rendered: numbers only).

## 5. Odd things and numbering traps

1. **DF40 numbering is the reference's, the roles swapped.** The user's reference has the plug (DP, "P1") on the
   processor side and the receptacle (DS, "J1") on the sensor side; our boards have the receptacle J3 on A / D and the
   plug P3 on the sensor boards, but J3 is numbered as the reference's J1 column and P3 as its P1 column. Mating: P3
   even n <-> J3 26 - n, odd n <-> J3 24 - n. A combined camera schematic joins the two only by net names: worth a
   note with the map beside P3 / J3.
2. **The 18-land die's lands 8-11 are SPI**, so the pins say nSS / MISO / MOSI / SCLK, but the nets on B and on the
   206 boards' die side are CAM_FRAME / CAM_DATA0 / CAM_DATA1 / CAM_PCLK (the user's S2 answer 2b, net names). The
   sheet will show e.g. CAM_FRAME at pin nSS. For the SC0a naming page: keep (2b) or rename the nets now that the
   family naming is redone.
3. **The connector table's SPI directions contradict the wiring** (processor side MOSI "in", SCLK "in from the
   sensor", MISO "out"). The symbol follows the wiring: the LPC is the SPI master (SSP0 MOSI K1 / SCK A8 out, MISO K2
   in, nSS a GPIO), and S206_half proves it: its flash's CS = ARESET_N OR nSS (U4), so the flash can be selected only
   while the die is held in reset, i.e. only by the LPC; the die's MISO shares the flash's SO, so it must be tri-state.
4. **18-land die, land 7**: B's net is CAM_CTRL, the 206 boards' ARESET_N; the pin is ARESET_N (B's name a rename
   candidate). **Test land**: B uses land 3 (TP4), the 206 boards land 4 (TP1 / a probe via): different lands, both
   UNK. **Land 17** (VBIAS) is wired on B only.
5. **23-land die names keep the user's "_P"** (FRAME_P, RW_P, PCLK_P, MCLK_P) while the nets drop it (CAM_FRAME ...):
   a one-line change per pin if the user prefers the short names.
6. (Settled after review: the family `XRCGB24M` makes 2 / 4 `no_connect`.) **Crystal "G" pin = the datasheet's "No connect"** (XRCGB24M (2) and the land joined to it): the stock symbol's
   label reads as ground; on A-D it stays open (NC flag), as Murata allows.
7. **MMBT3906 stock fields** (Description, Footprint filter, Datasheet) describe the SOT-23 part; B's is the SOT-523
   MMBT3906T: set Value / Description / Datasheet by the field convention.
8. **S206_full J1's tabs are numbered 13 / 14**, where J2 and P3 call their tabs `MP`. Recommended for SC0a: rename the
   two tab pads of `FPC12_P0.5_TABS` to `MP` (copper unchanged), then use the stock
   `Connector_Generic_MountingPin:Conn_01x12_MountingPin` and delete `Conn_01x12_Tabs.yaml`. Until then the family
   symbol fits the land as it is.
9. Signals that differ on the same connector pin (not a symbol matter: the generic symbols carry no signal names):
   J3.4 = VIN_LDO on A, +2V8 on D; J3.14 = FPA_EN path on A, open on D; P3.22 = VIN on four boards, +2V8 on S304_full_27;
   S304_full ties P3.4 / 6 / 10 / 14 to GND; the 206 boards leave P3's odd row open.
10. Optional drawing choice for the style guide: the shutter coil as an off-board symbol (e.g. `Device:L`, excluded
    from board and BOM) between TH1 and TH2, so the drive circuit reads as a circuit; the checkers would then have to
    skip excluded symbols.

## 6. Open problems

- The tool `tools/sch.py` did not exist yet: the files were checked by my own script and by a parity test with the
  probe's box writer, not by the real library build. Two contract points the tool must handle: stacked pins
  (`num: [..]`, `Conn_01x12_Tabs` 13 / 14) and the empty pin name `""` (KiCad's unnamed pin; not "~").
- Point 2 (die-side SPI net names) and point 8 (FPC tabs to MP) go to the SC0a page.

## 7. After review (rsy2, `schematic/reviews/symbols_review_rsy2.md`; applied 2026-12-04)

| # | Change | Why |
|---|---|---|
| 1 | `Sensor_Die_18L` width 17.78 -> **20.32 mm** | "ARESET_N" and "VBIAS" had one character between them at 1x; it was the library's only build warning |
| 2 | `Sensor_Die_23L` left side: **MCLK_P, gap, ARESET_N, FRAME_P, RW_P, PCLK_P**, gap, DATA0-7 (body unchanged) | the filter array carrying die lands 13-16 (S304_full / S304_half L1 pads 1-4, S304_full_27 U1 pads 5-8, checked in rsy2's `arrays.txt`) now draws without crossings |
| 4 | `Sensor_Die_18L` left side: **MCLK above ARESET_N** (was ARESET_N, MCLK; sy1's note after its U2 order) | B: U2 lists K3 (CLK0 = MCLK) above K4 (ARESET), so the two wires no longer cross. S206_full / S206_half: P3's even column has MCLK (P3.8) above ARESET_N (P3.16), so better there too (no board gets worse). Same order as the 23-land die now |
| 3 | NEW `family:XRCGB24M` for A-D X1 (replaces stock `Crystal_GND24`) | Murata: (1) / (3) crystal, (2) "No connect" with the 4th land joined to it; pins 2 / 4 `no_connect`, so nothing reads as a ground and no flag is needed. Pad check on all four land types (`XTAL_2016_4P` A / D, `_bn` B, `_BE` C): 1-4 counter-clockwise, 1 / 3 one diagonal (XTAL1 / XTAL2 on all four), 2 / 4 the other (no net on all four) |

Not taken over (rsy2's drafting note, not a symbol change): draw the S206 boards' R3 as `Device:R_Pack04_Split` so the
MISO line does not cross nSS / SCLK / MOSI; the drafters decide (the symbol keeps the usual SPI order).

Checks after the changes:
- `tools/sch.py --lib --gallery --out work/schematic/sy3/`: 13 family symbols, **0 errors, 0 warnings** (also
  after change 4; crop `c_die18.png`: MCLK, ARESET_N, gap, nSS ...); gallery PDF
  rendered and looked at (crops `work/schematic/sy3/c_dies.png`, `c_xtal.png`, `c_fpc.png`): the 18L names have a
  clear gap, the 23L order reads ARESET_N / FRAME_P / RW_P / PCLK_P, the crystal shows 1 / 3 with KiCad's X marks on
  the no-connect pins 2 / 4.
- `check_symbols.py` (now also X1 on A-D): 0 problems, every land's pads once.
- `ptest_x.py` (parity + ERC on a copy of A with X1 = `XRCGB24M`, no flags on pins 2 / 4): parity only the known
  `unconnected-(X1-Pad2)` / `(X1-Pad4)` items (the checker's filter); ERC: no unconnected-pin item for 2 / 4.
- For the tool (tw): its sheet check warns "no PCB net and no no-connect flag" also for pins of type `no_connect`
  (X1.2 / X1.4, the MFi parts' NC pins); KiCad needs no flag there, so the warning could skip that pin type
  (or drafters add the flag anyway).

