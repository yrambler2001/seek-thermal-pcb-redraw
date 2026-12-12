# Board C step 8: fixer f8a (2026-11-29)

Opus; ~186k tokens, 68 tool calls. The fixer's final report (saved by the orchestrator). Findings r8r W1 / W2, r8m W1;
each re-measured on the photos (the reviewers confirmed each time).

1. **In3 VW014 (40.2, 261.3), S spoke (r8r W1)**: `J3002` (`joins/in3.yaml`) 3.2 -> 6.7 (all four spokes now one value
   6.7). Inner half (cuts r 9.2-11.45): 6.1 / 5.3 / 7.0 / 6.3 design (5.3 beside a speck), centred on the via; both leaves
   at their standard places. The narrowing only on the outer half and only on its SW side (SE edge x 43.8-44.3; SW edge
   pulled back to 39.3-40.0 under a dark grey wedge, a brown diagonal streak across the spoke): a mark, not the width.
2. **In3 VE036 (1216.6, 411.4), S spoke (r8r W2)**: `J3023` 5.35 -> 6.7. Mid-gap (r 11.85-14.85) outer copper edges 6.3 /
   7.3 / 7.2 / 6.6 / 6.9 design, centred; scratch lines split some cuts. Doubtful: near the ring (r 10.35-10.85) 5.25 /
   5.7 at a blurred edge (the earlier fixer fz3a's 5.35 came from that cut): one local spot.
3. **U3's 3D model (r8m W1)**: `footprints/SENSOR_23P_P0.24.yaml` model offset (-122.38, -5.09) -> (-116.93, +1.76) mil
   (-2.970 / +0.0447 mm); rotation, scale and the user's 6.00 x 5.00 x 1.6 mm unchanged. The four etched L marks on F.Cu
   (2-3 places per arm): frame 5.12 x 6.00 mm centred (196.42, 304.25) (reviewer: (196.5, 304.25)). GLB: the model's
   centre there, 5.000 x 6.000 x 1.600 mm on the top surface, touching no land; the render shows the body evenly over the
   marks. On the fitted-sensor photo (F.Mask@3Top2) the die reads ~(193, 307.5) by eye (~3 mil off: likely parallax of
   the die's top 1.6 mm above the board in stitched photos); the marks on the board decided.

**Self-check:** `draw.py C --work f8a --no-photos --drc`: no PROBLEM line, readback 0; DRC 0 / 0 / 3 excluded;
trackcheck unchanged (F.Cu 48, In1 1, In2 13, In3 14 (2 loose = Z304 / Z305), In4 2, B.Cu 119 joined, 0 open, 0 extra).
Each entry noted `FIXER f8a (2026-11-29, ...)`.

Crops `work/C/views/f8a/`: `vw014_photo_drawn.png`, `ve036_photo_drawn.png`, `vw014_s_nogrid.png`, `vw014_s_z20.png`,
`ve036_s_nogrid.png`, `vw014_before.png`, `ve036_before.png`, `u3_photo_render.png`, `u3_render_after.png`,
`u3_3top2.png`.
