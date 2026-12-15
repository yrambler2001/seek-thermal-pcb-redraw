/**
 * Namespace `boardview`, eesti. Translated from ../../locales/en/boardview.ts (keep its comments' meaning; you may
 * translate them): the Boardview tab. Keep as they are: Boardview, KiCad, OpenBoardView, FlexBV, IPC-D-356, GND, MPN,
 * `.brd` and `.d356`, the key names (Space, Enter, Esc, F, r / R, h / v, 0, /), and what arrives as params.
 */
import type { Translation } from "../../types";

export default {
  noData: "Selles järgus pole Boardview-andmeid.",

  /* The left panel: its name for screen readers; its name on its collapsed strip and inside a sentence. */
  "panel.label": "Boardview-vaate juhtelemendid",
  "panel.view": "Vaade",
  "panel.viewInSentence": "Vaade",
  /* The search field (Enter: the key). */
  "search.placeholder": "komponent, võrk või MPN; Enter",
  /* Show: three checkboxes. */
  "show.vias": "läbiviigud",
  "show.other": "teine pool, tuhmilt",
  "show.labels": "sildid (komponendid, viikude numbrid)",
  /* Orientation: the rotate buttons' tooltips (R, r: the keys), the flip buttons' names for screen readers, the
   * rotation slider's name for screen readers, the fit button's tooltip (0: the key). */
  "orient.ccwTitle": "pööra (R)",
  "orient.cwTitle": "pööra (r)",
  "orient.flipH": "Peegelda vasak-parem",
  "orient.flipV": "Peegelda üles-alla",
  "orient.rotationLabel": "Pööre, kraadides",
  "zoom.fitTitle": "mahuta (0)",
  /* The colour key (a legend, then one line per colour of the drawing). */
  "key.label": "Värvid",
  "key.padTop": "kontaktpadi (pealmine)",
  "key.padBottom": "kontaktpadi (alumine)",
  "key.noNet": "võrk puudub",
  "key.selNet": "valitud võrk",
  "key.selPart": "valitud komponent / kontaktpadi",
  /* The boardview's files (their names are links); `.brd`, `.d356`: file types, kept as they are. */
  "files.label": "Failid",
  "files.text":
    "`.brd` avaneb programmides OpenBoardView, FlexBV ja teistes Boardview-vaaturites; `.d356` on plaadi KiCadi IPC-D-356-võrguloend.",
  keys: "Lohistage nihutamiseks, suumimiseks kasutage ratast või näpistust. Klahvid: Space pool, 0 mahuta, r / R pööra, h / v peegelda, + / -, nooled, / otsing, Esc tühjenda, F täisekraan.",

  /* The view's name for screen readers; {board}: the board's id. */
  "view.top": "Plaadi {board} Boardview, pealmine pool",
  "view.bottom": "Plaadi {board} Boardview, alumine pool",
  /* The button on the view that shows the other side (Space: the key): its name for screen readers and its tooltip;
   * its text is the side's word (viewer:side.*). */
  "flip.toBottom": "Näita alumist poolt (Space)",
  "flip.toTop": "Näita pealmist poolt (Space)",
  "flip.toBottomTitle": "näita alumist poolt (Space)",
  "flip.toTopTitle": "näita pealmist poolt (Space)",
  /* The info line: the bottom side as seen (the top: viewer:info.top), then what this view is. */
  "info.bottom": "altvaade (altpoolt vaadatuna, peegeldatud)",
  "info.source": "KiCadi ümberjoonestuse Boardview",
  /* The tooltip of a via under the pointer ({net}: its net, or viewer:noNet); two spaces, as the pads' tooltip. */
  "tip.via": "läbiviik  {net}",

  /* The right panel: its name on its collapsed strip, inside a sentence, and for screen readers. */
  "panel.info": "Teave",
  "panel.infoInSentence": "Teave",
  "panel.infoLabel": "Boardview-vaate teave",
  /* A search with several nets: the list's heading; a search with no match. {query}: what was typed. */
  "found.title": "Võrgud, mis vastavad päringule „{query}“",
  "found.none": "Ei leitud",
  "found.noneText": "Plaadil {board} ei vasta päringule „{query}“ ükski komponent, võrk ega MPN.",
  /* A clicked pad's line over its net: {pad} (U2.A1), its pin's name {name}, <part/> the part's reference (a link). */
  "net.clicked": "klõpsatud: kontaktpadi {pad}, komponent <part/>",
  "net.clickedName": "klõpsatud: kontaktpadi {pad} ({name}), komponent <part/>",
  /* The net's size: {pads} = boardview:net.pads, {vias} = boardview:net.vias. */
  "net.counts": "{pads}, {vias}",
  "net.pads": { one: "{count} kontaktpadi", other: "{count} kontaktpatja" },
  "net.vias": { one: "{count} läbiviik", other: "{count} läbiviiku" },
  /* The net's parts table: the part's side, short. */
  "side.topShort": "peal",
  "side.bottomShort": "all",
  /* A part: after its reference when it is not fitted; its rows (value, order code); the side with "(läbiava)"
   * ({side}: viewer:side.*); the pins table's heading. */
  "part.dnp": "(paigaldamata)",
  "part.value": "väärtus",
  "part.orderCode": "tellimiskood",
  "part.sideTht": "{side} (läbiava)",
  "part.pins": "viigud",
  /* A net or part the link asked for that this board lacks ({net}, {part}: as asked). */
  "notHere.net": "Sellel plaadil pole: võrk {net}.",
  "notHere.part": "Sellel plaadil pole: komponent {part}.",
  /* Nothing selected: the help, then the board's size. */
  hint:
    "Klõpsake kontaktpadjal või läbiviigul: selle võrk (selle kontaktpadjad teisel poolel paistavad katkendlike rõngastena). Klõpsake komponendil: selle andmed ja viigud. Altvaade on vaadatud altpoolt (peegeldatud vasak-parem). Hõljutamine: mis on kursori all.",
  summary: "{parts}, {pads}, {nets}, {vias}.",
  "count.nets": { one: "{count} võrk", other: "{count} võrku" },
  "count.vias": { one: "{count} läbiviik", other: "{count} läbiviiku" },
} satisfies Translation<"boardview", "et">;
