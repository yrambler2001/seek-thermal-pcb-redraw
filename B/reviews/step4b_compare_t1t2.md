# Board B step 4b: comparison of the two teams' readings (netcheck.py, 2026-12-01)

Output of `tools/netcheck.py B B/netlist/team1 B/netlist/team2` (both teams 0 bookkeeping problems). **4 layer differences in total**: F.Cu 3 (C22.1 / VCW009 vs U5.7 / VCW010; VE011 / VE014 / VE018 with the big pour (team 1) or with J2.4 / J6.4 / VE023 (team 2)), B.Cu 1 (C15.2 / VW030 / VW031 with the big west pour or apart); In1-In4 the same. Settled by the third readers n3_F / n3_B.

```
== reading B/netlist/team1
  bookkeeping problems: 0
  merged: 108 connected sets; 52 join 2+ pads; 56 pads alone; 0 sets of vias only
  [67 pads, 51 vias] C1.2, C10.2, C13.1, C14.2, C15.2, C16.1, C17.1, C18.1, C19.2, C20.1, C21.2, C22.1, C24.1, C25.1, C26.1, C27.1, C28.1, C3.1, C4.1, C5.1, C6.2, C7.2, C8.2, C9.2, J1.6, J1.8, J3.1, J4.1, J5.1, J7.1, J8.1, J9.1, L3.5, L3.8, L4.1, L7.1, Q1.1, Q1.3, R22.1, R24.1, R26.1, R27.1, U1.2, U1.5, U2.A1, U2.A2, U2.A3, U2.A4, U2.A5, U2.B3, U2.B8, U2.C8, U2.D4, U2.D5, U2.G8, U2.H6, U2.J3, U2.J6, U2.K6, U3.1 ... (+58)
  [28 pads, 15 vias] C10.1, C18.2, C23.1, C24.2, C25.2, C26.2, C27.2, C6.1, C8.1, C9.1, L8.1, R10.2, R11.2, R19.1, R25.1, R3.5, R3.6, R3.7, R3.8, TP7.1, U2.C10, U2.C6, U2.E4, U2.E5, U2.F10, U2.F4, U2.K5, U6.8, VCE009, VCE027, VCE031, VCW003, VCW008, VCW015, VCW017, VCW021, VCW030, VE004, VE007, VE024, VE025, VE026, VE027
  [11 pads, 3 vias] C22.2, C7.1, L6.1, R2.5, R2.6, R2.7, R2.8, R28.1, TP9.1, U1.1, U5.8, VCW022, VW005, VW018
  [6 pads, 4 vias] J1.7, J2.1, J6.1, L1.1, L3.1, U2.E3, VCE010, VCE013, VE008, VE032
  [6 pads, 3 vias] C1.1, L1.2, L27.2, TP8.1, U4.4, U4.5, VE009, VE019, VW019
  [4 pads, 4 vias] C19.1, J1.5, R3.3, U2.B6, VCE023, VCE034, VCW012, VE030
  [4 pads, 3 vias] U2.A10, U2.J2, U2.J4, U3.8, VCE020, VCW001, VCW025
  [5 pads, 1 vias] C15.1, C3.2, R2.1, TP1.1, U3.16, VW024
  [5 pads, 1 vias] C16.2, C4.2, R2.2, TP2.1, U3.14, VW022
  [5 pads, 1 vias] C17.2, C5.2, R2.3, TP3.1, U3.2, VW013
  [4 pads, 2 vias] C28.2, Q1.2, R28.2, U3.17, VW015, VW025
  [4 pads, 2 vias] J1.10, J2.2, J6.2, L3.2, VE015, VE034
  [3 pads, 3 vias] J1.2, R3.4, U2.C4, VCE008, VCE021, VCE036
  [4 pads, 2 vias] J1.9, J2.3, J6.3, L3.3, VE017, VE033
  [3 pads, 3 vias] U2.A8, U2.J1, U3.11, VCE022, VCW005, VW020
  [3 pads, 3 vias] U2.F5, U2.K4, U3.7, VCE024, VCW023, VW006
  [4 pads, 1 vias] C11.2, R8.2, TH2.1, U2.D8, VCW013
  [4 pads, 1 vias] C13.2, L6.2, U2.D1, U2.D2, VCE007
  [4 pads, 1 vias] J2.4, J6.4, L3.4, U2.F1, VE023
  [3 pads, 2 vias] J2.5, J6.5, L4.2, VCE014, VE028
  [3 pads, 2 vias] L7.2, U2.D3, U2.F2, VCE006, VCE011
  [3 pads, 2 vias] R10.1, U2.E6, U6.2, VCW020, VE003
  [3 pads, 2 vias] R11.1, U2.D6, U6.6, VCW016, VE002
  [3 pads, 2 vias] R27.2, U2.K7, U4.2, VCW028, VE016
  [4 pads, 0 vias] C11.1, R9.1, TH1.1, U2.D9
  [3 pads, 1 vias] C12.1, R25.2, U2.B2, VCE003
  [3 pads, 1 vias] C12.2, R26.2, U2.C2, VCE004
  [4 pads, 0 vias] C14.1, L27.1, U1.3, U1.4
  [4 pads, 0 vias] C23.2, R19.2, R24.2, U4.3
  [2 pads, 2 vias] J1.3, U2.G3, VCE018, VCE030
  [2 pads, 2 vias] R3.2, U2.A6, VCE026, VCW007
  [2 pads, 2 vias] U2.B10, U2.H1, VCE019, VCW004
  [2 pads, 2 vias] U2.B7, U5.3, VCE033, VCW011
  [2 pads, 2 vias] U2.C7, U5.2, VCW014, VCW033
  [2 pads, 2 vias] U2.D7, U5.5, VCE017, VCW019
  [2 pads, 2 vias] U2.E7, U5.1, VCW018, VCW032
  [2 pads, 2 vias] U2.G1, U6.7, VCE012, VE006
  [2 pads, 2 vias] U2.K1, U3.10, VCE029, VW027
  [3 pads, 0 vias] C20.2, U2.B1, X1.1
  [3 pads, 0 vias] C21.1, U2.C1, X1.3
  [3 pads, 0 vias] J1.1, R3.1, U2.H2
  [2 pads, 1 vias] TP4.1, U3.3, VW016
  [2 pads, 1 vias] U2.A7, U5.6, VCW006
  [2 pads, 1 vias] U2.K2, U3.9, VW026
  [2 pads, 1 vias] U2.K3, U3.12, VCE028
  [2 pads, 0 vias] J1.4, U2.H3
  [2 pads, 0 vias] L3.6, U2.E1
  [2 pads, 0 vias] L3.7, U2.E2
  [2 pads, 0 vias] L8.2, U4.1
  [2 pads, 0 vias] R22.2, U2.F3
  [2 pads, 0 vias] R8.1, U2.H10
  [2 pads, 0 vias] R9.2, U2.D10
== reading B/netlist/team2
  bookkeeping problems: 0
  merged: 108 connected sets; 52 join 2+ pads; 56 pads alone; 0 sets of vias only
  [69 pads, 51 vias] C1.2, C10.2, C13.1, C14.2, C15.2, C16.1, C17.1, C18.1, C19.2, C20.1, C21.2, C22.1, C24.1, C25.1, C26.1, C27.1, C28.1, C3.1, C4.1, C5.1, C6.2, C7.2, C8.2, C9.2, J1.6, J1.8, J2.4, J3.1, J4.1, J5.1, J6.4, J7.1, J8.1, J9.1, L3.4, L3.5, L3.8, L4.1, L7.1, Q1.1, Q1.3, R22.1, R24.1, R26.1, R27.1, U1.2, U1.5, U2.A1, U2.A2, U2.A3, U2.A4, U2.A5, U2.B3, U2.C8, U2.D4, U2.D5, U2.F1, U2.G8, U2.H6, U2.J3 ... (+60)
  [28 pads, 15 vias] C10.1, C18.2, C23.1, C24.2, C25.2, C26.2, C27.2, C6.1, C8.1, C9.1, L8.1, R10.2, R11.2, R19.1, R25.1, R3.5, R3.6, R3.7, R3.8, TP7.1, U2.C10, U2.C6, U2.E4, U2.E5, U2.F10, U2.F4, U2.K5, U6.8, VCE009, VCE027, VCE031, VCW003, VCW008, VCW015, VCW017, VCW021, VCW030, VE004, VE007, VE024, VE025, VE026, VE027
  [11 pads, 3 vias] C22.2, C7.1, L6.1, R2.5, R2.6, R2.7, R2.8, R28.1, TP9.1, U1.1, U5.8, VCW022, VW005, VW018
  [6 pads, 4 vias] J1.7, J2.1, J6.1, L1.1, L3.1, U2.E3, VCE010, VCE013, VE008, VE032
  [6 pads, 3 vias] C1.1, L1.2, L27.2, TP8.1, U4.4, U4.5, VE009, VE019, VW019
  [4 pads, 4 vias] C19.1, J1.5, R3.3, U2.B6, VCE023, VCE034, VCW012, VE030
  [4 pads, 3 vias] U2.A10, U2.J2, U2.J4, U3.8, VCE020, VCW001, VCW025
  [5 pads, 1 vias] C15.1, C3.2, R2.1, TP1.1, U3.16, VW024
  [5 pads, 1 vias] C16.2, C4.2, R2.2, TP2.1, U3.14, VW022
  [5 pads, 1 vias] C17.2, C5.2, R2.3, TP3.1, U3.2, VW013
  [4 pads, 2 vias] C28.2, Q1.2, R28.2, U3.17, VW015, VW025
  [4 pads, 2 vias] J1.10, J2.2, J6.2, L3.2, VE015, VE034
  [3 pads, 3 vias] J1.2, R3.4, U2.C4, VCE008, VCE021, VCE036
  [4 pads, 2 vias] J1.9, J2.3, J6.3, L3.3, VE017, VE033
  [3 pads, 3 vias] U2.A8, U2.J1, U3.11, VCE022, VCW005, VW020
  [3 pads, 3 vias] U2.F5, U2.K4, U3.7, VCE024, VCW023, VW006
  [4 pads, 1 vias] C11.2, R8.2, TH2.1, U2.D8, VCW013
  [4 pads, 1 vias] C13.2, L6.2, U2.D1, U2.D2, VCE007
  [3 pads, 2 vias] J2.5, J6.5, L4.2, VCE014, VE028
  [3 pads, 2 vias] L7.2, U2.D3, U2.F2, VCE006, VCE011
  [3 pads, 2 vias] R10.1, U2.E6, U6.2, VCW020, VE003
  [3 pads, 2 vias] R11.1, U2.D6, U6.6, VCW016, VE002
  [3 pads, 2 vias] R27.2, U2.K7, U4.2, VCW028, VE016
  [4 pads, 0 vias] C11.1, R9.1, TH1.1, U2.D9
  [3 pads, 1 vias] C12.1, R25.2, U2.B2, VCE003
  [3 pads, 1 vias] C12.2, R26.2, U2.C2, VCE004
  [4 pads, 0 vias] C14.1, L27.1, U1.3, U1.4
  [4 pads, 0 vias] C23.2, R19.2, R24.2, U4.3
  [2 pads, 2 vias] J1.3, U2.G3, VCE018, VCE030
  [2 pads, 2 vias] R3.2, U2.A6, VCE026, VCW007
  [2 pads, 2 vias] U2.B10, U2.H1, VCE019, VCW004
  [2 pads, 2 vias] U2.B7, U5.3, VCE033, VCW011
  [2 pads, 2 vias] U2.C7, U5.2, VCW014, VCW033
  [2 pads, 2 vias] U2.D7, U5.5, VCE017, VCW019
  [2 pads, 2 vias] U2.E7, U5.1, VCW018, VCW032
  [2 pads, 2 vias] U2.G1, U6.7, VCE012, VE006
  [2 pads, 2 vias] U2.K1, U3.10, VCE029, VW027
  [3 pads, 0 vias] C20.2, U2.B1, X1.1
  [3 pads, 0 vias] C21.1, U2.C1, X1.3
  [3 pads, 0 vias] J1.1, R3.1, U2.H2
  [2 pads, 1 vias] TP4.1, U3.3, VW016
  [2 pads, 1 vias] U2.A7, U5.6, VCW006
  [2 pads, 1 vias] U2.B8, U5.7, VCW010
  [2 pads, 1 vias] U2.K2, U3.9, VW026
  [2 pads, 1 vias] U2.K3, U3.12, VCE028
  [2 pads, 0 vias] J1.4, U2.H3
  [2 pads, 0 vias] L3.6, U2.E1
  [2 pads, 0 vias] L3.7, U2.E2
  [2 pads, 0 vias] L8.2, U4.1
  [2 pads, 0 vias] R22.2, U2.F3
  [2 pads, 0 vias] R8.1, U2.H10
  [2 pads, 0 vias] R9.2, U2.D10
== comparison B/netlist/team1 vs B/netlist/team2
  F.Cu: 2 groups of team1 split by team2, 1 the other way
    team1 joins: [U5.7, VCW010]  |  [C22.1, VCW009]
    team1 joins: [U5.4, VCE001, VCE025, VCE032, VCE035, VCW031, VE001, VE005, VE010, VE012, VE013, VE021 ... (+3)]  |  [VE011, VE014, VE018]
    team2 joins: [J2.4, J6.4, VE023]  |  [VE011, VE014, VE018]
  In1.Cu: same
  In2.Cu: same
  In3.Cu: same
  In4.Cu: same
  B.Cu: 1 groups of team1 split by team2, 0 the other way
    team1 joins: [C16.1, C17.1, C28.1, C3.1, C4.1, C5.1, J3.1, Q1.1, Q1.3, VW003, VW007, VW009 ... (+5)]  |  [C15.2, VW030, VW031]
  merged nets: 1 nets of team1 split by team2, 1 the other way
  layer differences in total: 4
```
