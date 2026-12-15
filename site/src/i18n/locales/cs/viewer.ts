/** Namespace `viewer`, Czech (čeština). Translated from ../../locales/en/viewer.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

/* The words the board's viewers share. Kept as they are: KiCad, MPN, the key names (Esc, h, v), and what arrives as
 * params (layer names, net names, board ids, the photographer's name, licence ids). */
export default {
  /* The side of the board the view shows: the group's (and its legend's) name, then the two buttons (lower case).
   * "horní" / "spodní" are also the values of a part's "strana" row (feminine, as board:parts.side*). */
  "side.label": "Strana",
  "side.top": "horní",
  "side.bottom": "spodní",
  /* The legend over what the view draws (Layers: photo / both / KiCad, the opacity, the swipe line; Boardview: vias,
   * the other side, labels). */
  "show.label": "Zobrazit",

  /* The orientation controls: the legend, the button group's name, the buttons' names for screen readers. */
  "orient.label": "Orientace",
  "orient.group": "Otočit a převrátit",
  "orient.ccw": "Otočit o 90 stupňů proti směru hodinových ručiček",
  "orient.cw": "Otočit o 90 stupňů po směru hodinových ručiček",
  /* The flip buttons' tooltips; h and v are the keys that do it. */
  "orient.flipH": "převrátit zleva doprava (h)",
  "orient.flipV": "převrátit shora dolů (v)",
  /* The rotation slider; {deg}: whole degrees, 0-359. */
  "orient.rotation": "otočení {deg}°",
  /* A button: back to the board's default orientation (and its tooltip). */
  "orient.reset": "výchozí",
  "orient.resetTitle": "výchozí orientace desky, bez převrácení",
  "zoom.in": "Přiblížit",
  "zoom.out": "Oddálit",
  /* A button: the whole board in the view. */
  "zoom.fit": "celá deska",

  /* The info line under the view: which side is seen ... */
  "info.top": "pohled shora",
  "info.bottom": "pohled zespodu (zrcadlově)",
  /* ... then, when the view is turned or flipped, how; the phrases follow each other with a space ("otočeno o 90°
   * převráceno zleva doprava"). {deg}: degrees. "jak je nakreslena v KiCadu": the rotation 0 of a board the site shows
   * turned. */
  "info.rotated": "otočeno o {deg}°",
  "info.asDrawn": "jak je nakreslena v KiCadu",
  "info.flippedH": "převráceno zleva doprava",
  "info.flippedV": "převráceno shora dolů",
  /* At the default view of a board the site shows turned (S304_Nano_27FPS: {deg} = 90, counter-clockwise). */
  "info.turned": "otočeno o {deg}°, jak tento web tuto desku zobrazuje",
  /* A photo's credit (the info line): {owner} the photographer, {licence} the photos' licence (CC BY-SA 4.0). */
  photoCredit: "Foto: {owner}, {licence}, zarovnáno na desku",

  /* Links from a selected part or net to the same part / net in the other tabs. "Vrstvy" is the tab's name
   * (board:tab.layers); the layer stack is the 3D tab's mode board:mode.stack. */
  "link.layers": "na kartě Vrstvy",
  "link.schematic": "ve schématu",
  "link.3d": "ve 3D",
  "link.stack": "ve 3D s oddálenými vrstvami",
  /* The link to a part's datasheet. */
  "link.datasheet": "katalogový list",
  /* Buttons: zoom the view to the selected part / net; clear the selection (Esc: the key that does it too). */
  "sel.zoomTo": "přiblížit",
  "sel.clear": "zrušit",
  "sel.clearEsc": "zrušit (Esc)",
  /* Where a pad's, via's or pin's net name would be, when it has none (KiCad cs "(žádná síť)"). */
  noNet: "(žádná síť)",
  /* A selected net's heading; {net}: its name (GND, VBUS). */
  "net.title": "Síť {net}",
  /* The search field's name for screen readers (Layers, Boardview). */
  "search.label": "Hledat součástky a sítě",
  "loading.geometry": "Načítání geometrie desky...",
  /* The right panel (the selection): its name on its collapsed strip and for screen readers, then the same name said
   * inside a sentence (its button's tooltip "zobrazit panel {name}", common:panel.*). */
  "panel.selection": "Výběr",
  "panel.selectionInSentence": "Výběr",

  /* A selected part's rows (a small table; the rows' names, lower case). */
  "part.mpn": "MPN",
  "part.replacement": "náhrada",
  "part.description": "popis",
  "part.footprint": "pouzdro",
  "part.side": "strana",
  /* After the side, for a part marked "do not populate". */
  "part.notFitted": "neosazeno",
  /* The pins table's columns: the pin's number, its name, its net. */
  "pins.pin": "vývod",
  "pins.name": "název",
  "pins.net": "síť",
} satisfies Translation<"viewer", "cs">;
