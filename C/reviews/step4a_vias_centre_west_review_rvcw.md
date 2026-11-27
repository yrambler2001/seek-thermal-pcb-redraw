# Board C step 4a: via review rvcw, area CW (545 <= x < 740, checked 530-755) -- 2026-11-27

Saved by the orchestrator (the agent returns text). Independent reviewer (photos + drawing only), the shared build
after the drafts (commit 0837f56). Opus.

**Verdict: no changes.** All 37 drawn vias are real through vias, none missing, every position within 0.31 mil of the
photo, every type right; nothing wrong or doubtful.

| sev | place (F.Cu) | measured | drawn | suggestion |
|---|---|---|---|---|
| ok | VCW001 (604.8, 38.8), ring in a pour with relief gaps | F `circle --rmax 14` (604.83, 38.81) d 16.80, 38/52 rays; rays 30..330 deg (604.76, 38.78); from B: B ring (604.74, 36.69) - local B-F offset -> y 38.4-38.6 | (604.8, 38.8) L | none (y doubt 0.2-0.4 < 0.5) |
| ok | VCW006 (630.6, 106.2), relief in a pour (N / S / W spokes) | F (630.57, 106.22) d 16.44; the B fit (+0.28, -0.98) pulled by the dog-bone neck, not used | (630.6, 106.2) L | none |
| ok | VCW029 (567.2, 357.2), free ring + trace | F (567.16, 357.24) d 16.18; the B fit pulled by the neck to K10 | as measured, L | none |
| ok | VCW035 (698.7, 402.2), relief in a pour, no south spoke | F full fit (698.66, 402.13) d 16.63; top relief arcs y 402.18, bottom arc 402.60; B vertical chords 393.05 / 409.03 -> B y 401.04 + VCW034's B-F dy 1.25 -> F y 402.29; B left edge 690.87 -> F x ~698.6 | (698.7, 402.2) L | none (hole (-1.0, +0.8) F / (-1.0, +1.3) B from centre: drill wander) |
| ok | VCW032 (724.6, 357.5), joined W and N | F fit (724.38, 357.29) d 16.64 (pulled by the joins); F `edges` chords (hole x 719.68-728.50, ring E edge 732.51, S edge 365.65, r 8.0) -> (724.5, 357.65); B free ring (724.90, 355.95) - local offset (+0.3, -1.6) -> (724.6, 357.55) | (724.6, 357.5) L | none |
| ok | VCW002 (687.8, 38.5), merged with C25.2 / R25.1 | F vertical chords at x 686.8 / 687.8 / 688.8: y 38.55 / 38.54 / 38.49; chord lengths -> x ~688.06 ± 0.3; B free ring (687.65, 36.62) - local offset (-0.05, -1.7) -> (687.70, 38.32) | (687.8, 38.5) L | none |
| ok | VCW019 (725.8, 232.0), grey / light fill in the F hole | free F ring (725.78, 232.01) d 15.67; hole F 8.18 / B 7.70; In4 barrel 10.82 | (725.8, 232.0) L | none |
| ok | VCW010 (661.9, 138.2), grey hole | `--thr 120`: hole (661.13, 138.08) d 8.00, ring (661.93, 138.24) d 16.12; In4 barrel 10.9 | (661.9, 138.2) L | none |
| ok | VCW028 (693.8, 325.8), bright speck in the B hole | F (693.80, 325.77) d 16.35; B hole d 7.68, ring (694.20, 324.10) | as drawn, L | none |

**Positions (F.Cu):** all 37 measured (`circle F.Cu --rmax 14`, batched; VCW010 with `--thr 120`; merged rings by
`edges` chords and B.Cu): median |offset| 0.05, max 0.31 (VCW032, raw fit biased by its joins; chords 0.18), then 0.17
(VCW002); none > 0.5. Neighbours in the 530-755 band: VW007 0.02; VCE002 / 003 / 006 / 009 / 017 / 024 / 028 <= 0.15.
B.Cu: every ring (-0.4..+0.9, -1.0..-2.1) from the drawn centre (the B-F artwork offset); outliers = dog-bone or
land-merged rings (VCW006, VCW029, VCW035).

**Types:** all 37 drawn L. F holes 7.66-8.88 (median 8.38), B 7.16-8.83 (~7.9): L, none near S. In4 barrels
(VCW019 / 010 / 029 / 015 / 030) 10.1-10.9 (L; the S reference VW007 reads 8.8). No R: free F rings 15.6-16.5; the
readings above 16.5 (VCW001 16.80, VCW035 16.63, VCW032 16.64, VCW006 17.05 on B) are fits pulled by reliefs / necks.

**Completeness: complete.** Every hole in x 530-757 on F.Cu and B.Cu has a drawn via (tiles 230 x 160 at zoom 4.5,
bare and overlay, incl. the pours, U2's west dog-bones, the C25 / R25 / C26 / C24 / U5 lands). Every drawn via shows
a hole / barrel on In1-In4 (anti-pads, reliefs or pads); no extra holes there. No duplicates (closest pair VCW034 /
VCW036, 23 mil; VCW stops at x 726, VCE starts at 755). Correctly not drawn: FID2 / FID5 (no hole), the mounting-hole
ring at the west edge, a ~1.5 mil dark speck at ~(697, 81) on F.

PNGs (`work\C\views\rvcw\`): t_F_80 / 236 / 392 _none / _ov.png and the same t_B_*; i_In1..In4_118 / _354.png;
sp_F_a.png (VCW001 / 006 / 029), sp_F_b.png (VCW035 / 032 / 002), sp_F_c.png (VCW019 / 010 / 028). Scripts ringfit.py,
spots.py.

Agent usage: ~164k tokens, 42 tool calls, ~6 min.
