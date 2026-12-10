# Board B step 6, after checkpoint C4a: fixer fc4 (the user's choices 1a F.Cu pockets, 6a In4 by H2) (2026-12-01)

Opus; ~284k tokens, 87 tool calls. The fixer's final report, saved by the orchestrator. Build `--work fc4`: no PROBLEM
line, readback 0; DRC 116 -> 117: one new `track_dangling` on TFC026 (its end now in bare laminate as on the photo: a real
dead end like the two N8 stubs; a step-8 exclusion).

**F1 + F2 ZFC02 (g10, `zones/fcu_centre.yaml`):** the outline through the via centres (VCW018-020 / 023, U5.7, SIO3 y 237.1)
replaced by one traced round the photo's g10 (C22.2 + its S spoke, the copper round VCW022, U5.8's land, TFC013's end; edges
`edges --thr 157`, design = raw moved 0.1 into the copper): W edge through VCW022's centre where the photo's edge is the
via's ring (r 7.6-7.75), then x 635.66 (edgeline rms 0.05), one 45-deg corner at x-y 426.6, bottom y 212.96; N inside C22.2's
pocket (S side 185.29: pocket and spoke make that edge). The brief's "x ~662 / y ~229.5" edges are U5.8's own land edges
(photo E 660.99-661.90 vs land 661.73; bottom 226.75 vs 226.6): the outline runs inside the land. The notch between TFC013
and U5.8 traced at its measured points (rows y 189.5-195; a rounded tip, sides ~22-34 deg, not forced to 45). The void SE of
VCW022 a traced 16-point hole (~43 mil^2); the bit W of VCW022's ring (the same kind) now outside the traced W edge. Joins
unchanged.

**F3 TFC026 (`tracks/F.Cu/centre.yaml`): `pour_gap: 6.89`.** The gap TFC026-SCK bare across (`cut --dark` 6 spots 9.95-10.22
raw = 10.28 design): the photo needs G >= 3.39, ~5.0 to clear the end pocket; no pour edge beyond the channel to measure G,
so F.Cu's pour-to-track rule 6.89 (as B.Cu's TBA024 uses B.Cu's 7.0). It also clears the fill along TFC024's bottom (covered
by TFC024's own copper: nothing visible).

**F4 ZFW02 (`zones/fcu_west.yaml`):** `[388.68,284.28], [390.6,274.26]` -> `[405.05,300.65], [419.45,286.25], [399.03,265.83]`
(the wedge W of VW018 cut out): the only free edge the cut across the ~3.7 neck at x-y 133.2 (g02 copper ends at x-y 133.66 /
132.96 / 132.64), drawn square at 45 deg (the photo's ~64 deg, <= 0.6 off); the other new segments inside VW018's anti-pad /
CAM_FRAME's clearance.

**F5 ZP402 (`zones/planes_in4.yaml`):** `[1290.0,110.95], [1263.1,79.5], [1263.1,110.95]` added between `[1362.59,110.95]` and
`[1221.27,110.95]`: the traced edge vertical x 1263.1 (edgeline 23 points: 1263.13, 90.6 deg, rms 0.53 on a torn edge); the
other new segment inside H2's clearance circle (r 40.8). The ragged W lobe above stays filled; band edges unchanged.

**Checks:** trackcheck F.Cu 42 joined, 0 extra, 0 loose; In4 3 joined + the 2 known loose tongues (as rbx).

| zonecheck rbx -> fc4 (mil^2) | EXTRA before | EXTRA after | MISSING |
|---|---|---|---|
| g10 box (620-725 x 145-240) | 2187 (1818 + 271 + 51 + 42) | 9 (TFC013's bulge 5.3 as before, U5.8's land corner 4.1) | 0 -> 0 |
| g11 channel | 131 | 0 | 0 -> 0 |
| wedge | 52 | 0 | 0 -> 0 |
| In4 H2 box | 327 (P1 lower blob 205) | 122 (upper lobe 89 kept as chosen, cusp 25, 8) | 18 -> 22 (a 1.0-thick sliver at (1264.0, 94.5): edge noise) |

Whole F.Cu: MISSING 37 / 515 unchanged, EXTRA 3110 -> 804. Whole In4: EXTRA 1175 -> 949, MISSING 1603 -> 1614 (+4.1 above;
two edge blobs 4.9 + 6.8, 1.1-1.6 thick, y ~411 x 1019-1106 on band 3). **ZP402 / ZP403 have equal priority**: KiCad orders
them by uuids, random per build (rbx put ZP403 first, both fc4 builds ZP402 first, identical numbers); the band edge looks the
same (`in4_band_rbx.png` / `_fc4.png`); distinct priorities would make it deterministic (the orchestrator's call).

Crops `work\B\views\fc4\`: `g10_`, `g10w_`, `g11ch_`, `wedge_`, `h2_` (photo / before / after), `zc_{g10,ch,wedge,h2}_{rbx,fc4}.png`,
`in4_band_{rbx,fc4}.png`, `u58_check.png`.

## Follow-up (orchestrator: distinct In4 priorities)

ZP402 priority 2, ZP403 1; ZP401 (also tied at the default 0, so all three came in random order) stays 0, now below both
(its entry unchanged). Chosen from three test builds (zonecheck In4 MISSING / EXTRA mil^2):

| order | band 3 (S + E box) | y ~411 box | band 1 | band 2 | layer |
|---|---|---|---|---|---|
| **A ZP402 > ZP403, ZP401 lowest** | 319+126 / 266+178 | 1 blob 16 / 0 | 232 / 135 | 24 / 32 | 1603 / 950 |
| B ZP403 > ZP402 | 331+126 / 258+182 | 3 blobs 27 / 0 | 234 / 134 | 24 / 32 | 1614 / 949 |
| C ZP401 above both | 320+126 / 272+182 | 1 blob 16 / 0 | 235 / 135 | 25 / 32 | 1603 / 968 |

A removes the two y ~411 MISSING blobs (4.9, 6.4) for two thin EXTRA ones on band 3's N edge ((620.7, 410.7) 4.9, (635.9,
410.7) 4.4; 1.0-1.4 thick); it equals rbx's band 3. Final build `fc4`: no PROBLEM, readback 0, DRC 117 (111 clearances, 2
isolated tongues, 3 dangling tracks incl. TFC026, 1 dangling via); trackcheck In4 3 joined + the 2 tongues, F.Cu 42; In4
zonecheck vs rbx MISSING 1603 -> 1603, EXTRA 1175 -> 950 (mainly H2's corner -207). Notes on ZP402 / ZP403.
