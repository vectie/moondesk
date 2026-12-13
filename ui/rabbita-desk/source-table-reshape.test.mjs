// Generated from ui/desk-web/source_table_reshape_test_mjs/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "node:test"
import * as deskImport1 from "node:assert/strict"
import * as deskImport2 from "./source-table-reshape.js"
import * as deskImport3 from "./specialist-task-csv.js"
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
function _M0FP36vectie14moondesk_2dweb33source__table__reshape__test__mjs10initialize(bindings) {
  const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$2 = "wide to long keeps identifiers and uses row-major, source-column order";
  const _p$3 = () => {
    const _p$4 = "account,Jan,Feb\n001,10,20\n002,30,40\n";
    const v_text = _p$4;
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareTableReshape");
    const _p$5 = ",";
    const _p$6 = "Feb";
    const _p$7 = "Jan";
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$6, _p$7]);
    const _p$8 = "month";
    const _p$9 = "amount";
    const v_plan = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [v_text, _p$5, _tmp$3, _p$8, _p$9]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "text"), v_text]);
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "preview"), "headers");
    const _p$10 = "account";
    const _p$11 = "month";
    const _p$12 = "amount";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "deepEqual", [_tmp$5, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$10, _p$11, _p$12])]);
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "preview"), "rows");
    const _p$13 = (v_row) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "cells");
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "map", [_p$13]);
    const _p$14 = "001";
    const _p$15 = "Jan";
    const _p$16 = "10";
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$14, _p$15, _p$16]);
    const _p$17 = "001";
    const _p$18 = "Feb";
    const _p$19 = "20";
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$17, _p$18, _p$19]);
    const _p$20 = "002";
    const _p$21 = "Jan";
    const _p$22 = "30";
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$20, _p$21, _p$22]);
    const _p$23 = "002";
    const _p$24 = "Feb";
    const _p$25 = "40";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "deepEqual", [_tmp$8, _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$9, _tmp$10, _tmp$11, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$23, _p$24, _p$25])])]);
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "preview"), "rows");
    const _p$26 = (v_row) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "sourceRecord");
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$13, "map", [_p$26]), _M0FP36vectie14moondesk_2dweb6bridge4list([2, 2, 3, 3])]);
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "applyTableReshape");
    const _p$27 = ",";
    const _p$28 = "Feb";
    const _p$29 = "Jan";
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$28, _p$29]);
    const _p$30 = "month";
    const _p$31 = "amount";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$14, "equal", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$15, [v_plan, v_text, _p$27, _tmp$16, _p$30, _p$31]), _M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "output")]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp, [_p$2, _p$3]);
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$4 = "CSV round-trip preserves quoted multiline, quotes, commas, blanks, zeros and formula text";
  const _p$5 = () => {
    const _p$6 = "id,Jan,Feb\r\n\"00,1\",\"line1\r\nline2\",\"\"\r\n001,\"=1+1\",\"say \"\"hi\"\"\"\r\n001,,+42\r\n";
    const v_text = _p$6;
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareTableReshape");
    const _p$7 = ",";
    const _p$8 = "Jan";
    const _p$9 = "Feb";
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$8, _p$9]);
    const _p$10 = "measurement";
    const _p$11 = "literal";
    const v_plan = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [v_text, _p$7, _tmp$4, _p$10, _p$11]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "parseTaskCsv"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "output")]), "rows");
    const _p$12 = (v_row) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "cells");
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "map", [_p$12]);
    const _p$13 = "00,1";
    const _p$14 = "Jan";
    const _p$15 = "line1\r\nline2";
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$13, _p$14, _p$15]);
    const _p$16 = "00,1";
    const _p$17 = "Feb";
    const _p$18 = "";
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$16, _p$17, _p$18]);
    const _p$19 = "001";
    const _p$20 = "Jan";
    const _p$21 = "=1+1";
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$19, _p$20, _p$21]);
    const _p$22 = "001";
    const _p$23 = "Feb";
    const _p$24 = "say \"hi\"";
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$22, _p$23, _p$24]);
    const _p$25 = "001";
    const _p$26 = "Jan";
    const _p$27 = "";
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$25, _p$26, _p$27]);
    const _p$28 = "001";
    const _p$29 = "Feb";
    const _p$30 = "+42";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "deepEqual", [_tmp$7, _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$8, _tmp$9, _tmp$10, _tmp$11, _tmp$12, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$28, _p$29, _p$30])])]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "bytes"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("TextEncoder"), []), "encode", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "output")]), "length")]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$4, _p$5]);
  const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$6 = "TSV preserves Unicode and quoted tabs and supports selecting every column";
  const _p$7 = () => {
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareTableReshape");
    const _p$8 = "﻿猫\t月\n\"一\t二\"\t😀\n\t001\n";
    const _p$9 = "\t";
    const _p$10 = "月";
    const _p$11 = "猫";
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$10, _p$11]);
    const _p$12 = "項目";
    const _p$13 = "値";
    const v_plan = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_p$8, _p$9, _tmp$5, _p$12, _p$13]);
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "preview"), "headers");
    const _p$14 = "項目";
    const _p$15 = "値";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "deepEqual", [_tmp$7, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$14, _p$15])]);
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "parseTaskCsv");
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_plan, "output");
    const _p$16 = "\t";
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_tmp$10, _p$16]), "rows");
    const _p$17 = (v_row) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "cells");
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "map", [_p$17]);
    const _p$18 = "猫";
    const _p$19 = "一\t二";
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$18, _p$19]);
    const _p$20 = "月";
    const _p$21 = "😀";
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$20, _p$21]);
    const _p$22 = "猫";
    const _p$23 = "";
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$22, _p$23]);
    const _p$24 = "月";
    const _p$25 = "001";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "deepEqual", [_tmp$12, _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$13, _tmp$14, _tmp$15, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$24, _p$25])])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$6, _p$7]);
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$8 = "measure names match exactly and reject missing, repeated and empty selections";
  const _p$9 = () => {
    const _p$10 = "id, Jan ,jan\na,1,2\n";
    const v_text = _p$10;
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareTableReshape");
    const _p$11 = ",";
    const _p$12 = " Jan ";
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$12]);
    const _p$13 = "month";
    const _p$14 = "amount";
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [v_text, _p$11, _tmp$7, _p$13, _p$14]), "preview"), "headers");
    const _p$15 = "id";
    const _p$16 = "jan";
    const _p$17 = "month";
    const _p$18 = "amount";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "deepEqual", [_tmp$8, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$15, _p$16, _p$17, _p$18])]);
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const _p$19 = "Jan";
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$19]);
    const _p$20 = "JAN";
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$20]);
    const _p$21 = " Jan ";
    const _p$22 = " Jan ";
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$21, _p$22]);
    const _p$23 = "missing";
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$9, _tmp$10, _tmp$11, _tmp$12, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$23]), _M0FP36vectie14moondesk_2dweb6bridge11null__value, _M0FP36vectie14moondesk_2dweb6bridge4list([0])]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$13 = 0;
    while (true) {
      const _ = _tmp$13;
      if (_ < _bind$2) {
        const item_2115 = _bind$3[_];
        const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$24 = () => {
          const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareTableReshape");
          const _p$25 = ",";
          const _p$26 = "month";
          const _p$27 = "amount";
          return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$15, [v_text, _p$25, item_2115, _p$26, _p$27]);
        };
        const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$25 = "exact, distinct";
        const _p$26 = "";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$14, "throws", [_p$24, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$15, [_p$25, _p$26])]);
        _tmp$13 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_p$8, _p$9]);
  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$10 = "output names are explicit, bounded and collision checked against retained headers";
  const _p$11 = () => {
    const _p$12 = (v_variable, v_value) => {
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareTableReshape");
      const _p$13 = "id,Jan\na,1\n";
      const _p$14 = ",";
      const _p$15 = "Jan";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_p$13, _p$14, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$15]), v_variable, v_value]);
    };
    const v_prepare = _p$12;
    const _p$13 = "";
    const _p$14 = "value";
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$13, _p$14]);
    const _p$15 = "x";
    const _p$16 = " ";
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$15, _p$16]);
    const _p$17 = "x";
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge11null__value, _p$17]);
    const _p$18 = "x";
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge4call(_p$18, "repeat", [201]);
    const _p$19 = "x";
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$9, _p$19]);
    const _p$20 = "a\u0000";
    const _p$21 = "x";
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$6, _tmp$7, _tmp$8, _tmp$10, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$20, _p$21])]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$11 = 0;
    while (true) {
      const _ = _tmp$11;
      if (_ < _bind$2) {
        const item_2510 = _bind$3[_];
        const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$22 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_prepare, _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [item_2510])]));
        const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$23 = "nonblank";
        const _p$24 = "";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "throws", [_p$22, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$13, [_p$23, _p$24])]);
        _tmp$11 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$22 = "id";
    const _p$23 = "x";
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$22, _p$23]);
    const _p$24 = " id ";
    const _p$25 = "x";
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$24, _p$25]);
    const _p$26 = "x";
    const _p$27 = "x";
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$26, _p$27]);
    const _p$28 = "x";
    const _p$29 = " x ";
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$12, _tmp$13, _tmp$14, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$28, _p$29])]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$15 = 0;
    while (true) {
      const _ = _tmp$15;
      if (_ < _bind$5) {
        const item_2663 = _bind$6[_];
        const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$30 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_prepare, _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [item_2663])]));
        const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$31 = "distinct";
        const _p$32 = "";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$16, "throws", [_p$30, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$17, [_p$31, _p$32])]);
        _tmp$15 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$30 = "Jan";
    const _p$31 = "value";
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_prepare, [_p$30, _p$31]), "preview"), "headers");
    const _p$32 = "id";
    const _p$33 = "Jan";
    const _p$34 = "value";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$16, "deepEqual", [_tmp$17, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$32, _p$33, _p$34])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [_p$10, _p$11]);
  const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$12 = "rejects malformed, ragged, duplicate, empty, excessive and NUL input without mutation";
  const _p$13 = () => {
    const _p$14 = "id,Jan\n\"oops";
    const _p$15 = "id,Jan\na\n";
    const _p$16 = "id,Jan\na,1,2\n";
    const _p$17 = "id,id\na,1\n";
    const _p$18 = "id,Jan\n";
    const _p$19 = "id,Jan\na,\u0000\n";
    const _p$20 = "id,Jan\n";
    const _p$21 = "a,1\n";
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$20, _M0FP36vectie14moondesk_2dweb6bridge4call(_p$21, "repeat", [101]));
    const _p$22 = "id,Jan\na,";
    const _p$23 = "x";
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$14, _p$15, _p$16, _p$17, _p$18, _p$19, _tmp$7, _M0FP36vectie14moondesk_2dweb6bridge3add(_p$22, _M0FP36vectie14moondesk_2dweb6bridge4call(_p$23, "repeat", [524288]))]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$8 = 0;
    while (true) {
      const _ = _tmp$8;
      if (_ < _bind$2) {
        const item_2981 = _bind$3[_];
        const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$24 = () => {
          const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareTableReshape");
          const _p$25 = ",";
          const _p$26 = "Jan";
          const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$26]);
          const _p$27 = "m";
          const _p$28 = "v";
          return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$10, [item_2981, _p$25, _tmp$11, _p$27, _p$28]);
        };
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "throws", [_p$24]);
        _tmp$8 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$24 = () => {
      const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareTableReshape");
      const _p$25 = "id,Jan\na,1\n";
      const _p$26 = ";";
      const _p$27 = "Jan";
      const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$27]);
      const _p$28 = "m";
      const _p$29 = "v";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$10, [_p$25, _p$26, _tmp$11, _p$28, _p$29]);
    };
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$25 = "separator";
    const _p$26 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "throws", [_p$24, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$10, [_p$25, _p$26])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_p$12, _p$13]);
  const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$14 = "preflights expansion at exact 100-record and 32-column boundaries";
  const _p$15 = () => {
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareTableReshape");
    const _p$16 = "id,a,b\n";
    const _p$17 = "x,1,2\n";
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$16, _M0FP36vectie14moondesk_2dweb6bridge4call(_p$17, "repeat", [50]));
    const _p$18 = ",";
    const _p$19 = "a";
    const _p$20 = "b";
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$19, _p$20]);
    const _p$21 = "m";
    const _p$22 = "v";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_tmp$10, _p$18, _tmp$11, _p$21, _p$22]), "count"), 100]);
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$23 = () => {
      const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareTableReshape");
      const _p$24 = "id,a,b\n";
      const _p$25 = "x,1,2\n";
      const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$24, _M0FP36vectie14moondesk_2dweb6bridge4call(_p$25, "repeat", [51]));
      const _p$26 = ",";
      const _p$27 = "a";
      const _p$28 = "b";
      const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$27, _p$28]);
      const _p$29 = "m";
      const _p$30 = "v";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$13, [_tmp$14, _p$26, _tmp$15, _p$29, _p$30]);
    };
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$24 = "102 records";
    const _p$25 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "throws", [_p$23, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$13, [_p$24, _p$25])]);
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 32 }], 1));
    const _p$26 = (_v__, v_index) => {
      const _p$27 = "c";
      return _M0FP36vectie14moondesk_2dweb6bridge3add(_p$27, v_index);
    };
    const v_headers = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$14, "from", [_tmp$15, _p$26]);
    const _p$27 = ",";
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_headers, "join", [_p$27]);
    const _p$28 = "\n";
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$16, _p$28);
    const _p$29 = () => {
      const _p$30 = "x";
      return _p$30;
    };
    const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_headers, "map", [_p$29]);
    const _p$30 = ",";
    const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$17, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$18, "join", [_p$30]));
    const _p$31 = "\n";
    const v_text = _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$19, _p$31);
    const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$32 = () => {
      const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareTableReshape");
      const _p$33 = ",";
      const _p$34 = "c31";
      const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$34]);
      const _p$35 = "m";
      const _p$36 = "v";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$21, [v_text, _p$33, _tmp$22, _p$35, _p$36]);
    };
    const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$33 = "32 output columns";
    const _p$34 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$20, "throws", [_p$32, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$21, [_p$33, _p$34])]);
    const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareTableReshape");
    const _p$35 = ",";
    const _p$36 = "c30";
    const _p$37 = "c31";
    const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$36, _p$37]);
    const _p$38 = "m";
    const _p$39 = "v";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$22, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$23, [v_text, _p$35, _tmp$24, _p$38, _p$39]), "preview"), "headers"), "length"), 32]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [_p$14, _p$15]);
  const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$16 = "preflights UTF-8 expansion and quoting before building the expanded output";
  const _p$17 = () => {
    const _p$18 = "id,a,b\n";
    const _p$19 = "界";
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$18, _M0FP36vectie14moondesk_2dweb6bridge4call(_p$19, "repeat", [90000]));
    const _p$20 = ",1,2\n";
    const v_text = _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$9, _p$20);
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$21 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("TextEncoder"), []), "encode", [v_text]), "length"), 524288, "<");
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "ok", [_p$21]);
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$22 = () => {
      const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareTableReshape");
      const _p$23 = ",";
      const _p$24 = "a";
      const _p$25 = "b";
      const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$24, _p$25]);
      const _p$26 = "m";
      const _p$27 = "v";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$12, [v_text, _p$23, _tmp$13, _p$26, _p$27]);
    };
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$23 = "output would exceed 512 KiB";
    const _p$24 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "throws", [_p$22, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$12, [_p$23, _p$24])]);
    const _p$25 = "id,a\n\"";
    const _p$26 = "\"\"";
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$25, _M0FP36vectie14moondesk_2dweb6bridge4call(_p$26, "repeat", [262130]));
    const _p$27 = "\",1\n";
    const v_quote_heavy = _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$13, _p$27);
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$28 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("TextEncoder"), []), "encode", [v_quote_heavy]), "length"), 524288, "<");
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$14, "ok", [_p$28]);
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$29 = () => {
      const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareTableReshape");
      const _p$30 = ",";
      const _p$31 = "a";
      const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$31]);
      const _p$32 = "measurement";
      const _p$33 = "value";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$16, [v_quote_heavy, _p$30, _tmp$17, _p$32, _p$33]);
    };
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$30 = "output would exceed 512 KiB";
    const _p$31 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "throws", [_p$29, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$16, [_p$30, _p$31])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [_p$16, _p$17]);
  const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$18 = "accepts exact 512 KiB output and rejects the next byte";
  const _p$19 = () => {
    const _p$20 = "\"id\",\"m\",\"v\"\n\"\",\"a\",\"1\"\n";
    const v_framing = _p$20;
    const _p$21 = "x";
    const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge6number(524288) - _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("TextEncoder"), []), "encode", [v_framing]), "length"));
    const v_identifier = _M0FP36vectie14moondesk_2dweb6bridge4call(_p$21, "repeat", [_p$22]);
    const _p$23 = "id,a\n";
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$23, v_identifier);
    const _p$24 = ",1\n";
    const v_text = _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$10, _p$24);
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareTableReshape");
    const _p$25 = ",";
    const _p$26 = "a";
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$26]);
    const _p$27 = "m";
    const _p$28 = "v";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$12, [v_text, _p$25, _tmp$13, _p$27, _p$28]), "bytes"), 524288]);
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$29 = () => {
      const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareTableReshape");
      const _p$30 = "id,a\n";
      const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$30, v_identifier);
      const _p$31 = "x,1\n";
      const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$16, _p$31);
      const _p$32 = ",";
      const _p$33 = "a";
      const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$33]);
      const _p$34 = "m";
      const _p$35 = "v";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$15, [_tmp$17, _p$32, _tmp$18, _p$34, _p$35]);
    };
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$30 = "output would exceed 512 KiB";
    const _p$31 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$14, "throws", [_p$29, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$15, [_p$30, _p$31])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_p$18, _p$19]);
  const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$20 = "Apply rejects stale input, names, selection, delimiter and tampered preview";
  const _p$21 = () => {
    const _p$22 = "id,a,b\nx,1,2\n";
    const _p$23 = ",";
    const _p$24 = "a";
    const _p$25 = "b";
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$24, _p$25]);
    const _p$26 = "m";
    const _p$27 = "v";
    const v_args = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$22, _p$23, _tmp$11, _p$26, _p$27]);
    const v_plan = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "prepareTableReshape"), _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_args])]));
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$28 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "applyTableReshape"), _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge11null__value]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_args])]));
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$29 = "Preview";
    const _p$30 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "throws", [_p$28, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$13, [_p$29, _p$30])]);
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_args, _M0FP36vectie14moondesk_2dweb6bridge4text(0));
    const _p$31 = "y,3,4\n";
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$14, _p$31)]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_args, "slice", [1])])]));
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_args, _M0FP36vectie14moondesk_2dweb6bridge4text(0));
    const _p$32 = ",";
    const _p$33 = "a";
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$33]);
    const _p$34 = "m";
    const _p$35 = "v";
    const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$16, _p$32, _tmp$17, _p$34, _p$35]);
    const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_args, _M0FP36vectie14moondesk_2dweb6bridge4text(0));
    const _p$36 = ",";
    const _p$37 = "b";
    const _p$38 = "a";
    const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$37, _p$38]);
    const _p$39 = "m";
    const _p$40 = "v";
    const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$19, _p$36, _tmp$20, _p$39, _p$40]);
    const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_args, _M0FP36vectie14moondesk_2dweb6bridge4text(0));
    const _p$41 = ",";
    const _p$42 = "a";
    const _p$43 = "b";
    const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$42, _p$43]);
    const _p$44 = "month";
    const _p$45 = "v";
    const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$22, _p$41, _tmp$23, _p$44, _p$45]);
    const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_args, _M0FP36vectie14moondesk_2dweb6bridge4text(0));
    const _p$46 = "\t";
    const _p$47 = "a";
    const _p$48 = "b";
    const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$47, _p$48]);
    const _p$49 = "m";
    const _p$50 = "v";
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$15, _tmp$18, _tmp$21, _tmp$24, _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$25, _p$46, _tmp$26, _p$49, _p$50])]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$27 = 0;
    while (true) {
      const _ = _tmp$27;
      if (_ < _bind$2) {
        const item_5292 = _bind$3[_];
        const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$51 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "applyTableReshape"), _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4list([v_plan]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [item_5292])]));
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$28, "throws", [_p$51]);
        _tmp$27 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_tampered = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("structuredClone"), [v_plan]);
    const _p$51 = "unreviewed";
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_tampered, "output", _p$51);
    const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$52 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "applyTableReshape"), _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4list([v_tampered]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_args])]));
    const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$53 = "changed";
    const _p$54 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$28, "throws", [_p$52, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$29, [_p$53, _p$54])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$10, [_p$20, _p$21]);
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moondesk_2dweb33source__table__reshape__test__mjs10initialize({"test": deskImport0["default"], "assert": deskImport1["default"], "prepareTableReshape": deskImport2["prepareTableReshape"], "applyTableReshape": deskImport2["applyTableReshape"], "parseTaskCsv": deskImport3["parseTaskCsv"]});
