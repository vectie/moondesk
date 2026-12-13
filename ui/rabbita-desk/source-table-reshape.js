// Generated from ui/desk-web/source_table_reshape_js/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "./specialist-task-csv.js"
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
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__symbol = (n) => Object.is(typeof n, "symbol");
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
function _M0FP36vectie14moondesk_2dweb6bridge11alternative(item, f) {
  return _M0FP36vectie14moondesk_2dweb6bridge5truth(item) ? item : f();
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
function _M0FP36vectie14moondesk_2dweb6bridge8variadic(f) {
  const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Proxy");
  const _p = (_discard_, _discard_$2, args) => _M0FP36vectie14moondesk_2dweb6bridge6invoke(f, [args]);
  return _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [f, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "apply", _1: _p }], 1))]);
}
function _M0FP36vectie14moondesk_2dweb26source__table__reshape__js10initialize(bindings) {
  const v_prepare_table_reshape = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_apply_table_reshape = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p = (v_text, v_separator, v_measures, v_variable_name, v_value_name) => {
    const v_headers = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_rows = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_table = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "parseTaskCsv"), [v_text, v_separator]);
    const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "isArray", [v_measures]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$2, () => {
      const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_measures, "length"));
      return _p$3;
    }), () => {
      const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Set"), [v_measures]), "size"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_measures, "length"));
      return _p$3;
    }), () => {
      const _p$3 = (v_name) => {
        const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_table, "headers"), "includes", [v_name]));
        return _p$4;
      };
      return _M0FP36vectie14moondesk_2dweb6bridge4call(v_measures, "some", [_p$3]);
    }))) {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$3 = "Select one or more exact, distinct measurement headers.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$3]));
    }
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(v_table, "headers");
    const _p$3 = (v_name, v_index) => _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: v_name }, { _0: "index", _1: v_index }], 2));
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "map", [_p$3]);
    const _p$4 = (v_item) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_measures, "includes", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "name")]);
    const v_selected = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "filter", [_p$4]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_table, "headers");
    const _p$5 = (v_name, v_index) => _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: v_name }, { _0: "index", _1: v_index }], 2));
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "map", [_p$5]);
    const _p$6 = (v_item) => {
      const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_measures, "includes", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "name")]));
      return _p$7;
    };
    const v_identifiers = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "filter", [_p$6]);
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge3get(v_table, "rows"));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$2) {
        const item_754 = _bind$3[_];
        const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_754, "cells"), "length"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_table, "headers"), "length"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$7)) {
          const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$8 = `Record ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_754, "number"))} has a different width from its header.`;
          return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$6, [_p$8]));
        }
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
    const _p$7 = (v_item) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "name");
    v_headers.val = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_identifiers, "map", [_p$7])]), _M0FP36vectie14moondesk_2dweb6bridge4list([v_variable_name]), _M0FP36vectie14moondesk_2dweb6bridge4list([v_value_name])]));
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge4list([v_variable_name, v_value_name]);
    const _p$8 = (v_name) => {
      const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge4kind(v_name);
      const _p$10 = "string";
      const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_p$9, _p$10);
      return _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$11, () => {
        const _p$12 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_name, "trim", []));
        return _p$12;
      }), () => {
        const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_name, "length"), 200, ">");
        return _p$12;
      }), () => {
        const _p$12 = "\u0000";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(v_name, "includes", [_p$12]);
      });
    };
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "some", [_p$8]))) {
      const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$9 = "Enter nonblank variable and value names of at most 200 characters without NUL.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$8, [_p$9]));
    }
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6global("Set");
    const _tmp$9 = v_headers.val;
    const _p$9 = (v_name) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_name, "trim", []);
    const _p$10 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$8, [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "map", [_p$9])]), "size"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_headers.val, "length"));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$10)) {
      const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$11 = "Variable and value names must be distinct from each other and retained identifier headers, including surrounding-space collisions.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$10, [_p$11]));
    }
    const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_table, "rows"), "length")) * _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_selected, "length"));
    const v_count = _p$11;
    const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_count, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "taskCsvLimits"), "rows"), ">");
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$12)) {
      const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$13 = `Reshape would produce ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_count)} records; at most 100 output records are supported. Select fewer measurements.`;
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$10, [_p$13]));
    }
    const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_headers.val, "length"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "taskCsvLimits"), "columns"), ">");
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$13)) {
      const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$14 = "Reshape supports at most 32 output columns, including variable and value.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$10, [_p$14]));
    }
    const v_encoder = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("TextEncoder"), []);
    const _p$14 = (v_value) => {
      const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_encoder, "encode", [v_value]), "length"), 2);
      const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$15 = "\"";
      const _p$16 = "g";
      return _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$10, _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_value, "match", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$11, [_p$15, _p$16])]), "length"), () => 0));
    };
    const v_cell_bytes = _p$14;
    const v_framing_bytes = _M0FP36vectie14moondesk_2dweb6bridge3get(v_headers.val, "length");
    const _tmp$10 = v_headers.val;
    const _p$15 = (v_total, v_value) => _M0FP36vectie14moondesk_2dweb6bridge3add(v_total, _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_cell_bytes, [v_value]));
    let v_bytes = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "reduce", [_p$15, v_framing_bytes]);
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge3get(v_table, "rows"));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$11 = 0;
    while (true) {
      const _ = _tmp$11;
      if (_ < _bind$5) {
        const item_2192 = _bind$6[_];
        const _p$16 = (v_total, v_item) => _M0FP36vectie14moondesk_2dweb6bridge3add(v_total, _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_cell_bytes, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_2192, "cells"), _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "index")))]));
        const v_repeated_bytes = _M0FP36vectie14moondesk_2dweb6bridge4call(v_identifiers, "reduce", [_p$16, v_framing_bytes]);
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_selected);
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$12 = 0;
        while (true) {
          const _$2 = _tmp$12;
          if (_$2 < _bind$8) {
            const item_2346 = _bind$9[_$2];
            v_bytes = _M0FP36vectie14moondesk_2dweb6bridge3add(v_bytes, _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3add(v_repeated_bytes, _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_cell_bytes, [_M0FP36vectie14moondesk_2dweb6bridge3get(item_2346, "name")])), _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_cell_bytes, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_2192, "cells"), _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_2346, "index")))])));
            v_bytes;
            _tmp$12 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$11 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_bytes, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "taskCsvLimits"), "bytes"), ">");
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$16)) {
      const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$17 = "Reshaped output would exceed 512 KiB. Use fewer measurements or a smaller draft.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$12, [_p$17]));
    }
    v_rows.val = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge3get(v_table, "rows"));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$12 = 0;
    while (true) {
      const _ = _tmp$12;
      if (_ < _bind$8) {
        const item_2615 = _bind$9[_];
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_selected);
        const _bind$11 = _bind$10.len;
        const _bind$12 = _bind$10.buf;
        let _tmp$13 = 0;
        while (true) {
          const _$2 = _tmp$13;
          if (_$2 < _bind$11) {
            const item_2651 = _bind$12[_$2];
            const _tmp$14 = v_rows.val;
            const _tmp$15 = { _0: "sourceRecord", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(item_2615, "number") };
            const _tmp$16 = { _0: "measurement", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(item_2651, "name") };
            const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
            const _p$17 = (v_identifier) => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_2615, "cells"), _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_identifier, "index")));
            _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$14, "push", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$15, _tmp$16, { _0: "cells", _1: _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_identifiers, "map", [_p$17])]), _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(item_2651, "name")]), _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_2615, "cells"), _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_2651, "index")))])])) }], 3))]);
            _tmp$13 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$12 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$17 = (v_value) => {
      const _p$18 = "\"";
      const _p$19 = "\"";
      const _p$20 = "\"\"";
      const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$18, _M0FP36vectie14moondesk_2dweb6bridge4call(v_value, "replaceAll", [_p$19, _p$20]));
      const _p$21 = "\"";
      return _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$13, _p$21);
    };
    const v_quote = _p$17;
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge4list([v_headers.val]);
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
    const _tmp$15 = v_rows.val;
    const _p$18 = (v_row) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "cells");
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_tmp$13, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$14, "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "map", [_p$18])])]));
    const _p$19 = (v_row) => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(v_row, "map", [v_quote]), "join", [v_separator]);
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$16, "map", [_p$19]);
    const _p$20 = "\n";
    const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "join", [_p$20]);
    const _p$21 = "\n";
    const v_output = _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$18, _p$21);
    const v_parsed = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "parseTaskCsv"), [v_output, v_separator]);
    const _p$22 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_encoder, "encode", [v_output]), "length"), v_bytes);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$22, () => {
      const _p$23 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_parsed, "headers")]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_headers.val]));
      return _p$23;
    }), () => {
      const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
      const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_parsed, "rows");
      const _p$23 = (v_row) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "cells");
      const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$19, "stringify", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$20, "map", [_p$23])]);
      const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
      const _tmp$23 = v_rows.val;
      const _p$24 = (v_row) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "cells");
      const _p$25 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$21, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$22, "stringify", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$23, "map", [_p$24])]));
      return _p$25;
    }))) {
      const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$23 = "Prepared reshape did not round-trip through the table parser.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$19, [_p$23]));
    }
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "text", _1: v_text }, { _0: "separator", _1: v_separator }, { _0: "measures", _1: _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_measures])])) }, { _0: "variableName", _1: v_variable_name }, { _0: "valueName", _1: v_value_name }, { _0: "output", _1: v_output }, { _0: "count", _1: v_count }, { _0: "bytes", _1: v_bytes }, { _0: "preview", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "headers", _1: v_headers.val }, { _0: "rows", _1: v_rows.val }], 2)) }], 9));
  };
  v_prepare_table_reshape.val = _p;
  const _p$2 = (all_args) => {
    const v_plan = _M0FP36vectie14moondesk_2dweb6bridge3get(all_args, "0");
    const v_args = _M0FP36vectie14moondesk_2dweb6bridge4call(all_args, "slice", [1]);
    const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_plan);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$3)) {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$4 = "Preview the reshape first.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$4]));
    }
    const v_current = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_prepare_table_reshape.val, _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_args])]));
    const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_plan]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_current]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$4)) {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$5 = "Draft or reshape settings changed. Preview again.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$5]));
    }
    return _M0FP36vectie14moondesk_2dweb6bridge3get(v_current, "output");
  };
  v_apply_table_reshape.val = _M0FP36vectie14moondesk_2dweb6bridge8variadic(_p$2);
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "prepareTableReshape", _1: v_prepare_table_reshape.val }, { _0: "applyTableReshape", _1: v_apply_table_reshape.val }], 2));
}

const deskModule = _M0FP36vectie14moondesk_2dweb26source__table__reshape__js10initialize({"parseTaskCsv": deskImport0["parseTaskCsv"], "taskCsvLimits": deskImport0["taskCsvLimits"]});
export const prepareTableReshape = deskModule["prepareTableReshape"];
export const applyTableReshape = deskModule["applyTableReshape"];
