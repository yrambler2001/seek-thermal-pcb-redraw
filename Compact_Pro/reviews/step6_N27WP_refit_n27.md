# Board C: N27WP refit, drafter n27 (2026-11-29, the user's request: "it is not matching right now")

Opus; ~207k tokens, 70 tool calls. The drafter's final report (saved by the orchestrator):

**Approach: traced copper polygons** (no font fits). All 158 font faces in the system font folder were tried, each
letter with its own free width / height / position, scored by the area missing / extra against the photo's copper: the
best whole fonts (Malgun Gothic Semilight, Segoe UI Semilight, Calibri Light) left ~70-77 mil^2 real (> 1 mil) error;
even the best font per letter left > 1-mil areas on N, 2, W and P. The original's letters are not a regular font: the
W's left stroke is a hairline (0.6-1.0 raw) while the others are 1.5-2.3; the N's two stems differ; the P / N / 7 end in
tapered tips above the baseline; the W's middle peak is flat-topped. The old KiCad stroke texts scored 345 mil^2
(mostly the W 242 and the 7 64). No tool change (no font field added).

**`C/decisions/graphics/copper.yaml`**: the five single-letter texts replaced by six filled F.Cu polygons, no net:
GF01 N, GF02 2, GF03 7, GF04 W, GF05 / GF06 the P's upper / lower halves (split along y 53.64 for the bowl's hole,
overlapping so the copper is one piece). Every point a measured photo edge moved 0.1 outward (F.Cu +0.2): perpendicular
cuts every 0.25 mil along stroke centrelines (read from horizontal cuts), plus cuts past each tip and rays at corners and
joins (the same numbers as `measure.py cut` at two checked points); points within 0.08 of the measurements. Header and
notes give the reasoning, centrelines, raw stroke widths and extents.

**Checks** (private build `n27`): no PROBLEM line, readback 0 differences; DRC 63 before and after, none near the word;
zonecheck box 318 40 450 78: before 7 MISSING (148 mil^2) + 6 EXTRA (178 mil^2), after 0 / 0 (also at tol 0.5, 0.1-mil
grid). The pocket in `zones/fcu_west.yaml` needs no change (letters 6.6-7.2 inside its edge).

**Doubtful**: the W's left hairline is drawn ~0.8-1.2 wide as on the photo: far thinner than any trace; faithful, but a
fab may not reproduce it (step 8 / 9). The P's seam at y 53.6 shows as a thin line on outline-only crops (not a gap).

Crops `work\C\views\n27\` (word_none / word_before / word_after / word_after_outline, per-letter L_*, font overlays
font_*.png, zc_before / zc_after); helpers in `work\C\views\n27\helpers\`.

## Orchestrator's routing (2026-11-29)

Adopted (the word now sits on the photo: `word_after.png`). The user's step-6 choice "copper text" becomes traced copper
shapes, since no font reproduces the original's letters (told to the user). The W's hairline goes to the step-8 list
(fab minimum width).
