/**
 * Namespace `boardview`, magyar. Translated from ../../locales/en/boardview.ts (keep its comments' meaning; you may
 * translate them): the Boardview tab. Keep as they are: Boardview, KiCad, OpenBoardView, FlexBV, IPC-D-356, GND, MPN,
 * `.brd` and `.d356`, the key names (Space, Enter, Esc, F, r / R, h / v, 0, /), and what arrives as params. No "a" /
 * "az" before a param.
 */
import type { Translation } from "../../types";

export default {
  noData: "Ebben a változatban nincsenek Boardview-adatok.",

  /* The left panel: its name for screen readers; its name on its collapsed strip and inside a sentence. */
  "panel.label": "Boardview-vezérlők",
  "panel.view": "Nézet",
  "panel.viewInSentence": "nézet",
  /* The search field (Enter: the key). */
  "search.placeholder": "alkatrész, hálózat, MPN; Enter",
  /* Show: three checkboxes. */
  "show.vias": "viák",
  "show.other": "a másik oldal, halványan",
  "show.labels": "feliratok (alkatrészek, lábszámok)",
  /* Orientation: the rotate buttons' tooltips (R, r: the keys), the flip buttons' names for screen readers, the
   * rotation slider's name for screen readers, the fit button's tooltip (0: the key). */
  "orient.ccwTitle": "forgatás (R)",
  "orient.cwTitle": "forgatás (r)",
  "orient.flipH": "Tükrözés balra-jobbra",
  "orient.flipV": "Tükrözés fel-le",
  "orient.rotationLabel": "Forgatás, fok",
  "zoom.fitTitle": "teljes (0)",
  /* The colour key (a legend, then one line per colour of the drawing). */
  "key.label": "Színek",
  "key.padTop": "forrszem (felső)",
  "key.padBottom": "forrszem (alsó)",
  "key.noNet": "nincs hálózat",
  "key.selNet": "kijelölt hálózat",
  "key.selPart": "kijelölt alkatrész / forrszem",
  /* The boardview's files (their names are links); `.brd`, `.d356`: file types, kept as they are. */
  "files.label": "Fájlok",
  "files.text":
    "A `.brd` megnyitható OpenBoardView-ban, FlexBV-ben és más Boardview-megjelenítőkben; a `.d356` a panel KiCad által exportált IPC-D-356 hálózatlistája.",
  keys: "Húzással mozgatás, görgővel vagy csippentéssel nagyítás. Billentyűk: Space oldal, 0 teljes, r / R forgatás, h / v tükrözés, + / -, nyilak, / keresés, Esc törlés, F teljes képernyő.",

  /* The view's name for screen readers; {board}: the board's id. */
  "view.top": "Boardview: {board}, felső oldal",
  "view.bottom": "Boardview: {board}, alsó oldal",
  /* The button on the view that shows the other side (Space: the key): its name for screen readers and its tooltip;
   * its text is the side's word (viewer:side.*). */
  "flip.toBottom": "Az alsó oldal megjelenítése (Space)",
  "flip.toTop": "A felső oldal megjelenítése (Space)",
  "flip.toBottomTitle": "az alsó oldal megjelenítése (Space)",
  "flip.toTopTitle": "a felső oldal megjelenítése (Space)",
  /* The info line: the bottom side as seen (the top: viewer:info.top), then what this view is. */
  "info.bottom": "alulnézet (alulról nézve, tükrözve)",
  "info.source": "a KiCad-újrarajzolás Boardview-ja",
  /* The tooltip of a via under the pointer ({net}: its net, or viewer:noNet); two spaces, as the pads' tooltip. */
  "tip.via": "via  {net}",

  /* The right panel: its name on its collapsed strip, inside a sentence, and for screen readers. */
  "panel.info": "Info",
  "panel.infoInSentence": "info",
  "panel.infoLabel": "Boardview-info",
  /* A search with several nets: the list's heading; a search with no match. {query}: what was typed. */
  "found.title": "A keresésnek megfelelő hálózatok: „{query}”",
  "found.none": "Nincs találat",
  "found.noneText": "Egyetlen alkatrész, hálózat vagy MPN sem felel meg ennek: „{query}” ({board}).",
  /* A clicked pad's line over its net: {pad} (U2.A1), its pin's name {name}, <part/> the part's reference (a link). */
  "net.clicked": "kattintott forrszem: {pad}, alkatrész: <part/>",
  "net.clickedName": "kattintott forrszem: {pad} ({name}), alkatrész: <part/>",
  /* The net's size: {pads} = boardview:net.pads, {vias} = boardview:net.vias. Hungarian says the noun after a number
   * in the singular: both forms read the same. */
  "net.counts": "{pads}, {vias}",
  "net.pads": { one: "{count} forrszem", other: "{count} forrszem" },
  "net.vias": { one: "{count} via", other: "{count} via" },
  /* The net's parts table: the part's side, short. */
  "side.topShort": "felső",
  "side.bottomShort": "alsó",
  /* A part: after its reference when it is not fitted; its rows (value, order code); the side with "(furatszerelt)"
   * ({side}: viewer:side.*); the pins table's heading. */
  "part.dnp": "(nincs beültetve)",
  "part.value": "érték",
  "part.orderCode": "rendelési kód",
  "part.sideTht": "{side} (furatszerelt)",
  "part.pins": "lábak",
  /* A net or part the link asked for that this board lacks ({net}, {part}: as asked). */
  "notHere.net": "Nincs ezen a panelen: {net} hálózat.",
  "notHere.part": "Nincs ezen a panelen: {part} alkatrész.",
  /* Nothing selected: the help, then the board's size. */
  hint:
    "Kattintson egy forrszemre vagy viára: a hálózata (a másik oldalon lévő forrszemei szaggatott gyűrűként látszanak). Kattintson egy alkatrészre: az adatai és a lábai. Az alulnézet alulról nézve látszik (balra-jobbra tükrözve). Rámutatás: ami a mutató alatt van.",
  summary: "{parts}, {pads}, {nets}, {vias}.",
  "count.nets": { one: "{count} hálózat", other: "{count} hálózat" },
  "count.vias": { one: "{count} via", other: "{count} via" },
} satisfies Translation<"boardview", "hu">;
