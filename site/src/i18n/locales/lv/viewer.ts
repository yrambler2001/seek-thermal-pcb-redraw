/**
 * Namespace `viewer`, Latviešu (lv). Translated from ../../locales/en/viewer.ts (its comments kept): the words the
 * board's viewers share. Kept as they are: KiCad, MPN, the key names (Esc, h, v) and what arrives as params.
 */
import type { Translation } from "../../types";

export default {
  /* The side of the board the view shows: the legend, then the two buttons (lower case). "augša" and "apakša" are
   * also the values of a part's "puse" row (as board:parts.sideTop / sideBottom). */
  "side.label": "Puse",
  "side.top": "augša",
  "side.bottom": "apakša",
  /* The legend over what the view draws. */
  "show.label": "Rādīt",

  /* The orientation controls: the legend, the button group's name, the buttons' names for screen readers. */
  "orient.label": "Orientācija",
  "orient.group": "Pagriezt un apgriezt",
  "orient.ccw": "Pagriezt par 90 grādiem pretēji pulksteņrādītāju virzienam",
  "orient.cw": "Pagriezt par 90 grādiem pulksteņrādītāju virzienā",
  /* The flip buttons' tooltips; h and v are the keys that do it. */
  "orient.flipH": "apgriezt horizontāli (h)",
  "orient.flipV": "apgriezt vertikāli (v)",
  /* The rotation slider; {deg}: whole degrees, 0-359. */
  "orient.rotation": "pagrieziens {deg}°",
  /* A button: back to the board's default orientation (and its tooltip). */
  "orient.reset": "atiestatīt",
  "orient.resetTitle": "plates noklusējuma orientācija, bez apgriešanas",
  "zoom.in": "Tuvināt",
  "zoom.out": "Tālināt",
  /* A button: the whole board in the view. */
  "zoom.fit": "ietilpināt",

  /* The info line under the view: which side is seen (skats, masculine) ... */
  "info.top": "skats no augšas",
  "info.bottom": "skats no apakšas (spoguļattēlā)",
  /* ... then, when the view is turned or flipped, how; the phrases follow each other with a space. {deg}: degrees. */
  "info.rotated": "pagriezts par {deg}°",
  "info.asDrawn": "kā zīmēts KiCad vidē",
  "info.flippedH": "apgriezts horizontāli",
  "info.flippedV": "apgriezts vertikāli",
  /* At the default view of a board the site shows turned (S304_Nano_27FPS: {deg} = 90, counter-clockwise). */
  "info.turned": "pagriezts par {deg}°, kā vietne rāda šo plati",
  /* A photo's credit (the info line): {owner} the photographer, {licence} the photos' licence (CC BY-SA 4.0). */
  photoCredit: "Fotogrāfija: {owner}, {licence}, salāgota ar plati",

  /* Links from a selected part or net to the other tabs. „Slāņi“ is board:tab.layers; the layer stack is the 3D tab's
   * mode board:mode.stack ("tās slāņi, izvērsti"). */
  "link.layers": "cilnē „Slāņi“",
  "link.schematic": "shēmā",
  "link.3d": "3D skatā",
  "link.stack": "izvērstajos 3D slāņos",
  /* The link to a part's datasheet. */
  "link.datasheet": "datu lapa",
  /* Buttons: zoom the view to the selected part / net; clear the selection (Esc: the key that does it too). */
  "sel.zoomTo": "tuvināt",
  "sel.clear": "notīrīt",
  "sel.clearEsc": "notīrīt (Esc)",
  /* Where a pad's, via's or pin's net name would be, when it has none. */
  noNet: "(bez tīkla)",
  /* A selected net's heading; {net}: its name (GND, VBUS). */
  "net.title": "Tīkls {net}",
  /* The search field's name for screen readers (Layers, Boardview). */
  "search.label": "Meklēt komponentus un tīklus",
  "loading.geometry": "Ielādē plates ģeometriju...",
  /* The right panel: its name on its collapsed strip, then inside a sentence (common:panel.* quotes it, so it keeps
   * its capital). */
  "panel.selection": "Atlase",
  "panel.selectionInSentence": "Atlase",

  /* A selected part's rows (lower case). */
  "part.mpn": "MPN",
  "part.replacement": "aizstājējs",
  "part.description": "apraksts",
  "part.footprint": "korpuss",
  "part.side": "puse",
  /* After the side, for a part marked "do not populate". */
  "part.notFitted": "nav montēts",
  /* The pins table's columns: the pin's number, its name, its net. */
  "pins.pin": "izvads",
  "pins.name": "nosaukums",
  "pins.net": "tīkls",
} satisfies Translation<"viewer", "lv">;
