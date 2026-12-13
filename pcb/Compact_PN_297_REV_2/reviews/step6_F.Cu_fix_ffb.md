# Board B step 6c: F.Cu fixer ffb (east) (2026-12-01)

Opus; ~247k tokens, 77 tool calls. The fixer's final report, saved by the orchestrator. Build `--work ffb` (incl. ffa's
`ffa.yaml`): no PROBLEM line, readback 0. Before = `rfx`, after = `ffb`; design width = raw - 0.2. Crops
`work\B\views\ffb\` (neck_before / _after, ve031_bare / _before / _after, vbus_bare / _before / _after, g17piece_bare /
_before / _after, n8tip_before / _after, zc_east_rfx / zc_east_ffb).

1. **rfe W1, the g17 neck x ~1246.6** (new `B/decisions/tracks/F.Cu/ffb.yaml` **TFG001**): GND `w 4.33` (the thin class)
   (1246.55, 381) -> (1246.55, 399). Cuts every 1 mil y 384-396: raw 4.53-4.82 (a scratch 3.98), mean 4.44 design; axis
   mean x 1246.58; inside the photo's copper within 0.17; joins the pour at both ends (copper 5.4-6.9 raw there); gaps 7.1
   to VE034's ring, 7.25 to H3's. zonecheck MISSING (1248.5, 389.3) 12.3 + (1245.1, 389.3) 8.2 -> none.
2. **rfe W2:** **ZFE04**'s SW corner one tangent arc `{arc: [1147.75, 344.28, 11.5, 90, 180]}` (five photo edge points
   11.32-11.86 from its centre; the NW corner square, blur <= ~2). **JFE019** (VE031) spokes [E, S, W] -> [E, S, W, 198,
   216, 234] (all 5.91; the join tool has no "no relief in this sector": three overlapping extra spokes remove the NW gap
   piece; the N piece now starts ~249 deg at the outer edge, ~262 at the ring; the photo's gap reaches the ring from ~255-260
   deg). zonecheck MISSING (1136.6, 355.3) 94.6 -> none; a new EXTRA (1131.3, 358.4) 16.1 mil^2 = the photo's small dark
   blob not touching the ring (a relief piece cannot draw it): left.
3. **rfe W3, the VBUS link TFE011** (`east.yaml`): `w 7.48` -> **7.87** (0.2 mm), path unchanged: one constant width only
   (x 1140.5-1143.5 raw 8.16-8.35, 8.02 design), no step to split at (also not at the field edge x 1136.25); W of x 1140
   the bottom edge tapers over ~16 into VE008's ring (raw 14.94 / 12.11 / 10.05 / 8.63 at x 1126 / 1130 / 1134 / 1138): the
   via teardrop (7 long) cannot cover it: 43 mil^2 MISSING stays (was 47.1; a VE008 teardrop ~16 x 15 would, not its file).
   **Known place:** the pour keeps 8.3-8.5 from the link on the photo, the track rule 6.89: EXTRA 31.8 + 22.4 (were 35.2 /
   23.2).
4. **zfc's g17 piece (x 866-900, y 178-215):** ZFE01's outline J2.1 -> (896.7, 160.19) -> (886.32, 170.57) -> L6.2 became
   J2.1 -> VCE013 -> J2.MP's left tab centre (883.336, 241.81) -> VCE012 -> VCE011 -> (858.2, 170.57) -> L6.2 (the J2.MP
   edge shared with ZFC07, priorities 20 / 15, no zone overlap in DRC); the rules make every edge within ~0.3 (top 179.63 vs
   179.6-179.7, E 899.70 vs 899.6-899.9, bottom 214.75 vs 215.0-215.25, W VCE011's anti-pad). zonecheck MISSING 1071.8 ->
   none; two new EXTRA at rounded clearance corners (898.7, 215.7) 7.1, (901.3, 171.9) 4.9.
5. **The N8 stub item (orchestrator):** ZFE01 now runs L7.2 -> (844.15, 113.15) on TFC009's axis -> VCE004 -> (858.2,
   76.3), (847.67, 65.77) on TFC008's axis -> R26.2: no ZFE01 copper W of TFC008 between R26.2 and L7.2 (no EXTRA there).
   TFF002 is now a dead end like TFF003: DRC's 2 `track_dangling` items (step-8 exclusions).

**Checks:** trackcheck F.Cu 42 joined, 0 open / extra / loose. DRC the same 111 clearance items (97 on F.Cu, as build0);
other warnings unrelated (2 `isolated_copper` ZP401 In4, 1 `via_dangling` CAM_FRAME, 9 unconnected = B.Cu pours). zonecheck
east box x 800-1384: MISSING 1410 -> 96, EXTRA 292 -> 316 mil^2 (the VE031 blob and the two piece corners; every other blob
as `rfx`). Notes `FIXER ffb (step 6c)` on every changed entry.
