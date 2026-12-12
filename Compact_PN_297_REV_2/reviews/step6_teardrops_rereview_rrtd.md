# Board B step 6: teardrop / short-link re-review rrtd (2026-12-01)

Opus; ~178k tokens, 57 tool calls. The re-reviewer's final message, saved by the orchestrator. Frozen build `--work rrtd`;
check images `work/B/views/rrtd/` (th2_ovl, th2_bare, zc_th2_bcu, th2_in3_ovl, zc_th2_in3, c11_vcw013_ovl, r9_th1_ovl,
c19_ovl, zc_vw033_r1, zc_c28_vw007, zc_c19_2, zc_c19_1, zc_r9_th1, r3_ovl, r3_zoom, r32_land_zoom, zc_r34, zc_r32). Design
width = raw + 0.2 (B.Cu) / - 0.2 (F.Cu); widths by `measure.py width --len 10` at Otsu and thr 153 (within 0.1); copper over
laminate by `zonecheck --tol 0.5`.

1. **TH2: ok.** The B.Cu teardrop ends at the bend (507, 381.3), its S flank on the photo's fillet edge; over laminate 1.2
   mil^2 at tol 1 (tol 0.5: an 11.8 mil^2 strip 1.1 thick along the S flank, 1.6 at the tip (501.5, 380.5)); no MISSING.
   The horizontal piece: photo centre 380.96-381.09 vs 381.305, raw 3.9-4.13: thin fits. In3's flare unchanged, fits
   (10.6 mil^2 MISSING 1.5 thick on the upper-left flank; slivers along the streaky In3 track y 304-327 = grinding).
2. **Short links** (narrowest design reading at the waist vs drawn):
   - VW033-R1.1 (F.Cu) **ok**: 6.53-6.79 vs 6.69; centre 432.0-432.2 vs 432.1.
   - **C11.2-VCW013 wrong**: 7.35-7.42 (x 547-548.5) vs 6.69 (0.7 narrow; 7.48 fits); the photo's centre y 131.50-131.59 vs
     the drawn axis 132.42 (0.85 S): N edge ~1.2 short, S edge ~0.5 over laminate (3.4 mil^2 MISSING, 6.6 over laminate).
     Suggested: 7.48 at y ~131.55 across the link, stubs to the land / via centres.
   - C28.1-VW007 **ok, borderline**: 6.97-7.25 vs 6.69 (0.3-0.5 narrow); axis 0.46-0.66 S of the photo's (152.3 -> 152.1);
     5.2 / 1.9 mil^2.
   - **C19.2-VCE035 wrong class**: 7.34-7.45 vs 6.5 (0.9 narrow): mid 7.48 by the narrowest-reading rule (the teardrops
     fill the outline: no MISSING; over laminate only at the land corners).
   - C19.1-VCE034 **ok**: 6.88-6.93 (the rest 7.2-7.4) vs 6.5 (6.69 would fit better; clean outline).
   - **R9.1-TH1.1 wrong**: 6.56-6.74 (y 82-83.5) vs 7.48 (~0.8 wide; 6.69 fits); centre fine (496.3-496.4); ~1-thick
     slivers over laminate both edges (6.4 + 4.6 mil^2); 14.8 mil^2 MISSING (4.3 thick) = the photo's fillet on the E side
     toward TH1 at (502, 76) that TH1's teardrop does not cover.
   - The pattern looks like swapped widths: R9.1-TH1.1 reads like 6.69, C11.2 / C19.2 like 7.48.
3. **R3 links**: axes ok (R3.4 within 0.2, 7 cuts; R3.2's horizontal photo 331.35-331.80 vs 331.55, diagonal within
   0.06-0.37); gaps to VCE023's ring (radial every 5 deg) ok: R3.4 side min 6.39 drawn vs 6.48 photo (at VCE021's ring /
   flare), at the link 6.86 / 7.21 vs 6.77 / 6.78; VCE021's teardrop S flank 0.6 over laminate at (930.7, 300.3); R3.2 side
   min 7.87 vs 8.05 (at the N edge by the bend (936, 328.1) 7.87 vs 8.42). **R3.4 width ok, borderline** (waist 6.87-7.15,
   mean 7.0 vs 7.48: +0.47; 7 mil^2). **R3.2 just over the limit** (diagonal 7.52-7.78: fits; horizontal waist 6.65-7.16,
   mean 6.92: +0.56; its run to (947.1, 331.55) puts the S edge 335.29 ~0.55 below the photo land's bottom 334.75 over x
   942-950; 12.6 mil^2). By the narrowest-reading rule both R3 links read like 6.69.

Nothing nearby broke: trackcheck B.Cu 0 extra joins / 0 loose (8 open + 2 not drawn = B.Cu pour groups); F.Cu 42 joined.

**Orchestrator (2026-12-01):** the three wrong ones to the fixer `ftdb` (pass 3: C11.2-VCW013 7.48 on the photo's axis y
~131.55; C19.2-VCE035 7.48; R9.1-TH1.1 6.69, by DRAFTING's narrowest-reading rule); accepted as they are (0.3-0.56, a few
mil^2: zoom-level, no over-polishing): C28.1-VW007, C19.1-VCE034, the R3 links (R3.2's +0.56 waist), TH1's E fillet (the
W4 kind). No further re-review (three width / axis edits with the re-reviewer's own values).
