# Full order codes from the internet (agent oc, 2026-12-04)

The user's SC0a answer 10a: part-number fields hold full order codes only, "search order codes in the internet".
Scope: every non-passive part whose type or marking is known but whose full order code is not (`naming_parts.md`
section 6 and its list "For the order-code research"), plus a check of the codes we already hold.

Written: `schematic/rename/order_codes.yaml` (21 lines, one per part: mpn / manufacturer / datasheet / evidence; the
evidence starts with how sure). No decision file or other map changed. Checked: the file loads, every board / ref
exists in `tools/decisions.py`.

Method: the maker's own data first (the local copies in `datasheets/` of the makers' PDFs: TI, Macronix, Infineon,
Hirose, Diodes, onsemi, ST, Winbond; web pages of NXP, onsemi, Nexperia via search), distributors only to confirm that
a code exists. Markings read again on the sensor boards' parts photos where it could decide (crops in
`work/schematic/oc/`, git-ignored: `s304h_flash.png`, `s304h_u4.png`, `s304h_u2_ctx.png`, `s304f_u2_ctx.png`).
No sign-ins, no files saved from the web.

Sureness words: **certain** = the maker's data and our sources leave one code; **likely** = one letter / digit open
(packing reel or site), the most likely given; **open (maker)** = the maker itself is not known.

## 1. Proposed codes (the parts with no full code)

### TI TPS62590 (A, B, C, D: U4): `TPS62590DRVR`, likely (R / T open)
- The user's lists / notes say `TPS62590DRV`: that is TI's package code, not an orderable.
- TI datasheet SLVS897C, package option addendum (https://www.ti.com/lit/ds/symlink/tps62590.pdf): two orderables,
  `TPS62590DRVR` (3000, large tape & reel) and `TPS62590DRVT` (250, small reel), both WSON DRV-6, both marked OAL.
  The marking cannot tell them apart; R is the production reel. (TI's newer `.A` / `.B` orderables are the same part.)

### Hirose DF40 pair: `(51)` on both sides
| Part | Code | Sure | Evidence |
|---|---|---|---|
| A, D: J3 receptacle | `DF40C(2.0)-24DS-0.4V(51)` | likely ((51) / (58) open) | Hirose DF40 catalog (https://www.hirose.com/api/v1/series/DF40/documents/product_series_catalog/content?lang=EN), 2.0 mm stack table: `DF40C(2.0)-24DS-0.4V(##)` = CL0684-4041-2-##; **(51) = 4,000 pcs per reel, (58) = 1,000 pcs per reel** (the same connector). The user named (51) for the pair ("connectors are DF40C-24DS-0.4V(51) DF40C-24DP-0.4V(51)", SENSORS.md); the saved maker drawing is the (51) item CL0684-4041-2-51; both codes exist (Digi-Key 4282851 / 4282852, Hirose's stock page for CL0684-4041-2-51) |
| five sensor boards: P3 plug | `DF40C-24DP-0.4V(51)` (no change) | certain | the user's own words; catalog header table `DF40C-24DP-0.4V(##)` = CL0684-4011-1-##, (51) 5,000 / (58) 1,000 pcs per reel; Hirose's product list CL0684-4011-1-51 = DF40C-24DP-0.4V(51) (`sensors_common/models/INDEX.md`); Digi-Key 1969500, Farnell 2427684 |

The sources never disagree on (51) vs (58): A / D's lists simply give no suffix. Small fix for `naming_parts.md`
section 8: (51) is 5,000 per reel for the plug but 4,000 for the 2.0 mm receptacle.

### TI LP5907 on the sensor boards (U2, marking "CI"): `LP5907SNX-2.8/NOPB`, no change
- TI datasheet SNVS798Q, package option addendum (https://www.ti.com/lit/ds/symlink/lp5907.pdf): part marking **CI =
  LP5907SNX-2.8/NOPB**, X2SON DQN-4, 3000 tape & reel. The only other CI entry is `LP5907SNX2.8NOPBG4`, the same
  device; the neighbours are HI (2.75 V) and CJ (2.85 V), so CI fixes the 2.8 V part.
- S206_full, S206_half, S304_half: marked CI (step 3, fp3b): certain. S304_full: fp3b found it too faint; on the parts
  photo `S304_full_1_Bottom` it reads like S304_half's CI turned 180 degrees (an I and a reversed C with the same
  corner tick), faint: likely.

### Nexperia 74AHC1G32GW (S206_half, S304_half: U4, marking AG): `74AHC1G32GW,125`, certain for the user's type
- Nexperia data sheet 74AHC_AHCT1G32 Rev. 12 (https://assets.nexperia.com/documents/data-sheet/74AHC_AHCT1G32.pdf)
  marking table: 74AHC1G32GW = AG; Nexperia's product table: orderable `74AHC1G32GW,125`, 12NC 935262756125, TSSOP5 /
  SOT353-1, active (nexperia.com refuses automated reads; read through the search engine's copy). LCSC C12489 lists the
  same code. The automotive twin `74AHC1G32GW-Q100,125` is also marked AG (not for a camera board).
- The photo (S304_half, `s304h_u4.png`) shows two letters AG between dashes: Nexperia's two-letter code. TI's SC70
  SN74AHC1G32DCK prints AG plus a site letter (AGS / AG3 / AGG / AGL / AGJ, a third-party copy of TI's addendum), not
  seen here: supports the maker that the user's type number (GW = Nexperia's SOT353 code) implies.

### Macronix MX25L3233F (S304_half, S206_half: U3): `MX25L3233FZBI-08G`, likely (G / Q open)
- Macronix datasheet PM2113 Rev. 1.7 p.76-77 (https://www.macronix.com/Lists/Datasheet/Attachments/8933/MX25L3233F,%203V,%2032Mb,%20v1.7.pdf):
  8-USON 4 x 3 mm = **ZB**; for it only I (-40 to 85 C) and 08 (133 MHz) exist, so `MX25L3233FZBI-08G` or
  `MX25L3233FZBI-08Q`. The last letter is "G/Q: RoHS compliant & halogen-free" + "Manufacturing Location".
- S304_half's chip (parts photo, `s304h_flash.png`) reads MX25 / L3233F / 300A3 / a-8E263: lot / date lines, no
  suffix printed, so the photo cannot decide G / Q. Both codes are active at Digi-Key (7796735, 7796736, tape & reel).
  G given (listed first by the maker).
- S206_half: blank top; the user's G5 answer 6 takes S304_half's part (same body, same copper): the same code.

### Spansion S25FL032P (B U5, marking FL032PIF): `S25FL032P0XNFI011`, likely (last digit open)
- Datasheet 002-00650 Rev. *L p.8-9 (https://www.infineon.com/assets/row/public/documents/10/49/infineon-s25fl032p-32-mbit-3.0-v-flash-memory-datasheet-en.pdf?redirId=DS532):
  S25FL032P + 0X (104 MHz) + N (8-contact USON / WSON) + F (Pb-free) + I (industrial) + model + packing.
  Model **01 = 8-contact USON** (00 = 8-contact WSON 6 x 8); packing 0 tray / 1 tube / 3 13-inch reel.
- Marking "FL032P + (Temp) + F" = FL032PIF: I + F (not H, low-halogen). Our land is the USON 5 x 6 (UNE008, step 8
  m3b): model 01. So `S25FL032P0XNFI01x`; x cannot be known from the board.
- 011 is the USON code most distributors list (Farnell 2340538, RS 124-2630; 010 at Farnell 2767976). The family is
  retired (Infineon: "not recommended for new designs", replacement S25FL064L; the OPN pages are removed).
- Manufacturer written `Spansion` as in nc's file (the marking's maker); today's maker is Infineon (ex-Cypress): the
  merger may prefer `Infineon`.

### PNP transistor (B Q1, the user's note "MMBT3906", SOT-523 land): `MMBT3906T-7-F`, open (maker)
| Maker | Code | Package | Marking | Source |
|---|---|---|---|---|
| Diodes | `MMBT3906T-7-F` (3000, 7") / `-13-F` (10000) | SOT-523 | 3N | DS30271 ordering table (https://www.diodes.com/assets/Datasheets/ds30271.pdf); active at Digi-Key 749970 |
| onsemi | `MMBT3906TT1G` (+ NSV automotive) | SC-75 / SOT-416 (same land class) | 2A | onsemi product page MMBT3906T (active); datasheet mmbt3906tt1-d |
| ex-Fairchild (onsemi) | MMBT3906T | SOT-523F | A06 | `datasheets/MMBT3906T-onsemi`; no longer on onsemi's list |
| MCC | `MMBT3906T-TP` | SOT-523 | 3N | MCC datasheet (search result) |

B's parts were removed before the photos (the B.Cu crop shows bare lands; no photo of the body), so the marking
cannot decide. Diodes' code is given as the most common one with exactly this type name; treat it as a placeholder
for the maker, not a finding.

## 2. Codes we already hold: checked, complete

| Boards: refs | Code | Check |
|---|---|---|
| A-D U2 | `LPC4330FET100,551` | NXP orderable (tray, 260 per tray); the reel version is `LPC4330FET100Y`; ",551" is in the user's notes / lists |
| A-D U1 | `LP5907SNX-2.8/NOPB` | TI addendum (above) |
| A, C, D U5 | `W25Q32JVZPIQ` | Winbond's 12-digit product number (ordering section 10): complete; packing is asked separately (tube standard, "T" reel / "S" tray), distributors write "W25Q32JVZPIQ TR" |
| A-C L3, D U3 | `ECMF02-4CMX8` | ST order code, marking KG, 3000 tape & reel (DS8677 ordering table) |
| D U7 | `FSUSB42UMX` | onsemi ordering table: UQFN10 1.4 x 1.8, device code HE, 5000 tape & reel |
| A-D X1 | `XRCGB24M000F0L00R0` | Murata full code (packing included) |
| A-C J2 | `59453-051110ECHLF` | Amphenol full code |
| D P1 | `CX60-24S-UNIT` | Hirose part number, CL0480-0465-0-00, no packing suffix; P1 is this plug unit (not a pad field). Maker page for the empty datasheet field: https://www.hirose.com/product/p/CL0480-0465-0-00?lang=en |
| B, C U6; D U6 | `MFI337S3959`; `MFI343S00176` | Apple's own part numbers, sold only to MFi licensees: no public ordering page to check; kept as the user's sources |

## 3. Notes for the merge

- Descriptions in nc's files that say "full order code not known" (B U5, S206_half / S304_half U3) need the text
  updated when these codes are merged; B Q1's description says "maker not known" (still true if the user leaves Q1's
  mpn empty).
- The 8 "likely" / "open" codes are proposals: a BOM with them orders a part that fits, the open letter is packing
  or site only (Q1: the maker).

## 4. Truly unknown (no code can be found)

| Boards: refs | Why |
|---|---|
| B U3, S206_full U3, S206_half U5 (18-land die); C U3, S304_full U3, S304_half U5, S304_full_27 U3 (23-land die) | bare wire-bonded dies: no package, no readable marking; only the user's size / pin list |
| S304_full L1-L3, S304_half L1-L3, S304_full_27 U1, U2, L3 | unmarked 0804 chip arrays: chip arrays carry no code |
| S206_half X1, S304_half X1 | 2.5 x 2.0 mm oscillator: lid without a readable marking (S304_half photo), S206_half's under the potting; frequency not measured |
| S206_full J1 | lands only, no connector fitted: any 12-contact 0.5 mm FPC connector with 2 tabs fits |
| A-D J1, B J3-J9, B J6 | pad fields / contact lands, no part |

## 5. Summary

| Board | Ref | Code | Sure |
|---|---|---|---|
| A, B, C, D | U4 | TPS62590DRVR | likely (R / T) |
| A, D | J3 | DF40C(2.0)-24DS-0.4V(51) | likely ((51) / (58)) |
| S206_full, S206_half, S304_full, S304_half, S304_full_27 | P3 | DF40C-24DP-0.4V(51) | certain (no change) |
| S206_full, S206_half, S304_half / S304_full | U2 | LP5907SNX-2.8/NOPB | certain / likely (no change) |
| S206_half, S304_half | U4 | 74AHC1G32GW,125 | certain (the user's type) |
| S304_half, S206_half | U3 | MX25L3233FZBI-08G | likely (G / Q) |
| B | U5 | S25FL032P0XNFI011 | likely (packing digit) |
| B | Q1 | MMBT3906T-7-F | open (maker) |
