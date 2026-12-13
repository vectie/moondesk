// Generated from ui/desk-web/specialist_task_jsonl_js/module.mbt by scripts/build-web.mbtx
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
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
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
function _M0FP36vectie14moondesk_2dweb27specialist__task__jsonl__js10initialize(bindings) {
  const v_string_record = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_parse_task_jsonl = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p = (v_line, v_number) => {
    const v_offset = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const v_fields = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Map"), []);
    const _p$2 = () => {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$3 = `JSONL line ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_number)} needs one nonempty object with distinct string keys and string values.`;
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$3]));
    };
    const v_bad = _p$2;
    const _p$3 = () => {
      while (true) {
        const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_offset.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_line, "length"), "<");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$4, () => {
          const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$5 = "[ \\t\\r]";
          const _p$6 = "";
          return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$5, _p$6]), "test", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_line, _M0FP36vectie14moondesk_2dweb6bridge4text(v_offset.val))]);
        }))) {
          v_offset.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_offset.val, 1);
          v_offset.val;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const v_space = _p$3;
    const _p$4 = (v_char) => {
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_space, []);
      const prior = v_offset.val;
      v_offset.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_offset.val, 1);
      v_offset.val;
      const _p$5 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_line, _M0FP36vectie14moondesk_2dweb6bridge4text(prior)), v_char);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$5)) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_bad, []);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const v_take = _p$4;
    const _p$5 = () => {
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_space, []);
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$6 = "\"(?:[^\"\\\\\\u0000-\\u001f]|\\\\(?:[\"\\\\/bfnrt]|u[0-9a-fA-F]{4}))*\"";
      const _p$7 = "y";
      const v_pattern = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$6, _p$7]);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_pattern, "lastIndex", v_offset.val);
      const v_match = _M0FP36vectie14moondesk_2dweb6bridge4call(v_pattern, "exec", [v_line]);
      const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_match);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_bad, []);
      }
      v_offset.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_pattern, "lastIndex");
      v_offset.val;
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_match, _M0FP36vectie14moondesk_2dweb6bridge4text(0))]);
    };
    const v_token = _p$5;
    const _p$6 = "{";
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_take, [_p$6]);
    while (true) {
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(true)) {
        const v_key = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_token, []);
        const _p$7 = ":";
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_take, [_p$7]);
        const v_value = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_token, []);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_fields, "has", [v_key]))) {
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_bad, []);
        }
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_fields, "set", [v_key, v_value]);
        const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_fields, "size"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "taskCsvLimits"), "columns"), ">");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
          const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$9 = "JSONL supports at most 32 fields.";
          return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$9]));
        }
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_space, []);
        const _tmp = _M0FP36vectie14moondesk_2dweb6bridge3get(v_line, _M0FP36vectie14moondesk_2dweb6bridge4text(v_offset.val));
        const _p$9 = "}";
        const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp, _p$9);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$10)) {
          v_offset.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_offset.val, 1);
          v_offset.val;
          break;
        }
        const _p$11 = ",";
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_take, [_p$11]);
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_space, []);
    const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_offset.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_line, "length"));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$7)) {
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_bad, []);
    }
    return v_fields;
  };
  v_string_record.val = _p;
  const _p$2 = (v_source) => {
    const _p$3 = _M0FP36vectie14moondesk_2dweb6bridge4kind(v_source);
    const _p$4 = "string";
    const _p$5 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_p$3, _p$4);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$5, () => {
      const _p$6 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "length"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "taskCsvLimits"), "bytes"), ">");
      return _p$6;
    }), () => {
      const _p$6 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("TextEncoder"), []), "encode", [v_source]), "length"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "taskCsvLimits"), "bytes"), ">");
      return _p$6;
    }))) {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$6 = "Choose UTF-8 JSONL no larger than 512 KiB.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$6]));
    }
    const _p$6 = "\u0000";
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_source, "includes", [_p$6]))) {
      const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$7 = "JSONL cannot contain NUL characters.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$7]));
    }
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$7 = "^\\uFEFF";
    const _p$8 = "";
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp, [_p$7, _p$8]);
    const _p$9 = "";
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_source, "replace", [_tmp$2, _p$9]);
    const _p$10 = "\n";
    const v_lines = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "split", [_p$10]);
    const _p$11 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_lines, "at", [_p$11]);
    const _p$12 = "";
    const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$4, _p$12);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$13)) {
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_lines, "pop", []);
    }
    const _p$14 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_lines, "length"));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$14, () => {
      const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_lines, "length"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "taskCsvLimits"), "rows"), ">");
      return _p$15;
    }))) {
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$15 = "JSONL needs 1 to 100 task records, one per line.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$15]));
    }
    const _p$15 = (v_line, v_index) => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_string_record.val, [v_line, _M0FP36vectie14moondesk_2dweb6bridge3add(v_index, 1)]);
    const v_records = _M0FP36vectie14moondesk_2dweb6bridge4call(v_lines, "map", [_p$15]);
    const v_headers = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_records, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "keys", [])])]));
    const _bind = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(v_records, "entries", []));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$2) {
        const item_1944 = _bind$3[_];
        const v_index = _M0FP36vectie14moondesk_2dweb6bridge3get(item_1944, "0");
        const v_record = _M0FP36vectie14moondesk_2dweb6bridge3get(item_1944, "1");
        const _p$16 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_record, "size"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_headers, "length"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$16, () => {
          const _p$17 = (v_key) => {
            const _p$18 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_record, "has", [v_key]));
            return _p$18;
          };
          return _M0FP36vectie14moondesk_2dweb6bridge4call(v_headers, "some", [_p$17]);
        }))) {
          const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$17 = `JSONL line ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(v_index, 1))} has different fields. Every record must name the same fields; use explicit empty strings for blank inputs.`;
          return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$6, [_p$17]));
        }
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$16 = (v_value) => {
      const _p$17 = "\"";
      const _p$18 = "\"";
      const _p$19 = "\"\"";
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$17, _M0FP36vectie14moondesk_2dweb6bridge4call(v_value, "replaceAll", [_p$18, _p$19]));
      const _p$20 = "\"";
      return _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$6, _p$20);
    };
    const v_quote = _p$16;
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge4list([v_headers]);
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
    const _p$17 = (v_record) => {
      const _p$18 = (v_key) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_record, "get", [v_key]);
      return _M0FP36vectie14moondesk_2dweb6bridge4call(v_headers, "map", [_p$18]);
    };
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_tmp$6, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_records, "map", [_p$17])])]));
    const _p$18 = (v_row) => {
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_row, "map", [v_quote]);
      const _p$19 = ",";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "join", [_p$19]);
    };
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "map", [_p$18]);
    const _p$19 = "\n";
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "join", [_p$19]);
    const _p$20 = "\n";
    const v_csv_source = _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$10, _p$20);
    const v_table = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "parseTaskCsv"), [v_csv_source]);
    const object_2646 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_2646, v_table]);
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_2646, "source", v_csv_source);
    return object_2646;
  };
  v_parse_task_jsonl.val = _p$2;
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "parseTaskJsonl", _1: v_parse_task_jsonl.val }], 1));
}

const deskModule = _M0FP36vectie14moondesk_2dweb27specialist__task__jsonl__js10initialize({"parseTaskCsv": deskImport0["parseTaskCsv"], "taskCsvLimits": deskImport0["taskCsvLimits"]});
export const parseTaskJsonl = deskModule["parseTaskJsonl"];
