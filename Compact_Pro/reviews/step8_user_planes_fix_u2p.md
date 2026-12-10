# Board C step 8, the user's review batch 1: fixer u2p (In1 / In4 planes, 2026-11-30)

Opus; ~227k tokens, 76 tool calls. The fixer's final report (saved by the orchestrator). The user's comments 1, 2,
36-42 (`step8_user_review_comments_1.md`) and the rule "all 4 sides ... straight line without extra small angles".
Only `C/decisions/zones/planes.yaml` (`rules/planes.yaml` unchanged). No reviewer this time (the user checks).

- **1** In1 ZP01: the VCW024 -> VCW028 tab hole removed; VCW024's knockout and VCW028's relief meet by themselves,
  copper fills the tab (~37 mil^2 where the photo is dark).
- **2** In1 bottom-left: one arc R 104.35 about (120.98, 349.64), tangent to the left / bottom sides, fitted to 30
  measured outer-edge points (rms 0.91); replaces 14 traced points; 5.5 from the board edge.
- **36** In4 bottom-left (ZP03): one tangent arc R 113.55 about (130.22, 340.82), rms 1.17 (the photo's corner is partly
  a straight chamfer: up to ~2 off); the same method as In2 (R 107.79) / In3 (R 117.32).
- **37** VW001 notch removed: the slot edge straight at x 410.98, VW001's knockout opens into the slot by itself.
- **38** VW013 / VW016 lobe removed: the slot edge one straight 45-degree line (503.06, 220.1) -> (543.13, 260.17); the
  lobe copper to VW016's knockout.
- **39** VCW035 tab removed: the slot edge straight (609.83, 417.9) -> (1129.99, 417.9); the knockout opens into the
  slot only over x ~695-702 (narrower than the photo's dark tab).
- **40** VCW008-VCW009 bar hole removed: the knockouts leave a ~4.6 copper neck where the photo is dark.
- **41** VE009-VE012 bar hole removed: the knockouts leave a 1.85 gap (below min_width): they merge with small round
  points either side.
- **42** the slot corner: the 67.5-degree chamfer removed; the +2V8 side a sharp corner at (1165.05, 181.99); both slot
  edges straight (vertical, then 45 degrees), the slot 11.3 wide.
- **Straight sides**: In1 top y 24.60, right x 1355.38, left x 16.63 (unchanged), bottom y 453.99 (the length-weighted
  mean; it dropped 2.2 toward the bottom-left in a tilted piece); In4 (both planes on the same lines) top y 25.15, right
  x 1354.97, left x 16.67 (unchanged), bottom y 454.37 (dropped 1.4 the same way); top-left arcs unchanged. Costs: the
  straight bottoms ~1-2 past the photo's edge at x ~95-300; the arcs trim the thin strip left of H5 (~11 / 27 mil^2, y
  341-367).
- **Extra, same kind**: In4's traced hole in the VW021 / VW022 / VW025 cluster removed; a small +2V8 pocket (~21 mil^2,
  ~(343-350, 376-383)) now reaches into the cluster through a 2.7 gap (photo dark). Restore: `[[335.0, 369.8], [357.9,
  369.7], [341.9, 392.8]]` (crop `cmp_x_cluster.png`) -> a question to the user.

**Self-check** (`--work u2p`): readback 0; DRC 0 / 0 / 3 excluded; trackcheck In1 1 / In4 2 joined (as shared), 0 open /
extra / loose; ZP01 / ZP02 / ZP03 one fill piece each; fill changes only at the spots above; notes rewritten with
`FIXER u2p` sentences.

**Crops** `work/C/views/u2p/`: `before_N_*` / `after_N_*` / `cmp_N_*` (N = 1, 2, 36-42, x_cluster), `cmp_bottom_In1.png`,
`cmp_bottom_In4.png`; ray readings `rays_In1.out` / `rays_In4.out`.
