// Generated from ui/desk-web/source_json_order_test_mjs/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "node:test"
import * as deskImport1 from "node:assert/strict"
import * as deskImport2 from "./source-json-order.js"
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
function _M0FP36vectie14moondesk_2dweb6bridge9defaulted(item, f) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item) ? f() : item;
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
function _M0FP36vectie14moondesk_2dweb30source__json__order__test__mjs10initialize(bindings) {
  const _p$2 = (v_text, arg_1, arg_2, arg_3, arg_4, arg_5) => {
    const v_direction = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => {
      const _p$3 = "asc";
      return _p$3;
    });
    const v_missing = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_2, () => {
      const _p$3 = "error";
      return _p$3;
    });
    const v_type = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_3, () => {
      const _p$3 = "number";
      return _p$3;
    });
    const v_field = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_4, () => {
      const _p$3 = "/n";
      return _p$3;
    });
    const v_pointer = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_5, () => {
      const _p$3 = "";
      return _p$3;
    });
    return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "preview"), [v_text, v_pointer, v_field, v_type, v_direction, v_missing]);
  };
  const v_order = _p$2;
  const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$3 = "orders creator record array without changing a single raw record, separator or surrounding byte";
  const _p$4 = () => {
    const _p$5 = " {\"steps\":[ {\"n\":9007199254740993,\"id\":\"\\u0061\"},\n { \"n\":9007199254740992,\"x\":1e+02 },\t{\"n\":-0}],\"keep\":12.50}\r\n";
    const v_text = _p$5;
    const _p$6 = "/steps";
    const _p$7 = "/n";
    const _p$8 = "number";
    const _p$9 = "asc";
    const _p$10 = "error";
    const v_args = _M0FP36vectie14moondesk_2dweb6bridge4list([v_text, _p$6, _p$7, _p$8, _p$9, _p$10]);
    const v_plan = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "preview"), _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_args])]));
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "output");
    const _p$11 = " {\"steps\":[ {\"n\":-0},\n { \"n\":9007199254740992,\"x\":1e+02 },\t{\"n\":9007199254740993,\"id\":\"\\u0061\"}],\"keep\":12.50}\r\n";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "equal", [_tmp$3, _p$11]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "originalIndexes"), _M0FP36vectie14moondesk_2dweb6bridge4list([2, 1, 0])]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "apply"), _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4list([v_plan]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_args])])), _M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "output")]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "preview"), _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_args])])), v_plan]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp, [_p$3, _p$4]);
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$5 = "exact decimal ordering supports huge exponents, tiny negatives and stable equivalent spellings";
  const _p$6 = () => {
    const _p$7 = "[{\"n\":1e99999},{\"n\":-1e99999},{\"n\":1.00},{\"n\":10e-1},{\"n\":-0},{\"n\":0e999},{\"n\":-0.0001},{\"n\":1e-99999},{\"n\":-1e-99999}]";
    const v_raw = _p$7;
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_order, [v_raw]), "originalIndexes"), _M0FP36vectie14moondesk_2dweb6bridge4list([1, 6, 8, 4, 5, 7, 2, 3, 0])]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$8 = "desc";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_order, [v_raw, _p$8]), "originalIndexes"), _M0FP36vectie14moondesk_2dweb6bridge4list([0, 2, 3, 7, 4, 5, 8, 6, 1])]);
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$9 = "[{\"n\":-12},{\"n\":-1.20e1},{\"n\":-12.01},{\"n\":12.0001},{\"n\":12}]";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_order, [_p$9]), "originalIndexes"), _M0FP36vectie14moondesk_2dweb6bridge4list([2, 0, 1, 4, 3])]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$10 = () => {
      const _p$11 = "[{\"n\":1e";
      const _p$12 = "9";
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$11, _M0FP36vectie14moondesk_2dweb6bridge4call(_p$12, "repeat", [257]));
      const _p$13 = "}]";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_order, [_M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$6, _p$13)]);
    };
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$11 = "256 digits";
    const _p$12 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "throws", [_p$10, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$6, [_p$11, _p$12])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$5, _p$6]);
  const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$7 = "missing placement stays explicit and independent of direction; null and scalar traversal refuse";
  const _p$8 = () => {
    const _p$9 = "[{\"n\":1},{\"x\":1},{\"n\":2},{\"x\":2}]";
    const v_raw = _p$9;
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$10 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_order, [v_raw]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$11 = "missing";
    const _p$12 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "throws", [_p$10, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$11, _p$12])]);
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$13 = "desc";
    const _p$14 = "first";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_order, [v_raw, _p$13, _p$14]), "originalIndexes"), _M0FP36vectie14moondesk_2dweb6bridge4list([1, 3, 2, 0])]);
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$15 = "desc";
    const _p$16 = "last";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_order, [v_raw, _p$15, _p$16]), "originalIndexes"), _M0FP36vectie14moondesk_2dweb6bridge4list([2, 0, 1, 3])]);
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$17 = () => {
      const _p$18 = "[{\"n\":null}]";
      const _p$19 = "asc";
      const _p$20 = "last";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_order, [_p$18, _p$19, _p$20]);
    };
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$18 = "null";
    const _p$19 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "throws", [_p$17, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$9, [_p$18, _p$19])]);
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$20 = () => {
      const _p$21 = "[{\"n\":1}]";
      const _p$22 = "asc";
      const _p$23 = "last";
      const _p$24 = "number";
      const _p$25 = "/n/x";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_order, [_p$21, _p$22, _p$23, _p$24, _p$25]);
    };
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$21 = "scalar";
    const _p$22 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "throws", [_p$20, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$11, [_p$21, _p$22])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$7, _p$8]);
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$9 = "decoded strings, booleans and slash/tilde pointers follow declared exact semantics";
  const _p$10 = () => {
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$11 = "[{\"n\":\"b\"},{\"n\":\"\\u0061\"},{\"n\":\"a\"},{\"n\":\"A\"}]";
    const _p$12 = "asc";
    const _p$13 = "error";
    const _p$14 = "string";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_order, [_p$11, _p$12, _p$13, _p$14]), "originalIndexes"), _M0FP36vectie14moondesk_2dweb6bridge4list([3, 1, 2, 0])]);
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$15 = "[{\"n\":true},{\"n\":false},{\"n\":true}]";
    const _p$16 = "asc";
    const _p$17 = "error";
    const _p$18 = "boolean";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_order, [_p$15, _p$16, _p$17, _p$18]), "originalIndexes"), _M0FP36vectie14moondesk_2dweb6bridge4list([1, 0, 2])]);
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$19 = "[{\"a/b~\":[{\"\":2}]},{\"a/b~\":[{\"\":1}]}]";
    const _p$20 = "asc";
    const _p$21 = "error";
    const _p$22 = "number";
    const _p$23 = "/a~1b~0/0/";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_order, [_p$19, _p$20, _p$21, _p$22, _p$23]), "originalIndexes"), _M0FP36vectie14moondesk_2dweb6bridge4list([1, 0])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_p$9, _p$10]);
  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$11 = "empty, singleton and sorted arrays preview without applying a spurious edit";
  const _p$12 = () => {
    const _p$13 = "[]";
    const _p$14 = "[{\"n\":1}]";
    const _p$15 = "[{\"n\":1},{\"n\":2}]";
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$13, _p$14, _p$15]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$6 = 0;
    while (true) {
      const _ = _tmp$6;
      if (_ < _bind$2) {
        const item_2636 = _bind$3[_];
        const v_plan = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_order, [item_2636]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "changed"), false]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "output"), item_2636]);
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$16 = () => {
          const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "apply");
          const _p$17 = "";
          const _p$18 = "/n";
          const _p$19 = "number";
          const _p$20 = "asc";
          const _p$21 = "error";
          return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [v_plan, item_2636, _p$17, _p$18, _p$19, _p$20, _p$21]);
        };
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$17 = "already";
        const _p$18 = "";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "throws", [_p$16, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$8, [_p$17, _p$18])]);
        _tmp$6 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [_p$11, _p$12]);
  const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$13 = "invalid fields, arrays, mixed types, duplicate ambiguity, bounds and all stale bindings refuse";
  const _p$14 = () => {
    const _p$15 = "[1,2]";
    const _p$16 = "[{\"n\":1},{\"n\":\"2\"}]";
    const _p$17 = "[{\"n\":1,\"n\":2}]";
    const _p$18 = "[{\"n\":1e}]";
    const _p$19 = "{\"n\":1}";
    const _p$20 = "[{\"n\":01}]";
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$15, _p$16, _p$17, _p$18, _p$19, _p$20]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$7 = 0;
    while (true) {
      const _ = _tmp$7;
      if (_ < _bind$2) {
        const item_3002 = _bind$3[_];
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$21 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_order, [item_3002]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "throws", [_p$21]);
        _tmp$7 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$21 = () => {
      const _p$22 = "[{\"n\":1}]";
      const _p$23 = "ascending";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_order, [_p$22, _p$23]);
    };
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$22 = "asc";
    const _p$23 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "throws", [_p$21, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$9, [_p$22, _p$23])]);
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$24 = () => {
      const _p$25 = "[{\"n\":1}]";
      const _p$26 = "asc";
      const _p$27 = "ignore";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_order, [_p$25, _p$26, _p$27]);
    };
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$25 = "policy";
    const _p$26 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "throws", [_p$24, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$11, [_p$25, _p$26])]);
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$27 = () => {
      const _p$28 = "[{\"n\":1}]";
      const _p$29 = "asc";
      const _p$30 = "error";
      const _p$31 = "date";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_order, [_p$28, _p$29, _p$30, _p$31]);
    };
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$28 = "type";
    const _p$29 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "throws", [_p$27, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$13, [_p$28, _p$29])]);
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$30 = () => {
      const _p$31 = "[{\"n\":1}]";
      const _p$32 = "asc";
      const _p$33 = "error";
      const _p$34 = "number";
      const _p$35 = "";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_order, [_p$31, _p$32, _p$33, _p$34, _p$35]);
    };
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$31 = "nonempty";
    const _p$32 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$14, "throws", [_p$30, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$15, [_p$31, _p$32])]);
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$33 = () => {
      const _p$34 = "[{\"n\":1}]";
      const _p$35 = "asc";
      const _p$36 = "error";
      const _p$37 = "number";
      const _p$38 = "/~x";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_order, [_p$34, _p$35, _p$36, _p$37, _p$38]);
    };
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$34 = "~0";
    const _p$35 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$16, "throws", [_p$33, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$17, [_p$34, _p$35])]);
    const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$36 = () => {
      const _p$37 = " ";
      const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge4call(_p$37, "repeat", [120001]);
      const _p$38 = "[]";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_order, [_M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$19, _p$38)]);
    };
    const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$37 = "120,000";
    const _p$38 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$18, "throws", [_p$36, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$19, [_p$37, _p$38])]);
    const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$39 = () => {
      const _p$40 = "[{\"n\":";
      const _p$41 = "[";
      const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$40, _M0FP36vectie14moondesk_2dweb6bridge4call(_p$41, "repeat", [65]));
      const _p$42 = "0";
      const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$21, _p$42);
      const _p$43 = "]";
      const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$22, _M0FP36vectie14moondesk_2dweb6bridge4call(_p$43, "repeat", [65]));
      const _p$44 = "}]";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_order, [_M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$23, _p$44)]);
    };
    const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$40 = "64";
    const _p$41 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$20, "throws", [_p$39, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$21, [_p$40, _p$41])]);
    const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$42 = () => {
      const _p$43 = "[";
      const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), [5001]);
      const _p$44 = "{\"n\":1}";
      const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$23, "fill", [_p$44]);
      const _p$45 = ",";
      const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$43, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$24, "join", [_p$45]));
      const _p$46 = "]";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_order, [_M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$25, _p$46)]);
    };
    const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$43 = "10,000";
    const _p$44 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$22, "throws", [_p$42, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$23, [_p$43, _p$44])]);
    const _p$45 = "[{\"n\":2},{\"n\":1}]";
    const _p$46 = "";
    const _p$47 = "/n";
    const _p$48 = "number";
    const _p$49 = "asc";
    const _p$50 = "error";
    const v_args = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$45, _p$46, _p$47, _p$48, _p$49, _p$50]);
    const v_plan = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "preview"), _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_args])]));
    let v_i = 0;
    while (true) {
      const _p$51 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_i, _M0FP36vectie14moondesk_2dweb6bridge3get(v_args, "length"), "<");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$51)) {
        const v_changed = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_args])]));
        const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge4text(v_i);
        const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_changed, _M0FP36vectie14moondesk_2dweb6bridge4text(v_i));
        const _p$52 = " ";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_changed, _tmp$24, _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$25, _p$52));
        const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$53 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "apply"), _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4list([v_plan]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_changed])]));
        const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$54 = "changed";
        const _p$55 = "";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$26, "throws", [_p$53, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$27, [_p$54, _p$55])]);
        v_i = _M0FP36vectie14moondesk_2dweb6bridge3add(v_i, 1);
        v_i;
        continue;
      } else {
        break;
      }
    }
    const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$51 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "apply"), _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge11null__value]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_args])]));
    const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$52 = "changed";
    const _p$53 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$24, "throws", [_p$51, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$25, [_p$52, _p$53])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_p$13, _p$14]);
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moondesk_2dweb30source__json__order__test__mjs10initialize({"test": deskImport0["default"], "assert": deskImport1["default"], "preview": deskImport2["prepareJsonOrder"], "apply": deskImport2["applyJsonOrder"]});
