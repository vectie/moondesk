// Generated from ui/desk-web/workspace_results_runtime_test_mjs/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "node:assert/strict"
import * as deskImport1 from "node:test"
import * as deskImport2 from "./work-results.js"
import * as deskImport3 from "./workspace-results-runtime.js"
import * as deskImport4 from "./mooncode-calendar-runtime.js"
import * as deskImport5 from "./workspace-room-runtime.js"
import * as deskImport6 from "./document-editing-runtime.js"
import * as deskImport7 from "./workspace-artifact-export.js"
import * as deskImport8 from "./book-calendar-runtime.js"
import * as deskImport9 from "./document-table-runtime.js"
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPC13ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool = (value) => Object.is(typeof value, 'boolean');
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
var _M0FP36vectie14moondesk_2dweb6bridge7missing = _M0FP36vectie14moondesk_2dweb6bridge6global("undefined");
function _M0MPC16string10StringView16lexical__compare(self, other) {
  const self_len = self.end - self.start | 0;
  const other_len = other.end - other.start | 0;
  const min_len = self_len < other_len ? self_len : other_len;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < min_len) {
      const x = self.str.charCodeAt(self.start + i | 0);
      const y = other.str.charCodeAt(other.start + i | 0);
      if (x !== y) {
        return x < y ? -1 : 1;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return $compare_int(self_len, other_len);
}
function _M0MPC16string6String16lexical__compare(self, other) {
  return _M0MPC16string10StringView16lexical__compare(new _M0TPC16string10StringView(self, 0, self.length), new _M0TPC16string10StringView(other, 0, other.length));
}
function _M0MPC15array5Array20unsafe__make__uninitGRP319moonbit_2dcommunity7rabbita2js5ValueE(len) {
  return new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(new Array(len), len);
}
function _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(x) {
  return new _M0TPC13ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(x);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, index) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, index);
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuebE(self, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi(self, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value19apply__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi(self, key, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value19apply__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValuebE(self, key, args) {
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
function _M0FP36vectie14moondesk_2dweb6bridge5truth(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(item) ? item : _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuebE(_M0FP36vectie14moondesk_2dweb6bridge6global("Boolean"), [item]);
}
function _M0FP36vectie14moondesk_2dweb6bridge5equal(a, b) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(a) && _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(b) ? _M0FP36vectie14moondesk_2dweb6bridge6number(a) === _M0FP36vectie14moondesk_2dweb6bridge6number(b) : _M0MP319moonbit_2dcommunity7rabbita2js5Value19apply__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValuebE(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "is", [a, b]);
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
function _M0FP36vectie14moondesk_2dweb6bridge7entries(item) {
  const items = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [item]);
  const _p = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(items, "length");
  if (_p <= 0) {
    return new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE([], 0);
  } else {
    const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p);
    let _tmp = 0;
    while (true) {
      const _p$3 = _tmp;
      if (_p$3 < _p) {
        const _p$4 = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(items, _p$3);
        _p$2.buf[_p$3] = _p$4;
        _tmp = _p$3 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _p$2;
  }
}
function _M0FP36vectie14moondesk_2dweb6bridge6spread(items) {
  return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list(items), "flat", []);
}
function _M0FP36vectie14moondesk_2dweb6bridge7compare(a, b, op) {
  if (_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(a) && _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(b)) {
    const order = _M0MPC16string6String16lexical__compare(_M0FP36vectie14moondesk_2dweb6bridge4text(a), _M0FP36vectie14moondesk_2dweb6bridge4text(b));
    switch (op) {
      case "<": {
        return order < 0;
      }
      case ">": {
        return order > 0;
      }
      case "<=": {
        return order <= 0;
      }
      default: {
        return order >= 0;
      }
    }
  } else {
    const x = _M0FP36vectie14moondesk_2dweb6bridge6number(a);
    const y = _M0FP36vectie14moondesk_2dweb6bridge6number(b);
    switch (op) {
      case "<": {
        return x < y;
      }
      case ">": {
        return x > y;
      }
      case "<=": {
        return x <= y;
      }
      default: {
        return x >= y;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb38workspace__results__runtime__test__mjs10initialize(bindings) {
  const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p = "result inbox joins scheduled outcomes to output files without duplicate runs";
  const _p$2 = () => {
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resultBundles");
    const _p$3 = "run";
    const _tmp$3 = { _0: "type", _1: _p$3 };
    const _p$4 = "r1";
    const _tmp$4 = { _0: "run_id", _1: _p$4 };
    const _p$5 = "Create report";
    const _tmp$5 = { _0: "title", _1: _p$5 };
    const _p$6 = "done";
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, _tmp$5, { _0: "status", _1: _p$6 }], 4));
    const _p$7 = "artifact";
    const _tmp$7 = { _0: "type", _1: _p$7 };
    const _p$8 = "r1";
    const _tmp$8 = { _0: "run_id", _1: _p$8 };
    const _p$9 = "Report";
    const _tmp$9 = { _0: "title", _1: _p$9 };
    const _p$10 = "reports/result.md";
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "work", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$6, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, _tmp$8, _tmp$9, { _0: "path", _1: _p$10 }], 4))]) }], 1));
    const _p$11 = "c1";
    const _tmp$11 = { _0: "id", _1: _p$11 };
    const _p$12 = "background_result";
    const _tmp$12 = { _0: "role", _1: _p$12 };
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
    const _p$13 = "b1";
    const _tmp$14 = { _0: "id", _1: _p$13 };
    const _p$14 = "r1";
    const _tmp$15 = { _0: "run_id", _1: _p$14 };
    const _p$15 = "Report ready";
    const _tmp$16 = { _0: "summary", _1: _p$15 };
    const _p$16 = "reports/result.md";
    const v_bundles = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_tmp$10, _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$11, { _0: "chat", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$12, { _0: "content", _1: _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$13, "stringify", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$14, _tmp$15, _tmp$16, { _0: "path", _1: _p$16 }, { _0: "warning", _1: true }], 5))]) }], 2))]) }], 2))])]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_bundles, "length"), 1]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_bundles, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "artifacts"), "length"), 1]);
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_bundles, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "conversation_id");
    const _p$17 = "c1";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "equal", [_tmp$18, _p$17]);
    const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "filterResultBundles");
    const _p$18 = "attention";
    const _p$19 = "result.md";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$19, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$20, [v_bundles, _p$18, _p$19]), "length"), 1]);
    const v_receipts = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_bundles, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "id")), _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_bundles, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "revision") }], 1));
    const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "filterResultBundles");
    const _p$20 = "unread";
    const _p$21 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$21, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$22, [v_bundles, _p$20, _p$21, v_receipts]), "length"), 0]);
    const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "filterResultBundles");
    const object_1612 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_1612, _M0FP36vectie14moondesk_2dweb6bridge3get(v_bundles, _M0FP36vectie14moondesk_2dweb6bridge4text(0))]);
    const _p$22 = "new result";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_1612, "revision", _p$22);
    const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge4list([object_1612]);
    const _p$23 = "unread";
    const _p$24 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$23, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$24, [_tmp$25, _p$23, _p$24, v_receipts]), "length"), 1]);
    const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resultBundles");
    const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const _p$25 = "nightly";
    const _tmp$30 = { _0: "id", _1: _p$25 };
    const _p$26 = "Nightly review";
    const _tmp$31 = { _0: "title", _1: _p$26 };
    const _p$27 = "code-nightly";
    const _tmp$32 = { _0: "session_id", _1: _p$27 };
    const _p$28 = "run-1";
    const _tmp$33 = { _0: "last_command_id", _1: _p$28 };
    const _tmp$34 = { _0: "last_finished_at", _1: 1793350800 };
    const _p$29 = "failed";
    const _tmp$35 = { _0: "last_status", _1: _p$29 };
    const _p$30 = "Review code";
    const v_scheduled = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$26, [_tmp$27, _tmp$28, _tmp$29, _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$30, _tmp$31, _tmp$32, _tmp$33, _tmp$34, _tmp$35, { _0: "prompt", _1: _p$30 }], 7))])]);
    const _tmp$36 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$37 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_scheduled, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "conversation_kind");
    const _p$31 = "code";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$36, "equal", [_tmp$37, _p$31]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_scheduled, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "attention"), true]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp, [_p, _p$2]);
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$3 = "result timestamps accept server millisecond strings, schedule seconds and ISO dates";
  const _p$4 = () => {
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resultTimestamp");
    const _p$5 = "1791865577432";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_p$5]), 1791865577432]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resultTimestamp");
    const _p$6 = "1791865577";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_p$6]), 1.791865577e+12]);
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resultTimestamp");
    const _p$7 = "2026-10-13T00:00:00Z";
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [_p$7]);
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge6global("Date");
    const _p$8 = "2026-10-13T00:00:00Z";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "equal", [_tmp$9, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "parse", [_p$8])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$3, _p$4]);
  const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$5 = "calendar shows hourly events across the week and omits paused and past one-off work";
  const _p$6 = () => {
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Date");
    const _p$7 = "2026-10-13T00:00:00Z";
    const v_start = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$7]);
    const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge4call(v_start, "getTime", [])) / _M0FP36vectie14moondesk_2dweb6bridge6number(1000);
    const v_seconds = _p$8;
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "scheduleOccurrences");
    const _p$9 = "hourly";
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: _p$9 }, { _0: "enabled", _1: true }, { _0: "interval_seconds", _1: 3600 }, { _0: "next_due_at", _1: v_seconds }], 4));
    const _p$10 = "once";
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: _p$10 }, { _0: "enabled", _1: true }, { _0: "repeat", _1: false }, { _0: "interval_seconds", _1: 60 }, { _0: "next_due_at", _1: _M0FP36vectie14moondesk_2dweb6bridge3add(v_seconds, 30) }], 5));
    const _p$11 = "old";
    const _tmp$8 = { _0: "id", _1: _p$11 };
    const _tmp$9 = { _0: "enabled", _1: true };
    const _tmp$10 = { _0: "repeat", _1: false };
    const _tmp$11 = { _0: "interval_seconds", _1: 60 };
    const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_seconds) - _M0FP36vectie14moondesk_2dweb6bridge6number(30);
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, _tmp$9, _tmp$10, _tmp$11, { _0: "next_due_at", _1: _p$12 }], 5));
    const _p$13 = "paused";
    const v_events = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$6, _tmp$7, _tmp$12, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: _p$13 }, { _0: "enabled", _1: false }, { _0: "interval_seconds", _1: 60 }, { _0: "next_due_at", _1: v_seconds }], 4))]), v_start, 2]);
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$14 = (v_item) => {
      const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "schedule"), "id");
      const _p$15 = "hourly";
      const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$14, _p$15);
      return _p$16;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$13, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_events, "filter", [_p$14]), "length"), 48]);
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$15 = (v_item) => {
      const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "schedule"), "id");
      const _p$16 = "once";
      const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$15, _p$16);
      return _p$17;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$14, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_events, "filter", [_p$15]), "length"), 1]);
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$16 = (v_item) => {
      const _p$17 = "old";
      const _p$18 = "paused";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$17, _p$18]), "includes", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "schedule"), "id")]);
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_events, "filter", [_p$16]), "length"), 0]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$5, _p$6]);
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$7 = "calendar form carries local start, one-off intent and editable title to the owner API";
  const _p$8 = () => {
    const v_now = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    v_now.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Date"), "now", []);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "localDateTime");
    const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_now.val) / _M0FP36vectie14moondesk_2dweb6bridge6number(1000);
    const v_start = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [_M0FP36vectie14moondesk_2dweb6bridge3add(_p$9, 3600)]);
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "scheduleDraftPayload");
    const _p$10 = "task-one";
    const _tmp$7 = { _0: "id", _1: _p$10 };
    const _p$11 = "Review";
    const _tmp$8 = { _0: "title", _1: _p$11 };
    const _p$12 = "Check changes";
    const _tmp$9 = { _0: "prompt", _1: _p$12 };
    const _p$13 = "provider/model";
    const _tmp$10 = { _0: "model", _1: _p$13 };
    const _tmp$11 = { _0: "minutes", _1: 60 };
    const _p$14 = "once";
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, { _0: "repeat", _1: _p$14 }, { _0: "start", _1: v_start }], 7));
    const _p$15 = "book-a";
    const v_payload = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_tmp$12, _p$15, v_now.val]);
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_payload, "action");
    const _p$16 = "update";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$13, "equal", [_tmp$14, _p$16]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_payload, "repeat"), false]);
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_payload, "next_due_at");
    const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Date"), [v_start]), "getTime", [])) / _M0FP36vectie14moondesk_2dweb6bridge6number(1000);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "equal", [_tmp$16, _p$17]);
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$18 = () => {
      const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "scheduleDraftPayload");
      const object_3744 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_3744, v_payload]);
      const _p$19 = "invalid";
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_3744, "start", _p$19);
      const _p$20 = "book-a";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$18, [object_3744, _p$20, v_now.val]);
    };
    const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$19 = "start time";
    const _p$20 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "throws", [_p$18, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$18, [_p$19, _p$20])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_p$7, _p$8]);
  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$9 = "book room groups replies under their discussion and counts human reactions";
  const _p$10 = () => {
    const _p$11 = "one";
    const _tmp$6 = { _0: "id", _1: _p$11 };
    const _p$12 = "Question";
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, { _0: "text", _1: _p$12 }], 2));
    const _p$13 = "two";
    const _tmp$8 = { _0: "id", _1: _p$13 };
    const _p$14 = "Answer";
    const _tmp$9 = { _0: "text", _1: _p$14 };
    const _p$15 = "one";
    const v_messages = _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$7, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, _tmp$9, { _0: "reply_to", _1: _p$15 }], 3))]);
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "roomMessages"), [v_messages]);
    const _p$16 = (v_item) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "id");
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "map", [_p$16]);
    const _p$17 = "one";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "deepEqual", [_tmp$12, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$17])]);
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "roomMessages");
    const _p$18 = "one";
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$14, [v_messages, _p$18]);
    const _p$19 = (v_item) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "id");
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "map", [_p$19]);
    const _p$20 = "two";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$13, "deepEqual", [_tmp$16, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$20])]);
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "reactionCounts");
    const _p$21 = "a";
    const _tmp$19 = { _0: "actor_id", _1: _p$21 };
    const _p$22 = "agree";
    const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$19, { _0: "reaction", _1: _p$22 }], 2));
    const _p$23 = "b";
    const _tmp$21 = { _0: "actor_id", _1: _p$23 };
    const _p$24 = "agree";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$18, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "reactions", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$20, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$21, { _0: "reaction", _1: _p$24 }], 2))]) }], 1))]), _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "agree", _1: 2 }], 1))]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [_p$9, _p$10]);
  const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$11 = "calendar recurrence keeps local morning through daylight-saving changes and skips weekends";
  const _p$12 = () => {
    const _p$13 = "America/New_York";
    const v_timezone = _p$13;
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "zonedInputSeconds");
    const _p$14 = "2026-10-30T09:00";
    const v_friday = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [_p$14, v_timezone]);
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "scheduleOccurrences");
    const _tmp$9 = { _0: "enabled", _1: true };
    const _tmp$10 = { _0: "repeat", _1: true };
    const _p$15 = "weekdays";
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$9, _tmp$10, { _0: "recurrence", _1: _p$15 }, { _0: "timezone", _1: v_timezone }, { _0: "interval_seconds", _1: 86400 }, { _0: "next_due_at", _1: v_friday }], 6))]);
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6global("Date");
    const _p$16 = "2026-10-30T00:00:00Z";
    const v_events = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [_tmp$11, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$12, [_p$16]), 5]);
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$17 = (v_event) => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "localDateTime"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "time"), v_timezone]);
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_events, "map", [_p$17]);
    const _p$18 = "2026-10-30T09:00";
    const _p$19 = "2026-11-02T09:00";
    const _p$20 = "2026-11-03T09:00";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$13, "deepEqual", [_tmp$14, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$18, _p$19, _p$20])]);
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$21 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_events, _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "time")) - _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_events, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "time"));
    const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge6number(3) * _M0FP36vectie14moondesk_2dweb6bridge6number(86400);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "equal", [_p$21, _M0FP36vectie14moondesk_2dweb6bridge3add(_p$22, 3600)]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_p$11, _p$12]);
  const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$13 = "note formatting preserves surrounding text and targets whole selected lines for lists";
  const _p$14 = () => {
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "formatMarkdownSelection");
    const _p$15 = "Hello world!";
    const _p$16 = "bold";
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_p$15, 6, 11, _p$16]);
    const _p$17 = "Hello **world**!";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "deepEqual", [_tmp$10, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "text", _1: _p$17 }, { _0: "start", _1: 8 }, { _0: "end", _1: 13 }], 3))]);
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "formatMarkdownSelection");
    const _p$18 = "First\nSecond\nThird";
    const _p$19 = "list";
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$12, [_p$18, 0, 12, _p$19]), "text");
    const _p$20 = "- First\n- Second\nThird";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "equal", [_tmp$13, _p$20]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [_p$13, _p$14]);
  const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$15 = "standalone artifacts export editable values and escape embedded script-like user content";
  const _p$16 = () => {
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "standaloneArtifactHtml");
    const _p$17 = "<Report>";
    const _tmp$10 = { _0: "title", _1: _p$17 };
    const _p$18 = "Keep notes";
    const _tmp$11 = { _0: "purpose", _1: _p$18 };
    const _p$19 = "</script><script>alert(1)</script>";
    const _tmp$12 = { _0: "label", _1: _p$19 };
    const _p$20 = "42";
    const v_html = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, _tmp$11, { _0: "items", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$12, { _0: "value", _1: _p$20 }, { _0: "done", _1: true }], 3))]) }], 3))]);
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$21 = "&lt;Report&gt;";
    const _p$22 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$13, "match", [v_html, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$14, [_p$21, _p$22])]);
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$23 = "Download updated copy";
    const _p$24 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "match", [v_html, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$16, [_p$23, _p$24])]);
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$25 = "</script><script>alert(1)</script>";
    const _p$26 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_html, "includes", [_p$25]));
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "ok", [_p$26]);
    const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$27 = "\"value\":\"42\"";
    const _p$28 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$18, "match", [v_html, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$19, [_p$27, _p$28])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [_p$15, _p$16]);
  const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$17 = "calendar export keeps recurrence local time, reminder and document context";
  const _p$18 = () => {
    const _p$19 = "review";
    const _tmp$10 = { _0: "id", _1: _p$19 };
    const _p$20 = "Review, discuss";
    const _tmp$11 = { _0: "title", _1: _p$20 };
    const _tmp$12 = { _0: "starts_at", _1: 1793350800 };
    const _tmp$13 = { _0: "ends_at", _1: 1793354400 };
    const _p$21 = "Asia/Shanghai";
    const _tmp$14 = { _0: "timezone", _1: _p$21 };
    const _p$22 = "weekdays";
    const _tmp$15 = { _0: "recurrence", _1: _p$22 };
    const _tmp$16 = { _0: "remind_minutes", _1: 15 };
    const _p$23 = "reports/review.md";
    const v_event = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, _tmp$11, _tmp$12, _tmp$13, _tmp$14, _tmp$15, _tmp$16, { _0: "document_path", _1: _p$23 }], 8));
    const v_ics = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "calendarEventIcs"), [v_event]);
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$24 = "RRULE:FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR";
    const _p$25 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "match", [v_ics, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$18, [_p$24, _p$25])]);
    const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$26 = "DTSTART;TZID=Asia\\/Shanghai:";
    const _p$27 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$19, "match", [v_ics, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$20, [_p$26, _p$27])]);
    const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$28 = "TRIGGER:-PT15M";
    const _p$29 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$21, "match", [v_ics, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$22, [_p$28, _p$29])]);
    const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$30 = "SUMMARY:Review\\, discuss";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$23, "ok", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_ics, "includes", [_p$30])]);
    const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$31 = "reports\\/review.md";
    const _p$32 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$24, "match", [v_ics, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$25, [_p$31, _p$32])]);
    const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "bookCalendarOccurrences");
    const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge4list([v_event]);
    const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge6global("Date");
    const _p$33 = "2026-10-30T00:00:00Z";
    const _p$34 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$27, [_tmp$28, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$29, [_p$33]), 7]), "length"), 0, ">");
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$26, "ok", [_p$34]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_p$17, _p$18]);
  const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$19 = "spreadsheet preview keeps sheet and cell identities and exports quoted values or formulas";
  const _p$20 = () => {
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "cellCoordinates");
    const _p$21 = "Sheet1!$AA$20";
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$12, [_p$21]);
    const _tmp$14 = { _0: "column", _1: 27 };
    const _tmp$15 = { _0: "row", _1: 20 };
    const _p$22 = "AA";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "deepEqual", [_tmp$13, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$14, _tmp$15, { _0: "letters", _1: _p$22 }], 3))]);
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "sheetProjection");
    const _p$23 = "One";
    const _tmp$17 = { _0: "section", _1: _p$23 };
    const _p$24 = "B2";
    const _tmp$18 = { _0: "reference", _1: _p$24 };
    const _p$25 = "hello,\"world\"";
    const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$17, _tmp$18, { _0: "text", _1: _p$25 }], 3));
    const _p$26 = "One";
    const _tmp$20 = { _0: "section", _1: _p$26 };
    const _p$27 = "A2";
    const _tmp$21 = { _0: "reference", _1: _p$27 };
    const _p$28 = "3";
    const _tmp$22 = { _0: "text", _1: _p$28 };
    const _p$29 = "=1+2";
    const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$20, _tmp$21, _tmp$22, { _0: "formula", _1: _p$29 }], 4));
    const _p$30 = "Two";
    const _tmp$24 = { _0: "section", _1: _p$30 };
    const _p$31 = "A1";
    const _tmp$25 = { _0: "reference", _1: _p$31 };
    const _p$32 = "other";
    const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$19, _tmp$23, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$24, _tmp$25, { _0: "text", _1: _p$32 }], 3))]);
    const _p$33 = "One";
    const v_projection = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$16, [_tmp$26, _p$33]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_projection, "columns"), _M0FP36vectie14moondesk_2dweb6bridge4list([1, 2])]);
    const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "sheetCsv"), [v_projection]);
    const _p$34 = "\"3\",\"hello,\"\"world\"\"\"";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$27, "equal", [_tmp$28, _p$34]);
    const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "sheetCsv"), [v_projection, true]);
    const _p$35 = "\"=1+2\",\"hello,\"\"world\"\"\"";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$29, "equal", [_tmp$30, _p$35]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$10, [_p$19, _p$20]);
  const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$21 = "two weekly runs using one path resolve by explicit identity in either order, legacy ambiguity stays separate";
  const _p$22 = () => {
    const _p$23 = "a";
    const _p$24 = "b";
    const v_ids = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$23, _p$24]);
    const _p$25 = "book";
    const _tmp$12 = { _0: "workspace_id", _1: _p$25 };
    const _p$26 = (v_run_id) => {
      const _p$27 = "run";
      const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "type", _1: _p$27 }, { _0: "run_id", _1: v_run_id }, { _0: "title", _1: v_run_id }], 3));
      const _p$28 = "artifact";
      const _tmp$14 = { _0: "type", _1: _p$28 };
      const _tmp$15 = { _0: "run_id", _1: v_run_id };
      const _p$29 = "weekly.md";
      return _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$13, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$14, _tmp$15, { _0: "path", _1: _p$29 }], 3))]);
    };
    const v_state = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$12, { _0: "work", _1: _M0FP36vectie14moondesk_2dweb6bridge4call(v_ids, "flatMap", [_p$26]) }], 2));
    const _p$27 = (v_run_id) => {
      const _p$28 = "thread-";
      const _tmp$13 = { _0: "id", _1: _M0FP36vectie14moondesk_2dweb6bridge3add(_p$28, v_run_id) };
      const _p$29 = "artifact_ref";
      const _tmp$14 = { _0: "role", _1: _p$29 };
      const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
      const _p$30 = "weekly.md";
      return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$13, { _0: "chat", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$14, { _0: "content", _1: _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "stringify", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "path", _1: _p$30 }, { _0: "run_id", _1: v_run_id }], 2))]) }], 2))]) }], 2));
    };
    const v_threads = _M0FP36vectie14moondesk_2dweb6bridge4call(v_ids, "map", [_p$27]);
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([v_threads, _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_threads])])), "reverse", [])]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$13 = 0;
    while (true) {
      const _ = _tmp$13;
      if (_ < _bind$2) {
        const item_7467 = _bind$3[_];
        const v_runs = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resultBundles"), [v_state, item_7467]);
        const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$28 = (v_r) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_r, "conversation_id");
        const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_runs, "map", [_p$28]);
        const _p$29 = "thread-a";
        const _p$30 = "thread-b";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$14, "deepEqual", [_tmp$15, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$29, _p$30])]);
        _tmp$13 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resultBundles");
    const _p$28 = "c";
    const _tmp$15 = { _0: "id", _1: _p$28 };
    const _p$29 = "artifact_ref";
    const _tmp$16 = { _0: "role", _1: _p$29 };
    const _p$30 = "{\"path\":\"weekly.md\"}";
    const v_legacy = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$14, [v_state, _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$15, { _0: "chat", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$16, { _0: "content", _1: _p$30 }], 2))]) }], 2))])]);
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$31 = (v_r) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_r, "conversation_id");
    const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_legacy, "map", [_p$31]);
    const _p$32 = "";
    const _p$33 = "";
    const _p$34 = "c";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "deepEqual", [_tmp$18, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$32, _p$33, _p$34])]);
    const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resultBundles");
    const object_7864 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_7864, _M0FP36vectie14moondesk_2dweb6bridge3get(v_threads, _M0FP36vectie14moondesk_2dweb6bridge4text(0))]);
    const _p$35 = "elsewhere";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_7864, "workspace_id", _p$35);
    const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$20, [v_state, _M0FP36vectie14moondesk_2dweb6bridge4list([object_7864])]);
    const _p$36 = (v_r) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_r, "conversation_id");
    const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$21, "map", [_p$36]);
    const _p$37 = "";
    const _p$38 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$19, "deepEqual", [_tmp$22, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$37, _p$38])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$11, [_p$21, _p$22]);
  const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$23 = "replaying a receipt keeps one result and eight failed runs require only one action until recovery";
  const _p$24 = () => {
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 8 }], 1));
    const _p$25 = (_v__, v_i) => {
      const _tmp$15 = { _0: "id", _1: _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [v_i]) };
      const _p$26 = "r";
      const _tmp$16 = { _0: "run_id", _1: _M0FP36vectie14moondesk_2dweb6bridge3add(_p$26, v_i) };
      const _p$27 = "weekly";
      const _tmp$17 = { _0: "goal_id", _1: _p$27 };
      const _p$28 = "failed";
      return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$15, _tmp$16, _tmp$17, { _0: "decision", _1: _p$28 }, { _0: "created_at", _1: _M0FP36vectie14moondesk_2dweb6bridge3add(v_i, 1) }], 5));
    };
    const v_runs = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$13, "from", [_tmp$14, _p$25]);
    const v_history = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resultBundles"), [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), _M0FP36vectie14moondesk_2dweb6bridge4list([]), _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_runs]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_runs])]))]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_history, "length"), 8]);
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "filterResultBundles");
    const _p$26 = "attention";
    const _p$27 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$16, [v_history, _p$26, _p$27]), "length"), 1]);
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resultBundles");
    const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_runs]);
    const _p$28 = "r9";
    const _tmp$21 = { _0: "run_id", _1: _p$28 };
    const _p$29 = "weekly";
    const _tmp$22 = { _0: "goal_id", _1: _p$29 };
    const _p$30 = "done";
    const v_recovered = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$17, [_tmp$18, _tmp$19, _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_tmp$20, _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$21, _tmp$22, { _0: "decision", _1: _p$30 }, { _0: "created_at", _1: 10 }], 4))])]))]);
    const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "filterResultBundles");
    const _p$31 = "attention";
    const _p$32 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$23, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$24, [v_recovered, _p$31, _p$32]), "length"), 0]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$12, [_p$23, _p$24]);
  const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$25 = "the latest failure opens one decision with exact previous bytes and an owner-supported retry";
  const _p$26 = () => {
    const _p$27 = "book-a";
    const v_state = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "workspace_id", _1: _p$27 }], 1));
    const _p$28 = "book-a";
    const _tmp$14 = { _0: "workspace_id", _1: _p$28 };
    const _p$29 = "chat";
    const _tmp$15 = { _0: "conversation_id", _1: _p$29 };
    const _p$30 = "weekly";
    const _tmp$16 = { _0: "goal_id", _1: _p$30 };
    const _p$31 = "Weekly";
    const v_receipt = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$14, _tmp$15, _tmp$16, { _0: "title", _1: _p$31 }], 4));
    const object_8782 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_8782, v_receipt]);
    const _p$32 = "0";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_8782, "id", _p$32);
    const _p$33 = "0";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_8782, "run_id", _p$33);
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_8782, "created_at", 42);
    const _p$34 = "done";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_8782, "decision", _p$34);
    const _p$35 = "wiki/report.md";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_8782, "path", _p$35);
    const _p$36 = "wiki/report.md";
    const _tmp$17 = { _0: "path", _1: _p$36 };
    const _p$37 = "old";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_8782, "versions", _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$17, { _0: "id", _1: _p$37 }], 2))]));
    const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
    const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 8 }], 1));
    const _p$38 = (_v__, v_i) => {
      const object_8954 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_8954, v_receipt]);
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_8954, "id", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [_M0FP36vectie14moondesk_2dweb6bridge3add(v_i, 1)]));
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_8954, "run_id", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [_M0FP36vectie14moondesk_2dweb6bridge3add(v_i, 1)]));
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_8954, "created_at", _M0FP36vectie14moondesk_2dweb6bridge3add(43, v_i));
      const _p$39 = "failed";
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_8954, "decision", _p$39);
      return object_8954;
    };
    const v_failed = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$18, "from", [_tmp$19, _p$38]);
    const _p$39 = "weekly";
    const _tmp$20 = { _0: "id", _1: _p$39 };
    const _p$40 = "book-a";
    const _tmp$21 = { _0: "book_id", _1: _p$40 };
    const _p$41 = "failed";
    const _tmp$22 = { _0: "last_status", _1: _p$41 };
    const _p$42 = "8";
    const v_schedules = _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$20, _tmp$21, _tmp$22, { _0: "last_command_id", _1: _p$42 }, { _0: "last_finished_at", _1: 50 }], 5))]);
    const v_results = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resultBundles"), [v_state, _M0FP36vectie14moondesk_2dweb6bridge4list([]), _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_failed]), _M0FP36vectie14moondesk_2dweb6bridge4list([object_8782]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_failed])])), v_schedules]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_results, "length"), 9]);
    const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "filterResultBundles");
    const _p$43 = "attention";
    const _p$44 = "";
    const group_9267 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$23, [v_results, _p$43, _p$44]);
    const v_attention = _M0FP36vectie14moondesk_2dweb6bridge3get(group_9267, "0");
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_attention, "can_retry"), true]);
    const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_attention, "previous_output"), "versions"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "id");
    const _p$45 = "old";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$24, "equal", [_tmp$25, _p$45]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_attention, "attempts"), 9]);
    const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "filterResultBundles");
    const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resultBundles");
    const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_failed]);
    const object_9535 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_9535, object_8782]);
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_9535, "created_at", 51);
    const _tmp$31 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$28, [v_state, _tmp$29, _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_tmp$30, _M0FP36vectie14moondesk_2dweb6bridge4list([object_9535])]))]);
    const _p$46 = "attention";
    const _p$47 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$26, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$27, [_tmp$31, _p$46, _p$47]), "length"), 0]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$13, [_p$25, _p$26]);
  const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$27 = "only actionable links appear and retries distinguish paused, due and pending runs";
  const _p$28 = () => {
    const _p$29 = "book";
    const v_state = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "workspace_id", _1: _p$29 }], 1));
    const _p$30 = "weekly";
    const _tmp$15 = { _0: "id", _1: _p$30 };
    const _p$31 = "book";
    const _tmp$16 = { _0: "book_id", _1: _p$31 };
    const _p$32 = "session";
    const _tmp$17 = { _0: "session_id", _1: _p$32 };
    const _p$33 = "a";
    const _tmp$18 = { _0: "last_command_id", _1: _p$33 };
    const _p$34 = "failed";
    const v_schedule = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$15, _tmp$16, _tmp$17, _tmp$18, { _0: "last_status", _1: _p$34 }, { _0: "last_finished_at", _1: 100 }, { _0: "next_due_at", _1: 101 }], 7));
    const _p$35 = (v_fields) => {
      const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resultBundles");
      const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
      const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
      const object_9918 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_9918, v_schedule]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_9918, v_fields]);
      return _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$19, [v_state, _tmp$20, _tmp$21, _M0FP36vectie14moondesk_2dweb6bridge4list([object_9918])]), _M0FP36vectie14moondesk_2dweb6bridge4text(0));
    };
    const v_latest = _p$35;
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_latest, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "enabled", _1: false }], 1))]), "retry_resumes"), true]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_latest, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "enabled", _1: true }], 1))]), "can_retry"), false]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_latest, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "enabled", _1: true }, { _0: "next_due_at", _1: 4000000000 }], 2))]), "can_retry"), true]);
    const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$36 = "b";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$19, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_latest, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "pending_command_id", _1: _p$36 }], 1))]), "retry_queued"), true]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "hasConversation"), [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_latest, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0))])]), true]);
    const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "hasConversation");
    const _p$37 = "gone";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$20, "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$21, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "conversation_id", _1: _p$37 }], 1)), _M0FP36vectie14moondesk_2dweb6bridge4list([])]), false]);
    const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "hasConversation");
    const _p$38 = "known";
    const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "conversation_id", _1: _p$38 }], 1));
    const _p$39 = "known";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$22, "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$23, [_tmp$24, _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: _p$39 }], 1))])]), true]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$14, [_p$27, _p$28]);
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moondesk_2dweb38workspace__results__runtime__test__mjs10initialize({"assert": deskImport0["default"], "test": deskImport1["default"], "hasConversation": deskImport2["hasConversation"], "resultTimestamp": deskImport3["resultTimestamp"], "resultBundles": deskImport3["resultBundles"], "filterResultBundles": deskImport3["filterResultBundles"], "localDateTime": deskImport4["localDateTime"], "zonedInputSeconds": deskImport4["zonedInputSeconds"], "scheduleOccurrences": deskImport4["scheduleOccurrences"], "scheduleDraftPayload": deskImport4["scheduleDraftPayload"], "roomMessages": deskImport5["roomMessages"], "reactionCounts": deskImport5["reactionCounts"], "formatMarkdownSelection": deskImport6["formatMarkdownSelection"], "standaloneArtifactHtml": deskImport7["standaloneArtifactHtml"], "calendarEventIcs": deskImport8["calendarEventIcs"], "bookCalendarOccurrences": deskImport8["bookCalendarOccurrences"], "cellCoordinates": deskImport9["cellCoordinates"], "sheetProjection": deskImport9["sheetProjection"], "sheetCsv": deskImport9["sheetCsv"]});
