// Generated from ui/desk-web/source_json_insertion_test_mjs/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "node:test"
import * as deskImport1 from "node:assert/strict"
import * as deskImport2 from "./source-json-insertion.js"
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, index) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, index);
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
function _M0FP36vectie14moondesk_2dweb34source__json__insertion__test__mjs10initialize(bindings) {
  const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p = "insertion first, middle and last preserves every existing byte and exact new tokens";
  const _p$2 = () => {
    const _p$3 = " [1e+02, 9007199254740993123] \n";
    const _p$4 = "";
    const _p$5 = " [-0,1e+02, 9007199254740993123] \n";
    const _p$6 = " [1e+02, -0,9007199254740993123] \n";
    const _p$7 = " [1e+02, 9007199254740993123,-0] \n";
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$3, _p$4, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$5, _p$6, _p$7])]);
    const _p$8 = "{\"a\":1e+02, \"b\":9007199254740993123}";
    const _p$9 = "c";
    const _p$10 = "{\"c\": -0,\"a\":1e+02, \"b\":9007199254740993123}";
    const _p$11 = "{\"a\":1e+02, \"c\": -0,\"b\":9007199254740993123}";
    const _p$12 = "{\"a\":1e+02, \"b\":9007199254740993123,\"c\": -0}";
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$2, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$8, _p$9, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$10, _p$11, _p$12])])]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$2) {
        const item_258 = _bind$3[_];
        const v_text = _M0FP36vectie14moondesk_2dweb6bridge3get(item_258, "0");
        const v_key = _M0FP36vectie14moondesk_2dweb6bridge3get(item_258, "1");
        const v_expected = _M0FP36vectie14moondesk_2dweb6bridge3get(item_258, "2");
        let v_i = 0;
        while (true) {
          const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_i, 3, "<");
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$13)) {
            const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareJsonInsertion");
            const _p$14 = "";
            const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [v_i]);
            const _p$15 = " -0 ";
            const v_plan = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [v_text, _p$14, v_key, _tmp$5, _p$15]);
            _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "output"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_expected, _M0FP36vectie14moondesk_2dweb6bridge4text(v_i))]);
            _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "output"), "slice", [0, _M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "start")]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "output"), "slice", [_M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "start"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "insertion"), "length"))])), v_text]);
            const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
            const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "applyJsonInsertion");
            const _p$16 = "";
            const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [v_i]);
            const _p$17 = " -0 ";
            _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [v_plan, v_text, _p$16, v_key, _tmp$8, _p$17]), _M0FP36vectie14moondesk_2dweb6bridge3get(v_expected, _M0FP36vectie14moondesk_2dweb6bridge4text(v_i))]);
            v_i = _M0FP36vectie14moondesk_2dweb6bridge3add(v_i, 1);
            v_i;
            continue;
          } else {
            break;
          }
        }
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp, [_p, _p$2]);
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$3 = "empty containers, escaped keys and duplicate keys have explicit behavior";
  const _p$4 = () => {
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareJsonInsertion");
    const _p$5 = "{ \"a/b~\": [ ] }";
    const _p$6 = "/a~1b~0";
    const _p$7 = "";
    const _p$8 = "0";
    const _p$9 = "1.00";
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_p$5, _p$6, _p$7, _p$8, _p$9]), "output");
    const _p$10 = "{ \"a/b~\": [1.00 ] }";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "equal", [_tmp$5, _p$10]);
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareJsonInsertion");
    const _p$11 = "{}";
    const _p$12 = "";
    const _p$13 = "\"/\\~";
    const _p$14 = "0";
    const _p$15 = "true";
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [_p$11, _p$12, _p$13, _p$14, _p$15]), "output");
    const _p$16 = "{\"\\\"/\\\\~\": true}";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "equal", [_tmp$8, _p$16]);
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareJsonInsertion");
    const _p$17 = "{ }";
    const _p$18 = "";
    const _p$19 = "";
    const _p$20 = "0";
    const _p$21 = "null";
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$10, [_p$17, _p$18, _p$19, _p$20, _p$21]), "output");
    const _p$22 = "{\"\": null }";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "equal", [_tmp$11, _p$22]);
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$23 = () => {
      const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareJsonInsertion");
      const _p$24 = "{\"\\u0061\":1}";
      const _p$25 = "";
      const _p$26 = "a";
      const _p$27 = "1";
      const _p$28 = "2";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$13, [_p$24, _p$25, _p$26, _p$27, _p$28]);
    };
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$24 = "decoded key";
    const _p$25 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "throws", [_p$23, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$13, [_p$24, _p$25])]);
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$26 = () => {
      const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareJsonInsertion");
      const _p$27 = "{\"a\":{},\"a\":{}}";
      const _p$28 = "/a";
      const _p$29 = "b";
      const _p$30 = "0";
      const _p$31 = "2";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$15, [_p$27, _p$28, _p$29, _p$30, _p$31]);
    };
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$27 = "ambiguous";
    const _p$28 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$14, "throws", [_p$26, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$15, [_p$27, _p$28])]);
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareJsonInsertion");
    const _p$29 = "{\"a\":1,\"a\":2}";
    const _p$30 = "";
    const _p$31 = "b";
    const _p$32 = "2";
    const _p$33 = "3";
    const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$17, [_p$29, _p$30, _p$31, _p$32, _p$33]), "output");
    const _p$34 = "{\"a\":1,\"a\":2,\"b\": 3}";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$16, "equal", [_tmp$18, _p$34]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$3, _p$4]);
  const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$5 = "invalid inputs and stale plans cannot mutate the draft";
  const _p$6 = () => {
    const _p$7 = "-1";
    const _p$8 = "01";
    const _p$9 = "2";
    const _p$10 = "1.5";
    const _p$11 = "";
    const _p$12 = "Infinity";
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$7, _p$8, _p$9, _p$10, _p$11, _p$12]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$2) {
        const item_1802 = _bind$3[_];
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$13 = () => {
          const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareJsonInsertion");
          const _p$14 = "[1]";
          const _p$15 = "";
          const _p$16 = "";
          const _p$17 = "2";
          return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_p$14, _p$15, _p$16, item_1802, _p$17]);
        };
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$14 = "Position";
        const _p$15 = "";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "throws", [_p$13, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$6, [_p$14, _p$15])]);
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$13 = () => {
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareJsonInsertion");
      const _p$14 = "0";
      const _p$15 = "";
      const _p$16 = "";
      const _p$17 = "0";
      const _p$18 = "2";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_p$14, _p$15, _p$16, _p$17, _p$18]);
    };
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$14 = "object or array";
    const _p$15 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "throws", [_p$13, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$6, [_p$14, _p$15])]);
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$16 = () => {
      const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareJsonInsertion");
      const _p$17 = "[]";
      const _p$18 = "";
      const _p$19 = "";
      const _p$20 = "0";
      const _p$21 = "2,";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [_p$17, _p$18, _p$19, _p$20, _p$21]);
    };
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$17 = "strict JSON";
    const _p$18 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "throws", [_p$16, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$8, [_p$17, _p$18])]);
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareJsonInsertion");
    const _p$19 = "[]";
    const _p$20 = "";
    const _p$21 = "";
    const _p$22 = "0";
    const _p$23 = "2";
    const v_plan = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_p$19, _p$20, _p$21, _p$22, _p$23]);
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$24 = () => {
      const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "applyJsonInsertion");
      const _p$25 = "[1]";
      const _p$26 = "";
      const _p$27 = "";
      const _p$28 = "0";
      const _p$29 = "2";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$11, [v_plan, _p$25, _p$26, _p$27, _p$28, _p$29]);
    };
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$25 = "changed";
    const _p$26 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "throws", [_p$24, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$11, [_p$25, _p$26])]);
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$27 = () => {
      const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "applyJsonInsertion");
      const _p$28 = "[]";
      const _p$29 = "";
      const _p$30 = "";
      const _p$31 = "0";
      const _p$32 = "3";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$13, [v_plan, _p$28, _p$29, _p$30, _p$31, _p$32]);
    };
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$28 = "changed";
    const _p$29 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "throws", [_p$27, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$13, [_p$28, _p$29])]);
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$30 = () => {
      const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "applyJsonInsertion");
      const _p$31 = "[]";
      const _p$32 = "";
      const _p$33 = "x";
      const _p$34 = "0";
      const _p$35 = "2";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$15, [v_plan, _p$31, _p$32, _p$33, _p$34, _p$35]);
    };
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$31 = "changed";
    const _p$32 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$14, "throws", [_p$30, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$15, [_p$31, _p$32])]);
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$33 = () => {
      const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareJsonInsertion");
      const _p$34 = "[]";
      const _p$35 = "";
      const _p$36 = "";
      const _p$37 = "0";
      const _p$38 = "\"";
      const _p$39 = "x";
      const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$38, _M0FP36vectie14moondesk_2dweb6bridge4call(_p$39, "repeat", [119998]));
      const _p$40 = "\"";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$17, [_p$34, _p$35, _p$36, _p$37, _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$18, _p$40)]);
    };
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$34 = "Result cannot";
    const _p$35 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$16, "throws", [_p$33, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$17, [_p$34, _p$35])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$5, _p$6]);
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moondesk_2dweb34source__json__insertion__test__mjs10initialize({"test": deskImport0["default"], "assert": deskImport1["default"], "prepareJsonInsertion": deskImport2["prepareJsonInsertion"], "applyJsonInsertion": deskImport2["applyJsonInsertion"]});
