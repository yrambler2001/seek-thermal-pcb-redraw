# Board B step 6: teardrop / short-link fixer ftdb (2026-12-01)

Opus; ~278k tokens, 70 tool calls. The fixer's final report, saved by the orchestrator. Build `--work ftdb`: no PROBLEM
line, readback 0. Crops `work\B\views\ftdb\` (th2_photo / th2_rtd / th2_fin / th2_in3_fin, r9_th1_fin, c11_vcw013_fin,
c28_vw007_fin, c19_fin, vw033_r1_fin, r3_fin (the 7.48 trial), r3_kept_fin, e1_rtd / e1_b1 / h3_rtd / h3_b1 (W5)).

**W1 TH2 on B.Cu (done):** TBB011 re-routed `[[495.5, 381.305], R8.2]` -> `[[499.0, 373.305], [507.0, 381.305], R8.2]`;
TH2's class unchanged (`two_segments: false` already: the B.Cu teardrop now ends at the bend; N flank along the pad rim
into the photo's fillet, S flank to the wedge tip (500.8, 380.3)); a note on its footprint. B.Cu box (465-530, 355-400)
EXTRA 114 -> 0, MISSING 0 -> 0; In3 box (470-540, 300-370) unchanged (MISSING 10.6 / EXTRA 10.0): rms 0.77 stands.

**W3 + W6 link widths** (cut every 0.5 mil land edge to land edge, drawn = track + teardrops vs photo, median of 3 cuts,
design = raw + 0.2 B.Cu / - 0.2 F.Cu; one private build per candidate width):

| link (entry) | rms 4.33 / 6.5 / 6.69 / 7.48 | chosen | drawn waist | blob at the link |
|---|---|---|---|---|
| VW033-R1.1 (TFW020, **F.Cu**) | 1.82 / 0.53 / 0.50 / 0.71 | **6.69** | 4.50 -> 6.79 | MISSING 8.6 + 5.4 -> 0 |
| C11.2-VCW013 (TBB005) | 1.62 / 0.34 / 0.29 / 0.49 | **6.69** | 4.99 -> 7.06 | MISSING 6.8 -> 0 |
| C28.1-VW007 (TBA029) | 2.23 / 0.77 / 0.692 / 0.690 | **6.69** (tie; smaller mean offset -0.18 vs +0.40) | 4.33 -> 6.69 | MISSING 12.5 -> 0 |
| C19.2-VCE035 (TBC020) | 1.39 / 0.514 / 0.520 / 0.76 | **6.5** (tie; matches its twin C19.1) | 5.37 -> 7.09 | none |
| C19.1-VCE034 (TBC019) | 1.46 / 1.10 / 1.13 / 1.37 | **6.5** | 5.22 -> 7.01 | none |
| R9.1-TH1.1 (TBB001) | 4.13 / 2.45 / 2.33 / 1.90 | **7.48** | 4.33 -> 7.48 | MISSING 40.8 -> 21.5 (TH1's one-sided E flare: the W4 kind; a TH1.1 teardrop 8 x 18 gave MISSING 9-12 but EXTRA 17-20 on the W flank: not kept) |
| R3.4-VCE021 (TBE014) | 4.08 / 2.17 / 1.75 / 1.20 | kept 4.33 (first pass) | | |
| R3.2-VCE026 (TBE012) | 2.97 / 1.03 / 0.86 / 0.51 | kept 4.33 (first pass) | | |

VW033-R1.1 is on F.Cu (TFW020 in `tracks/F.Cu/west.yaml`), not B.Cu as the brief said: only its `w` and note changed.
The R3 links: 7.48 fits best, but the drafted axes sit ~1 toward VCE023 against the photo's centres: widening alone
closes the gap to VCE023's ring 6.75 -> 5.14 (photo 6.80) on R3.4 and 7.82 -> 6.22 (photo 8.06) on R3.2 and adds EXTRA
17.8 + 19.6 mil^2 on that side (6.5 / 6.69 leave ~5.6); at 7.48 the R3 lands lose their teardrops (track wider than the
land allows). Orchestrator: move the axes onto the photo's centres and apply 7.48 (second pass, below). The six widened
links' nearest other-net copper is 10-23 away; DRC no new clearance item.

**W5 U2.E1 / U2.H3 (not applied: KiCad limit):** per-pad classes 12 x 15.5 (two segments): MISSING stays 37.9 / 38.6.
KiCad's two-segment teardrop runs its inner flank to the track edge at the bend and then along the leg, so it never fills
the inner corner (H3); E1 gets no teardrop at all (its escape is 4.42 from USB0_DM, inside the build's 5-mil clearance:
KiCad drops it). Only a comment at the end of `tdb.yaml`.

**Checks** (vs the frozen `rtd`): the 111 clearance items identical, 7 dangling tracks; other counts differ only by the
other drafters' zones (+ an isolated_copper warning on ZP401); 468 teardrop pieces (TH2's B.Cu piece reshaped);
trackcheck B.Cu 96 joined, no EXTRA JOIN, 0 loose; F.Cu no EXTRA JOIN, the same 2 loose.
