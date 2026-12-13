// Generated from ui/desk-web/specialist_task_results_js/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "./specialist-portable.js"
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
var _M0MP319moonbit_2dcommunity7rabbita2js5Value4null = () => null;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool = (value) => Object.is(typeof value, 'boolean');
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__symbol = (n) => Object.is(typeof n, "symbol");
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
function _M0FP36vectie14moondesk_2dweb6bridge5equal(a, b) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(a) && _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(b) ? _M0FP36vectie14moondesk_2dweb6bridge6number(a) === _M0FP36vectie14moondesk_2dweb6bridge6number(b) : _M0MP319moonbit_2dcommunity7rabbita2js5Value19apply__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValuebE(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "is", [a, b]);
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
function _M0FP36vectie14moondesk_2dweb6bridge11alternative(item, f) {
  return _M0FP36vectie14moondesk_2dweb6bridge5truth(item) ? item : f();
}
function _M0FP36vectie14moondesk_2dweb6bridge9and__then(item, f) {
  return _M0FP36vectie14moondesk_2dweb6bridge5truth(item) ? f() : item;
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
function _M0FP36vectie14moondesk_2dweb6bridge4kind(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(item) ? "string" : _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(item) ? "boolean" : _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(item) ? "number" : _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item) ? "undefined" : _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__symbol(item) ? "symbol" : _M0FP36vectie14moondesk_2dweb6bridge7present(_M0FP36vectie14moondesk_2dweb6bridge3get(item, "call")) ? "function" : "object";
}
function _M0FP36vectie14moondesk_2dweb6bridge12throw__error(error) {
  const signal = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("AbortSignal"), "abort", [error]);
  return _M0FP36vectie14moondesk_2dweb6bridge4call(signal, "throwIfAborted", []);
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
function _M0FP36vectie14moondesk_2dweb29specialist__task__results__js10initialize(bindings) {
  const v_task_result_limits = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_clone = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_bytes = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_exact_text = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_check_size = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_capture_task_observation = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_same_observed_task = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_append_task_observation = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_literal_block = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_export_task_results = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p$2 = (v_csv, v_index, v_row, v_output, v_notes) => {
    const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), "isInteger", [v_index]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$3, () => {
      const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv, "rows"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_index)));
      return _p$4;
    }), () => {
      const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_row);
      return _p$4;
    }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "errors"), "length")), () => {
      const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "brief"));
      return _p$4;
    }))) {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$4 = "Inspect and select a valid current task before recording its response.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$4]));
    }
    const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_exact_text.val, [v_output]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$4, () => {
      const _p$5 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_output, "trim", []));
      return _p$5;
    }), () => {
      const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_output, "length"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_task_result_limits.val, "output"), ">");
      return _p$5;
    }), () => {
      const _p$5 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_exact_text.val, [v_notes]));
      return _p$5;
    }), () => {
      const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_notes, "length"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_task_result_limits.val, "notes"), ">");
      return _p$5;
    }))) {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$5 = "Enter a response of 1–16,384 characters and notes up to 8,192, using well-formed Unicode without NUL.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$5]));
    }
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "row_index", _1: v_index }, { _0: "row_number", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv, "rows"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_index)), "number") }, { _0: "original_cells", _1: _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_clone.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv, "rows"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_index)), "cells")]) }, { _0: "inputs", _1: _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_clone.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "values")]) }, { _0: "task", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "task") }, { _0: "brief", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "brief") }, { _0: "output", _1: v_output }, { _0: "notes", _1: v_notes }], 8));
  };
  v_capture_task_observation.val = _p$2;
  const _p$3 = (v_observation, v_csv, v_row) => {
    const v_original = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv, "rows"), _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_observation, "row_index")));
    const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_original);
    const _p$5 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$4);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$5, () => {
      const _p$6 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_row);
      const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$6);
      return _p$7;
    }), () => {
      const _p$6 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "errors"), "length"));
      return _p$6;
    }), () => {
      const _p$6 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_observation, "row_number"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_original, "number"));
      return _p$6;
    }), () => {
      const _p$6 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_observation, "original_cells")]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_original, "cells")]));
      return _p$6;
    }), () => {
      const _p$6 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_observation, "inputs")]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "values")]));
      return _p$6;
    }), () => {
      const _p$6 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_observation, "task"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "task"));
      return _p$6;
    }), () => {
      const _p$6 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_observation, "brief"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "brief"));
      return _p$6;
    });
  };
  v_same_observed_task.val = _p$3;
  const _p$4 = (v_csv, v_observation) => {
    const v_observations = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    v_observations.val = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv, "observations"), () => _M0FP36vectie14moondesk_2dweb6bridge4list([]))]), _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_clone.val, [v_observation])])]));
    const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_observations.val, "length"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_task_result_limits.val, "count"), ">");
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$5)) {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$6 = "Keep at most 100 observations in one task batch. Export this batch before starting another.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$6]));
    }
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_check_size.val, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "creator", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_csv, "creator") }, { _0: "source_headers", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_csv, "headers") }, { _0: "source_name", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_csv, "name") }, { _0: "observations", _1: v_observations.val }], 4))]);
    return v_observations.val;
  };
  v_append_task_observation.val = _p$4;
  const _p$5 = (v_text) => {
    let v_width = 3;
    let v_run = 0;
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_text);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_2390 = _bind$3[_];
        const _p$6 = "`";
        const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge5equal(item_2390, _p$6);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$7)) {
          v_run = _M0FP36vectie14moondesk_2dweb6bridge3add(v_run, 1);
          v_run;
          v_width = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "max", [v_width, _M0FP36vectie14moondesk_2dweb6bridge3add(v_run, 1)]);
          v_width;
        } else {
          v_run = 0;
          v_run;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$6 = "`";
    const v_fence = _M0FP36vectie14moondesk_2dweb6bridge4call(_p$6, "repeat", [v_width]);
    const _p$7 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_fence)}text\n${_M0FP36vectie14moondesk_2dweb6bridge4text(v_text)}\n${_M0FP36vectie14moondesk_2dweb6bridge4text(v_fence)}\n`;
    return _p$7;
  };
  v_literal_block.val = _p$5;
  const _p$6 = (v_csv, v_rows, v_format, v_valid_preset) => {
    const v_content = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv, "observations"), "length"));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$7)) {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$8 = "Record an operator-observed response first.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$8]));
    }
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv, "resultEditor"))) {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$8 = "Save or cancel the unfinished observation before exporting results.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$8]));
    }
    const _p$8 = "json";
    const _p$9 = "csv";
    const _p$10 = "markdown";
    const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$8, _p$9, _p$10]), "includes", [v_format]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$11)) {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$12 = "Choose JSON, spreadsheet-safe CSV or Markdown.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$12]));
    }
    const v_definition = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "exportCreator"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv, "creator"), v_valid_preset]), "content")]), "creator");
    const _p$12 = "moondesk.creator-task-results.v1";
    const _tmp = { _0: "contract", _1: _p$12 };
    const _p$13 = "operator-entered; no execution or completion verified";
    const _tmp$2 = { _0: "provenance", _1: _p$13 };
    const _tmp$3 = { _0: "creator", _1: v_definition };
    const _tmp$4 = { _0: "source_name", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_csv, "name") };
    const _tmp$5 = { _0: "source_headers", _1: _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_clone.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv, "headers")]) };
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_csv, "observations");
    const _p$14 = (v_item, v_index) => {
      const object_3333 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_3333, "observation_number", _M0FP36vectie14moondesk_2dweb6bridge3add(v_index, 1));
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_3333, _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_clone.val, [v_item])]);
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_3333, "matches_current_task", _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_same_observed_task.val, [v_item, v_csv, _M0FP36vectie14moondesk_2dweb6bridge3get(v_rows, _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "row_index")))]));
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_3333, "current_input_errors", _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_rows, _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "row_index"))), "errors"), () => {
        const _p$15 = "Current row unavailable";
        return _M0FP36vectie14moondesk_2dweb6bridge4list([_p$15]);
      })])])));
      return object_3333;
    };
    const v_data = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, _tmp$2, _tmp$3, _tmp$4, _tmp$5, { _0: "observations", _1: _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "map", [_p$14]) }], 6));
    v_content.val = _M0FP36vectie14moondesk_2dweb6bridge7missing;
    let v_extension = _M0FP36vectie14moondesk_2dweb6bridge7missing;
    const _p$15 = "json";
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_format, _p$15);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$16)) {
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_data, _M0FP36vectie14moondesk_2dweb6bridge11null__value, 2]);
      const _p$17 = "\n";
      v_content.val = _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$7, _p$17);
      v_content.val;
      const _p$18 = "json";
      v_extension = _p$18;
      v_extension;
    } else {
      const _p$17 = "csv";
      const _p$18 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_format, _p$17);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$18)) {
        const _p$19 = (v_value) => {
          const _p$20 = "\"";
          const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_value]);
          const _p$21 = "\"";
          const _p$22 = "\"\"";
          const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$20, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "replaceAll", [_p$21, _p$22]));
          const _p$23 = "\"";
          return _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$8, _p$23);
        };
        const v_cell = _p$19;
        const _p$20 = "observation_number,row_number,matches_current_task,inputs_json,task_json,response_json,notes_json,current_input_errors_json\r\n";
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_data, "observations");
        const _p$21 = (v_item) => {
          const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "observation_number"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "row_number"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "matches_current_task"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "inputs"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "task"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "output"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "notes"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "current_input_errors")]), "map", [v_cell]);
          const _p$22 = ",";
          return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "join", [_p$22]);
        };
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "map", [_p$21]);
        const _p$22 = "\r\n";
        const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$20, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "join", [_p$22]));
        const _p$23 = "\r\n";
        v_content.val = _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$9, _p$23);
        v_content.val;
        const _p$24 = "csv";
        v_extension = _p$24;
        v_extension;
      } else {
        const _p$19 = "# Creator task observations\n";
        const _p$20 = "These are operator-entered responses, not provider receipts, accepted knowledge or verified completion. Match status compares captured inputs and complete briefs with this currently open batch. File references remain live. A changed task keeps its earlier observation with a mismatch label.\n";
        const _p$21 = "## Creator and input columns\n";
        const v_parts = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$19, _p$20, _M0FP36vectie14moondesk_2dweb6bridge3add(_p$21, _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_literal_block.val, [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "creator", _1: v_definition }, { _0: "source_name", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_csv, "name") }, { _0: "source_headers", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_csv, "headers") }], 3)), _M0FP36vectie14moondesk_2dweb6bridge11null__value, 2])]))]);
        const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge3get(v_data, "observations"));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$7 = 0;
        while (true) {
          const _ = _tmp$7;
          if (_ < _bind$2) {
            const item_4948 = _bind$3[_];
            const _p$22 = `## Observation ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_4948, "observation_number"))} · CSV row ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_4948, "row_number"))}\n`;
            let _tmp$8;
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(item_4948, "matches_current_task"))) {
              const _p$23 = "Captured inputs and brief match the current task.\n";
              _tmp$8 = _p$23;
            } else {
              const _p$23 = "Historical observation: inputs or complete brief do not match the current task.\n";
              _tmp$8 = _p$23;
            }
            const _tmp$9 = _tmp$8;
            const _p$23 = "### Original cells and captured task inputs\n";
            const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$23, _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_literal_block.val, [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "original_cells", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(item_4948, "original_cells") }, { _0: "inputs", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(item_4948, "inputs") }], 2)), _M0FP36vectie14moondesk_2dweb6bridge11null__value, 2])]));
            const _p$24 = "### Exact captured brief\n";
            const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$24, _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_literal_block.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(item_4948, "brief")]));
            const _p$25 = "### Operator-entered response\n";
            const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$25, _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_literal_block.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(item_4948, "output")]));
            const _p$26 = "### Operator notes\n";
            const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$26, _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_literal_block.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(item_4948, "notes")]));
            const _p$27 = "### Current input errors\n";
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_parts, "push", [_p$22, _tmp$9, _tmp$10, _tmp$11, _tmp$12, _tmp$13, _M0FP36vectie14moondesk_2dweb6bridge3add(_p$27, _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_literal_block.val, [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_4948, "current_input_errors")])]))]);
            _tmp$7 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$22 = "\n";
        v_content.val = _M0FP36vectie14moondesk_2dweb6bridge4call(v_parts, "join", [_p$22]);
        v_content.val;
        const _p$23 = "md";
        v_extension = _p$23;
        v_extension;
      }
    }
    const _p$17 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_exact_text.val, [v_content.val]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$17)) {
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$18 = "This report contains unsupported Unicode or NUL in captured task text. Export exact JSON instead; no text was replaced.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$7, [_p$18]));
    }
    const _p$18 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_bytes.val, [v_content.val]), _M0FP36vectie14moondesk_2dweb6bridge3get(v_task_result_limits.val, "bytes"), ">");
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$18)) {
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$19 = "This results export exceeds 4 MiB. Choose another format or export fewer observations in a new batch; the current observations are kept.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$7, [_p$19]));
    }
    const _p$19 = `creator-task-results.${_M0FP36vectie14moondesk_2dweb6bridge4text(v_extension)}`;
    const _tmp$7 = { _0: "filename", _1: _p$19 };
    const _tmp$8 = { _0: "content", _1: v_content.val };
    let _tmp$9;
    const _p$20 = "csv";
    const _p$21 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_format, _p$20);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$21)) {
      const _p$22 = "text/csv;charset=utf-8";
      _tmp$9 = _p$22;
    } else {
      const _p$22 = "markdown";
      const _p$23 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_format, _p$22);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$23)) {
        const _p$24 = "text/markdown;charset=utf-8";
        _tmp$9 = _p$24;
      } else {
        const _p$24 = "application/json;charset=utf-8";
        _tmp$9 = _p$24;
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, _tmp$8, { _0: "mime", _1: _tmp$9 }], 3));
  };
  v_export_task_results.val = _p$6;
  const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
  const _tmp$2 = { _0: "output", _1: 16384 };
  const _tmp$3 = { _0: "notes", _1: 8192 };
  const _tmp$4 = { _0: "count", _1: 100 };
  const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge6number(4) * _M0FP36vectie14moondesk_2dweb6bridge6number(1024);
  const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge6number(_p$7) * _M0FP36vectie14moondesk_2dweb6bridge6number(1024);
  v_task_result_limits.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "freeze", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, { _0: "bytes", _1: _p$8 }], 4))]);
  const _p$9 = (v_value) => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_value])]);
  v_clone.val = _p$9;
  const _p$10 = (v_text) => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("TextEncoder"), []), "encode", [v_text]), "length");
  v_bytes.val = _p$10;
  const _p$11 = (v_value) => {
    const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge4kind(v_value);
    const _p$13 = "string";
    const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_p$12, _p$13);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$14, () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("TextDecoder"), []), "decode", [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("TextEncoder"), []), "encode", [v_value])]), v_value);
      return _p$15;
    }), () => {
      const _p$15 = "\u0000";
      const _p$16 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_value, "includes", [_p$15]));
      return _p$16;
    });
  };
  v_exact_text.val = _p$11;
  const _p$12 = (v_value) => {
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_bytes.val, [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_value, _M0FP36vectie14moondesk_2dweb6bridge11null__value, 2])]);
    const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_task_result_limits.val, "bytes")) - _M0FP36vectie14moondesk_2dweb6bridge6number(65536);
    const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_tmp$5, _p$13, ">");
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$14)) {
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$15 = "Task observations approach the 4 MiB archive limit. Export this batch before starting another; nothing was truncated.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$6, [_p$15]));
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_check_size.val = _p$12;
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "taskResultLimits", _1: v_task_result_limits.val }, { _0: "captureTaskObservation", _1: v_capture_task_observation.val }, { _0: "sameObservedTask", _1: v_same_observed_task.val }, { _0: "appendTaskObservation", _1: v_append_task_observation.val }, { _0: "exportTaskResults", _1: v_export_task_results.val }], 5));
}

const deskModule = _M0FP36vectie14moondesk_2dweb29specialist__task__results__js10initialize({"exportCreator": deskImport0["exportCreator"]});
export const taskResultLimits = deskModule["taskResultLimits"];
export const captureTaskObservation = deskModule["captureTaskObservation"];
export const sameObservedTask = deskModule["sameObservedTask"];
export const appendTaskObservation = deskModule["appendTaskObservation"];
export const exportTaskResults = deskModule["exportTaskResults"];
