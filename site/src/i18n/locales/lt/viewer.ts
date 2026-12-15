/**
 * Namespace `viewer`, Lietuvių (lt). Translated from ../../locales/en/viewer.ts (its comments kept): the words the
 * board's viewers share. Kept as they are: KiCad, MPN, the key names (Esc, h, v) and what arrives as params.
 */
import type { Translation } from "../../types";

export default {
  /* The side of the board the view shows: the legend, then the two buttons (lower case). "viršus" and "apačia" are
   * also the values of a part's "pusė" row (as board:parts.sideTop / sideBottom). */
  "side.label": "Pusė",
  "side.top": "viršus",
  "side.bottom": "apačia",
  /* The legend over what the view draws. */
  "show.label": "Rodyti",

  /* The orientation controls: the legend, the button group's name, the buttons' names for screen readers. */
  "orient.label": "Orientacija",
  "orient.group": "Pasukti ir apversti",
  "orient.ccw": "Pasukti 90 laipsnių prieš laikrodžio rodyklę",
  "orient.cw": "Pasukti 90 laipsnių pagal laikrodžio rodyklę",
  /* The flip buttons' tooltips; h and v are the keys that do it. */
  "orient.flipH": "apversti horizontaliai (h)",
  "orient.flipV": "apversti vertikaliai (v)",
  /* The rotation slider; {deg}: whole degrees, 0-359. */
  "orient.rotation": "pasukimas {deg}°",
  /* A button: back to the board's default orientation (and its tooltip). */
  "orient.reset": "atstatyti",
  "orient.resetTitle": "numatytoji plokštės orientacija, be apvertimų",
  "zoom.in": "Priartinti",
  "zoom.out": "Nutolinti",
  /* A button: the whole board in the view. */
  "zoom.fit": "sutalpinti",

  /* The info line under the view: which side is seen (vaizdas, masculine) ... */
  "info.top": "vaizdas iš viršaus",
  "info.bottom": "vaizdas iš apačios (veidrodinis)",
  /* ... then, when the view is turned or flipped, how; the phrases follow each other with a space. {deg}: degrees. */
  "info.rotated": "pasuktas {deg}°",
  "info.asDrawn": "kaip nubraižyta KiCad",
  "info.flippedH": "apverstas horizontaliai",
  "info.flippedV": "apverstas vertikaliai",
  /* At the default view of a board the site shows turned (S304_Nano_27FPS: {deg} = 90, counter-clockwise). */
  "info.turned": "pasuktas {deg}°, kaip svetainė rodo šią plokštę",
  /* A photo's credit (the info line): {owner} the photographer, {licence} the photos' licence (CC BY-SA 4.0). */
  photoCredit: "Nuotrauka: {owner}, {licence}, sulygiuota su plokšte",

  /* Links from a selected part or net to the other tabs. „Sluoksniai“ is board:tab.layers; the layer stack is the 3D
   * tab's mode board:mode.stack ("jos sluoksniai, išskleisti"). */
  "link.layers": "skirtuke „Sluoksniai“",
  "link.schematic": "schemoje",
  "link.3d": "3D rodinyje",
  "link.stack": "išskleistuose 3D sluoksniuose",
  /* The link to a part's datasheet. */
  "link.datasheet": "duomenų lapas",
  /* Buttons: zoom the view to the selected part / net; clear the selection (Esc: the key that does it too). */
  "sel.zoomTo": "priartinti",
  "sel.clear": "išvalyti",
  "sel.clearEsc": "išvalyti (Esc)",
  /* Where a pad's, via's or pin's net name would be, when it has none. */
  noNet: "(be grandinės)",
  /* A selected net's heading; {net}: its name (GND, VBUS). */
  "net.title": "Grandinė {net}",
  /* The search field's name for screen readers (Layers, Boardview). */
  "search.label": "Ieškoti komponentų ir grandinių",
  "loading.geometry": "Įkeliama plokštės geometrija...",
  /* The right panel: its name on its collapsed strip, then inside a sentence (common:panel.* quotes it, so it keeps
   * its capital). */
  "panel.selection": "Pasirinkimas",
  "panel.selectionInSentence": "Pasirinkimas",

  /* A selected part's rows (lower case). */
  "part.mpn": "MPN",
  "part.replacement": "pakaitalas",
  "part.description": "aprašymas",
  "part.footprint": "korpusas",
  "part.side": "pusė",
  /* After the side, for a part marked "do not populate". */
  "part.notFitted": "nemontuojamas",
  /* The pins table's columns: the pin's number, its name, its net. */
  "pins.pin": "išvadas",
  "pins.name": "pavadinimas",
  "pins.net": "grandinė",
} satisfies Translation<"viewer", "lt">;
