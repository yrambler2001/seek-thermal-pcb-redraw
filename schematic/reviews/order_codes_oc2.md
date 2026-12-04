# Order codes for the capacitors without an mpn (agent oc2, 2026-12-04)

The user's request (2026-12-04): "I would like to have order codes on the schematic for all parts". Scope: every
capacitor without an mpn on the nine boards (the `C` lines of `work/schematic/sc1b/uncoded.txt`): 129 refs, 128 of
them coded on 9 catalogue lines, 1 left without a code (C C18, DNP).

Written: `schematic/rename/catalogue_oc2.yaml` (9 lines: value / rating / package / mpn / manufacturer / datasheet /
description / status / evidence / chosen / refs). Made and checked by `work/schematic/oc2/make_catalogue.py`: every
capacitor without an mpn is in exactly one line's refs or in the not-coded list; every value matches the parts file;
every description that already carries a rating (the user's lists for A, C, D) equals its line's description. Pads'
nets listed by `work/schematic/oc2/caps.py`. No decision file changed.

Method: the ratings come from the user's lists (`parts A.txt`, `parts C.txt`, `parts D.txt`: the original BOM's
"CAP CER 0.1UF 16V 10% X7R" style); the two codes the user already chose (A's C2, C14) are reused as they are, without
a status re-check (the user's instruction); one search per line that had no code. Evidence per code: Digi-Key's
product page (status, thickness) and the maker's spec-sheet URL (Murata's `pim.murata.com` sheets checked by an HTTP
header request only: 200 application/pdf). No sign-ins. Note: one fetch of Yageo's spec sheet returned a PDF, which
the fetch tool cached in this session's tool-results folder (not in the project).

## 1. The catalogue

| Line | Code | Maker | Refs | Why |
|---|---|---|---|---|
| C100n | `GRM155R71C104KA88D` | Murata | 46 | 100 nF 16 V X7R 10% from the lists (A, C, D); B and the sensor boards' 100 nF (C11 / C13) the same part; Active (Digi-Key), 0.55 mm max |
| C10n | `GRM155R71C103KA01D` | Murata | 4 | 10 nF 16 V X7R 10% from the lists (C9 on VDD); B C9 the same place; Active, 0.55 mm max |
| C18p | `GRM1555C1H180JA01D` | Murata | 8 | 18 pF 50 V C0G 5% from the lists (crystal loads C20 / C21); Active, 0.55 mm max |
| C22p | `GRM1555C1H220JA01D` | Murata | 4 | 22 pF 50 V C0G 5% from the lists (C23, buck feed-forward); Active, 0.55 mm max |
| C1n | `CC0402JRNPO8BN102` | Yageo | 24 | 1 nF 25 V C0G 5% from the lists. Murata's own 25 V part (GRM1555C1E102JA01D) and TDK's (C1005C0G1E102J050BA) are "Not For New Designs", Samsung's CL05C102JA5NNNC is obsolete: Yageo keeps the exact 25 V rating; Active, 51k in stock, 0.55 mm max. B's C10 / C15-C17 and the sensor boards' 1 nF (the same role on the CAM_VCC rails) on the same line. See Q3 |
| C1u | `GRM155R61C105KA12D` | Murata | 1 (B C28) | the user's common 1 uF (A C14), reused; C28 sits on CAM_VBIAS (<= 2.8 V) |
| C2u2 | `GRM155R61A225KE95D` | Murata | 31 | the user's common 2.2 uF (A C2), reused on every 2.2 uF: B C3-C5, C C3-C5, and all 22 on the sensor boards. See Q2 |
| C4u7 | `GRM155R60J475ME47D` | Murata | 9 | 4.7 uF 6.3 V X5R 20% from the lists (A / C / D C1, C6, D C13); B C1 / C6 the same places; Active, 5,470 in stock, 0.5 mm nominal / 0.60 mm max. See Q1 |
| C22u | `GRM155R60J226ME11D` | Murata | 1 (C C7) | 22 uF in 0402 (list C "22u"): 6.3 V X5R 20%, **0.5 mm nominal, 0.60 mm max** (Digi-Key), so it fits the 1.0 x 0.5 x 0.5 mm model C's land uses. Active, out of stock now (9,900 due 28-Dec-2026). The other Murata 0402 22 uF, GRM158R60J226ME01D, is 0.80 mm max: not taken |

Codes the boards already hold for these values (not changed, not in my refs): A C2, B C7, C C2, D C2 =
GRM155R61A225KE95D; A, B, C, D C14 = GRM155R61C105KA12D.

## 2. Rating choices per rail

Rule: at least the next standard rating above ~1.6 x the rail; X5R / X7R for decoupling, C0G for pF values and 1 nF.

| Rail (voltage) | Capacitors | Rating given | Meets the rule |
|---|---|---|---|
| VIN (VBUS after L1, ~5 V) | A, B, C, D C1 4.7 uF | 6.3 V X5R (the original's list) | **no** (8 V needed): Q1 |
| VIN_A (LDO input, ~5 V) | sensor boards C3 2.2 uF (S206_full, S206_half, S304_full, S304_half); A-D C14 1 uF (already coded) | 10 V X5R; 16 V | yes (>= 10 V) |
| +2V8 (LP5907 output, 2.8 V) | C C7 22 uF; A-D C22, D C5 100 nF | 6.3 V X5R; 16 V X7R | yes (4.5 V -> 6.3 V) |
| +2V8_CAM, CAM_VCC2 / 14 / 16 / 19 / 21, FLASH_VCC (2.8 V) | 2.2 uF (B, C, sensor boards); 1 nF; 100 nF | 10 V X5R; 25 V C0G; 16 V X7R | yes |
| CAM_VBIAS (<= 2.8 V) | B C28 1 uF | 16 V X5R | yes |
| VDD (buck output, 2.28 V) | C6 4.7 uF, C8 / C24-C27 100 nF, C9 10 nF, C10 1 nF | 6.3 V; 16 V; 16 V; 25 V | yes |
| VDDA, USB0_VDDA3V3 (<= 2.8 V) | C12, C13 100 nF; D C13 4.7 uF | 16 V; 6.3 V | yes |
| signals: XTAL1 / XTAL2, BUCK_FB, RESET_N, FLAG+ / FLAG- | C20 / C21 18 pF, C23 22 pF, C19 / C3 / C11 100 nF | 50 V C0G; 50 V C0G; 16 V X7R | yes |

Correction to the brief: C's C7 (22 uF) sits on **+2V8** (C7.1 on U1.1, the LP5907 output; `C/README.md`), not on
the buck output. 6.3 V is enough there.

## 3. Left without a code

| Ref | Why |
|---|---|
| C C18 | not fitted (DNP), value unknown (the user's list: "N/A") |

## 4. Questions for the user (nothing waits on them)

**Q1. C1 on VIN (A, B, C, D) at 6.3 V.** Your lists give 4.7 uF 6.3 V X5R for C1 on VIN, the USB 5 V after the bead.
That is below the 1.6 x rule (8 V), and a 6.3 V X5R 0402 keeps only a small part of its capacitance at 5 V. Coded as
your list says (B C1 the same, as the same part in the same place).
- a. Keep 6.3 V `GRM155R60J475ME47D` (the original's rating).
- b. All four C1 at 10 V: `GRM155R61A475MEAAD` (4.7 uF 10 V X5R 20% 0402, Active at Digi-Key; 0.65 mm max, a little
  taller than the 0.5 mm model). C6 / D C13 keep 6.3 V.
- Recommendation: a for a faithful BOM; b if you build new boards.

**Q2. The common 2.2 uF `GRM155R61A225KE95D` may be discontinued.** Before your no-re-check instruction I saw
Digi-Key's page say "This product is no longer available at DigiKey"
(https://www.digikey.com/en/products/detail/murata-electronics/GRM155R61A225KE95D/5027536), Murata's spec-sheet link
for it answers 403, and Digi-Key lists its 20% twin GRM155R61A225ME95D as obsolete. Murata's current part with the
same ratings, `GRM155R61A225KE01D` (2.2 uF 10 V X5R 10% 0402, 0.55 mm max, Active at Digi-Key,
https://www.digikey.com/en/products/detail/murata-electronics/GRM155R61A225KE01D/10695166; spec sheet
https://pim.murata.com/asset/pim4/ceramicCapacitorSMD/GRM155R61A225KE01-01A-EN_PDF_CERAMICCAPACITORSMD), is listed for
reference only and not checked further.
- a. Keep KE95D on all 35 places (31 here, plus A C2, B C7, C C2, D C2).
- b. Move all 35 to KE01D (one code family-wide, as now).
- Recommendation: b if the BOM will be ordered; a otherwise.

**Q3. 1 nF: Yageo for the exact 25 V, or Murata at 50 V?** Murata's 25 V C0G 0402 is not for new designs; the
upgrade Digi-Key lists is `GRM1555C1H102JA01D` (1 nF 50 V C0G 5%, Murata).
- a. Keep Yageo `CC0402JRNPO8BN102` (25 V, exactly as your lists say).
- b. Murata `GRM1555C1H102JA01D`: Murata-only capacitors, but the 24 descriptions read 50 V, not your lists' 25 V.
- Recommendation: a.
