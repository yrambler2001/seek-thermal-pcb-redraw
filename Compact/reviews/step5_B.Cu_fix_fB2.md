# Board B step 5: fixer fB2 (east B.Cu) (2026-12-01)

Opus; ~183k tokens, 56 tool calls. The fixer's final report, saved by the orchestrator. Build `--work fB2`; check images
`work/B/views/fB2/` (w1_tbe009, w2_tbe010, w3_tbd010, fw1_ve012, fd1_usb, vbus_tbf001).

All five findings applied; its own measurements agreed with each. No point moved; widths changed and two traces split.

- **D-W1** (`mid_east.yaml`, TBE009 TDO_SWO): split at the bend (881.55, 318.52): TBE009 (U2.H3 -> bend) `w 4.33 -> 3.94`
  (~3.6 raw; medians of the six runs 4.03 (still in the ball's flare), 3.68, 3.79, 3.55, 3.46, 3.60; 55 cuts); the rest,
  bend -> J1.4, new **TBE029** `w 4.33` (4.11-4.27 raw medians, 30 cuts; the step right at the bend).
- **D-W2** (TBE010 TCK_SWCLK): split at (906.95, 287.51): TBE010 (U2.H2 -> there) `w 3.94` (diagonal 3.56 raw, the y
  287.51 run 3.62; 24 cuts); the rest new **TBE030** `w 4.33` (the jog into the vertical 4.4-5.1: the curve's flare; the x
  911.99 run 4.06, the y 361.39 run 4.12, medians). TBE011 (R3.1's branch) still ends on TBE030's y 361.39 run at x
  947.105 (note added).
- **D-W3** (`bga_east.yaml`, TBD010 VSSA dogbone U2.C2 -> VCE004): `w 9.84 -> 7.48`, path unchanged; cuts every 0.25 mil
  along the neck: narrowest 7.94-8.16 raw = 8.14-8.36 design (mid band).
- **F-W1** (`far_east.yaml`, TBF011): deleted, the brief's comment line in its place; the VE012-VE013 bar reads 14.86-15.53
  raw (ring height) and east of VE013 widens without an edge (17.7, 19.1, 20.3, 24.7) into U4's GND pour.
- **F-D1 + VBUS** (`far_east.yaml`): TBF020 (USB_DP_CONN) / TBF021 (USB_DM_CONN) `w 4.33 -> 3.94` (~3.8 raw away from the
  flares: medians 3.75, 3.76, 3.82, 3.69 over 35 cuts; centrelines within 0.2 at 3-13 cuts per segment; photo gap
  4.96-5.23 raw = 4.76-5.03 design, drawn now 4.77); TBF001 (VBUS) `w 5.6 -> 5.51` (15 cuts, mean 5.29 raw = 5.49 design).
  The file's header still said "w 5.6" (updated by the orchestrator).

Checks: `draw.py B --work fB2 --drc`: no PROBLEM line, no off-45 note for a changed entry; the USB pair still 5
clearance items (as in `rv5b`), the drawn gap now 0.1212 mm (4.77 mil, was 4.38) = the photo, still under the 5-mil
rule: the original's tight spot. No new clearance error, short or dangling track with these entries; new only the
expected unconnected VE012 - VE013 (U4's pour, step 6). trackcheck box 740 0 1384 473: 60 joined (= `rv5b`), 0 EXTRA
JOIN, 0 loose; eastg54 now "not drawn yet" (its only track was TBF011; joined in step 6). Overlays: the width steps at
TBE009 / TBE010's bends, TBD010 inside the neck's narrowest part, no track on the VE012-VE013 bar, the USB pair's and
VBUS's edges on the copper.
