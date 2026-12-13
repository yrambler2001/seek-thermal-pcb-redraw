# Board D step 7b, top side: drafter d7t's report (2026-11-25; saved by the orchestrator)

All five files written; private build clean (no PROBLEM line, `readback check: 0 differences`); every drawn text
matches its measured printed ink box within 0.15 mil (two passes correcting w and `at` from the build's readback).

Method note: all ink measured on the blue channel (`--ch b --thr 190`), not grey: the print has bright rims and pale
stroke centres, and the grey channel only picks up the rims.

## Files and entry counts

- `labels/top.yaml`: 26 entries; 25 designators placed. **J1 hidden**: no designator on 1Top, F.Notes or pcb4.
  - Rotated designators, directions read on the pcb4 front photo: C26, C27 and C13 rot 270 (read top to bottom); C4,
    C1, C22, C9 and C10 rot 90 (read bottom to top); all others rot 0.
  - C21 drawn with stroke 4.14 instead of 4.5: its printed "1" is narrow, so w came out at 16.6, and KiCad caps the
    stroke at 25 % of w.
- `graphics/silk_top.yaml`: GST01 "PCB5070", GST02 "REV8", left-aligned, h 29.5, thick 6, w 24.92 / 29.89.
- `graphics/mask_top.yaml`: GMT01-GMT14 (P1's finger openings, below).
- Footprint marks:
  - `BGA100_P0.8.yaml` (U2): body outline, closed rect, w 5, measured 351.7 x 353.4; its measured centre is within 0.3
    of U2 (after the silk correction), so drawn centred. U2's pin-1 dot: ink 12.95, drawn d 12.45.
  - `UQFN10_1.4x1.8_P0.4.yaml` (U7): pin-1 dot, filled circle; the blob is round (fit rms 0.56), ink 20.3, drawn d 19.8.

## Finger openings

Measured with `edges --ch s --thr 130` along each finger and across the field at seven heights.

- **B2-B11:** one rect each, the pad opening's width, y 887.12 to 944.06 (photo tops 886.3-887.0, bottoms
  943.5-943.9). The mask strip over the tongue tip and the webs between fingers stay.
- **S4 and S3:** each opening runs out over the tongue side and the tip, from top 875.07 / 875.31; the photo rows are
  open from the board edge to the web.
- **B12 and B1:** a rect below each pad out to the tip, ~1 mil narrower than the pad opening.
- **B12 / B1 tops: nothing added.** The s-reading of 872.9 above B1 is mask over its GND trace (s 103-117); the real top
  is ~877, inside the pad opening already.

## Doubtful places (photo coordinates)

- **REV8 "R"** (384-408, 636-669): mostly lost round VL058 / VL062; its left edge from the R-to-E spacing on pcb4.
- Worn or clipped designators, placed on their remaining ink: L5 (552-586, 104-137: the L is gone, left edge from the
  L-to-5 spacing on pcb4); U3 (284-323, 609-639: worn, stained); R2 (466-513, 447-476: the 2 mostly lost round VL027);
  C27 (y 236-293: the 7 lost in VU056's opening, end taken from C26's length); C4 (307-336, 469-509: worn); C1
  (100-130, 698-734: the 1's end lost in VL069's opening); FB5's right edge (~143: its 5 cut by VL032's opening); C22,
  C9, C10 (letter tops merge with U2's outline at x ~502; C22's "22" lost round VU055).
- The survey's C26, C27 and C22 boxes were wrong; C27 runs to ~293.
- U2's pin-1 dot is irregular, 11.8 x 14.4.
- B9-B8 web (277-283, 905-941) worn through on the photo: the web kept.
- **Unlisted silk:** a vertical line below C13 at x 248.1, y 575-597 (ink ~6.2 wide), printed on pcb4 too; not in the
  brief, not drawn.
- **Board text height:** the class h 29.5 kept, t 6 from the strokes (6.6-6.9 ink vs ~4.9 on the designators). The
  measured printed height is only 33.0-33.5, not the survey's 35 (the survey's bottoms merged with line 2): the drawn
  text is ~2 mil taller than the print and the two drawn lines nearly touch (0.55 gap). h ~27 with t 6 would match.

## maskcheck, top side (mil^2, blob counts in brackets)

| | WHITE | OPEN+ | SILK+ |
|---|---|---|---|
| before | 49,098 (1,241) | 1,477 (138) | 0 |
| after | 27,743 (1,389) | 1,710 (165) | 4,770 (227) |

Remaining spots per box: font shapes (KiCad's "1" has a base serif, the original's is a plain thick stroke: X1, C21,
FB1; KiCad's B narrower); trace and pour edges under the mask reading white; the board text's extra height; slivers
~2 mil wide at the finger webs' sides. The large WHITE areas round S3 / S4 are gone. Crops: `work/D/views/d7t/`.

## Orchestrator's follow-up (2026-11-25)

Sent back to d7t: board text h 26.5 with t 6 (printed 33.0-33.5 = h + t + ~0.5 spread), w and `at` refitted; the
vertical line below C13 drawn as a silk line (printed on both samples).

## After the follow-up (d7t, 2026-11-25)

- Board text h 26.5, thick 6, w unchanged (KiCad's glyph widths depend on w only): GST01 "PCB5070" at (346.17, 616.35)
  w 24.92, drawn ink x 353.05-518.06 / y 598.80-631.30; GST02 "REV8" at (377.89, 652.40) w 29.89, ink x 385.95-490.16 /
  y 634.85-667.35. Drawn ink height 32.5 per line (printed 33.0-33.5 minus 0.5); line gap 3.55 (was 0.55).
- GST03, the line below C13: `kind: line` on F.SilkS, x 249.76, y 573.90-591.91, w 5.5 (photo centre x 248.06 from six
  cuts at y 577-595, vertical within 0.3; ink 6.0 (5.2-6.4); lower ink end 596.71; upper end on the bottom of C13's
  "3" at 575.7, joined as printed; silk correction applied). Owner undecided: its y span matches U3.1's land (pin 1,
  VBUS, y 573.6-597.2), ~19 left of it (a pin-1 bar for U3?), but on 1Top and pcb4 it hangs from C13's 3 and pcb4 shows
  no other U3 pin-1 mark. Kept in silk_top.yaml.
- maskcheck (box +-3): GST01 WHITE 725 -> 770, SILK+ 881 -> 750; GST02 WHITE 126 -> 130, SILK+ 214 -> 206; GST03 WHITE
  53, OPEN+ 0, SILK+ 0 (the 3's edge and two trace rims). Letter shapes (5, B, 0) and trace reflections remain.

## After review r7t (d7t, 2026-11-25)

- **R2 (W2) confirmed and moved:** re-measured ink box y 447.3-478.3 (was 447.2-476.0), x 466.3-513.0 (the R's stem
  bottom, its leg end and the 2's faint bottom bar agree on ~478.3; the first pass took the R's leg end for VL027's
  ring). New `at` (490.71, 462.24), w 27.36; drawn ink box on target within 0.01. maskcheck box: WHITE 136 -> 125, SILK+
  100 -> 98, OPEN+ 0.
- **Heart opening GMT15:** filled `poly` on F.Mask, 29 points (17 from `edges --ch s` along chosen rows / columns, 12 from
  rays out of (301.8, 17.0) every 10 deg, a point counted where s rises past 95 and stays for 0.8 mil: inside the
  opening s 31-55, the mask round it only 133-144), mask correction (-0.35, +0.35); ~9.4 x 12.8. Left out: three dark
  spots inside and three rays running into the pour-edge reflection at y 9-11. pcb4 shows a shallow notch between the
  lobes, 1Top none: the top edge drawn flat. maskcheck box 292-312 x 6-28: OPEN+ 0, SILK+ 0, WHITE 29 (the pour-edge
  reflection).
