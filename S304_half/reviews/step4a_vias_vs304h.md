# Step 4a vias: drafter vs304h, S304_half (2026-12-02)

Brief: the orchestrator's `S_v4_common.md` + `S_v4_vs304h.md` (scratchpad). Report as given by the agent (saved by the
orchestrator). Private build `--work vs304h`; scripts `work\S304_half\vs304h\` (`ringfit.py`, `whiteline.py`,
`assemble.py`, fit outputs, `build.log`).

`S304_half\decisions\vias.yaml`: **68 vias (V001-V068), one type, all through, no nets.** No PROBLEM lines; no blind /
buried candidates.

**Found**: F.Cu and B.Cu scanned by eye (3 x 3 tiles at zoom 5, close-ups of the U2 / C8 / R5 / C3 and U4 relief
areas). Every via sits on an X-ray barrel. The numbers photo has 70 dots: the 68 vias plus TH1 / TH2.

**Type V statistics** (72-ray circle fits; the batch scripts reuse measure.py's ray-casting and circle fit):

| Reading | Median | Range | n |
|---|---|---|---|
| B.Cu ring (sanded copper) | 15.66 | 14.70-16.25 | 53 |
| B.Cu hole (rough sanded edge) | 5.21 | 3.95-6.61 | 61 |
| F.Cu green annulus edge | 14.78 | 14.35-15.55 | 31 |
| F.Cu bright edge line | 17.03 | 16.60-17.77 | 43 |
| F.Cu hole, open-looking | 6.94 | 6.51-7.23 | 42 |
| F.Cu hole, tented-looking | 8.31 | 7.55-8.83 | 17 |

- F ring: the copper is seen through the thin mask: a green annulus inside a bright line (the mask's reflection just
  outside the copper edge); the copper edge taken as their midpoint, 15.90.
- F hole: the tented-looking holes (a navy disc round a black core, through the mask film) left out of the size.
- Written: `dia` 15.8 (mean of F 15.90 and B 15.66; 0.40 mm), `drill` 6.1 (mean of F 6.94 and B 5.21). None clearly
  different; V009's B ring reads 13.86 (rms 0.32) but its F edge line and holes are normal: kept in type V, doubtful.

**F - B agreement**: 30 vias free on both faces, B ring - F ring median (+0.06, +0.09), sd (0.16, 0.17), max 0.39. The
F hole sits ~(+0.23, +0.12) from the F ring (drill registration).

**Positions**: F.Cu ring centre 61 (44 the edge-line circle, 17 the green-annulus circle where the edge line is doubled
or broken by spokes); B.Cu ring centre 4: V039 (618.4, 355.4) (F fits drifted: a light dot in the hole, a double edge
line), V052 (685.2, 433.3) and V067 (176.8, 587.2) (F reliefs leave 13 / 15 rays), V053 (376.9, 452.6) (weak F fits);
F hole centre 3: V023 (43.0, 287.0), V046 (165.8, 405.3), V057 (166.1, 476.4) (rings merged in reliefs on both faces;
they carry the ~0.2 drill offset); X-ray none.

**Vias in lands**: none overlaps a land; 19 within 3 mil of a land's box (gaps in the file header); closest V022-P3.7
0.48, V036-P3.15 0.84, V006-R5.2 0.86, V039-P3.18 1.10, V029-P3.11 1.15. On B.Cu P3's right-hand vias join their lands
by short necks.

**Not vias**: on the X-ray the dark cross-shaped bars under the die (x ~350-440, y ~275-345; elongated, no hole on
B.Cu); the bright discs at TP1 (205, 439) and near C10.1 (~181, 526) (lands without a hole). On B.Cu small pits /
pockets in the U2 relief area ~(604, 42), (613, 54), (620, 68) (no F hole, no barrel). Every numbers dot is on a via or
on TH1 / TH2.

**Doubtful**: V037 (215.3, 352.1) (the B hole plugged, a light filled disc inside the ring; F hole, B ring and barrel
present); V009 (279.7, 167.0) (the small B ring); V050 (251.4, 422.8) (first scan put it at y 427; measured 422.8).

**Build / DRC** (`draw.py S304_half --work vs304h --drc`): readback 0; DRC 137 / 0: 68 drill_out_of_range and 68
via_diameter (KiCad's default minimums 0.2032 / 0.4064 mm vs the measured 0.155 / 0.401: step 8), 1 annular_width (H1,
known). No clearance markers (no nets yet: KiCad does not check via-to-pad clearance then; hence the near-land list from
`items.py`).

**Check images** (`work\S304_half\views\vs304h\`): `chk_F.Cu.png`, `chk_B.Cu.png`, `chk_XRay.png` (whole board,
labels: every drawn via on a photo via and every photo via drawn), the scan tiles, the X-ray and numbers images with
all candidates marked, close-ups.

## The orchestrator (2026-12-02)
- The three vias placed at the F hole centre (~0.2 drill offset): left as is, below the noise.
- Ring sizes pooled across the boards after the reviews; minimum hole / via rules in step 8.
