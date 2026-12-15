/**
 * English: the source language, bundled with the site. Every other language is checked against this one (see
 * ../../types.ts) and falls back to it key by key. One file per namespace, so the agents filling different areas never
 * edit the same file; README.md ("Namespaces and owners") says who owns which.
 */

import about from "./about";
import app from "./app";
import board from "./board";
import boardMini from "./boardMini";
import boards from "./boards";
import boardview from "./boardview";
import common from "./common";
import home from "./home";
import layers from "./layers";
import model3d from "./model3d";
import pair from "./pair";
import pairs from "./pairs";
import schematic from "./schematic";
import stack3d from "./stack3d";
import viewer from "./viewer";

export const en = {
  common,
  app,
  home,
  board,
  pair,
  about,
  boards,
  pairs,
  viewer,
  layers,
  model3d,
  stack3d,
  boardview,
  schematic,
  boardMini,
} as const;

export default en;
