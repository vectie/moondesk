// Generated from ui/desk-web/source_json_copy_test_mjs/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "node:test"
import * as deskImport1 from "node:assert/strict"
import * as deskImport2 from "./source-json-copy.js"
import * as deskImport3 from "./source-json-values.js"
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
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value4null = () => null;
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
const _p = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE();
var _M0FP36vectie14moondesk_2dweb6bridge11null__value = _p;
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(self, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi(self, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js6Object3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
}
function _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE() {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value4null();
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
function _M0FP36vectie14moondesk_2dweb6bridge3add(a, b) {
  if (_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(a) || _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(b)) {
    const _p$2 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(a)}${_M0FP36vectie14moondesk_2dweb6bridge4text(b)}`;
    return _p$2;
  } else {
    const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge6number(a) + _M0FP36vectie14moondesk_2dweb6bridge6number(b);
    return _p$2;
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
  const _p$2 = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(items, "length");
  if (_p$2 <= 0) {
    return new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE([], 0);
  } else {
    const _p$3 = _M0MPC15array5Array20unsafe__make__uninitGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$2);
    let _tmp = 0;
    while (true) {
      const _p$4 = _tmp;
      if (_p$4 < _p$2) {
        const _p$5 = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(items, _p$4);
        _p$3.buf[_p$4] = _p$5;
        _tmp = _p$4 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _p$3;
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
function _M0FP36vectie14moondesk_2dweb29source__json__copy__test__mjs10initialize(bindings) {
  const _p$2 = (v_text, v_pointer) => {
    const v_node = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resolveJsonPointer"), [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "parseJsonDocument"), [v_text]), v_pointer]);
    return _M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "slice", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "start"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "end")]);
  };
  const v_raw_at = _p$2;
  const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$3 = "copies complete exact subtrees without number, escape, duplicate-key or whitespace normalization";
  const _p$4 = () => {
    const _p$5 = "{ \"id\":900719925474099312345,\"n\":-0,\"n\":1e+02,\"s\":\"\\u0061\",\"many\":[";
    const _p$6 = "1,";
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$5, _M0FP36vectie14moondesk_2dweb6bridge4call(_p$6, "repeat", [3000]));
    const _p$7 = "2] }";
    const v_raw = _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$2, _p$7);
    const _p$8 = " \r\n{\"source\":";
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$8, v_raw);
    const _p$9 = ",\"dest\":[]}\t";
    const v_text = _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$3, _p$9);
    const _p$10 = "/source";
    const _p$11 = "/dest";
    const _p$12 = "";
    const _p$13 = "0";
    const v_args = _M0FP36vectie14moondesk_2dweb6bridge4list([v_text, _p$10, _p$11, _p$12, _p$13]);
    const v_plan = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareJsonCopy"), _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_args])]));
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "output");
    const _p$14 = " \r\n{\"source\":";
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$14, v_raw);
    const _p$15 = ",\"dest\":[";
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$6, _p$15), v_raw);
    const _p$16 = "]}\t";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "equal", [_tmp$5, _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$7, _p$16)]);
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "output");
    const _p$17 = "/source";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_raw_at, [_tmp$9, _p$17]), v_raw]);
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "output");
    const _p$18 = "/dest/0";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_raw_at, [_tmp$11, _p$18]), v_raw]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "applyJsonCopy"), _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4list([v_plan]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_args])])), _M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "output")]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "ok", [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "isFrozen", [v_plan])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp, [_p$3, _p$4]);
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$5 = "same-array first, middle, last insertion uses original source before index shifts";
  const _p$6 = () => {
    const _p$7 = "0";
    const _p$8 = "[2.00,1, 2.00,3]";
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$7, _p$8]);
    const _p$9 = "1";
    const _p$10 = "[1, 2.00,2.00,3]";
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$9, _p$10]);
    const _p$11 = "3";
    const _p$12 = "[1, 2.00,3,2.00]";
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$3, _tmp$4, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$11, _p$12])]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$2) {
        const item_1115 = _bind$3[_];
        const v_position = _M0FP36vectie14moondesk_2dweb6bridge3get(item_1115, "0");
        const v_expected = _M0FP36vectie14moondesk_2dweb6bridge3get(item_1115, "1");
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareJsonCopy");
        const _p$13 = "[1, 2.00,3]";
        const _p$14 = "/1";
        const _p$15 = "";
        const _p$16 = "";
        const v_plan = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_p$13, _p$14, _p$15, _p$16, v_position]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "output"), v_expected]);
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_raw_at, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "output"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "copiedPointer")]);
        const _p$17 = "2.00";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "equal", [_tmp$8, _p$17]);
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$5, _p$6]);
  const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$7 = "object copies support escaped and empty keys and preserve existing members";
  const _p$8 = () => {
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareJsonCopy");
    const _p$9 = "{\"a/b~\":true,\"dst\":{}}";
    const _p$10 = "/a~1b~0";
    const _p$11 = "/dst";
    const _p$12 = "";
    const _p$13 = "0";
    const v_plan = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_p$9, _p$10, _p$11, _p$12, _p$13]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "output");
    const _p$14 = "{\"a/b~\":true,\"dst\":{\"\": true}}";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "equal", [_tmp$6, _p$14]);
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "copiedPointer");
    const _p$15 = "/dst/";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "equal", [_tmp$8, _p$15]);
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareJsonCopy");
    const _p$16 = "[null,{}]";
    const _p$17 = "/0";
    const _p$18 = "/1";
    const _p$19 = "x/y~";
    const _p$20 = "0";
    const v_escaped = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_p$16, _p$17, _p$18, _p$19, _p$20]);
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_escaped, "copiedPointer");
    const _p$21 = "/1/x~1y~0";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "equal", [_tmp$11, _p$21]);
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_raw_at, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_escaped, "output"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_escaped, "copiedPointer")]);
    const _p$22 = "null";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "equal", [_tmp$13, _p$22]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$7, _p$8]);
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$9 = "root and ancestor copies into descendants insert finite original snapshots";
  const _p$10 = () => {
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareJsonCopy");
    const _p$11 = "{\"items\":[]}";
    const _p$12 = "";
    const _p$13 = "/items";
    const _p$14 = "";
    const _p$15 = "0";
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_p$11, _p$12, _p$13, _p$14, _p$15]), "output");
    const _p$16 = "{\"items\":[{\"items\":[]}]}";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "equal", [_tmp$7, _p$16]);
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareJsonCopy");
    const _p$17 = "{\"a\":{\"children\":[]}}";
    const _p$18 = "/a";
    const _p$19 = "/a/children";
    const _p$20 = "";
    const _p$21 = "0";
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_p$17, _p$18, _p$19, _p$20, _p$21]), "output");
    const _p$22 = "{\"a\":{\"children\":[{\"children\":[]}]}}";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "equal", [_tmp$10, _p$22]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_p$9, _p$10]);
  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$11 = "invalid destinations, ambiguous sources, duplicate keys and malformed input never produce a plan";
  const _p$12 = () => {
    const _p$13 = "{\"a\":1}";
    const _p$14 = "/a";
    const _p$15 = "";
    const _p$16 = "a";
    const _p$17 = "0";
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$13, _p$14, _p$15, _p$16, _p$17]);
    const _p$18 = "{\"a\":1}";
    const _p$19 = "/a";
    const _p$20 = "/a";
    const _p$21 = "";
    const _p$22 = "0";
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$18, _p$19, _p$20, _p$21, _p$22]);
    const _p$23 = "[1]";
    const _p$24 = "/1";
    const _p$25 = "";
    const _p$26 = "";
    const _p$27 = "0";
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$23, _p$24, _p$25, _p$26, _p$27]);
    const _p$28 = "[1]";
    const _p$29 = "/0";
    const _p$30 = "/bad";
    const _p$31 = "";
    const _p$32 = "0";
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$28, _p$29, _p$30, _p$31, _p$32]);
    const _p$33 = "[1]";
    const _p$34 = "/0";
    const _p$35 = "";
    const _p$36 = "";
    const _p$37 = "2";
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$33, _p$34, _p$35, _p$36, _p$37]);
    const _p$38 = "[1]";
    const _p$39 = "/0";
    const _p$40 = "";
    const _p$41 = "";
    const _p$42 = "01";
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$38, _p$39, _p$40, _p$41, _p$42]);
    const _p$43 = "{\"a\":1,\"\\u0061\":2}";
    const _p$44 = "/a";
    const _p$45 = "";
    const _p$46 = "b";
    const _p$47 = "0";
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$43, _p$44, _p$45, _p$46, _p$47]);
    const _p$48 = "[1,]";
    const _p$49 = "/0";
    const _p$50 = "";
    const _p$51 = "";
    const _p$52 = "0";
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, _tmp$12, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$48, _p$49, _p$50, _p$51, _p$52])]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$13 = 0;
    while (true) {
      const _ = _tmp$13;
      if (_ < _bind$2) {
        const item_2341 = _bind$3[_];
        const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$53 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareJsonCopy"), _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [item_2341])]));
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$14, "throws", [_p$53]);
        _tmp$13 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [_p$11, _p$12]);
  const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$13 = "every changed review input requires another preview";
  const _p$14 = () => {
    const _p$15 = "[1,[]]";
    const _p$16 = "/0";
    const _p$17 = "/1";
    const _p$18 = "";
    const _p$19 = "0";
    const v_args = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$15, _p$16, _p$17, _p$18, _p$19]);
    const v_plan = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareJsonCopy"), _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_args])]));
    let v_index = 0;
    while (true) {
      const _p$20 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_index, _M0FP36vectie14moondesk_2dweb6bridge3get(v_args, "length"), "<");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$20)) {
        const v_changed = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_args])]));
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge4text(v_index);
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_changed, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index));
        const _p$21 = " ";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_changed, _tmp$7, _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$8, _p$21));
        const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$22 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "applyJsonCopy"), _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4list([v_plan]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_changed])]));
        const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$23 = "changed";
        const _p$24 = "";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "throws", [_p$22, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$10, [_p$23, _p$24])]);
        v_index = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index, 1);
        v_index;
        continue;
      } else {
        break;
      }
    }
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$20 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "applyJsonCopy"), _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge11null__value]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_args])]));
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$21 = "changed";
    const _p$22 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "throws", [_p$20, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$8, [_p$21, _p$22])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_p$13, _p$14]);
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moondesk_2dweb29source__json__copy__test__mjs10initialize({"test": deskImport0["default"], "assert": deskImport1["default"], "prepareJsonCopy": deskImport2["prepareJsonCopy"], "applyJsonCopy": deskImport2["applyJsonCopy"], "parseJsonDocument": deskImport3["parseJsonDocument"], "resolveJsonPointer": deskImport3["resolveJsonPointer"]});
