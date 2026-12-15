/**
 * Namespace `about`, Français (fr). Translated from ../../locales/en/about.ts (keep its comments' meaning; you may
 * translate them). Kept as they are: product names, program and library names, licence ids, YAML, DRC.
 */
import type { Translation } from "../../types";

export default {
  title: "À propos",

  "what.title": "De quoi il s’agit",
  /* <method/>, <sensors/>, <schematic/>: links to docs/METHOD.md, docs/SENSORS.md, docs/SCHEMATIC.md. */
  "what.text":
    "Redessins dans KiCad 10 de neuf circuits imprimés de caméras thermiques Seek Thermal : quatre cartes caméra (principales) et cinq cartes capteur. Chaque carte a été redessinée d’après des photographies de l’original, couche par couche. Les cartes originales ont été photographiées au microscope, puis poncées couche par couche pour mettre à nu chaque couche de cuivre interne ; les cartes capteur ont aussi été radiographiées aux rayons X. Des agents d’IA ont lu les photos et consigné chaque décision de conception dans des fichiers YAML, avec sa preuve photographique ; des scripts transforment ces fichiers en projets KiCad ; des agents relecteurs indépendants ont vérifié chaque partie ; le DRC de KiCad ne signale aucune erreur ; l’auteur a examiné chaque carte dans KiCad avec les photos en dessous. Détails : <method/>, <sensors/>, <schematic/>.",
  untested:
    "**Ni fabriqué ni testé.** Aucune carte n’a encore été fabriquée à partir de ces fichiers. Un redessin fait d’après des photos peut contenir des erreurs de lecture : vérifiez un détail avant de vous y fier.",

  "affiliation.title": "Aucun lien avec Seek Thermal",
  "affiliation.text":
    "Ce projet n’est ni affilié à Seek Thermal, Inc., ni approuvé ou parrainé par cette société. « Seek Thermal », « Compact », « CompactPRO », « Nano », « Mosaic » et les autres noms de produits sont des marques de leurs propriétaires et ne sont utilisés ici que pour indiquer quelles cartes ces redessins décrivent. Les conceptions originales des cartes appartiennent à Seek Thermal ; les redessins sont publiés à des fins de documentation, de réparation et d’interopérabilité.",

  "licences.title": "Licences",
  /* {owner}: the copyright holder. */
  "licences.intro": "Copyright 2026 {owner}. Les licences couvrent le travail propre de l’auteur :",
  /* {licence}: the licence's id (CERN-OHL-S-2.0, CC-BY-SA-4.0, MIT). */
  "licences.hardware":
    "Matériel : les projets KiCad et tout ce que ce site en dérive (dessins des couches, rendus, modèles 3D, géométrie, schémas) : **{licence}**.",
  /* {path}: the photos' folder in the repository (photo/<board>/). */
  "licences.photos":
    "Photos et documentation : **{licence}**. Les photos de ce site sont alignées sur la carte (rééchantillonnées une seule fois sur la grille de la carte), une adaptation des photos publiées ; les originaux, avec leur bandeau de légende, sont dans le dépôt (`{path}`).",
  "licences.code": "Outils et code de ce site : **{licence}**.",
  /* <licence/>, <licences/>: links to the LICENSE file and the LICENSES/ folder. */
  "licences.full": "Textes complets : <licence/> et <licences/>.",

  "credits.title": "Crédits",
  "credits.models":
    "Les modèles des composants standard des vues 3D proviennent de la bibliothèque KiCad (CC-BY-SA-4.0 avec la clause d’exception des bibliothèques KiCad pour les conceptions et les fichiers générés). Les puces des capteurs, l’obturateur, les connecteurs, les filtres et les réseaux de ferrites sont des modèles propres à l’auteur, dessinés d’après les fiches techniques des composants.",
  /* {kicad}: KiCad's version (10.0.8). <notices>…</notices>: the link to the bundled libraries' licence notices. */
  "credits.tools":
    "Réalisé avec KiCad {kicad}. Le site utilise React, three.js, deck.gl (avec luma.gl, loaders.gl, math.gl, earcut) et Vite (MIT / ISC) : <notices>leurs mentions de licence</notices>.",
  "credits.datasheets":
    "Les fiches techniques renvoient aux sites de leurs fabricants ; elles ne sont pas hébergées ici.",

  "site.title": "Ce site",
  /* {tag}: the release tag; {commit}: the git commit; {built}: the build date. <repo/>: the link to the repository. */
  "site.text":
    "Généré par GitHub Actions à partir de la version `{tag}` (commit `{commit}`, {built}). Pas de cookies, pas de mesure d’audience, aucune requête vers d’autres sites. Code source et tickets : <repo/>.",

  "cite.title": "Comment citer",
} satisfies Translation<"about", "fr">;
