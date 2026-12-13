# Board C step 4a: via drafter vce, area CE (740 <= x < 997) -- 2026-11-27

Saved by the orchestrator (the agent returns text). Brief: the common via drafter brief + area CE. Opus.

**35 vias** in `C/decisions/vias/centre_east.yaml` (VCE001-VCE035): 34 L, 1 S (VCE005), no R. All through (no
`span`, no `net`); YAML valid.

**Type statistics** (`measure.py circle`: hole = 1st edge, ring = 2nd edge):
- L: hole F 8.14 (7.62-8.74, n 31; three spoiled F holes left out); hole B 7.79 (7.29-8.63, n 34); ring F 16.03
  (15.70-16.28, n 13 free rings; all 30 plain fits 16.03); ring B 16.37 (16.19-16.64, n 21 clean); In4 barrel 10.80
  (10.41-10.98, n 10).
- S: only VCE005 (883.0, 105.9) = the survey's (882.1, 105.7): hole F 6.19 / B 5.81, ring F 15.95 / B 16.27, In3
  barrel 8.85, In1 9.37.
- R: none (every ring fit 15.7-16.9).

**Offsets** (medians): F ring - F drill (+0.66, +0.27), dx 0.14..1.20, dy -0.29..0.89, n 30 (varies by via: drill
wander; the survey's board-wide (-0.89, -0.06) for drill - ring). B ring - F ring (+0.13, -1.48), dx -0.19..0.71, dy
-1.75..-1.11, n 20. B drill - F drill (+0.04, +0.05).

**Method:** every via from its F.Cu ring (none from B.Cu or the drill alone). Where a trace leaves the ring, the ring
is fitted on the 270 deg of rim without it (`--a0 / --a1`; note "arc excl. <dir> neck"); full and arc fits mostly
within 0.25.

**Special rings / holes:**
- **VCE001 (890.9, 38.7)**: in the F pour with relief gaps (N notch, SE / SW gaps); the fit's d 16.85 reads large.
  B-based alternative: B ring (890.8, 36.5) by chords + local F-B offset (+0.10, +1.53) of VCE004 / 005 / 007 / 008 =
  **(890.9, 38.0)**, 0.7 off in y. F value kept; the most doubtful via.
- **VCE031 (800.0, 402.6)**: joined to the pour by relief spokes on both faces; fitted on the gap arcs (d 16.82). From
  B + local offset (799.8, 402.4); from the F drill + local offset (799.6, 403.0). Doubtful by ~0.4.
- **VCE034 (885.7, 424.5)**: the same (d 16.41); from B + local offset (885.3, 424.3). Doubtful by ~0.4.
- VCE012 (820.1, 231.6), VCE027 (920.8, 345.4): F hole partly filled with debris (default fit fails); fixed-threshold
  circle fits (`--thr 170/185`) + horizontal / vertical chords, agreeing within ~0.35.

**The survey's "?" vias:** VCE009 (756.6, 169.0): circle fit F 7.62 / B 7.71, In4 barrel 10.88 -> L (survey B blob
5.83). VCE012: F 5.4 = debris; B 7.67, In4 barrel 10.41, In1 10.87 -> L. VCE025 (787.7, 325.6): B 7.80 (survey 6.37),
In4 barrel 10.80, In1 11.15 -> L. VCE033 (846.7, 425.4): F hole 9.60 (chipped rim); B 8.61, In4 barrel 10.98 -> L,
not R (ring 16.28).

**Added / rejected:** none. Strip scanned by eye on F.Cu and B.Cu; `holes` over x 735-1002 (40 F blobs, 38 B blobs):
every non-candidate blob is a relief gap of d ~12 (near VCE001, VCE031, VCE034, and F (999.4, 354.7), which belongs
to E's via (1009.7, 346.8)). No candidate near the 740 / 997 boundaries (CW's nearest x 724.7, E's 1009.3).

**Other doubtful places:** B rings without a clean fit at VCE006 (merged into a wide B junction), VCE016 (full fit
fails; 120-330 deg arc), VCE030 (merged on its west side), VCE031 / VCE034 (relief spokes). The F-B offset varies
locally: VCE008 (882.9, 137.3) reads F-B dy +2.1 (chords agree) against ~+1.3 at VCE004 / 005 / 007 -- worth a look
in the registration.

PNGs (`work\C\views\vce\`): chk_F_800_120 / chk_F_930_120 / chk_F_800_355 / chk_F_930_355 and the same as chk_B_*
(final positions with ids); tile_F_* / tile_B_* (8 per face); z_F_* / z_B_* (problem vias).

Agent usage: ~231k tokens, 80 tool calls, ~13 min.
