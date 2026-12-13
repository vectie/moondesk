// Generated from ui/desk-web/workspace_motion_runtime_test_mjs/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "node:assert/strict"
import * as deskImport1 from "node:fs"
import * as deskImport2 from "node:test"
import * as deskImport3 from "jsdom"
import * as deskImport4 from "./workspace-motion-runtime.js"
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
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
function _M0FP36vectie14moondesk_2dweb6bridge3put(target, key, item) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(target, key, item);
  return item;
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
function _M0FP36vectie14moondesk_2dweb6bridge12throw__error(error) {
  const signal = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("AbortSignal"), "abort", [error]);
  return _M0FP36vectie14moondesk_2dweb6bridge4call(signal, "throwIfAborted", []);
}
function _M0FP36vectie14moondesk_2dweb37workspace__motion__runtime__test__mjs10initialize(bindings) {
  const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p = "embedded detection identifies standalone vs cross-origin iframe hosts safely";
  const _p$2 = () => {
    const v_standalone = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_standalone, "self", v_standalone);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_standalone, "top", v_standalone);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "isEmbeddedInHost"), [v_standalone]), false]);
    const v_embedded = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "self", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)) }, { _0: "top", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)) }], 2));
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "isEmbeddedInHost"), [v_embedded]), true]);
    const object_553 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _p$3 = "self";
    const _p$4 = () => _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "defineProperty", [object_553, _p$3, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "get", _1: _p$4 }, { _0: "configurable", _1: true }, { _0: "enumerable", _1: true }], 3))]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _p$5 = "top";
    const _p$6 = () => {
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$7 = "SecurityError";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$7]));
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "defineProperty", [object_553, _p$5, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "get", _1: _p$6 }, { _0: "configurable", _1: true }, { _0: "enumerable", _1: true }], 3))]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "isEmbeddedInHost"), [object_553]), true]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp, [_p, _p$2]);
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$3 = "mode indicator aligns smoothly with the active mode button";
  const _p$4 = () => {
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "JSDOM");
    const _p$5 = "\n    <header class=\"title-bar\">\n      <div class=\"workspace-mode-toggle\">\n        <button class=\"mode-button\">Desk</button>\n        <button class=\"mode-button active\">Wiki</button>\n        <button class=\"mode-button\">Code</button>\n      </div>\n    </header>\n  ";
    const v_dom = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_p$5]);
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_dom, "window"), "document");
    const _p$6 = ".workspace-mode-toggle";
    const v_toggle = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "querySelector", [_p$6]);
    const _p$7 = ".mode-button.active";
    const v_active = _M0FP36vectie14moondesk_2dweb6bridge4call(v_toggle, "querySelector", [_p$7]);
    const _p$8 = () => _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "left", _1: 100 }, { _0: "width", _1: 240 }], 2));
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_toggle, "getBoundingClientRect", _p$8);
    const _p$9 = () => _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "left", _1: 176 }, { _0: "width", _1: 64 }], 2));
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_active, "getBoundingClientRect", _p$9);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "syncModeIndicator"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_dom, "window"), "document")]), true]);
    const _p$10 = ".md-mode-indicator";
    const v_indicator = _M0FP36vectie14moondesk_2dweb6bridge4call(v_toggle, "querySelector", [_p$10]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "ok", [v_indicator]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_indicator, "style"), "width");
    const _p$11 = "64px";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "equal", [_tmp$6, _p$11]);
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_indicator, "style"), "transform");
    const _p$12 = "translateX(76px)";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "equal", [_tmp$8, _p$12]);
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_toggle, "dataset"), "indicatorReady");
    const _p$13 = "true";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "equal", [_tmp$10, _p$13]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$3, _p$4]);
  const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$5 = "moondesk-motion.css enforces reduced-motion safety and avoids smooth scrolling on editors";
  const _p$6 = () => {
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "fs");
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("URL");
    const _p$7 = "./styles/moondesk-motion.css";
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$7, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "meta"), "url")]);
    const _p$8 = "utf8";
    const v_css = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "readFileSync", [_tmp$6, _p$8]);
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$9 = "prefers-reduced-motion:\\s*reduce";
    const _p$10 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "match", [v_css, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$8, [_p$9, _p$10])]);
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$11 = "html\\[data-embedded=\"moonproj\"\\]";
    const _p$12 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "match", [v_css, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$10, [_p$11, _p$12])]);
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$13 = "scroll-behavior:\\s*smooth";
    const _p$14 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "doesNotMatch", [v_css, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$12, [_p$13, _p$14])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$5, _p$6]);
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$7 = "moondesk-code-clean.css floats composer status without resizing and keeps solid layers";
  const _p$8 = () => {
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "fs");
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("URL");
    const _p$9 = "./styles/moondesk-code-clean.css";
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$6, [_p$9, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "meta"), "url")]);
    const _p$10 = "utf8";
    const v_css = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "readFileSync", [_tmp$7, _p$10]);
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$11 = "\\.mooncode-composer \\.mooncode-composer-status[\\s\\S]*position:\\s*absolute";
    const _p$12 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "match", [v_css, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$9, [_p$11, _p$12])]);
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$13 = "\\.code-workbench-heading[\\s\\S]*z-index:\\s*20";
    const _p$14 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "match", [v_css, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$11, [_p$13, _p$14])]);
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$15 = "prefers-reduced-motion:\\s*reduce";
    const _p$16 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "match", [v_css, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$13, [_p$15, _p$16])]);
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$17 = "scroll-behavior:\\s*smooth";
    const _p$18 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$14, "doesNotMatch", [v_css, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$15, [_p$17, _p$18])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_p$7, _p$8]);
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moondesk_2dweb37workspace__motion__runtime__test__mjs10initialize({meta: import.meta, "assert": deskImport0["default"], "fs": deskImport1["default"], "test": deskImport2["default"], "JSDOM": deskImport3["JSDOM"], "isEmbeddedInHost": deskImport4["isEmbeddedInHost"], "syncModeIndicator": deskImport4["syncModeIndicator"]});
