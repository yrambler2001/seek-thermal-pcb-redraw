# One net-name convention across the nine boards (agent nn, 2026-12-04)

Survey of every net on A, B, C, D, S206_full, S206_half, S304_full, S304_half and S304_full_27
(`<B>/decisions/nets.yaml` read with `tools/decisions.py`: 0 problems on all nine, no pad in two nets), and a
proposal. Maps: `schematic/rename/<B>_nets.yaml` (`OLD: NEW`, changed names only; `# QUESTION qN` marks a name that
waits for the user). No decision file was changed. Scripts (git-ignored): `work/schematic/nn/dump.py` (dump),
`cmp.py` (cross-board comparison), `check.py` (checks the maps: collisions, pair joins, false joins, style).

## 1. The convention (proposed)

| # | Rule | Source / status |
|---|---|---|
| R1 | One name per signal on every board; different signals get different names | the user's 6b; one kept exception (2b, section 5 item 4) |
| R2 | **Board-to-board connector**: every net that touches P3 (sensor) or J3 (A / D) carries the connector table's name, the same on both boards, so a pair schematic joins them by name. A / D's `J3_<n>` names go (the function is known now). A pin with no copper on the sensor board takes the table's name too (q5), unless that name is another net on the same board (S206 P3.7: table GND, open here -> stays `P3_7`) | the user's S2 1a, "connector net names are priority" |
| R3 | **Complete boards B / C**: a camera signal is `CAM_<table name>` (C's names already; B's land 7 -> q4). The shutter is `FLAG+` / `FLAG-` (q1) | C's step-4 names |
| R4 | **Series parts** (resistor, bead, filter line, switch): each of the two nets is named after the END it reaches: U2 -> the ball's port name `Px_y` (or its dedicated pin name: `CLK0`, `USB0_DP`); the sensor die -> `CAM_<signal>`; the board-to-board connector -> the table's name; the USB connector -> `USB_<line>_CONN` (after D's switch `USB_<line>_SW`); a supply -> each side its own rail name. The end is the side marker, no extra suffix (q7 confirms) | what A / C / D already do; 8 exceptions renamed |
| R5 | **Supplies**, KiCad style, one spelling per rail: `GND`, `VBUS`, `VIN`, `VIN_A`, `VDD`, `+2V8`, `+2V8_CAM`, `VDDA` / `VSSA`, `USB0_VDDA3V3` / `USB0_VSSA` (the MCU pins they feed), `CAM_VCC<land>`, `CAM_VBIAS`, `FLASH_VCC`. A rail made by another regulator is another rail, even where B / C's equivalent shares a name (q6) | |
| R6 | **Active-low**: `_N` suffix, upper case (`RESET_N`, `ARESET_N`, `CAM_ARESET_N`, `FLASH_CS_N`, `SS_N`) (q3) | the majority now; `nSS` is the one exception |
| R7 | **Neutral names**: a net whose function is unknown, or test-only / unused on that board: `<REF>_<PAD>` (`U3_3`, `U3_4`, `U5_4`, `P3_7`). A strap between two U2 balls: both port names (`P2_9_P1_0`) | as now |
| R8 | Characters `A-Z 0-9 _ + -`, no spaces; `+` / `-` only in supply prefixes (`+2V8`) and the table's `FLAG+` / `FLAG-` | |

## 2. Renames per board

| Board | Renames | Rule only | Waiting for a question |
|---|---|---|---|
| A | 24 | 17 (J3 -> table names) | q1 2, q2 1, q3 1, q7 3 |
| B | 4 | - | q1 2, q2 1, q4 1 |
| C | 5 | - | q1 2, q2 1, q7 2 |
| D | 23 | 16 (J3 -> table names; J3.14 has no net) | q1 2, q2 1, q3 1, q7 3 |
| S206_full | 14 | - | q2 1, q3 1, q5 11, q6 1 |
| S206_half | 16 | 2 (`FLASH_VCC`, `FLASH_CS_N`) | q2 1, q3 1, q5 11, q6 1 |
| S304_full | 2 | - | q2 1, q6 1 |
| S304_half | 5 | 2 (`FLASH_VCC`, `FLASH_CS_N`) | q2 1, q3 1, q6 1 |
| S304_full_27 | 1 | - | q3 1 |
| **all** | **94** | 37 | 57 |

Pair check after the renames (`check.py`: P3 pin n vs its mate J3 m, same name?; any name on both boards that is
NOT joined through a mated pin = a false join):

| Pair | Equal now | Equal after | False joins now | After | The pins that still differ (section 5 item 5) |
|---|---|---|---|---|---|
| S206_full + A | 2 / 24 | 23 / 24 | `+2V8`, `VIN` | none | P3.7 open (`P3_7`) vs A's GND |
| S206_half + A | 2 / 24 | 23 / 24 | `+2V8`, `VIN` | none | the same |
| S304_full + A | 3 / 24 | 20 / 24 | `+2V8`, `VIN` | none | P3.4 / 6 / 10 / 14 on GND (7a) vs A's MOSI / SCLK / SS_N / MISO |
| S304_half + A | 3 / 24 | 24 / 24 | `+2V8`, `VIN` | none | - |
| S304_full_27 + D | 4 / 24 | 23 / 24 | none | none | P3.12 `FPA_EN` vs D's J3.14 (no net) |

## 3. The family table (signal -> name per board now -> proposed)

Boards in a column: the boards that have the signal. "keep" = already one name everywhere.

**Supplies**

| Signal | Now | Proposed |
|---|---|---|
| ground | `GND` (all nine) | keep |
| USB 5 V | `VBUS` (A-D) | keep |
| VBUS after L1 / FB1 (buck input) | `VIN` (A-D) | keep |
| after L27 / FB3: U1 LDO input + EN = A's J3.4 = sensors' P3.22 | `VIN_LDO` (A-D), `VIN` (4 sensors with A) | **`VIN_A`** (q2) |
| main LDO U1 2.8 V (D's also on P3.22 of S304_full_27) | `+2V8` (A-D, S304_full_27) | keep |
| sensor's own LDO U2 2.8 V (4 sensors) | `+2V8` | **`+2V8_CAM`** (q6) |
| buck 2.28 V | `VDD` (A-D) | keep |
| MCU analogue | `VDDA`, `VSSA`, `USB0_VDDA3V3`, `USB0_VSSA` (A-D) | keep |
| die rails | `CAM_VCC2/14/16` (B, 206), `CAM_VCC2/19/21` (C, 304) | keep |
| B's land-17 bias | `CAM_VBIAS` | keep |
| sensor flash supply (half boards) | `U3_VCC` | **`FLASH_VCC`** |

**Board-to-board connector** (the table, P3 plug column; mate: P3 even n <-> J3 26 - n, odd n <-> J3 24 - n)

| P3 | J3 | S206_full / S206_half | S304_full | S304_half | S304_full_27 | A | D | Proposed |
|---|---|---|---|---|---|---|---|---|
| 1, 3, 5 | 23, 21, 19 | `P3_1` `P3_3` `P3_5` (open) | `PCLK` `RW` `FRAME` | same | same | `J3_23` `J3_21` `J3_19` | same as A | `PCLK` `RW` `FRAME` (206: q5) |
| 9-23 odd | 15-1 odd | `P3_9` ... `P3_23` (open) | `DATA0` ... `DATA7` | same | same | `J3_15` ... `J3_1` | same | `DATA0` ... `DATA7` (206: q5) |
| 7 | 17 | `P3_7` (open) | `GND` | `GND` | `GND` | `GND` | `GND` | keep (206: `P3_7`, R2) |
| 2, 24 | 24, 2 | `GND` | `GND` | `GND` | `GND` | `GND` | `GND` | keep |
| 4, 6, 14 | 22, 20, 12 | `MOSI` `SCLK` `MISO` | `GND` (7a) | table names | table names (1 pad) | `J3_22` `J3_20` `J3_12` | same | `MOSI` `SCLK` `MISO` |
| 10 | 16 | `nSS` | `GND` (7a) | `nSS` | `nSS` (1 pad) | `J3_16` | `J3_16` | **`SS_N`** (q3) |
| 8 | 18 | `MCLK` | `MCLK` | `MCLK` | `MCLK` | `J3_18` | `J3_18` | `MCLK` |
| 12 | 14 | `FPA_EN` | `FPA_EN` | `FPA_EN` | `FPA_EN` (1 pad) | `J3_14` (E8) | no net | `FPA_EN` |
| 16 | 10 | `ARESET_N` | `ARESET_N` | `ARESET_N` | `ARESET_N` | `J3_10` | `J3_10` | `ARESET_N` |
| 18 / 20 | 8 / 6 | `FLAG-` / `FLAG+` | same | same | same | `J3_8` / `J3_6` | same | `FLAG-` / `FLAG+` (q1) |
| 22 | 4 | `VIN` | `VIN` | `VIN` | `+2V8` | `VIN_LDO` | `+2V8` | `VIN_A` (q2); `+2V8` with D |

**Camera signals at the die and on the complete boards**

| Signal | B | C | sensor boards (die side) | Proposed |
|---|---|---|---|---|
| 304 bus: PCLK, RW, FRAME, DATA0-7, MCLK, ARESET_N | - | `CAM_*` | `CAM_*` behind L1-L3 / U1 / U2 / R1 | keep |
| 206 die land 7 (sensor reset) | `CAM_CTRL` | - | `ARESET_N` (no series part, 1a) | B: **`CAM_ARESET_N`** (q4) |
| 206 die lands 8-11 (SPI on the 206 boards) | `CAM_FRAME` `CAM_DATA0` `CAM_DATA1` `CAM_PCLK` | - | the same behind R3 | keep (2b) |
| 206 die land 12 (MCLK) | `CAM_MCLK` | - | `MCLK` (S206_full, no R1, 1a), `CAM_MCLK` (S206_half, from X1) | keep |
| unknown / test die land | `U3_3` (land 3) | `U3_4` | `U3_4` (full), `U5_4` (half) | keep (R7) |

**Shutter** (coil TH2 / TH1)

| Net | B / C | A / D | sensors | Proposed |
|---|---|---|---|---|
| TH2 + D8 (+ R8 far side) | `SHUTTER_A` | `J3_6` | `FLAG+` | **`FLAG+`** (q1) |
| TH1 + D9 (+ R9 far side) | `SHUTTER_B` | `J3_8` | `FLAG-` | **`FLAG-`** (q1) |
| R8 / R9 MCU side | `P1_17` / `P2_5` (A-D) | | | keep |

**MCU side of the series parts (A, C, D)**

| Ball | Now | Far side (proposed) | Proposed |
|---|---|---|---|
| G2, G1, K8, H9 (L2) | `P0_0` `P0_1` `P1_15` `P1_16` | A / D `DATA0-3`, C `CAM_DATA0-3` | keep |
| G10, G7 (L5) | `U0_TXD` `U0_RXD` | A / D `DATA4` / `DATA5`, C `CAM_DATA4` / `5` | **`P2_0` `P2_1`** (q7) |
| F5, G9 (L5) | `P2_2` `P2_6` | `DATA6` / `DATA7` ... | keep |
| K3 (R4) | `CLK0` | A / D `MCLK`, C `CAM_MCLK` | keep |
| K2 (R2, A / D) | `P1_1_BOOT0` | `MISO` | **`P1_1`** (q7) |
| J8 (R5, C) | `P1_14` | `CAM_PCLK` | keep |
| USB (L3 / D's U3) | `USB0_DP` / `USB0_DM` | `USB_DP_CONN` / `USB_DM_CONN` (D: `USB_D*_SW`, then U7) | keep |

**Unchanged blocks (one name on A-D already):** `RESET_N`, `DBGEN`, `TCK_SWCLK`, `TMS_SWDIO`, `TDI`, `TDO_SWO`,
`XTAL1` / `2`, `SPIFI_CS` / `SCK` / `MOSI` / `MISO` / `SIO2` / `SIO3`, `BUCK_SW` / `FB` / `MODE`, `USB0_ID` /
`RREF`, `USB_GND_CONN`, `USB_CC` (D), `I2C0_SCL` / `SDA` (B, C, D), `CP_RST` (B, C), `P2_9_P1_0` (A, B, D).
Sensor-only: `FPA_EN`, `MOSI` / `MISO` / `SCLK`, `FLASH_CS_N` (was `U3_CS_N`).

## 4. Questions for the user (recommendation first; the map holds it)

| q | Question | Options |
|---|---|---|
| q1 | The shutter coil's two nets: one name on all nine? (the same copper net on the sensor boards and on B / C: no series part between) | **a** `FLAG+` / `FLAG-` everywhere: the table's names (S2 1a, "connector net names are priority"); B / C 2 renames each (recommended) - **b** `SHUTTER_A` / `SHUTTER_B` everywhere (C's step-4 names): 10 sensor renames, undoes 1a for these pins - **c** keep both (one net, two names) |
| q2 | P3.22 = A's J3.4 = U1's input after L27. Since 1a the sensor boards call it `VIN`, but `VIN` on A is the buck input (another net): a pair schematic would join them by name | **a** `VIN_A`, the table's own pin name ("VIN_A", its symbol says VIN), on all eight boards that have it (A-D `VIN_LDO`, 4 sensors `VIN`) (recommended) - **b** `VIN_LDO` everywhere (4 sensor renames, back to B's name) - **c** keep (false join stays) |
| q3 | Active-low style | **a** `_N` suffix, upper case: `nSS` -> `SS_N` (4 sensors + A / D) (recommended) - **b** the table's pin-name column `SCT_NSS` - **c** keep `nSS` (the one lower-case / prefix name) |
| q4 | B's die land 7 `CAM_CTRL` (your B step-4 2a, when its function was unknown). The 206 boards show it is the sensor reset (table ARESET_N, A's J5 + K4; B: F5 + K4) | **a** `CAM_ARESET_N`, as C (complete board = `CAM_` + table name) (recommended) - **b** `ARESET_N`, as the 206 boards' die land 7 - **c** keep `CAM_CTRL` |
| q5 | The 206 boards' open P3 odd row (`P3_1` ... `P3_23`, no copper on the sensor). They mate A's PCLK / RW / FRAME / DATA0-7 | **a** the table's names (as S304_full_27's open P3.4 / 6 / 10 / 12 / 14 already are), so the pair joins them; P3.7 stays `P3_7` (GND would be a false join on the sensor PCB) (recommended) - **b** neutral `P3_<n>` on every pin without copper, S304_full_27's five renamed too |
| q6 | The four sensor boards' own LDO output is called `+2V8`, like A's LDO output: a pair schematic would short the two regulators by name | **a** `+2V8_CAM` (KiCad style + domain) (recommended) - **b** `CAM_2V8` (like `CAM_VCC2`) - **c** keep |
| q7 | Series-part convention (R4): each net named after the end it reaches (port name at U2, `CAM_` at the die, table name at the connector) | **a** as R4: 8 renames (`U0_TXD` / `U0_RXD` -> `P2_0` / `P2_1` on A / C / D: these carry camera DATA4 / 5, not a UART; `P1_1_BOOT0` -> `P1_1` on A / D); the processor-side names stay equal on A / C / D (recommended) - **b** one base name + a side suffix (e.g. C `CAM_DATA0` / `CAM_DATA0_MCU`, A `DATA0` / `DATA0_MCU`): ~40 renames, and A and C would then differ at the same ball |

## 5. Odd things found

1. **False joins by name in every A pair today**: the sensor's `+2V8` (its own LDO) and `VIN` (= A's `VIN_LDO`)
   both exist on A as OTHER nets. q2 / q6 remove them (`check.py`: none left).
2. **`J3_<n>` on A / D**: named by pin when the sensor side was unknown; all 20 functions are known now (the
   table + the sense checks). Renamed by R2.
3. **`U0_TXD` / `U0_RXD`** (A, C, D): UART names on lines that carry camera DATA4 / DATA5 (SGPIO4 / 5) through L5
   (C's own note says so). Renamed by R4 (q7).
4. **Same name, different signals (kept, the user's 2b)**: `CAM_FRAME` / `CAM_DATA0` / `CAM_DATA1` / `CAM_PCLK` are
   the 206 die's SPI (select / MISO / MOSI / clock; B balls A10+J2+J4 / K2 / K1 / A8+J1) on B and the 206 boards,
   but the parallel bus on C and the 304 boards. No pair holds both, so nothing joins wrongly. If the SPI names are
   wanted after all: `CAM_SS_N` / `CAM_MISO` / `CAM_MOSI` / `CAM_SCLK` on B + both 206 boards (12 renames).
5. **Joins a pair schematic cannot make by name** (the copper joins them through the mated connector):
   S304_full's P3.4 / 6 / 10 / 14 are on GND (7a), so in that pair A's MOSI / SCLK / SS_N / MISO balls are held low;
   S206's P3.7 is open while A's J3.17 is GND; S304_full_27's P3.12 `FPA_EN` mates D's J3.14, which has no net.
   **The pair schematic must draw the P3 <-> J3 mate** (a wire per pin, or a mated-connector symbol), not rely on
   names alone; the pair check should use the mate map.
6. **One die land, two names by ref**: die land 4's test net is `U3_4` (C, S206_full, S304_full) and `U5_4`
   (S206_half, S304_half), because the die is U5 on the half boards (U3 = the printed flash). Kept (R7). B's test land
   is on land 3 (`U3_3`).
7. **`U3_VCC` / `U3_CS_N`** (half boards): part-pin names of the flash, while U3 is the die on B / C / the full
   boards. Renamed `FLASH_VCC` / `FLASH_CS_N` (rule, no question).
8. **`VDD`** (2.28 V): A's note says a voltage name only once R24 is decided; R24 = 237k is decided. Kept `VDD`
   (KiCad style, one name on A-D); `+2V3` would be the alternative (not proposed).
9. **`CP_RST`**: the MFI337 table names the pin RST (address select at reset, warm reset), no polarity: no `_N`.
10. **For the rename step** (`tools/rename.py`): net names also live in custom rule conditions
    (`NetName == '...'`): A (`J3_8`, `VIN_LDO`), C (`SHUTTER_A`, `U0_RXD`), D (8 names), S206_full (`+2V8`),
    S206_half (`+2V8`, `U3_VCC`, `U3_CS_N`), S304_half (`U3_VCC`, `U3_CS_N`). Exact tokens with `+` / `-`: `+2V8`
    must not touch `+2V8_CAM` (a second run), `VIN` not `VIN_LDO` / `VIN_A`, `FLAG-` is a new name on B / C. No
    board has a map collision (no NEW equals a kept name; no two OLDs to one NEW).
