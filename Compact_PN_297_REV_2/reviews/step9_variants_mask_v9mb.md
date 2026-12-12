# Board B step 9: mask variant drafter v9mb (2026-12-01)

Opus; ~206k tokens, 48 tool calls. The drafter's final report (saved by the orchestrator). Files
`B/decisions/variants/jlcpcb.mask.yaml` (17 `mask` + 1 `graphics` entries) and `pcbway.mask.yaml` (1 `mask` + 1
`graphics`), CRLF as the other variant files; measured on the readback of the private builds `v9mbj` / `v9mbp` (with
the probe's global entries); script `v9mb/mask.py` in the session scratchpad.

## 12a: every web between openings >= 4.0 (both fabs, 2 entries)

- **B.Mask J7.1 | H2.1 at (1263.6, 40.5)**: 3.744 -> 4.0035, only J7.1's opening shrinks (2.7 -> 2.44). H2.1 is a
  plated hole whose one mask value opens both sides (shrinking it would shrink its top opening too, which has no thin
  web); J7.1 is a bottom-only land. The web's centre moves 0.13 toward J7 (zoom-level).
- **F.Mask H12's hole | U3's window scallop GMT05 round VW031 at (259.9, 427.5)**: 3.805 -> 4.0049, the scallop's radius
  13.33 -> 13.13. H12's opening is the drilled hole itself (mask 0, cannot shrink); only the scallop's arc below the
  window edge is open, so it moves 0.2 along that arc.
- One 0.01 less would leave either web under 4.0. The next narrowest web, H2.1 | J8.1 4.218, unchanged.
- Corner wedges: 31 (the probe counted 29 with a coarser filter), 0.10-0.68 thick, <= 0.86 mil^2, all inside windows
  (24 at U3's window, 7 at L3's window tabs GMB08): zoom-level, listed, not drawn. The 199 window bridges stay the
  original's windows.

## 13a: JLCPCB land openings >= 3.5433 from other-net copper (24 openings, 16 entries)

- Before: 24 (as the probe; closest C20.1 - TBE001 2.675, C22.1 - TFC016 2.760, C14.1 - TBA034 2.905; the probe's
  "17 U2 balls" are 19). After: 0; the smallest U2.D10 3.5438. Every shrunk opening ends 0.0005-0.0091 above the
  limit (no more than one 0.01 step needs).
- U2: 19 balls in 11 per-pad entries on U2's land type, mask 2.2 -> 1.66-2.18 (J1 1.66, E6 1.86, D10 1.94, D4 1.98,
  E1 2.00, B10 / F4-F10 2.04, C9 / C10 2.05, A9 2.12, H1 / C2 2.15, H2 2.18).
- 0402 lands: 5 entries for that one pad only (the land type and the partner pad unchanged), mask 2.6 -> C20.1 1.73,
  C22.1 1.81, C14.1 1.96, C11.2 2.46, C1.2 2.48.
- No opening shrinks inside its own land (smallest mask 1.66); no land inside a window involved.

## Builds

| Build | Readback | PROBLEM | DRC |
|---|---|---|---|
| JLCPCB `v9mbj` | 0 | none | 19 + 6 excluded |
| PCBWay `v9mbp` | 0 | none | 19 + 6 excluded |

The same items as without these files (1 clearance VCW005 = q1, 3 hole clearance = q2, 14 connection width = the pour
drafter, 1 silk clipped by mask J6 = q3); no mask-bridge item; the shrinks add no thin mask (the 31 remaining thin
pieces are the window wedges).

## Doubtful / to redo

1. Measured before the pour drafter's and the tracks drafter's part files exist: on C, eased pours made new
   near-openings, so 13a is measured again once those files are final (~5 tool calls).
2. The J7.1-only shrink at the H2 web is the drafter's call (alternative: 0.13 / 0.13 with H2.1).
3. At H12 the photo's chipped rim already eats into that web (zoom-level).

Crops `work/B/views/v9mb/`: `web_j7_h2_faithful.png` / `_variant.png`, `web_h12_gmt05_faithful.png` / `_variant.png`,
`c20_1_faithful.png` / `c20_1_jlcpcb.png`. q3 (the silk change) not touched (pending the user).

## Follow-up: q3a, silk widened only where too thin (the user 2026-12-01; ~259k tokens in all, 25 more tool calls)

- **`tools/variants.py`**: (1) `silk_min_line` strokes a filled silk polygon only if it is narrower than 0.15 mm
  somewhere (helper `narrower()`: shapely erosion by half of 0.15 mm, square-cornered dilation back, any area lost =
  too thin); a mark >= 0.15 mm everywhere stays as drawn; lines, arcs, outlines and filled circles as before. (2) A
  variant `graphics` entry may name a footprint graphic, `{fp, n, note, <fields>}` (the n-th graphic, from 1, in that
  footprint file); the old `{id}` form for board graphics unchanged; these entries run after `silk_min_line`, so they
  set a shape's final geometry. (3) The docstring.
- **Board C unchanged**: C has no filled silk polygons; a C JLCPCB build (`v9mbc`) gave 99 silk items, identical to C's
  shared variant build (4 shapes widened, as before; GMB10 / GMB11 still apply). A's two blobs and D's triangle still
  count as too thin (stroked as before).
- **Entries** (both fabs, `graphics`): J6's pin-1 bar (`PADS5_P1.25_76.8x17.65_te`, n 1): 5.91 x 7.65, grown toward +x
  only (board x 1226.95-1232.86, y 134.4-142.05; its left edge stays on J6.1's opening, which ends at x 1227.35);
  U1's L (`X2SON4_1x1_P0.65_bm`, n 1) `w: 0.81` (bars 5.10 / 5.50 -> 5.91 / 6.31); U4's L (`WSON6_2x2_EP_P0.65_bs2`, n 1)
  `w: 0.86` (bar 5.05, leg 4.7-5.1 -> >= 5.91; the leg's printed tip tapers 1.6 -> 2.46). No entry needed: Q1's two
  brackets (bars 5.95-8.25) now unstroked by the rule; L3's dot d 4.15 -> 5.906 (circle rule); U2's outline (5.0) and
  the ring by VCW012 (2.9) are lines (-> 5.906).
- **U1 / U4** (the orchestrator: as the user's rule 3a says): the probe's "19.3 / 22.0" were the marks' extents, not
  their bars' widths (5.05-5.5 < 5.906), so they are widened ~0.4 per side (not the old 2.95).
- **Builds** (with the tracks drafter's files): JLCPCB / PCBWay readback 0, no PROBLEM, DRC 14 (connection width only),
  6 excluded; `silk_min_line` widens 6 shapes (was 8); the masks unchanged (webs 4.003 / 4.005, no land opening < 3.5433,
  only the 31 window wedges thin).
- Crops `work/B/views/v9mb/`: `j6_bar_photo.png` | `j6_bar_variant.png`, `u4_mark_photo.png` | `u4_mark_variant.png`. The
  part files come from the helper `v9mb/gen.py` (scratchpad), which writes the silk entries too (kept on the 13a
  re-measure).

## Follow-up 2: 13a re-measured with the final part files (2 tool calls)

No change, no new entry, part files not regenerated. Builds with every part file (main, mask, zones, tracks; `--drc`):
JLCPCB `v9mbj` readback 0, no PROBLEM, **DRC 0 / 0**, 6 excluded; PCBWay `v9mbp` the same, 5 excluded. 13a: the 24 shrunk
openings unchanged (0.0005-0.0091 above 3.5433); 21 other openings moved closer with the eased pours / nudges, all above
the limit (largest moves U5.7 13.49 -> 3.62, R1.2 5.82 -> 4.22, R25.1 7.77 -> 4.97, C6.1 / C8.1 / C9.1 / C10.1 / C21.1 /
R24.2 / R28.2 5.29 -> 4.92, J2.1 7.20 -> 6.42); closest unshrunk U2.J7 3.5546, U2.C5 3.5561. 12a: webs 4.0035 / 4.0049 as
before (next H2.1 | J8.1 4.218); only the 31 window wedges thin. (`maskcheck.py` not run: the drafter's own measurement
on the readback.)
