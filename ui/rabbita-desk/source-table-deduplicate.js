// Generated from ui/desk-web/source_table_deduplicate_js/module.mbt by scripts/build-web.mbtx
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
function _M0FP36vectie14moondesk_2dweb30source__table__deduplicate__js10initialize(bindings) {
  const v_prepare_duplicate_keys = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_apply_duplicate_keys = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p = (v_text, v_separator, v_headers, v_policy) => {
    const v_table = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "parseTaskCsv"), [v_text, v_separator]);
    const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "isArray", [v_headers]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$2, () => {
      const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_headers, "length"));
      return _p$3;
    }), () => {
      const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Set"), [v_headers]), "size"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_headers, "length"));
      return _p$3;
    }), () => {
      const _p$3 = (v_h) => {
        const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_table, "headers"), "includes", [v_h]));
        return _p$4;
      };
      return _M0FP36vectie14moondesk_2dweb6bridge4call(v_headers, "some", [_p$3]);
    }))) {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$3 = "Select one or more exact, distinct key headers.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$3]));
    }
    const _p$3 = "first";
    const _p$4 = "last";
    const _p$5 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$3, _p$4]), "includes", [v_policy]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$5)) {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$6 = "Choose keep first or keep last explicitly.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$6]));
    }
    const _p$6 = (v_h) => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_table, "headers"), "indexOf", [v_h]);
    const v_indices = _M0FP36vectie14moondesk_2dweb6bridge4call(v_headers, "map", [_p$6]);
    const v_groups = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Map"), []);
    const v_blank = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge3get(v_table, "rows"));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_670 = _bind$3[_];
        _L: {
          const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_670, "cells"), "length"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_table, "headers"), "length"));
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$7)) {
            const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
            const _p$8 = `Record ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_670, "number"))} has a different width from its header.`;
            return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$8]));
          }
          const _p$8 = (v_i) => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_670, "cells"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_i));
          const v_key = _M0FP36vectie14moondesk_2dweb6bridge4call(v_indices, "map", [_p$8]);
          const _p$9 = (v_value) => {
            const _p$10 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_value, "trim", []));
            return _p$10;
          };
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_key, "some", [_p$9]))) {
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_blank, "push", [item_670]);
            break _L;
          }
          const v_encoded = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_key]);
          const _p$10 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_groups, "has", [v_encoded]));
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$10)) {
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_groups, "set", [v_encoded, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "key", _1: v_key }, { _0: "records", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([]) }], 2))]);
          }
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_groups, "get", [v_encoded]), "records"), "push", [item_670]);
          break _L;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_groups, "values", [])])]));
    const _p$7 = (v_g) => {
      const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_g, "records"), "length"), 1, ">");
      return _p$8;
    };
    const v_duplicates = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "filter", [_p$7]);
    const v_removed = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Set"), []);
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_duplicates);
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$5) {
        const item_1206 = _bind$6[_];
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(item_1206, "records");
        let _tmp$5;
        const _p$8 = "first";
        const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_policy, _p$8);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$9)) {
          _tmp$5 = 0;
        } else {
          const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_1206, "records"), "length")) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
          _tmp$5 = _p$10;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(item_1206, "keep", _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$4, _M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$5)), "number"));
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge3get(item_1206, "records"));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$6 = 0;
        while (true) {
          const _$2 = _tmp$6;
          if (_$2 < _bind$8) {
            const item_1333 = _bind$9[_$2];
            const _p$10 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(item_1333, "number"), _M0FP36vectie14moondesk_2dweb6bridge3get(item_1206, "keep"));
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$10)) {
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_removed, "add", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_1333, "number")]);
            }
            _tmp$6 = _$2 + 1 | 0;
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
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_table, "rows");
    const _p$8 = (v_row) => {
      const _p$9 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_removed, "has", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "number")]));
      return _p$9;
    };
    const v_retained = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "filter", [_p$8]);
    const _p$9 = (v_value) => {
      const _p$10 = "\"";
      const _p$11 = "\"";
      const _p$12 = "\"\"";
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$10, _M0FP36vectie14moondesk_2dweb6bridge4call(v_value, "replaceAll", [_p$11, _p$12]));
      const _p$13 = "\"";
      return _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$5, _p$13);
    };
    const v_quote = _p$9;
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(v_table, "headers")]);
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
    const _p$10 = (v_r) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_r, "cells");
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_tmp$5, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_retained, "map", [_p$10])])]));
    const _p$11 = (v_row) => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(v_row, "map", [v_quote]), "join", [v_separator]);
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "map", [_p$11]);
    const _p$12 = "\n";
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "join", [_p$12]);
    const _p$13 = "\n";
    const v_output = _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$9, _p$13);
    const v_parsed = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "parseTaskCsv"), [v_output, v_separator]);
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_parsed, "rows");
    const _p$14 = (v_r) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_r, "cells");
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "stringify", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "map", [_p$14])]);
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
    const _p$15 = (v_r) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_r, "cells");
    const _p$16 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$12, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$13, "stringify", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_retained, "map", [_p$15])]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$16)) {
      const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$17 = "Prepared table failed round-trip.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$14, [_p$17]));
    }
    const _tmp$14 = { _0: "text", _1: v_text };
    const _tmp$15 = { _0: "separator", _1: v_separator };
    const _tmp$16 = { _0: "headers", _1: v_headers };
    const _tmp$17 = { _0: "policy", _1: v_policy };
    const _tmp$18 = { _0: "output", _1: v_output };
    const _tmp$19 = { _0: "headers", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_table, "headers") };
    const _tmp$20 = { _0: "duplicates", _1: v_duplicates };
    const _tmp$21 = { _0: "unresolvedBlankKeys", _1: v_blank };
    const _tmp$22 = { _0: "retained", _1: v_retained };
    const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_table, "rows");
    const _p$17 = (v_r) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_removed, "has", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_r, "number")]);
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$14, _tmp$15, _tmp$16, _tmp$17, _tmp$18, { _0: "preview", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$19, _tmp$20, _tmp$21, _tmp$22, { _0: "removed", _1: _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$23, "filter", [_p$17]) }], 5)) }], 6));
  };
  v_prepare_duplicate_keys.val = _p;
  const _p$2 = (all_args) => {
    const v_plan = _M0FP36vectie14moondesk_2dweb6bridge3get(all_args, "0");
    const v_args = _M0FP36vectie14moondesk_2dweb6bridge4call(all_args, "slice", [1]);
    const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_plan);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$3)) {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$4 = "Preview duplicate keys first.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$4]));
    }
    const v_current = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_prepare_duplicate_keys.val, _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_args])]));
    const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_plan]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_current]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$4)) {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$5 = "Draft or key settings changed. Preview again.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$5]));
    }
    return _M0FP36vectie14moondesk_2dweb6bridge3get(v_current, "output");
  };
  v_apply_duplicate_keys.val = _M0FP36vectie14moondesk_2dweb6bridge8variadic(_p$2);
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "prepareDuplicateKeys", _1: v_prepare_duplicate_keys.val }, { _0: "applyDuplicateKeys", _1: v_apply_duplicate_keys.val }], 2));
}

const deskModule = _M0FP36vectie14moondesk_2dweb30source__table__deduplicate__js10initialize({"parseTaskCsv": deskImport0["parseTaskCsv"]});
export const prepareDuplicateKeys = deskModule["prepareDuplicateKeys"];
export const applyDuplicateKeys = deskModule["applyDuplicateKeys"];
