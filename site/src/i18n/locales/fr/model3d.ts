/**
 * Namespace `model3d`, Français (fr). Translated from ../../locales/en/model3d.ts (keep its comments' meaning; you may
 * translate them): the 3D tab's model view, the Customise drawer, the looks' names, the axis legend. Kept as they are:
 * KiCad, WebGL, F and Esc, mil, "3D", the look codes, colour values. The buttons a sentence names arrive as params
 * ({render}, {photos}, {customise}) and are quoted « ».
 */
import type { Translation } from "../../types";

export default {
  noModel: "Aucun modèle 3D dans ce build.",
  /* The view's name for screen readers; {board}: the board's id. */
  label: "Modèle 3D de {board}",

  /* The toolbar: the camera's three views (a button group; lower case) ... */
  "view.label": "Vue",
  "view.top": "dessus",
  "view.bottom": "dessous",
  "view.iso": "oblique",
  /* ... the board's surface: the site's 3D render (a look) or the aligned photos ... */
  "surface.label": "Surface de la carte",
  "surface.render": "Rendu 3D",
  "surface.photo": "photos",
  /* ... a checkbox: the parts shown ... */
  parts: "composants",
  /* ... and the help. F: the key. */
  keys: "Glisser = tourner, glisser avec le clic droit / deux doigts = déplacer, molette / pincement = zoom ; cliquez sur un composant ; F = plein écran.",
  /* Phones load the model on a tap; {size}: common:size.*. */
  gate: "Charger le modèle 3D ({size})",
  /* The status line over the view. {error}: the browser's own message (English, as it comes). */
  "status.noWebGL": "Ce navigateur n’a pas WebGL : les rendus de l’onglet Aperçu montrent la carte.",
  "status.model": "Chargement du modèle ({size})...",
  "status.surface": "Chargement de la surface de la carte...",
  "status.photos": "Chargement des photos...",
  "status.surfaceFailed": "Impossible de charger la surface de la carte.",
  "status.modelFailed": "Impossible de charger le modèle : {error}",
  /* The clicked part's card: its close button's name for screen readers. */
  "pick.close": "Fermer",
  /* Under the view. {render}, {photos}: the surface buttons; {customise}: the Customise button. */
  note:
    "L’export 3D de KiCad lui-même : la carte, son cuivre et les modèles des composants (composants standard de la bibliothèque KiCad ; la puce du capteur, l’obturateur et les connecteurs sont des modèles propres à l’auteur). « {render} » peint le dessin de KiCad sur la carte (chaque carte avec son apparence par défaut ; « {customise} » change les lumières et les couleurs) ; « {photos} » y pose les photos alignées de l’original, telles quelles.",

  /* The Customise button: its text, its tooltip, and the mark after it when the look differs from the default. */
  "customise.button": "Personnaliser",
  "customise.title": "Personnaliser le rendu 3D",
  "customise.titleChanged": "Personnaliser le rendu 3D (modifié par rapport à l’apparence par défaut de cette carte)",
  "customise.changed": "(modifié)",
  /* The drawer: its close button (Esc: the key). */
  "drawer.close": "Fermer le panneau de personnalisation",
  "drawer.closeTitle": "Fermer (Esc)",
  /* "Start from": a list of whole looks; "Your settings" while the look is none of them. */
  "drawer.start": "Partir de",
  "drawer.yours": "Vos réglages",
  "start.default": "Apparence par défaut",
  "start.outline": "Avec un contour fin",
  "start.orthographic": "Caméra orthographique (comme KiCad)",
  /* Only on the dev server. */
  "start.old": "Ancienne apparence (site de dév.)",
  /* Three lists: the lighting, the colours (a palette), the outline round the copper. */
  "field.lighting": "Éclairage",
  "field.palette": "Couleurs",
  "field.edge": "Contour",
  "rig.L2": "Mat doux",
  "rig.L1": "Non éclairé (couleurs exactes)",
  "rig.L3": "Satiné",
  "rig.L0": "Studio (brillant, reflets)",
  "pal.PB": "Bleu (celui des cartes bleues)",
  "pal.PG": "Vert (celui des cartes vertes)",
  "pal.P1": "Couleurs mesurées de cette carte",
  "pal.P2": "Couleurs de référence",
  "pal.P3": "Couleurs KiCad",
  "edge.none": "Aucun",
  "edge.thin": "Contour sombre fin",
  "edge.soft": "Ombre douce",
  /* The sliders (their value is shown beside them). */
  "slider.light": "Lumière",
  "slider.contrast": "Contraste",
  "slider.gloss": "Brillance",
  "slider.partsLight": "Clarté des composants",
  "slider.partsGloss": "Brillance des composants",
  "slider.fov": "Champ de vision",
  "slider.outlineWidth": "Largeur du contour",
  /* The contrast's value: off (a copper colour set by hand), or auto with the ratio in effect ({ratio}: 1,98). */
  "contrast.off": "désact.",
  "contrast.auto": "auto {ratio}",
  /* The sliders' tooltips. "Couleurs, plus bas": the drawer's Colours section. */
  "contrast.offTitle": "Désactivé : la couleur du cuivre est réglée à la main (Couleurs, plus bas)",
  "contrast.title": "De combien le cuivre sous le masque est plus clair que le masque nu (0 = auto)",
  "gloss.title": "Le lustre du masque (éclairages mat doux et satiné)",
  "partsLight.title": "La luminosité des composants à côté de la carte",
  "partsGloss.title":
    "La brillance des composants : leurs boîtiers en plastique, leurs broches métalliques et la bobine ensemble (0 = entièrement mat, 1 = tels que les modèles sont livrés, au-delà = plus brillants)",
  "fov.title":
    "La perspective de la caméra : d’orthographique (aucune, comme les rendus de KiCad) à grand angle ; la carte garde sa taille à l’écran",
  /* The field of view's value at 0 (a narrow column; a soft hyphen lets it break). */
  "fov.ortho": "ortho­graphique",
  /* {w}: the outline's width (4,0). */
  "outlineWidth.value": "{w} mil",

  /* The colours set by hand (a folding section), one row each: the colour's name ... */
  "colours.summary": "Couleurs",
  "colour.cu": "cuivre sous masque",
  "colour.ba": "masque nu",
  "colour.ed": "contour",
  "colour.pa": "pads / finition",
  "colour.si": "sérigraphie",
  "colour.sd": "tranche de la carte",
  "colour.bg": "arrière-plan",
  "colour.cm": "bobine",
  /* ... the hex field's name for screen readers ({name}: the colour's name above) ... */
  "colour.hex": "{name} (hex)",
  /* ... a colour set by hand: a button back to the look's own ({colour}: #E9C577) ... */
  "colour.reset": "rétablir",
  "colour.resetTitle": "revenir à {colour}",
  /* ... else what the colour is: the board's default, or the look's own, or no coil on this board. */
  "colour.default": "par défaut",
  "colour.defaultTitle": "la couleur par défaut de cette carte",
  "colour.auto": "auto",
  "colour.autoTitle": "la couleur propre à l’apparence",
  "colour.noCoil": "pas de bobine ici",
  /* With the photos shown. {render}: the "Rendu 3D" button. */
  "drawer.photosNote": "Ces réglages modifient le « {render} » ; les photos sont affichées telles quelles.",
  /* The drawer's foot: copy this view's link (and what happened), back to the default, keep the look for every board. */
  "drawer.copy": "copier le lien",
  "drawer.copied": "lien copié",
  "drawer.copyBlocked": "copie bloquée",
  "drawer.reset": "rétablir par défaut",
  "drawer.everyBoard": "appliquer à toutes les cartes",
  "drawer.everyBoardTitle":
    "Garder cette apparence sur cet appareil pour toutes les cartes, jusqu’à désactivation ou réinitialisation",
  /* The look's code: "apparence" then the code (<code/>: the code itself); its tooltip with the default code. */
  "drawer.lookCode": "apparence <code/>",
  "drawer.defaultTitle": "Par défaut pour cette carte : {look}",
  /* The board's family (its default look); {board}: the board's id. */
  "drawer.blue": "{board} : une carte bleue",
  "drawer.green": "{board} : une carte verte",

  /* The axis legend of both 3D views: its name for screen readers and its tooltip (the balls: X, Y, Z). */
  "axes.label":
    "Axes : cliquez sur une boule pour regarder dans son axe (dessus, dessous, avant, arrière, gauche, droite)",
  "axes.title": "Cliquez sur une boule : regarder dans cet axe",
} satisfies Translation<"model3d", "fr">;
