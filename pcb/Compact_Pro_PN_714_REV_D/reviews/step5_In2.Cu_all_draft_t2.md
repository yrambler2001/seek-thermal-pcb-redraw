# Board C step 5 batch 1: In2.Cu drafter t2 -- report (2026-11-27)

Saved by the orchestrator (the agent returns text). Opus. File `C/decisions/tracks/In2.Cu/all.yaml`, 12 entries
(T2001-T2012) for 11 of its 13 groups; the other two are pour (zones step). Crops `work\C\views\t2\`.

**Drawn** (raw widths; In2 design = raw - 0.5)

| group | net | path | raw width | class |
|---|---|---|---|---|
| i2g02 | SHUTTER_A | TH2 pad -> VW001 | 2.8-4.5 | thin `w 3` |
| i2g03 | P1_14 | VW024 -> VCW026 | 2.9-4.4 | thin |
| i2g04 | SPIFI_MISO | VCW010 -> VCW037 | 2.7-3.9 | thin |
| i2g05 | SPIFI_CS | VCW013 -> VCW036 | 2.5-4.0 | thin |
| i2g06 | SPIFI_SIO2 | VCW008 -> VCE032 | 2.7-4.6 | thin |
| i2g07 | RESET_N | VCW009 -> VCE033, branch from VCE023 ending on it at (835.63, 325.64) | 2.6-4.0 | thin |
| i2g08 | TMS_SWDIO | VCE009 -> VCE035 | 2.6-4.2 | thin |
| i2g09 | DBGEN | VCW004 -> VCE027 | 2.9-4.5 | thin |
| i2g11 | USB0_VSSA | VCE007 -> VCE011 | 3.25-4.1 | thin |
| i2g12 | USB_GND_CONN | VCE015 -> VE028 | 8.7-10.0 (mean ~9.3) | wide `w 9` |
| i2g13 | VIN | VE009 -> VE022 | 9.3-10.1 (mean ~9.6) | wide `w 9` |

**Not drawn (zones step)**
- i2g01: the main pour, all 25 members (spokes and broad necks; VCE031's neck at (798-806, 408-420) the clearest).
- i2g10: the pour island inside the DBGEN loop (VCE002 by its pad's link at (763-775, 72-80), VCE016 by spokes).
- No plain trace leaves either pour.

**Places to look at**
- Wide-trace angles (the main doubt): the diagonals of i2g12 / i2g13 read ~1 deg flatter than 45 (43.8-43.9 deg;
  three runs agree, line fits clean, residuals <= 0.13, both edges confirm). Drawn at the measured angle: `draw.py`
  lists 3 off-45 segments, all intended. On a strict 45-degree line they would sit up to 0.55-0.7 off the photo's
  centreline; the notes give ready 45-degree corner coordinates.
- TH2 end (468.5, 369.1): a first end 25.5 from TH2's centre did not connect (KiCad dropped the inner pad, a dangling
  track); the trace now ends on its own axis 19 from the centre, inside the hole radius, which connects (the axis passes
  0.25 from the centre).
- Two ends do not name their via: VCW008 (the axis passes 0.49 from the centre: starts at the nearest axis point);
  VCE007 (0.3 W of the straight line to VCE011).
- Small shifts to reach via centres (0.14-0.45): VCW037, VCW013, VCE032 and others (in the notes).
- Gap at VCE002 (756.5, 74.3) to the DBGEN trace: photo 4.96 design, drawn 5.33.
- VE016 (1212.6, 214.4) next to the VIN trace's vertical run: no DRC error.
- Scratches skipped: (320, 420) (in the brief), x 557 / 576 / 586 at y 311, y 186 at x 741, x 832 / 872 at y 59, y 228 /
  246 / 264 at x 772.
- The RESET_N horizontal run reads y 122.05 (the reading's note ~120): the measured value used.

**Checks**
- `draw.py C --work t2 --drc`: nothing for the file except the intended off-45 notes; readback 0 differences. DRC: no
  clearance error, short or dangling track of t2's; only the 3 known items (via P2_2 vs U5.6, via VIN vs C23.2, H5's
  edge).
- `trackcheck` (own groups and the whole layer): 11 joined, i2g01 / i2g10 not drawn (pours), 0 extra joins, 0 loose.
- Every trace looked at over the photo with the overlay.

Agent usage: ~315k tokens, 149 tool calls, ~18 min.
