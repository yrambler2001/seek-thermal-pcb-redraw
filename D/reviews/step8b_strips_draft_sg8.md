# Board D step 8b: thin GND strips, drafter sg8's report (2026-11-25; saved by the orchestrator)

Done. All four strip pieces drawn as GND tracks of their measured width; private build clean: DRC 32 findings, 0
unconnected, exactly the same set as before my tracks (clearance 24, copper_edge 2, hole_clearance 6; no track_width
finding, no new clearance finding), no PROBLEM line, `readback check: 0 differences`.

**Files written (new entries only):** `D/decisions/tracks/In2.Cu/gnd6.yaml` TGI2009; `tracks/In3.Cu/gnd6.yaml` TGI3005,
TGI3006; `tracks/B.Cu/gnd6.yaml` TGB021; `D/decisions/rules/strips.yaml` (new) RS01-RS03.

All four places are joined necks on the photo (not two separate fill cusps), so all four are drawn. All widths are Otsu
(mid-level each time); design = raw + offset (In2 -0.4, In3 -0.7, B.Cu 0).

## Per strip

1. **In2, right of VL022 -> TGI2009, w 2.1, (627.46, 443) -> (627.46, 454).** Widths `cut In2.Cu 626 Y --angle 0 --len 8`
   at y 443-454 every 1 (every 0.5 at 446-451): raw 4.19 at 443, falling to 2.49 / 2.49 / 2.50 at y 448 / 448.5 / 449,
   back to 4.09 at 454. A waist, not an even strip, so the narrowest: raw 2.49 -> design 2.09 (the review's `--thr 165`:
   2.64 -> 2.24). Copper at the neck 230 vs pour 218 (fully joined). Centre x 627.44-627.47 at the narrowest. Gaps: left
   edge 626.42 design = r 12.82 from VL022 (the rule's 12.735; hole gap 9.93), right edge 628.5 design = 10.0 from the
   board edge. Ends ~3 past the fill tips (~446.1 / ~450.9), inside photo copper.
2. **In3 neck VL006 / VL014 -> TGI3005, w 3.3, (477.4, 370.87) -> (487.3, 370.87).** `cut In3.Cu X 371 --angle 90 --len 8`
   at x 476-490 every 0.5-1 plus `--band 4` at x 480-485: the core x 480-485 reads raw 3.77-4.34, no minimum at the vias'
   axis (bottom edge steady, top edge wanders with grinding marks), so treated as even: mean raw 4.04 -> design 3.34 ->
   w 3.3 (narrowest single 3.77 -> 3.07). Centre y 370.71-371.12, mean 370.87. Gaps: to VL014's pad raw 6.16-6.46 ->
   6.9-7.2 design; VL006's anti-pad r 11.9 design (hole gap 9.0).
3. **In3 neck J3_1 trace / VL031 -> TGI3006, w 3.6, (598.19, 489.18) -> (604.19, 483.18), exactly 45 deg.** `cut In3.Cu
   --angle 45 --len 6` along x+y 1087.3 at x-y 104-126: even over x-y 110-120, raw 4.21-4.48, mean 4.34 -> design 3.64
   (narrowest 4.21 -> 3.51). At least 3.5: no exception needed. Centre x+y 1087.14-1087.57, mean 1087.37. Gaps: to the
   J3_1 trace raw 6.15-6.37 -> 6.85-7.07 design; VL031's anti-pad r 11.85 design.
4. **B.Cu, under R4.2 toward VL037 -> TGB021, w 2.5, (465.0, 512.99) -> (481.5, 508.88), -14.0 deg (off-45 as the photo).**
   `cut B.Cu --angle 75.76 --len 6` every 1 mil x 464-482 (band 2 and 4): even over x 472-478 (2.39-2.64), mean 2.51 ->
   w 2.5 (narrowest 2.38). Centreline fit through 12 centres y = -0.2495x + 628.99 (rms 0.05). Gaps: to R4.2's land 6.2-6.9
   along the cut on the photo (drawn 5.05 from the drawn land corner); to VL037's ring 8.31 perpendicular.

## Rules (`strips.yaml`, loads after in3.yaml)

| Rule | Layer | Condition | min |
|---|---|---|---|
| RS01 | In2.Cu | `A.NetName == 'GND' && A.Width < 2.2mil` | 2.0 |
| RS02 | In3.Cu | `A.NetName == 'GND' && A.Width < 3.4mil` | 3.2 |
| RS03 | B.Cu | `A.NetName == 'GND' && A.Width < 2.6mil` | 2.4 |

A narrow width window round each strip's own width instead of the brief's `< 3.5mil`, so the rule matches fewer tracks.
**Tested** (temporary GND test tracks inside the pours of my own files, two builds, then removed: the files are
byte-identical to the clean versions): without the rules, 10 track_width findings (the 3 sub-3.5 strips + 7 test
tracks). With them: KiCad loads the rules (`A.Width` and the `mil` unit work); the strips are no longer flagged; GND
tracks narrower than each rule's min (In2 1.5, In3 2.5, B.Cu 1.5) are still flagged (by RS01 / RS02 / RS03); GND tracks
between the window top and 3.5 (In2 3.0, In3 3.45, B.Cu 3.0) are flagged by the board minimum. The remaining gap: a GND
track of exactly the strip's width elsewhere on the same layer (tested: In2 2.1) is not flagged; KiCad conditions cannot
test position without a rule area (a new zone, outside my files).

## Checks

- trackcheck In2 22 / In3 18 / B.Cu 72 joined, 0 open, 0 extra joins, loose only the five islands.
- zonecheck in a box round each strip: 0 MISSING / 0 EXTRA in all four boxes (the reviews' MISSING blobs are gone); at
  `--tol 0.5` only three ~5 mil^2 slivers at anti-pad edges and R4.2's land bottom, not at the strips.

## Decisions for the orchestrator

- **The In3 premise was wrong:** the README's "2.3-2.95 design" subtracted the -0.7 offset a second time (the review's
  figures were already design values). Both necks are in In3's thin-class range (raw 3.7-4.9). Alternative: w 3.5 for
  both (as TGI3002, 3.3-3.5 design): RS02 could be dropped, TGI3006 would change by 0.1 only.
- **B.Cu consistency:** existing strips on the same layer (TGB004, TGB009-TGB014) read equally thin (2.2-3.3 by their own
  notes) but are drawn at 3.5; TGB021 is now the only B.Cu strip at its photo width. Drawing it at 3.5 fits too (5.05 ->
  4.55 to R4.2, 8.31 -> 7.81 to VL037, both above 3.94), and RS03 could be dropped.
- **In2 threshold:** w 2.1 (Otsu) vs 2.2 (`--thr 165`).

Crops: `work\D\views\sg8\` (`in2_raw` / `in2_fill`, `in3a_*`, `in3b_*`, `bcu_*` photo vs fill; `f_in2`, `f_in2z`, `f_in2zf`,
`f_in3a`, `f_in3b`, `f_bcu` drawn tracks; `zc_*` zonecheck; `t_*` test-track spots).

## Orchestrator's decisions (2026-11-25)

- **TGI3005 -> w 3.5, RS02 dropped:** its measured 3.34 is within ~0.2 of the thin class (below the photo noise), as
  TGI3002 is drawn; no exception needed for a noise-level difference. TGI3006 stays 3.6 (as measured, no exception).
- **TGI2009 2.1 and TGB021 2.5 kept at their measured widths with RS01 / RS03:** the user chose to draw these strips with a
  documented width exception. They are pour-fill necks (their width is what the original's clearances leave), unlike the
  step-6 GND pieces TGB004 / TGB009-TGB014, which the 6a survey classed as thin traces (track-like, the original's track
  spacing on both sides) and therefore drawn at the thin class 3.5. Not changed; noted for the user.
- In2: Otsu kept (2.1); the 0.1 difference is noise.
