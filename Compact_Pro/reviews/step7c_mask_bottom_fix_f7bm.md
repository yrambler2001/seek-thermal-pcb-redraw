# Board C step 7c: bottom mask fixer f7bm (2026-11-29)

Opus; ~243k tokens, 120 tool calls. The fixer's final report (saved by the orchestrator). W1-W7 of r7bm fixed (private
build `f7bm`: no PROBLEM line, readback 0). Photo frame unless "design" (design = photo + (1.54, -0.48)); B.Mask `--ch s
--thr 115`.

- **W1 U4's window (GMB03)**: the old top (187.3) was the cream pour edge above; the window's own edge 189.20 (18 points,
  rms 0.17; the gray-220 reading over the EP agrees) -> top 186.82 -> **188.72 design** (the EP's opening sticks 0.34
  above it: noise).
- **W2 R2's left webs (GMB10)**: on the +2V8 bar the webs are mask over copper; the copper ends 152.3-152.8 -> the three
  webs end at **x 154.3 design** (were 143.24 / 142.94 / 141.64).
- **W3 U6's right window (GMB05)**: the mask tongue's tip x 1118.05 at y 92.4-97.6 (1121.1 elsewhere) -> a 10-point
  rounded notch, 1.3 clear of U6.7's land end.
- **W4 L2 / L5**: both `ARRAY0804` footprints `mask: 0` (was 3.3); the windows re-measured within ~0.3; every land inside.
- **W5 the C5.2 | C16.1 and C17.2 | C4.1 webs**: y 263.0-267.56 / 263.0-267.93 (median of 5-6 profiles); the four pads
  `mask_pads` 0 and drawn as shapes **GMB12-GMB15** (the 3.0 rectangle, r 3 corners, only the facing side moved: C5.2
  bottom 262.53, C17.2 bottom 262.52, C16.1 top 267.08, C4.1 top 267.445 design).
- **W6 J1.1**: an octagon (left 941.65, right 975.1, top 379.32, bottom ~403.8; chamfer legs 6.4-6.8 top / 4.6-4.85
  bottom) -> **GMB16**, J1.1's own opening 0.
- **W7 J1's class**: re-measured on both photos with the 0402 calibration (0402s 2.88 / 2.98 vs drawn 3.0; J1.2-J1.10
  2.96 / 3.10; every side 2.4-3.6) -> `PADS2x5_P50_BE.yaml` **mask 1.9 -> 3.0**.

maskcheck OPEN+ before -> after: U4 460 -> 301, R2 1005 -> 969, U6 right 403 -> 367 (the 154 spot gone), L5 1090 -> 959,
L2 719 -> 581, the 0402 webs 816 -> 626, J1.1 32 -> 199 and J1 rest 500 -> 1283 (larger openings over bare laminate read
as mask on C, as on every 0402; the crops show the outlines on the photo's edges). DRC 406 (solder-mask bridges at
KiCad's per-type cap 199 before and after; the readback check: 201 opening areas, 11 expose more than one net = the 11
windows). Doubtful: W5 / W6 may sit ~0.4 lower (noise); J1.1's bottom +-0.5 (the TDI trace below). Incident: the first
part-file edits lost the space after `note:` (bottom_west / bottom_east unreadable for a few minutes; fixed). Crops
`work\C\views\f7bm\`.
