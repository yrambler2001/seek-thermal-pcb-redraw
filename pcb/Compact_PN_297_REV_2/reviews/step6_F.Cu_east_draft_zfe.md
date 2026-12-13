# Board B step 6c: F.Cu east pours, drafter zfe (2026-12-01)

Opus; ~360k tokens, 102 tool calls. The drafter's final report, saved by the orchestrator. With the three F.Cu drafters'
files: trackcheck F.Cu 42 groups joined, 0 open, 0 extra joins, 0 loose; its zones add no DRC error (still the 111
routed clearance items). Crops / helpers `work\B\views\zfe\` (joins sheets `sh_j1.png`-`sh_j3.png`, zonecheck `zc_F.Cu.png`).

**Files:** `B/decisions/zones/fcu_east.yaml` ZFE01-ZFE04, `B/decisions/joins/fcu_east.yaml` JFE001-JFE021; no local rule.

**Sides** (decided vs raw `edgeline --thr 155`, all within ~0.5: kept): top 23.3 (23.25-23.82), right 1355.39
(1355.32-1355.40), bottom 440.29 (440.27-440.78); the right corners run to the corner, H2 / H3's clearances cut them.

**Zones**
- **ZFE01 g17** (priority 20), one zone incl. the N7 island: a horseshoe open at the W (not a closed ring); the inner
  outline on other-net centrelines all round (U5's bottom row, the BUCK_MODE diagonal, CAM_MCLK, the via column x ~795,
  TDI, TMS / RESET_N, the DM outer run, through the J6 field, USB0_ID, J2's land axis, the 0402 column x ~831); one fill
  piece.
- **ZFE02 g38** (21): between USB0_ID's centreline and DP's inner run. **ZFE03 VE020's island** (22): DP's centreline and
  the J6 field. **ZFE04 the J6 field**: copper keep-out x 1136.25-1236.87, y 111.06-355.78 (raw edges moved 0.1 out;
  sharp corners on the photo).
- `min_width` 0.5 on all three: three g17 joins are thinner than any sensible minimum (so a separate N7 zone would not
  help): N7 drawn 0.94 (photo 0.54), N2 0.93 (1.18), **a neck at x ~1246.6 between VE034 and H3 1.77 (photo 4.48)**. Other
  necks drawn vs photo: below VE004 5.59 / 5.81, H2-VE009 12.2 / 13.3, x ~1053 9.4 / 9.7, VE007 14.8 / 14.6, the
  diagonal strip 3.6 / 4.55.
- **J2**: rule `pour_J2_F` hits only the five signal lands (7.20 in the build); the MP tabs stay 8.41; box top y 169.77
  (photo 169.97), E x 1003.98 (1004.61).

**Joins:** all 20 vias the standard relief (gap 10.4, spoke 5.91) with the survey's spoke sets (photo-vs-build sheets);
no solid via; measured relief radii give gap 10.3 (N) / 10.15 (L): one value fits. VE020 E only (its N / S lobes into the
island). **U5.4: a pad pocket with one E spoke, not a solid E side** (pocket gap 10.3-11.1, spoke 5.64 at the land's
centre line; JFE021; the first draft's solid join left 100-138 mil^2 extra round the land). One-spoke reliefs (VE012,
VCE025, VCE016, VE020): starved-thermal items in step 8.

**Pockets without a cause:** none (the largest EXTRA blob 35 mil^2, the VBUS link).

**Known places (rule vs photo)**
- **The neck x ~1246.6** (look first): photo gaps 6.65 to VE034, 6.98 to H3 vs the 8.4 rule; drawn 1.77 (photo 4.48), and
  it alone joins g17's S / W half to the rest: holds now; a `min_width` above 1.77 (e.g. step 8's fab widening) would
  split g17 unless a local rule. H3's NW side similarly reads 7.7: the diagonal strip drawn 3.6 (photo 4.55).
- VE031's NW corner: the photo keeps copper NW of the ring and cuts the field's corner diagonally; the standard relief
  removes ~95 mil^2 of it; read as a photo quirk, no 4th spoke (`p_ve031.png`, `ve031_p.png`).
- The VBUS link TFE011 (step 5): drawn narrower than the photo's link (~14 wide at x 1130): 47 mil^2 MISSING + 35 / 23
  EXTRA along it (`p_ve008.png`): a track-width question.
- FID3 / H2 cusps 14 + 11 mil^2 EXTRA; VE020's island - g33 5.9 vs 6.89 (known).

**zonecheck:** east (x 800-1384) MISSING 1410 mil^2 (1074 = zfc's floating piece by VCE011, not drawn then), the rest and
EXTRA 292 mil^2 = the places above + slivers < 16 mil^2 (land corners, teardrops, the via-column cusp); west part (x
580-800, y 335-473) MISSING 0 / EXTRA 58.

**Doubtful:** the x ~1246.6 neck; VE031's NW corner; U5.4's pocket; the N8 strip's stub at y 83.5 reaches x ~848 on the
photo, across the shared outline line x ~831 (the fill stays 19 away: nothing joins whatever zfc decides).
