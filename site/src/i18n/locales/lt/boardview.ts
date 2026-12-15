/**
 * Namespace `boardview`, Lietuvių (lt). Translated from ../../locales/en/boardview.ts (its comments kept): the
 * Boardview tab. Kept as they are: Boardview, KiCad, OpenBoardView, FlexBV, IPC-D-356, GND, MPN, `.brd` and `.d356`,
 * the key names (Space, Enter, Esc, F, r / R, h / v, 0, /), and what arrives as params.
 */
import type { Translation } from "../../types";

export default {
  noData: "Šioje versijoje boardview duomenų nėra.",

  /* The left panel: its name for screen readers; on its collapsed strip and inside a sentence (common:panel.* quotes
   * it, so it keeps its capital). */
  "panel.label": "Boardview valdikliai",
  "panel.view": "Rodinys",
  "panel.viewInSentence": "Rodinys",
  /* The search field: "detalė" (a part); "komponentas, …; Enter" is 230 px at 12.75 px, over the 210 px limit. */
  "search.placeholder": "detalė, grandinė, MPN; Enter",
  /* Show: three checkboxes. */
  "show.vias": "perkojos",
  "show.other": "kita pusė, blankiai",
  "show.labels": "žymės (komponentai, išvadų numeriai)",
  /* Orientation: the rotate buttons' tooltips (R, r: the keys), the flip buttons' names, the rotation slider's name,
   * the fit button's tooltip (0: the key). */
  "orient.ccwTitle": "pasukti (R)",
  "orient.cwTitle": "pasukti (r)",
  "orient.flipH": "Apversti horizontaliai",
  "orient.flipV": "Apversti vertikaliai",
  "orient.rotationLabel": "Pasukimas, laipsniais",
  "zoom.fitTitle": "sutalpinti (0)",
  /* The colour key (a legend, then one line per colour of the drawing). */
  "key.label": "Spalvos",
  "key.padTop": "aikštelė (viršus)",
  "key.padBottom": "aikštelė (apačia)",
  "key.noNet": "be grandinės",
  "key.selNet": "pasirinkta grandinė",
  "key.selPart": "pasirinktas komponentas / aikštelė",
  /* The boardview's files (their names are links); `.brd`, `.d356`: file types, kept as they are. */
  "files.label": "Failai",
  "files.text":
    "`.brd` atveriamas OpenBoardView, FlexBV ir kitose boardview žiūryklėse; `.d356` – plokštės IPC-D-356 grandinių sąrašas iš KiCad.",
  keys: "Vilkite, kad slinktumėte; ratuku arba suspaudimu keiskite mastelį. Klavišai: Space pusė, 0 sutalpinti, r / R pasukti, h / v apversti, + / -, rodyklės, / paieška, Esc išvalyti, F visas ekranas.",

  /* The view's name for screen readers; {board}: the board's id. */
  "view.top": "{board} boardview, viršutinė pusė",
  "view.bottom": "{board} boardview, apatinė pusė",
  /* The button on the view that shows the other side (Space: the key): its name and its tooltip. */
  "flip.toBottom": "Rodyti apatinę pusę (Space)",
  "flip.toTop": "Rodyti viršutinę pusę (Space)",
  "flip.toBottomTitle": "rodyti apatinę pusę (Space)",
  "flip.toTopTitle": "rodyti viršutinę pusę (Space)",
  /* The info line: the bottom side as seen (the top: viewer:info.top), then what this view is. */
  "info.bottom": "apatinės pusės vaizdas (iš apačios, veidrodinis)",
  "info.source": "KiCad perbraižymo boardview",
  /* The tooltip of a via under the pointer ({net}: its net, or viewer:noNet); two spaces, as the pads' tooltip. */
  "tip.via": "perkoja  {net}",

  /* The right panel: its name on its collapsed strip, inside a sentence, and for screen readers. */
  "panel.info": "Informacija",
  "panel.infoInSentence": "Informacija",
  "panel.infoLabel": "Boardview informacija",
  /* A search with several nets: the list's heading; a search with no match. {query}: what was typed. */
  "found.title": "Grandinės, atitinkančios „{query}“",
  "found.none": "Nerasta",
  "found.noneText": "Plokštėje {board} jokie komponentai, grandinės ar MPN neatitinka „{query}“.",
  /* A clicked pad's line over its net: {pad} (U2.A1), its pin's name {name}, <part/> the part's reference (a link). */
  "net.clicked": "spustelėta: komponento <part/> aikštelė {pad}",
  "net.clickedName": "spustelėta: komponento <part/> aikštelė {pad} ({name})",
  /* The net's size: {pads} = boardview:net.pads, {vias} = boardview:net.vias (the real Lithuanian forms). */
  "net.counts": "{pads}, {vias}",
  "net.pads": { one: "{count} aikštelė", few: "{count} aikštelės", many: "{count} aikštelės", other: "{count} aikštelių" },
  "net.vias": { one: "{count} perkoja", few: "{count} perkojos", many: "{count} perkojos", other: "{count} perkojų" },
  /* The net's parts table: the part's side, short. */
  "side.topShort": "viršus",
  "side.bottomShort": "apačia",
  /* A part: after its reference when it is not fitted; its rows (value, order code); the side with "(kiaurinis
   * montavimas)" ({side}: viewer:side.*); the pins table's heading. */
  "part.dnp": "(nemontuojamas)",
  "part.value": "nominalas",
  "part.orderCode": "užsakymo kodas",
  "part.sideTht": "{side} (kiaurinis montavimas)",
  "part.pins": "išvadai",
  /* A net or part the link asked for that this board lacks ({net}, {part}: as asked). */
  "notHere.net": "Šioje plokštėje nėra: grandinė {net}.",
  "notHere.part": "Šioje plokštėje nėra: komponentas {part}.",
  /* Nothing selected: the help, then the board's size. */
  hint: "Spustelėkite aikštelę arba perkoją – pamatysite grandinę (šios grandinės aikštelės kitoje pusėje rodomos punktyriniais žiedais). Spustelėkite komponentą – pamatysite jo duomenis ir išvadus. Apatinės pusės vaizdas rodomas žiūrint iš apačios (veidrodiškai apverstas). Užvedus: kas yra po žymekliu.",
  summary: "{parts}, {pads}, {nets}, {vias}.",
  "count.nets": { one: "{count} grandinė", few: "{count} grandinės", many: "{count} grandinės", other: "{count} grandinių" },
  "count.vias": { one: "{count} perkoja", few: "{count} perkojos", many: "{count} perkojos", other: "{count} perkojų" },
} satisfies Translation<"boardview", "lt">;
