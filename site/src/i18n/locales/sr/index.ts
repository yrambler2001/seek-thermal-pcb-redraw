/** Serbian, Latin script, ekavian (sr, `sr-Latn`): every namespace, checked against English (../../types.ts, `Dictionary<"sr">`). */

import type { Dictionary } from "../../types";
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

const sr: Dictionary<"sr"> = { common, app, home, board, pair, about, boards, pairs, viewer, layers, model3d, stack3d, boardview, schematic, boardMini };
export default sr;
