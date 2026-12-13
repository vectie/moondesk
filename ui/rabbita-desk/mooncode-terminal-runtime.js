// Generated from ui/desk-web/mooncode_terminal_runtime_js/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "@xterm/xterm"
import * as deskImport1 from "@xterm/addon-fit"
import * as deskImport2 from "@xterm/addon-search"
import * as deskImport3 from "./ui-icons.js"
import * as deskImport4 from "./ui-locale.js"
import "@xterm/xterm/css/xterm.css"
import "./styles/mooncode-terminal.css"
import { initialize } from './generated/mooncode_terminal_runtime_js.js'
const deskModule = initialize({"Terminal": deskImport0["Terminal"], "FitAddon": deskImport1["FitAddon"], "SearchAddon": deskImport2["SearchAddon"], "iconMarkup": deskImport3["iconMarkup"], "setIconButton": deskImport3["setIconButton"], "uiText": deskImport4["uiText"], "setUiText": deskImport4["setUiText"]});
export const installMoonCodeTerminal = deskModule["installMoonCodeTerminal"];
