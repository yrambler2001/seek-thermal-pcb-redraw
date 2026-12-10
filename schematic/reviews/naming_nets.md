# One net-name convention across the nine boards (agent nn, 2026-12-04)

Survey of every net on A, B, C, D, S206_full, S206_half, S304_full, S304_half and S304_full_27
(`<B>/decisions/nets.yaml` read with `tools/decisions.py`: 0 problems on all nine, no pad in two nets), the proposal,
and the user's answers. Maps: `schematic/rename/<B>_nets.yaml` (`OLD: NEW`, exactly the renames to apply; a comment
gives the answer id). No decision file was changed. Scripts (git-ignored): `work/schematic/nn/dump.py` (dump),
`cmp.py` (cross-board comparison), `check.py` (checks the maps: collisions, pair joins, false joins, style).

## The user's answers (2026-12-04, SC0a page)

| q | Answer | Applied in the maps |
|---|---|---|
| q1 | **a** `FLAG+` / `FLAG-` everywhere | B, C `SHUTTER_A` / `SHUTTER_B`; A, D `J3_6` / `J3_8` |
| q2 | **a** `VIN_A` | A-D `VIN_LDO`; S206_full, S206_half, S304_full, S304_half `VIN` |
| q3 | **b** the table's pin name `SCT_NSS` for the select (every other active-low net keeps `_N`) | A, D `J3_16`; S206_full, S206_half, S304_half, S304_full_27 `nSS` |
| q4 | **a** `CAM_ARESET_N` | B `CAM_CTRL` |
| q5 | **a** the table's names on the 206 boards' open odd row; `P3_7` stays | S206_full, S206_half: 11 each |
| q6 | **a** `+2V8_CAM` | the four sensor boards with their own LDO |
| q7 | **a** series parts named after the end they reach | A, C, D `U0_TXD` / `U0_RXD` -> `P2_0` / `P2_1`; A, D `P1_1_BOOT0` -> `P1_1` |
| q8 | **a** SPI names on the 206 die lines (supersedes S2 2b): with q3 b and R3, `CAM_SCT_NSS` / `CAM_MISO` / `CAM_MOSI` / `CAM_SCLK` | B lands 8-11; the die side of R3 on S206_full and S206_half |
| q13 | **a** the PCB names are later synced to KiCad's schematic names: the names here are the schematic's label texts | - |

## 1. The convention (as decided)

| # | Rule |
|---|---|
| R1 | One name per signal on every board; different signals get different names (since q8 no exception left: `CAM_FRAME` / `CAM_DATA0` / `CAM_DATA1` / `CAM_PCLK` now mean only the 304 bus) |
| R2 | **Board-to-board connector**: every net that touches P3 (sensor) or J3 (A / D) carries the connector table's name, the same on both boards, so a pair schematic joins them by name. A pin with no copper on the sensor board takes the table's name too (q5), unless that name is another net on the same board (S206 P3.7: table GND, open there -> stays `P3_7`) |
| R3 | **Complete boards B / C and the die side**: a camera signal is `CAM_<table name>` (`CAM_DATA0`, `CAM_ARESET_N`, `CAM_SCT_NSS`, `CAM_MISO` ...). The shutter is `FLAG+` / `FLAG-` everywhere |
| R4 | **Series parts** (resistor, bead, filter line, switch): each net is named after the END it reaches: U2 -> the ball's port name `Px_y` (or its dedicated pin name: `CLK0`, `USB0_DP`); the sensor die -> `CAM_<signal>`; the board-to-board connector -> the table's name; the USB connector -> `USB_<line>_CONN` (after D's switch `USB_<line>_SW`); a supply -> each side its own rail |
| R5 | **Supplies**, KiCad style, one spelling per rail: `GND`, `VBUS`, `VIN`, `VIN_A`, `VDD`, `+2V8`, `+2V8_CAM`, `VDDA` / `VSSA`, `USB0_VDDA3V3` / `USB0_VSSA`, `CAM_VCC<land>`, `CAM_VBIAS`, `FLASH_VCC`. A rail made by another regulator is another rail |
| R6 | **Active-low**: `_N` suffix, upper case (`RESET_N`, `ARESET_N`, `CAM_ARESET_N`, `FLASH_CS_N`); the one exception is the select line, which keeps the table's pin name `SCT_NSS` (`CAM_SCT_NSS` at the die) (q3 b) |
| R7 | **Neutral names**: a net whose function is unknown, or test-only / unused on that board: `<REF>_<PAD>` (`U3_3`, `U3_4`, `U5_4`, `P3_7`). A strap between two U2 balls: both port names (`P2_9_P1_0`; that link became `SSP0_SSEL` on 2026-12-10, its function known: see section 3) |
| R8 | Characters `A-Z 0-9 _ + -`, no spaces; `+` / `-` only in supply prefixes (`+2V8`) and `FLAG+` / `FLAG-` |

## 2. Renames per board (the maps)

| Board | Renames | By rule | By answer |
|---|---|---|---|
| A | 24 | 17 (J3 -> table names) | q1 2, q2 1, q3 1, q7 3 |
| B | 8 | - | q1 2, q2 1, q4 1, q8 4 |
| C | 5 | - | q1 2, q2 1, q7 2 |
| D | 23 | 16 (J3 -> table names; J3.14 has no net) | q1 2, q2 1, q3 1, q7 3 |
| S206_full | 18 | - | q2 1, q3 1, q5 11, q6 1, q8 4 |
| S206_half | 20 | 2 (`FLASH_VCC`, `FLASH_CS_N`) | q2 1, q3 1, q5 11, q6 1, q8 4 |
| S304_full | 2 | - | q2 1, q6 1 |
| S304_half | 5 | 2 (`FLASH_VCC`, `FLASH_CS_N`) | q2 1, q3 1, q6 1 |
| S304_full_27 | 1 | - | q3 1 |
| **all** | **106** | 37 | 69 |

`check.py` on the final maps: every OLD is a net of its board; no collision (no NEW equals a kept name, no two OLDs
to one NEW); style clean. Pair check (P3 pin n vs its mate J3 m, same name?; a name on both boards NOT joined
through a mated pin = a false join):

| Pair | Equal before | Equal after | False joins before | After | Pins that still differ (section 5 item 4) |
|---|---|---|---|---|---|
| S206_full + A | 2 / 24 | 23 / 24 | `+2V8`, `VIN` | none | P3.7 open (`P3_7`) vs A's GND |
| S206_half + A | 2 / 24 | 23 / 24 | `+2V8`, `VIN` | none | the same |
| S304_full + A | 3 / 24 | 20 / 24 | `+2V8`, `VIN` | none | P3.4 / 6 / 10 / 14 on GND (7a) vs A's MOSI / SCLK / SCT_NSS / MISO |
| S304_half + A | 3 / 24 | 24 / 24 | `+2V8`, `VIN` | none | - |
| S304_full_27 + D | 4 / 24 | 23 / 24 | none | none | P3.12 `FPA_EN` vs D's J3.14 (no net) |

## 3. The family table (signal -> name per board now -> new)

**Supplies**

| Signal | Now | New |
|---|---|---|
| ground | `GND` (all nine) | keep |
| USB 5 V | `VBUS` (A-D) | keep |
| VBUS after L1 / FB1 (buck input) | `VIN` (A-D) | keep |
| after L27 / FB3: U1 input + EN = A's J3.4 = sensors' P3.22 | `VIN_LDO` (A-D), `VIN` (4 sensors with A) | **`VIN_A`** |
| main LDO U1 2.8 V (D's also on S304_full_27's P3.22) | `+2V8` (A-D, S304_full_27) | keep |
| sensor's own LDO U2 2.8 V (4 sensors) | `+2V8` | **`+2V8_CAM`** |
| buck 2.28 V | `VDD` (A-D) | keep |
| MCU analogue | `VDDA`, `VSSA`, `USB0_VDDA3V3`, `USB0_VSSA` (A-D) | keep |
| die rails | `CAM_VCC2/14/16` (B, 206), `CAM_VCC2/19/21` (C, 304) | keep |
| B's land-17 bias | `CAM_VBIAS` | keep |
| sensor flash supply (half boards) | `U3_VCC` | **`FLASH_VCC`** |

**Board-to-board connector** (the table, P3 plug column; mate: P3 even n <-> J3 26 - n, odd n <-> J3 24 - n)

| P3 | J3 | S206_full / S206_half | S304_full | S304_half | S304_full_27 | A | D | New |
|---|---|---|---|---|---|---|---|---|
| 1, 3, 5 | 23, 21, 19 | `P3_1` `P3_3` `P3_5` (open) | `PCLK` `RW` `FRAME` | same | same | `J3_23` `J3_21` `J3_19` | as A | `PCLK` `RW` `FRAME` |
| 9-23 odd | 15-1 odd | `P3_9` ... `P3_23` (open) | `DATA0` ... `DATA7` | same | same | `J3_15` ... `J3_1` | as A | `DATA0` ... `DATA7` |
| 7 | 17 | `P3_7` (open) | `GND` | `GND` | `GND` | `GND` | `GND` | keep (206: `P3_7`) |
| 2, 24 | 24, 2 | `GND` | `GND` | `GND` | `GND` | `GND` | `GND` | keep |
| 4, 6, 14 | 22, 20, 12 | `MOSI` `SCLK` `MISO` | `GND` (7a) | table names | table names (1 pad) | `J3_22` `J3_20` `J3_12` | as A | `MOSI` `SCLK` `MISO` |
| 10 | 16 | `nSS` | `GND` (7a) | `nSS` | `nSS` (1 pad) | `J3_16` | `J3_16` | **`SCT_NSS`** |
| 8 | 18 | `MCLK` | `MCLK` | `MCLK` | `MCLK` | `J3_18` | `J3_18` | `MCLK` |
| 12 | 14 | `FPA_EN` | `FPA_EN` | `FPA_EN` | `FPA_EN` (1 pad) | `J3_14` (E8) | no net | `FPA_EN` |
| 16 | 10 | `ARESET_N` | `ARESET_N` | `ARESET_N` | `ARESET_N` | `J3_10` | `J3_10` | `ARESET_N` |
| 18 / 20 | 8 / 6 | `FLAG-` / `FLAG+` | same | same | same | `J3_8` / `J3_6` | as A | `FLAG-` / `FLAG+` |
| 22 | 4 | `VIN` | `VIN` | `VIN` | `+2V8` | `VIN_LDO` | `+2V8` | `VIN_A`; `+2V8` with D |

**Camera signals at the die and on the complete boards**

| Signal | B | C | sensor boards (die side) | New |
|---|---|---|---|---|
| 304 bus: PCLK, RW, FRAME, DATA0-7, MCLK, ARESET_N | - | `CAM_*` | `CAM_*` behind L1-L3 / U1 / U2 / R1 | keep |
| 206 die land 7 (sensor reset) | `CAM_CTRL` | - | `ARESET_N` (no series part, 1a) | B **`CAM_ARESET_N`**; sensors keep |
| 206 die land 8 (SPI select) | `CAM_FRAME` | - | `CAM_FRAME` behind R3 | **`CAM_SCT_NSS`** (B, S206_full, S206_half) |
| 206 die lands 9 / 10 / 11 (MISO / MOSI / SCLK) | `CAM_DATA0` / `CAM_DATA1` / `CAM_PCLK` | - | the same behind R3 (S206_half: + the flash) | **`CAM_MISO`** / **`CAM_MOSI`** / **`CAM_SCLK`** |
| 206 die land 12 (MCLK) | `CAM_MCLK` | - | `MCLK` (S206_full, no R1, 1a), `CAM_MCLK` (S206_half, from X1) | keep |
| unknown / test die land | `U3_3` (land 3) | `U3_4` | `U3_4` (full), `U5_4` (half) | keep (R7) |

**Shutter** (coil TH2 / TH1)

| Net | B / C | A / D | sensors | New |
|---|---|---|---|---|
| TH2 + D8 (+ R8 far side) | `SHUTTER_A` | `J3_6` | `FLAG+` | **`FLAG+`** |
| TH1 + D9 (+ R9 far side) | `SHUTTER_B` | `J3_8` | `FLAG-` | **`FLAG-`** |
| R8 / R9 MCU side | `P1_17` / `P2_5` (A-D) | | | keep |

**MCU side of the series parts (A, C, D)**

| Ball | Now | Far side (new) | New |
|---|---|---|---|
| G2, G1, K8, H9 (L2) | `P0_0` `P0_1` `P1_15` `P1_16` | A / D `DATA0-3`, C `CAM_DATA0-3` | keep |
| G10, G7 (L5) | `U0_TXD` `U0_RXD` | A / D `DATA4` / `DATA5`, C `CAM_DATA4` / `5` | **`P2_0` `P2_1`** |
| F5, G9 (L5) | `P2_2` `P2_6` | A / D `DATA6` / `DATA7`, C `CAM_DATA6` / `7` | keep |
| K3 (R4) | `CLK0` | A / D `MCLK`, C `CAM_MCLK` | keep |
| K2 (R2, A / D) | `P1_1_BOOT0` | `MISO` | **`P1_1`** |
| J8 (R5, C) | `P1_14` | `CAM_PCLK` | keep |
| USB (L3 / D's U3) | `USB0_DP` / `USB0_DM` | `USB_DP_CONN` / `USB_DM_CONN` (D: `USB_D*_SW`, then U7) | keep |

**Unchanged blocks (one name on A-D already):** `RESET_N`, `DBGEN`, `TCK_SWCLK`, `TMS_SWDIO`, `TDI`, `TDO_SWO`,
`XTAL1` / `2`, `SPIFI_CS` / `SCK` / `MOSI` / `MISO` / `SIO2` / `SIO3`, `BUCK_SW` / `FB` / `MODE`, `USB0_ID` /
`RREF`, `USB_GND_CONN`, `USB_CC` (D), `I2C0_SCL` / `SDA` (B, C, D), `CP_RST` (B, C), `SSP0_SSEL` (A, B, D: the U2
link P2_9 (B10, CTOUT_3) - P1_0 (H1, SSP0_SSEL); planned here as `P2_9_P1_0`, KiCad's automatic name
`Net-(U2G-P1_0)` after the 13a sync, named `SSP0_SSEL` on 2026-12-10 after the firmware pin check:
`schematic/reviews/fw_pins/fix_fx1.md`).
Sensor-only: `FPA_EN`, `MOSI` / `MISO` / `SCLK` / `SCT_NSS`, `FLASH_CS_N` (was `U3_CS_N`).

## 4. The questions as asked (all answered, see the top)

| q | Question | Options (a = recommended) |
|---|---|---|
| q1 | The shutter coil's two nets (one copper net on the sensor boards and on B / C) | **a** `FLAG+` / `FLAG-` - b `SHUTTER_A` / `SHUTTER_B` - c keep both |
| q2 | P3.22 = A's J3.4 = U1's input after L27, `VIN` on the sensors but A's `VIN` is the buck input | **a** `VIN_A` (the table's pin name) - b `VIN_LDO` - c keep |
| q3 | Active-low style | a `_N`: `nSS` -> `SS_N` - **b** the table's pin name `SCT_NSS` (chosen) - c keep `nSS` |
| q4 | B's die land 7 `CAM_CTRL` (B step-4 2a) = the sensor reset | **a** `CAM_ARESET_N` - b `ARESET_N` - c keep |
| q5 | The 206 boards' open P3 odd row | **a** the table's names, `P3_7` stays - b neutral `P3_<n>` everywhere |
| q6 | The sensor boards' own LDO output `+2V8` (= A's LDO's name) | **a** `+2V8_CAM` - b `CAM_2V8` - c keep |
| q7 | Series-part convention R4 | **a** named after the end reached (8 renames) - b base + side suffix (~40) |
| q8 | The 206 die's SPI lands 8-11 (S2 2b kept B's parallel-bus names) | **a** SPI names (chosen) - b keep 2b |

## 5. Odd things found

1. **False joins by name in every A pair (before)**: the sensor's `+2V8` (its own LDO) and `VIN` (= A's
   `VIN_LDO`) both existed on A as OTHER nets. Gone with q2 / q6 (`check.py`: none left).
2. **`J3_<n>` on A / D**: named by pin when the sensor side was unknown; all 20 functions are known now. Renamed (R2).
3. **`U0_TXD` / `U0_RXD`** (A, C, D): UART names on lines that carry camera DATA4 / DATA5 (SGPIO4 / 5) through L5.
   Renamed `P2_0` / `P2_1` (q7).
4. **Joins a pair schematic cannot make by name** (the copper joins them through the mated connector):
   S304_full's P3.4 / 6 / 10 / 14 are on GND (7a), so in that pair A's MOSI / SCLK / SCT_NSS / MISO balls are held
   low; S206's P3.7 is open while A's J3.17 is GND; S304_full_27's P3.12 `FPA_EN` mates D's J3.14, which has no net.
   **The pair schematic must draw the P3 <-> J3 mate** (a wire per pin, or a mated-connector symbol), not rely on
   names alone; the pair check should use the mate map.
5. **One die land, two names by ref**: die land 4's test net is `U3_4` (C, S206_full, S304_full) and `U5_4`
   (S206_half, S304_half): the die is U5 on the half boards (U3 = the printed flash). Kept (R7). B's test land is on
   land 3 (`U3_3`).
6. **`U3_VCC` / `U3_CS_N`** (half boards): part-pin names of the flash, while U3 is the die elsewhere. Renamed
   `FLASH_VCC` / `FLASH_CS_N` (rule).
7. **`VDD`** (2.28 V): kept (KiCad style, one name on A-D); `+2V3` would be the alternative (not proposed).
8. **`CP_RST`**: the MFI337 table names the pin RST (address select at reset, warm reset), no polarity: no `_N`.
9. **The 206 boards after q8** carry both `CAM_MISO` / `CAM_MOSI` / `CAM_SCLK` / `CAM_SCT_NSS` (die side of R3) and
   `MISO` / `MOSI` / `SCLK` / `SCT_NSS` (P3 side), plus the 304 bus names on the open odd row (`DATA0` ...,
   q5): all different names, no collision.
10. **For the rename step** (`tools/rename.py`): renamed nets also appear in custom rule conditions
    (`NetName == '...'`): A (`J3_8`, `VIN_LDO`), B (`CAM_FRAME`, 3: `rules/step8.yaml`, `variants/jlcpcb.zones.yaml`),
    C (`SHUTTER_A`, `U0_RXD`), D (8 names), S206_full (`+2V8`), S206_half (`+2V8`, `U3_VCC`, `U3_CS_N`,
    `CAM_DATA1`), S304_half (`U3_VCC`, `U3_CS_N`). Exact tokens with `+` / `-`: `+2V8` must not touch `+2V8_CAM` (a
    second run), `VIN` not `VIN_LDO` / `VIN_A`, `CAM_DATA1` not `CAM_DATA10`-like tokens, `FLAG-` is new on B / C.
