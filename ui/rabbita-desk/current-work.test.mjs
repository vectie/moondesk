// Generated from ui/desk-web/current_work_test_mjs/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "node:test"
import * as deskImport1 from "node:assert/strict"
import * as deskImport2 from "jsdom"
import * as deskImport3 from "./current-work.js"
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuesE(self, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi(self, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuedE(self, args) {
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
function _M0FP36vectie14moondesk_2dweb6bridge4text(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(item) ? item : _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuesE(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [item]);
}
function _M0FP36vectie14moondesk_2dweb6bridge6number(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(item) ? item : _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuedE(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), [item]);
}
function _M0FP36vectie14moondesk_2dweb6bridge3add(a, b) {
  if (_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(a) || _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(b)) {
    const _p = `${_M0FP36vectie14moondesk_2dweb6bridge4text(a)}${_M0FP36vectie14moondesk_2dweb6bridge4text(b)}`;
    return _p;
  } else {
    const _p = _M0FP36vectie14moondesk_2dweb6bridge6number(a) + _M0FP36vectie14moondesk_2dweb6bridge6number(b);
    return _p;
  }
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
function _M0FP36vectie14moondesk_2dweb6bridge4list(items) {
  return items;
}
function _M0FP36vectie14moondesk_2dweb6bridge6spread(items) {
  return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list(items), "flat", []);
}
function _M0FP36vectie14moondesk_2dweb24current__work__test__mjs10initialize(bindings) {
  const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p = "current work groups by decision, reopens the right conversation and hides duplicate paths";
  const _p$2 = () => {
    const _p$3 = "b";
    const _tmp$2 = { _0: "workspace_id", _1: _p$3 };
    const _p$4 = "a";
    const _tmp$3 = { _0: "id", _1: _p$4 };
    const _p$5 = "Fix";
    const _tmp$4 = { _0: "code_tasks", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, { _0: "title", _1: _p$5 }, { _0: "updated_at", _1: 21 }], 3))]) };
    const _p$6 = "dir";
    const _p$7 = "dir/input.md";
    const _p$8 = "dir/other.md";
    const _tmp$5 = { _0: "recent_paths", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_p$6, _p$7, _p$8]) };
    const _p$9 = "dir";
    const v_state = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$4, _tmp$5, { _0: "recent_directories", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_p$9]) }], 4));
    const _p$10 = "a";
    const _tmp$6 = { _0: "id", _1: _p$10 };
    const _p$11 = "Report";
    const _tmp$7 = { _0: "title", _1: _p$11 };
    const _p$12 = "dir/input.md";
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, _tmp$7, { _0: "document", _1: _p$12 }, { _0: "updated_at", _1: 20 }, { _0: "chat", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([]) }], 5));
    const _p$13 = "b";
    const v_threads = _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$8, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: _p$13 }, { _0: "archived", _1: true }], 2))]);
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 8 }], 1));
    const _p$14 = (_v__, v_i) => {
      const _tmp$11 = { _0: "id", _1: v_i };
      const _p$15 = "g";
      const _tmp$12 = { _0: "goal_id", _1: _p$15 };
      const _p$16 = "a";
      const _tmp$13 = { _0: "conversation_id", _1: _p$16 };
      const _p$17 = "failure-";
      const _tmp$14 = { _0: "run_id", _1: _M0FP36vectie14moondesk_2dweb6bridge3add(_p$17, v_i) };
      const _p$18 = "failed";
      return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$11, _tmp$12, _tmp$13, _tmp$14, { _0: "decision", _1: _p$18 }, { _0: "created_at", _1: _M0FP36vectie14moondesk_2dweb6bridge3add(v_i, 1) }], 6));
    };
    const v_failures = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "from", [_tmp$10, _p$14]);
    const v_rows = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "currentWork"), [v_state, v_threads, v_failures]);
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$15 = (v_r) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_r, "key");
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_rows, "map", [_p$15]);
    const _p$16 = "thread:a";
    const _p$17 = "code:a";
    const _p$18 = "file:dir/other.md";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "deepEqual", [_tmp$12, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$16, _p$17, _p$18])]);
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_rows, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "item"), "run_id");
    const _p$19 = "failure-7";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$13, "equal", [_tmp$14, _p$19]);
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "JSDOM");
    const _p$20 = "<aside/>";
    const v_dom = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$15, [_p$20]);
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_dom, "window"), "document");
    const _p$21 = "aside";
    const v_host = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$16, "querySelector", [_p$21]);
    const v_clicked = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "renderCurrentWork");
    const _p$22 = (v_row) => {
      v_clicked.val = v_row;
      v_clicked.val;
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$17, [v_host, v_rows, _p$22]);
    const _p$23 = "button";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(v_host, "querySelector", [_p$23]), "click", []);
    const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_clicked.val, "item"), "run_id");
    const _p$24 = "failure-7";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$18, "equal", [_tmp$19, _p$24]);
    const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "currentWork");
    const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_failures]);
    const _tmp$22 = { _0: "id", _1: 9 };
    const _p$25 = "done";
    const _tmp$23 = { _0: "run_id", _1: _p$25 };
    const _p$26 = "g";
    const _tmp$24 = { _0: "goal_id", _1: _p$26 };
    const _p$27 = "a";
    const _tmp$25 = { _0: "conversation_id", _1: _p$27 };
    const _p$28 = "done";
    const v_recovered = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$20, [v_state, v_threads, _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_tmp$21, _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$22, _tmp$23, _tmp$24, _tmp$25, { _0: "decision", _1: _p$28 }, { _0: "created_at", _1: 11 }], 6))])]))]);
    const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$29 = (v_r) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_r, "kind");
    const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_recovered, "map", [_p$29]);
    const _p$30 = "code";
    const _p$31 = "thread";
    const _p$32 = "file";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$26, "deepEqual", [_tmp$27, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$30, _p$31, _p$32])]);
    const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "renderCurrentWork");
    const _p$33 = (v_row) => {
      v_clicked.val = v_row;
      v_clicked.val;
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$28, [v_host, v_recovered, _p$33]);
    const _p$34 = "button";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_host, "querySelectorAll", [_p$34]), _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "click", []);
    const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_clicked.val, "item"), "id");
    const _p$35 = "a";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$29, "equal", [_tmp$30, _p$35]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_dom, "window"), "close", []);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp, [_p, _p$2]);
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$3 = "reading Desk, refreshing, and re-opening the same buffer do not reorder recent work";
  const _p$4 = () => {
    const _p$5 = "Code";
    const _tmp$3 = { _0: "workspace_mode", _1: _p$5 };
    const _p$6 = "main.tex";
    const v_code = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, { _0: "opened_source", _1: _p$6 }], 2));
    const v_visits = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "workVisit"), [v_code, _M0FP36vectie14moondesk_2dweb6bridge4list([]), 200]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "workVisit"), [v_code, v_visits, 500]), v_visits]);
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "workVisit");
    const object_1810 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_1810, v_code]);
    const _p$7 = "Desk";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_1810, "workspace_mode", _p$7);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [object_1810, v_visits, 600]), v_visits]);
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "currentWork"), [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "visits", _1: v_visits }], 1)), _M0FP36vectie14moondesk_2dweb6bridge4list([])]), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "item");
    const _p$8 = "main.tex";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "equal", [_tmp$7, _p$8]);
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "workVisit");
    const object_1950 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_1950, v_code]);
    const _p$9 = "1";
    const _tmp$9 = { _0: "id", _1: _p$9 };
    const _p$10 = "Fix";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_1950, "code_tasks", _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$9, { _0: "title", _1: _p$10 }], 2))]));
    const _p$11 = "1";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_1950, "code_session_id", _p$11);
    const v_session = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [object_1950, v_visits, 700]);
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "currentWork"), [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "visits", _1: v_session }], 1)), _M0FP36vectie14moondesk_2dweb6bridge4list([])]), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "title");
    const _p$12 = "Fix";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "equal", [_tmp$11, _p$12]);
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "currentWork"), [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "visits", _1: v_session }, { _0: "code_listed", _1: true }], 2)), _M0FP36vectie14moondesk_2dweb6bridge4list([])]), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "item");
    const _p$13 = "main.tex";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "equal", [_tmp$13, _p$13]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$3, _p$4]);
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moondesk_2dweb24current__work__test__mjs10initialize({"test": deskImport0["default"], "assert": deskImport1["default"], "JSDOM": deskImport2["JSDOM"], "currentWork": deskImport3["currentWork"], "renderCurrentWork": deskImport3["renderCurrentWork"], "workVisit": deskImport3["workVisit"]});
