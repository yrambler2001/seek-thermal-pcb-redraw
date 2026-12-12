# Board C step 6b: the planes, fixer fp1 -- report (2026-11-27)

Saved by the orchestrator (the agent returns text). Opus. Findings of `step6_planes_review1.md` routed by the
orchestrator: W1-W4, W6, D2 (VCE002 only) to apply; W5 (VE033 / VE036's shared bar 0.85 too tall per side: zoom-level),
D1 (TH2 on In1: registration) and D3 (VCW016's sliver below min_width) accepted without change. Every changed entry
carries a `FIXER fp1` note. Crops / zonecheck outputs `work\C\views\fp1\` (`bare` = photo, `zp` = before, `fp1` = after).
Spokes measured with `cut --thr 165` at five radii across the gap.

- **W1 applied**: VE012 `dia_layers: {In1.Cu: 11.8}`, VE013 `{In1.Cu: 10.95}` (`vias/east.yaml`; other layers 16.25): the
  bar's edge 5.94 / 5.00 from the via centres (radial edges 5.73-5.98 / 4.93-5.17); VE013 held at the plated barrel's
  outer diameter 10.96 (10.65-11.26, 8 readings on VE009 / VE021 / VE008). ZP01's note points to it.
- **W2 applied**: JP033 (VW025) NW spoke 3.15 -> 5.4 (photo 6.1 / 5.8 / 5.4 / 5.3 / 7.0).
- **W3 applied**: JP027 (VE029) SE spoke 5.4 -> 7.3 (photo 7.7 / 7.6 / 7.2 / 8.2; 7.3 / 7.2 / 7.3 at half steps).
- **W4(b) applied**: ZP02's outline notched for VCW035's tab along the measured copper edge (684.99, 407.0) -> the slot
  at (697.0, 417.9), through the anti-pad, back down the neck's east edge x 702.1 (copper east of x ~690.7 thinner than
  2.5: removed by min_width).
- **W4(a) first not applied**: VCW013 (661.9, 168.9) is a second SPIFI_CS via inside ZP02; the briefed condition would
  shrink its anti-pad (r 13.64 -> 9.04); a hole_clearance rule alone does not reach the slot edge (KiCad also applies
  the 5.0 netclass clearance from the hole). Tested on a throwaway copy: `A.Name == 'ZP02' && B.Type == 'Via' &&
  B.NetName == 'SPIFI_CS' && B.intersectsArea('ZP03')` with a hole_clearance 3.0 and a clearance 3.0 rule: the only
  fill change on In1 / In4 is 30.3 mil^2 at (674.8, 415.0), the fill reaches y 417.90, VCW013 unchanged, DRC counts
  unchanged. Orchestrator: apply (follow-up below).
- **W6**: JP001 (VCE001) NW 5.4 -> 4.5 (photo 4.5-4.9); JP036 (VCE030) SW 5.4 -> 4.5 (4.2-4.7); JP052 (VE032) NW 5.4
  -> 3.8 (pinch 3.6 / 4.0, 3.3-3.6 in its narrowest direction; 5.4-7.5 either side). VE019 (JP024): no change (already
  5.4; the drawn fill 5.40 across the gap, 5.2 / 5.0 only at the outer end where VE020's relief grazes it; photo
  5.8-6.3; the reviewer's "drawn 4.8" does not match the build).
- **D2 not applied**: VCE002's spokes widen steadily outward (SE 5.9 -> 8.2, SW 5.1 -> 7.4, NW 6.3 -> 8.7, NE 5.4 ->
  7.5): the narrowest readings are not consistently >= 6.5; 5.4 stays.

zonecheck before (zp) -> after (fp1), mil^2: W1 EXTRA 22.4 + 13.8 -> none; W2 MISSING 19.0 (3.0 thick) -> 5.0 (2.1, a
gap-corner sliver); W3 MISSING 25.7 (2.1) -> 10.5 (1.4); W4 EXTRA 28.2 -> none, MISSING 36.8 (5.1) -> 35.8 (W4(a) not
yet); VCE030 SW gap-corner MISSING 4.6 -> 8.7, VE032 NW 4.5 / 4.4 -> 8.0 / 6.7 (narrower spokes let the wedge corners run
past the photo's rounded bar ends; no EXTRA before); VCE001 no blob.

Build `--work fp1`: no PROBLEM line, no "no fill" note; trackcheck In1 / In4 every group joined, 0 EXTRA JOIN, 0 loose;
DRC new only at VE012 / VE013 on In1: 2 annular_width (expected) + 2 via_diameter (the board's minimum via diameter
16; step 8); the 55 clearances, H5's edge, 12 warnings and 12 unconnected as in zp.

## Follow-up: W4(a) applied (orchestrator's decision: the tested variant)

`C/decisions/rules/planes.yaml` (new): RP01 hole_clearance 3.0 and RP02 clearance 3.0, In4.Cu, condition `A.Name ==
'ZP02' && B.Type == 'Via' && B.NetName == 'SPIFI_CS' && B.intersectsArea('ZP03')` (only VCW036, the SPIFI_CS via on
the slot; VCW013 keeps its r 13.64 anti-pad); both in the built `.kicad_dru`. ZP02's note updated. Rebuild `--work fp1`:
no PROBLEM / no-fill note; trackcheck In4 both groups joined, 0 open / EXTRA JOIN / loose; zonecheck W4 box (645-716,
385-440): MISSING 36.8 (5.1 thick) gone (a 7.8 mil^2, 2.8-thick sliver at VCW034's S relief corner instead), VCW035's
EXTRA stays gone; DRC as zp except the 2 annular_width + 2 via_diameter items at VE012 / VE013. Crops
`w4_fp1b_fill.png`, `zc_fp1_W4_VCW035_b.png`.
