/**
 * Namespace `boardview`, Latviešu (lv). Translated from ../../locales/en/boardview.ts (its comments kept): the
 * Boardview tab. Kept as they are: Boardview, KiCad, OpenBoardView, FlexBV, IPC-D-356, GND, MPN, `.brd` and `.d356`,
 * the key names (Space, Enter, Esc, F, r / R, h / v, 0, /), and what arrives as params.
 */
import type { Translation } from "../../types";

export default {
  noData: "Šajā būvējumā nav boardview datu.",

  /* The left panel: its name for screen readers; on its collapsed strip and inside a sentence (common:panel.* quotes
   * it, so it keeps its capital). */
  "panel.label": "Boardview vadīklas",
  "panel.view": "Skats",
  "panel.viewInSentence": "Skats",
  /* The search field (Enter: the key). */
  "search.placeholder": "komponents, tīkls, MPN; Enter",
  /* Show: three checkboxes. */
  "show.vias": "pārejas",
  "show.other": "otra puse, blāvi",
  "show.labels": "uzraksti (komponenti, izvadu numuri)",
  /* Orientation: the rotate buttons' tooltips (R, r: the keys), the flip buttons' names, the rotation slider's name,
   * the fit button's tooltip (0: the key). */
  "orient.ccwTitle": "pagriezt (R)",
  "orient.cwTitle": "pagriezt (r)",
  "orient.flipH": "Apgriezt horizontāli",
  "orient.flipV": "Apgriezt vertikāli",
  "orient.rotationLabel": "Pagrieziens, grādos",
  "zoom.fitTitle": "ietilpināt (0)",
  /* The colour key (a legend, then one line per colour of the drawing). */
  "key.label": "Krāsas",
  "key.padTop": "kontaktlaukums (augša)",
  "key.padBottom": "kontaktlaukums (apakša)",
  "key.noNet": "bez tīkla",
  "key.selNet": "atlasītais tīkls",
  "key.selPart": "atlasītais komponents / kontaktlaukums",
  /* The boardview's files (their names are links); `.brd`, `.d356`: file types, kept as they are. */
  "files.label": "Faili",
  "files.text":
    "`.brd` atveras OpenBoardView, FlexBV un citos boardview skatītājos; `.d356` ir plates IPC-D-356 tīklu saraksts no KiCad.",
  keys: "Velciet, lai pārvietotu; ritenītis vai savilkšana – tālummaiņa. Taustiņi: Space puse, 0 ietilpināt, r / R pagriezt, h / v apgriezt, + / -, bultiņas, / meklēt, Esc notīrīt, F pilnekrāna režīms.",

  /* The view's name for screen readers; {board}: the board's id. */
  "view.top": "{board} boardview, augšpuse",
  "view.bottom": "{board} boardview, apakšpuse",
  /* The button on the view that shows the other side (Space: the key): its name and its tooltip. */
  "flip.toBottom": "Rādīt apakšpusi (Space)",
  "flip.toTop": "Rādīt augšpusi (Space)",
  "flip.toBottomTitle": "rādīt apakšpusi (Space)",
  "flip.toTopTitle": "rādīt augšpusi (Space)",
  /* The info line: the bottom side as seen (the top: viewer:info.top), then what this view is. */
  "info.bottom": "apakšpuses skats (no apakšas, spoguļattēlā)",
  "info.source": "KiCad pārzīmējuma boardview",
  /* The tooltip of a via under the pointer ({net}: its net, or viewer:noNet); two spaces, as the pads' tooltip. */
  "tip.via": "pāreja  {net}",

  /* The right panel: its name on its collapsed strip, inside a sentence, and for screen readers. */
  "panel.info": "Informācija",
  "panel.infoInSentence": "Informācija",
  "panel.infoLabel": "Boardview informācija",
  /* A search with several nets: the list's heading; a search with no match. {query}: what was typed. */
  "found.title": "Tīkli, kas atbilst „{query}“",
  "found.none": "Nav atrasts",
  "found.noneText": "Platē {board} neviens komponents, tīkls vai MPN neatbilst „{query}“.",
  /* A clicked pad's line over its net: {pad} (U2.A1), its pin's name {name}, <part/> the part's reference (a link). */
  "net.clicked": "noklikšķināts: komponenta <part/> kontaktlaukums {pad}",
  "net.clickedName": "noklikšķināts: komponenta <part/> kontaktlaukums {pad} ({name})",
  /* The net's size: {pads} = boardview:net.pads, {vias} = boardview:net.vias (the real Latvian forms). */
  "net.counts": "{pads}, {vias}",
  "net.pads": { zero: "{count} kontaktlaukumu", one: "{count} kontaktlaukums", other: "{count} kontaktlaukumi" },
  "net.vias": { zero: "{count} pāreju", one: "{count} pāreja", other: "{count} pārejas" },
  /* The net's parts table: the part's side, short. */
  "side.topShort": "augša",
  "side.bottomShort": "apakša",
  /* A part: after its reference when it is not fitted; its rows (value, order code); the side with "(caurejošais)"
   * ({side}: viewer:side.*); the pins table's heading. */
  "part.dnp": "(nav montēts)",
  "part.value": "vērtība",
  "part.orderCode": "pasūtījuma kods",
  "part.sideTht": "{side} (caurejošais)",
  "part.pins": "izvadi",
  /* A net or part the link asked for that this board lacks ({net}, {part}: as asked). */
  "notHere.net": "Šajā platē nav: tīkls {net}.",
  "notHere.part": "Šajā platē nav: komponents {part}.",
  /* Nothing selected: the help, then the board's size. */
  hint: "Noklikšķiniet uz kontaktlaukuma vai pārejas, lai redzētu tīklu (šī tīkla kontaktlaukumi otrā pusē redzami kā raustīti gredzeni). Noklikšķiniet uz komponenta, lai redzētu tā datus un izvadus. Apakšpuses skats ir redzams no apakšas (spoguļattēlā). Uzvirzot: kas ir zem rādītāja.",
  summary: "{parts}, {pads}, {nets}, {vias}.",
  "count.nets": { zero: "{count} tīklu", one: "{count} tīkls", other: "{count} tīkli" },
  "count.vias": { zero: "{count} pāreju", one: "{count} pāreja", other: "{count} pārejas" },
} satisfies Translation<"boardview", "lv">;
