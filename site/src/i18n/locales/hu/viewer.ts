/**
 * Namespace `viewer`, magyar. Translated from ../../locales/en/viewer.ts (keep its comments' meaning; you may
 * translate them): the words the board's viewers share. Keep as they are: KiCad, MPN, the key names (Esc, h, v), and
 * what arrives as params (layer names, net names, board ids, the photographer's name, licence ids).
 */
import type { Translation } from "../../types";

export default {
  /* The side of the board the view shows: the group's name, then the two buttons (also a part's "side" values). */
  "side.label": "Oldal",
  "side.top": "felső",
  "side.bottom": "alsó",
  /* The legend over what the view draws. */
  "show.label": "Megjelenítés",

  /* The orientation controls: the legend, the button group's name, the buttons' names for screen readers. */
  "orient.label": "Tájolás",
  "orient.group": "Forgatás és tükrözés",
  "orient.ccw": "Forgatás 90 fokkal az óramutató járásával ellentétesen",
  "orient.cw": "Forgatás 90 fokkal az óramutató járásával megegyezően",
  /* The flip buttons' tooltips; h and v are the keys that do it. */
  "orient.flipH": "tükrözés balra-jobbra (h)",
  "orient.flipV": "tükrözés fel-le (v)",
  /* The rotation slider; {deg}: whole degrees, 0-359. */
  "orient.rotation": "forgatás {deg}°",
  /* A button: back to the board's default orientation (and its tooltip). */
  "orient.reset": "alap\u00ADhelyzet",
  "orient.resetTitle": "a panel alapértelmezett tájolása, tükrözés nélkül",
  "zoom.in": "Nagyítás",
  "zoom.out": "Kicsinyítés",
  /* A button: the whole board in the view. */
  "zoom.fit": "teljes",

  /* The info line under the view: which side is seen ... */
  "info.top": "felülnézet",
  "info.bottom": "alulnézet (tükrözve)",
  /* ... then, when the view is turned or flipped, how; the phrases follow each other with a space. "°-kal": the
   * degree sign read as "fok", so the suffix is always -kal. */
  "info.rotated": "{deg}°-kal elforgatva",
  "info.asDrawn": "ahogy a KiCadben rajzolták",
  "info.flippedH": "balra-jobbra tükrözve",
  "info.flippedV": "fel-le tükrözve",
  /* At the default view of a board the site shows turned (S304_Nano_27FPS: {deg} = 90, counter-clockwise). */
  "info.turned": "{deg}°-kal elforgatva, ahogy a webhely ezt a panelt mutatja",
  /* A photo's credit (the info line): {owner} the photographer, {licence} the photos' licence (CC BY-SA 4.0). */
  photoCredit: "Fénykép: {owner}, {licence}, a panelhez igazítva",

  /* Links from a selected part or net to the same part / net in the other tabs ("Rétegek": board:tab.layers; the 3D
   * layer stack: the 3D tab's mode board:mode.stack). */
  "link.layers": "a „Rétegek” fülön",
  "link.schematic": "a kapcsolási rajzon",
  "link.3d": "3D-ben",
  "link.stack": "a 3D rétegveremben",
  /* The link to a part's datasheet. */
  "link.datasheet": "adatlap",
  /* Buttons: zoom the view to the selected part / net; clear the selection (Esc: the key that does it too). */
  "sel.zoomTo": "ráközelítés",
  "sel.clear": "törlés",
  "sel.clearEsc": "törlés (Esc)",
  /* Where a pad's, via's or pin's net name would be, when it has none. */
  noNet: "(nincs hálózat)",
  /* A selected net's heading; {net}: its name (GND, VBUS). */
  "net.title": "{net} hálózat",
  /* The search field's name for screen readers (Layers, Boardview). */
  "search.label": "Alkatrészek és hálózatok keresése",
  "loading.geometry": "A panel geometriájának betöltése...",
  /* The right panel (the selection): its name on its collapsed strip and for screen readers, then the same name said
   * inside a sentence. */
  "panel.selection": "Kijelölés",
  "panel.selectionInSentence": "kijelölés",

  /* A selected part's rows (a small table; the rows' names, lower case). */
  "part.mpn": "MPN",
  "part.replacement": "helyettesítő",
  "part.description": "leírás",
  "part.footprint": "footprint",
  "part.side": "oldal",
  /* After the side, for a part marked "do not populate". */
  "part.notFitted": "nincs beültetve",
  /* The pins table's columns: the pin's number, its name, its net. */
  "pins.pin": "láb",
  "pins.name": "név",
  "pins.net": "hálózat",
} satisfies Translation<"viewer", "hu">;
