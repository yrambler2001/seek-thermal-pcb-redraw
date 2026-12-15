/** European Portuguese (português europeu, pt-PT): every namespace, checked against English (../en/index.ts) with this language's plural forms. */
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

const pt: Dictionary<"pt"> = { common, app, home, board, pair, about, boards, pairs, viewer, layers, model3d, stack3d, boardview, schematic, boardMini };
export default pt;
