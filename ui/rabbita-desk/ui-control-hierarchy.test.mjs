// Generated from ui/desk-web/ui_control_hierarchy_test_mjs/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "node:test"
import * as deskImport1 from "node:assert/strict"
import * as deskImport2 from "node:fs"
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
var _M0FP36vectie14moondesk_2dweb6bridge7missing = _M0FP36vectie14moondesk_2dweb6bridge6global("undefined");
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(self, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi(self, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value19apply__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi(self, key, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(self, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi(self, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js6Object3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
}
function _M0FP36vectie14moondesk_2dweb6bridge6global(name) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, name);
}
function _M0FP36vectie14moondesk_2dweb6bridge7present(item) {
  return !_M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item) && !_M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null(item);
}
function _M0FP36vectie14moondesk_2dweb6bridge3get(target, key) {
  return _M0FP36vectie14moondesk_2dweb6bridge7present(target) ? _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(target, key) : _M0FP36vectie14moondesk_2dweb6bridge7missing;
}
function _M0FP36vectie14moondesk_2dweb6bridge4call(target, name, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value19apply__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(target, name, args);
}
function _M0FP36vectie14moondesk_2dweb6bridge6invoke(target, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(target, args);
}
function _M0FP36vectie14moondesk_2dweb6bridge9construct(target, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(target, args);
}
function _M0FP36vectie14moondesk_2dweb6bridge6object(items) {
  const obj = _M0MP319moonbit_2dcommunity7rabbita2js6Object3new();
  const _bind = items.len;
  const _bind$2 = items.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const _foreach_element = _bind$2[_];
      const _k = _foreach_element._0;
      const _v = _foreach_element._1;
      _M0MP319moonbit_2dcommunity7rabbita2js6Object3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(obj, _k, _v);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return obj;
}
function _M0FP36vectie14moondesk_2dweb33ui__control__hierarchy__test__mjs10initialize(bindings) {
  const _p = (v_file) => {
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "readFileSync");
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URL"), [v_file, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "meta"), "url")]);
    const _p$2 = "utf8";
    return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp, [_tmp$2, _p$2]);
  };
  const v_read = _p;
  const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$2 = "selects and menus share the hierarchy tokens instead of surface-specific chevrons and heights";
  const _p$3 = () => {
    const _p$4 = "./styles/type-hierarchy.css";
    const v_css = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_read, [_p$4]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$5 = "One native select style";
    const _p$6 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "match", [v_css, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_p$5, _p$6])]);
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$7 = "select:not\\(\\[multiple\\]\\)\\s*\\{[^}]*height: var\\(--control-height\\)";
    const _p$8 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "match", [v_css, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$7, _p$8])]);
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$9 = "select:not\\(\\[multiple\\]\\)\\s*\\{[^}]*chevron-down\\.svg";
    const _p$10 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "match", [v_css, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$7, [_p$9, _p$10])]);
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$11 = "\\.source-file-action-menu,[^}]*\\.mooncode-composer-settings-body,[^}]*\\.code-column-resize-menu\\)\\s*\\{[^}]*border-radius: var\\(--radius-popover\\)";
    const _p$12 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "match", [v_css, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$9, [_p$11, _p$12])]);
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$13 = "\\.coding-setup select \\{ appearance:";
    const _p$14 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "doesNotMatch", [v_css, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$11, [_p$13, _p$14])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp, [_p$2, _p$3]);
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$4 = "responsive pane geometry has one owner and Flow uses its available height";
  const _p$5 = () => {
    const _p$6 = "./styles/code-workbench.css";
    const v_old = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_read, [_p$6]);
    const _p$7 = "./styles/workbench-layout.css";
    const v_layout = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_read, [_p$7]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$8 = "grid-template-columns: minmax\\((260|220)px";
    const _p$9 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "doesNotMatch", [v_old, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$8, _p$9])]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$10 = "height: 50dvh";
    const _p$11 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "doesNotMatch", [v_old, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$6, [_p$10, _p$11])]);
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$12 = "data-column-layout=\"single\"";
    const _p$13 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "match", [v_layout, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$8, [_p$12, _p$13])]);
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$14 = "workspace-column-resizer\\[hidden\\]";
    const _p$15 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "match", [v_layout, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$10, [_p$14, _p$15])]);
    const _p$16 = "./styles/destination-layout.css";
    const v_destinations = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_read, [_p$16]);
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$17 = "\\.flow-main \\{[^}]*height: 100%";
    const _p$18 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "match", [v_destinations, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$12, [_p$17, _p$18])]);
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$19 = "flow-composer-infinite \\{[^}]*flex: 1 0 320px; height: auto";
    const _p$20 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$13, "match", [v_destinations, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$14, [_p$19, _p$20])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$4, _p$5]);
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moondesk_2dweb33ui__control__hierarchy__test__mjs10initialize({meta: import.meta, "test": deskImport0["default"], "assert": deskImport1["default"], "readFileSync": deskImport2["readFileSync"]});
