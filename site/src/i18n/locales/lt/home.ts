/** Namespace `home`, Lietuvių (lt). Translated from ../../locales/en/home.ts (its comments kept). */
import type { Translation } from "../../types";

export default {
  "intro.title": "Devynios Seek Thermal plokštės, perbraižytos KiCad programa",
  "intro.text":
    "Keturios kameros (pagrindinės) plokštės ir penkios jutiklio plokštės, kiekviena perbraižyta KiCad 10 programa iš originalo nuotraukų, sluoksnis po sluoksnio: varis, kontūras, skylės, litavimo kaukė, šilkografija ir grandinių sąrašas. Peržiūrėkite kiekvieną sluoksnį taip, kaip jį braižo KiCad ir kaip jis atrodo nuotraukoje, 3D modelį, boardview ir schemą; failai yra leidime.",
  /* Said only where a mouse or a pen can hover (not on touch screens): each tile's picture has four invisible zones. */
  "intro.hover":
    "Užveskite žymeklį ant plytelės paveikslėlio: jo viršutinė pusė rodo perbraižymą, apatinė – originalo nuotrauką; kairioji pusė – viršutinę plokštės pusę, dešinioji – apatinę (žiūrint iš apačios).",
  /* The intro with the hover sentence after it: {text} is intro.text, {hover} intro.hover. */
  "intro.withHover": "{text} {hover}",

  "group.camera": "Kamerų plokštės",
  "group.sensor": "Jutiklių plokštės",

  /* A tile's picture: our 3D render of the board, or KiCad's render where the data has no 3D render. {board} is the
   * board's id. */
  "tile.alt3d": "{board} 3D atvaizdas, viršutinė pusė",
  "tile.altKicad": "{board} KiCad atvaizdas, viršutinė pusė",
  /* A tile's facts: {layers} is common:count.copperLayers, {size} common:size.mm, {parts} common:count.parts. */
  "tile.facts": "{layers}, {size}, {parts}",
  /* {boards}: board ids, joined with common:list.comma. */
  "tile.usedWith": "naudojama su {boards}",

  "pairs.title": "Poros",
  "pairs.text":
    "Kiekviena jutiklio plokštė jungiama prie pagrindinės plokštės; porų schemos rodo jas abi kaip vieną grandinę.",
  /* After a pair's link: {board} is the complete board (one board in the original camera) the pair splits in two. */
  "pairs.splitOf": "(padalytas {board} variantas)",
} satisfies Translation<"home", "lt">;
