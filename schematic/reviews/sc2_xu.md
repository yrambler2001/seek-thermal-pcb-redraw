# Phase 2: USB sheet of A and B, Overview of A, B and D (drafter xu, 2026-12-04)

Briefs: `SCH2_common.md` (+ `SCH1_common.md`), `SCH2_drafters.md` section xu. Templates owned: `usb_fpc`,
`auth_mfi337`; placed only: `usb_phy` (xd's).

## Files written

| File | What |
|---|---|
| `A/decisions/schematic/sheets/usb.yaml` | A's USB page: `usb_fpc` + `usb_phy` (no MFi on A) |
| `B/decisions/schematic/sheets/usb.yaml` | B's USB page: `usb_fpc` + `usb_phy` + `auth_mfi337` + B's own J6 and taller connector frame |
| `A/decisions/schematic/sheets/root.yaml`, `B/...`, `D/...` | the three Overviews (frames Sheets / Board / Mechanical) |
| `work/schematic/xu/` (git-ignored) | private sch-dirs `A_sch`, `B_sch`, `D_sch`; look-only builds `A_full_sch`, `B_full_sch` (with read-only copies of xm's / xp's current sheets, to see the intersheet references); PDFs / PNGs |

No template changed (`usb_fpc`, `auth_mfi337` fit A and B as they are), so no C re-check was needed; `schematic.yaml` /
`symbols.yaml` not edited.

## 1. USB sheets

| Board | Frame (at, size mil) | Parts | Template placement |
|---|---|---|---|
| A | Connector + ESD [700, 1200] 4600 x 3100 | J2, L3, L4 | `usb_fpc` at [700, 1200], identity refs |
| A | USB PHY [5600, 1200] 5300 x 3100 | U2 unit D, L6, L7, C13, R22 | `usb_phy` at [5600, 1200] (= usb_fpc + [4900, 0]), `turn: [T_R22]` (A's R22 pad 1 = USB0_RREF) |
| B | Connector + ESD [700, 1200] 4600 x 3600 (own frame "USB connector and ESD: J2 / J6 -> USB0 (L3)") | J2, L3, L4 + own J6 | `usb_fpc` at [700, 1200], `omit: [f_conn, n_mp]`; J6 (5-way solder lands) rot 180 at [1000, 3900] below J2 as the template description says: J6.5 joins J2.5's corner above L4, J6.4 the ID drop from below, J6.3 / J6.2 global labels USB_DP_CONN / USB_DM_CONN, J6.1 VBUS; MP note at [900, 4600] |
| B | USB PHY [5600, 1200] | U2 unit D, L6, L7, C13, R22 | `usb_phy` identity (B's R22 numbered as C) |
| B | Authentication [700, 5100] 5400 x 3100 | U6, R10, R11, C18 (100nF fitted) | `auth_mfi337` identity, T_C18 -> C18 kept |

Deltas vs C: A no `auth_mfi337`, R22 turned; B J6 + taller frame (as du2 proved). Every other two-pin part on my
pages is numbered as on C (netlist pad sets equal), so no other `turn:` is needed.

## 2. Overviews (root)

All three as C's: frame Sheets [700, 1200] 10300 x 2100 (the four sheet symbols + one contents line each), frame Board
at [700, 3600], frame Mechanical at [11300, 1200].

| Board | Board frame | Mechanical frame |
|---|---|---|
| A | 3900 high: A = camera main board, sensor board on J3 (DF40C); pairs S206_full / S206_half (split B) or S304_full / S304_half (split C); power tree VBUS, VIN, VDD 2.28 V, VIN_A (+ J3.4 to the sensor board's own LDO), +2V8, VDDA / VSSA, USB0_VDDA3V3 / USB0_VSSA, cable ground; net legend + a J3 line (every J3 pin a global label / power symbol, pairs join by name); parts legend (no code: H1, TP7, J1 pads; J2 / L3 Value = code); U2 unit map | 4500 x 2100 as C: H1 (`MountingHole_Pad`) with a 200 mil stub to GND |
| B | 4100 high (one more rail line than C): complete board with the 18-land die U3, split variant A + S206_full / S206_half; power tree as C plus CAM_VCC2 / 14 / 16 (R2 10R array, TP3 / TP2 / TP1), CAM_VBIAS (R28 22k, Q1 emitter-base diode + C28), cable ground J2.5 / J6.5 -> L4; legends; unit map | 4500 x 6500 (bottom aligned with Board): H1-H13 in rows of 3, FID1-FID6, the six GND lands J3, J4, J5, J7, J8, J9 (`Conn_01x01` rot 90, pin down, 200 mil stub to a GND symbol); notes "H1-H5 plated, no net; H6-H13 not plated", "FID1-FID3 top side, FID4-FID6 bottom side", "J3-J5, J7-J9: GND contact lands, bottom side, no part (J8 tinned)" |
| D | 3900 high: USB-C plug P1 + switch U7, MFi U6, sensor board on J3; pairs S304_full_27 (split C); power tree VBUS (P1 A4 / A9 / B4 / B9, J1.7, FB1, U3, U7 VCC + SEL, USB0_VBUS), VIN (FB1, FB3), VDD (+ unused P6_4 / P6_9), VIN_A (FB3), +2V8 (flash, PHY FB4, U6 + R6 / R7, J3.4 to the sensor board), VDDA / VSSA, USB0 rails (FB4 / FB5), cable ground (P1 GND contacts + R5 -> FB2); legends (no code: J1 pads; P1 / U3 / U6 Value = code); unit map | notes only, 4500 x 1100: no holes / fiducials / slots (vias only); outline 16.2 x 24.3 mm, 0.8 mm, 6 copper layers; P1 CX60-24S on the board's tongue (0.5 mm pitch) |

Every rail line was taken from the board's `nets.yaml`; every note <= 100 characters (Mechanical notes <= 70, the
frame's width).

## 3. Checks

Private builds (`tools/sch.py <B> --work xu_<B> --sch-dir work/schematic/xu/<B>_sch`, my sheets only) and the
decisions builds after copying (`--work xu_<B>_dec`, with xp's Power sheets already in `<B>/decisions/`):

| Board | Tool | Lint | Netlist (pad sets) | Parity on my parts | ERC on my sheets |
|---|---|---|---|---|---|
| A | 0 errors; warnings only "not placed" / empty sheets | 0 | private 12 nets same pads, decisions build 20; **0 split, 0 joined**, 0 pins without pad | no footprint / value / field item; only the 13a names (USB0_DM / DP / ID -> `/USB/...`, USB0_RREF -> `Net-(U2D-USB0_RREF)`, USB_GND_CONN -> `Net-(J2-Pin_5)`) and the known no-net pins (J2.MP, U2.E9 / E10) filtered | decisions build: only U2's units on the empty MCU / Camera sheets |
| B | same | 0 | private 16, decisions 23 same pads; **0 split, 0 joined** | same names (J6.4 / J6.5 join `/USB/USB0_ID` / `Net-(J2-Pin_5)`); U6.3-5 no-net filtered | U2's missing units; U6 RST not driven + CP_RST isolated label (U2.G1 is in unit E: xb's Camera sheet closes it) |
| D | 0 errors (root only) | 0 | nothing of mine on a net | - | 0 |

No ERC item for `erc_accepted.yaml` from my sheets. The power_pin_not_driven items of the private builds (VBUS, GND,
VDD, +2V8) are gone in the decisions builds (xp's flags / U1 OUT).

Looked at at 1x (150 dpi): A / B USB pages read as C's (cable -> ESD -> PHY, MFi below on B); every Reference / Value
/ code clear. Intersheet references seen in the look-only builds: `[3]` after USB_DM_CONN / USB_DP_CONN and the I2C0
labels clear of wires and frames. Overviews: all texts inside their frames, nothing on a frame line.

## 4. Rules bent

- 2.4 (100 mil text clearance), B's J6: the `[3]` of the J6.3 label sits ~70 mil under J6.4's wire, the label column
  at J6's 100 mil pin pitch (as any connector column); readable at 1x.
- 4.2, B's J6.1: VBUS reaches its power symbol by a 1700 mil wire under the J6 label column (the symbol stays clear of
  the labels' `[3]`); inherited from du2's proof, kept.
- 3.2 (ID path 4 bends) and 4.2 (two VBUS symbols in the connector block): inherited from `usb_fpc` (C's, du's report).

## 5. For the orchestrator

- Titles: B's and D's first titles ran past the title block (B on every page, D on the sub-sheets); already shortened
  in `schematic.yaml` meanwhile ("... with on-board sensor", "USB-C camera main board, sensor on J3"): both fit now
  on pages 1 and 5 (checked).
- `usb_phy` (xd's) needs nothing for A / B.

## 6. Questions for the user

1. Overview B, Mechanical (B8-C8): J3-J5, J7-J9 are drawn as single GND lands with no stated purpose (bare gold
   ovals on the bottom side, J8 tinned). If you know what they contact (housing, shield springs), a note can say so.

## 7. Pictures

`work/schematic/xu/A_xu-1.png`, `A_xu-4.png`, `B_xu-1.png`, `B_xu-4.png`, `D_xu-1.png` (decisions builds, 150 dpi);
crops `b_usb_top.png`, `b_usb_auth.png`, `bf_conn.png` (with intersheet references), `b_mech.png`, `d_board.png`,
`d_mech.png`; PDFs `work/schematic/xu/A_xu.pdf`, `B_xu.pdf`, `D_xu.pdf`.

## Fix round (rv6)

Finding rv6-5 (`schematic/reviews/review_rv6.md`): D's Overview said "J3: every pin a global label ...", but J3.14 has
no net on D (no-connect flag, no FPA_EN). Private copies refreshed from `<B>/decisions/schematic/` (all five sheets);
only `root.yaml` edited.

| Board | Line (Board frame) | Change |
|---|---|---|
| D | J3 legend (y 6700) | "J3: every used pin a global label or power symbol with the family name (pairs join J3 / P3 by name)." (100) |
| D | VDD power tree (y 5200) | "... P2_7 / P2_8 straps, unused P6_4 / P6_9" -> "... P2_7 / P2_8 straps, P6_4 / P6_9 tied": the same kind of claim as rv6-6 ("unused" is not shown anywhere; the port-6 ties differ per board) |
| A | J3 legend | the same wording as D (true on A too: all 24 J3 pins have nets), so the line reads the same on both pair boards |
| B | - | checked, no such claim: no J3 connector (J3-J9 are GND lands), no "unused" wording; the "No code" list holds J6 within "J3-J9 lands" |

Checks on the WHOLE boards (`tools/sch.py <B> --work xu_<B> --sch-dir work/schematic/xu/<B>_sch`, then again from
the current `<B>/decisions/schematic/` as `--work xu_<B>_dec` after copying back):

| Board | Tool | ERC | Netlist | Lint |
|---|---|---|---|---|
| A | 0 / 0 | 8, all accepted, 0 left | 67 / 67 same pads, 0 split, 0 joined | 0 |
| B | 0 / 0 | 5, all accepted, 0 left | 53 / 53 same pads, 0 split, 0 joined (the 19 "pads without a pin" = the pinless H1-H13 / FID1-FID6, as on C) | 0 |
| D | 0 / 0 | 10, all accepted, 0 left | 70 / 70 same pads, 0 split, 0 joined | 0 |

Page 1 of A and D looked at at 100 % (`work/schematic/xu/A_rv6-1.png`, `D_rv6-1.png`; crops `A_rv6_board.png`,
`D_rv6_board.png`): both lines inside the Board frame, nothing touched. Copied back: `A/decisions/schematic/sheets/
root.yaml`, `D/decisions/schematic/sheets/root.yaml` (B unchanged).
