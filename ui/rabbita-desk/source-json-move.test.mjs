// Generated from ui/desk-web/source_json_move_test_mjs/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "node:test"
import * as deskImport1 from "node:assert/strict"
import * as deskImport2 from "./source-json-move.js"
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
function _M0FP36vectie14moondesk_2dweb29source__json__move__test__mjs10initialize(bindings) {
  const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$2 = "reordering creator steps uses post-removal positions and keeps exact value lexemes";
  const _p$3 = () => {
    const _p$4 = " {\"steps\":[{\"id\":9007199254740993123,\"n\":1e+02},{\"id\":-0},{\"id\":\"\\u0061\"}],\"keep\": 12.50} \r\n";
    const v_raw = _p$4;
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareJsonMove");
    const _p$5 = "/steps/0";
    const _p$6 = "/steps";
    const _p$7 = "";
    const _p$8 = "2";
    const v_plan = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [v_raw, _p$5, _p$6, _p$7, _p$8]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "output");
    const _p$9 = " {\"steps\":[{\"id\":-0},{\"id\":\"\\u0061\"},{\"id\":9007199254740993123,\"n\":1e+02}],\"keep\": 12.50} \r\n";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "equal", [_tmp$4, _p$9]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "movedPointer");
    const _p$10 = "/steps/2";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "equal", [_tmp$6, _p$10]);
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "applyJsonMove");
    const _p$11 = "/steps/0";
    const _p$12 = "/steps";
    const _p$13 = "";
    const _p$14 = "2";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [v_plan, v_raw, _p$11, _p$12, _p$13, _p$14]), _M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "output")]);
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareJsonMove");
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "output");
    const _p$15 = "/steps/2";
    const _p$16 = "/steps";
    const _p$17 = "";
    const _p$18 = "0";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$10, [_tmp$11, _p$15, _p$16, _p$17, _p$18]), "output"), v_raw]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp, [_p$2, _p$3]);
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$4 = "cross-container move remaps a later sibling destination without selecting another node";
  const _p$5 = () => {
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareJsonMove");
    const _p$6 = "[1e+02,{\"tasks\":[-0]}]";
    const _p$7 = "/0";
    const _p$8 = "/1/tasks";
    const _p$9 = "";
    const _p$10 = "1";
    const v_plan = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$6, _p$7, _p$8, _p$9, _p$10]);
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "output");
    const _p$11 = "[{\"tasks\":[-0,1e+02]}]";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "equal", [_tmp$5, _p$11]);
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "targetPointer");
    const _p$12 = "/0/tasks";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "equal", [_tmp$7, _p$12]);
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "movedPointer");
    const _p$13 = "/0/tasks/1";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "equal", [_tmp$9, _p$13]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$4, _p$5]);
  const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$6 = "moves into ancestors, earlier containers, empty objects and escaped keys preserve values";
  const _p$7 = () => {
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareJsonMove");
    const _p$8 = "{\"nest\":{\"a\":1},\"keep\":2}";
    const _p$9 = "/nest/a";
    const _p$10 = "";
    const _p$11 = "a/b~";
    const _p$12 = "1";
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [_p$8, _p$9, _p$10, _p$11, _p$12]), "output");
    const _p$13 = "{\"nest\":{},\"a/b~\": 1,\"keep\":2}";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "equal", [_tmp$6, _p$13]);
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareJsonMove");
    const _p$14 = "{\"target\":[],\"a/b~\":{\"\":true}}";
    const _p$15 = "/a~1b~0/";
    const _p$16 = "/target";
    const _p$17 = "";
    const _p$18 = "0";
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [_p$14, _p$15, _p$16, _p$17, _p$18]), "output");
    const _p$19 = "{\"target\":[true],\"a/b~\":{}}";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "equal", [_tmp$9, _p$19]);
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareJsonMove");
    const _p$20 = "{\"source\":[-0],\"target\":{}}";
    const _p$21 = "/source/0";
    const _p$22 = "/target";
    const _p$23 = "";
    const _p$24 = "0";
    const v_empty_key = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$10, [_p$20, _p$21, _p$22, _p$23, _p$24]);
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_empty_key, "output");
    const _p$25 = "{\"source\":[],\"target\":{\"\": -0}}";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "equal", [_tmp$12, _p$25]);
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_empty_key, "movedPointer");
    const _p$26 = "/target/";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$13, "equal", [_tmp$14, _p$26]);
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareJsonMove");
    const _p$27 = "{\"one\":{\"__proto__\":1},\"two\":{}}";
    const _p$28 = "/one/__proto__";
    const _p$29 = "/two";
    const _p$30 = "__proto__";
    const _p$31 = "0";
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$16, [_p$27, _p$28, _p$29, _p$30, _p$31]), "output");
    const _p$32 = "{\"one\":{},\"two\":{\"__proto__\": 1}}";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "equal", [_tmp$17, _p$32]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$6, _p$7]);
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$8 = "invalid destinations, collisions, duplicate keys and out-of-range positions fail without edits";
  const _p$9 = () => {
    const _p$10 = "[0]";
    const _p$11 = "";
    const _p$12 = "";
    const _p$13 = "";
    const _p$14 = "0";
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$10, _p$11, _p$12, _p$13, _p$14]);
    const _p$15 = "[0]";
    const _p$16 = "/0";
    const _p$17 = "/0";
    const _p$18 = "";
    const _p$19 = "0";
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$15, _p$16, _p$17, _p$18, _p$19]);
    const _p$20 = "{\"a\":{\"b\":[]}}";
    const _p$21 = "/a";
    const _p$22 = "/a/b";
    const _p$23 = "";
    const _p$24 = "0";
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$20, _p$21, _p$22, _p$23, _p$24]);
    const _p$25 = "{\"a\":1,\"b\":2}";
    const _p$26 = "/a";
    const _p$27 = "/b";
    const _p$28 = "";
    const _p$29 = "0";
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$25, _p$26, _p$27, _p$28, _p$29]);
    const _p$30 = "{\"a\":1,\"b\":2}";
    const _p$31 = "/a";
    const _p$32 = "";
    const _p$33 = "b";
    const _p$34 = "0";
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$30, _p$31, _p$32, _p$33, _p$34]);
    const _p$35 = "{\"a\":1,\"a\":2}";
    const _p$36 = "/a";
    const _p$37 = "";
    const _p$38 = "new";
    const _p$39 = "0";
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$35, _p$36, _p$37, _p$38, _p$39]);
    const _p$40 = "[0,1]";
    const _p$41 = "/0";
    const _p$42 = "";
    const _p$43 = "";
    const _p$44 = "2";
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$40, _p$41, _p$42, _p$43, _p$44]);
    const _p$45 = "[0,1]";
    const _p$46 = "/0";
    const _p$47 = "";
    const _p$48 = "";
    const _p$49 = "01";
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$45, _p$46, _p$47, _p$48, _p$49]);
    const _p$50 = "[0]";
    const _p$51 = "/00";
    const _p$52 = "";
    const _p$53 = "";
    const _p$54 = "0";
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$50, _p$51, _p$52, _p$53, _p$54]);
    const _p$55 = "[0]";
    const _p$56 = "/0";
    const _p$57 = "/missing";
    const _p$58 = "";
    const _p$59 = "0";
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$55, _p$56, _p$57, _p$58, _p$59]);
    const _p$60 = "[0,1]";
    const _p$61 = "/0";
    const _p$62 = "";
    const _p$63 = "";
    const _p$64 = "0";
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, _tmp$12, _tmp$13, _tmp$14, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$60, _p$61, _p$62, _p$63, _p$64])]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$15 = 0;
    while (true) {
      const _ = _tmp$15;
      if (_ < _bind$2) {
        const item_1964 = _bind$3[_];
        const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$65 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareJsonMove"), _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [item_1964])]));
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$16, "throws", [_p$65, _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [item_1964])]);
        _tmp$15 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_p$8, _p$9]);
  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$10 = "every changed preview binding is checked again before applying";
  const _p$11 = () => {
    const _p$12 = "[0,1]";
    const _p$13 = "/0";
    const _p$14 = "";
    const _p$15 = "";
    const _p$16 = "1";
    const v_args = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$12, _p$13, _p$14, _p$15, _p$16]);
    const v_plan = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareJsonMove"), _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_args])]));
    let v_index = 0;
    while (true) {
      const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_index, _M0FP36vectie14moondesk_2dweb6bridge3get(v_args, "length"), "<");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$17)) {
        const v_changed = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_args])]));
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge4text(v_index);
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_changed, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index));
        const _p$18 = " ";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_changed, _tmp$6, _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$7, _p$18));
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$19 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "applyJsonMove"), _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4list([v_plan]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_changed])]));
        const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$20 = "changed";
        const _p$21 = "";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "throws", [_p$19, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$9, [_p$20, _p$21])]);
        v_index = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index, 1);
        v_index;
        continue;
      } else {
        break;
      }
    }
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$17 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "applyJsonMove"), _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge11null__value]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_args])]));
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$18 = "changed";
    const _p$19 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "throws", [_p$17, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$7, [_p$18, _p$19])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [_p$10, _p$11]);
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moondesk_2dweb29source__json__move__test__mjs10initialize({"test": deskImport0["default"], "assert": deskImport1["default"], "prepareJsonMove": deskImport2["prepareJsonMove"], "applyJsonMove": deskImport2["applyJsonMove"]});
