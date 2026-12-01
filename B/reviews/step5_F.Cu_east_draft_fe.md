# Board B step 5: F.Cu east drafter fe (2026-12-01)

Opus; ~312k tokens, 130 tool calls. The drafter's final report, saved by the orchestrator. File
`B/decisions/tracks/F.Cu/east.yaml`, 16 entries TFE001-TFE016. Every point and width measured with `measure.py cut`,
checked over the photo with the overlay.

Per group:
- g31 J2.1-VCE013: one short link, mid w 7.48 (narrowest 7.86 raw).
- g32 (USB_DM): thin 4.33 (raw 3.67-4.94): J2.2 top -> VE015, and J2.2 bottom -> J6.2; the lower trace runs straight
  past VE034's west side, so VE034 joins it by a short stub (TFE004).
- g33 (USB_DP): thin (raw 3.95-5.05): J2.3 top -> VE017, and J2.3 bottom -> J6.3; that trace passes VE033's east side,
  a stub (TFE007) joins the via.
- g34 (USB0_ID): thin: J2.4 -> VE023 (raw 3.87-4.67) and the short VE023 -> J6.4 link (narrowest 4.38 raw).
- g35 J2.5-VCE014: mid (narrowest 7.94 raw).
- g36 VE008-J6.1: mid (narrowest 8.16 raw; up to 12.1 in the flares).
- g37 VE028-J6.5: **wide w 9.84**, not mid: narrowest 10.42 raw (10.22 design) -> wide by the very-short-link rule.
- g39 VCE018-VCE030, g40 VCE021-VCE036, g41 VCE023-VE030: thin (raw 3.95-4.79).
- g17: only the VCE032 -> U5.4 link is a track, mid (narrowest 8.15 raw).

Left for the zones step: g17 (the big ring pour) except that link: the N3 diagonal strip (x+y ~1611.5 -> x ~1246.5 ->
VE036), the necks, the strip x 805-818 to VCE025, the VE014 / VE018 column, the finger ~(905-935, 397-405), every
spoke. g38 (VCE016, VE031): all pour: the arm up to VCE016 reads 9-26 wide (not a constant-width trace); VCE016 joins
it by one S spoke-like neck (5.8-6.1 raw), VE031 thermal.

Unsure:
- VE028-J6.5 class: the brief listed it with the mid links, but no reading is below 10.4 raw: drawn wide.
- Near J2 (932-952, 171-219): the traces leave J2.2 / J2.3 at the lands' outer corners: a 45-deg jog over the photo's
  flare plus a stub inside each land to its centre.
- VE033 / VE034 (~1204-1229, 370-410): the trunks pass the vias 7.2 / 7.45 from their centres: each trunk straight on
  its measured line, each via joined by a stub (KiCad joins a via only at a track end).
- g34 at VE023 (1127.7, 272.08): the run passes 2.4 from the via centre: ends inside the ring.
- g32 below J2 (938.2, 225-266): 3.67-4.10 raw, no visible step: kept thin.
- The reading's doubt spot (1213-1219, 402-408): a clean dark gap, 5.23 raw.

Checks: `draw.py B --work fe --drc` no PROBLEM line, readback 0; off-45: 8 segments, all <= 0.02 deg (rounding). DRC 97
clearance: 68 between g32 and g33 (USB DM / DP, drawn gaps 4.30-4.82; the photo's raw gaps 3.81-5.23, e.g. 4.12 at
(942.5, 238), 3.81 at (1237-1247, 352-357), 4.32 at (1145, 410.8): faithful); 17 U3's land gaps; 12 not these tracks
(11 inner-layer track-to-via, one VCE023-VCE026 via-to-via). Dangling tracks: two at U3 (302.5, ~347), not these.
trackcheck: 10 groups joined (g31-g37, g39-g41), g17 open (pour), g38 not drawn (pour), 0 extra joins, 0 loose.
