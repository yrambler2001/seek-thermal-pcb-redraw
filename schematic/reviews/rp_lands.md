# RP land check: new bead-array order codes vs the drawn lands (2026-12-07)

Scope: SCHEMATIC.md "After the stage: bead-array order codes and replacement parts (RP, 2026-12-07)". The order codes
are the user's (not re-searched, not questioned). The lands stay as drawn; this page only checks that each new part
fits them. Board units are mil (tools/fa.py `MM_PER`, each board's frame.yaml): 1 mil = 0.0254 mm, 0.5 mm = 19.685 mil.
Nothing was saved into the project except this page.

**Result: every footprint x part pair fits.** No terminal hangs off a land in any tolerance corner. Every drawn land
type lies inside Taiyo Yuden's recommended BK2010 land range, and within 0.12 mm per land end of TDK's and Murata's
single-value lands.

## 1. Parts: sources and key dimensions

### Taiyo Yuden BK20104W121-T, BK20104S121-T, BK20104M241-T (BK Array series, as the present BK20104M121-T)

- Spec sheets, read 2026-12-07 (each dated 2026.12.07): `https://ds.yuden.co.jp/TYCOMPAS/ut/specSheet?pn=<code>`. All
  three give the same values as the project's BK20104M121-T sheet (datasheets/BK20104):
  L 2.0 ±0.15, W 1.0 ±0.15, **T 0.45 ±0.05**, E1 (terminal width along L) 0.25 +0.15/-0.1, E2 (terminal wrap from the
  long edge) 0.25 ±0.15, P 0.5 ±0.1 mm. The ratings differ only by grade: W121 120 R / 0.4 R DCR, S121 120 R / 0.3 R,
  M241 240 R / 0.45 R, all 0.1 A.
- Recommended land: the TY-COMPAS "Dimensions (Outline, Land Patterns)" file
  (`https://ds.yuden.co.jp/TYCOMPAS/ut/download?pn=<code>&fileType=ED`, a JPEG). It is **byte-identical for all four
  codes** (M121, W121, S121, M241; the same md5) and covers the 4W / 4S / 4M / 4L grades. So one check covers all four. The
  same table is in TY's catalog precautions (i_mlci_prec_e-E08R01, "Recommended land dimension for Array type"):
  a (land length across) 0.5-0.6, b (gap between the two land rows) 0.5-0.6, c (land width along the row) 0.2-0.3,
  d (pitch) 0.5 mm. That gives an outer span 2a + b = 1.5-1.8 mm. In mil: a 19.7-23.6, b 19.7-23.6, c 7.9-11.8,
  span 59.1-70.9.
- **Link check:** the `specSheet?pn=` link returns the PDF only when the request carries a Referer from ds.yuden.co.jp,
  that is, when it is clicked on a TY-COMPAS page. Opened directly, it is **HTTP 404**. That covers a link pasted into a
  browser (tested in a fresh browser tab), clicked from KiCad's datasheet field, or fetched by a tool. This also applies
  to the existing BK20104M121-T fields on A / C / D / the sensor boards. The product page
  `https://ds.yuden.co.jp/TYCOMPAS/ut/detail?pn=<code>` opens directly for all four codes (HTTP 200, the part's own data).
  It links the spec sheet and the land drawing.

### TDK MZA2010Y241C (S304_full_27 main part)

- Datasheet: TDK "Chip Beads (SMD Array) For General Signal Line, MZA Series MZA2010 Type", catalog code
  `009-01 / 20090910 / e9421_mza2010`, hosted by DigiKey:
  https://mm.digikey.com/Volume0/opasdata/d220001/medias/docus/603/MZA2010.pdf (opens directly, PDF). The RS copy is
  the older 005-01 / 20050906 edition. TDK's own site no longer has the series. A product.tdk.com part search for
  "MZA2010" finds 0 products, and the info-page URL for MZA2010Y241C(T000) is a 404, so there is no TDK-hosted link.
- Body: L 2.0 ±0.15, W 1.0 ±0.15, **T 0.5 ±0.1**, pitch 0.5 ±0.1, terminal width 0.25 +0.15/-0.1, terminal wrap
  0.2 ±0.15 mm (no polarity). Rating row: MZA2010Y241C 240 R ±25 % @ 100 MHz, 0.6 R max, 100 mA.
- Recommended PC board pattern: lands **0.25 x 0.6** mm, row gap 0.6, outer span 1.8, pitch 0.5 (mil: 9.84 x 23.62,
  gap 23.62, span 70.87).

### Murata BLA2ABD121SN4D, BLA2AAG121SN4D, BLA2ABD221SN4D (replacement parts, BLA2A series)

- Reference specification **JENF243A-0016U-01** ("Chip Ferrite Bead Array BLA2A□□□□□SN4□"). Its rating table lists all
  three codes: BLA2AAG121SN4D 120 R / 100 mA / 0.5 R, BLA2ABD121SN4D 120 R / 200 mA / 0.35 R, BLA2ABD221SN4D 220 R /
  200 mA / 0.40 R. Murata's product pages give 100 mA / 0.4 R for BD221.
  Spec PDF (opens directly): https://pim.murata.com/asset/pim4/ferriteBeadInductortypefilter/ENFA0016_PDF_FERRITEBEADINDUCTORTYPEFILTER
  Product pages (all three open, data matches): https://pim.murata.com/en-us/pim/details/?partNum=BLA2ABD121SN4%23,
  ...?partNum=BLA2AAG121SN4%23, ...?partNum=BLA2ABD221SN4%23. The old
  `www.murata.com/en-us/products/productdetail?partno=...%23` URLs 301-redirect there. The trailing D is the packaging
  code: 180 mm paper tape.
- Body (spec p.2 and product pages): L 2.0 ±0.2, W 1.0 ±0.2, **T 0.5 ±0.1**, pitch 0.5 ±0.1, half-round terminals
  0.25 ±0.15 wide, wrap 0.2 ±0.15 mm, no polarity.
- Standard land dimensions (reflow, spec 12.1): lands **0.25 wide**, row gap 0.5, outer span 1.5, so the land length is
  **0.5**; pitch 0.5 mm (mil: 9.84 x 19.69, gap 19.69, span 59.06).

Lifecycle, as the sources show it (for information only; no change suggested): TY-COMPAS lists W121 / S121 / M241
(and M121) as "Phaseout". Murata's pages mark the three BLA2A codes "NRND". MZA2010 is no longer on TDK's site.

## 2. Drawn land types

Mapping from `grep -rn ARRAY0804 */decisions/parts*`. The sensor boards take the shared types from
sensors_common/footprints (board.yaml `footprint_dirs`); no board-local file overrides them.

| Land type (file) | Refs | Land (across x along) | Row gap | Outer span | Row pitch |
|---|---|---|---|---|---|
| ARRAY0804_8P (A/decisions/footprints) | A L2, L5 | 0.508 x 0.229 mm (20.0 x 9.0) | 0.592 (23.31) | 1.608 (63.31) | 0.5 mm exact |
| ARRAY0804_8P (D/decisions/footprints) | D L2, L5 | 0.554 x 0.265 (21.8 x 10.45) | 0.555 (21.84) | 1.662 (65.44) | 19.68 mil |
| ARRAY0804_8P_R20_19_20 (C) | C L5 | 0.559 x 0.236 (22.0 x 9.3) | 0.559 (22.0) | 1.676 (66.0) | 20/19/20 mil, at most 0.009 mm off the 0.5 grid |
| ARRAY0804_8P_R19_20_20 (C) | C L2 | 0.559 x 0.236 (22.0 x 9.3) | 0.584 (23.0) | 1.702 (67.0) | 19/20/20 mil, at most 0.017 mm off |
| ARRAY0804_8P_L23 (sensors_common) | S304_full L1-L3, S304_half L1-L3 | 0.584 x 0.235 (23.0 x 9.25) | 0.575 (22.65) | 1.744 (68.65) | 0.5 mm exact |
| ARRAY0804_8P_D (sensors_common) | S304_full_27 U1, U2 (-> L1, L2), L3 (R2 also uses it: a resistor array, out of scope) | 0.547 x 0.254 (21.55 x 10.0) | 0.555 (21.85) | 1.650 (64.95) | 19.68 mil |

Clearance between adjacent lands along a row is 0.234-0.271 mm on all types. The three makers' own lands give 0.25-0.30.

## 3. Comparison

Deltas are drawn minus recommended: land length / row gap / land width / outer span, in mm (mil). "in" means inside
TY's range. "Terminal on land" uses the nominal body: TY's terminal underside runs 0.25-0.50 mm from the centre line,
TDK's and Murata's 0.30-0.50. "Toe" is how far the land's outer end lies beyond the body's long edge (fillet room),
given as nominal (range over the W tolerance).

Tolerance corners (W and E2 at their limits, all types): the terminal's outer end face always lies over the land.
The toe is at least 0.20 mm (worst: Murata W 1.2 on A's land, 0.204). The terminal's underside wrap overlaps the land
by at least the whole wrap when E2 is at its minimum (0.10 TY, 0.05 TDK / Murata). Whatever part of a terminal is not
over a land lies inward, under the body: this happens only in the narrow-body / deep-wrap corner, as it does on the
makers' own lands. No terminal hangs off an outer land end.

| Land type | Part (refs) | Length | Row gap | Width | Span | Terminal on land / toe | Verdict |
|---|---|---|---|---|---|---|---|
| A ARRAY0804_8P | BK20104M121-T (A L2, L5, kept) | in | in | in | in | 0.204 of 0.25 / 0.304 (0.229-0.379) | fits |
| A ARRAY0804_8P | BLA2ABD121SN4D (A repl.) | +0.008 (+0.31) | +0.092 (+3.62) | -0.021 (-0.84) | +0.108 (+4.25) | 0.20 of 0.20 / 0.304 (0.204-0.404) | fits |
| C _R20_19_20 | BK20104W121-T (C L5) | in | in | in | in | 0.221 of 0.25 / 0.338 (0.263-0.413) | fits |
| C _R20_19_20 | BLA2AAG121SN4D (C L5 repl.) | +0.059 (+2.31) | +0.059 (+2.31) | -0.014 (-0.54) | +0.176 (+6.94) | 0.20 of 0.20 / 0.338 (0.238-0.438) | fits |
| C _R19_20_20 | BK20104W121-T (C L2) | in | in | in | in | 0.208 of 0.25 / 0.351 (0.276-0.426) | fits |
| C _R19_20_20 | BLA2AAG121SN4D (C L2 repl.) | +0.059 (+2.31) | +0.084 (+3.31) | -0.014 (-0.54) | +0.202 (+7.94) | 0.20 of 0.20 / 0.351 (0.251-0.451) | fits |
| D ARRAY0804_8P | BK20104M241-T (D L2, L5) | in | in | in | in | 0.223 of 0.25 / 0.331 (0.256-0.406) | fits |
| D ARRAY0804_8P | BLA2ABD221SN4D (D repl.) | +0.054 (+2.11) | +0.055 (+2.15) | +0.015 (+0.61) | +0.162 (+6.38) | 0.20 of 0.20 / 0.331 (0.231-0.431) | fits |
| ARRAY0804_8P_L23 | BK20104S121-T (S304_full / S304_half L1-L3) | in | in | in | in | 0.212 of 0.25 / 0.372 (0.297-0.447) | fits |
| ARRAY0804_8P_L23 | BLA2AAG121SN4D (S304_full / half repl.) | +0.084 (+3.31) | +0.075 (+2.96) | -0.015 (-0.59) | +0.244 (+9.59) | 0.20 of 0.20 / 0.372 (0.272-0.472) | fits |
| ARRAY0804_8P_D | MZA2010Y241C (S304_full_27 L1, L2, L3) | -0.053 (-2.07) | -0.045 (-1.77) | +0.004 (+0.16) | -0.150 (-5.92) | 0.20 of 0.20 / 0.325 (0.250-0.400) | fits |
| ARRAY0804_8P_D | BLA2ABD221SN4D (S304_full_27 repl.) | +0.047 (+1.86) | +0.055 (+2.16) | +0.004 (+0.16) | +0.150 (+5.89) | 0.20 of 0.20 / 0.325 (0.225-0.425) | fits |

Notes on the size of the deviations:

- **TDK on ARRAY0804_8P_D.** TDK's land extends mostly outside the body (0.30-0.90 mm from the centre line). The drawn land
  ends 0.075 mm short of it at the outer end and starts 0.023 mm closer to the centre at the inner end. The nominal toe
  is 0.325 mm against TDK's 0.40. The whole terminal underside sits on the land.
- **Murata on all types.** Murata's land is the smallest of the three (0.5 long, 1.5 span). The drawn lands start
  0.027-0.046 mm further from the centre line and end 0.054-0.122 mm further out. This gives more toe-fillet room, not
  less, and the whole nominal terminal underside sits on the land. The largest case is L23 at +0.084 mm land length
  (0.584 vs 0.5). Murata's only land caution is excessive heat from large land pads; that is not an issue at this size.
- **Pitch.** All types are on 0.5 mm. C's whole-mil rows are at most 0.017 mm off, against the parts' own P ±0.1.
- Full matrix: every land type also fits the parts not ordered for it (TDK on A / C / D / L23: span -0.056..-0.192 mm,
  toe ≥ 0.229; TY on every type: inside the range). So the result does not depend on which board a code goes to.

## 4. Datasheet links for the `datasheet` fields

Main parts:

| MPN | Recommended field value | Note |
|---|---|---|
| BK20104W121-T | https://ds.yuden.co.jp/TYCOMPAS/ut/detail?pn=BK20104W121-T | opens directly; links Spec Sheet + land drawing |
| BK20104S121-T | https://ds.yuden.co.jp/TYCOMPAS/ut/detail?pn=BK20104S121-T | same |
| BK20104M241-T | https://ds.yuden.co.jp/TYCOMPAS/ut/detail?pn=BK20104M241-T | same |
| MZA2010Y241C | https://mm.digikey.com/Volume0/opasdata/d220001/medias/docus/603/MZA2010.pdf | TDK datasheet 009-01 / 20090910; there is no TDK-hosted page left |

If the project's present pattern is kept instead (`https://ds.yuden.co.jp/TYCOMPAS/ut/specSheet?pn=<code>`, the same
as the existing BK20104M121-T fields), note that it opens only via a TY-COMPAS page (Referer) and is a 404 when clicked
in KiCad. Whether to switch the four existing BK20104M121-T fields to `detail?pn=BK20104M121-T` is the user's call.

Replacement parts, if a link is wanted in their fields or notes: the spec JENF243A-0016U-01
https://pim.murata.com/asset/pim4/ferriteBeadInductortypefilter/ENFA0016_PDF_FERRITEBEADINDUCTORTYPEFILTER (one PDF
for all three codes), or the product pages `https://pim.murata.com/en-us/pim/details/?partNum=<code without the final D>%23`.

## 5. 3D model note lines

The model is the same everywhere: models/TaiyoYuden_BK20104M121-T.step (sensors_common/models for the sensor boards).
It is 2.00 x 1.00 x 0.45 mm overall (ferrite body 2.00 x 0.97 x 0.42, eight 0.25 x 0.25 x 0.45 electrodes), pitch 0.5.

- **BK20104W121-T / BK20104S121-T / BK20104M241-T** (C L2 L5, S304_full / S304_half L1-L3, D L2 L5): "Exact for the
  series: BK20104W121-T / S121-T / M241-T share BK20104M121-T's drawing (TY-COMPAS Dimensions file identical for all
  four codes; 2.0 ±0.15 x 1.0 ±0.15 x 0.45 ±0.05 mm, P 0.5): the grade letter changes only the impedance curve."
- **TDK MZA2010Y241C** (S304_full_27 L1, L2, L3): "Same-size stand-in: the Taiyo Yuden BK20104M121-T model (2.00 x
  1.00 x 0.45 mm, P 0.5) for TDK MZA2010Y241C (TDK MZA2010 datasheet 009-01 / 20090910: 2.0 ±0.15 x 1.0 ±0.15 x
  0.5 ±0.1 mm, P 0.5, terminals 0.25 wide, wrap 0.2): the TDK body is 0.05 mm thicker (0.5 vs 0.45 nominal); length,
  width and pitch the same."
- **Murata BLA2A replacement** (all six boards, in the replacement note): "Replacement Murata BLA2A (JENF243A-0016U-01:
  2.0 ±0.2 x 1.0 ±0.2 x 0.5 ±0.1 mm, P 0.5, half-round terminals 0.25 wide, wrap 0.2): 0.05 mm thicker than the
  BK20104M121-T model (0.5 vs 0.45 nominal); length, width and pitch the same."
