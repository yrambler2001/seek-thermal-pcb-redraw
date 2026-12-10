# Board B step 4b: reader n2_3 (team 2, In3.Cu) (2026-12-01)

Opus; ~224k tokens, 123 tool calls. The reader's final report, saved by the orchestrator. File
`B/netlist/team2/In3.Cu.yaml`: **13 groups, 112 isolated** (all 139); `netcheck.py --layer In3.Cu` 0 problems. Crops
`work\B\views\n2_3\`. (`measure.py` takes no `--work`: run without; the registration applies anyway.)

In3 has no pour or plane, only traces. The pale green cloudy patches (criss-cross texture) are exposed glass weave: RGB
168 / 201 / 170 vs copper 226 / 225 / 210.

Groups (plain traces): g01 VCW005 - VW020; g02 VCW013 - TH2.1 (the only copper leaving TH2's large pad, from its NE
side); g03 VCW004 - VCE019; g04 VCW007 - VCE026; g05 VCW011 - VCE033; g06 VCW012 - VCE034 - VCE023 (T-junction at (841,
322), zoom 20; branch east to VCE023); g07 VCW014 - VCW033; g08 VCW018 - VCW032; g09 VCW023 (the via at U2's centre) -
VCE024; g10 VCE008 - VCE036; g11 VCE006 - VCE011 (short vertical link); g12 VCE014 - VE028 (the one wide trace, ~10.5
edge to edge); g13 VE020 - VE021. Isolated: the other 112 vias (bare barrel, no pad, no trace).

Doubtful, all read not joined (clean continuous gaps): (928, 327) VCE023's pad (g06) and VCE026's (g04) ~3.5 apart
(3.45 at x 928, 4.4 at 932, 6.3 at 924); (575, 78) VCW004's pad (g03) ~4 above g01's trace (3.8-4.8); (598, 57) g03's
trace ~3-4 above VCW005's pad (g01), judged at high zoom, not measured.
