/**
 * Namespace `layers`, Français (fr). Translated from ../../locales/en/layers.ts (keep its comments' meaning; you may
 * translate them): the Layers tab and its fallback without WebGL 2. Kept as they are: KiCad, Fab, MPN, mil, the key
 * names (Enter, Space, Esc, F, r / R, h / v, [ ], /), the layer and photo names (F.Cu, In1.Cu, X-ray 1 … 4), what
 * arrives as params. Boardview: the tab's name.
 */
import type { Translation } from "../../types";

export default {
  /* The left panel: its name for screen readers, then its name on its collapsed strip and inside a sentence. */
  "panel.label": "Couches et affichage",
  "panel.layers": "Couches",
  "panel.layersInSentence": "couches",
  /* The panel's groups of layers (legends). "Rayons X" and "Photos" are named in board:photos.text too. */
  "group.copper": "Cuivre",
  "group.mask": "Masque de soudure",
  "group.silk": "Sérigraphie",
  "group.xray": "Rayons X",
  "group.photos": "Photos",
  /* KiCad layers with no photo (paste, fab, the outline). */
  "group.drawing": "Dessin seul",
  /* After a layer's name: one letter each for what the entry has, P a photo, D KiCad's drawing (dessin). */
  "avail.photo": "P",
  "avail.render": "D",
  /* The fallback viewer: an entry's tooltip, and the view's name for screen readers. */
  "what.photo": "photo",
  "what.drawing": "dessin KiCad",
  "what.photoPlusDrawing": "photo + dessin KiCad",
  "what.photoAndDrawing": "photo et dessin KiCad",
  "fallback.view": "{board} {layer} : {what}",
  /* The eye button beside a layer: draw it too, under the active one. {layer}: its name. */
  "extra.label": "dessiner aussi {layer}",
  "extra.title": "dessiner aussi cette couche",

  /* What the view shows (three buttons); the swipe line's two sides use photo and KiCad too. */
  "mode.photo": "photo",
  "mode.both": "les deux",
  "mode.render": "KiCad",
  /* The drawing's opacity over the photo; {pct}: 0-100. */
  opacity: "opacité KiCad {pct} %",
  /* A checkbox: a line across the view, the photo on its left, KiCad's drawing on its right. */
  "swipe.label": "ligne de séparation (photo | KiCad)",
  "swipe.handle": "Ligne de séparation : faire glisser",
  /* A checkbox: each part's outline drawn over the view (and its tooltip). */
  "outlines.label": "contours des composants",
  "outlines.title":
    "le corps de chaque composant (son dessin Fab, sinon sa zone d’occupation, sinon le rectangle de ses pads : comme dans Boardview)",

  /* The search field (Enter: the key). {board}: the board's id; {query}: what was typed. */
  "search.placeholder": "composant, MPN ou net ; Enter",
  "search.miss": "Rien sur {board} ne correspond à « {query} ».",
  /* The tooltip of what is under the pointer: a via, a track ({width}: mm), a copper zone. */
  "tip.via": "via · {net}",
  "tip.track": "piste {width} mm · {net} · {layer}",
  "tip.zone": "zone · {net} · {layer}",

  /* Under the panel: the X-ray entries' help, the inner layers' help, the keys. */
  "help.xray":
    "X-ray 1 est la radiographie brute de toute la carte (toutes les couches à la fois ; cuivre et vias sombres), la photo des couches internes ; 2-4 en sont des rendus (2 contraste global, cuivre sombre ; 3 + détail local ; 4 le détail local seul, cuivre plus clair).",
  "help.inner":
    "Photos des couches internes : le dessin du cuivre coïncide ; les trous percés sont décalés d’environ 2-3 mil (millièmes de pouce) par rapport aux vias dessinés (le décalage des couches internes du fabricant de l’original).",
  keys:
    "Survol : ce qui est sous le pointeur ; clic sur un pad / une piste / un via / une zone : son net sur toutes les couches de cuivre ; clic sur un composant : ses broches. Touches : flèches, + / -, 0, Space face, r / R, h / v, [ ], / recherche, Esc, F plein écran.",

  /* The selection panel (right) with nothing selected. */
  "sel.hint":
    "Cliquez sur un pad, une piste, un via ou une zone pour voir son net, ou sur un composant pour voir ses broches. Recherchez par composant, MPN ou net.",
  /* A selected net: the names the schematic gives it, when they differ ({names}: a list) ... */
  "net.schNames": "nommé dans le schéma : {names}",
  /* ... and its size: {pads} = layers:count.pads, {vias} = layers:count.vias, {layers}: the copper layers it is on. */
  "net.summary": "{pads}, {vias} ; cuivre sur {layers}.",
  /* English writes these two in the plural also for one: the real forms here (one: 0 and 1). */
  "count.pads": { one: "{count} pad", many: "{count} de pads", other: "{count} pads" },
  "count.vias": { one: "{count} via", many: "{count} de vias", other: "{count} vias" },

  /* The fallback viewer (no WebGL 2). {bottom}: the "dessous" button's word (viewer:side.bottom). */
  "fallback.rotateLeft": "tourner à gauche (R)",
  "fallback.rotateRight": "tourner à droite (r)",
  "fallback.help.xray":
    "Les couches internes des cartes capteur n’ont pas pu être photographiées : leur photo est une radiographie de toute la carte (toutes les couches à la fois). X-ray 1 est l’image brute (la photo des couches internes ; cuivre et vias sombres), 2-4 en sont des rendus (2 : une courbe de contraste globale, cuivre sombre ; 3 : avec le détail local ajouté ; 4 : le détail local seul, cuivre plus clair que son entourage). Le cuivre interne a été lu sur ces images.",
  "fallback.help.photos":
    "Une photo de l’original seule, alignée sur la carte (sans dessin KiCad). Les photos sont stockées en vue de dessus : les photos de la face inférieure apparaissent en miroir ; utilisez « {bottom} » pour les voir comme depuis le dessous.",
  "fallback.help.inner":
    "Les couches internes ont été photographiées après ponçage de la carte. Le dessin du cuivre coïncide ; sur ces photos, les trous percés sont décalés d’environ 2-3 mil (millièmes de pouce) par rapport aux vias dessinés (le décalage des couches internes du fabricant de la carte originale).",
  "fallback.help.bottom":
    "Toutes les photos sont stockées en vue de dessus : une couche inférieure apparaît en miroir. Utilisez « {bottom} » pour la voir comme depuis le dessous.",
  "fallback.keys":
    "Glisser = déplacer, molette / pincement = zoom, touches : flèches, + / -, 0 ajuster, Space face, r / R tourner, h / v retourner, [ ] couche, F plein écran.",
} satisfies Translation<"layers", "fr">;
