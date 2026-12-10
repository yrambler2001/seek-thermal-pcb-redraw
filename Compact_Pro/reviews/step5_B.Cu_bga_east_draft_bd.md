# Board C step 5 batch 3: B.Cu BGA east drafter bd -- report (2026-11-27)

Saved by the orchestrator (the agent returns text). Opus, wave 2. File `C/decisions/tracks/B.Cu/bga_east.yaml`,
30 entries (TBD001-TBD030) for all 20 owned groups. Dogbones and land-via links are single centre-to-centre segments,
as in `bga_west.yaml` (their 0.2-3.7 degree off-45 notes are meant). Crops `work\C\views\bd\` (`chk_*.png`).

**Drawn** (raw widths)
- eastg01 (GND), 8 thin tracks: the A5-VCE002 and VCE002-A4 dogbones (necks 4.39 / 4.32); the A4-A3, A3-A2, A2-A1
  links at y ~59 (2.57-2.97); the A3-B3 vertical (2.48-2.91); A1 up, diagonal, E into VCE001 (2.60-2.98); VCE001 E
  into C20.1 (2.48-2.58).
- Thin `w 3`: eastg03 VCE003-B2 (2.42-2.97); eastg07 the C4 loop to VCE009 (2.45-3.02); eastg08 VCE007-D3
  (2.59-2.96); eastg09 D2-D1 (2.75-3.18) and D1-VCE008 (4.49); eastg13 G4-VCE017 (5.13); eastg14 G3-VCE019 (4.40);
  eastg15 E3-VCE010 (4.03); eastg16 F3-VCE012 (4.47); eastg17 F2-VCE011 (4.64); eastg18 G1-VCE013 (4.55); eastg19
  G2-VCE020 (4.76); eastg20 J5-VCE024 (4.54) and VCE024-K4 (4.65); eastg21 J4-VCE025 (4.64).
- Wide `w 9`: eastg04 C2-VCE004 (7.99); eastg06 D5-VCE006 (9.40) and VCE006-D4 (9.12); eastg22 J3-VCE026 (9.34);
  eastg23 K5-VCE028 (9.72); eastg30 the C24.2-VCE030 link (joint >= 12.9).
- eastg31 the C19.1-VCE033 link: thin `w 3`, narrowest 6.5-6.6.

**Not drawn (zones step):** the eastg01 top-edge pour (x ~701-870, y ~25-47). It joins U2.A5, A4, A3, A2 by four
vertical spokes between M-shaped dark lobes, narrowest at y 48-50: 6.65 / 6.52 / 6.84 / 6.84, centred on each ball's
x: pour joins, not tracks.

**Unsure**
- C19.1-VCE033 (846.5, 415): 6.4-6.5 design, at the "<= ~6.5 -> thin" limit: thin.
- D5 / D4-VCE006 (748, 146), (764, 145): measure wide, but not in the survey's wide list; the D5 neck ~0.8 SE of the
  drawn centre-to-centre line.
- C2-VCE004 (843, 114): 7.99 raw, the low edge of wide (the survey also wide).
- K4-VCE024 (764, 334): the centre line 3.7 degrees off 45 and up to 0.6 off the neck's axis.
- C24.2-VCE030 (766.5, 402.3): the drawn land and ring 0.06 apart; the link joins them.
- VCE001 (890.9, 38.7): both traces run at y ~38.2, 0.5 above the drawn via centre; a short 45 stub each inside the
  ring.
- C4 (772.9, 121.9): the trace axis passes 0.79 from the ball centre; a 0.8 stub to the centre.
- The D2-D1 trace to VCE007's ring (851, 148): gap 5.70-6.12 on the photo, 6.46 drawn.

**Checks**
- `draw.py C --work bd --drc`: no PROBLEM line; no clearance error involving these tracks (the known F.Cu USB pair and
  CAM_DATA3/4, the B.Cu USB0 pair, via P2_2 vs U5.6, via VIN vs C23.2, H5's edge). VCE006, VCE026, VCE028, VCE030 show
  as dangling vias (they join only on B.Cu until the GND / VDD plane zones exist).
- `trackcheck.py C B.Cu --groups` (20): 20 joined, 0 open, 0 EXTRA JOIN, 0 loose. In the area the only open groups
  are other drafters' pours (eastg29 + westg01, eastg43); eastg24 not drawn yet (wave 2, bb's).

Agent usage: ~259k tokens, 85 tool calls, ~12 min.
